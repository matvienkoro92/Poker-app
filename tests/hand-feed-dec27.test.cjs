const test = require("node:test");
const assert = require("node:assert/strict");
const {
  hands,
  checkpoints,
  frame,
  settlement,
} = require("../hand-feed-catalog");
const { analyze, rank } = require("../hand-feed-analysis").handFeedAnalysis;

// Anonymous Poker21 balances, rotated to the hero. All amounts in hundredths.
// Archive number, contested pot, unmatched chips, explicit fee, seat deltas.
const exported = [
  [16, 78066666, 2133334, 0, [899967, -650000, -1150000, 900033]],
  [17, 3760000, 0, 0, [-1875000, 0, 0, -10000, 1885000, 0]],
  [18, 3260000, 370000, 0, [-1620000, 0, 0, -20000, 0, 0, 1640000]],
  [19, 442948, 0, 44295, [184679, -6000, -1000, -211974, -6000, -6000]],
  [20, 118100, 8450, 11810, [-58500, -200, -200, -700, 46790]],
  [21, 365996488, 0, 0, [-178298244, -1000000, -1800000, -6600000, 187698244]],
  [22, 275320000, 0, 0, [137660000, -137660000]],
];
function cards(text) {
  return text
    .split(" ")
    .map(([r, s]) => "23456789TJQKA".indexOf(r) + 13 * "♣♦♥♠".indexOf(s));
}
for (const [number, pot, excess, commission, deltas] of exported) {
  const h = hands.find((hand) => hand.number === number);
  test("Poker21 #" + number + " showdown and every seat balance", () => {
    const b = cards(h.board),
      hero = cards(h.hole),
      enemy = cards(h.enemy);
    assert.equal(new Set([...hero, ...enemy, ...b]).size, 9);
    assert.equal(
      Math.sign(rank(hero.concat(b)) - rank(enemy.concat(b))),
      h.outcome
    );
    const result = settlement(h);
    assert.equal(result.pot, pot);
    assert.equal(result.excess, excess);
    assert.equal(h.commission ?? 0, commission);
    const net = result.players.map((p, i) => p.stack - h.stacks[i]);
    for (const { seat, amount } of result.awards) net[seat] += amount;
    assert.deepEqual(net, deltas);
  });
  test("Poker21 #" + number + " playable scenarios on all streets", () => {
    const points = checkpoints(h);
    assert.equal(points.length, 4);
    for (const at of points) {
      const { players, phase, pending, callPrice, pot } = frame(h, at);
      assert.ok(pending.options.includes(pending.actual));
      if (pending.actual === "Колл") assert.equal(pending.amount, callPrice);
      if (phase === 3 && pending.options.length === 2 && callPrice)
        assert.equal(pot + callPrice, settlement(h).pot);
      assert.ok(
        h.story.questions[phase] && h.spots[phase][0] && h.spots[phase][1]
      );
      const { scenarios } = analyze({
        profile: h.profile,
        hero: h.hole,
        phase,
        board: h.board.split(" ").slice(0, phase ? phase + 2 : 0),
        active: players.filter((p) => !p.fold).length,
        ranges: h.spots[phase][2],
      });
      assert.equal(scenarios.length, 2);
      assert.ok(scenarios[1].combos > scenarios[0].combos);
      for (const scenario of scenarios)
        assert.ok(scenario.value >= 0 && scenario.value <= 1);
    }
  });
}
