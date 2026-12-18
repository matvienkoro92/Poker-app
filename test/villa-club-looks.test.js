'use strict'
const test=require('node:test')
const assert=require('node:assert/strict')
const fs=require('node:fs')
const G=require('../app-garage-catalog')
const Garage=require('../lib/player-garage')
const looks=G.themedOutfits.filter(x=>x.pieces.suit.startsWith('club_'))
test('level looks are complete at the advertised level, locked before and keep honors',()=>{
 assert.deepEqual(looks.map(o=>o.level),[15,25,35,45,65,70,75,80,85,90,95,100])
 for(const o of looks){
  const stats={level:o.level,earnedHonors:['month:11.2026']}
  const draft=G.outfitLoadout({...G.defaults,ring:'monthChampion'},o.id)
  assert(G.outfitSelected(draft,o.id))
  assert.throws(()=>Garage.chooseScoped(draft,{stats:{...stats,level:o.level-1}},{},'character'),{status:400})
  const saved=Garage.chooseScoped(draft,{stats},{paint:'legend'},'character')
  assert.equal(saved.paint,'legend')
  assert.equal(saved.ring,'monthChampion')
  assert(G.outfitSelected(G.savedLoadout(saved,stats),o.id))
  const src=G.wardrobeSourceFor('suit',draft.suit).slice(7)
  const art=fs.readFileSync(require.resolve('../assets/player-hall/wardrobe/summer/'+src+'.webp'))
  assert.equal(art.toString('ascii',8,12),'WEBP')
  assert.equal(art.readUInt32LE(4)+8,art.length)
 }
})

test('club accessories unlock independently and survive scoped saves',()=>{
 const entries={clubStetson:70,clubGhutra:85,clubAudio:23,clubScarf:43,clubCase:64,clubQuiff:74}
 for(const [id,level] of Object.entries(entries)){
  const item=G.catalog({level}).find(x=>x.id===id)
  assert.equal(item.target,level)
  const draft={...G.defaults,[item.kind]:id}
  assert.throws(()=>Garage.chooseScoped(draft,{stats:{level:level-1}},{},'character'),{status:400})
  const saved=Garage.chooseScoped(draft,{stats:{level}},{},'character')
  assert.equal(G.savedLoadout(saved,{level})[item.kind],id)
  assert.equal(Garage.chooseScoped(G.defaults,{stats:{level}},saved,'vehicle')[item.kind],id)
  assert.equal(Garage.chooseScoped(G.defaults,{stats:{level}},saved,'character')[item.kind],G.defaults[item.kind])
 }
})

test('equipment shown for levels matches game unlocks and omits special wins',()=>{
 const inventory=require('../lib/villa-level-inventory')
 assert.deepEqual(inventory(1),[])
 const all=inventory(100)
 assert(all.every(x=>x.names.every(Boolean)))
 assert.equal(new Set(all.map(x=>x.title+'|'+x.level)).size,all.length)
 for(const x of all){
  assert(!inventory(x.level-1).includes(x))
  assert(inventory(x.level).includes(x))
 }
 const cues=require('../app-billiards-cues').cues
 assert.deepEqual(all.filter(r=>r.title==='Кии').flatMap(r=>r.names),cues.filter(x=>x.level>1&&!x.superShotWins).map(x=>x.name))
 assert(all.some(x=>x.title==='Самокат'&&x.level===4))
 assert(all.some(x=>x.title==='Шахматные фигуры'&&x.names.includes('Горный хрусталь')))
})
