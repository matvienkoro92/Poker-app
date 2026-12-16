'use strict';
const { namespace, enabled, validId, sources, topics } = require('./club-insights');
const { mskDateKeyFromMs } = require('./player-crm-utils');
const redis = require('./redis');
const P = 'poker_app:';
const fields = [
  'visitor_dt_ids',
  'id_to_user',
  'account_redirects',
  'pokerplus_user_ids',
  'tracking:bot_access',
  'bot_subscribed_at',
  'bot_unsubscribed_at',
];
const collections = [
  'visitors',
  ...topics.slice(0, 5).map((t) => t + '_subscribers'),
  'raffle_account_subscribers',
];
const num = (x) => String(x).replace(/^tg_/, '');
const dt = (x) => /^ID\d{6}$/.test(x);
const unique = (a) => [...new Set(a)];
function canonical(x, redirects) {
  const seen = new Set();
  while (redirects[x]) {
    if (!dt(redirects[x]) || seen.has(x) || seen.size >= 7) throw Error('invalid_redirect');
    seen.add(x);
    x = redirects[x];
  }
  return x;
}
function group(pairs) {
  const groups = new Map();
  for (const [id, value] of pairs) {
    if (!groups.has(id)) groups.set(id, new Set());
    groups.get(id).add(value);
  }
  return [...groups.values()].filter((g) => g.size > 1).map((g) => [...g].sort());
}
// Raw group membership stays inside the server/offline diagnostic process.
function diagnose(data) {
  const { visitor_dt_ids: d, id_to_user: r, account_redirects: m, pokerplus_user_ids: p } = data;
  const canon = (x) => canonical(x, m);
  Object.keys(m).forEach(canon);
  const forward = new Set(Object.values(d).filter(dt).map(canon));
  const reverse = new Set(Object.keys(r).filter(dt).map(canon));
  const mismatches = Object.entries(r)
    .filter(([id, user]) => dt(id) && canon(d[user]) !== canon(id))
    .map(([id]) => canon(id));
  return {
    accounts: unique([...forward, ...reverse]).length,
    redirects: Object.keys(m).length,
    reverseOnly: [...reverse].filter((id) => !forward.has(id)),
    forwardOnly: [...forward].filter((id) => !reverse.has(id)),
    mismatches: unique(mismatches),
    poker: group(
      Object.entries(p)
        .filter(([id, v]) => dt(id) && String(v).trim())
        .map(([id, v]) => [String(v).trim(), canon(id)])
    ),
    telegram: group(
      Object.entries(d)
        .filter(([k, id]) => k.startsWith('tg_') && validId(num(k)) && dt(id))
        .map(([k, id]) => [canon(id), num(k)])
    ),
  };
}
function audience(data) {
  const d = data.visitor_dt_ids,
    m = data.account_redirects,
    reg = data.registry;
  const states = data['tracking:bot_access'];
  const sets = topics.map((t) => new Set(data[t + '_subscribers'].map(num).filter(validId)));
  // Reproduce addBotAndPushAudience and channels.bot, including malformed historical
  // tg_ keys for the legacy count. Never use this report for dispatch.
  const old = new Set();
  for (const x of data.visitors) if (x.startsWith('tg_')) old.add(d[x] || x);
  for (const t of topics.slice(0, 3))
    for (const value of data[t + '_subscribers']) {
      const x = /^\d+$/.test(value) ? 'tg_' + value : value;
      if (x.startsWith('tg_')) old.add(d[x] || x);
    }
  const ids = new Set(
    [
      ...Object.keys(d)
        .filter((x) => x.startsWith('tg_'))
        .map(num),
      ...Object.keys(states),
      ...Object.keys(reg).map((k) => k.split(':')[0]),
      ...sets.flatMap((s) => [...s]),
      ...Object.keys(data.bot_unsubscribed_at).map(num),
      ...Object.keys(data.bot_subscribed_at).map(num),
      ...data.visitors.filter((x) => x.startsWith('tg_')).map(num),
    ].filter(validId)
  );
  const stats = {
    consentObserved: Object.keys(reg).some((k) => k.endsWith(':consent')),
    total: ids.size,
    legacy: old.size,
    allowed: 0,
    blocked: 0,
    unknown: 0,
    granted: 0,
    revoked: 0,
    undecided: 0,
    legacyOptOut: 0,
    shadow: 0,
    shared: 0,
    onlyOld: 0,
    onlyNew: 0,
    unlinked: 0,
    topicCounts: sets.map((s) => s.size),
    raffleAccounts: new Set(data.raffle_account_subscribers).size,
  };
  const legacyCanonical = new Set([...old].map((x) => canonical(x, m))),
    shadow = new Set();
  for (const id of ids) {
    const field = (k) => reg[id + ':' + k];
    const previous = states[id] ? JSON.parse(states[id]) : null;
    const recent = field('access');
    const access =
      previous && (!recent || previous.at > recent.at)
        ? previous.value === true
          ? 'allowed'
          : previous.value === false
          ? 'blocked'
          : 'unknown'
        : recent?.value;
    const consent = field('consent');
    stats[['allowed', 'blocked'].includes(access) ? access : 'unknown']++;
    stats[['granted', 'revoked'].includes(consent?.value) ? consent.value : 'undecided']++;
    const stamp = (h) => Math.max(Number(h[id]) || 0, Number(h['tg_' + id]) || 0);
    const removed = stamp(data.bot_unsubscribed_at);
    if (removed > stamp(data.bot_subscribed_at)) stats.legacyOptOut++;
    const account = canonical(d['tg_' + id], m);
    if (!dt(account)) {
      stats.unlinked++;
      continue;
    }
    if (access === 'allowed' && consent?.value === 'granted' && consent.at > removed) shadow.add(account);
  }
  stats.shadow = shadow.size;
  stats.shared = [...shadow].filter((x) => legacyCanonical.has(x)).length;
  stats.onlyOld = legacyCanonical.size - stats.shared;
  stats.onlyNew = shadow.size - stats.shared;
  stats.legacyCanonical = legacyCanonical.size;
  return stats;
}
function summarize(events, redirects) {
  const values = (type) => events.filter((e) => e.type === type);
  const times = (rows) => rows.reduce((sum, e) => sum + (e.n || 1), 0);
  const accounts = (rows) =>
    unique(rows.filter((e) => dt(e.account)).map((e) => canonical(e.account, redirects))).length;
  return {
    visitors: unique(values('visit').map((e) => e.installation)).length,
    authorized: accounts(events),
    registrations: accounts(values('registration_completed')),
    logins: times(values('login')),
    starts: unique(values('start').map((e) => e.person)).length,
    grants: times(values('consent').filter((e) => e.value === 'granted')),
    revocations: times(values('consent').filter((e) => e.value === 'revoked')),
    blocks: times(values('blocked').filter((e) => e.value === true)),
    sent: times(values('delivery').filter((e) => e.value === 'sent')),
    failed: times(values('delivery').filter((e) => e.value !== 'sent')),
    unsubscribed: times(events.filter((e) => topics.includes(e.type) && e.value === false)),
  };
}
function report(data, byDay, source = 'all') {
  const daily = Object.entries(byDay).map(([day, list]) => [
    day,
    list.filter((e) => e.type !== 'activity' && (source === 'all' || e.source === source)),
  ]);
  const diag = data.summary?.diagnostic || diagnose(data);
  return {
    ok: true,
    enabled: enabled(),
    hasEvents: daily.some(([, list]) => list.length),
    source,
    days: daily.map(([day, list]) => ({ day, ...summarize(list, data.account_redirects) })),
    total: summarize(
      daily.flatMap((x) => x[1]),
      data.account_redirects
    ),
    audience: data.summary?.audience || audience(data),
    diagnostic: data.summary?.diagnostic || {
      accounts: diag.accounts,
      redirects: diag.redirects,
      reverseOnly: diag.reverseOnly.length,
      forwardOnly: diag.forwardOnly.length,
      mismatches: diag.mismatches.length,
      poker: diag.poker.length,
      pokerAccounts: unique(diag.poker.flat()).length,
      telegram: diag.telegram.length,
    },
  };
}
const ci = require('./club-insights');
const { compact, activity } = require('./club-activity');
const caches = new WeakMap();
let busy = 0;
const waiting = [];
async function limited(fn) {
  if (busy >= 3) {
    if (waiting.length >= 100) throw Error('report_busy');
    await new Promise((resolve) => waiting.push(resolve));
  } else busy++;
  try {
    return await fn();
  } finally {
    if (waiting.length) waiting.shift()();
    else busy--;
  }
}
function cacheFor(db) {
  if (!caches.has(db)) caches.set(db, new Map());
  return caches.get(db);
}
function cached(cache, key, ttl, load) {
  if (!cache) return load();
  const old = cache.get(key);
  if (old && old.until > Date.now()) return old.promise;
  if (cache.size >= 128)
    for (const [k, v] of cache)
      if (v.until < Date.now() || (v.until !== Infinity && cache.size >= 128)) cache.delete(k);
  if (cache.size >= 128) throw Error('cache_busy');
  const entry = { until: Infinity };
  entry.promise = Promise.resolve()
    .then(load)
    .then(
      (value) => {
        entry.until = Date.now() + ttl;
        return value;
      },
      (err) => {
        cache.delete(key);
        throw err;
      }
    );
  cache.set(key, entry);
  return entry.promise;
}
function fullDate(today) {
  if (!enabled() || ci.percent() !== 100) return null;
  const date = process.env.CLUB_INSIGHTS_FULL_SINCE || '';
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
    date > today ||
    !Number.isFinite(Date.parse(date)) ||
    new Date(date).toISOString().slice(0, 10) !== date
  )
    return null;
  return date;
}
async function readReport(query, db = redis, now = Date.now(), useCache = false) {
  const n = Number(query.span || 7),
    source = query.source || 'all';
  if (![1, 7, 14, 30].includes(n) || !['all', ...sources].includes(source)) throw Error('bad_filter');
  if (
    process.env.CLUB_INSIGHTS_REPORTS === '0' ||
    (process.env.VERCEL && process.env.CLUB_INSIGHTS_REPORTS !== '1')
  )
    return { ok: true, disabled: true };
  const prefix = namespace(),
    today = mskDateKeyFromMs(now),
    fullSince = fullDate(today);
  const cache = useCache ? cacheFor(db) : null;
  const extra = query.activity === '1';
  const result = await cached(
    cache,
    prefix + 'period:' + JSON.stringify([today, n, source, extra, fullSince, ci.percent(), enabled()]),
    10000,
    async () => {
      const start = Date.now();
      const read = (key, set = false) =>
        limited(async () => {
          if (Date.now() - start > 10000) throw Error('report_timeout');
          const rows = await db[set ? 'sscanall' : 'hscanall'](key, {
            count: 1000,
            maxPages: 80,
            timeoutMs: 2500,
            throwOnError: true,
            context: 'club.insights.read',
          });
          if (!rows) throw Error('incomplete_read');
          return rows;
        });
      const base = await cached(cache, prefix + 'base', 60000, async () => {
        const data = {};
        await Promise.all(
          [...fields, ...collections, 'tables_subscribers', 'registry'].map(async (k) => {
            const key =
              k === 'tables_subscribers'
                ? 'poker21:table-subscriptions:club:users'
                : k === 'registry'
                ? prefix + k
                : P + k;
            const rows = await read(key, collections.includes(k) || k === 'tables_subscribers');
            data[k] =
              k === 'registry'
                ? Object.fromEntries(Object.entries(rows).map(([k, v]) => [k, JSON.parse(v)]))
                : rows;
          })
        );
        const { diagnostic, audience } = report(data, {});
        return {
          account_redirects: data.account_redirects,
          summary: { diagnostic, audience },
          at: Date.now(),
        };
      });
      const span =
        extra && fullSince
          ? Math.max(
              n,
              Math.min(n + 31, 1 + Math.round((Date.parse(today) - Date.parse(fullSince)) / 86400000))
            )
          : n;
      const days = Array.from({ length: span }, (_, i) => mskDateKeyFromMs(now - (span - 1 - i) * 86400000));
      const values = await Promise.all(
        days.map((day) =>
          cached(cache, prefix + day, day === today ? 20000 : 3600000, async () => {
            const rows = await read(prefix + 'day:' + day);
            return compact(Object.values(rows).map((v) => JSON.parse(v)));
          })
        )
      );
      const all = days.map((day, i) => [day, values[i]]);
      const out = report(base, Object.fromEntries(all.slice(-n)), source);
      out.fullSince = fullSince;
      out.percent = ci.percent();

      if (extra)
        out.activity = activity(all, n, source, (id) => canonical(id, base.account_redirects), fullSince);
      return { out, at: base.at };
    }
  );
  if (!useCache) return result.out;
  return {
    ...result.out,
    health: { age: Math.max(0, Math.floor((Date.now() - result.at) / 1000)), ...ci.metrics },
  };
}
module.exports = { readReport, diagnose, report, audience, fields, collections, fullDate };
