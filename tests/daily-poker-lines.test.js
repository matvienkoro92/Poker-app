const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const source = require('node:fs').readFileSync(require.resolve('../app-daily-poker.js'), 'utf8');
const ctx = vm.createContext({});
vm.runInContext(source.slice(source.indexOf('  var dealLines ='), source.indexOf('  function revealCards(')), ctx);
const hand = (a,b,suited) => [{rank:a,suit:'s'}, {rank:b,suit:suited?'s':'h'}];

test('K10 always calls out Emil', () => {
  for (const suited of [true,false]) {
    const cards = hand('K','10',suited);
    for (const order of [cards, cards.slice().reverse()]) {
      assert.equal(ctx.openingHandLine(order), 'Масть Эмиля в моих руках!');
    }
  }
});

for (const [group,a,b,suited] of [
  ['trash','7','2'], ['pair','10','10'], ['premium','A','K',true],
  ['suited','8','7',true], ['connected','9','10'], ['other','K','6']
]) {
  test(group + ' matches both orders without repeating', () => {
    const cards = hand(a,b,suited);
    const first = ctx.openingHandLine(cards);
    const second = ctx.openingHandLine(cards.reverse());
    assert.ok(ctx.dealLines[group].includes(first));
    assert.ok(ctx.dealLines[group].includes(second));
    assert.notEqual(first,second);
  });
}
