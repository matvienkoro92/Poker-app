const test = require('node:test');
const assert = require('node:assert/strict');
const { playerTitles } = require('../app-hall-trophies');

test('only earned milestones, months and years appear in the short player summary', () => {
  assert.deepEqual(playerTitles(1, 0, 0), []);
  assert.deepEqual(playerTitles(14, 1, 0), ['Игрок месяца']);
  assert.deepEqual(playerTitles(15, 0, 0), ['15 побед']);
  assert.deepEqual(playerTitles(69, 2, 0), ['50 побед', 'Игрок месяца ×2']);
  assert.deepEqual(playerTitles(249, 0, 1), ['100 побед', 'Чемпион года']);
  assert.deepEqual(playerTitles(251, 0, 2), ['250 побед', 'Чемпион года ×2']);
});

test('Longer shows earned milestones and monthly title count alongside level', () => {
  const { cardStats } = require('../lib/tournament-bet-garage');
  assert.deepEqual(cardStats(81, 50, 2), [['spade','81 ур.'], ['cup','50 побед'], ['crown','Игрок месяца ×2']]);
  assert.deepEqual(cardStats(35, 8, 0), [['spade','35 ур.']]);
  assert.deepEqual(cardStats(60, 16, 0), [['spade','60 ур.'], ['cup','15 побед']]);
});
