import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from '../vendor/three/three.module.min.js'
import {clubEdition} from '../scripts/garage-3d/club-edition.mjs'
for(const [id,title,axles] of [[16,'Formula Legend',4],[14,'Veloce',2],[7,'Royal',4]]){
 test(title+' preserves wheel pivots, ground clearance and finite geometry',()=>{
  for(const stage of id===16?[5]:[0,1,2,3,4,5]){
   const {car}=clubEdition(new T.Scene(),id,stage,T)
   const wheels=car.children.filter(o=>o.userData.groundWheel)
   assert.equal(wheels.length,axles)
   assert.equal(car.userData.roadStage,stage)
   let draws=0
   car.traverse(o=>{
    if(!o.isMesh)return
    draws++
    const g=o.geometry
    assert.ok(g.attributes.position.array.every(Number.isFinite))
    assert.ok(g.attributes.normal.array.every(Number.isFinite))
    assert.ok(g.index.array.every(i=>i<g.attributes.position.count))
    assert.equal(g.index.count%3,0)
   })
   assert.ok(draws<50)
   for(const w of wheels){
    w.rotation.z=1.07
    assert.ok(Math.abs(new T.Box3().setFromObject(w,true).min.y)<.015)
   }
  }
 })
}
