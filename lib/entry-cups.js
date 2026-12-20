'use strict'
const {redis}=require('./club-social')
const {nickKey}=require('./profile-appearance')
const rewards=require('./villa-rewards')
let schedule
function ordinary(items){
 if(!items.length)return []
 const ids=new Set()
 const rows=items.map(({history:h})=>({...h,...h.results[0]}))
 rewards.indexRows(rows,schedule||(schedule=rewards.calendar()),nickKey,null,ids)
 const stamp=x=>Date.parse(x.history.date.replace(/(\dT\d\d:\d\d(?::\d\d)?)$/,'$1+03:00'))
 return items.filter(x=>!ids.has(x.history.tournamentId)).sort((a,b)=>stamp(b)-stamp(a)||a.id.localeCompare(b.id))
}
async function state(accountId){
 const {items,profile}=await require('./home-cups').read(accountId,true)
 if(!profile.bound||!profile.nick)return {}
 const nick=nickKey(profile.nick)
 const key='poker_app:cups:shown:v1:'+JSON.stringify([accountId,nick])
 return {key,items:ordinary(items)}
}
async function pending(accountId){
 const {key,items}=await state(accountId)
 if(!key)return []
 const [values]=await redis([['SMEMBERS',key]])
 const shown=new Set(values||[])
 if(!shown.has('initialized')){
  // Establish the archive boundary once. Keep the five highlights pending until dismissed.
  const older=items.slice(5).map(x=>x.id)
  await redis([['SADD',key,'initialized',...older]])
  return items.slice(0,5)
 }
 return items.filter(x=>!shown.has(x.id))
}
async function acknowledge(accountId,ids){
 if(!Array.isArray(ids)||!ids.length||ids.length>100)return {ok:false}
 const {key,items}=await state(accountId)
 const allowed=new Set(items?.map(x=>x.id))
 if(!key||!ids.every(id=>allowed.has(id)))return {ok:false}
 await redis([['SADD',key,...ids]])
 return {ok:true}
}
module.exports={pending,acknowledge}
