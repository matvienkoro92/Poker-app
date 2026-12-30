const test = require("node:test");
const assert = require("node:assert/strict");
const { buildPrizeRanking } = require("../lib/club-prize-ranking");

test("Prize standings combine linked names, keep kopecks and include unplaced payouts", () => {
  const { players, latest } = buildPrizeRanking([
    {date:"2025-12-30", nick:"Waaar", reward:100.02, place:1},
    {date:"2026-01-03", nick:"Waaarr", reward:1.75, place:0},
    {date:"2026-01-03", nick:"Waaar", reward:5, place:1, tournament:"Дневной итог"},
    {date:"2026-01-03", nick:"Waaar", reward:0, place:2}
  ]);
  assert.equal(latest,"2026-01-03");
  assert.equal(players.length,1);
  assert.deepEqual(players[0].aliases,["waaarr"]);
  assert.deepEqual(players[0].months,{"2025-12":[10002,1,0,0],"2026-01":[675,0,0,0]});
});

test("The duplicate April event counts once, other equal payouts remain separate", () => {
  const event = {date:"2026-04-13", nick:"Waaar", reward:19100, place:1, tournament:"DV Rebuy"};
  const other = {...event,date:"2026-04-14"};
  const result = buildPrizeRanking([event,event,other,other]);
  assert.deepEqual(result.players[0].months["2026-04"],[5730000,3,0,0]);
});
