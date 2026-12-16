'use strict';
const test = require('node:test'),
  assert = require('node:assert/strict');
const ci = require('../lib/club-insights'),
  r = require('../lib/club-insights-report');
const { activity, compact } = require('../lib/club-activity');
const now = Date.parse('2026-12-14T12:00:00Z');
const turn = () => new Promise((resolve) => setImmediate(resolve));
test('deterministic, nested cohorts and disabled collection', () => {
  process.env.CLUB_INSIGHTS_ENABLED = '1';
  const sample = Array.from({ length: 1000 }, (_, i) => 'ID' + (100000 + i));
  process.env.CLUB_INSIGHTS_PERCENT = '5';
  const a = sample.filter(ci.included);
  assert(a.length > 20 && a.length < 80);
  assert.deepEqual(sample.filter(ci.included), a);
  process.env.CLUB_INSIGHTS_PERCENT = '25';
  assert(a.every(ci.included));
  process.env.CLUB_INSIGHTS_PERCENT = 'invalid';
  assert(!sample.some(ci.included));
  process.env.CLUB_INSIGHTS_ENABLED = '0';
  delete process.env.CLUB_INSIGHTS_PERCENT;
  assert(!sample.some(ci.included));
});
test('login response does not wait for Redis, one bounded batch, error isolated', async (t) => {
  process.env.CLUB_INSIGHTS_ENABLED = '1';
  process.env.UPSTASH_REDIS_REST_URL = 'http://127.0.0.1:1';
  process.env.UPSTASH_REDIS_REST_TOKEN = 'local';
  const saved = global.fetch,
    calls = [];
  t.after(() => (global.fetch = saved));
  let reject;
  global.fetch = (url, opts) => {
    calls.push(JSON.parse(opts.body));
    return new Promise((_, fail) => (reject = fail));
  };
  const n = ci.metrics.failed;
  assert.equal(
    ci.recordLogin('ID100002', 'miniapp', false, 'private-proof', { id: 111, at: now }),
    undefined
  );
  await turn();
  assert.equal(calls.length, 1);
  assert.equal(calls[0].length, 2);
  assert(!JSON.stringify(calls).includes('private-proof'));
  reject(Error('offline'));
  await turn();
  assert.equal(ci.metrics.failed, n + 1);
});
test('cache isolates generation, handles parallel reads and changes of source, report switch bypasses Redis', async () => {
  let reads = 0,
    busy = 0,
    peak = 0;
  async function scan() {
    reads++;
    peak = Math.max(++busy, peak);
    await turn();
    busy--;
  }
  const db = {
    hscanall: async (k) => {
      await scan();
      return k.endsWith('day:2026-12-14')
        ? { a: JSON.stringify({ type: 'login', account: 'ID100001', source: 'web' }) }
        : {};
    },
    sscanall: async () => {
      await scan();
      return [];
    },
  };
  const get = (source) => r.readReport({ span: 7, source }, db, now, true);
  const list = await Promise.all(Array.from({ length: 15 }, () => get('web')));
  assert(list.every((x) => x.total.logins === 1));
  assert.equal(reads, 23);
  assert(peak <= 3);
  assert.equal((await get('pwa')).total.logins, 0);
  assert.equal(reads, 23);
  process.env.CLUB_INSIGHTS_GENERATION = 'b';
  await get('all');
  assert.equal(reads, 46);
  process.env.CLUB_INSIGHTS_REPORTS = '0';
  assert.equal((await get('all')).disabled, true);
  assert.equal(reads, 46);
  delete process.env.CLUB_INSIGHTS_REPORTS;
  delete process.env.CLUB_INSIGHTS_GENERATION;
});
test('failed scan is never cached as an empty day', async () => {
  let fail = true;
  const db = { hscanall: async (k) => (k.includes('day:') && fail ? null : {}), sscanall: async () => [] };
  await assert.rejects(r.readReport({ span: 1 }, db, now, true), /incomplete_read/);
  fail = false;
  assert.equal((await r.readReport({ span: 1 }, db, now, true)).ok, true);
});
test('exact D1/7/30 exclude immature cohorts, canonical accounts, isolated origins', () => {
  const days = Array.from({ length: 61 }, (_, i) => [
    new Date(now - (60 - i) * 86400000).toISOString().slice(0, 10),
    [],
  ]);
  function add(i, account, type, other = {}) {
    days[i][1].push({ type, account, source: 'web', ...other });
  }
  for (const id of ['A', 'B']) add(29, id, 'registration_completed');
  add(30, 'alias', 'visit');
  add(36, 'B', 'login');
  add(59, 'A', 'visit');
  add(59, 'B', 'visit');
  add(59, 'C', 'registration_completed');
  add(60, 'C', 'visit');
  for (const mode of ['manual', 'auto', 'manual']) add(60, 'C', 'activity', { name: 'section:home', mode });
  add(60, 'C', 'activity', { name: 'tour_skip_look', mode: 'manual' });
  // In production events have valid account IDs before canonicalization.
  for (const [, list] of days)
    for (const e of list)
      e.account = { A: 'ID100001', alias: 'ID100004', B: 'ID100002', C: 'ID100003' }[e.account];
  const run = (source, full) => activity(days, 30, source, (x) => (x === 'ID100004' ? 'ID100001' : x), full);
  const a = run('all', days[0][0]);
  assert.deepEqual(
    a.retention.map((x) => [x.base, x.returned]),
    [
      [2, 1],
      [2, 1],
      [2, 2],
    ]
  );
  assert.deepEqual([a.dau, a.wau, a.mau], [1, 3, 3]);
  assert.deepEqual(a.sections, [{ name: 'home', all: 1, auto: 1, manual: 1, unknown: 0 }]);
  assert.equal(a.tour[1].skip, 1);
  assert.equal(run('pwa', days[0][0]).sections.length, 0);
  assert.equal(run('all', null).dau, null);
  assert.equal(run('all', days[59][0]).wau, null);
  assert.equal(run('all', days[59][0]).retention[0].returned, null);
  assert.equal(
    a.bins.reduce((n, x) => n + x.count, 0),
    3
  );
});
test('event allowlist, verified account, replay ID, no arbitrary fields', async () => {
  process.env.CLUB_INSIGHTS_ENABLED = '1';
  const calls = [],
    run = async (cmds) => {
      calls.push(...cmds);
      return [];
    };
  const body = { event_id: 'evt_1', action: 'chess', mode: 'manual', text: 'never-include' };
  await ci.activity(body, 'guest', null, run);
  await ci.activity({ ...body, action: 'unlisted' }, 'ID100001', null, run);
  assert.equal(calls.length, 0);
  await ci.activity(body, 'ID100001', null, run);
  await ci.activity(body, 'ID100001', null, run);
  assert.equal(calls[0][11], calls[1][11]);
  assert(!JSON.stringify(calls).includes('never-include'));
  assert.equal(compact([JSON.parse(calls[0][9]), JSON.parse(calls[1][9])])[0].n, 2);
});
test('browser records direct actions separately, disabled cohort has no extra requests', async () => {
  const data = new Map(),
    calls = [],
    handlers = {};
  let on = false;
  const scope = {
    window: {
      addEventListener: (name, fn) => (handlers[name] = fn),
      crypto: require('node:crypto').webcrypto,
    },
    setTimeout,
    localStorage: { getItem: (k) => data.get(k), setItem: (k, v) => data.set(k, v) },
    getInstallationId: () => 'device',
    getVisitorId: () => 'player',
    getApiBase: () => 'https://local.invalid',
    fetch: async (_, opts) => {
      calls.push(JSON.parse(opts.body));
      return { status: 200, json: async () => ({ ok: true, clubActivity: on }) };
    },
  };
  require('vm').runInNewContext(
    require('fs').readFileSync(require.resolve('../app-analytics.js'), 'utf8'),
    scope
  );
  const w = scope.window;
  await w.pokerAnalyticsEnsureSession();
  w.pokerClubActivity('chess', 'manual');
  await turn();
  assert.equal(calls.length, 1);
  w.__pokerTelegramAuth = { status: 'verified' };
  handlers['poker-telegram-auth']();
  await turn();
  assert.equal(calls.length, 1, 'disabled analytics keeps the legacy visitor/session key');
  await w.pokerTrackAnalyticsEvent('section_opened', { section: 'home', mode: 'auto' });
  await w.pokerTrackAnalyticsEvent('section_opened', { section: 'home', mode: 'manual' });
  assert.equal(calls.filter(x => x.type === 'section_opened').length, 1);
  on = true;
  scope.getVisitorId = () => 'second-player';
  handlers['poker-telegram-auth']();
  handlers.click({ isTrusted: true });
  w.pokerClubActivity('room_living');
  w.pokerClubActivity('room_living');
  w.pokerClubActivity('room_living', 'auto');
  await turn();
  assert.deepEqual(
    calls.filter((x) => x.type === 'club_activity').map((x) => x.mode),
    ['manual', 'auto']
  );
});
test('full coverage cannot be claimed in pilot, disabled or future days', () => {
  process.env.CLUB_INSIGHTS_FULL_SINCE = '2026-11-15';
  process.env.CLUB_INSIGHTS_ENABLED = '1';
  process.env.CLUB_INSIGHTS_PERCENT = '10';
  assert.equal(r.fullDate('2026-12-14'), null);
  process.env.CLUB_INSIGHTS_PERCENT = '100';
  assert.equal(r.fullDate('2026-12-14'), '2026-11-15');
  assert.equal(r.fullDate('2026-11-01'), null);
  process.env.CLUB_INSIGHTS_ENABLED = '0';
  assert.equal(r.fullDate('2026-12-14'), null);
  delete process.env.CLUB_INSIGHTS_FULL_SINCE;
});

