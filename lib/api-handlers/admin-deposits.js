'use strict';
const ledgerVersion = require('../deposit-ledger-version');
const {authRequired, parseBody, setCors} = require('../api-auth');
const {verifyAccessToken} = require('../admin-menu-access-token');
const redis = require('../redis');
const {applyOperation, view, statisticsRange, pendingMandarinPaymentViews,pendingCasheraPaymentViews, pendingRobokassaPaymentViews, pendingProdamusPaymentViews} = require('../admin-deposits');
const {recentPlayers}=require('../deposit-player-recents');
const KEY = ledgerVersion.ledgerKey;
const LINK_CAS = `if redis.sha1hex(redis.call('GET',KEYS[1]) or '')~=ARGV[1] then return 0 end; ${ledgerVersion.writeLedger}; return 1`;
const CAS = `local old=redis.call('GET',KEYS[1]); if redis.sha1hex(old or '')~=ARGV[1] then return 0 end; if ARGV[3]~='' or ARGV[6]~='' then for i=2,3 do local t=redis.call('TYPE',KEYS[i]); if type(t)=='table' then t=t.ok end; local expected=i==2 and 'hash' or 'zset'; if t~='none' and t~=expected then return redis.error_reply('notification_key_type') end end end; ${ledgerVersion.writeLedger}; if ARGV[3]~='' then redis.call('HSET',KEYS[2],ARGV[3],ARGV[4]); redis.call('ZADD',KEYS[3],ARGV[5],ARGV[3]); end; if ARGV[6]~='' then redis.call('HSET',KEYS[2],ARGV[6],ARGV[7]); redis.call('ZADD',KEYS[3],ARGV[5],ARGV[6]); end; return 1`;
const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || process.env.TELEGRAM_TOKEN || process.env.BOT_TOKEN || '';
async function connectedClubs(){
  const key=process.env.POKER21_WITHDRAWALS_SYNC_KEY;
  if(!key)throw Object.assign(Error('Справочник подключённых клубов недоступен.'),{status:503});
  const response=await fetch('https://poker21-app.vercel.app/api/club-team',{method:'POST',redirect:'error',signal:AbortSignal.timeout(7000),
    headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},body:JSON.stringify({action:'connected-clubs'})});
  if(!response.ok)throw Object.assign(Error('Не удалось загрузить подключённые клубы.'),{status:503});
  return (await response.json()).clubs;
}
async function poker21ClubDeals(period){
  const key=process.env.POKER21_WITHDRAWALS_SYNC_KEY;
  if(!key||!Number.isSafeInteger(period?.start)||!Number.isSafeInteger(period?.end))return null;
  try{
    const response=await fetch('https://poker21-app.vercel.app/api/club-team',{
      method:'POST',redirect:'error',signal:AbortSignal.timeout(3500),
      headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},
      body:JSON.stringify({action:'deposit-club-deals',start:period.start,end:period.end}),
    });
    if(!response.ok)return null;
    const {deals}=await response.json();
    return Array.isArray(deals)?deals:null;
  }catch{return null;}
}
let clubDirectory, refreshDirectoryAfter=0;
async function settlementClubNames(){
  if(Date.now()>=refreshDirectoryAfter){
    refreshDirectoryAfter=Date.now()+60000;
    try{clubDirectory=Object.fromEntries((await connectedClubs()).map(club=>[club.id,club.name]));}
    catch{ /* Keep the last directory when the cabinet is unavailable. */ }
  }
  return clubDirectory||{};
}
module.exports = async function(req, res) {
  setCors(res, 'POST, OPTIONS', 'Content-Type');
  res.setHeader('Cache-Control', 'no-store');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ok:false,error:'POST only'});
  try {
    const body = parseBody(req);
    if (JSON.stringify(body).length > 15000) return res.status(413).json({ok:false,error:'Слишком много текста'});
    const auth = authRequired(req, body, BOT_TOKEN, {adminOnly:true});
    if (!auth.ok) return res.status(auth.status || 403).json({ok:false,error:'Доступ только для администраторов'});
    if (!verifyAccessToken(body.accessToken, 'deposits', auth.memberId, BOT_TOKEN)) return res.status(403).json({ok:false,code:'password_required',error:'Введите пароль раздела ещё раз'});
    const identity=auth.identity||{};
    const ownerIds=['388008256','5053253480'];
    const ownerEmails=['matvienkoro92@gmail.com','matvienko.r2@yandex.ru'];
    const canDelete=ownerIds.includes(String(auth.memberId).replace(/^tg_/,''))||ownerIds.includes(String(identity.id||''))||ownerEmails.includes(String(identity.email||'').trim().toLowerCase());
    if(body.action==='delete'&&!canDelete)return res.status(403).json({ok:false,error:'Удаление доступно только главному администратору'});
    if (!redis.isConfigured()) return res.status(503).json({ok:false,error:'Хранилище временно недоступно'});
    if (body.action === 'welcome-bonus-stats') {
      if (!canDelete) return res.status(403).json({ok:false,error:'Только для владельца'});
      const range = require('../admin-game-daily-stats').periodRange({
        period:body.period || '7', from:body.from, to:body.to,
      });
      return res.status(200).json({ok:true,...await require('../welcome-bonus').adminReport(range)});
    }
    if(body.action==='game-stats'){if(!canDelete)return res.status(403).json({ok:false,error:'Только для владельца'});return res.status(200).json(await require('../admin-game-daily-stats').read({commands:require('../board-games-service').commands,cursor:body.cursor,from:body.from,to:body.to,period:body.period||'7'}));}
    if(body.action==='connected-clubs')return res.json({ok:true,clubs:await connectedClubs()});
    const clubIncome=body.action==='channel-operation'&&body.channelId==='clubs';
    let availableClubs;
    const statisticsOptions=body.statisticsPeriod||{};
    statisticsRange(statisticsOptions);
    async function responseView(state){
      const result={...view(state,Date.now(),statisticsOptions),recentPlayers:recentPlayers(state,auth.memberId),currentActor:auth.memberId,permissions:{canDelete}};
      const hasClubPayouts=result.entries.some(entry=>(entry.payments||[]).some(payment=>payment.channelId==='poker21'));
      const [clubNames,deals]=await Promise.all([
        hasClubPayouts?settlementClubNames():{},
        poker21ClubDeals(result.paymentForms?.period),
      ]);
      result.clubNames=clubNames;
      result.poker21ClubDeals=deals;
      if(body.includeReturns!==true){
        result.raffleReturnsAvailable=false;
        result.statistics.raffleReturnsAvailable=false;
        result.statistics.spinReturnsAvailable=false;
        return result;
      }
      async function sourceSnapshot(source,timeoutMs){
        let timer;
        try{return await Promise.race([source.loadSnapshot(result.statistics.period),new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('Истёк срок загрузки возвратов')),timeoutMs);})]);}
        finally{clearTimeout(timer);}
      }
      const fullHistory=result.statistics.period.start===null;
      const sources=await Promise.allSettled([sourceSnapshot(require('../deposit-raffle-prizes'),fullHistory?10000:3000),sourceSnapshot(require('../deposit-spin-returns'),fullHistory?10000:5000)]);
      if(sources[0].status==='fulfilled')require('../deposit-raffle-prizes').mergeReturns(result,sources[0].value);
      else{result.raffleReturnsAvailable=false;result.statistics.raffleReturnsAvailable=false;}
      if(sources[1].status==='fulfilled')require('../deposit-spin-returns').mergeReturns(result,sources[1].value);
      else result.statistics.spinReturnsAvailable=false;
      return result;
    }
    if(body.action==='spin-returns'){const source=await require('../deposit-spin-returns').loadSnapshot(statisticsRange(statisticsOptions));return res.status(200).json({ok:true,...source,period:statisticsRange(statisticsOptions)});}
    if(body.action==='spin-return'){const review=await require('../deposit-spin-returns').saveReturn(body,auth.memberId);return res.status(200).json({ok:true,review});}
    if(body.action==='raffle-prizes'){const period=statisticsRange(statisticsOptions);const prizes=await require('../deposit-raffle-prizes').loadSnapshot(period);return res.status(200).json({ok:true,...prizes,period});}

    if(redis.depositStore && body.action==='poll' && body.pendingOnly===true){
      const pending=await redis.depositStore().readPending(redis,typeof body.version==='string'?body.version:'');
      if(pending)return res.json(pending);
    }
    if(redis.depositStore && ['channel-operation-status','operation-status'].includes(body.action) && typeof body.requestId==='string'){
      const saved=await redis.depositStore().readStatus(redis,body.requestId,auth.memberId,body.action==='channel-operation-status');
      if(saved!==null)return res.status(200).json({ok:true,saved,requestId:body.requestId});
    }
    if (body.action === 'poll') {
      const [row] = await redis.pipeline([['EVAL', ledgerVersion.poll, 2, KEY, ledgerVersion.versionKey,
        typeof body.version === 'string' ? body.version : '']], {throwOnError:true,context:'admin-deposits.poll'});
      const [version, raw] = row.result;
      if (raw === undefined) return res.json({ok:true,unchanged:true,version});
      const state = raw ? JSON.parse(raw) : {revision:0,entries:[],requests:[]};
      if (body.pendingOnly !== true) return res.json({ok:true,version,...await responseView(state)});
      return res.json({ok:true,version,revision:state.revision||0,pendingProdamusPayments:pendingProdamusPaymentViews(state),
        pendingRobokassaPayments:pendingRobokassaPaymentViews(state),pendingMandarinPayments:pendingMandarinPaymentViews(state),
        pendingCasheraPayments:pendingCasheraPaymentViews(state)});
    }

    if(body.action==='issue-payment-link' && redis.depositStore){
      const link=await redis.depositStore().issue(redis,body,auth.memberId);
      if(link)return res.status(200).json({ok:true,link});
    }
    for (let attempt = 0; attempt < 5; attempt++) {
      const rows = await redis.pipeline([['GET', KEY]], {throwOnError:true,context:'admin-deposits.read'});
      const raw = rows[0].result || '';
      const state = raw ? JSON.parse(raw) : {revision:0,entries:[],requests:[]};
      // A lost response must never turn a status lookup into another write.
      if(body.action==='channel-operation-status'||body.action==='operation-status'){
        const recorded=(state.requests||[]).some(r=>r.id===body.requestId && r.actor===auth.memberId);
        const saved=recorded && (body.action==='operation-status'||(state.channelOperations||[]).some(row=>row.id===body.requestId));
        return res.status(200).json({ok:true,saved,requestId:body.requestId});
      }
      if(body.action==='withdrawal-receipt'){
        const reservation=state.entries.find(e=>e.id===body.entryId)?.reservations?.find(r=>r.id===body.reservationId);
        if(!reservation?.hasPoker21Receipt)return res.status(404).json({ok:false,error:'Чек не найден'});
        const [file]=await redis.pipeline([['GET','poker21:withdrawal-receipt:'+reservation.id]],{throwOnError:true,context:'admin-deposits.receipt'});
        if(!file.result)return res.status(404).json({ok:false,error:'Чек не найден'});
        return res.json({ok:true,receipt:file.result});
      }
      if (body.action === 'prodamus-pending') return res.status(200).json({ok:true,revision:state.revision||0,pendingProdamusPayments:pendingProdamusPaymentViews(state),pendingRobokassaPayments:pendingRobokassaPaymentViews(state),pendingMandarinPayments:pendingMandarinPaymentViews(state),pendingCasheraPayments:pendingCasheraPaymentViews(state)});
      if (body.action === 'issue-payment-link') {
        const issued=require('../deposit-link-routing').issuePaymentLink(state,body,auth.memberId);
        if(issued.duplicate)return res.status(200).json({ok:true,link:issued.link});
        const [saved]=await redis.pipeline([ledgerVersion.prepare(['EVAL',LINK_CAS,1,KEY,ledgerVersion.versionOf(raw),JSON.stringify(state)],raw)],{throwOnError:true,context:'admin-deposits.issue-link'});
        if(Number(saved.result)!==1)continue;
        return res.status(200).json({ok:true,link:issued.link});
      }
      if (body.action === 'list') return res.status(200).json({ok:true,version:ledgerVersion.versionOf(raw),...await responseView(state)});
      // Keep credentials out of the persistent audit journal.
      const operation = {action:body.action, requestId:body.requestId, entryId:body.entryId, offerId:body.offerId,
        mandarinPaymentId:body.mandarinPaymentId,casheraPaymentId:body.casheraPaymentId,prodamusPaymentId:body.prodamusPaymentId,robokassaPaymentId:body.robokassaPaymentId,managerId:body.managerId,tipRoom:body.tipRoom,paymentSource:body.paymentSource,reservationChannel:body.reservationChannel,confirmSamePlayer:body.confirmSamePlayer,profileKey:body.profileKey,nick:body.nick,playerName:body.playerName,editVersion:body.editVersion,recipientMode:body.recipientMode,fromRoom:body.fromRoom,toRoom:body.toRoom,fromPlayerId:body.fromPlayerId,toPlayerId:body.toPlayerId,channelId:body.channelId,direction:body.direction,room:body.room,playerId:body.playerId,operationId:body.operationId,entry:body.entry, amount:body.amount, allocations:body.allocations,depositorId:body.depositorId, depositorRoom:body.depositorRoom, note:body.note, paymentId:body.paymentId, reservationId:body.reservationId,expectedReservationAmount:body.expectedReservationAmount, returnId:body.returnId, total:body.total, reason:body.reason};
      if(clubIncome){
        operation.clubId=String(body.clubId||'');
        if(!state.requests?.some(r=>r.id===body.requestId))availableClubs ||= await connectedClubs();
      }
      const identity = auth.identity || {};
      const actorName = [identity.firstName||identity.first_name, identity.lastName||identity.last_name].filter(Boolean).join(' ') || identity.name || (identity.email ? identity.email.split('@')[0] : 'Администратор');
      const result = applyOperation(state, operation, auth.memberId, Date.now(), actorName,{canDelete,availableClubs});
      const receipt=body.receiptOnly===true;
      if (result.duplicate && receipt) return res.status(200).json({ok:true,saved:true,requestId:operation.requestId});
      if (result.duplicate) return res.status(200).json({ok:true,...await responseView(result.state)});
      const notifications=require('../deposit-player-notifications'),event=notifications.eventForOperation(result.state,operation);
      const offer=notifications.clubOfferEvent(result.state,operation,state);
      const saved = await redis.pipeline([ledgerVersion.prepare(['EVAL',CAS,3,KEY,notifications.OUTBOX,notifications.QUEUE,ledgerVersion.versionOf(raw),JSON.stringify(result.state),event?event.id:'',event?JSON.stringify(event):'',Date.now(),offer?offer.id:'',offer?JSON.stringify(offer):''],raw)], {throwOnError:true,context:'admin-deposits.write'});
      if (Number(saved[0].result) === 1){
        if(offer)await notifications.deliver(offer.id,BOT_TOKEN).catch(()=>false);
        if(result.state.poker21Credits?.some(c=>c.id===operation.reservationId))await require('../poker21-credit-delivery')(result.state,operation);
        if(receipt)return res.status(200).json({ok:true,saved:true,requestId:operation.requestId});
        return res.status(200).json({ok:true,...await responseView(result.state)});
      }
    }
    return res.status(409).json({ok:false,error:'Другой админ обновляет данные. Повторите операцию.'});
  } catch(e) {
    return res.status(e.status || (e instanceof SyntaxError ? 400 : 503)).json({ok:false,error:e.status ? e.message : e instanceof SyntaxError ? 'Некорректные данные' : 'Не удалось сохранить или загрузить данные. Повторите попытку.'});
  }
};
