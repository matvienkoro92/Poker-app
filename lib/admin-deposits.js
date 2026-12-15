'use strict';
const {actorKey,tipAccounts,allocateTips}=require('./deposit-tips');
const parser = require('../app-admin-deposits-parser');
const {paymentForms,channels,prodamusDisplayAmount,providerDisplayAmount}=require('./deposit-payment-forms');
function fail(message, status = 400) { const e = new Error(message); e.status = status; throw e; }
function text(value, max = 180) { return String(value || '').trim().slice(0, max); }
function managerName(actor,fallback){const id=String(actor||'').trim().replace(/^tg_/,'');return ({'2144406710':'Аня','1897001087':'Вика'})[id]||fallback;}
function amount(value) { if (!Number.isSafeInteger(value) || value <= 0 || value > 10000000000) fail('Укажите корректную сумму'); return value; }
function paymentAllocations(rows,total){
 if(!Array.isArray(rows)||rows.length<2||rows.length>20)fail('Укажите от 2 до 20 частей оплаты');
 const result=rows.map(row=>{if(!row||typeof row!=='object')fail('Проверьте части оплаты');const depositorId=text(row.depositorId,65),depositorRoom=text(row.depositorRoom,10);if(!['P21','X','Supr','PP'].includes(depositorRoom))fail('Выберите рум для каждой части');if(!/^[a-zA-Z0-9_-]{1,64}$/.test(depositorId))fail('Укажите ID для каждой части');return {depositorId,depositorRoom,amount:amount(row.amount)};});
 if(result.reduce((s,r)=>s+r.amount,0)!==total)fail('Сумма частей должна совпадать с суммой оплаты');return result;
}
function summary(entry) {
  const paid = entry.payments.filter(p => !p.voidedAt).reduce((sum, p) => sum + p.amount, 0);
  const returned = (entry.returns || []).filter(r=>!r.voidedAt).reduce((sum,r)=>sum+r.amount,0);
  const reservations=(entry.reservations||[]).map(r=>r.poker21ExpiresAt && !r.poker21Paid && !r.confirmedAt && !r.releasedAt && r.poker21ExpiresAt<=Date.now()
    ? {...r,releasedAt:r.poker21ExpiresAt} : r);
  const reserved = reservations.filter(r => !r.confirmedAt && !r.releasedAt).reduce((sum,r)=>sum+r.amount,0);
  const remaining=entry.total-paid-returned;
  const closedAt=remaining===0?(entry.closedAt||Math.max(Number(entry.createdAt)||0,...[...entry.payments,...(entry.returns||[]),...(entry.changes||[])].filter(r=>!r.voidedAt).map(r=>Number(r.createdAt)||0))):null;
  return {...entry, closedAt, reservations, returns:entry.returns || [], paid, returned, reserved, remaining:entry.total - paid - returned, available:entry.total - paid - returned - reserved};
}
function withdrawalBookingOriginal(entry,offer){
  if(entry.poker21Offer?.id===offer.id)return offer.amount;
  if(entry.poker21BookingOriginalCents)return entry.poker21BookingOriginalCents;
  return entry.reservations?.some(r=>r.poker21OfferId)
    ? entry.poker21Publications?.[0]?.amount||entry.total : offer.amount;
}
function availablePoker21Offer(e){
  if(e.poker21RemovedByAdmin||e.deletedAt||e.archived||e.paymentType==='usdt'||e.wallet||e.available<=0||!(e.phone||e.card||e.paymentLink))return null;
  if(!e.poker21Minimum && e.reservations.some(r=>r.poker21OfferId&&!r.confirmedAt&&!r.releasedAt))return null;
  if(e.poker21Offer&&e.poker21Offer.amount===e.available)return e.poker21Offer;
  const details=[e.id,e.available,e.phone,e.card,e.paymentLink,e.bank,e.recipient];
  const id=require('node:crypto').createHash('sha256').update(JSON.stringify(details)).digest('hex');
  return e.poker21RemovedOffer===id?null:{id,amount:e.available};
}
function savePlayerAccountLink(state,body,actor,now,actorName){
    const room=text(body.room,10),playerId=text(body.playerId,65),nick=text(body.nick),directory=require('./deposit-player-directory').depositPlayerDirectory(state);
    if(!['P21','X','Supr','PP'].includes(room)||!/^[a-zA-Z0-9_-]{1,64}$/.test(playerId))fail('Выберите рум и укажите ID игрока');
    const key=room+'|'+playerId,requestedKey=require('./deposit-player-directory').profileKeyForRoom(text(body.profileKey,80)||key),profileKey=(directory.find(p=>p.room+'|'+p.playerId===requestedKey)||{}).profileKey||requestedKey;
    const base=directory.find(p=>p.room+'|'+p.playerId===profileKey);
    if(!base&&profileKey!==key)fail('Выберите игрока из поиска');
    if(!base&&!nick)fail('Укажите ник игрока');
    if(base&&base.profileKey!==profileKey)fail('Данные игрока изменились. Выберите его заново.',409);
    state.playerAccounts ||= [];
    const existing=state.playerAccounts.find(p=>p.room===room&&p.playerId===playerId);
    const target=directory.find(p=>p.room===room&&p.playerId===playerId);
    const isolated=target&&target.profileKey===key&&directory.filter(p=>p.profileKey===key).length===1&&(!existing||existing.profileKey===key);
    const existingKey=existing&&((directory.find(p=>p.room+'|'+p.playerId===require('./deposit-player-directory').profileKeyForRoom(existing.profileKey))||{}).profileKey||require('./deposit-player-directory').profileKeyForRoom(existing.profileKey));
    if(existing&&existingKey!==profileKey&&!(isolated&&body.confirmSamePlayer===true))fail('Этот ID уже сохранён за другим игроком',409);
    if(target&&target.profileKey!==profileKey&&(!isolated||body.confirmSamePlayer!==true))fail('Этот ID известен под другим ником. Подтвердите, что аккаунты принадлежат одному игроку.',409);
    if(existing&&existingKey!==profileKey){Object.assign(existing,{profileKey,previousNick:target.nick,confirmedSamePlayer:true,nick:base&&(base.nick||base.name)||nick,linkedAt:now,linkedBy:actor});}
    if(!existing){if(state.playerAccounts.length>=5000)fail('Достигнут лимит сохранённых аккаунтов',409);state.playerAccounts.push({profileKey,room,playerId,...(target&&target.profileKey!==profileKey?{previousNick:target.nick,confirmedSamePlayer:true}:{}),nick:base&&(base.nick||base.name)||nick,createdAt:now,createdBy:actor,createdByName:text(actorName)});}
}
function pendingProviderPayments(state, providerId, field) {
  const recorded = new Set((state.channelOperations || []).filter(row => !row.voidedAt && row.channelId === providerId).map(row => row[field]));
  return (state.paymentFormPayments || []).filter(payment => payment.providerId === providerId && payment.status === 'confirmed' && typeof payment.id === 'string' && payment.id.length > 0 && Number.isSafeInteger(payment.amount) && payment.amount > 0 && payment.amount <= 10000000000 && Number.isFinite(payment.confirmedAt) && !recorded.has(payment.id));
}
function pendingMandarinPayments(state) { return pendingProviderPayments(state, 'mandarin', 'mandarinPaymentId'); }
function pendingCasheraPayments(state) { return pendingProviderPayments(state, 'cashera', 'casheraPaymentId'); }
function pendingMandarinPaymentViews(state) { return pendingMandarinPayments(state).map(p=>({id:p.id,amount:p.amount,displayAmount:providerDisplayAmount('mandarin',p.amount),confirmedAt:p.confirmedAt})); }
function pendingCasheraPaymentViews(state) { return pendingCasheraPayments(state).map(p=>({id:p.id,amount:p.amount,displayAmount:providerDisplayAmount('cashera',p.amount),confirmedAt:p.confirmedAt})); }
function pendingRobokassaPayments(state) { return pendingProviderPayments(state, 'robokassa', 'robokassaPaymentId'); }
function paymentOrderView(p){return p.orderReviewReason?{orderReviewReason:p.orderReviewReason}:p.paymentLinkOrderId?{paymentLinkOrderId:p.paymentLinkOrderId,playerId:p.playerId,clubId:p.clubId,room:p.room,creditAmount:p.creditAmount}:{};}
function pendingRobokassaPaymentViews(state) { return pendingRobokassaPayments(state).map(p=>({id:p.id,amount:p.amount,displayAmount:providerDisplayAmount('robokassa',p.amount),confirmedAt:p.confirmedAt,...paymentOrderView(p)})); }
function pendingProdamusPayments(state) {
  const recorded = new Set((state.channelOperations || []).filter(row => !row.voidedAt).map(row => row.prodamusPaymentId));
  return (state.paymentFormPayments || []).filter(payment =>
    payment.providerId === 'prodamus' && payment.status === 'confirmed' &&
    typeof payment.id === 'string' && payment.id.length > 0 &&
    Number.isSafeInteger(payment.amount) && payment.amount > 0 && payment.amount <= 10000000000 &&
    Number.isFinite(payment.confirmedAt) && !recorded.has(payment.id));
}
function pendingProdamusPaymentViews(state) {
  return pendingProdamusPayments(state).map(p=>({
    id:p.id, amount:p.amount, confirmedAt:p.confirmedAt, displayAmount:prodamusDisplayAmount(p.amount),...paymentOrderView(p),
  }));
}
function validateChannelNote(channelId,direction,note,permissions) {
  if(channelId==='other' && direction==='income' && !permissions.canDelete &&
     (typeof note!=='string' || !note.trim())){
    fail('Укажите комментарий к приходу в разделе «Другое».');
  }
}

