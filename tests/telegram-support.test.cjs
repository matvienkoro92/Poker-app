'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const GROUP='-100123456',OWNER=388008256,MANAGER=2144406710,OTHER=1897001087,LEAD=777777;
function fixture(options={}){
 const store=new Map(),calls=[],sorted=new Map(),sets=new Map();let thread=100,failMethod='',failCode=500,failDescription='',failOnce=false;
 const redis={isConfigured:()=>true,pipeline:async commands=>commands.map(([cmd,...a])=>{
  if(cmd==='SSCAN')return {result:['0',[...(sets.get(a[0])||[])]]};
  if(cmd==='SADD'){const set=sets.get(a[0])||new Set();set.add(String(a[1]));sets.set(a[0],set);return {result:1};}
  if(cmd==='ZADD'){const set=sorted.get(a[0])||new Map(),nx=a[1]==='NX',member=String(a[nx?3:2]);if(!nx||!set.has(member))set.set(member,Number(a[nx?2:1]));sorted.set(a[0],set);return {result:1};}
  if(cmd==='ZREM'){sorted.get(a[0])?.delete(String(a[1]));return {result:1};}
  if(cmd==='ZSCORE')return {result:sorted.get(a[0])?.get(String(a[1]))??null};
  if(cmd==='ZRANGEBYSCORE')return {result:[...(sorted.get(a[0])||[])].filter(([,v])=>v<=a[2]).sort((x,y)=>x[1]-y[1]).slice(0,a[5]).map(([id])=>id)};
  if(cmd==='ZCARD')return {result:sorted.get(a[0])?.size||0};
  if(cmd==='ZRANGE'){const rows=[...(sorted.get(a[0])||new Map())].sort((x,y)=>x[1]-y[1]||x[0].localeCompare(y[0]));return {result:rows.slice(Number(a[1]),Number(a[2])+1).map(r=>r[0])};}
  if(cmd==='GET')return {result:store.get(a[0])||null};
  if(cmd==='SET'){if(a.includes('NX')&&store.has(a[0]))return {result:null};store.set(a[0],a[1]);return {result:'OK'};}
  if(cmd==='EVAL'){if(a[0].includes("(redis.call('GET',KEYS[1]) or '')")){if(require('../lib/deposit-ledger-version').versionOf(store.get(a[2])||'')!==a[3])return {result:0};store.set(a[2],a[4]);return {result:1};}if(store.get(a[2])===a[3])store.delete(a[2]);return {result:1};}
  throw Error(cmd);
 })};
 const configModule={KEY:'config',config:async()=>JSON.parse(store.get('config')||'null')};
 let policy,queue,reactions,transfer;
 const fetch=async(url,options)=>{
  const method=url.split('/').at(-1),body=JSON.parse(options.body);calls.push({method,body});
  if(method===failMethod){const code=failCode,description=failDescription;if(failOnce)failMethod='';return {ok:false,status:code,json:async()=>({ok:false,error_code:code,description})};}
  return {ok:true,json:async()=>({ok:true,result:method==='getForumTopicIconStickers'?[{emoji:'😐',custom_emoji_id:'5350452584119279096'}]:method==='createForumTopic'?{message_thread_id:++thread}:{message_id:1000+calls.length}})};
 };
 function load(file){const ctx={module:{exports:{}},require:id=>id==='./deposit-order-number'?require('../lib/deposit-order-number'):id==='./telegram-support-timers'?{create:()=>({leadCallback:async()=>false,callback:async()=>false,offer:async()=>{},observe:async()=>{}})}:id==='./telegram-player-chat'?require('../lib/telegram-player-chat'):id==='./telegram-player-bonus-balance'?require('../lib/telegram-player-bonus-balance'):id==='./telegram-player-spin'?require('../lib/telegram-player-spin'):id==='./redis'?redis:id==='./telegram-support-config'?configModule:id==='./telegram-support-record'?transfer:id==='./telegram-support-reactions'?reactions:id==='./telegram-support-queue'?queue:id==='./telegram-group-policy'?policy:id==='./telegram-support-card'?{text:async user=>'Диалог с '+user.first_name+'\nРейк: 500 ₽\nДепозиты: 1 000 ₽\nВ розыгрышах: 200 ₽\nВ крутках: 100 ₽\nСыграно в нарды: 7 партий'}:id==='./telegram-support-player'?{readPlayerIdentity:async user=>({name:user.first_name||'Player',accountId:'ID000123',poker21Id:'123456',xpokerIds:options.xpokerIds||[],supremaIds:options.supremaIds||[],pppokerIds:options.pppokerIds||[]}),identityText:require('../lib/telegram-support-player').identityText}:id==='./api-auth'?{isAdmin:id=>[OWNER,MANAGER,OTHER].includes(Number(id))}:require(id.startsWith('.')?path.resolve('lib',id):id),process:{env:{}},globalThis:{fetch},AbortSignal,Buffer,Date,URLSearchParams};vm.runInNewContext(fs.readFileSync(file,'utf8'),ctx);return ctx.module.exports;}
 policy=load('lib/telegram-group-policy.js');queue=load('lib/telegram-support-queue.js');reactions=load('lib/telegram-support-reactions.js');transfer=load('lib/telegram-support-record.js');const support=load('lib/telegram-support.js');
 const handle=update=>support.handle(update,'fixture-token');
 const pm=(text='Привет',message_id=1,id=LEAD)=>({message:{message_id,text,chat:{id,type:'private'},from:{id,first_name:'Лид',username:'lead'}}});
 const groupMessage=(text='Ответ',message_id=5,id=MANAGER,tid=101)=>({message:{message_id,text,message_thread_id:tid,chat:{id:GROUP,type:'supergroup',is_forum:true},from:{id}}});
 const callback=(data='support:take',id=MANAGER,cbid='callback-1',tid=101)=>({callback_query:{id:cbid,data,from:{id},message:{message_id:500,message_thread_id:tid,chat:{id:GROUP,type:'supergroup'},from:{id:1,is_bot:true}}}});
 const setup=()=>handle({message:{message_id:1,text:'/support_setup',chat:{id:GROUP,type:'supergroup',is_forum:true},from:{id:OWNER}}});
 return {seed:now=>support.seedTopicIcons(GROUP,now),check:now=>support.sweepTopicIcons("fixture-token",GROUP,now),handle,setup,store,calls,pm,groupMessage,callback,policy,refreshResolveButton:()=>support.refreshResolveButton('fixture-token',GROUP,String(LEAD)),get board(){const b=JSON.parse(store.get(queue.boardKey(GROUP))||'null');return b?JSON.parse(b.snapshot):null;},clearAwaitingAmountNotice:(chatId,options)=>support.clearAwaitingAmountNotice('fixture-token',chatId,options),mirrorBotMessage:(chatId,messageId,user,options)=>support.mirrorBotMessage('fixture-token',chatId,messageId,user,options),fail(method,code=500,description='',once=false){failMethod=method;failCode=code;failDescription=description;failOnce=once;},get client(){return JSON.parse(store.get(support.PREFIX+'client:'+GROUP+':'+LEAD)||'null');}};
}
test('record wizard writes selected income internally and old transfer command does nothing',async()=>{
 const f=fixture();await f.setup();await f.handle(f.pm());const start=f.calls.length;
 await f.handle(f.groupMessage('/перевод P21 X 2000',70));assert.equal(f.calls.length,start);
 await f.handle(f.groupMessage('/записать',71,LEAD));assert.equal(f.calls.length,start);
 await f.handle(f.groupMessage('/записать',72));
 let buttons=f.calls.at(-1).body.reply_markup.inline_keyboard.flat();
 assert.deepEqual(buttons.map(b=>b.text),['Рунекс','Эксчип бот','Рома Крипта','Алл френдс','Перевод','Бонусы']);
 const click=async data=>{const update=f.callback(data,MANAGER,'record-'+f.calls.length);update.callback_query.message.message_id=f.client.recordDrafts[String(MANAGER)].messageId;await f.handle(update);};
 await click(buttons[0].callback_data);
 await click(f.calls.at(-1).body.reply_markup.inline_keyboard[0][0].callback_data);
 await f.handle(f.groupMessage('2000',73));
 const confirm=f.calls.at(-1).body.reply_markup.inline_keyboard[0][0].callback_data;
 await click(confirm);await click(confirm);
 const state=JSON.parse(f.store.get('poker21:admin-deposits:v1'));
 assert.equal(state.channelOperations.length,1);assert.equal(state.channelOperations[0].amount,200000);assert.equal(state.channelOperations[0].channelId,'runex');
 assert.equal(f.calls.slice(start).filter(c=>c.method==='sendMessage').length,1);
 const wizardId=f.client.recordDrafts[String(MANAGER)].messageId;
 assert.ok(f.calls.slice(start).filter(c=>c.method==='editMessageText').every(c=>c.body.message_id===wizardId));
 const blocked=await f.policy.guardedFetch('https://api.telegram.org/botfixture/editMessageText',{body:JSON.stringify({chat_id:GROUP,message_id:f.client.headerMessageId,text:'wrong'})},'support-record');assert.equal(blocked.status,403);
 assert.ok(f.calls.slice(start).every(c=>!c.body.chat_id||String(c.body.chat_id)===GROUP));
 assert.equal(f.client.lastAnsweredInboundId||0,0);
});
test('transfer policy permits only known player topics and never private recipients or unrelated groups',async()=>{
 const f=fixture();await f.setup();await f.handle(f.pm());
 const send=(method,body)=>f.policy.guardedFetch('https://api.telegram.org/botfixture/'+method,{body:JSON.stringify(body)},'support-record');
 assert.equal((await send('sendMessage',{chat_id:GROUP,message_thread_id:101,text:'Проверьте перевод'})).ok,true);
 for(const body of [{chat_id:LEAD,message_thread_id:101},{chat_id:'-999',message_thread_id:101},{chat_id:GROUP,message_thread_id:999},{chat_id:GROUP}])assert.equal((await send('sendMessage',body)).status,403);
 assert.equal((await send('copyMessage',{chat_id:GROUP,message_thread_id:101})).status,403);
 assert.equal((await send('answerCallbackQuery',{callback_query_id:'confirm'})).ok,true);
});
test('disabled by default; only explicit owner setup in a forum binds the group',async()=>{
 const f=fixture();assert.equal((await f.handle(f.pm())).handled,false);assert.equal(f.calls.length,0);
 for(const id of [LEAD,MANAGER]){const u=f.groupMessage('/support_setup',1,id);assert.equal((await f.handle(u)).handled,false);}
 assert.equal(f.store.has('config'),false);await f.setup();assert.equal(JSON.parse(f.store.get('config')).chatId,GROUP);assert.equal(f.calls.length,1);
 await f.setup();assert.equal(f.calls.length,1);
});
test('delete command removes the linked private reply first and then source, without relaying the command',async()=>{
 const f=fixture();await f.setup();await f.handle(f.pm());await f.handle(f.groupMessage('Ошибка',80));
 const privateId=f.client.lastReply.privateMessageId,start=f.calls.length;
 const command=f.groupMessage('/удалить',81);command.message.reply_to_message={message_id:80};
 await f.handle(command);await f.handle(command);
 const removed=f.calls.slice(start).filter(c=>c.method==='deleteMessage');
 assert.deepEqual(removed.map(c=>[String(c.body.chat_id),c.body.message_id]),[[String(LEAD),privateId],[GROUP,80]]);
 assert.ok(!f.calls.slice(start).some(c=>c.method==='sendMessage'&&String(c.body.chat_id)===String(LEAD)));
 assert.equal(f.calls.slice(start).filter(c=>c.body.text?.includes('Сообщение удалено')).length,1);
});
test('delete removes both media and manager signature and preserves unrelated messages',async()=>{
 const f=fixture();await f.setup();await f.handle(f.pm());const media=f.groupMessage('',82);delete media.message.text;media.message.photo=[{file_id:'photo'}];
 await f.handle(media);const record=JSON.parse(f.store.get('poker_app:telegram:support:v1:outgoing:'+GROUP+':82'));
 assert.equal(record.privateMessageIds.length,2);const start=f.calls.length;
 const command=f.groupMessage('/удалить',83);command.message.reply_to_message={message_id:82};await f.handle(command);
 assert.deepEqual(f.calls.slice(start).filter(c=>c.method==='deleteMessage').map(c=>c.body.message_id),record.privateMessageIds.concat(82));
});
test('delete rejects missing targets, another manager, unrelated messages and expired replies',async()=>{
 for(const scenario of ['missing','unknown','other','expired']){
  const f=fixture();await f.setup();await f.handle(f.pm());await f.handle(f.groupMessage('Ответ',84));
  if(scenario==='expired'){const key='poker_app:telegram:support:v1:outgoing:'+GROUP+':84',r=JSON.parse(f.store.get(key));r.createdAt=Date.now()-49*3600000;f.store.set(key,JSON.stringify(r));}
  const start=f.calls.length,command=f.groupMessage('/удалить',85,scenario==='other'?OTHER:MANAGER);
  if(scenario!=='missing')command.message.reply_to_message={message_id:scenario==='unknown'?9999:84};
  await f.handle(command);assert.ok(!f.calls.slice(start).some(c=>c.method==='deleteMessage'),scenario);
 }
});
test('private deletion failure keeps the original and retry completes deletion',async()=>{
 const f=fixture();await f.setup();await f.handle(f.pm());await f.handle(f.groupMessage('Ответ',86));
 const command=f.groupMessage('/удалить',87);command.message.reply_to_message={message_id:86};const start=f.calls.length;
 f.fail('deleteMessage',403,'Forbidden',true);await f.handle(command);
 assert.ok(!f.calls.slice(start).some(c=>c.method==='deleteMessage'&&String(c.body.chat_id)===GROUP));
 assert.ok(f.calls.at(-1).body.text.includes('сохранено'));
 await f.handle(command);assert.ok(f.calls.some(c=>c.method==='deleteMessage'&&String(c.body.chat_id)===GROUP&&c.body.message_id===86));
});
test('delete policy denies arbitrary group and private message deletion without mapping and permits',async()=>{
 const f=fixture();await f.setup();await f.handle(f.pm());
 for(const body of [{chat_id:LEAD,message_id:42},{chat_id:GROUP,message_id:42}]){
  const result=await f.policy.guardedFetch('https://api.telegram.org/botfixture/deleteMessage',{body:JSON.stringify(body)},'support-delete');assert.equal(result.status,403);
 }
});
test('new room link buttons route internally and offer editing once that room is linked',async()=>{
 for(const [action,cmd,label] of [['support:supr','sid','Suprema'],['support:pp','ppid','PPPoker']]){
  const f=fixture();await f.setup();await f.handle(f.pm());
  const start=f.calls.length,click=f.callback(action);click.callback_query.message.message_id=f.client.headerMessageId;
  assert.equal((await f.handle(click)).handled,true);
  await f.handle(f.groupMessage('/'+cmd+' 987654321',75));
  assert.ok(f.calls.slice(start).some(c=>c.body.text?.includes('Подтвердите, что '+label+' 987654321')));
  assert.ok(f.calls.slice(start).every(c=>!c.body.chat_id||String(c.body.chat_id)===GROUP));
 }
 const linked=fixture({supremaIds:['12345'],pppokerIds:['67890']});await linked.setup();await linked.handle(linked.pm());
 const keyboard=linked.calls.find(c=>c.body.text?.includes('Рейк:')).body.reply_markup.inline_keyboard.flat();
 for(const action of ['support:supr','support:pp'])assert.match(keyboard.find(b=>b.callback_data===action).text,/Изменить/);
 assert.ok(keyboard.some(b=>b.callback_data==='support:xpoker'));
});
test('PDF and follow-up photo carry player identity without separate messages or duplicate delivery',async()=>{
 const f=fixture();await f.setup();
 const pdf=f.pm('',2);delete pdf.message.text;
 Object.assign(pdf.message,{document:{file_id:'pdf'},caption:'📄 672530',caption_entities:[{type:'code',offset:3,length:6}]});
 await f.handle(pdf);await f.handle(pdf);
 const photo=f.pm('',3);delete photo.message.text;photo.message.photo=[{file_id:'photo'}];await f.handle(photo);
 const copies=f.calls.filter(c=>c.method==='copyMessage').map(c=>c.body);
 const header='👤 Лид\n🎮 Лид P21:123456\n✈️ @lead';
 assert.equal(copies.length,2);
 assert.equal(copies[0].caption,header+'\n\n📄 672530');
 assert.equal(copies[1].caption,header);
 assert.equal(copies[0].caption_entities[0].type,'bold');
 const code=copies[0].caption_entities[1];
 assert.equal(copies[0].caption.slice(code.offset,code.offset+code.length),'672530');
 assert.equal(pdf.message.caption_entities[0].offset,3);
 assert.ok(!f.calls.some(c=>c.method==='sendMessage'&&c.body.text===header));
});
test('long or rejected captions keep the original file and caption intact',async()=>{
 for(const long of [true,false]){
  const f=fixture();await f.setup();const pdf=f.pm();delete pdf.message.text;
  pdf.message.document={file_id:'pdf'};pdf.message.caption=long?'я'.repeat(1024):'чек';
  if(!long)f.fail('copyMessage',400,"Bad Request: can't parse entities",true);
  await f.handle(pdf);await f.handle(pdf);
  assert.equal(f.calls.filter(c=>c.method==='sendMessage'&&c.body.text.startsWith('👤')).length,1);
  assert.equal(f.calls.filter(c=>c.method==='copyMessage'&&c.body.caption===undefined).length,1);
 }
});
test('receipt references its link notice and legacy payment callbacks stay silent',async()=>{
 const f=fixture();await f.setup();const pdf=f.pm('',43),user=pdf.message.from;
 await f.mirrorBotMessage(LEAD,42,user,{paymentLink:{providerId:'prodamus',amount:200000,chargeAmount:218000}});
 const notice=f.client.awaitingPayment.noticeMessageId;
 delete pdf.message.text;pdf.message.document={file_id:'pdf'};pdf.message.reply_to_message={message_id:42};
 await f.handle(pdf);
 await f.mirrorBotMessage(LEAD,42,user,{reportedPayment:true,chargeAmount:218000});
 const replies=f.calls.filter(c=>c.body.reply_parameters);
 assert.equal(replies.length,1);
 assert.equal(replies[0].method,'copyMessage');
 assert.equal(replies[0].body.reply_parameters.message_id,notice);
 assert.ok(!f.calls.some(c=>c.body.text?.includes('Игрок сообщил')));
});
test('lead gets one topic, messages/media copy to that topic and duplicate updates do not resend',async()=>{
 const f=fixture();await f.setup();assert.equal((await f.handle(f.pm('/start'))).handled,false);
 await f.handle(f.pm());await f.handle(f.pm());await f.handle(f.pm('Вопрос',2));
 const media=f.pm('',3);delete media.message.text;media.message.photo=[{file_id:'fixture'}];await f.handle(media);
 assert.equal(f.calls.filter(c=>c.method==='createForumTopic').length,1);
 const copied=f.calls.filter(c=>c.method==='copyMessage');assert.equal(copied.length,1);
 assert.equal(f.calls.filter(c=>c.method==='sendMessage'&&c.body.text.startsWith('👤 Лид\n🎮 Лид P21:123456\n✈️ @lead\n\n')).length,1);
 for(const c of copied){assert.equal(c.body.chat_id,GROUP);assert.equal(c.body.message_thread_id,101);assert.equal(c.body.from_chat_id,LEAD);}
 await f.handle(f.pm('Другой лид',4,888888));assert.equal(f.calls.filter(c=>c.method==='createForumTopic').length,2);
});
test('any authorized manager can reply at any time, with their own signature; notes stay internal',async()=>{
 const f=fixture();await f.setup();await f.handle(f.pm());
 const outbound=()=>f.calls.filter(c=>c.method==='sendMessage'&&String(c.body.chat_id)===String(LEAD));
 await f.handle(f.groupMessage('// Заметка',11));assert.equal(f.client.managerId,null);
 await f.handle(f.groupMessage('Ответ Ани',5));assert.equal(f.client.managerId,String(MANAGER));
 await f.handle(f.groupMessage('Ответ Вики',6,OTHER));assert.equal(f.client.managerId,String(OTHER));
 assert.equal(outbound().length,2);assert.match(outbound()[0].body.text,/Аня/);assert.match(outbound()[1].body.text,/Вика · менеджер:/);
 assert.equal(f.client.lastOperatorName,'Вика');
 await f.handle(f.groupMessage('Нет доступа',7,LEAD));await f.handle(f.groupMessage('// Заметка',8));await f.handle(f.groupMessage('/pulse',9));assert.equal(outbound().length,2);
 assert.ok(!f.calls.some(c=>String(c.body.text||'').includes('диалог уже ведёт другой')));
 await f.handle(f.groupMessage('Ответ Ани',5));assert.equal(outbound().length,2);assert.equal(f.client.managerId,String(OTHER));
 await f.handle(f.callback('support:release',MANAGER,'release'));assert.equal(f.client.managerId,null);
 await f.handle(f.groupMessage('Ещё ответ',10,OTHER));assert.equal(outbound().length,3);
 assert.equal((await f.handle(f.pm('/start',12))).handled,false);
});
test('anonymous, edited, business, service and unrelated group updates never relay',async()=>{
 const f=fixture();await f.setup();await f.handle(f.pm());await f.handle(f.callback());const count=f.calls.length;
 const anonymous=f.groupMessage();anonymous.message.sender_chat={id:GROUP};
 const wrong=f.groupMessage();wrong.message.chat.id='-100999';
 for(const u of [anonymous,wrong,{edited_message:f.groupMessage().message},{business_message:f.pm().message},{my_chat_member:{chat:{id:GROUP,type:'supergroup'}}},{message_reaction:{chat:{id:GROUP,type:'supergroup'}}},f.callback('support:take',MANAGER,'forged',999)])await f.handle(u);
 assert.equal(f.calls.length,count);
});
test('policy restricts support traffic to configured group and linked private copy direction',async()=>{
 const f=fixture();await f.setup();const count=f.calls.length;
 for(const [method,body] of [['sendMessage',{chat_id:'-100999'}],['copyMessage',{chat_id:LEAD,from_chat_id:'-100999',message_id:1}],['copyMessage',{chat_id:GROUP,from_chat_id:'-100999',message_thread_id:101}],['sendMessage',{chat_id:LEAD}],['deleteMessage',{chat_id:GROUP}],['createForumTopic',{chat_id:'-100999'}]]){
  assert.equal((await f.policy.guardedFetch('https://api.telegram.org/botfixture/'+method,{body:JSON.stringify(body)},'support-dialog')).status,403);
 }
 assert.equal(f.calls.length,count);
});
test('transient failures retry without creating new topics; permanent blocked-client failures stay visible',async()=>{
 const f=fixture();await f.setup();const incoming=f.pm();delete incoming.message.text;incoming.message.photo=[{file_id:'fixture'}];f.fail('copyMessage');await assert.rejects(f.handle(incoming));f.fail('');await f.handle(incoming);
 assert.equal(f.calls.filter(c=>c.method==='createForumTopic').length,1);
 await f.handle(f.callback());f.fail('copyMessage',403);const attachment=f.groupMessage();delete attachment.message.text;attachment.message.photo=[{file_id:'fixture'}];await f.handle(attachment);await f.handle(attachment);
 assert.equal(f.calls.filter(c=>c.method==='copyMessage'&&String(c.body.chat_id)===String(LEAD)).length,1);
 assert.ok(f.calls.some(c=>c.method==='sendMessage'&&c.body.text.includes('Не удалось отправить')));
});

