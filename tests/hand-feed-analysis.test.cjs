const test = require("node:test");
const assert = require("node:assert/strict");
const vm = require("node:vm");
const fs = require("node:fs");
const { rank, icm, icmCall, analyze } =
  require("../hand-feed-analysis").handFeedAnalysis;
test("Compare 2000 seven-card matchups against the existing equilator", () => {
  const window = {};
  vm.runInNewContext(
    fs
      .readFileSync(require.resolve("../app-equilator"), "utf8")
      .split("function initEquilator")[0],
    { window }
  );
  let seed = 5;
  for (let trial = 0; trial < 2000; trial++) {
    const deck = Array.from({ length: 52 }, (_, i) => i);
    const take = () =>
      deck.splice((seed = (seed * 16807) % 2147483647) % deck.length, 1)[0];
    const board = Array.from({ length: 5 }, take);
    const first = [take(), take(), ...board],
      second = [take(), take(), ...board];
    const convert = (c) => ({ r: (c % 13) + 2, s: Math.floor(c / 13) });
    assert.equal(
      Math.sign(rank(first) - rank(second)),
      window.equilatorCompareHands(first.map(convert), second.map(convert))
    );
  }
});
test("ICM symmetric prizes, fold, win, loss and split", () => {
  assert.ok(Math.abs(icm([100, 100, 100], [60, 30, 0]) - 30) < 1e-8);
  const spot = {
    stacks: [50, 0],
    call: 50,
    pot: 150,
    complete: true,
    active: 2,
    opponent: 1,
    allin: true,
  };
  assert.equal(icmCall(spot), null);
  assert.deepEqual(icmCall({ ...spot, payouts: [100, 20] }), {
    fold: 40,
    win: 100,
    lose: 20,
    tie: 60,
  });
  assert.equal(icmCall({ ...spot, payouts: [100, 20], complete: false }), null);
});
test("HU deep 3-bet scenario ignores the actual showdown", () => {
  const s = {
    profile: "cashHuDeep3Bet",
    hero: "T♣ 6♣",
    board: [],
    phase: 0,
    active: 2,
  };
  const result = analyze(s);
  assert.deepEqual(result, analyze({ ...s, enemy: "A♠ A♥", outcome: -1 }));
  assert.ok(
    result.scenarios[0].value < 1 / 3 && result.scenarios[1].value > 1 / 3
  );
});
