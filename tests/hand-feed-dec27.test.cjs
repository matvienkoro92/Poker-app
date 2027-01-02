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
  [23, 5015000, 514167, 0, [-2500000, -5000, -5000, -5000, 2515000]],
  [24, 9080, 0, 454, [4086, -4540]],
  [25, 7253334, 0, 0, [-3584167, -25000, -45000, -5000, -5000, 3669167, -5000]],
  [26, 15732500, 132500, 0, [8027500, -7500, -247500, -67500, -7705000]],
  [
    27,
    23550000,
    0,
    0,
    [-11640000, -30000, -30000, -150000, 11910000, -30000, -30000],
  ],
  [28, 740000, 0, 0, [20000, 20000, -10000, 0, 0, -30000]],
  [29, 326100, 0, 10000, [165050, -21000, -150050, -1000, -4000, 0]],
  [30, 16410000, 0, 0, [8405000, -20000, -20000, -20000, -340000, -8005000]],
  [31, 220318, 858, 22032, [-107009, -700, -1200, -200, -4200, 90277]],
  [32, 2515000, 0, 0, [1270000, 0, 0, -5000, -10000, -10000, -1245000]],
  [33, 7995000, 0, 0, [4037500, -10000, -50000, -3957500, -10000, -10000]],
  [34, 143864, 0, 14386, [57696, -200, -700, -1200, -70782, -200]],
  [
    35,
    15900000,
    290560,
    0,
    [8150000, -50000, -250000, -7750000, -50000, -50000],
  ],
  [
    36,
    6367500,
    0,
    0,
    [-3075000, -7500, 3292500, -67500, -67500, -67500, -7500],
  ],
  [37, 213010, 0, 21301, [-105455, -200, -700, -1200, 85254]],
  [38, 2860000, 0, 0, [-1410000, -5000, -35000, 1450000]],
  [39, 5942400, 0, 0, [162000, 162000, -284000, -20000, -20000]],
  [40, 125760, 0, 4401, [58479, -62880]],
  [41, 2155000, 0, 0, [-1000000, 0, -100000, -5000, -50000, 0, 1155000]],
  [42, 6643888, 0, 0, [-3276944, -7500, -7500, -67500, 3366944, -7500]],
  [43, 701664, 0, 0, [383332, -5000, -5000, -5000, -5000, -318332, -45000]],
  [44, 18993332, 0, 0, [9556666, -10000, -10000, -90000, -10000, -9436666]],
  [45, 16220002, 0, 0, [-7440001, -80000, -140000, -1100000, -20000, 8780001]],
  [46, 26393288, 0, 0, [-11971644, -130000, -2230000, -30000, -30000, -30000, 14421644]],
  [47, 16572230, 0, 0, [8346115, -30000, -30000, -30000, -30000, -8226115]],
  [48, 2590000, 0, 0, [-1280000, -10000, -20000, 0, 1310000, 0]],
  [49, 705000, 0, 0, [92500, -20000, -35000, 92500, -125000, -5000]],
  [50, 1820000, 0, 0, [1040000, -65000, -5000, -125000, -65000, -780000]],
  [51, 41109824, 0, 0, [20634912, -30000, -130000, -20474912]],
  [52, 183662148, 67649368, 0, [-90531074, 93131074, -2300000, -300000]],
  [53, 40330000, 0, 0, [-19940000, -30000, -30000, -30000, -130000, -230000, 20390000]],
  [54, 11016600, 0, 0, [5733300, -50000, -250000, -5283300, -50000, -50000, -50000]],
  [55, 27640000, 3680000, 0, [14420000, -100000, -100000, -13220000, -900000, -100000]],
  [56, 3655000, 0, 0, [-1450000, -170000, 2205000, -410000, -5000, -170000]],
  [57, 26370000, 1290000, 0, [-11610000, -50000, -1050000, 14760000, -2050000]],
  [58, 11360000, 1145000, 0, [5905000, -30000, -130000, -230000, -5455000, -30000, -30000]],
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

test("Poker21 #37–58 advice agrees with the trainer on all 88 streets", () => {
  const {
    decisions,
    evaluate,
    explainDecision,
    seatRoles,
  } = require("../hand-feed-catalog");
  for (let n = 37; n <= 58; n++) {
    const hand = hands.find((h) => h.number === n);
    if (n === 44 || n === 42) {
      assert.deepEqual(seatRoles(hand), [
        "MP+1",
        "CO",
        "BTN",
        "BB",
        "UTG",
        "MP",
      ]);
    }
    if (n === 44) {
      assert.equal(hand.recordedRiverBet, 11040000);
      assert.equal(hand.recordedRiverBet - hand.actions.at(-2)[2], 2923334);
    }
    for (const [phase, decision] of decisions(hand).entries()) {
      const key = hand.profile;
      const { recommended, target } = evaluate(key, { phase, bit: 0 });
      const answer = { phase, bit: recommended, size: target };
      const result = evaluate(key, answer);
      const lesson = explainDecision(key, answer, result);
      const context = n + "/" + phase;
      assert.equal(result.points, 100, context);
      assert.equal(
        hand.spots[phase][0],
        decision.options[recommended] + ".",
        context
      );
      assert.equal(lesson.detail, hand.spots[phase][1], context);
    }
  }
});
