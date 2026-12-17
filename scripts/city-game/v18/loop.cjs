const fs=require('fs'),s=fs.readFileSync("app.js","utf8")
let keys=new Set(),gallery=0,dirty=false,pi=Math.PI,x=44,z=24,v=0,angle=-pi/2,steer=0,bridge=null,window={},addEventListener=()=>{},$=()=>({}),T={MathUtils:{smoothstep:(x,a,b)=>Math.max(0,Math.min(1,(x-a)/(b-a))),clamp:(a,b,c)=>Math.min(c,Math.max(a,b))}},document={body:{classList:{toggle(){}}}},walls=[[40.5,16.75,1.5,.12],[50,16.75,5,.12],[50,11,1,1]]
eval(s.slice(s.indexOf('const grid='),s.indexOf('const newWater='))+s.slice(s.indexOf('let hero,walking'),s.indexOf('import {GLTFLoader}'))+`
hero={position:{set(){}},rotation:{},Idle:{},Walk:{weight:0},mix:{update(){}}}
function go(n,...k){keys.clear();for(const key of k)keys.add(key);while(n--)movePlayer(1/60);keys.clear()}
function log(){console.log(route,...[px,pz,x,z,angle,v].map(a=>a.toFixed(2)))}
go(140,'up');interact();for(let i=0;i<500&&x>5.2;i++)go(1,'up');go(68,'up','right');go(310,'up');log()
interact();interact();log();interact()
for(let i=0;i<200 && angle>-3.0;i++)go(1,...(v<5.4?['up','left']:['left']))
log()
go(80,'up');log()
for(let i=0;i<600&&z<-38;i++)go(1,'up')
for(let i=0;i<680&&z<19.2;i++)go(1,...(v<7?['up']:['down']))
log()
go(58,'up','left');log()
for(let i=0;i<360&&x<43.7;i++)go(1,'up')
log()
interact();interact();log()
`)
