const fs=require('fs'),s=fs.readFileSync("app.js","utf8")
let keys=new Set(),gallery=0,dirty=false,pi=Math.PI,x=44,z=24,v=0,angle=-pi/2,steer=0,bridge=null,window={},addEventListener=()=>{},$=()=>({}),T={MathUtils:{smoothstep:(x,a,b)=>Math.max(0,Math.min(1,(x-a)/(b-a))),clamp:(a,b,c)=>Math.min(c,Math.max(a,b))}},document={body:{classList:{toggle(){}}}},walls=[[40.5,16.75,1.5,.12],[50,16.75,5,.12],[50,11,1,1]]
eval(s.slice(s.indexOf('const grid='),s.indexOf('const newWater='))+s.slice(s.indexOf('let hero,walking'),s.indexOf('import {GLTFLoader}'))+`
hero={position:{set(){}},rotation:{},Idle:{},Walk:{weight:0},mix:{update(){}}}
function go(n,...k){keys.clear();for(const key of k)keys.add(key);while(n--)movePlayer(1/60);keys.clear()}
walking=false;x=0;z=-52;angle=0
let frames=0
while(v<60/3.6&&frames++<600)go(1,'up')
v=60/3.6;go(60);let coast=v*3.6
v=60/3.6;let start=z,n=0
while(v>.01&&n++<600)go(1,'down')
console.log({to60:frames/60,coast,brake:start-z,time:n/60})
if(frames<170||frames>210||coast<49||coast>57||start-z<21||start-z>23)throw Error("handling regression")
go(8,"down");if(v!==0)throw Error("reverse too early");go(45,"down");if(v>=0)throw Error("no reverse");footBrake=true;go(180,"down");if(v!==0)throw Error("foot brake")
`)
