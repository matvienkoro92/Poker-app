import fs from 'node:fs';import * as T from 'three';import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
const b=fs.readFileSync('Monkey.glb'),l=b.readUInt32LE(12),doc=JSON.parse(b.slice(20,20+l))
console.log(doc.materials.map(m=>m.name).join(' '))
doc.materials=doc.materials.map(()=>({}));doc.buffers[0].uri="data:application/octet-stream;base64,"+b.slice(l+28).toString('base64')
globalThis.ProgressEvent=class{}
const g=await new GLTFLoader().parseAsync(JSON.stringify(doc),'')
const n=g.scene,mix=new T.AnimationMixer(n),walk=mix.clipAction(g.animations[0]).play()
let bone=s=>n.getObjectByName(s),pt=s=>bone(s).getWorldPosition(new T.Vector3())
const tau=2*Math.PI,X=new T.Vector3(1,0,0),rot=(b,v)=>b.quaternion.setFromAxisAngle(X,v)
const tracks=[]
for(const run of [0,1,2]){
 const frames={},stride=run===2?2.86:run?2.62:1.26,stance=run===2?.231:run?.252:.50
 let err=0
 for(let j=0;j<=48;j++){
 const phase=(j%48)/48
 mix.setTime(phase*1.12)
 const push=(b,kind='quaternion')=>(frames[b.name+'.'+kind]??=[]).push(...b[kind].toArray().map(x=>+x.toFixed(5)))
 const pelvis=bone('pelvis')
 pelvis.position.y+=(run?.765-.019*Math.cos(tau*2*(phase-.123))+.036*Math.max(0,-Math.cos(tau*2*(phase-.123)))**2:.77+.056*Math.sin(tau*phase)**2)-pt("thigh_l").y;pelvis.position.x*=.57
 if(run){
  const swing=Math.cos(tau*(phase+.047))
  bone('spine_01').rotation.set(.074,.071*swing,.032*Math.sin(tau*phase))
  bone('neck_01').rotation.set(-.068,-.065*swing,0)
 }
 push(pelvis,'position')
 for(const s of ['l','r']){
  const b=name=>bone(name+'_'+s),p=name=>pt(name+'_'+s)
  const u=(phase+(s==='l'?0:.5))%1,f=(u-stance)/(1-stance),lift=Math.max(0,Math.sin(Math.PI*f))
  const thigh=b('thigh'),calf=b('calf'),foot=b('foot')
  const z=u<stance?stride*(stance*.5-u):stride*(-stance/2+stance*f-.61*Math.sin(tau*f)/tau)
  const y=.083+(run===2?.312:run?.235:.098)*lift**2*(1+.66*Math.cos(Math.PI*f))
  let a=-.48,c=.83
  function solve(A,B){
   rot(thigh,A);rot(calf,B)
   {
    const sign=s==='l'?1:-1
    for(const [joint,end,target] of [[thigh,'calf',run?.109:.138],[calf,'foot',run?.079:.118]]){
     const root=joint.getWorldPosition(new T.Vector3()),off=p(end).sub(root)
     const d=sign*target-root.x
     const dest=new T.Vector3(d,Math.sign(off.y)*Math.sqrt(Math.max(.001,off.lengthSq()-off.z**2-d*d)),off.z)
     const axis=joint.parent.worldToLocal(root.add(dest)).sub(joint.position).normalize()
     const initial=b(end).position.clone().multiply(joint.scale).normalize().applyQuaternion(joint.quaternion)
     joint.quaternion.premultiply(new T.Quaternion().setFromUnitVectors(initial,axis))
    }
   }
   return p('foot')
  }
  for(let k=0;k<14;k++){
   const h=solve(a,c),da=solve(a+.0001,c).sub(h).multiplyScalar(1e4),dc=solve(a,c+.0001).sub(h).multiplyScalar(1e4)
   const det=da.y*dc.z-da.z*dc.y;if(c<=.051&&k>3){a+=Math.atan2(h.z-pt("thigh_"+s).z,pt("thigh_"+s).y-h.y)-Math.atan2(z-pt("thigh_"+s).z,pt("thigh_"+s).y-y);break}
   const dy=y-h.y,dz=z-h.z
   a+=T.MathUtils.clamp((dy*dc.z-dz*dc.y)/det,-.32,.32)
   c=T.MathUtils.clamp(c+(dz*da.y-dy*da.z)/det,.05,2.38)
  }
  const pos=solve(a,c)
  if(u<stance)err=Math.max(err,Math.abs(z-pos.z))
  let lo=-2,hi=2
  for(let k=0;k<14;k++){
   const q=(lo+hi)/2;rot(foot,q)
   if(p('ball').y>pos.y-.048-lift*(run?.076:.028))lo=q;else hi=q
  }
  push(thigh);push(calf);push(foot)
  const swing=Math.cos(tau*(u-(run?-.047:-.025)))
  b('upperarm').rotation.set((run?.64:.29)*swing+(run?.39:.13),0,s==='l'?-.19:.19)
  b('lowerarm').rotation.set(run?-1.38:-.31,s==='l'?-.25:.25,0)
  if(run){
   const sign=s==='l'?1:-1
   const aim=(parent,end,dir)=>{
    const joint=b(parent),tip=b(end)
    const target=joint.parent.worldToLocal(joint.getWorldPosition(new T.Vector3()).add(dir)).sub(joint.position).normalize()
    joint.quaternion.setFromUnitVectors(tip.position.clone().multiply(joint.scale).normalize(),target)
   }
   const a=.54+(run===2?.62:.46)*swing
   aim('upperarm','lowerarm',new T.Vector3(sign*.155,-Math.cos(a),-Math.sin(a)))
   const q=.012-.435*swing
   aim('lowerarm','hand',new T.Vector3(-sign*(.095+.055*(1-swing)),Math.sin(q),Math.cos(q)))
   b('hand').rotation.set(-.06,sign*.15,sign*.09)
   push(b('hand'))
   for(const digit of ['index','middle','ring','pinky'])for(const j of [1,2,3]){
    const ph=b(digit+'_0'+j)
    if(ph){ph.quaternion.setFromAxisAngle(new T.Vector3(.24,-sign*.69,-sign*.68).normalize(),[0,.91,1.18,.74][j]);push(ph)}
   }
  }
  push(b('upperarm'));push(b('lowerarm'))
 }
 if(!run)bone('spine_01').rotation.set(run?.26:.11,.144*Math.cos(tau*phase),.025*Math.sin(tau*phase))
 if(!run)bone('neck_01').rotation.set(run?-.17:-.05,-.105*Math.cos(tau*phase),0)
 push(bone('spine_01'));push(bone('neck_01'))
 }
 console.log(run?'run':'walk',err)
 tracks.push(frames)
}
fs.writeFileSync('gaits44.json',JSON.stringify(tracks))
