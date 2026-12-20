'use strict'
const { nickKey } = require('./friend-news')
const { BIND_HASH_KEY, BIND_REVERSE_HASH_KEY, NICKNAME_REVERSE_HASH_KEY, normalizePokerPlusNicknameKey } = require('./pokerplus')
const { canonicalAccountId } = require('./account-canonical')
const { redis } = require('./club-social')
const { guardedFetch } = require('./telegram-group-policy')
const archiveEnd = '2026-12-18' // Last published results before this feature.
const prefix = 'poker_app:cup_dm:v1:'
const directory = new Map()
for (const [id,name] of Object.entries(require('../rating-player-id-map.json'))) {
  const key = nickKey(name)
  directory.set(key,directory.has(key) ? null : id)
}

function candidates(rows,now) {
  const winners = new Map()
  for (const row of rows) {
    if (!row.tournamentId || !row.date || row.date.slice(0,10)<=archiveEnd) continue
    const time = Date.parse(row.date+(/Z$|[+-]\d\d:\d\d$/.test(row.date)?'':'+03:00'))
    if (!(time<=now)) continue
    if (row.place!==1 || !row.tournament || !nickKey(row.nick) || !Number.isFinite(row.reward) || row.reward<=0) continue
    const prev = winners.get(row.tournamentId)
    if (prev===undefined) winners.set(row.tournamentId,row)
    else if (prev && (nickKey(prev.nick)!==nickKey(row.nick) || prev.reward!==row.reward)) winners.set(row.tournamentId,null)
  }
  return [...winners.values()].filter(Boolean)
}

async function recipient(row,run,canonical=canonicalAccountId) {
  const key = nickKey(row.nick), player = directory.get(key)
  if (player===null) return
  const [owner] = await run([player ? ['HGET',BIND_REVERSE_HASH_KEY,player] :
    ['HGET',NICKNAME_REVERSE_HASH_KEY,normalizePokerPlusNicknameKey(row.nick)]])
  if (!owner) return
  const account = await canonical(owner)
  if (!/^ID\d{6}$/.test(account)) return
  const [bound,primary,aliases] = await run([
    ['HGET',BIND_HASH_KEY,account],['HGET','poker_app:id_to_user',account],
    ['SMEMBERS','poker_app:account_users:'+account]
  ])
  if (!bound || (player && String(bound)!==player)) return
  const {profile,items} = await require('./home-cups').read(account,true)
  if (!profile.bound || nickKey(profile.nick)!==key ||
      !items.some(x=>x.history.tournamentId===row.tournamentId && x.history.results[0].reward===row.reward)) return
  const ids = [...new Set([primary,...(aliases||[])].filter(x=>/^tg_[1-9]\d+$/.test(x)))]
  if (!ids.length) return
  const owners = await run(ids.map(id=>['HGET','poker_app:visitor_dt_ids',id]))
  const valid = []
  for (const [i,id] of ids.entries()) if (owners[i] && await canonical(owners[i])===account) valid.push(id)
  const target = valid.includes(primary) ? primary : valid.length===1 ? valid[0] : null
  return target?.slice(3)
}

function message(row) {
  const title = row.tournament.replace(/[\x00-\x1f]+/g,' ').trim()
  const amount = row.reward.toLocaleString('ru-RU',{maximumFractionDigits:2})
  return {
    text:'🏆 '+row.nick.trim()+', поздравляем с победой!\n\n'+
      'Первое место в турнире «'+title+'»!\n'+
      '📅 '+row.date.slice(0,10).split('-').reverse().join('.')+' · Выигрыш '+amount+' ₽\n\n'+
      'Новый кубок уже в твоём профиле. Увидимся за финальным столом! ♠️',
    reply_markup:{inline_keyboard:[[{text:'Открыть Two Aces',url:'https://t.me/Poker_dvatuza_bot/DvaTuza'}]]}
  }
}

async function notify({rows,now=Date.now(),run=redis,resolve=recipient,send}) {
  const wins = candidates(rows,now)
  const report = {sent:0,rejected:0,uncertain:0}
  if (!wins.length) return report
  const keys = wins.map(row=>prefix+row.tournamentId)
  const done = await run(keys.map(key=>['GET',key]))
  for (const [i,row] of wins.entries()) {
    if (done[i]) continue
    const chat = await resolve(row,run)
    if (!/^[1-9]\d{0,15}$/.test(chat) || !Number.isSafeInteger(Number(chat))) continue
    const key = keys[i]
    const [claimed] = await run([['SET',key,'pending','NX']])
    if (claimed!=='OK') continue
    // A timeout may happen after delivery. Do not send twice in that case.
    let response
    try { response = await send({chat_id:chat,...message(row)}) }
    catch { report.uncertain++; continue }
    if (response?.ok===true) {
      await run([['SET',key,'sent','XX']])
      report.sent++
    } else if (response?.ok===false) {
      report.rejected++
      if (response.error_code===429 || response.error_code>=500) {
        await run([['EXPIRE',key,Math.max(60,Number(response.parameters?.retry_after)||0)]])
        break
      }
      await run([['SET',key,'rejected','XX']])
    } else report.uncertain++
  }
  return report
}

async function afterPublication(body,env=process.env,deliver=dispatch) {
  if (env.VERCEL_ENV!=='production' || !Array.isArray(body?.cupTournamentIds) || !body.cupTournamentIds.length)
    return {skipped:true}
  if (env.VERCEL_GIT_COMMIT_SHA && body.commit!==env.VERCEL_GIT_COMMIT_SHA)
    return {skipped:true,reason:'different-deployment'}
  const ids=new Set(body.cupTournamentIds)
  const rows=require('./player-hall-tournament-results.json').filter(row=>ids.has(row.tournamentId))
  if (!rows.length) return {skipped:true}
  const token=env.TELEGRAM_BOT_TOKEN||env.TELEGRAM_TOKEN||env.BOT_TOKEN
  if (!token) throw Error('Missing Telegram token')
  return deliver(token,rows)
}

async function dispatch(token,rows) {
  return notify({rows,send:async payload=>{
    const response = await guardedFetch('https://api.telegram.org/bot'+token+'/sendMessage',{
      method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),
      signal:AbortSignal.timeout(5000)
    },'cup-private')
    return response.json()
  }})
}
module.exports={afterPublication,notify,candidates,recipient,message}
