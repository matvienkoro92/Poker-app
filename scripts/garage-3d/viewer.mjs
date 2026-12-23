import {clubEdition} from './club-edition.mjs'
import {weeklyVehicle,prepareWeeklyVehicle,prizeVehicle} from './prize-vehicles.mjs';
import {prepareMicroTransport,createMicroTransport} from './micro-transport-asset.mjs';
import {prepareBicycle,createBicycle} from './bicycle-asset.mjs';
import {prepareImportedCar,createImportedCar,applyBodyLacquer} from './imported-car-asset.mjs';
export {weeklyVehicle};
window.pokerPrepareGarageVehicle=look=>weeklyVehicle(look)?prepareWeeklyVehicle(look):window.PokerGarage.adminTransport(look?.transport)?prepareImportedCar(look.transport):look?.transport==='bicycle'?prepareBicycle():['scooter','hoverboard'].includes(look?.transport)?prepareMicroTransport(look.transport):Promise.resolve();
import {createRenderScheduler} from '../shared/render-scheduler.mjs';
import {disposeSceneResources} from './scene-resources.mjs';
import {windshieldForwardOffset} from './windshield-fit.mjs';
import {chassisShape,chassisWidth} from './chassis-shape.mjs';
import {formulaCockpit} from './formula-cockpit.mjs';
import {createSculptedCharacter as createCharacterStudy} from './character-sculpted-view.mjs';
window.pokerCreateReferenceCharacter3D=createCharacterStudy;
import './character.mjs';
import {sportBrakes,paintBrakePreview} from './sport-brakes.mjs';
window.pokerPaintBrakePreview=paintBrakePreview;
import {formulaTyre} from './formula-tyre.mjs';
import {formulaBodyTransition} from './formula-body-transition.mjs';
import {formulaFrontWing} from './formula-front-wing.mjs';
import {rearWing,boundsInFrame} from './rear-wing.mjs';
import {pedalAssembly} from './pedals.mjs';
import {sportSeat,paintSeatPreview} from './sport-seat.mjs';
window.pokerPaintSeatPreview=paintSeatPreview;
import * as T from '../../vendor/three/three.module.min.js';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
// Additional prize vehicles use the garage's +X forward axis and spinning wheel groups.
function rewardBody(scene,id,T){
 const car=new T.Group();scene.add(car)
 const bike=id>=12&&id<=14,formula=id===16,limo=id===11
 const paint=mat([0xa61713,0x1745af,0x24252a,0xf5ebd2,0x96bf95,0x801122,0xff5609,0xeee2cb,0x07503a][id-8])
 function mat(color,metalness=.5,roughness=.26){return new T.MeshStandardMaterial({color,metalness,roughness})}
 const tyre=mat(0x151518,.02,.78),dark=mat(0x24242b),glass=mat(0x12212c,.22,.13),metal=mat(formula?0xe9b554:0xcad3dc,.82),seat=mat(id===15?0x822a1c:id===12?0x954926:0x211d20,.05,.6)
 const lamp=mat(0xf7eed4),red=mat(0xab1611);lamp.emissive.setHex(0x655638)
 function mesh(parent,g,m,x,y,z){const obj=new T.Mesh(g,m);obj.position.set(x,y,z);parent.add(obj);return obj}
 function box(m,x,y,z,a,b,c){return mesh(car,new T.BoxGeometry(a,b,c),m,x,y,z)}
 function oval(m,x,y,z,a,b,c){const o=mesh(car,new T.SphereGeometry(1,28,16),m,x,y,z);o.scale.set(a,b,c);return o}
 function rod(m,x,y,z,u,v,w,r){const d=new T.Vector3(u-x,v-y,w-z),o=mesh(car,new T.CylinderGeometry(r,r,d.length(),12),m,(u+x)/2,(y+v)/2,(z+w)/2);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return o}
 const radius=bike?(id===12?.345:.455):formula?.55:.49,axle=bike?1.04:limo?2.45:1.93
 for(const x of [-axle,axle])for(const z of bike?[0]:[-1.07,1.07]){
  const wheel=new T.Group();car.add(wheel);wheel.position.set(x,radius,z);wheel.userData.groundWheel=true
  const w=bike?.23:formula?.68:.39
  function disk(m,r,h,off){const part=mesh(wheel,new T.CylinderGeometry(r,r,h,40),m,0,0,off);part.rotation.x=Math.PI/2}
  disk(tyre,radius,w,0);disk(dark,radius*.76,w+.012,0);disk(metal,radius*.21,w+.055,0)
  for(const sign of [-1,1]){
   mesh(wheel,new T.TorusGeometry(radius*.71,.022,6,40),metal,0,0,sign*(w/2+.01))
   for(let j=0;j<7;j++)mesh(wheel,new T.BoxGeometry(radius*1.41,.03,.025),metal,0,0,sign*(w/2+.012)).rotation.z=j*Math.PI/7
  }
 }
 if(bike){
  const m=id===12,s=id===14
 if(s){
  // Ring sections form an angular fairing, a tapered tail and a separate smoked screen.
  function shell(m,sections){
   const g=new T.SphereGeometry(1,12,sections.length-1),p=g.attributes.position
   for(let j=0;j<sections.length;j++){
    const [x,y,h,w]=sections[j]
    for(let i=0;i<=12;i++){const a=i*Math.PI/6;p.setXYZ(j*13+i,x,y+h*Math.cos(a),w*Math.sin(a))}
   }
   g.computeVertexNormals();m.side=2;return mesh(car,g,m,0,0,0)
  }
  shell(paint,[[-1.42,1.31,0,0],[-1.1,1.23,.085,.15],[-.65,1.05,.105,.23],[-.17,.92,.16,.27],[.22,.85,0,0]])
  shell(seat,[[-1.22,1.31,0,0],[-.93,1.28,.05,.16],[-.6,1.15,.068,.2],[-.24,1.12,.055,.22],[.04,1.14,0,0]])
  shell(paint,[[-.38,1.14,0,0],[-.03,1.22,.21,.33],[.27,1.22,.24,.34],[.5,1.13,.14,.25],[.64,1.14,0,0]])
  shell(paint,[[-.53,.39,0,0],[-.17,.48,.21,.34],[.22,.77,.49,.38],[.52,.94,.39,.33],[.84,1.23,.18,.32],[1.3,1.11,0,0]])
  shell(glass,[[.34,1.62,0,0],[.55,1.49,.082,.23],[.88,1.32,.08,.23],[1.19,1.16,0,0]])
  shell(paint,[[.62,.78,0,0],[.86,.94,.045,.18],[1.14,.962,.042,.17],[1.48,.81,0,0]])
  for(const k of [-1,1]){
   rod(metal,1.04,.45,k*.15,.54,1.4,k*.15,.041)
   rod(dark,-1.04,.45,k*.16,-.1,.64,k*.16,.071)
   rod(dark,.38,1.44,k*.18,.18,1.38,k*.45,.036)
   rod(metal,-1.23,.85,k*.23,-.27,.41,k*.34,.078)
   rod(dark,-1.18,.83,k*.23,-.59,.56,k*.31,.09)
   rod(lamp,1.22,1.15,k*.07,.87,1.29,k*.31,.027)
   for(let n=0;n<3;n++)rod(dark,-.12+n*.096,.65,k*.356,.14+n*.096,.99,k*.356,.022)
   rod(dark,-.55,1.02,k*.21,-.19,.55,k*.315,.04)
   oval(dark,-.22,.7,k*.235,.225,.22,.076)
  }
  oval(red,-1.32,1.29,0,.06,.035,.15)
 }else{
  oval(paint,-.72,.8,0,.62,.31,.32);oval(seat,-.52,1.14,0,.54,.11,.29)
  box(dark,-.1,.42,0,1.72,.12,.43)
  if(!m){oval(paint,.07,1.14,0,.53,.27,.32);oval(dark,0,.72,0,.46,.37,.31)}
  oval(paint,.73,1.23,0,m?.16:s?.41:.17,m?.59:.26,.31).rotation.z=.28
  oval(lamp,m?.86:s?1.09:.9,m?1.61:1.27,0,.11,.115,.16)
  if(s)oval(glass,.65,1.45,0,.3,.16,.25).rotation.z=-.43
  rod(metal,.55,1.49,-.47,.55,1.49,.47,.04)
  for(const k of [-1,1]){
   rod(metal,1.04,radius,k*.155,.54,1.52,k*.155,.045)
   rod(dark,-1.04,radius,k*.155,-.1,.55,k*.155,.057)
   rod(metal,.58,1.48,k*.31,.53,1.73,k*.48,.016)
   oval(dark,.53,1.74,k*.48,.1,.06,.045)
   if(!m){rod(metal,-1.25,.56,k*.34,.28,.46,k*.34,.075);for(let n=0;n<6;n++)box(metal,.02,.61+n*.057,k*.31,.42,.019,.04)}
   if(s)oval(paint,.36,.78,k*.3,.4,.45,.075).rotation.z=-.48
  }
  oval(red,-1.29,.89,0,.05,.07,.15)
 }
 }else if(formula){
  box(dark,0,.29,0,5.9,.13,1.88);oval(paint,.06,.63,0,3.05,.43,.54)
  oval(paint,-1.14,.91,0,1.42,.66,.36);oval(seat,.12,1.05,0,.58,.21,.38)
  for(const k of [-1,1]){
   oval(paint,-.33,.61,k*.61,1.32,.37,.46)
   box(metal,-.32,.65,k*1.06,1.9,.055,.03)
   box(paint,-2.62,1.1,k*1.04,.68,.55,.055)
   rod(dark,-2.64,.35,k*.4,-2.67,1.22,k*.4,.045)
   rod(metal,.82,.97,0,.36,1.35,k*.37,.04);rod(metal,.36,1.35,k*.37,-.43,1.18,k*.37,.04)
  }
  box(metal,2.77,.27,0,.65,.1,2.75);box(metal,-2.65,1.28,0,.61,.09,2.08)
 }else{
  const open=id===15,classic=id===8||open,len=limo?3.5:2.99
  oval(paint,0,.76,0,len,.57,1.24);box(paint,0,.62,0,len*1.74,.56,2.18)
  for(const k of [-1,1]){
   oval(paint,-axle,.91,k*.95,.94,.33,.31);oval(paint,axle,.91,k*.95,.98,.31,.31)
   oval(lamp,len-.34,.89,k*.81,.18,.107,classic?.19:.32)
   oval(red,-len+.3,.89,k*.76,.12,.095,.34)
   rod(metal,-axle+.53,.46,k*1.11,axle-.53,.46,k*1.11,.03)
   if(open){oval(seat,-.73,1.36,k*.46,.21,.39,.33);rod(metal,.64,1.1,k*.92,.29,1.66,k*.8,.026)}
  }
  if(open){oval(seat,-.38,1.24,0,.85,.14,.84);for(const k of [-1,1]){rod(metal,.35,1.19,k*.79,.42,1.32,k*1.17,.033);oval(metal,.42,1.32,k*1.17,.1,.064,.057);rod(metal,-2.36,.81,k*1.185,2.38,.81,k*1.185,.018);rod(metal,-.91,1.02,k*1.106,-.67,1.02,k*1.106,.037);oval(lamp,2.64,.95,k*.898,.147,.152,.172);rod(metal,2.87,.5,k*.91,3.01,.5,0,.045)}box(glass,.48,1.42,0,.045,.58,1.63).rotation.z=.54;rod(metal,.31,1.66,-.83,.31,1.66,.83,.03)}
  else{oval(glass,-.39,1.13,0,limo?2.45:1.62,limo?.84:.68,1.04);oval(paint,-.48,limo?1.89:1.72,0,limo?1.92:1,.12,.83)}
  oval(dark,len-.09,.67,0,.12,.18,.61)
  if(id===9||id===10){box(dark,-2.49,1.33,0,.38,.07,2.36);for(const k of [-1,1])box(metal,-2.46,1.14,k*.67,.13,.43,.04)}
 }
 return {car,update(){},measureClearance(){return 0}}
}
function tunedModel(scene,look,options,original,T){
 const id=(!look.transport||look.transport==='kart')?look.villaKit?.vehicle:null
 if([16,14,7].includes(id))return clubEdition(scene,id,id===16?5:window.PokerGarage.roadSetup?.(look,look.roadLevel||0)?.stage||0,T)
 const model=id>=8&&id<=16?rewardBody(scene,id,T):original(scene,look,options)
 const stage=id===16?5:window.PokerGarage.roadSetup?.(look,look.roadLevel||0)?.stage||0
 if(!stage||!model.car)return model
 // Imported meshes already have individual paint, chrome and tyre materials.
 // The generic road kit tints every metal surface on models without wheel nodes
 // and cloning these materials also drops the atlas paint shader.
 if(weeklyVehicle(look)||window.PokerGarage.adminTransport(look.transport)){
  model.car.userData.roadStage=stage
  return model
 }
 const gold=0xf5bd61,ice=0x9beaff,color=stage===5?gold:stage>=3?ice:0xced8e2
 const wheels=[],surfaces=[]
 model.car.traverse(o=>{if(o.userData.groundWheel)wheels.push(o);if(o.isMesh&&o.material)surfaces.push(o)})
 const cloned=new Map()
 function finish(m){
  if(!m?.isMeshStandardMaterial||m.transparent)return m
  if(cloned.has(m))return cloned.get(m)
  if(Object.keys(m.userData||{}).length)return m;const a=m.clone();cloned.set(m,a)
  a.roughness=Math.max(.12,m.roughness*(1-.09*stage))
  if(stage>=2&&a.metalness>.38)a.metalness=Math.min(.94,a.metalness+.13)
  if(stage>=3&&a.emissive.getHex())a.emissiveIntensity*=1.6
  if(!wheels.length&&a.color&&a.metalness>.25)a.color.lerp(new T.Color(color),stage===5?.5:.08*stage)
  if(!wheels.length&&stage>=4&&a.metalness>.25)a.emissive.setHex(color).multiplyScalar(.12)
  return a
 }
 for(const o of surfaces)o.material=Array.isArray(o.material)?o.material.map(finish):finish(o.material)
 for(const w of wheels){
  const b=new T.Box3()
  for(const part of w.children)if(part.geometry){part.updateMatrix();part.geometry.computeBoundingBox();b.union(part.geometry.boundingBox.clone().applyMatrix4(part.matrix))}
  if(b.isEmpty())continue
  const r=(b.max.y-b.min.y)/2
  if(r<=0||r>2)continue
  for(const sign of (id>=12&&id<=14?[-1,1]:[Math.sign(w.position.z)||1])){
   const z=(sign>0?b.max.z:b.min.z)+sign*.005
   const metal=new T.MeshStandardMaterial({color,metalness:.67,roughness:.22,emissive:color,emissiveIntensity:stage>=4?.44:.09})
   const ring=new T.Mesh(new T.TorusGeometry(r*.71,r*.035,6,40),metal)
   ring.position.z=z;w.add(ring)
   if(stage>=2)for(let i=0;i<5;i++){
    const bar=new T.Mesh(new T.BoxGeometry(r*1.41,r*.053,r*.02),metal)
    bar.rotation.z=i*Math.PI/5;bar.position.z=z;w.add(bar)
   }
   if(stage>=3){const hub=new T.Mesh(new T.CylinderGeometry(r*.17,r*.17,r*.05,20),metal);hub.rotation.x=Math.PI/2;hub.position.z=z+sign*r*.025;w.add(hub)}
   if(stage>=4){const edge=new T.Mesh(new T.TorusGeometry(r*.84,r*.016,5,40),metal);edge.position.z=z;w.add(edge)}
  }
 }
 // Distinct trim packages follow the wheelbase, including long and six-wheel chassis.
 if(wheels.length>=4&&id!==1){
  const front=Math.max(...wheels.map(w=>w.position.x)),rear=Math.min(...wheels.map(w=>w.position.x))
  const track=Math.max(...wheels.map(w=>Math.abs(w.position.z)))
  const y=Math.min(...wheels.map(w=>w.position.y))
  const metallic=new T.MeshStandardMaterial({color,metalness:.68,roughness:.22,emissive:color,emissiveIntensity:stage===5?.18:.04})
  const carbon=new T.MeshStandardMaterial({color:0x15181e,roughness:.34,metalness:.28})
  const led=new T.MeshStandardMaterial({color,emissive:color,emissiveIntensity:1.75})
  const start=Math.max(...wheels.filter(w=>w.position.x<front-.1).map(w=>w.position.x))+y*1.14,end=front-y*1.14
  if(end>start&&Number.isFinite(start))for(const side of [-1,1]){
   const z=side*(track+.115)
   function part(mat,x,h,d,l,b,w){const o=new T.Mesh(new T.BoxGeometry(l,b,w),mat);o.position.set(x,h,d);model.car.add(o);return o}
   if(stage>=2)part(carbon,(start+end)/2,y*.64,z,end-start,.14,.245)
   if(stage>=3)part(metallic,(start+end)/2,y*.76,z+side*.121,end-start,.043,.028)
   if(stage>=4)part(led,(start+end)/2,y*.52,z+side*.087,end-start,.021,.036)
   if(stage===5)for(const x of [start,end])part(metallic,x,y*.79,z,.085,.29,.26).rotation.z=x===start?-.38:.38
  }
 }
 model.car.userData.roadStage=stage
 return model
}

