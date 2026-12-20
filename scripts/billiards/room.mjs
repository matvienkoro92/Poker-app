import {mobileGraphics} from './render-budget.mjs';
import {GLTFLoader} from '../../vendor/three/addons/loaders/GLTFLoader.js';
import * as T from '../../vendor/three/three.module.min.js';
import {villaMaterials} from '../city-game/villa-materials.mjs';
import {radius,legalTargets} from './engine.mjs';
import {ballColor} from './ball-appearance.mjs';
import {tableGeometry} from './table-geometry.mjs';
export function createRoom(canvas){
 const graphics=mobileGraphics();
 const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false});renderer.setPixelRatio(graphics.pixelRatio);renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.02;renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
 const scene=new T.Scene();scene.background=new T.Color('#91c7cf');scene.fog=new T.Fog('#91c7cf',45,180);const camera=new T.PerspectiveCamera(47,1,.1,250),textures=[],m=villaMaterials(textures),balls=new Map(),pendants=[];let view='room',ballStyle='',dirty=true,lastFrameKey='',drawCount=0;
 const env=document.createElement('canvas');env.width=128;env.height=64;const eg=env.getContext('2d'),grad=eg.createLinearGradient(0,0,0,64);grad.addColorStop(0,'#e3dfce');grad.addColorStop(.48,'#9aa49c');grad.addColorStop(1,'#42352a');eg.fillStyle=grad;eg.fillRect(0,0,128,64);const environment=new T.CanvasTexture(env);environment.colorSpace=T.SRGBColorSpace;environment.mapping=T.EquirectangularReflectionMapping;textures.push(environment);scene.environment=environment;scene.environmentIntensity=.55;
 scene.add(new T.HemisphereLight('#f3f5ed','#34322c',1.6));const sun=new T.DirectionalLight('#fff0d6',2.1);sun.position.set(-8,18,-15);sun.castShadow=true;sun.shadow.mapSize.set(graphics.shadowSize,graphics.shadowSize);Object.assign(sun.shadow.camera,{left:-8,right:8,top:8,bottom:-8,near:.5,far:50});sun.shadow.bias=-.00015;sun.shadow.normalBias=.015;scene.add(sun);const lamp=new T.PointLight('#fff1d5',42,25,2);lamp.position.set(0,6,0);scene.add(lamp);
 function mesh(geo,mat,x,y,z,rx=0,ry=0){const o=new T.Mesh(geo,mat);o.position.set(x,y,z);o.rotation.set(rx,ry,0);o.castShadow=o.receiveShadow=true;scene.add(o);return o;}
 function box(w,h,d,mat,x,y,z){return mesh(new T.BoxGeometry(w,h,d),mat,x,y,z);}
 function roundedBox(w,h,d,mat,x,y,z,r=.045){const shape=new T.Shape(),a=-w/2,b=-d/2;shape.moveTo(a+r,b);shape.lineTo(a+w-r,b);shape.quadraticCurveTo(a+w,b,a+w,b+r);shape.lineTo(a+w,b+d-r);shape.quadraticCurveTo(a+w,b+d,a+w-r,b+d);shape.lineTo(a+r,b+d);shape.quadraticCurveTo(a,b+d,a,b+d-r);shape.lineTo(a,b+r);shape.quadraticCurveTo(a,b,a+r,b);const bevel=Math.min(.018,h/4,r/2),geo=new T.ExtrudeGeometry(shape,{depth:h-bevel*2,bevelEnabled:true,bevelThickness:bevel,bevelSize:bevel,bevelSegments:3,curveSegments:8,steps:1});geo.center();return mesh(geo,mat,x,y,z,-Math.PI/2);}
 // A studio-like reflection environment makes the finish readable without washed-out lighting.
 const reflectionRoom=new T.Scene();reflectionRoom.background=new T.Color('#222a2b');
 for(const [x,y,z,w,h,d,color]of [[0,8,0,12,.05,4,'#fff8e8'],[-7,4,1,.05,5,8,'#a6cbd5'],[7,4,-1,.05,4,7,'#e6d1ae'],[0,3,-8,9,5,.05,'#96b6c2']]){const panel=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshBasicMaterial({color}));panel.position.set(x,y,z);reflectionRoom.add(panel);}
 const pmrem=new T.PMREMGenerator(renderer),reflectionTarget=pmrem.fromScene(reflectionRoom,.06);scene.environment=reflectionTarget.texture;scene.environmentIntensity=.65;pmrem.dispose();reflectionRoom.traverse(o=>{o.geometry?.dispose();o.material?.dispose();});
 const floorMap=m.stone.map.clone();floorMap.repeat.set(6,6);floorMap.needsUpdate=true;textures.push(floorMap);const floorMat=new T.MeshPhysicalMaterial({color:'#ffffff',roughness:.4,clearcoat:.22,clearcoatRoughness:.4,metalness:.02});floorMat.map=floorMat.bumpMap=floorMap;floorMat.color.set('#59635b');floorMat.roughness=.32;floorMat.bumpScale=.012;const floor=mesh(new T.PlaneGeometry(24,24),floorMat,0,0,0,-Math.PI/2);
 const wallMap=m.plaster.map.clone();wallMap.repeat.set(5,2);wallMap.needsUpdate=true;textures.push(wallMap);const walls=m.plaster.clone();walls.map=wallMap;
 box(.25,7,23,walls,-11,3.5,0);box(.25,7,23,walls,11,3.5,0);box(22,7,.2,walls,0,3.5,11);for(const x of [-10.8,10.8]){box(.12,.1,22,m.gold,x,1.8,0);box(.12,1.7,22,m.cabinet,x,.9,0);}
 const grout=new T.MeshStandardMaterial({color:'#34322f',roughness:.9});for(let v=-12;v<=12;v+=2){mesh(new T.PlaneGeometry(24,.012),grout,0,.003,v,-Math.PI/2);const seam=mesh(new T.PlaneGeometry(24,.012),grout,v,.003,0,-Math.PI/2);seam.rotation.z=Math.PI/2;}
 // Same rear terrace orientation as villa.mjs: pool immediately outside, ocean beyond.
 for(const x of [-10.5,-5.25,0,5.25,10.5]){box(.12,6.7,.15,m.dark,x,3.35,-10);box(.025,6,.18,m.gold,x,3.35,-9.98);}box(21,.12,.15,m.dark,0,6.6,-10);box(21,.12,.15,m.dark,0,.12,-10);
 mesh(new T.PlaneGeometry(28,8),m.deck,0,-.03,-14,-Math.PI/2);box(15,.15,4.6,m.cream,0,.03,-14);box(14.2,.1,3.8,m.water,0,.13,-14);for(const x of [-7.4,7.4])box(.2,.2,4.6,m.gold,x,.15,-14);mesh(new T.PlaneGeometry(220,160),new T.MeshStandardMaterial({color:'#237b8b',metalness:.4,roughness:.2}),0,-.4,-97,-Math.PI/2);
 for(const x of [-9,9]){box(1.5,.25,3,m.cream,x,.3,-14);box(1.5,.8,.2,m.wood,x,.7,-15.3);const pot=mesh(new T.CylinderGeometry(.5,.4,.8,24),m.dark,x,.4,-9);for(let i=0;i<9;i++){const leaf=mesh(new T.SphereGeometry(.35,10,8),m.green,x+Math.sin(i*2)*.45,1.3+(i%3)*.35,-9+Math.cos(i*2)*.4);leaf.scale.set(.5,2.2,.3);leaf.rotation.z=Math.sin(i)*.55;}}
 // Deterministic woven cloth and polished walnut: textures stay sharp at grazing angles.
 function surfaceTexture(kind){
  const c=document.createElement('canvas');c.width=c.height=1024;const g=c.getContext('2d');
  g.fillStyle='#eeeeee';g.fillRect(0,0,1024,1024);
  if(kind==='cloth'){
   // Uniform worsted weave: no baked lighting, stains or large-scale noise.
   for(let i=0;i<1024;i+=4){g.fillStyle='#e7e7e7';g.fillRect(i,0,1,1024);g.fillStyle='#f4f4f4';g.fillRect(0,i,1024,1);}
  }else{
   // Subtle continuous grain, rather than overlapping scratch-like strokes.
   for(let y=0;y<1024;y+=3){g.strokeStyle=y%9?'#e9e9e9':'#e1e1e1';g.lineWidth=.7;g.beginPath();g.moveTo(0,y);for(let x=0;x<=1024;x+=16)g.lineTo(x,y+Math.sin(x*.012+y*.025)*1.3);g.stroke();}
  }
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=Math.min(16,renderer.capabilities.getMaxAnisotropy());textures.push(t);return t;
 }
 // One shared cloth print for every skin, beneath balls and aiming guides.
 const brandCanvas=document.createElement('canvas');brandCanvas.width=1024;brandCanvas.height=256;const brandPaint=brandCanvas.getContext('2d');brandPaint.font='600 176px Georgia, serif';brandPaint.textAlign='center';brandPaint.textBaseline='middle';brandPaint.fillStyle='#ffffff';brandPaint.fillText('Two Aces',512,132,970);
 const brandTexture=new T.CanvasTexture(brandCanvas);brandTexture.colorSpace=T.SRGBColorSpace;brandTexture.anisotropy=Math.min(16,renderer.capabilities.getMaxAnisotropy());textures.push(brandTexture);
 const brandMaterial=new T.MeshBasicMaterial({map:brandTexture,transparent:true,opacity:.13,depthWrite:false,toneMapped:false});const clothBrand=mesh(new T.PlaneGeometry(3.8,.95),brandMaterial,0,2.274,0,-Math.PI/2);clothBrand.rotation.z=-Math.PI/2;clothBrand.castShadow=clothBrand.receiveShadow=false;
 const messageCanvas=document.createElement('canvas');messageCanvas.width=1024;messageCanvas.height=384;
 const messagePaint=messageCanvas.getContext('2d'),messageTexture=new T.CanvasTexture(messageCanvas);messageTexture.colorSpace=T.SRGBColorSpace;textures.push(messageTexture);
 const messageMaterial=new T.MeshBasicMaterial({map:messageTexture,transparent:true,opacity:.38,depthWrite:false,toneMapped:false});
 const clothMessage=mesh(new T.PlaneGeometry(3.8,1.4),messageMaterial,0,2.275,0,-Math.PI/2);clothMessage.rotation.z=-Math.PI/2;clothMessage.translateY(-1.05);clothMessage.castShadow=clothMessage.receiveShadow=false;
 let clothMessageText='';
 function setClothMessage(text=''){
  if(text===clothMessageText)return;clothMessageText=text;dirty=true;
  messagePaint.clearRect(0,0,1024,384);messagePaint.font='600 64px Georgia, serif';messagePaint.textAlign='center';messagePaint.textBaseline='middle';messagePaint.fillStyle='#fff8dc';
  const lines=[];for(const paragraph of text.split('\n')){let line='';for(const word of paragraph.split(/\s+/)){const next=line?line+' '+word:word;if(messagePaint.measureText(next).width>970&&line){lines.push(line);line=word;}else line=next;}if(line)lines.push(line);}
  lines.slice(0,4).forEach((line,i)=>messagePaint.fillText(line,512,48+i*85,970));messageTexture.needsUpdate=true;clothMessage.visible=!!text;
 }
 clothMessage.visible=false;
 const cloth=surfaceTexture('cloth');cloth.repeat.set(4,4);m.felt=new T.MeshStandardMaterial({map:cloth,bumpMap:cloth,bumpScale:.00012,roughness:.92,color:'#17634f'});
 const walnut=surfaceTexture('wood');m.wood=new T.MeshPhysicalMaterial({map:walnut,bumpMap:walnut,bumpScale:.00015,color:'#382016',roughness:.28,clearcoat:.65,clearcoatRoughness:.22});
 const tableMetal=m.gold.clone(),tableBody=m.dark.clone();let selectedTableSkin=null;
 function setTableSkin(s){dirty=true;renderer.shadowMap.needsUpdate=true;
  selectedTableSkin=s;const level=s.level||0,ornament=s.ornament||0;
  applyPrizeRail(s)
  brandPaint.clearRect(0,0,1024,256)
  brandPaint.save()
  if(s.crestPath){
   clothBrand.rotation.z=0;clothBrand.position.z=-1.42;brandMaterial.opacity=.24
   brandPaint.fillStyle=s.metal
   brandPaint.save();brandPaint.translate(174,128);brandPaint.scale(2.1,2.1)
   brandPaint.fill(new Path2D(s.crestPath),'evenodd');brandPaint.restore()
   brandPaint.font='bold 92px Arial, sans-serif'
   brandPaint.fillText(s.name.toUpperCase(),607,133,630)
   brandPaint.fillRect(295,55,624,4);brandPaint.fillRect(295,201,624,4)
  }else{
   clothBrand.rotation.z=-Math.PI/2;clothBrand.position.z=0;brandMaterial.opacity=.13
   brandPaint.fillText('Two Aces',512,132,970)
  }
  brandPaint.restore();brandTexture.needsUpdate=true
  m.felt.color.set(s.felt);m.felt.map=cloth;m.felt.needsUpdate=true;
  m.wood.map=walnut;m.wood.color.set(s.wood);m.wood.roughness=level<10?.72:level<25?.4:level<50?.26:.16;m.wood.clearcoat=level<10?.06:level<25?.3:level<50?.65:1;m.wood.needsUpdate=true;
  tableMetal.color.set(s.metal);tableMetal.metalness=level<10?0:.86;tableMetal.roughness=level<10?.8:level<30?.4:.2;
  tableBody.color.set(s.body);tableBody.map=level<15?m.wood.map:null;tableBody.roughness=level<10?.8:level<30?.4:.22;tableBody.needsUpdate=true;
  skinInlays.visible=ornament>0;for(const decoration of skinInlays.children)decoration.visible=ornament>=decoration.userData.tier;
 }

 let backgroundTheme='emerald';
 function setBackgroundTheme(theme){backgroundTheme=theme;floorMat.color.set(({emerald:'#879c81',sapphire:'#7192b0',burgundy:'#ad768c',walnut:'#b0a89c',graphite:'#889098',onyx:'#71665d','graphite-bronze':'#7e7564','burgundy-club':'#7f4136'})[theme]||'#879c81');dirty=true;}
 const materialLoader=new T.TextureLoader();
 function detailedSurface(file,material,{repeat=1,bump=.004,preserveColor=false}={}){materialLoader.load(file,t=>{if(disposed){t.dispose();return;}t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(repeat,repeat);t.anisotropy=Math.min(16,renderer.capabilities.getMaxAnisotropy());textures.push(t);material.map=t;material.bumpMap=t;material.bumpScale=bump;if(file.includes('cloth')){const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');x.fillStyle='#155b43';x.fillRect(0,0,512,512);x.globalAlpha=.16;x.filter='blur(1px)';x.drawImage(t.image,0,0,512,512);const quiet=new T.CanvasTexture(c);quiet.colorSpace=T.SRGBColorSpace;quiet.wrapS=quiet.wrapT=T.RepeatWrapping;quiet.repeat.copy(t.repeat);quiet.anisotropy=t.anisotropy;textures.push(quiet);material.map=quiet;}if(!preserveColor)material.color.set(file.includes('floor')?'#b0a89c':'#ffffff');if(material===m.felt||material===m.wood){material.userData.originalMap=material.map;material.userData.neutralMap=null;}if(selectedTableSkin)setTableSkin(selectedTableSkin);if(material===floorMat)setBackgroundTheme(backgroundTheme);material.needsUpdate=true;dirty=true;},undefined,()=>{});}
 detailedSurface('./assets/player-hall/billiards-floor-v2.webp',floorMat,{repeat:6,bump:.001});


 const roomDecor=scene.children.filter(o=>o.isMesh&&o!==floor&&o!==clothBrand&&o!==clothMessage);
 const pocketLeather=new T.MeshPhysicalMaterial({color:'#15100c',roughness:.82,clearcoat:.08}),pocketDepth=new T.MeshStandardMaterial({color:'#020403',roughness:1});
 // A black-and-brass pool table with six recessed pockets and separate cushions.
 roundedBox(10.9,.6,5.9,tableBody,0,1.75,0,.16);roundedBox(10.95,.045,5.95,tableMetal,0,1.95,0,.16);roundedBox(10.7,.28,5.7,m.wood,0,2.1,0,.12);box(10,.08,5,m.felt,0,2.23,0);
 const tableDetails=new T.Group();scene.add(tableDetails);let tableType='';
 function rebuildTable(state){const g=tableGeometry(state);if(tableType===g.spec.name)return;dirty=true;renderer.shadowMap.needsUpdate=true;tableType=g.spec.name;for(const o of [...tableDetails.children]){o.geometry?.dispose();if(o.isLine)o.material.dispose();tableDetails.remove(o);}
  const world=(p,y=2.37)=>new T.Vector3((p[0]-500)/100,y,(p[1]-250)/100);
  for(const rail of g.rails){const dx=rail.b[0]-rail.a[0],dz=rail.b[1]-rail.a[1],length=Math.hypot(dx,dz),mid=[(rail.a[0]+rail.b[0])/2,(rail.a[1]+rail.b[1])/2];let nx=-dz/length,nz=dx/length;let target=[500,250];if(rail.jaw){const pocket=g.pockets.slice().sort((a,b)=>Math.hypot(a.center[0]-mid[0],a.center[1]-mid[1])-Math.hypot(b.center[0]-mid[0],b.center[1]-mid[1]))[0];target=pocket.drop;}if((target[0]-mid[0])*nx+(target[1]-mid[1])*nz<0){nx=-nx;nz=-nz;}
   const profile=new T.Shape();profile.moveTo(-length/200+.012,-.075);profile.lineTo(length/200-.012,-.075);profile.lineTo(length/200-.012,.075);profile.lineTo(-length/200+.012,.075);profile.closePath();const cushionGeo=new T.ExtrudeGeometry(profile,{depth:.15,bevelEnabled:true,bevelThickness:.015,bevelSize:.012,bevelSegments:3,steps:1});cushionGeo.rotateX(-Math.PI/2);cushionGeo.center();const cushion=new T.Mesh(cushionGeo,m.felt);cushion.position.copy(world([mid[0]-nx*8.7,mid[1]-nz*8.7],2.36));cushion.rotation.y=-Math.atan2(dz,dx);cushion.castShadow=cushion.receiveShadow=true;tableDetails.add(cushion);
  }
  for(const p of g.pockets){const back=[g.rails[6+p.index*2].b,g.rails[7+p.index*2].b],outline=[p.lip[0],p.lip[1],back[1],back[0]],shape=new T.Shape();outline.forEach((a,i)=>{const x=(a[0]-500)/100,y=-(a[1]-250)/100;i?shape.lineTo(x,y):shape.moveTo(x,y);});shape.closePath();const bed=new T.Mesh(new T.ShapeGeometry(shape),pocketLeather);bed.rotation.x=-Math.PI/2;bed.position.y=2.278;tableDetails.add(bed);const rim=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3([p.ends[0],back[0],back[1],p.ends[1]].map(a=>world(a,2.295)),false,'centripetal'),24,.014,8,false),pocketLeather);rim.castShadow=true;tableDetails.add(rim);const edge=new T.Line(new T.BufferGeometry().setFromPoints([p.ends[0],back[0],back[1],p.ends[1]].map(a=>world(a,2.285))),new T.LineBasicMaterial({color:'#b09562'}));tableDetails.add(edge);const wellShape=new T.Shape();outline.forEach((a,i)=>{const x=(a[0]-500)/100,y=-(a[1]-250)/100;i?wellShape.lineTo(x,y):wellShape.moveTo(x,y);});wellShape.closePath();const well=new T.Mesh(new T.ShapeGeometry(wellShape),pocketDepth);well.rotation.x=-Math.PI/2;well.position.y=2.281;tableDetails.add(well);}
 }
 rebuildTable({discipline:'pool8'});
 for(const x of [-4.2,4.2])for(const z of [-1.9,1.9]){box(.5,1.7,.5,tableBody,x,.85,z);box(.54,.12,.54,tableMetal,x,.15,z);}for(const z of [-2.69,2.69])for(const x of [-3.75,-2.5,-1.25,1.25,2.5,3.75]){const sight=mesh(new T.OctahedronGeometry(.035),m.cream,x,2.252,z);sight.scale.y=.18;}for(const x of [-5.2,5.2])for(const z of [-1.25,1.25]){const sight=mesh(new T.OctahedronGeometry(.035),m.cream,x,2.252,z);sight.scale.y=.18;}
 const skinInlays=new T.Group();scene.add(skinInlays);skinInlays.visible=false;
 // Six independent inlaid strips sit outside the cushions and stop before the pockets.
 const railSurface=document.createElement('canvas');railSurface.width=1600;railSurface.height=80
 const railMap=new T.CanvasTexture(railSurface);railMap.colorSpace=T.SRGBColorSpace;textures.push(railMap)
 const surround=new T.Group();scene.add(surround);surround.visible=false
 const railFinish=new T.MeshBasicMaterial({map:railMap,toneMapped:false})
 function prizeStrip(length,x,z,rotation){
  const strip=new T.Mesh(new T.PlaneGeometry(length,.208),railFinish)
  strip.rotation.x=-Math.PI/2;strip.rotation.z=rotation;strip.position.set(x,2.273,z)
  surround.add(strip)
 }
 for(const z of [-2.782,2.782])for(const x of [-2.63,2.63])prizeStrip(4.62,x,z,z>0?Math.PI:0)
 for(const x of [-5.282,5.282])prizeStrip(4.43,x,0,x<0?Math.PI/2:-Math.PI/2)
 function applyPrizeRail(s){
  surround.visible=false
  if(!s.rail)return
  const image=new Image()
  image.onload=()=>{
   if(disposed||selectedTableSkin!==s)return
   const g=railSurface.getContext('2d')
   g.drawImage(image,0,0);g.drawImage(image,800,0)
   const sheen=g.createLinearGradient(0,0,0,80)
   sheen.addColorStop(0,'#0009');sheen.addColorStop(.21,'#ffffff30');sheen.addColorStop(.6,'#0002');sheen.addColorStop(1,'#000a')
   g.fillStyle=sheen;g.fillRect(0,0,1600,80)
   railMap.needsUpdate=true;surround.visible=true;dirty=true
  }
  image.src=s.rail
 }
 function ornamentBox(w,d,x,z,tier){const strip=new T.Mesh(new T.BoxGeometry(w,.008,d),tableMetal);strip.position.set(x,2.25,z);strip.userData.tier=tier;skinInlays.add(strip);}
 // Each new tier adds detail outside the playing cloth without touching collision geometry.
 for(const z of [-2.76,2.76])for(const x of [-2.65,2.65])ornamentBox(4.65,.018,x,z,1);
 for(const x of [-5.28,5.28])ornamentBox(.018,4.7,x,0,2);
 for(const z of [-2.63,2.63])for(const x of [-3.8,-2.5,-1.2,1.2,2.5,3.8]){const diamond=new T.Mesh(new T.OctahedronGeometry(.055),tableMetal);diamond.position.set(x,2.258,z);diamond.scale.y=.18;diamond.userData.tier=3;skinInlays.add(diamond);}
 for(const z of [-2.83,2.83])for(const x of [-2.65,2.65])ornamentBox(4.65,.012,x,z,4);
 for(const x of [-5.36,5.36])ornamentBox(.012,4.7,x,0,5);
 const jewelMaterials=[new T.MeshPhysicalMaterial({color:'#d52b54',metalness:.3,roughness:.12,clearcoat:1}),new T.MeshPhysicalMaterial({color:'#337be0',metalness:.3,roughness:.12,clearcoat:1})];
 for(const z of [-2.7,2.7])for(const x of [-3.15,-1.75,1.75,3.15]){const stone=new T.Mesh(new T.OctahedronGeometry(.04),jewelMaterials[x>0?1:0]);stone.position.set(x,2.265,z);stone.scale.y=.3;stone.userData.tier=6;skinInlays.add(stone);}
 for(const z of [-2.69,2.69])for(const x of [-.32,.32]){const ace=new T.Mesh(new T.OctahedronGeometry(.09),tableMetal);ace.position.set(x,2.26,z);ace.scale.set(1,.15,1.4);ace.userData.tier=7;skinInlays.add(ace);}
 // Two lamps along the table's length, matching the room backdrop.
 for(const x of [-2.6,2.6]){pendants.push(mesh(new T.CylinderGeometry(.025,.025,1.5,8),m.dark,x,6,0));pendants.push(mesh(new T.CylinderGeometry(.12,.6,.42,32),m.dark,x,5.1,0));pendants.push(mesh(new T.CircleGeometry(.53,32),m.light,x,4.87,0,Math.PI/2));}

 function ballTexture(n,state={discipline:'pool8'}){const c=document.createElement('canvas');c.width=512;c.height=256;const g=c.getContext('2d');g.scale(2,2);g.fillStyle=state.discipline==='pyramid'?ballColor(n,state):n>8?'#fff5db':ballColor(n,state);g.fillRect(0,0,256,128);if(n>8&&state.discipline!=='pyramid'){g.fillStyle=ballColor(n,state);g.fillRect(0,25,256,78);}if(n){for(const x of [64,192]){g.fillStyle=state.discipline==='pool8'?'#ffffff':'#fff9e6';g.beginPath();g.arc(x,64,state.discipline==='pyramid'?20:19,0,Math.PI*2);g.fill();g.fillStyle='#050708';g.font=state.discipline==='pyramid'?'bold 27px Arial':'900 34px Arial';g.textAlign='center';g.textBaseline='middle';g.fillText(n,x,65);}}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;textures.push(t);return t;}
 const ballGeometry=new T.SphereGeometry(.1,...graphics.ballSegments),rotationAxis=new T.Vector3();
 for(let n=0;n<16;n++){const b=mesh(ballGeometry,new T.MeshPhysicalMaterial({map:ballTexture(n),roughness:.19,metalness:0,clearcoat:.8,clearcoatRoughness:.13,ior:1.52,envMapIntensity:.65}),0,2.37,0);b.rotation.x=-Math.PI/2;balls.set(n,b);}
 const sc=document.createElement('canvas');sc.width=sc.height=64;const sg=sc.getContext('2d'),shade=sg.createRadialGradient(32,32,3,32,32,32);shade.addColorStop(0,'#00000099');shade.addColorStop(1,'#00000000');sg.fillStyle=shade;sg.fillRect(0,0,64,64);const shadowTexture=new T.CanvasTexture(sc);textures.push(shadowTexture);const contactShadows=new T.InstancedMesh(new T.PlaneGeometry(.31,.31),new T.MeshBasicMaterial({map:shadowTexture,transparent:true,depthWrite:false}),16),shadowPose=new T.Object3D();contactShadows.instanceMatrix.setUsage(T.DynamicDrawUsage);contactShadows.frustumCulled=false;scene.add(contactShadows);shadowPose.rotation.x=-Math.PI/2;
 const lineGeo=new T.BufferGeometry().setFromPoints([new T.Vector3(),new T.Vector3()]),guide=new T.Line(lineGeo,new T.LineDashedMaterial({color:'#f9e3a6',dashSize:.13,gapSize:.08}));scene.add(guide);const cue=new T.Group();scene.add(cue);
 const cueBody=new T.MeshPhysicalMaterial({color:'#dec18d',roughness:.24,clearcoat:1}),cueMetal=new T.MeshStandardMaterial({color:'#b6a38a',metalness:.8,roughness:.24});
 const maple=new T.MeshPhysicalMaterial({color:'#e4c390',roughness:.28,clearcoat:.65}),grip=new T.MeshStandardMaterial({color:'#182c28',roughness:.65}),ivory=new T.MeshStandardMaterial({color:'#fff0cb',roughness:.3}),tip=new T.MeshStandardMaterial({color:'#497e94',roughness:.9});
 detailedSurface('./assets/player-hall/billiards-leather-v2.webp',grip,{repeat:3,bump:.001,preserveColor:true});
 const shaftCanvas=document.createElement('canvas');shaftCanvas.width=128;shaftCanvas.height=512;const shaftPaint=shaftCanvas.getContext('2d');shaftPaint.fillStyle='#f2dfb9';shaftPaint.fillRect(0,0,128,512);for(let i=0;i<90;i++){shaftPaint.strokeStyle=i%3?'#8061370c':'#fff7dc28';shaftPaint.lineWidth=.5;shaftPaint.beginPath();shaftPaint.moveTo(i*1.43,0);shaftPaint.bezierCurveTo(i*1.43+1,170,i*1.43-1,340,i*1.43,512);shaftPaint.stroke();}const shaftMap=new T.CanvasTexture(shaftCanvas);shaftMap.colorSpace=T.SRGBColorSpace;textures.push(shaftMap);maple.map=shaftMap;maple.bumpMap=shaftMap;maple.bumpScale=.0005;
 function cuePart(start,end,r1,r2,material){const o=new T.Mesh(new T.CylinderGeometry(r1,r2,end-start,48),material);o.rotation.z=Math.PI/2;o.position.x=-(start+end)/2;o.castShadow=true;cue.add(o);}
 cuePart(.15,1.1,.014,.022,maple);cuePart(1.1,2.15,.022,.029,cueBody);cuePart(2.15,2.85,.029,.034,grip);cuePart(2.85,3,.034,.035,cueBody);cuePart(.11,.15,.015,.015,ivory);cuePart(.09,.11,.015,.015,tip);for(const x of [1.85,2.15,2.85])cuePart(x-.012,x+.012,.033,.033,cueMetal);
 for(let i=0;i<40;i++)cuePart(2.16+i*.017,2.164+i*.017,.03,.03,grip);

 const cueFinishes=new Map();
 function cueFinish(style,index){
  if(cueFinishes.has(style.id))return cueFinishes.get(style.id);
  const c=document.createElement('canvas');c.width=512;c.height=1024;const g=c.getContext('2d');g.fillStyle=style.color;g.fillRect(0,0,512,1024);
  for(let i=0;i<160;i++){g.strokeStyle=i%3?'#ffffff08':'#0000000d';g.lineWidth=.7;g.beginPath();g.moveTo(i*3.2,0);g.bezierCurveTo(i*3.2+2,320,i*3.2-2,690,i*3.2,1024);g.stroke();}
  if(style.id==='carbon'){for(let y=0;y<1024;y+=16)for(let x=0;x<512;x+=16){g.fillStyle=(x/16+y/16)%2?'#a7b4bd22':'#00000055';g.fillRect(x,y,14,14);}}
  if(index>0){for(let point=0;point<4;point++){const x=64+point*128;g.fillStyle=style.metal;g.beginPath();g.moveTo(x,70);g.lineTo(x+25,700);g.lineTo(x,850);g.lineTo(x-25,700);g.closePath();g.fill();g.fillStyle=index>=5?'#f0dfb7':style.id==='ocean'?'#c4dfef':'#d4bb8b';g.beginPath();g.moveTo(x,160);g.lineTo(x+12,680);g.lineTo(x,760);g.lineTo(x-12,680);g.closePath();g.fill();
   if(index>=5){g.strokeStyle=style.metal;g.lineWidth=2;g.beginPath();g.moveTo(x-43,120);g.bezierCurveTo(x+38,280,x-50,410,x+35,570);g.stroke();}
   if(index>=6){g.fillStyle=style.id==='sovereign'?'#39b990':'#f5d99b';g.beginPath();g.moveTo(x,870);g.lineTo(x+16,910);g.lineTo(x,950);g.lineTo(x-16,910);g.closePath();g.fill();}}
   for(const y of [12,28,986,1002]){g.fillStyle=style.metal;g.fillRect(0,y,512,index>=5?5:3);}}
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=T.RepeatWrapping;t.anisotropy=Math.min(16,renderer.capabilities.getMaxAnisotropy());textures.push(t);cueFinishes.set(style.id,t);return t;
 }
 const nameCanvas=document.createElement('canvas');nameCanvas.width=512;nameCanvas.height=64;const nameTexture=new T.CanvasTexture(nameCanvas);nameTexture.colorSpace=T.SRGBColorSpace;textures.push(nameTexture);const nameplate=new T.Mesh(new T.PlaneGeometry(.52,.055),new T.MeshBasicMaterial({map:nameTexture,transparent:true}));nameplate.rotation.x=-Math.PI/2;nameplate.position.set(-1.65,.032,0);nameplate.visible=false;cue.add(nameplate);
 // The aiming cue stays visible above the play surface, rails and balls.
 cue.traverse(o=>{if(!o.isMesh)return;o.renderOrder=o===nameplate?101:100;o.castShadow=false;for(const material of [].concat(o.material)){material.depthTest=false;material.depthWrite=false;}});
 // Use the actual catalog artwork, rather than an approximate procedural skin.
 const cueArtCache=new Map();let activeCueId='',cueArtReady=false;
 const cueArtMaterial=new T.MeshBasicMaterial({transparent:true,depthTest:false,depthWrite:false,side:T.DoubleSide,toneMapped:false});
 const cueArt=new T.Mesh(new T.PlaneGeometry(1,1),cueArtMaterial);cueArt.rotation.x=-Math.PI/2;cueArt.position.set(-1.545,.08,0);cueArt.renderOrder=102;cueArt.visible=false;cue.add(cueArt);nameplate.renderOrder=103;nameplate.position.y=.09;
 function loadCueArt(style){
  activeCueId=style.id;cueArtReady=false;cueArt.visible=false;
  for(const part of cue.children)if(part!==cueArt&&part!==nameplate)part.visible=true;
  if(!style.art)return;
  if(!cueArtCache.has(style.art))cueArtCache.set(style.art,new Promise(resolve=>{const image=new Image();image.onload=()=>{if(disposed){resolve(null);return;}const c=document.createElement('canvas');c.width=image.naturalHeight;c.height=image.naturalWidth;const g=c.getContext('2d');g.translate(c.width,0);g.rotate(Math.PI/2);g.drawImage(image,0,0);const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=Math.min(16,renderer.capabilities.getMaxAnisotropy());textures.push(map);resolve({map,ratio:image.naturalWidth/image.naturalHeight});};image.onerror=()=>resolve(null);image.src=style.art;}));
  cueArtCache.get(style.art).then(art=>{if(!art||disposed||activeCueId!==style.id)return;cueArtMaterial.map=art.map;cueArtMaterial.needsUpdate=true;cueArt.scale.set(2.91,2.91*art.ratio*1.6,1);cueArt.visible=true;cueArtReady=true;for(const part of cue.children)if(part!==cueArt&&part!==nameplate)part.visible=false;dirty=true;});
 }
 let cueEffect=null,lastEffectShot='';const potFlash=document.createElement('div');potFlash.className='billiards-pot-flash';potFlash.hidden=true;canvas.parentElement.append(potFlash);
 const trail=document.createElement('div');trail.className='billiards-master-trail';trail.setAttribute('aria-hidden','true');trail.hidden=true;const trailDots=Array.from({length:14},()=>{const dot=document.createElement('i');trail.append(dot);return dot;});document.body.append(trail);let trailPoints=[],trailShot='';
 function renderTrail(state){const enabled=cueEffect==='master-trail'&&state.moving&&view==='table',ball=state.balls.find(b=>b.id===(state.lastShooterCueId??state.cueId??0)&&!b.pocket);trail.hidden=!enabled||!ball;if(trail.hidden){trailPoints=[];return;}const key=state.seed+':'+state.shot;if(key!==trailShot){trailPoints=[];trailShot=key;}trailPoints.unshift(projectPoint(ball.x,ball.y));trailPoints.length=Math.min(14,trailPoints.length);for(let i=0;i<14;i++){const point=trailPoints[i],dot=trailDots[i];dot.hidden=!point;if(point){dot.style.transform='translate('+point.x+'px,'+point.y+'px) scale('+(1-i/15)+')';dot.style.opacity=String((1-i/14)*.6);}}}
 function setCue(style,nick){loadCueArt(style);cueEffect=style.effect||null;dirty=true;const ids=['maple','walnut','aces','ocean','carbon','ruby','signature','sovereign'],index=style.superShotWins?(style.named?7:style.superShotWins>=10?6:5):Math.max(0,ids.indexOf(style.id));cueBody.color.set('#ffffff');cueBody.map=cueFinish(style,index);cueBody.roughness=index?.2:.4;cueBody.clearcoat=index?.95:.3;cueBody.needsUpdate=true;maple.color.set(style.id==='carbon'?'#303b40':'#f4dfb8');maple.map=style.id==='carbon'?cueBody.map:shaftMap;maple.needsUpdate=true;grip.color.set(style.grip);cueMetal.color.set(style.metal);nameplate.visible=!!style.named;if(style.named){const g=nameCanvas.getContext('2d');g.clearRect(0,0,512,64);g.fillStyle='#c9a34f';g.fillRect(0,0,512,64);g.fillStyle='#171a16';g.font='bold 39px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(String(nick||'Герой').slice(0,28),256,34,490);nameTexture.needsUpdate=true;}}

 const ghost=mesh(new T.TorusGeometry(.1,.008,8,48),new T.MeshBasicMaterial({color:'#f6dfac',transparent:true,opacity:.8}),0,2.285,0,Math.PI/2);ghost.castShadow=false;let lastRender=performance.now();
 const targetRing=mesh(new T.TorusGeometry(.16,.014,8,64),new T.MeshBasicMaterial({color:'#ffd775',depthTest:false,transparent:true,opacity:.95}),0,2.29,0,Math.PI/2);targetRing.castShadow=targetRing.receiveShadow=false;targetRing.renderOrder=10;targetRing.visible=false;
 const ray=new T.Raycaster(),plane=new T.Plane(new T.Vector3(0,1,0),-2.37);
 function resize(){dirty=true;const r=canvas.getBoundingClientRect();renderer.setSize(r.width,r.height,false);camera.aspect=r.width/r.height;camera.updateProjectionMatrix();setView(view);}
 let tableViewport=null;
 function tableScreenBounds(frame=false){
  const r=canvas.getBoundingClientRect(),points=[];
  // Include the full frame and body, rather than only the playing cloth.
  for(const x of (frame?[-5.475,5.475]:[-5.5,5.5]))for(const z of (frame?[-2.975,2.975]:[-3,3]))for(const y of (frame?[1.9725]:[1.4,2.28])){const p=new T.Vector3(x,y,z).project(camera);points.push({x:(p.x+1)*r.width/2,y:(1-p.y)*r.height/2});}
  return {left:Math.min(...points.map(p=>p.x)),right:Math.max(...points.map(p=>p.x)),top:Math.min(...points.map(p=>p.y)),bottom:Math.max(...points.map(p=>p.y))};
 }
 function setView(v){
  dirty=true;view=v;scene.background.set(v==='table'?'#171e19':'#91c7cf');roomDecor.forEach(o=>o.visible=v!=='table');balls.forEach(o=>o.castShadow=v!=='table');renderer.shadowMap.autoUpdate=v!=='table';renderer.shadowMap.needsUpdate=true;pendants.forEach(o=>o.visible=v!=='table');camera.up.set(v==='table'?1:0,v==='table'?0:1,0);
  if(v==='table'){
   const r=canvas.getBoundingClientRect(),style=getComputedStyle(document.body),rawControls=Number.parseFloat(style.getPropertyValue('--billiards-controls-height')),controls=Number.isFinite(rawControls)?Math.max(0,rawControls):170,top=Number.parseFloat(style.getPropertyValue('--billiards-top-height'))||66,bottom=controls+10,available=Math.max(1,r.height-top-bottom),left=44,right=r.width-5,width=Math.max(1,right-left),landscape=r.width>r.height;
   let worldHeight=Math.max((landscape?6:11)*r.height/available,(landscape?11:6)*r.height/width);
   camera.clearViewOffset();camera.up.set(landscape?0:1,0,landscape?-1:0);
   for(let i=0;i<5;i++){camera.position.set(0,2.3+worldHeight/(2*Math.tan(camera.fov*Math.PI/360)),.01);camera.lookAt(0,2.25,0);camera.updateMatrixWorld();const bounds=tableScreenBounds();if(i<4)worldHeight*=Math.max((bounds.right-bounds.left)/width,(bounds.bottom-bounds.top)/available);}
   const bounds=tableScreenBounds();camera.setViewOffset(r.width,r.height,(bounds.left+bounds.right-left-right)/2,((bounds.top+bounds.bottom)-(top+r.height-bottom))/2,r.width,r.height);
   tableViewport={top,bottom,controls,available,bounds:tableScreenBounds()};
   const frame=tableScreenBounds(true);for(const [key,value]of Object.entries({left:frame.left-42,top:frame.top,height:frame.bottom-frame.top})){const name='--billiards-rail-'+key,next=value.toFixed(2)+'px';if(document.body.style.getPropertyValue(name)!==next)document.body.style.setProperty(name,next);}
  }else{camera.clearViewOffset();camera.position.set(9,7.2,10);camera.lookAt(0,2,-4);}
 }

 function point(clientX,clientY){const r=canvas.getBoundingClientRect();ray.setFromCamera(new T.Vector2((clientX-r.left)/r.width*2-1,1-(clientY-r.top)/r.height*2),camera);const p=new T.Vector3();if(!ray.ray.intersectPlane(plane,p))return null;return {x:p.x*100+500,y:p.z*100+250};}
 function projectPoint(x,y){const v=new T.Vector3((x-500)/100,2.37,(y-250)/100).project(camera),r=canvas.getBoundingClientRect();return {x:r.left+(v.x+1)*r.width/2,y:r.top+(1-v.y)*r.height/2};}
 function projectPocket(index){const p=tableGeometry({discipline:tableType.includes('Пирамида')?'pyramid':'pool8'}).pockets[index].center,v=new T.Vector3((p[0]-500)/100,2.37,(p[1]-250)/100).project(camera),r=canvas.getBoundingClientRect();return {x:r.left+(v.x+1)*r.width/2,y:r.top+(1-v.y)*r.height/2};}
 function render(state,angle,canAim){renderTrail(state);const effectShot=state.seed+':'+state.shot;if(cueEffect&&cueEffect!=='master-trail'&&(cueEffect!=='master-victory'||state.winner!==null)&&!state.moving&&state.lastShot?.potted?.length&&lastEffectShot!==effectShot){lastEffectShot=effectShot;potFlash.hidden=false;potFlash.dataset.effect=cueEffect;potFlash.style.removeProperty('--pot-x');potFlash.style.removeProperty('--pot-y');if(cueEffect==='master-spark'){const ball=state.balls.find(b=>b.id===state.lastShot.potted[0]);if(ball){const pocket=Array.from({length:6},(_,i)=>projectPocket(i)).sort((a,b)=>{const p=projectPoint(ball.x,ball.y);return Math.hypot(a.x-p.x,a.y-p.y)-Math.hypot(b.x-p.x,b.y-p.y);})[0];potFlash.style.setProperty('--pot-x',pocket.x+'px');potFlash.style.setProperty('--pot-y',pocket.y+'px');}}potFlash.style.animation='none';void potFlash.offsetWidth;potFlash.style.animation='';setTimeout(()=>potFlash.hidden=true,1000);}const frameKey=[state.discipline,state.color,state.goldenBallId,state.shot,state.turn,state.winner,state.pending?.type,state.cueId,state.selectedTarget,canAim,angle,...state.balls.flatMap(b=>[b.x,b.y,b.pocket])].join(':');if(!state.moving&&!dirty&&frameKey===lastFrameKey)return;lastFrameKey=frameKey;dirty=false;const now=performance.now(),frameDt=Math.min(.05,(now-lastRender)/1000);lastRender=now;const style=state.discipline+':'+state.color+':'+state.goldenBallId;if(style!==ballStyle){ballStyle=style;for(const [id,b]of balls){const old=b.material.map;b.material.map=ballTexture(id,state);b.material.metalness=state.goldenBall&&id===state.goldenBallId ? .65 : 0;b.material.roughness=state.goldenBall&&id===state.goldenBallId ? .12 : .19;b.material.needsUpdate=true;old?.dispose();const at=textures.indexOf(old);if(at>=0)textures.splice(at,1);}rebuildTable(state);}for(const b of state.balls){const o=balls.get(b.id);o.visible=!b.pocket;o.position.set((b.x-500)/100,2.27+radius(state)/100,(b.y-250)/100);o.scale.setScalar(radius(state)/10);if(state.moving&&!b.pocket){const angular=rotationAxis.set((b.rollY||0)/radius(state),-(b.side||0)/radius(state),-(b.rollX||0)/radius(state)),speed=angular.length();if(speed)o.rotateOnWorldAxis(angular.normalize(),speed*frameDt);}shadowPose.position.set(o.position.x+.025,2.277,o.position.z+.025);shadowPose.scale.setScalar(o.visible?1:0);shadowPose.updateMatrix();contactShadows.setMatrixAt(b.id,shadowPose.matrix);}contactShadows.instanceMatrix.needsUpdate=true;const target=!state.moving&&state.selectedTarget!=null?state.balls.find(b=>b.id===state.selectedTarget&&!b.pocket):null;targetRing.visible=!!target&&(canAim||state.pending?.type==='pyramid-foul')&&view==='table';if(target){targetRing.position.set((target.x-500)/100,2.29,(target.y-250)/100);targetRing.scale.setScalar(radius(state)/10);}ghost.visible=false;guide.visible=cue.visible=canAim&&view==='table';if(guide.visible){const b=state.balls.find(b=>b.id===(state.cueId??0))||state.balls[0],x=(b.x-500)/100,z=(b.y-250)/100,dx=Math.cos(angle),dz=Math.sin(angle);let distance=12,hitBall=null,hitDistance=Infinity;for(const ball of state.balls){if(ball.id===b.id||ball.pocket)continue;const bx=(ball.x-500)/100-x,bz=(ball.y-250)/100-z,along=bx*dx+bz*dz,perp=bx*bx+bz*bz-along*along;const diameter=radius(state)*2/100;if(along>0&&perp<diameter*diameter){const d=Math.max(0,along-Math.sqrt(diameter*diameter-perp));if(d<distance){distance=d;hitBall=ball;hitDistance=d;}}}if(dx>0)distance=Math.min(distance,(4.9-x)/dx);if(dx<0)distance=Math.min(distance,(-4.9-x)/dx);if(dz>0)distance=Math.min(distance,(2.4-z)/dz);if(dz<0)distance=Math.min(distance,(-2.4-z)/dz);if(hitBall&&Math.abs(distance-hitDistance)<.00001){ghost.visible=true;ghost.position.set(x+dx*distance,2.285,z+dz*distance);ghost.scale.setScalar(radius(state)/10);ghost.material.color.set(legalTargets(state).some(o=>o.id===hitBall.id)?'#dfefca':'#ed7770');}const a=lineGeo.attributes.position;a.setXYZ(0,x,2.38,z);a.setXYZ(1,x+dx*distance,2.38,z+dz*distance);a.needsUpdate=true;guide.computeLineDistances();cue.position.set(x,2.4,z);cue.rotation.set(0,-angle,0);}renderer.render(scene,camera);drawCount++;}
 const loader=new GLTFLoader();let disposed=false;
 const ready=Promise.allSettled([['armchair/ArmChair_01_1k.gltf',2.4,[[8,.08,4,-Math.PI/2],[-8,.08,4,Math.PI/2]],true],['plant/potted_plant_01-mobile.gltf',2.8,[[9,.08,-8,0],[-9,.08,-8,1]],false]].map(async([file,height,mounts,chair])=>{const gltf=await loader.loadAsync('assets/city-interior/'+file),model=gltf.scene,bounds=new T.Box3().setFromObject(model),size=bounds.getSize(new T.Vector3());if(disposed){model.traverse(o=>{o.geometry?.dispose();for(const mat of [].concat(o.material||[])){for(const value of Object.values(mat))if(value?.isTexture)value.dispose();mat.dispose();}});return;}model.position.set(-(bounds.min.x+bounds.max.x)/2,-bounds.min.y,-(bounds.min.z+bounds.max.z)/2);model.traverse(o=>{if(!o.isMesh)return;for(const mat of [].concat(o.material)){if(chair){mat.color.set('#a52721');mat.roughnessMap=null;mat.roughness=.33;}for(const value of Object.values(mat))if(value?.isTexture)textures.push(value);}});for(const [x,y,z,angle]of mounts){if(disposed)return;const mount=new T.Group();mount.add(model.clone());mount.scale.setScalar(height/size.y);mount.position.set(x,y,z);mount.rotation.y=angle;mount.visible=view!=='table';roomDecor.push(mount);scene.add(mount);dirty=true;}}));
 const observer=new ResizeObserver(resize);observer.observe(canvas);resize();return {inspect:()=>({profile:graphics,clothMessage:clothMessageText,draws:drawCount,cueVisible:cue.visible,cueStyle:activeCueId,cueArtReady,cueWidthMultiplier:1.6,viewport:tableViewport?{...tableViewport}:null,pockets:Array.from({length:6},(_,i)=>projectPocket(i)),calls:renderer.info.render.calls,triangles:renderer.info.render.triangles}),render,point,projectPoint,projectPocket,setBackgroundTheme,setClothMessage,setView,setCue,setTableSkin,ready,dispose(){potFlash.remove();trail.remove();disposed=true;observer.disconnect();scene.traverse(o=>{o.geometry?.dispose();for(const mat of [].concat(o.material||[]))mat.dispose();});textures.forEach(t=>t.dispose());reflectionTarget.dispose();renderer.dispose();}};
}
