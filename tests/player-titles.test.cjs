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

test('Longer shows the latest awarded month across years regardless of Redis order', () => {
  const { latestMonthTitle } = require('../lib/tournament-bet-garage');
  assert.equal(latestMonthTitle([]), '');
  assert.equal(latestMonthTitle(['11.2026','12.2025','02.2026','13.2026']), 'ИГРОК МЕСЯЦА · НОЯБРЬ 2026');
});