test('operator signature preserves formatting and labels media without truncating long text',async()=>{
 const f=fixture();await f.setup();await f.handle(f.pm());
 const text=f.groupMessage('Привет',40);text.message.entities=[{type:'bold',offset:0,length:6}];await f.handle(text);
 const sent=f.calls.find(c=>c.method==='sendMessage'&&String(c.body.chat_id)===String(LEAD));
 assert.equal(sent.body.text,'👤 Аня · менеджер:\n\nПривет');assert.equal(sent.body.entities[1].offset,'👤 Аня · менеджер:\n\n'.length);
 assert.equal(sent.body.entities[0].type,'bold');assert.equal(sent.body.entities[0].offset,0);assert.equal(sent.body.entities[0].length,'👤 Аня · менеджер:'.length);
 const long=f.groupMessage('x'.repeat(4096),41);await f.handle(long);
 assert.ok(f.calls.some(c=>c.method==='copyMessage'&&c.body.message_id===41));
 assert.equal(f.calls.filter(c=>c.method==='sendMessage'&&c.body.text==='👤 Аня · менеджер:').length,1);
});

test('fixed topic title never changes on answers; pinned queue tracks unanswered messages',async()=>{
 const f=fixture();await f.setup();await f.handle(f.pm());
 const title=f.client.appliedTitle;assert.equal(title,'Лид · 123456');assert.match(f.board.text,/Ждут ответа: 1/);
 const renameCount=()=>f.calls.filter(c=>c.method==='editForumTopic').length;assert.equal(renameCount(),1);
 await f.handle(f.groupMessage('// Заметка',20));assert.match(f.board.text,/Ждут ответа: 1/);
 await f.handle({message_reaction:{chat:{id:GROUP,type:'supergroup'}}});
 await f.handle(f.groupMessage('Ответ',21));assert.match(f.board.text,/Ждут ответа: 0/);
 await f.handle(f.pm('Новый вопрос',2));assert.match(f.board.text,/Ждут ответа: 1/);
 await f.handle(f.groupMessage('Ответ',21));await f.handle(f.pm());assert.match(f.board.text,/Ждут ответа: 1/);
 await f.handle(f.groupMessage('Новый ответ',22));assert.match(f.board.text,/Ждут ответа: 0/);
 assert.equal(f.client.appliedTitle,title);assert.ok(f.calls.filter(c=>c.method==='editForumTopic').every(c=>c.body.name===undefined||c.body.name===title));
 assert.equal(f.calls.filter(c=>c.method==='pinChatMessage').length,1);
 assert.equal(f.calls.filter(c=>c.method==='sendMessage'&&c.body.text.startsWith('<b>Ждут ответа:')).length,1);
});
test('a delivered follow-up reapplies the answered icon even when the saved icon is already green',async()=>{
 const f=fixture();await f.setup();await f.handle(f.pm());
 await f.handle(f.groupMessage('Ответ',21));
 const index=f.calls.length;
 f.fail('editForumTopic',400,'Bad Request: TOPIC_NOT_MODIFIED',true);
 await f.handle(f.groupMessage('Готово',22));
 const edit=f.calls.slice(index).find(c=>c.method==='editForumTopic');
 assert.equal(edit.body.icon_custom_emoji_id,'5237699328843200968');
 assert.equal(edit.body.name,undefined);
 assert.match(f.board.text,/Ждут ответа: 0/);
});
test('failed deliveries stay queued; board update retry never resends the actual answer',async()=>{
 const f=fixture();await f.setup();f.fail('editForumTopic');await assert.rejects(f.handle(f.pm()));
 f.fail('');await f.handle(f.pm());assert.equal(f.calls.filter(c=>c.method==='sendMessage'&&c.body.text.startsWith('👤 Лид\n🎮 ')).length,1);
 f.fail('sendMessage',403);await assert.rejects(f.handle(f.groupMessage('Ответ',30)));assert.match(f.board.text,/Ждут ответа: 1/);
 f.fail('');await f.handle(f.groupMessage('Ответ',30));assert.match(f.board.text,/Ждут ответа: 0/);
 await f.handle(f.pm('Ещё вопрос',3));f.fail('editMessageText');await assert.rejects(f.handle(f.groupMessage('Ещё ответ',31)));
 const sent=f.calls.filter(c=>c.method==='sendMessage'&&String(c.body.chat_id)===String(LEAD)).length;
 f.fail('');await f.handle(f.groupMessage('Ещё ответ',31));assert.equal(f.calls.filter(c=>c.method==='sendMessage'&&String(c.body.chat_id)===String(LEAD)).length,sent);
 assert.match(f.board.text,/Ждут ответа: 0/);
});
test('topic editing is allowed only for mapped support topics in the bound group',async()=>{
 const f=fixture();await f.setup();
 const call=body=>f.policy.guardedFetch('https://api.telegram.org/botfixture/editForumTopic',{body:JSON.stringify(body)},'support-dialog');
 assert.equal((await call({chat_id:GROUP,message_thread_id:101,name:'test'})).status,403);
 await f.handle(f.pm());assert.equal((await call({chat_id:GROUP,message_thread_id:101,name:'test'})).ok,true);
 assert.equal((await call({chat_id:'-100999',message_thread_id:101,name:'test'})).status,403);
 assert.equal((await call({chat_id:GROUP,message_thread_id:999,name:'test'})).status,403);
});

