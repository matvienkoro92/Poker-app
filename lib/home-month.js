'use strict';

const ranking = require('./club-honors-ranking');
const portraits = require('./home-month-art.json');
function portrait(row) {
  const key = ranking.key(row?.nick || '').toLowerCase();
  return Object.hasOwn(portraits, key) ? portraits[key] : '';
}
const poker = require('./club-honors-poker.json');
const { period } = require('./club-honors');

// Public cards need only two display names. Never issue awards, read profiles
// or expose account IDs, individual game results or equipment on this route.
function summarize(month, data) {
  const player = ranking.month(data, month).rows[0];
  const hero = ranking.rows(ranking.specs(data).find(s => s.key === 'dayHero'), month)[0];
  return { ok: true, month, player: player?.nick || '', hero: hero?.nick || '', playerArt: portrait(player), heroArt: portrait(hero) };
}

let pending;
async function read(now = new Date()) {
  const { month, year } = period(now);
  const key = String(month).padStart(2, '0') + '.' + year;
  if (pending?.month === key && pending.until > Date.now()) return pending.promise;
  const entry = { month: key, until: Date.now() + 30000 };
  entry.promise = (async () => {
    const { commands } = require('./board-games-service');
    const [pool, nards] = await Promise.all([
      require('./billiards-achievements').read(commands),
      require('./nards-achievements').read(commands, { migration: false })
    ]);
    if (!Array.isArray(pool?.goldenBall) || !Array.isArray(nards?.nardsKing)) throw Error('Incomplete game rankings');
    return summarize(key, { ...poker.data, ...pool, ...nards });
  })().catch(error => {
    if (pending === entry) pending = null;
    throw error;
  });
  pending = entry;
  return entry.promise;
}

module.exports = { read, summarize };
