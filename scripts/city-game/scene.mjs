import {residence} from "./residence.mjs"
import {installCoast} from './coastal-light.mjs';
import {decorateMayak} from './mayak.mjs';
import {buildStreetRouteDetails,finishStreetRoute} from './street-route-details.mjs';
import {legacyCrossStreetEast,kremsGround} from './krems-plan.mjs';
import {buildVoskhodDistrict} from './voskhod-district.mjs';
import {library} from './pimenov-plan.mjs';
import {buildPimenovSquare} from './pimenov-square.mjs';
import {districtWindowStorey} from './shop-joinery.mjs';
import {buildQuayShop} from './quay-shops.mjs';
import {detailNeighbourhood} from './neighbourhood-facades.mjs';
import {furnishCrossings} from './quay-street-furniture.mjs';
import {GLTFLoader} from '../../vendor/three/addons/loaders/GLTFLoader.js';
import {buildQuayBlock,quayHeight,quayHouses} from './quayside-block.mjs';
import {createRoadSigns} from './road-signs.mjs';
import {loadUaz,loadVaz} from '../vehicles/road-classics.mjs';
import {addCityCats} from './city-cats.mjs';
import {createHeadlights} from '../stadium-race/headlights.mjs';
import {buildWaterfrontBuilding} from './waterfront-architecture.mjs';
import {buildVillaWaterfront,waterfrontWalkHeight,waterfrontSurfaceHeight} from './villa-waterfront.mjs';
import {animateOwnedWheels} from '../stadium-race/wheel-parts.mjs';
import {loadCityPalms,loadCityTrees} from './city-trees.mjs';
import {buildMetropolis} from './metropolis-view.mjs';
import {nearbyLots,missionSites} from './metropolis.mjs';
import {fleet} from './traffic.mjs';
import {venuePlan,insideVenue,districtDriveways,districtTrees} from './district-plan.mjs';
import {buildDistrict} from './district-details.mjs';
import * as T from '../../vendor/three/three.module.min.js';
import {BUILDINGS,CLUB,HOME,PICKUP,ROAD_X,ROAD_Z,SOLIDS,VILLA,START,ISLAND,landAt} from './world.mjs';
import {createOwnedVehicle} from './vehicle.mjs';
import {createOutdoors} from './outdoors.mjs';
import {buildEstate} from './estate.mjs';
import {buildIsland} from './island.mjs';
import {dressStreets} from './street-details.mjs';
import {buildVilla} from './villa.mjs';
import {createAwardInteraction} from './award-interaction.mjs';
import {buildSculptedCharacter} from '../garage-3d/character-atelier.mjs';
const PI=Math.PI;
export async function createCityScene(canvas,onProgress,garage={}){
 const renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
 const [trees,palms,cafeModel]=await Promise.all([loadCityTrees(),loadCityPalms(),
  new GLTFLoader().loadAsync('assets/city-landscape/mayak-cafe.glb').then(asset=>asset.scene).catch(()=>null)
 ]);
 const scene=new T.Scene();buildMetropolis(scene,trees,palms);scene.background=new T.Color('#ab919e');scene.fog=new T.Fog('#a995a2',145,395);
 const dusk=new T.TextureLoader().load('assets/last-buy-in/optimized/city-coastal-sky-v1.webp',map=>{
  if(scene.background.isColor)scene.background=map;
 });
 dusk.mapping=T.EquirectangularReflectionMapping;dusk.colorSpace=T.SRGBColorSpace;
 const camera=new T.PerspectiveCamera(59,1,.15,420);const hemi=new T.HemisphereLight('#dfeaff','#71805b',1.8);scene.add(hemi);
 const sun=new T.DirectionalLight('#ffd2ad',2.5);sun.position.set(-55,75,-40);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.camera.left=sun.shadow.camera.bottom=-42;sun.shadow.camera.right=sun.shadow.camera.top=42;sun.shadow.camera.far=150;sun.shadow.normalBias=.055;sun.shadow.bias=-.0002;scene.add(sun,sun.target);
 const headlights=createHeadlights(scene);
 const materials=new Map(),batches=new Map(),textures=[dusk],dynamic=[],disposers=[];
 function mergeParts(group,vertex=false){const bins=new Map();for(const child of [...group.children]){if(!child.isMesh)continue;const key=vertex?'all':child.material.uuid;if(!bins.has(key))bins.set(key,[]);bins.get(key).push(child);}for(const parts of bins.values()){if(parts.length<2)continue;const positions=[],normals=[],colors=[],uvs=[],indices=[];let offset=0;for(const m of parts){m.updateMatrix();const g=m.geometry.clone().applyMatrix4(m.matrix),p=g.attributes.position,n=g.attributes.normal,uv=g.attributes.uv;positions.push(...p.array);normals.push(...n.array);if(uv)uvs.push(...uv.array);for(let i=0;i<p.count;i++)colors.push(m.material.color.r,m.material.color.g,m.material.color.b);if(g.index)for(const i of g.index.array)indices.push(offset+i);else for(let i=0;i<p.count;i++)indices.push(offset+i);offset+=p.count;g.dispose();group.remove(m);if(!Object.values(geos).includes(m.geometry))m.geometry.dispose();}const geometry=new T.BufferGeometry();geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3));geometry.setAttribute('normal',new T.Float32BufferAttribute(normals,3));if(uvs.length===offset*2)geometry.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));if(vertex)geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3));geometry.setIndex(indices);const material=vertex?npcMaterial:parts[0].material,mesh=new T.Mesh(geometry,material);mesh.castShadow=mesh.receiveShadow=true;group.add(mesh);}}
 const envCanvas=document.createElement('canvas');envCanvas.width=512;envCanvas.height=256;const env=envCanvas.getContext('2d'),gradient=env.createLinearGradient(0,0,0,256);gradient.addColorStop(0,'#697e9f');gradient.addColorStop(.48,'#c8a1aa');gradient.addColorStop(.53,'#d9d7b8');gradient.addColorStop(1,'#465343');env.fillStyle=gradient;env.fillRect(0,0,512,256);env.fillStyle='#fff2ce';env.fillRect(80,70,28,38);const environment=new T.CanvasTexture(envCanvas);environment.mapping=T.EquirectangularReflectionMapping;environment.colorSpace=T.SRGBColorSpace;textures.push(environment);scene.environment=environment;scene.environmentIntensity=.55;
 const surfaces=[];
 function registerSurface(x,z,w,d,y){surfaces.push({x,z,w:w/2,d:d/2,y});}
 function groundHeight(x,z){
  let height=Math.max(z<-109?.04:waterfrontSurfaceHeight(x,z),quayHeight(x,z));
  for(const p of surfaces)if(Math.abs(x-p.x)<=p.w&&Math.abs(z-p.z)<=p.d)height=Math.max(height,p.y);
  return height;
 }
 registerSurface(87,160,16,15,.041);
 const outdoors=createOutdoors(scene,textures,registerSurface,trees,palms);
 const classicsLoading=Promise.all([loadUaz(),loadVaz()]);
 const cats=addCityCats(scene,textures,disposers,(x,z)=>Math.max(groundHeight(x,z),waterfrontWalkHeight(x,z)));
 const npcMaterial=new T.MeshStandardMaterial({vertexColors:true,roughness:.85});
 const facadeColors=new Set(BUILDINGS.map(b=>b.color));
 const mat=(color,emissive=false)=>{const key=color+emissive;if(!materials.has(key)){const glass=['#345b65','#365c61'].includes(color);const material=glass?new T.MeshPhysicalMaterial({color:'#6c8991',metalness:.35,roughness:.15,clearcoat:1,clearcoatRoughness:.13}):new T.MeshStandardMaterial({color,roughness:.82,metalness:.03,...(facadeColors.has(color)?{map:outdoors.facadeMap,bumpMap:outdoors.facadeMap,bumpScale:.035}:{}),...(emissive?{emissive:color,emissiveIntensity:.6}:{})});materials.set(key,material);}return materials.get(key);};
 const geos={box:new T.BoxGeometry(1,1,1),cyl:new T.CylinderGeometry(1,1,1,10),cone:new T.ConeGeometry(1,1,7),ball:new T.SphereGeometry(1,10,7)};
 const dummy=new T.Object3D();
 function batch(type,color,x,y,z,sx,sy,sz,ry=0,rz=0,emissive=false){const key=type+color+emissive;if(!batches.has(key))batches.set(key,{type,color,emissive,items:[]});batches.get(key).items.push([x,y,z,sx,sy,sz,ry,rz]);}
 const box=(color,x,y,z,w,h,d,ry=0)=>{
  if(!ry&&w>=2&&d>=2&&h<=.6&&y+h/2<=.45)registerSurface(x,z,w,d,y+h/2);
  return batch('box',color,x,y,z,w,h,d,ry);
 };
 const cylinder=(color,x,y,z,r,h,ry=0,rz=0)=>batch('cyl',color,x,y,z,r,h,r,ry,rz);
 function label(text,x,y,z,w=8,h=2,ry=0,bg='#123b3e',fg='#f2d294'){
  const c=document.createElement('canvas');c.width=Array.from(text).length<=2?256:1024;c.height=256;const ctx=c.getContext('2d');ctx.fillStyle=bg;ctx.fillRect(0,0,c.width,256);ctx.strokeStyle=fg;ctx.lineWidth=8;ctx.strokeRect(12,12,c.width-24,232);ctx.fillStyle=fg;ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=c.width===256?'180px Georgia':'800 105px Arial';ctx.fillText(text,c.width/2,137,c.width-60);const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;textures.push(map);const m=new T.MeshStandardMaterial({map,emissive:'#ffffff',emissiveMap:map,emissiveIntensity:.3,roughness:.7,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2});const mesh=new T.Mesh(new T.PlaneGeometry(w,h),m);mesh.position.set(x,y,z);mesh.rotation.y=ry;scene.add(mesh);dynamic.push(mesh);return mesh;
 }
 const roadSign=createRoadSigns({scene,textures,box,cylinder,groundHeight});
 for(const {approach,number,name} of missionSites){
  roadSign(approach.x+12,approach.z+12,[[number+' · '+name]],{width:2.6});
 }
 function groundTexture(kind){const c=document.createElement('canvas');c.width=c.height=256;const ctx=c.getContext('2d');ctx.fillStyle=kind==='road'?'#4a5154':'#c7bca7';ctx.fillRect(0,0,256,256);let seed=77;for(let i=0;i<12000;i++){seed=(seed*1664525+1013904223)>>>0;ctx.fillStyle=seed%2?'#ffffff0a':'#0000000c';ctx.fillRect(seed%256,(seed>>>8)%256,1,1);}if(kind==='pave'){ctx.strokeStyle='#968e7d66';ctx.lineWidth=2;for(let i=0;i<256;i+=32){ctx.beginPath();ctx.moveTo(i,0);ctx.lineTo(i,256);ctx.moveTo(0,i);ctx.lineTo(256,i);ctx.stroke();}}const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;t.repeat.set(kind==='road'?4:36,kind==='road'?45:36);textures.push(t);return t;}
 const pave=new T.Mesh(new T.PlaneGeometry(216,200),new T.MeshStandardMaterial({map:groundTexture('pave'),roughness:1}));pave.rotation.x=-PI/2;pave.position.set(10,-.04,-9);pave.receiveShadow=true;scene.add(pave);dynamic.push(pave);
 const asphalt=groundTexture('road');
 function road(x,z,w,d,top=.025){registerSurface(x,z,w,d,top);const mesh=new T.Mesh(new T.BoxGeometry(w,.05,d),new T.MeshStandardMaterial({map:asphalt,roughness:1}));mesh.position.set(x,top-.025,z);mesh.receiveShadow=true;scene.add(mesh);dynamic.push(mesh);}
 for(const x of ROAD_X){road(x,-9,14,208);for(const sign of [-1,1]){
  const cuts=x===0&&sign===1||x===72&&sign===-1?[[36.9,41.3],[45.1,49.6]]:x===72&&sign===1?[[-110.3,-107.0],[-67.8,-64.3],[-60.8,-57.4],[-54.7,-28.33],[26.4,29.3],[57.9,60.8]]:[];
  let start=-113;
  for(const [lo,hi] of [...cuts,[95,95]]){
   box('#d8cbb2',x+sign*7.3,.08,(start+lo)/2,.4,.2,lo-start);start=hi;
  }
 }for(let z=-105;z<91;z+=8)if(!ROAD_Z.some(v=>Math.abs(z-v)<10))box('#f0dfb5',x,.033,z,.12,.012,3.7);}
 function horizontalCurb(z,side){const cuts=z===70&&side===-1?districtDriveways(BUILDINGS).filter(d=>d.end>60).map(d=>[d.x-d.width/2-.2,d.x+d.width/2+.2]).sort((a,b)=>a[0]-b[0]):[];const end=z===-75?64.7:95;let start=-97;for(const [a,b]of cuts){if(a>start)box('#d8cbb2',(start+a)/2,.08,z+side*7.3,a-start,.2,.4);box('#c6bda2',(a+b)/2,.015,z+side*7.3,b-a,.04,.6);start=b;}if(start<end)box('#d8cbb2',(start+end)/2,.08,z+side*7.3,end-start,.2,.4);}
 for(const z of ROAD_Z){const end=z===-75?legacyCrossStreetEast:95;road((end-97)/2,z,end+97,14,.03);for(const sign of [-1,1])horizontalCurb(z,sign);for(let x=-90;x<end-2;x+=8)if(!ROAD_X.some(v=>Math.abs(x-v)<10))box('#f0dfb5',x,.04,z,3.7,.012,.12);}
 for(const x of ROAD_X)for(const z of ROAD_Z){if(x===72&&z===-75)continue;road(x,z,16,16,.035);for(let i=-5;i<=5;i+=2){for(const side of [-1,1]){box('#e9e1cf',x+i,.05,z+side*10,1.1,.02,3);box('#e9e1cf',x+side*10,.05,z+i,3,.02,1.1);}}}
 // Mounted on the verge, facing drivers coming from the villa.
 roadSign(47,111.4,[['ЦЕНТР','right']]);
 roadSign(82,79,[['ГПНТБ','up'],['ул. Кирова','up']],{width:2.15});
 roadSign(66,51,[['ул. Восход','left'],['ГПНТБ','right']],{width:2});
 roadSign(82,11,[['КЛУБ','left'],['ПОРТ','up'],['МОСКОВСКАЯ','up']]);
 roadSign(77.05,-62.7,[['КРЕМС','right'],['ПАРКОВКА','right']],{width:2.15});
 const customFacades=new Set();
 // Textured façades, recessed glazing, balcony rails and entrances give buildings scale.
 for(const [index,b]of BUILDINGS.entries()){
  if(b===library){customFacades.add(b);continue;}
  detailNeighbourhood(b,{box,batch,cylinder,label});
  const business=venuePlan(b);
  if(!business&&buildWaterfrontBuilding(b,{scene,mat,mergeParts})){customFacades.add(b);continue;}
  districtWindowStorey(b,{scene,box,mat,mergeParts});
  const entryDepth=business?.depth||0;
  box(b.color,b.x,2,b.z-entryDepth/2,b.w,4,b.d-entryDepth);
  if(!business)box('#7f8b84',b.x,.52,b.z,b.w+.3,1.04,b.d+.3);box('#e7dbc7',b.x,b.h-.2,b.z,b.w+.65,.4,b.d+.65);
  const floors=Math.floor(b.h/3.7);for(let f=business?1:0;f<floors;f++){const y=2.6+f*3.7;if(f>0){box('#c5c1b2',b.x,y-1.5,b.z,b.w+.12,.09,b.d+.12);}for(let side=0;side<4;side++){const front=side<2,sign=side%2===0?1:-1,count=Math.floor((front?b.w:b.d)/3.5);for(let n=0;n<count;n++){const offset=(n-(count-1)/2)*3.5,xx=front?b.x+offset:b.x+sign*(b.w/2+.06),zz=front?b.z+sign*(b.d/2+.06):b.z+offset;const lit=(n+f+index)%9===0;
  if(f!==1||side!==0){
  box('#303d3d',xx,y,zz,front?1.95:.12,2.2,front?.12:1.95);box(lit?'#ccb883':'#345b65',front?xx:xx+sign*.09,y,front?zz+sign*.09:zz,front?1.58:.06,1.84,front?.06:1.58);box('#d7d1bd',xx,y-1.13,zz,front?2.1:.26,.13,front?.26:2.1);box('#9eaca6',front?xx:xx+sign*.13,y,front?zz+sign*.13:zz,front?.045:.07,1.84,front?.07:.045);
  }
  if(f%2===1&&n%3===0){box('#c2bba8',front?xx:xx+sign*.65,y-.95,front?zz+sign*.65:zz,front?2.55:1.4,.16,front?1.4:2.55);for(const railY of [y-.15,y-.85])box('#4e5d57',front?xx:xx+sign*1.22,railY,front?zz+sign*1.22:zz,front?2.5:.06,.055,front?.06:2.5);for(let j=-2;j<=2;j++)box('#4e5d57',front?xx+j*.55:xx+sign*1.22,y-.5,front?zz+sign*1.22:zz+j*.55,.045,.7,.045);}
  }}}
  if(business?.venue.type==='hotel'){
   for(const dx of [-1,0,1]){
    const height=4.7-Math.abs(dx)*1.2;
    box('#d59f90',b.x+dx*.85,b.h+height/2-.2,b.z+b.d*.32,.7,height,.9);
    batch('box','#a9dacf',b.x+dx*.85,b.h+height/2-.2,b.z+b.d*.32+.47,.14,height-.18,.045,0,0,true);
   }
  }
  if(!business){
  const frontZ=b.z+b.d/2+.16;box('#3c4d48',b.x,1.5,frontZ,2.2,3,.15);box('#203637',b.x,1.5,frontZ+.1,1.8,2.7,.1);box('#beaf86',b.x+.6,1.4,frontZ+.19,.06,.45,.06);box('#a6a48f',b.x,3.18,frontZ+.6,3.5,.18,1.6);
  if(b.name)label(b.name,b.x,4.2,frontZ+.2,Math.min(b.w-2,16),1.2);
  }
  for(const sign of [-1,1]){box('#83918b',b.x+sign*(b.w/2-.12),b.h+.45,b.z,.18,.9,b.d);box('#83918b',b.x,b.h+.45,b.z+sign*(b.d/2-.12),b.w,.9,.18);}for(let i=0;i<2;i++){box('#7b8781',b.x-3+i*6,b.h+.75,b.z,2,1.5,2);box('#43524f',b.x-3+i*6,b.h+1.54,b.z,2.08,.08,2.08);}
 }
 dressStreets({box,cylinder,batch,label,customFacades});
 buildDistrict({buildings:BUILDINGS,scene,textures,box,cylinder,batch,label,outdoors,mergeParts});
 onProgress('Открываем TWO ACES…');
 // The starting club is an actual walkable interior, open roof for the follow camera.
 box('#234d49',-24,.13,-23,30,.25,24);for(const [x,z,w,d]of [[-39,-23,.55,24],[-9,-23,.55,24],[-24,-35,30,.55],[-33,-11,12,.55],[-15,-11,12,.55]]){box('#1c4945',x,3.6,z,w,7.2,d);box('#d4ae62',x,7.3,z,w+.1,.25,d+.1);}
 for(const x of [-36,-30,-18,-12]){box('#d4ae62',x,3.5,-10.65,.28,7,.4);box('#163b3b',x,2.9,-10.8,3.5,4,.14);}
 box('#184840',-24,6.5,-10.5,10,2,.6);label('ЯХТ-КЛУБ',-24,6.5,-10.17,9,1.8);box('#e1bf79',-24,5.4,-8.5,13,.2,5);for(const x of [-29.8,-18.2])cylinder('#d5ba7e',x,2.7,-7,.18,5.4);
 box('#755444',-32,1.1,-28,9,2.2,2);box('#d2af68',-32,2.25,-28,9.4,.14,2.3);box('#3d6560',-32,3.8,-34.6,10,2.5,.3);label('ГОСТЕВАЯ',-32,3.8,-34.42,9.5,2.1);box('#315550',-17,1.1,-27,4,2.2,5);
 box('#bfa36b',-24,.27,-23,3,.015,22);box('#244b44',-24,.28,-23,2.84,.015,22);
 for(const [x,z]of [[-30,-20],[-16,-19]]){cylinder('#3e2f23',x,.6,z,.3,1.2);cylinder('#183d36',x,1.3,z,2, .2);cylinder('#d2b46e',x,1.22,z,2.12,.12);for(let i=0;i<4;i++){const a=i*PI/2;const xx=x+Math.sin(a)*2.7,zz=z+Math.cos(a)*2.7;box('#4b3830',xx,.55,zz,.9,1,.9);box('#7e5143',xx,1,zz,.82,.16,.82);box('#7e5143',xx+Math.sin(a)*.32,1.4,zz+Math.cos(a)*.32,.95,.75,.16,a);box('#f3e4c2',x+.5,1.42,z,.42,.015,.62,.25);for(let n=0;n<3;n++)cylinder('#cea55e',x-.6,1.43+n*.07,z+.3,.17,.06); }}
 for(const x of [-35,-13]){box('#b49350',x,1,-7,2,2,2);palm(x,-7,6,2);}
 // Keep the doorway clear for the chase camera; the HUD already marks the exit.
 // Port buildings, shipping yard, crane, quay and water.
 box('#2a7377',88,2,-14,12,4,10);
 for(let x=82.5;x<94;x+=.8)box('#b7b0a0',x,2,-8.98,.08,3.6,.04);
 for(let z=-45;z<=83;z+=5){if(z>61&&z<78)continue;cylinder('#536c6d',118.5,.8,z,.09,1.6);box('#657b79',118.5,1.4,z+2.5,.1,.09,5);}
 box('#bcaa8b',120,.04,28.5,4,.6,147);box('#4e7174',123,-1.2,28.5,2,3,147);
 for(const x of [108,117]){cylinder('#d4a257',x,10,-98,.6,20);box('#d4a257',x,15,-95,.55,.5,17);}box('#d4a257',112.5,20,-99,15,.8,1);box('#617a7a',112.5,17,-88,.1,6,.1);
 const seaGeo=new T.PlaneGeometry(9000,9000,48,40);seaGeo.rotateX(-PI/2);const sea=new T.Mesh(seaGeo,new T.MeshStandardMaterial({color:'#368b91',roughness:.27,metalness:.42,transparent:true,opacity:.92}));sea.position.set(160,-.8,30);scene.add(sea);dynamic.push(sea);const seaPos=seaGeo.attributes.position,seaBase=Float32Array.from(seaPos.array);
 for(let i=0;i<16;i++){const x=151+(i%5)*21,z=-95+Math.floor(i/5)*61;if(landAt(x,z))continue;box('#dbe4ce',x,1,z,2,.5,6);box('#436b77',x,1.7,z-1,1.5,1.2,2);cylinder('#cbb993',x,4,z,.06,6);}
 // Park at the southwest. Repeated palms and café objects share instanced geometry.
 outdoors.lawnRect(-47,55,20,13,.085);outdoors.lawnRect(31,54,31,12,.085);
 function palm(x,z,height=8,base=groundHeight(x,z)){if(z>=35&&z<=52&&x>=-135&&x<=74)return;if(x>=-135&&x<=122&&z>=8&&z<=68){outdoors.tree(x,z,height);return;}outdoors.palm(x,z,height,base);}

 for(let z=-97;z<90;z+=21){for(const x of [11,60,94])if(!(x===94&&z>25&&z<63)&&!ROAD_Z.some(v=>Math.abs(z-v)<9)&&!ROAD_X.some(v=>Math.abs(x-v)<9)&&!(x===94&&z<-45)&&!(Math.abs(x-VILLA.x)<VILLA.w/2+4&&Math.abs(z-VILLA.z)<VILLA.d/2+4)&&!BUILDINGS.some(b=>Math.abs(x-b.x)<b.w/2+2&&Math.abs(z-b.z)<b.d/2+2))palm(x,z,7+Math.sin(z)*1.5);}
 for(const [x,z]of [[-56,14],[-56,61],[-5,55],[9,60],[63,55],[-56,-68],[58,-88]])palm(x,z,8);
 for(let z=-97;z<84;z+=27){for(const x of [-10,82]){cylinder('#496465',x,3.4,z,.09,6.8);box('#496465',x+1,6.7,z,2,.12,.12);batch('box','#ffe1a3',x+1.7,6.62,z,.65,.12,.35,0,0,true);}}

 for(const [x,z]of [[-51,11],[11,-13],[62,14],[11,60]]){cylinder('#284e4b',x,.65,z,.35,1.3);cylinder('#daa759',x,1.33,z,.39,.08);}
 for(const [x,z]of districtTrees)outdoors.tree(x,z,5.5+Math.abs(x)%3);
 // Small green courtyards carry the avenue view through to the waterfront buildings.
 for(const z of [16]){
  outdoors.lawnRect(92,z,8,15,.026);
  outdoors.paving(92,z,7.8,1.25,.045);
  for(const dz of [-5,5])outdoors.tree(92,z+dz,5.4+(z+dz)%3*.35);
  for(const dz of [-6.3,6.3])outdoors.shrub(95,z+dz,.68,.025);
 }

 batch('ball','#ffdfaa',140,45,-170,13,13,13,0,0,true);
 road(106.5,70,23,14);
 buildVoskhodDistrict({scene,box,cylinder,label,outdoors});
 const animateFountains=buildPimenovSquare({scene,box,cylinder,label,outdoors});
 buildIsland({scene,box,cylinder,batch,label,roadSign,textures,outdoors});
 const estate=buildEstate({scene,box,cylinder,batch,label,textures,outdoors});
 const shopGlass=new T.MeshPhysicalMaterial({color:'#b6ccca',metalness:.28,roughness:.16,transparent:true,opacity:.19,depthWrite:false});
 const paneGeometry=new T.PlaneGeometry(1,1);
 function glaze(x,y,z,w,h,yaw){
  const pane=new T.Mesh(paneGeometry,shopGlass);
  pane.position.set(x,y,z);pane.scale.set(w,h,1);pane.rotation.y=yaw;scene.add(pane);
 }
 if(cafeModel){
  const cafe=quayHouses[0];
  cafeModel.position.set(cafe.x,0,cafe.z);
  cafeModel.name='Кафе Маяк';
  cafeModel.traverse(mesh=>{
   if(!mesh.isMesh)return;
   mesh.castShadow=!mesh.material.transparent;mesh.receiveShadow=true;
   if(mesh.material.map){
    mesh.material.map.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
    textures.push(mesh.material.map);
   }
  });
  scene.add(cafeModel);
 }
 const updateCrossings=furnishCrossings({scene,box,cylinder});
 decorateMayak({box,cylinder,label},garage.hall);
 buildQuayBlock({box,cylinder,label,outdoors,glaze,cafeModel,
  buildShop:b=>buildQuayShop(b,{scene,box,cylinder,batch,label,glaze,textures,mergeParts})});
 const waterfrontMeshes=buildVillaWaterfront({scene,box,cylinder,batch,label,roadSign,outdoors,mergeParts,registerSurface});
 buildStreetRouteDetails({scene,box,batch,cylinder,groundHeight});
 finishStreetRoute({box,cylinder,batch,outdoors,groundHeight});
 // Commit all static architecture to material/shape batches.
 const villa=buildVilla({box,cylinder,batch,label,scene,textures,hall:garage.hall});
 const awards=createAwardInteraction({root:villa.root,scene,camera,canvas});
 outdoors.flush();
 trees?.flush(scene,textures);
 palms?.flush(scene,textures);
 const staticMeshes=[];for(const b of batches.values()){const mesh=new T.InstancedMesh(geos[b.type],mat(b.color,b.emissive),b.items.length);for(let i=0;i<b.items.length;i++){const [x,y,z,sx,sy,sz,ry,rz]=b.items[i];dummy.position.set(x,y,z);dummy.scale.set(sx,sy,sz);dummy.rotation.set(0,ry,rz);dummy.updateMatrix();mesh.setMatrixAt(i,dummy.matrix);}mesh.castShadow=true;mesh.receiveShadow=true;mesh.computeBoundingSphere();scene.add(mesh);staticMeshes.push(mesh);}
 const [updateCats]=await Promise.all([cats,villa.ready]);
 onProgress('Манки выходит в город…');
 const look={...garage.look};
 const defaultClothes=!look.suit||look.suit==='none';
 if(defaultClothes){
  look.suit='emeraldBomber';
  look.body='bodyNormal';
 }
 if(!look.pants||look.pants==='boxers')look.pants='indigoJeans';
 if(!look.shoes||look.shoes==='none')look.shoes='ivoryLow';
 const hero=await buildSculptedCharacter(window.PokerGarage,look,{streetFinish:defaultClothes,streetSilhouette:true});
 const avatar=new T.Group();hero.root.scale.setScalar(.60);hero.root.position.y=1.12;
 avatar.add(hero.root);scene.add(avatar);disposers.push(()=>hero.dispose());
 // A small NPC cast uses low-poly meshes, with the same chimp facial features.
 function person(color){const g=new T.Group(),parts={};function piece(geo,m,x,y,z,sx=1,sy=1,sz=1,parent=g){const o=new T.Mesh(geo,mat(m));o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.castShadow=true;parent.add(o);return o;}
 piece(geos.ball,color,0,1.05,0,.32,.45,.2);piece(geos.ball,'#58402e',0,1.67,0,.24,.27,.21);piece(geos.ball,'#b9956f',0,1.59,.18,.19,.12,.12);for(const sign of [-1,1]){piece(geos.ball,'#a68564',sign*.25,1.67,0,.09,.12,.07);piece(geos.ball,'#161e1c',sign*.085,1.72,.195,.028,.03,.025);const leg=new T.Group();leg.position.set(sign*.15,.82,0);g.add(leg);piece(geos.box,'#2b3839',0,-.32,0,.2,.65,.2,leg);piece(geos.box,'#e0d2ae',0,-.65,.07,.23,.12,.34,leg);parts[sign<0?'leftLeg':'rightLeg']=leg;const arm=new T.Group();arm.position.set(sign*.34,1.3,0);g.add(arm);piece(geos.ball,color,0,-.18,0,.12,.29,.12,arm);piece(geos.ball,'#a68564',0,-.45,.03,.1,.12,.09,arm);parts[sign<0?'leftArm':'rightArm']=arm;}mergeParts(g,true);for(const part of Object.values(parts))mergeParts(part,true);return {root:g,parts};}
 label('♠ TWO ACES ♠',HOME.x-7.8,6.5,HOME.z,18,3,Math.PI/2);
 label('ПОРТ · СКЛАД 04',PICKUP.x+10.5,7,PICKUP.z,15,2.5,-Math.PI/2);
 const roma=person('#e4d4ae');roma.root.position.set(HOME.x-3,0,HOME.z+.2);roma.root.rotation.y=0;scene.add(roma.root);
 const waiter=person('#f3e8d5');
 waiter.root.name='Официант кафе Маяк';
 waiter.root.position.set(66.75,.31,111.35);
 waiter.root.rotation.y=Math.PI;
 function waiterPart(geometry,color,x,y,z,w,h,d){
  const mesh=new T.Mesh(geometry,mat(color));
  mesh.position.set(x,y,z);mesh.scale.set(w,h,d);waiter.root.add(mesh);
 }
 waiterPart(geos.box,'#28463d',0,.89,.18,.45,.62,.07);
 waiter.parts.rightArm.rotation.x=-1.24;
 waiterPart(geos.cyl,'#b69a6c',.34,1.18,.47,.255,.034,.255);
 waiterPart(geos.cyl,'#fff0d3',.34,1.26,.47,.067,.13,.067);
 scene.add(waiter.root);
 const pedestrians=[];for(let i=0;i<10;i++){const p=person(['#416b71','#c18961','#a6b589','#624e64'][i%4]);p.root.position.set(i<5?10:63.3,0,-62+(i%5)*27);p.offset=i*3;pedestrians.push(p);scene.add(p.root);}
 for(const [x,z,range,offset,color] of [[79.4,96,8,1,'#976343'],[80.5,103,7,9,'#476b72'],[65.45,87,6,5,'#88566e']]){
  const p=person(color);p.route={z,range};p.offset=offset;
  p.root.position.set(x,.31,z);scene.add(p.root);pedestrians.push(p);
 }
 // A few seated customers animate the terraces without obstructing their central walkway.
 const cafeGuests=[];
 for(const b of BUILDINGS){const p=venuePlan(b);if(!p||!['cafe','bistro'].includes(p.venue.type))continue;const seats=p.items.filter(f=>f.kind==='patio-chair').filter((_,i)=>i===0||i===5);
  for(const [index,seat]of seats.entries()){
   const guest=person(index?'#a08a69':'#577478');guest.root.position.set(seat.x,-.3,seat.z);guest.root.rotation.y=seat.x<b.x?PI/2:-PI/2;guest.parts.leftLeg.visible=guest.parts.rightLeg.visible=false;
   const legs=new T.Group();for(const side of [-1,1])for(const [w,h,d,x,y,z,color]of [[.2,.18,.55,side*.15,.82,.25,'#2b3839'],[.18,.45,.18,side*.15,.575,.5,'#2b3839'],[.23,.1,.32,side*.15,.35,.6,'#d4c9ae']]){const mesh=new T.Mesh(geos.box,mat(color));mesh.scale.set(w,h,d);mesh.position.set(x,y,z);mesh.castShadow=true;legs.add(mesh);}mergeParts(legs,true);guest.root.add(legs);guest.parts.leftArm.rotation.x=-.55;guest.parts.rightArm.rotation.x=-.8;cafeGuests.push(guest);scene.add(guest.root);
  }
 }
 function car(color,police=false,kind){const g=new T.Group(),wheels=[],frontWheels=[],tail=mat('#d45945',true).clone();const paint=new T.MeshStandardMaterial({color,metalness:.42,roughness:.3}),glass=new T.MeshStandardMaterial({color:'#365c61',metalness:.15,roughness:.18,transparent:true,opacity:.58,depthWrite:false});dynamic.push({material:paint},{material:glass});function part(w,h,d,m,x,y,z){const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;g.add(o);return o;}
 const shell=new T.Shape(),w=2.16,d=4.6,r=.28; shell.moveTo(-w/2+r,-d/2);shell.lineTo(w/2-r,-d/2);shell.quadraticCurveTo(w/2,-d/2,w/2,-d/2+r);shell.lineTo(w/2,d/2-r);shell.quadraticCurveTo(w/2,d/2,w/2-r,d/2);shell.lineTo(-w/2+r,d/2);shell.quadraticCurveTo(-w/2,d/2,-w/2,d/2-r);shell.lineTo(-w/2,-d/2+r);shell.quadraticCurveTo(-w/2,-d/2,-w/2+r,-d/2);const body=new T.Mesh(new T.ExtrudeGeometry(shell,{depth:.36,bevelEnabled:true,bevelThickness:.06,bevelSize:.06,bevelSegments:2,curveSegments:4}),paint);body.rotation.x=-PI/2;body.position.y=.55;body.castShadow=true;g.add(body);part(2.05,.16,4.5,mat('#c8a66a'),0,.48,0);
 const cabin=new T.BufferGeometry(),vertices=[-.98,.93,-1.65,.98,.93,-1.65,.98,.93,1.0,-.98,.93,1.0,-.79,1.55,-1.15,.79,1.55,-1.15,.79,1.55,.25,-.79,1.55,.25];cabin.setAttribute('position',new T.Float32BufferAttribute(vertices,3));cabin.setIndex([0,4,5,0,5,1,1,5,6,1,6,2,2,6,7,2,7,3,3,7,4,3,4,0,4,7,6,4,6,5]);cabin.computeVertexNormals();const cabinMesh=new T.Mesh(cabin,glass);cabinMesh.castShadow=true;g.add(cabinMesh);part(1.66,.12,1.5,paint,0,1.56,-.45);part(2.06,.17,1.5,paint,0,.98,1.45);part(2.06,.17,.7,paint,0,.98,-1.95);
 for(const sign of [-1,1]){part(.08,.56,.1,paint,sign*.87,1.25,-.25);const rear=part(.085,.77,.095,paint,sign*.87,1.25,-1.42);rear.rotation.x=.66;const front=part(.085,.96,.095,paint,sign*.87,1.25,.63);front.rotation.x=-.88;part(.1,.06,.28,mat('#decba1'),sign*1.12,.9,-.15);part(.25,.14,.35,paint,sign*1.19,1.11,.58);part(.65,.16,.06,mat('#ffe6b1',true),sign*.68,.8,2.33);part(.67,.13,.06,tail,sign*.68,.8,-2.33);for(const z of [-1.42,1.42]){const pivot=new T.Group();pivot.position.set(sign*1.09,.43,z);g.add(pivot);const tire=new T.Mesh(new T.CylinderGeometry(.43,.43,.27,16),mat('#222b2c'));tire.rotation.z=PI/2;pivot.add(tire);const rim=new T.Mesh(new T.CylinderGeometry(.27,.27,.282,12),mat('#d9b572'));rim.rotation.z=PI/2;pivot.add(rim);wheels.push(pivot);if(z>0)frontWheels.push(pivot);}}
 for(const x of [-.47,.47]){part(.62,.3,.65,mat('#263d3b'),x,.68,-.25);part(.62,.6,.16,mat('#263d3b'),x,.96,-.62);part(.4,.18,.14,mat('#263d3b'),x,1.3,-.62);}
 part(1.1,.18,.07,mat('#1f2b2d'),0,.77,2.36);part(.6,.13,.07,mat('#e3d8b6'),0,.62,-2.37);if(kind==='taxi')part(.74,.26,.32,mat('#ffe7a0',true),0,1.75,-.35);if(kind==='van'){part(2.1,1.36,2.85,paint,0,1.55,-.76);part(.045,.95,.04,mat('#34454a'),0,1.54,-2.2);}if(police){part(1.4,.12,.35,mat('#273c44'),0,1.62,-.3);for(const sign of [-1,1])part(.55,.18,.35,mat(sign<0?'#477ee8':'#f75a53',true),sign*.4,1.76,-.3);}mergeParts(g);for(const w of wheels)mergeParts(w,true);return {root:g,wheels,frontWheels,tail};}
 onProgress('Вывозим машину из гаража…');const playerCar=await createOwnedVehicle(garage.look||window.PokerGarage.defaults);animateOwnedWheels(playerCar);const [uaz,vaz]=await classicsLoading;for(const classic of [uaz,vaz])if(classic)disposers.push(classic.dispose);const classics={uaz,vaz};const traffic=fleet.map(v=>classics[v.kind]?.(v.color)||car(v.color,false,v.kind)),police=car('#dce4de',true);scene.add(playerCar.root,police.root,...traffic.map(t=>t.root));
 const metropolitanCars=Array.from({length:9},(_,i)=>{const color=['#648b91','#d7ae6a','#aa7368','#91a38d'][i%4];if(i===1||i===6)return uaz?.(color)||car(color);if(i===2||i===7)return vaz?.(color)||car(color);return car(color);});
 for(const v of metropolitanCars){scene.add(v.root);v.root.visible=false;}
 // Case and rotating marker exist in the scene, never baked into a background.
 const caseGroup=new T.Group();caseGroup.position.set(PICKUP.x,.7,PICKUP.z);scene.add(caseGroup);function casePart(w,h,d,c,x,y,z){const o=new T.Mesh(new T.BoxGeometry(w,h,d),mat(c));o.position.set(x,y,z);o.castShadow=true;caseGroup.add(o);}casePart(1.2,.7,.45,'#28544a',0,0,0);casePart(1.23,.08,.48,'#dcba78',0,.16,0);for(const x of [-.4,.4])casePart(.09,.22,.48,'#d6b574',x,.02,0);casePart(.4,.08,.08,'#dcba78',0,.51,0);for(const x of [-.2,.2])casePart(.06,.16,.08,'#dcba78',x,.43,0);
 const marker=new T.Group();const ring=new T.Mesh(new T.TorusGeometry(2,.085,8,48),new T.MeshBasicMaterial({color:'#ffd27c',transparent:true,opacity:.85}));ring.rotation.x=-PI/2;ring.position.y=.14;marker.add(ring);const arrow=new T.Mesh(new T.ConeGeometry(.45,.8,4),new T.MeshBasicMaterial({color:'#ffe0a1'}));arrow.rotation.z=PI;arrow.position.y=3.5;marker.add(arrow);scene.add(marker);
 const clubRing=new T.Mesh(new T.TorusGeometry(2,.06,6,40),new T.MeshBasicMaterial({color:'#80c9bc',transparent:true,opacity:.65}));clubRing.rotation.x=-PI/2;clubRing.position.set(HOME.x,.12,HOME.z);scene.add(clubRing);dynamic.push(ring,arrow,clubRing);
 const contactCanvas=document.createElement('canvas');
 contactCanvas.width=contactCanvas.height=64;
 const contact=contactCanvas.getContext('2d'),falloff=contact.createRadialGradient(32,32,2,32,32,31);
 falloff.addColorStop(0,'#ffffffb5');falloff.addColorStop(.42,'#ffffff76');falloff.addColorStop(1,'#ffffff00');
 contact.fillStyle=falloff;contact.fillRect(0,0,64,64);
 const contactMap=new T.CanvasTexture(contactCanvas);
 textures.push(contactMap);
 const shadowBlob=new T.Mesh(new T.PlaneGeometry(1.1,1.05),new T.MeshBasicMaterial({map:contactMap,color:'#162722',transparent:true,opacity:.42,depthWrite:false}));
 shadowBlob.rotation.x=-PI/2;scene.add(shadowBlob);dynamic.push(shadowBlob);
 const cameraRay=new T.Raycaster(),rayOrigin=new T.Vector3(),desired=new T.Vector3(),lookAt=new T.Vector3(),orbit={yaw:0,pitch:.2,distance:6.2};let walk=0,stride=0,jog=0,previousX=START.x,previousZ=START.z,previousSimulationTime=0,disposed=false;

 function fit(){const w=canvas.clientWidth,h=canvas.clientHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.fov=w<h?64:58;camera.updateProjectionMatrix();}fit();
 let frameCount=0,lastShadowTime=-Infinity;
 const shadowOffset=new T.Vector3(-40,70,-35);
 const updateResidence=residence(scene,textures)
 const coast=installCoast({scene,textures,mergeParts,sun,hemi,shadowOffset,sea,...waterfrontMeshes})
 disposers.push(coast.dispose)
 const shadowRight=new T.Vector3(0,1,0).cross(shadowOffset).normalize();
 const shadowUp=shadowOffset.clone().cross(shadowRight).normalize();
 const shadowTarget=new T.Vector3(),shadowCar=new T.Vector3(Infinity,Infinity,Infinity);
 let shadowYaw,shadowSteer;
 const cameraSolids=SOLIDS.map(b=>({...b,h:b.h??(BUILDINGS.find(v=>Math.abs(v.x-(b.minX+b.maxX)/2)<.1&&Math.abs(v.z-(b.minZ+b.maxZ)/2)<.1)?.h||7)}));
 renderer.shadowMap.autoUpdate=false;
 function render(s,dt,objective,intro=false){if(disposed)return;coast.update(s.time);updateResidence(s.driving?s.car:s.player,coast.mode);updateCrossings(s.time);animateFountains(s.time);waiter.root.rotation.y=Math.PI+.48*Math.sin(s.time*.58);const simulationDt=Math.max(0,s.time-previousSimulationTime);previousSimulationTime=s.time;const pos=s.driving?s.car:s.player,moving=Math.hypot(pos.x-previousX,pos.z-previousZ)/Math.max(dt,.001);previousX=pos.x;previousZ=pos.z;if(simulationDt>0){
   const target=s.driving?0:Math.min(1,moving/4.5);
   stride+=(target-stride)*(1-Math.exp(-simulationDt*15));
   const running=s.driving?0:T.MathUtils.smoothstep(moving,4.8,7);
   jog+=(running-jog)*(1-Math.exp(-simulationDt*12));
   if(!s.driving)walk+=Math.min(moving,8)*simulationDt*(2.64-.54*jog);
  }avatar.visible=!s.driving||!playerCar.closedCabin;const onKremsBlock=s.player.x>=kremsGround.minX&&s.player.x<=kremsGround.maxX&&s.player.z>=kremsGround.minZ&&s.player.z<=kremsGround.maxZ;const walkingHeight=onKremsBlock?groundHeight(s.player.x,s.player.z):Math.max(quayHeight(s.player.x,s.player.z),waterfrontWalkHeight(s.player.x,s.player.z));avatar.position.set(s.player.x,s.driving?0:walkingHeight,s.player.z);avatar.rotation.y=s.player.yaw;hero.root.scale.setScalar(s.driving?playerCar.seat.scale:.60);hero.root.position.y=s.driving?playerCar.seat.height:1.12;if(s.driving){avatar.position.set(s.car.x+Math.cos(s.car.yaw)*playerCar.seat.side+Math.sin(s.car.yaw)*playerCar.seat.forward,groundHeight(s.car.x,s.car.z),s.car.z-Math.sin(s.car.yaw)*playerCar.seat.side+Math.cos(s.car.yaw)*playerCar.seat.forward);avatar.rotation.y=s.car.yaw;}shadowBlob.visible=!s.driving;shadowBlob.position.y=walkingHeight+.008;shadowBlob.position.x=s.player.x;shadowBlob.position.z=s.player.z;
  {
   hero.rig.update(s.time,.45,simulationDt);
   const bones=hero.rig.bones,idle=1-stride;
   const sway=Math.sin(s.time*1.45)*.008;
   for(const [side,offset,sign] of [['left',0,-1],['right',PI,1]]){
    const phase=walk+offset,reach=Math.sin(phase);
    // A positive knee angle folds the shin behind the character (+Z is forward).
    // Flex during swing, extend for contact, then absorb weight on the planted leg.
    const swing=Math.max(0,Math.cos(phase)),load=Math.max(0,reach);
    const knee=(.055+(.74+.43*jog)*swing*swing+.16*load)*stride+.035*idle;
    const hip=-(.48+.21*jog)*reach*stride-knee*.42+sign*.027*idle;
    bones[side+'Hip'].rotation.x=s.driving?-1.3:hip;
    bones[side+'Hip'].rotation.z=s.driving?0:-sign*(.088+.075*stride);
    bones[side+'Knee'].rotation.x=s.driving?1.45:knee;
    bones[side+'Ankle'].rotation.x=s.driving?0:-(hip+knee)*(.90-.44*swing);
    const shoulder=bones[side+'Shoulder'],elbow=bones[side+'Elbow'];
    const forearmSwing=-Math.sin(phase-.32);
    shoulder.rotation.x=s.driving?-1.05:(.32+.18*jog)*reach*stride-.04*idle;
    shoulder.rotation.z=s.driving?0:-sign*(.139-.03*stride)+sway;
    elbow.rotation.x=s.driving?-.5:-.13-(.23+.30*jog+.16*forearmSwing)*stride;
    elbow.rotation.z=s.driving?0:-sign*.04;
    bones[side+'Wrist'].rotation.x=s.driving?0:(.07+.09*forearmSwing)*stride;
   }
   bones.pelvis.rotation.y=s.driving?0:.10*Math.sin(walk)*stride-.055*idle;
   bones.pelvis.rotation.z=s.driving?0:.034*Math.cos(walk)*stride+sway;
   bones.chest.rotation.y=-bones.pelvis.rotation.y*.7;
   bones.chest.rotation.x=s.driving?0:.045*stride+.085*jog;
   bones.chest.rotation.z=-bones.pelvis.rotation.z*.6;
  }hero.root.updateMatrixWorld(true);hero.rig.skeleton.update();
  const nearbyTraffic=s.metroTraffic.slice().sort((a,b)=>Math.hypot(a.x-pos.x,a.z-pos.z)-Math.hypot(b.x-pos.x,b.z-pos.z));
  metropolitanCars.forEach((v,i)=>{const t=nearbyTraffic[i];v.root.visible=!!t;if(t){v.root.position.set(t.x,0,t.z);v.root.rotation.y=t.yaw;for(const wheel of v.wheels)wheel.rotation.x+=t.speed*simulationDt/(wheel.userData.rollingRadius||.43);}});
  for(const [visual,data]of [[playerCar,s.car],...traffic.map((v,i)=>[v,s.traffic[i]]),[police,s.police]]){visual.root.position.set(data.x,groundHeight(data.x,data.z),data.z);visual.root.rotation.y=data.yaw;
   if(data===s.car){
    const local=data.x>49&&data.x<79&&data.z>78&&data.z<118;
    const dx=Math.sin(data.yaw),dz=Math.cos(data.yaw);
    const axle=(side,end)=>groundHeight(data.x+side*dz+end*dx,data.z-side*dx+end*dz);
    visual.root.rotation.order='YXZ';
    const fl=local?axle(-.7,1.2):0,fr=local?axle(.7,1.2):0;
    const rl=local?axle(-.7,-1.2):0,rr=local?axle(.7,-1.2):0;
    const left=(fl+rl)/2,right=(fr+rr)/2;
    const front=(fl+fr)/2,rear=(rl+rr)/2;
    const settle=1-Math.exp(-14*dt);
    visual.root.rotation.z+=(Math.atan2(right-left,1.4)-visual.root.rotation.z)*settle;
    visual.root.rotation.x+=(-Math.atan2(front-rear,2.4)-visual.root.rotation.x)*settle;
    if(local)visual.root.position.y=(left+right+front+rear)/4;
   }
   visual.tail?.color.setHex(data.braking?0xff7162:0xd45945);for(const w of visual.wheels)w.rotation[w.userData.spinAxis||'x']+=data.speed*simulationDt/(w.userData.rollingRadius||.43)*(w.userData.spinSign||1);for(const w of visual.frontWheels)w.rotation.y=data===s.car?-(data.steer||0)*.28:0;}police.root.visible=!!s.heat;caseGroup.visible=!s.carrying&&s.missionActive;
  pedestrians.forEach((p,i)=>{const t=s.time*(p.route?.15:.018)+p.offset*.17,velocity=Math.cos(t);p.root.position.z=(p.route?.z??-2)+Math.sin(t)*(p.route?.range??63);const yaw=velocity>=0?0:PI,difference=Math.atan2(Math.sin(yaw-p.root.rotation.y),Math.cos(yaw-p.root.rotation.y));p.root.rotation.y+=difference*(1-Math.exp(-dt*5));for(const side of ['left','right']){const sign=side==='left'?1:-1,amplitude=Math.min(1,Math.abs(velocity)*3);p.parts[side+'Leg'].rotation.x=Math.sin(s.time*3.4+p.offset)*.4*sign*amplitude;p.parts[side+'Arm'].rotation.x=-Math.sin(s.time*3.4+p.offset)*.3*sign*amplitude;}});
  updateCats(s.time,pos);
  marker.visible=!!objective.target&&s.missionActive;const target=objective.target;if(target){marker.position.set(target.x,0,target.z);arrow.position.y=3.2+Math.sin(s.time*2.8)*.28;arrow.rotation.y=s.time*.8;}ring.material.opacity=.6+Math.sin(s.time*2)*.2;
  if(frameCount++%3===0){for(let i=0;i<seaPos.count;i++)seaPos.setY(i,seaBase[i*3+1]+Math.sin(seaBase[i*3]*.12+s.time*.65)*.18+Math.cos(seaBase[i*3+2]*.15+s.time*.5)*.1);seaPos.needsUpdate=true;}
  // Camera stays outside solids. Building ray hits shorten the arm instead of clipping.
  rayOrigin.set(pos.x,s.driving?1.6:1.55,pos.z);estate.update(pos,dt);const indoors=villa.update(pos,dt,intro),inBusiness=insideVenue(pos,BUILDINGS)||quayHouses.some((b,i)=>i>0&&Math.abs(pos.x-b.x)<b.w/2&&Math.abs(pos.z-b.z)<b.d/2),sheltered=indoors||inBusiness||(pos.x>100&&pos.x<114&&pos.z>176&&pos.z<186);const speedFrame=s.driving&&!sheltered&&!matchMedia('(prefers-reduced-motion: reduce)').matches?Math.min(1,Math.abs(s.car.speed)/24):0;const length=inBusiness?3.2:sheltered?(s.driving?6.2:4.4):s.driving?orbit.distance+2.8+speedFrame*1.4:orbit.distance;desired.set(pos.x-Math.sin(orbit.yaw)*length,rayOrigin.y+(inBusiness?.45:sheltered?1.15:1.8)+orbit.pitch*(inBusiness?1.2:sheltered?2:5),pos.z-Math.cos(orbit.yaw)*length);const direction=desired.clone().sub(rayOrigin);cameraRay.set(rayOrigin,direction.clone().normalize());cameraRay.far=direction.length();let arm=1;for(const solid of (pos.z<-109?nearbyLots(pos.x,pos.z):cameraSolids)){if(pos.x<solid.minX-length||pos.x>solid.maxX+length||pos.z<solid.minZ-length||pos.z>solid.maxZ+length)continue;const h=solid.h;let enter=0,exit=1;for(const [origin,delta,min,max]of [[rayOrigin.x,direction.x,solid.minX,solid.maxX],[rayOrigin.z,direction.z,solid.minZ,solid.maxZ],[rayOrigin.y,direction.y,0,h]]){if(Math.abs(delta)<.00001){if(origin<min||origin>max){enter=2;break;}}else{const a=(min-origin)/delta,b=(max-origin)/delta;enter=Math.max(enter,Math.min(a,b));exit=Math.min(exit,Math.max(a,b));}}if(enter<=exit&&enter>0)arm=Math.min(arm,enter);}if(arm<1)desired.copy(rayOrigin).addScaledVector(direction,Math.max(.12,arm-.05));camera.position.lerp(desired,1-Math.exp(-dt*9));lookAt.copy(rayOrigin);lookAt.y+=s.driving?.1:.15;lookAt.x+=Math.sin(orbit.yaw)*speedFrame*2.5;lookAt.z+=Math.cos(orbit.yaw)*speedFrame*2.5;camera.lookAt(lookAt);
  if(intro){camera.position.set(VILLA.x-58,36,VILLA.z+64);camera.lookAt(VILLA.x-6,2,VILLA.z-12);}
  const waterfront=!sheltered&&pos.x>=4&&pos.x<=92&&pos.z>-31&&pos.z<171;
  headlights.update({x:s.car.x,y:groundHeight(s.car.x,s.car.z),z:s.car.z,a:s.car.yaw},0,s.driving&&waterfront);
  const alongVoskhod=pos.z>=22&&pos.z<=65&&pos.x>=-128&&pos.x<=137;
  const northOfSquare=pos.x>=28&&pos.x<=137&&pos.z>=-255&&pos.z<22;
  const districtLight=!sheltered&&(alongVoskhod||northOfSquare);
  hemi.intensity=T.MathUtils.damp(hemi.intensity,indoors?1.35:districtLight?1.19:coast.ambient,4,dt);
  sun.intensity=T.MathUtils.damp(sun.intensity,indoors?1.4:districtLight?1.72:coast.direct,4,dt);
  scene.environmentIntensity=T.MathUtils.damp(scene.environmentIntensity,districtLight?.68:.55,3,dt);
  // Refresh the shadow from the same interpolated transform as the visible car.
  const carPoseChanged=s.driving&&(!shadowCar.equals(playerCar.root.position)||shadowYaw!==s.car.yaw||shadowSteer!==s.car.steer);
  if(!s.driving||carPoseChanged||s.time<lastShadowTime||s.time-lastShadowTime>=.085){
   // Snap along the shadow camera's axes so stationary scenery does not shimmer as its map follows.
   const texel=(sun.shadow.camera.right-sun.shadow.camera.left)/sun.shadow.mapSize.x;
   shadowTarget.set(pos.x,0,pos.z);
   const horizontal=shadowTarget.dot(shadowRight),vertical=shadowTarget.dot(shadowUp);
   shadowTarget.addScaledVector(shadowRight,Math.round(horizontal/texel)*texel-horizontal);
   shadowTarget.addScaledVector(shadowUp,Math.round(vertical/texel)*texel-vertical);
   sun.target.position.copy(shadowTarget);
   sun.position.copy(shadowTarget).add(shadowOffset);
   renderer.shadowMap.needsUpdate=true;
   shadowCar.copy(playerCar.root.position);
   shadowYaw=s.car.yaw;
   shadowSteer=s.car.steer;
   lastShadowTime=s.time;
  }
  renderer.render(scene,camera);
 }
 camera.position.set(START.x,4.3,START.z-6.2);return {setSky:coast.set,renderer,scene,camera,orbit,fit,render,awards,get villa(){return {...villa.status,gate:estate.status};},get metrics(){return {calls:renderer.info.render.calls,triangles:renderer.info.render.triangles};},dispose(){if(disposed)return;disposed=true;villa.root.userData.disposed=true;disposers.forEach(fn=>fn());const geometry=new Set(),mats=new Set();scene.traverse(o=>{if(o.geometry)geometry.add(o.geometry);if(o.material)for(const m of [].concat(o.material))mats.add(m);});geometry.forEach(g=>g.dispose());mats.forEach(m=>m.dispose());materials.forEach(m=>m.dispose());scene.traverse(o=>{if(o.isInstancedMesh)o.dispose();});textures.forEach(t=>t.dispose());renderer.dispose();renderer.forceContextLoss();}};
}
