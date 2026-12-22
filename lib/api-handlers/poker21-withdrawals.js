'use strict';
const ledgerVersion = require('../deposit-ledger-version');
const {createHash,timingSafeEqual,randomUUID}=require('node:crypto');
const {waitUntil}=require('@vercel/functions');
const redis=require('../redis');
const {summary,applyOperation,availablePoker21Offer,withdrawalBookingOriginal}=require('../admin-deposits');
const {STORE_KEY}=require('../telegram-deposit-withdrawals');
const {parseBody}=require('../api-auth');
// Compare inside Redis so a receipt upload only carries one copy of the ledger.
const checkLedger = "if redis.sha1hex(redis.call('GET',KEYS[1]) or '')~=ARGV[1] then return 0 end";
const removalAdmins=new Set(['388008256','5053253480']);
const digest=value=>createHash('sha256').update(value).digest();

function validReceipt(value){
  if(typeof value!=='string'||value.length>2800000)return false;
  const match=/^data:(image\/jpeg|image\/png|application\/pdf);base64,([A-Za-z0-9+/]+={0,2})$/.exec(value);
  if(!match)return false;
  const bytes=Buffer.from(match[2],'base64');
  const signatures={'image/jpeg':'ffd8ff','image/png':'89504e470d0a1a0a','application/pdf':'255044462d'};
  return bytes.length<=2097152 && bytes.toString('base64')===match[2] && bytes.subarray(0,8).toString('hex').startsWith(signatures[match[1]]);
}

function bookingStage(r){
  const expired=r.poker21ExpiresAt && r.poker21ExpiresAt<=Date.now();
  return r.confirmedAt?'Оплата подтверждена':r.releasedAt?'Бронь отменена':r.poker21Paid?(r.hasPoker21Receipt===true?'Плательщик отметил оплату':'Ожидается чек'):expired?'Срок брони истёк':'Забронировано';
}

function ownerBooking(r){
  const stage=bookingStage(r);
  const canConfirm=stage==='Плательщик отметил оплату';
  const timing=canConfirm?{paidAt:r.poker21Paid}:stage==='Забронировано'&&r.poker21ExpiresAt?{expiresAt:r.poker21ExpiresAt}:{};
  return {id:r.id,clubId:r.poker21Club,amountCents:r.amount,stage,canConfirm,hasReceipt:canConfirm&&r.hasPoker21Receipt===true,...timing};
}

function listed(entry,clubId,ownerOverview,canCancelPaid){
  if(entry.poker21RemovedByAdmin||entry.archived||entry.deletedAt||entry.paymentType==='usdt'||entry.wallet)return [];
  const e=summary(entry);
  const held=e.reservations.filter(r=>r.poker21OfferId&&!r.confirmedAt&&!r.releasedAt);
  const number=e.phone||e.card||e.paymentLink;
  const card=(id,amount)=>({id:'withdrawal:'+id,offerGroup:'withdrawal:'+entry.id,bank:e.bank,amount:amount/100});
  const items=held.filter(r=>r.poker21Club===clubId).map(r=>({...card(r.id,r.amount),number,taker:true,...(canCancelPaid&&r.poker21Paid&&r.hasPoker21Receipt===true?{cancelPaidAt:r.poker21Paid}:{}),
    status:r.poker21Paid?(r.hasPoker21Receipt===true?'Ожидает подтверждения':'Ожидается чек'):'В работе',expiresAt:r.poker21Paid?null:r.poker21ExpiresAt,canExtend:!r.poker21Paid&&!r.extendedAt,canSendReceipt:r.hasPoker21Receipt!==true,
    details:[number,e.bank,e.recipient].join('\n')}));
  const offer=availablePoker21Offer(e);
  const bookingPaused=!!offer&&require('../house-booking-pause')(Date.now(),entry.poker21ResumeUntil);
  if(ownerOverview===true && clubId==='758417'){
    if(!offer&&!held.length)return items;
    const bookings=held.map(ownerBooking).reverse();
    items.push({...card(offer?.id||entry.id,e.available),number,mine:true,taker:false,historyOnly:!offer,bookingPaused,
        minimumCents:offer?entry.poker21Minimum||0:0,totalCents:entry.total,availableCents:e.available,bookings});
    return items;
  }
  if(offer){
    const mine=clubId==='758417';
    items.push({...card(offer.id,offer.amount),bookingStepCents:require('../booking-step')(withdrawalBookingOriginal(entry,offer)),mine,...(mine?{number}:{}),minimumCents:entry.poker21Minimum<offer.amount?(entry.poker21Minimum||0):0,bookingPaused,taker:false});
  }
  return items;
}

