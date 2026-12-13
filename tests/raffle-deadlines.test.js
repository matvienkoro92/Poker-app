'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const {deadlineWrites, wakeAt, drain} = require('../lib/raffle-deadlines');
const {settleRaffleReadyWindows} = require('../lib/api-handlers/raffles')._test;
const ms = Date.parse('2026-12-13T14:40:02.661Z');
const deadline = new Date(ms).toISOString();
function fixture(kind) {
  return {id:'r',prizeKind:kind,groups:[{prize:'200 ₽',count:1}],
    participants:[{userId:'1',p21Id:'11'},{userId:'2',p21Id:'22'}],
    winners:[{userId:'1',p21Id:'11',groupIndex:0,winnerReadyState:'pending',winnerReadySlotId:'initial_0',winnerReadyDeadlineAt:deadline}]};
}
for(const kind of ['cash','tournament_ticket']) test(kind+' rerolls without a viewer, once, and schedules the replacement',async()=>{
  const r=fixture(kind);
  const jobs=new Map();
  function save() { for(const [,,at,member] of deadlineWrites(r.id,r)) jobs.set(member,at); }
  save();save();
  const redis=async ([[op,key,...args]])=>{
    if(op==='ZREM')return [{result:args.filter(v=>jobs.delete(v)).length}];
    assert.equal(op,'ZRANGEBYSCORE');
    return [{result:[...jobs.keys()].filter(k=>jobs.get(k)<=args[1])}];
  };
  const settle=async(id,now)=>{assert.equal(id,r.id);settleRaffleReadyWindows(r,now);save();};
  assert.equal(await drain(redis,settle,ms-1),0);
  await assert.rejects(drain(redis,async()=>{throw Error('locked')},ms));
  assert.equal(await drain(redis,settle,ms),1);
  assert.equal(await drain(redis,settle,ms),0);
  assert.equal(r.winners.length,2);
  assert.equal(r.winners[1].userId,'2');
  assert.equal(r.winners[0].winnerReadyMissedAt,deadline);
  assert.equal(jobs.size,1);
  r.winners[1].winnerReady=true;
  await drain(redis,settle,ms+900000);
  assert.equal(jobs.size,0);
  assert.equal(r.winners[1].winnerReadyState,'ready');
});
test('timer never wakes before a fractional-second deadline',async()=>{
  const ok=await wakeAt(ms,'https://example.test',{CRON_SECRET:'test',QSTASH_TOKEN:'test'},async(url,opts)=>{
    assert.match(url,/\/api\/cron-raffles$/);
    assert.equal(Number(opts.headers['Upstash-Not-Before']),Math.ceil(ms/1000));
    assert.deepEqual(JSON.parse(opts.body),{readyDeadlines:true});
    return {ok:true};
  });
  assert.equal(ok,true);
});
test('no extra confirmation minute after the draw deadline',()=>{
  const {raffleWinnerReadyClickStillAcceptable:canClick}=require('../lib/api-handlers/raffles')._test;
  const w=fixture('cash').winners[0];
  assert.equal(canClick(w,new Date(ms-1)),true);
  assert.equal(canClick(w,new Date(ms)),false);
  assert.equal(canClick(w,new Date(ms+10000)),false);
});
test('scheduled callback and minute fallback both drain deadlines, failed jobs retry',async()=>{
  const fs=require('node:fs'),vm=require('node:vm');
  let drains=0,fail=false;
  const raffles={
    async runReadyDeadlines(){drains++;if(fail)throw Error('busy');return 1;},
    async retryNotifications(){return {failed:0};}
  };
  function cron(name) {
    const ctx={module:{exports:{}},process:{env:{CRON_SECRET:'test'}},console,
      require:id=>id==='./raffles'?raffles:{startWorker(){},async refreshGroupTimers(){}}};
    vm.runInNewContext(fs.readFileSync(require.resolve('../lib/api-handlers/'+name),'utf8'),ctx);
    return ctx.module.exports;
  }
  const callback=cron('cron-raffles'),fallback=cron('cron-raffle-notifications');
  const res={setHeader(){},status(code){return {json:()=>code};}};
  const req={method:'POST',body:{readyDeadlines:true},headers:{'x-cron-secret':'test'}};
  assert.equal(await callback({...req,headers:{}},res),403);
  assert.equal(drains,0);
  assert.equal(await callback(req,res),200);
  fail=true;
  assert.equal(await callback(req,res),503);
  fail=false;
  assert.equal(await fallback({method:'GET',headers:{authorization:'Bearer test'}},res),200);
  assert.equal(drains,3);
});
