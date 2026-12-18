'use strict'
const progress=require('../villa-collections/milestones')
const values=[1,5,10,25,50,100,250,500]
function indexRows(rows,calendar,nickKey){
 const days=new Map(),index=new Map(),seen=new Set()
 calendar.forEach((list,i)=>{for(const [date,winners] of list)for(const [,nick] of winners)days.set(date+'|'+nickKey(nick),i)})
 for(const row of rows){
  if(+row.place!==1||!row.tournamentId||row.blue||!row.nick)continue
  const nick=nickKey(row.nick),id=JSON.stringify([nick,row.tournamentId])
  if(seen.has(id))continue
  const [day,time]=row.tournamentId.split('|')
  const k=/^турнир\s+месяца(?:\s|🏆|$)/iu.test(row.tournament.trim())?7:time==='18:00'?days.get(day+'|'+nick):undefined
  if(k===undefined)continue
  seen.add(id)
  if(!index.has(nick))index.set(nick,Array(8).fill(0))
  index.get(nick)[k]++
 }
 return index
}
function calendar(){
 const text=require('node:fs').readFileSync(require('node:path').join(__dirname,'..','app-tournament-history-data.js'),'utf8')
 const days=new Map()
 for(const match of text.matchAll(/^HOME_TOURNAMENT_HISTORY_BY_WEEKDAY\[(\d)\]\.cupResults\s*=\s*(\[.*\]);\s*$/gm))days.set(Number(match[1]),JSON.parse(match[2]))
 if(days.size!==7)throw Error('Не удалось прочитать календарь недельных кубков')
 return [1,2,3,4,5,6,0].map(day=>days.get(day))
}
let cached
function account(profile,first,saved){
 const {nickKey}=require('./profile-appearance')
 const nick=profile.bound&&profile.nick?nickKey(profile.nick):''
 if(nick&&!cached)cached=indexRows(require('./player-hall-tournament-results.json'),calendar(),nickKey)
 const counts=(nick&&cached.get(nick))||Array(8).fill(0)
 const wins=nick&&Number.isSafeInteger(+first)?Math.max(0,+first):0
 const week=counts.slice(0,7).filter(Boolean).length
 const award={wins,counts,week,grandSlam:week===7,absolute:week===7&&counts[7]>0,
  grants:counts.flatMap((n,i)=>n?['ring','outfit','vehicle','cue','table','backgammon','checkers','chess','frame',...(i===7?['watch','throne','villa']:[]),...(n>=2?['goldRing','paint']:[])].map(k=>i+':'+k):[])}
 award.milestones=progress(wins,counts).filter(x=>x.open)
 for(const x of award.milestones)if(x.slot)award.grants.push(x.id+':'+x.slot)
 award.kit=wardrobe(saved.nick===nick&&saved.villaKit||{},award,false)
 const old=saved.nick===nick?saved.jewels:null
 award.equipped=valid(old,award)?{arms:old.arms,ring:old.ring}:{arms:[[],[]],ring:null}
 return award
}
function valid(v,r){
 return !!v&&Array.isArray(v.arms)&&v.arms.length===2&&v.arms.every(a=>Array.isArray(a)&&a.length<=5&&a.every(n=>values.includes(n)))&&v.arms.flat().reduce((s,n)=>s+n,0)<=r.wins&&(v.ring===null||(Number.isInteger(v.ring)&&v.ring>=0&&v.ring<8&&r.counts[v.ring]>0))
}
function choose(input,rewards){
 if(!valid(input,rewards))throw Object.assign(Error('Проверьте доступность украшений и количество побед'),{status:400})
 return {arms:input.arms,ring:input.ring}
}
function decorate(garage,r){
 const v=r.equipped
 if(Object.keys(r.kit).length)garage={...garage,loadout:{...garage.loadout,villaKit:r.kit}}
 if(v.ring===null&&!v.arms.flat().length)return garage
 return {...garage,loadout:{...garage.loadout,villaJewels:{...v,gold:v.ring!==null&&r.counts[v.ring]>=2}}}
}
module.exports={calendar,indexRows,account,valid,choose,decorate}

const slots=['vehicle','cue','table','backgammon','checkers','chess','frame','outfit','watch','villa','throne','paint','shades','chain','interior','crown','air','water']
function wardrobe(input,r,strict=true){
 const out={}
 if(!input||typeof input!=='object'||Array.isArray(input))throw Object.assign(Error('Неверный комплект'),{status:400})
 for(const [k,i] of Object.entries(input)){
  if(slots.includes(k)&&Number.isInteger(i)&&r.grants.includes(i+':'+k)&&(k!=='paint'||input.vehicle===i))out[k]=i
  else if(strict)throw Object.assign(Error('Награда не открыта'),{status:400})
 }
 return out
}
module.exports.wardrobe=wardrobe