test('deletes only verified status rename service messages, once, including delayed red notices',async()=>{
 const f=fixture();await f.setup();await f.handle(f.pm());
 const red=f.client.appliedTitle;await f.handle(f.groupMessage());
 const event=(name=red,id=80)=>({message:{message_id:id,message_thread_id:101,chat:{id:GROUP,type:'supergroup'},from:{id:900,is_bot:true,username:'Poker_dvatuza_bot'},forum_topic_edited:{name}}});
 assert.equal((await f.handle(event())).handled,true);await f.handle(event());
 assert.equal(f.calls.filter(c=>c.method==='deleteMessage').length,1);
 assert.deepEqual(JSON.parse(JSON.stringify(f.calls.find(c=>c.method==='deleteMessage').body)),{chat_id:GROUP,message_id:80});
 const wrongBot=event(red,81);wrongBot.message.from.username='other_bot';
 const human=event(red,82);human.message.from={id:OWNER};
 const otherGroup=event(red,83);otherGroup.message.chat.id='-100999';
 const otherTopic=event(red,84);otherTopic.message.message_thread_id=999;
 for(const update of [wrongBot,human,otherGroup,otherTopic,event('Ручное переименование',85),{message:{...event().message,forum_topic_edited:undefined,text:'Обычное сообщение'}}])await f.handle(update);
 assert.equal(f.calls.filter(c=>c.method==='deleteMessage').length,1);
});
test('policy blocks arbitrary deletions even in known support topics',async()=>{
 const f=fixture();await f.setup();await f.handle(f.pm());
 for(const body of [{chat_id:GROUP,message_id:5,message_thread_id:101},{chat_id:LEAD,message_id:5},{chat_id:'-100999',message_id:5}]){
  assert.equal((await f.policy.guardedFetch('https://api.telegram.org/botfixture/deleteMessage',{body:JSON.stringify(body)},'support-dialog')).status,403);
 }
});

