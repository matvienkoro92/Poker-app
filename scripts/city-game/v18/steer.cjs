const fs=require('fs'),s=fs.readFileSync("app.js","utf8")
let keys=new Set(),gallery=0,dirty=false,pi=Math.PI,x=44,z=24,v=0,angle=-pi/2,steer=0,bridge=null,window={},addEventListener=()=>{},$=()=>({}),T={MathUtils:{smoothstep:(x,a,b)=>Math.max(0,Math.min(1,(x-a)/(b-a))),clamp:(a,b,c)=>Math.min(c,Math.max(a,b))}},document={body:{classList:{toggle(){}}}},walls=[[40.5,16.75,1.5,.12],[50,16.75,5,.12],[50,11,1,1]]
eval(s.slice(s.indexOf('const grid='),s.indexOf('const newWater='))+s.slice(s.indexOf('let hero,walking'),s.indexOf('import {GLTFLoader}'))+`
hero={position:{set(){}},rotation:{},Idle:{},Walk:{weight:0},mix:{update(){}}}
function go(n,...k){keys.clear();for(const key of k)keys.add(key);while(n--)movePlayer(1/60);keys.clear()}
function log(){console.log(route,...[px,pz,x,z,angle,v].map(a=>a.toFixed(2)))}
for(const [a,b,start] of [[0,-120,0],[-23.4,-510,0],[-888,-492.8,-1.295]]){
 for(const key of ['left','right']){
  x=a;z=b;angle=start;v=9;walking=false;steer=0
  go(3,'up',key);go(35,'up');let settled=angle
  go(60,'up')
  console.log(key,a,(settled-start)*180/pi,(angle-start)*180/pi)
  if(Math.abs(angle-settled)>.001 || (angle-start)*(key==='left'?-1:1)<.05)process.exitCode=1
 }
}
`)
