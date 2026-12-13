'use strict';
const {usesBonusPrizes} = require('./nards-tournament-recurring');
const prefix = 'poker_app:nards-tournaments:v1:';
const cursorKey = prefix + 'villa-backfill:v1';
const key = accountId => prefix + 'villa-wins:' + accountId;

function award(t) {
  if (t.status !== 'completed' || !t.winnerId) return null;
  const winner = t.entries.find(e => e.id === t.winnerId && !e.withdrawn);
  if (!winner?.accountId) return null;
  const ticket = t.prizeKind === 'tickets';
  const amount = ticket ? t.prizeAmounts?.[0] : t.paymentPlan?.find(op => op.key === 'prize:' + winner.id)?.amount;
  const record = {
    title: t.title, date: t.finishedAt || t.startsAt || t.createdAt,
    players: t.entries.filter(e => !e.withdrawn).length,
    amount: amount || 0, unit: ticket ? (usesBonusPrizes(t) ? 'bonus' : 'ticket') : 'chips'
  };
  return [key(winner.accountId), t.id, JSON.stringify(record)];
}

// One bounded batch per scheduled sweep. Newer checkpoints always win over the import.
let finished = false;
async function backfill(redis) {
  if (finished) return;
  const [cursor] = await redis([['GET', cursorKey]]);
  if (cursor === 'done') { finished = true; return; }
  const end = cursor == null ? -1 : Number(cursor);
  const [ids, size] = await redis([['ZRANGE', prefix+'index', end === -1 ? -20 : Math.max(0,end-19), end], ['ZCARD',prefix+'index']]);
  const rows = ids.length ? await redis([['MGET', ...ids.map(id => prefix+id)]]) : [[]];
  const writes = rows[0].filter(Boolean).map(raw => award(JSON.parse(raw))).filter(Boolean)
    .map(args => ['HSETNX', ...args]);
  if (writes.length) await redis(writes);
  const next = (end === -1 ? size - 1 : end) - 20;
  await redis([['SET', cursorKey, next < 0 ? 'done' : next]]);
}

async function read(accountId, redis) {
  const [rows] = await redis([['HVALS', key(accountId)]]);
  return (rows || []).map(raw => JSON.parse(raw)).sort((a,b) => b.date - a.date);
}
module.exports = {award, backfill, read};
