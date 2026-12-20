'use strict'
const test=require('node:test')
const assert=require('node:assert/strict')
const {notify,recipient,candidates}=require('../lib/cup-private-notifications')
const now=Date.parse('2026-12-20T12:00:00+03:00')
const win={nick:'ПокерМанки',date:'2026-12-19T12:00:00',place:1,reward:15000.75,tournament:'Mystery',tournamentId:'t1'}
function fixture(){
 const db=new Map(),sent=[]
 const run=async commands=>commands.map(([cmd,k,v,flag])=>{
  if(cmd==='GET')return db.get(k)
  if(cmd==='EXPIRE'){db.delete(k);return 1}
  assert.equal(cmd,'SET')
  if(flag==='NX'&&db.has(k))return null
  db.set(k,v);return 'OK'
 })
 return {sent,opts:{now,rows:[win],run,resolve:async()=>'123456',send:async payload=>{sent.push(payload);return {ok:true}}}}
}
test('archive, future, non-wins, invalid rewards and conflicting winners stay silent',()=>{
 assert.deepEqual(candidates([{...win,date:'2026-12-18T12:00:00'},{...win,date:'2026-12-22T12:00:00'},{...win,place:2},{...win,reward:0}],now),[])
 assert.deepEqual(candidates([win,{...win,nick:'Другой'}],now),[])
})
test('concurrent publications deliver once per tournament even after prize correction',async()=>{
 const {sent,opts}=fixture()
 opts.rows.push(win,{...win,tournament:'Турнир Месяца',tournamentId:'t2'},{...win,tournament:'Турбина',tournamentId:'t3'})
 await Promise.all([notify(opts),notify(opts)])
 await notify({...opts,rows:[{...win,reward:19000}]})
 assert.equal(sent.length,3)
 assert.equal(sent[0].chat_id,'123456')
 assert.match(sent[0].text,/Mystery.*\n📅 19\.12\.2026 · Выигрыш 15\s000,75 ₽/)
 assert.match(sent[0].reply_markup.inline_keyboard[0][0].url,/^https:\/\/t.me\//)
})
test('no group, unknown user or channel can be a recipient',async()=>{
 const {sent,opts}=fixture()
 for(const target of ['-100123','@group',undefined,'0'])await notify({...opts,resolve:async()=>target})
 assert.equal(sent.length,0)
})
test('timeout preserves claim and explicit rate limit allows retry after expiry',async()=>{
 const {opts,sent}=fixture()
 assert.equal((await notify({...opts,send:async()=>{throw Error('timeout')}})).uncertain,1)
 await notify(opts)
 assert.equal(sent.length,0)
 opts.rows=[{...win,tournamentId:'rate'}]
 await notify({...opts,send:async()=>({ok:false,error_code:429})})
 assert.equal((await notify(opts)).sent,1)
})
test('recipient needs a bound profile, an actual cup and reverse Telegram ownership',async t=>{
 const player=Object.keys(require('../rating-player-id-map.json')).find(k=>require('../rating-player-id-map.json')[k]===win.nick)
 const account='ID000001'
 let owner=account,aliases=['tg_123'],reward=win.reward
 t.mock.method(require('../lib/home-cups'),'read',async()=>({profile:{bound:true,nick:win.nick},items:[{history:{tournamentId:'t1',results:[{reward}]}}]}))
 const run=async cmds=>cmds.length===3?[player,'mail_1',aliases]:cmds.map(([,key])=>key==='poker_app:visitor_dt_ids'?owner:account)
 const check=()=>recipient(win,run,async id=>id)
 assert.equal(await check(),'123')
 owner='ID000002'
 assert.equal(await check(),undefined)
 owner=account;aliases.push('tg_456')
 assert.equal(await check(),undefined)
 aliases=['tg_123'];reward=2
 assert.equal(await check(),undefined)
})
test('only newly published first places trigger a congratulation',()=>{
 const {newCupIds}=require('../scripts/new-cup-results.cjs')
 const old=[win,{...win,place:2,tournamentId:'second'}]
 assert.deepEqual(newCupIds(old,old),[])
 assert.deepEqual(newCupIds(old,[{...win,reward:200},win,{...win,tournamentId:'second'}]),['second'])
 assert.match(require('../lib/cup-private-notifications').message(win).text,/ПокерМанки, поздравляем с победой!/)
})
test('production deploy only, IDs select published data rather than request values',async()=>{
 const {afterPublication}=require('../lib/cup-private-notifications')
 const env={TELEGRAM_BOT_TOKEN:'test',VERCEL_ENV:'production',VERCEL_GIT_COMMIT_SHA:'abc'}
 const row=require('../lib/player-hall-tournament-results.json').find(r=>r.place===1)
 const body={commit:'abc',cupTournamentIds:[row.tournamentId],nick:'wrong',reward:-1}
 let calls=0
 const deliver=async(token,rows)=>{calls++;assert.ok(rows.includes(row));assert.ok(rows.every(r=>r.tournamentId===row.tournamentId))}
 await afterPublication(body,{...env,VERCEL_ENV:'preview'},deliver)
 await afterPublication({...body,commit:'other'},env,deliver)
 await afterPublication({},env,deliver)
 await afterPublication({commit:'abc',cupTournamentIds:[]},env,deliver)
 assert.equal(calls,0)
 await afterPublication(body,env,deliver)
 assert.equal(calls,1)
})
