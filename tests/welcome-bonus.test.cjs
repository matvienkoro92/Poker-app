'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const filename = require.resolve('../lib/welcome-bonus');
const local = require('node:module').createRequire(filename);
const ledger = local('./bonus-ledger'), activity = local('./review-activity'), poker = local('./pokerplus');
const claims = 'poker_app:welcome_bonus_claims:v1';
const account = 'ID123456';
const registered = Date.parse('2026-11-02T00:00:00Z');
class Clock extends Date { static now() { return registered+10000; } }

function fixture() {
  const hashes = {}, states = new Map(), held = new Set();
  const hash = key => hashes[key] ??= {};
  const h = {chat:false, channel:false, level:1, calls:0, writes:0, hash};
  hash('poker_app:telegram_login_at').tg_12345 = String(registered);
  hash('poker_app:visitor_dt_ids').tg_12345 = account;
  hash(ledger.BONUS_BALANCES_KEY)[account] = '25';
  h.bind = (id='AbC',owner=account,time=registered+100) => {
    hash(poker.FIRST_BIND_PAIR_KEY)['account:'+owner] ??= id.toLowerCase();
    hash(poker.FIRST_BIND_PAIR_KEY)['poker21:'+id.toLowerCase()] ??= owner;
    hash(poker.BIND_HASH_KEY)[owner] = id;
    hash(poker.BIND_REVERSE_HASH_KEY)[id.toLowerCase()] = owner;
    hash(poker.BIND_AT_HASH_KEY)[owner] = String(time);
    hash(poker.FIRST_BIND_AT_HASH_KEY)[id.toLowerCase()] ??= String(time);
  };
  h.balance = (id=account) => Number(hash(ledger.BONUS_BALANCES_KEY)[id] || 0);
  h.spins = (id=account) => JSON.parse(states.get(activity.stateKey(id)) || '{}').welcomeSpins || 0;
  const modules = {
    './account-id': {...local('./account-id'),getUserIdByDtId:async()=>null},
    './club-social': {memberProfile:async()=>({level:h.level})},
    './redis': {
      sscanall:async()=>[], hscanall:async key=>hash(key),
      pipeline:async commands=>commands.map(([op,key,...fields])=>{
        assert.ok(['HMGET','HGET'].includes(op));
        const results = fields.map(field=>hash(key)[field] ?? null);
        return {result:op==='HMGET'?results:results[0]};
      }),
    },
    './tracking-link-milestones': {...local('./tracking-link-milestones'),playersGroup:async()=>'-100'},
    './bonus-ledger': {...ledger,getBonusBalance:async id=>h.balance(id),
      acquireRedisLock:async key=>{if(held.has(key))return null; held.add(key);return {key};},
      releaseRedisLock:async lock=>held.delete(lock.key)},
    './review-activity': {...activity,readState:async id=>({...activity.emptyState(),welcomeSpins:h.spins(id)})},
    './redis-atomic': {atomicWrite:async (commands,{values,locks})=>{
      h.beforeWrite?.();
      for(const {key,field,value} of values) {
        if ((hash(key)[field]??'') !== value) throw Error('value_changed');
      }
      assert.ok(locks.every(lock=>held.has(lock.key)));
      h.writes++;
      for(const [op,key,...args] of commands) {
        if(op==='HDEL') delete hash(key)[args[0]];
        if(op==='SET') states.set(key,args[0]);
        if(op==='HSET') for(let i=0;i<args.length;i+=2) hash(key)[args[i]]=args[i+1];
      }
    }},
  };
  const mod = {exports:{}};
  vm.runInNewContext(fs.readFileSync(filename,'utf8'), {
    module:mod, require:id=>modules[id]||local(id), Date:Clock, process:{env:{}}, AbortSignal,
    fetch:async (_,opts)=>{
      h.calls++;
      const yes = JSON.parse(opts.body).chat_id==='-100'?h.chat:h.channel;
      if(yes==null) throw Error('offline');
      return {ok:true,json:async()=>({ok:true,result:{status:yes?'member':'left'}})};
    },
  });
  h.api = mod.exports;
  h.run = (claim=true,device='browser',id=account,tg='tg_12345',cookie)=>h.api.run(id,{memberId:tg},'test',claim,device,cookie);
  return h;
}

