'use strict';
const fs = require('node:fs'), vm = require('node:vm');
const test = require('node:test'), assert = require('node:assert/strict');
process.env.RAFFLE_POKER21_AUTO_PAYOUT_ENABLED = 'true';
const helpers = require('../lib/api-handlers/raffles')._test;
const source = fs.readFileSync(require.resolve('../lib/api-handlers/raffles'),'utf8');
const handler = source.slice(source.indexOf('    if (action === "setWinnerStatus")'),source.indexOf('    if (action === "remindWinnerReady")'));
function fixture(kind, patch={}) {
  const transfers=[];
  let record={id:'r',prizeKind:kind,winners:[{userId:'1',p21Id:'123',winnerReadySlotId:'initial_0',
    winnerReadyDeadlineAt:new Date().toISOString(),winnerReady:true,prize:'300 ₽',...patch}]};
  const ctx={...helpers,action:'setWinnerStatus',admin:true,myId:'admin',
    res:{status(code){return {json:body=>({code,body})};}},
    claimRaffleReadySettlementWithRetry:async()=> 'lock',releaseRaffleReadySettlement:async()=>{},
    redisPipeline:async commands=>commands.map(([op,key,value])=>{
      if(op==='GET')return {result:JSON.stringify(record)};
      if(op==='SET')record=JSON.parse(value);
      return {result:1};
    }),
    ensureRaffleWinnerReadySlotIds:()=>false,raffleWinnerIsReady:w=>w.winnerReady,
    raffleWinnerCanReceivePrizeIssuedNotification:()=>false,sanitizeRaffleForViewer:r=>r,
    require:()=>({}),RAFFLE_PREFIX:'r:',RAFFLE_PUBLIC_LIST_CACHE_KEY:'list',RAFFLE_SUMMARY_CACHE_KEY:'summary',
    RAFFLE_ARCHIVE_INDEX_CACHE_KEY:'archive',RAFFLE_WEEK_ISSUE_TOTALS_CACHE_PREFIX:'week:',
    currentWeekRaffleIssueTotalsCacheGenerationKey:()=> 'generation',
    processPoker21DirectChange:async input=>{
      transfers.push(input);
      return {operation:{status:'completed',userId:input.userId,chips:String(input.chips),orderId:'12345'}};
    }};
  const run=vm.runInNewContext('(async body=>{'+handler+'})',ctx);
  return {transfers,record:()=>record,click:(opts={})=>run({raffleId:'r',winnerSlotId:'initial_0',winnerUserId:'1',status:'ok',...opts})};
}
test('ticket checkmark records only the manual status, even on repeat',async()=>{
  for(const kind of ['tournament_ticket','prizes','other',undefined]){
    const f=fixture(kind);
    assert.equal((await f.click()).code,200);
    assert.equal(f.record().winners[0].winnerStatus,'ok');
    await f.click();
    assert.equal(f.transfers.length,0);
    assert.equal(f.record().winners[0].cashSeatingMonitor,undefined);
  }
});
test('cash checkmark pays once and never after forfeiture or to a mismatched winner',async()=>{
  const f=fixture('cash');
  for(const opts of [{winnerUserId:'2'},{winnerSlotId:'initial_2'}])assert.equal((await f.click(opts)).code,404);
  assert.equal(f.transfers.length,0);
  assert.equal((await f.click()).code,200);
  assert.equal((await f.click()).code,200);
  assert.equal((await f.click({status:null})).code,409);
  assert.equal(f.transfers.length,1);
  assert.equal(f.transfers[0].chips,300);
  assert.equal(f.transfers[0].userId,'123');
  for(const patch of [{winnerReady:false},{winnerBurned:true},{winnerReadyExpired:true},{cashSeatingMonitor:{status:'returned'}}]){
    const bad=fixture('cash',patch);
    assert.equal((await bad.click()).code,409);
    assert.equal(bad.transfers.length,0);
  }
});
