'use strict'
const test=require('node:test')
const assert=require('node:assert/strict')
const rewards=require('../lib/villa-rewards')
const stats=require('../lib/profile-achievement-catalog.json')
const {nickKey}=require('../lib/profile-appearance')

test('archive eligibility, next goals and distinct cars are consistent for every ranked nickname',()=>{
 const totals={}
 const add=id=>{totals[id]=(totals[id]||0)+1}
 for(const [nick,row] of Object.entries(stats)){
  if(nickKey(nick)!==nick)continue
  const p=rewards.account({bound:true,nick},row.first,{})
  const view=rewards.prestige(p)
  assert.equal(view.missing.length,8-view.sets)
  assert.equal(view.cars,p.grants.filter(g=>g.endsWith(':vehicle')).length)
  assert(view.goals.every(g=>g.remaining>0))
  assert(view.bands.reduce((a,b)=>a+b,0)<=p.wins)
  for(const item of p.milestones)add(item.art)
  p.counts.forEach((v,i)=>{if(v)add('set'+i);if(v>0&&(i<7||v>=2))add('gold'+i)})
 }
 for(const [id,n] of Object.entries(totals))assert.equal(rewards.frequency().totals[id],n,id)
})

test('receipts store only a server-verified snapshot for the authenticated player',async()=>{
 const fs=require('node:fs')
 const [nick,row]=Object.entries(stats).find(([name,s])=>s.first>0&&name===nickKey(name))
 const profile={nick,level:12,bound:true}
 const writes=[]
 const source=fs.readFileSync(require.resolve('../lib/player-hall'),'utf8')
 const deps={'./club-social':{memberProfile:async()=>profile,redis:async commands=>writes.push(...commands)},
  './profile-appearance':{nickKey},'./villa-rewards':rewards,'./profile-achievement-catalog.json':stats,
  './club-honors':{entitlements:async()=>['year:2025','month:05.2026']},'node:util':require('node:util')}
 const mod={exports:{}}
 new Function('module','require',source)(mod,name=>deps[name]||{})
 const r=rewards.account(profile,row.first,{})
 const snapshot={wins:r.wins,absolute:r.absolute,counts:r.counts,level:12,months:['month:05.2026'],milestones:r.milestones.map(x=>x.art)}
 await assert.rejects(mod.exports.acknowledge('test',{...snapshot,wins:r.wins+1}),{status:409})
 assert.equal(writes.length,0)
 await mod.exports.acknowledge('test',snapshot)
 assert.equal(writes.length,1)
 assert.equal(writes[0][1],'poker_app:villa:prizes:v2:test')
 assert.deepEqual(JSON.parse(writes[0][2]),{nick,snapshot})
 profile.bound=false
 await assert.rejects(mod.exports.acknowledge('test',snapshot),{status:403})
 assert.equal(writes.length,1)
})