test('opening is read-only, one check grants all rewards once under concurrent requests',async()=>{
  const h=fixture(); h.bind(); h.chat=h.channel=true;
  await h.run(false);
  assert.equal(h.calls,0); assert.equal(h.writes,0);
  await Promise.all(Array.from({length:10},()=>h.run()));
  assert.equal(h.writes,1); assert.equal(h.balance(),525); assert.equal(h.spins(),6);
  assert.equal((await h.run(true,'different')).available,false);
  assert.equal(h.writes,1);
  assert.equal((await h.api.adminReport()).bonusRubles,500);
  assert.equal((await h.api.trackingReport([{accountId:account,context:{first:{ref:'x',at:1}}}],'x')).bonusRubles,500);
});

test('social checks credit spendable balance and spins immediately before binding, once per step',async()=>{
  const h=fixture(); h.level=0; h.chat=true; h.channel=null;
  const chat=await h.run();
  assert.equal(chat.reward.amount,100); assert.equal(chat.reward.spins,3);
  assert.equal(h.balance(),125); assert.equal(h.spins(),3);
  assert.equal((await h.run()).reward,undefined);
  h.channel=true;
  const channel=await h.run();
  assert.equal(channel.reward.amount,100); assert.equal(channel.reward.spins,3);
  assert.equal((await h.run(false)).steps.filter(x=>x.claimed).length,2);
  assert.equal(h.balance(),225); assert.equal(h.spins(),6);
  assert.equal((await h.api.adminReport()).bonusRubles,200);
  h.bind(); h.level=1;
  const result=await h.run();
  assert.equal(result.reward.amount,300); assert.equal(result.reward.spins,0);
  await h.run();
  assert.equal(h.balance(),525); assert.equal(h.spins(),6); assert.equal(h.writes,3);
  assert.equal((await h.api.adminReport()).bonusRubles,500);
});

test('concurrent social checks before linking cannot credit twice',async()=>{
  const h=fixture(); h.level=0; h.chat=h.channel=true;
  await Promise.all(Array.from({length:8},()=>h.run()));
  assert.equal(h.balance(),225); assert.equal(h.spins(),6); assert.equal(h.writes,1);
});

test('Poker21 first, then chat; unbinding and changing ID cannot replay either award',async()=>{
  const h=fixture(); h.bind();
  await h.run(); assert.equal(h.balance(),325);
  h.chat=true; await h.run(); assert.equal(h.balance(),425);
  h.hash(poker.UNBIND_AT_HASH_KEY)[account]=String(registered+200);
  h.bind('other',account,registered+300);
  await h.run(true,'new'); assert.equal(h.balance(),425); assert.equal(h.spins(),3);
});

test('reject reused or unverified binding, even before first claim',async()=>{
  for(const mutate of [
    h=>{h.hash(poker.UNBIND_AT_HASH_KEY)[account]=String(registered+10);},
    h=>{h.hash(poker.BIND_REVERSE_HASH_KEY).abc='ID999999';},
    h=>{delete h.hash(poker.FIRST_BIND_AT_HASH_KEY).abc;},
    h=>{h.hash(poker.FIRST_BIND_AT_HASH_KEY).abc=String(registered+50);},
    h=>{delete h.hash(poker.FIRST_BIND_PAIR_KEY)['poker21:abc'];},
    h=>{h.level=2;},
  ]){
    const h=fixture(); h.bind(); h.chat=h.channel=true; mutate(h); await h.run(); assert.equal(h.writes,0);
  }
});

test('binding or claim changed during verification prevents partial credit',async()=>{
  for(const mutate of [
    h=>{delete h.hash(poker.BIND_HASH_KEY)[account];},
    h=>{h.hash(claims)['chat:telegram:12345']='other';},
    h=>{h.hash('poker_app:visitor_dt_ids').tg_12345='ID999999';},
  ]){
    const h=fixture(); h.bind(); h.chat=true; h.beforeWrite=()=>mutate(h);
    await assert.rejects(h.run(),/value_changed/);
    assert.equal(h.balance(),25); assert.equal(h.spins(),0);
  }
});

test('legacy 500 and chat spins never replay, historical reports preserved',async()=>{
  const h=fixture(); h.bind(); h.chat=true;
  const date=new Date(registered).toISOString();
  h.hash(claims)['poker:account:'+account]=date+'|500';
  h.hash(claims)['chat:account:'+account]=date;
  await h.run(); assert.equal(h.writes,0);
  assert.equal((await h.api.adminReport()).bonusRubles,500);
  delete h.hash(claims)['chat:account:'+account];
  await h.run(); assert.equal(h.spins(),3); assert.equal(h.balance(),25);
});

