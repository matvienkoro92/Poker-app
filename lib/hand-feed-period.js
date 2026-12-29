"use strict";

const { grade, position, sizeFromBB, guidance } = require("../hand-feed-catalog");

// Pin the actual score function, not just a version label. For a wager, encode
// only the first hundredth of a BB of each consecutive run of equal scores.
function compileHand(id) {
  return guidance[id].map(({ sizedBit }, phase) => {
    const { snapshot: s, pending: d } = position(id, phase);
    const moves = d.options.map((_, bit) =>
      bit === sizedBit ? null : grade(id, { phase, bit })
    );
    const bands = [];
    if (sizedBit !== -1) {
      const first = Math.round(d.min * 100 / s.bb);
      const last = Math.round(d.max * 100 / s.bb);
      for (let tick = first; tick <= last; tick++) {
        const size = sizeFromBB(id, phase, tick / 100);
        if (size == null) throw Error("Invalid wager in " + id);
        const value = grade(id, { phase, bit: sizedBit, size });
        if (value !== bands.at(-1)) bands.push(tick, value);
      }
    }
    return { moves, bands, bb: s.bb };
  });
}

function pinnedGrade(hand, phase, answer) {
  const { moves, bands, bb } = hand[phase];
  if (answer.size == null) return moves[answer.bit];
  const tick = Math.round(answer.size * 100 / bb);
  for (let i = bands.length - 2; i >= 0; i -= 2)
    if (tick >= bands[i]) return bands[i + 1];
  throw Error("Size outside pinned hand");
}

function periodStorage(run, prefix) {
  const cached = new Map();
  const key = week => prefix + "rules:" + week.start;
  // The Monday job pins the catalog. Also pin a newly published hand on
  // first use, including deployments part way through a week.
  async function pin(week, id) {
    const k = key(week);
    if (cached.get(id)?.key === k) return cached.get(id).hand;
    let [raw] = await run(["HGET", k, id]);
    if (raw == null) {
      const hand = compileHand(id);
      const [created] = await run(["HSETNX", k, id, JSON.stringify(hand)]);
      if (Number(created) === 1) return remember(hand);
      [raw] = await run(["HGET", k, id]);
    }
    return remember(JSON.parse(raw));
    function remember(hand) {
      if (!Array.isArray(hand) || hand.length !== 4) throw Error("Invalid hand rubric");
      cached.set(id, { key: k, hand });
      return hand;
    }
  }
  async function start(week, ids) {
    const k = key(week);
    const [existing] = await run(["HKEYS", k]);
    const missing = ids.filter(id => !(existing || []).includes(id));
    for (let i = 0; i < missing.length; i += 10)
      await run(...missing.slice(i, i + 10).map(id => ["HSETNX", k, id, JSON.stringify(compileHand(id))]));
  }
  // Two closing jobs or a simultaneous request for the previous leaderboard
  // must return the very same result. Never store names or answer histories.
  async function final(week, calculate) {
    const k = prefix + "final:" + week.start;
    const [raw] = await run(["GET", k]);
    if (raw != null) return JSON.parse(raw);
    const snapshot = await calculate();
    const [ok] = await run(["SET", k, JSON.stringify(snapshot), "NX"]);
    if (ok === "OK") return snapshot;
    const [winner] = await run(["GET", k]);
    if (!winner) throw Error("Missing final leaderboard");
    return JSON.parse(winner);
  }
  return { pin, start, final };
}
module.exports = { periodStorage, pinnedGrade, compileHand };
