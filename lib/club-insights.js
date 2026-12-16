'use strict';
const crypto = require('node:crypto');
const { mskDateKeyFromMs } = require('./player-crm-utils');
const { pipeline } = require('./redis');

const sources = [
  'miniapp',
  'web',
  'pwa',
  'email',
  'bot_code',
  'widget',
  'telegram',
  'crm',
  'gazette',
  'rating',
  'raffle',
  'unknown',
];
const topics = ['gazette', 'rating', 'raffle', 'tournament_bet', 'private_cash', 'tables'];
function namespace(generation = process.env.CLUB_INSIGHTS_GENERATION || 'v1') {
  if (!/^[a-z0-9_-]{1,32}$/.test(generation)) throw Error('invalid_generation');
  return 'poker_app:club_insights:' + generation + ':';
}
const enabled = () => process.env.CLUB_INSIGHTS_ENABLED === '1';
const percent = () => {
  const n = Number(process.env.CLUB_INSIGHTS_PERCENT ?? 100);
  return Number.isFinite(n) && n >= 0 && n <= 100 ? n : 0;
};
function included(id) {
  return (
    enabled() && !!id && parseInt(digest('club-v1:' + id).slice(0, 8), 16) / 4294967296 < percent() / 100
  );
}
const metrics = { dropped: 0, failed: 0, duplicates: 0, written: 0 };
let inflight = 0;
function background(work) {
  if (!enabled()) return;
  if (inflight >= 12) {
    metrics.dropped++;
    console.warn('club_insights_overload');
    return;
  }
  inflight++;
  const task = new Promise((resolve) => setImmediate(resolve))
    .then(work)
    .catch(() => {
      metrics.failed++;
      console.warn('club_insights_failed');
    })
    .finally(() => inflight--);
  if (process.env.VERCEL)
    try {
      require('@vercel/functions').waitUntil(task);
    } catch {
      console.warn('club_insights_wait_unavailable');
    }
}
const digest = (value) => crypto.createHash('sha256').update(String(value)).digest('hex');
const validId = (id) => /^[1-9]\d{0,15}$/.test(String(id)) && Number.isSafeInteger(Number(id));

// One atomic append plus the last observation per independent field. A repeated
// webhook or registration must not become a second event, even across midnight.
const APPEND = `
if redis.call('EXISTS',KEYS[1]) == 1 then return -1 end
if ARGV[4] ~= '' and redis.call('HSETNX',KEYS[2],ARGV[4],ARGV[1]) == 0 then return 0 end
if ARGV[1] ~= ARGV[4] and ARGV[4] ~= '' and redis.call('HSETNX',KEYS[2],ARGV[1],'1') == 0 then return 0 end
if redis.call('HSETNX',KEYS[3],ARGV[1],ARGV[2]) == 0 then return 0 end
redis.call('HSET',KEYS[4],ARGV[3],'1')
if redis.call('TTL',KEYS[3]) < 0 then
 local at=cjson.decode(ARGV[2]).at
 redis.call('EXPIREAT',KEYS[3],(math.floor((at-10800000)/86400000)+91)*86400+10800)
end
for i=5,#ARGV,2 do
 local old=redis.call('HGET',KEYS[5],ARGV[i])
 local fresh=cjson.decode(ARGV[i+1])
 if not old or cjson.decode(old).at <= fresh.at then redis.call('HSET',KEYS[5],ARGV[i],ARGV[i+1]) end
end
return 1`;