module.exports=async function(req,res){
  res.setHeader('Cache-Control','private, no-store');
  const key=process.env.POKER21_WITHDRAWALS_SYNC_KEY;
  if(req.method!=='POST'||!key||!timingSafeEqual(digest('Bearer '+key),digest(String(req.headers.authorization||''))))return res.status(403).end();
  try{
    const {action,item,clubId,userId,receipt,account,takeCents,takingFeeBps,minimum,cancelPaidAt,ownerOverview,includePublications,includeActors}=parseBody(req);
    const inboxKey=STORE_KEY+':poker21-claim-notices';
    if(action==='confirmed-withdrawals'){
      const [row]=await redis.pipeline([['GET',STORE_KEY]],{throwOnError:true});
      const state=JSON.parse(row.result||'{}');
      const requests=includeActors===true?new Map((state.requests||[]).map(r=>[r.id,r])):null;
      function publisher(entry,id){
        const offer=entry.poker21Publications?.find(p=>p.id===id);
        if(offer?.by)return {id:offer.by};
        const request=requests.get(id);
        if(request?.fingerprint){
          try{if(JSON.parse(request.fingerprint).action==='poker21-publish')return {id:request.actor};}catch{}
        }
        if(offer&&offer.createdAt===entry.createdAt)return {id:entry.createdBy,name:entry.createdByName};
        return undefined;
      }
      const credits=(state.entries||[]).flatMap(entry=>(entry.reservations||[])
        .filter(r=>r.poker21OfferId&&r.confirmedAt&&!r.releasedAt&&entry.payments?.some(p=>p.reservationId===r.id&&p.amount===r.amount&&!p.voidedAt))
        .map(r=>({id:r.id,clubId:r.poker21Club,account:r.poker21Account,takingFeeBps:r.takingFeeBps,amountCents:r.amount,confirmedAt:r.confirmedAt,...(includeActors===true?{actors:{
          publication:publisher(entry,r.poker21OfferId),booking:{id:r.createdBy},payment:{id:r.poker21PaidBy},
          confirmation:{id:r.confirmedBy,name:r.confirmedByName},
        }}:{})})));
      const result={credits:item?credits.filter(c=>c.id===item):credits.sort((a,b)=>b.confirmedAt-a.confirmedAt)};
      if(includePublications===true){
        const publications=new Map();
        function add(offer){
          if(!offer?.id||!Number.isSafeInteger(offer.amount)||offer.amount<=0||!Number.isFinite(offer.createdAt))return;
          publications.set(offer.id,{id:offer.id,amountCents:offer.amount,createdAt:offer.createdAt});
        }
        for(const entry of state.entries||[]){
          const saved=entry.poker21Publications||[];
          const firstTracked=saved[0]?.createdAt??Infinity;
          const active=!saved.length&&availablePoker21Offer(summary(entry));
          for(const r of entry.reservations||[]){
            if(r.poker21OfferId&&r.createdAt<firstTracked&&!publications.has(r.poker21OfferId))
              add({id:r.poker21OfferId,amount:r.amount,createdAt:r.createdAt});
          }
          if(active&&!publications.has(active.id))add({...active,createdAt:active.createdAt||entry.createdAt});
          add(entry.poker21Offer);
          for(const offer of saved)add(offer);
        }
        result.publications=[...publications.values()];
      }
      return res.json(result);
    }
    if(action==='pending-credits'||action==='ack-credit'){
      for(let attempt=0;attempt<5;attempt++){
        const [row]=await redis.pipeline([['GET',STORE_KEY]],{throwOnError:true});
        const state=JSON.parse(row.result||'{}');
        const credits=state.poker21Credits||[];
        if(action==='pending-credits')return res.json({credits:credits.filter(c=>!clubId||c.clubId===clubId)});
        if(!credits.some(c=>c.id===item))return res.json({ok:true});
        state.poker21Credits=credits.filter(c=>c.id!==item);
        const [saved]=await redis.pipeline([ledgerVersion.prepare(['EVAL',`${checkLedger}; ${ledgerVersion.writeLedger}; return 1`,1,STORE_KEY,ledgerVersion.versionOf(row.result),JSON.stringify(state)],row.result)],{throwOnError:true});
        if(Number(saved.result))return res.json({ok:true});
      }
      return res.status(409).end();
    }
    if(action==='pending-claim-notices'){
      const deadlines=inboxKey+':deadlines',cutoff=Date.now();
      const [due]=await redis.pipeline([['ZRANGEBYSCORE',deadlines,'-inf',cutoff,'LIMIT',0,50]],{throwOnError:true});
      const ids=new Set(due.result||[]);
      if(ids.size){
        const [snapshot]=await redis.pipeline([['GET',STORE_KEY]],{throwOnError:true});
        const state=JSON.parse(snapshot.result||'{}'),expired={};
        for(const entry of state.entries||[]){
          for(const r of entry.reservations||[]){
            if(ids.has(r.id)&&bookingStage(r)==='Срок брони истёк')
              expired[r.id]=JSON.stringify({kind:'withdrawal-expired',id:r.id,clubId:r.poker21Club,amountCents:r.amount,expiresAt:r.poker21ExpiresAt});
          }
        }
        await redis.pipeline([['EVAL',`
          ${checkLedger}
          local notices=cjson.decode(ARGV[3])
          for _,id in ipairs(cjson.decode(ARGV[2])) do
            local score=redis.call('ZSCORE',KEYS[3],id)
            if score and tonumber(score)<=tonumber(ARGV[4]) then
              redis.call('ZREM',KEYS[3],id)
              local notice=notices[id]
              if notice then redis.call('RPUSH',KEYS[2],notice) end
            end
          end
          return 1`,3,STORE_KEY,inboxKey,deadlines,ledgerVersion.versionOf(snapshot.result||''),JSON.stringify([...ids]),JSON.stringify(expired),cutoff]],{throwOnError:true});
      }
      const [row]=await redis.pipeline([['LRANGE',inboxKey,0,49]],{throwOnError:true});
      return res.json({notices:(row.result||[]).map(value=>JSON.parse(value))});
    }
    if(action==='ack-claim-notice'){
      const {notice}=parseBody(req);
      if(!notice||typeof notice!=='object')return res.status(400).end();
      await redis.pipeline([['LREM',inboxKey,1,JSON.stringify(notice)]],{throwOnError:true});
      return res.json({ok:true});
    }
    if(action==='notice-receipt'){
      if(!/^[a-f0-9-]{36}$/.test(item))return res.status(400).end();
      const [file]=await redis.pipeline([['GET','poker21:withdrawal-receipt:'+item]],{throwOnError:true});
      if(!file.result)return res.status(404).end();
      return res.json({receipt:file.result});
    }
    const confirm=action==='telegram-confirm'&&clubId==='758417';
    if(!/^\d+$/.test(clubId)||!/^\d+$/.test(userId)||(!confirm&&!['list','take','extend','paid','cancel','remove','split','resume'].includes(action)))return res.status(400).end();
    if(action==='paid' ? !validReceipt(receipt) : receipt!==undefined)
      return res.status(400).json({error:'Выберите чек JPEG, PNG или PDF до 2 МБ.'});
    for(let i=0;i<5;i++){
      const [row]=await redis.pipeline([['GET',STORE_KEY]],{throwOnError:true,context:'poker21-withdrawals.read'});
      const raw=row.result||'',state=raw?JSON.parse(raw):{entries:[],requests:[],revision:0};
      if(action==='list'){
        const items=state.entries.flatMap(e=>listed(e,clubId,ownerOverview,removalAdmins.has(userId)));
        if(ownerOverview===true&&clubId==='758417'&&typeof item==='string'){
          for(const entry of state.entries){
            const r=entry.reservations?.find(r=>r.id===item&&r.poker21OfferId);
            if(r)return res.json({items,selectedBooking:ownerBooking(r)});
          }
        }
        return res.json({items});
      }
      const take=action==='take',remove=action==='remove';
      const canCancelPaid=action==='cancel'&&removalAdmins.has(userId);
      if(action==='cancel'&&cancelPaidAt!==undefined&&!canCancelPaid)
        return res.status(403).json({error:'После отправки чека отменить бронь может только главный администратор.'});
      const ownerCancel=canCancelPaid&&clubId==='758417'&&Number.isSafeInteger(cancelPaidAt)&&cancelPaidAt>0;
      const adminRemoval=remove&&removalAdmins.has(userId);
      if(remove&&!adminRemoval&&clubId!=='758417')return res.status(403).json({error:'Можно снять только свою заявку.'});
      if((action==='split'||action==='resume') && clubId!=='758417')return res.status(403).end();
      if(!confirm&&!remove&&!ownerCancel&&action!=='split'&&action!=='resume'&&clubId==='758417')return res.status(403).json({error:'Нельзя взять собственные реквизиты.'});
      const heldByClub=e=>!e.poker21RemovedByAdmin&&e.reservations?.some(r=>r.id===item&&r.poker21Club===clubId);
      const entry=state.entries.find(e=>{
        if(confirm)return !e.deletedAt&&e.reservations?.some(r=>r.id===item&&r.poker21OfferId&&r.poker21Paid);
        if(ownerCancel)return !e.deletedAt&&!e.archived&&!e.poker21RemovedByAdmin&&e.reservations?.some(r=>r.id===item&&r.poker21OfferId&&r.poker21Paid===cancelPaidAt);
        if(adminRemoval&&heldByClub(e))return true;
        if(take||remove||action==='split'||action==='resume')return Boolean(item)&&availablePoker21Offer(summary(e))?.id===item;
        return heldByClub(e);
      });
      if(!entry)return res.status(409).json({error:'Заявка больше недоступна.'});
      const bookingClub=ownerCancel?entry.reservations.find(r=>r.id===item).poker21Club:clubId;
      const reservationRemoval=adminRemoval&&heldByClub(entry);
      const operation={action:reservationRemoval?'poker21-remove-reservation':remove?'poker21-unpublish':'poker21-'+action,entryId:entry.id,requestId:randomUUID(),clubId:bookingClub,...(action==='cancel'?{cancelPaidAt}:{}),...(take&&account?{poker21Account:account}:{}),
        ...(take?{takeCents,takingFeeBps}:{}),...(action==='split'?{minimum}:{}),...((take||remove||action==='split'||action==='resume')&&!reservationRemoval?{offerId:item}:{reservationId:item})};
      if(confirm){
        const r=entry.reservations.find(r=>r.id===item);
        if(r.confirmedAt)return res.json({ok:true,alreadyConfirmed:true});
        if(entry.poker21RemovedByAdmin||r.releasedAt)return res.status(409).json({error:'Бронь снята. Проверьте карточку в Депозитах.'});
        Object.assign(operation,{action:'confirm-reservation',reservationId:r.id,amount:r.amount});
      }
      const result=applyOperation(state,operation,'tg_'+userId,Date.now(),confirm?'Telegram · '+userId:'Poker21 · клуб '+clubId,{poker21:true,adminRemoval,canCancelPaid,validatedReceipt:action==='paid'});
      let notice;
      if(take||action==='paid'||action==='cancel'||action==='extend'){
        const reservationId=take?operation.requestId:item;
        const reservation=result.state.entries.find(e=>e.id===entry.id).reservations.find(r=>r.id===reservationId);
        const e=summary(entry);
        const details=[e.phone&&'Телефон: '+e.phone,e.card&&'Карта: '+e.card,e.paymentLink&&'Ссылка: '+e.paymentLink,e.bank&&'Банк: '+e.bank,e.recipient&&'Получатель: '+e.recipient].filter(Boolean).join('\n');
        notice={id:reservationId,clubId:bookingClub,details,contactId:String(userId),amountCents:reservation.amount,...(take||action==='extend'?{expiresAt:reservation.poker21ExpiresAt}:{}),...(take?{}:action==='extend'?{kind:'withdrawal-extended'}:action==='cancel'?{kind:'withdrawal-cancelled'}:{kind:'withdrawal-paid',hasReceipt:Boolean(receipt),sender:String(userId)})};
      }
      const notifications=require('../deposit-player-notifications');
      const offer=notifications.clubOfferEvent(result.state,operation,state);
      const keys=[STORE_KEY];
      if(notice)keys.push(inboxKey);
      if(receipt)keys.push('poker21:withdrawal-receipt:'+item);
      const script=`
        ${checkLedger}
        if KEYS[2] then
          redis.call('RPUSH',KEYS[2],ARGV[3])
          local n=cjson.decode(ARGV[3])
          if n.expiresAt then redis.call('ZADD',KEYS[2]..':deadlines',n.expiresAt,n.id)
          else redis.call('ZREM',KEYS[2]..':deadlines',n.id) end
        end
        if KEYS[3] then redis.call('SET',KEYS[3],ARGV[4]) end
        if ARGV[5]~='' then
          redis.call('HSET',ARGV[6],ARGV[5],ARGV[7])
          redis.call('ZADD',ARGV[8],0,ARGV[5])
        end
        ${ledgerVersion.writeLedger}
        return 1
      `;
      const command=['EVAL',script,keys.length,...keys,ledgerVersion.versionOf(raw),JSON.stringify(result.state)];
      command.push(notice?JSON.stringify(notice):'',receipt||'',offer?.id||'',notifications.OUTBOX,offer?JSON.stringify(offer):'',notifications.QUEUE);
      const [saved]=await redis.pipeline([ledgerVersion.prepare(command,raw)],{throwOnError:true,context:'poker21-withdrawals.write'});
      if(Number(saved.result)===1){
        if(offer)await notifications.deliver(offer.id,process.env.TELEGRAM_BOT_TOKEN||process.env.TELEGRAM_TOKEN||process.env.BOT_TOKEN).catch(error=>console.error("Offer delivery queued",error.message));
        if(confirm)waitUntil(require('../poker21-credit-delivery')(result.state,operation).catch(error=>{
          console.error('Poker21 credit queued',operation.reservationId,error.message);
        }));
        return res.json(notice?{ok:true,notice}:{ok:true});
      }
    }
    return res.status(409).json({error:'Остаток изменился. Обновите список.'});
  }catch(e){return res.status(e.status||503).json({error:e.status?e.message:'Реестр выводов временно недоступен.'});}
};
