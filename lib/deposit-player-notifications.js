'use strict';
const crypto=require('node:crypto'),redis=require('./redis');
const {summary,availablePoker21Offer}=require('./admin-deposits');
const {canonicalAccountId}=require('./account-canonical');
const {guardedFetch}=require('./telegram-group-policy');
const OUTBOX='poker_app:deposit_notifications:outbox',QUEUE='poker_app:deposit_notifications:pending';
const money=n=>(Number(n)/100).toLocaleString('ru-RU',{maximumFractionDigits:2})+' ₽';
const rooms={P21:'Poker21',X:'X-Poker',PP:'PPPoker',Supr:'SupremaPoker'};
async function run(commands){const rows=await redis.pipeline(commands,{throwOnError:true,context:'deposit-player-notifications'});if(!rows||rows.length!==commands.length||rows.some(r=>r.error))throw Error('Notification storage unavailable');return rows;}
function eventForOperation(state,op,now=Date.now()){
 if(!['create','payment','confirm-reservation'].includes(op.action))return null;
 const e=(state.entries||[]).find(e=>e.id===(op.action==='create'?op.requestId:op.entryId));if(!e)return null;
 const s=summary(e),payment=e.payments.find(p=>p.id===op.requestId);
 if(op.action!=='create'&&(!payment||payment.voidedAt||!(payment.amount>0)))return null;
 const title=op.action==='create'?'Заявка на вывод принята в работу: '+money(e.total):'Выплачено: '+money(payment.amount);
 // Only allowlisted fields: never include manager notes, payment sources or payee details.
 const when=new Intl.DateTimeFormat('ru-RU',{timeZone:'Europe/Moscow',day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit'});
 const heading=title+'\n'+rooms[e.room]+' · ID '+e.playerId;
 let text=[heading,'','Заявка от '+when.format(new Date(e.createdAt))+' МСК','Операция: '+when.format(new Date(now))+' МСК','','Сумма вывода: '+money(e.total),'Выплачено по заявке: '+money(s.paid),'Осталось по заявке: '+money(s.remaining),...(!s.remaining&&!e.deletedAt?['Вывод закрыт.']:[])].join('\n');
 const entities=[{type:'bold',offset:0,length:heading.length}];
 const open=s.remaining>0&&!e.deletedAt;
 if(open){const note='❗ Вы можете вернуть фишки на счёт и отменить вывод. Если это потребуется, обратитесь к менеджеру.';text+='\n\n'+note;entities.push({type:'bold',offset:text.length-note.length,length:note.length});}
 return {action:op.action,id:op.requestId,entryId:e.id,room:e.room,playerId:e.playerId,text,entities,...(open?{reply_markup:{inline_keyboard:[[{text:'✉️ Написать менеджеру',callback_data:'club:withdrawal-manager'}]]}}:{}),createdAt:now};
}
function clubOfferEvent(state,op,before){
 if(!before&&!['create','poker21-publish'].includes(op.action))return null;
 const entry=state.entries.find(e=>e.id===(op.action==='create'?op.requestId:op.entryId));
 const offer=entry&&availablePoker21Offer(summary(entry));
 if(!offer)return null;
 const prior=before?.entries.find(e=>e.id===entry.id);
 if(prior&&availablePoker21Offer(summary(prior))?.id===offer.id)return null;
 return {id:'club-offer:'+offer.id,action:'club-offer',entryId:entry.id,offerId:offer.id};
}
async function publishClubOffer(event){
 const [row]=await run([['GET','poker21:admin-deposits:v1']]);
 const entry=JSON.parse(row.result||'{}').entries?.find(e=>e.id===event.entryId);
 const offer=entry&&availablePoker21Offer(summary(entry));
 if(!offer||offer.id!==event.offerId)return;
 const key=process.env.POKER21_WITHDRAWALS_SYNC_KEY;
 if(!key)throw Error('Withdrawal sync unavailable');
 const response=await fetch('https://poker21-app.vercel.app/api/financial-notifications?action=published-offer',{
  method:'POST',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},redirect:'error',signal:AbortSignal.timeout(8000),
  body:JSON.stringify({id:offer.id,amountCents:offer.amount,minimumCents:entry.poker21Minimum||0,bank:entry.bank||''})
 });
 if(!response.ok)throw Error('Club offer delivery failed');
}
function poker21Anchor(state,event){
 const connected=new Set([event.room+'|'+event.playerId]);let changed=true;
 while(changed){changed=false;for(const link of state.playerAccounts||[]){const a=String(link.profileKey||''),b=link.room+'|'+link.playerId;if(!connected.has(a)&&!connected.has(b))continue;for(const key of [a,b])if(!connected.has(key)){connected.add(key);changed=true;}}}
 const ids=[...connected].filter(k=>k.startsWith('P21|')).map(k=>k.slice(4));return ids.length===1?ids[0]:'';
}
async function recipient(state,event){
 const playerId=poker21Anchor(state,event);if(!playerId)return '';
 let account=String((await run([['HGET','poker_app:pokerplus_accounts_by_user_id',playerId.toLowerCase()]]))[0].result||'');
 if(!account){const bindings=await redis.hscanall('poker_app:pokerplus_user_ids',{context:'deposit-notifications.binding',count:500,maxPages:100});const matches=Object.keys(bindings||{}).filter(id=>String(bindings[id])===playerId);if(matches.length!==1)return '';account=matches[0];}
 account=await canonicalAccountId(account);if(!/^ID\d{6}$/.test(account))return '';
 const values=await run([['HGET','poker_app:pokerplus_user_ids',account],['HGET','poker_app:id_to_user',account],['SMEMBERS','poker_app:account_users:'+account]]);
 if(String(values[0].result||'')!==playerId)return '';
 const primary=String(values[1].result||''),candidates=[...new Set([primary,...(values[2].result||[])].filter(id=>/^tg_\d+$/.test(id)))];
 if(!candidates.length)return '';
 const owners=await run(candidates.map(id=>['HGET','poker_app:visitor_dt_ids',id]));const valid=[];
 for(let i=0;i<candidates.length;i++){if(owners[i].result&&await canonicalAccountId(String(owners[i].result))===account)valid.push(candidates[i]);}
 const chosen=valid.includes(primary)?primary:valid.length===1?valid[0]:'';return chosen.replace(/^tg_/,'');
}
async function deliver(id,token,now=Date.now()){
 if(!token)return false;
 const lock='poker_app:deposit_notifications:lock:'+id,nonce=crypto.randomUUID();
 if((await run([['SET',lock,nonce,'NX','EX',30]]))[0].result!=='OK')return false;
 try{
  const raw=(await run([['HGET',OUTBOX,id]]))[0].result;if(!raw){await run([['ZREM',QUEUE,id]]);return false;}
  const event=JSON.parse(raw);
  if(event.action==='club-offer'){
   await publishClubOffer(event);
   await run([['HDEL',OUTBOX,id],['ZREM',QUEUE,id]]);
   return true;
  }
  // Older queued events have no action; only creation and completed payout messages may survive.
  if(!(event.action?['create','payment','confirm-reservation'].includes(event.action):/^(Выплачено: |Заявка на вывод принята в работу: )/.test(event.text||''))){await run([['HDEL',OUTBOX,id],['ZREM',QUEUE,id]]);return false;}
  const mirrorCreation=event.action==='create'||!event.action&&/^Заявка на вывод принята в работу: /.test(event.text||'');
  let result={ok:true};
  if(!event.notificationDelivery){
   const ledger=(await run([['GET','poker21:admin-deposits:v1']]))[0].result;
   const chatId=await recipient(ledger?JSON.parse(ledger):{},event);
   if(!chatId){await run([['HDEL',OUTBOX,id],['ZREM',QUEUE,id]]);return false;}
   const response=await guardedFetch('https://api.telegram.org/bot'+token+'/sendMessage',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({chat_id:chatId,text:event.text,...(event.entities?{entities:event.entities}:{}),...(event.reply_markup?{reply_markup:event.reply_markup}:{})}),signal:AbortSignal.timeout(4000)},'');
   result=await response.json();
   if(result.ok&&mirrorCreation){
    event.notificationDelivery={chatId,messageId:result.result?.message_id};
    // A failed topic copy must retry that copy, never resend the player's notification.
    await run([['HSET',OUTBOX,id,JSON.stringify(event)]]);
   }
  }
  if(result.ok){
   if(mirrorCreation&&Number.isSafeInteger(event.notificationDelivery?.messageId)){
    const sent=event.notificationDelivery;
    await require('./telegram-support').mirrorBotMessage(token,sent.chatId,sent.messageId,{id:Number(sent.chatId),first_name:'Игрок'});
   }
   await run([['HDEL',OUTBOX,id],['ZREM',QUEUE,id]]);return true;
  }
  if(result.error_code===403||result.error_code===400){await run([['HDEL',OUTBOX,id],['ZREM',QUEUE,id]]);return false;}
  await run([['ZADD',QUEUE,now+Math.max(60000,Number(result.parameters?.retry_after||0)*1000),id]]);return false;
 }catch(_){await run([['ZADD',QUEUE,now+60000,id]]);return false;}
 finally{await run([['EVAL',"if redis.call('GET',KEYS[1])==ARGV[1] then return redis.call('DEL',KEYS[1]) end; return 0",1,lock,nonce]]);}
}
async function retryPending(token,now=Date.now()){
 const ids=(await run([['ZRANGEBYSCORE',QUEUE,'-inf',now,'LIMIT',0,10]]))[0].result||[];
 let sent=0;for(const id of ids){try{if(await deliver(id,token,now))sent++;}catch(_){}}return {processed:ids.length,sent};
}
module.exports={OUTBOX,QUEUE,clubOfferEvent,eventForOperation,poker21Anchor,recipient,deliver,retryPending};
