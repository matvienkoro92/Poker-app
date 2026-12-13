const test = require('node:test');
const assert = require('node:assert/strict');
const {normalizeRaffleGroups, validRaffleRange, raffleRangeError, raffleLevelAllowed, runDraw, drawRaffleGroups} = require('../lib/raffle-core');
const range = {accessLevel:10, maxAccessLevel:19};
const prize = {count:4, prize:'Билет'};
const levels = [9,10,19,20];
function fixture(grouped) {
  return {status:'active',totalWinners:4,...(grouped ? {} : range),
    groups:normalizeRaffleGroups([{...prize,...(grouped ? range : {})}],4),
    participants:levels.map(level => ({userId:String(level),pokerPlusStatusLevel:level}))};
}
for (const grouped of [true,false]) {
  test('inclusive 10–19 for entry and both draw paths, group rule: '+grouped, () => {
    const raffle = fixture(grouped);
    assert.deepEqual(levels.map(level => !raffleRangeError(raffle,level)),[false,true,true,false]);
    assert.ok(raffleRangeError(raffle,20,1));
    assert.ok(raffleRangeError(raffle,10,1));
    assert.equal(raffleRangeError(raffle,11,1),null);
    const batch = fixture(grouped);
    runDraw(raffle);
    drawRaffleGroups(batch,[0]);
    for (const result of [raffle,batch]) assert.deepEqual(result.winners.map(w => w.pokerPlusStatusLevel).sort(),[10,19]);
  });
}
test('mixed ranges, inheritance, single level and open-ended access', () => {
  const groups = [prize,{...prize,accessLevel:20},{...prize,accessLevel:5,maxAccessLevel:5}];
  const raffle = {...range,groups};
  assert.deepEqual(groups.map(g => raffleLevelAllowed(raffle,g,20)),[false,true,false]);
  assert.deepEqual(groups.map(g => raffleLevelAllowed(raffle,g,5)),[false,false,true]);
  assert.ok(raffleRangeError(raffle,6));
  assert.equal(raffleRangeError(raffle,55),null);
  assert.ok(validRaffleRange(groups[2]));
  for (const maxAccessLevel of [0,9,10.5,56,'bad']) assert.ok(!validRaffleRange({...range,maxAccessLevel}));
});
