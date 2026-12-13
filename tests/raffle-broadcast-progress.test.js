const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');

test('admin button queues once, polls only while active and displays the completed report',async()=>{
  const btn={isConnected:true,dataset:{},textContent:'Разослать'};
  const retry={};
  const hint={classList:{remove(){}}};
  const raffle={status:'active',id:'test',groups:[{count:1,prize:'1000'}]};
  const job={id:'job',sent:0,processed:0,total:347,inProgress:true};
  let timer,posts=0;
  const ctx={window:{},document:{hidden:false,body:{dataset:{view:'raffles'}}},
    clearTimeout(){timer=null;},setTimeout(fn){timer=fn;},
    rafflesNotifySubsBtn:btn,rafflesNotifySubsHint:hint,rafflesRetryFailedBroadcastBtn:retry,
    rafflesIsAdmin:true,rafflesCurrentTab:'active',base:'https://mock',pokerApiHasCredential:()=>true,
    pokerRafflesApiQueryLeading:()=>'?test',pokerGuestOrAuthedPostBody:()=>({}),
    fetch:async(url,opts)=>{
      if(url.includes('scope=broadcast'))return {ok:true,json:async()=>({ok:true,raffles:[raffle]})};
      if(opts.method==='POST'){posts++;return {text:async()=>JSON.stringify({ok:true,job})};}
      assert.match(url,/progress=1/);
      return {json:async()=>({ok:true,job})};
    }};
  const src=fs.readFileSync('app-raffles.js','utf8');
  vm.runInNewContext(src.slice(src.indexOf('  var broadcastTimer'),src.indexOf('  window.updateRaffleSubsCount = function')),ctx);
  vm.runInNewContext(fs.readFileSync('app-raffles-broadcast.js','utf8'),ctx);
  const actions=ctx.initRafflesBroadcastRuntime({...ctx,currentRaffleData:raffle,parsePrizeValue:Number,
    formatRaffleSum:String,rafflesLastBroadcastReportBtn:null,rafflesPurgeBlockedSubsBtn:null});
  await Promise.all([actions.get(btn)(),actions.get(btn)()]);
  assert.equal(posts,1);
  assert.equal(btn.disabled,true);
  assert.equal(retry.disabled,true);
  job.processed=64;
  await timer();
  assert.match(btn.textContent,/64 из 347/);
  Object.assign(job,{processed:347,sent:318,failuresTotal:28,unknown:1,inProgress:false});
  await timer();
  assert.equal(btn.disabled,false);
  assert.equal(retry.disabled,false);
  assert.match(hint.textContent,/318 из 347.*28.*Без подтверждения: 1/);
  assert.equal(timer,null);
});