test('neutral-icon service notices are cleaned without touching other icon changes',async()=>{
 const f=fixture();await f.setup();await f.handle(f.pm());
 const event=icon=>({message:{message_id:90,message_thread_id:101,chat:{id:GROUP,type:'supergroup'},from:{id:900,is_bot:true,username:'Poker_dvatuza_bot'},forum_topic_edited:{icon_custom_emoji_id:icon}}});
 assert.equal((await f.handle(event(''))).handled,false);
 await f.handle(event('another-icon'));assert.equal(f.calls.filter(c=>c.method==='deleteMessage').length,0);
});

test('bot questions mirror into the client topic once, including first contact through a menu button',async()=>{
 const f=fixture();await f.setup();const user={id:LEAD,first_name:'Лид'};
 assert.equal(await f.mirrorBotMessage(LEAD,42,user),true);await f.mirrorBotMessage(LEAD,42,user);
 assert.equal(f.calls.filter(c=>c.method==='createForumTopic').length,1);
 assert.equal(f.calls.filter(c=>c.method==='copyMessage'&&c.body.message_id===42).length,1);
 assert.equal(f.client.lastInboundMessageId,undefined);
 await f.handle(f.pm());await f.handle(f.groupMessage());const title=f.client.appliedTitle;
 await f.mirrorBotMessage(LEAD,43,user);assert.equal(f.client.appliedTitle,title);
 const count=f.calls.length;assert.equal(await f.mirrorBotMessage(999,44,user),false);assert.equal(f.calls.length,count);
});

