'use strict';
const {context}=require('../club-social');
const {resolveAccountId}=require('../account-id');
const hall=require('../player-hall');
module.exports=async(req,res)=>{try{const c=await context(req,res,'player-hall');if(!c)return;const action=c.body.action||'get';
if(action==='year-start'||action==='year-seen')return res.status(200).json(await require('../year-entry-2026').receipt(c));
if(typeof action==='string'&&action.startsWith('year-'))return res.status(200).json(await require('../year-2026').handle(c));
if(action==='collection-owners'){
 const {redis}=require('../club-social');
 const [linked]=await redis([['HEXISTS',require('../pokerplus').BIND_HASH_KEY,c.accountId]]);
 if(!Number(linked))return res.status(403).json({ok:false,error:'Привяжите игровой аккаунт'});
 res.setHeader('Cache-Control','private, no-store');
 return res.status(200).json(await require('../collection-owners').read(redis,c.body.key,c.body.page));
}
if(action==='cups'){
 const data=await require('../home-cups').read(c.accountId);
 return res.status(200).json({...data,canViewCupBonuses:c.canViewCupBonuses===true});
}
if(action==='prizes-entry'){
 const [status,cups,yearPending]=await Promise.all([
  c.villaAccess?hall.prizeStatus(c.accountId,undefined,true): {pending:false},
  require('../entry-cups').pending(c.accountId),
  require('../year-entry-2026').pending(c.accountId).catch(()=>false)
 ])
 return res.status(200).json({ok:true,accountId:c.accountId,...status,cups,yearPending})
}
if(['honor-start','honor-renew','honor-seen'].includes(action))return res.status(200).json(await require('../honor-events').receipt(c.accountId,c.body,require('../club-social').redis))
if(action==='weekly-seen')return res.status(200).json(await require('../weekly-ceremonies').receipt(c.accountId,c.body))
if(action==='cups-seen')return res.status(200).json(await require('../entry-cups').claim(c.accountId,c.body))
if(action==='level-style')return res.status(200).json(await require('../level-style').save(c.accountId,c.body,require('../club-social')));
if(action==='game-stats'){if(c.admin!==true)return res.status(403).json({ok:false,error:'Только для администратора.'});return res.status(200).json(await require('../admin-game-daily-stats').read({commands:require('../board-games-service').commands,cursor:c.body.cursor,from:c.body.from,to:c.body.to,period:c.body.period||'month',includeRake:c.body.includeRake!==false}));}if(action!=='showcase'&&!c.villaAccess)return res.status(403).json({ok:false,error:'Вилла пока закрыта для посещения.'});if(action==='wardrobe'){
 const result=await require('../wardrobe-notebook').sync(c.accountId,c.body,require('../club-social').redis,async()=>{const view=await hall.read(c.accountId,true,c.admin===true);return {...view.garage.stats,grants:view.collections?.grants}});
 return res.status(200).json(result);
}
if(action==='level-road'){
 return res.status(200).json({ok:true,inventory:require('../villa-level-inventory')(100),bands:require('../chat-profile-status').POKER_PROFILE_LEVEL_BANDS});
}
if(action==='prize-status')return res.status(200).json(await hall.prizeStatus(c.accountId));if(action==='prizes-seen')return res.status(200).json(await hall.acknowledge(c.accountId,c.body.snapshot));if(action==='start-room')return res.status(200).json(await require('../villa-start-room').preference(c,require('../club-social').redis));if(!['get','save','presence','showcase','villa-feedback'].includes(action))return res.status(400).json({ok:false,error:'Неизвестное действие'});const target=action==='save'?c.accountId:c.body.targetId?await resolveAccountId(String(c.body.targetId)):c.accountId;if(!target)return res.status(404).json({ok:false,error:'Игрок не найден'});if(action==='villa-feedback'){
 const feedback=await require('../villa-visits').activity(target,c.accountId,c.body,require('../club-social'));
 return res.status(200).json({ok:true,feedback});
}
if(action==='showcase')return res.status(200).json({ok:true,showcase:await hall.showcase(target,target===c.accountId,{picker:!!c.villaAccess,admin:c.admin===true})});if(action==='presence')return res.status(200).json({ok:true,presence:await require('../lounge-presence').read(target,c.body.seatIds)});const data=action==='save'?await hall.save(c.accountId,c.body,c.admin===true):await hall.read(target,target===c.accountId,c.admin===true);return res.status(200).json({ok:true,hall:Object.assign(data,{billiardsAccess:!!c.billiardsAccess,livingAccess:!!c.villaAccess,adminGameAccess:c.admin===true})});}catch(e){console.error('[player-hall]',e.message);return res.status(e.status||503).json({ok:false,error:e.status?e.message:'Зал временно недоступен. Попробуйте ещё раз.'});}};
