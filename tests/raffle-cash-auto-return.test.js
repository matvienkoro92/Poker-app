'use strict';
const test=require('node:test'), assert=require('node:assert/strict'), vm=require('node:vm'), fs=require('node:fs');
const seating=require('../lib/raffle-cash-seating');
const penalties=require('../lib/raffle-seating-penalties');
const {settleRaffleReadyWindows,normalizeRafflePrizeKind}=require('../lib/api-handlers/raffles')._test;
const source=fs.readFileSync(require.resolve('../lib/api-handlers/raffles'),'utf8').split('module.exports.settleCashSeating = ')[1];
function fixture(twoWinners = false) {
  let raffle={id:'r',prizeKind:'cash',participants:[{userId:'1',p21Id:'123'},{userId:'2',p21Id:'456'}],winners:[{userId:'1',p21Id:'123',winnerReady:true,winnerReadyState:'ready',winnerStatus:'ok',winnerStatusAt:'2026-10-09T10:00:00Z',prize:'300 ₽',cashSeatingMonitor:{status:'pending',issuedAt:'2020-01-01T00:00:00Z',userId:'123',amount:300,idempotencyKey:'first:unseated-return'}}]};
  if (twoWinners) raffle.winners.push({...raffle.winners[0], userId:'3', p21Id:'789', cashSeatingMonitor:{...raffle.winners[0].cashSeatingMonitor, userId:'789', idempotencyKey:'second:unseated-return'}});
  for(const w of raffle.winners) Object.assign(w,{poker21PayoutStatus:'completed',poker21PayoutUserId:w.p21Id,poker21PayoutAmount:300,poker21PayoutReference:w.userId==='1'?'first':'second'});
  let queued=true,failPayment=false,failSave=false, transfers=0;
  const ledger=new Map(), penaltyEvents=new Set();
  const cursors=new Map();
  const pipeline=async commands=>commands.map(([op,key,value])=>{
    if(key.includes(':cursor')){if(op==='SET')cursors.set(key,value);return {result:cursors.get(key)||null};}
    if(op==='SADD'){penaltyEvents.add(value);return {result:1};}
    if(op==='SMEMBERS')return {result:queued?['r']:[]};
    if(op==='SREM'){queued=false;return {result:1};}
    if(op==='GET')return {result:JSON.stringify(raffle)};
    if(op==='SET') {const next=JSON.parse(value);if(failSave && next.winners[0].cashSeatingMonitor.status==='returned'){failSave=false;throw Error('save failed');}raffle=next;}
    return {result:'OK'};
  });
  const chips={
    cancelUnstartedRaffleReturn:async key=>!ledger.has(key),
    reconcileDirectChange:async key=>ledger.get(key)
  };
  const ctx={module:{exports:{}},require:name=>name.includes("pokerplus-chips") ? chips : name.includes("penalties") ? penalties : seating,rawRedisPipeline:pipeline,redisPipeline:pipeline,
    claimRaffleReadySettlement:async()=> 'lock',releaseRaffleReadySettlement:async()=>{},RAFFLE_PREFIX:'raffle:',
    RAFFLE_PUBLIC_LIST_CACHE_KEY:'public',RAFFLE_SUMMARY_CACHE_KEY:'summary',RAFFLE_ARCHIVE_INDEX_CACHE_KEY:'archive',
    currentMoscowWeekRange:()=>({}),currentWeekRaffleIssueTotalsCacheBaseKey:()=> 'week',currentWeekRaffleIssueTotalsCacheGenerationKey:()=> 'generation',
    settleRaffleReadyWindows,normalizeRafflePrizeKind,
    notifyGroupRaffleCompleted:async()=>{}, sendRaffleWinnerNotifications:async()=>{},
    raffleWinnerPoker21PayoutSpec:()=>({}),console:{error(){}},
    processPoker21DirectChange:async input=>{if(failPayment && input.idempotencyKey==='first:unseated-return')throw Error('payment failed');if(!ledger.has(input.idempotencyKey)){transfers++;assert.equal(input.chips,-300);ledger.set(input.idempotencyKey,{status:'completed',chips:input.chips,userId:input.userId,orderId:input.idempotencyKey,completedAt:new Date().toISOString()});}return {operation:ledger.get(input.idempotencyKey)};}};
  vm.runInNewContext('module.exports = '+source,ctx);
  return {poll:(tables=[{deskName:"Classic",deskId:"1",blindAnnotation:"20/40",leagueId:"184691", playType:"NLH", playerCount:0, pos:{}}])=>ctx.module.exports(tables),get:()=>raffle,transfers:()=>transfers,penalties:()=>penaltyEvents.size,failPayment:v=>failPayment=v,failSave:()=>failSave=true};
}
test('confirmed debit counts as a return once, even if saving after payment fails',async()=>{
  const f=fixture();f.failSave();await f.poll();assert.equal(f.transfers(),1);assert.equal(f.get().winners[0].cashSeatingMonitor.status,'returning');
  await f.poll();await f.poll();assert.equal(f.transfers(),1);assert.equal(f.get().winners[0].winnerSeatStatus,'not_seated');assert.equal(f.get().winners[0].cashSeatingMonitor.status,'returned');assert.equal(f.penalties(),1);assert.equal(f.get().winners.length,2);assert.equal(f.get().winners[1].winnerRerollFromUserId,'1');
});
test('failed debit is retried and never enters return totals before confirmation',async()=>{
  const f=fixture();f.failPayment(true);await f.poll();assert.equal(f.transfers(),0);assert.equal(f.penalties(),0);assert.equal(f.get().winners[0].winnerSeatStatus,undefined);
  f.failPayment(false);await f.poll();assert.equal(f.transfers(),1);assert.equal(f.get().winners[0].winnerSeatStatus,'not_seated');
});

test('one failed return does not block other winners in the same raffle', async()=>{
  const f=fixture(true); f.failPayment(true); await f.poll();
  assert.equal(f.get().winners[0].cashSeatingMonitor.status, 'returning');
  assert.equal(f.get().winners[1].cashSeatingMonitor.status, 'returned');
  assert.equal(f.transfers(), 1);
  f.failPayment(false); await f.poll();
  assert.equal(f.get().winners[0].cashSeatingMonitor.status, 'returned');
  assert.equal(f.transfers(), 2);
});

test('an observed seat cancels an unstarted return, while a completed debit is reconciled',async()=>{
  const table=[{deskName:'Classic',deskId:'1',blindAnnotation:'20/40',leagueId:'184691',playType:'NLH',pos:{pos1:'123'}}];
  const blocked=fixture();blocked.failPayment(true);await blocked.poll();
  await blocked.poll(table);
  assert.equal(blocked.get().winners[0].cashSeatingMonitor.status,'seated');
  assert.equal(blocked.transfers(),0);
  const paid=fixture();paid.failSave();await paid.poll();await paid.poll(table);
  assert.equal(paid.get().winners[0].cashSeatingMonitor.status,'returned');
  assert.equal(paid.transfers(),1);
});

test('wrong return amount or recipient never reaches the payment provider',async()=>{
  for(const patch of [{amount:200},{userId:'999'},{idempotencyKey:'wrong'}]){
    const f=fixture();Object.assign(f.get().winners[0].cashSeatingMonitor,patch);
    await f.poll();assert.equal(f.transfers(),0);assert.equal(f.penalties(),0);
  }
});
