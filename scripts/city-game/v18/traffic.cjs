const s=require('fs').readFileSync('app.js','utf8'),pi=Math.PI
eval(s.slice(s.indexOf('const grid='),s.indexOf('const newWater='))+`
const site=[0,0,1,0];if(walkPermit(site,42,[[1,0]])||walkPermit(site,43,[])||!walkPermit(site,102,[]))throw Error("blocked crossing");crossingUsers.push([1,1]);if(!enteringCrosswalk(1,4,1,3.8)||enteringCrosswalk(1,3.8,1,4))throw Error("braking")
movingTraffic.push({n:{position:{x:-20,z:-500},rotation:{y:0}}});if(!approachingVehicle(-20,-495.3,-20,-495.5)||approachingVehicle(-20,-495.5,-20,-495.3)||approachingVehicle(-23,-495.3,-23,-495.5))throw Error("traffic clearance");movingTraffic.length=0
const cars=[]
for(let i=6;i<18;i++){
 const lane=lanes[i%2],index=Math.floor((i-6)/2)
 cars.push({lane,d:(lane.length+lane.stops[0]-5+index*lane.length/6)%lane.length,speed:5,step:0,cruise:8.6+(i%3)*.65,total:0})
}
let maxDist=0,minPair=1e6,minWalk=1e6,distPark=1e6
for(let n=0;n<60*30*5;n++){
 const t=n/30
 advanceCars(cars,1/30,t,[])
 const p=cars.map(c=>c.lane.at(c.d))
 for(const [j,c] of cars.entries()){
  c.total+=c.step
  const [a,b]=p[j]
  if(n%15===0)maxDist=Math.max(maxDist,locateRoad(a,b).dist)
  for(const [x,z] of parking)distPark=Math.min(distPark,Math.hypot(x-a,z-b))
  for(let k=0;k<j;k++)minPair=Math.min(minPair,Math.hypot(a-p[k][0],b-p[k][1]))
  if(phase(t).walk)for(const [x,z] of cityCorners)minWalk=Math.min(minWalk,Math.hypot(x-a,z-b))
 }
}
console.log({maxDist,minPair,minWalk,distPark,travel:cars.map(c=>Math.round(c.total))})
if(maxDist>5.95||minPair<4.8||minWalk<17||distPark<2.4||cars.some(c=>c.total<650))process.exitCode=1
`)
eval(s.slice(s.indexOf('const grid='),s.indexOf('const newWater='))+s.slice(s.indexOf('const turnRadius='),s.indexOf('const play36='))+s.slice(s.indexOf('function spawn33('),s.indexOf('let gallery = 0,'))+s.slice(s.indexOf('function roadOK('),s.indexOf('function free('))+`
for(let i=0;i<600;i++){
 const a=phase(i/10),b=phase(i/10,1)
 if((a.green||a.amber)&&(b.green||b.amber)||a.walk&&(a.green||b.green))throw Error('conflicting lights')
}
for(let i=0;i<=100;i++)if(!roadOK(9-i*.05,24-i*.05)||!roadOK(9-i*.05,24+i*.05))throw Error('driveway')
let x=-3.39,z=24,walking=false
const autos=coastalCars
const p={set(x,y,z){Object.assign(this,{x,y,z})}}
autos.push({n:{position:p,rotation:{}},side:-1,z0:0,speed:8,wheels:[]})
for(let i=0;i<300;i++)traffic(1/60)
if(z-p.z<6.9||z-p.z>10)throw Error('gap '+p.z)
const stop=p.z
z+=2
for(let i=0;i<75;i++)traffic(1/60)
if(p.z!==stop)throw Error('tailgating')
x=30
for(let i=0;i<7200;i++){
 const a=p.x,b=p.z
 traffic(1/60)
 if(Math.hypot(a-p.x,b-p.z)>.15||!roadOK(p.x,p.z))throw Error('route')
}
console.log('coast OK')
`)
// A grazing contact must not remove travel along either car's side.
eval(s.slice(s.indexOf('const grid='),s.indexOf('const newWater='))+`
for(const cars of [movingTraffic,coastalCars]){
 const z=cars===coastalCars?-125:-500
 for(const theta of [0,Math.PI,.38,-1.44]){
  cars.push({n:{position:{x:0,z},rotation:{y:theta}}})
  const dx=Math.sin(theta),dz=Math.cos(theta)
  for(const sign of [-1,1]){
   const x0=2.17*sign*dz,z0=z-2.17*sign*dx
   for(const dir of [-1,1]){
    let a=x0,b=z0
    for(let i=0;i<55;i++){
     const next=slideTraffic(a,b,a+.1*dx*dir-.004*dz*sign,b+.1*dz*dir+.004*dx*sign)
     if(!next)throw Error('side snag')
     ;[a,b]=next
    }
    if(((a-x0)*dx+(b-z0)*dz)*dir<5.4)throw Error('lost travel')
   }
   const u=dx*sign*4.68,w=z+dz*sign*4.68
   if(slideTraffic(u,w,u-dx*sign*.12,w-dz*sign*.12))throw Error('nose through car')
   if(!slideTraffic(u,w,u+dx*sign*.12,w+dz*sign*.12))throw Error('cannot back off')
  }
  cars.pop()
 }
}
`)
eval(s.slice(s.indexOf('function roadFeel()'),s.indexOf('async function start()'))+`
for(const fps of [30,60,120]){
 const r=roadFeel(),dt=1/fps
 r.step(dt,0,0,true,true)
 for(let i=1;i<=2*fps;i++)r.step(dt,6*i*dt,i*dt,true,false)
 if(!(r.state.pitch<0&&r.state.roll<0&&r.state.heading<2&&r.state.zoom>0))throw Error('load transfer')
 for(let i=1;i<=fps;i++)r.step(dt,12-i*dt*10,2,true,false)
 if(!(r.state.pitch>0&&Math.abs(r.state.heading-2)<.001))throw Error('braking')
 r.step(dt,0,0,false,false)
 if(r.state.roll||r.state.pitch||r.state.zoom)throw Error('exit')
}
console.log('contact and ride OK')
`)
