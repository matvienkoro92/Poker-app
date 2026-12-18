const boards35=[]
const fs=require('fs'),s=fs.readFileSync("app.js","utf8")
let keys=new Set(),gallery=0,dirty=false,pi=Math.PI,x=44,z=24,v=0,angle=-pi/2,steer=0,bridge=null,window={},addEventListener=()=>{},$=()=>({}),T={MathUtils:{smoothstep:(x,a,b)=>Math.max(0,Math.min(1,(x-a)/(b-a))),clamp:(a,b,c)=>Math.min(c,Math.max(a,b))}},document={body:{classList:{toggle(){}}}},walls=[[40.5,16.75,1.5,.12],[50,16.75,5,.12],[50,11,1,1]]
eval(s.slice(s.indexOf('const grid='),s.indexOf('const newWater='))+s.slice(s.indexOf('const turnRadius='),s.indexOf('let gallery = 0,'))+s.slice(s.indexOf('let hero,walking'),s.indexOf('import {GLTFLoader}'))+`
hero={position:{set(){}},rotation:{},Idle:{},Walk:{weight:0},mix:{update(){}}}
function go(n,...k){keys.clear();for(const key of k)keys.add(key);while(n--)movePlayer(1/60);keys.clear()}
px=-12.7;pz=-30;yaw=0;hero.Run={}
go(30,'up')
if(hero.Walk.weight!==1||hero.Run.weight)throw Error('walk')
go(60,'up')
if(hero.Run.weight!==1||pace37!==4.65)throw Error('run')
const b=pz
go(60,'up')
if(Math.abs(b-pz-4.65)>.01)throw Error('speed')
go(2)
if(hero.Idle.weight!==1)throw Error('stop')
go(32,'up','sprint')
if(hero.Run.weight!==1)throw Error('shift')
go(100,'up','stroll')
if(hero.Walk.weight!==1)throw Error('stroll')
console.log('OK',px,pz)
`)
