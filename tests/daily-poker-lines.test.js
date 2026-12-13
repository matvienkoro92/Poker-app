const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const source = require('node:fs').readFileSync(require.resolve('../app-daily-poker.js'), 'utf8');
const commentary = source.slice(source.indexOf('  var dealLines ='), source.indexOf('  function revealCards('));
let ctx;
test.beforeEach(() => {
  ctx = vm.createContext({});
  vm.runInContext(commentary, ctx);
});
const hand = (a,b,suited) => [{rank:a,suit:'s'}, {rank:b,suit:suited?'s':'h'}];

test('K10 always calls out Emil', () => {
  for (const suited of [true,false]) {
    const cards = hand('K','10',suited);
    for (const order of [cards, cards.slice().reverse()]) {
      assert.match(ctx.openingHandLine(order), /Эмил/);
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

const cards = str => str.split(' ').map(c => ({
  rank:c.slice(0,-1), suit:({h:'hearts',s:'spades',c:'clubs',d:'diamonds'})[c.slice(-1)]
}));
test('street commentary follows the visible hand and distinguishes shared combinations', () => {
  for (const [kind, example] of Object.entries({
    top:'8h Kh 4c Qh Ks', lower:'8h Kh 8c Qh 2s', over:'Kh Ks 2h 4c Qd',
    pocket:'8s 8h Kc 4d 2s', set:'8s 8h 8c 4d 2s', trips:'8s Kh 8c 8d 2s',
    boardTrips:'8s Kh 2c 2d 2s', boardPair:'8s Kh 2c 2d 5s', two:'8h Kh 8c Ks 2s',
    boardTwo:'8s Kh 2c 2d 5s 5d', full:'8s 8h 8c 4d 4s', quads:'8s 8h 8c 4d 8d',
    boardQuads:'8s Kh 2c 2d 2s 2h', straight:'Ah 2s 3d 4c 5s', flush:'Ah 8h 4h 2h Kh',
    straightFlush:'Ah 2h 3h 4h 5h', royal:'10s Js Qs Ks As',
    straightFlushDraw:'7h 8h 9h 10h 2s', combo:'7h 8h 9c 10h 2h',
    gut:'Ah 2s 4c 5d Ks', double:'7c 8s 9h 10c Kd', flushDraw:'Ah 8h 4h 2h Ks',
    pairFlush:'8h Kh 4c Qh Ks 2h', boardFlush:'8s Kc 2h 4h Qh 9h',
    air:'2c 7d 9h Qh As', overs:'As Kh 9d 6c 2s'
  })) {
    const all=cards(example), hole=all.slice(0,2), board=all.slice(2);
    ctx.openingHandLine(hole);
    assert.equal(ctx.streetRead(hole,board).kind,kind,example);
    assert.doesNotMatch(ctx.streetLine(hole,board),/undefined|null/);
  }
});
test('king pair on flop becomes hearts draw or trips according to turn', () => {
  const hole=cards('8h Kh'), board=cards('4c Qh Ks');
  assert.equal(ctx.streetRead(hole,board).pair,'K');
  assert.equal(ctx.streetRead(hole,board).kind,'top');
  assert.ok(ctx.clubStreetLines.top.includes(ctx.streetLine(hole,board)));
  assert.ok(ctx.clubStreetLines.flushDraw.includes(ctx.streetLine(hole,board.concat(cards('2h')))));
  assert.equal(ctx.streetRead(hole,board.concat(cards('Kd'))).kind,'trips');
  assert.equal(ctx.streetRead(cards('Ah 2s'),cards('4c 5d Ks')).out,'3');
  assert.notEqual(ctx.streetLine(hole,board),ctx.streetLine(hole,board.concat(cards('2s'))));
});

test('overcards keep a valid line on a blank turn', () => {
  const hole = cards('As Kh');
  for (const board of ['9d 6c 2s', '9d 6c 2s 3h']) {
    assert.ok(ctx.streetLine(hole, cards(board))?.trim());
  }
});

test('street pool contains only club jokes and the approved Grodno line', () => {
  for (const line of Object.values(ctx.clubStreetLines).flat()) {
    assert.match(line, /Кулер|Капчен|Рон|Сан|Паш|Алён|Марсел|Ярик|Максим|Ебоб|Андрю|Ик|Бабник|Морпех|Тони|Игор|Фокс|Гродно|Вааар/);
  }
  assert.ok(ctx.clubStreetLines.miss.includes('О, любимый флоп Кулера!'));
  assert.ok(ctx.clubStreetLines.lower.includes('С такой парой Кулер бы запушил.'));
});

test('consecutive hands share no commentary even with identical cards and fixed randomness', () => {
  const local = vm.createContext({Math:Object.assign(Object.create(Math),{random:()=>0})});
  vm.runInContext(commentary, local);
  for (const example of ['Ks 10h Kd 10c 2s 3d','7c 8s 9h 10c Kd 2s','As Ah Ac Ad 3s 7c','Ac Kc Qc Jc 10c 2s']) {
    const all=cards(example), hole=all.slice(0,2);
    let last=[];
    for (let i=0;i<20;i++) {
      const lines=[local.openingHandLine(hole),local.streetLine(hole,all.slice(2,5)),local.streetLine(hole,all.slice(2))];
      assert.ok(lines.every(line=>line?.trim() && !last.includes(line)), JSON.stringify({last,lines}));
      assert.equal(new Set(lines).size,3);
      last=lines;
    }
  }
});

test('Вааар only joins the pool on a missed flop or turn', () => {
  ctx.pickDealLine = options => options.includes('Вот и потух ваш Вааар');
  for (const board of ['9h Qh As', '9h Qh As 3c']) {
    assert.equal(ctx.streetLine(cards('2c 7d'), cards(board)), true);
  }
  for (const board of ['9h 9s As', '9h Qh 7s', '9h Qh As 2d']) {
    assert.equal(ctx.streetLine(cards('2c 7d'), cards(board)), false);
  }
  assert.equal(ctx.streetLine(cards('As Kh'), cards('9d 6c 2s')), false);
});
