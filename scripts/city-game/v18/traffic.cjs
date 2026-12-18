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
eval(s.slice(s.indexOf('const grid='),s.indexOf('const newWater='))+s.slice(s.indexOf('const turnRadius='),s.indexOf('let gallery = 0,'))+s.slice(s.indexOf('function roadOK('),s.indexOf('function free('))+`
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
