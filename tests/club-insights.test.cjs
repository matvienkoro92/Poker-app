'use strict';
const test = require('node:test'),
  assert = require('node:assert/strict'),
  crypto = require('node:crypto');
const ci = require('../lib/club-insights'),
  reports = require('../lib/club-insights-report'),
  backup = require('../scripts/club-insights-backup.cjs');
const blank = () =>
  Object.fromEntries([
    ...reports.fields.map((k) => [k, {}]),
    ...reports.collections.map((k) => [k, []]),
    ['tables_subscribers', []],
    ['registry', {}],
  ]);
test('19 repeated Poker21 groups, 14 multi-TG groups, 84 reverse-only, no merging', () => {
  const data = blank();
  for (let i = 0; i < 124; i++) {
    const id = 'ID' + (100000 + i);
    data.id_to_user[id] = 'tg_' + (101 + i);
    if (i >= 40) continue;
    data.visitor_dt_ids['tg_' + (101 + i)] = id;
    if (i < 14) data.visitor_dt_ids['tg_' + (301 + i)] = id;
    data.pokerplus_user_ids[id] = Math.min(18, Math.floor(i / 2)) + 100000;
  }
  const before = structuredClone(data);
  const report = reports.report(data, {});
  assert.deepEqual(report.diagnostic, {
    accounts: 124,
    redirects: 0,
    reverseOnly: 84,
    forwardOnly: 0,
    mismatches: 84,
    poker: 19,
    pokerAccounts: 40,
    telegram: 14,
  });
  assert.deepEqual(before, data);
  assert.ok(!JSON.stringify(report).includes('ID100000'));
});
test('canonical aliases counted once, corrupt redirect fails closed', () => {
  const data = blank();
  data.account_redirects.ID100000 = 'ID100001';
  data.pokerplus_user_ids = { ID100000: '123456', ID100001: '123456' };
  const day = [
    { type: 'login', source: 'miniapp', account: 'ID100000' },
    { type: 'login', source: 'email', account: 'ID100001' },
  ];
  const report = reports.report(data, { day });
  assert.equal(report.total.authorized, 1);
  assert.equal(report.total.logins, 2);
  assert.equal(reports.report(data, { day }, 'email').total.logins, 1);
  assert.equal(report.diagnostic.poker, 0);
  data.account_redirects.ID100001 = 'ID100000';
  assert.throws(() => reports.diagnose(data), /redirect/);
});
test('unknown is neither consent nor refusal; recent unsubscribe and block take precedence', () => {
  const data = blank();
  data.visitors = ['tg_11', 'tg_12'];
  data.visitor_dt_ids = { tg_11: 'ID100001', tg_12: 'ID100002', tg_13: 'ID100003' };
  data.gazette_subscribers = ['11'];
  data.registry = { '11:access': { value: 'allowed', at: 100 }, '13:access': { value: 'allowed', at: 100 } };
  let a = reports.audience(data);
  assert.deepEqual([a.legacy, a.unknown, a.undecided, a.shadow, a.revoked], [2, 1, 3, 0, 0]);
  for (const id of [11, 12, 13]) data.registry[id + ':consent'] = { value: 'granted', at: 101 };
  a = reports.audience(data);
  assert.deepEqual([a.shared, a.onlyOld, a.onlyNew], [1, 1, 1]);
  data['tracking:bot_access']['11'] = JSON.stringify({ value: false, at: 105 });
  data.bot_unsubscribed_at.tg_13 = '106';
  assert.equal(reports.audience(data).shadow, 0);
});
test('disabled switch and group updates cannot write', async () => {
  let writes = 0;
  process.env.CLUB_INSIGHTS_ENABLED = '0';
  await ci.auth('ID100001', 'email', true, '', () => writes++);
  process.env.CLUB_INSIGHTS_ENABLED = '1';
  await ci.webhook({ message: { chat: { type: 'group', id: 2 }, from: { id: 2 } } }, () => writes++);
  assert.equal(writes, 0);
});
test('sealed snapshot rejects damage and invalid target', async () => {
  const key = crypto.randomBytes(32).toString('hex'),
    bytes = backup.seal({ generation: 'a', version: 1 }, key);
  await assert.rejects(backup.restore({}, 'a', key, bytes), /unsafe_target/);
  bytes[30] ^= 1;
  assert.throws(() => backup.open(bytes, key));
});
test(
  'real Lua in isolated Redis: signed login, duplicates, subscriptions, rollback and legacy invariants',
  { skip: process.env.CI_FAKE_REDIS !== '1' },
  async (t) => {
    const proc = require('node:child_process').spawn('python3', ['tests/fixtures/club-insights-redis.py'], {
      stdio: ['pipe', 'pipe', 'inherit'],
    });
    const lines = require('node:readline').createInterface({ input: proc.stdout })[Symbol.asyncIterator]();
    t.after(() => proc.stdin.end());
    const db = require('../lib/redis');
    const savedFetch = global.fetch;
    t.after(() => (global.fetch = savedFetch));
    process.env.UPSTASH_REDIS_REST_URL = 'http://127.0.0.1:1';
    process.env.UPSTASH_REDIS_REST_TOKEN = 'local';
    process.env.CLUB_INSIGHTS_ENABLED = '1';
    process.env.CLUB_INSIGHTS_GENERATION = 'sandbox';
    process.env.TELEGRAM_BOT_TOKEN = 'local-fixture';
    const errors = [];
    global.fetch = async (url, opts) => {
      assert.equal(String(url), 'http://127.0.0.1:1/pipeline');
      proc.stdin.write(opts.body + '\n');
      const { value } = await lines.next();
      const rows = JSON.parse(value);
      for (const r of rows) if (r.error) errors.push(r.error);
      return new Response(value, { status: 200 });
    };
    const prefix = 'poker_app:',
      acct = 'ID123456';
    const values = {
      visitor_dt_ids: ['tg_111', acct],
      id_to_user: [acct, 'tg_111'],
      bonus_balances: [acct, '50000'],
      pokerplus_user_ids: [acct, '345678'],
      email_links: ['fixture@example.invalid', acct],
      'referrals:referrer': [acct, 'ID654321'],
      pokerplus_profiles: [acct, '{"level":20}'],
      telegram_login_at: [acct, '123'],
    };
    const strings = [
      'board-games:v1:equipment:' + acct,
      'achievement_notification_snapshot:' + acct,
      'bonus_total_balance',
    ];
    const run = (cmds) => db.pipeline(cmds, { throwOnError: true });
    await run([
      ...Object.entries(values).map(([k, v]) => ['HSET', prefix + k, ...v]),
      ...strings.map((k) => ['SET', prefix + k, '1234']),
      ['SADD', prefix + 'visitors', 'tg_111'],
      ['SADD', prefix + 'account_users:' + acct, 'tg_111'],
    ]);
    const check = () =>
      run([
        ...Object.keys(values).map((k) => ['HGET', prefix + k, values[k][0]]),
        ...strings.map((k) => ['GET', prefix + k]),
        ['SMEMBERS', prefix + 'account_users:' + acct],
      ]);
    const before = await check();
    const signed = (id, valid = true) => {
      const params = new URLSearchParams({
        auth_date: String(Math.floor(Date.now() / 1000)),
        user: JSON.stringify({ id, first_name: 'Demo' }),
      });
      const key = crypto.createHmac('sha256', 'WebAppData').update('local-fixture').digest();
      const sig = crypto
        .createHmac('sha256', key)
        .update([...params].map(([k, v]) => k + '=' + v).join('\n'))
        .digest('hex');
      params.set('hash', valid ? sig : 'invalid');
      return params.toString();
    };
    const login = async (id, valid = true) => {
      return require('../lib/api-handlers/auth-telegram')(
        { method: 'POST', body: { initData: signed(id, valid) } },
        {
          setHeader() {},
          status(n) {
            this.code = n;
            return this;
          },
          json(x) {
            return x;
          },
        }
      );
    };
    assert.equal((await login(111, false)).ok, false);
    assert.equal((await login(111)).dtId, acct);
    const fresh = await login(222);
    assert.ok(fresh.dtId && fresh.dtId !== acct);
    await new Promise((resolve) => setImmediate(resolve));
    await ci.auth(fresh.dtId, 'miniapp', true, 'replay');
    await ci.auth(fresh.dtId, 'miniapp', false, 'replay');
    const dayKey = ci.namespace() + 'day:' + require('../lib/player-crm-utils').mskDateKeyFromMs(Date.now());
    const ttl = (await run([['TTL', dayKey]]))[0].result;
    assert(ttl > 89 * 86400 && ttl <= 91 * 86400);
    const msg = {
      update_id: 7,
      message: { from: { id: 111 }, chat: { type: 'private', id: 111 }, text: '/start' },
    };
    await ci.webhook(msg);
    await ci.webhook(msg);
    await ci.delivery(111, { ok: true }, 'demo');
    await ci.delivery(111, { ok: true }, 'demo');
    await ci.session({ session_id: 'session1', installation_id: 'device1', surface: 'web' }, '', null);
    await ci.session({ session_id: 'session1', installation_id: 'device1', surface: 'web' }, acct, null);
    assert.deepEqual(errors, []);
    let r = await reports.readReport({ span: 1 });
    assert.deepEqual(
      [
        r.total.registrations,
        r.total.logins,
        r.total.visitors,
        r.total.authorized,
        r.total.starts,
        r.total.sent,
        r.audience.shadow,
      ],
      [1, 1, 1, 2, 1, 1, 0]
    );
    await ci.consent(111, 'granted', 'first');
    assert.equal((await reports.readReport({ span: 1 })).audience.shadow, 1);
    await ci.consent(111, 'revoked', 'second');
    await ci.delivery(111, { hint: 'user_blocked' }, 'demo2');
    r = await reports.readReport({ span: 1 });
    assert.deepEqual(
      [r.audience.blocked, r.audience.revoked, r.audience.shadow, r.audience.legacy],
      [1, 1, 0, 1]
    );
    const menu = require('../lib/player-menu-access');
    const allow = menu.isCrmAllowedIdentity;
    menu.isCrmAllowedIdentity = async (_, member) => member === 'tg_111';
    const handler = require('../lib/api-handlers/player-crm');
    menu.isCrmAllowedIdentity = allow;
    const request = async (id, scope, extra = '') => {
      const token = scope
        ? require('../lib/admin-menu-access-token').signAccessToken(scope, 'tg_' + id, 'local-fixture')
        : '';
      const res = {
        setHeader() {},
        status(code) {
          this.code = code;
          return this;
        },
        json(body) {
          this.body = body;
        },
      };
      await handler(
        {
          method: 'GET',
          headers: { 'x-admin-menu-access': token },
          query: { initData: signed(id) },
          url: '/api/player-crm?mode=club-insights&span=1' + extra,
        },
        res
      );
      return res;
    };
    assert.equal((await request(222, 'crm')).code, 403);
    assert.equal((await request(111, 'calculations')).code, 403);
    assert.equal((await request(111, '', '&probe=1')).code, 403);
    assert.equal((await request(111, 'crm', '&span=999')).code, 400);
    const owner = await request(111, 'crm');
    assert.equal(owner.code, 200);
    const { health, ...summary } = owner.body;
    assert.ok(health.written > 0);
    assert.deepEqual(summary, r);
    assert.ok(!JSON.stringify(owner.body).includes(acct));
    const key = crypto.randomBytes(32).toString('hex');
    const bytes = await backup.backup(db, 'sandbox', key);
    await backup.restore(db, 'restored', key, bytes);
    await assert.rejects(backup.restore(db, 'restored', key, bytes), /occupied_target/);
    process.env.CLUB_INSIGHTS_GENERATION = 'restored';
    assert.deepEqual(await reports.readReport({ span: 1 }), r);
    process.env.CLUB_INSIGHTS_ENABLED = '0';
    assert.equal((await login(111)).dtId, acct);
    assert.deepEqual(await check(), before);
    assert.equal((await run([['HGET', prefix + 'visitor_dt_ids', 'tg_222']]))[0].result, fresh.dtId);
    assert.deepEqual(errors, []);
  }
);
test('batch observations stay separate from recipients, delivery text and original state', async () => {
  process.env.CLUB_INSIGHTS_ENABLED = '1';
  const calls = [];
  const batch = ci.deliveryBatch('crm', 'sample', async (commands) => {
    calls.push(commands);
    return [];
  });
  await batch.record(111, { ok: true });
  await batch.record(222, { ok: false, hint: 'private diagnostic' });
  assert.equal(calls.length, 0);
  await batch.flush();
  assert.equal(calls[0].length, 2);
  assert.ok(!JSON.stringify(calls).includes('private diagnostic'));
  assert.ok(calls[0].every((cmd) => cmd.slice(3, 8).every((k) => k.startsWith(ci.namespace()))));
});
test('day starts at 06:00 MSK and failed reads cannot show empty data', async () => {
  const db = { hscanall: async () => ({}), sscanall: async () => [] };
  const before = await reports.readReport({ span: 1 }, db, Date.parse('2026-12-15T02:59:59Z'));
  const after = await reports.readReport({ span: 1 }, db, Date.parse('2026-12-15T03:00:00Z'));
  assert.equal(before.days[0].day, '2026-12-14');
  assert.equal(after.days[0].day, '2026-12-15');
  await assert.rejects(
    reports.readReport({ span: 7 }, { ...db, sscanall: async () => null }),
    /incomplete_read/
  );
});
test('missing contact is not an explicit bot block or withdrawal of consent', async () => {
  process.env.CLUB_INSIGHTS_ENABLED = '1';
  const writes = [];
  await ci.delivery(111, { hint: 'user_blocked', cannotInitiate: true }, 'example', async (list) => {
    writes.push(...list);
    return [];
  });
  const fields = writes[0].slice(12);
  assert.equal(JSON.parse(fields[fields.indexOf('111:access') + 1]).value, 'unknown');
  assert.ok(!fields.includes('111:consent'));
});