test('payment link notices show provider and both amounts without duplicating the player message',async()=>{
 const f=fixture();await f.setup();const user={id:LEAD,first_name:'Lead'};
 for(const [providerId,amount,chargeAmount,id] of [['robokassa',100000,110000,42],['prodamus',200000,218000,43],['mandarin',150000,165000,44]]){
  const options={paymentLink:{providerId,amount,chargeAmount}};
  await f.mirrorBotMessage(LEAD,id,user,options);await f.mirrorBotMessage(LEAD,id,user,options);
 }
 const notices=f.calls.filter(c=>c.method==='sendMessage'&&c.body.text.includes('Ожидаем перевод'));
 assert.equal(notices.length,3);assert.match(notices[0].body.text,/Робокасса.*1[\s\u00a0]000 ₽/);assert.match(notices[0].body.text,/1[\s\u00a0]100 ₽/);
 assert.ok(notices.every(notice=>!notice.body.reply_markup));
 assert.match(notices[0].body.text,/\n\nОжидаем перевод\.$/);
 const bold=notices[0].body.entities.at(-1);assert.equal(notices[0].body.text.slice(bold.offset,bold.offset+bold.length),'Ожидаем перевод.');
 assert.equal(f.client.appliedIconId,'5350452584119279096');
 assert.doesNotMatch(f.client.appliedTitle,/🟡|😐/);
 assert.match(notices[1].body.text,/Prodamus.*2[\s\u00a0]000 ₽/);assert.match(notices[1].body.text,/2[\s\u00a0]180 ₽/);
 assert.match(notices[2].body.text,/Мандарин.*1[\s\u00a0]500 ₽/);assert.match(notices[2].body.text,/1[\s\u00a0]650 ₽/);
 assert.equal(f.calls.filter(c=>c.method==='copyMessage').length,0);assert.equal(f.client.lastAnsweredInboundId,undefined);
});
test('payment waiting ends on new player message, manager answer, confirmation or cancellation',async()=>{
 const f=fixture();await f.setup();const user={id:LEAD,first_name:'Lead'},options={paymentLink:{providerId:'robokassa',amount:100000,chargeAmount:110000}};
 await f.mirrorBotMessage(LEAD,42,user,options);
 await f.handle(f.pm('123456',43));assert.equal(f.client.appliedIconId,'5379748062124056162');assert.equal(f.client.awaitingPayment,undefined);
 assert.ok(f.calls.some(c=>c.method==='sendMessage'&&c.body.message_thread_id===f.client.threadId&&c.body.text.endsWith('\n\n123456')));
 await f.handle(f.groupMessage());assert.equal(f.client.appliedIconId,'5237699328843200968');
 await f.mirrorBotMessage(LEAD,44,user,options);
 const paid=f.callback('support:payment-paid');paid.callback_query.message.message_id=f.client.awaitingPayment.noticeMessageId;
 await f.handle(paid);assert.equal(f.client.awaitingPayment,undefined);assert.equal(f.client.appliedIconId,'5237699328843200968');
 await f.mirrorBotMessage(LEAD,45,user,options);
 await f.clearAwaitingAmountNotice(LEAD,{cancelPayment:true,throughMessageId:42});assert.ok(f.client.awaitingPayment);
 await f.clearAwaitingAmountNotice(LEAD,{cancelPayment:true,throughMessageId:46});assert.equal(f.client.awaitingPayment,undefined);assert.equal(f.client.appliedIconId,'5237699328843200968');
});
test('unavailable topic stickers never block payment information',async()=>{
 const f=fixture();await f.setup();f.fail('getForumTopicIconStickers',400,'No icons');
 await f.mirrorBotMessage(LEAD,42,{id:LEAD,first_name:'Lead'},{paymentLink:{providerId:'robokassa',amount:100000,chargeAmount:110000}});
 assert.equal(f.calls.filter(c=>c.method==='sendMessage'&&c.body.text.includes('Ожидаем перевод')).length,1);
 assert.ok(f.client.awaitingPayment);assert.doesNotMatch(f.client.appliedTitle,/🟡|😐/);
 assert.equal(f.client.appliedIconId,'5350452584119279096');
 const notice=f.calls.findIndex(c=>c.method==='sendMessage'&&c.body.text.includes('Ожидаем перевод'));
 assert.ok(notice>=0);assert.equal(f.calls.some(c=>c.method==='getForumTopicIconStickers'),false);
});
test('waiting for amount is a short manager note and is deleted when the amount arrives',async()=>{
 const f=fixture();await f.setup();const user={id:LEAD,first_name:'Лид'};
 await f.mirrorBotMessage(LEAD,42,user,{awaitingAmount:true});
 const note=f.client.awaitingAmountNotice;assert.ok(note.messageId);
 assert.equal(f.calls.filter(c=>c.method==='sendMessage'&&c.body.text==='Игрок хочет пополнить, ждем сумму').length,1);
 assert.equal(f.calls.filter(c=>c.method==='copyMessage').length,0);
 await f.mirrorBotMessage(LEAD,42,user,{awaitingAmount:true});await f.mirrorBotMessage(LEAD,43,user,{awaitingAmount:true});
 assert.equal(f.calls.filter(c=>c.method==='sendMessage'&&c.body.text==='Игрок хочет пополнить, ждем сумму').length,1);
 await f.clearAwaitingAmountNotice(LEAD);await f.clearAwaitingAmountNotice(LEAD);
 assert.equal(f.calls.filter(c=>c.method==='deleteMessage').length,1);assert.equal(f.calls.find(c=>c.method==='deleteMessage').body.message_id,note.messageId);
 assert.equal(f.client.awaitingAmountNotice,undefined);
 await f.mirrorBotMessage(LEAD,42,user,{awaitingAmount:true});assert.equal(f.client.awaitingAmountNotice,undefined);
});

test('incoming player login is bold and formatting survives, with ID fallback without username',async()=>{
 const f=fixture();await f.setup();const first=f.pm('Hello',50);first.message.entities=[{type:'italic',offset:0,length:5}];await f.handle(first);
 const sent=f.calls.find(c=>c.method==='sendMessage'&&c.body.text==='👤 Лид\n🎮 Лид P21:123456\n✈️ @lead\n\nHello');assert.ok(sent);assert.equal(sent.body.entities[0].type,'bold');assert.equal(sent.body.entities[0].length,'👤 Лид\n🎮 Лид P21:123456'.length);assert.equal(sent.body.entities[1].offset,'👤 Лид\n🎮 Лид P21:123456\n✈️ @lead\n\n'.length);
 const second=f.pm('Next',51);delete second.message.from.username;await f.handle(second);
 assert.ok(f.calls.some(c=>c.method==='sendMessage'&&c.body.text==='Next'));
});

test('queue paginates all waiting leads and only admins can switch its pages',async()=>{
 const f=fixture();await f.setup();
 for(let i=0;i<13;i++)await f.handle(f.pm('Question',1,LEAD+i));
 assert.match(f.board.text,/Ждут ответа: 13/);assert.match(f.board.text,/1–10 из 13/);
 assert.equal(f.board.reply_markup.inline_keyboard[0][0].callback_data,'support:queue:10');
 const board=JSON.parse(f.store.get('poker_app:telegram:support:v1:queue-board:'+GROUP));
 const update={callback_query:{id:'queue-page',data:'support:queue:10',from:{id:MANAGER},message:{message_id:board.messageId,chat:{id:GROUP,type:'supergroup'}}}};
 assert.equal((await f.handle(update)).handled,true);assert.match(f.board.text,/11–13 из 13/);
 const snapshot=f.board.text;update.callback_query.from.id=LEAD;assert.equal((await f.handle(update)).handled,false);assert.equal(f.board.text,snapshot);
 update.callback_query.from.id=MANAGER;update.callback_query.message.message_id=999;assert.equal((await f.handle(update)).handled,false);
 assert.equal(f.calls.filter(c=>c.method==='pinChatMessage').length,1);
});
test('queue editing and pinning are restricted to its stored message in the configured group',async()=>{
 const f=fixture();await f.setup();await f.handle(f.pm());
 const board=JSON.parse(f.store.get('poker_app:telegram:support:v1:queue-board:'+GROUP));
 for(const method of ['pinChatMessage','editMessageText']){
  const call=body=>f.policy.guardedFetch('https://api.telegram.org/botfixture/'+method,{body:JSON.stringify(body)},'support-dialog');
  assert.equal((await call({chat_id:GROUP,message_id:board.messageId})).ok,true);
  assert.equal((await call({chat_id:GROUP,message_id:999})).status,403);
  assert.equal((await call({chat_id:'-100999',message_id:board.messageId})).status,403);
 }
});
test('queue text remains within Telegram limits and escapes player names',()=>{
 const {render}=require('../lib/telegram-support-queue');
 const clients=Array.from({length:10},(_,i)=>({id:'1234567890123456',threadId:1234567890+i,playerName:'"'.repeat(42),poker21Id:'1234567890123456'}));
 const body=render('-1001234567890123',clients,100,0);assert.ok(body.text.length<=4096);assert.ok(body.text.includes('&quot;'));assert.ok(!body.text.includes('"'.repeat(42)));
});

test('manager emoji reactions reach only mapped player messages and preserve queue',async()=>{
 const f=fixture();await f.setup();await f.handle(f.pm());
 const copied=f.calls.find(c=>c.method==='sendMessage'&&c.body.text.startsWith('👤 Лид\n🎮 '));
 const messageId=1000+f.calls.indexOf(copied)+1;
 const reaction=(id,user,values)=>({update_id:id,message_reaction:{chat:{id:GROUP,type:'supergroup'},message_id:messageId,user:{id:user},old_reaction:[],new_reaction:values}});
 const emoji=[{type:'emoji',emoji:'👍'}];
 await f.handle(reaction(500,MANAGER,emoji));
 assert.equal(f.calls.filter(c=>c.method==='setMessageReaction').length,1);
 const sent=f.calls.find(c=>c.method==='setMessageReaction');assert.equal(String(sent.body.chat_id),String(LEAD));assert.equal(sent.body.message_id,1);assert.equal(sent.body.reaction[0].emoji,'👍');
 assert.match(f.board.text,/Ждут ответа: 1/);
 await f.handle(reaction(500,MANAGER,emoji));assert.equal(f.calls.filter(c=>c.method==='setMessageReaction').length,1);
 await f.handle(reaction(501,999,emoji));assert.equal(f.calls.filter(c=>c.method==='setMessageReaction').length,1);
 await f.handle(reaction(502,MANAGER,[]));assert.equal(f.calls.filter(c=>c.method==='setMessageReaction').length,2);
});
test('reaction policy blocks arbitrary private messages and group reactions',async()=>{
 const f=fixture();await f.setup();await f.handle(f.pm());
 const call=body=>f.policy.guardedFetch('https://api.telegram.org/botfixture-token/setMessageReaction',{body:JSON.stringify(body)},'support-dialog');
 assert.equal((await call({chat_id:LEAD,message_id:999,reaction:[{type:'emoji',emoji:'👍'}]})).ok,false);
 assert.equal((await call({chat_id:GROUP,message_id:1,reaction:[]})).ok,false);
 assert.equal((await call({chat_id:LEAD,message_id:1,reaction:[{type:'paid'}]})).ok,false);
});


