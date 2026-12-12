'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const {eventForOperation,poker21Anchor}=require('../lib/deposit-player-notifications');
const now=Date.parse('2026-10-20T12:00Z');
const entry=(extra={})=>({id:'withdrawal_123456789',room:'P21',playerId:'123456',total:1000000,payments:[],reservations:[],createdAt:now,...extra});
function event(e,action,extra={}){return eventForOperation({entries:[e]},{action,entryId:e.id,requestId:action==='create'?e.id:'operation_123456',...extra},now);}
test('all payment sources have identical player-facing messages, including partial and final payouts',()=>{
 const messages=['player','owner','exchip'].map(source=>event(entry({payments:[{id:'operation_123456',amount:300000,paymentSource:source,channelId:source,note:'служебное'}]}),'confirm-reservation').text);
 assert.equal(new Set(messages).size,1);assert.match(messages[0],/Выплачено: 3\s000 ₽/);assert.match(messages[0],/Осталось по заявке: 7\s000 ₽/);
 assert.match(event(entry({payments:[{id:'operation_123456',amount:1000000}]}),'payment').text,/Вывод закрыт/);
});
test('only completed positive payouts create notifications',()=>{
 const e=entry({reservations:[{id:'operation_123456',amount:200000}],payments:[{id:'operation_123456',amount:300000}]});
 for(const action of ['reserve','release-reservation','void','return','void-return','adjust','delete','archive','channel-operation'])assert.equal(event(e,action),null,action);
 for(const action of ['payment','confirm-reservation']){
  assert.ok(event(e,action));
  for(const payment of [{amount:0},{amount:-100},{amount:100,voidedAt:now}])assert.equal(event(entry({payments:[{id:'operation_123456',...payment}]}),action),null);
 }
});
test('other rooms require explicit saved account links, never matching nicknames or numeric IDs',()=>{
 assert.equal(poker21Anchor({},entry({room:'X'})),'');
 const state={playerAccounts:[{profileKey:'P21|987654',room:'X',playerId:'123456'}]};assert.equal(poker21Anchor(state,entry({room:'X'})),'987654');
 state.playerAccounts.push({profileKey:'P21|111111',room:'X',playerId:'123456'});assert.equal(poker21Anchor(state,entry({room:'X'})),'');
});
function mocked({binding='ID123456',forward='123456',primary='tg_42',aliases=['tg_42'],owners={tg_42:'ID123456'},sendResults=[{ok:true}],mirrorFailures=0}={}){
 const mod={exports:{}},events=new Map([['evt',JSON.stringify({...entry(),id:'evt',text:'Выплачено: 100 ₽'})]]),locks=new Map(),calls=[],sends=[],mirrors=[];
 const redis={pipeline:async commands=>commands.map(c=>{calls.push(c);let result=null;
  if(c[0]==='HGET'){if(c[1].endsWith('accounts_by_user_id'))result=binding;else if(c[1]==='poker_app:pokerplus_user_ids')result=forward;else if(c[1]==='poker_app:id_to_user')result=primary;else if(c[1]==='poker_app:visitor_dt_ids')result=owners[c[2]];else result=events.get(c[2])||null;}
  else if(c[0]==='SMEMBERS')result=aliases;
  else if(c[0]==='GET')result=JSON.stringify({entries:[]});
  else if(c[0]==='SET'){if(!locks.has(c[1])){locks.set(c[1],c[2]);result='OK';}}
  else if(c[0]==='HSET'){events.set(c[2],c[3]);result=1;}
  else if(c[0]==='HDEL')events.delete(c[2]);
  else if(c[0]==='EVAL'){if(locks.get(c[3])===c[4])locks.delete(c[3]);}
  else if(c[0]==='ZADD'||c[0]==='ZREM')result=1;
  else if(c[0]==='ZRANGEBYSCORE')result=[...events.keys()];
  else throw Error('Unexpected '+c[0]);return {result};})};
 vm.runInNewContext(fs.readFileSync(require.resolve('../lib/deposit-player-notifications'),'utf8'),{module:mod,exports:mod.exports,require:id=>id==='./redis'?redis:id==='./admin-deposits'?require('../lib/admin-deposits'):id==='./account-canonical'?{canonicalAccountId:async id=>id}:id==='./telegram-support'?{mirrorBotMessage:async(...args)=>{mirrors.push(args);if(mirrorFailures-->0)throw Error('Topic copy unavailable');return true;}}:id==='./telegram-group-policy'?{guardedFetch:async(url,options)=>{sends.push(JSON.parse(options.body));const result=sendResults.shift()||{ok:true};if(result.ok&&!result.result)result.result={message_id:100+sends.length};return {json:async()=>result};}}:require(id),AbortSignal,Intl});
 return {api:mod.exports,calls,sends,events,mirrors};
}
test('recipient must have a verified current Poker21 binding and current Telegram ownership',async()=>{
 assert.equal(await mocked().api.recipient({},entry()),'42');
 assert.equal(await mocked({forward:'wrong'}).api.recipient({},entry()),'');
 assert.equal(await mocked({owners:{tg_42:'ID999999'}}).api.recipient({},entry()),'');
 assert.equal(await mocked({primary:'mail_1',aliases:['tg_42','tg_43'],owners:{tg_42:'ID123456',tg_43:'ID123456'}}).api.recipient({},entry()),'');
 assert.equal(await mocked({primary:'mail_1'}).api.recipient({},entry()),'42');
});
test('concurrent workers and a completed event do not send duplicate notifications',async()=>{
 const m=mocked();await Promise.all([m.api.deliver('evt','token',now),m.api.deliver('evt','token',now)]);await m.api.deliver('evt','token',now);
 assert.equal(m.sends.length,1);assert.equal(m.sends[0].chat_id,'42');assert.equal(m.events.size,0);
});
test('Telegram errors retain the event for retry; blocked bots and missing bindings are skipped',async()=>{
 const m=mocked({sendResults:[{ok:false,error_code:429,parameters:{retry_after:120}},{ok:true}]});assert.equal(await m.api.deliver('evt','token',now),false);assert.equal(m.events.size,1);assert.ok(m.calls.some(c=>c[0]==='ZADD'&&c[2]===now+120000));await m.api.deliver('evt','token',now+120000);assert.equal(m.events.size,0);
 const blocked=mocked({sendResults:[{ok:false,error_code:403}]});await blocked.api.deliver('evt','token');assert.equal(blocked.events.size,0);
 const unbound=mocked({forward:'other'});await unbound.api.deliver('evt','token');assert.equal(unbound.sends.length,0);
});

