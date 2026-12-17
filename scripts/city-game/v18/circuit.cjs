const fs=require('fs'),s=fs.readFileSync("app.js","utf8")
let keys=new Set(),gallery=0,dirty=false,pi=Math.PI,x=44,z=24,v=0,angle=-pi/2,steer=0,bridge=null,window={},addEventListener=()=>{},$=()=>({}),T={MathUtils:{smoothstep:(x,a,b)=>Math.max(0,Math.min(1,(x-a)/(b-a))),clamp:(a,b,c)=>Math.min(c,Math.max(a,b))}},document={body:{classList:{toggle(){}}}},walls=[[40.5,16.75,1.5,.12],[50,16.75,5,.12],[50,11,1,1]]
eval(s.slice(s.indexOf('const grid='),s.indexOf('const newWater='))+s.slice(s.indexOf('let hero,walking'),s.indexOf('import {GLTFLoader}'))+`
hero={position:{set(){}},rotation:{},Idle:{},Walk:{weight:0},mix:{update(){}}}
function go(n,...k){keys.clear();for(const key of k)keys.add(key);while(n--)movePlayer(1/60);keys.clear()}
function log(){console.log(route,...[px,pz,x,z,angle,v].map(a=>a.toFixed(2)))}
go(140,'up');interact();for(let i=0;i<500&&x>5.2;i++)go(1,'up');go(67,'up','right');go(310,'up');log()
function steerTo([a,b],speed=10){let i=0;while(Math.hypot(a-x,b-z)>4 && ++i<3000){let d=Math.atan2(a-x,z-b)-angle;d=Math.atan2(Math.sin(d),Math.cos(d));let err=d-steer*.145;let target=Math.abs(d)>.5?5:speed;go(1,...(v<target?['up']:v>target+1?['down']:[]),...(err>.042?['right']:err<-.042?['left']:[]))}if(i>=3000)throw Error([a,b,x,z,v,angle])}
steerTo([0,-334],14)
for(let k of [0,-5,6,7,-6,-4,-2,-1,-0]){
 let path=districtRoutes[Math.abs(k)].slice()
 if(k<0||Object.is(k,-0))path.reverse()
 for(let p of path){steerTo(p);if(k===6&&p===path[Math.floor(path.length/2)]){interact();interact();go(8,'up');log();interact()}}
 log()
}
steerTo([0,-16],15);steerTo([0,24],7);steerTo([44,24]);interact();interact();log()
if(!walking||Math.hypot(x-44,z-24)>4)throw Error("garage")
`)
