const s=require('fs').readFileSync('app.js','utf8'),pi=Math.PI
eval(s.slice(s.indexOf('const grid='),s.indexOf('const newWater='))+`
const site=[0,0,1,0];if(walkPermit(site,24,[[1,0]])||walkPermit(site,25,[])||!walkPermit(site,66,[]))throw Error("blocked crossing");crossingUsers.push([1,1]);if(!enteringCrosswalk(1,4,1,3.8)||enteringCrosswalk(1,3.8,1,4))throw Error("braking")
movingTraffic.push({n:{position:{x:-20,z:-500},rotation:{y:0}}});if(!approachingVehicle(-20,-495.3,-20,-495.5)||approachingVehicle(-20,-495.5,-20,-495.3)||approachingVehicle(-23,-495.3,-23,-495.5))throw Error("traffic clearance");movingTraffic.length=0
const cars=[]
for(let i=6;i<18;i++){
 const lane=lanes[i%2],index=Math.floor((i-6)/2)
 cars.push({lane,d:(lane.length+lane.stops[0]-5+index*lane.length/6)%lane.length,speed:5,step:0,cruise:8.6+(i%3)*.65,total:0})
}
let maxDist=0,minPair=1e6,minWalk=1e6,distPark=1e6
for(let n=0;n<42*30*5;n++){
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