function applyOperation(input, body, actor, now = Date.now(), actorName = 'Администратор', permissions = {}) {
  actorName=managerName(actor,actorName);
  const state = JSON.parse(JSON.stringify(input || {revision:0, entries:[], requests:[]}));
  const requestId = text(body.requestId, 100);
  if (!/^[a-zA-Z0-9_-]{16,100}$/.test(requestId)) fail('Не удалось определить операцию. Обновите страницу.');
  const fingerprint = JSON.stringify({...body, accessToken:undefined});
  const previous = state.requests.find(r => r.id === requestId);
  if (previous) {
    if (previous.actor !== actor || previous.fingerprint !== fingerprint) fail('Номер операции уже использован', 409);
    return {state, duplicate:true};
  }
  if (state.requests.length >= 20000) fail('Журнал заполнен. Обратитесь к владельцу.', 409);
  let entry = state.entries.find(e => e.id === body.entryId);
  if(body.action==='tip'){
    const value=amount(body.amount),room=text(body.room,10),playerId=text(body.playerId,65),playerName=text(body.playerName);
    if(!['P21','X','Supr','PP'].includes(room)||!/^[a-zA-Z0-9_-]{1,64}$/.test(playerId))fail('Укажите рум и корректный ID игрока');
    const linkedId=text(body.entryId,100);
    if(linkedId&&(!entry||entry.deletedAt||entry.room!==room||entry.playerId!==playerId))fail('Вывод должен принадлежать тому же игроку и руму');
    state.tips ||= [];
    state.tips.push({id:requestId,amount:value,room,playerId,playerName,entryId:linkedId,note:text(body.note,300),createdAt:now,createdBy:actor,createdByName:text(actorName)});
  }else if(body.action==='tip-cashout'){
    const value=amount(body.amount),room=text(body.room,10),tipRoom=text(body.tipRoom||room,10),playerId=text(body.playerId,65),managerId=text(body.managerId||actor,100);
    if(!['P21','X','Supr','PP'].includes(room)||!['P21','X','Supr','PP'].includes(tipRoom)||!/^[a-zA-Z0-9_-]{1,64}$/.test(playerId))fail('Укажите рум и корректный ID игрока');
    if(actorKey(managerId)!==actorKey(actor)&&!permissions.canDelete)fail('Можно обналичить только свои чаевые',403);
    const tipAllocations=allocateTips(state,managerId,tipRoom,value),account=tipAccounts(state).find(r=>actorKey(r.managerId)===actorKey(managerId)&&r.room===tipRoom);
    state.tipCashouts ||= [];if(state.tipCashouts.length>=5000)fail('Достигнут лимит операций чаевых',409);
    state.tipCashouts.push({id:requestId,amount:value,room,playerId,playerName:text(body.playerName),managerId:account.managerId,managerName:account.managerName,tipRoom,tipAllocations,note:text(body.note,300),createdAt:now,createdBy:actor,createdByName:text(actorName)});
  }else if(body.action==='void-tip-cashout'){
    const row=(state.tipCashouts||[]).find(r=>r.id===body.operationId);if(!row||row.voidedAt)fail('Запись уже отменена или не найдена',409);
    if(actorKey(row.managerId)!==actorKey(actor)&&!permissions.canDelete)fail('Можно отменить только обналичивание своих чаевых',403);
    row.voidedAt=now;row.voidedBy=actor;row.voidedByName=text(actorName);
  }else if(body.action==='void-tip'){
    const tip=(state.tips||[]).find(r=>r.id===body.operationId);
    if(!tip||tip.voidedAt)fail('Запись уже отменена или не найдена',409);
    if(actorKey(tip.createdBy)!==actorKey(actor)&&!permissions.canDelete)fail('Можно отменить только свои чаевые',403);
    if((state.tipCashouts||[]).some(r=>!r.voidedAt&&(r.tipAllocations||[]).some(p=>p.tipId===tip.id)))fail('Сначала отмените обналичивание этих чаевых',409);
    tip.voidedAt=now;tip.voidedBy=actor;
  }else if(body.action==='link-player-identity'){
    const accountId=text(body.accountId),playerId=text(body.playerId,65);
    if(!/^ID\d{6}$/.test(accountId)||!['X','Supr','PP'].includes(body.room)||!/^[1-9]\d{0,15}$/.test(playerId))fail('Проверьте профиль игрока и ID рума');
    state.playerIdentityLinks ||= [];
    const existing=state.playerIdentityLinks.find(p=>p.room===body.room&&p.playerId===playerId);
    if(existing&&existing.accountId!==accountId)fail('Этот '+({X:'X-Poker',Supr:'Suprema',PP:'PPPoker'})[body.room]+' ID уже привязан к другому игроку',409);
    const previousId=text(body.replacePlayerId,65);
    if(previousId&&previousId!==playerId){
      const old=state.playerIdentityLinks.find(p=>p.room===body.room&&p.playerId===previousId);
      if(old&&old.accountId!==accountId)fail('Старая привязка уже изменена. Начните заново.',409);
      const saved=(state.playerAccounts||[]).find(p=>p.room===body.room&&p.playerId===previousId);
      if(saved&&saved.profileKey===body.room+'|'+previousId&&(state.playerAccounts||[]).some(p=>p!==saved&&p.profileKey===saved.profileKey))fail('У аккаунта есть другие привязки. Требуется проверка администратора.',409);
      state.playerIdentityLinks=state.playerIdentityLinks.filter(p=>!(p.room===body.room&&p.playerId===previousId));
      if(saved){saved.previousProfileKey=saved.profileKey;saved.profileKey=body.room+'|'+previousId;saved.unlinkedAt=now;saved.unlinkedBy=actor;}
      state.playerIdentityLinkChanges ||= [];
      state.playerIdentityLinkChanges.push({accountId,room:body.room,previousId,playerId,createdAt:now,createdBy:actor});
    }
    if(!existing){
      if(state.playerIdentityLinks.length>=5000)fail('Достигнут лимит привязок',409);
      state.playerIdentityLinks.push({accountId,room:body.room,playerId,telegramId:text(body.telegramId),nick:text(body.nick),createdAt:now,createdBy:actor,createdByName:text(actorName)});
    }
    // Keep the existing deposit directory grouping when Poker21 is available.
    // A direct player link never needs a Poker21 account.
    const other=state.playerIdentityLinks.find(p=>p.accountId===accountId&&(p.room!==body.room||p.playerId!==playerId));
    const profileKey=body.poker21Id?'P21|'+text(body.poker21Id):other?other.room+'|'+other.playerId:null;
    if(profileKey)savePlayerAccountLink(state,{room:body.room,playerId,profileKey,confirmSamePlayer:true},actor,now,actorName);
  }else if(body.action==='save-player-account'){
    savePlayerAccountLink(state,body,actor,now,actorName);
  }else if(body.action==='edit-channel-operation'){
    const row=(state.channelOperations||[]).find(r=>r.id===body.operationId);
    if(!row||row.voidedAt||row.transferId)fail('Эту операцию нельзя изменить',409);
    if(!permissions.canDelete && (!actorKey(actor)||actorKey(row.createdBy)!==actorKey(actor))){
      fail('Изменять чужие операции можно только главному администратору',403);
    }
    if(body.editVersion!==(row.edits||[]).length)fail('Операция уже изменена. Обновите журнал.',409);
    if(body.counterparty!==undefined&&(row.channelId!=='other'||!['other','zp','allfriends','sergeyMarina','owner','romaPpc'].includes(body.counterparty)))fail('Выберите контрагента');
    if(body.direction!==undefined&&(row.channelId!=='other'||!['income','outgoing'].includes(body.direction)))fail('Направление можно исправить только у ручной операции «Другое»');
    const direction=body.direction===undefined?row.direction:body.direction;
    validateChannelNote(row.channelId,direction,body.note,permissions);
    const value=amount(body.amount),allocations=body.allocations===undefined?null:paymentAllocations(body.allocations,value);
    if(allocations&&row.channelId==='bonuses')fail('Для бонусов укажите одно начисление игроку');
    if(allocations&&direction!=='income')fail('Дробление доступно только для прихода');
    const playerId=allocations?'':text(body.playerId,65);
    if(!allocations&&(!['P21','X','Supr','PP'].includes(body.room)||!/^[a-zA-Z0-9_-]{1,64}$/.test(playerId)))fail('Выберите рум и укажите ID игрока');
    row.edits ||= [];row.edits.push({at:now,by:actor,byName:text(actorName),before:{amount:row.amount,direction:row.direction,room:row.room,playerId:row.playerId,note:row.note,counterparty:row.counterparty||null,allocations:row.allocations||null}});
    Object.assign(row,{amount:value,direction,room:allocations?'':body.room,playerId,note:text(body.note,300)});
    if(body.counterparty!==undefined)row.counterparty=body.counterparty;
    if(allocations)row.allocations=allocations;else delete row.allocations;
  }else if(body.action==='transfer'){
    const sides=['from','to'].map(side=>{const room=body[side+'Room'],playerId=text(body[side+'PlayerId'],65);if(!['P21','X','Supr','PP'].includes(room))fail('Выберите рум с обеих сторон');if(!/^[a-zA-Z0-9_-]{1,64}$/.test(playerId))fail('Укажите ID с обеих сторон');return {room,playerId};});
    const directory=require('./deposit-player-directory').depositPlayerDirectory(state),requestedKey=require('./deposit-player-directory').profileKeyForRoom(text(body.profileKey,80));
    const accounts=sides.map(side=>directory.find(p=>p.room===side.room&&p.playerId===side.playerId));
    const peerTransfer=body.recipientMode==='other'||sides.every(s=>s.room==='X')||(body.recipientMode==='auto'&&(sides[0].room===sides[1].room||accounts[0]?.profileKey!==accounts[1]?.profileKey));
    if(sides[0].room===sides[1].room&&!peerTransfer)fail('Выберите разные румы для перевода');
    if(peerTransfer&&sides[0].room===sides[1].room&&sides[0].playerId===sides[1].playerId)fail('Укажите разных отправителя и получателя');
    const profileKey=requestedKey?((directory.find(p=>p.room+'|'+p.playerId===requestedKey)||{}).profileKey||requestedKey):(accounts[0]&&accounts[0].profileKey);
    if(!profileKey||!accounts[0]||accounts[0].profileKey!==profileKey||accounts.some(p=>!p)||(!peerTransfer&&accounts[1].profileKey!==profileKey))fail(peerTransfer?'Выберите сохранённых отправителя и получателя.':'Перевод доступен только между сохранёнными аккаунтами одного игрока. Сначала сохраните его ID в обоих румах.');
    const playerName=accounts[0].nick||accounts[0].name||text(body.playerName);

    const value=amount(body.amount);state.channelOperations ||= [];if(state.channelOperations.length>9998)fail('Достигнут лимит операций',409);
    sides.forEach((side,n)=>state.channelOperations.push({...side,id:requestId+'_'+n,transferId:requestId,profileKey:accounts[n].profileKey,playerName:peerTransfer?(accounts[n].nick||accounts[n].name||playerName):playerName,...(peerTransfer?{transferKind:sides.every(s=>s.room==='X')?'xpoker-player':'player',counterpartyId:sides[1-n].playerId}:{}),channelId:'transfer',direction:n?'income':'outgoing',amount:value,note:text(body.note,300),createdAt:now,createdBy:actor,createdByName:text(actorName)}));
  }else if(body.action==='channel-operation'){
    const club=body.channelId==='clubs'&&permissions.availableClubs?.find(c=>c.id===body.clubId);
    if(body.channelId==='clubs'&&(!club||body.direction!=='income'))fail('Выберите подключённый клуб для прихода.');
    if(body.channelId==='bonuses'&&body.allocations!==undefined)fail('Для бонусов укажите одного игрока');
    if(body.channelId==='transfer')fail('Используйте форму перевода');
    if(['prodamus','robokassa','mandarin','cashera'].includes(body.channelId)&&body.direction!=='income')fail('Для платёжки доступен только приход');
    if(!channels.some(c=>c.id===body.channelId))fail('Выберите направление');
    if(!['income','outgoing'].includes(body.direction))fail('Выберите приход или вывод');
    if([body.prodamusPaymentId,body.robokassaPaymentId,body.mandarinPaymentId,body.casheraPaymentId].filter(id=>id!==undefined).length>1) fail('Укажите один платёж');
    const mandarinPayment = body.mandarinPaymentId === undefined ? null : pendingMandarinPayments(state).find(row => row.id === body.mandarinPaymentId);
    const casheraPayment = body.casheraPaymentId === undefined ? null : pendingCasheraPayments(state).find(row => row.id === body.casheraPaymentId);
    if(body.mandarinPaymentId !== undefined && (!mandarinPayment || body.channelId !== 'mandarin' || body.direction !== 'income')) fail('Платёж уже записан или недоступен. Обновите кассу.',409);
    if(body.casheraPaymentId !== undefined && (!casheraPayment || body.channelId !== 'cashera' || body.direction !== 'income')) fail('Платёж уже записан или недоступен. Обновите кассу.',409);
    const roboPayment = body.robokassaPaymentId === undefined ? null : pendingRobokassaPayments(state).find(row => row.id === body.robokassaPaymentId);
    if(body.robokassaPaymentId !== undefined && (!roboPayment || body.channelId !== 'robokassa' || body.direction !== 'income')) fail('Платёж уже записан или недоступен. Обновите кассу.',409);
    const payment = body.prodamusPaymentId === undefined ? null : pendingProdamusPayments(state).find(row => row.id === body.prodamusPaymentId);
    if (body.prodamusPaymentId !== undefined && (!payment || body.channelId !== 'prodamus')) fail('Платёж уже записан или недоступен. Обновите кассу.', 409);
    validateChannelNote(body.channelId,body.direction,body.note,permissions);
    const grossValue=amount(casheraPayment ? casheraPayment.amount : mandarinPayment ? mandarinPayment.amount : roboPayment ? roboPayment.amount : payment ? payment.amount : body.amount);
    const value=providerDisplayAmount(body.channelId,grossValue);
    const allocations=body.allocations===undefined?null:paymentAllocations(body.allocations,value);
    if(allocations&&body.direction!=='income')fail('Дробление доступно только для прихода');
    if(!allocations&&!['P21','X','Supr','PP'].includes(body.room))fail('Выберите рум');
    const playerId=allocations?'':text(body.playerId,65);if(!allocations&&!/^[a-zA-Z0-9_-]{1,64}$/.test(playerId))fail('Укажите ID игрока');
    state.channelOperations ||= [];if(state.channelOperations.length>=10000)fail('Достигнут лимит операций',409);
    if(body.counterparty!==undefined&&(body.channelId!=='other'||!['other','zp','allfriends','sergeyMarina','owner','romaPpc'].includes(body.counterparty)))fail('Выберите контрагента');
    state.channelOperations.push({...(club?{clubId:club.id,clubName:club.name}:{}),...(body.counterparty?{counterparty:body.counterparty}:{}),id:requestId,...(payment?{prodamusPaymentId:payment.id}:{}),...(roboPayment?{robokassaPaymentId:roboPayment.id}:{}),...(mandarinPayment?{mandarinPaymentId:mandarinPayment.id}:{}),...(casheraPayment?{casheraPaymentId:casheraPayment.id}:{}),channelId:body.channelId,direction:body.direction,room:allocations?'':body.room,playerId,amount:value,...(grossValue!==value?{grossAmount:grossValue}:{}),...(allocations?{allocations}:{}),note:text(body.note,300),createdAt:casheraPayment?casheraPayment.confirmedAt:mandarinPayment?mandarinPayment.confirmedAt:roboPayment?roboPayment.confirmedAt:payment?payment.confirmedAt:now,createdBy:actor,createdByName:text(actorName)});
  }else if(body.action==='void-channel-operation'){
    const operation=(state.channelOperations||[]).find(r=>r.id===body.operationId);
    if(!operation||operation.voidedAt)fail('Операция уже отменена или не найдена',409);
    for(const row of state.channelOperations){if(row.id===operation.id||(operation.transferId&&row.transferId===operation.transferId)){row.voidedAt=now;row.voidedBy=actor;row.voidedByName=text(actorName);}}
  }else if (body.action === 'create') {
    if (state.entries.length >= 2000) fail('Достигнут лимит реквизитов', 409);
    const data = body.entry || {};
    const room=text(data.room,10),playerId=text(data.playerId,64);
    if(!['P21','X','Supr','PP'].includes(room)) fail('Выберите рум');
    if(!/^[a-zA-Z0-9_-]{1,64}$/.test(playerId)) fail('Укажите корректный ID игрока в руме');
    const paymentType=data.paymentType==='usdt'?'usdt':'bank',wallet=text(data.wallet,100),network=text(data.network,20).toUpperCase().replace(/^(?:ТРЦ|ТРС|TRC)[ -]?20$|^(?:TRON|ТРОН)$/,'TRC20');
    if(paymentType==='usdt'&&parser.walletError(wallet))fail(parser.walletError(wallet));
    if(paymentType==='usdt'&&network!=='TRC20')fail('Укажите сеть TRC20');
    const card = text(data.card, 32).replace(/[ -]/g, '');
    const phoneWarning = parser.phoneError(data.phone);
    if (phoneWarning) fail(phoneWarning);
    const phone = parser.normalizePhone(data.phone);
    if (card && !/^\d{16,19}$/.test(card)) fail('Проверьте номер карты');
    const paymentLink = parser.safeLink(data.paymentLink);
    if (data.paymentLink && !paymentLink) fail('Ссылка должна начинаться с https://');
    if (paymentType!=='usdt'&&!card && !phone && !paymentLink) fail('Укажите карту, телефон или ссылку на платёжку');
    if (paymentType!=='usdt'&&!text(data.bank) && !paymentLink) fail('Укажите банк');
    const recipient=text(data.recipient)||(paymentType==='usdt'?'ID '+playerId:'');
    if (state.entries.some(e => !e.deletedAt && !e.archived && summary(e).remaining > 0 && (e.paymentType||'bank')===paymentType && (e.wallet||'')===wallet && e.card === card && e.phone === phone && e.paymentLink === paymentLink && e.recipient.toLowerCase() === recipient.toLowerCase())) fail('Такой активный реквизит уже есть. Используйте его карточку.', 409);
    entry = {id:requestId, room, playerId, paymentType,wallet,network,card, phone, paymentLink, bank:paymentType==='usdt'?'USDT':text(data.bank), recipient,
      note:text(data.note, 500), rawText:text(data.rawText, 5000), total:amount(data.total), createdAt:now, createdBy:actor, createdByName:text(actorName), archived:false, payments:[], changes:[]};
    if(data.selectedProfileKey&&!data.linkPoker21Id){
      const directory=require('./deposit-player-directory').depositPlayerDirectory(state);
      const selectedKey=text(data.selectedProfileKey,80),base=directory.find(p=>p.profileKey===selectedKey);
      if(!base)fail('Выбранный игрок не найден. Выберите его заново');
      const target=directory.find(p=>p.room===room&&p.playerId===playerId);
      if((!target||target.profileKey!==selectedKey)&&data.confirmAccountLink!==true)fail('Подтвердите принадлежность аккаунтов одному игроку');
      savePlayerAccountLink(state,{profileKey:selectedKey,room,playerId,confirmSamePlayer:data.confirmAccountLink===true},actor,now,actorName);
    }
    if(data.linkPoker21Id){
      const anchor=text(data.linkPoker21Id,64);
      if(data.confirmAccountLink!==true)fail('Подтвердите, что ID Poker21 принадлежит этому игроку');
      const base=require('./deposit-player-directory').depositPlayerDirectory(state).find(p=>p.room==='P21'&&p.playerId===anchor);
      if(!base)fail('ID Poker21 не найден. Выберите существующего игрока');
      savePlayerAccountLink(state,{profileKey:base.profileKey,room,playerId,confirmSamePlayer:true},actor,now,actorName);
    }
    state.entries.unshift(entry);
  } else {
    if (!entry) fail('Реквизит не найден', 404);
    if(entry.deletedAt) fail('Вывод удалён',409);
    if(body.action==='delete'){if(!permissions.canDelete)fail('Удаление доступно только главному администратору',403);entry.deletedAt=now;entry.deletedBy=actor;entry.deletedByName=text(actorName);}
    else if(body.action==='poker21-resume'){
      const offer=availablePoker21Offer(summary(entry)),pause=require('./house-booking-pause');
      if(!permissions.poker21||body.clubId!=='758417')fail('Нет доступа.',403);
      if(!offer||offer.id!==body.offerId||!pause(now,entry.poker21ResumeUntil))fail('Заявка не находится на ночной паузе.',409);
      entry.poker21ResumeUntil=pause.pauseEnd(now);
    }else if(body.action==='poker21-split'){
      if(!permissions.poker21||body.clubId!=='758417')fail('Только администраторы Двух Тузов.',403);
      const available=availablePoker21Offer(summary(entry));
      if(!available||available.id!==body.offerId)fail('Обновите заявку.',409);
      if(!Number.isSafeInteger(body.minimum)||body.minimum<0||body.minimum>available.amount)fail('Минимум должен быть в пределах свободной суммы.');
      entry.poker21Minimum=body.minimum;
    }else if(body.action==='poker21-publish'){
      const value=amount(body.amount);
      if(entry.poker21Offer||entry.archived||(entry.paymentType||'bank')!=='bank'||!(entry.phone||entry.card)||!entry.bank||
          value<100000||value>1000000||value>summary(entry).available)fail('Проверьте реквизиты и свободную сумму (от 1 000 до 10 000 ₽).',409);
      entry.poker21BookingOriginalCents=value;
      entry.poker21Offer={id:requestId,amount:value,createdAt:now,by:actor};
    }else if(body.action==='poker21-unpublish'){
      const offer=availablePoker21Offer(summary(entry));
      if(!offer||offer.id!==body.offerId)fail('Обновите карточку вывода.',409);
      delete entry.poker21Offer;
      if(permissions.adminRemoval)entry.poker21RemovedByAdmin=actor;
      entry.poker21RemovedOffer=availablePoker21Offer(summary(entry))?.id||offer.id;
    }else if(body.action==='poker21-remove-reservation'){
      const reservation=summary(entry).reservations.find(r=>r.id===body.reservationId);
      if(!permissions.adminRemoval||!reservation?.poker21OfferId||reservation.poker21Club!==body.clubId||reservation.confirmedAt||reservation.releasedAt)fail('Бронь больше недоступна.',409);
      entry.poker21RemovedByAdmin=actor;
      delete entry.poker21Offer;
    }else if(body.action==='poker21-take'){
      if(require('./house-booking-pause')(now,entry.poker21ResumeUntil))fail('Бронирование на паузе до 06:00 МСК.',409);
      const offer=availablePoker21Offer(summary(entry));
      if(!permissions.poker21||!offer||offer.id!==body.offerId||entry.archived||offer.amount>summary(entry).available)fail('Заявка больше недоступна.',409);
      entry.reservations ||= [];
      if(entry.reservations.length>=1000||summary(entry).reservations.some(r=>r.poker21OfferId===offer.id&&!r.confirmedAt&&!r.releasedAt))fail('Заявка недоступна.',409);
      const minimum=Math.min(entry.poker21Minimum||offer.amount,offer.amount);
      const requested=body.takeCents??(minimum===offer.amount?offer.amount:null);
      if(!Number.isSafeInteger(requested)||requested<minimum||requested>offer.amount)fail('Проверьте сумму брони и установленный минимум.',409);
      const original=withdrawalBookingOriginal(entry,offer);
      const step=require('./booking-step')(original);
      if(requested<offer.amount&&requested%step)fail('Сумма частичной брони должна быть кратна '+step/100+' ₽.',400);
      entry.poker21BookingOriginalCents=original;
      if(body.takingFeeBps!==undefined&&(!Number.isInteger(body.takingFeeBps)||body.takingFeeBps<0||body.takingFeeBps>10000))throw Error('Некорректная комиссия клуба');
      entry.reservations.push({id:requestId,amount:requested,...(body.takingFeeBps!==undefined?{takingFeeBps:body.takingFeeBps}:{}),poker21OfferId:offer.id,poker21Club:body.clubId,poker21Account:body.poker21Account,poker21ExpiresAt:now+900000,createdAt:now,createdBy:actor,createdByName:actorName,note:'Бронь Poker21'});
    }else if(['poker21-paid','poker21-cancel','poker21-extend'].includes(body.action)){
      const r=entry.reservations?.find(r=>r.id===body.reservationId);
      const attachingMissingReceipt=body.action==='poker21-paid' && r?.poker21Paid && r.hasPoker21Receipt!==true;
      const withdrawingReceipt=permissions.canCancelPaid===true && body.action==='poker21-cancel' && r?.poker21Paid && r.hasPoker21Receipt===true &&
        body.cancelPaidAt===r.poker21Paid;
      if(!permissions.poker21||!r||r.poker21Club!==body.clubId||!r.poker21OfferId||r.confirmedAt||r.releasedAt||(!attachingMissingReceipt&&!withdrawingReceipt&&(r.poker21Paid||now>=r.poker21ExpiresAt)))fail('Бронь больше недоступна.',409);
      if(body.action==='poker21-paid'){
        if(permissions.validatedReceipt!==true)fail('Для отметки оплаты нужен чек.',409);
        r.poker21Paid ||= now;
        r.poker21PaidBy ||= actor;
        r.hasPoker21Receipt=true;
      }
      else if(body.action==='poker21-extend'){
        if(r.extendedAt)fail('Бронь уже продлена.',409);
        r.extendedAt=now;
        r.poker21ExpiresAt+=3600000;
      }else {r.releasedAt=now;r.releasedBy=actor;}
    }
    else if (body.action === 'edit-phone') {
      if(entry.archived)fail('Реквизит в архиве',409);
      if((entry.paymentType||'bank')!=='bank')fail('У этого вывода нет банковского телефона');
      if(body.previousPhone!==entry.phone)fail('Номер уже изменён. Обновите карточку.',409);
      const warning=parser.phoneError(body.phone),phone=parser.normalizePhone(body.phone);
      if(warning||!phone)fail(warning||'Укажите корректный телефон');
      if(phone===entry.phone)fail('Новый номер совпадает с текущим');
      if(summary(entry).reserved>0)fail('Сначала освободите или завершите брони по старому номеру.',409);
      if(state.entries.some(e=>e.id!==entry.id&&!e.deletedAt&&!e.archived&&summary(e).remaining>0&&(e.paymentType||'bank')==='bank'&&(e.wallet||'')===(entry.wallet||'')&&e.card===entry.card&&e.phone===phone&&e.paymentLink===entry.paymentLink&&e.recipient.toLowerCase()===entry.recipient.toLowerCase()))fail('Такой активный реквизит уже есть. Используйте его карточку.',409);
      const edits=entry.phoneChanges||=[];
      if(edits.length>=1000)fail('Достигнут лимит изменений',409);
      edits.push({id:requestId,before:entry.phone,after:phone,createdAt:now,createdBy:actor,createdByName:text(actorName)});
      entry.phone=phone;
    }
    else if (body.action === 'return') {
      if(entry.archived) fail('Реквизит в архиве',409);
      const value=amount(body.amount);
      if(value>summary(entry).available) fail('Сумма возврата больше доступного остатка. Сначала освободите нужный резерв.',409);
      entry.returns ||= [];
      if(entry.returns.length>=1000) fail('Достигнут лимит возвратов',409);
      entry.returns.push({id:requestId,amount:value,note:text(body.note,300),createdAt:now,createdBy:actor,createdByName:text(actorName)});
    } else if(body.action==='void-return') {
      const returned=(entry.returns||[]).find(r=>r.id===body.returnId);
      if(!returned||returned.voidedAt) fail('Возврат уже отменён или не найден',409);
      returned.voidedAt=now;returned.voidedBy=actor;returned.voidedByName=text(actorName);entry.archived=false;
    } else if (body.action === 'reserve') {
      if (entry.archived) fail('Реквизит в архиве',409);
      const value=amount(body.amount);
      if(value>summary(entry).available) fail('Сумма больше доступного остатка: часть средств уже зарезервирована.',409);
      entry.reservations ||= [];
      if(entry.reservations.length>=1000) fail('Достигнут лимит резервов',409);
      const depositorId=text(body.depositorId,65),depositorRoom=text(body.depositorRoom,10);
      if(depositorRoom&&!['P21','X','Supr','PP'].includes(depositorRoom)) fail('Выберите рум того, кто депает');
      if(depositorRoom&&!depositorId) fail('Укажите ID того, кто депает');
      if(depositorId&&!/^[a-zA-Z0-9_-]{1,64}$/.test(depositorId)) fail('Проверьте ID того, кто депает');
      if(body.reservationChannel!==undefined&&body.reservationChannel!=='exchip')fail('Неизвестный канал брони');
      entry.reservations.push({id:requestId,...(body.reservationChannel==='exchip'?{channelId:'exchip'}:{}),amount:value,depositorId,depositorRoom,note:text(body.note,300),createdAt:now,createdBy:actor,createdByName:text(actorName)});
    } else if (body.action === 'confirm-reservation' || body.action === 'release-reservation') {
      const reservation=(entry.reservations||[]).find(r=>r.id===body.reservationId);
      if(!reservation || reservation.confirmedAt || reservation.releasedAt || (reservation.poker21ExpiresAt && !reservation.poker21Paid && now>=reservation.poker21ExpiresAt)) fail('Резерв уже обработан или не найден',409);
      if(body.action==='release-reservation'&&reservation.poker21Paid)fail('Клуб уже отметил оплату. Проверьте поступление и подтвердите бронь клуба.',409);
      if(body.action==='confirm-reservation'){if(body.amount===undefined)fail('Обновите приложение: форма подтверждения брони устарела.',409);if(body.expectedReservationAmount!==undefined&&body.expectedReservationAmount!==reservation.amount)fail('Сумма брони изменилась. Откройте карточку заново.',409);const partial=reservation.channelId==='exchip'&&body.expectedReservationAmount===reservation.amount&&Number.isSafeInteger(body.amount)&&body.amount>0&&body.amount<reservation.amount;if(!Number.isSafeInteger(body.amount)||body.amount!==reservation.amount&&!partial)fail('Оплаченная сумма не совпадает с суммой брони. Проверьте карточку и сумму.',409);}
      if(body.action==='confirm-reservation'&&body.paymentSource!==undefined&&!['player','owner','allfriends','sergeyMarina','romaPpc'].includes(body.paymentSource))fail('Выберите источник оплаты');
      if(body.action==='confirm-reservation'&&reservation.poker21OfferId){
        if(!reservation.poker21Paid||reservation.hasPoker21Receipt!==true)fail('Для подтверждения вывода нужен чек плательщика.',409);
        if(entry.payments.length>=1000)fail('Достигнут лимит операций',409);
        reservation.confirmedAt=now;reservation.confirmedBy=actor;reservation.confirmedByName=text(actorName);
        (state.poker21Credits ||= []).push({id:reservation.id,clubId:reservation.poker21Club,
          account:reservation.poker21Account,takingFeeBps:reservation.takingFeeBps,amountCents:reservation.amount,confirmedAt:now});
        entry.payments.push({id:requestId,reservationId:reservation.id,channelId:'poker21',amount:reservation.amount,note:reservation.note,createdAt:now,createdBy:actor,createdByName:text(actorName)});
      }else if(body.action==='confirm-reservation'&&['owner','allfriends','sergeyMarina','romaPpc'].includes(body.paymentSource)){
        if(reservation.channelId==='exchip')fail('Для брони Эксчип используйте подтверждение выплаты через Эксчип');
        if(body.allocations!==undefined||body.depositorId||body.depositorRoom)fail('Для этого источника оплаты не указывайте депозит игрока');
        if(entry.payments.length>=1000)fail('Достигнут лимит операций по реквизиту',409);
        reservation.confirmedAt=now;reservation.confirmedBy=actor;reservation.confirmedByName=text(actorName);reservation.paymentSource=body.paymentSource;
        entry.payments.push({id:requestId,reservationId:reservation.id,paymentSource:body.paymentSource,amount:reservation.amount,note:reservation.note,createdAt:now,createdBy:actor,createdByName:text(actorName)});
      }else if(body.action==='confirm-reservation'&&reservation.channelId==='exchip'){
        if(entry.payments.length>=1000)fail('Достигнут лимит операций по реквизиту',409);
        const paidAmount=body.amount;
        if(paidAmount===reservation.amount){reservation.confirmedAt=now;reservation.confirmedBy=actor;reservation.confirmedByName=text(actorName);}
        else {reservation.originalAmount ||= reservation.amount;reservation.amount-=paidAmount;}
        entry.payments.push({id:requestId,reservationId:reservation.id,channelId:'exchip',amount:paidAmount,note:reservation.note,createdAt:now,createdBy:actor,createdByName:text(actorName)});
      }else if(body.action==='confirm-reservation') {
        let allocations;
        if(body.allocations!==undefined)allocations=paymentAllocations(body.allocations,reservation.amount);
        const depositorId=allocations?'':text(body.depositorId===undefined?reservation.depositorId:body.depositorId,65),depositorRoom=allocations?'':text(body.depositorRoom===undefined?reservation.depositorRoom:body.depositorRoom,10);
        if(!allocations&&!['P21','X','Supr','PP'].includes(depositorRoom))fail('Выберите рум того, кто депает');
        if(!allocations&&!/^[a-zA-Z0-9_-]{1,64}$/.test(depositorId))fail('Укажите ID того, кто депает');
        reservation.depositorId=depositorId;reservation.depositorRoom=depositorRoom;
        if(allocations)reservation.allocations=allocations;
        if(entry.payments.length>=1000) fail('Достигнут лимит операций по реквизиту',409);
        reservation.confirmedAt=now;reservation.confirmedBy=actor;reservation.confirmedByName=text(actorName);
        entry.payments.push({id:requestId,reservationId:reservation.id,amount:reservation.amount,...(allocations?{allocations}:{}),depositorId:reservation.depositorId||'',depositorRoom:reservation.depositorRoom||'',note:reservation.note,createdAt:now,createdBy:actor,createdByName:text(actorName)});
      } else {reservation.releasedAt=now;reservation.releasedBy=actor;reservation.releasedByName=text(actorName);}
    } else if (body.action === 'payment') {
      if (entry.archived) fail('Реквизит в архиве', 409);
      const value = amount(body.amount);
      if (value > summary(entry).available) fail('Сумма больше текущего остатка. Обновите карточку.', 409);
      if (entry.payments.length >= 1000) fail('Достигнут лимит операций по реквизиту', 409);
      entry.payments.push({id:requestId, amount:value, note:text(body.note, 300), createdAt:now, createdBy:actor, createdByName:text(actorName)});
    } else if (body.action === 'void') {
      const payment = entry.payments.find(p => p.id === body.paymentId);
      if (!payment || payment.voidedAt) fail('Операция уже отменена или не найдена', 409);
      payment.voidedAt = now; payment.voidedBy = actor; payment.voidedByName = text(actorName); entry.archived = false;
    } else if (body.action === 'add-amount') {
      if (entry.archived) fail('Нельзя добавить сумму к выводу в архиве', 409);
      const added=amount(body.amount),before=entry.total,total=amount(before+added);
      entry.changes.push({id:requestId,before,after:total,added,reason:text(body.reason,300)||'Дополнительная сумма вывода',createdAt:now,createdBy:actor,createdByName:text(actorName)});
      entry.total=total;
    } else if (body.action === 'adjust') {
      if (entry.archived) fail('Сначала верните реквизит из архива отменой операции', 409);
      const total = amount(body.total);
      if (total < summary(entry).paid + summary(entry).reserved + summary(entry).returned) fail('Общая сумма меньше проведённых депозитов, возвратов и замороженных резервов', 409);
      const reason = text(body.reason, 300);
      if (!reason) fail('Укажите причину изменения суммы');
      entry.changes.push({id:requestId, before:entry.total, after:total, reason, createdAt:now, createdBy:actor, createdByName:text(actorName)}); entry.total = total;
    } else if (body.action === 'archive') {
      if (summary(entry).remaining !== 0) fail('В архив можно убрать только полностью закрытый реквизит', 409);
      entry.archived = true;
    } else fail('Неизвестная операция');
  }
  if(entry){
    const before=(input?.entries||[]).find(e=>e.id===entry.id);
    if(entry.poker21Offer){
      const current=summary(entry),offer=entry.poker21Offer;
      const held=current.reservations.some(r=>r.poker21OfferId===offer.id&&!r.confirmedAt&&!r.releasedAt);
      if(entry.deletedAt||entry.archived||body.action==='edit-phone'||current.reservations.some(r=>r.poker21OfferId===offer.id&&r.confirmedAt)||(!held&&current.available<offer.amount))delete entry.poker21Offer;
    }
    const previousOffer=before&&availablePoker21Offer(summary(before));
    const nextOffer=availablePoker21Offer(summary(entry));
    const bookingChange=Boolean(body.action==='poker21-take'||body.action==='poker21-cancel'||body.action==='poker21-remove-reservation'||
      (body.action==='confirm-reservation'&&before?.reservations?.some(r=>r.id===body.reservationId&&r.poker21OfferId)));
    const publication=bookingChange
      ? (!entry.poker21Publications?.length && previousOffer?{...previousOffer,createdAt:previousOffer.createdAt||entry.createdAt}:null)
      : (nextOffer?.id!==previousOffer?.id?nextOffer:null);
    if(publication){
      entry.poker21Publications ||= [];
      if(!entry.poker21Publications.some(offer=>offer.id===publication.id))
        entry.poker21Publications.push({id:publication.id,amount:publication.amount,createdAt:publication.createdAt||now,
          by:publication.by||(!bookingChange?actor:undefined)});
    }
    if(summary(entry).remaining!==0)delete entry.closedAt;
    else if(before&&summary(before).remaining!==0)entry.closedAt=now;
  }
  state.revision += 1;
  state.requests.push({id:requestId, actor, fingerprint});
  return {state, duplicate:false};
}
function destinations(deposits){return [{id:'withdrawals',title:'На выводы',amount:deposits},{id:'payment-links',title:'В платёжки',amount:null},{id:'exchip',title:'Эксчип бот',amount:null},{id:'runex',title:'Рунекс',amount:null},{id:'clubs',title:'Клубам',amount:null},{id:'all-friends',title:'Ол френдс',amount:null}];}
function statisticsRange(options={},now=Date.now()) {
  const day=86400000,cutoff=3*3600000;
  const businessDay=Math.floor((now-cutoff)/day)*day;
  const iso=n=>new Date(n).toISOString().slice(0,10);
  let from,to;
  const preset=options.preset||'all';
  if(preset==='all')return {preset,start:null,end:null};
  if(preset==='today'||preset==='yesterday'){from=iso(businessDay-(preset==='yesterday'?day:0));to=from;}
  else if(preset==='week'||preset==='previous-week'){
    const monday=businessDay-((new Date(businessDay).getUTCDay()+6)%7)*day-(preset==='previous-week'?7*day:0);
    from=iso(monday);to=iso(monday+6*day);
  }else if(preset==='custom'){
    from=options.from;to=options.to;
    for(const value of [from,to])if(typeof value!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(value)||!Number.isFinite(Date.parse(value))||iso(Date.parse(value))!==value)throw Object.assign(new Error('Выберите корректные даты'),{status:400});
    if(from>to)throw Object.assign(new Error('Начало периода должно быть раньше окончания'),{status:400});
  }else throw Object.assign(new Error('Неизвестный период'),{status:400});
  return {preset,from,to,start:Date.parse(from)+cutoff,end:Date.parse(to)+day+cutoff};
}
function view(state,now=Date.now(),options={}) {
  state={...state,channelOperations:(state.channelOperations||[]).map(row=>row.direction==='income'?{...row,amount:providerDisplayAmount(row.channelId,row.amount),...(providerDisplayAmount(row.channelId,row.amount)!==row.amount&&row.grossAmount===undefined?{grossAmount:row.amount}:{})}:row)};
  const period=statisticsRange(options,now);
  const included=row=>period.start===null||(row.createdAt>=period.start&&row.createdAt<period.end);
  const entries = (state.entries || []).filter(e=>!e.deletedAt).map(e=>({...summary(e),tipAmount:(state.tips||[]).filter(t=>t.entryId===e.id&&!t.voidedAt).reduce((n,t)=>n+t.amount,0)}));
  const active = entries.filter(e => !e.archived);
  const operations=(state.channelOperations||[]).filter(r=>!r.voidedAt&&!r.transferId&&r.channelId!=='bonuses'&&included(r));
  const payoutDeposits=entries.reduce((s,e)=>s+e.payments.filter(p=>!p.voidedAt&&!['exchip','poker21'].includes(p.channelId)&&!['owner','allfriends','sergeyMarina','romaPpc'].includes(p.paymentSource)&&included(p)).reduce((n,p)=>n+p.amount,0),0);
  const exchipPayments=entries.flatMap(e=>e.payments.filter(p=>!p.voidedAt&&p.channelId==='exchip').map(p=>({...p,room:e.room,playerId:e.playerId,channelId:'exchip',direction:'outgoing'})));
  const exchipPaid=exchipPayments.filter(included).reduce((sum,p)=>sum+p.amount,0);
  const allfriendsPaid=entries.reduce((s,e)=>s+e.payments.filter(p=>!p.voidedAt&&p.paymentSource==='allfriends'&&included(p)).reduce((n,p)=>n+p.amount,0),0);
  const ownerPaid=entries.reduce((s,e)=>s+e.payments.filter(p=>!p.voidedAt&&p.paymentSource==='owner'&&included(p)).reduce((n,p)=>n+p.amount,0),0);
  const romaPpcPaid=entries.reduce((s,e)=>s+e.payments.filter(p=>!p.voidedAt&&p.paymentSource==='romaPpc'&&included(p)).reduce((n,p)=>n+p.amount,0),0);
  const sergeyMarinaPaid=entries.reduce((s,e)=>s+e.payments.filter(p=>!p.voidedAt&&p.paymentSource==='sergeyMarina'&&included(p)).reduce((n,p)=>n+p.amount,0),0);
  const receivedTips=(state.tips||[]).filter(r=>!r.voidedAt&&included(r)),cashoutRows=(state.tipCashouts||[]).filter(r=>!r.voidedAt&&included(r)),tipsReceived=receivedTips.reduce((n,r)=>n+r.amount,0),tipsCashedOut=cashoutRows.reduce((n,r)=>n+r.amount,0);
  const deposits=payoutDeposits+tipsCashedOut+operations.filter(r=>r.direction==='income').reduce((s,r)=>s+r.amount,0);
  const managers=new Map();
  function manager(actor,name){name=managerName(actor,name);const id=String(actor||'unknown');if(!managers.has(id))managers.set(id,{id,name:name||'Менеджер не указан',deposits:0,returned:0,reserved:0,outgoing:0});const row=managers.get(id);if(name)row.name=name;return row;}
  for(const e of entries){
    for(const p of e.payments){if(p.voidedAt||!included(p))continue;const reservation=p.reservationId&&e.reservations.find(r=>r.id===p.reservationId);const m=manager(reservation?reservation.createdBy:p.createdBy,reservation?reservation.createdByName:p.createdByName);if(!['exchip','poker21'].includes(p.channelId)&&!['owner','allfriends','sergeyMarina','romaPpc'].includes(p.paymentSource))m.deposits+=p.amount;if(p.paymentSource==='allfriends')m.allfriendsPaid=(m.allfriendsPaid||0)+p.amount;if(p.paymentSource==='owner')m.ownerPaid=(m.ownerPaid||0)+p.amount;if(['romaPpc','sergeyMarina'].includes(p.paymentSource))m[p.paymentSource+'Paid']=(m[p.paymentSource+'Paid']||0)+p.amount;m.outgoing+=p.amount;}
    for(const r of e.returns){if(!r.voidedAt&&included(r))manager(r.createdBy,r.createdByName).returned+=r.amount;}
    for(const r of e.reservations){if(!r.confirmedAt&&!r.releasedAt&&included(r))manager(r.createdBy,r.createdByName).reserved+=r.amount;}
  }
  for(const r of operations){const m=manager(r.createdBy,r.createdByName);m.channelAmounts ||= {};if(r.direction==='income'){m.deposits+=r.amount;m.channelAmounts[r.channelId]=(m.channelAmounts[r.channelId]||0)+r.amount;}else m.outgoing+=r.amount;}
  for(const r of receivedTips){const m=manager(r.createdBy,r.createdByName);m.tipsReceived=(m.tipsReceived||0)+r.amount;m.outgoing+=r.amount;}
  for(const r of cashoutRows){const m=manager(r.managerId,r.managerName);m.tipsCashedOut=(m.tipsCashedOut||0)+r.amount;m.deposits+=r.amount;}
  function withChannels(rows,channelAmounts){return rows.map(d=>channels.some(c=>c.id===d.id)?{...d,amount:channelAmounts[d.id]||0}:d).concat(channels.filter(c=>c.id!=='bonuses'&&!rows.some(d=>d.id===c.id)).map(c=>({id:c.id,title:c.name,amount:channelAmounts[c.id]||0})));}
  const channelAmounts={};for(const r of operations)if(r.direction==='income')channelAmounts[r.channelId]=(channelAmounts[r.channelId]||0)+r.amount;
  const otherCategories=new Map();
  for(const r of operations)if(r.channelId==='other'&&r.direction==='income'){const category={zp:'ЗП',allfriends:'Алл френдс',sergeyMarina:'Сергей/Марина',romaPpc:'Рома PPC',owner:'Владельцу'}[r.counterparty]||'';const note=String(r.note||'').trim().replace(/\s+/g,' ');const title=[category,note].filter(Boolean).join(' · ')||'Без комментария';otherCategories.set(title,(otherCategories.get(title)||0)+r.amount);}
  const playerRows=new Map(),{knownPlayerNick}=require('./deposit-player-directory');
  function player(room,id){room=String(room||'');id=String(id||'');const key=room+'|'+id;if(!playerRows.has(key))playerRows.set(key,{room,playerId:id,nick:knownPlayerNick(room,id),deposits:0,withdrawals:0});return playerRows.get(key);}
  function depositParts(record){const parts=record.allocations||[{depositorRoom:record.depositorRoom,depositorId:record.depositorId,amount:record.amount}];for(const part of parts)player(part.depositorRoom,part.depositorId).deposits+=part.amount;}
  for(const e of entries)for(const paid of e.payments){if(paid.voidedAt||!included(paid))continue;if(!['exchip','poker21'].includes(paid.channelId)&&!['owner','allfriends','sergeyMarina','romaPpc'].includes(paid.paymentSource))depositParts(paid);player(e.room,e.playerId).withdrawals+=paid.amount;}
  for(const r of operations){if(r.direction==='income')depositParts(r.allocations?r:{...r,depositorRoom:r.room,depositorId:r.playerId});else player(r.room,r.playerId).withdrawals+=r.amount;}
  for(const r of receivedTips)player(r.room,r.playerId).withdrawals+=r.amount;
  for(const r of cashoutRows)player(r.room,r.playerId).deposits+=r.amount;
  const players=[...playerRows.values()].sort((a,b)=>(b.deposits+b.withdrawals)-(a.deposits+a.withdrawals)||a.room.localeCompare(b.room)||a.playerId.localeCompare(b.playerId));
  const withdrawals=entries.filter(included).reduce((s,e)=>({total:s.total+e.total,paid:s.paid+e.paid,returned:s.returned+e.returned,remaining:s.remaining+e.remaining,reserved:s.reserved+e.reserved}),{total:0,paid:0,returned:0,remaining:0,reserved:0});
  withdrawals.total+=tipsReceived;withdrawals.paid+=tipsReceived;
  const statistics={period,tipsCashedOut,tips:(state.tips||[]).filter(r=>!r.voidedAt&&included(r)).reduce((n,r)=>n+r.amount,0),ownerPaid,allfriendsPaid,romaPpcPaid,sergeyMarinaPaid,bonuses:(state.channelOperations||[]).filter(r=>r.channelId==='bonuses'&&!r.voidedAt&&included(r)).reduce((s,r)=>s+(r.direction==='outgoing'?-r.amount:r.amount),0),bonusDebits:(state.channelOperations||[]).filter(r=>r.channelId==='bonuses'&&r.direction==='outgoing'&&!r.voidedAt&&included(r)).reduce((s,r)=>s+r.amount,0),deposits,withdrawals,players,otherCategories:[...otherCategories].map(([title,amount])=>({title,amount})),cashWithdrawals:entries.filter(included).reduce((sum,e)=>sum+e.total,0),exchipWithdrawals:exchipPaid+operations.filter(r=>r.channelId==='exchip'&&r.direction==='outgoing').reduce((sum,r)=>sum+r.amount,0),outgoing:entries.reduce((n,e)=>n+e.payments.filter(p=>p.channelId==='poker21'&&!p.voidedAt&&included(p)).reduce((v,p)=>v+p.amount,0),0)+tipsReceived+payoutDeposits+exchipPaid+ownerPaid+allfriendsPaid+romaPpcPaid+sergeyMarinaPaid+operations.filter(r=>r.direction==='outgoing').reduce((s,r)=>s+r.amount,0),returned:entries.reduce((s,e)=>s+e.returns.filter(r=>!r.voidedAt&&included(r)).reduce((n,r)=>n+r.amount,0),0),destinations:withChannels(destinations(payoutDeposits),channelAmounts).concat(tipsCashedOut?[{id:'manager-tips',title:'Обналичены чаевые',amount:tipsCashedOut}]:[]),managers:[...managers.values()].sort((a,b)=>b.deposits-a.deposits||a.name.localeCompare(b.name,'ru')||a.id.localeCompare(b.id)).map(m=>({...m,destinations:withChannels(destinations(m.deposits-(m.tipsCashedOut||0)-Object.values(m.channelAmounts||{}).reduce((s,n)=>s+n,0)),m.channelAmounts||{}).concat(m.tipsCashedOut?[{id:'manager-tips',title:'Обналичены чаевые',amount:m.tipsCashedOut}]:[])}))};
  return {tips:(state.tips||[]).filter(included),tipCashouts:(state.tipCashouts||[]).filter(included),tipAccounts:tipAccounts(state),revision:state.revision || 0, entries, statistics, playerDirectory:require('./deposit-player-directory').depositPlayerDirectory(state), channelOperations:state.channelOperations||[], pendingProdamusPayments:pendingProdamusPaymentViews(state), pendingRobokassaPayments:pendingRobokassaPaymentViews(state), pendingMandarinPayments:pendingMandarinPaymentViews(state),pendingCasheraPayments:pendingCasheraPaymentViews(state), paymentForms:paymentForms(now,Array.isArray(state.paymentFormPayments)?state.paymentFormPayments.filter(p=>!(state.channelOperations||[]).some(row=>!row.voidedAt&&row.channelId===p.providerId&&row[p.providerId+'PaymentId']===p.id&&p.id!==undefined)):undefined,(state.channelOperations||[]).concat(exchipPayments),period), totals:{total:active.reduce((s,e)=>s+e.total,0), paid:active.reduce((s,e)=>s+e.paid,0), remaining:active.reduce((s,e)=>s+e.remaining,0), reserved:active.reduce((s,e)=>s+e.reserved,0), available:active.reduce((s,e)=>s+e.available,0)}};
}
module.exports = {withdrawalBookingOriginal,pendingMandarinPayments,pendingMandarinPaymentViews,pendingCasheraPayments,pendingCasheraPaymentViews,pendingRobokassaPayments,pendingRobokassaPaymentViews,pendingProdamusPayments,pendingProdamusPaymentViews,applyOperation, availablePoker21Offer, summary, view, statisticsRange};
