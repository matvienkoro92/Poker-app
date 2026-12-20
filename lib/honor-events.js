'use strict'
const {PREFIX}=require('./club-honors')
const GRAND='grand_slam_7'
const TITLE='Обладатель Гранд-слэма'
const store=id=>'poker_app:honor_events:v1:'+id
function events(accountId,nick,earned,grandSlam){
 const months=[...new Set(earned)].filter(x=>/^month:(0[1-9]|1[0-2])\.\d{4}$/.test(x)).map(x=>x.slice(6))
 const iso=m=>m.slice(3)+'-'+m.slice(0,2)
 const list=months.sort((a,b)=>iso(a).localeCompare(iso(b))).map(month=>({
  id:'player_month:'+accountId+':'+iso(month),kind:'month',nick,month,
  title:'Игрок месяца',items:['monthChampion:'+iso(month)]
 }))
 if(grandSlam||earned.includes(GRAND))list.unshift({id:GRAND+':'+accountId,kind:'grand',title:TITLE,nick,items:['grandSlamRingVII','grandSlamBraceletVII']})
 return list
}
// The baseline is recorded even if there are no months yet. Never credit money.
async function sync(id,nick,earned,grandSlam,redis){
 const list=events(id,nick,earned,grandSlam),key=store(id)
 const [fields]=await redis([['HKEYS',key]])
 if(!Array.isArray(fields))throw Error('История наград недоступна')
 const known=new Set(fields),commands=[]
 const months=list.filter(x=>x.kind==='month')
 if(!known.has('archive'))commands.push(['HSETNX',key,'archive',JSON.stringify(months.slice(0,-1).map(x=>x.id))])
 if(grandSlam&&!earned.includes(GRAND))commands.push(['SADD',PREFIX+'earned:'+id,GRAND])
 for(const event of list){
  if(!known.has('award:'+event.id))commands.push(['HSETNX',key,'award:'+event.id,JSON.stringify(event)])
  for(const item of event.items)if(!known.has('item:'+item))commands.push(['HSETNX',key,'item:'+item,event.id])
 }
 if(commands.length)await redis(commands)
 const unseen=list.filter(e=>!known.has('seen:'+e.id))
 if(!unseen.length)return []
 const [archive,...records]=await redis([['HGET',key,'archive'],...unseen.map(e=>['HGET',key,'award:'+e.id])])
 const old=new Set(JSON.parse(archive))
 return records.map(x=>JSON.parse(x)).filter(e=>e&&!old.has(e.id))
}
async function receipt(id,body,redis){
 const key=store(id),event=body.event
 if(!event||typeof event!=='string'||event.length>120||!/^([a-f0-9]{32})$/.test(body.attempt))return {ok:true,accepted:false}
 const [[award,seen]]=await redis([['HMGET',key,'award:'+event,'seen:'+event]])
 if(!award||JSON.parse(award).id!==event)return {ok:true,accepted:false}
 if(seen)return {ok:true,accepted:body.action==='honor-seen'&&seen===body.attempt}
 const lease=key+':display:'+event
 if(body.action==='honor-start'){
  const start="if redis.call('HEXISTS',KEYS[2],ARGV[2])==1 then return 0 end; return redis.call('SET',KEYS[1],ARGV[1],'NX','EX',30)"
  const [reserved]=await redis([['EVAL',start,2,lease,key,body.attempt,'seen:'+event]])
  return {ok:true,accepted:reserved==='OK'}
 }
 const script="if redis.call('GET',KEYS[1])~=ARGV[1] then return 0 end; if ARGV[3]=='honor-renew' then return redis.call('EXPIRE',KEYS[1],30) end; redis.call('DEL',KEYS[1]); return redis.call('HSETNX',KEYS[2],ARGV[2],ARGV[1])"
 const [ok]=await redis([['EVAL',script,2,lease,key,body.attempt,'seen:'+event,body.action]])
 return {ok:true,accepted:Number(ok)===1}
}
function select(saved,request,earned,grandSlam){
 const next={...saved}
 if(!request)return next
 if(request.month!==undefined){
  if(!earned.includes('month:'+request.month))throw Object.assign(Error('Звание не подтверждено'),{status:403})
  next.month=request.month
 }
 for(const slot of ['ring','bracelet'])if(request[slot]!==undefined){
  if(!grandSlam&&!earned.includes(GRAND))throw Object.assign(Error('Нужны семь разных недельных кубков'),{status:403})
  next[slot]=request[slot]===true
 }
 return next
}
module.exports={events,sync,receipt,select,GRAND,TITLE}
