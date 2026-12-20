'use strict'
const {redis}=require('./club-social')
const {nickKey}=require('./profile-appearance')
const rewards=require('./villa-rewards')
let schedule
function ordinary(items){
 if(!items.length)return []
 const ids=new Set()
 const rows=items.map(({history:h})=>({...h,...h.results[0]}))
 rewards.indexRows(rows,schedule||(schedule=rewards.calendar()),nickKey,ids)
 const stamp=({history:{date}})=>Date.parse(/Z$|[+-]\d\d:\d\d$/.test(date)?date:date+'+03:00')
 return items.filter(x=>!ids.has(x.history.tournamentId)).sort((a,b)=>stamp(b)-stamp(a)||a.id.localeCompare(b.id))
}
const tournament=item=>item.history.tournamentId
const keyFor=accountId=>'poker_app:cups:entry:v2:'+accountId
async function state(accountId){
 if(!accountId||/^guest_/.test(accountId))return
 const {items,profile}=await require('./home-cups').read(accountId,true)
 if(!profile.bound||!profile.nick)return
 const key=keyFor(accountId),all=ordinary(items)
 // Immutable first-login snapshot, including the empty case. Concurrent devices
 // must both read the winning snapshot, not classify a second archive.
 let [raw]=await redis([['HGET',key,'archive']])
 if(raw==null){
  ;[,raw]=await redis([['HSETNX',key,'archive',JSON.stringify(all.map(tournament))],['HGET',key,'archive']])
 }
 if(typeof raw!=='string')throw Error('Missing cup archive')
 const archive=new Set(JSON.parse(raw))
 const recent=all.filter(x=>archive.has(tournament(x))).slice(0,5)
 const fresh=all.filter(x=>!archive.has(tournament(x))).reverse()
 const [history,...seen]=(await redis([['HMGET',key,'history',...[...fresh,...recent].map(x=>'cup:'+tournament(x))]]))[0]
 return {key,history:history?[]:recent.filter((_,i)=>!seen[fresh.length+i]),wins:fresh.filter((_,i)=>!seen[i])}
}
async function pending(accountId){
 const result=await state(accountId)
 return result?{history:result.history,wins:result.wins}:{history:[],wins:[]}
}
// A single atomic receipt after the client displays or explicitly skips a cup.
// No balance writes. A skipped screen never consumes later wins.
async function claim(accountId,body){
 if(String(body.accountId)!==String(accountId))return {ok:true,claimed:false}
 const history=body.kind==='history',archived=body.kind==='archive-win'
 const denied={ok:true,claimed:false}
 if((!history&&!archived&&body.kind!=='win')||!Array.isArray(body.ids)||!body.ids.length||body.ids.length>(history?5:1)||
    !body.ids.every(id=>typeof id==='string'&&id.length<2048))return denied
 const field=history?'history':'cup:'+body.ids[0]
 const attempt=/^[a-f0-9]{32}$/.test(body.attempt)?body.attempt:null
 const value=JSON.stringify({ids:body.ids,attempt})
 // A response can be lost after Redis commits. Only this in-flight request
 // can recover the acknowledgement, never a new page or another device.
 if(body.retry&&attempt){
  const [previous]=await redis([['HGET',keyFor(accountId),field]])
  if(previous!=null)return {ok:true,claimed:previous===value}
 }
 const s=await state(accountId)
 if(!s)return denied
 const items=history?s.history:(archived?s.history:s.wins).slice(0,1)
 if(!items.length||((history||archived)&&s.wins.length)||JSON.stringify(items.map(tournament))!==JSON.stringify(body.ids))
  return {ok:true,claimed:false}
 const [saved]=await redis([['HSETNX',s.key,field,value]])
 return {ok:true,claimed:Number(saved)===1}
}
module.exports={ordinary,pending,claim}