export function makeModel(scene,look,options={}){return tunedModel(scene,look,options,baseModel,T)}
function baseModel(scene,look,options={}){
 if(weeklyVehicle(look))return prizeVehicle(scene,look);
 if(['scooter','hoverboard'].includes(look.transport))return createMicroTransport(scene,look);
 if(look.transport==='bicycle')return createBicycle(scene,look);
 if(window.PokerGarage.adminTransport(look.transport))return createImportedCar(scene,look);
 const G=window.PokerGarage,car=new T.Group();scene.add(car);car.scale.set(1.24,.86,.95);
 const material=(color,metalness,roughness)=>new T.MeshPhysicalMaterial({color,metalness,roughness,clearcoat:metalness>.3?.65:.12,clearcoatRoughness:.12});
 const paint=material(G.item('paint',look.paint).color,.64,.19),felt=material(G.item('paint',look.paint).color,0,.93),gold=material('#e5aa28',1,.135),rubber=material('#171a1e',.04,.76),rim=material(G.wheelPaintColor(look),.86,.25),black=material('#0d1417',.35,.3),leather=material('#060809',.12,.36),light=material(G.item('light',look.light).color,.45,.2),fanMetal=material('#123e47',.86,.22);
 // Clear lacquer over a tinted metallic base.
 applyBodyLacquer(paint);
 light.emissive.copy(light.color);light.emissiveIntensity=2.0;
 function mesh(geometry,mat,x=0,y=0,z=0,parent=car){if(options.prepareGeometry){const next=options.prepareGeometry(geometry);if(next!==geometry){geometry.dispose();geometry=next;}}const o=new T.Mesh(geometry,mat);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o;}
 const box=(w,h,d,m,x,y,z)=>mesh(new T.BoxGeometry(w,h,d),m,x,y,z);
 function cylinder(r,h,m,x,y,z,axis='y'){const o=mesh(new T.CylinderGeometry(r,r,h,64),m,x,y,z);if(axis==='z')o.rotation.x=Math.PI/2;if(axis==='x')o.rotation.z=Math.PI/2;return o;}
 function torus(r,t,m,x,y,z,axis='z'){const o=mesh(new T.TorusGeometry(r,t,12,80),m,x,y,z);if(axis==='y')o.rotation.x=Math.PI/2;if(axis==='x')o.rotation.y=Math.PI/2;return o;}
 function outline(w,d,r,Path=T.Shape){const s=new Path(),x=-w/2,z=-d/2;r=Math.min(r,d/2-.001);s.moveTo(x+r,z);s.lineTo(x+w-r,z);s.quadraticCurveTo(x+w,z,x+w,z+r);s.lineTo(x+w,z+d-r);s.quadraticCurveTo(x+w,z+d,x+w-r,z+d);s.lineTo(x+r,z+d);s.quadraticCurveTo(x,z+d,x,z+d-r);s.lineTo(x,z+r);s.quadraticCurveTo(x,z,x+r,z);return s;}
 function shell(w,d,h,r,m,y,inner=null,bevel=.025){const s=outline(w,d,r);if(inner){const p=outline(inner[0],inner[1],inner[2],T.Path);const shifted=new T.Path(p.getPoints(40).map(v=>new T.Vector2(v.x+(inner[3]||0),v.y)));s.holes.push(shifted);}const o=mesh(new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:bevel>0,bevelSize:bevel,bevelThickness:bevel,bevelSegments:4,curveSegments:40}),m,0,y,0);o.rotation.x=-Math.PI/2;return o;}
 const stockNoseParts=[],bodyStart=car.children.length;
 const cockpit=[3.02,1.51,.65,-.28];
 // The body and rail follow one oval, with a long driving well cut through the felt.
 const bodyOutline=outline(4.96,2.44,1.15).getSpacedPoints(128),bodyV=[],bodyI=[],bodyLayers=[[.60,.94],[.64,.958],[.70,.974],[.79,.988],[.90,.997],[1.02,1],[1.12,.998],[1.19,.993],[1.22,.99]];
 for(const [y,scale] of bodyLayers)for(let n=0;n<128;n++){const p=bodyOutline[n];bodyV.push(p.x*scale,y,-p.y*scale);}
 for(let row=0;row<bodyLayers.length-1;row++)for(let n=0;n<128;n++){const k=row*128+n,next=row*128+(n+1)%128;bodyI.push(k,next,k+128,next,next+128,k+128);}const bodyGeo=new T.BufferGeometry();bodyGeo.setAttribute('position',new T.Float32BufferAttribute(bodyV,3));bodyGeo.setIndex(bodyI);bodyGeo.computeVertexNormals();paint.side=T.DoubleSide;mesh(bodyGeo,paint);
 const classicUndertray=shell(5.03,2.51,.065,1.19,gold,.58,null,.035);
 shell(5.10,2.58,.09,1.22,gold,1.25,cockpit,.035);
 const railCurve=new T.CatmullRomCurve3(outline(4.94,2.42,1.15).getPoints(40).map(v=>new T.Vector3(v.x,1.44,-v.y)),true,'centripetal');mesh(new T.TubeGeometry(railCurve,240,.125,16,true),leather);
 for(const sign of [-1,1]){const points=Array.from({length:21},(_,n)=>{const a=.26+n*.25/20;return new T.Vector3(1.32+1.15*Math.cos(a),1.44,sign*(.06+1.15*Math.sin(a)));});mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points),32,.132,20,false),gold);}
 shell(4.65,2.14,.035,1.03,gold,1.39,cockpit,.015);
 shell(4.52,2.01,.025,.97,felt,1.43,cockpit,.01);
 stockNoseParts.push(...car.children.slice(bodyStart));
 const floor=shell(2.98,1.47,.025,.63,felt,.94);floor.position.x=-.28;
 const vinylMaterial=new T.MeshPhysicalMaterial({transparent:true,alphaTest:.025,depthWrite:false,metalness:.15,roughness:.48,clearcoat:.25,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1});
 const vinylShape=new T.ShapeGeometry(outline(2.90,1.40,.60)),positions=vinylShape.attributes.position,uv=vinylShape.attributes.uv;
 for(let i=0;i<positions.count;i++)uv.setXY(i,(positions.getX(i)+1.45)/2.90,(positions.getY(i)+.70)/1.40);
 const floorVinyl=mesh(vinylShape,vinylMaterial,-.28,1.005,0);floorVinyl.rotation.x=-Math.PI/2;floorVinyl.castShadow=false;
 const sideVinylMaterial=vinylMaterial.clone();const vinylSides=[];
 for(const sign of [-1,1]){const decal=mesh(new T.PlaneGeometry(3.05,.30),sideVinylMaterial,0,1.04,sign*1.329);if(sign<0)decal.rotation.y=Math.PI;decal.castShadow=false;vinylSides.push(decal);}
 function updateVinyl(v){const id=v.vinyl||'none';floorVinyl.visible=id!=='none';const name=G.giftLabel(v,'paint');vinylSides.forEach(o=>o.visible=id!=='none'||!!name);const key=JSON.stringify([id,v.vinylText,name,v.paint]);if(vinylMaterial.userData.id===key)return;
  vinylMaterial.map?.dispose();sideVinylMaterial.map?.dispose();vinylMaterial.map=new T.CanvasTexture(G.vinylCanvas(id,false,v.vinylText));sideVinylMaterial.map=new T.CanvasTexture(G.sideVinylCanvas(v));
  for(const mat of [vinylMaterial,sideVinylMaterial]){mat.map.colorSpace=T.SRGBColorSpace;mat.map.anisotropy=16;const map=mat.map;map.image.addEventListener('vinyl-ready',()=>{map.needsUpdate=true;},{once:true});mat.needsUpdate=true;mat.userData.id=key;}
 }

 const lip=shell(3.13,1.62,.018,.70,gold,1.46,[3.02,1.51,.65,0],.006);lip.position.x=-.28;
 // Upholstery seams inside the well, matching the panels in the garage drawing.
 const well=shell(3.08,1.57,.46,.68,paint,.96,[3.02,1.51,.65,0],.005);well.position.x=-.28;
 for(const x of [-1.0,-.35,.35])for(const z of [-.75,.75])box(.011,.40,.009,black,x,1.20,z);
 // Procedural fine grain changes the material, never the car's silhouette.
 function grain(base,opacity){const c=document.createElement('canvas');c.width=c.height=256;const ctx=c.getContext('2d');ctx.fillStyle=base;ctx.fillRect(0,0,256,256);let seed=17;for(let n=0;n<18000;n++){seed=(seed*1664525+1013904223)>>>0;ctx.fillStyle='rgba(0,0,0,'+opacity+')';ctx.fillRect(seed%256,(seed>>>8)%256,1,1);}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;return t;}
 felt.map=grain('#e8e8e8',.035);felt.bumpMap=grain('#888888',.5);felt.bumpScale=.0015;felt.clearcoat=0;rubber.bumpMap=grain('#888888',.38);rubber.bumpMap.repeat.set(3,1);rubber.bumpScale=.008;leather.bumpMap=grain('#888888',.3);leather.bumpScale=.001;
 function spade(size,m,x,y,z,flip=false,parent=car){const s=new T.Shape();s.moveTo(0,.5);s.bezierCurveTo(-.12,.28,-.48,.12,-.3,-.1);s.bezierCurveTo(-.2,-.23,-.05,-.17,0,-.06);s.bezierCurveTo(.05,-.17,.2,-.23,.3,-.1);s.bezierCurveTo(.48,.12,.12,.28,0,.5);s.moveTo(-.12,-.3);s.lineTo(0,-.06);s.lineTo(.12,-.3);s.closePath();const o=mesh(new T.ExtrudeGeometry(s,{depth:.018,bevelEnabled:true,bevelSize:.012,bevelThickness:.009,bevelSegments:3,curveSegments:24}),m,x,y,z,parent);o.scale.setScalar(size);if(flip)o.rotation.y=Math.PI;return o;}
 // Wide rounded tires, recessed dark wheel faces and metal spade emblems.
 const spokes=[],faces=[],wheelSpecs=[];let wheelStyle=null;
 for(const x of [-1.72,1.72])for(const sign of [-1,1]){
  const z=sign*1.36,out=sign*1.57;const wheelGroup=new T.Group();wheelGroup.position.set(x,.81,z);car.add(wheelGroup);wheelGroup.userData.groundWheel=true;const wheelStart=car.children.length;
  const tire=mesh(new T.LatheGeometry([new T.Vector2(.56,-.19),new T.Vector2(.61,-.245),new T.Vector2(.67,-.25),new T.Vector2(.76,-.19),new T.Vector2(.80,-.10),new T.Vector2(.80,.10),new T.Vector2(.76,.19),new T.Vector2(.67,.25),new T.Vector2(.61,.245),new T.Vector2(.56,.19)],80),rubber,x,.81,z);tire.rotation.x=Math.PI/2;
  for(let n=-2;n<=2;n++)torus(.798-Math.abs(n)*.012,.0035,black,x,.81,z+n*.071);
  // Curved diagonal cuts run across the tread, with fine raised sidewall rings.
  for(let n=0;n<28;n++){const a=n*Math.PI/14;const points=Array.from({length:17},(_,j)=>{const q=j/16,zz=-.205+q*.41,r=.799-.044*Math.pow(Math.abs(zz)/.205,3),aa=a+.13*Math.sin(q*Math.PI);return new T.Vector3(x+Math.sin(aa)*r,.81+Math.cos(aa)*r,z+zz);});mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points),20,.0045,5,false),black);}
  for(const side of [-1,1])for(const radius of [.625,.654,.681])torus(radius,.0035,black,x,.81,z+side*.244);
  const stockTireParts=car.children.slice(wheelStart);
  // Open rim: brake rotor and caliper remain visible through the spokes.
  torus(.548,.023,rim,x,.81,out+sign*.035);torus(.505,.016,rim,x,.81,out+sign*.043);
  cylinder(.14,.045,black,x,.81,out+sign*.045,'z');torus(.14,.012,rim,x,.81,out+sign*.069);
  // Complete inner barrel and hub, visible from across the cockpit.
  const barrelMaterial=material('#39434a',.78,.28);barrelMaterial.side=T.DoubleSide;
  const barrel=mesh(new T.CylinderGeometry(.544,.544,.44,64,1,true),barrelMaterial,x,.81,z);barrel.rotation.x=Math.PI/2;
  torus(.548,.025,rim,x,.81,z-sign*.245);torus(.505,.013,rim,x,.81,z-sign*.253);
  cylinder(.16,.10,barrelMaterial,x,.81,z-sign*.22,'z');torus(.16,.012,rim,x,.81,z-sign*.275);
  cylinder(.075,.13,black,x,.81,z-sign*.28,'z');
  for(let n=0;n<5;n++){const a=n*Math.PI*2/5;cylinder(.018,.024,rim,x+Math.sin(a)*.115,.81+Math.cos(a)*.115,z-sign*.282,'z');}
  const emblem=spade(.20,rim,x,.80,out+sign*.075,sign<0);faces.push(emblem);
  for(const points of G.wheelDesign()){const path=new T.CatmullRomCurve3(points.map(([xx,yy])=>new T.Vector3(x+xx,.81+yy,out+sign*(.04+.025*(1-Math.hypot(xx,yy)/.51)))));spokes.push(mesh(new T.TubeGeometry(path,20,.007,6,false),rim));}
  for(let n=0;n<20;n++){const a=n*Math.PI/10;cylinder(.006,.009,rim,x+Math.sin(a)*.526,.81+Math.cos(a)*.526,out+sign*.06,'z');}
  car.updateMatrixWorld(true);for(const part of car.children.slice(wheelStart))wheelGroup.attach(part);wheelGroup.scale.set(.88/1.24,.88/.86,1/.95);wheelGroup.position.y=.715/.86;const tyres={standard:stockTireParts};for(const id of ['soft','medium','hard','semi','wet']){const g=formulaTyre(id,rubber.bumpMap);g.visible=false;wheelGroup.add(g);tyres[id]=[g];}wheelSpecs.push({wheelGroup,x,out,sign,tyres});
 }
 // Black and gold supports for the side plaques.
 const badgeSupports=[];for(const sign of [-1,1]){badgeSupports.push(box(1.35,.43,.04,gold,.05,.94,sign*1.30));}
 const stockNoseDecor=[];for(const sign of [-1,1]){stockNoseDecor.push(cylinder(.275,.27,black,2.16,.945,sign*.97,'z'),torus(.278,.035,gold,2.16,.945,sign*1.11));}
 for(const x of [-1.72,1.72]){const axle=cylinder(.07,2.8,black,x,.70,0,'z');axle.userData.groundWheel=true;}box(3.6,.08,.8,black,0,.57,0);
 const textures=[];
 function texture(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;textures.push(t);return t;}
 const plaqueTex=texture(768,256,(c,w,h)=>{c.fillStyle='#101b18';c.fillRect(0,0,w,h);c.strokeStyle='#d9b35b';c.lineWidth=7;c.strokeRect(10,10,w-20,h-20);c.fillStyle='#ebc66c';c.textAlign='center';c.font='italic 116px Georgia';c.fillText('Two Aces',w/2,137);c.font='38px Georgia';c.fillText('♠ Poker21 ♠',w/2,209);});
 const plaqueMaterials=[];for(const sign of [-1,1]){const m=new T.MeshPhysicalMaterial({map:plaqueTex,metalness:.55,roughness:.2,clearcoat:1});plaqueMaterials.push(m);const p=mesh(new T.PlaneGeometry(1.28,.40),m,.05,.94,sign*1.326);m.userData.plane=p;if(sign<0)p.rotation.y=Math.PI;}

 const carBadges=[];for(const sign of [-1,1])for(let n=0;n<3;n++){
  const group=new T.Group();group.position.set((n-1)*.82+.05,1.00,sign*1.39);group.userData.side=sign;group.scale.setScalar(1.17);if(sign<0)group.rotation.y=Math.PI;car.add(group);
  // The alpha-cut face defines the badge silhouette; a circular backing showed through shields.
  const back=mesh(new T.BoxGeometry(.1,.1,.025),gold,0,0,0,group);
  const mat=new T.MeshStandardMaterial({transparent:true,alphaTest:.15,metalness:.05,roughness:.75,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});const face=mesh(new T.PlaneGeometry(.65,.65,32,8),mat,0,0,.047,group);face.castShadow=false;face.receiveShadow=false;carBadges.push({group,mat,back,n});
 }
 for(const sign of [-1,1])for(const x of [-.54,.64])for(const y of [.78,1.10]){const rivet=cylinder(.014,.018,gold,x,y,sign*1.35,'z');}
 const deckDecorStart=car.children.length;
 for(const x of [-1.70,-.35,1.48])for(const z of [-1.21,1.21]){const sleeve=cylinder(.128,.13,gold,x,1.44,z,'x');}
 for(const x of [-1.70,-.35,1.48])for(const sign of [-1,1]){torus(.125,.004,black,x+.08,1.44,sign*1.21,'x');torus(.125,.004,black,x-.08,1.44,sign*1.21,'x');}
 // Deep brass cup wells interrupt the padded rail, and eight varied chip stacks sit on felt.
 for(const x of [-1.70,-.35,1.48])for(const z of [-.96,.96]){cylinder(.135,.08,gold,x,1.49,z);cylinder(.108,.082,black,x,1.498,z);torus(.125,.015,gold,x,1.54,z,'y');torus(.111,.006,gold,x,1.535,z,'y');}
 const chipEdges=[],chipTops=[];const chipMats=['#ab2338','#1b684b','#2455a5'].map(c=>material(c,.08,.55)),ivory=material('#eee9d6',.04,.6);
 const chipPartsStart=car.children.length;
 for(const [x,z,n,count] of [[-1.47,.85,0,5],[-1.13,.88,2,4],[.38,.86,0,3],[1.43,-.75,2,4],[1.88,-.56,0,3]])for(let j=0;j<count;j++){cylinder(.104,.033,chipMats[n],x,1.49+j*.037,z);for(let k=0;k<6;k++){const a=k*Math.PI/3,dash=box(.024,.021,.012,ivory.clone(),x+Math.cos(a)*.103,1.49+j*.037,z+Math.sin(a)*.103);dash.rotation.y=Math.PI/2-a;dash.castShadow=false;dash.receiveShadow=false;dash.userData.edgeIndex=k;chipEdges.push(dash);}if(j===count-1){const mat=new T.MeshStandardMaterial({transparent:true,alphaTest:.1,roughness:.65});const top=mesh(new T.PlaneGeometry(.208,.208),mat,x,1.511+j*.037,z);top.rotation.x=-Math.PI/2;top.castShadow=false;top.receiveShadow=false;chipTops.push({mat,n});}}
 const looseChips=car.children.slice(chipPartsStart);
 stockNoseParts.push(...car.children.slice(deckDecorStart));
 // Large, inclined, three-spoke steering wheel with the same prominent spade boss.
 // Cancel the body stretch before orienting the wheel, so its rim remains round.
 const steeringMount=new T.Group();steeringMount.position.set(.47,1.78,0);steeringMount.scale.set(.82/1.24,.82/.86,.82/.95);car.add(steeringMount);
 const steering=new T.Group();steeringMount.add(steering);
 const steeringNormal=new T.Vector3((.47-.96)*1.24,(1.78-1.42)*.86,0).normalize();
 const steeringRight=new T.Vector3(0,0,1),steeringUp=new T.Vector3().crossVectors(steeringNormal,steeringRight).normalize();
 steering.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(steeringRight,steeringUp,steeringNormal));
 const steeringLeather=leather.clone();mesh(new T.TorusGeometry(.53,.060,16,80),steeringLeather,0,0,0,steering);mesh(new T.TorusGeometry(.473,.014,10,64),gold,0,0,-.02,steering);
 for(const a of [Math.PI]){const sp=mesh(new T.BoxGeometry(.09,.39,.045),gold,Math.sin(a)*.26,Math.cos(a)*.26,0,steering);sp.rotation.z=-a;}
 for(const side of [-1,1]){const spoke=mesh(new T.BoxGeometry(.35,.075,.06),gold,side*.265,0,0,steering);mesh(new T.BoxGeometry(.32,.035,.064),black,side*.265,0,.006,steering);}
 const boss=mesh(new T.CylinderGeometry(.195,.195,.075,64),gold,0,0,.035,steering);boss.rotation.x=Math.PI/2;const bossFace=mesh(new T.CircleGeometry(.177,64),new T.MeshStandardMaterial({color:'#040607',metalness:.08,roughness:.4}),0,0,.085,steering);bossFace.receiveShadow=false;spade(.38,gold,0,-.025,.105,false,steering);
 const steeringVariants={classic:new T.Group(),sport:new T.Group(),formula:new T.Group()};for(const o of steering.children.slice())steeringVariants.classic.add(o);Object.values(steeringVariants).forEach(g=>steering.add(g));
 function steeringTube(group,points,r,m){const path=new T.CatmullRomCurve3(points.map(([x,y])=>new T.Vector3(x,y,0)),true);mesh(new T.TubeGeometry(path,72,r,12,true),m,0,0,0,group);}
 steeringTube(steeringVariants.sport,[[-.31,-.40],[.31,-.40],[.50,-.18],[.52,.13],[.32,.44],[0,.52],[-.32,.44],[-.52,.13],[-.50,-.18]],.062,steeringLeather);
 for(const sign of [-1,1]){mesh(new T.BoxGeometry(.35,.065,.045),rim,sign*.27,0,0,steeringVariants.sport);mesh(new T.BoxGeometry(.065,.30,.045),rim,sign*.12,-.22,0,steeringVariants.sport);}
 mesh(new T.TorusGeometry(.50,.018,8,64,.22),light,0,0,.005,steeringVariants.sport);
 steeringTube(steeringVariants.formula,[[-.48,-.26],[-.54,.17],[-.40,.27],[-.27,.14],[.27,.14],[.40,.27],[.54,.17],[.48,-.26],[.32,-.28],[.24,-.12],[-.24,-.12],[-.32,-.28]],.065,steeringLeather);
 mesh(new T.BoxGeometry(.60,.23,.065),black,0,0,0,steeringVariants.formula);for(const sign of [-1,1]){mesh(new T.SphereGeometry(.035,12,8),light,sign*.25,.055,.06,steeringVariants.formula);mesh(new T.BoxGeometry(.08,.29,.025),rim,sign*.37,0,-.07,steeringVariants.formula);}
 for(const id of ['sport','formula']){const hub=mesh(new T.CylinderGeometry(.15,.15,.07,48),rim,0,0,.035,steeringVariants[id]);hub.rotation.x=Math.PI/2;mesh(new T.CircleGeometry(.13,48),black,0,0,.078,steeringVariants[id]);spade(.25,rim,0,-.018,.09,false,steeringVariants[id]);}
 for(const [id,d] of Object.entries(G.steeringDesigns)){
 const g=new T.Group();steering.add(g);steeringVariants[id]=g;
 const m=material(id==='woodHeritage'?d.color:'#14191d',id==='woodHeritage'?.35:.04,id==='woodHeritage'?.24:.82);
 const spokeMetal=material(id==='drift'?'#c5a14f':id==='rallySuede'?'#292e33':'#b8c2c9',.85,.25);
 if(id==='trackYoke'){
  tube([[-.43,.39,0],[-.51,.12,0],[-.47,-.26,0],[0,-.39,0],[.47,-.26,0],[.51,.12,0],[.43,.39,0]],.065,m,g);
  for(const sign of [-1,1]){const handle=mesh(new T.SphereGeometry(1,24,16),m,sign*.46,.15,.01,g);handle.scale.set(.085,.28,.09);mesh(new T.BoxGeometry(.25,.10,.055),spokeMetal,sign*.23,-.07,.015,g);}
  const panel=mesh(new T.BoxGeometry(.45,.28,.085),material('#20282e',.45,.35),0,-.02,.03,g);mesh(new T.BoxGeometry(.20,.085,.012),black,0,.035,.08,g);
  for(const sign of [-1,1])for(const yy of [-.08,.05])mesh(new T.SphereGeometry(.023,12,8),spokeMetal,sign*.15,yy,.085,g);
  continue;
 }

 if(d.shape==='round')mesh(new T.TorusGeometry(.53,.065,16,80),m,0,0,0,g);
 else if(d.shape==='flat')steeringTube(g,[[-.32,-.40],[.32,-.40],[.51,-.12],[.48,.23],[.27,.46],[0,.53],[-.27,.46],[-.48,.23],[-.51,-.12]],.065,m);
 else tube([[-.48,.24,0],[-.52,-.22,0],[0,-.39,0],[.52,-.22,0],[.48,.24,0]],.065,m,g);
 for(let n=0;n<d.spokes;n++){const a=n*Math.PI*2/d.spokes;const sp=mesh(new T.BoxGeometry(.39,.065,.05),spokeMetal,Math.cos(a)*.25,Math.sin(a)*.25,.015,g);sp.rotation.z=a;}
 const hub=mesh(new T.CylinderGeometry(.15,.15,.075,40),black,0,0,.05,g);hub.rotation.x=Math.PI/2;spade(.23,rim,0,-.015,.095,false,g);
 if(id==='rallySuede'||id==='carbonD')mesh(new T.BoxGeometry(.045,.09,.025),material('#ed5555',.1,.6),0,.51,.06,g);
 }
 // Machined hub fasteners, leather grips and a center marker distinguish finished wheels.
 const stitch=material('#b9ab8a',.15,.8),grip=material('#171c20',.02,.85);
 for(const [id,g] of Object.entries(steeringVariants)){
  if(id==='trackYoke')continue;
  const radius=id==='classic'?.53:id==='sport'?.51:.47;
  for(const sign of [-1,1]){
   if(id!=='formula'){const pad=mesh(new T.TorusGeometry(radius,.072,12,30,.64),grip,0,0,.003,g);pad.rotation.z=sign<0?Math.PI-.32:-.32;}
   for(let j=0;j<9;j++){const a=(sign<0?Math.PI:0)-.28+j*.07;mesh(new T.SphereGeometry(.007,6,4),stitch,Math.cos(a)*(radius-.045),Math.sin(a)*(radius-.045),.063,g);}
  }
  const marker=mesh(new T.BoxGeometry(.065,.10,.035),id==='classic'?gold:light,0,id==='formula'?.16:.51,.045,g);
  for(let n=0;n<6;n++){const a=n*Math.PI/3;const bolt=mesh(new T.CylinderGeometry(.012,.012,.012,6),rim,Math.cos(a)*.13,Math.sin(a)*.13,.099,g);bolt.rotation.x=Math.PI/2;}
 }

 // The column shares the wheel axis and meets the underside of its hub.
 const columnBase=new T.Vector3(.96,1.32,0),columnTop=new T.Vector3(.47,1.78,0),columnAxis=columnTop.clone().sub(columnBase),columnCenter=columnBase.clone().add(columnTop).multiplyScalar(.5);
 const column=box(.12,columnAxis.length(),.095,gold,...columnCenter.toArray());column.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),columnAxis.normalize());
 const dashSupport=rounded(.26,.08,.66,.035,black,.96,1.30,0);for(const sign of [-1,1]){rounded(.16,.16,.09,.02,black,.96,1.22,sign*.26);cylinder(.014,.012,gold,.96,1.347,sign*.24);}dashSupport.name='steering-chassis-mount';
 const columnInset=box(.075,column.geometry.parameters.height-.04,.10,black,...columnCenter.toArray());columnInset.quaternion.copy(column.quaternion);
 // Turbine sits directly on the rear deck. Its broad swept blades are solid, not wires.
 const tx=-1.84,ty=1.99,tr=.74;const turbineGroup=new T.Group();turbineGroup.name='garage-turbine-primary';turbineGroup.position.set(tx,ty,0);car.add(turbineGroup);const turbineStart=car.children.length;
 cylinder(tr,.51,gold,tx,ty,0,'z');cylinder(.67,.54,black,tx,ty,0,'z');
 for(const sign of [-1,1]){const z=sign*.29;torus(.72,.055,black,tx,ty,z);torus(.75,.022,gold,tx,ty,z+sign*.03);torus(.665,.012,light,tx,ty,z+sign*.025);
  for(let n=0;n<14;n++){const a=n*Math.PI/7,vertices=[],indices=[];for(let j=0;j<=16;j++){const t=j/16,r=.22+t*.44,angle=a+.55*t;for(const offset of [-.15,.15])vertices.push(tx+Math.sin(angle+offset)*r,ty+Math.cos(angle+offset)*r,z+sign*(.018+Math.sin(t*Math.PI)*.12));}for(let j=0;j<16;j++){const k=j*2;indices.push(k,k+1,k+2,k+1,k+3,k+2);}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));g.setIndex(indices);g.computeVertexNormals();fanMetal.side=T.DoubleSide;mesh(g,fanMetal);const curve=new T.CatmullRomCurve3(Array.from({length:17},(_,j)=>{const t=j/16,r=.22+t*.44,angle=a+.55*t-.15;return new T.Vector3(tx+Math.sin(angle)*r,ty+Math.cos(angle)*r,z+sign*(.025+Math.sin(t*Math.PI)*.12));}));mesh(new T.TubeGeometry(curve,20,.009,6,false),light);}
  cylinder(.215,.07,gold,tx,ty,z+sign*.085,'z');cylinder(.18,.085,black,tx,ty,z+sign*.11,'z');
 }
 for(let n=0;n<12;n++){const a=n*Math.PI/6,vent=box(.045,.15,.20,black,tx+Math.cos(a)*.735,ty+Math.sin(a)*.735,0);vent.rotation.z=a;}
 car.updateMatrixWorld(true);for(const part of car.children.slice(turbineStart))turbineGroup.attach(part);turbineGroup.rotation.set(0,Math.PI/2,0);turbineGroup.scale.set(.96/1.24,.96/.86,.96/.95);
 const secondTurbine=turbineGroup.clone(true);secondTurbine.name='garage-turbine-secondary';car.add(secondTurbine);
 const boostHousing=new T.Group();turbineGroup.add(boostHousing);const boostMetal=material('#829aaa',.92,.24);
 for(const z of [-.24,-.08,.08,.24])mesh(new T.TorusGeometry(.765,.028,10,80),boostMetal,0,0,z,boostHousing);
 for(let n=0;n<8;n++){const a=n*Math.PI/4;const bolt=mesh(new T.CylinderGeometry(.025,.025,.025,6),boostMetal,Math.sin(a)*.73,Math.cos(a)*.73,.35,boostHousing);bolt.rotation.x=Math.PI/2;}

 const exhaustGroups={classic:new T.Group(),dual:new T.Group(),titanium:new T.Group()},exhaustSteel=material('#a9b7c4',.92,.23),titanium=material('#668bb5',.88,.25);Object.values(exhaustGroups).forEach(g=>car.add(g));
 for(const [id,positions] of Object.entries({classic:[0],dual:[-.67,.67],titanium:[-.83,-.57,.57,.83]}))for(const z of positions){const m=id==='titanium'?titanium:exhaustSteel;const pipe=mesh(new T.CylinderGeometry(.105,.105,.50,32),m,-2.42,.76,z,exhaustGroups[id]);pipe.rotation.z=Math.PI/2;const core=mesh(new T.CylinderGeometry(.079,.079,.012,32),black,-2.678,.76,z,exhaustGroups[id]);core.rotation.z=Math.PI/2;const lip=mesh(new T.TorusGeometry(.094,.012,8,32),m,-2.69,.76,z,exhaustGroups[id]);lip.rotation.y=Math.PI/2;}
 // Complete muffler cans, mounting straps and recessed outlet throats.
 for(const [id,g] of Object.entries(exhaustGroups)){
  const centers=id==='classic'?[0]:[-.67,.67];
  for(const z of centers){const can=mesh(new T.CylinderGeometry(.18,.18,.52,40),exhaustSteel,-2.19,.76,z,g);can.rotation.z=Math.PI/2;
   for(const xx of [-2.36,-2.04]){const strap=mesh(new T.TorusGeometry(.184,.016,8,40),black,xx,.76,z,g);strap.rotation.y=Math.PI/2;mesh(new T.BoxGeometry(.07,.19,.07),exhaustSteel,xx,.94,z,g);}
  }
  const positions=id==='classic'?[0]:id==='dual'?[-.67,.67]:[-.83,-.57,.57,.83];
  for(const z of positions){const throat=mesh(new T.CylinderGeometry(.077,.077,.11,32,1,true),material('#151c23',.35,.65),-2.63,.76,z,g);throat.rotation.z=Math.PI/2;
   const collar=mesh(new T.TorusGeometry(.107,.018,10,40),id==='titanium'?titanium:exhaustSteel,-2.57,.76,z,g);collar.rotation.y=Math.PI/2;
   if(id==='titanium')for(const [xx,color]of [[-2.65,'#6575ba'],[-2.61,'#9f746a'],[-2.58,'#c0a474']]){const weld=mesh(new T.TorusGeometry(.106,.008,6,40),material(color,.85,.3),xx,.76,z,g);weld.rotation.y=Math.PI/2;}
  }
 }
 // Brass tubing and braces tie the turbine into the rear chassis.
 for(const sign of [-1,1]){const curve=new T.CatmullRomCurve3([new T.Vector3(-2.16,1.46,sign*.65),new T.Vector3(-1.94,1.66,sign*.69),new T.Vector3(-1.30,1.59,sign*.64),new T.Vector3(-.98,1.47,sign*.70)]);mesh(new T.TubeGeometry(curve,32,.022,8,false),gold);box(.34,.06,.14,gold,-1.84,1.48,sign*.40);}
 for(const sign of [-1,1]){
  const pipe=new T.CatmullRomCurve3([new T.Vector3(-2.45,1.10,sign*.70),new T.Vector3(-2.43,1.36,sign*.72),new T.Vector3(-2.19,1.55,sign*.70),new T.Vector3(-1.90,1.55,sign*.68)]);mesh(new T.TubeGeometry(pipe,40,.075,14,false),black);mesh(new T.TubeGeometry(pipe,40,.019,10,false),gold);
  for(const x of [-2.2,-1.96]){const strut=new T.CatmullRomCurve3([new T.Vector3(x,1.43,sign*.48),new T.Vector3(x,1.63,sign*.60),new T.Vector3(x+.24,1.57,sign*.82)]);mesh(new T.TubeGeometry(strut,24,.017,8,false),gold);}
 }
 // A rounded recessed front fascia, with integrated light strips and gold end bands.
 const fasciaStart=car.children.length;
 const stockHeadlights=[];const fasciaVertices=[],fasciaIndices=[];
 for(let n=0;n<=48;n++){const a=-.92+n*1.84/48;for(const y of [.64,1.23])fasciaVertices.push(2.57-.28*(Math.sin(a)*1.25/1.1)**2,y,Math.sin(a)*1.25);}
 for(let n=0;n<48;n++){const k=n*2;fasciaIndices.push(k,k+2,k+1,k+1,k+2,k+3);}const fasciaGeo=new T.BufferGeometry();fasciaGeo.setAttribute('position',new T.Float32BufferAttribute(fasciaVertices,3));fasciaGeo.setIndex(fasciaIndices);fasciaGeo.computeVertexNormals();const fasciaMat=material('#00453f',.72,.14);fasciaMat.clearcoat=1;fasciaMat.side=T.DoubleSide;mesh(fasciaGeo,fasciaMat);
 for(const y of [.635,1.225]){const points=Array.from({length:65},(_,n)=>{const z=-1.04+n*2.08/64;return new T.Vector3(2.57-.28*(z/1.1)**2,y,z);});mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points),80,.034,12,false),gold);}
 for(const sign of [-1,1]){const z=sign*1.0,x=2.57-.28*(z/1.1)**2;const bandCurve=new T.CatmullRomCurve3([new T.Vector3(x-.04,.635,z),new T.Vector3(x+.05,.78,z),new T.Vector3(x+.065,1.12,z),new T.Vector3(x-.04,1.25,z)]);mesh(new T.TubeGeometry(bandCurve,32,.065,12,false),gold);for(const y of [.91,1.065]){const points=Array.from({length:16},(_,n)=>{const z=sign*(.51+n*.41/15);return new T.Vector3(2.57-.28*(z/1.1)**2+.018,y,z);});stockHeadlights.push(mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points),24,.017,8,false),light));}}
 // Shared card artwork keeps the option cards, garage and model in sync.
 const cardPartsStart=car.children.length;
 const cardMats=[];
 for(let n=0;n<2;n++){
  const group=new T.Group();group.name='hood-playing-card-'+n;
  group.position.set(1.66+n*.08,1.495+n*.014,n?.23:-.23);
  group.rotation.set(-Math.PI/2,0,n?-.18:.18);car.add(group);
  const shape=outline(.54,.76,.035);
  const paperGeo=new T.ExtrudeGeometry(shape,{depth:.004,bevelEnabled:false,curveSegments:10});
  paperGeo.translate(0,0,-.004);
  const paper=mesh(paperGeo,new T.MeshStandardMaterial({color:'#e1d8c4',roughness:.94,metalness:0}),0,0,0,group);
  paper.castShadow=false;paper.receiveShadow=false;
  const map=new T.CanvasTexture(G.cardCanvas(look.cards,n));map.colorSpace=T.SRGBColorSpace;map.anisotropy=16;
  const mat=new T.MeshBasicMaterial({map,transparent:true,alphaTest:.1,toneMapped:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
  mat.userData.style=look.cards;cardMats.push(mat);
  const face=mesh(new T.PlaneGeometry(.54,.76),mat,0,0,.0015,group);
  face.name='printed-card-face-'+n;face.castShadow=false;face.receiveShadow=false;
 }



 const looseCards=car.children.slice(cardPartsStart);
 stockNoseParts.push(...car.children.slice(fasciaStart));
 const numberMat=new T.MeshStandardMaterial({map:new T.CanvasTexture(G.plateCanvas(look)),roughness:.6});
 const numberPlates=[];
 for(const sign of [-1,1]){const plate=mesh(new T.PlaneGeometry(.79,.463),numberMat,sign*2.605,1.01,0);plate.rotation.y=sign*Math.PI/2;numberPlates.push({plate,sign});if(sign>0)stockNoseParts.push(plate);}

 // Finished hardware uses rolled edges, recessed inserts and visible mounting points.
 const mirrorMounts=[];
 const hardware={},kitMetal=material('#7d8c98',.82,.28),kitDark=material('#202a32',.45,.38),mirrorGlass=material('#a7c6d5',.98,.055);
 const carbon=material('#182029',.35,.48);carbon.bumpMap=grain('#888888',.2);carbon.bumpScale=.001;
 function rounded(w,h,d,r,mat,x,y,z,parent){const geo=new T.ExtrudeGeometry(outline(w,h,r),{depth:d,bevelEnabled:true,bevelSize:Math.min(.012,d*.2),bevelThickness:Math.min(.012,d*.2),bevelSegments:3,curveSegments:12});geo.translate(0,0,-d/2);return mesh(geo,mat,x,y,z,parent);}
 function tube(points,r,mat,parent){return mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))),40,r,12,false),mat,0,0,0,parent);}
 function fastener(x,y,z,parent){const bolt=mesh(new T.CylinderGeometry(.014,.014,.014,6),kitMetal,x,y,z,parent);bolt.rotation.x=Math.PI/2;}
 function wing(x,y,width,chord,mat,parent){
  // Cambered airfoil: a broad rounded nose tapers to a fine trailing edge.
  const profile=new T.Shape();profile.moveTo(-chord*.5,0);profile.bezierCurveTo(-chord*.52,.055,-chord*.12,.070,chord*.5,.008);profile.quadraticCurveTo(chord*.05,-.025,-chord*.5,0);
  const geo=new T.ExtrudeGeometry(profile,{depth:width,bevelEnabled:true,bevelSize:.008,bevelThickness:.008,bevelSegments:3,curveSegments:16});geo.translate(0,0,-width/2);const blade=mesh(geo,mat,x,y,0,parent);blade.rotation.z=-.08;return blade;
 }
 for(const kind of ['mirrors','frontBumper','rearBumper','sideSkirts','spoiler']){
  hardware[kind]={};
  for(const style of (kind==='spoiler'?['lip','sport','gt','double']:['club','sport','round','rally','aero'])){
   const group=new T.Group();car.add(group);hardware[kind][style]=group;
   const metal=['sport','aero'].includes(style)?carbon:kitMetal;
   if(kind==='spoiler'){car.remove(group);const assembly=rearWing(style,{paint,carbon,metal:kitMetal});car.add(assembly);hardware.spoiler[style]=assembly;continue;}
   if(kind==='mirrors')for(const sign of [-1,1]){
    const mirror=new T.Group();group.add(mirror);mirrorMounts.push({group:mirror,sign});
    const compact=style==='aero',cy=compact?1.68:style==='round'?1.96:1.86,cz=sign*(compact?1.47:1.53),cx=.77;
    rounded(.18,.08,.15,.035,kitDark,.64,1.46,sign*1.19,mirror);
    tube([[.64,1.47,sign*1.19],[.62,1.62,sign*1.32],[cx,cy-.07,cz]],compact?.023:.029,metal,mirror);
    const ball=mesh(new T.SphereGeometry(.046,16,12),kitDark,cx,cy-.065,cz,mirror);
    if(style==='round'){
     const housing=mesh(new T.SphereGeometry(1,32,20),kitMetal,cx,cy,cz,mirror);housing.scale.set(.065,.15,.15);
     const glass=mesh(new T.CircleGeometry(.13,48),mirrorGlass,cx-.056,cy,cz,mirror);glass.rotation.y=-Math.PI/2;glass.castShadow=false;
     const ring=mesh(new T.TorusGeometry(.136,.009,8,48),kitMetal,cx-.060,cy,cz,mirror);ring.rotation.y=Math.PI/2;
    }else{
     const w=compact?.52:style==='sport'?.43:.38,h=compact?.11:style==='sport'?.26:.22;
     const housing=rounded(w,h,.095,style==='sport'?.018:compact?.045:.075,style==='club'?kitMetal:carbon,cx,cy,cz,mirror);housing.rotation.y=Math.PI/2;
     const glass=mesh(new T.ShapeGeometry(outline(w-.045,h-.035,.05)),mirrorGlass,cx-.061,cy,cz,mirror);glass.rotation.y=-Math.PI/2;glass.castShadow=false;glass.receiveShadow=false;
     // Thin machined rim keeps the glass visibly seated inside its shell.
     const edge=outline(w-.028,h-.018,.055).getPoints(24).map(p=>[cx-.058,cy+p.y,cz+p.x]);edge.push(edge[0]);tube(edge,.006,kitMetal,mirror);
    }
   }else if(kind==='sideSkirts')for(const sign of [-1,1]){
    const skirt=rounded(style==='aero'?2.75:2.30,style==='aero'?.27:style==='sport'?.19:.12,style==='rally'?.48:style==='aero'?.32:style==='sport'?.23:.13,.05,style==='club'||style==='rally'?metal:carbon,0,.59,sign*1.24,group);
    if(style==='rally')for(const x of [-.84,-.42,0,.42,.84]){const tread=rounded(.13,.018,.25,.018,kitDark,x,.67,sign*1.24,group);}
    else tube([[-1.08,.54,sign*1.30],[0,.53,sign*1.32],[1.08,.54,sign*1.30]],.009,light,group);
    for(const x of [-.87,.87]){rounded(.12,.14,.16,.025,kitDark,x,.65,sign*1.20,group);fastener(x,.61,sign*1.33,group);}
    if(style==='sport'){const blade=rounded(.46,.24,.035,.02,carbon,-.96,.69,sign*1.40,group);blade.rotation.z=-.25;}if(style==='aero')for(const x of [-.95,-.40,.25,.95]){const fin=rounded(.24,.12,.025,.025,carbon,x,.57,sign*1.35,group);fin.rotation.z=x>0?.2:-.2;}
   }else{
    const sign=kind==='frontBumper'?1:-1;
    const path=[[sign*2.26,.66,-.92],[sign*2.58,.65,-.70],[sign*2.67,.65,0],[sign*2.58,.65,.70],[sign*2.26,.66,.92]];
    if(style!=='aero')tube(path,style==='sport'?.061:.047,metal,group);
    for(const z of [-.67,.67]){tube([[sign*2.31,.74,z],[sign*2.50,.68,z]],.032,kitDark,group);const sleeve=rounded(.16,.12,.13,.035,kitDark,sign*2.51,.67,z,group);}
    if(style==='aero'){
     const splitter=rounded(.38,.045,1.94,.07,carbon,sign*2.48,.50,0,group);
     for(const z of [-.70,-.27,.27,.70])rounded(.27,.12,.022,.025,kitDark,sign*2.48,.55,z,group);
     tube([[sign*2.40,.52,-.91],[sign*2.64,.52,0],[sign*2.40,.52,.91]],.008,kitMetal,group);
    }
    if(style==='club'||style==='rally'){tube([[sign*2.50,.67,-.59],[sign*2.58,1.08,-.48],[sign*2.61,1.14,.48],[sign*2.50,.67,.59]],.04,kitMetal,group);const skid=rounded(.10,.28,style==='rally'?1.12:.79,.04,metal,sign*2.60,.64,0,group);for(const z of [-.30,-.10,.10,.30]){const hole=mesh(new T.CircleGeometry(.035,16),black,sign*2.66,.64,z,group);hole.rotation.y=sign*Math.PI/2;}}
    if(style==='rally'){
     // Side guards protect the lights while leaving the plate opening clear.
     for(const z of [-.72,.72])tube([[sign*2.53,.65,z-.14],[sign*2.56,.94,z-.14],[sign*2.55,1.04,z],[sign*2.56,.94,z+.14],[sign*2.53,.65,z+.14]],.036,kitMetal,group);
    }
    if(style==='sport')for(const z of [-.67,.67]){const pad=rounded(.20,.13,.14,.045,kitDark,sign*2.56,.66,z,group);}
    if(kind==='rearBumper'&&style==='aero')for(const z of [-.70,-.35,0,.35,.70]){const diffuser=rounded(.27,.15,.025,.025,carbon,-2.46,.48,z,group);diffuser.rotation.z=.12;}
   }
  }
 }

 const lampWhite=material('#b9e4f5',.28,.17);lampWhite.emissive.set('#b9e4f5');lampWhite.emissiveIntensity=1.8;
 const lampWarm=material('#ffdda0',.2,.2);lampWarm.emissive.set('#ffe0a8');lampWarm.emissiveIntensity=1.25;

 // Sculpted lower aprons follow the curved nose and leave the plate and lights clear.
 for(const kind of ['frontBumper','rearBumper'])for(const [id,width,depth]of [['streetLow',2.10,.12],['driftWide',2.30,.16],['trackGT',2.36,.22],['sport',2.24,.18]]){
  const group=new T.Group();if(hardware[kind][id])car.remove(hardware[kind][id]);car.add(group);hardware[kind][id]=group;const sign=kind==='frontBumper'?1:-1;
  const rear=kind==='rearBumper',h=id==='trackGT'?.60:id==='driftWide'?.58:.49,cy=.82;const openings=rear?[[0,id==='trackGT'?1.36:1.08]]:id==='driftWide'?[[0,1.20],[-.94,.32],[.94,.32]]:id==='trackGT'?[[0,1.08],[-.91,.35],[.91,.35]]:[[0,.98],[-.79,.31],[.79,.31]];const holeHeight=id==='driftWide'?.35:id==='trackGT'?.33:.27;
  const shape=outline(width,h,.10);
  for(const [z,w]of openings){const hole=outline(w,holeHeight,.045,T.Path);shape.holes.push(new T.Path(hole.getPoints(24).map(p=>new T.Vector2(p.x+z,p.y))));}
  const geo=new T.ExtrudeGeometry(shape,{depth,bevelEnabled:true,bevelSize:.025,bevelThickness:.018,bevelSegments:4,curveSegments:32});
  const positions=geo.attributes.position;
  for(let n=0;n<positions.count;n++){const z=positions.getX(n),y=positions.getY(n),thickness=positions.getZ(n);positions.setXYZ(n,sign*(2.64+thickness-.34*(z/(width/2))**2),cy+y,z);}
  geo.computeVertexNormals();mesh(geo,paint,0,0,0,group);
  // Rolled metal surrounds and a recessed diamond grille match the catalog art.
  for(const [z,w]of openings){
   const rim=outline(w+.025,holeHeight+.025,.045).getPoints(48).map(p=>{const zz=p.x+z;return [sign*(2.64+depth+.022-.34*(zz/(width/2))**2),cy+p.y,zz];});rim.push(rim[0]);tube(rim,.014,gold,group);
   const grilleLines=[];
   for(const slope of [-1,1])for(let offset=-w;offset<w;offset+=.055){
    const points=[];for(let n=0;n<=20;n++){const dy=-holeHeight*.43+n*holeHeight*.86/20,zz=offset+slope*dy;if(Math.abs(zz)<w/2-.035)points.push([sign*(2.665-.34*((z+zz)/(width/2))**2),cy+dy,z+zz]);}
    for(let n=1;n<points.length;n++)grilleLines.push(...points[n-1],...points[n]);
   }
   const grilleGeo=new T.BufferGeometry();grilleGeo.setAttribute('position',new T.Float32BufferAttribute(grilleLines,3));group.add(new T.LineSegments(grilleGeo,new T.LineBasicMaterial({color:'#7d8c98'})));
  }
  const upper=Array.from({length:41},(_,n)=>{const z=-width/2+.04+n*(width-.08)/40;return [sign*(2.64+depth+.018-.34*(z/(width/2))**2),cy+h/2-.02,z];});tube(upper,.018,gold,group);
  // The backing follows the same curve as the mesh so it cannot hide its outer cells.
  for(const [z,w]of openings){
   const vertices=[],faces=[];
   for(let n=0;n<=24;n++){const zz=z-w/2-.01+n*(w+.02)/24;const x=sign*(2.64-.34*(zz/(width/2))**2);for(const y of [-holeHeight/2-.01,holeHeight/2+.01])vertices.push(x,cy+y,zz);}
   for(let n=0;n<24;n++){const k=n*2;faces.push(...(sign>0?[k,k+1,k+2,k+1,k+3,k+2]:[k,k+2,k+1,k+1,k+2,k+3]));}
   const backing=new T.BufferGeometry();backing.setAttribute('position',new T.Float32BufferAttribute(vertices,3));backing.setIndex(faces);backing.computeVertexNormals();mesh(backing,black,0,0,0,group);
  }
  const edge=Array.from({length:41},(_,n)=>{const z=-width/2+n*width/40;return [sign*(2.65+depth+.045-.34*(z/(width/2))**2),cy-h/2-.025,z];});
  tube(edge,id==='trackGT'?.028:.019,carbon,group);
  const lipGeo=new T.BufferGeometry(),verts=[],indices=[];
  for(const [x,y,z]of edge)verts.push(x,y,z,x-sign*.17,y+.005,z);
  for(let n=0;n<40;n++){const k=n*2;indices.push(k,k+1,k+2,k+1,k+3,k+2);}lipGeo.setAttribute('position',new T.Float32BufferAttribute(verts,3));lipGeo.setIndex(indices);lipGeo.computeVertexNormals();mesh(lipGeo,carbon,0,0,0,group);
  if(kind==='rearBumper')for(let n=0;n<(id==='trackGT'?5:3);n++){const z=(n-(id==='trackGT'?2:1))*.30;const fin=rounded(.46,.19,.025,.008,carbon,-2.76,cy-h/2-.035,z,group);fin.rotation.z=-.12;}
  else if(id==='trackGT'){
   for(const z of [-.36,.36]){const fin=rounded(.38,.27,.035,.012,carbon,2.94,cy-h/2+.045,z,group);fin.rotation.z=-.32;rounded(.27,.027,.13,.008,carbon,3.02,cy-h/2-.075,z,group);}
   for(const z of [-.96,.96]){const fin=rounded(.29,.16,.025,.008,carbon,2.78,cy-h/2+.01,z,group);fin.rotation.z=.08;}
  }
  if(rear){for(const sign of [-1,1])for(let n=0;n<(id==='sport'?2:1);n++){const zz=sign*(.78+n*.15);const tip=mesh(new T.CylinderGeometry(.067,.067,.16,32,1,true),kitMetal,-2.77,.77,zz,group);tip.rotation.z=Math.PI/2;const bore=mesh(new T.CircleGeometry(.056,24),black,-2.86,.77,zz,group);bore.rotation.y=-Math.PI/2;}}
  // Painted returns wrap around the corners; carbon is reserved for the lower splitter.
  for(const side of [-1,1]){
   const z=side*(width/2-.055),x=sign*(2.64+depth-.30);
   tube([[x,cy-h/2+.065,z],[x-sign*.10,cy,z+side*.035],[x-sign*.20,cy+h/2-.065,z-side*.015]],.043,paint,group);
   tube([[x+sign*.025,cy-h/2+.04,z-side*.025],[x+sign*.035,cy,z-side*.025],[x+sign*.025,cy+h/2-.04,z-side*.025]],.012,gold,group);
  }
 }
 // Integrated nose and swept airfoils replace the flat bumper bars.
 for(const id of ['formula','formulaPro','formulaElite']){const group=formulaFrontWing(id,{paint,carbon,metal:kitMetal,accent:gold});car.add(group);hardware.frontBumper[id]=group;}
 // High-level Formula aero: rear diffuser, sidepods and rear wings.
 for(const kind of ['rearBumper','sideSkirts','spoiler'])for(const id of ['formula','formulaPro']){const group=new T.Group();group.name=kind+'-'+id;car.add(group);hardware[kind][id]=group;const pro=id==='formulaPro';if(kind==='rearBumper'){rounded(.48,.16,pro?2.3:2.05,.03,carbon,-2.47,.45,0,group);for(let n=-3;n<=3;n++){const fin=rounded(.64,.23,.025,.01,carbon,-2.48,.44,n*.30,group);fin.rotation.z=-.15;}for(const sign of [-1,1])tube([[-2.2,.54,sign*1.0],[-2.65,.62,sign*1.10]],.025,paint,group);}else if(kind==='sideSkirts'){for(const sign of [-1,1]){const pod=rounded(2.35,pro?.42:.33,.34,.08,paint,-.15,.83,sign*1.30,group);pod.rotation.z=-.045;rounded(2.65,.055,.48,.025,carbon,-.06,.58,sign*1.30,group);rounded(.07,.21,.24,.035,black,.96,.87,sign*1.30,group);for(let n=0;n<(pro?3:1);n++)rounded(.35,.11,.025,.01,carbon,.48-n*.32,.65,sign*1.53,group);}}else{car.remove(group);const assembly=rearWing(id,{paint,carbon,metal:kitMetal});car.add(assembly);hardware.spoiler[id]=assembly;}}
 hardware.headlights={};
 for(const style of ['round','projector','rally','matrix']){
  const group=new T.Group();car.add(group);hardware.headlights[style]=group;
  for(const sign of [-1,1]){
   const z=sign*.74,x=2.57-.28*(z/1.1)**2+.07,y=1.075;
   if(style==='matrix'){
    const shell=rounded(.40,.20,.075,.045,kitDark,x,y,z,group);shell.rotation.y=Math.PI/2;
    const gasket=rounded(.35,.15,.01,.035,black,x+.05,y,z,group);gasket.rotation.y=Math.PI/2;
    for(let n=0;n<4;n++){const cell=rounded(.060,.10,.012,.017,lampWhite,x+.065,y,z-.128+n*.085,group);cell.rotation.y=Math.PI/2;cell.castShadow=false;}
   }else{
    const r=style==='rally'?.16:style==='round'?.14:.135;
    const shell=mesh(new T.CylinderGeometry(r+.027,r+.020,.095,48),kitDark,x,y,z,group);shell.rotation.z=Math.PI/2;
    const ring=mesh(new T.TorusGeometry(r+.008,.010,10,48),kitMetal,x+.054,y,z,group);ring.rotation.y=Math.PI/2;
    const lens=mesh(new T.SphereGeometry(1,32,20),style==='round'||style==='rally'?lampWarm:lampWhite,x+.055,y,z,group);lens.scale.set(.025,r,r);lens.castShadow=false;
    if(style==='projector'){const halo=mesh(new T.TorusGeometry(r*.80,.008,8,48),lampWhite,x+.076,y,z,group);halo.rotation.y=Math.PI/2;const projector=mesh(new T.SphereGeometry(1,24,16),mirrorGlass,x+.081,y,z,group);projector.scale.set(.022,r*.53,r*.53);}
    if(style==='rally')for(const offset of [-.07,0,.07]){const length=Math.sqrt(r*r-offset*offset);tube([[x+.09,y-length,z+offset],[x+.10,y,z+offset],[x+.09,y+length,z+offset]],.009,kitDark,group);}
   }
  }
 }

 // Street optics: housings, individual lenses, mounting brackets and light signatures.
 for(const [id,d]of Object.entries(G.streetHeadlights)){
  const group=new T.Group();car.add(group);hardware.headlights[id]=group;
  const beam=material(d.color,.12,.22);beam.emissive.set(d.color);beam.emissiveIntensity=d.smoke?.35:1.1;
  const lensMat=material(d.smoke?'#1c3348':'#83b6d5',.45,.12);
  for(const sign of [-1,1]){
   const z=sign*.72,x=2.57-.28*(z/1.1)**2+.07,y=1.075;
   if(d.shape==='sportHousing'){
    const profile=new T.Shape();profile.moveTo(-.29,.12);profile.lineTo(.23,.09);profile.quadraticCurveTo(.32,.02,.26,-.13);profile.lineTo(-.25,-.14);profile.closePath();
    const housing=mesh(new T.ExtrudeGeometry(profile,{depth:.09,bevelEnabled:true,bevelSize:.018,bevelThickness:.018,bevelSegments:3,steps:1}),kitDark,x+.02,y,z,group);housing.rotation.y=Math.PI/2;
    for(let n=0;n<2;n++){const zz=z+(n-.5)*.24;const lens=mesh(new T.SphereGeometry(1,24,16),lensMat,x+.13,y,zz,group);lens.scale.set(.022,.067,.067);
     if(d.signature==='rings'){const ring=mesh(new T.TorusGeometry(.086,.010,10,48),beam,x+.155,y,zz,group);ring.rotation.y=Math.PI/2;}
     if(d.signature==='doubleL')tube([[x+.155,y+.075,zz-.085],[x+.155,y-.075,zz-.085],[x+.155,y-.075,zz+.075]],.012,beam,group);
     if(d.signature==='pixels')for(let k=0;k<3;k++)mesh(new T.BoxGeometry(.014,.026,.026),beam,x+.155,y+.09,zz-.055+k*.055,group);
    }
    if(d.signature==='arc')tube([[x+.155,y-.09,z-.25],[x+.155,y+.10,z-.25],[x+.155,y+.12,z],[x+.155,y+.07,z+.25]],.012,beam,group);
    continue;
   }
   const casing=rounded(.47,.25,.10,.04,kitDark,x,y,z,group);casing.rotation.y=Math.PI/2;
   for(const zz of [-.18,.18]){mesh(new T.BoxGeometry(.10,.07,.035),kitMetal,x-.035,y-.15,z+zz,group);const bolt=mesh(new T.CylinderGeometry(.012,.012,.018,12),gold,x+.02,y-.13,z+zz,group);bolt.rotation.z=Math.PI/2;}
   if(['doubleU','brow','triBeam'].includes(d.shape)){
    const count=d.shape==='doubleU'?2:1;
    for(let n=0;n<count;n++){const zz=z+(n-(count-1)/2)*.21;const lens=mesh(new T.SphereGeometry(1,24,16),lensMat,x+.073,y,zz,group);lens.scale.set(.019,.067,.067);
     if(d.shape==='doubleU')tube([[x+.10,y+.075,zz-.08],[x+.10,y-.04,zz-.08],[x+.10,y-.08,zz-.045],[x+.10,y-.08,zz+.045],[x+.10,y-.04,zz+.08],[x+.10,y+.075,zz+.08]],.010,beam,group);
     else if(d.shape==='brow'){tube([[x+.10,y+.055,zz-.19],[x+.10,y+.093,zz-.14],[x+.10,y+.093,zz+.19]],.011,beam,group);const halo=mesh(new T.TorusGeometry(.068,.006,8,32),beam,x+.095,y-.015,zz,group);halo.rotation.y=Math.PI/2;}
     else for(let k=0;k<3;k++){const a=k*Math.PI*2/3-Math.PI/2;tube([[x+.102,y+Math.sin(a)*.025,zz+Math.cos(a)*.025],[x+.102,y+Math.sin(a)*.10,zz+Math.cos(a)*.10]],.011,beam,group);}
    }continue;
   }
   if(d.shape==='bar'){for(const [dy,w,h]of [[.035,.41,.025],[-.045,.33,.012]]){const strip=rounded(w,h,.014,.006,beam,x+.064,y+dy,z,group);strip.rotation.y=Math.PI/2;strip.castShadow=false;}continue;}
   if(d.shape==='square'){const glass=rounded(.37,.17,.024,.015,beam,x+.065,y,z,group);glass.rotation.y=Math.PI/2;for(let n=0;n<7;n++)mesh(new T.BoxGeometry(.006,.16,.004),lensMat,x+.082,y,z-.15+n*.05,group);continue;}
   const radius=d.count===3?.062:d.count===2?.087:.106;
   for(let n=0;n<d.count;n++){
    const zz=z+(n-(d.count-1)/2)*(d.count===3?.14:.205);
    const cup=mesh(new T.CylinderGeometry(radius+.014,radius+.02,.09,d.shape==='hex'?6:40),black,x+.035,y,zz,group);cup.rotation.z=Math.PI/2;
    const outer=mesh(new T.TorusGeometry(radius,.009,8,d.shape==='hex'?6:48),beam,x+.09,y,zz,group);outer.rotation.y=Math.PI/2;outer.castShadow=false;
    const lens=mesh(new T.SphereGeometry(1,24,16),d.projector?lensMat:beam,x+.077,y,zz,group);lens.scale.set(.018,radius*.74,radius*.74);lens.castShadow=false;
    if(d.projector){const core=mesh(new T.SphereGeometry(1,16,12),beam,x+.092,y,zz,group);core.scale.set(.006,radius*.31,radius*.31);}
    if(d.cross||d.guard)for(const slope of [-1,1])tube([[x+.11,y-radius*.74,zz-slope*radius*.74],[x+.115,y,zz],[x+.11,y+radius*.74,zz+slope*radius*.74]],.009,kitDark,group);
   }
  }
 }
 // Fenders follow the unsprung wheels, retaining tyre clearance at every ride height.
 const wheelFenders={};
 for(const style of ['club','sport','rally','chrome','aero']){
  const parts=[];wheelFenders[style]=parts;
  for(const {wheelGroup,sign} of wheelSpecs){
   const group=new T.Group();wheelGroup.add(group);parts.push(group);
   const radius=style==='aero'?.94:style==='rally'?1.02:style==='chrome'?.85:.88,width=style==='aero'?.90:style==='rally'?.90:style==='sport'?.48:style==='chrome'?.38:.62,span=style==='aero'?1.65:style==='rally'?1.40:style==='sport'?.66:style==='chrome'?1.03:1.20;
   const verts=[],indices=[];for(let n=0;n<=48;n++){const a=-span+n*span*2/48;for(const z of [-width/2,width/2])verts.push(Math.sin(a)*radius,Math.cos(a)*radius,z);}
   for(let n=0;n<48;n++){const k=n*2;indices.push(k,k+1,k+2,k+1,k+3,k+2);}
   const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));geo.setIndex(indices);geo.computeVertexNormals();
   const mat=style==='chrome'?kitMetal:style==='club'?paint:carbon;const coverMat=mat.clone();coverMat.side=T.DoubleSide;mesh(geo,coverMat,0,0,0,group);
   for(const side of [-1,1]){const path=Array.from({length:49},(_,n)=>{const a=-span+n*span*2/48;return [Math.sin(a)*radius,Math.cos(a)*radius,side*width/2];});tube(path,.012,style==='aero'?gold:style==='chrome'?kitMetal:kitDark,group);}
   // Brackets meet the axle on the inner side, away from the wheel face.
   for(const dir of [-1,1]){tube([[0,0,-sign*.28],[dir*.28,.42,-sign*.31],[dir*.49,.68,-sign*.31]],.022,kitDark,group);fastener(dir*.49,.68,-sign*.32,group);}
   if(style==='rally'){rounded(.12,.52,width,.025,kitDark,-.97,.12,0,group);for(const dir of [-1,1])for(const z of [-width/2,width/2])fastener(dir*.64,.76,z,group);}
   if(style==='sport'){for(const z of [-width/2,width/2])tube([[-.50,.73,z],[0,.90,z],[.50,.73,z]],.018,gold,group);}
   if(style==='aero'){for(const side of [-1,1]){const panel=new T.Shape();panel.moveTo(-.91,.10);panel.quadraticCurveTo(-.97,.94,0,.98);panel.quadraticCurveTo(.97,.94,.91,.10);panel.lineTo(.70,.10);panel.quadraticCurveTo(.66,.72,0,.75);panel.quadraticCurveTo(-.66,.72,-.70,.10);panel.closePath();mesh(new T.ExtrudeGeometry(panel,{depth:.025,bevelEnabled:false}),carbon,0,0,side*width/2,group);}for(let n=0;n<4;n++)rounded(.045,.025,width*.65,.006,black,-.28+n*.18,.948,0,group);}

   group.userData.shell=coverMat;
  }
 }

 // Swept compound curvature keeps the screen ahead of the steering wheel.
 hardware.windshield={};
 for(const [style,height,tint,opacity] of [['deflector',.42,'#b6e3eb',.18],['sport',.82,'#a9d5e7',.23],['touring',1.08,'#c1e3ed',.17],['smoke',.96,'#455f7a',.40],['iridium',1.08,'#8b8dc3',.30],['highClear',1.15,'#c5e8ef',.18],['highSmoke',1.28,'#597187',.38],['grandTour',1.50,'#b8e0e9',.20],['highIridium',1.40,'#9d91ce',.30]]){
  const group=new T.Group();car.add(group);hardware.windshield[style]=group;
  function point(u,t){const panoramic=['touring','grandTour'].includes(style),sporty=['sport','iridium'].includes(style),width=(panoramic?1.10:style==='deflector'?.78:sporty?.88:.94)*(1-(sporty?.28:panoramic?.04:.13)*t),arch=1-u*u;return [1.32+(panoramic?.34:.23)*arch-height*(sporty?.48:.32)*t,1.50+height*t*(sporty?.72+.28*arch:.84+.16*arch),u*width];}
  const verts=[],indices=[],cols=40,rows=16;
  for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++)verts.push(...point(-1+i*2/cols,j/rows));
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const k=j*(cols+1)+i;indices.push(k,k+1,k+cols+1,k+1,k+cols+2,k+cols+1);}
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));geo.setIndex(indices);geo.computeVertexNormals();
  const glass=new T.MeshPhysicalMaterial({color:tint,metalness:.05,roughness:.075,transparent:true,opacity,depthWrite:false,side:T.DoubleSide,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:.65});
  group.userData.glass=glass;group.userData.originalTint={color:tint,opacity};const pane=mesh(geo,glass,0,0,0,group);pane.castShadow=false;pane.receiveShadow=false;pane.renderOrder=3;
  const frame=['smoke','highSmoke'].includes(style)?kitDark:kitMetal;
  tube(Array.from({length:41},(_,i)=>{const p=point(-1+i/20,0);p[1]-=.04;return p;}),.045,kitDark,group);
  for(const t of [0,1])tube(Array.from({length:41},(_,i)=>point(-1+i/20,t)),t===0?.017:.009,frame,group);
  for(const u of [-1,1]){
   tube(Array.from({length:17},(_,i)=>point(u,i/16)),.011,frame,group);
   const p=point(u,0);rounded(.26,.12,.23,.025,kitDark,p[0],p[1]-.06,p[2],group);
   tube([[.99,1.44,u*1.12],[1.18,1.44,u*1.02],p],.032,frame,group);
   const bolt=mesh(new T.CylinderGeometry(.013,.013,.018,6),kitMetal,p[0]+.04,p[1]+.014,p[2],group);
  }
  // Short curved glints describe the glazing without obscuring the forward view.
  const glint=new T.MeshBasicMaterial({color:'#ddf4ff',transparent:true,opacity:.20,depthWrite:false});
  for(const u of [-.77,-.69]){const pts=Array.from({length:13},(_,i)=>{const p=point(u,.18+i*.058);p[0]+=.004;return p;});const edge=tube(pts,.003,glint,group);edge.castShadow=false;edge.receiveShadow=false;edge.renderOrder=4;}
 }
 for(const glass of Object.values(hardware.windshield))glass.userData.mountRearX=boundsInFrame([glass],glass).min.x;
 const sprungBody=new T.Group();
 for(const child of car.children.slice())if(!child.userData.groundWheel)sprungBody.add(child);
 car.add(sprungBody);
 const springSteel=material('#b8c7d6',.72,.27),springs=new T.Group(),suspensionUnits=[];car.add(springs);
 for(const x of [-1.72,1.72])for(const sign of [-1,1]){
  const unit=new T.Group();unit.position.set(x,.52,sign*1.12);springs.add(unit);
  const points=Array.from({length:193},(_,n)=>{const t=n/192,a=t*Math.PI*14;return new T.Vector3(Math.cos(a)*.071,.055+t*.36,Math.sin(a)*.071);});
  const coil=mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points),192,.014,10,false),springSteel,0,0,0,unit);
  mesh(new T.CylinderGeometry(.039,.039,.23,24),kitDark,0,.14,0,unit);
  const rod=mesh(new T.CylinderGeometry(.018,.018,.28,20),kitMetal,0,.34,0,unit);
  const upper=new T.Group();upper.position.y=.47;unit.add(upper);
  for(const [parent,y] of [[unit,.04],[upper,-.015]]){mesh(new T.CylinderGeometry(.095,.095,.026,32),kitMetal,0,y,0,parent);mesh(new T.CylinderGeometry(.068,.068,.018,24),kitDark,0,y+.02,0,parent);}
  mesh(new T.BoxGeometry(.14,.075,.18),kitDark,0,.025,sign*.035,unit);
  mesh(new T.BoxGeometry(.16,.075,.22),kitDark,0,0,-sign*.075,upper);
  const armA=new T.Vector3(x,.56,sign*1.12),armB=new T.Vector3(x,.81,sign*1.43),direction=armB.clone().sub(armA);
  const arm=mesh(new T.CylinderGeometry(.026,.026,direction.length(),16),kitDark,...armA.clone().add(armB).multiplyScalar(.5).toArray(),springs);arm.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),direction.normalize());
  suspensionUnits.push({coil,rod,upper});
 }


 hardware.brakes={};for(const id of ['stock','red','gold','ceramic']){const group=new T.Group();car.add(group);hardware.brakes[id]=group;
 for(const {wheelGroup,sign} of wheelSpecs){const assembly=sportBrakes(id);assembly.position.z=sign*.165;if(sign<0)assembly.rotation.y=Math.PI;wheelGroup.add(assembly);group.userData.brakeAssemblies??=[];group.userData.brakeAssemblies.push(assembly);}
 }

 // Machined N2O cylinders on a bolted cradle, with a shared feed manifold.
 hardware.nitrous={};
 const labelCanvas=document.createElement('canvas');labelCanvas.width=512;labelCanvas.height=256;const lc=labelCanvas.getContext('2d');lc.fillStyle='#101923';lc.fillRect(0,0,512,256);lc.strokeStyle='#e8e1cc';lc.lineWidth=8;lc.strokeRect(10,10,492,236);lc.fillStyle='#f5f2e8';lc.textAlign='center';lc.font='italic bold 106px Arial';lc.fillText('N₂O',256,117);lc.font='bold 24px Arial';lc.fillText('NITROUS OXIDE',256,159);lc.fillStyle='#d9b36b';lc.font='bold 18px Arial';lc.fillText('RACING SYSTEM · 2.5 LB',256,195);for(let n=0;n<42;n++)lc.fillRect(165+n*4,212,(n%3)+1,17);
 const labelTexture=new T.CanvasTexture(labelCanvas);labelTexture.colorSpace=T.SRGBColorSpace;labelTexture.anisotropy=8;
 const gaugeCanvas=document.createElement('canvas');gaugeCanvas.width=gaugeCanvas.height=128;const gc=gaugeCanvas.getContext('2d');gc.fillStyle='#eee9dc';gc.fillRect(0,0,128,128);gc.translate(64,64);gc.strokeStyle='#17202a';for(let n=0;n<=20;n++){const a=-Math.PI*.8+n*Math.PI*1.6/20;gc.lineWidth=n%5?2:4;gc.beginPath();gc.moveTo(Math.sin(a)*43,-Math.cos(a)*43);gc.lineTo(Math.sin(a)*(n%5?49:53),-Math.cos(a)*(n%5?49:53));gc.stroke();}gc.fillStyle='#293541';gc.textAlign='center';gc.font='bold 14px Arial';gc.fillText('PSI',0,30);gc.strokeStyle='#c92737';gc.lineWidth=4;gc.beginPath();gc.moveTo(-9,12);gc.lineTo(26,-31);gc.stroke();gc.fillStyle='#25313a';gc.beginPath();gc.arc(0,0,6,0,Math.PI*2);gc.fill();const gaugeTexture=new T.CanvasTexture(gaugeCanvas);gaugeTexture.colorSpace=T.SRGBColorSpace;
 for(const id of ['blue','twin','triple']){const group=new T.Group();group.name='nitrous-'+id;car.add(group);hardware.nitrous[id]=group;const color=material(G.item('nitrous',id).color,.65,.27),count=id==='triple'?3:id==='twin'?2:1,cy=1.49,cx=-1.30,spacing=.37;
 const brass=material('#b4924f',.8,.3),steel=material('#a5b2bd',.85,.24),hose=material('#1b2028',.08,.85),red=material('#ab2635',.35,.4);
 for(const xx of [-1.52,-1.13]){rounded(.095,.05,count*spacing+.04,.015,black,xx,1.29,0,group);for(const sign of [-1,1]){const z=sign*(count*spacing/2-.02);mesh(new T.CylinderGeometry(.024,.024,.023,6),steel,xx,1.327,z,group);}}
 for(let n=0;n<count;n++){const z=(n-(count-1)/2)*spacing;
 // Lathed pressure vessel: rounded base, straight barrel, shoulder and narrow neck.
 const profile=[ [0,-.40],[.075,-.395],[.12,-.37],[.144,-.32],[.145,-.26],[.145,.20],[.14,.25],[.12,.29],[.085,.32],[.045,.34],[.041,.385],[0,.385] ].map(([r,y])=>new T.Vector2(r,y));
 const bottle=mesh(new T.LatheGeometry(profile,40),color,cx,cy,z,group);bottle.rotation.z=-Math.PI/2;
 for(const xx of [-1.52,-1.13]){rounded(.11,.095,.27,.025,hose,xx,1.35,z,group);const strap=mesh(new T.TorusGeometry(.152,.013,8,40),steel,xx,cy,z,group);strap.rotation.y=Math.PI/2;rounded(.08,.025,.055,.008,steel,xx,cy+.155,z,group);mesh(new T.CylinderGeometry(.013,.013,.018,6),black,xx,cy+.179,z,group);}
 // Curved top label follows the barrel instead of hovering above it.
 const positions=[],uvs=[],indices=[];for(let row=0;row<2;row++)for(let j=0;j<=16;j++){const a=-.91+j*1.82/16;positions.push(cx+(row? .12:-.12),cy+Math.cos(a)*.147,z+Math.sin(a)*.147);uvs.push(row,j/16);if(row&&j){const k=17+j;indices.push(k-18,k-17,k,k-18,k,k-1);}}const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));geo.setIndex(indices);geo.computeVertexNormals();const lm=new T.MeshPhysicalMaterial({map:labelTexture,roughness:.55,metalness:.05,side:T.DoubleSide});mesh(geo,lm,0,0,0,group);
 const neck=mesh(new T.CylinderGeometry(.046,.046,.055,24),brass,-.89,cy,z,group);neck.rotation.z=Math.PI/2;rounded(.075,.07,.065,.012,brass,-.845,cy,z,group);
 mesh(new T.CylinderGeometry(.016,.016,.065,16),steel,-.845,cy+.045,z,group);const wheel=mesh(new T.TorusGeometry(.052,.012,8,24),red,-.845,cy+.092,z,group);wheel.rotation.x=Math.PI/2;for(const a of [0,Math.PI/3,Math.PI*2/3]){const spoke=rounded(.106,.014,.014,.004,red,-.845,cy+.092,z,group);spoke.rotation.y=a;}
 // Angled gauge, legible from the normal orbit camera and from above.
 const gauge=new T.Group();gauge.position.set(-.84,cy+.065,z+.075);gauge.rotation.x=-Math.PI*.32;group.add(gauge);const housing=mesh(new T.CylinderGeometry(.057,.057,.03,32),steel,0,0,0,gauge);housing.rotation.x=Math.PI/2;const face=mesh(new T.CircleGeometry(.047,32),new T.MeshBasicMaterial({map:gaugeTexture}),0,0,.017,gauge);
 const fitting=mesh(new T.CylinderGeometry(.024,.024,.055,6),brass,-.79,cy,z,group);fitting.rotation.z=Math.PI/2;tube([[-.76,cy,z],[-.70,cy-.02,z],[-.71,1.30,z],[-.91,1.24,z]],.014,hose,group);const ferrule=mesh(new T.CylinderGeometry(.021,.021,.055,12),steel,-.74,cy,z,group);ferrule.rotation.z=Math.PI/2;
 }
 rounded(.07,.07,count*spacing,.015,brass,-.91,1.24,0,group);tube([[-.91,1.24,0],[-.66,1.16,.12],[-.20,1.10,.39],[.46,1.11,.49]],.016,hose,group);
 }
 hardware.pedals={};for(const id of ['classic','aluminium','formula']){const pedals=pedalAssembly(id);car.add(pedals);hardware.pedals[id]=pedals;}
 hardware.seat={};for(const id of ['red','carbon','emerald','ivory']){const seat=sportSeat(id);seat.rotation.y=Math.PI/2;seat.position.set(-.80,1.00,0);car.add(seat);hardware.seat[id]=seat;}
 const formulaBody=formulaBodyTransition(stockNoseParts);const formulaCabin=formulaCockpit({paint,carbon,metal:kitMetal});car.add(formulaCabin.group);
 function update(v){
  for(const {plate,sign}of numberPlates){const id=v[sign>0?'frontBumper':'rearBumper'];const depth={streetLow:.12,driftWide:.16,trackGT:.22,sport:.18}[id];plate.position.x=sign*(depth===undefined?(['club','rally'].includes(id)?2.72:2.605):2.64+depth+.055);plate.scale.setScalar(depth===undefined?1:.72);plate.position.y=depth===undefined?1.01:1.30;}
  const formulaActive=['formula','formulaPro','formulaElite'].includes(v.frontBumper);formulaBody.set(formulaActive);stockNoseDecor.forEach(p=>p.visible=!formulaActive);formulaCabin.group.visible=formulaActive||v.turbine==='formula';formulaCabin.engine.visible=v.turbine==='formula';updateVinyl(v);const tint=G.glassTints[v.glassTint]||G.glassTints.original;for(const g of Object.values(hardware.windshield)){const original=g.userData.originalTint;g.userData.glass.color.set(tint.opacity===null?original.color:tint.color);g.userData.glass.opacity=tint.opacity??original.opacity;g.userData.glass.iridescence=v.glassTint==='violet'?1:0;g.userData.glass.iridescenceIOR=1.35;g.userData.glass.iridescenceThicknessRange=[180,420];g.userData.glass.roughness=v.glassTint==='black'?.20:.075;}const wheelFactor=(G.wheelDiameters[v.wheelSize]||16)/16,wheelLift=(wheelFactor-1)*(.715/.86);const widthFactor={standard:1,wide:1.25,ultra:1.45}[v.tyreWidth]||1;for(const {wheelGroup,sign,tyres}of wheelSpecs){wheelGroup.scale.set(.88/1.24*wheelFactor,.88/.86*wheelFactor,widthFactor/.95);wheelGroup.position.y=.715/.86*wheelFactor;wheelGroup.position.z=sign*(1.36+.25*(widthFactor-1));for(const [id,parts]of Object.entries(tyres))for(const part of parts)part.visible=id===(v.tyres||'standard');}const lift=wheelLift+({standard:0,raised:.20,comfort:.12,high:.38,rally:.48,extreme:.60}[v.suspension]||0);for(const [kind,variants]of Object.entries(hardware))if(kind!=='brakes')for(const group of Object.values(variants))if(group.parent===car){group.userData.mountBaseY??=group.position.y;group.position.y=group.userData.mountBaseY+lift;}stockHeadlights.forEach(o=>o.visible=!v.headlights||v.headlights==='classic');for(const [id,parts] of Object.entries(wheelFenders))for(const part of parts){part.visible=v.fenders===id;if(id==='club')part.userData.shell.color.set(G.item('paint',v.paint).color);}springSteel.color.set(G.item('suspension',v.suspension).color);sprungBody.position.y=lift;formulaCabin.group.position.y=lift-(['formula','aeroPrototype'].includes(v.chassis)?.18:0);springs.visible=lift>0;suspensionUnits.forEach(({coil,rod,upper})=>{coil.scale.y=1+lift/.415;rod.scale.y=1+lift/.28;rod.position.y=.34+lift/2;upper.position.y=.47+lift;});for(const [kind,variants] of Object.entries(hardware))for(const [id,group] of Object.entries(variants))group.visible=(kind==='pedals'?(v.pedals||'classic'):v[kind])===id;if(formulaActive)Object.values(hardware.headlights).forEach(g=>g.visible=false);for(const [id,g]of Object.entries(hardware.brakes))for(const a of g.userData.brakeAssemblies||[])a.visible=(v.brakes||'stock')===id;Object.entries(steeringVariants).forEach(([id,g])=>g.visible=id===(v.steering||'classic'));Object.entries(exhaustGroups).forEach(([id,g])=>g.visible=id===(v.exhaust||'classic'));boostHousing.visible=v.turbine==='boost';turbineGroup.visible=v.turbine!=='formula';const twin=['twin','twinBig'].includes(v.turbine),largeTwin=v.turbine==='twinBig',fanScale=largeTwin?.90:twin?.52:v.turbine==='boost'?.96:.90;turbineGroup.scale.set(fanScale/1.24,fanScale/.86,fanScale/.95);turbineGroup.position.set(tx,ty+(largeTwin?.06:twin?-.20:-.04),twin?(largeTwin?-.70:-.44):0);secondTurbine.visible=twin;secondTurbine.scale.copy(turbineGroup.scale);secondTurbine.position.set(tx,ty+(largeTwin?.06:-.20),largeTwin?.70:.44);const turbineBounds=boundsInFrame(v.turbine==='formula'?[formulaCabin.engine]:[turbineGroup,secondTurbine],sprungBody);for(const spoiler of Object.values(hardware.spoiler))spoiler.userData.fitTurbines(turbineBounds);const badges=v.badges||[];badgeSupports.forEach(o=>o.visible=!badges.length&&(!v.vinyl||v.vinyl==='none'));plaqueMaterials.forEach(m=>m.userData.plane.visible=!badges.length&&(!v.vinyl||v.vinyl==='none'));carBadges.forEach(({group,mat,back,n})=>{const id=badges[n];group.position.x=(n-(badges.length-1)/2)*.82+.05;group.visible=!!id;const badgeKey=id+':'+(v.prizeTotal||0);if(!id||mat.userData.badge===badgeKey)return;const shape=new T.Shape(),unit=.65/512;const point=(x,y)=>[(x-256)*unit,(256-y)*unit];
 if(id==='millionaire'||id==='day-hero'){shape.absarc(0,0,204*unit,0,Math.PI*2,false);}
 else if(id==='rating-top10'){for(let j=0;j<6;j++){const a=j*Math.PI/3-Math.PI/2,p=point(256+Math.cos(a)*215,256+Math.sin(a)*215);j?shape.lineTo(...p):shape.moveTo(...p);}shape.closePath();}
 else{shape.moveTo(...point(80,88));shape.quadraticCurveTo(...point(256,0),...point(432,88));shape.lineTo(...point(420,296));shape.quadraticCurveTo(...point(390,400),...point(256,465));shape.quadraticCurveTo(...point(122,400),...point(92,296));shape.closePath();}
 back.geometry.dispose();back.geometry=new T.ExtrudeGeometry(shape,{depth:.035,bevelEnabled:true,bevelSegments:3,steps:1,bevelSize:.014,bevelThickness:.012,curveSegments:24});
 mat.map?.dispose();mat.map=new T.CanvasTexture(G.badgeCanvas(id,v));mat.map.colorSpace=T.SRGBColorSpace;mat.map.anisotropy=16;mat.emissive.set('#ffffff');mat.emissiveMap=mat.map;mat.emissiveIntensity=.35;mat.userData.badge=badgeKey;mat.needsUpdate=true;});paint.color.set(G.item('paint',v.paint).color);felt.color.copy(paint.color).multiplyScalar(.45);rim.color.set(G.wheelPaintColor(v));
 if(wheelStyle!==v.wheels){for(const spoke of spokes){spoke.removeFromParent();spoke.geometry.dispose();}spokes.length=0;
 for(const {wheelGroup,sign} of wheelSpecs)for(const face of [1,-1])for(const points of G.wheelDesign(v.wheels)){
  const half=({bronzeSix:.029,deepFive:.048,muscleFive:.060,triBlade:.105,turbofan:.037,fiveSpoke:.049,legend:.034,splitY:.024,concaveTen:.026,rallyMulti:.020,crossMesh:.014,copper:.015,splitStar:.022,splitSix:.025,forged:.025}[v.wheels]||.020),left=[],right=[];
  points.forEach(([xx,yy],n)=>{const before=points[Math.max(0,n-1)],after=points[Math.min(points.length-1,n+1)],dx=after[0]-before[0],dy=after[1]-before[1],len=Math.hypot(dx,dy)||1,w=half*(.65+.35*n/(points.length-1));left.push([xx-dy/len*w,yy+dx/len*w]);right.push([xx+dy/len*w,yy-dx/len*w]);});
  const shape=new T.Shape();[...left,...right.reverse()].forEach(([xx,yy],n)=>n?shape.lineTo(xx,yy):shape.moveTo(xx,yy));shape.closePath();
  const geo=new T.ExtrudeGeometry(shape,{depth:.035,bevelEnabled:true,bevelSize:.006,bevelThickness:.006,bevelSegments:2,steps:1});
  const p=geo.attributes.position;for(let n=0;n<p.count;n++){const r=Math.hypot(p.getX(n),p.getY(n)),dish=(v.wheels==='deepFive'?.095:v.wheels==='concaveTen'?.075:.025)*(1-Math.min(1,r/.51));p.setZ(n,sign*face*((face===1?.255:.235)-dish+p.getZ(n)));}p.needsUpdate=true;geo.computeVertexNormals();
  spokes.push(mesh(geo,rim,0,0,0,wheelGroup));
 }wheelStyle=v.wheels;}

 gold.color.set(G.item('trim',v.trim).color);gold.roughness=['brushedSteel','gunmetal','satinNickel'].includes(v.trim)?.48:['cobalt','anodizedRed','champagne'].includes(v.trim)?.3:.135;gold.metalness=.95;if(leather.userData.style!==v.upholstery){leather.map?.dispose();leather.map=new T.CanvasTexture(G.upholsteryCanvas(v.upholstery));leather.map.colorSpace=T.SRGBColorSpace;leather.map.wrapS=leather.map.wrapT=T.RepeatWrapping;leather.map.repeat.set(12,2);leather.color.set('#ffffff');leather.roughness=['alcantara','blueSuede','greenSuede'].includes(v.upholstery)?.95:v.upholstery==='carbonWeave'?.28:.38;leather.userData.style=v.upholstery;leather.needsUpdate=true;}G.chipPalette(v.chips).forEach((color,n)=>{chipMats[n].color.set(color);chipMats[n].roughness=v.chips==='ceramic'?.25:.55;});ivory.color.set(G.chipEdgeColor(v.chips));chipEdges.forEach(o=>{o.visible=true;o.material.color.set(v.chips==='tournament'?['#c6414f','#e1bc3e','#5b9c69','#4c73c5'][o.userData.edgeIndex%4]:G.chipEdgeColor(v.chips));});chipTops.forEach(({mat,n})=>{if(mat.userData.style===v.chips)return;mat.map?.dispose();mat.map=new T.CanvasTexture(G.chipCanvas(v.chips,n));mat.map.colorSpace=T.SRGBColorSpace;mat.map.anisotropy=8;mat.userData.style=v.chips;mat.needsUpdate=true;});cardMats.forEach((m,n)=>{if(m.userData.style===v.cards)return;m.map?.dispose();m.map=new T.CanvasTexture(G.cardCanvas(v.cards,n));m.map.colorSpace=T.SRGBColorSpace;m.map.anisotropy=16;m.userData.style=v.cards;m.needsUpdate=true;});spokes.forEach(o=>o.visible=true);faces.forEach(o=>o.visible=true);light.color.set(G.item('light',v.light).color);light.emissive.copy(light.color);fanMetal.color.copy(light.color).multiplyScalar(.075);fanMetal.emissive.copy(light.color);fanMetal.emissiveIntensity=.045;if(numberMat.userData.number!==v.number+v.region){numberMat.map?.dispose();numberMat.map=new T.CanvasTexture(G.plateCanvas(v));numberMat.userData.number=v.number+v.region;numberMat.needsUpdate=true;}}
 // Concealed light strips illuminate the floor without outlining the bodywork.
 const underRailMaterial=new T.MeshStandardMaterial({color:light.color.clone(),emissive:light.color.clone(),emissiveIntensity:.65,roughness:.5});
 const underRailGroup=new T.Group();sprungBody.add(underRailGroup);
 for(const sign of [-1,1]){
  rounded(2.62,.09,.12,.025,black,-.03,.47,sign*.76,underRailGroup);
  const diffuser=mesh(new T.BoxGeometry(2.48,.018,.075),underRailMaterial,-.03,.417,sign*.76,underRailGroup);
  for(const x of [-1.13,1.06]){rounded(.12,.16,.18,.018,black,x,.53,sign*.76,underRailGroup);}
 }

 const fanGlow=new T.PointLight(light.color,.45,2,2);fanGlow.position.set(-1.9,2,.48);sprungBody.add(fanGlow);
 // Flat Formula floor with skid plank and a rising rear diffuser.
 const formulaFloor=new T.Group();car.add(formulaFloor);
 const floorCarbon=material('#161d22',.34,.56),skidMaterial=material('#917252',.05,.86);
 const floorShape=new T.Shape();const floorOutline=[[-2.55,-.72],[-1.55,-1.03],[.25,-1.10],[.80,-.67],[1.42,-.24],[2.38,-.17],[2.38,.17],[1.42,.24],[.80,.67],[.25,1.10],[-1.55,1.03],[-2.55,.72]];
 floorOutline.forEach(([xx,zz],n)=>n?floorShape.lineTo(xx,zz):floorShape.moveTo(xx,zz));floorShape.closePath();
 const floorPanel=mesh(new T.ExtrudeGeometry(floorShape,{depth:.055,bevelEnabled:true,bevelThickness:.008,bevelSize:.012,bevelSegments:2}),floorCarbon,0,.48,0,formulaFloor);floorPanel.rotation.x=Math.PI/2;
 rounded(3.85,.035,.24,.025,skidMaterial,-.08,.395,0,formulaFloor);
 for(const xx of [-1.65,-.8,.15,1.2])for(const zz of [-.075,.075]){const screw=mesh(new T.CylinderGeometry(.018,.018,.008,12),kitMetal,xx,.373,zz,formulaFloor);}
 for(const sign of [-1,1]){
  tube([[-1.85,.40,sign*.68],[-.8,.38,sign*.79],[.3,.40,sign*.82],[.8,.44,sign*.51]],.025,floorCarbon,formulaFloor);
  tube([[-1.85,.40,sign*.33],[-.8,.37,sign*.37],[.3,.40,sign*.39],[.8,.44,sign*.27]],.022,floorCarbon,formulaFloor);
  for(let n=0;n<3;n++){const fence=rounded(.32,.11,.022,.008,floorCarbon,.25+n*.19,.44,sign*(.98-n*.10),formulaFloor);fence.rotation.y=sign*-.24;}
 }
 const rampShape=new T.Shape();rampShape.moveTo(-2.65,.78);rampShape.lineTo(-1.65,.44);rampShape.lineTo(-1.65,.36);rampShape.lineTo(-2.65,.53);rampShape.closePath();
 for(let n=-3;n<=3;n++)mesh(new T.ExtrudeGeometry(rampShape,{depth:.022,bevelEnabled:false}),floorCarbon,0,0,n*.205,formulaFloor);
 const ramp=mesh(new T.BoxGeometry(1.04,.035,1.40),floorCarbon,-2.15,.60,0,formulaFloor);ramp.rotation.z=-.32;
 const clubBodyKit=new T.Group();car.add(clubBodyKit);
 for(const sign of [-1,1]){
  rounded(2.80,.40,.42,.12,paint,-.16,.91,sign*1.17,clubBodyKit);
  rounded(2.95,.075,.55,.035,carbon,-.12,.65,sign*1.17,clubBodyKit);
  tube([[-1.55,1.14,sign*1.28],[-.2,1.17,sign*1.35],[1.15,1.10,sign*1.13]],.055,gold,clubBodyKit);
  rounded(.10,.24,.27,.035,black,1.16,.94,sign*1.18,clubBodyKit);
  for(let n=0;n<3;n++)rounded(.025,.19,.29,.008,gold,.82-n*.16,1.10,sign*1.39,clubBodyKit);
  tube([[1.87,.65,sign*.84],[2.18,.78,sign*.74],[2.25,.84,0]],.06,gold,clubBodyKit);
  rounded(.09,.48,.08,.025,kitMetal,-1.95,1.08,sign*.67,clubBodyKit);
 }
 rounded(.48,.08,1.98,.035,carbon,-1.96,1.35,0,clubBodyKit);
 tube([[-2.17,1.40,-.97],[-2.17,1.40,.97]],.025,gold,clubBodyKit);

 const prototypeCanopy=new T.Group();car.add(prototypeCanopy);
 // Integral prototype body panels; bolt-on wings belong only to spoiler hardware.
 const aeroEdge=material('#e9bd68',.72,.25);
 for(const sign of [-1,1]){
  const pod=mesh(new T.SphereGeometry(1,32,20),carbon,-.55,1.01,sign*.88,prototypeCanopy);pod.scale.set(1.15,.28,.34);
  const intake=rounded(.12,.32,.45,.07,black,.42,1.04,sign*.89,prototypeCanopy);
  for(let n=0;n<5;n++)rounded(.23,.025,.35,.01,kitDark,-.40-n*.16,1.27,sign*.88,prototypeCanopy);
  tube([[-1.62,.72,sign*.95],[-.8,.69,sign*1.22],[.35,.72,sign*1.12],[.65,.79,sign*.89]],.025,aeroEdge,prototypeCanopy);
  for(let n=0;n<3;n++){const blade=rounded(.55,.035,.35,.02,carbon,1.58+n*.17,.55+n*.12,sign*(.82+n*.12),prototypeCanopy);blade.rotation.z=-.20;}

 }
 const finShape=new T.Shape();finShape.moveTo(-1.9,1.20);finShape.lineTo(-1.6,1.92);finShape.lineTo(-.82,1.60);finShape.lineTo(-.6,1.23);finShape.closePath();
 const fin=mesh(new T.ExtrudeGeometry(finShape,{depth:.045,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,bevelSegments:2,steps:1}),carbon,0,0,-.022,prototypeCanopy);
 tube([[-1.9,1.20,0],[-1.6,1.92,0],[-.82,1.60,0]],.018,aeroEdge,prototypeCanopy);
 const canopyGlass=material('#597480',.35,.13);canopyGlass.transparent=true;canopyGlass.opacity=.42;canopyGlass.side=T.DoubleSide;
 const dome=mesh(new T.SphereGeometry(1,48,24,0,Math.PI*2,0,Math.PI/2),canopyGlass,-.30,1.42,0,prototypeCanopy);dome.scale.set(1.25,.52,.46);
 for(const sign of [-1,1])tube([[-1.48,1.43,sign*.12],[-1.0,1.68,sign*.39],[-.25,1.94,sign*.33],[.60,1.64,sign*.28],[.93,1.43,sign*.12]],.025,carbon,prototypeCanopy);
 const bodyShape=chassisShape(car,[formulaFloor,...Object.values(hardware.windshield),...Object.values(hardware.mirrors),...carBadges.map(b=>b.group),underRailGroup,...Object.values(hardware.pedals),prototypeCanopy,steeringMount,turbineGroup,secondTurbine,springs,...Object.values(hardware.seat)]);const oldUpdate=update;function updateLit(v){oldUpdate(v);clubBodyKit.visible=v.chassis==='club';clubBodyKit.position.y=sprungBody.position.y;prototypeCanopy.visible=v.chassis==='aeroPrototype';prototypeCanopy.position.y=sprungBody.position.y;const monocoque=['formula','aeroPrototype'].includes(v.chassis),length=monocoque?1.13:1;bodyShape.set(monocoque);const wheelBounds=boundsInFrame([steeringMount],car);for(const glass of Object.values(hardware.windshield)){glass.scale.z=monocoque?.72:1;glass.position.x=windshieldForwardOffset(wheelBounds.max.x,glass.userData.mountRearX);glass.position.y=monocoque?-.135:0;}for(const {group,sign}of mirrorMounts){group.position.z=monocoque?sign*1.19*(chassisWidth(.64)-1):0;group.position.y=monocoque?-.122:0;}classicUndertray.visible=!monocoque;formulaFloor.visible=monocoque;formulaFloor.position.y=sprungBody.position.y;for(const {group}of carBadges)group.position.z=group.userData.side*(monocoque?1.365*chassisWidth(group.position.x)+.045:v.chassis==='club'?1.44:1.39);underRailGroup.scale.z=monocoque?.65:1;underRailMaterial.color.copy(light.color);underRailMaterial.emissive.copy(light.color);for(const part of [...looseChips,...looseCards])part.visible=!monocoque;for(const pedals of Object.values(hardware.pedals)){pedals.position.x=monocoque?-.65:0;pedals.position.y=sprungBody.position.y-.06;}car.scale.x=1.24*length;for(const {wheelGroup}of wheelSpecs)wheelGroup.scale.x/=length;fanGlow.color.copy(light.color);}
 updateLit(look);return {car,update:updateLit,measureClearance(){const wheel=boundsInFrame([steeringMount],car),glass=Object.values(hardware.windshield).find(g=>g.visible);return glass?boundsInFrame([glass],car).min.x-wheel.max.x:null;}};
}
function royalCamera(camera,view){
 const shots={
  lights:[4.87,1.24,1.528,3.126,.905,.765,27],
  cabin:[-.086,1.492,-.112,.627,1.09,.212,68],
  seats:[.709,1.535,-.632,-.551,1.126,.428,56],
  rear:[-5.893,1.86,4.28,-.533,.916,0,34],
  front:[6.115,2.073,4.52,.554,.891,0,32]
 }
 const a=shots[view]
 if(!Array.isArray(a))return false
 camera.fov=a[6];camera.near=.025;camera.zoom=Math.min(1,camera.aspect/1.76)
 camera.position.set(a[0],a[1],a[2]);camera.lookAt(a[3],a[4],a[5]);camera.updateProjectionMatrix()
 return true
}
window.pokerCreateGarage3D=function(host,look,state={}){
 // Neutral reflections keep the weekly paint and chrome distinct from the green UI.
 const weeklyPreview=weeklyVehicle(look)&&!state.snapshotOnly&&!state.parking;
 const darkStudio=state.roster||state.parking||weeklyPreview;
 const parkedRoadCar=state.parking && window.PokerGarage.adminTransport(look.transport);
 const mobileCar=(weeklyVehicle(look)||window.PokerGarage.adminTransport(look.transport))&&matchMedia("(max-width: 768px), (pointer: coarse)").matches;
 // Telegram snapshots run on software WebGL and only display a 350px tall vehicle.
 const notification=state.snapshotOnly && state.notification;
 const shadowSize=notification?512:mobileCar?1024:2048;
 let renderer;try{renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});}catch(_){host.textContent='3D-просмотр недоступен на этом устройстве';return null;}
 renderer.setPixelRatio(state.snapshotOnly?1:Math.min(window.devicePixelRatio||1,2));renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=weeklyPreview?T.NeutralToneMapping:T.ACESFilmicToneMapping;renderer.toneMappingExposure=weeklyPreview?.88:state.parking && !['bicycle','scooter','hoverboard'].includes(look.transport) ? .88 : 1.05;renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;host.appendChild(renderer.domElement);renderer.domElement.setAttribute('aria-label',look.transport==='bicycle'?'Объёмный велосипед: потяните, чтобы повернуть':'Объёмная машина: потяните, чтобы повернуть');renderer.domElement.setAttribute('role','img');
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(state.snapshotOnly?25:35,1,.1,60);camera.zoom=state.previewScale||1;scene.add(new T.HemisphereLight('#c6d9ef','#44311e',1.25));
 for(const [color,intensity,x,y,z] of [['#fff0d0',4,1,6,5],['#9dcfff',2,-4,3,-3],['#ffffff',1.5,0,5,-4]]){const l=new T.DirectionalLight(color,intensity);l.position.set(x,y,z);
  if(weeklyPreview){
   l.intensity*=x===1?.7:.45;
   l.color.setHex(x===1?0xfff8ef:0xf2f6ff);
  }
  if(parkedRoadCar){
   if(x===-4)l.position.set(-5,5,1);
   l.intensity*=x===1 ? .78 : .36;
  }
  l.castShadow=color==='#fff0d0';l.shadow.bias=-.0002;l.shadow.normalBias=.025;l.shadow.mapSize.set(shadowSize,shadowSize);l.shadow.camera.left=-5;l.shadow.camera.right=5;l.shadow.camera.top=5;l.shadow.camera.bottom=-5;scene.add(l);}
 const studio=new T.Scene();studio.background=new T.Color(darkStudio?'#171619':'#48505b');for(const [x,y,z,w,h,d] of [[0,5,0,7,.1,2],[4,2,0,.1,3,1.3],[-4,3,-2,.1,2,5],[0,2,-5,6,1,.1],[0,1.5,5,6,.35,.1]]){const p=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshBasicMaterial({color:'#ffffff'}));if(darkStudio){
   // Bright narrow softboxes against dark walls define the bodywork at list size.
   p.material.color.setRGB(6.5,6.1,5.6);
   if(parkedRoadCar)p.material.color.multiplyScalar(.52);
   if(y===5)p.scale.z=.45;
   else p.scale.y=.48;
  }
  p.position.set(x,y,z);studio.add(p);}
 // Floor bounce and strip lights reflected by the curved sides below the beltline.
 if(weeklyPreview || state.parking && !['bicycle','scooter','hoverboard'].includes(look.transport)){
  for(const [x,y,z,w,h,d,r,g,b] of [
   [-4,-1.25,2.7,5,.24,.14,4.2,3.8,3.2],
   [0,-2,4,10,1.15,.1,.48,.38,.31],
   [4,-1,-3,.12,.32,6,3,3.5,4],
   [-3,1.3,4,.32,4,.12,2.4,2.2,2],
   [0,4,2,9,.1,.26,3.4,3.6,4]
  ]){
   const strip=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshBasicMaterial({color:new T.Color(r,g,b)}));
   if(weeklyPreview)strip.material.color.multiplyScalar(.6);
   strip.position.set(x,y,z);studio.add(strip);
  }
 }
 const pmrem=new T.PMREMGenerator(renderer),env=pmrem.fromScene(studio,.05,.1,100,{size:notification?64:mobileCar?(state.parking||weeklyPreview?128:64):256});scene.environment=env.texture;scene.environmentIntensity=1.5;studio.traverse(o=>{o.geometry?.dispose();o.material?.dispose();});pmrem.dispose();
 const ground=new T.Mesh(new T.PlaneGeometry(30,30),new T.ShadowMaterial({opacity:state.parking?.56:.34}));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);const model=makeModel(scene,look);
 const glowMat=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,toneMapped:false,uniforms:{color:{value:new T.Color(window.PokerGarage.item('light',look.light).color)},strength:{value:1}},vertexShader:'varying vec2 p;void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 p;uniform vec3 color;uniform float strength;void main(){float d=p.x*p.x+p.y*p.y;float halo=exp(-d*3.5);float core=exp(-d*11.);float a=(halo*.42+core*.20)*strength;gl_FragColor=vec4(color,a);}' });
 const floorGlow=new T.Mesh(new T.PlaneGeometry(7.2,3.8),glowMat);floorGlow.rotation.x=-Math.PI/2;floorGlow.position.y=.014;floorGlow.renderOrder=1;scene.add(floorGlow);if(look.villaKit?.vehicle===7&&(!look.transport||look.transport==='kart'))glowMat.fragmentShader='varying vec2 p;void main(){vec2 q=abs(p);vec2 tire=(q-vec2(.552,.56))*vec2(8.,6.);float contact=.75*exp(-dot(tire,tire));float base=.72*(1.-smoothstep(.24,1.,pow(q.x,4.)+pow(q.y*1.25,4.)));gl_FragColor=vec4(.008,.005,.004,min(.94,base+contact));}';
 const underLights=[];for(const x of [-1.15,1.15])for(const z of [-.68,.68]){const lamp=new T.SpotLight(glowMat.uniforms.color.value,3.5,3.4,Math.PI*.42,.9,1.5);lamp.position.set(x,.36,z);lamp.target.position.set(x,0,z);scene.add(lamp,lamp.target);underLights.push(lamp);}

 if(['bicycle','scooter','hoverboard'].includes(look.transport)){floorGlow.visible=false;underLights.forEach(l=>l.visible=false);}
 const room=host.closest('.player-hall__room');state.night??=room?.dataset.theme==='midnight';
 function setNight(night){state.night=!!night;for(const light of scene.children){if(light.isHemisphereLight)light.intensity=night ? .26 : state.parking ? .55 : state.roster||weeklyPreview ? .82 : 1.25;if(light.isDirectionalLight){light.userData.dayIntensity??=light.intensity;light.intensity=light.userData.dayIntensity*(night ? .13 : state.roster ? .68 : 1);}}scene.environmentIntensity=night?.24:weeklyPreview?1.05:state.parking?1.12:1.5;const neon=(state.neon??window.pokerGarageNeonBrightness?.()??1.5)*(state.parking&&!night?.15:1);glowMat.uniforms.strength.value=(night?2.1:.95)*neon;underLights.forEach(l=>{l.intensity=3.5*neon*(night?1.6:1);});if(!state.snapshotOnly)scheduler?.request();}

 const onRoomLight=event=>{if(room){state.neon=window.pokerGarageNeonBrightness?.()??1.5;setNight(room.dataset.theme==='midnight');}};window.addEventListener('poker-garage-lighting',onRoomLight);
 let viewBounds=null;
 function frameModel(){
  if(state.royalView&&royalCamera(camera,state.royalView))return
  if(state.royalView===''){camera.fov=35;camera.near=.1;camera.updateProjectionMatrix()}
  if(!viewBounds){viewBounds=new T.Box3();model.car.updateWorldMatrix(true,true);const walk=o=>{if(!o.visible)return;if(o.geometry){o.geometry.computeBoundingBox();viewBounds.union(o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld));}for(const child of o.children)walk(child);};walk(model.car);}
  const center=viewBounds.getCenter(new T.Vector3()),direction=new T.Vector3(Math.sin(state.yaw)*Math.cos(state.pitch),Math.sin(state.pitch),Math.cos(state.yaw)*Math.cos(state.pitch)),right=new T.Vector3(Math.cos(state.yaw),0,-Math.sin(state.yaw)),up=new T.Vector3().crossVectors(direction,right),tan=Math.tan(camera.fov*Math.PI/360);let distance=0;
  for(const x of [viewBounds.min.x,viewBounds.max.x])for(const y of [viewBounds.min.y,viewBounds.max.y])for(const z of [viewBounds.min.z,viewBounds.max.z]){const p=new T.Vector3(x,y,z).sub(center);distance=Math.max(distance,Math.abs(p.dot(right))/(tan*camera.aspect)+p.dot(direction),Math.abs(p.dot(up))/tan+p.dot(direction));}
  if(state.parking){
   // Use the same perspective and world scale for the parked fleet.
   const lengths={'bmw-e60':4.81,'mustang-gt500':4.85,bicycle:1.85,scooter:1.52,hoverboard:1.24};
   const size=viewBounds.getSize(new T.Vector3());
   const units=Math.max(size.x,size.z)/(weeklyVehicle(look)?(look.villaKit.vehicle===1?3.5:4.65):lengths[look.transport]||3.1);
   center.y=viewBounds.min.y+.7*units;
   camera.position.copy(center).addScaledVector(direction,10.5*units);
   camera.lookAt(center);
   return;
  }
  distance=Math.max(distance*1.10,['bicycle','scooter','hoverboard'].includes(look.transport)?(state.snapshotOnly?6.8:5.2):state.snapshotOnly?(formulaFrame?15:13):(formulaFrame?10.4:9));camera.position.copy(center).addScaledVector(direction,distance);camera.lookAt(center);
 }
 let formulaFrame=['formula','formulaPro','formulaElite'].includes(look.frontBumper);const updateLook=v=>{formulaFrame=['formula','formulaPro','formulaElite'].includes(v.frontBumper);model.update(v);viewBounds=null;glowMat.uniforms.color.value.set(window.PokerGarage.item('light',v.light).color);underLights.forEach(l=>{l.color.copy(glowMat.uniforms.color.value);l.position.y=.36+({standard:0,raised:.20,comfort:.12,high:.38,rally:.48,extreme:.60}[v.suspension]||0)*.86;});if(!state.snapshotOnly)scheduler?.request();};
 state.yaw??=.90;state.pitch??=.25;state.manual??=true;let disposed=false,drag=null,scheduler=null;
 const fit=()=>{const w=host.clientWidth,h=host.clientHeight;if(w&&h){renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();if(!state.snapshotOnly)scheduler?.request();}else if(!host.isConnected){dispose();}};const resize=new ResizeObserver(fit);resize.observe(host);fit();
 const target=new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,depthBuffer:true});
 target.samples=notification?4:mobileCar?2:4;
 const postScene=new T.Scene(),postCamera=new T.OrthographicCamera(-1,1,1,-1,0,1);
 const postMat=new T.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,toneMapped:true,uniforms:{source:{value:target.texture},stepSize:{value:new T.Vector2()}},vertexShader:'varying vec2 uvPass;void main(){uvPass=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`uniform sampler2D source;uniform vec2 stepSize;varying vec2 uvPass;
 void main(){vec4 base=texture2D(source,uvPass);vec3 glow=vec3(0.);for(int i=0;i<12;i++){float a=float(i)*6.2831853/12.;vec2 off=vec2(cos(a),sin(a))*stepSize;glow+=max(texture2D(source,uvPass+off).rgb-vec3(1.1),vec3(0.));}glow/=12.;gl_FragColor=vec4(base.rgb+glow*.24,max(base.a,min(.65,max(glow.r,max(glow.g,glow.b))*.12)));
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`});const postQuad=new T.Mesh(new T.PlaneGeometry(2,2),postMat);postScene.add(postQuad);
 function drawFrame(){
  // Avoid the HDR bloom pass in the unlit preview. Render directly into
  // the antialiased canvas so dark trim stays neutral on mobile GPUs.
  if(weeklyPreview&&state.neon===0){renderer.render(scene,camera);return;}
  const size=renderer.getDrawingBufferSize(new T.Vector2());if(target.width!==size.x||target.height!==size.y)target.setSize(size.x,size.y);postMat.uniforms.stepSize.value.set(3/size.x,3/size.y);renderer.setRenderTarget(target);renderer.render(scene,camera);renderer.setRenderTarget(null);renderer.render(postScene,postCamera);}

 const down=e=>{if(e.button&&e.button!==0)return;state.manual=true;drag={id:e.pointerId,x:e.clientX,y:e.clientY};host.setPointerCapture(e.pointerId);e.preventDefault();};const move=e=>{if(!drag||drag.id!==e.pointerId)return;state.yaw-=(e.clientX-drag.x)*.011;state.pitch=clamp(state.pitch+(e.clientY-drag.y)*.009,-.24,1.35);drag.x=e.clientX;drag.y=e.clientY;scheduler.request();e.preventDefault();};const up=e=>{if(drag&&drag.id===e.pointerId){drag=null;if(host.hasPointerCapture(e.pointerId))host.releasePointerCapture(e.pointerId);}};
 const key=e=>{const turns={ArrowLeft:[.12,0],ArrowRight:[-.12,0],ArrowUp:[0,.09],ArrowDown:[0,-.09]};if(!turns[e.key])return;state.manual=true;state.yaw+=turns[e.key][0];state.pitch=clamp(state.pitch+turns[e.key][1],-.24,1.35);scheduler.request();e.preventDefault();};host.addEventListener('keydown',key);host.addEventListener('pointerdown',down);host.addEventListener('pointermove',move);host.addEventListener('pointerup',up);host.addEventListener('pointercancel',up);host.addEventListener('lostpointercapture',up);
 function dispose(){if(disposed)return;disposed=true;window.removeEventListener('poker-garage-lighting',onRoomLight);scheduler?.dispose();intersection.disconnect();dialog?.removeEventListener('close',dispose);resize.disconnect();host.removeEventListener('keydown',key);host.removeEventListener('pointerdown',down);host.removeEventListener('pointermove',move);host.removeEventListener('pointerup',up);host.removeEventListener('pointercancel',up);host.removeEventListener('lostpointercapture',up);disposeSceneResources(scene);env.dispose();target.dispose();postMat.dispose();postQuad.geometry.dispose();renderer.dispose();renderer.forceContextLoss();renderer.domElement.remove();}
 const dialog=host.closest('dialog');dialog?.addEventListener('close',dispose);
 function tick(time){if(disposed)return;if(!host.isConnected||(dialog&&!dialog.open)){dispose();return;}camera.zoom=(state.previewScale||1)*(state.zoom||1);camera.updateProjectionMatrix();const rect=host.getBoundingClientRect();if(rect.bottom>0&&rect.top<innerHeight&&rect.right>0&&rect.left<innerWidth){model.animate?.(time);frameModel();drawFrame();host.dataset.yaw=state.yaw.toFixed(4);host.dataset.pitch=state.pitch.toFixed(4);host.dataset.manual=String(state.manual);}}
 let intersecting=true;const intersection=new IntersectionObserver(entries=>{intersecting=entries.some(e=>e.isIntersecting);if(intersecting&&!state.snapshotOnly)scheduler?.request();});intersection.observe(host);
 scheduler=createRenderScheduler({render:tick,active:()=>!!model.animate&&!state.snapshotOnly&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&!disposed&&host.isConnected&&intersecting&&(!dialog||dialog.open)});setNight(state.night);
 if(!state.snapshotOnly)scheduler.request();return {update:updateLook,setNight,dispose,state,invalidate:()=>scheduler.request(),measureClearance:()=>model.measureClearance(),snapshot(){frameModel();drawFrame();const image=document.createElement('canvas');image.width=renderer.domElement.width;image.height=renderer.domElement.height;image.getContext('2d').drawImage(renderer.domElement,0,0);return image;}};
};