test('pending events are delivered in queue order so a payment follows creation',async()=>{
 const m=mocked();m.events.set('evt2',JSON.stringify({...entry(),id:'evt2',text:'Выплачено: 200 ₽'}));
 const result=await m.api.retryPending('token',now);assert.equal(result.sent,2);assert.deepEqual(m.sends.map(s=>s.text),['Выплачено: 100 ₽','Выплачено: 200 ₽']);
});


test('queued intermediate events are discarded, including legacy events without action',async()=>{
 for(const fields of [{text:'Подготовка выплаты отменена: 4 000 ₽'},{text:'Сумма подготовлена: 4 000 ₽'},{action:'release-reservation',text:'Выплачено: 100 ₽'}]){
  const m=mocked();m.events.set('evt',JSON.stringify({...entry(),id:'evt',...fields}));
  await m.api.retryPending('token',now);assert.equal(m.sends.length,0);assert.equal(m.events.size,0);
 }
});

test('partial payout uses the same bold heading and spaced blocks as creation',()=>{
 const createdAt=Date.parse('2026-10-20T18:17:45Z'),paidAt=Date.parse('2026-10-20T18:22:11Z');
 const e=entry({playerId:'208238',total:100000,createdAt,payments:[{id:'payment_123456789',amount:30000}]});
 const result=eventForOperation({entries:[e]},{action:'payment',entryId:e.id,requestId:'payment_123456789'},paidAt);
 const heading='Выплачено: 300 ₽\nPoker21 · ID 208238';
 assert.equal(result.text.split('\n\n❗')[0],heading+'\n\nЗаявка от 20.10, 21:17:45 МСК\nОперация: 20.10, 21:22:11 МСК\n\nСумма вывода: 1\u00a0000 ₽\nВыплачено по заявке: 300 ₽\nОсталось по заявке: 700 ₽');
 assert.deepEqual(result.entities[0],{type:'bold',offset:0,length:heading.length});
 const note=result.entities[1];assert.equal(note.type,'bold');assert.match(result.text.slice(note.offset,note.offset+note.length),/^❗.*вернуть фишки.*менеджеру/);
});


