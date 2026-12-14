const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync(require.resolve('../app-raffles.js'), 'utf8');
const counts = source.slice(source.indexOf('  function drawPrizeCount('), source.indexOf('  function drawChance('));
const order = source.slice(source.indexOf('  function activeChooserOrder('), source.indexOf('  function renderRafflesActiveChooser('));
const sortCards = vm.runInNewContext(counts + order + 'activeChooserOrder', {
  pokerRafflesIsCashPrize: item => item.cash,
  activeRaffleIsTrainingCard: item => item.training
});

test('25 tickets appear before 5 even when the smaller raffle ends first', () => {
  const five = {totalWinners:5, endDate:'2026-12-14T12:00:00Z'};
  const many = {groups:[{count:'20'}, {count:5}], endDate:'2026-12-14T12:15:00Z'};
  const cash = {cash:true, totalWinners:100};
  const training = {training:true, totalWinners:200};
  const tied = {totalWinners:'5'};
  const sourceOrder = Object.freeze([five,cash,many,training,tied]);
  assert.deepEqual(sortCards(sourceOrder),[many,five,tied,cash,training]);
});
