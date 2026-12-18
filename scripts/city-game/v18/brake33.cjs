const fs=require('fs'),s=fs.readFileSync("app.js","utf8")
let keys=new Set(),gallery=0,dirty=false,pi=Math.PI,x=44,z=24,v=0,angle=-pi/2,steer=0,bridge=null,window={},addEventListener=()=>{},$=()=>({}),T={MathUtils:{smoothstep:(x,a,b)=>Math.max(0,Math.min(1,(x-a)/(b-a))),clamp:(a,b,c)=>Math.min(c,Math.max(a,b))}},document={body:{classList:{toggle(){}}}},walls=[[40.5,16.75,1.5,.12],[50,16.75,5,.12],[50,11,1,1]]
eval(s.slice(s.indexOf('const grid='),s.indexOf('const newWater='))+s.slice(s.indexOf('let hero,walking'),s.indexOf('import {GLTFLoader}'))+`
hero={position:{set(){}},rotation:{},Idle:{},Walk:{weight:0},mix:{update(){}}}
function go(n,...k){keys.clear();for(const key of k)keys.add(key);while(n--)movePlayer(1/hz);keys.clear()}
function log(){console.log(route,...[px,pz,x,z,angle,v].map(a=>a.toFixed(2)))}
walking=false;let hz
for(const fps of [30,60,120])for(const speed of [30,50,80]){
 hz=fps;x=0;z=-100;v=speed/3.6;angle=steer=throttle=braking=0
 let i=0;while(v>0&&i++<fps*10)go(1,'down')
 if(Math.abs(-z-100-({30:5.7,50:15.6,80:38.2})[speed])>.45)throw Error("braking")
 console.log(speed,(-z-100).toFixed(2),i/fps)
}
for(const dir of [-1,1]){
 x=0;z=-100;v=16;angle=steer=throttle=braking=drift33=0;hz=120
 go(55,"down",dir>0?"right":"left")
 console.log("slip degrees",drift33*180/pi)
 if(drift33*dir<.1||drift33*dir>.24)throw Error("drift")
 go(100);if(Math.abs(drift33)>.01)throw Error("settle")
}
`)
