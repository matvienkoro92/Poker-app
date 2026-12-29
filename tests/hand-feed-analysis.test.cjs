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

const { compare } = require("../hand-feed-analysis").handFeedAnalysis;
const scenarios = [{value:.2, combos:40}, {value:.4, combos:100}];
test("Decision EV uses only new chips, including raises after a posted blind", () => {
  const spot = {pot:900, call:200, active:2, behind:1800, phase:1};
  const move = {paid:100, high:300, min:500, max:2100, size:800, raise:true};
  const ev = fraction => compare(spot, move, {scenarios}, fraction);
  assert.equal(ev(0).price, 200/1100);
  assert.deepEqual(ev(0).passive,[20,240]);
  const raise = fraction => ev(fraction).rows.find(r => r.target === 800);
  // Add 700 to raise, opponent matches another 500. 60% can fold.
  assert.equal(raise(0).ev, 140);
  assert.equal(raise(1).ev, 428);
  assert.equal(raise(.5).ev, 284);
  assert.equal(raise(.5).threshold, .6 * 100 / 288);
  assert.equal(ev(1).fold,.6);
});
test("A pure bluff needs half the folds for a pot bet; check retains showdown value", () => {
  const spot = {pot:100,call:0,active:2,phase:3,behind:100};
  const bet = {paid:0,high:0,min:10,max:100,size:100};
  const air = scenarios.map(s => ({...s,value:0}));
  const view = compare(spot,bet,{scenarios:air},1);
  assert.equal(view.rows.at(-1).threshold,.5);
  assert.equal(view.rows.at(-1).ev,20);
  assert.equal(compare({...spot,active:3},bet,{scenarios}).rows.length,0);
});
test("Tournament all-in: weighted ICM includes split pots only with known prizes", () => {
  const spot = {pot:150,call:50,active:2,allin:true};
  const mixed = scenarios.map(s=>({...s,wins:.25,ties:.5,value:.5}));
  assert.equal(compare(spot,{}, {scenarios:mixed}).icmDelta,null);
  const view=compare(spot,{}, {scenarios:mixed,icm:{win:100,tie:60,lose:20,fold:40}});
  assert.deepEqual(view.icmDelta,[20,20]);
  assert.deepEqual(view.rows.map(r=>r.ev),[0,50]);
});
test("Different assumptions for the same visible cards never share cached results", () => {
  const s = {hero:"J♠ 8♠",board:["Q♥","4♣","T♠","3♠","4♠"],phase:3,active:2};
  assert.equal(analyze({...s,ranges:"QQ | AA"}).scenarios[0].value,0);
  assert.equal(analyze({...s,ranges:"AA | QQ"}).scenarios[0].value,1);
});

test("Rating benchmark follows equity, is independent of slider changes and ignores future cards", () => {
  const { position, guidance, evaluate } = require("../hand-feed-catalog");
  const { snapshot, pending } = position("pick9218",2);
  assert.deepEqual(snapshot.board, ["Q♥","4♣","T♠","3♠"]);
  assert.equal(snapshot.call,50000);
  assert.equal(snapshot.pot,100000);
  const a = {phase:2,bit:1};
  const fixed = evaluate("pick9218",a);
  const engine = require("../hand-feed-analysis").handFeedAnalysis;
  const model = engine.analyze(snapshot);
  const rows = engine.compare(snapshot,pending,model).rows.filter(r=>r.target);
  assert.ok(rows.at(-1).fold > rows[0].fold);
  for (const f of [0,1]) engine.compare(snapshot,pending,model,f);
  assert.deepEqual(evaluate("pick9218",a),fixed);
  const strong = engine.evaluate({...snapshot,ranges:"QQ | TT"},pending,guidance.pick9218[2],a);
  assert.equal(fixed.points,100);
  assert.equal(strong.points,56);
  assert.ok(strong.points < 65 && strong.cases.every(c => c.chosen.ev < 0));
  assert.equal(strong.best.label,"Пас");
});