test('deleted client topic is recreated and incoming message delivered once into replacement',async()=>{
 const f=fixture();await f.setup();await f.handle(f.pm());const old=f.client.threadId;
 f.fail('editForumTopic',400,'Bad Request: TOPIC_ID_INVALID',true);
 await f.handle(f.pm('Новое сообщение после удаления темы',22));
 assert.notEqual(f.client.threadId,old);assert.ok(f.client.previousThreadIds.includes(old));
 assert.match(f.client.fixedTitle,/@lead/);assert.equal(f.client.lastInboundMessageId,22);
 const incoming=f.calls.filter(c=>c.method==='sendMessage'&&c.body.text?.includes('Новое сообщение после удаления темы'));
 assert.equal(incoming.length,1);assert.equal(incoming[0].body.message_thread_id,f.client.threadId);
 await f.handle(f.pm('Новое сообщение после удаления темы',22));assert.equal(f.calls.filter(c=>c.method==='sendMessage'&&c.body.text?.includes('Новое сообщение после удаления темы')).length,1);
});

test('closing a lead topic suppresses inbound messages and mirrors until manually reopened',async()=>{
 const f=fixture();await f.setup();await f.handle(f.pm());const tid=f.client.threadId;
 const event=(closed,id)=>{const u=f.groupMessage('',id);u.message[closed?'forum_topic_closed':'forum_topic_reopened']={};return u;};
 await f.handle(event(true,30));assert.equal(f.client.topicClosed,true);assert.match(f.board.text,/Ждут ответа: 0/);
 const before=f.calls.length;
 await f.handle(f.pm('Не пересылать',31));
 await f.mirrorBotMessage(LEAD,32,{id:LEAD,first_name:'Лид'});
 assert.equal(f.calls.length,before);assert.equal(f.client.lastInboundMessageId,1);
 await f.handle(event(false,33));assert.equal(f.client.topicClosed,false);
 await f.handle(event(true,30));assert.equal(f.client.topicClosed,false);
 await f.handle(f.pm('После открытия',34));assert.equal(f.client.lastInboundMessageId,34);
 assert.equal(f.calls.filter(c=>c.method==='reopenForumTopic').length,0);
 assert.equal(f.calls.filter(c=>c.method==='sendMessage'&&c.body.text?.includes('После открытия')).length,1);
 assert.equal(f.calls.filter(c=>c.method==='sendMessage'&&c.body.text?.includes('Не пересылать')).length,0);
 assert.equal(f.client.threadId,tid);
});
test('already closed topic is remembered on Telegram rejection and never reopened',async()=>{
 for(const media of [false,true]){
 const f=fixture();await f.setup();await f.handle(f.pm());
 const u=f.pm('Закрыто',26);if(media){delete u.message.text;u.message.document={file_id:'fixture'};}
 f.fail(media?'copyMessage':'sendMessage',400,'Bad Request: TOPIC_CLOSED',true);
 assert.equal((await f.handle(u)).handled,true);assert.equal(f.client.topicClosed,true);
 assert.equal(f.calls.filter(c=>c.method==='reopenForumTopic').length,0);
 const before=f.calls.length;await f.handle(f.pm('Следующее',27));assert.equal(f.calls.length,before);
 assert.equal(f.client.lastInboundMessageId,26);
 }
});
test('reopen policy blocks other groups and stale or unknown topics',async()=>{
 const f=fixture();await f.setup();await f.handle(f.pm());
 for(const body of [{chat_id:'-100999',message_thread_id:101},{chat_id:GROUP,message_thread_id:999}]){
  const r=await f.policy.guardedFetch('https://api.telegram.org/botfixture/reopenForumTopic',{method:'POST',body:JSON.stringify(body)},'support-dialog');assert.equal(r.ok,false);
 }
});


test('late deposit support tasks cannot recreate an old waiting notice or clear a newer one',async()=>{
 const f=fixture();await f.setup();await f.handle(f.pm());
 const user={id:LEAD,first_name:'Лид'},key='active-deposit-prompt';
 f.store.set(key,JSON.stringify({promptMessageId:43}));
 await f.mirrorBotMessage(LEAD,42,user,{awaitingAmount:true,activePromptKey:key});
 assert.equal(f.client.awaitingAmountNotice,undefined);
 await f.mirrorBotMessage(LEAD,43,user,{awaitingAmount:true,activePromptKey:key});
 assert.equal(f.client.awaitingAmountNotice.sourceMessageId,43);
 await f.clearAwaitingAmountNotice(LEAD,{throughMessageId:42});
 assert.ok(f.client.awaitingAmountNotice);
 await f.clearAwaitingAmountNotice(LEAD,{throughMessageId:43});
 assert.equal(f.client.awaitingAmountNotice,undefined);
});

test('player card contains all five metrics and refreshes the existing header',async()=>{
 const f=fixture();await f.setup();await f.handle(f.pm());
 const headerId=f.client.headerMessageId;
 const header=f.calls.find(c=>c.method==='sendMessage'&&c.body.text?.includes('Рейк:'));
 for(const label of ['Рейк:','Депозиты:','В розыгрышах:','В крутках:','Сыграно в нарды:'])assert.ok(header.body.text.includes(label));
 const key='poker_app:telegram:support:v1:client:'+GROUP+':'+LEAD;
 f.store.set(key,JSON.stringify({...f.client,cardUpdatedAt:0}));await f.handle(f.pm('Обновить карточку',50));
 assert.equal(f.client.headerMessageId,headerId);
 assert.equal(f.calls.filter(c=>c.method==='editMessageText'&&c.body.message_id===headerId).length,1);
 const r=await f.policy.guardedFetch('https://api.telegram.org/botfixture/editMessageText',{body:JSON.stringify({chat_id:GROUP,message_id:999999,text:'wrong'})},'support-dialog');assert.equal(r.ok,false);
});

test('card has no return button and refreshes only after twelve hours of activity',async()=>{
 const f=fixture();await f.setup();await f.handle(f.pm());
 const headerId=f.client.headerMessageId;
 const header=f.calls.find(c=>c.method==='sendMessage'&&c.body.text?.includes('Рейк:'));
 assert.equal(header.body.reply_markup.inline_keyboard.length,6);assert.equal(header.body.reply_markup.inline_keyboard[0][0].text,'✉️ Открыть профиль');assert.equal(header.body.reply_markup.inline_keyboard[0][0].url,'tg://user?id='+LEAD);
 const key='poker_app:telegram:support:v1:client:'+GROUP+':'+LEAD;
 f.store.set(key,JSON.stringify({...f.client,cardUpdatedAt:Date.now()-11*60*60*1000}));
 await f.handle(f.pm('До срока',60));
 assert.equal(f.calls.filter(c=>c.method==='editMessageText'&&c.body.message_id===headerId).length,0);
 f.store.set(key,JSON.stringify({...f.client,cardUpdatedAt:Date.now()-12*60*60*1000-1000}));
 await f.handle(f.pm('После срока',61));
 const updates=f.calls.filter(c=>c.method==='editMessageText'&&c.body.message_id===headerId);
 assert.equal(updates.length,1);assert.equal(updates[0].body.reply_markup.inline_keyboard[0][0].url,'tg://user?id='+LEAD);
 await f.handle(f.pm('Следующее',62));
 assert.equal(f.calls.filter(c=>c.method==='editMessageText'&&c.body.message_id===headerId).length,1);
});

