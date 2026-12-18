const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');

test('home total refreshes 12 hours from server generation, including after tab sleep', async () => {
  const hour = 3600000, start = Date.UTC(2026,11,18);
  let now = start + 5*hour, delay, visible, calls = 0;
  const output = {};
  const document = {getElementById:id=>id==='homeDailyPokerWon'?output:null, hidden:false, addEventListener:(name,fn)=>{visible=fn}};
  const window = {location:{origin:'https://test.invalid'},localStorage:{getItem:()=>null,setItem(){}},
    setTimeout(fn,ms){delay=ms}};
  const fetch = async () => {
    calls++;
    return {ok:true,json:async()=>({totalPrizeRubles:900200,generatedAt:new Date(calls===1?start:now).toISOString()})};
  };
  vm.runInNewContext(fs.readFileSync('app-home-daily-total.js','utf8'),{
    window,document,fetch,clearTimeout(){},Date:{now:()=>now,parse:Date.parse}
  });
  await new Promise(setImmediate);
  assert.equal(delay,7*hour);
  assert.match(output.innerHTML,/900 200/);
  now = start + 11*hour;
  visible();
  assert.equal(calls,1);
  assert.equal(delay,hour);
  document.hidden=true;
  now += hour;
  visible();
  assert.equal(calls,1);
  document.hidden=false;
  visible();
  await new Promise(setImmediate);
  assert.equal(calls,2);
  assert.equal(delay,12*hour);
});
