const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const server = fs.readFileSync(require.resolve('../lib/api-handlers/promo'), 'utf8');
const client = fs.readFileSync(require.resolve('../app-daily-poker'), 'utf8');

for (const method of ['GET','POST']) {
  test(method + ' checks bot before resolving any Poker21 aliases', async () => {
    const calls = [];
    const auth = {ok:true,memberId:'tg_42',identity:{id:42}};
    let granted = false;
    const context = {
      module:{}, setCors(){}, redisConfigured:()=>true, parseBody:()=>({}),
      routeSegments:()=>['promo','daily-poker',method==='GET'?'status':'play'],
      authRequired:()=>auth, BOT_TOKEN:'test',
      checkTelegramParticipationGate:async (id,token,options)=>{
        assert.equal(options.requireChannel,false);
        assert.equal(options.raffleIdentity,auth.identity);
        calls.push('bot');
        return {ok:granted,code:'BOT_REQUIRED'};
      },
      apiError:(res,status,error,data)=>res.status(status).json(data),
      rejectBlockedAppUser:()=>{calls.push('account');return false},
      rejectBlockedParticipation:()=>{calls.push('participation');return false},
      normalizeRaffleDeviceId:x=>x, handleStatus:()=>calls.push('status'), handlePlay:()=>calls.push('play')
    };
    vm.runInNewContext(server.slice(server.indexOf('async function dailyBotGate('),server.indexOf('async function handleStatus('))+
      server.slice(server.indexOf('module.exports = async function handler'),server.indexOf('module.exports._internals')),context);
    const res = {status(n){this.http=n;return this},json:data=>data};
    const invoke = ()=>context.module.exports({method},res);
    const denied = await invoke();
    assert.equal(res.http,method==='GET'?200:403);
    assert.equal(denied.subscriptionRequired,true);
    assert.equal(denied.requiresPoker21Profile,undefined);
    assert.deepEqual(calls,['bot']);
    granted=true;
    await invoke();
    assert.deepEqual(calls,['bot','bot','account',...(method==='GET'?['status']:['participation','play'])]);
  });
}

for (const [scenario,grant,ready,linked,expected] of [
  ['refused',false,false,false,[]],
  ['pending',true,false,false,['status','status','status']],
  ['confirmed',true,true,false,['status','link']],
  ['already linked',true,true,true,['status']],
  ['return from bot',null,true,false,['open','status','link']]
]) {
  test('deal access '+scenario,async()=>{
    const calls=[];
    const state={sessionEpoch:1,status:{subscriptionRequired:true,code:'BOT_REQUIRED'}};
    const context={
      dailyPokerState:state,window:{Telegram:{WebApp:grant===null?{}:{initData:'signed',requestWriteAccess:cb=>cb(grant)}}},
      setTimeout:(fn,ms)=>ms<30000 && queueMicrotask(fn),clearTimeout(){},
      isDailyPokerRequirementCode:()=>true,openDailyPokerRequirementLink(){calls.push('open');return true},
      loadStatus:async()=>{calls.push('status');if(ready)state.status={subscriptionRequired:false,requiresPoker21Profile:!linked};return true},
      offerPokerLink:()=>calls.push('link'),syncStartPrompt(){},showMessage(){}
    };
    vm.runInNewContext(client.slice(client.indexOf('let checkingBot ='),client.indexOf('function play(evt)')),context);
    await context.checkDealAccess(state.status);
    if(grant===null)await context.checkDealAccess(state.status);
    assert.deepEqual(calls,expected);
  });
}
