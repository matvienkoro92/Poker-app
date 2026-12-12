const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const source = require('node:fs').readFileSync('app-hall-fame.js','utf8');
const code = source.slice(source.indexOf('var hallRosterMotion;'),source.indexOf('function openHallFishRatingModal()'));
test('roster waits for idle and vehicle readiness, does not replay on refresh, and stops on close', () => {
  const handlers = {}, timers = new Map(), classes = [];
  let intersect, ready = false;
  const row = {isConnected:true, dataset:{userId:'a'}, classList:{contains:c=>classes.includes(c), add:c=>classes.push(c)},
    style:{setProperty(){}},querySelector:()=>ready};
  const body = {querySelectorAll:()=>[row],addEventListener:(k,f)=>handlers[k]=f, removeEventListener:k=>delete handlers[k]};
  const ctx = {performance:{now:()=>1},setTimeout:(fn,t)=>{timers.set(t,fn);return t},clearTimeout:t=>timers.delete(t),
    IntersectionObserver:class {constructor(cb){intersect=()=>cb([{target:row,intersectionRatio:1}])} observe(){} disconnect(){}},
    matchMedia:()=>({matches:false})};
  ctx.window=ctx;
  vm.runInNewContext(code,ctx);
  ctx.hallStartRosterMotion(body);
  handlers.scroll();
  intersect();
  assert.deepEqual(classes,[]);
  timers.get(180)();
  assert.deepEqual(classes,['roster-awake']);
  ready=true;
  handlers['roster-vehicle-ready']();
  ctx.hallRosterMotion.refresh();
  intersect();
  assert.deepEqual(classes,['roster-awake','roster-lit']);
  ctx.hallRosterMotion.stop();
  assert.equal(timers.size,0);
  assert.deepEqual(handlers,{});
  ctx.matchMedia=()=>({matches:true});
  ctx.hallStartRosterMotion(body);
  assert.equal(ctx.hallRosterMotion,null);
});
