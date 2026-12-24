import * as T from './vendor/three/three.module.min.js';
import {mergeGeometries} from './vendor/three/addons/utils/BufferGeometryUtils.js';

export function exhibit(canvas,id,photo){
 const watch=id==='rolexDayDate', renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true});
 renderer.setSize(Math.min(800,Math.round((canvas.clientWidth||360)*2)),Math.min(800,Math.round((canvas.clientWidth||360)*2)),false);
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(32,1,.1,30),root=new T.Group();
 scene.add(root);
 const tau=Math.PI*2, batches=new Map(), hands=[];
 function surface(draw,w=512){
  const c=document.createElement('canvas');c.width=c.height=w;draw(c.getContext('2d'));
  const texture=new T.CanvasTexture(c);texture.colorSpace=T.SRGBColorSpace;return texture;
 }
 const env=surface(ctx=>{
  ctx.fillStyle='#24212a';ctx.fillRect(0,0,512,512);
  for(const [x,y,w,h,color] of [[0,0,512,140,'#dedcec'],[0,300,512,52,'#957154'],[40,100,66,300,'white'],[116,110,7,300,'white'],[218,120,110,120,'#fff5da'],[370,60,30,340,'white'],[417,200,70,100,'#b3cafa'],[0,410,512,90,'#fff']]){
   ctx.fillStyle=color;ctx.fillRect(x,y,w,h);
  }
 });
 env.mapping=T.EquirectangularReflectionMapping;scene.environment=env;
 const metal=(color,roughness=.19)=>new T.MeshStandardMaterial({color,roughness,metalness:.92,envMapIntensity:1.75});
 const gold=metal(0xffbf55),rim=metal(0xffe6a1,.12);
 const light=new T.DirectionalLight(0xfff5dc,2);light.position.set(-3,4,5);scene.add(light);
 function add(g,m,x=0,y=0,z=0,rz=0){
  g.rotateZ(rz);g.translate(x,y,z);
  if(!batches.has(m))batches.set(m,[]);
  batches.get(m).push(g.index?g.toNonIndexed():g);
 }
 const hoop=(r,t,z,m)=>add(new T.TorusGeometry(r,t,12,80),m,0,0,z);
 const disk=(r,h,z,m)=>add(new T.CylinderGeometry(r,r,h,80).rotateX(Math.PI/2),m,0,0,z);
 function band(r,h,t,y){
  const profile=[[0,0],[.15,-.06],[.85,-.06],[1,0],[1,1],[.85,1.06],[.15,1.06],[0,1],[0,0]];
  add(new T.LatheGeometry(profile.map(([u,v])=>new T.Vector2(r+u*t,(v-.5)*h)),80),gold,0,y,0);
 }
 function face(radius,z){
  const map=surface(c=>{
   // The inventory photos have different aspect ratios and foreshortening.
   if(!watch){
    c.drawImage(photo,109*photo.naturalWidth/260,17*photo.naturalHeight/173,93*photo.naturalWidth/260,97*photo.naturalHeight/173,0,0,512,512);
    return;
   }
   c.translate(256,256);
   const bg=c.createRadialGradient(-72,-136,12,0,0,300);bg.addColorStop(0,'#1c633a');bg.addColorStop(1,'#011e11');c.fillStyle=bg;c.fillRect(-256,-256,512,512);
   for(let j=0;j<360;j++){c.rotate(tau/360);c.fillStyle='#ffecb110';c.fillRect(0,0,1,256);}
   c.fillStyle='#ffe4a0';c.textAlign='center';
   for(let j=0;j<60;j++){c.rotate(tau/60);let big=j%5===0;if(j!==14&&j!==59)c.fillRect(big?-6:-1,-244,big?12:2,big?40:10);}
   for(const [label,font,y] of [['♛',39,-136],['ROLEX',28,-100],['DAY-DATE',15,-79],['SUPERLATIVE CHRONOMETER',11,110]]){
    c.font='bold '+font+'px Georgia';c.fillText(label,0,y);
   }
   const now=new Date();
   c.fillStyle='#fffbea';c.fillRect(-83,-225,166,32);c.fillRect(149,-21,68,42);
   c.fillStyle='#111';c.font='bold 20px Arial';c.fillText(now.toLocaleDateString('en-US',{weekday:'long'}).toUpperCase(),0,-202);
   c.font='bold 32px Georgia';c.fillText(now.getDate(),183,11);
  });
  add(new T.CircleGeometry(radius,80),new T.MeshBasicMaterial({map}),0,0,z);
 }
 if(watch){
  for(const side of [-1,1])for(let i=0;i<13;i++){
   let a=side*(.56+i*.20);
   for(const k of [-1,0,1])add(new T.BoxGeometry(k?.26:.39,.22,.15).rotateX(-a),k?gold:rim,k*.334,1.18*Math.sin(a),1.18*Math.cos(a)-1.04);
  }
  for(const side of [-1,1])for(const x of [-.51,.51])add(new T.BoxGeometry(.12,.43,.21),gold,x,side*.7,.1);
  for(let n=0;n<96;n++)add(new T.BoxGeometry(.022,.11,.041),rim,.802*Math.sin(n*tau/96),.802*Math.cos(n*tau/96),.37,-n*tau/96);
  disk(.88,.31,.16,gold);hoop(.83,.062,.32,rim);hoop(.75,.032,.32,gold);face(.73,.33);
  for(let j=0;j<7;j++)add(new T.CylinderGeometry(.104,.104,.019,20).rotateZ(Math.PI/2),j%2?gold:rim,.88+j*.02,0,.17);
  [.39,.56,.63].forEach((len,i)=>{
   const hand=new T.Mesh(new T.BoxGeometry([.053,.034,.012][i],len+.1,.014).translate(0,len/2-.05,0),i===2?new T.MeshBasicMaterial({color:0xff6341}):rim);
   hand.position.z=.36+i*.019;root.add(hand);hands.push(hand);
  });
  disk(.052,.04,.418,gold);
 }else{
  band(.73,.62,.22,0);
  for(const y of [-.29,.29])add(new T.TorusGeometry(.92,.044,10,72).rotateX(Math.PI/2),rim,0,y);
  disk(.69,.38,.82,gold);hoop(.665,.044,1.04,rim);
 face(.64,1.061);
 }
 for(const [m,parts] of batches)root.add(new T.Mesh(mergeGeometries(parts),m));
 root.rotation.set(watch?.36:.36,watch?-.34:.49,watch?-.22:-.23);
 camera.position.z=watch?5.9:5.25;
 function draw(){
  const time=new Date(),s=time.getSeconds(),min=time.getMinutes()+s/60;
  hands.forEach((h,i)=>h.rotation.z=-tau*[(time.getHours()+min/60)/12,min/60,s/60][i]);
  renderer.render(scene,camera);
 }
 let frame,drag;
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=e;};
 canvas.onlostpointercapture=()=>drag=null;
 canvas.onpointermove=e=>{
  if(!drag||drag.pointerId!==e.pointerId)return;
  root.rotation.y+=(e.clientX-drag.clientX)*.013;root.rotation.x+=(e.clientY-drag.clientY)*.013;drag=e;
  if(!frame)frame=requestAnimationFrame(()=>{frame=0;draw();});
 };
 draw();
 const timer=watch?setInterval(()=>{if(!document.hidden)draw();},1000):null;
 return {zoom(delta){camera.position.z=T.MathUtils.clamp(camera.position.z+delta,3.3,8);draw();},
 dispose(){clearInterval(timer);cancelAnimationFrame(frame);root.children.forEach(o=>{o.geometry.dispose();o.material.map?.dispose();o.material.dispose();});env.dispose();renderer.dispose();renderer.forceContextLoss();}};
}