function appendCommand(event, id, once, fields = {}, prefix = namespace()) {
  const day = mskDateKeyFromMs(event.at);
  return [
    'EVAL',
    APPEND,
    '5',
    ...['frozen', 'once', 'day:' + day, 'days', 'registry'].map((k) => prefix + k),
    digest(id),
    JSON.stringify(event),
    day,
    once ? digest(once) : '',
    ...Object.entries(fields).flatMap(([field, value]) => [
      event.person + ':' + field,
      JSON.stringify({ value, at: event.at, source: event.source }),
    ]),
  ];
}
async function observe(make, run = pipeline) {
  if (!enabled()) return;
  try {
    const command = make();
    if (!command) return;
    const event = JSON.parse(command[9]);
    if (!included(event.account || event.installation || 'tg:' + event.person)) return;
    const rows = await run([command], { throwOnError: true, timeoutMs: 400, context: 'club.insights' });
    if (run === pipeline) measure(rows);
    if (rows?.[0]?.result === -1) console.warn('club_insights_frozen');
  } catch {
    metrics.failed++;
    console.warn('club_insights_write_failed');
  }
}
function measure(rows) {
  for (const row of rows || []) {
    if (row.result === 1) metrics.written++;
    else if (row.result === 0) metrics.duplicates++;
    else metrics.failed++;
  }
}
function recordLogin(account, source, created, token, grant) {
  if (!included(account)) return;
  background(async () => {
    const commands = [];
    const collect = async (list) => {
      commands.push(...list);
      return [];
    };
    await auth(account, source, created, token, collect);
    if (grant && validId(grant.id) && Number.isFinite(grant.at) && grant.at > 0) {
      const id = String(grant.id),
        op = 'write_allowed:' + id + ':' + token;
      commands.push(
        appendCommand({ person: id, type: 'write_allowed', value: true, source, at: grant.at }, op, op, {
          write_allowed: true,
          access: 'allowed',
        })
      );
    }
    if (commands.length)
      measure(
        await pipeline(commands, { throwOnError: true, timeoutMs: 400, context: 'club.insights.login' })
      );
  });
}
const actions = new Set([
  'villa',
  'foreign_villa',
  'foreign_profile',
  'room_hall',
  'room_lounge',
  'room_living',
  'room_billiards',
  'room_garage',
  'wardrobe',
  'clothes',
  'vehicle',
  'appearance',
  'chess',
  'nards',
  'billiards',
  'darts',
]);
const stages = ['keys', 'look', 'map', 'garage', 'social', 'gift', 'card', 'tip0', 'tip1', 'tip2'];
function activity(body, account, identity, run) {
  if (!/^ID\d{6}$/.test(account) || !included(account)) return;
  const section = body.type === 'section_opened';
  const name = section ? body.section : body.action;
  const id = body.event_id;
  if (typeof id !== 'string' || !/^[a-zA-Z0-9_-]{1,128}$/.test(id) || typeof name !== 'string') return;
  if (
    section
      ? !/^[a-z0-9-]{1,64}$/.test(name)
      : !actions.has(name) &&
        !/^tour_(seen|done|skip)_(keys|look|map|garage|social|gift|card|tip[012])$/.test(name) &&
        !/^tour2_(seen|done|skip|interrupt|complete)_(entry|guest|keys|contact|look|map|garage|social|gift|card|tip[012]|finish)$/.test(name)
  )
    return;
  const source = identity?.rawInitData ? 'miniapp' : body.surface === 'pwa' ? 'pwa' : 'web';
  const event = {
    type: 'activity',
    account,
    source,
    at: Date.now(),
    name: section ? 'section:' + name : name,
    mode: ['manual', 'auto'].includes(body.mode) ? body.mode : 'unknown',
  };
  const op = 'activity:' + account + ':' + id;
  return observe(() => appendCommand(event, op, op), run);
}
function auth(account, source, created, token, run) {
  return observe(() => {
    if (!/^ID\d{6}$/.test(account) || !sources.includes(source)) return;
    const type = created ? 'registration_completed' : 'login';
    const proof = 'login:' + account + ':' + source + ':' + (token || crypto.randomUUID());
    return appendCommand(
      { type, source, account, at: Date.now() },
      created ? 'join:' + account : proof,
      proof
    );
  }, run);
}
function session(body, account, identity, run) {
  return observe(() => {
    const installation = body.installation_id || body.installationId;
    const sessionId = body.session_id || body.sessionId;
    if (!installation || !sessionId) return;
    const source = identity?.rawInitData
      ? 'miniapp'
      : ['web', 'pwa', 'miniapp'].includes(body.surface)
      ? body.surface
      : 'unknown';
    const at = Date.now();
    const op = JSON.stringify([installation, sessionId, account || '', source, mskDateKeyFromMs(at)]);
    return appendCommand(
      { type: 'visit', source, account: account || '', installation: digest(installation), at },
      op,
      op
    );
  }, run);
}
function telegram(person, type, value, source = 'telegram', key = '', at = Date.now(), run) {
  return observe(() => {
    person = String(person);
    if (!validId(person) || !sources.includes(source)) return;
    const fields = { [type]: value };
    if (['start', 'write_allowed', 'inbound'].includes(type)) fields.access = 'allowed';
    else if (type === 'blocked') fields.access = value ? 'blocked' : 'unknown';
    else if (type === 'delivery') {
      if (value === 'sent') {
        fields.access = 'allowed';
        fields.lastSuccess = true;
      }
      if (value === 'user_blocked') fields.access = 'blocked';
      if (value === 'cannot_initiate') fields.access = 'unknown';
    } else if (type === 'consent') {
      if (!['granted', 'revoked'].includes(value)) return;
    } else if (!topics.includes(type) && type !== 'legacy_optout') return;
    const id = key ? [type, person, key].join(':') : crypto.randomUUID();
    return appendCommand({ type, person, value, source, at }, id, key ? id : '', fields);
  }, run);
}
// Reserved for an explicit, authenticated preference change. No public endpoint
// in stage one. /start, successful delivery and topic choices never imply consent.
function consent(id, choice, operationId, run) {
  if (!operationId) return;
  return telegram(id, 'consent', choice, 'telegram', operationId, Date.now(), run);
}
function webhook(update, run) {
  const change = update.my_chat_member,
    msg = update.message;
  const key = String(update.update_id ?? '');
  if (change?.chat?.type === 'private') {
    const status = change.new_chat_member?.status;
    if (['kicked', 'left', 'member'].includes(status))
      return telegram(
        change.chat.id,
        'blocked',
        status !== 'member',
        'telegram',
        key,
        change.date * 1000 || Date.now(),
        run
      );
  }
  if (msg?.chat?.type !== 'private' || msg.from?.is_bot || msg.from?.id !== msg.chat.id) return;
  const type = msg.write_access_allowed
    ? 'write_allowed'
    : /^\/start(?:@\w+)?(?:\s|$)/i.test(msg.text || '')
    ? 'start'
    : 'inbound';
  return telegram(msg.chat.id, type, true, 'telegram', key, msg.date * 1000 || Date.now(), run);
}
// Store no raw Telegram error text, tokens, chat contents or campaign copy.
function delivery(id, result, campaign, run, source = 'crm') {
  const value = result?.ok
    ? 'sent'
    : result?.cannotInitiate
    ? 'cannot_initiate'
    : result?.hint === 'user_blocked' || /bot was blocked/i.test(result?.error || '')
    ? 'user_blocked'
    : result?.hint === 'rate_limited'
    ? 'rate_limited'
    : 'failed';
  return telegram(
    id,
    'delivery',
    value,
    source,
    campaign && value === 'sent' ? source + ':' + campaign : '',
    Date.now(),
    run
  );
}
// Keep Redis latency out of the existing per-recipient dispatch loop.
function deliveryBatch(source, campaign, run = pipeline) {
  const queue = [];
  return {
    record(id, result) {
      if (!enabled()) return;
      // observe builds the command synchronously before awaiting the runner.
      return delivery(
        id,
        result,
        campaign,
        (commands) => {
          queue.push(...commands);
          return [];
        },
        source
      );
    },
    flush() {
      if (run === pipeline) {
        if (queue.length) background(flushQueue);
        return;
      }
      return flushQueue();
    },
  };
  async function flushQueue() {
    while (queue.length) {
      try {
        const rows = await run(queue.splice(0, 40), {
          throwOnError: true,
          timeoutMs: 1500,
          context: 'club.insights.results',
        });
        if (run === pipeline) measure(rows);
        if (rows?.some((r) => r.result === -1)) console.warn('club_insights_frozen');
      } catch {
        metrics.failed++;
        metrics.dropped += queue.length;
        console.warn('club_insights_results_failed');
        return;
      }
    }
  }
}
module.exports = {
  background,
  recordLogin,
  included,
  percent,
  activity,
  stages,
  actions,
  metrics,
  deliveryBatch,
  enabled,
  namespace,
  auth,
  session,
  telegram,
  webhook,
  delivery,
  consent,
  topics,
  sources,
  validId,
  appendCommand,
};