test('legacy registration and attribution survive rollout without client-created insights', async () => {
  const events = [], attributed = [], journal = [];
  const modules = {
    '../resolve-telegram-auth': { resolveTelegramIdentity: () => ({}), memberIdFromIdentity: () => 'tg_123' },
    '../api-auth': { isAdminIdentity: () => false },
    '../api-limits': { rejectIfPayloadTooLarge: () => false, rateLimit: () => false },
    '../redis': { isConfigured: () => true },
    '../analytics-tracking': {
      resolveAnalyticsAccount: async () => 'ID123456', safeId: x => x,
      recordAnalyticsEvent: async event => { events.push(event); return { ok: true }; },
    },
    '../player-crm-utils': {},
    '../business-event-tracking': { BUSINESS_TYPES: new Set(['daily_poker_spin']) },
    '../tracking-attribution': { recordAttribution: async event => attributed.push(event) },
    '../club-insights': { enabled: () => false, background: fn => journal.push(fn) },
  };
  const context = { module: {}, process: { env: {} }, require: id => modules[id] };
  require('node:vm').runInNewContext(require('node:fs').readFileSync(require.resolve('../lib/api-handlers/analytics'), 'utf8'), context);
  const res = { setHeader() {}, status(n) { assert.equal(n, 200); return this; }, json(body) { return body; } };
  const send = type => context.module.exports({ method: 'POST', headers: {}, body: { type } }, res);
  await send('registration_completed');
  assert.equal(events.length, 1);
  assert.equal(events[0].accountId, 'ID123456');
  assert.equal(attributed[0].type, 'registration_completed');
  assert.equal((await send('daily_poker_spin')).skipped, true);
  assert.equal((await send('session_started')).clubActivity, undefined);
  assert.equal(journal.length, 0);
});
