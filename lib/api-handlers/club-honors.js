'use strict';
module.exports=async(req,res)=>{try{
  if (req.method === 'GET' && req.query?.scope === 'home-month') {
    const summary = await require('../home-month').read();
    res.setHeader('Cache-Control', 'public, max-age=15, s-maxage=30');
    return res.status(200).json(summary);
  }
  const social=require('../club-social'),c=await social.context(req,res,'club-honors');if(!c)return;if(c.body.action==='equip-ring')return res.status(200).json(await require('../honors-equip').equipRing(c.accountId,c.body.month,{admin:c.admin===true}));const data=await require('../club-honors').read({redis:social.redis,commands:require('../board-games-service').commands});res.setHeader('Cache-Control','private, no-store');return res.status(200).json({...data,accountId:c.accountId});}catch(e){console.error('[club-honors]',e.message);return res.status(503).json({ok:false,error:'Журнал временно недоступен. Попробуйте ещё раз.'});}};