test('profile privacy restriction does not prevent creation of the player card',async()=>{
 const f=fixture();await f.setup();f.fail('sendMessage',400,'Bad Request: BUTTON_USER_PRIVACY_RESTRICTED',true);
 await f.handle(f.pm());assert.equal(f.client.headerSent,true);
 const attempts=f.calls.filter(c=>c.method==='sendMessage'&&c.body.text?.includes('Рейк:'));
 assert.equal(attempts.length,2);assert.equal(attempts[0].body.reply_markup.inline_keyboard.length,6);assert.equal(attempts[1].body.reply_markup.inline_keyboard.length,5);
});
test('manager notes append to the saved header once, preserve authors and do not refresh stats or contact lead',async()=>{
 const f=fixture();await f.setup();await f.handle(f.pm());
 const timestamp=f.client.cardUpdatedAt,headerId=f.client.headerMessageId;
 await f.handle(f.groupMessage('// Первый перевод проверен',70,MANAGER));
 await f.handle(f.groupMessage('// Просит написать вечером',71,OTHER));
 await f.handle(f.groupMessage('// Первый перевод проверен',70,MANAGER));
 assert.equal(f.client.internalNotes.length,2);assert.equal(f.client.internalNotes[0].author,'Аня');assert.equal(f.client.internalNotes[1].author,'Вика');
 assert.equal(f.client.cardUpdatedAt,timestamp);
 const updates=f.calls.filter(c=>c.method==='editMessageText'&&c.body.message_id===headerId);
 assert.match(updates.at(-1).body.text,/👤 Аня:\nПервый перевод проверен/);assert.match(updates.at(-1).body.text,/👤 Вика:\nПросит написать вечером/);
 assert.equal(f.calls.filter(c=>c.method==='sendMessage'&&String(c.body.chat_id)===String(LEAD)).length,0);
 const previous=f.client.internalNotes.length;await f.handle(f.groupMessage('// Не менеджер',72,LEAD));assert.equal(f.client.internalNotes.length,previous);
 // A later scheduled metrics refresh must retain every saved note.
 const key='poker_app:telegram:support:v1:client:'+GROUP+':'+LEAD;
 f.store.set(key,JSON.stringify({...f.client,cardUpdatedAt:0}));await f.handle(f.pm('Новое обращение',80));
 assert.match(f.calls.filter(c=>c.method==='editMessageText'&&c.body.message_id===headerId).at(-1).body.text,/Просит написать вечером/);
});

test('statistics words are never mirrored into manager dialogs',async()=>{
 const f=fixture();await f.setup();const before=f.calls.length;
 for(const word of ['Статистика','статистика','СТАТИСТИКА','stats','stat','/stat','/stats','/статистика','/крутка','/spin','/бонус-баланс','/bonus_balance','/чат','/chat'])assert.equal((await f.handle(f.pm(word))).handled,false);
 assert.equal(f.calls.length,before);assert.equal(f.client,null);
});

test('cash screenshot template sends the exact request once to the topic player',async()=>{
 for(const command of ['/скрин кассы','/cash_screen@Poker_dvatuza_bot']){
  const f=fixture();await f.setup();await f.handle(f.pm());const start=f.calls.length;
  const update=f.groupMessage(command,77);await f.handle(update);await f.handle(update);
  const text='Пришлите пожалуйста скрин кассы в приложении )';
  const sent=f.calls.slice(start).filter(c=>c.method==='sendMessage'&&String(c.body.chat_id)===String(LEAD));
  assert.equal(sent.length,1);assert.ok(sent[0].body.text.endsWith(text));
  assert.equal(f.calls.slice(start).filter(c=>c.body.text===text&&String(c.body.chat_id)===GROUP).length,1);
 }
 assert.equal(require('../lib/telegram-support-templates').resolve({text:'/скрин@other_bot кассы'}),null);
});
test('transfer request template sends the supplied text with emphasis and never creates a ledger operation',async()=>{
 const templates=require('../lib/telegram-support-templates');
 for(const command of ['/переводы','/perevody@Poker_dvatuza_bot']){
  const f=fixture();await f.setup();await f.handle(f.pm());const start=f.calls.length;
  const update=f.groupMessage(command,76);await f.handle(update);await f.handle(update);
  const template=templates.resolve({text:command});
  assert.match(template.text,/Перевод между аккаунтами от 1000₽/);
  assert.deepEqual(template.entities.map(e=>template.text.slice(e.offset,e.offset+e.length)),['ОДНОМ','Пример']);
  const sent=f.calls.slice(start).filter(c=>c.method==='sendMessage'&&String(c.body.chat_id)===String(LEAD));
  assert.equal(sent.length,1);assert.ok(sent[0].body.text.endsWith(template.text));
  assert.equal(f.calls.slice(start).filter(c=>c.method==='sendMessage'&&String(c.body.chat_id)===GROUP&&c.body.text===template.text).length,1);
  assert.equal(f.store.has('poker21:admin-deposits:v1'),false);
 }
 assert.equal(templates.resolve({text:'/переводы@other_bot'}),null);
});
test('ticket template command sends formatted text to mapped lead and echoes once in the topic',async()=>{
 const f=fixture();await f.setup();await f.handle(f.pm());const before=f.calls.length;
 const update=f.groupMessage('/ticket',90);await f.handle(update);await f.handle(update);
 const sent=f.calls.slice(before).filter(c=>c.method==='sendMessage'&&c.body.text.includes('Минимально списать можно 300 рублей'));
 assert.equal(sent.length,2);const privateReply=sent.find(c=>String(c.body.chat_id)===String(LEAD));assert.ok(privateReply);
 assert.ok(!privateReply.body.text.includes('/ticket'));const bold=privateReply.body.entities.find(e=>privateReply.body.text.slice(e.offset,e.offset+e.length)==='ОДНОМ СООБЩЕНИИ:');assert.ok(bold);
 assert.equal(sent.filter(c=>String(c.body.chat_id)===GROUP&&c.body.message_thread_id===101).length,1);
 const outsider=f.groupMessage('/ticket',91,999);await f.handle(outsider);assert.equal(f.calls.slice(before).filter(c=>c.method==='sendMessage'&&c.body.text.includes('Минимально списать можно 300 рублей')).length,2);
});

test('support icons turn red for incoming messages and green after an answer',async()=>{
 const f=fixture();await f.setup();await f.handle(f.pm());
 const edits=()=>f.calls.filter(c=>c.method==='editForumTopic');
 assert.equal(edits().at(-1).body.icon_custom_emoji_id,'5379748062124056162');
 await f.handle(f.groupMessage());assert.equal(edits().at(-1).body.icon_custom_emoji_id,'5237699328843200968');
 await f.handle(f.pm('Ещё вопрос',2));assert.equal(edits().at(-1).body.icon_custom_emoji_id,'5379748062124056162');
});

test('consecutive player messages omit header, restore it after manager answer or ten minute pause',async()=>{
 const f=fixture();await f.setup();await f.handle(f.pm('Первое',1));await f.handle(f.pm('Второе',2));
 const texts=()=>f.calls.filter(c=>c.method==='sendMessage').map(c=>c.body.text);assert.ok(texts().includes('Второе'));
 await f.handle(f.groupMessage('Ответ',50));await f.handle(f.pm('После ответа',3));assert.ok(texts().some(t=>t.startsWith('👤')&&t.endsWith('После ответа')));
 const key='poker_app:telegram:support:v1:client:'+GROUP+':'+LEAD;const client=JSON.parse(f.store.get(key));client.lastInboundAt=Date.now()-11*60*1000;f.store.set(key,JSON.stringify(client));
 await f.handle(f.pm('После паузы',4));assert.ok(texts().some(t=>t.startsWith('👤')&&t.endsWith('После паузы')));
 const media=f.pm('',5);delete media.message.text;media.message.photo=[{file_id:'fixture'}];const count=texts().length;await f.handle(media);assert.equal(texts().length,count);
});

test('waiting icon is published before relaying a new message, including after an answered conversation',async()=>{
 const f=fixture();await f.setup();await f.handle(f.pm('Первый вопрос',1));await f.handle(f.groupMessage('Ответ',50));
 const start=f.calls.length;await f.handle(f.pm('Новый вопрос',2));const calls=f.calls.slice(start);
 const red=calls.findIndex(c=>c.method==='editForumTopic'&&c.body.icon_custom_emoji_id==='5379748062124056162');
 const message=calls.findIndex(c=>c.method==='sendMessage'&&c.body.text.endsWith('Новый вопрос'));
 assert.ok(red>=0&&message>red);assert.equal(f.client.lastAnsweredInboundId,1);assert.equal(f.client.lastInboundMessageId,2);
});

