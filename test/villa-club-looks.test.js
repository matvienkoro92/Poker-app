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
