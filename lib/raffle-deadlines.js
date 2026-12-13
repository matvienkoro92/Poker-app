'use strict';
const KEY = 'poker_app:raffle_ready_deadlines:v1';

// Each round has its own member. Completing one job must not erase the next round.
function deadlineWrites(id, raffle) {
  const deadlines = new Set();
  for (const w of raffle.winners || []) {
    const ms = Date.parse(w?.winnerReadyDeadlineAt);
    if (!Number.isFinite(ms) || w.winnerReadyExpired || w.winnerBurned ||
        String(w.winnerReady).toLowerCase() === 'true' || w.winnerStatus === 'ok') continue;
    deadlines.add(ms);
  }
  return [...deadlines].map(ms => ['ZADD', KEY, ms, JSON.stringify([id, ms])]);
}

async function wakeAt(ms, base, env = process.env, publish = fetch) {
  if (!base || !env.QSTASH_TOKEN || !env.CRON_SECRET) return false;
  const seconds = Math.ceil(ms / 1000);
  const url = (env.QSTASH_URL || 'https://qstash.upstash.io').replace(/\/$/, '') +
    '/v2/publish/' + base + '/api/cron-raffles';
  const response = await publish(url, {
    method:'POST', body:JSON.stringify({readyDeadlines:true}), signal:AbortSignal.timeout(2500),
    headers:{Authorization:'Bearer '+env.QSTASH_TOKEN, 'Content-Type':'application/json',
      'Upstash-Not-Before':String(seconds), 'Upstash-Deduplication-Id':'raffle-ready-'+seconds,
      'Upstash-Forward-X-Cron-Secret':env.CRON_SECRET}
  });
  return response.ok;
}

async function drain(redis, settle, now = Date.now()) {
  const run = async cmd => {
    const [row] = await redis([cmd], {throwOnError:true,context:'raffles.readyDeadlines'});
    if (row?.result == null || row.error) throw Error('Deadline storage unavailable');
    return row.result;
  };
  const jobs = await run(['ZRANGEBYSCORE', KEY, '-inf', now, 'LIMIT', 0, 25]);
  const groups = new Map();
  for (const member of jobs) {
    const [id] = JSON.parse(member);
    if (!groups.has(id)) groups.set(id, []);
    groups.get(id).push(member);
  }
  const results = await Promise.allSettled([...groups].map(async ([id, members]) => {
    await settle(id, new Date(now));
    await run(['ZREM', KEY, ...members]);
  }));
  if (results.some(r => r.status === 'rejected')) throw Error('Raffle deadlines pending retry');
  return groups.size;
}
module.exports = {deadlineWrites,wakeAt,drain};