test('timer policy edits only mapped controls and deletes only the exact authorised lead message',async()=>{
 const f=fixture();await f.setup();await f.handle(f.pm());const p='poker_app:telegram:support:v1:',id='a'.repeat(24),record={id,group:GROUP,lead:String(LEAD),privateMessageId:88,controlMessageId:500,leadControlMessageId:99,state:'active'};
 f.store.set(p+'timer:'+id,JSON.stringify(record));f.store.set(p+'timer-control:'+GROUP+':500',id);f.store.set(p+'timer-private:'+GROUP+':'+LEAD+':99',id);
 const call=(method,body)=>f.policy.guardedFetch('https://api.telegram.org/botfixture/'+method,{body:JSON.stringify(body)},'support-dialog');
 assert.equal((await call('editMessageText',{chat_id:GROUP,message_id:500,text:'Таймер'})).ok,true);
 assert.equal((await call('editMessageText',{chat_id:LEAD,message_id:99,text:'Таймер'})).ok,true);
 assert.equal((await call('editMessageText',{chat_id:LEAD,message_id:98,text:'Таймер'})).status,403);
 assert.equal((await call('deleteMessage',{chat_id:LEAD,message_id:88})).status,403);
 f.store.set(p+'timer-delete:'+GROUP+':'+LEAD+':88',id);
 assert.equal((await call('deleteMessage',{chat_id:LEAD,message_id:88})).status,403);
 record.state='deleting';f.store.set(p+'timer:'+id,JSON.stringify(record));assert.equal((await call('deleteMessage',{chat_id:LEAD,message_id:88})).ok,true);
 assert.equal((await call('deleteMessage',{chat_id:LEAD,message_id:89})).status,403);
 assert.equal((await call('deleteMessage',{chat_id:888,message_id:88})).status,403);
});

function resolveCallback(f,actor=MANAGER,callbackId='resolve-1'){
 const cb=f.callback('support:resolve',actor,callbackId);cb.callback_query.message.message_id=f.client.headerMessageId;return cb;
}
test('one resolve button lives in the pinned card, never under player messages',async()=>{
 const f=fixture();await f.setup();await f.handle(f.pm('Псб',1));
 const header=f.calls.find(c=>c.method==='sendMessage'&&c.body.text.startsWith('Диалог с'));assert.equal(header.body.reply_markup.inline_keyboard.flat().filter(b=>b.callback_data==='support:resolve').length,1);
 const incoming=f.calls.find(c=>c.method==='sendMessage'&&c.body.text.endsWith('Псб'));assert.equal(incoming.body.reply_markup,undefined);
 const before=f.calls.filter(c=>['sendMessage','copyMessage'].includes(c.method)&&String(c.body.chat_id)===String(LEAD)).length;
 const cb=resolveCallback(f);await f.handle(cb);await f.handle(cb);assert.equal(f.client.appliedIconId,'5237699328843200968');assert.match(f.board.text,/Ждут ответа: 0/);
 assert.equal(f.calls.filter(c=>['sendMessage','copyMessage'].includes(c.method)&&String(c.body.chat_id)===String(LEAD)).length,before);assert.equal(f.client.resolvedWithoutReply.by,String(MANAGER));
 await f.handle(f.pm('Новый вопрос',2));assert.equal(f.client.appliedIconId,'5379748062124056162');await f.handle(cb);assert.equal(f.client.lastAnsweredInboundId,1);
 await f.handle(resolveCallback(f,MANAGER,'resolve-2'));assert.equal(f.client.lastAnsweredInboundId,2);
});
test('resolve rejects non-managers and forged or outdated pinned cards',async()=>{
 const f=fixture();await f.setup();await f.handle(f.pm('Первое',1));
 assert.equal((await f.handle(resolveCallback(f,123))).handled,false);const fake=resolveCallback(f);fake.callback_query.message.message_id=999999;assert.equal((await f.handle(fake)).handled,false);assert.equal(f.client.lastAnsweredInboundId||0,0);
 const human=resolveCallback(f);human.callback_query.message.from.is_bot=false;assert.equal((await f.handle(human)).handled,false);
});
test('existing pinned cards can receive the button without changing card text',async()=>{
 const f=fixture();await f.setup();await f.handle(f.pm('Псб',1));assert.equal(await f.refreshResolveButton(),true);const call=f.calls.find(c=>c.method==='editMessageReplyMarkup');assert.equal(call.body.message_id,f.client.headerMessageId);assert.ok(call.body.reply_markup.inline_keyboard.flat().some(b=>b.callback_data==='support:resolve'));
 const wrong={...call.body,message_id:999999};assert.equal((await f.policy.guardedFetch('https://api.telegram.org/botfixture/editMessageReplyMarkup',{body:JSON.stringify(wrong)},'support-dialog')).status,403);
});

test('xpoker linking input stays internal and confirmation is shown in the player card',async()=>{
 const f=fixture();await f.setup();await f.handle(f.pm());
 const header=f.client.headerMessageId;
 const cb=f.callback('support:xpoker');cb.callback_query.message.message_id=header;
 await f.handle(cb);
 assert.equal(f.client.xpokerLink.actor,String(MANAGER));
 const before=f.calls.length;
 await f.handle(f.groupMessage('2335996',800,MANAGER));
 assert.equal(f.client.xpokerLink.xpokerId,'2335996');
 const calls=f.calls.slice(before);
 assert.ok(!calls.some(c=>String(c.body.chat_id)===String(LEAD)));
 const card=calls.find(c=>c.method==='editMessageText'&&c.body.message_id===header);
 assert.match(card.body.text,/2335996/);
 assert.ok(card.body.reply_markup.inline_keyboard.flat().some(b=>b.callback_data==='support:xpoker-confirm'));
 const cancel=f.callback('support:xpoker-cancel',MANAGER,'cancel-link');cancel.callback_query.message.message_id=header;
 await f.handle(cancel);assert.equal(f.client.xpokerLink,undefined);
});
test('xpoker button rejects a forged player card',async()=>{
 const f=fixture();await f.setup();await f.handle(f.pm());
 await f.handle(f.callback('support:xpoker'));assert.equal(f.client.xpokerLink,undefined);
});

test('X-Poker button offers to edit a linked ID or link an account',async()=>{
 for(const ids of [[],['2335996']]){
  const f=fixture({xpokerIds:ids});await f.setup();await f.handle(f.pm());
  const card=f.calls.find(c=>c.method==='sendMessage'&&c.body.text?.includes('Рейк:'));
  const buttons=card.body.reply_markup.inline_keyboard.flat();
  assert.match(buttons.find(b=>b.callback_data==='support:xpoker').text,ids.length?/Изменить/:/Привязать/);
  assert.ok(buttons.some(b=>b.callback_data==='support:resolve'));
 }
});

test('paused Cashera mirrors a queued 3000 RUB request without manager buttons',async()=>{
 const f=fixture();
 await f.setup();
 const promptId=91;
 await f.mirrorBotMessage(LEAD,promptId,f.pm().message.from,{casheraChoice:true});
 const mirrored=f.calls.find(call=>call.method==='copyMessage'&&call.body.message_id===promptId);
 assert.equal(mirrored.body.message_thread_id,f.client.threadId);
 assert.equal(mirrored.body.reply_markup,undefined);
 assert.equal(f.client.depositChoiceMessageId,undefined);
});

test('delayed icon confirmation coalesces changes and only edits the current icon',async()=>{
 const f=fixture();await f.setup();await f.handle(f.pm());await f.handle(f.groupMessage());
 const start=f.calls.length;
 assert.equal(await f.check(Date.now()),0);
 f.fail('editForumTopic',400,'TOPIC_NOT_MODIFIED',true);
 assert.equal(await f.check(Date.now()+200000),1);
 assert.equal(await f.check(Date.now()+400000),0);
 assert.equal(f.calls.length,start+1);
 assert.equal(f.calls.at(-1).method,'editForumTopic');
 assert.equal(f.calls.at(-1).body.icon_custom_emoji_id,'5237699328843200968');
 assert.equal(f.calls.at(-1).body.name,undefined);
});
test('failed icon confirmation backs off without marking an unanswered topic answered',async()=>{
 const f=fixture();await f.setup();await f.handle(f.pm());
 const now=Date.now()+200000;
 f.fail('editForumTopic',429,'Too many requests',true);
 assert.equal(await f.check(now),0);
 assert.equal(await f.check(now+1000),0);
 assert.equal(await f.check(now+90000),1);
 assert.equal(f.calls.at(-1).body.icon_custom_emoji_id,'5379748062124056162');
});
test('one-time icon sweep includes existing dialogs only once',async()=>{
 const f=fixture();await f.setup();await f.handle(f.pm());
 const now=Date.now()+200000;
 assert.equal(await f.check(now),1);
 await f.seed(now);
 assert.equal(await f.check(now),1);
 await f.seed(now);
 assert.equal(await f.check(now),0);
});
