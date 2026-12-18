const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs')
const G=require('../app-garage-catalog')
// Run the actual fixed-step driving code on a flat empty road, stopping before world collisions.
const src=fs.readFileSync(require.resolve('../scripts/city-game/engine.mjs'),'utf8')
const advance=new Function('s','a','dt','drive','clamp',src.slice(src.indexOf(' const c=s.car,throttle='),src.indexOf(' const previousRise=')))
function run(d,input,frames,speed=0){
 const car={speed,yaw:0}
 for(let i=0;i<frames;i++)advance({car},input,1/60,d,(x,l,h)=>Math.max(l,Math.min(x,h)))
 return car
}
test('All road vehicles reach their posted speeds and improve at each gate',()=>{
 assert.equal(new Set(G.roadVehicles.map(v=>v.id)).size,23)
 for(const v of G.roadVehicles){
  for(const n of [v.level||1,...v.steps]){
   const d=G.roadStats(v.id,n)
   assert.ok(run(d,{forward:.25},10).speed>0)
   assert.ok(Math.abs(run(d,{forward:-1},180).speed)<d.limit)
   assert.ok(Math.abs(run(d,{forward:1},1200).speed*3.6-d.speed)<.01,v.title+' '+n)
   assert.ok(d.turn<=100&&d.brake<=100)
   if(!v.steps.includes(n))continue
   const prev=G.roadStats(v.id,n-1)
   for(const k of ['speed','turn','accel','brake'])assert.ok(d[k]>prev[k])
   assert.ok(run(d,{pedalBrake:true},6,4).speed<run(prev,{pedalBrake:true},6,4).speed)
   assert.ok(Math.abs(run(d,{turn:1},6,4).yaw)>Math.abs(run(prev,{turn:1},6,4).yaw))
  }
  assert.equal(G.roadStats(v.id,100).speed,v.top)
 }
})
test('Saved vehicle selection respects zero ID, level locks and switching to a bicycle',()=>{
 const look={villaKit:{vehicle:0}}
 assert.equal(G.roadSetup(look,1).id,0)
 assert.equal(G.roadSetup({...look,transport:'bicycle'},12).id,'bicycle')
 assert.equal(G.roadSetup({villaKit:{vehicle:16}},99),null)
 assert.equal(G.roadSetup({villaKit:{vehicle:16}},100).speed,190)
})