test('new Telegram and browser retain social credits but cannot repeat the Poker21 award',async()=>{
  const h=fixture(); h.chat=h.channel=true;
  h.bind(); await h.run();
  delete h.hash(poker.BIND_HASH_KEY)[account];
  h.hash(poker.UNBIND_AT_HASH_KEY)[account]=String(registered+150);
  const other=secondProfile(h);
  const check=()=>h.run(true,'another-device',other,'tg_67890');
  assert.equal((await check()).reward.amount,200);
  h.bind('ABC',other,registered+200);
  assert.equal((await check()).available,false);
  assert.equal(h.writes,2);
  assert.equal(h.balance(other),200); assert.equal(h.spins(other),6);
  assert.equal(h.balance(),525); assert.equal(h.spins(),6);
});

test('Telegram markers survive profile and device changes; no guest claims',async()=>{
  const h=fixture(); h.chat=h.channel=true;
  await h.run(true,'browser',account,'guest_1');
  assert.equal(h.writes,0);
  h.bind(); await h.run();
  h.bind('different','ID654321');
  h.hash('poker_app:visitor_dt_ids').tg_12345='ID654321';
  await h.run(true,'other','ID654321');
  assert.equal(h.writes,1);
});

test('same device cannot claim for a second Telegram profile',async()=>{
  const h=fixture(); h.bind(); h.chat=true; await h.run();
  h.bind('different','ID654321');
  h.hash('poker_app:telegram_login_at').tg_67890=String(registered);
  h.hash('poker_app:visitor_dt_ids').tg_67890='ID654321';
  await h.run(true,'browser','ID654321','tg_67890');
  assert.equal(h.writes,1);
});

function secondProfile(h) {
  h.hash('poker_app:telegram_login_at').tg_67890=String(registered);
  h.hash('poker_app:visitor_dt_ids').tg_67890='ID654321';
  return 'ID654321';
}

test('first Poker21 owner is retained even without any claim while linked',async()=>{
  const h=fixture(); h.chat=true; await h.run();
  h.bind('AbC');
  const other=secondProfile(h);
  h.bind('abc',other); // even matching timestamps cannot prove ownership
  h.channel=true;
  const response=await h.run(true,'new browser',other,'tg_67890');
  assert.equal(response.available,false);
  assert.equal(h.writes,1);
  assert.equal(h.hash(ledger.BONUS_BALANCES_KEY)[other],undefined);
});

test('fresh Poker21 and Telegram on same browser cannot earn twice after localStorage reset',async()=>{
  const h=fixture(); h.bind(); h.chat=h.channel=true;
  await h.run(true,'device',account,'tg_12345','cookie');
  const other=secondProfile(h);
  h.bind('different',other);
  await h.run(true,'newDevice',other,'tg_67890','cookie');
  assert.equal(h.writes,1);
  assert.equal(h.hash(ledger.BONUS_BALANCES_KEY)[other],undefined);
});

test('a separate player with independent IDs and browser remains eligible',async()=>{
  const h=fixture(); h.bind(); h.chat=h.channel=true;
  await h.run(true,'device',account,'tg_12345','cookie');
  const other=secondProfile(h);
  h.bind('different',other);
  await h.run(true,'newDevice',other,'tg_67890','separateCookie');
  assert.equal(h.writes,2);
  assert.equal(h.balance(other),500);
  assert.equal(h.spins(other),6);
  assert.equal(h.balance(),525);
});

test('ownership change during Telegram check cancels every credit',async()=>{
  const h=fixture(); h.bind(); h.chat=h.channel=true;
  h.beforeWrite=()=>{h.hash(poker.FIRST_BIND_PAIR_KEY)['poker21:abc']='ID654321';};
  await assert.rejects(h.run(),/value_changed/);
  assert.equal(h.writes,0);
});

test('old 400 Poker21 preserves chat cash and awards only spins for channel',async()=>{
  const h=fixture(); h.bind();
  h.hash(claims)['poker:account:'+account]=new Date(registered).toISOString()+'|400';
  h.channel=true; await h.run();
  assert.equal(h.balance(),25); assert.equal(h.spins(),3);
  h.chat=true; await h.run(); await h.run();
  assert.equal(h.balance(),125); assert.equal(h.spins(),6);
  assert.equal((await h.api.adminReport()).bonusRubles,500);
});

test('celebration payload only includes freshly committed rewards',async()=>{
  const h=fixture(); h.chat=true;
  assert.equal((await h.run(false)).reward,undefined);
  h.bind();
  const first=await h.run();
  assert.deepEqual(JSON.parse(JSON.stringify(first.reward)),{amount:400,spins:3,steps:['chat','poker']});
  assert.equal((await h.run()).reward,undefined);
  h.channel=true;
  const rest=await h.run();
  assert.equal(rest.reward.amount,100);
  assert.equal(rest.reward.spins,3);
  assert.equal((await h.run()).reward,undefined);
});
