const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const crypto = require('node:crypto');
const {commands} = require('../lib/tg-launch');
const {summarize} = require('../scripts/tg-launch-report');
const router = fs.readFileSync(require.resolve('../app-view-router.js'), 'utf8');
const sample = router.slice(router.indexOf('(function measureTelegramLaunch'), router.indexOf('// Measure inside the WebView'));

function browser(initData) {
  const events = {}, timers = [], posts = [];
  const node = {
    addEventListener(name, fn) {events[name] = fn;},
    removeEventListener(name) {delete events[name];}
  };
  const ctx = {
    window:{...node,Telegram:{WebApp:{platform:'ios',initData}}},
    document:{...node,getElementById:()=>({classList:{contains:()=>true}})},
    MutationObserver:class {observe() {} disconnect() {}},
    requestAnimationFrame(fn) {events.frame=fn;},
    performance:{now:()=>3456,getEntriesByType:()=>[{responseStart:380}]},
    getApiBase:()=> 'https://test.invalid',
    setTimeout(fn, delay) {timers.push([delay,fn]);},
    fetch:async (url, opts)=>posts.push(JSON.parse(opts.body))
  };
  vm.runInNewContext(sample,ctx);
  return {events, posts, flush(){timers.sort((a,b)=>a[0]-b[0]).forEach(t=>t[1]());}};
}
test('no startup traffic outside Telegram',()=>{
  const b=browser(''); b.flush(); assert.equal(b.posts.length,0);
});
test('only the first play and the visible launch are sent, after the frame',()=>{
  const b=browser('signed'); b.events.frame();
  for(const detail of [110,220]) b.events['poker:first-play-frame']({detail});
  assert.equal(b.posts.length,0);
  b.flush();
  assert.deepEqual(b.posts.map(p=>p.timings),[{ready:3456,ttfb:380,play:110}]);
});
test('leaving early produces only an interrupted sample',()=>{
  const b=browser('signed'); b.events.pagehide(); b.events.frame(); b.flush();
  assert.deepEqual(b.posts.map(p=>p.timings),[{interrupted:1}]);
});
test('bounded fields and exact 4s threshold, including weighted percentiles',()=>{
  const rows=commands({platform:'arbitrary',timings:{ready:4001,play:-1,ttfb:7000,user:'bad'}},'2026-12-12');
  assert.equal(rows.length,2);
  assert.equal(rows[0][2],'other:ready:4100');
  assert.equal(rows[1][0],'EXPIRE');
  assert.deepEqual(summarize({'ios:ready:4000':18,'ios:ready:4100':2}),[
    {name:'ios ready',total:20,p50:4000,p95:4100,over4s:2}
  ]);
});
test('analytics checks signed Telegram data, excludes admins and stores only counters',async()=>{
  const token='test-only';
  process.env.TELEGRAM_BOT_TOKEN=token;
  const redis=require('../lib/redis');
  let saved,admin=false;
  redis.isConfigured=()=>true;
  redis.pipeline=async rows=>{saved=rows;return rows.map(()=>({result:1}));};
  require('../lib/api-auth').isAdminIdentity=()=>admin;
  const handler=require('../lib/api-handlers/analytics');
  const body={type:'tg_launch',platform:'android',timings:{ready:3999},initData:'invalid'};
  const req={method:'POST',headers:{},body};
  const res={setHeader(){},status(code){this.code=code;return this;},json(data){this.data=data;}};
  await handler(req,res); assert.equal(res.code,403); assert.equal(saved,undefined);
  const fields={auth_date:Math.floor(Date.now()/1000),user:JSON.stringify({id:654321,first_name:'Demo'})};
  const secret=crypto.createHmac('sha256','WebAppData').update(token).digest();
  fields.hash=crypto.createHmac('sha256',secret).update(Object.entries(fields).map(e=>e.join('=')).join('\n')).digest('hex');
  body.initData=new URLSearchParams(fields).toString();
  admin=true; await handler(req,res);assert.equal(res.data.skipped,true);assert.equal(saved,undefined);
  admin=false;await handler(req,res);assert.equal(res.code,200);
  assert.equal(saved[0][2],'android:ready:4000');
  assert.doesNotMatch(JSON.stringify(saved),/654321|Demo|initData|hash/);
});
test('a replaced or cancelled Play measurement cannot publish a stale frame',()=>{
  const frames=[], ctx={
    document:{hidden:false,body:{dataset:{view:'download'},hasAttribute:()=>false},
      querySelector:s=>s.includes('play-card-layout')?{}:null},
    window:{}, performance:{now:()=>200},requestAnimationFrame:fn=>frames.push(fn)
  };
  vm.runInNewContext(router.slice(router.indexOf('function pokerMeasurePlayOpen('),router.indexOf('navItems.forEach(function (item)',router.indexOf('function pokerMeasurePlayOpen('))),ctx);
  ctx.pokerMeasurePlayOpen({}, {timeStamp:20});
  frames.shift()();
  ctx.pokerMeasurePlayOpen({}, {timeStamp:80});
  frames.shift()();
  assert.equal(ctx.window.pokerLastPlayOpenMs,undefined);
  ctx.pokerMeasurePlayOpen.active=null;
  frames.shift()();
  assert.equal(frames.length,0);
});
