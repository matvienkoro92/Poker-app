'use strict'
function indexRows(rows,calendar,nickKey){
 const days=new Map(),index=new Map(),seen=new Set()
 calendar.forEach((list,i)=>{for(const [date,winners] of list)for(const [place,nick] of winners)if(+place===1&&nick)days.set(date+'|'+nickKey(nick),i)})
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
function account(profile){
 const {nickKey}=require('./profile-appearance')
 const nick=profile.bound&&profile.nick?nickKey(profile.nick):''
 if(nick&&!cached)cached=indexRows(require('./player-hall-tournament-results.json'),calendar(),nickKey)
 const counts=(nick&&cached.get(nick))||Array(8).fill(0)
 const week=counts.slice(0,7).filter(Boolean).length
 return {counts,week,grandSlam:week===7,absolute:week===7&&counts[7]>0,
  grants:counts.flatMap((n,i)=>n?['ring','outfit','vehicle','cue','table','backgammon','checkers','chess','frame',...(i===7?['watch','throne','villa']:[]),...(n>=2?['goldRing','paint']:[]),
   ...(n>=3?[i===7?'royalCoupe':'platinum']:[]),...(n>=5?[i===7?'royalYacht':'edition']:[])].map(k=>i+':'+k):[])}
}
module.exports={calendar,indexRows,account}