test('closed and cancelled withdrawals do not suggest cancelling again',()=>{
 for(const e of [entry({payments:[{id:'operation_123456',amount:1000000}]})]){
  const result=event(e,'payment');assert.doesNotMatch(result.text,/❗/);assert.equal(result.reply_markup,undefined);
 }
});

test('creation remains enabled and queued creation is delivered',async()=>{
 const result=event(entry(),'create');assert.match(result.text,/Заявка на вывод принята в работу:/);
 for(const action of [undefined,'create']){
  const m=mocked();m.events.set('evt',JSON.stringify({...result,action}));await m.api.retryPending('token',now);assert.equal(m.sends.length,1);
 }
});

test('creation notification is copied to the same player support topic using its actual Telegram message ID',async()=>{
 const m=mocked();m.events.set('evt',JSON.stringify({...event(entry(),'create'),id:'evt'}));await m.api.deliver('evt','token',now);
 assert.equal(m.sends.length,1);assert.equal(m.mirrors.length,1);assert.equal(m.mirrors[0][0],'token');assert.equal(m.mirrors[0][1],'42');assert.equal(m.mirrors[0][2],101);assert.equal(m.mirrors[0][3].id,42);assert.equal(m.events.size,0);
});
test('failed support copy retries without sending the withdrawal notification twice',async()=>{
 const m=mocked({mirrorFailures:1});m.events.set('evt',JSON.stringify({...event(entry(),'create'),id:'evt'}));
 assert.equal(await m.api.deliver('evt','token',now),false);assert.equal(m.events.size,1);assert.equal(m.sends.length,1);
 assert.equal(await m.api.deliver('evt','token',now+60000),true);assert.equal(m.sends.length,1);assert.equal(m.mirrors.length,2);assert.equal(m.mirrors[0][2],m.mirrors[1][2]);assert.equal(m.events.size,0);
});
test('partial and final payouts retry only the support copy for the original recipient',async()=>{
 for(const action of ['payment','confirm-reservation']){
  for(const amount of [300000,1000000]){
   const payout=event(entry({payments:[{id:'operation_123456',amount}]}),action);
   const m=mocked({mirrorFailures:1});
   m.events.set('evt',JSON.stringify({...payout,id:'evt'}));
   assert.equal(await m.api.deliver('evt','token',now),false);
   assert.equal(await m.api.deliver('evt','token',now+60000),true);
   assert.equal(m.sends.length,1);
   assert.equal(m.sends[0].text,payout.text);
   assert.deepEqual(m.mirrors.map(args=>args.slice(1,3)),[['42',101],['42',101]]);
   assert.equal(m.events.size,0);
  }
 }
});
test('legacy payouts are mirrored and failed private deliveries are never copied',async()=>{
 const m=mocked();await m.api.deliver('evt','token',now);assert.equal(m.mirrors.length,1);
 for(const action of ['create','payment','confirm-reservation']){
  const blocked=mocked({sendResults:[{ok:false,error_code:403}]});
  blocked.events.set('evt',JSON.stringify(event(entry({payments:[{id:'operation_123456',amount:300000}]}),action)));
  await blocked.api.deliver('evt','token',now);
  assert.equal(blocked.mirrors.length,0);
 }
});
test('new available club withdrawals get an independent, repeatable publication id',()=>{
 const {clubOfferEvent}=require('../lib/deposit-player-notifications');
 const e=entry({phone:'+79990000000',bank:'Сбер'}),op={action:'create',requestId:e.id};
 const make=extra=>clubOfferEvent({entries:[{...e,...extra}]},op);
 assert.equal(make().entryId,e.id);
 assert.deepEqual(make(),make());
 assert.equal(make({paymentType:'usdt'}),null);
 assert.equal(make({archived:true}),null);
 assert.equal(clubOfferEvent({entries:[e]},{action:'payment',entryId:e.id}),null);
});
