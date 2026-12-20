'use strict'
const test=require('node:test')
const assert=require('node:assert/strict')
const garage=require('../app-garage-catalog')
const fs=require('node:fs')
const vm=require('node:vm')

test('each club level grants a visible item and no month signet by level alone',()=>{
 for(let level=1;level<=100;level++){
  const catalog=garage.catalog({level})
  assert(catalog.some(item=>item.target===level&&item.metric==='level'&&item.unlocked&&garage.curatedWardrobeItem(item)&&(garage.characterFields.includes(item.kind)||garage.defaults[item.kind]!==item.id)),String(level))
  assert(!catalog.find(item=>item.id==='monthChampion').unlocked)
 }
 assert(garage.catalog({level:1,earnedHonors:['month:11.2026']}).find(x=>x.id==='monthChampion').unlocked)
})

test('absolute facade and runner require the full set independently of level',()=>{
 const source=fs.readFileSync(require.resolve('../scripts/city-game/villa.mjs'),'utf8')
 const finish=vm.runInNewContext(source.slice(source.indexOf('function estateFinish('))+'\nestateFinish')
 const render=state=>{
  const parts=[],signs=[]
  finish(state,(...p)=>parts.push(p),name=>signs.push(name))
  return {parts,signs}
 }
 assert.equal(render().parts.length,0)
 let previous=0
 for(const level of [20,40,60,80,100]){
  const view=render({level})
  assert(view.parts.length>previous)
  assert.equal(view.signs.length,0)
  previous=view.parts.length
 }
 const full=render({level:1,absolute:true})
 assert.match(full.signs[0],/ABSOLUTE/)
 assert.equal(full.parts.filter(p=>p.at(-1)===Math.PI/4).length,8)
})

test('villa upgrades are additive, keep the entrance open and do not award an Absolute crown',()=>{
 const source=fs.readFileSync(require.resolve('../scripts/city-game/villa.mjs'),'utf8')
 const render=vm.runInNewContext(source.slice(source.indexOf('function residenceUpgrades('))+'\nresidenceUpgrades',{Image:class{}})
 const draw=(level,absolute=false)=>{
  const objects=[],save=(...args)=>objects.push(args)
  const materials={light:{clone:()=>({color:{set(){}},emissive:{set(){}}})},roof:{map:{clone:()=>({repeat:{set(){}},offset:{set(){}}})}}}
  render({nick:'Salamander',level,absolute},save,save,save,save,save,materials,[])
  return objects
 }
 assert.equal(draw(4).length,0)
 for(const n of [5,10,15,20,25,30,35,40,45,50,60,70,80,90,100]){
  const parts=draw(n)
  assert(parts.length>draw(n-1).length)
  assert(!parts.some(([name])=>name.includes('ABSOLUTE')))
  assert(!parts.some(([,x,y,z])=>Math.abs(x)<2&&z>=16&&y<3))
 }
 assert(draw(100,true).some(([name,,,z])=>name==='Salamander'&&z<20))
 assert.equal(draw(100).filter(([name])=>name.startsWith('estate')).length,3)
})
