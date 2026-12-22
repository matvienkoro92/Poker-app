'use strict'
const progress=require('../villa-collections/milestones')
const values=[1,5,10,25,50,100,250,500]
function indexRows(rows,calendar,nickKey,specialIds){
 const days=new Map(),index=new Map(),seen=new Set()
 calendar.forEach((list,i)=>{for(const [date,winners] of list)for(const [place,nick] of winners)if(+place===1&&nick)days.set(date+'|'+nickKey(nick),i)})
 for(const row of rows){
  if(+row.place!==1||!row.tournamentId||row.blue||!row.nick)continue
  const nick=nickKey(row.nick),id=JSON.stringify([nick,row.tournamentId])
  if(seen.has(id))continue
  const [day,time]=row.tournamentId.split('|')
  const k=/^турнир\s+месяца(?:\s|🏆|$)/iu.test(row.tournament.trim())?7:time==='18:00'?days.get(day+'|'+nick):undefined
  if(k===undefined)continue
  specialIds?.add(row.tournamentId)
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
function grantsFor(wins,counts){
 const week=counts.slice(0,7).filter(Boolean).length
 const award={wins,counts,week,grandSlam:week===7,absolute:week===7&&counts[7]>0,
  grants:counts.flatMap((n,i)=>n?['ring','outfit','vehicle','cue','table','backgammon','checkers','chess','frame',...(i===7?['watch','throne','villa']:[]),...(i<7||n>=2?['goldRing','paint']:[]),
   ...(i<7?['platinum','edition',...(n>=2?['seriesBand']:[]),...(n>=3?['seriesChain']:[])]:[...(n>=3?['royalCoupe']:[]),...(n>=5?['royalYacht']:[])])].map(k=>i+':'+k):[])}
 award.milestones=progress(wins,counts).filter(x=>x.open)
 return award
}
let cached
function account(profile,first,saved){
 const {nickKey}=require('./profile-appearance')
 const nick=profile.bound&&profile.nick?nickKey(profile.nick):''
 if(nick&&!cached)cached=indexRows(require('./player-hall-tournament-results.json'),calendar(),nickKey)
 const counts=(nick&&cached.get(nick))||Array(8).fill(0)
 const wins=nick&&Number.isSafeInteger(+first)?Math.max(0,+first):0
 const award=grantsFor(wins,counts)
 award.levelVehicles=require('../app-garage-catalog').levelVehicles.filter(v=>profile.bound&&Number.isSafeInteger(profile.level)&&profile.level>=v.level)
 for(const v of award.levelVehicles)award.grants.push(v.id+':vehicle')
 for(const x of award.milestones)if(x.slot)award.grants.push(x.id+':'+x.slot)
 award.honorWear=saved.honorWear||{}
 award.kit=wardrobe(saved.nick===nick&&saved.villaKit||{},award,false)
 const old=saved.nick===nick?saved.jewels:null
 let remaining=wins
 const arms=[0,1].map(side=>{
  const bands=Array.isArray(old?.arms)?old.arms[side]:null
  if(!Array.isArray(bands))return []
  return bands.slice(0,5).filter(n=>{
   if(!values.includes(n)||n>remaining)return false
   remaining-=n
   return true
  })
 })
 const ring=old?.ring??null
 award.equipped=choose({arms,ring:valid({arms,ring},award)?ring:null,gold:old?.gold},award)
 return award
}
function valid(v,r){
 return !!v&&Array.isArray(v.arms)&&v.arms.length===2&&v.arms.every(a=>Array.isArray(a)&&a.length<=5&&a.every(n=>values.includes(n)))&&v.arms.flat().reduce((s,n)=>s+n,0)<=r.wins&&(v.ring===null||(Number.isInteger(v.ring)&&v.ring>=0&&v.ring<8&&r.counts[v.ring]>0))
}
function choose(input,rewards){
 if(!valid(input,rewards))throw Object.assign(Error('Проверьте доступность украшений и количество побед'),{status:400})
 const ring=input.ring
 return {arms:input.arms,ring,...(ring!=null&&ring<7?{gold:input.gold!==false}:{})}
}
function decorate(garage,r){
 const v=r.equipped
 const loadout={...garage.loadout};if(garage.stats?.level)loadout.roadLevel=garage.stats.level
 delete loadout.honorGear
 const earned=garage.stats?.earnedHonors||[]
 const wear=r.honorWear||{}
 if(r.grandSlam||earned.includes('grand_slam_7'))garage={...garage,grandSlam:true}
 if((r.grandSlam||earned.includes('grand_slam_7'))&&(wear.ring||wear.bracelet)){
  loadout.honorGear={ring:!!wear.ring,bracelet:!!wear.bracelet}
 }
 if(loadout.ring==='monthChampion'&&earned.includes('month:'+wear.month))loadout.honorGear={...loadout.honorGear,month:wear.month}
 delete loadout.outfitCups
 if(Number.isInteger(r.kit.outfit)&&r.kit.outfit<7)loadout.outfitCups=r.counts[r.kit.outfit]
 delete loadout.villaKit
 delete loadout.villaJewels
 garage={...garage,loadout}
 if(Object.keys(r.kit).length)garage={...garage,loadout:{...garage.loadout,villaKit:r.kit}}
 if(v.ring===null&&!v.arms.flat().length)return garage
 return {...garage,loadout:{...garage.loadout,villaJewels:{...v,gold:v.ring!==null&&(v.ring===7?r.counts[7]>=2:v.gold!==false)}}}
}
module.exports={grantsFor,calendar,indexRows,account,valid,choose,decorate}

const slots=['seriesBand','seriesChain','platinum','edition','royalCoupe','royalYacht','vehicle','cue','table','backgammon','checkers','chess','frame','outfit','watch','villa','throne','paint','shades','chain','interior','crown','air','water']
function wardrobe(input,r,strict=true){
 const out={}
 if(!input||typeof input!=='object'||Array.isArray(input)){if(!strict)return {};throw Object.assign(Error('Неверный комплект'),{status:400})}
 for(const [k,i] of Object.entries(input)){
  if(slots.includes(k)&&Number.isInteger(i)&&r.grants.includes(i+':'+k)&&(k!=='platinum'||input.outfit===i)
    &&(!['paint','edition','royalCoupe'].includes(k)||input.vehicle===i)
    &&(!['edition','royalCoupe'].includes(k)||input.paint!==i)
    &&(k!=='royalYacht'||input.water==null))out[k]=i
  else if(strict)throw Object.assign(Error('Награда не открыта'),{status:400})
 }
 return out
}
module.exports.wardrobe=wardrobe

// Counts describe archive eligibility. No ownership or account lookup is inferred.
const titles=['Mystery','Тракторист','Боевой Касарь','Magic','Нокаут','Фаст-трек','Боевой Пятак','Royal']
const tiers=['Бронза','Серебро','Золото','Бриллиант','Аметист','Чёрный бриллиант','Королевский','Легендарный']
let archive
function frequency(){
 if(archive)return archive
 const {nickKey}=require('./profile-appearance')
 const stats=require('./profile-achievement-catalog.json')
 const rows=require('./player-hall-tournament-results.json')
 if(!cached)cached=indexRows(rows,calendar(),nickKey)
 const byNick=new Map()
 for(const [name,item] of Object.entries(stats)){
  const key=nickKey(name)
  byNick.set(key,Math.max(byNick.get(key)||0,Number(item.first)||0))
 }
 const totals={}
 const add=key=>{totals[key]=(totals[key]||0)+1}
 for(const nick of new Set([...byNick.keys(),...cached.keys()])){
  const wins=byNick.get(nick)||0,counts=cached.get(nick)||Array(8).fill(0)
  counts.forEach((v,i)=>{if(v)add('set'+i);if(v>0&&(i<7||v>=2))add('gold'+i)})
  for(const x of progress(wins,counts))if(x.open)add(x.art)
  for(const t of values)if(wins>=t)add('band'+t)
 }
 const date=rows.reduce((last,x)=>x.date>last?x.date:last,'').slice(0,10).split('-').reverse().join('.')
 archive={date,totals}
 return archive
}
function prestige(r){
 const {totals}=frequency(),choices=[],missing=[]
 const offer=(key,title)=>{if(totals[key])choices.push({title,count:totals[key]})}
 r.counts.forEach((n,i)=>{
  if(!n)missing.push(titles[i])
  else if(i<7||n>=2)offer('gold'+i,'Золотой перстень · '+titles[i])
  else offer('set'+i,'Коллекция · '+titles[i])
 })
 for(const x of r.milestones)offer(x.art,x.title)
 let left=r.wins
 const bands=[]
 for(let i=values.length-1;i>=0;i--){
  const t=values[i]
  if(r.wins>=t)offer('band'+t,'Браслет · '+tiers[i])
  while(left>=t&&bands.length<10){bands.push(t);left-=t}
 }
 const goals=[]
 const tier=values.findIndex(t=>t>r.wins)
 if(tier>=0)goals.push({title:tiers[tier],remaining:values[tier]-r.wins,unit:'wins'})
 const milestones=progress(r.wins,r.counts)
 for(const metric of ['wins','sets']){
  const next=milestones.find(x=>x.metric===metric&&!x.open)
  if(next)goals.push({title:next.title,remaining:next.target-next.current,unit:metric})
 }
 if(missing.length>1)goals.push({title:'Вилла Absolute',remaining:missing.length,unit:'sets'})
 return {sets:8-missing.length,cars:(r.levelVehicles?.length||0)+r.counts.filter(Boolean).length+r.milestones.filter(x=>x.slot==='vehicle').length,
  rare:choices.sort((a,b)=>a.count-b.count)[0]||null,bands,missing,goals}
}
module.exports.frequency=frequency
module.exports.prestige=prestige
