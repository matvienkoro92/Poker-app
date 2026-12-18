import {Chess} from './chess36.mjs'
import {RoundedBoxGeometry} from "three/addons/geometries/RoundedBoxGeometry.js";
import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
const $ = (s) => document.querySelector(s),
  V = (...x) => new T.Vector3(...x),
  C = (x) => new T.Color(x),
  pi = Math.PI;
let seed = 31415,
  R = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
const renderer = new T.WebGLRenderer({
    antialias: true,
    powerPreference: "high-performance",
  }),
  scene = new T.Scene(),
  camera = new T.PerspectiveCamera(54, 1, 0.08, 570);
document.body.append(renderer.domElement);
let ultra=true;function size() {
  camera.aspect = innerWidth / innerHeight;
  camera.fov = innerWidth > innerHeight ? 49 : 60;
  camera.updateProjectionMatrix();
  renderer.setPixelRatio(
    Math.min(
      ultra?2:1,
      ultra?Math.max(1.45,devicePixelRatio):1,
      Math.sqrt(3500000 / (innerWidth * innerHeight)),
    ),
  );
  renderer.setSize(innerWidth, innerHeight);
}
size();
onresize = size;
const ambient = new T.HemisphereLight(),
  sun = new T.DirectionalLight(),
  night = new T.Group();
scene.add(ambient, sun, sun.target, night);
scene.fog = new T.FogExp2(0xffcc99, 0.003);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = T.PCFSoftShadowMap;
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, {
  left: -32,
  right: 32,
  top: 32,
  bottom: -32,
  near: 1,
  far: 170,
});
sun.shadow.camera.updateProjectionMatrix();
sun.shadow.normalBias = 0.017;
sun.shadow.bias = -0.0002;
function tex(w, h, paint) {
  let c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  paint(c.getContext("2d"), w, h);
  let t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  t.wrapS = t.wrapT = T.RepeatWrapping;
  t.anisotropy = 4;
  return t;
}
const mat = (color, opt) => new T.MeshStandardMaterial({ color, ...opt }),
  basic = (color, opt) => new T.MeshBasicMaterial({ color, ...opt });
let cube = new T.BoxGeometry(),
  cyl = new T.CylinderGeometry(1, 1, 1, 12),
  ball = new T.SphereGeometry(1, 12, 8),
  batches = new Map();
function mesh(g, m, x, y, z, w = 1, h = 1, d = 1, parent = scene) {
  let a = new T.Mesh(g, m);
  a.position.set(x, y, z);
  a.scale.set(w, h, d);
  a.castShadow = a.receiveShadow = true;
  parent.add(a);
  return a;
}
function put(g, m, x, y, z, w, h, d) {
  let o = new T.Object3D();
  if(g.name==='bloom32'){
    const t=x*143.2+z*89.1+y*48
    o.rotation.set(1.22*Math.cos(t),t,1.08*Math.sin(t))
  }
  o.position.set(x, y, z);
  o.scale.set(w, h, d);
  let k = g.uuid + m.uuid + Math.floor(z / 95)+(z < -350 ? ":"+Math.floor((x+90)/220) : "");
  if (!batches.has(k)) batches.set(k, [g, m, []]);
  batches.get(k)[2].push(o);
  return o;
}
let box = (m, x, y, z, w, h, d) => put(cube, m, x, y, z, w, h, d),
  pole = (m, x, y, z, r, h) => put(cyl, m, x, y, z, r, h, r);
function line(a, b, r, m) {
  let mid = a.clone().lerp(b, 0.5),
    o = pole(m, ...mid.toArray(), r, a.distanceTo(b));
  o.quaternion.setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize());
  return o;
}
function finish() {
  for (let [g, m, l] of batches.values()) {
    let a = new T.InstancedMesh(g, m, l.length);
    l.forEach((v, i) => {
      v.updateMatrix();
      a.setMatrixAt(i, v.matrix);
    });
    a.receiveShadow = true;
    a.castShadow = !m.isMeshBasicMaterial && g!==petal && g!==bloom29 && g!==smallLeaves && g!==baluster;
    scene.add(a);
  }
  batches.clear();
}
const glowtex = tex(128, 128, (c) => {
  let g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
  [1, 0.52, 0.16, 0.04, 0].forEach((a, i) =>
    g.addColorStop([0, 0.07, 0.27, 0.58, 1][i], "rgba(255,255,255," + a + ")"),
  );
  c.fillStyle = g;
  c.fillRect(0, 0, 128, 128);
});
function glow(x, y, z, w, h, color, opacity, parent = night) {
  let s = new T.Sprite(
    new T.SpriteMaterial({
      map: glowtex,
      color,
      transparent: true,
      opacity,
      blending: T.AdditiveBlending,
      depthWrite: false,
    }),
  );
  s.position.set(x, y, z);
  s.scale.set(w, h, 1);
  parent.add(s);
  return s;
}
let skyTex = tex(4096, 2048, () => {}),
  sky = new T.Mesh(
    new T.SphereGeometry(490, 64, 32),
    basic(0xffffff, {
      map: skyTex,
      side: T.BackSide,
      fog: false,
      depthWrite: false,
    }),
  );
sky.renderOrder = -2;
scene.add(sky);
let env = skyTex.clone();
env.mapping = T.EquirectangularReflectionMapping;
scene.environment = env;
let clouds = document.createElement("canvas");
clouds.width = 2048;
clouds.height = 400;
for (let n = 0; n < 7; n++) {
  let l = document.createElement("canvas");
  l.width = 16 << n;
  l.height = 9 << n;
  let c = l.getContext("2d"),
    a = clouds.getContext("2d");
  for (let i = 0; i < l.width; i++)
    for (let j = 0; j < l.height; j++) {
      c.fillStyle = "hsl(0 0% " + 100 * R() + "%)";
      c.fillRect(i, j, 1, 1);
    }
  a.globalAlpha = [1, 0.5, 0.32, 0.21, 0.115, 0.07, 0.04][n];
  a.drawImage(l, 0, 0, 2048, 400);
}
let noise = clouds.getContext("2d").getImageData(0, 0, 2048, 400).data;
let panoramas=null
function skyPaint(mode){
 if(!panoramas)return
 const c=skyTex.image.getContext('2d')
 c.setTransform(2,0,0,2,0,0);c.fillStyle=['#0971cc','#12417b','#041528'][mode];c.fillRect(0,0,2048,1024)
 c.fillStyle=['#c9eeff','#ffb46f','#384365'][mode];c.fillRect(0,512,2048,512)
 if(mode===1){
  // One western sunset. Continue the cloud bank from its cooler eastern edge.
  c.drawImage(panoramas,0,422,1254,409,0,377,846,138)
  c.save();c.translate(1420,0);c.scale(-1,1)
  c.drawImage(panoramas,462,422,792,409,0,377,574,138);c.restore()
  c.drawImage(panoramas,462,422,792,409,1420,377,628,138)
  const wrap=c.createLinearGradient(0,0,149,0)
  wrap.addColorStop(0,'#e67850');wrap.addColorStop(1,'#e6785000')
  const seam=document.createElement('canvas');seam.width=298;seam.height=276
  const p=seam.getContext('2d');p.scale(2,2)
  p.save();p.translate(149,0);p.scale(-1,1);p.drawImage(panoramas,1070,422,184,409,0,0,149,138);p.restore()
  p.globalCompositeOperation='destination-in';p.fillStyle=wrap;p.fillRect(0,0,149,138)
  c.drawImage(seam,0,377,149,138)
 }else for(let i=-1;i<4;i++){
 c.save();c.translate(256+i*512+(i%2?512:0),0);c.scale(i%2?-1:1,1)
 c.drawImage(panoramas,0,mode*418+4,1254,409,0,377,512,138)
 c.restore()
 }
 const haze=c.createLinearGradient(0,376,0,410)
 haze.addColorStop(0,['#0971cc','#12417b','#041528'][mode]);haze.addColorStop(1,['#0971cc00','#12417b00','#04152800'][mode])
 c.fillStyle=haze;c.fillRect(0,375,2048,36)
 let x=mode===2?1572:143,y=mode===2?435:503
 if(mode!==0){
 let g=c.createRadialGradient(x,y,1,x,y,mode===2?26:86)
 g.addColorStop(0,mode===2?'#deedff':'#ffffcb');g.addColorStop(.22,mode===2?'#bfdfff50':'#ffb54d8c');g.addColorStop(1,'#ffb54d00')
 c.fillStyle=g;c.fillRect(0,0,2048,540)
 c.fillStyle='#fffee3';c.beginPath();c.arc(x,y,mode===2?3.7:6.5,0,7);c.fill()
 }
 // Rotate the whole evening panorama into alignment with the western key.
 if(mode===1){
  const copy=document.createElement('canvas')
  copy.width=4096;copy.height=2048
  copy.getContext('2d').drawImage(skyTex.image,0,0)
  c.drawImage(copy,-518,0,2048,1024);c.drawImage(copy,1530,0,2048,1024)
  const glow=c.createRadialGradient(1673,502,3,1673,502,196)
  glow.addColorStop(0,'#ffffcced');glow.addColorStop(.24,'#ffb85b80');glow.addColorStop(1,'#ff966000')
  c.fillStyle=glow;c.fillRect(0,0,2048,560)
 }

 skyTex.needsUpdate=true
}
const asphalt = tex(1024, 1024, (c, w, h) => {
  let a = c.createImageData(w, h);
  for (let i = 0; i < a.data.length; i += 4) {
    let x = (i / 4) % w,
      b =
        100 +
        64 * (R() + R() - 1) +
        noise[i % noise.length] * 0.18 +
        6 * Math.cos((x * pi) / 63);
    a.data.set([b, b, b + 3, 255], i);
  }
  c.putImageData(a, 0, 0);
  for (let j = 0; j < 90; j++) {
    c.strokeStyle = "#15161632";
    c.lineWidth = R() * 2;
    c.beginPath();
    let x = R() * w,
      y = R() * h;
    c.moveTo(x, y);
    for (let i = 0; i < 20; i++) c.lineTo((x += 10 * R() - 5), (y += 4 * R()));
    c.stroke();
  }
});
asphalt.repeat.set(1, 26);
const road = mat(0xbcbcc1, {
  map: asphalt,
  roughness: 0.85,
  bumpMap: asphalt,
  bumpScale: 0.018,
});
road.onBeforeCompile=shader=>{
 shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
 float laneX=abs(vMapUv.x/2.3-.5)*14.;
 vec2 uv=vMapUv;
 float seam=smoothstep(.15,.55,abs(fract(uv.y*.37)-.5));
 vec3 shifted=texture2D(map,uv+vec2(.309,.618)).rgb;
 diffuseColor.rgb=mix(diffuseColor.rgb,shifted*diffuse,.63*seam);
 float patches=texture2D(map,uv*.277+vec2(.18,.89)).r;
 diffuseColor.rgb=mix(diffuseColor.rgb,texture2D(map,vec2(uv.y,-uv.x)*.83+.47).rgb,.36);
 diffuseColor.rgb*=.87+.34*patches;
 float tracks=exp(-pow(abs(laneX-2.47)*2.1,2.))+exp(-pow(abs(laneX-4.45)*2.1,2.));
 diffuseColor.rgb*=(.87+.39*texture2D(map,vMapUv*3.41).r)*(1.-.128*tracks-.24*smoothstep(6.32,7.,laneX));`)
}
let surface = mesh(new T.PlaneGeometry(14, 398), road, 0, 0, -145);
surface.rotation.x = -pi / 2;
surface.castShadow = false;
const stone = mat(0xdac6a9),
  white = mat(0xffefd6),
  iron = mat(0x193737),
  gold = mat(0xdba459, { metalness: 0.6, roughness: 0.24 }),
  lamp = basic(0xffedb5),
  glass = mat(0x213b49, { metalness: 0.55, roughness: 0.16 }),
  leaf = mat(0x266033),
  red = mat(0xbd4030),
  paint = mat(0xfaf1d5);
for (let z = 36; z > -344; z -= 6) box(paint, 0, 0.007, z, 0.125, 0.008, 2.04);
const sidewalkTex=tex(1024,384,c=>{
 c.fillStyle='#95836e';c.fillRect(0,0,1024,384)
 for(let row=0;row<3;row++)for(let col=-1;col<6;col++){
 let x=col*205+row%2*102,y=row*128
 c.fillStyle='hsl(35 26% '+(73+R()*11)+'%)';c.fillRect(x+1,y+1,202,125)
 c.fillStyle='#ffffff66';c.fillRect(x+1,y+1,202,2)
 }
 for(let i=0;i<32000;i++){c.fillStyle=i%2?'#ffffff26':'#67462721';c.fillRect(R()*1024,R()*384,1.3,1)}
})
const pavingMat=mat(0xece7df,{map:sidewalkTex,bumpMap:sidewalkTex,bumpScale:.018})
// Allocate the outer 2.80 m of the boulevard to raised, protected cycleways.
const cyclePaint=mat(0xffffff,{map:tex(256,1024,c=>{
 c.fillStyle='#286965';c.fillRect(0,0,256,1024)
 for(let i=0;i<53000;i++){
  const h=Math.sin(i*12.764)*5471
  c.fillStyle=i%2?'#ffffff25':'#07162644';c.fillRect((h-Math.floor(h))*256,i%1024,1.2,1.8)
 }
 c.strokeStyle='#e7f3e5';c.lineWidth=4
 for(const x of [9,247])c.strokeRect(x,0,1,1024)
 c.fillStyle='#bbddd4'
 for(let i=0;i<1024;i+=128)c.fillRect(126,i,4,50)
 for(const s of [-1,1]){
  c.save();c.translate(128+s*61,512);if(s<0)c.rotate(pi)
  c.beginPath();c.moveTo(-19,119);c.lineTo(0,79);c.lineTo(19,119);c.moveTo(0,79);c.lineTo(0,174);c.stroke()
  c.rotate(-pi/2);c.scale(1.25,1.13)
  for(const x of [-26,26]){c.beginPath();c.arc(x,10,14,0,pi*2);c.stroke()}
  c.beginPath();c.moveTo(-26,10);c.lineTo(-12,-11);c.lineTo(1,10);c.closePath()
  c.lineTo(16,-11);c.lineTo(-12,-11);c.moveTo(26,10);c.lineTo(13,-22);c.lineTo(7,-22);c.stroke()
  c.restore()
 }
}),roughness:.88})
const granite45=tex(512,96,c=>{
 c.fillStyle='#bead99';c.fillRect(0,0,512,96)
 let state=144
 const rand=()=>((state=Math.imul(state,16807)>>>0)/4294967296)
 for(let i=0;i<19000;i++){
  const n=rand()
  c.fillStyle=n<.5?'#66493043':'#fff6dc7d';c.fillRect(rand()*512,rand()*96,1+rand()*2,1.3)
 }
 for(let x=0;x<512;x+=256){
  c.fillStyle='#514339';c.fillRect(x,0,3,96)
  c.fillStyle='#fff5d5';c.fillRect(x+3,0,2,96)
 }
})
const kerb45=mat(0xfaf5e9,{map:granite45,bumpMap:granite45,bumpScale:.006,roughness:.72})
for (let s of [-1, 1]) {
  box(paint, s * 5.34, 0.01, -152, 0.08, 0.008, 336);
  for(let b=-320;b<16;b+=8)box(cyclePaint,7.09*s,.13,b+4,2.8,.108,8)
  for(const b of [-320,16])box(white,7.09*s,.14,b,2.8,.09,.16)
  box(stone, s * 10, 0.065, -162, 6, 0.13, 364);
  for (let z = 19; z > -344; z -= 2) {
    box(kerb45, s * (z>=-320&&z<16?5.56:7.13), 0.14, z, 0.27, 0.15, 1.98);
    box(pavingMat, s * 10, 0.15, z, 5.44, 0.05, 1.984);
  }
  for (let z = 4; z > -320; z -= 18) {
    
    let x = s * 8.84;
    let pool = mesh(
      new T.PlaneGeometry(6, 23),
      basic(0xffad48, {
        map: glowtex,
        transparent: true,
        opacity: 0.39,
        blending: T.AdditiveBlending,
        depthWrite: false,
      }),
      s * 5.7,
      0.023,
      z,
      1,
      1,
      1,
      night,
    );
    pool.rotation.x = -pi / 2;
    pool.castShadow = false;
  }
}
const baluster=lathe([[.128,0],[.128,.08],[.082,.13],[.112,.21],[.058,.42],[.126,.54]])
for (let z = 55; z > -325; z -= 5) {
  if(z<=20||z===40)continue
  if(z===-85)continue
  const bankX=z<=20?-24:-12
  box(white, bankX, 0.65, z, 0.46, 1, 0.46);
  box(stone, bankX, 1.2, z, 0.57, 0.13, 0.57);
  if(z===45||z===-320)continue
  box(white,bankX,.93,z-2.5,.32,.13,5)
  box(white,bankX,.26,z-2.5,.32,.16,5)
  for(let i=1;i<=8;i++)put(baluster,white,bankX,.32,z-i*.555,1,1,1)

}
let waterMat = new T.ShaderMaterial({
  uniforms: {
    time: { value: 0 },
    ink: { value: C(0x007e89) },
    foam: { value: C(0xcbeede) },
  },
});
const oceanMode={value:1}
waterMat.uniforms.period=oceanMode
waterMat.vertexShader=`varying vec3 p; uniform float time;
void main(){
 p=(modelMatrix*vec4(position,1.)).xyz;
 float coast=smoothstep(12.,22.,-p.x);
 p.y+=coast*(.115*sin(p.x*.8+p.z*.34+time*1.14)+.065*sin(p.x*1.14-p.z*.7+time*1.47));
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`
waterMat.fragmentShader=`varying vec3 p;
uniform sampler2D bayImage,skyImage;uniform mat4 bayMatrix;uniform float bayHeight;uniform vec3 ink,foam;uniform float period,time;
float hash(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float noise(vec2 p){vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+1.),u.x),u.y);}
float waves(vec2 q){
 float h=0.,amp=.56;
 for(int i=0;i<5;i++){
 h+=amp*noise(q+vec2(-time*.57,time*.22));
 q=mat2(1.63,-1.23,1.23,1.63)*q+5.6; amp*=.49;
 }return h;
}
void main(){
 vec2 q=p.xz*vec2(.73,.38);float dist=length(cameraPosition-p);
 float e=.047+dist*.0035;
 float h=waves(q),a=waves(q+vec2(e,0)),b=waves(q+vec2(0,e));
 vec3 n=normalize(vec3(h-a,e*(4.4+.019*dist),h-b));
 vec3 v=normalize(cameraPosition-p),r=reflect(-v,n);
 float fres=.03+.82*pow(1.-clamp(dot(n,v),0.,1.),4.);
 float shore=1.-smoothstep(12.,38.,-p.x);
 vec3 base=ink*mix(vec3(.18,.4,.58),vec3(.31,1.18,1.06),shore)*(.61+.62*h);
 float phi=atan(r.z,-r.x)*.15915494;
 vec3 sky=texture2D(skyImage,vec2(fract(phi),.5+asin(clamp(abs(r.y),0.,1.))*.31831)).rgb;
 sky*=period>1.5?.47:.79;
 vec3 color=mix(base,sky,fres);
 if(abs(bayHeight-p.y)<.26){
  vec4 proj=bayMatrix*vec4(p.x,bayHeight,p.z,1.);
  vec2 uv=proj.xy/max(proj.w,.001);
  vec2 jitter=vec2(n.x*.062,n.z*.26+(h-.48)*.053);
  vec2 edge=min(uv,1.-uv);
  float mask=smoothstep(.002,.07,min(edge.x,edge.y))*step(.001,proj.w);
  vec2 t=clamp(uv+jitter,.005,.995);
  vec3 reflected=.5*texture2D(bayImage,t).rgb+.25*(texture2D(bayImage,t+vec2(.001,.003)).rgb+texture2D(bayImage,t-vec2(.001,.003)).rgb);
  color=mix(color,reflected,mask*(.29+.59*fres));
 }
 vec3 sun=normalize(period>1.5?vec3(-.113,.24,-.964):period>.5?vec3(-.905,.046,.425):vec3(-.68,.64,-.49));
 float spec=max(dot(r,sun),0.);
 color+=mix(vec3(1.,.70,.30),vec3(.42,.63,1.),step(1.5,period))*(pow(spec,470.)*2.7+pow(spec,53.)*.13);
 float crest=sin(p.x*1.62-time*1.87+noise(q*.22)*3.+h*2.);
 float lace=smoothstep(1.07,1.41,crest*.55+.85*h+noise(q*5.)*.26);
 color=mix(color,foam,lace*(.09+.36*shore));
 if(p.z>73. && p.x> -11. && p.x<49.){
  float depth=p.z-76.-2.*sin(.17*p.x);
  float nearSurf=1.-smoothstep(6.,22.,depth);
  color=mix(color,vec3(.014,.56,.52)*(period>1.5?.14:.88),nearSurf*.52);
  color+=vec3(.76,.88,.84)*(period>1.5?.12:.87)*nearSurf*smoothstep(.57,.98,sin(depth*2.7-time*1.37+h*3.)*.52+h*.72);
 }
 color=mix(color,sky,.31*smoothstep(69.,230.,dist));
 gl_FragColor=vec4(color,1.);
 #include <colorspace_fragment>
}
`
let sea = mesh(
  new T.PlaneGeometry(400, 540, 96, 142),
  waterMat,
  -212,
  -0.75,
  -160,
);
sea.rotation.x = -pi / 2;
sea.castShadow = false;
import {Reflector} from 'three/addons/objects/Reflector.js'
const mirrors=renderer.extensions.has('EXT_color_buffer_float')||renderer.extensions.has('EXT_color_buffer_half_float')
// One shared planar capture for the visible water level. Reproject the last
// capture between updates rather than drawing a second scene every frame.
const reflection=new Reflector(new T.PlaneGeometry(1,1),{textureWidth:576,textureHeight:384,multisample:0,clipBias:.001})
reflection.rotation.x=-pi/2
const waterUniforms=waterMat.uniforms
waterUniforms.bayImage={value:null}
waterUniforms.bayMatrix={value:new T.Matrix4()}
waterUniforms.bayHeight={value:-.75}
waterUniforms.skyImage={value:skyTex}
const mirrorDirection=V(),lastMirrorPosition=V(0,-500,0),lastMirrorLook=V()
let mirrorTime=-Infinity,previousSky=-1
function reflectedView(){
 camera.updateMatrixWorld()
 camera.getWorldDirection(mirrorDirection)
 const {x:a,z:b}=camera.position
 const pool=a>37&&a<77&&b>29&&b<58
 const height=pool?.152:a < -400?-1.15:-.75
 const enabled=mirrors&&ultra&&(pool||a< -6||b>31||b< -355||a<36&&mirrorDirection.x<.56)
 if(!enabled){waterUniforms.bayImage.value=null;waterUniforms.bayHeight.value=-100;return}
 const now=performance.now()
 if(waterUniforms.bayHeight.value===height&&previousSky===mode&&now-mirrorTime<100&&camera.position.distanceToSquared(lastMirrorPosition)<3&&mirrorDirection.dot(lastMirrorLook)>.991)return
 reflection.position.set(0,height,0)
 reflection.updateMatrixWorld()
 waterMat.visible=ripple.visible=false
 try{
  reflection.onBeforeRender(renderer,scene,camera)
 }finally{
  waterMat.visible=ripple.visible=true
 }
 waterUniforms.bayMatrix.value.copy(reflection.material.uniforms.textureMatrix.value).multiply(new T.Matrix4().copy(reflection.matrixWorld).invert())
 waterUniforms.bayImage.value=reflection.getRenderTarget().texture
 waterUniforms.bayHeight.value=height
 lastMirrorPosition.copy(camera.position);lastMirrorLook.copy(mirrorDirection)
 previousSky=mode;mirrorTime=now
}
const barkMap=tex(256,512,c=>{
 for(let y=0;y<512;y++)for(let x=0;x<256;x+=2){
  const n=Math.sin(87.43*x+y*1.193)*897.21
  const h=(y+3*Math.sin(.098*x+y*.011)+1.2*Math.sin(x*.32))%22.26
  const lum=42+18*(n-Math.floor(n))+h*.71-(h<3?28:0)
  c.fillStyle='hsl(32 24% '+lum+'%)';c.fillRect(x,y,2,1)
 }
})
let bark = mat(0x765034),
  frond = mat(0xffffff, { vertexColors: true, side: T.DoubleSide });

function palm(segments=19,count=23){
 const pts=[],uv=[],rgb=[],idx=[]
 for(let j=0;j<count;j++){
  const h=j/(count-1),a=j*2.4+.24*R(),L=(4.5+R())*(.44+.56*Math.sin(h*2.45)),start=pts.length/3,tw=R()-.5
  for(let i=0;i<=segments;i++)for(let v of [-1,0,1]){
    let t=i/segments,u=Math.sin(t*pi),r=L*t,b=v*(.41+.36*Math.sin(t*2.9))+.49*tw*u
    pts.push(Math.cos(a)*r-Math.sin(a)*b,(3.3-5.8*h)*t+(1.42+.45*h)*u+v*tw*t-(.29+.24*h)*Math.abs(v)*(.28+u)+.046*v*Math.sin(t*21+j),Math.sin(a)*r+Math.cos(a)*b)
    uv.push(t,(v+1)/2)
    rgb.push(...C(h>.79?0xffd692:j%3===0?0xc2ec99:0xf4ffcb).multiplyScalar((.38+.86*t)*(1.18-.37*h)).toArray())
    if(i<segments&&v<1){let k=start+i*3+v+1;idx.push(k,k+1,k+3,k+1,k+4,k+3)}
  }
 }
 const g=new T.BufferGeometry()
 for(let [key,data,size] of [['position',pts,3],['uv',uv,2],['color',rgb,3]])g.setAttribute(key,new T.Float32BufferAttribute(data,size))
 g.setIndex(idx);g.computeVertexNormals();return g
}
function lathe(profile){return new T.LatheGeometry(profile.map(([r,y])=>new T.Vector2(r,y)),16)}
const rings=[[.35,0]]
for(let i=1;i<=23;i++){let t=i/23,r=.147+.11*(1-t)**2;rings.push([r,t-.005],[r+.033,t])}
const trunk=new T.LatheGeometry(rings.map(([r,y])=>new T.Vector2(r,y)),10),leaves=palm(),urn=lathe([[.39,0],[.4,.15],[.24,.2],[.16,.41],[.42,.54],[.56,.86],[.6,.89],[.6,.99],[0,1]])
bark.color.set(0xe4c194);bark.map=bark.bumpMap=barkMap;bark.bumpScale=.057;bark.roughness=.91
const foliage=[leaves,palm(),palm(),palm()]
const botanicalSeed=seed;const smallLeaves=palm(5,14);seed=botanicalSeed
// Curved, folded understorey leaves with a raised midrib and irregular tips.
const understory=mat(0xffffff,{vertexColors:true,side:T.DoubleSide,roughness:.65})
const botanical31=Array.from({length:3},(_,k)=>{
 const p=[],uv=[],col=[],ix=[]
 for(let i=0;i<17;i++){
  const a=i*2.399+k*1.52,ca=Math.cos(a),sa=Math.sin(a),s=i/17,l=.79+.23*Math.cos(i*17+k)
  const start=p.length/3
  for(let j=0;j<=9;j++){
   const t=j/9,r=l*t*(.24+s),width=(.13+.036*Math.cos(i))*Math.sin(pi*t)**.63
   for(let v=-1;v<=1;v++){
    const b=v*width+.045*Math.sin(t*5+i)*t
    p.push(ca*r-sa*b,l*t*(1.9-.83*s)-t*t*(.45+.53*s)+Math.abs(v)*width*.36+.052*v*t*Math.sin(i),sa*r+ca*b)
    uv.push(t,v*.5+.5)
    col.push(...C([0x487329,0x23663b,0x6a9132,0x154e37][(k+i)%4]).multiplyScalar((.32+1.12*t)*(v?1:1.41)).toArray())
    const m=start+3*j+v+1
    if(j<9&&v<1)ix.push(m,m+1,m+3,m+1,m+4,m+3)
   }
  }
 }
 const g=new T.BufferGeometry()
 for(const [name,arr,n] of [['position',p,3],['uv',uv,2],['color',col,3]])g.setAttribute(name,new T.Float32BufferAttribute(arr,n))
 g.setIndex(ix);g.computeVertexNormals();return g
})
function clump31(x,y,z,k){
 const t=Math.sin(x*3.1+z*.13)
 put(botanical31[Math.floor((1+t)*1.49)],understory,x,y,z,k,k*(1.03+.25*t),k).rotation.y=t*pi
}
const nut31=mat(0x73602a,{roughness:.86})

// Folded fan blades, staggered layers and split tips.
const fan37=new T.BufferGeometry(),sage37=mat(0xffffff,{vertexColors:true,side:T.DoubleSide})
{
 const pos=[],rgb=[]
 for(let i=0;i<27;i++){
  const a=i*2.39996,h=.08+1.18*(i/26)-.39,L=1.05+.24*Math.cos(i*4)
  const p=(u,v)=>{
   const f=v*.058,r=L+u*Math.cos(f),w=u*Math.sin(f),q=h-.18*u
   const x=r*Math.cos(q),y=r*Math.sin(q)+.038*(v%2)
   return [x*Math.cos(a)-w*Math.sin(a),y,x*Math.sin(a)+w*Math.cos(a)]
  }
  const face=(a,b,c,k)=>{
   pos.push(...a,...b,...c)
   for(const v of [.75,1,.87])rgb.push(.18*k*v,.39*k*v,.102*k*v)
  }
  face([0,0,0],p(.02,-17),p(.02,17),.61)
  for(let j=-16;j<16;j++){
   const k=(j%2?.83:1.16)*(.68+.32*i/26),l=(1.68-.0017*j*j)*(1+.08*Math.cos(i+j*7))
   face(p(0,0),p(.72,j),p(.72,j+1),k)
   face(p(.72,j),p(l,j+.42),p(.72,j+1),k*1.14)
  }
 }
 fan37.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 fan37.setAttribute('color',new T.Float32BufferAttribute(rgb,3));fan37.computeVertexNormals()
}
function crown(x,y,z,k){
 if(k>.76&&x>-45&&z>-330){
  for(let j=0;j<7;j++){
   const a=j*2.4
   put(ball,nut31,x+.29*k*Math.cos(a),y-.23*k+.11*Math.sin(j),z+.29*k*Math.sin(a),.138*k,.197*k,.135*k)
  }
 }
 if(k>.72&&x<0&&x> -24&&z>-320&&(Math.floor(-z/28)%3===0||Math.floor(-z/18)%5===3)){
  put(fan37,sage37,x,y,z,k,k,k).rotation.set(.15*R(),R()*6.28,R()*.23);R();return
 }
 let o=put(k>.5?foliage[Math.abs(Math.floor(z*.91))%4]:smallLeaves,frond,x,y,z,k,k*(.8+.35*R()),k)
 o.rotation.set(.16*(R()-.5),R()*6.28,.23*(R()-.5))
}
const wind={value:0}
frond.onBeforeCompile=shader=>{
 shader.uniforms.wind=wind
 shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`outgoingLight+=diffuseColor.rgb*(gl_FrontFacing?.036:.23);
 #include <opaque_fragment>`)
 shader.vertexShader='uniform float wind;\n'+shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
 transformed.y+=uv.x*uv.x*.17*sin(wind*1.37+instanceMatrix[3].z*.6+position.z);
 transformed.x+=.112*uv.x*sin(wind+instanceMatrix[3].x+position.x);
 transformed.z+=uv.x*uv.x*(.09*sin(2.31*wind+position.y+instanceMatrix[3].x)+.041*sin(3.71*wind+position.z));`)
}

for(let s of [-1,1])for(let z=-2;z>-325;z-=15){
 if(s>0&&z>-65&&z!==-17)continue
 if([-77,-122,-182,-197,-242,-287].includes(z))continue
 let x=s*(s>0&&z===-17?11.33:10.73),h=7.45+R()*2.83
 let lean=(R()-.5)*.24
 put(trunk,bark,x,0,z,1,h,1).rotation.z=lean
 crown(x-Math.sin(lean)*h,h*Math.cos(lean),z,.9+R()*.27)
 pole(white,x,.34,z,.86,.37);pole(gold,x,.53,z,.87,.054)
 clump31(x,.51,z,.73);R();R();R();R()
 glow(x,1.72,z+.38,1.94,4.7,0xffaf50,1)
}
const sign = tex(1024, 192, (c) => {
  c.fillStyle = "#06322c";
  c.fillRect(0, 0, 1024, 192);
  c.fillStyle = "#ffdc8c";
  c.textAlign = "center";
  c.font = "bold 124px Georgia,serif";
  c.fillText("♠ TWO ACES", 512, 139);
  c.fillRect(0, 5, 1024, 5);
  c.fillRect(0, 182, 1024, 5);
});
const flower = mat(0xea2965),
  lilac = mat(0xff867b),
  petal = new T.BufferGeometry();
// Five cupped petals, shaded throats and pollen tips, shared by every planter.
{
 const vertices=[],colors=[]
 for(let i=0;i<5;i++){
  const a=i*pi*.4
  const p=(u,v,h)=>[u*Math.cos(a)-v*Math.sin(a),h,u*Math.sin(a)+v*Math.cos(a)]
  const root=p(.025,0,-.32),left=p(.74,-.45,.38),right=p(.78,.45,.36),tip=p(1.12,.06,.54),fold=p(.68,0,.13)
  for(const [a,b,c,t] of [[root,left,fold,.28],[root,fold,right,.28],[fold,left,tip,.78],[fold,tip,right,.78]]){
   vertices.push(...a,...b,...c);colors.push(t,t*.83,t,1,.95,1,1,1,1)
  }
  vertices.push(...root,...p(.19,0,.32),...p(.06,.18,.35));colors.push(1,2,1,1,17,1,1,13,1)
 }
 petal.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
 petal.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 petal.computeVertexNormals()
 petal.name='bloom32'
 for(const m of [flower,lilac]){m.side=T.DoubleSide;m.vertexColors=true}
}
const hues37=[0xfff1d2,0xff9832,0xc598ff,0x8549dc,0xfa384f,0xffc1bb,0xffdf48,0xffffff].map(c=>mat(c,{vertexColors:true,side:T.DoubleSide}))
function petals37(z,i){
 const zone=Math.floor(Math.abs(z+5)/27)%5
 return zone===4?(i%4?flower:lilac):hues37[zone*2+(i%4===0?1:0)]
}
for (let z = -9; z > -310; z -= 15)
  for (let x of [-10.8, 10.8]) {
    if(z< -61&&z> -116||z< -167&&z> -211||z< -228&&z> -296)continue
    put(urn,white,x,.18,z,1,1.1,1);pole(gold,x,1.16,z,.608,.052);crown(x,1.41,z,.202)
    put(ball, leaf, x, 1.36, z, 0.72, 0.31, 0.72);
    for (let i = 0; i < 97; i++) {
      let a = R() * pi * 2,
        r = R() * 0.83;
      put(
        petal,
        petals37(z,i),
        x + Math.sin(a) * r,
        1.78 - r**4 * 1.38 + R() * 0.19,
        z + Math.cos(a) * r,
        .106,.094,.1,
      );
    }
  }
const bayWindows=[]
let towers = tex(128, 256, (c) => {
  c.fillStyle = "#192439";
  c.fillRect(0, 0, 128, 256);
  for (let i = 0; i < 8; i++)
    for (let j = 0; j < 20; j++) {
      c.fillStyle = R() < 0.28 ? "#ffcd7a" : "#445673";
      c.fillRect(i * 16, j * 13, 12, 8);
    }
});
let block = mat(0x869ac7, {
  map: towers,
  emissiveMap: towers,
  emissive: 0xffe6bc,
  emissiveIntensity: 0.4,
});
let warm = mat(0xe4c6a9),
  aqua = mat(0x468f89),
  windows = mat(0x425566, { metalness: 0.4, roughness: 0.18 });
const teal = mat(0x01574d),
  brass = mat(0xe4ac50, { metalness: 0.64, roughness: 0.27 }),
  tint = mat(0x102e42, { metalness: 0.46, roughness: 0.15 });
const amber = basic(0xffdb8a),
  limestone = mat(0xead6b3),
  terracotta = mat(0xb76849);
const panel = tex(512, 512, (c) => {
  let g = c.createLinearGradient(0, 0, 0, 512);
  ["#1b2a34", "#726049", "#deb075", "#34281f", "#161d21"].forEach((v, i) =>
    g.addColorStop(i / 4, v),
  );
  c.fillStyle = g;
  c.fillRect(0, 0, 512, 512);
  for (let x = 0; x < 512; x += 128) {
    c.fillStyle = "#37291f";
    c.fillRect(x, 0, 8, 512);
    c.fillStyle = "#ffe2a8";
    c.fillRect(x + 48, 0, 2, 128);
    c.beginPath();
    c.arc(x + 49, 139, 14, 0, 7);
    c.fill();
    c.fillStyle = "#322e29";
    c.fillRect(x + 19, 365, 83, 147);
    c.fillRect(x + 12, 345, 102, 18);
    for (let j = 0; j < 13; j++) {
      c.fillStyle = j % 2 ? "#c088555e" : "#ffe6b878";
      c.fillRect(x + 8 + j * 2, 0, 2, 512);
    }
  }
});
const rooms = mat(0xf6d8b8, {
  map: panel,
  emissiveMap: panel,
  emissive: 0xffc48d,
  roughness: 0.23,
  metalness: 0.36,
});
const logoTex = tex(1536, 256, (c) => {
  c.fillStyle = "#052e2e";
  c.fillRect(0, 0, 1536, 256);
  c.fillStyle = "#ffd992";
  c.textAlign = "center";
  c.shadowColor = "#f9b245";
  c.shadowBlur = 6;
  c.font = "bold 151px Georgia, serif";
  c.fillText("TWO ACES", 768, 191, 1430);
  for (let y of [6, 246]) c.fillRect(0, y, 1536, 4);
});
const emblem = tex(512, 512, (c) => {
  c.fillStyle = "#052c29";
  c.fillRect(0, 0, 512, 512);
  c.fillStyle = "#ffdb83";
  c.beginPath();
  c.moveTo(256, 54);
  c.bezierCurveTo(215, 155, 8, 244, 99, 347);
  c.bezierCurveTo(163, 410, 238, 339, 242, 313);
  c.lineTo(199, 440);
  c.lineTo(313, 440);
  c.lineTo(270, 313);
  c.bezierCurveTo(274, 339, 349, 410, 413, 347);
  c.bezierCurveTo(504, 244, 297, 155, 256, 54);
  c.fill();
});
const logo = basic(0xffffff, { map: logoTex }),
  ace = basic(0xffffff, { map: emblem });
const pavings = mat(0xb89c80);
box(pavings,19,.055,-29.5,12,.19,91)
box(pavings,19,.055,-209,12,.19,230)
const inlet=mesh(new T.PlaneGeometry(185,19,66,8),waterMat,80.5,-.75,-84.5)
inlet.rotation.x=-pi/2;inlet.castShadow=false
box(iron,0,-.17,-84.5,25.9,.27,19)
for(let z of [-75,-94])box(stone,34,-.5,z,42,1.3,.52)
for(let s of [-1,1]){
 for(let z of [-75,-94]){
  box(white,8.94*s,1.48,z,.89,2.96,.89)
  box(brass,8.94*s,2.99,z,1.01,.14,1.01)
  box(lamp,8.94*s,3.43,z,.69,.76,.69)
  box(iron,8.94*s,3.86,z,.98,.16,.98)
  glow(8.94*s,3.44,z,2.4,2.4,0xffcb76,.9)
 }
 for(let z=-75;z>=-94;z-=.5)box(iron,(s<0?-24:s*12.18),.81,z,.07,1.26,.07)
 for(let y of [.35,1.41])box(brass,(s<0?-24:s*12.18),y,-84.5,.13,.09,19.1)
 box(amber,7.23*s,.28,-84.5,.12,.07,19)
 for(let z=-76;z>-94;z-=3)box(iron,s*7.23,.43,z,.12,.45,.12)
}
// Wrap both sides of the canal around the marina rather than ending the water in the sky.
for(let side of [-1,1]){
 const edgeZ=side>0?-75:-94
 box(stone,106,-.7,edgeZ+side*32,169,1.66,64)
 box(leaf,127,.23,edgeZ+side*36,127,.2,66)
 box(pavings,105,.17,edgeZ+side*1.52,168,.17,3.04)
 for(let i=0;i<18;i++){
  const ax=27+i*8.15,az=edgeZ+side*(4+.7*Math.sin(i))
  pole(iron,ax,1.93,edgeZ+side, .07,3.6)
  pole(lamp,ax,3.84,edgeZ+side,.24,.63)
  put(ball,leaf,ax,1.3,az,3.7,1.32+.41*Math.cos(i),1.81)
  if(i%2===0){
    const h=7.6+Math.sin(i)*1.32
    put(trunk,bark,ax,0,az,h*.12,h,1)
    put(leaves,frond,ax,h,az,.89,.97,.89).rotation.y=i
  }
  if(i>1){
   const floors=2+Math.floor((1+Math.sin(i*37+side)) * 2.4)
   const level=3.22*floors
   box(i%2?white:limestone,ax,level*.5,edgeZ+side*13,7.83,level,9)
   for(let j=0;j<floors;j++){
     box(j%3?windows:rooms,ax,j*3.22+1.6,edgeZ+side*8.43,6.65,2.38,.22)
     box(white,ax,j*3.22+3,edgeZ+side*8.08,8.12,.28,1.42)
     box(amber,ax,j*3.22+2.86,edgeZ+side*7.39,7.82,.05,.06)
   }
  }
 }
}
box(stone,171,-.53,-84,17,1.67,31)
for(let i=0;i<9;i++){
 const h=7+5*Math.sin(i*15)
 box(aqua,170,h/2,-102+i*4.5,10,h,4.23)
 box(white,170,h,-102+i*4.5,10.43,.31,4.41)
}

function tower(X, Z, r, levels, finish, club) {
  const ring = (m, y, h, rad) =>
    put(new T.CylinderGeometry(rad, rad, h, 48), m, X, y, Z, 1, 1, 1);
  // rounded ocean-facing facade with recessed window bays
  const tile = (m, a, rad, y, w, h, d) => {
    let o = box(m, X + rad * Math.sin(a), y, Z + rad * Math.cos(a), w, h, d);
    o.rotation.y = a;
    return o;
  };
  const wrap = (m, y, h, rad, arc, dir) =>
    mesh(
      new T.CylinderGeometry(rad, rad, h, 48, 1, true, dir - arc / 2, arc),
      m,
      X,
      y,
      Z,
    );
  const az = -0.61;
  ring(finish, levels * 2, levels * 4, r - 0.18);
  for (let l = 0; l < levels; l++) {
    let base = 4 * l;
    ring(white, base + 3.82, 0.38, r + 0.59);
    ring(brass, base + 3.56, 0.11, r + 0.55);
    ring(amber, base + 3.63, 0.045, r + 0.58);
    for (let j = -13; j <= 6; j++) {
      const a = (j * pi) / 16;
      tile(
        l === 0 || j % 3 === 0 ? rooms : windows,
        a,
        r - 0.095,
        base + 1.98,
        0.193 * r,
        3.04,
        0.12,
      );
      tile(brass, a + 0.098, r + 0.025, base + 1.99, 0.062, 3.18, 0.145);
      if (j % 3 === 0)
        tile(finish, a + 0.098, r + 0.048, base + 1.99, 0.19, 3.23, 0.26);
      if (l > 0) {
        tile(iron, a, r + 0.47, base + 0.95, 0.2 * (r + 0.5), 0.075, 0.07);
        for (let k = 0; k < 3; k++)
          tile(
            iron,
            a + (k - 1) * 0.065,
            r + 0.47,
            base + 0.5,
            0.029,
            0.9,
            0.03,
          );
      }
      if (!l && j % 3 === 0) {
        tile(lamp, a + 0.098, r + 0.24, 2.25, 0.126, 0.78, 0.128);
        glow(
          X + (r + 0.52) * Math.sin(a + 0.098),
          2.25,
          Z + (r + 0.52) * Math.cos(a + 0.098),
          2.7,
          3.9,
          0xffa43c,
          0.96,
        );
      }
    }
  }
  ring(finish, 4 * levels + 0.27, 0.55, r + 0.1);
  ring(brass, 4 * levels + 0.59, 0.1, r + 0.18);
  if (!club) return;
  for(let i=-5;i<=5;i++){
    let a=az+i*.109
    tile(brass,a,r+.44,8.96,.041,1.66,.08)
    if(i%2===0&&Math.abs(i)>2){
      tile(amber,a,r+.56,9.12,.15,.68,.16)
      glow(X+(r+.86)*Math.sin(a),9.12,Z+(r+.86)*Math.cos(a),1.96,2.45,0xffbb60,.72)
    }
  }
  for(let f=1;f<=3;f++){
   ring(brass,f*4+.16,.065,r+.87)
   ring(amber,f*4-.22,.077,r+.86)
   for(let j=-10;j<=4;j++){
    const a=j*.19635
    if(Math.abs(a-az)<.43)continue
    tile(white,a,r+.14,f*4+1.93,.105,3.53,.39)
    tile(brass,a,r+.36,f*4+1.93,.032,3.48,.06)
    if((j+f)%3===0){
      const x=X+Math.sin(a)*(r+.65),z=Z+Math.cos(a)*(r+.65)
      crown(x,4*f+.65,z,.205)
    }
   }
  }
  let canopy=mat(0xf5b649)
  for(let j=-3;j<=3;j++){
    const a=az+j*.072,h=3.45-Math.abs(j)*.57
    tile(j%2?teal:white,a,r+.29,15.1+h/2,.56,h,.48)
    tile(brass,a,r+.55,15.1+h/2,.069,h,.06)
  }
  for(let l of [2,3]){
    ring(brass,4*l+.29,.054,r+.81)
    ring(brass,4*l+1,.062,r+.81)
    for(let j=-48;j<=22;j++)tile(iron,j*.044,r+.81,4*l+.61,.032,.79,.032)
  }
  for(let j=-4;j<=4;j++){
    let a=az+j*.164
    tile(brass,a,r+.845,1.96,.053,3.55,.085)
    tile(brass,a,r+.845,3.07,1.26,.072,.089)
    if(Math.abs(j)>1){tile(teal,a,r+1.23,3.41,1.41,.1,1.47).rotateX(.35);tile(brass,a,r+1.92,3.14,1.45,.09,.07)}
  }
  for(let l of [1,2,3]){
    ring(white,l*4+.04,.32,r+.83)
    ring(amber,l*4-.16,.045,r+.84)
    for(let j=-10;j<=5;j++){
      let a=j*.19635
      if(l>=2&&Math.abs(a-az)<.46)continue
      if(l!==1){
       let sail=tile(canopy,a,r+.8,4*l+2.99,1.68,.112,1.88);sail.rotateX(.43)
       tile(canopy,a,r+1.65,4*l+2.59,1.72,.19,.04)
      }
      if(j%3===0&&Math.abs(a-az)>.43){
        tile(teal,a,r+.67,4*l+.29,1.27,.41,.38)
        for(let q=0;q<44;q++){
          let theta=a+.175*(R()-.5),dist=r+.81+R()*.22
          put(petal,q%3?flower:leaf,X+Math.sin(theta)*dist,4*l+.63-R()**3*1.35,Z+Math.cos(theta)*dist,.145,.16,.154)
        }
      }
    }
  }
  for(let s of [-1,1]){
    let a=az+s*.388,x=X+(r+1.98)*Math.sin(a),z=Z+(r+1.98)*Math.cos(a)
    pole(teal,x,.75,z,.59,1.08);pole(gold,x,1.23,z,.625,.086)
    crown(x,1.62,z,.34)
    for(let y of [1.46,2.4,3.35])glow(x,y,z,2.6,2.5,0xffaa44,.52)
  }

  ring(teal, 5.04, 2.14, r + 0.65);
  wrap(logo, 5.04, 2.12, r + 0.7, 1.47, az);
  for (let y of [3.95, 6.12]) ring(brass, y, 0.112, r + 0.71);
  tile(teal, az, r + 0.55, 13.13, 4.41, 6.38, 0.48);
  const spade=new T.Shape()
  spade.moveTo(0,1.56)
  spade.bezierCurveTo(-.38,.8,-1.89,.2,-1.18,-.71)
  spade.bezierCurveTo(-.74,-1.17,-.23,-.83,-.102,-.54)
  spade.lineTo(-.41,-1.4);spade.lineTo(.41,-1.4);spade.lineTo(.102,-.54)
  spade.bezierCurveTo(.23,-.83,.74,-1.17,1.18,-.71)
  spade.bezierCurveTo(1.89,.2,.38,.8,0,1.56)
  let relief=mesh(new T.ExtrudeGeometry(spade,{depth:.13,bevelSegments:4,bevelSize:.069,bevelThickness:.063}),mat(0xffcc56,{metalness:.63,roughness:.27,emissive:0x9f570d}),X+(r+.86)*Math.sin(az),13.3,Z+(r+.86)*Math.cos(az));relief.rotation.y=az
  for(let h of [10.04,16.3])tile(brass,az,r+.81,h,4.48,.087,.07)
  for (let s of [-1, 1])
    for (let i = 0; i < 3; i++) {
      let a = az + s * (0.3 + i * 0.049);
      tile(
        i === 1 ? brass : finish,
        a,
        r + 0.68,
        13.36,
        0.24,
        7.38 - i * 0.59,
        0.37,
      );
      tile(amber, a, r + 0.88, 13.36, 0.044, 7.3 - i * 0.6, 0.03);
    }
  for (let j = 0; j < 5; j++)
    tile(
      limestone,
      az,
      r + 1.03,
      0.22 + j * 0.094,
      5.9 - j * 0.18,
      0.12,
      3.75 - j * 0.54,
    );
  for (let i = -1; i <= 1; i++)
    tile(
      brass,
      az,
      r + 0.86,
      8.65 + i * 0.23,
      2.4 - Math.abs(i) * 0.67,
      0.054,
      0.04,
    );
  tile(iron, az, r + 0.48, 1.94, 4.08, 3.28, 0.29);
  for (let s of [-1, 1]) {
    let a = az + s * 0.116;
    tile(rooms, a, r + 0.786, 1.94, 1.66, 2.94, 0.075);
    tile(brass, a, r + 0.982, 1.92, 0.1, 1.16, 0.11);
  }
  for (let i = -2; i <= 2; i++)
    tile(brass, az + i * 0.116, r + 0.955, 1.94, 0.052, 3.08, 0.056);
  tile(teal, az, r + 1.12, 3.47, 6.25, 0.41, 3.78);
  tile(amber, az, r + 1.13, 3.25, 6.3, 0.047, 3.77);
  for (let s of [-1, 1]) {
    let a = az + s * 0.29,
      px = X + (r + 2.6) * Math.sin(a),
      pz = Z + (r + 2.6) * Math.cos(a);
    pole(brass, px, 1.78, pz, 0.106, 3.1);
    pole(white, px, 0.54, pz, 0.27, 0.68);
    tile(brass, az + s * 0.09, r + 0.13, 1.63, 0.074, 2.44, 0.15);
  }
}
for (let j of [0, 1, 2]) {
  let h = j * 4;
  box(limestone, 30, h + 2, -40, 14, 4, 50);
  box(white, 22.58, h + 3.89, -40, 2, 0.34, 50);
  for (let t = -62; t < -15; t += 3.8) {
    box(j === 0 ? rooms : windows, 22.93, h + 1.9, t, 0.19, 2.96, 3.36);
    box(brass, 22.79, h + 1.95, t, 0.074, 2.99, 0.076);
    box(white, 22.73, h + 1.93, t - 1.865, 0.57, 3.7, 0.35);
    if (j === 0) {
      box(teal, 21.88, 3.05, t, 2.6, 0.19, 3.56).rotation.z = 0.22;
      box(amber, 20.61, 2.75, t, 0.06, 0.066, 3.56);
    } else {
      box(iron, 21.84, h + 0.89, t, 0.055, 0.073, 3.8);
      for (let k = -3; k <= 3; k++)
        box(iron, 21.84, h + 0.47, t + k * 0.52, 0.04, 0.96, 0.04);
    }
  }
}
for (let t of [-17, -65,-73]) {
  put(trunk, bark, 15.85, 0, t, 1, 7.3, 1);
  put(leaves, frond, 15.85, 7.3, t, 0.89, 0.92, 0.89).rotation.y = t;
  pole(white, 15.85, 0.56, t, 1.04, 0.78);
  put(ball, leaf, 15.85, 1, t, 1.21, 0.56, 1.21);
  for (let n = 0; n < 18; n++)
    put(
      petal,
      flower,
      15.85 + Math.cos(n) * 0.91,
      1.38 + Math.sin(7 * n) * 0.13,
      t + Math.sin(n) * 0.91,
      0.19,
      0.18,
      0.19,
    );
}
// Street cafés and a planted terrace beyond the pedestrian path.
const linen=mat(0xffefd0,{side:T.DoubleSide}),shade=mat(0x0b574b,{side:T.DoubleSide})
const parasol=new T.ConeGeometry(1.68,.7,12,1,true)
const seat=new T.CylinderGeometry(.314,.275,.125,12)
for(let [n,z] of [-32,-38,-61,-70,-90,-110,-153,-177,-210,-230,-250,-264].entries()){
 if(z<=-230)continue
 let x=n<2?14.1:11.59
 pole(brass,x,1.75,z,.042,3.15)
 put(parasol,n%3?linen:shade,x,3.26,z,1,1,1)
 pole(gold,x,3.65,z,.066,.15)
 pole(iron,x,.56,z,.077,.79)
 pole(white,x,.976,z,.69,.083)
 pole(teal,x,1.145,z,.102,.26)
 crown(x,1.36,z,.069)
 for(let side of [-1,1]){
  const cz=z+side*.97
  put(seat,teal,x,.62,cz,1,1,1)
  box(teal,x,.93,cz+.26*side,.59,.56,.11)
  for(let dx of [-.21,.21])for(let dz of [-.18,.18])pole(brass,x+dx,.38,cz+dz,.023,.47)
 }
}
for(let z=-22;z>-310;z-=25){
 box(iron,-10.78,.65,z,.08,.71,2.52)
 for(let j=0;j<4;j++)box(terracotta,-10.56+j*.126,.61,z,.113,.072,2.48)
 for(let j=0;j<3;j++)box(terracotta,-10.77,.76+j*.14,z,.09,.116,2.48)
 for(let s of [-1,1])box(iron,-10.52,.38,z+s*.94,.48,.43,.07)
}

tower(17.85, -51, 6.78, 4, limestone, true);
tower(21, -102, 6.6, 5, aqua, false);
tower(20, -221, 6.3, 3, white, false);
// Promenade retail bays. All dimensions in metres. Only the signs need individual textures.
const archTrim=new T.TorusGeometry(1.59,.12,6,24,Math.PI),brushed=mat(0xb67848,{roughness:.48,metalness:.34})
const velvet=mat(0x153539,{emissive:0x011315}),sand=mat(0xe4cfa8,{roughness:.81})
const bronzeGlass=new T.MeshPhysicalMaterial({color:0x42545b,metalness:.49,roughness:.23,clearcoat:1,clearcoatRoughness:.11,emissive:0x07121c})
const canopy=new T.CylinderGeometry(1,1,1,32)
function lettering(title,x,y,z,w,h,bg='#073532'){
 const art=tex(1024,160,c=>{
 c.fillStyle=bg;c.fillRect(0,0,1024,160)
 c.fillStyle='#ffe2a6';c.textAlign='center';c.font='bold 99px Georgia';c.fillText(title,512,112,932)
 for(const i of [5,151])c.fillRect(0,i,1024,4)
 })
 const plate=mesh(new T.PlaneGeometry(w,h),basic(0xffffff,{map:art}),x,y,z)
 plate.rotation.y=-pi/2;plate.castShadow=false;return plate
}
function arcade(front,z,hotel){
 const finish=hotel?white:sand,accent=hotel?velvet:brushed
 const w=20,top=hotel?20:12

 box(finish,front+6,top/2+2,z,12,top-4,w)
 box(velvet,front+8,2,z,8,4,w)
 box(pavingMat,front+1.6,.18,z,5,.1,w)
 for(let s of [-1,1]){
  box(finish,front+2,2,z+s*9.88,4,4,.24)
  for(let l=0;l<top/4;l++){
   for(let j=0;j<3;j++){
    const u=front+1.92+j*4
    box((j+l)%3?bronzeGlass:rooms,u,l*4+2,z+s*10,3.22,2.95,.15)
    box(brass,u,l*4+2,z+s*10.1,.08,3,.08)
   }
   box(white,front+5.73,l*4+3.89,z+s*10.12,12.7,.24,.68)
  }
 }
 for(let j=-2;j<=2;j++){
  const t=z+j*4
  for(let a of [-1,1]){
   const b=t+a*1.91
   box(finish,front,2.02,b,.87,3.98,.43)
   box(accent,front-.46,2,b,.11,3.76,.17)
   box(brass,front,.54,b,1.03,.12,.67)
   box(amber,front-.54,2.12,b,.05,1.01,.087)
  }
  if(!hotel){
   const rim=put(archTrim,white,front-.41,2.11,t,1,1,1)
   rim.rotation.y=-pi/2
   for(let s of [-1,1])pole(white,front-.4,1.14,t+s*1.59,.117,2)
  }
  box(rooms,front+3.86,2,t,.12,3.55,3.8)
  for(let k of [-1,0,1])box(brass,front+3.7,2,t+1.47*k,.12,3.55,.069)
  box(amber,front+1.8,3.86,t,3.74,.07,.07)
  pole(brass,front+1.55,3.56,t,.036,.86)
  pole(velvet,front+1.55,3.11,t,.48,.21)
  pole(lamp,front+1.55,2.97,t,.43,.09)
  if(j===0){
   for(let k of [-1,1]){
    box(bronzeGlass,front+.18,1.84,t+k*.79,.09,3.2,1.54)
    box(brass,front+.09,1.84,t+k*.08,.1,3.2,.087)
    box(gold,front-.02,1.69,t+k*.23,.13,1.06,.062)
   }
  }else if(!hotel){
   box(velvet,front+1.51,.67,t,1.22,.91,3.48)
   box(white,front+1.51,1.15,t,1.33,.12,3.62)
   for(let n=-1;n<=1;n++){
    pole(brass,front+1.42,1.28,t+n,.39,.09)
    pole(n?brushed:terracotta,front+1.42,1.47,t+n,.31,.32)
    pole(white,front+1.42,1.63,t+n,.316,.057)
    put(ball,red,front+1.42,1.71,t+n,.085,.08,.08)
   }
  }else{
   pole(iron,front+1.54,.78,t,.86,1.15)
   pole(gold,front+1.54,1.38,t,.89,.09)
   crown(front+1.54,1.67,t,.52)
  }
  for(let l=1;l<top/4;l++){
   const h=l*4
   box((l*7+j*3)%5===0?rooms:bronzeGlass,front-.08,h+1.98,t,.2,3.34,3.48)
   for(let s of [-1,1]){
    box(accent,front-.21,h+1.96,t+s*.81,.095,3.32,.08)
    box(white,front-.45,h+1.97,t+s*1.91,1.09,3.95,.25)
   }
   box(white,front-.64,h-.07,t,1.65,.26,4.02)
   // Alternating sunshades and recessed timber screens
   if((j+l)%2!==0){
    const cloth32=hotel?velvet:terracotta
    for(let n=-4;n<=4;n++){
     const m=n%2||hotel?cloth32:white
     box(m,front-1.04,h+3.16,t+n*.39,1.83,.078,.392).rotation.z=.34
     box(m,front-1.9,h+2.74,t+n*.39,.062,.27,.39)
    }
    for(const s of [-1,1])line(V(front-.27,h+2.16,t+s*1.63),V(front-1.9,h+2.85,t+s*1.63),.028,brass)
   }else for(let n=0;n<6;n++)box(brushed,front-.38,h+2,t+(j%2?1:-1)*(1.61-.14*n),.16,3.31,.064)
   box(brass,front-1.44,h-.026,t,.06,.048,3.96)
   box(brass,front-1.42,h+.93,t,.066,.076,4)
   for(let k=-6;k<=6;k++)box(iron,front-1.42,h+.45,t+k*.31,.039,.91,.039)
   if((j+l)%2===0){
    box(velvet,front-1.54,h+.72,t,.43,.39,2.84)
    for(let k=-4;k<=4;k++){
     put(ball,leaf,front-1.63,h+.97,t+k*.32,.23,.26,.25)
     put(petal,flower,front-1.83,h+.96+.18*Math.sin(k*2),t+k*.32,.17,.22,.21)
    }
   }
  }
 }
 for(let y of [4,top]){
  box(white,front-.77,y,z,2.04,.46,20.66)
  box(amber,front-1.81,y-.09,z,.055,.061,20.46)
 }
 for(let j of [-2,-1,1,2])box(accent,front-.69,top+.96,z+j*4,.32,1.6,3.97)
 box(velvet,front-.91,top+1,z,.88,2.4,4.18)
 const badge=mesh(new T.PlaneGeometry(1.87,1.87),ace,front-1.38,top+1,z)
 badge.rotation.y=-pi/2
 if(hotel){
  for(let j=-2;j<=2;j++){
    const h=5.1-Math.abs(j)*1.13
    box(white,front+1,top+h/2,z+j*1.55,2.3,h,1.49)
    box(brass,front-.18,top+h/2,z+j*1.55,.09,h,.17)
  }
  put(canopy,velvet,front,3.47,z,3.5,.4,4.9)
  put(canopy,gold,front,3.26,z,3.52,.07,4.92)
 }
 lettering(hotel?'М А Я К   ·   H O T E L':'К А Ф Е   П Р Я Н И К',front-1.89,4.39,z,9.42,1.16,hotel?'#083431':'#54281b')
}
arcade(17.3,-29,false)
arcade(15.7,-142,true)

const ironwork41=new T.TorusGeometry(.378,.022,5,20),reveal41=new T.TorusGeometry(1,.058,8,32,pi),ivory41=mat(0xffe6bf,{map:sidewalkTex,roughness:.5})
const pane42=mat(0x779799,{roughness:.16,transparent:true,opacity:.39,depthWrite:false})
const sculpture42=new T.TorusGeometry(.36,.086,9,36)
const shopPlanes42=[]
const capture42=new Reflector(new T.PlaneGeometry(1,1),{textureWidth:384,textureHeight:256,multisample:0,clipBias:.001})
capture42.rotation.y=-pi/2
const reflected42={value:null},projection42={value:new T.Matrix4()},plane42={value:-500}
let last42=-Infinity
function shops42(){
 const oldPlane=plane42.value;plane42.value=-500;reflected42.value=null
 if(!ultra||!mirrors||mirrorDirection.x<.11)return
 const p=camera.position
 const active=shopPlanes42.find(([x,z,r])=>x>p.x&&x-p.x<24&&Math.abs(z-p.z)<r+18&&Math.abs(z-p.z-(x-p.x)*mirrorDirection.z/mirrorDirection.x)<r+6)
 if(!active)return
 const x=active[0],now=performance.now()
 plane42.value=x
 if(oldPlane!==x||now-last42>125){
  capture42.position.set(x,0,0);capture42.updateMatrixWorld()
  pane42.visible=false
  try{capture42.onBeforeRender(renderer,scene,camera)}finally{pane42.visible=true}
  projection42.value.copy(capture42.material.uniforms.textureMatrix.value).multiply(capture42.matrixWorld.clone().invert())
  plane42.value=x;last42=now
 }
 reflected42.value=capture42.getRenderTarget().texture
}

const fabrics = [teal, terracotta, iron];
for (let [z, floors, width, kind] of [

  [-121, 3, 17, 2],
  [-164, 4, 20, 0],
  [-186, 3, 21, 1],
  [-203, 5, 13, 2],
  [-239, 4, 17, 0],
  [-260, 2, 19, 2],
  [-283, 3, 21, 1],
  [-308, 6, 22, 0],
]) {
  if(z===-121||z===-239||z===-283)continue
  let front = 13.7 + kind * 1.17,
    wall = z===-260?terracotta:z===-203?velvet:z===-308?brushed:[white, limestone, aqua][kind],
    fabric = fabrics[kind];
  const shutters=kind===1?teal:brushed
  const crownY=floors*4
  box(white,front+8.74,crownY+.12,z,19.5,.4,width+.5)
  for(let s of [-1,1]){
    box(wall,front-.32,crownY/2,z+s*(width/2-.29),1.25,crownY,.55)
    box(brass,front-1,crownY/2,z+s*(width/2-.29),.14,crownY,.11)
  }
  if(z!==-203&&z!==-260){
  if(kind===1){
    for(let i=0;i<5;i++)box(white,front-.15,crownY+.37+i*.34,z,.87,.38,width*(.65-i*.111))
  }else if(kind===2){
    box(velvet,front+4,crownY+1.25,z,7,2.4,width*.71)
    box(white,front+4,crownY+2.55,z,8,.31,width*.78)
    for(let n=-4;n<=4;n++)box(brass,front+.29,crownY+1.22,z+n*1.03,.22,2.36,.1)
  }else{
    for(let j=-2;j<=2;j++){
      box(white,front+.21,crownY+1.61,z+j*3,1,3.2,.34)
      box(shutters,front+.4,crownY+3.26,z+j*3,2,.19,3.15)
    }
  }
  }
  const shopName=({'-121':'М А Р И Н А','-164':'T W O   A C E S   •   A T E L I E R','-186':'Б А Р   В И С К И','-260':'Г А Л Е Р Е Я','-308':'П О Р Т  •  2 1'})[z]
  if(shopName)lettering(shopName,front-2.27,3.48,z,8.34,.93)
  shopPlanes42.push([front+.098,z,width/2])
  box(wall,front+10.1,2,z,15.8,4,width)
  box(wall,front+9.34,2*floors+2,z,17.32,4*floors-4,width)
  for (let l = 0; l < floors; l++) {
    let h = l * 4;
    for (let side of [-1, 1]) {
      let end = z + side * (width / 2 + 0.1);
      for (let j = 0; j < 4; j++) {
        box(windows, front + 2 + j * 4, h + 1.98, end, 3.2, 2.87, 0.14);
        box(
          brass,
          front + 2 + j * 4,
          h + 1.98,
          end + side * 0.1,
          0.09,
          2.87,
          0.08,
        );
      }
      box(white, front + 8, h + 3.82, end, 18, 0.29, 1.5);
    }
    box(white, front - 0.61, h + 3.82, z, 1.7, 0.32, width + 0.46);
    box(brass, front - 1.42, h + 3.59, z, 0.08, 0.13, width + 0.32);
    let count = Math.floor(width / 3.15),
      bay = width / count;
    for (let j = 0; j < count; j++) {
      let t = z - width / 2 + (j + 0.5) * bay;
      // The window, display and backdrop occupy separate planes.
      const gallery42=z===-260,atelier42=z===-164
      if(!l){
       box(pane42,front+.11,1.96,t,.024,3.46,bay-.26)
       box(wall,front+.94,2,t-bay*.5,2.4,4,.32)
       box(iron,front+.055,1.95,t-bay*.5+.18,.08,3.46,.06)
       box(iron,front+.055,3.18,t,.09,.062,bay-.21)
       box(stone,front+.92,.215,t,2.74,.19,bay)
       box(white,front+1,3.77,t,2.5,.18,bay)
       box(gallery42?ivory41:velvet,front+2.06,2,t,.1,3.5,bay)
       const mid=j===Math.floor(count/2)
       if(mid){
        for(const s of [-1,1]){
         box(iron,front+.04,1.7,t+s*.06,.1,2.93,.074)
         pole(brass,front+.066,1.51,t+s*.21,.031,.78)
        }
        box(bronzeGlass,front+1.92,1.84,t,.11,3.03,2.3)
       }else{
        pole(brass,front+1.04,3.38,t,.019,.61)
        pole(iron,front+1.04,3.06,t,.27,.15)
        pole(lamp,front+1.04,2.977,t,.243,.025)
        if(gallery42||atelier42){
         const dark=j%2
         box(brass,front+1.96,2.04,t,.08,1.93,1.48)
         box(dark?terracotta:teal,front+1.9,2.04,t,.06,1.84,1.39)
         put(ball,gold,front+1.85,2.36,t-.19,.04,.32,.32)
         box(gallery42?white:brushed,front+.91,.71,t,.69,.8,.78)
         if(gallery42)put(sculpture42,brass,front+.91,1.62,t,1,1.15,1).rotation.y=-pi/2
         else{
          put(ball,dark?ivory41:iron,front+.93,1.47,t,.21,.401,.34)
          pole(brushed,front+.93,1.84,t,.115,.17)
          const necklace=put(archTrim,gold,front+.744,1.68,t,.135,.179,.17)
          necklace.rotation.set(pi,-pi/2,0)
         }
        }else{
         for(let k=0;k<3;k++){
          box(brushed,front+1.59,.88+k*.69,t,.78,.059,bay-.48)
          for(let a=-1;a<=1;a++)put(urn,[teal,white,terracotta][(j+a+k+1)%3],front+1.53,.91+k*.69,t+a*.69,.315,.35,.315)
         }
        }
       }
      }else{
       box(windows,front+.49,h+1.93,t,.09,3.07,bay-.31)
       box(wall,front+.26,h+1.91,t-bay*.5,.92,3.82,.38)
       box(wall,front+.29,h+.22,t,.97,.48,bay)
       box(wall,front+.29,h+3.61,t,.97,.39,bay)
       box(iron,front+.4,h+1.9,t,.096,3,.059)
      }
      // The gallery has scalloped architraves, the atelier has fluted bronze pilasters.
      
      if(z===-260||z===-186){
       const radius=(bay-.42)/2
       put(reveal41,z===-260?ivory41:brushed,front-.32,h+1.91,t,radius,1.42,1).rotation.y=-pi/2
       for(const s of [-1,1]){
        pole(ivory41,front-.31,h+1.12,t+s*radius,.092,1.63)
        pole(brass,front-.31,h+1.91,t+s*radius,.139,.103)
       }
      }
      if ((!l)&&z!==-260&&z!==-121) {
        box(
          fabric,
          front - 1.1,
          h + 3.24,
          t,
          2.18,
          0.16,
          bay - 0.13,
        ).rotation.z = 0.235;
        box(fabric, front - 2.14, h + 2.84, t, 0.11, 0.34, bay - 0.13);
        box(brass, front - 2.21, h + 2.71, t, 0.06, 0.05, bay - 0.14);
      }
      if(!l&&z===-121){
       box(bronzeGlass,front-1,3.09,t,1.96,.09,bay-.042)
       for(const side of [-1,1])line(V(front-.18,3.78,t+side*1.22),V(front-1.94,3.11,t+side*1.22),.023,brass)
      }
      if(!l&&z===-164)for(let n=-3;n<=3;n++){
       box(n%2?velvet:ivory41,front-1.1,3.326,t+n*(bay-.143)/7,2.18,.027,(bay-.145)/7).rotation.z=.235
       box(n%2?velvet:ivory41,front-2.207,2.84,t+n*(bay-.143)/7,.039,.334,(bay-.145)/7)
      }
      if (l === 0) {
        if(j!==Math.floor(count/2)&&j!==Math.floor(count/2)+1)continue
        box(iron,front-.32,2.31,t-bay*.5,.252,.91,.168)
        box(lamp, front - 0.455, 2.31, t - bay * 0.5, 0.1, 0.79, 0.13);
        glow(front - 0.77, 2.3, t - bay * 0.5, 2.8, 4, 0xffa142, 0.91);
      } else {
        box(iron, front - 1.33, h + 1, t, 0.08, 0.065, bay);
        for (let u = 0; u < 8; u++)
          box(
            iron,
            front - 1.33,
            h + 0.48,
            t + (u / 8 - 0.5) * bay,
            0.04,
            0.99,
            0.04,
          );
        if ((j+l)%4===1 && z!==-260) {
          box(teal, front - 1.42, h + 0.63, t, 0.42, 0.47, bay * 0.71);
          box(leaf, front - 1.45, h + 0.97, t, 0.55, 0.31, bay * 0.76);
          for (let u = -2; u <= 2; u++)
            put(
              petal,
              petals37(t,u),
              front - 1.66,
              h + 1.09,
              t + u * 0.44,
              0.2,
              0.17,
              0.22,
            );
        }
      }
    }
  }
}


for (let i = 0; i < 90; i++) {
  let h = 6 + R() ** 3 * 28,
    x = i < 50 ? -154 - R() * 85 : R() * 300 - 150,
    z = i < 50 ? R() * 310 - 290 : -349;
  let width=4+R()*7;if(i<50&&z> -216)continue; if(z===-349&&Math.abs(x)<32)continue
  box(block,x,h/2,z,width,h,12)
  if(h>17){
    box(block,x,h+1.35,z,width*.72,2.7,8)
    box(white,x,h-.18,z,width+.18,.36,12.12)
    pole(iron,x,h+4.4,z,.096,3.8)
    pole(lamp,x,h+6.32,z,.15,.24)
  }
}

for (let z of [-20, -68, -118, -166, -212, -270]) {
  for (let sign of [-1, 1]) {
    let x = sign * 10.9;
    box(iron, x, 0.55, z, 0.66, 0.15, 2.4);
    for (let i of [-1, 1]) box(iron, x, 0.36, z + i * 0.91, 0.42, 0.48, 0.12);
    for (let i = 0; i < 4; i++)
      box(bark, x + 0.28 * sign, 0.75 + i * 0.123, z, 0.09, 0.095, 2.42);
  }
}

for (let z = -3; z > -320; z -= 9)
  for (let s of [-1, 1]) box(lamp, s * 6.6, 0.02, z, 0.11, 0.025, 0.21);

box(stone, -206, -0.45, -146, 140, 1.9, 454);
box(leaf, -205, 0.55, -146, 136, 0.52, 454);
// Terraced shoreline, a stepped financial district and sailing pontoons.
{
 const localSeed=seed
 const seaGlass=mat(0x315675,{metalness:.34,roughness:.22}),pewter=mat(0x768996)
 const panes=[0x92bcc3,0x829bad,0xb4a59e].map((hue,k)=>{
  const t=tex(256,512,c=>{
   const g=c.createLinearGradient(0,0,96,512)
   g.addColorStop(0,'#a1bdd0');g.addColorStop(.55,'#476478');g.addColorStop(1,'#213848')
   c.fillStyle=g;c.fillRect(0,0,256,512)
   for(let j=0;j<24;j++)for(let i=0;i<10;i++){
    c.fillStyle=R()<.19?'#f9d79b':R()<.48?'#11202b62':'#6a878e31'
    c.fillRect(i*26,j*22,23,17)
   }
  })
  const lights=tex(256,512,c=>{
   c.drawImage(t.image,0,0)
   const image=c.getImageData(0,0,256,512),d=image.data
   for(let i=0;i<d.length;i+=4)if(d[i]<221||d[i+2]>179)d[i]=d[i+1]=d[i+2]=0
   c.putImageData(image,0,0)
  })
  const m=new T.MeshPhysicalMaterial({color:hue,map:t,metalness:.44,roughness:.27,clearcoat:.61,clearcoatRoughness:.2,emissiveMap:lights,emissive:0xffdaae})
  bayWindows.push(m);return m
 })
 // Twin spires with a sky lounge facing the villa.
 for(const side of [-1,1]){
  const x=-213,z=27+side*9.5,h=side===1?71:62
  box(panes[1],x,h/2,z,14,h,12)
  for(let n=-3;n<=3;n++){
   const height=h+6-1.6*Math.abs(n-side)
   box(pewter,x+7.13,height/2,z+n*1.85,.56,height,.36)
   box(amber,x+7.45,height-8,z+n*1.85,.11,16,.14)
  }
  for(let j=0;j<3;j++){
   box(seaGlass,x,h+1.4+j*2.8,z+side*j*.55,13-j*3,2.8,11-j*3)
   box(amber,x,h+j*2.8,z+side*j*.55,13.3-j*3,.19,11.3-j*3)
  }
  pole(pewter,x,h+13,z+side,.18,10)
  pole(amber,x,h+18,z+side,.24,.68)
 }
 box(seaGlass,-212,49,27,9,3.6,9)
 for(const y of [47.2,50.8])box(amber,-212,y,27,9.3,.28,9)
 for(let i=0;i<38;i++){
  const z=-309+i*10.4,x=-205-R()*53,h=11+R()*28+Math.exp(-((z-12)**2)/1350)*9
  if(z>9&&z<46)continue
  box(panes[i%3],x,h/2,z,12,h,9.5)
  box(pewter,x,h+.23,z,12.4,.51,9.8)
 }
 for(const [z,h,w,k] of [[-202,39,14,1],[-156,61,19,0],[-126,35,16,1],[-96,46,16,2],[-61,32,14,0],[-43,22,12,2],[-23,42,15,1],[-1,37,14,0],[13,30,17,2],[36,54,13,1],[60,26,19,0]]){
  const x=-171-12*R()
  // The headland hotel has rounded ends and tapering terrace decks.
  if(k===0){
   const drum=new T.CylinderGeometry(1,1,1,32)
   put(drum,panes[k],x,h/2,z,w*.55,h,w*.66)
   for(let j=0;j<=h;j+=3){
    const rad=w*.58+.66*Math.cos(j*.17)
    put(drum,white,x,j,z,rad,.34,w*.72)
    put(drum,pewter,x,j+.59,z,rad-.16,.73,w*.703)
    if(j%9===0)put(drum,amber,x,j-.21,z,rad,.11,w*.72)
   }
   put(drum,seaGlass,x,h+1.6,z,w*.37,3.2,w*.48)
   put(drum,white,x,h+3.2,z,w*.45,.45,w*.56)
   continue
  }
  box(panes[k],x,h*.5,z,w,h,w)
  for(const s of [-1,1]){
   box(pewter,x+w*.5,h*.5,z+s*w*.49,.41,h,.48)
   if(k===1)box(white,x+w*.51,h*.5,z+s*w*.24,.26,h,.18)
  }
  for(let j=3;j<h;j+=k===0?3.5:12)box(k===0?white:pewter,x,j,z,w+.59,.28,w+.7)
  for(let j=-3;j<=3;j++)box(k===2?pewter:seaGlass,x+w*.504,h*.5,z+w*j*.124,.28,h,.16)
  for(let j=4;j<h-1;j+=4){
   if(k===1||j%12===0)box(pewter,x+w*.51,j,z,.53,.18,w*.97)
   if(k===2&&j%8===0)box(amber,x+w*.518,j+.1,z,.05,.07,w*.93)
  }
  const levels=h>50?3:1
  for(let j=0;j<levels;j++){
   const r=w*(.81-j*.22)
   box(seaGlass,x,h+2+j*4,z,r,4,r)
   box(amber,x,h+j*4,z,r+.27,.25,r+.27)
  }
  if(h>50){pole(iron,x,h+16,z,.17,12);pole(amber,x,h+22,z,.28,.66)}
 }
 for(let i=0;i<67;i++){
  const z=76-i*6.66,x=-137-R()*2
  box(stone,x,.09,z,6,1.66,6.85)
  box(white,x,1,z,6.08,.22,6.85)
  if(i%3!==0){
   const h=5+R()*6
   put(trunk,bark,x,.8,z,1,h,1).rotation.z=.055
   crown(x-h*.055,h+.8,z,.8+R()*.38)
  }
  for(let j=0;j<4;j++)crown(x-1+R()*2,1.2,z+R()*5-2,.25+R()*.42)
  if(i%2===0){pole(iron,x+2.6,2.38,z,.079,2.72);pole(lamp,x+2.6,3.8,z,.22,.52)}
  if(i%4===0){
   const h=4+R()*6
   box(warm,x-12,h*.5,z,12,h,18)
   for(let y=2;y<h;y+=3){
    box(rooms,x-5.9,y,z,.2,2.24,17)
    box(white,x-5.7,y+1.23,z,2,.29,18.3)
    for(let n=-7;n<=7;n+=3)box(white,x-5.4,y,z+n,.54,2.5,.29)
   }
  }
 }
 for(const z of [-114,-44,50]){
  box(bark,-117,.03,z,38,.44,2.35)
  for(let i=0;i<8;i++){pole(iron,-99-5*i,0,z,.24,2.8);pole(lamp,-99-5*i,1.43,z,.28,.24)}
 }
 const sail=new T.BufferGeometry()
 sail.setAttribute('position',new T.Float32BufferAttribute([0,0,0,0,10,0,0,0,3.7],3))
 sail.computeVertexNormals()
 for(let j=0;j<7;j++){
  const z=[-131,-123,-55,-34,29,39,58][j],x=-106+(j%3)*5
  const k=.74+.48*R()
  put(ball,white,x,-.32,z,1.66,.94,5.47)
  pole(iron,x,6*k,z,.054,12*k)
  put(sail,linen,x,1,z,k,k,k)
  put(sail,j%2?teal:linen,x,1.05,z-.21,k,k*.73,-k)
  line(V(x,11.86*k,z),V(x,0,z-4.1),.027,white)
 }
 seed=localSeed
}

// Retain the game's villa plane. City coordinates are translated by (-43,-136).
const estateSeed=seed
const walnut=mat(0x653c27,{roughness:.7}),hedge=mat(0x194f30),turf=mat(0x427148),porcelain=mat(0xe4ddca)
const veneer=tex(1024,512,c=>{
 c.fillStyle='#885135';c.fillRect(0,0,1024,512)
 for(let j=0;j<3100;j++){
  const y=R()*512
  c.strokeStyle=j%3?'#230f072c':'#f1bb761e';c.lineWidth=.25+R()*1.36;c.beginPath()
  for(let i=0;i<=1024;i+=8)c.lineTo(i,y+3*Math.sin(i*.012+y*.035)+Math.sin(i*.029+y*.18)*1.74)
  c.stroke()
 }
})
const slate=tex(512,512,c=>{
 c.fillStyle='#20272a';c.fillRect(0,0,512,512)
 for(let i=0;i<38000;i++){
  c.fillStyle=i%2?'#ffffff0d':'#00000012';c.fillRect(R()*512,R()*512,2,2)
 }
 for(let i=0;i<42;i++){
  let x=R()*720-120,y=R()*512
  c.strokeStyle=i%4?'#d8ceb22d':'#d7ad71a1';c.lineWidth=R()*1.5;c.beginPath();c.moveTo(x,y)
  for(let j=0;j<80;j++){x+=R()*7;y+=R()*14-4;c.lineTo(x,y)}c.stroke()
 }
})
const cloth=tex(256,256,c=>{
 c.fillStyle='#e7e5df';c.fillRect(0,0,256,256)
 for(let j=0;j<26500;j++){c.fillStyle=j%2?'#00000021':'#ffffff77';c.fillRect(R()*256,R()*256,1,1)}
})
const marble=new T.MeshPhysicalMaterial({color:0xffffff,map:slate,roughness:.34,metalness:.04,clearcoat:.87,clearcoatRoughness:.19})
const emerald=mat(0x075546,{map:cloth,bumpMap:cloth,bumpScale:.012,roughness:.44})
const honey=mat(0xc69b54,{metalness:.63,roughness:.22})
const woodgrain=new T.MeshPhysicalMaterial({color:0xffdfb8,map:veneer,bumpMap:veneer,bumpScale:.014,roughness:.48,clearcoat:.38,clearcoatRoughness:.31})
const plaster=mat(0xffe6c6,{map:cloth,roughness:.86})
const cushion=new RoundedBoxGeometry(1,1,1,3,.18)
function padded(m,x,y,z,w,h,d){return put(cushion,m,x,y,z,w,h,d)}
function lampPair(x,y,z){
 box(iron,x,y,z,.14,1.42,.32)
 box(lamp,x-.11,y,z,.16,1.06,.18)
 for(const j of [-1,1])box(honey,x-.09,y+.57*j,z,.29,.12,.33)
 glow(x-.25,y,z,1.7,2.1,0xffbc68,.73)
}
const bloom29=new T.IcosahedronGeometry(1,1)
function posy(x,y,z,r){
 put(ball,hedge,x,y,z,r,.32*r,r)
 for(let k=0;k<37;k++){
  const a=k*2.4,d=r*Math.sqrt((k+1)/37)
  const Y=y+.37*r-.49*d*d/r+R()*.14,X=x+Math.sin(a)*d,Z=z+Math.cos(a)*d
  put(petal,petals37(z,k),X,Y,Z,.109,.096,.112)
  put(petal,petals37(z,k),X+.057,Y+.055,Z+.04,.08,.08,.08)
  put(bloom29,leaf,X,Y-.1,Z,.062,.159,.05).rotation.z=a
 }
}
function vase(x,y,z,r){
 put(urn,teal,x,y,z,r,r,r)
 pole(honey,x,y+.94*r,z,.61*r,.071*r)
 for(let j=0;j<3;j++)crown(x,y+r,z,r*(.27+j*.094))
}

const gardenFloor=box(turf,42,-.19,10,64,.28,60)
const estateStone=mat(0xbcaa93,{map:sidewalkTex,roughness:.68})
function planted(x,z,h){
 const lean=Math.sin(x+z)*.064
 put(trunk,bark,x,0,z,1,h,1).rotation.z=lean
 crown(x-h*Math.sin(lean),h,z,.91)
 for(let j=0;j<3;j++)crown(x+Math.sin(j*2.1)*.52,.47,z+Math.cos(j*2.1)*.52,.19+.1*R())
 glow(x,1.25,z+.15,2.1,4,0xffbb60,.82)
}
function litPost(x,z,h){
 box(limestone,x,h/2,z,1.08,h,1.08)
 box(brass,x,h-.1,z,1.18,.13,1.18)
 box(white,x,h+.065,z,1.26,.19,1.26)
 box(lamp,x-.56,h*.66,z,.06,.96,.22)
 glow(x-.67,h*.66,z,1.95,2.6,0xffae51,1.08)
}
function estateSign(text,w,h,x,y,z){
 const art=tex(1024,180,c=>{
 c.fillStyle='#06322d';c.fillRect(0,0,1024,180);c.strokeStyle='#e2b764';c.lineWidth=7;c.strokeRect(6,6,1012,168)
 c.font='bold 112px Georgia';c.fillStyle='#ffe0a2';c.textAlign='center';c.fillText(text,512,128,966)
 })
 const plate=mesh(new T.PlaneGeometry(w,h),basic(0xffffff,{map:art}),x,y,z)
 plate.rotation.y=-pi/2;plate.castShadow=false;return plate
}
// garage bay and ocean-facing residence
// Shared plan: west entrance, central salon, south garage, east garden.
const walls=[]
function wall(m,x,z,w,d,h=5.5){
 walls.push([x,z,w/2,d/2])
 return box(m,x,h/2,z,w,h,d)
}
const felt=mat(0x075542,{map:cloth,bumpMap:cloth,bumpScale:.011}), oak=woodgrain, bone=mat(0xffe6bc)
// Fixed soft occlusion at furniture contacts; keep moving character shadows dynamic.
const softContact=tex(128,128,c=>{
 const g=c.createRadialGradient(64,64,0,64,64,64)
 for(const [p,a] of [[0,.88],[.42,.73],[.72,.38],[1,0]])g.addColorStop(p,'rgba(0,0,0,'+a+')')
 c.fillStyle=g;c.fillRect(0,0,128,128)
})
const shade29=basic(0x190f0c,{map:softContact,transparent:true,opacity:.81,depthWrite:false})
const floorPlane=new T.PlaneGeometry(1,1)
function contact(x,y,z,w,d){
 const o=put(floorPlane,shade29,x,y,z,w,d,1)
 o.rotation.x=-pi/2;o.castShadow=o.receiveShadow=false
}
const rug29=tex(1024,1024,c=>{
 c.fillStyle='#133b39';c.fillRect(0,0,1024,1024)
 for(let i=0;i<4;i++){
  c.save();c.translate(512,512);c.rotate(i*pi/2);c.translate(-512,-512)
  for(const d of [14,22,58,66,86]){
   c.strokeStyle=d===22?'#a5824e':'#dfc38b';c.lineWidth=d===22?6:2
   c.beginPath();c.moveTo(d,d);c.lineTo(1024-d,d);c.stroke()
  }
  for(let j=0;j<24;j++){
   const x=52+j*40;c.strokeStyle='#bc9456';c.lineWidth=2;c.beginPath();c.moveTo(x-16,40);c.lineTo(x,29);c.lineTo(x+16,40);c.lineTo(x,51);c.closePath();c.stroke()
  }
  c.translate(123,123);c.rotate(-pi/4)
  for(let j=-4;j<=4;j++){c.rotate(.14);c.strokeStyle='#b79861';c.beginPath();c.moveTo(0,0);c.lineTo(0,j*3+74);c.stroke()}
  c.restore()
 }
 for(let r=120;r<=298;r+=8){c.strokeStyle='rgba(195,167,108,.25)';c.beginPath();c.arc(512,512,r,0,Math.PI*2);c.stroke()}
 for(let j=0;j<1024;j+=2){c.fillStyle='#00000021';c.fillRect(0,j,1024,1)}
})
const carpet=mat(0xffffff,{map:rug29,roughness:.98,bumpMap:cloth,bumpScale:.027})
const velvet29=new T.MeshPhysicalMaterial({color:0x07503f,map:cloth,roughness:.69,sheen:1,sheenColor:0x659b86,sheenRoughness:.65,bumpMap:cloth,bumpScale:.016})
const walnutCuts=[0xffdfa8,0xecc493,0xffd7a2,0xd4b68f,0xf1cfae].map(color=>mat(color,{map:veneer,bumpMap:veneer,bumpScale:.015,roughness:.39}))
const suites29=[0xffdeb8,0xaabbd5,0xffd9a2,0xc0ad9d].map(color=>mat(color,{roughness:.21,metalness:.28,emissive:0xffbf84}))

box(walnut,55,-.075,11,32,.15,44)
for(let i=0;i<84;i++)for(let j=0;j<4;j++)box(walnutCuts[(i*7+j*j)%5],43+j*8,.006,-10.55+i*.324,7.993,.011,.319)
wall(limestone,55,-10.9,32,.2)
wall(limestone,55,31.9,32,2.2)
wall(walnut,62.5,23.8,17,14)
for(let [z,d] of [[-1.6,18.8],[15.55,2.5]])wall(limestone,39,z,.28,d)
for(let [x,w] of [[40.5,3],[50,10]])wall(iron,x,16.75,w,.24)
for(let x of [42,45]){
 box(brass,x,2.2,16.75,.13,4.4,.4)
 box(amber,x,2.14,16.49,.045,4.2,.06)
}
box(iron,43.5,4.92,16.75,3,1.18,.24)
box(amber,43.5,4.35,16.68,3,.07,.35)
for(let [x,w] of [[41,4],[50.5,9]])wall(walnut,x,5,w,.25)
for(let [z,d] of [[-6,10],[3,2],[8,6],[15.5,3]])wall(walnut,55,z,.25,d)
const bayWindow=mat(0x87bfca,{transparent:true,opacity:.21,roughness:.13,depthWrite:false})
for(let [z,d] of [[-2,18],[16,2]])wall(bayWindow,71,z,.32,d)
for(let z=-10;z<7;z+=2.68)box(iron,70.78,2.6,z,.13,5.29,.108)
for(let x=39.6;x<71;x+=2.45){
 box(iron,x,5.34,2.9,.26,.27,27.6)
 box(amber,x,5.18,2.9,.04,.05,27)
}
for(let z of [5.26,16.52]){
 box(brass,47,4.92,z,15.8,.12,.17)
 box(amber,47,4.8,z,15.8,.055,.11)
 for(let x=46;x<54.9;x+=.34)box(oak,x,2.37,z,.182,4.65,.13)
}
box(carpet,50,.026,11,7.88,.03,8.52)
for(let z of [6.94,15.06])box(brass,50,.049,z,7.5,.015,.045)
for(let x of [46.28,53.72])box(brass,x,.049,11,.045,.015,8.12)
wall(teal,54.7,8,1,6)
box(felt,54.14,2.76,8,.12,4.8,4.86)
const lobbyAce=mesh(new T.PlaneGeometry(2.42,2.42),ace,54.04,3.04,8);lobbyAce.rotation.y=-pi/2
for(let z of [5.6,10.4])box(amber,54,2.76,z,.08,4.8,.06)
// Club salon. Keep both walking passages and the entrance to the garage clear.
const sofaGold=mat(0xbf8737,{map:cloth}),sofaLinen=mat(0xffedd2,{map:cloth})
for(const s of [-1,1]){
 const z=11+s*3.27
 walls.push([50,z,2.82,.76])
 box(walnut,50,.19,z,5.47,.26,1.29)
 box(honey,50,.22,z,5.51,.045,1.34)
 padded(velvet29,50,.42,z,5.61,.48,1.44)
 padded(velvet29,50,.94,z+.6*s,5.52,1.17,.46).rotation.x=.1*s
 for(let j=-2;j<=2;j++){
  padded(velvet29,50+j*.969,.71,z-s*.11,.97,.31,1.12)
  padded(velvet29,50+j*.969,1.18,z+s*.37,1,.91,.39).rotation.x=.14*s
  for(let m of [-1,1])put(ball,honey,50+j*.969+.221*m,1.25,z+.166*s,.039,.037,.025)
 }
 for(const v of [-1,1]){
  padded(velvet29,50+2.59*v,.92,z,.49,.79,1.56)
  const o=padded(v===s?sofaGold:sofaLinen,50+1.94*v,1.17,z-.12*s,.78,.79,.34)
  o.rotation.set(.21*s,.31*v*s,-.22*v)
  padded(sofaLinen,50+1.24*v,1.05,z-.19*s,.64,.41,.31).rotation.z=.13*v
 }
}
pole(honey,50,.33,11,.52,.52)
pole(marble,50,.637,11,1.115,.11);pole(honey,50,.592,11,1.124,.045)
for(let j=0;j<3;j++){box(j===1?walnut:teal,50.22,.74+j*.077,11.31,.54,.07,.39).rotation.y=.14*j}
for(const z of [10.47,11.56]){pole(honey,49.57,.707,z,.144,.02);pole(bone,49.57,.82,z,.094,.21);pole(walnut,49.57,.93,z,.084,.013)}
put(urn,honey,50.36,.71,10.64,.27,.39,.27);posy(50.36,1.13,10.64,.34)
walls.push([50,11,1,1])
// Polished trophies, cups and chip stacks.
const cup26=lathe([[.26,0],[.27,.06],[.09,.14],[.055,.33],[.14,.42],[.27,.49],[.36,.82],[.39,.87],[.38,.92],[.32,.89],[.28,.68],[0,.58]])
const loop26=new T.TorusGeometry(.23,.034,6,20)
function trophy(x,y,z,n){
 box(marble,x,y+.115*n,z,.56*n,.23*n,.56*n)
 box(honey,x-.289*n,y+.12*n,z,.025,.11*n,.41*n)
 put(cup26,honey,x,y+.23*n,z,n,n,n)
 for(const s of [-1,1])put(loop26,honey,x,y+.905*n,z+s*.34*n,n,n,.72*n).rotation.y=pi/2
}
for(const [z,len] of [[6.5,2],[9.5,2]]){
 box(marble,53.97,2.54,z,.23,4.96,len)
 for(const s of [-1,1])box(honey,53.62,2.54,z+s*.98,.62,4.96,.053)
 for(let j=0;j<3;j++){
  const y=.44+j*1.48
  box(walnut,53.62,y,z,.76,.13,1.95)
  box(honey,53.21,y,z,.046,.071,1.97)
  box(amber,53.47,y+1.34,z,.34,.047,1.87)
  trophy(53.57,y+.075,z,1.02)
  glow(53.19,y+1.08,z,1.19,1.72,0xffb03e,.53)
 }
}
box(teal,53.84,2.51,8,.35,5,1.02)
lobbyAce.scale.setScalar(.41);lobbyAce.position.x=53.63
for(const z of [5.51,10.49])lampPair(53.22,2.75,z)
for(let s of [-1,1])for(let f=0;f<3;f++){
 const z=11+s*5.61,x=47.54+f*2.45
 box(iron,x,2.6,z,2.13,2.91,.094)
 box(honey,x,2.6,z-s*.064,2.04,2.82,.05)
 box(felt,x,2.6,z-s*.103,1.96,2.74,.05)
 const p=mesh(new T.PlaneGeometry(1.69,1.69),ace,x,2.66,z-s*.145);p.rotation.y=s>0?pi:0
 for(const y of [1.56,3.67])box(honey,x,y,z-s*.181,1.51,.026,.032)
}
for(const r of [.88,1.45,1.97]){
 const y=3.03+r*.49
 put(new T.TorusGeometry(r,.052,8,56),honey,50,y,11,1,1,1).rotation.x=pi/2
 put(new T.TorusGeometry(r,.029,6,56),amber,50,y-.052,11,1,1,1).rotation.x=pi/2
 for(let j=0;j<3;j++)pole(brass,50+r*Math.cos(j*2.094),.5*(y+5.4),11+r*Math.sin(j*2.094),.012,5.4-y)
}


for(let [x,z] of [[40,6.45],[40,15.4],[53.6,15.4],[57,6],[69,6]]){
 pole(brass,x,.51,z,.49,1);crown(x,1.1,z,.33);walls.push([x,z,.44,.44])
}
{
 const saved=seed
 for(const s of [-1,1]){
  const z=11+3.27*s
  for(let j=-2;j<=2;j++){
   contact(50+j*1.07,.049,z,3.35,2.52)
   const x=50+j*.969
   for(let k of [-1,1])line(V(x+.41*k,.852,z-.46*s),V(x+.41*k,.852,z+.22*s),.007,honey)
  }
  for(let j=-3;j<=3;j++)for(let v of [-1,1]){
   const Z=z+.545*s
   put(ball,honey,50+2.797*v,.81+.068*j,Z,.015,.015,.015)
  }
 }
 contact(50,.05,11,3.67,3.67)
 for(let [x,z,w,d] of [[46,-3,3.36,6.52],[63,11,2.96,5.6]]){
  contact(x,.019,z,w*1.63,d*1.49)
  for(let i of [-1,1])for(let j of [-1,1])contact(x+i*(w/2-.35),.021,z+j*(d/2-.4),1.25,1.25)
  for(let j=0;j<5;j++)for(let k=0;k<=j;k++)contact(x+(k-j/2)*.173,1.111,z-.86-j*.152,.26,.26)
  contact(x,1.111,z+1.15,.26,.26)
 }
 // Inlaid cocktail table, loose aces and the owner's chip stacks.
 for(const s of [-1,1]){
  const art=tex(128,192,c=>{
   c.fillStyle='#fff2d6';c.fillRect(0,0,128,192);c.fillStyle=s<0?'#ab2b22':'#121f24'
   c.font='bold 34px Georgia';c.fillText('A',7,34);c.font='92px Georgia';c.fillText(s<0?'♥':'♠',15,130)
  })
  const card=mesh(floorPlane,basic(0xffffff,{map:art}),49.79,.702+s*.001,11+s*.067,.177,.263,1)
  card.rotation.order='YXZ';card.rotation.set(-pi/2,1.25+s*.2,0)
 }
 for(let i=0;i<4;i++)for(let k=0;k<4+i*2;k++)pole(k%3===0?bone:i%2?teal:terracotta,50.04+i*.082,.706+k*.012,10.96,.039,.012)
 // A walnut listening console, record sleeves and turntable.
 box(woodgrain,41.05,.62,15.92,2.89,1.03,.82);box(marble,41.05,1.17,15.92,2.97,.093,.88)
 walls.push([41.05,15.92,1.45,.42]);contact(41.05,.019,15.92,4.35,1.69)
 for(let j=0;j<37;j++)box([teal,iron,walnut,terracotta,bone][j%5],40.03+.048*j,.66,15.489,.043,.66+R()*.11,.07)
 for(const x of [40,42.1]){
  box(walnut,x,1.66,15.94,.52,.86,.51)
  for(const [h,r] of [[1.52,.184],[1.89,.086]]){
   pole(iron,x,h,15.664,r,.064).rotation.x=pi/2
   pole(honey,x,h,15.629,r*.43,.02).rotation.x=pi/2
  }
 }
 box(iron,41.09,1.29,15.9,1.13,.14,.76);pole(honey,41,1.373,15.92,.337,.036);pole(iron,41,1.401,15.92,.317,.022);pole(terracotta,41,1.416,15.92,.104,.012)
 line(V(41.53,1.48,16.18),V(41.19,1.444,15.83),.016,honey)
 for(const [x,z] of [[43,24],[49,24],[52,24]])contact(x,.036,z,5.1,3.34)
 for(let i=0;i<4;i++){
  const z=24+(i-1.5)*.49
  box(walnut,52.61,.78,z,.14,1.32,.42)
  for(let j=0;j<5;j++)box(honey,52.528,.32+.219*j,z,.037,.036,.29)
 }
 seed=saved
}

{
 // Triptych: moonlit marina, viewed from the listening lounge.
 const painting=tex(1536,768,c=>{
  const sky=c.createLinearGradient(0,0,0,768)
  ;['#001a21','#125059','#bf8d54','#163e44','#001a20'].forEach((v,i)=>sky.addColorStop(i/4,v))
  c.fillStyle=sky;c.fillRect(0,0,1536,768)
  c.fillStyle='#ffde99';c.beginPath();c.arc(775,276,145,0,pi*2);c.fill()
  for(let i=0;i<80;i++){
   const h=46+86*Math.sin(i*12)**2+(i<21||i>59?89:0)
   c.fillStyle=i%2?'#0c3136':'#174449';c.fillRect(i*20,448-h,19,h)
   c.fillStyle='#e3b577';c.fillRect(i*20+4,455-h,2,h*.75)
  }
  c.strokeStyle='#ffcd75';c.lineWidth=15;c.beginPath();c.moveTo(143,460);c.quadraticCurveTo(780,-160,1393,460);c.stroke()
  for(let i=0;i<=36;i++){
   const t=i/36,x=143+1250*t
   c.lineWidth=2;c.beginPath();c.moveTo(x,460-1240*t*(1-t));c.lineTo(x,461);c.stroke()
  }
  c.fillStyle='#001d26';c.fillRect(0,451,1536,25)
  for(let i=0;i<670;i++){
   const x=768+Math.sin(i*4.85)*(i%311)*2.5
   c.fillStyle=i%3?'#ebbf7244':'#000e1666';c.fillRect(x,480+i*61%288,24+i%42,3)
  }
 })
 for(let i=0;i<3;i++){
  const t=painting.clone();t.repeat.x=1/3;t.offset.x=(2-i)/3;t.needsUpdate=true
  const x=48.25+i*1.79
  box(honey,x,3.07,16.28,1.72,2.64,.1)
  mesh(floorPlane,mat(0xffffff,{map:t,roughness:.65,emissiveMap:t,emissive:0x54422c}),x,3.07,16.221,1.65,2.56,1).rotation.y=pi
  box(honey,x,4.52,16.04,1.18,.08,.19);box(lamp,x,4.47,16.04,1.08,.025,.11)
 }
 for(const x of [46.73,53.42]){
  pole(marble,x,.14,15.48,.33,.23);pole(brass,x,1.27,15.48,.038,2.39)
  put(new T.CylinderGeometry(.28,.44,.67,32),lamp,x,2.45,15.48,1,1,1)
  pole(honey,x,2.12,15.48,.449,.052)
  glow(x,2.42,15.44,2.95,2.95,0xffbc65,.79)
  contact(x,.054,15.48,1.41,1.3)
 }
}

const ballPaint=[0xeeb41a,0x174695,0xb9291b,0x74388b,0xe47227,0x116346,0x871921,0x171719].map(c=>mat(c,{roughness:.2}))
for(let [x,z,w,d] of [[46,-3,3.36,6.52],[63,11,2.96,5.6]]){
 walls.push([x,z,w*.5,d*.5])
 for(const s of [-1,1])for(const v of [-1,1]){
  const X=x+s*(w/2-.35),Z=z+v*(d/2-.4)
  pole(walnut,X,.48,Z,.177,.97);pole(honey,X,.12,Z,.211,.12);pole(honey,X,.74,Z,.245,.086)
 }
 padded(woodgrain,x,.85,z,w,.44,d)
 box(honey,x,.716,z,w+.014,.049,d+.014)
 box(felt,x,1.083,z,w-.19,.05,d-.19)
 for(const s of [-1,1]){
  padded(walnut,x+s*(w/2-.075),1.142,z,.213,.178,d)
  padded(walnut,x,1.142,z+s*(d/2-.09),w,.178,.204)
  for(let j=-3;j<=3;j++)pole(bone,x+s*(w/2-.075),1.234,z+d*j/8,.021,.009)
  for(let j=-1;j<=1;j++){
   const X=x+s*(w/2-.146),Z=z+j*(d/2-.148)
   pole(honey,X,1.217,Z,.151,.031);pole(iron,X,1.237,Z,.126,.024)
  }
 }
 for(let j=0,n=0;j<5;j++)for(let k=0;k<=j;k++,n++)put(ball,ballPaint[(n*5+2)%8],x+(k-j/2)*.173,1.196,z-.86-j*.152,.086,.086,.086)
 put(ball,white,x,1.196,z+1.15,.087,.087,.087)
 line(V(x-1.08,1.225,z+2.75),V(x+.52,1.223,z+.88),.029,bone)
 line(V(x-1.08,1.225,z+2.75),V(x-.47,1.224,z+2.05),.046,walnut)
 for(let j=-1;j<=1;j++){
  pole(honey,x,4.34,z+j*1.38,.031,2.06)
  put(new T.CylinderGeometry(.151,.565,.45,24),teal,x,3.16,z+j*1.38,1,1,1)
  pole(honey,x,2.928,z+j*1.38,.571,.061);pole(lamp,x,2.89,z+j*1.38,.485,.033)
 }
}
const bottle26=lathe([[.083,0],[.087,.26],[.037,.326],[.036,.462],[.045,.476],[0,.486]])
function libraryBar(x,z){
 box(marble,x,2.63,z,.36,5.09,7.84)
 for(const v of [-1,1])lampPair(x-.3,2.72,z+v*3.64)
 for(let j=0;j<3;j++){
  const y=1.49+j*.91
  box(woodgrain,x-.39,y,z,.6,.095,6.81)
  box(amber,x-.56,y+.79,z,.17,.041,6.62)
  for(let i=-11;i<=11;i++){
   const k=.89+.56*R(),Z=z+i*.277
   put(bottle26,[teal,walnut,brass,tint][(i+j+12)%4],x-.42,y+.05,Z,1,k,1)
   pole(i%3?bone:honey,x-.42,y+.19*k,Z,.091,.115*k)
  }
 }
 box(walnut,x-2.18,.63,z,1.18,1.26,7.42)
 for(let j=-23;j<=23;j++)box(woodgrain,x-2.78,.63,z+j*.154,.079,1.17,.091)
 box(marble,x-2.18,1.295,z,1.62,.127,7.7)
 box(amber,x-2.91,1.196,z,.071,.042,7.49)
 for(let i=-2;i<=2;i++){
  const Z=z+i*1.4
  pole(honey,x-3.54,.48,Z,.067,.9);pole(iron,x-3.54,.06,Z,.32,.11)
  pole(emerald,x-3.54,.93,Z,.362,.19);padded(emerald,x-3.85,1.22,Z,.17,.53,.67)
  pole(bone,x-2.48,1.47,Z,.075,.22)
 }
 walls.push([x-2.82,z,1.23,3.82])
}
libraryBar(54.64,-5)
libraryBar(70.32,-5)
for(let j=0;j<8;j++){
 const z=-6+j*.61
 line(V(39.56,.28,z),V(39.42,3.41,z),.029,bone)
 line(V(39.56,.28,z),V(39.51,1.49,z),.049,walnut)
}
for(const y of [.23,2.47])box(honey,39.46,y,-3.88,.41,.121,5.3)

for(let x=39.6;x<54;x+=1.17)if(x<41.8||x>45.4){
 box(walnut,x,2.8,17.02,.8,5.5,.1);box(amber,x+.48,2.8,17.02,.048,5,.11)
}
for(let [x,z,w,d] of [[26,9,5.4,1.55],[25,7.3,2.7,1.2],[32,15,2.8,1.2],[32,32,2.8,1.2],[60,45,20,9],[71,45,1.5,6],[53.2,20,1.3,3],[53.2,28,1.3,3],[36.6,6.8,1.4,1.4],[36.6,15.2,1.4,1.4]])walls.push([x,z,w/2,d/2])
// The lighthouse at the edge of the private garden.
const signalRed=mat(0xb72d20),towerX=29,towerZ=45
pole(white,towerX,.26,towerZ,4,.58)
for(let i=0;i<5;i++){
 const y=2.28+i*3.4
 put(new T.CylinderGeometry(3.08-.32*(i+1),3.08-i*.32,3.4,32),i%2?signalRed:white,towerX,y,towerZ,1,1,1)
 box(tint,towerX-3.04+i*.32,y,towerZ,.22,1.18,.54)
}
for(let y of [17.6,18,19.1,21.5])pole(iron,towerX,y,towerZ,y>19.5?1.98:2.58,.15)
pole(lamp,towerX,19.92,towerZ,1.4,3.25)
for(let i=0;i<18;i++){
 let a=i*pi/9
 pole(iron,towerX+Math.cos(a)*2.5,18.55,towerZ+Math.sin(a)*2.5,.04,1.18)
 if(!(i%2))pole(brass,towerX+Math.cos(a)*1.46,19.9,towerZ+Math.sin(a)*1.46,.094,3.3)
}
put(new T.ConeGeometry(2.2,1.82,24),signalRed,towerX,22.45,towerZ,1,1,1)
pole(brass,towerX,23.72,towerZ,.064,1.75)
glow(27.5,20,45,5,4,0xffdb94,1)
walls.push([29,45,3.6,3.6])
for(let [x,z] of [[46,-3],[46,24],[50,11],[63,11]]){
 const point=new T.PointLight(z===24?0xfff0d7:z<0?0xffc885:0xffdda8,z===24?51:z<0?23:46,9,2)
 point.position.set(x,z===24?3.88:z<0?2.75:3.47,z);scene.add(point)
}
box(teal,45.8,2.93,30.22,6.52,2.6,.18)
const plaque=mesh(new T.PlaneGeometry(1.94,1.94),ace,45.8,2.93,30.11)
plaque.rotation.y=pi
for(let d of [-1,1]){
 box(brass,45.8+3.26*d,2.93,30.1,.066,2.66,.08)
 box(brass,45.8,2.93+1.3*d,30.1,6.55,.066,.08)
}

box(iron,46.5,2.86,30.75,15,5.72,.24)
box(iron,46.5,5.83,24,15,.34,14)
for(let z of [30.45]){
 for(let x=39.6;x<54;x+=1.17){
  box(walnut,x,2.8,z,.8,5.5,.1)
  box(amber,x+.48,2.8,z,.048,5,.11)
 }
}
for(let x=39.5;x<49;x+=2.45)box(amber,x,5.6,24,.087,.055,12)
for(let z of [17.1,19.1,28.9,30.8])litPost(38.9,z,5.51)
box(limestone,38.85,5.14,24,1,1.53,10)
estateSign('♠  GARAGE  01',5.9,.85,38.315,5.02,24)
for(let floor=0;floor<2;floor++){
 const y=floor*5.96
 if(floor)box(walnut,56,8.48,11,30,5.05,44)
 const face=39+floor*2
 for(let j=0;j<(floor?14:9);j++){
   const z=-9.44+j*3.04; if(!floor&&j>=5&&j<=7)continue
   box(j%4===0?glass:suites29[(j+floor)%4],face-.05,y+2.68,z,.19,4.76,2.96)
   box(brass,face-.2,y+2.69,z-1.49,.18,4.93,.085)
   box(iron,face-.19,y+4.18,z,.13,.074,2.99)
   if(j%3===0)box(white,face-.32,y+2.78,z-1.49,.67,5.56,.36)
   if(floor){
    box(iron,38.15,6.99,z,.077,.075,3.04)
    for(let k=-2;k<=2;k++)box(brass,38.15,6.49,z+k*.608,.046,.99,.043)
    if(j%3===1){box(teal,38.25,6.27,z,.53,.45,2.34);crown(38.15,6.74,z,.27)}
   }
 }
 box(white,54.1,y+5.73,11,34.4,.51,45)
 box(amber,36.86,y+5.49,11,.077,.085,44.92)
 box(brass,36.855,y+5.87,11,.07,.07,44.98)
}
for(let z of [6.8,15.2]){
 box(limestone,36.6,5.89,z,1.39,11.78,1.32)
 for(let d of [-.42,.42])box(amber,35.88,5.9,z+d,.045,10.96,.053)
 glow(35.72,3.28,z,3.2,6.4,0xffb74f,.85)
}
box(teal,36.89,8.45,11,.46,5.25,7.3)
estateSign('TWO ACES',7.03,1.31,36.61,6.94,11)
const crest=mesh(new T.PlaneGeometry(3.28,3.28),ace,36.61,9.28,11);crest.rotation.y=-pi/2
box(estateStone,36.8,-.04,11,4.4,.08,7.8)
// Front walk, illuminated court, lawn and pergola
for(let x=11;x<=53;x+=2)box(estateStone,x,-.06,24,1.994,.119,9.8)
for(let i=0;i<6;i++)box(estateStone,24+i*2,-.057,11,1.985,.12,4.8)
for(let i=0;i<4;i++)box(estateStone,24,-.059,13.6+i*1.6,3.9,.12,1.59)
box(estateStone,25,-.06,8,14,.12,5.8)
for(let x of [19,31])for(let z of [6,10])box(walnut,x,1.625,z,.28,3.25,.28)
for(let z of [6,10])box(walnut,25,3.27,z,13,.29,.26)
for(let x=18.6;x<=31.6;x+=.52)box(walnut,x,3.51,8,.21,.23,5.37)
box(teal,26,.42,9,5.4,.69,1.5);box(teal,26,.92,9.56,5.4,.89,.34)
for(let x=24;x<29;x+=1.34)box(white,x,.81,8.89,1.26,.22,1.12)
box(walnut,25,.5,7.3,2.7,.22,1.2)
for(let [x,z,w,d] of [[19,-16,12,1.3],[34.5,-7,1.3,12],[14,-4,1.3,14],[32,15,2.8,1.2],[32,32,2.8,1.2]]){
 box(white,x,.34,z,w,.68,d);box(hedge,x,.85,z,w*.98,.57,d*.97)
 for(let j=-4;j<=4;j++)crown(x+j*w*.093,1.27,z+j*d*.094,.14)
}
for(let [x,z,h] of [[14,3,7],[14,32,9],[22,0,8.8],[22,32,8.2],[31,2,9],[32,31,9],[33,18,5],[15,-5,7],[27,-5,9],[37,-9,10],[13,-13,8]])planted(x,z,h)
for(let z of [18.6,29.4]){
 litPost(10,z,3.3)
 for(let x=12;x<37;x+=3.8){
   box(iron,x,.32,z,.17,.64,.17);box(lamp,x,.605,z,.18,.12,.18)
   glow(x,.69,z,1.2,1.42,0xffbe61,.93)
 }
}
for(let [z,length] of [[-.2,36.5],[34,8]]){
 box(limestone,10,1.03,z,.51,2.06,length)
 box(hedge,10.6,1.76,z,.81,1.46,length)
}
for(let z of [-17, -9,-1,7,15,36])litPost(10,z,2.45)
const gatePanels=[]
for(let side of [-1,1]){
 const panel=new T.Group();scene.add(panel);gatePanels.push(panel)
 for(let i=0;i<17;i++)mesh(cube,iron,0,1.3,(i-8)*.29,.109,2.48,.142,panel)
 for(let y of [.16,2.46])mesh(cube,brass,0,y,0,.146,.119,4.94,panel)
}
const garageDoor=mesh(cube,teal,39,2.18,24,.16,4.38,8.52)
for(let i=-5;i<=5;i++)mesh(cube,brass,-.54,i*.083,0,.14,.007,.99,garageDoor)
// Terrace with an infinity pool and private sea bar on the far side
box(estateStone,61,-.08,45,27,.16,16)
const poolWater=mat(0x00959e,{metalness:.29,roughness:.11,emissive:0x034f5e})
box(poolWater,60,.06,45,19,.12,8.7)
const ripple=waterMat.clone()
ripple.uniforms=waterMat.uniforms
ripple.fragmentShader=waterMat.fragmentShader.replace('vec3 color=mix(base,sky,fres);','vec3 color=mix(vec3(.012,.35,.37)*(.58+.84*h),sky,fres*.7);').replace('lace*(.09+.36*shore)','lace*.027')
const poolSurface=mesh(new T.PlaneGeometry(19,8.7),ripple,60,.152,45)
poolSurface.rotation.x=-pi/2;poolSurface.castShadow=false
for(let x of [51.7,55.7,59.7,63.7,67.7]){
 box(lamp,x,.182,49.29,.62,.053,.06)
 glow(x,.2,49.2,1.45,.64,0x55ffff,.7)
}
for(let z of [43,47]){
 pole(brass,71,2.27,z,.062,4.54)
 box(lamp,71,3.8,z,.41,.62,.41)
 glow(70.9,3.8,z,2.2,2.5,0xffac55,1)
}
box(teal,71,4.6,45,3.3,.24,7.37)
box(porcelain,71,1.18,45,1.59,.12,6.17)
for(let z of [43,45,47]){
 pole(brass,69.94,.39,z,.076,.78)
 pole(teal,69.94,.8,z,.31,.16)
}

for(let z of [40.5,49.5])box(white,60,.15,z,19.7,.31,.32)
for(let x of [50.3,69.7])box(white,x,.15,45,.32,.31,9.23)
for(let x of [52,57,62,67]){
 box(white,x,.41,38.64,3,.44,1.28)
 box(teal,x+1.27,.83,38.64,.8,.28,1.29).rotation.z=.76
 pole(iron,x,.66,51,.047,1.33)
}
box(walnut,71,1,45,1.16,2,6)
for(let x of [48.3,72.8])planted(x,40,8.6)
box(iron,60,1.2,51.4,24.5,.08,.08)
const backSea=mesh(new T.PlaneGeometry(490,340,65,56),waterMat,31,-.75,224);backSea.rotation.x=-pi/2;backSea.castShadow=false
box(turf,22,-.28,45,56,.39,18)
// Lookout at the end of the cul-de-sac, beyond the garage turn.
box(stone,0,.065,51,25,.13,6)
for(let x of [-9,9]){
 for(let z of [34,44])planted(x,z,z===34?8:6.5)
 planted(x*.62,50.25,8)
 box(white,x*.62,.34,50.25,3.8,.67,2.14)
 box(hedge,x*.62,.8,50.25,3.65,.53,2.06)
 pole(iron,x*.31,2,49,.09,4)
 pole(brass,x*.31,4,49,.32,.13)
 pole(lamp,x*.31,4.42,49,.24,.71)
 pole(iron,x*.31,4.85,49,.38,.16)
 glow(x*.31,4.36,48.87,2.16,2.35,0xffbd66,1)
}
for(let z of [24,26,28,30,32,34,36]){
 box(iron,10,1.2,z+15,.12,2.4,.12)
 box(hedge,11,1.06,z+15,1.15,2.1,2)
}
for(let j=-9;j<=9;j++){
 box(iron,53.87,2.74,24+j*.67,.13,5.48,.61)
 if(j%4===0)box(amber,53.74,2.8,24+j*.67,.12,4.65,.064)
}
estateSign('TWO ACES',4.72,.94,53.52,3.36,24)
for(let z of [20.1,27.9]){
 box(iron,53.23,.7,z,1.18,1.4,2.7)
 box(walnut,53.2,1.43,z,1.22,.13,2.85)
 for(let i=0;i<5;i++)box(brass,52.62,.23+.24*i,z,.08,.049,2.18)
}

// Motor court — stone inlay, gate lanterns and planting below the sight line.
{
 const paving=tex(1024,1024,c=>{
  c.fillStyle='#827364';c.fillRect(0,0,1024,1024)
  for(let i=0;i<8;i++)for(let j=-1;j<6;j++){
   const x=j*204.8+(i%2)*102.4,y=i*128
   c.fillStyle='hsl(35 23% '+(68+R()*11)+'%)';c.fillRect(x+1,y+1,203,126)
   c.fillStyle='#fff9ea92';c.fillRect(x+1,y+1,202,2)
  }
  for(let i=0;i<85000;i++){
   c.fillStyle=i%2?'#ffffff28':'#6d574423';c.fillRect(R()*1024,R()*1024,1.3,1.5)
  }
 })
 paving.repeat.set(3.6,1.45)
 const gravel=mat(0xf1eddd,{map:paving,bumpMap:paving,bumpScale:.036,roughness:.71})
 const honed31=marble.clone();honed31.clearcoat=.08;honed31.roughness=.54
 box(gravel,23.87,.002,24,29.86,.008,9.78)
 for(const side of [-1,1]){
  const z=24+side*5.42
  box(honed31,24,.009,24+side*4.29,29,.01,.58)
  for(const dz of [-.24,.24])box(honey,24,.016,24+side*4.29+dz,29,.01,.033)
  for(let j=0;j<20;j++)box(plaster,10.64+j*1.41,.016,24+side*4.29,.21,.01,.21).rotation.y=pi/4
  for(const d of [5.06,5.25,5.94,6.14]){
    box(honey,10.58,1.76,24+side*d,.094,3.5,.07)
  }
  box(marble,10.59,1.67,z,.14,3.32,1.12)
  box(honey,10.04,.26,z,1.32,.132,1.29)
  box(marble,10,.12,z,1.42,.23,1.38)
  lampPair(10.98,2.1,z)
  pole(iron,10,3.61,z,.38,.23)
  pole(lamp,10,4.03,z,.268,.66)
  pole(honey,10,4.39,z,.384,.102)
  put(new T.ConeGeometry(.46,.29,8),iron,10,4.56,z,1,1,1)
  pole(honey,10,4.79,z,.067,.24)
  for(let i=0;i<4;i++)pole(iron,10+.24*Math.cos(i*pi/2),4,z+.24*Math.sin(i*pi/2),.035,.74)
  glow(10.3,4,z,3.8,3.8,0xffbb60,.96)
  const medallion=mesh(new T.PlaneGeometry(.76,.76),ace,10.68,1.34,z)
  medallion.rotation.y=pi/2
  for(let j=0;j<3;j++){
   const X=[15.8,24.3,33.2][j],Z=z+side*1.05
   if(side<0&&j===1)continue
   box(marble,X,.31,Z,7.16,.65,1.69)
   box(honey,X,.54,Z,7.22,.064,1.74)
   box(plaster,X,.7,Z,7.38,.128,1.88)
   box(hedge,X,.81,Z,6.87,.25,1.43)
   for(let f=-4;f<=4;f++){
    const u=X+f*.761
    if(f%2===0)clump31(u,.92,Z+.27*side,.69)
    crown(u,.98,Z+.28*side,.174+.11*R())
    posy(u,1.01,Z-side*.434,.419)
   }
   for(let s of [-1,1]){
    const u=X+s*2.39
    pole(iron,u,1.37,Z,.049,1.48)
    pole(lamp,u,2.03,Z,.142,.42);pole(honey,u,2.26,Z,.199,.073)
    glow(u,2,Z,1.55,1.86,0xffba57,.6)
   }
   walls.push([X,Z,3.61,.91])
  }
  const X=14.32,Z=z+side*1.22
  put(trunk,bark,X,.94,Z,1,7.52,1).rotation.z=-.109
  crown(X+.81,8.4,Z,1.34)
  clump31(X,1,Z,1.23)
  for(let j=0;j<14;j++){
   const u=10.93+j*.04,w=z+side*(1+j*.51)
   crown(u,1.84,w,.284)
   if(j%2===0)posy(u+.12,2.09,w,.36)
  }
 }
 for(const x of [18.5,29.6])for(const z of [18.64,29.36]){
  pole(iron,x,1.71,z,.071,3.4)
  pole(honey,x,.52,z,.161,1.04)
  pole(honey,x,3.22,z,.33,.13);pole(lamp,x,3.59,z,.26,.61)
  pole(iron,x,3.98,z,.39,.18)
  glow(x,3.62,z,2.91,3.23,0xffbc61,.71)
 }
 // Fluted stone portal and bronze fins on the upper terrace.
 for(let s of [-1,1]){
  const z=11+4.24*s
  for(const y of [.34,5.17,11.46])box(marble,36.51,y,z,1.65,.48,1.64)
  for(let j=-3;j<=3;j++)box(j%3?honey:woodgrain,35.86,5.95,z+j*.147,.19,10.54,.069)
  lampPair(35.62,2.91,z)
  vase(34.84,0,z,1.31)
  for(let j=0;j<4;j++){
   const Z=z+s*(2.08+j*3.13)
   box(walnut,38.04,6.24,Z,.69,.52,2.94)
   box(honey,37.68,6.36,Z,.05,.058,2.91)
   for(let k=-2;k<=2;k++)posy(37.8,6.7,Z+.52*k,.341)
  }
 }
 box(marble,36.22,5.29,11,3.81,.42,9.28)
 box(honey,34.3,5.34,11,.092,.13,9.36)
 box(amber,34.31,5.12,11,.055,.064,9.4)
 for(let j=-5;j<=5;j++)box(woodgrain,36,5.03,11+j*.69,3.45,.14,.56)
 for(let j=-3;j<=3;j++){
  const h=2.46-Math.abs(j)*.51
  box(j%2?plaster:teal,37.1,11.4+h/2,11+j*.67,1.08,h,.62)
  box(honey,36.52,11.4+h/2,11+j*.67,.11,h,.089)
 }
 for(let z of [-8,-2,3.7,18.3,30]){
  box(marble,38.26,2.68,z,.58,5.36,.71)
  lampPair(37.87,2.77,z)
 }
 for(let x=39;x<70;x+=3.8){
  box(walnut,x,2.76,33.08,.22,5.46,.22)
  box(suites29[Math.floor(x)%4],x+1.84,2.74,33.04,3.52,4.82,.095)
  box(suites29[Math.floor(x)%4],x+1.84,8.5,33.04,3.53,4.6,.095)
  for(let y of [5.26,11.02])box(amber,x+1.8,y,33.21,3.76,.054,.21)
 }
 for(let x of [50,56,62,68]){
  put(parasol,x%4?linen:shade,x,3.09,36.54,1.13,1,1.13)
  pole(honey,x,1.61,36.54,.063,3.22)
  pole(white,x,.112,36.54,.45,.25)
  walls.push([x,36.54,.29,.29])
 }
 for(let j=0;j<30;j++)box(woodgrain,70.15,1,42.15+j*.195,.08,1.85,.133)
 for(let j=-2;j<=2;j++){
  const X=49.12,Z=45+j*1.81
  box(walnut,X,.056,Z,1.51,.086,1.62)
  box(amber,X,.12,Z+.72,1.38,.037,.038)
 }
 // Garage workshop, tire racks and workbench.
 const shopFloor=tex(512,512,c=>{
  c.fillStyle='#24282b';c.fillRect(0,0,512,512)
  for(let j=0;j<8;j++)for(let k=0;k<8;k++){
   c.fillStyle='hsl(198 7% '+(24+R()*6)+'%)';c.fillRect(j*64+1,k*64+1,62,62)
   c.fillStyle='#ffffff2a';c.fillRect(j*64+1,k*64+1,61,1)
  }
  for(let j=0;j<24000;j++){c.fillStyle=j%2?'#fff1':'#0002';c.fillRect(R()*512,R()*512,1.6,1.6)}
 })
 shopFloor.repeat.set(2,2)
 box(mat(0xf5ebdb,{map:shopFloor,bumpMap:shopFloor,bumpScale:.047,roughness:.4}),46.5,.002,24,14.89,.009,13.43)
 for(let s of [-1,1]){
  const z=24+2.35*s
  box(honey,45.46,.011,z,9.2,.007,.08)
  for(let j=0;j<9;j++)box(honey,49.02+j*.245,.012,z-s*.42,.105,.009,.67).rotation.y=s*.48
  box(amber,49.87,5.41,24+s*2.78,6,.046,.16)
  box(amber,46.86+s*3,5.41,24,.16,.046,5.67)
  const Z=24+s*4.11
  box(marble,53.35,3.17,Z,.62,3.32,3.05)
  for(let y of [1.71,3.11,4.49]){
   box(iron,52.74,y,Z,1.32,.094,3.08)
   box(amber,52.14,y-.066,Z,.068,.071,3.16)
  }
  for(let k=-1;k<=1;k++){
   const wheel=put(loop26,iron,52.59,2.36,Z+k*.95,1.62,1.62,4.2)
   wheel.rotation.y=pi/2
   pole(brass,52.59,2.36,Z+k*.95,.287,.159).rotation.z=pi/2
   for(let j=0;j<5;j++)box(honey,52.48,2.36,Z+k*.95,.084,.063,.583).rotation.x=j*pi/5
   pole(teal,52.47,2.36,Z+k*.95,.099,.046).rotation.z=pi/2
   box(teal,52.68,3.62,Z+k*.95,.71,.86,.69)
   box(honey,52.31,3.72,Z+k*.95,.031,.18,.51)
  }
 }
 for(let z of [21.54,26.46])box(amber,53.64,3.11,z,.091,3.75,.053)
 for(let i=0;i<16;i++){
  const z=21.93+i*.27
  box(brass,53.54,2.04,z,.064,.39+.32*Math.cos(i),.058)
  pole(honey,53.54,2.36+.14*Math.cos(i),z,.077,.055).rotation.z=pi/2
 }
 box(marble,53.29,.77,24,1.14,1.52,4.83)
 box(honey,52.67,1.51,24,.13,.09,4.87)
 walls.push([53.17,24,.68,2.41])
}

{
 // Covered east walk joins the games room and the pool deck.
 const eastWater=mesh(new T.PlaneGeometry(230,70,78,32),waterMat,190,-.76,19)
 eastWater.rotation.x=-pi/2;eastWater.castShadow=false
 box(estateStone,73,-.091,16,4,.178,54)
 for(let z=-9;z<39;z+=3.8){
  box(iron,74.9,.61,z,.067,1.34,.067)
  box(honey,74.9,1.22,z+.39,.092,.088,3.83)
  box(honey,74.9,.61,z+.39,.061,.033,3.83)
  if(z>6)box(lamp,74.83,.24,z,.131,.32,.13)
 }
 for(let z of [6.8,14.9,22.9,31.2]){
  pole(walnut,74.46,2.09,z,.132,4.18);pole(honey,74.46,.36,z,.186,.33)
  walls.push([74.46,z,.15,.15])
  glow(74.53,.61,z,1.72,1.92,0xffaf54,.74)
 }
 for(let i=0;i<43;i++)box(woodgrain,72.83,4.29,6.6+i*.59,3.65,.18,.21)
 box(walnut,74.47,4.11,19,.25,.28,25.32)
 for(let z of [7,15,23,31]){box(woodgrain,71.19,2.17,z,.42,4.51,.4);lampPair(71.64,2.64,z)}
 const poolPier=mesh(new T.PlaneGeometry(3.9,18),estateStone,58,.045,61)
 poolPier.rotation.x=-pi/2
 for(let j=0;j<4;j++)for(let s of [-1,1]){
  const x=58+s*1.93,z=54+j*5.2
  pole(walnut,x,.04,z,.156,2.51);pole(lamp,x,1.3,z,.151,.22)
 }
 // Wall panelling and custom cue room clock.
 for(let x=39.48;x<70.9;x+=.42)box(woodgrain,x,2.6,-10.65,.372,5.27,.13)
 for(let x of [46.3,62.9]){
  box(marble,x,2.66,-10.48,7.23,5.21,.26)
  for(const s of [-1,1]){
   box(honey,x+s*3.53,2.66,-10.32,.081,5.22,.04)
   box(lamp,x+s*2.88,2.66,-10.3,.076,2.8,.068)
  }
  const clock=tex(512,512,c=>{
   c.fillStyle='#07312b';c.fillRect(0,0,512,512);c.translate(256,256)
   c.strokeStyle='#e3ba69';c.lineWidth=7;c.beginPath();c.arc(0,0,247,0,2*pi);c.stroke()
   c.fillStyle='#ede0bf';c.textAlign='center';c.font='bold 34px Georgia'
   for(let j=1;j<=12;j++){const a=j*pi/6;c.fillText(j,201*Math.sin(a),11-201*Math.cos(a))}
   c.font='bold 36px Georgia';c.fillText('♠',0,-113)
   c.font='bold 25px Georgia';c.fillText('TWO ACES',0,108)
   c.lineWidth=12;c.beginPath();c.moveTo(-92,-52);c.lineTo(0,0);c.lineTo(134,-79);c.stroke()
  })
  mesh(new T.CircleGeometry(1.76,64),basic(0xffffff,{map:clock}),x,2.84,-10.28)
 }
 // Navy inlay and stone rails in the lounge.
 for(let j=0;j<8;j++){
  const z=5.7+j*1.53
  box(honey,39.27,2.64,z,.145,5.22,.08)
 }
 for(const s of [-1,1])for(let i=-4;i<=4;i++){
  box(honey,50+i*.76,.055,11+3.89*s,.12,.016,.12).rotation.y=pi/4
  box(honey,50+3.52*s,.055,11+i*.84,.12,.016,.12).rotation.y=pi/4
 }
 // Indirect contact shadows on the floor, independent of sun direction.
 const ao=tex(128,128,c=>{
  for(let i=0;i<60;i++){
   c.fillStyle='rgba(0,0,0,.033)';c.fillRect(i*.47,i*.47,128-i*.94,128-i*.94)
  }
 })
 const shadeMat=basic(0x160e0a,{map:ao,transparent:true,opacity:.41,depthWrite:false})
 const patch=new T.PlaneGeometry(1,1)
 for(const [x,z,w,d,y] of [[50,7.73,7.8,2.21,.062],[50,14.27,7.8,2.21,.062],[50,11,2.1,2.1,.062],[46,-3,4.63,9.23,.023],[63,11,4.24,7.64,.023],[52,-5,2.82,10,.023],[67.84,-5,2.8,10,.023],[52.6,24,2.78,15.2,.024],[43.5,17.41,12.2,1.42,.022]]){
  put(patch,shadeMat,x,y,z,w,d,1).rotation.x=-pi/2
 }
 for(let z of [20.2,27.8]){
  box(woodgrain,46.6,5.49,z,12.7,.17,.31)
  box(lamp,46.6,5.37,z,12.3,.052,.098)
 }
 for(let z of [19.9,28.1]){
  for(let i=0;i<7;i++)box(honey,52.21,4.02,z+(i-3)*.33,.12,.52,.064)
  glow(51.96,4.38,z,2.01,1.2,0xffcf86,.65)
 }
}

seed=estateSeed

box(stone,-10,.065,37,6,.13,34)
box(stone,10,.065,41.7,6,.13,24.6)
box(estateStone,8.5,-.06,24.69,3,.119,9.4)
// Derived from the 1280px campaign atlas crop [520,800], at 2.8 m per pixel.
// This is the single source for road surfaces, markers, steering and minimap.
const grid=(u,w)=>[55+2.8*(u-622),11+2.8*(w-362)]
const districtRoutes=[],links=[],junctions=[]
const South=grid(594,205),East=grid(594,124),West=grid(475,124),Fork=grid(485,184),Square=grid(547,205),North=grid(548,124),Port=grid(43,115)
const bridgeRise=(x,z)=>Math.abs(z+600)>290?0:8*T.MathUtils.smoothstep(-x,415,564)*T.MathUtils.smoothstep(x,-1500,-1370)
function routeLine(nodes,viaduct=false){
 const path=[]
 for(const [a,b] of nodes){
  const [x0,z0]=path.at(-1)||[a,b],n=Math.max(1,Math.ceil(Math.hypot(a-x0,b-z0)/6))
  for(let i=1;i<=n;i++)path.push([x0+(a-x0)*i/n,z0+(b-z0)*i/n])
 }
 districtRoutes.push(path)
 let len=0
 for(let i=1;i<path.length;i++){
  const [a,b]=path[i-1],[u,w]=path[i],l=Math.hypot(u-a,w-b)
  links.push({a,b,u,w,l,dx:(u-a)/l,dz:(w-b)/l,viaduct})
  len+=l
 }
 return path
}
routeLine([[0,-340],[0,-353],grid(602,229),grid(598,224),grid(595,219),South])
routeLine([South,East])
routeLine([East,North,West])
routeLine([North,Square])
routeLine([West,grid(474,139),grid(475,155),grid(479,172),Fork])
routeLine([Fork,grid(493,193),grid(506,201),grid(524,205),Square,South])
const crossing=routeLine([Fork,grid(477,199),grid(465,209),grid(450,216),grid(435,219),grid(420,219),grid(384,210),grid(186,154),grid(109,139),grid(71,131),grid(56,126),Port],true)
const circle=[]
for(let j=0;j<=32;j++)circle.push([Port[0]-23+23*Math.cos(j*pi/16),Port[1]+23*Math.sin(j*pi/16)])
routeLine(circle)
junctions.push(South,East,North,West,Square,Fork,Port)
function locateRoad(a,b){
 let best=Infinity,edge,nx,nz
 for(const e of links){
  const d=Math.min(e.l,Math.max(0,(a-e.a)*e.dx+(b-e.b)*e.dz))
  const X=e.a+d*e.dx,Z=e.b+d*e.dz,r=(a-X)**2+(b-Z)**2
  if(r<best){best=r;edge=e;nx=X;nz=Z}
 }
 return {dist:Math.sqrt(best),edge,nx,nz}
}
const roadY=(a,b)=>a< -400&&b< -355?bridgeRise(a,b):0
// Neighbourhood loop in both directions. Each stop belongs to its approach.
function nearJ(a,b,r=16){return junctions.some(([u,w])=>Math.hypot(a-u,b-w)<r)}
const cityCorners=[South,East,North,Square],parking=[]
for(const side of [-1,1])for(const offset of [49,57,125,133,173]){
 parking.push([South[0]+side*5.61,South[1]-offset,side])
}
function parkedAt(a,b,r){
 return b< -450&&b> -620&&Math.abs(a-South[0])<8&&parking.some(([u,w])=>Math.abs(a-u)<1.02+r&&Math.abs(b-w)<2.36+r)
}
function makeLane(sign){
 const corners=(sign>0?cityCorners:cityCorners.slice().reverse()).map(([a,b])=>[a+(a<-80?-1:1)*2.65*sign,b+(b<-540?-1:1)*2.65*sign])
 const pts=[],stops=[],axes=[]
 let length=0
 function add(a,b){
  const last=pts.at(-1)
  if(last)length+=Math.hypot(a-last.a,b-last.b)
  pts.push({a,b,d:length})
 }
 for(let i=0;i<4;i++){
  const [a,b]=corners[i],[pa,pb]=corners[(i+3)%4],[na,nb]=corners[(i+1)%4]
  const sl=Math.hypot(pa-a,pb-b),tl=Math.hypot(na-a,nb-b)
  const dx=(pa-a)/sl,dz=(pb-b)/sl,ex=(na-a)/tl,ez=(nb-b)/tl
  const rad=9+sign*2.65
  add(a+dx*rad,b+dz*rad)
  stops.push(length-10);axes.push(Math.abs(dx)>Math.abs(dz)?1:0)
  for(let j=1;j<=20;j++){
   const k=j/20
   add(a+rad*(dx*(1-k)**2+ex*k*k),b+rad*(dz*(1-k)**2+ez*k*k))
  }
 }
 add(pts[0].a,pts[0].b)
 function at(d){
  d=(d%length+length)%length
  let i=1
  while(i<pts.length-1&&pts[i].d<d)i++
  const p=pts[i-1],q=pts[i],f=(d-p.d)/(q.d-p.d)
  return [p.a+(q.a-p.a)*f,p.b+(q.b-p.b)*f]
 }
 return {length,at,stops,axes}
}
const lanes=[makeLane(1),makeLane(-1)]
function phase(t,axis=0){
 const s=(t+3)%60,local=s-axis*22
 return {s,green:local>=0&&local<13,amber:local>=13&&local<16,walk:s>=44&&s<59}
}
function advanceCars(cars,dt,t,obstacles){
 const signals=[phase(t),phase(t,1)]
 for(const car of cars){
  const {lane,d}=car
  let room=Infinity
  const ahead=pos=>(pos-d+2*lane.length)%lane.length
  for(const [i,stop] of lane.stops.entries()){
   if(signals[lane.axes[i]].green)continue
   const gap=lane.length-ahead(stop)<.25?0:ahead(stop)
   if(gap<50)room=Math.min(room,gap)
  }
  for(const other of cars)if(other!==car&&other.lane===lane)room=Math.min(room,ahead(other.d)-6.3)
  const [a,b]=lane.at(d),[u,w]=lane.at(d+1)
  for(const [ox,oz,pad] of obstacles){
   const forward=(ox-a)*(u-a)+(oz-b)*(w-b)
   if(forward>0&&Math.abs((ox-a)*(w-b)-(oz-b)*(u-a))<pad+.52){
    const player=pad===2.18
    if(player&&forward<9)car.wait=1.65
    room=Math.min(room,forward-(player?8:4.9))
   }
  }
  car.wait=Math.max(0,(car.wait||0)-dt)
  if(car.wait)room=0
  const corner=lane.stops.some(q=>ahead(q+35)<28)
  const desired=Math.min(corner?6.3:car.cruise,Math.sqrt(Math.max(0,room)*6))
  car.speed=Math.min(car.speed+dt*2.8,desired)
  car.step=Math.max(0,Math.min(room,car.speed*dt))
 }
 for(const car of cars)car.d=(car.d+car.step)%car.lane.length
}
const crossingUsers=[]
function walkPermit(site,t,vehicles){
 const cycle=Math.floor((t+3)/60),q=phase(t)
 if(site.cycle!==cycle&&q.s>=44){
  site.cycle=cycle
  const [a,b,ux,uz]=site
  site.blocked=vehicles.some(([x,z])=>Math.abs((x-a)*ux+(z-b)*uz)<9.6&&Math.abs((x-a)*uz-(z-b)*ux)<4.4)
  if(site.blocked)site.skip=(site.skip||0)+1
 }
 return !site.blocked&&q.walk
}
function enteringCrosswalk(x,z,a,b){
 return crossingUsers.some(([u,w])=>{
  const ds=(u-a)**2+(w-b)**2
  return ds<8.41&&ds<(u-x)**2+(w-z)**2
 })
}

const movingTraffic=[],coastalCars=[],riders33=[]
// Contact normal in the other vehicle's local frame. Reject only inward travel.
function contactNormal(x,z,a,b,foot=false){
 if(a< -170)return null
 for(const car of b> -390?coastalCars.concat(riders33):movingTraffic){
  const u=car.n.position.x,w=car.n.position.z,theta=car.n.rotation.y
  if(Math.abs(u-a)>5.2||Math.abs(w-b)>5.2)continue
  const dx=Math.sin(theta),dz=Math.cos(theta)
  const r=car.two?(foot?.65:1.36):foot?1.38:2.17,l=car.two?(foot?1.42:2.96):foot?2.75:4.65
  const along=(x-u)*dx+(z-w)*dz,side=(x-u)*dz-(z-w)*dx
  const da=(a-x)*dx+(b-z)*dz,ds=(a-x)*dz-(b-z)*dx
  if(Math.abs(along+da)>=l-1e-7||Math.abs(side+ds)>=r-1e-7)continue
  const flank=Math.abs(side)-r>=Math.abs(along)-l
  if(flank?side*ds>=-1e-9:along*da>=-1e-9)continue
  return flank?[dz,-dx]:[dx,dz]
 }
 return null
}
function approachingVehicle(x,z,a,b,foot=false){
 return !!contactNormal(x,z,a,b,foot)
}
function slideTraffic(x,z,a,b){
 const normal=contactNormal(x,z,a,b)
 if(!normal)return [a,b]
 const [nx,nz]=normal,dx=a-x,dz=b-z,dot=dx*nx+dz*nz
 const u=a-nx*dot,w=b-nz*dot
 if(Math.hypot(u-x,w-z)<.12*Math.hypot(dx,dz)||approachingVehicle(x,z,u,w))return null
 return [u,w]
}

const newWater=mesh(new T.PlaneGeometry(2600,1600,152,90),waterMat,-820,-1.15,-1000)
newWater.rotation.x=-pi/2;newWater.castShadow=false
const bank=mat(0x467246),quartz=mat(0xe4c89e)
box(bank,-183,-.76,-559,398,1.12,350)
box(bank,-12,-.74,-393,87,1.1,103)
box(bank,-1617,-.85,Port[1],280,1.43,312)
const streetLights=[],nearLights={value:Array.from({length:10},()=>V(0,-100,0))}
let oldLightX=Infinity,oldLightZ=Infinity
function updateLights(pos){
 if(Math.hypot(pos.x-oldLightX,pos.z-oldLightZ)<5)return
 oldLightX=pos.x;oldLightZ=pos.z
 const d=p=>(p.x-pos.x)**2+(p.z-pos.z)**2
 streetLights.sort((a,b)=>d(a)-d(b))
 nearLights.value.forEach((v,i)=>v.copy(streetLights[i]))
}
function wetSurface(m){
 m.onBeforeCompile=shader=>{
 shader.uniforms.streetPeriod=oceanMode;shader.uniforms.lampPos=nearLights
 shader.vertexShader='varying vec3 streetPt;\n'+shader.vertexShader.replace('#include <project_vertex>',`
 vec4 deck=vec4(transformed,1.);
 #ifdef USE_INSTANCING
 deck=instanceMatrix*deck;
 #endif
 streetPt=(modelMatrix*deck).xyz;
 #include <project_vertex>`)
 shader.fragmentShader='varying vec3 streetPt;uniform float streetPeriod;uniform vec3 lampPos[10];\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
 if(streetPeriod>.5){
 vec3 E=normalize(cameraPosition-streetPt);
 vec2 grain=texture2D(normalMap,streetPt.xz*.19).rg-.5;
 float pool=0.;
 for(int i=0;i<10;i++){
 vec3 delta=lampPos[i]-streetPt;
 float distSq=dot(delta,delta);
 vec3 h=normalize(E+normalize(delta));
 vec2 slope=h.xz+grain*.56;
 float shine=exp(-dot(slope,slope)*145.);
 pool+=(1.24+step(1.5,streetPeriod)*22.*shine)/(distSq+1.)*(1.-smoothstep(600.,1500.,distSq));
 }
 outgoingLight+=vec3(1.,.49,.14)*pool*clamp(.65+grain.x*5.,.13,1.48)*mix(.24,1.,step(1.5,streetPeriod));
 }
 #include <opaque_fragment>`)
 }
}

const highwayMap=road.map.clone();highwayMap.repeat.set(1,1);highwayMap.needsUpdate=true
const highway=mat(0xa6a5a2,{map:highwayMap,roughness:.82})
wetSurface(highway)
function strip(path,start,end,level,m){
 const vs=[],uv=[],idx=[]
 let len=0
 path.forEach(([a,b],i)=>{
  let A=path[Math.max(0,i-1)],B=path[Math.min(path.length-1,i+1)]
  const dx=B[0]-A[0],dz=B[1]-A[1],l=Math.hypot(dx,dz)
  if(i)len+=Math.hypot(a-A[0],b-A[1])
  for(let d of [start,end]){
   const X=a+dz*d/l,Z=b-dx*d/l
   vs.push(X,roadY(X,Z)+level,Z);uv.push(d/14,len/14)
  }
  if(i){const k=i*2;idx.push(k-2,k,k-1,k,k+1,k-1)}
 })
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(vs,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals()
 const o=mesh(g,m,0,0,0);o.castShadow=false
}
function beamLine(a,b,w,h,m){
 const mid=a.clone().lerp(b,.5),o=box(m,mid.x,mid.y,mid.z,w,h,a.distanceTo(b)+.01)
 o.quaternion.setFromUnitVectors(V(0,0,1),b.clone().sub(a).normalize())
 return o
}
const lampRoof=new T.ConeGeometry(.53,.32,6)
// Shared phases for approach lamps and pedestrian indicators.
{
 const saved=seed
 for(const s of [-1,1]){
  const X=s*9.5
  for(let j=0;j<16;j++){
   const z=21+j*2
   if(s>0&&z<28)continue
   box(pavingMat,X,.065,z,5,.13,1.99)
   box(white,s*7.1,.08,z,.19,.16,1.98)
  }
  for(const z of [30,39,49]){
   if(s<0&&z===39)continue
   planted(s*10.88,z,6.6+.7*Math.sin(z))
   streetLamp(s*7.51,z,0)
   walls.push([s*7.51,z,.21,.21],[s*10.88,z,.54,.54])
  }
 }
 for(let j=0;j<7;j++)box(pavingMat,j*2-6,.067,50,1.99,.134,6)
 for(const x of [-5,5]){
  planted(x,49.5,7.8)
  walls.push([x,49.5,.87,.87])
  pole(limestone,x,.34,49.5,1.14,.55)
  pole(brass,x,.63,49.5,1.16,.05)
 }
 for(let j=0;j<32;j++){
  let t=j*pi/31
  box(paint,5.92*Math.cos(t),.019,40+5.92*Math.sin(t),.113,.016,.43).rotation.y=-t
 }
 walls.push([0,40,1.22,1.22])
 pole(white,0,.098,40,1.4,.196)
 pole(leaf,0,.218,40,1.25,.085)
 for(let i=0;i<75;i++){
  const t=i*2.4,r=Math.sqrt(i/75)*1.12
  put(petal,i%3?flower:lilac,r*Math.cos(t),.51-.16*r,40+r*Math.sin(t),.19,.17,.19)
 }
 seed=saved
}

// Local furniture meshes. Bake rigid fittings together, then instance by material.
const brass40=mat(0xe4ac52,{metalness:.63,roughness:.27})
const cane40=mat(0xc18043,{map:veneer,roughness:.56}),frame40=mat(0x39211a,{map:veneer,roughness:.44})
const weave40=tex(256,256,c=>{
 c.fillStyle='#a79577';c.fillRect(0,0,256,256)
 for(let i=0;i<64;i++)for(let j=0;j<64;j++){
  const h=(i+j)%2
  c.fillStyle=h?'#ebe0c6':'#fff4d8';c.fillRect(i*4,j*4,h?4:3,h?3:4)
 }
})
weave40.repeat.set(3,3)
const leather40=[0x006455,0xd58449,0x174467,0xffe9bd].map(color=>mat(color,{map:weave40,bumpMap:weave40,bumpScale:.004,roughness:.78}))
const badge40=mat(0xffffff,{map:tex(512,128,c=>{
 c.fillStyle='#12382c';c.fillRect(0,0,512,128);c.fillStyle='#ffd786';c.textAlign='center'
 c.font='bold 69px Georgia';c.fillText('♠ TWO ACES',256,88,465)
})})
function artisan40(build){
 const by=new Map()
 function add(m,g,x=0,y=0,z=0,rx=0,ry=0,rz=0){
  const b=g.index?g.toNonIndexed():g.clone()
  b.applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,rz))).translate(x,y,z)
  if(!by.has(m))by.set(m,[])
  by.get(m).push(b)
 }
 const soft=(m,x,y,z,w,h,d,r,...rot)=>add(m,new RoundedBoxGeometry(w,h,d,2,r),x,y,z,...rot)
 function tube(m,r,pts,closed=false,steps=12,sides=7){
  add(m,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>V(...p)),closed),steps,r,sides,closed))
 }
 const loop=(m,r,x,y,z,w,d)=>tube(m,r,Array.from({length:24},(_,j)=>[x+w*Math.cos(j*pi/12),y,z+d*Math.sin(j*pi/12)]),true,32)
 build(add,soft,tube,loop)
 const parts=Array.from(by,([m,p])=>[m,mergeGeometries(p)])
 return (x,y,z,theta=0,fabric=leather40[0],scale=1)=>{
  for(const [m,g] of parts)put(g,m===leather40[0]?fabric:m,x,y,z,scale,scale,scale).rotation.y=theta
 }
}
const bench40=artisan40((add,soft,tube,loop)=>{
 const cloth=leather40[0],welt=leather40[3]
 // Pair of cast runners and a continuous steam-bent arm.
 for(const s of [-1,1]){
  const z=s*1.126
  tube(frame40,.046,[[-.32,.19,z],[-.26,.45,z],[-.23,.77,z],[-.34,.874,z],[-.31,.953,z],[.18,.97,z],[.305,.83,z],[.26,.46,z],[.34,.19,z]],false,32,10)
  tube(cane40,.052,[[-.34,.958,z],[-.22,.979,z],[.08,.985,z],[.204,.967,z]])
  tube(brass40,.014,[[-.278,.26,z],[-.22,.49,z],[-.217,.802,z],[.07,.862,z],[.235,.76,z],[.224,.47,z],[.303,.26,z]],false,23)
  for(const a of [-1,1]){
   soft(brass40,a*.324,.206,z,.142,.061,.126,.024)
   add(brass40,new T.CylinderGeometry(.032,.032,.144,16),a*.248,.535,z,pi/2)
  }
  tube(frame40,.04,[[.228,.49,z],[.309,.75,z],[.379,1.235,z],[.428,1.36,z]])
  for(let i=0;i<7;i++)tube(cane40,.013,[[-.195+.06*i,.573,z],[-.205+.06*i,.732,z],[-.179+.06*i,.927,z]],false,5,5)
 }
 for(let i=0;i<7;i++){
  const a=(i-3)/3
  soft(cane40,.31*a,.538+.038*a*a,0,.098,.067,2.38,.018,0,0,.18*a)
 }
 for(let i=0;i<7;i++)soft(cane40,.303+i*.02,.754+i*.096,0,.07,.092,2.32,.022,0,0,-.18)
 soft(frame40,-.327,.53,0,.082,.107,2.377,.028)
 soft(brass40,-.371,.543,0,.009,.012,2.32,.004)
 for(const s of [-1,1]){
  const z=.546*s
  soft(cloth,-.04,.647,z,.69,.129,1.077,.063)
  soft(cloth,.215,.995,z,.18,.606,1.077,.088,0,0,-.18)
  tube(welt,.006,[[-.33,.661,z-.521],[-.375,.661,z-.48],[-.38,.661,z],[-.375,.661,z+.48],[-.33,.661,z+.521]],false,20)
  tube(welt,.006,[[.121,.787,z-.51],[.182,1.219,z-.51],[.193,1.28,z-.46],[.194,1.284,z],[.193,1.28,z+.46],[.182,1.219,z+.51],[.121,.787,z+.51]],false,28)
  for(const t of [-1,1])soft(cloth,.122,.999,z+.238*t,.036,.049,.049,.017)
 }
 soft(brass40,-.375,.53,0,.016,.099,.411,.006)
 add(badge40,new T.PlaneGeometry(.387,.085),-.384,.53,0,0,-pi/2)
})
const chair40=artisan40((add,soft,tube,loop)=>{
 const seat=leather40[0]
 for(const s of [-1,1])for(const t of [-1,1]){
  tube(frame40,.038,[[s*.29,.067,t*.29],[s*.226,.45,t*.226],[s*.213,.72,t*.213]])
  tube(brass40,.041,[[s*.29,.055,t*.29],[s*.278,.14,t*.278]],false,2)
 }
 loop(brass40,.024,0,.324,0,.368,.368)
 loop(frame40,.052,0,.709,0,.355,.343)
 add(seat,lathe([[0,.735],[.328,.735],[.361,.747],[.369,.78],[.364,.841],[.333,.865],[.205,.866],[0,.858]]))
 loop(leather40[3],.007,0,.825,0,.368,.368)
 const arc=(u,h,offset=0)=>{
  const a=u*1.94,r=.379+h*.079+offset
  return [r*Math.sin(a),.69+h*(.33+.292*Math.cos(1.48*u)),r*Math.cos(a)+.045*h]
 }
 const row=(h,a=0)=>Array.from({length:43},(_,i)=>arc(i/21-1,h,a*(i%2?1:-1)))
 for(let i=0;i<=42;i++)tube(cane40,.009,[arc(i/21-1,0),arc(i/21-1,.5),arc(i/21-1,1)],false,3,5)
 for(let i=0;i<17;i++)tube(i%5?cane40:frame40,.009,row(.05+i*.053,i%2?.009:-.009),false,84,5)
 tube(frame40,.037,row(1),false,38)
 tube(brass40,.009,row(.935),false,38)
 for(const s of [-1,1])tube(frame40,.031,[arc(s,0),arc(s,.55),arc(s,1)])
})

// Sunset landing, level with the promenade. Keep the centreline open to the horizon.
const parkSeats35=[5,-23,-58,-87,-121,-156,-190,-220,-253,-283,-311]
const landingSeats=[[-38,36.8],[-38,43.2],[-29,41.8],[-10,34],[-10,44],[8.98,34],[8.98,44]]
{
 const save=seed
 const teak=mat(0xe4c198,{map:veneer,roughness:.65}),rope=mat(0xdac6a0),bulb=basic(0xffda86)
 function deck(x,z,w,d){
  box(walnut,x,-.15,z,w,.45,d)
  const n=Math.round(d/.22)
  for(let i=0;i<n;i++)box(i%7===2?woodgrain:teak,x,.107,z-d/2+(i+.5)*d/n,w,.064,d/n-.008)
  for(let s of [-1,1]){
   box(brass,x,.145,z+s*(d/2-.09),w,.012,.042)
   for(let j=0;j<w;j+=3)pole(walnut,x-w/2+j+.23,-.69,z+s*(d/2-.27),.18,1.56)
  }
 }
 deck(-22,40,20,6);deck(-38,40,12,12);deck(-24,48,16,10)
 function cable(a,b,h,sag,lights){
  const n=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/.64)
  let prev
  for(let i=0;i<=n;i++){
   const k=i/n,v=V(a[0]+k*(b[0]-a[0]),h-4*sag*k*(1-k),a[1]+k*(b[1]-a[1]))
   if(prev)line(prev,v,lights?.013:.027,lights?iron:rope)
   if(lights&&i%2){
    pole(iron,v.x,v.y-.066,v.z,.035,.13)
    put(ball,bulb,v.x,v.y-.172,v.z,.064,.084,.064)
    glow(v.x,v.y-.172,v.z,.6,.62,0xffab42,.76)
   }
   prev=v
  }
 }
 function rail(a,b,n){
  let prev
  for(let i=0;i<=n;i++){
   const u=a[0]+i*(b[0]-a[0])/n,v=a[1]+i*(b[1]-a[1])/n
   pole(teak,u,.05,v,.118,1.98);pole(brass,u,.96,v,.128,.09)
   pole(lamp,u,1.08,v,.089,.115);pole(iron,u,1.17,v,.13,.06)
   if(prev)cable(prev,[u,v],.89,.14,false)
   prev=[u,v]
  }
 }
 rail([-12,37.18],[-32,37.18],7);rail([-12,42.82],[-16,42.82],2)
 rail([-32,34.2],[-43.8,34.2],4);rail([-43.8,34.2],[-43.8,45.8],4)
 rail([-43.8,45.8],[-32,45.8],4);rail([-16.17,43],[-16.17,52.8],3)
 rail([-16.17,52.8],[-31.82,52.8],5);rail([-31.82,46],[-31.82,52.8],2)
 rail([-32.16,34.2],[-32.16,37.18],1)
 for(const z of [37.24,42.76]){
  for(const x of [-12.6,-22,-31.8]){
   pole(iron,x,2.1,z,.065,4);pole(brass,x,4.14,z,.089,.18)
   if(x<-13)cable([x,z],[x<-25?-22:-12.6,z],4,.63,true)
  }
 }
 function pot(x,z){
  put(urn,white,x,.14,z,.79,.85,.79);pole(brass,x,.91,z,.48,.052)
  crown(x,1,z,.19);posy(x,1.13,z,.59);walls.push([x,z,.39,.39])
 }
 for(const x of [-34,-41.8])for(const z of [35,45])pot(x,z)
 landingSeats.push(...parkSeats35.map(z=>[-19.42,z]))
 for(const [x,z] of landingSeats){
  bench40(x,0,z,0,leather40[z===-23?0:z>0?2:Math.abs(z)%3])
  contact(x,.185,z,1.19,2.85)
  walls.push([x,z,.33,1.28])
 }
 // Open-front espresso bar, fluted counter and striped canopy.
 box(emerald,-24,2,51.61,11,3.8,.29)
 box(woodgrain,-24,3.91,49.94,11.8,.22,4)
 box(emerald,-24,4.31,49.94,11.89,.68,4.06)
 for(const h of [3.99,4.63])box(honey,-24,h,49.94,12,.06,4.16)
 const label=tex(1024,128,c=>{
  c.fillStyle='#063529';c.fillRect(0,0,1024,128)
  c.font='bold 84px Georgia';c.fillStyle='#ffdc96';c.textAlign='center';c.fillText('♠   SUNSET   CAFÉ   ♠',512,94)
 })
 for(const [x,z,r,w] of [[-24,47.89,pi,5.6],[-18.04,49.94,pi/2,3.9]]){
  mesh(new T.PlaneGeometry(w,.61),basic(0xffffff,{map:label}),x,4.31,z).rotation.y=r
 }
 for(let j=0;j<34;j++){
  const x=-29.775+j*.35,m=j%2?linen:emerald
  box(m,x,3.58,47.15,.351,.053,1.98).rotation.x=-.26
  padded(m,x,3.21,46.2,.35,.29,.068)
 }
 for(const x of [-29.36,-18.64])for(const z of [48.3,51.3]){
  pole(walnut,x,2,z,.135,3.8);pole(brass,x,.46,z,.15,.65)
 }
 box(walnut,-24,.64,48.73,10.8,1,1.04)
 for(let j=0;j<77;j++)box(teak,-29.32+j*.14,.65,48.19,.084,1,.08)
 box(marble,-24,1.19,48.73,11,.13,1.36)
 box(lamp,-24,1.085,48.128,10.66,.036,.048)
 walls.push([-24,49.96,5.55,1.93])
 for(const [a,b] of [[-24,48.26],[-24,44.1]]){
  const light=new T.PointLight(0xffdfad,14,7,2)
  light.position.set(a,2.77,b);scene.add(light)
 }
 for(let j=0;j<3;j++){
  const y=1.38+j*.699
  box(woodgrain,-24,y,51.18,10,.072,.46);box(lamp,-24,y-.045,50.96,10,.023,.02)
  for(let i=0;i<34;i++){
   const x=-28.78+i*.287,m=[emerald,honey,porcelain,terracotta][Math.floor(i/3+j)%4]
   if(i%8===3||i%8===4){
    for(let k=0;k<3;k++)pole(bone,x,y+.122+k*.113,51.14,.096,.117)
    continue
   }
   const size=.79+.37*Math.abs(Math.sin(i*17+j))
   put(bottle26,m,x,y+.038,51.14,1,size,1)
   pole(i%3?linen:teal,x,y+.21*size,51.14,.089,.129*size)
   pole(brass,x,y+.496*size,51.14,.048,.045)
   pole(honey,x,y+.152*size,51.14,.09,.014)
  }
 }
 for(let j=-2;j<=2;j++){
  const x=-24+j*2
  pole(iron,x,3.49,48.66,.019,.78);put(parasol,brass,x,3.02,48.66,.205,.48,.205)
  put(ball,lamp,x,2.87,48.66,.136,.123,.136);glow(x,2.81,48.66,1.3,1.37,0xffb450,.65)
  pole(brass,x,.55,47.51,.053,.82);pole(iron,x,.18,47.51,.31,.072);pole(emerald,x,.96,47.51,.33,.15)
  walls.push([x,47.51,.31,.31])
  pole(porcelain,x,1.28,48.42,.15,.026);pole(white,x,1.36,48.42,.088,.14);pole(walnut,x,1.434,48.42,.079,.008)
 }
 padded(iron,-27,1.56,48.86,1.54,.6,.71);box(brass,-27,1.61,48.49,1.41,.2,.05)
 for(const x of [-28,-23.9,-19.8]){
  const z=44.96
  put(parasol,linen,x,2.94,z,.94,1,.94);pole(brass,x,1.59,z,.042,2.95)
  pole(iron,x,.5,z,.1,.76);pole(teak,x,.92,z,.72,.093);pole(brass,x,.878,z,.73,.027)
  for(const s of [-1,1]){
   const u=x+s*1.08
   padded(emerald,u,.605,z,.61,.145,.69)
   padded(emerald,u+s*.28,.89,z,.122,.68,.69)
   for(const a of [-1,1])for(const b of [-1,1])pole(brass,u+a*.23,.342,z+b*.26,.028,.44)
   pole(white,x+s*.47,1.05,z,.085,.16)
  }
  pole(lamp,x,1.12,z-.34,.093,.3);glow(x,1.21,z-.34,1,1,0xffac45,.65)
  walls.push([x,z,1.41,.68])
 }
 for(const x of [-30.3,-17.68])pot(x,47.8)
 // Menu on a brass easel, rescue rings and mooring lines.
 const menu=tex(512,768,c=>{
  c.fillStyle='#10241f';c.fillRect(0,0,512,768)
  c.strokeStyle='#e3b777';c.lineWidth=7;c.strokeRect(16,16,480,736)
  c.textAlign='center'
  for(const [i,t] of ['♠','SUNSET','—  C A F É  —','Эспрессо','Капучино','Айс-латте','Лимонад','♠   ♥   ♣   ♦'].entries()){
   c.fillStyle=i<3||i===7?'#ffd090':'#ffefd2';c.font=(i===1?'bold 84':i===2?'39':'52')+'px Georgia';c.fillText(t,256,108+83*i)
  }
 })
 for(const x of [-18.04,-30.12]){
  for(const s of [-1,1])box(teak,x+s*.42,.97,43.89,.072,1.67,.09)
  box(brass,x,1.1,43.89,.98,1.46,.075)
  mesh(new T.PlaneGeometry(.92,1.39),basic(0xffffff,{map:menu}),x,1.1,43.842).rotation.y=pi
  walls.push([x,43.89,.48,.12])
 }
 const safety=mat(0xe6491b),ring=new T.TorusGeometry(.317,.086,10,40)
 for(const [x,z] of [[-15,37.35],[-27,37.35],[-37,34.36]]){
  put(ring,safety,x,.684,z,1,1,1)
  for(let j=0;j<4;j++)put(new T.TorusGeometry(.317,.09,8,6,.37),white,x,.684,z,1,1,1).rotation.z=j*pi/2+.59
 }
 for(const [a,b,c,d] of [[-14,37,-16,34.12],[-29,37,-27,34.4],[-33,34,-34,30.83],[-42,34,-41,30.88],[-42,46,-41,48.65],[-33,46,-34,48.67]]){
  pole(iron,a,.32,b,.1,.4);pole(brass,a,.55,b,.16,.08)
  line(V(a,.45,b),V(c,.57,d),.028,rope)
 }
 for(const x of [-19,-26,-33,-40])for(const s of [-1,1]){
  const z=40+s*(x<-32?5.5:2.61)
  box(lamp,x,.154,z,.51,.019,.082)
  glow(x,.23,z,1.41,.63,0xffaf55,.72)
 }
 seed=save
}

const trafficGlass=[0,1].map(()=>[0xff3322,0xffac20,0x32ff96].map(c=>basic(c)))

const crossingSites=[]
const tactile=mat(0xe4b458),curbStone=mat(0xd2c7af),darkKerb=mat(0x70685d)
function crossingAt(x,z,dx,dz){
 const crossingGlass=[basic(0xff402a),basic(0x66ffb0)]
 const ux=dz,uz=-dx
 const local=(m,r,d,h,w,l,y)=>{
  const o=box(m,x+ux*r+dx*d,h,z+uz*r+dz*d,w,y,l)
  o.rotation.y=Math.atan2(dx,dz);return o
 }
 for(let k=-6;k<=6;k++)local(paint,k*1.03,13,.033,.56,3.55,.018)
 local(paint,3.47,16.18,.032,6.42,.34,.018)
 for(let s of [-1,1]){
  local(pavingMat,s*9.15,13,.004,3.85,4.7,.044)
  local(tactile,s*7.68,13,.035,.56,3.5,.034)
  for(let k=-6;k<=6;k++)local(brass,s*7.68,13+k*.248,.059,.42,.055,.022)
  local(iron,s*9.86,10.38,1.97,.14,.14,4.02)
  local(brass,s*9.86,10.38,.29,.29,.29,.57)
  local(iron,s*9.86,10.38,1.97,.31,.52,.86)
  for(let j=0;j<2;j++)put(ball,crossingGlass[j],x+ux*s*8.28+dx*10.38,2.14-j*.34,z+uz*s*8.28+dz*10.38,.122,.122,.122)
 }
 local(iron,8.46,10.38,3.68,.78,.54,1.93)
 local(brass,8.46,10.38,4.69,.84,.59,.09)
 for(let j=0;j<3;j++){
  local(iron,8.46,10.79,4.53-j*.59,.66,.42,.06)
  put(ball,trafficGlass[dx?1:0][j],x+ux*8.46+dx*10.67,4.27-j*.59,z+uz*8.46+dz*10.67,.239,.239,.239)
 }
 crossingSites.push([x+dx*13,z+dz*13,ux,uz,crossingGlass])
}
for(const [a,b] of cityCorners){
 for(const [dx,dz] of [[0,1],[0,-1],[1,0],[-1,0]]){
  if(locateRoad(a+dx*17,b+dz*17).dist<2)crossingAt(a,b,dx,dz)
 }
}
for(const [a,b] of parking){
 for(const s of [-1,1])box(paint,a,.028,b+3.1*s,2.25,.014,.1)
 box(paint,a-Math.sign(a-South[0])*1.26,.028,b,.09,.014,6.24)
}
function streetLamp(x,z,y){
 pole(iron,x,y+2.7,z,.091,5.4)
 for(const [h,r,d] of [[.25,.28,.5],[.68,.19,.4],[4.58,.15,.23],[4.99,.41,.13],[5.87,.45,.12],[6.26,.085,.22]])pole(iron,x,y+h,z,r,d)
 for(const h of [.48,.91,4.72,5.02,5.91])pole(brass,x,y+h,z,h>4.9?.414:.208,.055)
 pole(lamp,x,y+5.44,z,.338,.78)
 for(let k=0;k<6;k++)pole(iron,x+.35*Math.cos(k*pi/3),y+5.44,z+.35*Math.sin(k*pi/3),.032,.84)
 put(lampRoof,iron,x,y+6.07,z,1,1,1)
 streetLights.push(V(x,y+5.44,z))
 glow(x,y+5.44,z,4.9,5.3,0xffb459,.8)
}


for(const [id,path] of districtRoutes.entries()){
 const isBridge=path===crossing
 strip(path,-11,11,-.023-id*.001,stone)
 strip(path,-7.2,7.2,.001+id*.001,highway)
 for(let j=1;j<path.length;j++){
  const [a,b]=path[j-1],[u,w]=path[j],l=Math.hypot(u-a,w-b),dx=(u-a)/l,dz=(w-b)/l
  function P(k,d,h){
   const X=a+(u-a)*k+d*dz,Z=b+(w-b)*k-d*dx
   return V(X,roadY(X,Z)+h,Z)
  }
  if(!nearJ(a,b,13)&&path!==circle)beamLine(P(.13,0,.028),P(.55,0,.028),.145,.012,paint)
  for(const s of [-1,1]){
   const d=s*9.65
   if(path===circle)continue
   const middle=P(.5,0,0)
   if(!isBridge&&!nearJ(middle.x,middle.z,16)){
    beamLine(P(0,7.26*s,.068),P(1,7.26*s,.068),.33,.16,curbStone)
    beamLine(P(0,7.6*s,.108),P(1,7.6*s,.108),.3,.069,darkKerb)
    beamLine(P(0,9.43*s,.046),P(1,9.43*s,.046),3.42,.176,pavingMat)
    for(let k=1;k<=4;k++)beamLine(P(k/4,7.09*s,.083),P(k/4,7.44*s,.083),.022,.146,darkKerb)
   }
   if(nearJ(middle.x,middle.z,16))continue
   beamLine(P(0,6.81*s,.027),P(1,6.81*s,.027),.072,.012,paint)
   if(isBridge){
    beamLine(P(-.02,s*10.67,-.58),P(1.02,s*10.67,-.58),.56,1.64,white)
    for(const h of [.31,1.23])beamLine(P(-.03,s*10.57,h),P(1.03,s*10.57,h),.13,.089,brass)
    for(let k=0;k<4;k++){
     const c=P(k/4,s*10.57,.79);pole(iron,c.x,c.y,c.z,.047,.9)
    }
    beamLine(P(.12,s*7.42,.09),P(.83,s*7.42,.09),.094,.06,lamp)
    if(j%7===0){const c=P(.5,s*7.63,0);pole(stone,c.x,c.y/2-1,c.z,1.21,c.y+2)}
   }
   if(j%4===0){
    const c=P(.5,d,0)
    streetLamp(c.x,c.z,c.y)
   }else if(!isBridge&&j%3===1){
    const c=P(.5,11.86*s,0)
    const h=7.6+1.24*Math.sin(c.x*.56+c.z),lean=.045*Math.cos(c.z)
    pole(white,c.x,.36,c.z,1.14,.86);pole(brass,c.x,.78,c.z,1.15,.064)
    pole(leaf,c.x,.89,c.z,1.09,.23)
    put(trunk,bark,c.x,.82,c.z,1,h,1).rotation.z=lean
    crown(c.x-h*Math.sin(lean),h+.82,c.z,1.04+.12*Math.sin(c.z*.18))
    for(let f=0;f<18;f++){
     const a=f*2.4,r=.7+.36*Math.sin(f*13)
     const u=c.x+r*Math.sin(a),w=c.z+r*Math.cos(a)
     put(petal,petals37(w,f),u,1.03+.16*Math.cos(a*4),w,.21,.18,.22)
    }
   }
  }
 }
}
for(const [a,b] of junctions){
 pole(highway,a,.002,b,10.38,.025)
 for(let s of [-1,1])for(let t of [-1,1]){
   const X=a+s*9.72,Z=b+t*9.72
   if(locateRoad(X,Z).dist<8)continue
   pole(iron,X,2.4,Z,.11,4.8);box(lamp,X,4.52,Z,.53,.69,.52)
   streetLights.push(V(X,4.52,Z));box(brass,X,4.95,Z,.72,.15,.72)
   glow(X,4.52,Z,4,5,0xffbd66,.76)
 }
}

const [cx,cz]=Port
pole(white,cx-23,.22,cz,13.8,.52);pole(leaf,cx-23,.57,cz,13.44,.24)
for(let i=0;i<8;i++)planted(cx-23+10*Math.sin(i*pi/4),cz+10*Math.cos(i*pi/4),8+i%3)
for(let i=0;i<32;i++){
 const a=cx-86-(i%4)*19,b=cz-106+Math.floor(i/4)*29
 box(i%3===0?red:i%2?teal:brass,a,2.1,b,13,4.2,6)
 for(let k=-5;k<=5;k++)box(iron,a+k,2.1,b+3,.13,4.05,.08)
}
for(let s of [-1,1]){
 const X=cx-48,Z=cz+69*s
 pole(iron,X,15,Z,1.32,30)
 box(brass,X+11,28,Z,49,1.18,1.33)
 line(V(X,34,Z),V(X+34,28,Z),.09,iron)
 pole(iron,X+26,21,Z,.061,14)
 box(red,X+26,13,Z,9,3,3)
}
// The red arch now spans a driveable section of the western harbour crossing.
const spanA=grid(384,210),spanB=grid(186,154)
function spanPoint(t,side,h){
 const dx=spanB[0]-spanA[0],dz=spanB[1]-spanA[1],len=Math.hypot(dx,dz)
 return V(spanA[0]+dx*t+dz*side/len,8+h,spanA[1]+dz*t-dx*side/len)
}
for(const s of [-1,1]){
 let prev
 for(let i=0;i<=52;i++){
  const t=i/52,h=49*4*t*(1-t),u=.34+t*.32
  const p=spanPoint(u,s*(10.42-1.6*Math.sin(pi*t)),h)
  if(prev){line(prev,p,1.15,red);line(prev.clone().add(V(0,.84,0)),p.clone().add(V(0,.84,0)),.11,lamp)}
  if(i%2===0&&i>0&&i<52)line(p,spanPoint(u,s*9.21,.2),.084,white)
  prev=p
 }
}
// Seafront blocks. Local +Z points towards the pavement.
{
const savedSeed=seed
const travertine=mat(0xe2cbae),ochre=mat(0xce9b74),clay=mat(0x964d31),pearl=mat(0xffefd7)
const localStone=[travertine,ochre,pearl]
limestone.userData.facades=localStone
const slats=tex(256,256,c=>{
 c.fillStyle='#77462a';c.fillRect(0,0,256,256)
 for(let j=0;j<20;j++){c.fillStyle=j%3?'#ac7550':'#b9895b';c.fillRect(j*13,0,10,256)}
})
const cedar=mat(0xffe6c6,{map:slats,bumpMap:slats,bumpScale:.043})
const vault=new T.TorusGeometry(1,.105,6,24,Math.PI)

const tile=mat(0xcbbda6,{map:sidewalkTex}),terracotta=mat(0xb96949),marine=mat(0x08515a)
function signboard(title,x,y,z,angle,w){
 const t=tex(768,128,c=>{
  c.fillStyle='#063833';c.fillRect(0,0,768,128)
  c.strokeStyle='#c09954';c.lineWidth=5;c.strokeRect(5,5,758,118)
  c.font='bold 72px Georgia';c.fillStyle='#ffe5a7';c.textAlign='center';c.fillText(title,384,89,720)
 })
 const plate=mesh(new T.PlaneGeometry(w,w/6),basic(0xffffff,{map:t}),x,y,z)
 plate.rotation.y=angle;plate.castShadow=false
}
function bed(a,b,n){
 box(limestone,a,.35,b,3,.74,2)
 box(hedge,a,.86,b,2.95,.58,1.94)
 for(let k=0;k<4;k++)crown(a+Math.sin(k*1.6),1,b+Math.cos(k*1.6)*.57,.23)
 for(let k=0;k<28;k++)put(petal,k%4?flower:lilac,a+2.7*(R()-.5),1.2+R()*.38,b+1.6*(R()-.5),.22,.19,.21)
 if(n%2===0){
  const h=7+R()*5
  put(trunk,bark,a,1,b,1,h,1)
  crown(a,h+1,b,1.13)
 }
}
function hotel(x,z,rot,i,name){
 const c=Math.cos(rot),s=Math.sin(rot),F=3+(i*7%5),H=4+3.3*F
 const kind=(i+Math.round(x/37)+16)%4
 const shell=[travertine,pearl,ochre,limestone][kind],trim=[marine,terracotta,velvet,brass][kind]
 function part(m,u,y,v,w,h,d){
  const o=box(m,x+u*c+v*s,y,z-u*s+v*c,w,h,d)
  o.rotation.y=rot;return o
 }
 part(tile,0,-.119,2,24,.18,22)
 if(name==='TWO ACES'){
  tower(x-4,z,7.77,4,limestone,true)
  box(tile,x-3,-.12,z+1,24,.18,24)
  for(const t of [-1,1]){
   const X=x-9+t*4.2,Z=z+7.7+t*3.1
   put(urn,white,X,.01,Z,1.3,1.4,1.3)
   crown(X,1.35,Z,.46)
   glow(X,1.76,Z,3,4,0xffb042,.84)
  }
  return
 }
 if(name==='MARINA'||name==='YACHT CLUB'){
  tower(x,z,8.45,5,shell,false)
  for(let h of [4,8,12,16,20]){
   pole(white,x,h,z,9.34,.42);pole(amber,x,h-.24,z,9.29,.073)
  }
  signboard(name,x+s*9.41,4.4,z+c*9.41,rot,9)
  for(let k=-2;k<=2;k++)part(trim,k*3.14,3.24,8.3-k*k*.59,3.09,.17,2.21).rotateX(.3)
  return
 }
 if(kind===2){
  for(let k=-2;k<=2;k++){
   const o=put(vault,shell,x+4*k*c+9*s,2.1,z-4*k*s+9*c,1.84,1.7,2)
   o.rotation.y=rot
  }
  for(const d of [-1,1])part(clay,0,H+1.54,d*4,22,.45,8.6).rotateX(.24*d)
  part(clay,0,H+2.56,0,22,.31,.52)
 }
 if(kind===1){
  for(let j of [-9,-3,3,9])part(cedar,j,H+2.37,0,.32,4.9,9)
  for(let j=-4;j<=4;j++)part(walnut,0,H+4.78,j,20,.21,.23)
 }
 if(kind===3){
  for(let k of [-8,8]){
   part(shell,k,H/2+1,8.52,2.2,H+2,2)
   for(let d of [-1,0,1])part(marine,k+d*.6,H/2+1.7,9.61,.38,H-.5-Math.abs(d)*1.8,.26)
  }
 }

 part(shell,0,H/2,0,21,H,14)
 part(bronzeGlass,0,2,7.03,20,3.98,.14)
 for(let k=-2;k<=2;k++){
  part(rooms,k*4,1.9,7.15,3.52,3.72,.1)
  part(brass,k*4,1.9,7.28,.074,3.72,.14)
  if(kind===2)continue
  part(trim,k*4,3.36,8.13,3.92,.17,2.06).rotateX(.3)
  part(trim,k*4,2.96,9.08,3.94,.29,.12)
 }
 for(let k=-10;k<=10;k+=4){
  part(shell,k,2,8,.52,4,2)
  part(amber,k,2.34,9.05,.14,1.22,.14)
 }
 for(let l=0;l<F;l++){
  const y=4+3.3*l
  part(kind===1?walnut:white,0,y,1,21.9,kind===1?.21:.35,16.9)
  if(kind===0||kind===3)part(amber,0,y-.18,9.43,21.86,.048,.075)
  if(kind===1){
   for(let j=-2;j<=2;j++)part(cedar,j*4+(l%2?1:-1),y+1.67,8.94,1.48,3.04,.22)
   part(aqua,0,y+.61,9.09,20.53,.92,.07)
  }
  if(kind===2)for(let k of [-8,0,8]){
   part(shell,k,y+1.67,8.61,.48,3.2,1.7)
   part(clay,k,y+3,9.42,.84,.22,.38)
  }
  part(l%3?bronzeGlass:rooms,0,y+1.61,7.1,20.1,2.83,.21)
  for(const side of [-1,1]){
   part(windows,10.54*side,y+1.65,0,.12,2.6,12.4)
   for(let j=-4;j<=4;j+=4)part(shell,10.63*side,y+1.6,j,.33,3,.7)
  }
  for(let k=-10;k<=10;k+=4){
   part(shell,k,y+1.65,7.34,.38,3.2,.73)
   part(iron,k,y+.62,9.19,.078,1.17,.078)
  }
  for(let t of [.45,.79,1.22])part(t>1?brass:iron,0,y+t,9.2,20.2,.065,.09)
  if(kind!==1)for(let k of [-7,7]){
   part(trim,k,y+.43,9.28,3,.48,.52)
   part(hedge,k,y+.78,9.28,3.06,.36,.61)
   if(l%2===0)for(let f=-2;f<=2;f++)part(f%2?flower:lilac,k+f*.57,y+.77+R()*.28,9.58,.48,.26+R()*.5,.34)
  }
 }
 part(shell,0,H,1,22.3,.51,17.4)
 part(brass,0,H+.31,1,22.32,.11,17.45)
 part(trim,0,H+1,-1,13,2,9)
 if(kind===0){
  part(shell,0,H/2+1,8.68,3.18,H-2,1.8)
  for(let j=-1;j<=1;j++)part(trim,j*.82,H/2+1.9,9.66,.59,H-4-Math.abs(j)*1.6,.33)
 }
 if(name)signboard(name,x+s*9.97,4.35,z+c*9.97,rot,9.45)
}
// Keep building edges clear of all the drivable junctions.
for(const [a,b,r,n,k,label] of [
 [1,-422,-1,10,0,'TWO ACES'],[-48,-420,1,10,1,'MARINA'],
 [-177,-463,1,8,2,'RIVIERA'],[-127,-463,-1,8,3,'CAFFÈ'],
 [-76,-453,0,2,4,'PALMS'],[-206,-453,0,5,5,'CLUB 21'],
 [-36,-681,0,14,6,'GRAND HOTEL'],[-329,-625,-1,3,7,'YACHT CLUB']
]){
 for(let j=0;j<n;j++){
  const x=a-(r?0:j*23),z=b-(r?j*23:0)
  if(locateRoad(x,z).dist<22)continue
  hotel(x,z,r*pi/2,j+k,j===0?label:null)
 }
}
for(const [a,b,w,d] of [[-98,-539,57,139],[-249,-548,103,141],[60,-539,105,338],[-187,-735,402,84]]){
 box(turf,a,-.36,b,w,.49,d)
 for(let i=0;i<32;i++){
  const x=a+(R()-.5)*w,z=b+(R()-.5)*d,h=7+R()*12
  if(locateRoad(x,z).dist<37)continue
  put(trunk,bark,x,0,z,1,h,1);crown(x,h,z,1.32)
 }
}
for(let id of [0,1,2,3,4,5]){
 const path=districtRoutes[id]
 for(let j=1;j<path.length;j+=2){
  const [x,z]=path[j],[u,w]=path[j-1],len=Math.hypot(x-u,z-w)
  for(let s of [-1,1]){
   const a=x+s*13.4*(z-w)/len,b=z-s*13.4*(x-u)/len
   if(locateRoad(a,b).dist<11||nearJ(a,b,15))continue
   bed(a,b,j%4===1?2:1)
  }
 }
}
// Floating finger docks along the western marina.
box(tile,-376,-.12,-588,14,.18,131)
for(let i=0;i<10;i++){const z=-643+12*i;box(walnut,-380,.56,z,1,.25,3);box(walnut,-379.5,.92,z,.14,.67,3);for(let t of [-1,1])box(iron,-380,.23,z+t,.87,.53,.13)}
for(let j=0;j<7;j++){bed(-363+j*2,-488+j*4,2);bed(-309+j*7,-503-j*2,2)}
box(walnut,-385,-.29,-588,6,.83,130)
for(let i=0;i<6;i++){
 const z=-641+i*21
 box(walnut,-402,-.4,z,32,.65,2.1)
 for(let j=0;j<5;j++){
  pole(iron,-387-j*7,.04,z,.23,2.3)
  pole(white,-387-j*7,1.22,z,.24,.21)
 }
}
// Terminal forecourt, warehouse sheds, crane trusses and stacked cargo.
box(stone,cx-72,-.34,cz,236,.51,218)
for(let s of [-1,1]){
 const X=cx-48,Z=cz+69*s
 for(let k=-1;k<=1;k+=2){
  line(V(X+9*k,0,Z-5),V(X,27,Z),.47,brass)
  line(V(X+9*k,0,Z+5),V(X,27,Z),.47,brass)
 }
 line(V(X,27,Z),V(X,36,Z),.37,iron)
 line(V(X-13,28,Z),V(X,36,Z),.12,iron)
 box(white,X+5,25,Z,4,4,4);box(windows,X+7.05,25.6,Z,.14,2,3.7)
 for(let j=0;j<12;j++)line(V(X-13+4*j,28,Z),V(X-9+4*j,31,Z),.14,brass)
 box(brass,X+11,31,Z,49,.31,.52)
 for(let i=0;i<5;i++){
  const a=cx-35+i*16,b=cz+s*43
  if(locateRoad(a,b).dist<16)continue
  for(let l=0;l<1+i%3;l++){
   box([marine,red,terracotta][(i+l)%3],a,1.6+l*3.2,b,14.4,3.2,4.1)
   for(let j=-6;j<=6;j++)box(iron,a+j,1.6+l*3.2,b-s*2.08,.12,3,.1)
  }
 }
}
for(let k=-1;k<=1;k++){
 const a=cx-62,b=cz+k*25
 box(marine,a,6,b,14,12,24)
 box(white,a,12,b,15,.53,24)
 for(let j=-1;j<=1;j++){
  box(iron,a+7.1,3.5,b+j*7,.3,7,6.1)
  box(rooms,a+7.1,9,b+j*7,.3,1.5,6.1)
 }
}
signboard('PORT  21',cx-54.75,11,cz,pi/2,10)
pole(white,cx-23,5,cz,2,10)
for(let j of [3,7])pole(red,cx-23,j,cz,2.05,1.4)
pole(iron,cx-23,10,cz,2.72,.47);pole(lamp,cx-23,11.1,cz,1.58,2)
pole(red,cx-23,12.34,cz,2.1,.52)
seed=savedSeed
}
const bloom41=new T.BufferGeometry(),leaf41=new T.BufferGeometry()
{
 const v=[],rgb=[]
 for(let j=0;j<5;j++){
  const a=j*pi*.4
  const f=(r,w,y)=>[Math.cos(a)*r-Math.sin(a)*w,y,Math.sin(a)*r+Math.cos(a)*w]
  for(let i=0;i<8;i++){
   const rim=t=>f(.59-.49*Math.cos(t),.4*Math.sin(t),.29-.32*Math.cos(t)+.1*Math.sin(t)**2)
   v.push(...f(.5,0,.11),...rim(i*pi/4),...rim((i+1)*pi/4));rgb.push(1,.51,.22,1,.97,.94,1,.92,.95)
  }
 }
 bloom41.setAttribute('position',new T.Float32BufferAttribute(v,3));bloom41.setAttribute('color',new T.Float32BufferAttribute(rgb,3));bloom41.computeVertexNormals()
 leaf41.setAttribute('position',new T.Float32BufferAttribute([0,0,0,-.45,.29,.43,0,.41,.42,0,0,0,0,.41,.42,.45,.29,.43,-.45,.29,.43,0,.07,1,0,.41,.42,0,.41,.42,0,.07,1,.45,.29,.43],3))
 leaf41.computeVertexNormals()
}
const greens41=[0x205d28,0x56923a,0x113e31].map(c=>mat(c,{side:T.DoubleSide,roughness:.43}))

// Distinct frontages along the existing mission route.
const wheel34=new T.Group(),pods34=[]
{
 const keep=seed,coral=mat(0xb5523c),indigo=mat(0x234369),mint=mat(0x4e9388),wine34=mat(0x791c34),cream=mat(0xffedc4)
 const sail=new T.BufferGeometry()
 sail.setAttribute('position',new T.Float32BufferAttribute([-.41,0,0,.41,0,0,.11,-.86,.13],3))
 sail.computeVertexNormals()
 const silk=[0xf9df9c,0xcc4740,0x126b83,0xffffef].map(color=>mat(color,{side:T.DoubleSide}))
 // Regatta flags on the inlet. The bottom of every sag stays clear of vehicles.
 for(const z of [-71,-96,-113,-274,-294]){
  for(const s of [-1,1]){
   pole(iron,s*7.58,3.98,z,.064,7.96);pole(brass,s*7.58,7.95,z,.124,.31)
   put(ball,lamp,s*7.58,8.24,z,.163,.163,.163)
  }
  let last
  for(let i=-8;i<=8;i++){
   const p=V(i*.947,6.12+1.68*(i/8)**2,z)
   if(last)line(last,p,.022,iron)
   if(Math.abs(i)<8){
    if(z> -200)put(sail,silk[(i+8)%4],p.x,p.y,p.z,1,1,1).rotation.z=i*.047
    else{pole(brass,p.x,p.y-.15,z,.035,.3);put(ball,i%2?lamp:amber,p.x,p.y-.49,z,.165,.236,.165)}
   }
   last=p
  }
 }
 // Sweep the deck edge around two circular corners. Identical floors share buffers.
 const stone43=mat(0xe4c89e,{roughness:.72}),lagoon43=mat(0x197e83,{roughness:.14,metalness:.4})
 const slabs43=new Map()
 function deck(x,y,z,d,w,r,h,m){
  const key=[d,w,r].join()
  if(!slabs43.has(key)){
   const a=w/2,s=new T.Shape()
   s.moveTo(d,-a);s.lineTo(r,-a);s.absarc(r,-a+r,r,-pi/2,-pi,true)
   s.lineTo(0,a-r);s.absarc(r,a-r,r,pi,pi/2,true);s.lineTo(d,a);s.closePath()
   const g=new T.ExtrudeGeometry(s,{depth:1,bevelEnabled:false,curveSegments:9})
   g.rotateX(-pi/2);slabs43.set(key,g)
  }
  put(slabs43.get(key),m,x,y,z,1,h,1)
 }
 function rail43(x,y,z,w,r){
  const a=w/2-r
  for(const s of [-1,1]){
   let p=V(x,y,z+s*a)
   for(let j=1;j<=12;j++){
    const t=j*pi/24,q=V(x+r-r*Math.cos(t),y,z+s*(a+r*Math.sin(t)))
    line(p,q,.045,brass)
    if(j%3===0)pole(iron,q.x,y-.49,q.z,.032,.98)
    p=q
   }
   line(p,V(x+r+2,y,p.z),.045,brass)
   pole(iron,x+r+2,y-.49,p.z,.032,.98)
  }
  box(brass,x,y,z,.082,.08,2*a)
  const n=Math.ceil(2*a/.85)
  for(let i=0;i<=n;i++)pole(iron,x,y-.5,z-a+i*2*a/n,.034,1)
 }
 const marina=-121
 for(let k=0;k<4;k++){
  const y=k*3.82,x=13.1+[0,0,1.15,3.55][k],w=17-[0,0,1,3][k]
  deck(x,y,marina,31-x,w,3.75,.32,white)
  deck(x+.04,y-.062,marina,30-x,w-.08,3.71,.064,k?amber:iron)
  if(k)rail43(x+.16,y+1.31,marina,w-.32,3.59)
  const f=x+2.35
  deck(f,y+.32,marina,30-f,w-1.6,2.7,3.5,windows)
  for(let j=-3;j<=3;j++)box(k?iron:brass,f-.025,y+2,marina+j*1.41,.108,3.52,.083)
  for(const s of [-1,1]){
   const b=marina+s*(w/2-2)
   pole(white,x+1.91,y+2,b,.225,3.57)
   if(k){put(urn,teal,x+1.24,y+.32,b-s*.99,.69,.74,.69);crown(x+1.24,y+1.23,b-s*.99,.32)}
   for(let j=0;j<6;j++){
    const t=j*pi/12
    pole(iron,f+2.7-2.72*Math.cos(t),y+2,marina+s*(w/2-3.5+2.72*Math.sin(t)),.05,3.56)
   }
  }
 }
 deck(17.5,15.28,marina,13,14,3,.36,white)
 pole(brass,19,17.04,-121,.052,3.2)
 box(teal,19,18.16,-120.18,.05,.79,1.6)
 lettering('Я Х Т – К Л У Б',13.02,3.77,-121,7.3,.87)
 // Receding cinema crown, stepped wings and a vertical lantern.
 for(let k=0;k<3;k++){
  const w=11.6-2.7*k,y=20+1.73*k
  box(velvet,22,y+.87,-203,12-k*1.6,1.74,w)
  box(brass,22,y+1.67,-203,12.24-k*1.6,.13,w+.28)
 }
 for(let i=-2;i<=2;i++){
  const h=7.51-1.33*Math.abs(i)
  box(iron,15.72,19.5+h/2,-203+i*.72,.86,h,.68)
  box(amber,15.27,19.53+h/2,-203+i*.72,.062,h-.39,.14)
 }
 // Grain and joints remain at architectural scale across the narrow piers.
 const gardenSeed45=seed
 const ashlar45=tex(512,512,c=>{
  c.fillStyle='#b49b81';c.fillRect(0,0,512,512)
  for(let j=0;j<6;j++){
   const h=512/6
   c.fillStyle='hsl(35 44% '+(76+R()*9)+'%)'
   c.fillRect(0,j*h+1,512,h-2)
   c.fillStyle='#fff4d8';c.fillRect(0,j*h+1,512,1)
  }
  for(let i=0;i<37000;i++){
   c.fillStyle=i%2?'#ffffff32':'#733b191f'
   c.fillRect(R()*512,R()*512,1+R()*4,R()*2)
  }
 })
 const cut45=mat(0xffefd7,{map:ashlar45,bumpMap:ashlar45,bumpScale:.014,roughness:.72})
 // Travertine surrounds and flowering vines on the gallery's sea frontage.
 const leaf44=mat(0x234a26),flowers44=[0xb90859,0xff4783,0xda1572].map(c=>mat(c,{side:T.DoubleSide,vertexColors:true}))
 const keep44=seed
 for(let j=0;j<=6;j++){
  const z=-269.5+j*19/6
  for(const k of [0,4]){
   const x=15.48
   box(cut45,x+.14,1.93+k,z,.52,3.54,.41)
   for(const [h,w] of [[.42,.59],[.64,.49],[1.94,.56],[2.06,.63],[3.58,.51]])
    box(ivory41,x,h+k,z,w,.113,w)
   if(j===6)continue
   const t=z+19/12
   put(reveal41,stone43,15.46,k+1.97,t,1.53,1.55,1.46).rotation.y=-pi/2
   box(stone43,15.38,3.49+k,t,.41,.38,.28)
   if(k)for(let q=-1;q<=1;q++)put(ironwork41,iron,14.68,4.52,t+q*.96,.82,.96,.96).rotation.y=-pi/2
  }
  if(j===3||j===5)continue
  for(const h of (j%2?[8.23]:[4.18,8.28])){
   for(let b=0;b<9;b++){
    const len=2+Math.floor(R()*8),start=z+(R()-.5)*2.65
    for(let i=0;i<len;i++){
     const y=h-.161*i,x=14.43+.16*Math.cos(b+i*.55),u=start+.185*Math.sin(i*.74+b),r=.212-.011*i
     put(ball,leaf44,x,y,u,r,.174,r*1.41)
     for(let l=0;l<5;l++)put(leaf41,greens41[(i+l)%3],x-r*.45,y,u,.134,.15,.224).rotation.set(l*.62,-1.7,-i*.73)
     for(let q=0;q<5;q++)put(bloom41,flowers44[(q+b)%3],x-r*.91,y+R()*.23,u+(R()-.5)*r*2,.081,.075,.088).rotation.set(q,0,1.52+.32*q)
    }
   }
  }
 }
 seed=keep44

 const clay45=mat(0xb55c36,{roughness:.81,bumpMap:ashlar45,bumpScale:.004})
 const cove45=new T.Shape()
 cove45.moveTo(-1.59,1.8);cove45.lineTo(1.59,1.8);cove45.lineTo(1.59,0)
 cove45.lineTo(1.48,0);cove45.absarc(0,0,1.48,0,pi,false);cove45.lineTo(-1.59,0);cove45.closePath()
 const surround45=new T.ExtrudeGeometry(cove45,{depth:.47,bevelEnabled:false,curveSegments:24})
 const canopy45=mat(0x074b39,{roughness:.81})
 for(let i=0;i<6;i++){
  const z=-269.5+(i+.5)*19/6
  for(const k of [0,4]){
   put(surround45,clay45,15.89,k+1.97,z,1,1,1).rotation.y=-pi/2
   for(let j=-2;j<=2;j++){
    const a=pi*.137*j
    box(stone43,15.44,k+1.97+1.532*Math.cos(a),z+1.532*Math.sin(a),.31,.21,.057).rotation.x=a
   }
   for(let j=-1;j<=1;j++){
    const a=j*.87
    line(V(15.96,k+1.96,z),V(15.96,k+1.96+1.41*Math.cos(a),z+1.41*Math.sin(a)),.026,iron)
   }
   box(iron,15.95,k+1.96,z,.078,.073,2.88)
   if(k){
    box(rooms,16.33,5.91,z,.045,2.88,2.85)
    box(pane42,16.14,5.91,z,.018,2.95,2.91)
   }
  }
  if(i===2||i===3)continue
  for(const s of [-1,1]){
   pole(brass,16.76,2.94,z+s*.91,.023,.82)
   put(ball,lamp,16.76,2.53,z+s*.91,.094,.15,.094)
  }
  contact(15.49,.18,z,3.8,4.4)
 }
 box(canopy45,14.61,3.47,-260,2.44,.115,8.66).rotation.z=.22
 box(canopy45,13.43,3.08,-260,.083,.32,8.66)
 box(brass,13.38,2.93,-260,.056,.031,8.66)
 for(const z of [-264.2,-255.8])line(V(13.45,3.23,z),V(15.5,4.14,z),.019,brass)
 // Terraces and pavement.
 const marble45=mat(0xf8e3bc,{map:ashlar45,roughness:.33})
 for(const [x,z] of [[12.65,-251.9],[12.35,-266.7],[12.62,-257.51],[12.32,-307.52],[12.37,-312.32]]){
  contact(x,.178,z,3.29,3.5)
  pole(iron,x,.55,z,.064,.78);pole(iron,x,.21,z,.349,.067)
  pole(brass,x,.95,z,.645,.069);pole(marble45,x,.995,z,.654,.059)
  pole(walnut,x,1.92,z,.033,3.45)
  put(parasol,linen,x,3.33,z, .895,1,.895)
  for(let j=0;j<12;j++){
   const a=j*pi/6,b=x+1.503*Math.sin(a),d=z+1.503*Math.cos(a)
   line(V(x,3.65,z),V(b,2.97,d),.014,walnut)
   box(linen,x+1.455*Math.sin(a+pi/12),2.93,z+1.455*Math.cos(a+pi/12),.78,.143,.025).rotation.y=a+pi/12
  }
  for(const s of [-1,1]){
   chair40(x,.176,z+s*.994,s>0?0:pi,leather40[0],.72)
   pole(white,x,1.041,z+s*.397,.153,.026)
   pole(white,x,1.112,z+s*.398,.079,.128)
   pole(walnut,x,1.178,z+s*.398,.072,.005)
  }
  pole(brass,x-.29,1.146,z,.073,.245);put(ball,amber,x-.29,1.31,z,.069,.086,.069)
 }
 for(const z of [-249.5,-254.3,-269.1,-306.1,-314.2]){
  const x=11.37
  put(urn,marble45,x,.178,z,.98,.79,.98)
  contact(x,.179,z,2.4,2.4)
  pole(walnut,x,1.06,z,.053,.59)
  put(ball,hedge,x,1.55,z,.49,.5,.49)
  for(let j=0;j<260;j++){
   const y=1-j/130,r=Math.sqrt(1-y*y),a=j*2.4
   const u=x+.47*Math.sin(a)*r,v=z+.47*Math.cos(a)*r
   put(leaf41,greens41[j%3],u,1.55+y*.47,v,.093,.041,.057).rotation.set(-y,a,0)
   if(j%4===0)put(bloom41,hues37[7],u,.975,v,.084,.093,.083).rotation.z=1.28
  }
 }
 // Corner loggia. A solid return above the arches closes the exposed end wall.
 const buff45=mat(0xe4be91,{roughness:.7})
 for(const k of [0,4]){
  const z=-250.31
  for(let j=0;j<3;j++){
   const x=17.04+j*3.18
   put(surround45,clay45,x,k+1.97,z,1,1,1)
   put(reveal41,buff45,x,k+1.97,z+.53,1.51,1.54,1.54)
   box(cut45,x-1.59,k+1.93,z+.26,.38,3.54,.56)
   box(iron,x,1.95+k,z+.014,3.05,.072,.076)
   for(let q=-1;q<=1;q++){
    const a=q*.82
    line(V(x,k+1.95,z+.016),V(x+1.45*Math.sin(a),k+1.95+1.4*Math.cos(a),z+.016),.021,iron)
   }
   for(const y of [.5,1.92,2.1])box(buff45,x-1.59,k+y,z+.34,.54,.106,.64)
  }
  box(buff45,20.05,k+3.78,z+.35,9.85,.29,.85)
  box(brass,20.05,k+3.64,z+.81,9.86,.056,.067)
 }
 for(let i=0;i<5;i++){
  const z=-251.56-i*3.24
  if(i===2)continue
  for(const s of [-1,1]){
   const u=z+s*1.12
   box(brass,15.36,2.04,u,.46,.106,.08);pole(brass,15.14,2.04,u,.043,.65)
   put(ball,lamp,15.11,2.34,u,.092,.166,.092)
   glow(14.98,2.34,u,1.21,1.9,0xffbc66,.42)
  }
 }
 // Layered planters and trailing bougainvillea, grouped around the two entrances.
 for(const z of [-253.1,-266.7,-271.26,-303.76,-314.4]){
  const x=z<-300?13.16:14.42
  for(let j=0;j<11;j++){
   const u=z+Math.sin(j*6.81)*1.58
   const h=7.95+.49*Math.cos(j*2.71)
   const len=2+Math.floor(R()*9)
   for(let q=0;q<len;q++){
    const a=j*1.7+q*.5,b=x+.21*Math.sin(a),y=h-q*.168,w=u+.16*Math.cos(a)
    for(let i=0;i<4;i++){
     const az=a+i*1.6
     put(leaf41,greens41[i%3],b,y,w,.177,.14,.26).rotation.set(.42,az,a)
     put(bloom41,flowers44[(j+i)%3],b-.16+.08*Math.sin(az),y+.08*Math.sin(az),w+.18*Math.cos(az),.083,.076,.086).rotation.set(az,0,1.3+.32*i)
    }
   }
  }
 }
 for(const z of [-244.47,-233.5,-278.18,-288.5]){
  const x=11.46
  for(let j=0;j<4;j++){
   const w=z+(j-1.5)*.81
   clump31(x,1.04,w,.36+.17*R())
   for(let i=0;i<12;i++){
    const a=i*2.4,y=1.36+.2*Math.sin(i*1.29)
    put(bloom41,hues37[z<-260?7:4],11.13+.14*Math.cos(a),y,w+.41*Math.sin(a),.111,.087,.11).rotation.z=1.16
    put(leaf41,greens41[i%3],11.15,y-.146,w+.44*Math.sin(a),.18,.19,.26).rotation.set(a,-1.7,.6)
   }
  }
  contact(11.04,.179,z,2.26,6.52)
 }
 for(const z of [-290.63,-310.25]){
  const x=z<-300?10.94:11.2
  pole(cut45,x,.37,z,.69,.38)
  pole(brass,x,.575,z,.704,.058)
  planted(x,z,5.25+R()*2.9)
  contact(x,.179,z,3.72,3.68)
 }
 // Additional sheltered arcade under the port tower.
 for(let j=0;j<4;j++){
  const z=-304-j*3.82
  const x=12.69
  box(canopy45,x,3.07,z,2.58,.133,3.78).rotation.z=.182
  box(teal,x-1.26,2.71,z,.101,.34,3.74)
  box(brass,x-1.32,2.56,z,.045,.045,3.76)
  for(const t of [-1,1]){
   const u=z+t*.79
   pole(brass,x,2.61,u,.019,.78)
   put(ball,amber,x,2.24,u,.119,.162,.119)
   glow(x,2.24,u,1.3,1.5,0xffad48,.43)
  }
 }

 seed=gardenSeed45

 // Vaults bridge the gallery roof. Copper ribs follow each skylight.
 const vault=new T.CylinderGeometry(1,1,1,28,1,false,0,pi).rotateZ(pi/2)
 const rim43=new T.TorusGeometry(1,.026,6,24,pi).rotateY(-pi/2)
 for(let j=-1;j<=1;j++){
  const z=-260+j*6.16
  put(vault,bronzeGlass,24.7,8.29,z,17.2,2.24,2.97)
  for(let k=0;k<8;k++)put(rim43,brushed,16.05+2.43*k,8.29,z,1,2.26,3)
 }
 // Private forecourts share only the public setback.
 function garden(z,w,modern){
  const m=modern?iron:stone43
  box(turf,21,.03,z,20,.24,w)
  for(const s of [-1,1]){
   const edge=z+s*w/2
   box(m,21,.81,edge,20,1.58,.26)
   box(m,11.31,.45,z+s*(w/4+.86),.56,.82,w/2-1.72)
   box(hedge,11.53,.92,z+s*(w/4+.86),.66,.35,w/2-1.71)
   for(let j=0;j<5;j++)posy(11.54,1.12,z+s*(2.33+j*(w/2-3)/4),.54)
   box(m,11.25,1.06,z+s*1.63,.65,2.1,.62)
   box(lamp,11.25,2.16,z+s*1.63,.46,.18,.46)
   box(iron,11.25,2.29,z+s*1.63,.59,.09,.59)
   const h=s>0?5.36:7.17,b=edge-s*1.61
   pole(walnut,15.7,h/2,b,.145,h);crown(15.7,h,b,.92)
   for(let j=0;j<4;j++)crown(14.1+j*.74,.59,b+s*Math.sin(j),.25)
  }
  for(let j=0;j<9;j++)box(white,11.44+j*.96,.174,z,.89,.096,2.66)
 }
 function hip43(x,y,z,d,w,h){
  const a=d/2,b=w/2,c=Math.max(.15,b-a),v=[]
  for(const s of [-1,1]){
   v.push(s*a,0,-b,s*a,0,b,0,h,c,s*a,0,-b,0,h,c,0,h,-c,-a,0,s*b,a,0,s*b,0,h,s*c)
   for(const q of [-1,1])line(V(x+s*a,y,z+q*b),V(x,y+h,z+q*c),.089,coral)
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals()
  const tile=terracotta.clone();tile.side=T.DoubleSide
  put(g,tile,x,y,z,1,1,1)
  box(cream,x,y-.12,z,d,.24,w)
  pole(coral,x,y+h,z,.13,2*c).rotation.x=pi/2
 }
 garden(-239,18,false)
 box(cream,25,4,-239,11,8,16)
 hip43(24,8,-239,14.4,17.2,2.63)
 box(sand,24.5,8.48,-234.5,5.57,4.4,5.38)
 hip43(24.5,10.7,-234.5,6.42,6.36,1.8)
 for(let i=-1;i<=1;i++)box(iron,21.64,9.79,-234.5+i*1.41,.16,1.36,.81)
 box(cream,18,4.08,-239,3.8,.29,16.3)
 for(let i=-2;i<=2;i++){
  const z=-239+i*3.13
  for(const k of [0,1]){
   const y=k*3.92
   box(k?windows:i?rooms:walnut,19.41,y+1.93,z,.21,3.28,2.53)
   box(iron,19.24,y+1.95,z,.086,3.26,.092)
   put(archTrim,stone43,16.77,y+2.35,z,.88,.94,.88).rotation.y=-pi/2
   if(i<2)pole(cream,16.77,y+1.21,z+1.565,.196,2.42)
   if(Math.abs(i)===2)pole(cream,16.77,y+1.21,z+Math.sign(i)*1.565,.24,2.42)
   if(k){box(cream,16.75,4.52,z,.35,.72,3.13);posy(16.48,4.97,z,.63)}
  }
 }
 for(const s of [-1,1]){
  const z=-239+s*4.04
  pole(white,13.98,.37,z,1.36,.53);pole(lagoon43,13.98,.65,z,1.24,.06)
  pole(stone43,13.98,.98,z,.13,.69);pole(cream,13.98,1.32,z,.61,.12)
  put(ball,brass,13.98,1.54,z,.19,.19,.19)
 }
 garden(-283,20,true)
 box(iron,25,2.19,-283,11,4.24,17.9)
 box(woodgrain,20,2.17,-283,1.34,4.18,4.07)
 box(brass,19.27,1.68,-282.45,.09,1.45,.074)
 for(const s of [-1,1]){
  const z=-283+5.38*s
  box(bronzeGlass,19.35,2.19,z,.37,3.94,6.31)
  for(let i=-2;i<=2;i++)box(iron,19.11,2.15,z+i*1.27,.1,3.88,.072)
  box(woodgrain,17,2.18,z+s*2.7,.58,4.12,.66)
 }
 box(white,22.69,4.24,-283,15.87,.39,18.79)
 box(amber,14.73,4.15,-283,.05,.058,18.45)
 box(windows,24,6.24,-285,12,3.62,13.92)
 for(let j=-6;j<=6;j++)box(iron,17.94,6.22,-285+j*1.09,.128,3.57,.063)
 box(white,23.22,8.12,-285,14.48,.33,14.68)
 for(let j=0;j<14;j++)box(woodgrain,16.16,6.26,-291.63+j*.274,.56,3.6,.108).rotation.y=.38
 box(glass,14.96,4.98,-283,.07,1.08,18.44)
 box(iron,14.94,5.53,-283,.09,.079,18.48)
 for(let j=0;j<9;j++)box(woodgrain,19,7.36,-277.75+j*.53,6.6,.22,.186)
 for(const x of [16,21.98])box(woodgrain,x,5.89,-273.58,.22,2.97,.22)
 box(white,15,.2,-287.61,5.4,.22,5.66)
 box(lagoon43,15,.324,-287.61,5.02,.04,5.28)
 for(let i=0;i<5;i++){
  const z=-279+i*.84
  pole(walnut,14.28,1.47,z,.12,2.7)
  put(ball,hedge,14.28,2.84,z,.47,1.78,.44)
 }

 // Clock on the corner, with dials visible in both directions.
 const dial=basic(0xffffff,{map:tex(256,256,c=>{
  c.fillStyle='#ffebba';c.fillRect(0,0,256,256);c.translate(128,128);c.fillStyle='#173237'
  for(let i=0;i<60;i++){c.fillRect(-2,-119,i%5?2:6,i%5?8:21);c.rotate(pi/30)}
  c.rotate(-1.06);c.fillRect(-6,-67,12,76);c.rotate(2.12);c.fillRect(-4,-95,8,105)
 })})
 box(coral,14.73,9.3,-177.7,4.52,18.6,4.5)
 for(let s of [-1,1])for(let b of [-1,1])box(sand,14.73+s*2.21,9.5,-177.7+b*2.22,.29,19,.29)
 for(const y of [.48,4.54,12,13.18,17.92,18.58]){
  box(cream,14.73,y,-177.7,5.2,.27,5.2);box(amber,14.73,y-.17,-177.7,5.1,.07,5.1)
 }
 for(const a of [-pi/2,0,pi]){
  const X=14.73+Math.sin(a)*2.34,Z=-177.7+Math.cos(a)*2.34
  mesh(new T.CircleGeometry(1.63,40),dial,X,15.54,Z).rotation.y=a
  mesh(new T.TorusGeometry(1.65,.115,7,36),brass,X,15.54,Z).rotation.y=a
 }
 put(new T.ConeGeometry(3.98,5.8,4),teal,14.73,21.56,-177.7,1,1,1).rotation.y=pi/4
 pole(gold,14.73,24.76,-177.7,.064,1.2);put(ball,gold,14.73,25.39,-177.7,.27,.27,.27)
 // Projecting illuminated cinema blade and marquee.
 box(wine34,12.61,9.16,-199.35,2.26,10,.4)
 for(const x of [11.46,13.76])box(amber,x,9.16,-199.35,.088,10.05,.51)
 const neon=basic(0xffffff,{map:tex(128,640,c=>{
  c.fillStyle='#70132c';c.fillRect(0,0,128,640);c.fillStyle='#ffdf8a';c.font='bold 92px Georgia';c.textAlign='center'
  ;[...'ACES'].forEach((v,i)=>c.fillText(v,64,116+144*i))
 })})
 for(const s of [-1,1])mesh(new T.PlaneGeometry(2.1,9.87),neon,12.61,9.16,-199.35+s*.21).rotation.y=s<0?pi:0
 for(let j=0;j<3;j++)box(j===1?amber:wine34,13.6,3.76+j*.21,-203,5.51,.21,12.5)
 for(let i=-14;i<=14;i++)put(ball,lamp,10.81,3.67,-203+i*.42,.067,.067,.067)
 lettering('P O K E R   2 1',10.76,4.07,-203,8.78,.74,'#731632')
 // Ferris wheel beyond the seawall. Cars remain vertical as the rim rotates.
 const X=-39,Z=-239
 box(woodgrain,-33,.39,Z,18,.48,10)
 for(let x=-25;x>=-41;x-=3)for(const s of [-1,1])pole(iron,x,-.74,Z+4.64*s,.26,3)
 for(const s of [-1,1])for(const q of [-1,1])line(V(X+q*7,.46,Z+s*3.48),V(X,14,Z+s*1.28),.268,white)
 scene.add(wheel34);wheel34.position.set(X,14,Z)
 for(const s of [-1,1]){
  mesh(new T.TorusGeometry(11,.167,6,80),white,0,0,s*.99,1,1,1,wheel34)
  mesh(new T.TorusGeometry(10.47,.077,6,80),amber,0,0,s*.99,1,1,1,wheel34)
 }
 mesh(cyl,brass,0,0,0,1.22,3.45,1.22,wheel34).rotation.x=pi/2
 for(let i=0;i<16;i++){
  const a=i*pi/8
  if(i<8)mesh(cube,cream,0,0,0,.081,22,.12,wheel34).rotation.z=a
  const pod=new T.Group();pods34.push(pod);wheel34.add(pod)
  pod.position.set(-11*Math.sin(a),11*Math.cos(a),0)
  mesh(cube,glass,0,-.8,0,1.65,1.37,1.59,pod)
  for(const y of [-.11,-1.47])mesh(cube,[coral,mint,indigo,cream][i%4],0,y,0,1.86,.31,1.87,pod)
  mesh(cube,amber,0,-.3,0,1.73,.074,1.75,pod)
 }
 // PORT34
 // A copper-roofed harbour corner with a glazed rotunda.
 const Xp=14.85,Zp=-298.4
 const portGlass45=bronzeGlass.clone();portGlass45.roughness=.39;portGlass45.metalness=.22
 const drum=new T.CylinderGeometry(1,1,1,48)
 for(let j=0;j<6;j++){
  const y=j*4
  put(drum,j%3?portGlass45:rooms,Xp,y+2,Zp,3.54,4,3.54)
  for(const [dy,m,r,h] of [[.06,cream,3.89,.3],[3.77,brass,3.84,.12],[3.65,amber,3.79,.084]])
   put(drum,m,Xp,y+dy,Zp,r,h,r)
 }
 // A portico wrapping the rotunda, with a continuous copper fascia.
 for(const [h,r,m] of [[.33,3.98,cut45],[3.58,4.27,brass],[3.76,4.33,teal],[3.93,4.3,brass]])
  put(drum,m,Xp,h,Zp,r,.16,r)
 for(let j=-5;j<=1;j++){
  const a=j*pi/8,x=Xp+3.99*Math.sin(a),z=Zp+3.99*Math.cos(a)
  pole(cut45,x,1.96,z,.158,3.42)
  for(const y of [.52,3.39])pole(brass,x,y,z,.211,.12)
  const b=a+pi/16
  pole(brass,Xp+3.93*Math.sin(b),3.29,Zp+3.93*Math.cos(b),.02,.52)
  put(ball,amber,Xp+3.93*Math.sin(b),2.95,Zp+3.93*Math.cos(b),.16,.19,.16)
 }
 for(const z of [-304.15,-316.3]){
  planted(11.02,z,6.54)
  pole(cut45,11.02,.39,z,.82,.46)
  for(let k=0;k<8;k++)posy(11.02+.55*Math.sin(k*.785),.76,z+.55*Math.cos(k*.785),.269)
 }

 for(let j=-13;j<=6;j++){
  const a=j*pi/16
  pole(teal,Xp+3.54*Math.sin(a),12,Zp+3.54*Math.cos(a),.106,24)
 }
 put(new T.SphereGeometry(1,32,12,0,2*pi,0,pi/2),teal,Xp,24,Zp,3.96,4.67,3.96)
 for(let j=0;j<8;j++){
  const a=j*pi/4
  let prev
  for(let n=0;n<=8;n++){
   const t=n*pi/16,p=V(Xp+3.99*Math.cos(t)*Math.sin(a),24+4.71*Math.sin(t),Zp+3.99*Math.cos(t)*Math.cos(a))
   if(prev)line(prev,p,.043,brass)
   prev=p
  }
 }
 pole(brass,Xp,29.52,Zp,.072,2.1);put(ball,amber,Xp,30.64,Zp,.22,.22,.22)
 lettering('PORT  21',Xp,4.43,Zp+3.97,5.51,.91).rotation.y=0
 seed=keep
}

// Seaside park, west of the existing protected cycleway.
const boards35=[]

{
 const save=seed
 const track=mat(0xffffff,{map:tex(256,1024,c=>{
  c.fillStyle='#b15c4b';c.fillRect(0,0,256,1024)
  for(let i=0;i<32000;i++){c.fillStyle=i%2?'#ffffff19':'#23070624';c.fillRect(R()*256,R()*1024,1.3,1.3)}
  c.fillStyle='#fff7de'
  for(const u of [6,126,246])c.fillRect(u,0,4,1024)
  for(const s of [-1,1]){
   c.save();c.translate(128+s*61,512);if(s<0)c.rotate(pi)
   c.strokeStyle='#ffefd5';c.lineWidth=7;c.lineCap='round'
   c.beginPath();c.arc(12,-54,9,0,pi*2);c.fill()
   for(const p of [[-25,-18,-11,-36,8,-33,17,-15,32,-21],[7,-31,-6,0,-34,3],[-6,0,14,9,26,34],[-22,116,0,90,22,116]]){
    c.beginPath();for(let i=0;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.stroke()
   }
   c.restore()
  }
 })})
 const plain37=track.clone()
 plain37.map=tex(256,1024,c=>{
  for(let j=0;j<4;j++)c.drawImage(track.map.image,0,j%2?768:0,256,256,0,256*j,256,256)
 })
 const courts37=[false,true,false].map((wood,idx)=>{
  const map=tex(1536,576,c=>{
   const w=wood?384:192,h=wood?32:96
   c.fillStyle=wood?'#463126':'#968570';c.fillRect(0,0,1536,576)
   for(let j=0;j<576/h;j++)for(let i=-1;i<1536/w;i++){
    const x=i*w+j%2*w/2,y=j*h
    c.save();c.translate(x,y)
    c.fillStyle=wood?'hsl(26 39% '+(51+R()*14)+'%)':'hsl('+(idx?30:39)+' 24% '+(72+R()*14)+'%)'
    c.fillRect(1,1,w-2,h-2)
    c.fillStyle='#fffae888';c.fillRect(1,1,w-2,1);c.fillRect(1,1,1,h-2)
    c.fillStyle='#55332155';c.fillRect(1,h-2,w-2,1)
    c.beginPath();c.rect(1,1,w-2,h-2);c.clip()
    for(let n=0;n<(wood?47:15);n++){
     const a=R()*h,b=R()*w
     c.strokeStyle=n%2?'#6435131a':'#ffeecc29';c.lineWidth=wood?.86:1+R()*3
     c.beginPath();c.moveTo(0,a)
     c.bezierCurveTo(b,a-4,b+30,a+5,w,a+(R()-.5)*(wood?5:70));c.stroke()
    }
    if(wood)for(const u of [7,w-7])for(const v of [7,h-7]){c.fillStyle='#4b3928';c.fillRect(u,v,2,2)}
    c.restore()
   }
   for(let i=0;i<105000;i++){
    c.fillStyle=i%2?'#ffffff30':'#482b1925';c.fillRect(R()*1536,R()*576,wood?5:1+R()*2,1)
   }
   for(const x of [88,608,1275]){
    c.fillStyle=idx===2?'#5c7975':'#785139';c.fillRect(x,0,4,576);c.fillRect(x+12,0,2,576)
   }
  })
  return mat(0xffffff,{map,bumpMap:map,bumpScale:.026,roughness:wood?.61:.85})
 })
 box(stone,-18,-.67,-150,12.4,1.59,340)
 for(let z=18;z>=-318;z-=4){
  box(courts37[z>-32||z< -128&&z>-164||z< -244&&z>-268?1:z< -88&&z>-200?2:0],-18.48,.15,z,11.02,.049,3.988)
  box((z+22)%24?plain37:track,-12.73,.182,z,2.77,.028,4)
  box(white,-14.23,.174,z,.18,.033,4)
 }

 for(const z of [-320,20]){
  box(white,-18,.72,z,12,.14,.24)
  for(let i=0;i<=12;i++)pole(white,-12-i,.588,z,.084,.89)
 }
 for(let z=14;z>-318;z-=16){
  walls.push([-23.48,z,.14,.14])
 }
 for(const z of parkSeats35){
  for(const s of [-1,1]){
   walls.push([-19.42,z+s*1.83,.5,.5])
  }
 }
 for(const z of [-13,-72,-102,-144,-178,-208,-270,-300]){
  for(const b of [z-2.2,z+2.2]){
   pole(white,-19.37,.41,b,1.04,.45)
   put(trunk,bark,-19.37,.58,b,1,6.1,1)
   crown(-19.37,6.68,b,.87);clump31(-19.37,.64,b,.93)
   walls.push([-19.37,b,1,1])
  }
  box(teal,-19.37,.35,z,1.47,.36,3.12)
  for(let j=-2;j<=2;j++)posy(-19.37,.63,z+j*.56,.54)
  walls.push([-19.37,z,.71,1.4])
 }
 // Pull-up rig and free weights.
 const rubber35=mat(0x244047,{map:cloth,roughness:.97}),orange=mat(0xf6952b)
 for(let j=-3;j<=3;j++)for(let k=-6;k<=6;k++)
  box((j+k)%4?rubber35:teal,-19+j,.197,-43+k,.988,.044,.988)
 for(let j=0;j<3;j++){
  const z=-40-j*2
  for(const x of [-20.25,-18.34]){
   pole(iron,x,1.705,z,.081,2.97)
   for(const y of [.34,2.76,3.16])pole(orange,x,y,z,.101,.12)
  }
  line(V(-20.25,2.86,z),V(-18.34,2.86,z),.032,brass)
 }
 for(const x of [-20.25,-18.34]){
  line(V(x,2.99,-40),V(x,2.99,-44),.06,iron)
  for(let i=0;i<=9;i++)line(V(x,2.99,-40-i*.44),V(-19.29,2.99,-40-i*.44),.027,iron)
 }
 for(const z of [-46.7,-47.34]){
  for(const x of [-20.5,-18.62])pole(iron,x,.85,z,.056,1.26)
  line(V(-20.6,1.49,z),V(-18.5,1.49,z),.044,orange)
 }
 walls.push([-19.32,-42,1.09,2.22],[-19.56,-47,1.13,.48],[-17,-45,.5,.51])
 for(const z of [-38.2,-48.52])pole(iron,-21.59,1.65,z,.063,2.96)
 lettering('TWO ACES   •   WORKOUT',-21.51,2.67,-43.36,9.98,1.03).rotation.y=pi/2
 // Citrus stand and paddleboard racks keep the central walk unobstructed.
 const citrus=mat(0xffa523),watermelon=mat(0xd7594d),lemon=mat(0xffd96d)
 for(const z of [-5,-136,-231]){
  const X=-19.41
  box(emerald,X,.774,z,1.56,1.19,3.54)
  box(woodgrain,X,1.38,z,1.76,.116,3.77)
  for(const s of [-1,1]){
   pole(brass,X,1.86,z+s*1.63,.045,2.4)
   put(cyl,iron,X+.77,.487,z+s*1.17,.302,.11,.302).rotation.z=pi/2
   put(cyl,brass,X+.85,.487,z+s*1.17,.17,.08,.17).rotation.z=pi/2
   for(let j=0;j<4;j++)for(let d=0;d<3;d++)put(ball,s>0?citrus:lemon,X+.42-j*.195,1.538,z+s*(.89+d*.2),.102,.1,.102)
  }
  for(let j=-6;j<=6;j++){
   const m=j%2?white:citrus
   box(m,X,3.04,z+j*.309,2.49,.12,.311).rotation.z=-.106
   box(m,X+1.23,2.83,z+j*.309,.08,.24,.31)
  }
  for(let i=-1;i<=1;i++){
   pole(white,X,1.62,z+.41*i,.146,.37)
   pole(i===0?lemon:watermelon,X,1.82,z+.41*i,.156,.06)
   pole(teal,X,1.954,z+.41*i,.018,.235)
  }
  lettering('Л И М О Н А Д',X+.83,.946,z,3.18,.52).rotation.y=pi/2
  walls.push([X,z,1,1.82])
 }
 for(const z of [-64,-164,-260]){
  for(const s of [-1,1])box(woodgrain,-19.7,1.39,z+s*2.35,.14,2.48,.15)
  for(const y of [.37,1.96])box(woodgrain,-19.72,y,z,.19,.16,5.2)
  for(let j=-2;j<=2;j++){
   const b=z+j*.89
   put(ball,[lemon,teal,white,watermelon,brass][j+2],-19.46,1.74,b,.111,1.56,.401).rotation.z=.081
   put(ball,emerald,-19.36,1.57,b,.045,.822,.34).rotation.z=.081
   put(ball,white,-19.405,2.61,b,.054,.46,.042).rotation.z=.081
  }
  box(woodgrain,-19.13,.53,z,.13,.134,5.2)
  walls.push([-19.45,z,.49,2.55])
 }

 // Shaded chess terrace. Board coordinates are shared with the animation.
 for(const z of [-31,-114,-199]){
  const x=-19.41
  for(const s of [-1,1]){
   pole(woodgrain,x,.434,z+s*.941,.318,.524)
   pole(emerald,x,.695,z+s*.941,.368,.096)
  }
  pole(iron,x,.58,z,.187,.81);box(woodgrain,x,.975,z,1.36,.129,1.32)
  walls.push([x,z,.71,1.31])
  const square=(i,j)=>[x+(i-3.5)*.136,1.06,z+(j-3.5)*.136]
  const movers=[]
  for(let i=0;i<8;i++)for(let j=0;j<8;j++){
   const [u,y,v]=square(i,j)
   box((i+j)%2?teal:white,u,y-.01,v,.136,.021,.136)
   if(j>1&&j<6)continue
   const m=j<2?white:iron,pawn=j===1||j===6
   if(pawn&&(i===4||i===3)){
    const o=new T.Group();scene.add(o);o.position.set(u,y,v)
    mesh(cyl,m,0,.05,0,.033,.1,.033,o);mesh(ball,m,0,.119,0,.043,.043,.043,o)
    movers.push({o,v,sign:j===1?1:-1,order:(i===4?0:2)+(j===6?1:0)})
   }else{
    const h=pawn?.091:[.123,.143,.152,.189,.205,.152,.143,.123][i]
    pole(m,u,y+.014,v,.052,.026);pole(m,u,y+h*.51,v,.029,h)
    if(i===0&&!pawn||i===7&&!pawn)box(m,u,y+h,v,.091,.045,.091)
    else put(ball,m,u,y+h,v,.043,.044,.043)
   }
  }
  boards35.push({z,movers})
  pole(woodgrain,x-1.36,1.57,z,.058,2.81)
  line(V(x-1.36,2.98,z),V(x,2.98,z),.048,woodgrain)
  put(new T.ConeGeometry(1.95,.64,10),z===-114?terracotta:teal,x,2.93,z,1,1,1)
  pole(brass,x,2.615,z,1.946,.042);pole(lamp,x,2.62,z,.22,.11)
 }
 seed=save
}

// Activities on the west promenade.
const ball36=mesh(ball,white,-30,3,-85,.166,.166,.166)
{
 const keep=seed
 // Sand court on a timber platform, with access on the park side.
 const beach=mat(0xeed4a1,{map:cloth,bumpMap:cloth,bumpScale:.044})
 box(woodgrain,-30,-.24,-85,12,.69,22)
 box(beach,-30,.137,-85,11.98,.074,21.98)
 for(const s of [-1,1]){
  box(white,-30,.18,-85+8*s,8.07,.009,.071)
  box(white,-30+s*4,.18,-85,.07,.009,16)
  pole(teal,-30+4.54*s,1.51,-85,.078,2.7)
  pole(amber,-30+4.54*s,2.91,-85,.086,.14)
  for(const z of [-96,-74])box(woodgrain,-30,.62,z,12,.14,.12)
  if(s===1)for(let j=0;j<=11;j++)pole(woodgrain,-35.92,.454,-74-j*2,.074,1.18)
 }
 box(woodgrain,-35.92,1,-85,.13,.1,22)
 for(let j=0;j<=7;j++)box(j===7?white:iron,-30,1.68+j*.14,-85,9.12,j===7?.072:.011,.016)
 for(let j=-31;j<=31;j++)box(iron,-30+j*.14,2.17,-85,.012,.98,.014)
 walls.push([-30,-85,4.62,.11])
 for(const z of [-95,-75])for(let x=-35;x<-24;x+=2) pole(woodgrain,x,-.92,z,.14,2.2)
 // Docked bikes, with space to ride out towards the path.
 for(const z of [-18,-126,-246]){
  lettering('ВЕЛО  •  TWO ACES',-18.92,2.22,z,3.54,.59).rotation.y=pi/2
  for(const s of [-1,1])pole(teal,-19.05,1.32,z+1.53*s,.062,2.34)
  for(const k of [-1,0,1]){
   const b=z+k*.91
   for(const s of [-1,1]){
    put(new T.TorusGeometry(.31,.033,6,24),iron,-18.54+s*.561,.51,b,1,1,1)
    for(let i=0;i<5;i++)box(alloy36(),-18.54+s*.561,.51,b,.013,.59,.011).rotation.z=i*pi/5
   }
   const A=V(-19.1,.51,b),B=V(-18.69,1.01,b),C=V(-18.48,.5,b),D=V(-18.13,1.09,b)
   for(const [a,d] of [[A,B],[A,C],[B,C],[B,D],[C,D],[D,V(-17.98,.51,b)]])line(a,d,.032,k?teal:brass)
   box(iron,-18.69,1.06,b,.3,.083,.176);box(iron,-18.13,1.12,b,.055,.051,.568)
  }
  walls.push([-18.56,z,.92,1.59])
 }
 function alloy36(){return brass}
 for(const z of [-10,-54]){
  pole(white,-22.81,.42,z+.54,.202,.492)
  pole(teal,-22.81,.68,z+.54,.208,.056)
 }
 // Open case and amplifier.
 box(iron,-18.96,.51,-26.28,.51,.64,.48)
 put(cyl,brass,-18.69,.51,-26.28,.17,.045,.17).rotation.z=pi/2
 box(woodgrain,-18.44,.237,-27.13,.54,.11,1.28)
 box(emerald,-18.44,.3,-27.13,.49,.02,1.21)
 for(let j=0;j<11;j++)pole(gold,-18.42+.15*Math.sin(j),.318,-27.1+.44*Math.cos(j*2.7),.039,.012)
 walls.push([-18.86,-27,.62,.86])
 seed=keep
}

// South beach. Sand mesh and the player's feet use the same height field.
const coast38=a=>76+2*Math.sin(a*.17)
const sandY38=(a,b)=>.134-.016*Math.min(9,Math.max(0,b-54))-.116*Math.max(0,b-coast38(a))
const lounges38=[],jet38=new T.Group(),wake38=new T.Group()
scene.add(jet38);jet38.add(wake38)
{
 const save=seed
function signboard(title,x,y,z,angle,w){
 const t=tex(768,128,c=>{
  c.fillStyle='#063833';c.fillRect(0,0,768,128)
  c.strokeStyle='#c09954';c.lineWidth=5;c.strokeRect(5,5,758,118)
  c.font='bold 72px Georgia';c.fillStyle='#ffe5a7';c.textAlign='center';c.fillText(title,384,89,720)
 })
 const plate=mesh(new T.PlaneGeometry(w,w/6),basic(0xffffff,{map:t}),x,y,z)
 plate.rotation.y=angle;plate.castShadow=false
}
 const grains=tex(768,768,c=>{
  c.fillStyle='#edd3a5';c.fillRect(0,0,768,768)
  for(let i=0;i<91000;i++){
   c.fillStyle=i%2?'#9652222a':'#fffef592';c.fillRect(R()*768,R()*768,1+R()*2,1.3)
  }
  for(let i=0;i<170;i++){
   const u=768*R(),v=768*R()
   c.strokeStyle='#7d532017';c.lineWidth=1+R()*2;c.beginPath();c.moveTo(u,v);c.quadraticCurveTo(u+28,v-7,u+54,v);c.stroke()
  }
 })
 grains.repeat.set(10,8)
 const sand=mat(0xffffff,{map:grains,bumpMap:grains,bumpScale:.023,vertexColors:true})
 const geo=new T.PlaneGeometry(62,46,124,92).rotateX(-pi/2).translate(19,0,76)
 const p=geo.attributes.position,colors=[]
 for(let i=0;i<p.count;i++){
  const a=p.getX(i),b=p.getZ(i),h=sandY38(a,b),wet=T.MathUtils.smoothstep(-h,.33,.79)
  p.setY(i,h-.85*Math.max(0,Math.abs(a-19)-29))
  colors.push(1-.39*wet,1-.42*wet,1-.36*wet)
 }
 geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.computeVertexNormals()
 mesh(geo,sand,0,0,0).castShadow=false
 for(let x=12;x<=18;x+=1.5)walls.push([x,62.29,.34,.34])
 for(let i=0;i<18;i++){
  const a=-8+i*3.1
  put(ball,i%2?white:signalRed,a,-.69,111,.18,.18,.18)
 }
 const coral=mat(0xf45437),mint=mat(0x068581),navy=mat(0x133352),canvas=mat(0xffefd2),sun=mat(0xffac20)
 for(let i=0;i<54;i++){
  const z=53.2+i*.43
  box(woodgrain,0,sandY38(0,z)+.014,z,3.8,.044,.409)
  for(const s of [-1,1])pole(brass,1.72*s,sandY38(0,z)+.039,z,.025,.01)
 }
 for(const s of [-1,1]){
  for(let z=53;z<76;z+=4){
   pole(walnut,s*2,.34,z,.086,.78);pole(lamp,s*2,.76,z,.081,.1)
  }
  for(const z of [56,62,70])planted(s*(4+R()*2),z,6+R()*3)
 }
 signboard('TWO ACES   •   BEACH CLUB',0,3.52,53,pi,5.6)
 for(const x of [-2.64,2.64])pole(woodgrain,x,1.86,53,.13,3.7)
 for(let i=0;i<46;i++){
  const x=i%2?48:-10,z=55+Math.floor(i/2)*1.44
  put(ball,limestone,x+R(),-.56,z,1.1+R(),.7+R(),1+R())
  if(i%4<2&&z<78){planted(x, z,5+R()*4);clump31(x,.1,z,1.44)}
 }
 // A curved canvas panel with scalloped hem, bound edge and radial batten.
 const sector=pi/6
 function canopy(){
  const v=[],uv=[],faces=[]
  for(let i=0;i<10;i++)for(let j=0;j<=10;j++){
   const k=i*11+j,f=j/10,a=f*sector,r=Math.min(i/7,1),dip=Math.sin(f*pi)
   const d=1.96*r*(1-.025*dip)
   const y=.38-.68*r**.76+.064*dip*Math.sin(pi*r)-.05*dip*r-(i>7?(i-7)*(.065+.06*dip):0)
   v.push(d*Math.sin(a),y,d*Math.cos(a));uv.push(f,r+i*.01)
   if(i&&j)faces.push(k-12,k-1,k,k-12,k,k-11)
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(v,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(faces);g.computeVertexNormals();return g
 }
 const sail=canopy()
 const batten=new T.TubeGeometry(new T.CatmullRomCurve3([V(0,.35,0),V(0,-.045,.92),V(0,-.32,1.96)]),10,.015,5,false)
 const ring=new T.TorusGeometry(1,.055,7,32)
 const fabrics=[canvas,mint,coral,navy,sun].map(m=>mat(m.color,{map:cloth,bumpMap:cloth,bumpScale:.009,roughness:.89,side:T.DoubleSide}))
 for(const [j,[x,z]] of [[-6,75],[9,73],[16,71],[23,74],[38,70],[43,75],[34,62]].entries()){
  const m=[mint,coral,navy,sun][j%4]
  pole(woodgrain,x,1.27,z,.045,2.64);pole(brass,x,2.95,z,.075,.14)
  walls.push([x,z,.09,.09])
  const fabric=fabrics[[1,2,3,4][j%4]]
  for(let i=0;i<12;i++){
   put(sail,i%2?fabrics[0]:fabric,x,2.56,z,1,1,1).rotation.y=i*sector
   put(batten,woodgrain,x,2.56,z,1,1,1).rotation.y=i*sector
   if(i%2===0)line(V(x,1.97,z),V(x+.86*Math.sin(i*sector),2.52,z+.86*Math.cos(i*sector)),.014,woodgrain)
  }
  pole(brass,x,1.99,z,.077,.14)
  pole(walnut,x,.47,z+.28,.385,.065);pole(woodgrain,x,.51,z+.28,.377,.025)
  pole(j%2?coral:sun,x,.634,z+.48,.073,.22)
  pole(canvas,x,.743,z+.48,.076,.02)
  line(V(x,.738,z+.48),V(x+.05,.897,z+.48),.007,mint)
  put(ball,leaf,x-.065,.754,z+.48,.044,.055,.013)
  for(const s of [-1,1]){
   const u=x+s*1.14,b=z+1.04
   for(const a of [-1,1]){
    box(woodgrain,u+a*.43,.237,b-.04,.075,.119,2.26)
    box(woodgrain,u+a*.43,.64,b-.84,.067,.088,1.24).rotation.x=.94
    for(const d of [-1,1])box(walnut,u+a*.391,.108,b+d*.8,.096,.26,.131).rotation.x=d*.19
    put(cyl,brass,u+a*.475,.262,b-.56,.055,.017,.055).rotation.z=pi/2
   }
   for(let i=0;i<12;i++)box(woodgrain,u,.236,b-1.08+i*.193,.83,.078,.157)
   padded(fabrics[0],u,.348,b+.262,.815,.148,1.62)
   padded(fabrics[0],u,.802,b-.855,.815,.176,1.26).rotation.x=.94
   padded(fabric,u,1.128,b-.966,.67,.193,.294).rotation.x=.94
   for(const a of [-1,1])padded(fabric,u+a*.386,.39,b+.265,.018,.036,1.54)
   if(s===1||j%2){
    padded(fabric,u,.439,b+.578,.805,.045,.58)
    for(const d of [-1,1])box(canvas,u,.463,b+.578+.214*d,.78,.006,.026)
   }else{
    put(cyl,fabric,u,.513,b+.78,.095,.64,.095).rotation.z=pi/2
    for(const a of [-1,1])put(cyl,canvas,u+a*.24,.513,b+.78,.097,.034,.097).rotation.z=pi/2
   }
   contact(u,.014,b,1.37,2.72)
   lounges38.push([u,b]);walls.push([u,b,.44,1])
  }
 }
 // Open bar, brass bottle rails, slatted roof and pendant lamps.
 box(woodgrain,15,.04,59,10,.12,6)
 box(teal,15,1.6,56.5,9,3.1,.22)
 for(const x of [10.6,19.4])for(const z of [56.6,61.5])pole(walnut,x,1.85,z,.13,3.7)
 for(let i=0;i<42;i++)box(woodgrain,9.87+i*.25,3.65,59,.208,.18,6.6)
 // A continuous stone bullnose and turned ends, with recessed oak fluting.
 function slab40(m,y,width,d,h,r){
  const u=width/2-r,v=d/2-r
  const path=new T.Shape()
  path.moveTo(-u,-d/2);path.lineTo(u,-d/2)
  path.absarc(u,-v,r,-pi/2,0,false);path.absarc(u,v,r,0,pi/2,false)
  path.lineTo(-u,d/2);path.absarc(-u,v,r,pi/2,pi,false);path.absarc(-u,-v,r,pi,1.5*pi,false)
  const bevel=Math.min(h*.26,.029)
  const geo=new T.ExtrudeGeometry(path,{depth:h-bevel*2,bevelSize:bevel,bevelThickness:bevel,bevelSegments:4,curveSegments:12})
  const uv=geo.attributes.uv
  for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*.45,uv.getY(i)*.45)
  put(geo,m,15,y-h/2+bevel,61,1,1,1).rotation.x=-pi/2
 }
 slab40(frame40,.55,8.48,.93,1,.46)
 slab40(marble,1.14,9.36,1.31,.14,.65)
 slab40(brass40,1.066,9.25,1.24,.037,.61)
 slab40(lamp,1.025,8.65,1.02,.024,.50)
 slab40(brass40,.23,8.59,1.01,.047,.5)
 slab40(emerald,.16,8.56,.99,.14,.49)
 for(let i=0;i<80;i++)pole(i%5?woodgrain:cane40,11.24+i*.095,.627,61.483,.046,.74)
 for(const s of [-1,1])for(let i=1;i<=16;i++){
  const a=i*pi/16
  pole(woodgrain,15+s*(3.76+.48*Math.sin(a)),.63,61+.48*Math.cos(a),.045,.747)
 }
 for(let x=10.6;x<20;x+=8.8){
  for(let j=0;j<20;j++)pole(cane40,x+.14*Math.cos(j*pi/10),1.81,61.5+.14*Math.sin(j*pi/10),.021,3.54)
  for(const y of [.21,.27,1.13,3.21,3.3])pole(brass40,x,y,61.5,.17,.036)
 }
 for(let j=0;j<=32;j++){
  const x=10.4+j*.2875,y=3.54-.57*Math.cos((x-15)*pi/9.2)
  pole(lamp,x,y,62.075,.048,.103)
  if(j)line(V(x-.2875,3.54-.57*Math.cos((x-.2875-15)*pi/9.2),62.075),V(x,y,62.075),.012,iron)
 }
 const amberGlass=mat(0x9f4b17,{roughness:.2,metalness:.27})
 const jadeGlass=mat(0x08624e,{roughness:.15,metalness:.3})
 const paper=mat(0xffe6ae,{roughness:.83})
 for(const x of [11.08,13.43,16.57,18.92])box(walnut,x,1.66,56.89,.12,2.95,.58)
 for(let i=0;i<3;i++){
  const y=.86+i*.58
  box(walnut,15,y,56.8,8,.09,.45)
  box(lamp,15,y+.035,56.695,7.88,.048,.052)
  box(brass,15,y+.123,57.104,7.97,.024,.021)
  for(let j=0;j<25;j++){
   const x=11.4+j*.3,r=R()
   if((j+2*i)%6===0||Math.abs(x-15)<1.64&&i>0||Math.abs(x-13.43)<.11||Math.abs(x-16.57)<.11)continue
   const m=[jadeGlass,amberGlass,navy,mint][Math.floor(r*4)],k=.68+r*.37
   put(bottle26,m,x,y+.05,56.91,1,k,1)
   pole(j%3?paper:coral,x,y+.05+.162*k,56.91,.089,.129*k)
   pole(brass,x,y+.05+.468*k,56.91,.044,.048*k)
  }
 }
 box(teal,15,2,57.2,2.9,1.57,.087)
 signboard('♠    TWO ACES    ♠',15,2.08,57.26,0,2.78)
 for(const x of [11.02,18.98]){
  put(urn,canvas,x,1.22,61,.263,.31,.263)
  crown(x,1.53,61,.19)
 }
 for(let i=0;i<12;i++){
  const a=i*2.4,r=.089*Math.sqrt(i)
  put(ball,[sun,leaf,coral][i%3],16.22+r*Math.cos(a),1.508-i*.016,61+.67*r*Math.sin(a),.092,.092,.092)
 }
 put(ball,woodgrain,16.22,1.27,61,.46,.122,.31)
 for(const x of [12,13.5,18]){
  pole(x===18?mint:sun,x,1.36,61.21,.087,.29)
  pole(canvas,x,1.506,61.21,.09,.017)
  line(V(x,1.51,61.21),V(x+.094,1.713,61.21),.008,coral)
  put(cyl,leaf,x-.084,1.508,61.21,.059,.02,.059).rotation.x=pi/2
 }
 for(const x of [10.55,19.45]){
  for(let j=0;j<6;j++)pole(brass,x,.89+.1*j,61.5,.137,.044)
 }
 const shade=new T.ConeGeometry(.38,.39,24)
 for(let x=12;x<=18;x+=1.5){
  pole(iron,x,3,60.9,.014,1.24);pole(lamp,x,2.39,60.9,.154,.28)
  put(shade,woodgrain,x,2.67,60.9,1,1,1)
  chair40(x,0,62.29,(x-15)*.042)
  contact(x,.005,62.29,.87,.87)
  for(let i=0;i<8;i++)put(ring,woodgrain,x,2.477+i*.04,60.9,.37-i*.037,.37-i*.037,.37-i*.037).rotation.x=pi/2
 }
 // Face the open sea, leave the central route from the counter clear.
 const occasional40=artisan40((add,soft,tube,loop)=>{
  add(frame40,new T.LatheGeometry([[0,0],[.315,0],[.325,.034],[.295,.069],[.17,.23],[.16,.33],[.258,.47],[0,.49]].map(([r,y])=>new T.Vector2(r,y)),40))
  for(let i=0;i<24;i++){
   const a=pi*i/12
   tube(cane40,.012,[[.307,.049],[.2,.19],[.177,.32],[.27,.478]].map(([r,y])=>[r*Math.cos(a),y,r*Math.sin(a)]),false,7,5)
  }
  loop(brass40,.014,0,.066,0,.306,.306)
  loop(brass40,.017,0,.465,0,.453,.453)
  add(marble,new T.CylinderGeometry(.46,.456,.063,48),0,.511,0)
  add(brass40,new T.CylinderGeometry(.112,.112,.01,24),.186,.549,0)
  add(canvas,lathe([[0,0],[.047,0],[.071,.096],[.066,.099],[.061,.026],[0,.023]]),.186,.554,0)
  add(frame40,new T.CylinderGeometry(.065,.065,.005,24),.186,.644,0)
  tube(canvas,.009,[[.241,.626,0],[.293,.636,0],[.285,.59,0],[.24,.576,0]])
  soft(emerald,-.134,.562,.028,.212,.038,.291,.009,0,.24)
  soft(paper,-.134,.566,.028,.207,.019,.296,.006,0,.24)
  add(badge40,new T.PlaneGeometry(.163,.041),-.134,.582,.028,-pi/2,0,.24)
 })
 for(const x of [9.47,20.53]){
  const z=64.75,s=x<15?-1:1
  landingSeats.push([x,z])
  bench40(x,-.151,z,pi/2,leather40[s<0?2:0])
  occasional40(x+.89*s,0,z+1.39)
  walls.push([x,z,1.26,.322],[x+.89*s,z+1.39,.45,.45])
  contact(x,.009,z,2.7,1.24);contact(x+.89*s,.009,z+1.39,1.14,1.14)
 }
 signboard('SALT   &   LIME',15,3.52,62.4,0,5)
 walls.push([15,59,4.52,2.5])
 for(let x of [9,21,24,36,41,44])planted(x,56,6+R()*4)
 // Salt-painted clapboards, braced timber deck and guard rail.
 const paint39=mat(0xc8412d,{map:veneer,bumpMap:veneer,bumpScale:.011})
 const panes39=mat(0x285064,{metalness:.53,roughness:.18})
 const buoy39=new T.TorusGeometry(.36,.091,10,40)
 const tape39=new T.TorusGeometry(.36,.095,9,6,.37)
 for(const x of [25.7,29.3])for(const z of [65.7,69.3]){
  pole(woodgrain,x,1.26,z,.146,2.52)
  pole(iron,x,.18,z,.164,.39)
  for(const h of [.4,2.22])pole(brass,x,h,z,.162,.083)
 }
 for(const s of [-1,1]){
  const x=27.5+s*1.8,z=67.5+s*1.8
  line(V(x,.38,65.7),V(x,2.24,69.3),.084,woodgrain)
  line(V(x,2.24,65.7),V(x,.38,69.3),.084,woodgrain)
  line(V(25.7,.38,z),V(29.3,2.24,z),.084,woodgrain)
  line(V(25.7,2.24,z),V(29.3,.38,z),.084,woodgrain)
  box(walnut,x,2.33,67.5,.18,.21,4.87)
  for(let i=0;i<5;i++){
   pole(canvas,27.5+s*2.35,3.01,65.2+i*1.15,.048,1.06)
   pole(canvas,25.2+i*1.15,3.01,67.5+s*2.35,.048,1.06)
  }
  for(const y of [2.93,3.51]){
   box(woodgrain,27.5+s*2.35,y,67.5,.091,.088,4.8)
   box(woodgrain,27.5,y,67.5+s*2.35,4.8,.088,.091)
  }
  for(const x of [25.88,29.12])box(canvas,x,3.76,67.5+s*1.62,.135,2.42,.135)
  for(const d of [-1,0,1]){
   box(canvas,27.5+s*1.61,4.29,67.5+d*1.05,.11,1.18,.065)
   box(canvas,27.5+d*1.05,4.29,67.5+s*1.61,.065,1.18,.11)
  }
  put(buoy39,coral,27.5+s*2.42,3.09,67.5,1,1,1).rotation.y=pi/2
  for(let i=0;i<4;i++)put(tape39,canvas,27.5+s*2.42,3.09,67.5,1,1,1).rotation.set(0,pi/2,i*pi/2+.58,'YXZ')
  const rail=27.5+s*.76
  line(V(rail,.11,62.76),V(rail,2.52,65.81),.074,walnut)
  line(V(rail,1.08,62.76),V(rail,3.47,65.81),.046,canvas)
  for(let i=0;i<4;i++)pole(canvas,rail,.58+i*.73,62.76+i*1.02,.04,1.01)
 }
 for(let i=0;i<24;i++)box(woodgrain,27.5,2.46,65.2+i*.2,4.95,.105,.194)
 for(let i=0;i<10;i++)box(paint39,27.5,2.56+i*.13,67.5,3.22,.128,3.22).rotation.x=.009
 box(panes39,27.5,4.31,67.5,3.19,1.04,3.19)
 box(canvas,27.5,3.81,67.5,3.53,.1,3.53)
 box(walnut,27.5,4.94,67.5,4.46,.17,4.46)
 box(canvas,27.5,5.035,67.5,4.54,.12,4.54)
 for(let j=0;j<21;j++)box(mint,25.32+j*.218,5.14,67.5,.203,.12,4.48)
 signboard('LIFEGUARD   01',27.5,3.06,69.96,0,3.68)
 signboard('RESCUE   01',25.81,3.23,66.55,-pi/2,1.52)
 for(let i=0;i<10;i++)box(woodgrain,27.5,.15+i*.244,62.92+i*.31,1.52,.13,.33)
 pole(white,26,5.52,67,.04,2.8)
 const pennant=new T.PlaneGeometry(1.42,.79,24,4)
 const attr=pennant.attributes.position
 for(let i=0;i<attr.count;i++){
  const u=attr.getX(i)+.71
  attr.setZ(i,.16*Math.sin(6*u)*u);attr.setY(i,attr.getY(i)-.12*u)
 }
 pennant.computeVertexNormals()
 put(pennant,mint,26.71,6.51,67,1,1,1)
 pole(iron,29,5.97,67,.021,1.62)
 pole(lamp,29,6.81,67,.045,.09)
 for(let j=0;j<2;j++){
  const x=26+j*.6
  put(ball,j?sun:coral,x,1.22,70.14,.287,1.25,.092).rotation.x=-.19
  box(canvas,x,1.21,70.236,.05,1.97,.016).rotation.x=-.19
 }
 walls.push([27.5,67,1.94,2.1],[27.5,64,.77,1.45])
 for(let i=0;i<=12;i++)put(ball,i%2?white:coral,-9+i*3,-.67,100,.19,.22,.19)
 for(let i=0;i<6;i++)put(ball,sun,29,-.67,85+i*3,.16,.23,.16)
 for(const x of [30,34])pole(woodgrain,x,1.21,78,.09,3)
 signboard('JET SKI   •   01',32,2.28,78,pi,4.32)
 const ski=(g,m,x,y,z,w,h,d)=>mesh(g,m,x,y,z,w,h,d,jet38)
 // Stations along the keel: longitudinal position, half beam, chine and deck height.
 const rubber=mat(0x12191e,{roughness:.65,bumpMap:cloth,bumpScale:.006})
 const enamel=new T.MeshPhysicalMaterial({color:0x007363,metalness:.29,roughness:.26,clearcoat:1})
 const pearl=new T.MeshPhysicalMaterial({color:0xfff1cc,roughness:.29,clearcoat:.86})
 const visor=mat(0x173445,{metalness:.53,roughness:.12})
 function hull(m,stations,power){
  const vertices=[],faces=[],uv=[],n=32
  const curve=v=>Math.sign(v)*Math.pow(Math.abs(v),power)
  for(const [i,[z,w,b,t]] of stations.entries()){
   for(let j=0;j<=n;j++){
    const a=2*pi*j/n
    vertices.push(w*curve(Math.cos(a)),(t+b+(t-b)*curve(Math.sin(a)))*.5,z)
    uv.push(j/n,i/(stations.length-1))
    const k=i*(n+1)+j
    if(i&&j)faces.push(k-n-2,k-n-1,k,k-n-2,k,k-1)
   }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(faces);g.computeVertexNormals()
  ski(g,m,0,0,0,1,1,1)
 }
 const deck=[[-1.59,0,.1,.1],[-1.57,.48,-.17,.23],[-1.43,.6,-.26,.24],[-.65,.645,-.34,.235],[.25,.67,-.36,.26],[.84,.646,-.29,.31],[1.23,.56,-.1,.38],[1.53,.34,.15,.41],[1.67,.11,.32,.42],[1.68,0,.4,.4]]
 hull(navy,deck,.57)
 hull(rubber,deck.map(([z,w,b,t])=>[z,w*1.04,t-.063,t+.012]),.32)
 hull(pearl,deck.map(([z,w,b,t])=>[z,w,t,t+.13*w]),.45)
 hull(enamel,[[-1.36,0,.26,.26],[-1.24,.27,.25,.49],[-.59,.31,.23,.49],[.01,.26,.24,.53],[.44,.41,.26,.7],[.78,.53,.27,.73],[1.1,.485,.32,.66],[1.46,.24,.4,.48],[1.52,0,.42,.42]],.59)
 hull(rubber,[[-1.29,0,.47,.47],[-1.23,.27,.43,.61],[-.98,.33,.44,.68],[-.74,.32,.43,.65],[-.55,.29,.43,.57],[-.26,.25,.43,.555],[.015,.22,.46,.6],[.21,.13,.47,.67],[.29,0,.61,.61]],.58)
 hull(visor,[[.42,0,.61,.61],[.48,.29,.6,.87],[.65,.36,.61,.88],[.84,.28,.66,.79],[1,0,.7,.7]],.68)
 ski(cushion,rubber,0,.311,-1.35,1.04,.071,.38)
 ski(cushion,iron,0,.83,.47,.16,.38,.16).rotation.x=-.4
 ski(cyl,iron,0,1.01,.42,.038,.93,.038).rotation.z=pi/2
 ski(cushion,enamel,0,1,.41,.46,.132,.178)
 ski(cushion,visor,0,1.021,.312,.24,.094,.035)
 ski(cushion,brass,0,.288,-1.19,.7,.062,.1)
 ski(cushion,coral,0,.147,-1.58,.51,.048,.036)
 for(let j=0;j<7;j++)ski(cushion,brass,0,.726-.015*j,.94+j*.055,.28-.026*j,.015,.023).rotation.x=.26
 for(const s of [-1,1]){
  ski(cushion,rubber,.433*s,.311,-.56,.258,.053,1.27)
  for(let i=0;i<10;i++)ski(cube,iron,.435*s,.345,-1.08+i*.108,.199,.012,.021)
  ski(cyl,rubber,.37*s,1.01,.42,.057,.24,.057).rotation.z=pi/2
  ski(cyl,brass,.487*s,1.01,.42,.059,.023,.059).rotation.z=pi/2
  ski(cushion,iron,.433*s,.736,.61,.27,.082,.11).rotation.z=s*.32
  ski(cushion,visor,.49*s,.78,.586,.182,.107,.079)
  ski(cushion,lamp,.425*s,.45,1.26,.266,.052,.075).rotation.y=s*.77
  const spline=(m,r,...pts)=>ski(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(([x,y,z])=>V(s*x,y,z))),24,r,6,false),m,0,0,0,1,1,1)
  spline(brass,.014,[.59,.205,-1.45],[.677,.21,-.57],[.695,.24,.33],[.638,.31,1],[.33,.4,1.55],[0,.4,1.686])
  spline(brass,.009,[.23,.61,-1.22],[.303,.63,-.9],[.263,.536,-.55],[.213,.525,-.16],[.15,.608,.14])
  spline(pearl,.036,[.37,.46,.39],[.49,.555,.79],[.433,.54,1.12],[.2,.46,1.44])
 }
 // Batch the rigid fittings by finish.
 for(const m of new Set(jet38.children.filter(o=>o.isMesh).map(o=>o.material))){
  const pieces=jet38.children.filter(o=>o.material===m)
  if(pieces.length<2)continue
  const g=mergeGeometries(pieces.map(o=>{
   o.updateMatrix()
   return (o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()).applyMatrix4(o.matrix)
  }))
  jet38.remove(...pieces);ski(g,m,0,0,0,1,1,1)
 }
 const spray=tex(256,512,c=>{
  for(let i=0;i<3900;i++){
   const v=R(),u=.5+(R()+R()-1)*(.18+.34*v)
   c.fillStyle='rgba(235,255,255,'+(.32*(1-v))+')'
   c.beginPath();c.ellipse(256*u,512*v,R()*5,2+R()*16,0,0,pi*2);c.fill()
  }
 })
 const mist=basic(0xe4ffff,{map:spray,transparent:true,opacity:.87,depthWrite:false,side:T.DoubleSide})
 for(const s of [-1,1]){
  const o=mesh(floorPlane,mist,s*1.16,.155,-3.3,1.72,5.8,1,wake38)
  o.rotation.set(-pi/2,-s*.245,0,'YXZ')
 }
 seed=save
}

// Three stretches of the waterfront share fittings but have different silhouettes.
function quarter41(z){return z>-94?0:z>-213?1:2}
const enamel41=new T.MeshPhysicalMaterial({color:0x064439,metalness:.36,roughness:.265,clearcoat:1,clearcoatRoughness:.14})
const brass41=mat(0xe5ac4e,{metalness:.84,roughness:.18})
const dark41=mat(0x172b32,{roughness:.29,metalness:.66})
const stone41=mat(0xffefd7,{roughness:.49,map:sidewalkTex,bumpMap:sidewalkTex,bumpScale:.006})
const ceramic41=new T.MeshPhysicalMaterial({color:0x0b6680,metalness:.13,roughness:.22,clearcoat:1})
const clay41=mat(0xc36a43,{roughness:.64})
const cage41=mat(0xffdb94,{emissive:0xffbc53,emissiveIntensity:.36,roughness:.22})
const pole41=[0,1,2].map(k=>artisan40((add,soft,tube,loop)=>{
 const base=[enamel41,dark41,frame40][k]
 const spin=(m,p)=>add(m,new T.LatheGeometry(p.map(([r,y])=>new T.Vector2(r,y)),24))
 spin(base,[[0,0],[.225,0],[.236,.079],[.201,.13],[.15,.16],[.146,.52],[.105,.62],[.074,.75],[.049,2.95],[.104,3.04],[0,3.04]])
 for(const h of [.11,.47,.59,2.89,2.964])loop(brass41,.014,0,h,0,h<.2?.2:h<.5?.15:h<1?.128:.068,h<.2?.2:h<.5?.15:h<1?.128:.068)
 for(let j=0;j<10;j++){
  const a=j*pi/5
  tube(brass41,.009,[[.146*Math.cos(a),.18,.146*Math.sin(a)],[.146*Math.cos(a),.443,.146*Math.sin(a)]],false,1,4)
 }
 if(k===0){
  spin(base,[[0,2.9],[.096,2.989],[.23,3.05],[.239,3.11],[0,3.11]])
  spin(cage41,[[.16,3.11],[.237,3.64],[0,3.64]])
  spin(base,[[0,3.64],[.337,3.64],[.346,3.695],[.307,3.71],[.102,3.86],[.033,3.97],[0,4]])
  for(let j=0;j<8;j++){
   const a=j*pi/4
   tube(brass41,.016,[[.175*Math.sin(a),3.1,.175*Math.cos(a)],[.256*Math.sin(a),3.65,.256*Math.cos(a)]],false,2)
  }
  loop(brass41,.015,0,3.689,0,.344,.344)
  add(brass41,ball.clone().scale(.054,.09,.054),0,4,0)
 }else if(k===1){
  for(const s of [-1,1]){
   tube(base,.039,[[0,2.65,0],[0,2.93,s*.18],[0,3.03,s*.37],[0,3.25,s*.426]])
   tube(brass41,.016,[[0,2.73,0],[0,2.79,s*.221],[0,3.06,s*.287]])
   add(cage41,new T.SphereGeometry(.227,20,14),0,3.44,s*.426)
   add(brass41,new T.CylinderGeometry(.104,.159,.093,20),0,3.246,s*.426)
   loop(brass41,.012,0,3.436,s*.426,.229,.229)
  }
  add(brass41,new T.SphereGeometry(.107,16,10),0,3.075,0)
 }else{
  spin(cage41,[[0,3],[.113,3],[.113,3.838],[0,3.838]])
  for(const y of [3.03,3.81])soft(dark41,0,y,0,.374,.086,.374,.028)
  for(const s of [-1,1])for(const d of [-1,1])soft(brass41,s*.133,3.42,d*.133,.029,.79,.029,.009)
  for(let j=0;j<6;j++)loop(base,.013,0,3.13+j*.114,0,.152,.152)
 }
}))
for(let z=14;z>-318;z-=16){
 const k=quarter41(z)
 pole41[k](-23.48,.174,z)
 glow(-23.48,3.61,z,1.9,2.1,0xffcb76,.6)
}
for(let z=4;z>-320;z-=18)for(const s of [-1,1]){
 const k=z< -223&&z> -275?0:quarter41(z)
 pole41[k](8.84*s,.174,z)
 glow(8.84*s,3.61,z,3.3,3.5,0xffb763,.68)
}
const span41=[0,1,2].map(k=>artisan40((add,soft,tube,loop)=>{
 const m=[enamel41,dark41,stone41][k]
 soft(stone41,0,.253,0,.34,.154,5,.037)
 soft(m,0,1.061,0,.176,.085,5,.032)
 soft(k===1?woodgrain:brass41,0,1.118,0,.191,.047,5,.019)
 if(!k){
  for(let j=-3;j<=3;j++){
   const z=j*.653
   add(m,new T.TorusGeometry(.298,.022,6,24),0,.678,z,0,pi/2)
   for(const s of [-1,1])tube(brass41,.012,[[0,.356,z+s*.294],[0,.616,z+s*.083],[0,.678,z],[0,.757,z+s*.083],[0,1,z+s*.294]],false,10)
   add(brass41,new T.SphereGeometry(.053,9,7),0,.678,z)
  }
 }else if(k===1){
  for(let j=-1;j<=1;j++)soft(m,0,.686,j*1.14,.074,.736,.054,.018)
  for(let j=0;j<4;j++)soft(brass41,0,.435+j*.155,0,.025,.025,4.7,.009)
 }else{
  for(let j=-3;j<=3;j++)add(m,baluster.clone().scale(1,1.27,1),0,.329,.647*j)
  soft(stone41,0,.983,0,.27,.112,5,.026)
 }
}))
for(let z=20;z>-320;z-=5){
 const k=quarter41(z-2.5)
 padded(stone41,-24,.64,z,.41,.979,.41)
 padded(k===2?clay41:enamel41,-24,1.105,z,.48,.116,.48)
 padded(brass41,-24,1.176,z,.458,.035,.458)
 if(z!==-85)span41[k](-24,0,z-2.5)
}
const planter41=[0,1,2].map(k=>artisan40((add,soft,tube,loop)=>{
 const m=[enamel41,ceramic41,clay41][k]
 const profiles=[
 [[0,0],[.38,0],[.395,.065],[.32,.12],[.39,.18],[.52,.46],[.50,.54],[.535,.59],[.53,.66],[.44,.66],[.44,.56],[0,.56]],
 [[0,0],[.27,0],[.27,.065],[.44,.19],[.536,.4],[.52,.56],[.399,.67],[.42,.70],[.375,.71],[.36,.63],[0,.63]],
 [[0,0],[.34,0],[.34,.073],[.461,.52],[.524,.536],[.51,.673],[.43,.68],[.414,.58],[0,.58]]]
 add(m,new T.LatheGeometry(profiles[k].map(([r,y])=>new T.Vector2(r,y)),36))
 const trim=k===1?.418:.524
 loop(k===2?stone41:brass41,.017,0,k===1?.69:.622,0,trim,trim)
 if(k===1){
  for(const h of [.31,.395,.47])loop(stone41,.009,0,h,0,.536-Math.abs(.4-h)*.38,.536-Math.abs(.4-h)*.38)
 }else for(let j=0;j<24;j++){
  const a=j*pi/12
  const path=k?[[.342,.09],[.397,.33],[.459,.509]]:[[.386,.18],[.475,.358],[.509,.474]]
  tube(k?m:brass41,k?.015:.008,path.map(([r,y])=>[r*Math.cos(a),y,r*Math.sin(a)]),false,5,5)
 }
 add(frame40,new T.CylinderGeometry(.421,.4,.04,24),0,.62,0)
}))
// Rounded corollas and pointed leaves on trailing stems.
for(const b of parkSeats35)for(const s of [-1,1]){
 const z=b+s*1.83,x=-19.42,k=quarter41(z)
 planter41[k](x,.176,z)
 contact(x,.177,z,1.26,1.26)
 const shades=[[flower,hues37[5]],[hues37[3],hues37[2]],[hues37[1],hues37[6]]][k]
 for(let j=0;j<55;j++){
  const a=j*2.399+z,r=Math.sqrt(j/55),d=.455*r
  const X=x+Math.sin(a)*d,Z=z+Math.cos(a)*d,Y=.885+(.29+.18*k)*(1-r*r)+.073*Math.cos(j*16+z)
  put(leaf41,greens41[j%3],x+.44*d*Math.sin(a),.793,z+.44*d*Math.cos(a),.225,.39,.45).rotation.set((r-.7)*1.76,a,.24,'YXZ')
  if(j%3!==0){
   const size=.07+.039*Math.cos(a*4)**2
   put(bloom41,shades[j%5?0:1],X,Y,Z,size,size,size).rotation.set(-r*1.15,a,0,'YXZ')
   put(ball,gold,X,Y+.027,Z,.019,.017,.019)
   line(V(X,.799,Z),V(X,Y,Z),.008,leaf)
  }
  if(j<8){
   for(let h=0;h<5;h++)put(leaf41,greens41[h%3],x+.53*Math.sin(a),.877-.066*h,z+.53*Math.cos(a),.105,.093,.162).rotation.set(1.09,a+.29*Math.sin(h*4),.15,'YXZ')
  }
 }
}

finish();
// One set of instanced buffers per shape and finish for the whole moving street
const lowSphere = new T.SphereGeometry(1, 7, 5);
let parts = new Map(),
  moving = [];
function piece(parent, g, m, x, y, z, w, h, d) {
  const node = new T.Object3D();
  node.position.set(x, y, z);
  node.scale.set(w, h, d);
  parent.add(node);
  let key = g.uuid + m.uuid;
  if (!parts.has(key)) parts.set(key, { g, m, nodes: [] });
  parts.get(key).nodes.push(node);
  return node;
}
function group(parent) {
  let n = new T.Group();
  if (parent) parent.add(n);
  else moving.push(n);
  return n;
}
const tires = mat(0x15151b),
  alloy = mat(0xc9d2d6, { metalness: 0.72 }),
  stop = basic(0xff3527),
  head = basic(0xfff0c7),
  blue = mat(0x164264);
const under = basic(0x080810, {
  transparent: true,
  opacity: 0.48,
  depthWrite: false,
});
const number45=mat(0xffffff,{map:tex(384,96,c=>{
 c.fillStyle='#fffae7';c.fillRect(0,0,384,96)
 c.fillStyle='#102234';c.font='bold 69px Arial';c.textAlign='center';c.fillText('TA  •  21',192,74)
})})
const running45=basic(0xffefd0)
function enamel45(m){
 const before=m.onBeforeCompile
 m.onBeforeCompile=function(s,r){
  before.call(this,s,r)
  s.uniforms.paintSky={value:skyTex}
  s.fragmentShader='uniform sampler2D paintSky;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 e=normalize(vViewPosition);
   vec3 rr=inverseTransformDirection(reflect(-e,normal),viewMatrix);
   vec2 st=vec2(1.-atan(rr.z,rr.x)*.15915494-.5,asin(clamp(rr.y,-1.,1.))*.31830989+.5);
   vec3 clearSky=texture2D(paintSky,st).rgb;
   float f45=pow(1.-max(0.,dot(e,normal)),3.);
   outgoingLight+=clearSky*smoothstep(-.06,.22,rr.y)*(.093+.57*f45);
   #include <opaque_fragment>`)
 }
 m.customProgramCacheKey=()=> 'enamel45'
}

const autos = coastalCars,
  colors = [0xb51222, 0x0d5250, 0xe9e5d7, 0x1c4371, 0x111822, 0x393946].map(
    (v) =>
      new T.MeshPhysicalMaterial({
        color: v,
        metalness: 0.37,
        roughness: 0.22,
        clearcoat: 1,
        clearcoatRoughness: 0.14,
      }),
  );
colors.forEach(enamel45)
// Cross sections are measured along the wheelbase. Front is local +Z.
function shell(stations, profile) {
  const positions = [],
    indices = [],
    n = profile.length;
  stations.forEach(([z, w, lo, hi], i) => {
    profile.forEach(([x, y], j) => {
      positions.push(w * x, lo + (hi - lo) * y, z);
      if (i) {
        let a = (i - 1) * n + j,
          b = (i - 1) * n + ((j + 1) % n);
        indices.push(a, b, a + n, b, b + n, a + n);
      }
    });
  });
  for (let j = 1; j < n - 1; j++) {
    let end = (stations.length - 1) * n;
    indices.push(0, j + 1, j, end, end + j, end + j + 1);
  }
  let g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(positions, 3));
  g.setIndex(indices);
  g.computeVertexNormals();
  return g;
}
const section = [
  [-0.81, 0],
  [0.81, 0],
  [0.96, 0.07],
  [1, 0.23],
  [1, 0.61],
  [0.97, 0.81],
  [0.91, 0.934],
  [0.74, 0.989],
  [0, 1],
  [-0.74, 0.989],
  [-0.91, 0.934],
  [-0.97, 0.81],
  [-1, 0.61],
  [-1, 0.23],
  [-0.96, 0.07],
];
const rim = new T.TorusGeometry(0.298, 0.077, 8, 28),
  disc = new T.CylinderGeometry(0.247, 0.247, 0.038, 24),
  trim = new T.TorusGeometry(0.24, 0.016, 5, 24);
let capsule = new T.SphereGeometry(1, 12, 8),
  grill = mat(0x0c1013, { roughness: 0.29 }),
  rubber = mat(0x111215);
let shadowCar = basic(0x000000, {
    map: glowtex,
    transparent: true,
    opacity: 0.99,
    depthWrite: false,
  }),
  plane = new T.PlaneGeometry(1, 1);
let archLip = new T.TorusGeometry(0.396, 0.022, 5, 20, Math.PI),
  profiles = [];
for (let k = 0; k < 3; k++) {
  const tall = k === 2,
    fast = k === 0,
    waist = tall ? 1.12 : fast ? 0.89 : 0.96,
    top = tall ? 1.79 : fast ? 1.31 : 1.48;
  let trunk = tall ? -2.01 : fast ? -1.84 : -1.64;
  let shellBody = shell(
    [
      [-2.26, 0.78, 0.28, waist * 0.88],
      [-2.22, 0.91, 0.2, waist],
      [-1.95, 0.993, 0.17, waist + 0.05],
      [-1.47, 1.015, 0.17, waist + 0.07],
      [-0.86, 0.97, 0.16, waist],
      [-0.12, 0.956, 0.15, waist - 0.027],
      [0.81, 0.964, 0.15, waist],
      [1.38, 1.003, 0.16, waist + 0.027],
      [1.87, 0.954, 0.175, waist - 0.058],
      [2.16, 0.896, 0.17, waist - 0.13],
      [2.28, 0.738, 0.23, waist - 0.2],
    ],
    section,
  );
  let roofStart = tall ? -1.74 : fast ? -0.68 : -0.98,
    roofEnd = fast ? 0.08 : 0.29;
  let cabin = shell(
    [
      [trunk, 0.787, waist - 0.06, waist + 0.08],
      [roofStart - 0.17, 0.826, waist - 0.09, top - 0.084],
      [roofStart, 0.844, waist - 0.087, top - 0.016],
      [-0.31, 0.84, waist - 0.1, top],
      [roofEnd, 0.841, waist - 0.09, top - 0.03],
      [roofEnd + 0.2, 0.82, waist - 0.1, top - 0.124],
      [1.05, 0.786, waist - 0.08, waist + 0.02],
    ],
    [
      [-0.99, 0],
      [0.99, 0],
      [1, 0.15],
      [0.86, 0.89],
      [0.775, 0.97],
      [0, 1],
      [-0.775, 0.97],
      [-0.86, 0.89],
      [-1, 0.15],
    ],
  );
  let roof = shell(
    [
      [roofStart - 0.18, 0.58, top - 0.088, top - 0.067],
      [roofStart, 0.702, top - 0.058, top + 0.018],
      [-0.31, 0.73, top - 0.04, top + 0.038],
      [roofEnd, 0.68, top - 0.058, top + 0.013],
      [roofEnd + 0.15, 0.62, top - 0.09, top - 0.068],
    ],
    section,
  );
  profiles.push({ waist, top, roofStart, roofEnd, shellBody, cabin, roof });
}
const cityCars=movingTraffic
for (let i = 0; i < 6+12+parking.length; i++) {
  let n = group(),
    side = i % 2 ? 1 : -1,
    z0 = -[53, 62, 145, 162, 269, 258][i%6],
    m = colors[i<6?i:(i*5)%6],
    k = i===4?2:i===5?0:i<6?i%3:1+(Math.floor(i/2)%2);
  n.position.set(side * 3.39, 0, z0);
  n.rotation.y = side === 1 ? Math.PI : 0;
  if(k===0){autos.push({blue45:i===5,n,z0,side,speed:side===1?10:8,wheels:[],sport:true});continue}
  const {
    waist: h,
    top,
    roofStart,
    roofEnd,
    shellBody,
    cabin,
    roof,
  } = profiles[k];
  const add = (...p) => piece(n, cube, ...p);
  const rod = (material, x, y, z, X, Y, Z, r) => {
    let a = V(X - x, Y - y, Z - z),
      o = piece(
        n,
        cyl,
        material,
        (x + X) / 2,
        (y + Y) / 2,
        (z + Z) / 2,
        r,
        a.length(),
        r,
      );
    o.quaternion.setFromUnitVectors(V(0, 1, 0), a.normalize());
    return o;
  };
  piece(n, plane, shadowCar, 0, 0.033, 0, 4.7, 8, 1).rotation.x = -pi / 2;
  add(under, 0, 0.028, 0, 1.96, 0.009, 4.18);
  piece(n, shellBody, m, 0, 0, 0, 1, 1, 1);
  piece(n, cabin, tint, 0, 0, 0, 1, 1, 1);
  piece(n, roof, m, 0, 0, 0, 1, 1, 1);
  add(grill, 0, 0.414, 2.284, 1.18, 0.252, 0.045);
  if (k === 2) {
    add(grill, 0, 0.618, 2.28, 1.18, 0.353, 0.04);
    for (let j = -4; j <= 4; j++)
      add(alloy, 0.118 * j, 0.568, 2.314, 0.034, 0.42, 0.024);
    add(alloy, 0, 0.212, 2.263, 1.38, 0.093, 0.125);
  } else if (k === 0) {
    add(grill, 0, 0.66, 2.22, 1.07, 0.05, 0.062);
    for (let s of [-1, 1]) {
      add(grill, s * 0.745, 0.36, 2.258, 0.295, 0.171, 0.085).rotation.y =
        0.34 * s;
      add(alloy, s * 0.745, 0.361, 2.304, 0.244, 0.017, 0.024).rotation.y =
        0.34 * s;
    }
  }
  add(alloy, 0, 0.545, 2.314, 1.16, 0.016, 0.02);
  add(alloy, 0, 0.287, 2.314, 1.16, 0.016, 0.02);
  add(grill, 0, 0.207, 2.214, 1.53, 0.042, 0.17);
  piece(n, cyl, brass, 0, 0.45, 2.337, 0.065, 0.036, 0.065).rotation.x = pi / 2;
  for (let y of [0.331, 0.392, 0.453, 0.514])
    add(alloy, 0, y, 2.312, 1.06, 0.009, 0.012);
  add(grill, 0, 0.196, 2.117, 1.78, 0.074, 0.29);
  add(grill, 0, 0.31, -2.253, 1.68, 0.138, 0.071);
  add(white, 0, 0.55, -2.276, 0.424, 0.109, 0.029);
  add(stop, 0, h * 0.798, -2.275, 1.55, 0.026, 0.027);
  if (k === 0) {
    add(grill, 0, h + 0.158, -2.065, 1.93, 0.047, 0.227);
    for (let s of [-1, 1])
      add(grill, s * 0.61, h + 0.061, -2.05, 0.047, 0.17, 0.1);
  }
  if(i<6){
   if(k===2){
    add(grill,0,.574,2.32,1.115,.451,.04)
    for(let j=-6;j<=6;j++)add(alloy,j*.082,.565,2.357,.021,.424,.032)
    for(const y of [.337,.8])add(alloy,0,y,2.351,1.134,.028,.03)
    for(const s of [-1,1]){
     add(alloy,s*.563,.56,2.35,.032,.467,.025)
     add(grill,s*.729,.3,2.303,.249,.17,.073)
     add(running45,s*.721,.383,2.35,.243,.019,.017)
     rod(alloy,s*.765,h+.034,-1.61,s*.859,h+.036,.78,.024)
    }
   }
   add(number45,0,.544,-2.301,.452,.116,.017)
   add(number45,0,.409,2.386,.452,.116,.022)
   for(const s of [-1,1]){
    add(grill,s*.724,.292,2.251,.273,.136,.092)
    add(alloy,s*.724,.286,2.307,.223,.022,.015)
    add(running45,s*.717,h-.276,2.332,.327,.023,.024).rotation.y=s*.44
    rod(running45,s*.862,h-.286,2.268,s*.866,h-.385,2.245,.013)
    piece(n,cyl,alloy,s*.672,.233,-2.285,.074,.124,.074).rotation.x=pi/2
    piece(n,cyl,grill,s*.672,.233,-2.35,.057,.029,.057).rotation.x=pi/2
    rod(alloy,s*.831,h+.081,-1.44,s*.83,h+.081,.834,.014)
   }
  }
  let wheels = [];
  for (let s of [-1, 1]) {
    rod(m, s * 0.706, top - 0.052, roofEnd + 0.08, s * 0.857, h, 1.08, 0.044);
    rod(
      m,
      s * 0.69,
      top - 0.055,
      roofStart,
      s * 0.846,
      h,
      k === 2 ? -2.03 : -1.77,
      0.056,
    );
    rod(grill, s * 0.751, top - 0.068, -0.41, s * 0.856, h, -0.48, 0.036);
    rod(alloy, s * 0.857, h + 0.011, -1.62, s * 0.862, h + 0.01, 0.97, 0.016);
    if (k === 2)
      rod(
        alloy,
        s * 0.57,
        top + 0.06,
        -1.56,
        s * 0.57,
        top + 0.06,
        0.21,
        0.036,
      );
    rod(grill, s * 0.968, 0.25, -0.825, s * 0.972, h - 0.096, -0.825, 0.007);
    rod(grill, s * 0.968, 0.25, 0.794, s * 0.976, h - 0.096, 0.794, 0.007);
    rod(alloy, s * 0.97, 0.259, -0.906, s * 0.97, 0.259, 0.94, 0.012);
    if (k !== 0)
      rod(grill, s * 0.966, 0.259, -0.362, s * 0.972, h - 0.096, -0.362, 0.008);
    add(grill, s * 0.961, 0.209, -0.02, 0.094, 0.1, 2.14);
    add(alloy, s * 0.983, h - 0.174, -0.512, 0.035, 0.038, 0.187);
    if (k !== 0) add(alloy, s * 0.98, h - 0.171, 0.56, 0.028, 0.04, 0.16);
    rod(grill, s * 0.79, h + 0.072, 0.72, s * 1.03, h + 0.126, 0.674, 0.036);
    piece(n, capsule, m, s * 1.038, h + 0.136, 0.677, 0.151, 0.078, 0.115);
    piece(
      n,
      capsule,
      grill,
      s * 0.695,
      h - 0.25,
      2.216,
      0.263,
      0.083,
      0.086,
    ).rotation.y = s * 0.43;
    piece(
      n,
      capsule,
      head,
      s * 0.729,
      h - 0.256,
      2.293,
      0.182,
      0.027,
      0.048,
    ).rotation.y = s * 0.43;
    rod(head, s * 0.499, h - 0.236, 2.292, s * 0.907, h - 0.171, 2.087, 0.022);
    add(grill, s * 0.707, h * 0.769, -2.242, 0.408, 0.151, 0.097);
    for (let a = 0; a < 3; a++)
      add(
        stop,
        s * (0.617 + a * 0.089),
        h * 0.769,
        -2.298,
        0.045,
        0.112,
        0.014,
      ).rotation.z = s * 0.21;
    piece(
      n,
      cyl,
      alloy,
      s * 0.7,
      0.265,
      -2.267,
      0.079,
      0.161,
      0.079,
    ).rotation.x = pi / 2;
    piece(
      n,
      cyl,
      grill,
      s * 0.7,
      0.265,
      -2.352,
      0.058,
      0.015,
      0.058,
    ).rotation.x = pi / 2;
    for (let dz of [-1.397, 1.394]) {
      piece(n, archLip, grill, s * 1.013, 0.366, dz, 1, 1, 1).rotation.y =
        (s * pi) / 2;
      let hub = group(n);
      wheels.push(hub);
      hub.position.set(s * 0.968, 0.376, dz);
      piece(hub, cyl, rubber, 0, 0, 0, 0.361, 0.215, 0.361).rotation.z = pi / 2;
      piece(hub, rim, tires, 0.063 * s, 0, 0, 1, 1, 1).rotation.y = pi / 2;
      piece(hub, disc, grill, 0.112 * s, 0, 0, 1, 1, 1).rotation.z = pi / 2;
      piece(hub, trim, alloy, 0.137 * s, 0, 0, 1, 1, 1).rotation.y = pi / 2;
      piece(hub, cyl, alloy, 0.144 * s, 0, 0, 0.063, 0.029, 0.063).rotation.z =
        pi / 2;
      for (let a = 0; a < 7; a++) {
        let angle = (a * pi * 2) / 7;
        piece(
          hub,
          cube,
          alloy,
          0.138 * s,
          0.131 * Math.cos(angle),
          0.131 * Math.sin(angle),
          0.016,
          0.208,
          0.032,
        ).rotation.x = angle + 0.21;
      }
    }
  }
  if(i<6)autos.push({ n, z0, side, speed: side === 1 ? 10 : 8, wheels });
  else if(i<18){
   const lane=lanes[i%2],index=Math.floor((i-6)/2)
   cityCars.push({n,wheels,lane,d:(lane.length+lane.stops[0]-5+index*lane.length/6)%lane.length,speed:5,step:0,cruise:8.6+(i%3)*.65})
  }else{
   const [u,w,dir]=parking[i-18]
   n.position.set(u,.016,w);n.rotation.y=dir>0?pi:0
  }
}
const people=[]
function cityLife(t,dt){
 const lights=phase(t)
 for(const [axis,glass] of trafficGlass.entries()){
 const state=phase(t,axis),active=state.green?2:state.amber?1:0
 for(const [j,m] of glass.entries())m.color.set([0xff3322,0xffac20,0x32ff96][j]).multiplyScalar(j===active?3.5:.05)
 }
 const vehicles=[[x,z],...cityCars.map(c=>c.lane.at(c.d))]
 crossingUsers.length=0
 for(const site of crossingSites){
  const go=walkPermit(site,t,vehicles)
  site[4].forEach((m,j)=>m.color.set(j?0x66ffb0:0xff402a).multiplyScalar(j===+go?2.8:.05))
 }
 const obstacles=[[x,z,2.18]]
 if(walking)obstacles.push([px,pz,1.75])
 for(const p of people){
  if(p.offset<32)continue
  const j=p.offset-32,o=p.n
  let speed=1
  if(j<crossingSites.length*2){
   const site=crossingSites[Math.floor(j/2)],[a,b,ux,uz]=site
   const delay=(j%2)*.75
   const f=site.cycle===Math.floor((t+3)/60)&&site.blocked?1:Math.min(1,Math.max(0,(lights.s-44-delay)/13.2))
   const sign=((Math.floor((t+3)/60)+j-(site.skip||0))%2?1:-1)
   const d=(f*2-1)*8.12*sign
   o.position.set(a+ux*d-uz*(j%2?1:-1)*.68,.044,b+uz*d+ux*(j%2?1:-1)*.68)
   o.rotation.y=Math.atan2(sign*ux,sign*uz)
   speed=f>0&&f<1?1.23:0
   if(Math.abs(d)<7.2){
    obstacles.push([o.position.x,o.position.z,1.7])
    crossingUsers.push([o.position.x,o.position.z])
   }
  }else{
   const k=j-crossingSites.length*2,side=k%2?1:-1
   const u=(t*1.18+k*7.8)%32
   const center=k<12?South[0]:Square[0]
   o.position.set(center+side*8.45,.155,-462-32*(Math.floor(k/2)%6)+Math.abs(u-16)-8)
   o.rotation.y=pi*(1-T.MathUtils.smoothstep(u,15.6,16.4)+T.MathUtils.smoothstep(u,31.4,32))
  }
  const dist=Math.hypot(o.position.x-(walking?px:x),o.position.z-(walking?pz:z))
  o.visible=!gallery&&dist<53
  if(!o.visible)continue
  for(const [m,full,low] of p.levels)m.geometry=dist<15?full:low
  for(const m of p.ornaments)m.visible=dist<15
  p.Walk.weight=speed?1:0;p.Idle.weight=1-p.Walk.weight
  p.mix.setTime(t*(speed||.68)/(p.size*1.26)+j*.34)
 }
 if(!gallery&&!atlasPanel.open)advanceCars(cityCars,dt,t,obstacles)
 for(const a of cityCars){
  const [u,w]=a.lane.at(a.d),[m,n]=a.lane.at(a.d+1.5)
  a.n.position.set(u,.015,w);a.n.rotation.y=Math.atan2(m-u,n-w)
  for(const wheel of a.wheels)wheel.rotation.x+=a.step/.376
 }
}

let parade=false,trio=0
function featured(i){return [1,2,3].some(j=>(j+trio)%8===i)}
// Yachts on the bay
let fleet = [];
for (let i = 0; i < 4; i++) {
  let n = group();
  fleet.push(n);
  n.position.set(-41 - (i % 2) * 9, -0.66, -69 - i * 68);
  n.rotation.y=[1.06,-1.23,.86,-.93][i]
  n.scale.setScalar([1,.83,1.14,.91][i])
  function loft(m,rows){
    let points=[],indices=[]
    for(let [z,w,b,h,top=w,dz=0] of rows){
      let k=points.length/3
      for(let [x,y,t] of [[-w,b,z],[w,b,z],[top,h,z+dz],[-top,h,z+dz]])points.push(x,y,t)
      if(k)for(let a=0;a<4;a++){let u=k+a,v=k+(a+1)%4;indices.push(u-4,v-4,v,u-4,v,u)}
    }
    let k=points.length/3-4
    indices.push(0,2,1,0,3,2,k,k+1,k+2,k,k+2,k+3)
    let g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(points,3));g.setIndex(indices);g=g.toNonIndexed();g.computeVertexNormals()
    piece(n,g,m,0,0,0,1,1,1)
  }
  loft(white,[[-8,1.63,-.52,.46,2],[-7,1.89,-.61,1.28,2.18],[-3,1.96,-.73,1.3,2.27],[2,1.85,-.72,1.39,2.21],[5,1.22,-.63,1.57,1.82],[7,.41,-.45,1.8,1.09,.22],[8,.025,.02,2,.035,.94]])
  loft(white,[[-7.6,2.14,1.24,1.44],[-1,2.32,1.27,1.48],[4,2,1.37,1.55],[7,1,1.7,1.86]])
  loft(tint,[[-4.8,1.8,1.42,2.54,1.63,.19],[.6,1.87,1.42,2.54,1.64],[3.1,1.56,1.48,2.49,1.31,-.84],[4.4,.91,1.49,2.46,.7,-1.65]])
  loft(white,[[-7,1.63,2.49,2.63],[-4,2.12,2.49,2.74],[1,1.91,2.48,2.71],[3,.87,2.44,2.57]])
  loft(tint,[[-3.9,1.32,2.71,3.55],[-.65,1.48,2.68,3.55],[1.44,1.15,2.67,3.54,.9,-1]])
  loft(white,[[-5.3,1.32,3.51,3.66],[-2,1.66,3.51,3.73],[.72,1.1,3.51,3.62]])
  function rail(a,b,r,m=white){
    let d=b.clone().sub(a),p=a.clone().lerp(b,.5)
    piece(n,cyl,m,p.x,p.y,p.z,r,d.length(),r).quaternion.setFromUnitVectors(V(0,1,0),d.normalize())
  }
  for(let s of [-1,1]){
    for(let j=-6;j<=3;j++)piece(n,ball,tint,s*(2.14-.018*Math.abs(j+2)),.94,j,.1,.132,.368)
    for(let j of [-6,-4,-1,1.7])rail(V(s*1.98,1.4,j),V(s*1.79,2.52,j-.45),.072)
    let last
    for(let [z,w,y] of [[-7,2,1.44],[-5,2.09,1.45],[-3,2.12,1.45],[0,2.16,1.46],[2,2.1,1.51],[4,1.94,1.54],[6,1.54,1.71],[7.3,.96,1.84],[8.8,.02,1.98]]){
      let p=V(s*w,y+.49,z);rail(V(s*w,y,z),p,.019);if(last)rail(last,p,.027);last=p
    }
    piece(n,ball,white,s*.77,4.06,-2.62,.31,.36,.31)
    piece(n,ball,lamp,s*1.94,2.51,-3,.072,.054,2.82)
  }
  rail(V(0,3.62,-2),V(0,5.25,-2.7),.12)
  rail(V(0,5,-2.62),V(0,6.21,-2.64),.027)
  rail(V(-.9,4.86,-2.52),V(.9,4.86,-2.52),.071)
  piece(n,ball,lamp,0,6.2,-2.64,.077,.077,.077)
}
// Copy the actual instanced pieces, not just the transform hierarchy.
const yachtKit=[]
for(const {nodes,g,m} of parts.values())for(const item of nodes)if(item.parent===fleet[0])yachtKit.push({item,g,m})
for(let i=0;i<11;i++){
 const yacht=group()
 for(const {item,g,m} of yachtKit){
  const copy=piece(yacht,g,m,...item.position.toArray(),...item.scale.toArray())
  copy.quaternion.copy(item.quaternion)
 }
 yacht.position.set(i===5?82:-402,-.66,i===5?69:-630+i*21)
 yacht.rotation.y=i===5?-.91:-1.39;yacht.scale.setScalar(i===5?1:1.04+i%3*.15)
 if(i>=6){yacht.position.set(i===6?-73:-104,-.66,i===6?12:65);yacht.rotation.y=i===6?.21:2.79;yacht.scale.setScalar(i===6?1.39:1.04)}
 if(i>=8){
  const [a,b,r,k]=[[-22,32.96,-pi/2,1.03],[-37.8,29.4,-pi/2,.84],[-38.3,50.1,-pi/2,.86]][i-8]
  yacht.position.set(a,-.66,b);yacht.rotation.y=r;yacht.scale.setScalar(k)
 }
 fleet.push(yacht)
}
for (let b of parts.values()) {
  b.obj = new T.InstancedMesh(b.g, b.m, b.nodes.length);
  scene.add(b.obj);
  b.obj.castShadow = b.obj.receiveShadow = !b.m.isMeshBasicMaterial;
  b.obj.frustumCulled = false;
  b.obj.instanceMatrix.setUsage(T.DynamicDrawUsage);
}
// Closed waterfront lane. Arc length keeps following gaps continuous around both bends.
const tracks33=new T.InstancedMesh(cube,basic(0x171420,{transparent:true,opacity:.38,depthWrite:false}),440)
tracks33.count=0;tracks33.frustumCulled=false;scene.add(tracks33)
let last33=null,slot33=0
function marks33(){
 if(walking||gallery||dirty||v<4||braking<.53){last33=null;return}
 const p=[-1,1].map(s=>V(x-1.16*Math.sin(angle)+s*.91*Math.cos(angle),0,z+1.16*Math.cos(angle)+s*.91*Math.sin(angle)))
 if(last33&&p[0].distanceTo(last33[0])<.17)return
 if(last33&&p[0].distanceTo(last33[0])<3){
  for(let i=0;i<2;i++){
   const a=p[i],b=last33[i],o=new T.Object3D()
   for(const q of [a,b])q.y=roadY(q.x,q.z)+.037
   o.position.lerpVectors(a,b,.5);o.lookAt(a);o.scale.set(.18,.003,a.distanceTo(b)+.01);o.updateMatrix()
   tracks33.setMatrixAt(slot33,o.matrix);slot33=(slot33+1)%440;tracks33.count=Math.min(440,tracks33.count+1)
  }
  tracks33.instanceMatrix.needsUpdate=true
 }
 last33=p
}

const turnRadius=3.39,straight=363,arcLen=pi*turnRadius,lap=2*(straight+arcLen)
function coastalPose(d){
 const north=d>=lap/2,k=north?d-lap/2:d,s=north?-1:1
 const t=Math.max(0,(k-straight)/turnRadius)
 return [-s*turnRadius*Math.cos(t),k<straight?(north?40-k:k-323):(north?-323:40)+s*turnRadius*Math.sin(t),t+(north?pi:0)]
}
const play36=$('#play36')
let challenge36=0,ride36=false,cycle36=null,velocity36=0,gym36=null,game36=null
function spot36(){
 if(!walking||seated)return ''
 if(ride36)return 'Вернуть велосипед'
 if([-18,-126,-246].some(b=>Math.hypot(px+18.56,pz-b)<3.05))return 'Взять велосипед'
 if(boards35.some(({z})=>Math.hypot(px+19.41,pz-z)<3.2))return 'Шахматы'
 if(Math.abs(pz+42)<3.48&&Math.abs(px+19.28)<3.65)return 'Турник'
 return ''
}
function button36(label,click,primary=false){
 const b=document.createElement('button');b.textContent=label;b.onclick=click
 if(primary)b.className='gold36'
 return b
}
function panel36(title,desc){
 play36.innerHTML='<h2></h2><p></p><section></section><div class="row36"></div>'
 play36.querySelector('h2').textContent=title
 play36.querySelector('p').textContent=desc
 return [play36.querySelector('section'),play36.querySelector('.row36')]
}
function chess36(local=false){
 const chess=new Chess(),icons={p:'♟',n:'♞',b:'♝',r:'♜',q:'♛',k:'♚'}
 let from='',last=[],busy=false,promote=null
 const state={render};game36=state
 function move(m){
  const done=chess.move(m);last=[done.from,done.to];from='';promote=null
  busy=!local&&chess.turn()==='b'&&!chess.isGameOver()
  render()
  if(busy)setTimeout(()=>{
   if(game36!==state||!play36.open)return
   const value={p:1,b:3,n:3,r:5,q:9,k:100}
   let best,score=-Infinity
   for(const a of chess.moves({verbose:true})){
    chess.move(a)
    const risk=chess.isAttacked(a.to,'w')?value[a.piece]*.84:0
    const n=(chess.isCheckmate()?1000:chess.inCheck()?.5:0)+(value[a.captured]||0)+(a.promotion==='q'?8:0)-risk+.11*Math.random()+('d4 e4 d5 e5'.includes(a.to)?.19:0)
    chess.undo()
    if(n>score){best=a;score=n}
   }
   move(best)
  },360)
 }
 function render(){
  const over=chess.isGameOver(),who=chess.turn()==='w'?'белых':'чёрных'
  const msg=chess.isCheckmate()?'Мат. Победили '+(chess.turn()==='w'?'чёрные':'белые'):over?'Ничья':promote?'Выбери фигуру':busy?'Манки думает…':(chess.inCheck()?'Шах · ':'')+'Ход '+who
  const [grid,row]=panel36(local?'Шахматы вдвоём':'Партия с Манки',msg)
  grid.className='grid36'
  const targets=from?chess.moves({square:from,verbose:true}):[]
  chess.board().flat().forEach((piece,i)=>{
   const sq='abcdefgh'[i%8]+(8-Math.floor(i/8))
   const b=button36(piece?icons[piece.type]+'\uFE0E':'',()=>{
    if(busy||over||promote)return
    const m=targets.find(a=>a.to===sq)
    if(m){if(m.promotion){promote=sq;render()}else move(m);return}
    from=piece?.color===chess.turn()&&sq!==from?sq:'';render()
   })
   b.setAttribute('aria-label',sq)
   if((i%8+Math.floor(i/8))%2)b.classList.add('dark36')
   if(last.includes(sq))b.classList.add('last36')
   if(piece?.color==='w')b.classList.add('white36')
   if(from===sq)b.classList.add('from36')
   if(targets.some(a=>a.to===sq))b.classList.add('to36')
   grid.append(b)
  })
  if(promote)for(const p of ['q','r','b','n'])row.append(button36(icons[p],()=>move({from,to:promote,promotion:p})))
  else row.append(button36('Заново',()=>chess36(local)),button36(local?'С Манки':'Вдвоём',()=>chess36(!local)))
  row.append(button36('Выйти',()=>play36.close(),true))
 }
 render()
}
function pull36(){
 const [box,row]=panel36('Турник · 20 секунд',challenge36?'Результат друга — '+challenge36+'. Попади в зелёную зону.':'Нажимай, когда метка в зелёной зоне. Промах сбивает темп.')
 row.append(button36('Начать',()=>{
  const g=gym36={start:performance.now(),score:0,lock:0,hit:0,original:[px,pz,yaw]}
  px=-19.28;pz=-42;yaw=pi
  const [body,actions]=panel36('Подтягивания','Приготовься…')
  body.innerHTML='<div class="meter"><div id="hand36"></div></div>'
  actions.append(button36('Подтянуться',()=>{
   const now=performance.now()
   if(now<g.lock||now-g.start>=20000)return
   if(Math.abs(meter(now)-.5)<=.12){g.score++;g.hit=now;g.lock=now+575}
   else g.lock=now+730
  },true),button36('Выход',()=>play36.close()))
  function meter(now){return .5-.48*Math.cos((now-g.start)*(.0036+.000000036*(now-g.start)))}
  const tick=()=>{
   if(!play36.open||gym36!==g)return
   const now=performance.now(),left=Math.ceil((20000+g.start-now)/1000)
   if(left<=0){
    const [result,opts]=panel36('Повторов · '+g.score,challenge36?(g.score>challenge36?'Ты победил!':g.score===challenge36?'Ничья':'У друга '+challenge36):'Вызови друга на этот же турник')
    opts.append(button36('Ещё раз',()=>{restore36();pull36()}),button36('Закрыть',()=>play36.close()))
    if(g.score>0)opts.prepend(button36('Скопировать вызов',async()=>{
     try{
      const url=new URL(parent.location.href)
      if(url.protocol!=='https:')throw Error()
      url.search='?meet=workout&score='+g.score
      const input=document.createElement('input');input.readOnly=true;input.value=url.href
      result.replaceChildren(input);input.select()
      try{await navigator.clipboard.writeText(url.href);play36.querySelector('p').textContent='Ссылка скопирована'}catch{input.select()}
     }catch{result.textContent='Ссылка доступна в онлайн-превью'}
    },true))
    return
   }
   $('#hand36').style.left=(meter(now)*100)+'%'
   play36.querySelector('p').textContent=left+' с · '+g.score+' повторов'+(g.lock>now?(g.hit+575>=g.lock?' · Есть!':' · Мимо'):'')
   requestAnimationFrame(tick)
  }
  tick()
 },true),button36('Назад',()=>play36.close()))
}
function restore36(){
 if(gym36){[px,pz,yaw]=gym36.original;gym36=null;dirty=true}
}
play36.onclose=()=>{restore36();play36.className='';keys.clear()}
function open36(action){
 keys.clear()
 if(ride36){ride36=false;velocity36=0;cycle36.n.visible=false;dirty=true;return}
 if(action==='Взять велосипед'){ride36=true;velocity36=0;px=-16.51;yaw=0;dirty=true;return}
 play36.showModal()
 if(action==='Шахматы'){if(game36)game36.render();else chess36()}
 else{play36.className='training';pull36()}
}

function spawn33(source){
 const helmet=new T.SphereGeometry(1,16,10,0,2*pi,0,1.4)
 const rims=[new T.TorusGeometry(.242,.077,7,24),new T.TorusGeometry(.315,.024,7,24)]
 for(let i=0;i<19;i++){
  const bike=i>=6,fast=i===3||i===5,center=bike?(i%2?7.09:-7.09):0
  const n=group(scene),body=group(n),color=colors[(i*5+2)%6],coat=colors[(i+3)%6]
  const add=(g,m,x,y,z,w,h,d,parent=body)=>mesh(g,m,x,y,z,w,h,d,parent)
  const oval=(m,x,y,z,w,h,d)=>add(ball,m,x,y,z,w,h,d)
  const rod=(m,a,b,r)=>{const o=add(cyl,m,0,0,0,r,a.distanceTo(b),r);o.position.lerpVectors(a,b,.5);o.quaternion.setFromUnitVectors(V(0,1,0),b.clone().sub(a).normalize());return o}
  const wheels=[],legs=[],rad=bike?.339:.318,span=bike?.54:.728
  for(const s of [-1,1]){
   const hub=group(body);hub.position.set(0,rad,s*span);wheels.push(hub)
   add(rims[+bike],tires,0,0,0,1,1,1,hub).rotation.y=pi/2
   add(cyl,alloy,0,0,0,bike?.045:.14,bike?.06:.13,bike?.045:.14,hub).rotation.z=pi/2
   for(let j=0;j<(bike?6:3);j++)add(cube,bike?alloy:color,0,0,0,.026,bike?.61:.47,bike?.009:.053,hub).rotation.x=j*pi/(bike?6:3)
   rod(alloy,V(s*.091,rad,span),V(s*.091,1.05,.397),bike?.019:.036)
   rod(iron,V(s*.085,rad,-span),V(s*.085,.398,.041),bike?.02:.047)
  }
  rod(color,V(0,.35,0),V(0,.91,.412),.04)
  rod(color,V(0,.35,0),V(0,.9,-.17),.036)
  rod(color,V(0,.83,-.17),V(0,.9,.42),.037)
  rod(color,V(0,.83,-.17),V(0,.33,-span),.025)
  const seat=bike?.91:.798
  oval(tires,0,seat,-.211,bike?.106:.19,.063,bike?.17:.39)
  if(!bike){
   oval(color,0,.773,.21,.24,.207,.373)
   oval(color,0,.778,-.55,.197,.09,.293)
   oval(iron,0,.509,.04,.219,.24,.328)
   for(let j=0;j<4;j++)add(cyl,alloy,0,.45+.042*j,.108,.216,.018,.216)
   rod(alloy,V(.219,.314,.03),V(.23,.52,-.87),.065)
   oval(tires,.23,.521,-.874,.049,.049,.012)
   oval(color,0,.901,.54,.225,.213,.14)
   oval(glass,0,1.058,.497,.2,.17,.082).rotation.x=-.48
   oval(head,0,.91,.665,.159,.059,.052)
   oval(stop,0,.77,-.832,.139,.04,.027)
   add(cube,white,0,.663,-.811,.23,.116,.016)
  }else oval(stop,0,.826,-.33,.047,.03,.045)
  rod(iron,V(-.335,1.066,.409),V(.335,1.066,.409),.023)
  const lean=bike?.34:fast?.59:.43
  const shoulder=V(0,seat+.52*Math.cos(lean),-.19+.52*Math.sin(lean))
  oval(coat,0,(seat+shoulder.y)/2+.05,(shoulder.z-.19)/2,.23,.34,.155).rotation.x=lean
  const face=source.scene.getObjectByName('PokerCrown').clone()
  face.scale.setScalar(.189);face.position.set(0,shoulder.y+.211,shoulder.z+.09);body.add(face)
  face.traverse(o=>{if(o.isMesh&&(o.name==='Cranium'||o.name.startsWith('Auricle')))o.geometry=distant(o.geometry,20)})
  add(helmet,color,0,face.position.y+.02,face.position.z,.205,.211,.222)
  if(!bike)oval(glass,0,face.position.y+.026,face.position.z+.125,.196,.112,.127)
  for(const s of [-1,1]){
   const elbow=V(s*.298,shoulder.y-.249,shoulder.z+.103)
   rod(coat,V(s*.156,shoulder.y,shoulder.z),elbow,.084)
   rod(coat,elbow,V(s*.287,1.064,.412),.069)
   oval(tires,s*.287,1.065,.413,.062,.069,.077)
   legs.push({s,thigh:oval(tires,0,0,0,.094,1,.098),calf:oval(iron,0,0,0,.071,1,.074),foot:oval(bike?white:tires,0,0,0,.061,.059,.132)})
  }
  // Batch the rigid frame and spokes, leaving joints free to animate.
  const joints=new Set(legs.flatMap(l=>[l.thigh,l.calf,l.foot]))
  for(const root of [body,...wheels]){
   const sets=new Map()
   for(const m of root.children)if(m.isMesh&&!joints.has(m)&&m!==face){
    if(!sets.has(m.material))sets.set(m.material,[])
    sets.get(m.material).push(m)
   }
   for(const [mat,parts] of sets)if(parts.length>1){
    const geometry=mergeGeometries(parts.map(o=>{
     o.updateMatrix()
     return o.geometry.clone().applyMatrix4(o.matrix)
    }))
    if(geometry){root.remove(...parts);mesh(geometry,mat,0,0,0,1,1,1,root)}
   }
  }
  if(i===18){cycle36={n,body,seat,legs,wheels,bike,spin:0};n.visible=false;continue}
  const r=bike?.7:fast?4.99:1.415,L=bike?328:fast?363:340
  const d=bike?([0,317,110,262,389,542][Math.floor((i-6)/2)]+(i%2?L+pi*r-3:0))%(2*(L+pi*r)):[360,353,346,275,116,530][i]
  riders33.push({n,body,seat,legs,wheels,bike,fast,center,r,L,d,two:true,pace:bike?4.7:fast?20:12,spin:0,speed:0})
 }
}
function path33(a,d){
 const {r,L,center,bike}=a,H=L+pi*r
 d%=2*H
 const k=d%H,s=d<H?1:-1,start=bike?-315:a.fast?-323:-310,t=Math.max(0,(k-L)/r)
 const zig=a.fast?.092*Math.sin(d*.132):bike?0:.146*Math.sin(a.d*.04)
 const radius=r+zig*Math.max(0,Math.min(1,k/8,(L-k)/8))
 return [center-s*radius*Math.cos(t),(s>0?start:start+L)+s*(Math.min(L,k)+r*Math.sin(t)),t+(s<0?pi:0)]
}
function ride33(dt){
 for(const a of riders33){
  const H=a.L+pi*a.r,k=a.d%H,remaining=a.L-k
  let room=100
  for(const b of riders33)if(a!==b&&a.center===b.center&&a.fast===b.fast)room=Math.min(room,(b.d-a.d+2*H)%(2*H)-(a.bike?3.2:5.7))
  for(let j=0;j<34;j++){
   const [u,w]=path33(a,a.d+j)
   if(Math.hypot(u-x,w-z)<(a.bike?1.45:1.51)||walking&&Math.hypot(u-px,w-pz)<1.17){room=Math.min(room,j-5);break}
  }
  const corner=a.bike?1.16:a.fast?5.4:3.26
  const goal=Math.min(a.pace,Math.sqrt(Math.max(0,room)*11),Math.sqrt(corner*corner+Math.max(0,remaining-1)*11))
  a.speed=Math.min(goal,a.speed+dt*(a.fast?6.5:3))
  a.step=Math.min(a.speed*dt,Math.max(0,room))
 }
 for(const a of riders33){
  const {n,body,bike,seat,step}=a
  a.d=(a.d+step)%(2*(a.L+pi*a.r));a.spin+=step
  const [u,w,y]=path33(a,a.d)
  n.position.set(u,bike?.18:0,w);n.rotation.y=y
  n.visible=!gallery&&Math.hypot(u-(walking?px:x),w-(walking?pz:z))<62
  if(!n.visible)continue
  const curve=a.d%(a.L+pi*a.r)>a.L
  body.rotation.z+=((curve?-.32:a.fast?.059*Math.sin(a.d*.132):0)*Math.min(1,a.speed/2)-body.rotation.z)*(1-Math.exp(-dt*9))
  pedal36(a)
 }
}
function pedal36(a){
 const {wheels,bike,legs,seat}=a
  for(const o of a.wheels)o.rotation.x=a.spin/(bike?.339:.318)
  for(const {s,thigh,calf,foot} of a.legs){
   const phase=a.spin*1.21,hip=V(.147*s,seat+.065,-.19),ankle=V(s*(bike?.154:.23),bike?.412+.154*s*Math.cos(phase):.383,bike?.153*s*Math.sin(phase):-.044)
   const knee=hip.clone().lerp(ankle,.5),d=hip.distanceTo(ankle)
   knee.addScaledVector(V(0,ankle.z-hip.z,hip.y-ankle.y).normalize(),Math.sqrt(Math.max(.001,.39**2-d*d/4)))
   foot.position.copy(ankle);foot.position.z+=.054
   for(const [o,l,r] of [[thigh,hip,knee],[calf,knee,ankle]]){
    o.position.lerpVectors(l,r,.5);o.scale.y=l.distanceTo(r)*.59;o.quaternion.setFromUnitVectors(V(0,1,0),r.clone().sub(l).normalize())
   }
  }
}

function traffic(dt){
 for(const car of autos){
  car.d??=car.side>0?lap/2+40-car.z0:car.z0+323
 }
 for(const car of autos){
  const k=car.d%(lap/2)
  let room=Infinity
  for(const other of autos)if(other!==car)room=Math.min(room,(other.d-car.d+lap)%lap-7.5)
  car.wait=Math.max(0,(car.wait||0)-dt)
  // Sample the upcoming bend too. Never correct the player's coordinates.
  for(let i=0;i<=26;i++){
   const [u,w]=coastalPose((car.d+i)%lap)
   const gap=Math.hypot(u-x,w-z)
   if(gap<2.85||walking&&Math.hypot(u-px,w-pz)<1.9){
    room=Math.min(room,i-7)
    if(i<=7)car.wait=1.8
    break
   }
  }
  if(car.wait)room=0
  const target=Math.min(k>straight-8?3.4:car.speed,Math.sqrt(Math.max(0,room)*5))
  car.velocity=Math.min(target,(car.velocity??target)+dt*1.65)
  car.step=Math.min(Math.max(0,room),car.velocity*dt)
 }
 for(const car of autos){
  car.d=(car.d+car.step)%lap
  const [u,w,y]=coastalPose(car.d)
  car.n.position.set(u,0,w);car.n.rotation.y=y
  for(const wheel of car.wheels)wheel.rotation.x+=car.step/.376
 }
}

let gallery = 0,
  backup,
  orbit = 0;
const pets34=[],birds34=[]
const velvet37=new T.SphereGeometry(1,24,16)
function coat37(color,tabby=false){
 if(typeof tex==='undefined')return mat(color)
 const map=tex(512,256,c=>{
  let seed=298
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  c.fillStyle='#efe5df';c.fillRect(0,0,512,256)
  for(let i=0;i<42000;i++){
   const x=rand()*512,y=rand()*256,a=x*.14726+1.4*Math.sin(y*.046+x*.02454)
   const dark=tabby&&Math.cos(a)>.66+.25*Math.sin(y*.09)&&y<171+28*Math.cos(a*2)
   c.strokeStyle=dark?'#3e221693':rand()<.43?'#69392631':'#ffffff65'
   c.lineWidth=.4+rand()*.95;c.beginPath();c.moveTo(x,y)
   c.lineTo(x+Math.sin(y*.046+x*.02454)*4+rand()*2-1,y+3+rand()*8);c.stroke()
  }
 })
 return mat(color,{map,bumpMap:map,bumpScale:.0015,roughness:.92})
}
const tabby37=[0xffad59,0x443938,0xfff0cc,0xba9982].map(c=>coat37(c,true))
const bib37=coat37(0xffefd7),nose37=mat(0xc66760),iris37=mat(0x171210,{roughness:.18})
function strand37(parent,m,r,...pts){
 const path=new T.CatmullRomCurve3(pts.map(p=>V(...p)))
 return mesh(new T.TubeGeometry(path,12,r,6,false),m,0,0,0,1,1,1,parent)
}
function kotik44(n,h,m){
 const plum=mat(0x5812a5,{roughness:.48}),violet=mat(0xa04ee8),rose=mat(0xe89afb),ink=mat(0x240e32)
 const puff=(a,x,y,z,w,d,b)=>mesh(velvet37,a,x,y,z,w,d,b,h)
 h.rotation.set(.04,-1.98,.09)
 h.position.set(-.101,.079,-.186)
 puff(m,0,0,0,.175,.146,.148)
 for(const s of [-1,1]){
  const ear=new T.BufferGeometry(),p=[]
  for(let i=0;i<=10;i++){
   const t=i/10,r=.076*(1-t)**.74+.002
   for(let j=0;j<=16;j++){
    const a=pi*j/8
    p.push(s*(.096+.045*t),.088+.133*t,-.022)
    p[p.length-3]+=r*Math.cos(a);p[p.length-1]+=r*.76*Math.sin(a)
   }
  }
  const idx=[]
  for(let i=0;i<10;i++)for(let j=0;j<16;j++){let a=i*17+j;idx.push(a,a+17,a+1,a+1,a+17,a+18)}
  ear.setAttribute('position',new T.Float32BufferAttribute(p,3));ear.setIndex(idx);ear.computeVertexNormals()
  mesh(ear,m,0,0,0,1,1,1,h)
  mesh(ear,violet,.039*s,.029,.023,.69,.79,.78,h)
  mesh(ear,rose,.055*s,.041,.035,.56,.67,.67,h)
  puff(m,s*.036,-.042,.137,.048,.036,.03)
  const stroke=(c,r,...a)=>strand37(h,c,r,...a.map(([x,y,z])=>[s*x,y,z]))
  stroke(ink,.006,[.035,.006,.146],[.063,.021,.139],[.09,.021,.127],[.124,.01,.104])
  stroke(ink,.003,[.102,.017,.12],[.123,.013,.105],[.139,.021,.088])
  stroke(ink,.003,[.044,.081,.118],[.067,.088,.106],[.09,.08,.096])
  stroke(ink,.002,[0,-.032,.162],[.015,-.046,.164],[.039,-.042,.165])
  for(let j=-1;j<=1;j++)stroke(m,.0012,[.061,-.045+j*.009,.161],[.127,-.043+j*.018,.172],[.212,-.052+j*.036,.145])
  for(let j=-1;j<=1;j++)mesh(velvet37,m,-.264,-.067,-.195+s*.065+j*.026,.035,.03,.021,n)
 }
 puff(plum,0,-.023,.166,.019,.012,.011)
 puff(violet,-.003,-.02,.174,.011,.005,.004)
 // Velvet mantle fitted over the sleeping cat's back, hem clear of tail.
 const pos=[],ids=[]
 for(let i=0;i<=20;i++)for(let j=0;j<=24;j++){
  const t=i/20,a=(j/24-.5)*3.54,z=-.128+.369*t
  const r=Math.sqrt(1-(z/.328)**2)+.037*Math.sin(a*9)*t
  pos.push(.218*r*Math.sin(a),(.166*r+.042*(1-t)**5)*Math.cos(a)+.002,z)
  const k=i*25+j
  if(i*j)ids.push(k-26,k-25,k,k-26,k,k-1)
 }
 const cape=new T.BufferGeometry()
 cape.setAttribute('position',new T.Float32BufferAttribute(pos,3));cape.setIndex(ids);cape.computeVertexNormals()
 plum.side=T.DoubleSide
 mesh(cape,plum,0,0,0,1,1,1,n)
 for(const j of [0,20])strand37(n,violet,.006,...Array.from({length:25},(_,k)=>pos.slice(3*(25*j+k),3*(25*j+k)+3)))
 strand37(n,plum,.024,[-.21,.002,-.04],[-.206,.026,-.099],[-.168,.085,-.138],[.01,.172,-.095])
 const art=tex(256,256,c=>{
  c.fillStyle='#efe4ff';c.beginPath();c.arc(128,128,127,0,2*pi);c.fill()
  c.strokeStyle='#9125dc';c.lineWidth=26
  for(let k=0;k<8;k++){c.beginPath();c.arc(128,128,109,k*pi/4,k*pi/4+.4);c.stroke()}
  c.fillStyle='#350863';c.beginPath();c.arc(128,128,94,0,2*pi);c.fill()
  c.fillStyle='white';c.font='italic bold 43px Arial';c.textAlign='center';c.fillText('Poker21',128,143,173)
 })
 const chip=mesh(new T.CircleGeometry(.046,36),basic(0xffffff,{map:art}),-.225,.025,-.091,1,1,1,n)
 chip.rotation.set(0,-1.91,.12)
}

function kitten37(parent,m,nap){
 const puff=(a,x,y,z,w,h,d)=>mesh(velvet37,a,x,y,z,w,h,d,parent)
 puff(m,0,0,0,.172,.158,.155)
 puff(bib37,0,-.093,.116,.071,.036,.042)
 for(const s of [-1,1]){
  const ear=mesh(new T.ConeGeometry(1,1,12),m,s*.111,.146,-.015,.082,.182,.067,parent)
  ear.rotation.z=-s*.22
  mesh(ear.geometry,nose37,s*.116,.15,.012,.052,.13,.051,parent).rotation.z=ear.rotation.z
  puff(bib37,.035*s,-.056,.139,.054,.041,.046)
  if(nap)strand37(parent,iris37,.005,[.04*s,.017,.152],[.08*s,.009,.139],[.119*s,.024,.11])
  else{
   puff(teal,s*.077,.026,.13,.036,.032,.019)
   puff(iris37,s*.077,.026,.144,.016,.03,.011)
   puff(white,s*.085,.039,.155,.006,.006,.004)
  }
  for(let j=-1;j<=1;j++)strand37(parent,bib37,.00155,[s*.064,-.057+j*.009,.172],[s*.14,-.051+j*.023,.182],[s*.235,-.063+j*.045,.17])
 }
 puff(nose37,0,-.033,.181,.024,.016,.013)
}

{
 const cream=bib37,ginger=coat37(0xec9742),black=coat37(0x372d29),brown=coat37(0x935633)
 const point=new T.ConeGeometry(1,1,7)
 for(const [index,id] of [3,6,11,15,20,25,30,-1,-2,-3,-4].entries()){
  const cat=id<0,m=cat?tabby37[-id-1]:[ginger,black,cream,brown][index%4]
  const n=group(scene),body=group(n),neck=group(body),tail=group(body),legs=[]
  const size=cat?.59:[1,.8,1.08,.94][index%4]
  n.scale.setScalar(size)
  const blob=(p,m,x,y,z,w,h,d)=>mesh(ball,m,x,y,z,w,h,d,p)
  blob(body,m,0,.409,0,.16,.18,.374)
  blob(body,cream,0,.395,.216,.145,.16,.17)
  blob(body,m,0,.545,.251,.147,.178,.128).rotation.x=.4
  if(!cat)mesh(cyl,index%2?teal:red,0,.611,.285,.149,.061,.149,body).rotation.x=.45
  neck.position.set(0,.698,.343)
  if(cat)kitten37(neck,m,false)
  else{
  blob(neck,m,0,0,0,.167,.165,.167)
  mesh(cyl,gold,0,-.15,.095,.034,.012,.034,neck).rotation.x=pi/2
  for(const s of [-1,1]){
   blob(neck,cream,s*.087,.077,.122,.042,.019,.017).rotation.z=-s*.25
   blob(neck,cream,s*.042,-.067,.202,.069,.056,.078)
  }
  blob(neck,iris37,0,-.105,.195,.081,.029,.081)
  blob(neck,nose37,0,-.133,.235,.047,.021,.054)

  blob(neck,cream,0,-.05,cat?.109:.17,.103,.08,cat?.085:.124)
  blob(neck,cat?peach:tires,0,-.017,cat?.189:.282,.044,.035,.038)
  for(const s of [-1,1]){
   blob(neck,iris37,.084*s,.028,.141,.029,.03,.021)
   blob(neck,cat?black:white,.084*s,.032,.161,.009,cat?.023:.008,.007)
   if(cat||index%3===0){
    mesh(point,m,s*.109,.166,-.032,.078,.199,.071,neck).rotation.z=-s*.18
    mesh(point,nose37,s*.109,.166,.001,.046,.138,.052,neck).rotation.z=-s*.18
   }else blob(neck,brown,s*.153,-.014,-.052,.062,.157,.086).rotation.z=s*.21
  }}
  for(const s of [-1,1]){
   for(const front of [-1,1]){
    const leg=group(n);legs.push({leg,dir:s*front})
    leg.position.set(.097*s,.412,.224*front)
    blob(leg,m,0,-.095,0,.065,.158,.083)
    blob(leg,m,0,-.267,-.013,.044,.127,.046)
    blob(leg,cream,0,-.369,.017,.05,.043,.081)
   }
  }
  tail.position.set(0,.44,-.299)
  strand37(tail,m,cat?.037:.046,[0,0,0],[0,.087,-.19],[.04,cat?.41:.19,-.32],[.07,cat?.57:.33,-.286],[.03,cat?.61:.38,-.2])
  blob(tail,cream,.03,cat?.61:.38,-.2,.04,.046,.054)
  const leash=cat?null:mesh(cyl,iron,0,0,0)
  pets34.push({n,body,neck,legs,tail,id,cat,size,leash})
 }
 const wing=new T.BufferGeometry()
 const wingVerts=[],wingColors=[]
 const edge=(u,v)=>[u*.79,.135*Math.sin(u*pi)+.026*v*(1-v),.119+.089*Math.sin(pi*u)-.306*u*u-v*(.238+.062*Math.sin(pi*u)-.238*u**5)]
 for(let j=0;j<20;j++){
  const u=j/20,w=(j+1)/20
  for(const [a,b] of [[0,.34],[.34,1]]){
   for(const [l,f] of [[u,a],[w,a],[w,b],[w,b],[u,b],[u,a]]){
    wingVerts.push(...edge(l,f))
    const shade=l>.94?.96:l>.77?.055:.58+.27*f
    wingColors.push(shade,shade*1.07,shade*1.19)
   }
  }
 }
 wing.setAttribute('position',new T.Float32BufferAttribute(wingVerts,3))
 wing.setAttribute('color',new T.Float32BufferAttribute(wingColors,3))
 wing.computeVertexNormals()
 const feather=mat(0xffffff,{vertexColors:true,side:T.DoubleSide}),beak=mat(0xffac20)
 for(let i=0;i<17;i++){
  const n=group(scene),wings=[]
  mesh(ball,white,0,0,0,.083,.086,.245,n)
  mesh(ball,white,0,.048,.193,.071,.077,.081,n)
  mesh(point,beak,0,.037,.302,.027,.134,.028,n).rotation.x=pi*.5
  for(let j=-2;j<=2;j++)mesh(ball,white,j*.035,.015,-.234,.034,.014,.112,n).rotation.y=-j*.13
  for(const side of [-1,1])mesh(ball,iris37,side*.063,.069,.217,.011,.011,.011,n)
  for(const s of [-1,1]){
   const w=mesh(wing,feather,0,0,0,s,1,1,n)
   for(let j=0;j<5;j++){
    const u=.72+j*.051
    mesh(ball,iron,.79*u,.116*Math.sin(u*pi),-.121-.021*j,.108,.009,.023,w).rotation.y=.94-.14*j
   }
   wings.push(w)
  }
  birds34.push({n,wings})
 }
}
const parkActors35=[],naps35=[]
function populate35(source,hat,coats){
 const actor=(x,z,heading,role,k)=>{
  const n=cloneSkin(source.scene)
  n.position.set(x,.176,z);n.rotation.y=heading;scene.add(n)
  hat(n.getObjectByName('PokerCrown'),role==='run'?(k%3===0?3:0):k)
  n.getObjectByName('Sunglasses').visible=k%2===0
  n.traverse(o=>{
   if(!o.isMesh)return
   o.castShadow=o.receiveShadow=true
   if(o.isSkinnedMesh)o.frustumCulled=false
   if(o.name==='Cranium'||o.name.startsWith('Auricle')){
    o.material=o.material.clone();o.material.color.set([0xffdec6,0xc0ad9d,0xffeee6,0xc8a492,0xffedcd,0xffffff,0xdfcec3,0xffd5aa][k])
    if(role!=='run')o.geometry=distant(o.geometry,o.name==='Cranium'?28:14)
   }
   if(o.material.name.startsWith('clothes/male')){o.material=o.material.clone();o.material.color.setRGB(...coats[k])}
  })
  const mix=new T.AnimationMixer(n)
  mix.clipAction(role==='run'?clips37[1]:source.animations.find(c=>c.name==='Idle')).play()
  const a={n,mix,role,x,z,heading,k}
  parkActors35.push(a);return a
 }
 const music=actor(-19.13,-27,pi/2,'music',3)
 const guitar=group(music.n);guitar.position.set(0,1.23,.284);guitar.rotation.z=.31
 const cedar=mat(0xc67732)
 for(const [u,r] of [[-.168,.213],[.105,.161]])mesh(ball,cedar,u,0,0,r+.025,r,.089,guitar)
 mesh(ball,tires,.004,0,.088,.076,.076,.01,guitar)
 mesh(cube,woodgrain,.397,0,.057,.66,.077,.055,guitar)
 mesh(cube,brass,.731,0,.057,.122,.109,.063,guitar)
 for(let j=-2;j<=2;j++)mesh(cube,alloy,.224,j*.012,.102,.902,.003,.003,guitar)
 for(const z of [-10,-54]){
  const a=actor(-23,z,-pi/2,'fish',z===-10?1:5)
  a.rod=a.n.userData.rod=group(a.n);a.rod.position.set(0,1.22,.39)
  mesh(cyl,brass,0,0,1.41,.016,2.94,.016,a.rod).rotation.x=pi/2
  mesh(cyl,white,0,-1.23,2.86,.004,2.48,.004,a.rod)
 }
 for(const s of [-1,1])for(const d of [-1,1]){
  const a=actor(-30+s*1.52,-85+4.15*d,d>0?pi:0,'volley',2+s+d+1)
  a.n.userData.team=d;a.n.userData.lane=s
 }

 for(const [i,offset] of [15,42,128,203,289,391,489,584,612,614.1].entries()){
  actor(-12.72,offset,0,'run',[3,1,6,5,7,2,4,0,6,3][i])
 }
 actor(-19.28,-40,0,'pull',6)
 actor(-19.28,-44,pi,'pull',3)
 const lift=actor(-17,-45,pi/2,'curl',1)
 lift.weights=[-1,1].map(s=>{
  const g=group(scene)
  mesh(cyl,alloy,0,0,0,.024,.38,.024,g).rotation.x=pi/2
  for(const d of [-1,1])mesh(cyl,tires,0,0,d*.148,.096,.083,.096,g).rotation.x=pi/2
  return g
 })
 for(const [j,{z}] of boards35.entries())for(const s of [-1,1])actor(-19.41,z+s*.941,s===1?pi:0,'chess',s===1?[1,7,2][j]:[5,4,3][j])
 for(const [i,z] of [-23,-87,-156,-253].entries()){
  const m=i===0?coat37(0xffffff):tabby37[[0,2,1,3][i]]
  const n=group(scene);n.position.set(-19.5,.822,z+.705)
  const belly=mesh(velvet37,m,0,0,0,.205,.152,.305,n)
  const head=group(n);head.position.set(-.088,.064,-.196);head.rotation.set(.18,-1.85,.13)
  if(i===0)kotik44(n,head,m)
  else{kitten37(head,m,true);head.scale.setScalar(.87)}
  for(const s of [-1,1]){
   mesh(velvet37,m,-.144,-.062,-.197+s*.064,.119,.052,.052,n)
   mesh(velvet37,bib37,-.235,-.063,-.197+s*.064,.056,.041,.05,n)
  }
  strand37(n,m,.047,[.07,0,.2],[0,-.036,.297],[-.161,-.05,.207],[-.194,-.062,.056],[-.17,-.058,-.048])
  mesh(ball,bib37,-.17,-.058,-.06,.046,.048,.067,n)
  naps35.push({n,belly})
 }
}
function parkTick35(t){
 const t36=(t/1.53)%4,i36=Math.floor(t36),u36=t36-i36
 const ends36=[1,1,-1,-1,1]
 ball36.position.set(-30+1.52*(ends36[i36]*(1-u36)+ends36[i36+1]*u36),2.64+10.2*u36*(1-u36),-85+3.86*(i36%2?1:-1)*(1-2*u36))
 const x0=walking?px:x,z0=walking?pz:z
 for(const {n,belly} of naps35){
  n.visible=!gallery&&Math.abs(z0-n.position.z)<29&&Math.abs(x0+19)<32
  belly.scale.y=.136+.008*Math.sin(3*t)
 }
 for(const {z,movers} of boards35)for(const {o,v,sign,order} of movers){
  const elapsed=(t+Math.abs(z))%22
  const p=T.MathUtils.smoothstep(elapsed,order*4+1,order*4+2)*(1-T.MathUtils.smoothstep(elapsed,20,21))
  o.position.z=v+sign*.272*p;o.position.y=1.06+.098*Math.sin(pi*p)
 }
 for(const {n,mix,role,x:a,z:b,k,heading,weights} of parkActors35){
  const run=role==='run',dist=(t*(3.69+.081*(k%5))+b)%652
  if(run){
   n.position.z=14-Math.min(dist,652-dist)
   n.position.x=a+(dist<326?.59:-.59)*Math.min(1,Math.abs(dist-326),dist,652-dist)
   n.rotation.y=pi*(1-T.MathUtils.smoothstep(dist,325,327)+T.MathUtils.smoothstep(dist,651,652))
  }
  n.visible=!gallery&&Math.abs(n.position.z-z0)<44&&Math.abs(x0-a)<47
  if(weights)for(const g of weights)g.visible=n.visible
  if(!n.visible)continue
  if(run){n.position.y=.194;mix.setTime((t*(3.69+.081*(k%5))+b)/2.62);continue}
  mix.setTime(t*.69+k)
  const turn=(parent,child,v)=>{
   const bone=n.getObjectByName(parent),end=n.getObjectByName(child)
   v.applyQuaternion(n.quaternion).applyQuaternion(bone.parent.getWorldQuaternion(new T.Quaternion()).invert()).normalize()
   bone.quaternion.setFromUnitVectors(end.position.clone().normalize(),v)
  }
  if(role==='chess'){
   n.position.y=-.062;seatedPose(n,null)
   const phase=(t+Math.abs(b))%22
   const reach=phase<16&&Math.floor(phase/4)%2===(heading?1:0)?Math.max(0,Math.sin(phase%4*pi/3)):0
   turn('upperarm_r','lowerarm_r',V(.12,-1,.42+reach*1.1))
   turn('lowerarm_r','hand_r',V(.24,-.43+reach*.46,1))
   n.getObjectByName('neck_01').rotation.x=.26+.12*Math.sin(t)
   continue
  }
  if(role==='music'||role==='fish'||role==='volley'){
   const beat=Math.sin(t*9.52)
   for(const s of [-1,1]){
    const side=s===1?'l':'r'
    const arm=v=>turn('upperarm_'+side,'lowerarm_'+side,v)
    const fore=v=>turn('lowerarm_'+side,'hand_'+side,v)
    if(role==='music'){
     arm(V(.52*s,-1,.37));fore(s===1?V(.75,.82,1):V(1,.18+beat*.55,.84))
    }else if(role==='fish'){
     arm(V(.12*s,-1,.47));fore(V(-.75*s,.25+.14*Math.sin(t*2),1))
     n.userData.rod.rotation.x=-.31-.09*Math.sin(t*1.4+k)
    }else{
     const phase=(t/1.53)%4,idx=Math.round(phase)%4
     const active=(idx%2?1:-1)===n.userData.team&&(idx<2?1:-1)===n.userData.lane
     const lift=active?Math.max(0,1-Math.abs(phase-Math.round(phase))*4):0
     n.position.y=.176+.32*Math.sin(lift*pi*.5)
     arm(V(.32*s,-.93+lift*1.95,.49));fore(V(-.28*s,.12+lift,1))
    }
   }
   continue
  }

  const phase=t*(8.61+k*.16)+k,up=.5+.5*Math.sin(t*2.33+k)
  n.position.y=.22
  for(const s of [-1,1]){
   const side=s===1?'l':'r',swing=s*Math.sin(phase)
   const arm=v=>turn('upperarm_'+side,'lowerarm_'+side,v)
   const fore=v=>turn('lowerarm_'+side,'hand_'+side,v)
   if(role==='pull'){
    arm(V(.64*s,1-1.6*up,.11-.5*up));fore(V(-.27*s,1,.04+.34*up))
    turn('calf_'+side,'foot_'+side,V(0,-1,-.8))
   }else{
    arm(V(.24*s,-1,.22));fore(V(0,-Math.cos(up*2.46),Math.sin(up*2.46)+.21))
    n.getObjectByName('hand_'+side).getWorldPosition(weights[s===1?1:0].position)
   }
  }
  if(role==='pull'){
   const hand=n.getObjectByName('hand_l').getWorldPosition(V())
   n.position.y+=2.84-hand.y;n.position.z+=b-hand.z
  }
 }
}

function walk34(t){
 const ax=walking?px:x,az=walking?pz:z
 for(const {n,body,neck,legs,tail,id,cat,size,leash} of pets34){
  const owner=people[id]?.n
  const b=cat?[-12,-111,-186,-279][-id-1]:owner?.position.z
  n.visible=!gallery&&b!=null&&Math.abs(az-b)<38&&Math.abs(ax)<45
  if(leash)leash.visible=n.visible
  if(!n.visible)continue
  let phase=t*7+id,weight=1
  if(cat){
   const q=t*.18+id*3
   n.position.set(-22.34+.16*Math.sin(q*2),.177,b+4.8*Math.sin(q))
   n.rotation.y=Math.atan2(.32*Math.cos(2*q),4.8*Math.cos(q))
   weight=Math.abs(Math.cos(q));phase=t*8+id
  }else{
   const a=owner.rotation.y,s=Math.sign(owner.position.x)
   owner.position.x=s<0?-15.56:s*9.86
   n.position.set(s*((s<0?16.21:9.36)+.041*Math.sin(t*1.7)),.177,b+.72*Math.cos(a))
   n.rotation.y=a
   const hand=V(s<0?-15.81:s*9.65,.177+.74*owner.scale.y,b+.11*Math.cos(a))
   const collar=V(0,.61,.283).applyQuaternion(n.quaternion).multiplyScalar(size).add(n.position)
   leash.position.lerpVectors(hand,collar,.5);leash.scale.set(.009,hand.distanceTo(collar),.009)
   leash.quaternion.setFromUnitVectors(V(0,1,0),hand.sub(collar).normalize())
  }
  for(const {leg,dir} of legs){
   leg.rotation.x=dir*.41*Math.sin(phase)*weight
   leg.position.y=.412+weight*.024*Math.max(0,dir*Math.cos(phase))
  }
  body.position.y=.014*Math.sin(phase*2)*weight
  neck.rotation.y=.27*Math.sin(t*1.8+id);neck.rotation.x=.095*Math.cos(phase)+.39*(1-weight)
  tail.rotation.y=.57*Math.sin(t*(cat?2:6)+id)
 }
 for(const [i,{n,wings}] of birds34.entries()){
  const a=t*(.216+.013*(i%3))+i*2.39,b=8-Math.floor(i/3)*57+17*Math.sin(a)
  n.visible=!gallery&&Math.abs(az-b)<85&&Math.abs(ax)<103
  if(!n.visible)continue
  n.position.set(-16+12*Math.cos(a),5.4+i%3*1.34+.84*Math.sin(a*2),b)
  n.rotation.set(0,Math.atan2(-12*Math.sin(a),17*Math.cos(a)),.18+.16*Math.sin(a+i),'YXZ')
  const flap=.13+.43*Math.sin(t*8+i)*Math.max(0,Math.sin(t*1.2+i))
  wings[0].rotation.z=-flap;wings[1].rotation.z=flap
 }
}

function updateStreet(t, dt, look=0) {
  wheel34.rotation.z=t*.069
  for(const p of pods34)p.rotation.z=-wheel34.rotation.z
  cityLife(t,dt)
  for (let p of people) {
    if(p.offset>=32)continue
    const pace = .92 + 0.09 * (p.offset % 4),
      u = (t * pace + p.offset * 0.76) % 16,
      phase = gallery?0:t * pace * 5.85 + p.offset;
    p.n.position.x = (p.offset % 2 ? 1 : -1) * 9.57;
    p.n.position.z = p.base + Math.abs(u - 8) - 4;
    if(p.offset<3&&!gallery){p.n.position.x=[-8.38,7.94,-8.84][p.offset];p.n.position.z+=39-p.base+p.offset*3}
    p.n.rotation.y =
      pi *
      (1 -
        T.MathUtils.smoothstep(u, 7.66, 8.34) +
        T.MathUtils.smoothstep(u, 15.4, 16));
    p.n.visible=gallery===4?featured(p.offset):Math.abs(p.n.position.z-(walking&&!gallery?pz:z))<43
    if(p.n.visible){
     const near=gallery===4||Math.abs(p.n.position.z-(walking&&!gallery?pz:z))<12
     for(const [o,full,low] of p.levels)o.geometry=near?full:low
     for(const o of p.ornaments)o.visible=near
     p.Walk.weight=gallery?(gallery===4&&parade?1:0):1;p.Idle.weight=1-p.Walk.weight
     p.mix.setTime((gallery?performance.now()*.001:t*pace/(p.size*1.26))+p.offset*.36)
    }
  }

  walk34(t);parkTick35(t)
  fleet.forEach((f, i) => {
    f.position.y = -0.66 + 0.09 * Math.sin(t + i);
    f.rotation.z = 0.026 * Math.sin(0.93 * t + i);
  });
  if (!gallery&&!atlasPanel.open){traffic(dt);ride33(dt)}else if(gallery)for(const a of riders33)a.n.visible=false
  if (gallery === 4) {
    for (let j of [1, 2, 3]) {
      let p = people[(j+trio)%8];
      p.n.position.set(9.56+(j===2?-.18:.08), 0.176, -39.49 - (j-2)*1.13);
      p.n.rotation.y = -pi/2+(j-2)*.22+look*.78;
    }
  }
  for (let n of moving) {
    n.visible = Math.hypot(n.position.x-(walking&&!gallery?px:x),n.position.z-(walking&&!gallery?pz:z)) < (fleet.includes(n)?240:125);
    if (n.visible) n.updateMatrixWorld(true);
  }
  for (let b of parts.values()) {
    let count = 0;
    for (let o of b.nodes) {
      let root = o;
      while (root.parent) root = root.parent;
      if (root.visible) b.obj.setMatrixAt(count++, o.matrixWorld);
    }
    b.obj.count = count;
    b.obj.instanceMatrix.needsUpdate = true;
  }
}

// Linear-light grade with a luminance shoulder and broad light scatter.
const filmTarget=new T.WebGLRenderTarget(1,1,{samples:2,type:mirrors?T.HalfFloatType:T.UnsignedByteType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter})
const sceneDepth=new T.DepthTexture(1,1,T.UnsignedIntType)
filmTarget.depthTexture=sceneDepth
const airUniforms={cameraDepth:{value:sceneDepth},lightDepth:{value:null},fromClip:{value:new T.Matrix4()},toLight:{value:sun.shadow.matrix},eye:{value:camera.position},sunDir:{value:V()},scattering:{value:0}}
const screenScene=new T.Scene(),screenCamera=new T.OrthographicCamera(-1,1,1,-1,0,1)
const film=new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{...airUniforms,source:{value:filmTarget.texture},period:oceanMode},
vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,
fragmentShader:`varying vec2 v;uniform sampler2D source;uniform float period;
#include <packing>
uniform sampler2D cameraDepth,lightDepth;
uniform mat4 fromClip,toLight;
uniform vec3 eye,sunDir;
uniform float scattering;
vec3 air(vec3 rgb){
 float depth=texture2D(cameraDepth,v).x;
 vec4 w=fromClip*vec4(v*2.-1.,depth*2.-1.,1.);
 vec3 path=w.xyz/w.w-eye;
 float d=length(path);
 vec3 ray=path/max(.001,d);
 // Short range, depth-aware contact shading in world units.
 vec3 n42=cross(dFdx(path),dFdy(path));
 n42*=inversesqrt(max(1.e-15,dot(n42,n42)));
 if(dot(n42,ray)>0.)n42=-n42;
 if(d<34.&&depth<.99999){
  vec2 texel=1./vec2(textureSize(cameraDepth,0));
  float shadow42=0.;
  for(int i=0;i<10;i++){
   float a=float(i)*2.39996;
   vec2 q=v+vec2(cos(a),sin(a))*texel*(1.7+float(i)*min(3.,.24/(d*texel.y*10.)));
   vec4 p=fromClip*vec4(2.*q-1.,texture2D(cameraDepth,q).x*2.-1.,1.);
   vec3 offset=p.xyz/p.w-eye-path;
   float r=max(length(offset),.0001);
   shadow42+=max(0.,dot(n42,offset)/r-.095)*(1.-smoothstep(.035,.41,r));
  }
  rgb*=1.-min(.46,shadow42*.146)*(1.-smoothstep(19.,34.,d));
 }
 float facing=max(0.,dot(ray,sunDir));
 float night=step(1.5,period),gold=step(.5,period)-night;
 vec3 haze=mix(vec3(.54,.77,.94),vec3(.69,.406,.229),gold);
 haze=mix(haze,vec3(.051,.106,.195),night);
 float weight=(1.-exp(-.0038*max(0.,d-30.)))*(1.-smoothstep(290.,465.,d));
 rgb=mix(rgb,haze,weight*(.36+.31*facing));
 if(scattering<.5||night>.5||d<1.6)return rgb;
 float lengthRay=min(d,33.);
 vec3 origin=(toLight*vec4(eye,1.)).xyz;
 vec3 delta=(toLight*vec4(ray*lengthRay,0.)).xyz;
 float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
 float lit=0.;
 for(int i=0;i<12;i++){
  vec3 q=origin+delta*((float(i)+jitter)/12.);
  if(min(q.x,q.y)>.001&&max(q.x,q.y)<.999){
   lit+=step(q.z-.0004,unpackRGBAToDepth(texture2D(lightDepth,q.xy)));
  }
 }
 float dust=lit/12.*lengthRay*.00185*(.19+2.55*pow(facing,6.));
 return rgb+dust*mix(vec3(.96,.86,.61),vec3(1.,.54,.21),gold);
}

void main(){
 vec3 c=air(texture2D(source,v).rgb);
 vec3 local=textureLod(source,v,2.).rgb;
 vec3 wide=textureLod(source,v,4.4).rgb;
 float night=step(1.5,period);
 c+=.105*(c-local);
 c+=min(max(local-.73,0.),vec3(2.))*.085+min(max(wide-mix(.58,.24,night),0.),vec3(1.4))*(.1+.15*night);
 c*=mix(vec3(1.04,1.03,1.),vec3(.93,1.,1.13),night);
 c=max(c,vec3(0.));
 c=pow(c,vec3(1.075));
 if(period>.5&&period<1.5){
  vec3 shoulder=c*(1.08+.36*c)/(1.+.63*c);
  c=mix(c,shoulder,.77);
  c+=vec3(.009,.005,.002)*exp(-6.*c.g);
 }
 c=mix(c,1.-.26*exp(-max(c-.74,0.)/.26),step(.74,c));
 c*=1.-.31*dot(v-.5,v-.5);
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
}`})
screenScene.add(new T.Mesh(new T.PlaneGeometry(2,2),film))
const dims=new T.Vector2()
function drawCity(){
 if(!ultra){renderer.info.autoReset=true;renderer.render(scene,camera);return}
 renderer.getDrawingBufferSize(dims)
 filmTarget.setSize(dims.x,dims.y)
 renderer.info.autoReset=false;renderer.info.reset();renderer.setRenderTarget(filmTarget)
 renderer.render(scene,camera)
 airUniforms.fromClip.value.multiplyMatrices(camera.matrixWorld,camera.projectionMatrixInverse)
 airUniforms.sunDir.value.subVectors(sun.position,sun.target.position).normalize()
 airUniforms.lightDepth.value=sun.shadow.map?.texture||null
 airUniforms.scattering.value=sun.shadow.map?1:0
 renderer.setRenderTarget(null)
 renderer.render(screenScene,screenCamera)
}

let modes = [
  ["#d9efff", "#b8aca0", 1.8, "#fff0c8", 3.15, "#a8cde0", 0.00222, "#00a4a8"],
  ["#b2c7ff", "#b4928e", 1.04, "#ffca94", 6.24, "#bb9894", 0.00242, "#106883"],
  ["#718bd6", "#405271", 0.9, "#9ccfff", 0.55, "#233c61", 0.00265, "#04314a"],
];
let mode = 1;
// Reflect the current panoramic sky. Sample in world space so the image moves with the viewer.
const horizon41=tex(1536,256,c=>{
 const save=seed
 for(let x=0;x<1536;){
  const w=9+Math.floor(R()*27),h=7+R()**2*49
  c.fillStyle='#192e45';c.fillRect(x,144-h,w,h)
  c.fillStyle='#ffd582'
  for(let y=141-h;y<144;y+=4)for(let a=x+1;a<x+w-2;a+=4)if(R()<.17)c.fillRect(a,y,2,1.3)
  x+=w+1
 }
 c.fillStyle='#092f31'
 for(let i=0;i<18;i++){
  const x=i*86+R()*28,y=15+R()*63
  c.beginPath();c.moveTo(x-3,148);c.quadraticCurveTo(x+2,104,x+6,y);c.lineTo(x+8,y);c.lineTo(x+2,148);c.fill()
  for(let j=0;j<14;j++){
   const a=j*2.4,u=x+6+Math.cos(a)*(23+R()*30),v=y+Math.sin(a)*26+11
   c.beginPath();c.moveTo(x+6,y);c.quadraticCurveTo((x+u)/2,y-19,u,v);c.quadraticCurveTo((x+u)/2,y-8,x+6,y);c.fill()
  }
 }
 seed=save
})
function polished41(m,amount){
 m.onBeforeCompile=shader=>{
  if(m===pane42){
   Object.assign(shader.uniforms,{reflected42,projection42,plane42})
   shader.fragmentShader='uniform sampler2D reflected42; uniform mat4 projection42; uniform float plane42;\n'+shader.fragmentShader
  }
  shader.uniforms.sky41={value:skyTex}
  shader.uniforms.shore41={value:horizon41}
  shader.uniforms.amount41={value:amount}
  shader.fragmentShader='uniform sampler2D sky41, shore41; uniform float amount41;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 eye41=normalize(vViewPosition);
   vec3 ref41=inverseTransformDirection(reflect(-eye41,normal),viewMatrix);
   float az41=atan(ref41.z,ref41.x)*0.15915494+.5;
   vec2 lookup41=vec2(1.-az41,asin(clamp(ref41.y,-1.,1.))*.31830989+.5);
   vec3 skyCol41=texture2D(sky41,lookup41).rgb;
   vec4 silhouettes41=texture2D(shore41,vec2(az41,clamp(.48+ref41.y*1.12,.004,.994))).rgba;
   vec3 bay41=mix(skyCol41,skyCol41*.52+silhouettes41.rgb*.42,silhouettes41.a);
   bay41=mix(vec3(.033,.077,.089),bay41,smoothstep(-.28,.01,ref41.y));
   float edge41=pow(1.-clamp(dot(eye41,normal),0.,1.),3.);
   outgoingLight=mix(outgoingLight,bay41,min(.78,amount41*(.72+edge41)));
   ${m===pane42?`
   vec3 world42=cameraPosition-inverseTransformDirection(vViewPosition,viewMatrix)*length(vViewPosition);
   vec4 uv42=projection42*vec4(world42,1.);
   vec2 st42=uv42.xy/max(.001,uv42.w);
   float border42=min(min(st42.x,st42.y),min(1.-st42.x,1.-st42.y));
   if(abs(world42.x-plane42)<.04&&uv42.w>0.&&border42>0.){
    vec4 reflected=texture2D(reflected42,st42);
    outgoingLight=mix(outgoingLight,reflected.rgb,.81*smoothstep(.0,.08,border42));
   }
   diffuseColor.a=min(.74,.32+.44*edge41);`:''}
   #include <opaque_fragment>`)
 }
 m.customProgramCacheKey=()=> 'coast41-'+amount
}
for(const m of [glass,windows,bronzeGlass,tint,bayWindow,...bayWindows])polished41(m,.56)
polished41(rooms,.295)
polished41(pane42,.79)
const grain42=tex(256,256,c=>{
 const d=c.createImageData(256,256)
 for(let i=0;i<65536;i++){
  const n=Math.sin(i*12.9898)*43758.5453
  d.data.set([128+80*(n-Math.floor(n)-.5),128,128,255],i*4)
 }
 c.putImageData(d,0,0)
})
grain42.colorSpace=T.NoColorSpace
grain42.wrapS=grain42.wrapT=T.RepeatWrapping
grain42.repeat.set(3,3)
for(const m of [stone,ivory41,terracotta,white,sand,brushed]){
 if(!m.bumpMap&&!m.normalMap){m.bumpMap=grain42;m.bumpScale=m===brushed?.00065:.0028}
}
for(const m of [iron,teal]){m.metalness=.29;m.roughness=.32}
for(const m of [gold,brass,honey]){m.roughness=.238;m.metalness=.74}
for(const m of [white,limestone,stone])m.roughness=.64

function lighting(i) {
  mode = i;oceanMode.value=i;
  let [skyC, bottom, aa, sc, intensity, fog, density, ink] = modes[i];
  ambient.color.set(skyC);
  ambient.groundColor.set(bottom);
  ambient.intensity = aa;
  sun.color.set(sc);
  sun.intensity = intensity;
  scene.fog.color.set(fog);
  scene.fog.density = density;
  waterMat.uniforms.ink.value.set(ink);
  waterMat.uniforms.foam.value.set(i === 2 ? 0x6da4b4 : 0xe6ffff);
  red.emissive.set(i === 2 ? 0xa52b18 : 0x160500);
  pavingMat.roughness=[.54,.46,.39][i]
  pavingMat.metalness=.04
  limestone.emissive.set(i===2?0x52321b:0)
  white.emissive.set(i===2?0x291e15:0)
  stone.emissive.set(i===2?0x100e0b:0)
  red.emissive.set(i===2?0xff4626:0x391000)
  night.visible = i !== 0;
  lamp.color.set(i === 0 ? 0xfff1cd : 0xffce88);
  windows.emissive.set(i === 2 ? 0x544131 : 0x040505);
  glass.emissive.set(i === 2 ? 0xd27826 : 0x050405);
  road.roughness = [0.87, 0.682, 0.81][i];
  road.metalness = 0.03;
  highway.roughness=[.84,.66,.8][i];highway.metalness=[.025,.07,.025][i]
  bronzeGlass.emissive.set([0x07121c,0x201b1a,0x151d27][i])
  bronzeGlass.roughness=.27;windows.roughness=.324;glass.roughness=.24
  bayWindows.forEach((m,k)=>m.emissiveIntensity=[.055,.46,2.1][i]*(.76+k*.17))
  lamp.color.multiplyScalar([1,1.9,3.8][i])

  scene.environmentIntensity = [.76,.52,.29][i];
  suites29.forEach((m,j)=>m.emissiveIntensity=[.23,.69,1.56][i]*[1,.52,.78,.37][j])
  rooms.emissiveIntensity = [0.49, 1.22, 3.25][i];
  amber.color.set(i === 0 ? 0xeac288 : 0xffdc94);
  amber.color.multiplyScalar([1,1.35,2.1][i])
  cage41.emissiveIntensity=[.23,1.28,3.8][i]
  skyPaint(i);
  document
    .querySelectorAll("nav button")
    .forEach((b, j) => b.classList.toggle("on", i === j));
}
document
  .querySelectorAll("nav button")
  .forEach((b, i) => (b.onclick = () => lighting(i)));
lighting(1);
let keys = new Set(),
  bindings = {
    ArrowLeft: "left",
    ArrowRight: "right",
    ShiftLeft:"sprint",ShiftRight:"sprint",KeyC:"stroll",ArrowUp: "up",
    ArrowDown: "down",
    KeyW: "up",
    KeyS: "down",
    KeyA: "left",
    KeyD: "right",
    Space: "down",
  };
for (let k of ["left", "right", "up", "down"]) {
  let b = $("#" + k);
  b.onpointerdown = (e) => {
    b.setPointerCapture(e.pointerId);
    keys.add(k);
  };
  b.onlostpointercapture =
    b.onpointercancel =
    b.onpointerup =
      () => keys.delete(k);
}
function quality(){
 ultra=!ultra;size();$('#quality').textContent=ultra?'Ultra':'Легко'
}
$('#quality').onclick=quality
onkeydown = (e) => {
 if(play36.open)return
 if(e.code==='KeyQ'&&!e.repeat)quality()
 if(['Digit1','Digit2','Digit3'].includes(e.code))lighting(Number(e.code.slice(-1))-1)

  if (bindings[e.code]&&!atlasPanel.open&&!$('#sunset29').open) {
    e.preventDefault();
    keys.add(bindings[e.code]);
  }
};
onkeyup = (e) => keys.delete(bindings[e.code]);
onblur = () => keys.clear();
let x = 0,
  z = 0,
  v = 0,
  angle = 0,
  steer = 0,
  dirty = true,
  done = false;
let bridge
try{bridge=parent.parent.PokerVillaRide}catch{}
const strides37=[{"pelvis.position":[0.00021,-0.03337,0.01981,0.00281,-0.0324,0.01981,0.00537,-0.02958,0.01981,0.00785,-0.0251,0.01981,0.01018,-0.01927,0.01981,0.01234,-0.0125,0.01981,0.01432,-0.00524,0.01981,0.01602,0.00201,0.01981,0.01747,0.00878,0.01981,0.01864,0.01459,0.01981,0.01946,0.01904,0.01981,0.01997,0.02185,0.01981,0.02016,0.0228,0.01981,0.01997,0.02185,0.01981,0.01946,0.01904,0.01981,0.01864,0.01457,0.01981,0.01747,0.00875,0.01981,0.01602,0.00198,0.01981,0.01432,-0.00529,0.01981,0.01234,-0.01257,0.01981,0.01018,-0.01934,0.01981,0.00785,-0.02516,0.01981,0.00537,-0.02963,0.01981,0.00281,-0.03244,0.01981,0.00021,-0.03337,0.01981,-0.00239,-0.0324,0.01981,-0.00495,-0.02958,0.01981,-0.00742,-0.0251,0.01981,-0.00975,-0.01927,0.01981,-0.01192,-0.0125,0.01981,-0.0139,-0.00524,0.01981,-0.0156,0.00201,0.01981,-0.01705,0.00878,0.01981,-0.01822,0.01459,0.01981,-0.01904,0.01904,0.01981,-0.01955,0.02185,0.01981,-0.01974,0.0228,0.01981,-0.01955,0.02185,0.01981,-0.01904,0.01904,0.01981,-0.01822,0.01457,0.01981,-0.01705,0.00875,0.01981,-0.0156,0.00198,0.01981,-0.0139,-0.00529,0.01981,-0.01192,-0.01257,0.01981,-0.00975,-0.01934,0.01981,-0.00742,-0.02516,0.01981,-0.00495,-0.02963,0.01981,-0.00239,-0.03244,0.01981,0.00021,-0.03337,0.01981],"thigh_l.quaternion":[-0.35651,-0.0306,-0.05488,0.93217,-0.39119,-0.03472,-0.05722,0.91787,-0.40341,-0.03765,-0.06012,0.91226,-0.4012,-0.03967,-0.06344,0.91293,-0.38861,-0.04083,-0.06702,0.91805,-0.36783,-0.04116,-0.07079,0.92628,-0.34032,-0.04067,-0.07462,0.93646,-0.30738,-0.03936,-0.07832,0.94754,-0.27077,-0.03736,-0.0818,0.95843,-0.23305,-0.03491,-0.08487,0.96812,-0.19769,-0.03231,-0.08727,0.97584,-0.16833,-0.02997,-0.08894,0.98125,-0.14776,-0.02822,-0.08983,0.98453,-0.137,-0.02715,-0.08984,0.98611,-0.13509,-0.02675,-0.08913,0.98645,-0.13933,-0.02674,-0.08779,0.98598,-0.14607,-0.02677,-0.08586,0.98518,-0.15178,-0.02655,-0.08354,0.98452,-0.15373,-0.02587,-0.08095,0.98445,-0.15004,-0.02461,-0.0781,0.98528,-0.13926,-0.02275,-0.07511,0.98714,-0.11981,-0.02028,-0.07202,0.98997,-0.08926,-0.01713,-0.06884,0.99348,-0.04315,-0.01318,-0.06561,0.99682,0.02719,-0.00809,-0.06231,0.99765,0.03254,-0.00725,-0.05829,0.99774,0.00698,-0.0081,-0.05411,0.99848,-0.04237,-0.00991,-0.04984,0.99781,-0.10088,-0.01178,-0.04565,0.99378,-0.15884,-0.01326,-0.04166,0.98634,-0.21369,-0.01433,-0.03798,0.97606,-0.26563,-0.01512,-0.03475,0.96333,-0.31494,-0.01573,-0.03195,0.94844,-0.36116,-0.01621,-0.0296,0.93189,-0.403,-0.01669,-0.02784,0.91462,-0.4386,-0.01714,-0.02661,0.89812,-0.466,-0.0176,-0.02595,0.88423,-0.48352,-0.01816,-0.02595,0.87476,-0.48995,-0.01878,-0.02651,0.87115,-0.48439,-0.01944,-0.02763,0.8742,-0.46617,-0.0201,-0.02942,0.88398,-0.43513,-0.02057,-0.03186,0.89957,-0.39385,-0.02073,-0.03492,0.91828,-0.35205,-0.02084,-0.03844,0.93496,-0.32434,-0.02139,-0.04202,0.94476,-0.3173,-0.0228,-0.04542,0.94696,-0.32638,-0.02506,-0.04865,0.94365,-0.34231,-0.0278,-0.05175,0.93775,-0.35651,-0.0306,-0.05488,0.93217],"calf_l.quaternion":[0.26505,0.00425,-0.0152,0.96411,0.33279,0.0063,-0.01768,0.94281,0.37024,0.00758,-0.01887,0.92871,0.38796,0.008,-0.01892,0.92145,0.39148,0.00765,-0.01792,0.91998,0.38387,0.00663,-0.01592,0.92322,0.3672,0.00514,-0.01301,0.93004,0.34336,0.00342,-0.00937,0.93915,0.31475,0.00175,-0.00529,0.94916,0.28485,0.00037,-0.00124,0.95857,0.25819,-0.00058,0.00215,0.96609,0.23951,-0.0011,0.00444,0.97088,0.2324,-0.00127,0.0053,0.97261,0.23818,-0.00112,0.00455,0.97121,0.25563,-0.00063,0.00237,0.96677,0.2813,0.00028,-0.00095,0.95962,0.31047,0.00162,-0.00495,0.95057,0.33854,0.00326,-0.00903,0.9409,0.36194,0.00494,-0.0127,0.9321,0.37809,0.00642,-0.01566,0.92562,0.38498,0.00743,-0.01771,0.92273,0.38041,0.00776,-0.01874,0.9246,0.36106,0.0073,-0.01868,0.93233,0.32099,0.00597,-0.01737,0.94691,0.24882,0.00386,-0.01468,0.96843,0.24615,0.0044,-0.0169,0.96907,0.28308,0.00639,-0.02119,0.95884,0.34878,0.01009,-0.02664,0.93677,0.42287,0.01508,-0.03184,0.90551,0.49114,0.02049,-0.03584,0.8701,0.54876,0.0256,-0.03844,0.8347,0.59494,0.02994,-0.03985,0.80222,0.62982,0.03329,-0.04041,0.77497,0.65355,0.03554,-0.04047,0.75496,0.66613,0.03664,-0.04031,0.74384,0.6674,0.03659,-0.0401,0.74272,0.6571,0.03542,-0.03991,0.75191,0.63494,0.0332,-0.03968,0.77083,0.60056,0.03001,-0.03924,0.79805,0.55354,0.02596,-0.03838,0.83153,0.4936,0.02123,-0.03673,0.86865,0.42137,0.01612,-0.03403,0.90611,0.34148,0.01124,-0.03025,0.93933,0.26803,0.00743,-0.02597,0.96303,0.2203,0.00517,-0.02217,0.97517,0.20585,0.0042,-0.01932,0.97838,0.21741,0.00399,-0.0174,0.97592,0.24147,0.00412,-0.01618,0.97026,0.26505,0.00425,-0.0152,0.96411],"foot_l.quaternion":[0.08912,0,0,0.99602,0.05137,0,0,0.99868,0.02307,0,0,0.99973,0.00208,0,0,1,-0.01331,0,0,0.99991,-0.02453,0,0,0.9997,-0.03283,0,0,0.99946,-0.03942,0,0,0.99922,-0.04625,0,0,0.99893,-0.05478,0,0,0.9985,-0.06575,0,0,0.99784,-0.07987,0,0,0.99681,-0.09665,0,0,0.99532,-0.1151,0,0,0.99335,-0.13545,0,0,0.99078,-0.15694,0,0,0.98761,-0.17932,0,0,0.98379,-0.20233,0,0,0.97932,-0.22499,0,0,0.97436,-0.24658,0,0,0.96912,-0.26663,0,0,0.9638,-0.28494,0,0,0.95855,-0.30104,0,0,0.95361,-0.31614,0,0,0.94871,-0.33207,0,0,0.94325,-0.321,0,0,0.94708,-0.31011,0,0,0.9507,-0.30034,0,0,0.95383,-0.29382,0,0,0.95586,-0.28985,0,0,0.95707,-0.28611,0,0,0.9582,-0.27978,0,0,0.96006,-0.26898,0,0,0.96314,-0.25178,0,0,0.96779,-0.22784,0,0,0.9737,-0.19635,0,0,0.98053,-0.15863,0,0,0.98734,-0.11534,0,0,0.99333,-0.06843,0,0,0.99766,-0.01941,0,0,0.99981,0.02966,0,0,0.99956,0.07695,0,0,0.99703,0.11801,0,0,0.99301,0.14656,0,0,0.9892,0.15766,0,0,0.98749,0.15284,0,0,0.98825,0.13641,0,0,0.99065,0.1134,0,0,0.99355,0.08912,0,0,0.99602],"upperarm_l.quaternion":[0.20578,0.01961,-0.09281,0.97399,0.2017,0.01922,-0.09289,0.97484,0.1953,0.01861,-0.09301,0.97615,0.18667,0.01779,-0.09317,0.97783,0.17596,0.01677,-0.09336,0.97982,0.16333,0.01556,-0.09357,0.982,0.14899,0.0142,-0.09379,0.98428,0.13318,0.01269,-0.094,0.98654,0.11617,0.01107,-0.09421,0.98869,0.09824,0.00936,-0.09439,0.99063,0.07971,0.0076,-0.09455,0.99229,0.06089,0.0058,-0.09468,0.99363,0.04211,0.00401,-0.09477,0.9946,0.02371,0.00226,-0.09483,0.99521,0.006,0.00057,-0.09486,0.99547,-0.01071,-0.00102,-0.09485,0.99543,-0.02613,-0.00249,-0.09482,0.99515,-0.03999,-0.00381,-0.09478,0.99469,-0.05205,-0.00496,-0.09473,0.99413,-0.06211,-0.00592,-0.09467,0.99355,-0.06999,-0.00667,-0.09462,0.99303,-0.07558,-0.0072,-0.09458,0.99262,-0.07877,-0.00751,-0.09456,0.99237,-0.07951,-0.00758,-0.09455,0.99231,-0.07778,-0.00741,-0.09457,0.99245,-0.07363,-0.00702,-0.0946,0.99276,-0.06711,-0.00639,-0.09464,0.99323,-0.05834,-0.00556,-0.09469,0.99378,-0.04745,-0.00452,-0.09475,0.99436,-0.03465,-0.0033,-0.0948,0.99489,-0.02014,-0.00192,-0.09484,0.99529,-0.00417,-0.0004,-0.09486,0.99548,0.01298,0.00124,-0.09485,0.99541,0.031,0.00295,-0.09481,0.99501,0.0496,0.00473,-0.09474,0.99425,0.06843,0.00652,-0.09463,0.99314,0.08718,0.00831,-0.09449,0.99167,0.1055,0.01005,-0.09432,0.98988,0.1231,0.01173,-0.09413,0.98785,0.13967,0.01331,-0.09392,0.98564,0.15491,0.01476,-0.0937,0.98336,0.1686,0.01606,-0.09349,0.98111,0.18048,0.0172,-0.09329,0.97899,0.19038,0.01814,-0.09311,0.97712,0.19813,0.01888,-0.09296,0.97557,0.20362,0.0194,-0.09285,0.97444,0.20675,0.0197,-0.09279,0.97379,0.20747,0.01977,-0.09277,0.97363,0.20578,0.01961,-0.09281,0.97399],"lowerarm_l.quaternion":[-0.15318,-0.12318,0.01925,0.9803,-0.15318,-0.12318,0.01925,0.9803,-0.15318,-0.12318,0.01925,0.9803,-0.15318,-0.12318,0.01925,0.9803,-0.15318,-0.12318,0.01925,0.9803,-0.15318,-0.12318,0.01925,0.9803,-0.15318,-0.12318,0.01925,0.9803,-0.15318,-0.12318,0.01925,0.9803,-0.15318,-0.12318,0.01925,0.9803,-0.15318,-0.12318,0.01925,0.9803,-0.15318,-0.12318,0.01925,0.9803,-0.15318,-0.12318,0.01925,0.9803,-0.15318,-0.12318,0.01925,0.9803,-0.15318,-0.12318,0.01925,0.9803,-0.15318,-0.12318,0.01925,0.9803,-0.15318,-0.12318,0.01925,0.9803,-0.15318,-0.12318,0.01925,0.9803,-0.15318,-0.12318,0.01925,0.9803,-0.15318,-0.12318,0.01925,0.9803,-0.15318,-0.12318,0.01925,0.9803,-0.15318,-0.12318,0.01925,0.9803,-0.15318,-0.12318,0.01925,0.9803,-0.15318,-0.12318,0.01925,0.9803,-0.15318,-0.12318,0.01925,0.9803,-0.15318,-0.12318,0.01925,0.9803,-0.15318,-0.12318,0.01925,0.9803,-0.15318,-0.12318,0.01925,0.9803,-0.15318,-0.12318,0.01925,0.9803,-0.15318,-0.12318,0.01925,0.9803,-0.15318,-0.12318,0.01925,0.9803,-0.15318,-0.12318,0.01925,0.9803,-0.15318,-0.12318,0.01925,0.9803,-0.15318,-0.12318,0.01925,0.9803,-0.15318,-0.12318,0.01925,0.9803,-0.15318,-0.12318,0.01925,0.9803,-0.15318,-0.12318,0.01925,0.9803,-0.15318,-0.12318,0.01925,0.9803,-0.15318,-0.12318,0.01925,0.9803,-0.15318,-0.12318,0.01925,0.9803,-0.15318,-0.12318,0.01925,0.9803,-0.15318,-0.12318,0.01925,0.9803,-0.15318,-0.12318,0.01925,0.9803,-0.15318,-0.12318,0.01925,0.9803,-0.15318,-0.12318,0.01925,0.9803,-0.15318,-0.12318,0.01925,0.9803,-0.15318,-0.12318,0.01925,0.9803,-0.15318,-0.12318,0.01925,0.9803,-0.15318,-0.12318,0.01925,0.9803,-0.15318,-0.12318,0.01925,0.9803],"thigh_r.quaternion":[0.02707,0.00816,0.06281,0.99763,0.03241,0.00732,0.05879,0.99772,0.00686,0.00818,0.05461,0.99845,-0.04245,0.01001,0.05033,0.99778,-0.10092,0.01191,0.04613,0.99375,-0.15886,0.01342,0.04214,0.98631,-0.2137,0.01452,0.03845,0.97603,-0.26563,0.01533,0.03521,0.96331,-0.31493,0.01596,0.0324,0.94843,-0.36116,0.01646,0.03004,0.93188,-0.40299,0.01696,0.02827,0.91461,-0.43859,0.01743,0.02703,0.89811,-0.46599,0.0179,0.02637,0.88421,-0.48352,0.01846,0.02636,0.87474,-0.48994,0.01908,0.02691,0.87113,-0.48439,0.01974,0.02803,0.87418,-0.46619,0.0204,0.02983,0.88395,-0.43518,0.02085,0.03227,0.89952,-0.39394,0.021,0.03534,0.91822,-0.35219,0.02109,0.03888,0.93488,-0.32451,0.02163,0.04246,0.94468,-0.31747,0.02304,0.04586,0.94688,-0.32652,0.0253,0.04909,0.94358,-0.34242,0.02805,0.05219,0.93768,-0.3566,0.03086,0.05531,0.93211,-0.39123,0.03499,0.05764,0.91782,-0.40343,0.03793,0.06054,0.91222,-0.40121,0.03995,0.06386,0.91288,-0.38861,0.04111,0.06744,0.91801,-0.36783,0.04143,0.07121,0.92624,-0.34031,0.04092,0.07505,0.93642,-0.30739,0.03959,0.07877,0.94749,-0.27078,0.03758,0.08225,0.95838,-0.23307,0.03511,0.08533,0.96807,-0.19772,0.03249,0.08774,0.97578,-0.16837,0.03014,0.08942,0.9812,-0.1478,0.02837,0.09031,0.98448,-0.13704,0.02731,0.09032,0.98606,-0.13513,0.0269,0.08961,0.9864,-0.13936,0.02689,0.08827,0.98593,-0.14609,0.02692,0.08633,0.98513,-0.15179,0.0267,0.08402,0.98447,-0.15374,0.02603,0.08142,0.98441,-0.15005,0.02477,0.07857,0.98524,-0.13927,0.0229,0.07559,0.9871,-0.11983,0.02042,0.0725,0.98993,-0.0893,0.01725,0.06932,0.99344,-0.04322,0.01328,0.0661,0.99679,0.02707,0.00816,0.06281,0.99763],"calf_r.quaternion":[0.24899,-0.00379,0.0144,0.96839,0.24634,-0.00433,0.01662,0.96903,0.28325,-0.00632,0.02093,0.9588,0.34891,-0.01001,0.02642,0.93673,0.42295,-0.015,0.03168,0.90548,0.49119,-0.02043,0.03574,0.87008,0.54879,-0.02555,0.03838,0.83469,0.59496,-0.02992,0.03982,0.80221,0.62983,-0.03329,0.04041,0.77497,0.65356,-0.03556,0.04049,0.75496,0.66613,-0.03666,0.04034,0.74384,0.6674,-0.03662,0.04013,0.74272,0.65711,-0.03544,0.03993,0.75191,0.63495,-0.0332,0.03967,0.77082,0.60058,-0.02998,0.03922,0.79804,0.55358,-0.02592,0.03831,0.83151,0.49366,-0.02117,0.03662,0.86863,0.42147,-0.01604,0.03386,0.90607,0.34164,-0.01116,0.03002,0.93928,0.26825,-0.00735,0.0257,0.96298,0.22056,-0.00511,0.02187,0.97512,0.2061,-0.00414,0.01902,0.97834,0.21764,-0.00392,0.0171,0.97587,0.24166,-0.00405,0.0159,0.97022,0.26521,-0.00418,0.01493,0.96407,0.33289,-0.00622,0.01745,0.94279,0.37031,-0.0075,0.01868,0.92869,0.38801,-0.00793,0.01873,0.92143,0.39151,-0.00757,0.01773,0.91997,0.38391,-0.00655,0.01573,0.92321,0.36724,-0.00506,0.01281,0.93002,0.3434,-0.00334,0.00915,0.93914,0.3148,-0.00167,0.00505,0.94914,0.28491,-0.00029,0.00098,0.95855,0.25826,0.00065,-0.00244,0.96607,0.23959,0.00117,-0.00473,0.97086,0.23248,0.00134,-0.00559,0.97258,0.23826,0.00119,-0.00484,0.97119,0.2557,0.0007,-0.00265,0.96675,0.28136,-0.0002,0.00068,0.9596,0.31052,-0.00154,0.00471,0.95055,0.33859,-0.00317,0.0088,0.94089,0.36197,-0.00486,0.01249,0.93209,0.37812,-0.00634,0.01547,0.9256,0.38502,-0.00735,0.01752,0.92271,0.38046,-0.00768,0.01855,0.92458,0.36113,-0.00722,0.01847,0.93231,0.32109,-0.00589,0.01713,0.94687,0.24899,-0.00379,0.0144,0.96839],"foot_r.quaternion":[-0.33207,0,0,0.94325,-0.321,0,0,0.94708,-0.31011,0,0,0.9507,-0.30034,0,0,0.95383,-0.29382,0,0,0.95586,-0.28985,0,0,0.95707,-0.28611,0,0,0.9582,-0.28002,0,0,0.95999,-0.26898,0,0,0.96314,-0.25178,0,0,0.96779,-0.22784,0,0,0.9737,-0.19635,0,0,0.98053,-0.15863,0,0,0.98734,-0.11534,0,0,0.99333,-0.06843,0,0,0.99766,-0.01941,0,0,0.99981,0.02966,0,0,0.99956,0.07671,0,0,0.99705,0.11777,0,0,0.99304,0.14632,0,0,0.98924,0.15766,0,0,0.98749,0.1526,0,0,0.98829,0.13617,0,0,0.99069,0.1134,0,0,0.99355,0.08912,0,0,0.99602,0.05137,0,0,0.99868,0.02307,0,0,0.99973,0.00208,0,0,1,-0.01331,0,0,0.99991,-0.02453,0,0,0.9997,-0.03283,0,0,0.99946,-0.03942,0,0,0.99922,-0.04625,0,0,0.99893,-0.05478,0,0,0.9985,-0.06575,0,0,0.99784,-0.07987,0,0,0.99681,-0.09665,0,0,0.99532,-0.1151,0,0,0.99335,-0.13545,0,0,0.99078,-0.15694,0,0,0.98761,-0.17932,0,0,0.98379,-0.20233,0,0,0.97932,-0.22499,0,0,0.97436,-0.24658,0,0,0.96912,-0.26663,0,0,0.9638,-0.28494,0,0,0.95855,-0.30104,0,0,0.95361,-0.31614,0,0,0.94871,-0.33207,0,0,0.94325],"upperarm_r.quaternion":[-0.07778,0.00741,0.09457,0.99245,-0.07363,0.00702,0.0946,0.99276,-0.06711,0.00639,0.09464,0.99323,-0.05834,0.00556,0.09469,0.99378,-0.04745,0.00452,0.09475,0.99436,-0.03465,0.0033,0.0948,0.99489,-0.02014,0.00192,0.09484,0.99529,-0.00417,0.0004,0.09486,0.99548,0.01298,-0.00124,0.09485,0.99541,0.031,-0.00295,0.09481,0.99501,0.0496,-0.00473,0.09474,0.99425,0.06843,-0.00652,0.09463,0.99314,0.08718,-0.00831,0.09449,0.99167,0.1055,-0.01005,0.09432,0.98988,0.1231,-0.01173,0.09413,0.98785,0.13967,-0.01331,0.09392,0.98564,0.15491,-0.01476,0.0937,0.98336,0.1686,-0.01606,0.09349,0.98111,0.18048,-0.0172,0.09329,0.97899,0.19038,-0.01814,0.09311,0.97712,0.19813,-0.01888,0.09296,0.97557,0.20362,-0.0194,0.09285,0.97444,0.20675,-0.0197,0.09279,0.97379,0.20747,-0.01977,0.09277,0.97363,0.20578,-0.01961,0.09281,0.97399,0.2017,-0.01922,0.09289,0.97484,0.1953,-0.01861,0.09301,0.97615,0.18667,-0.01779,0.09317,0.97783,0.17596,-0.01677,0.09336,0.97982,0.16333,-0.01556,0.09357,0.982,0.14899,-0.0142,0.09379,0.98428,0.13318,-0.01269,0.094,0.98654,0.11617,-0.01107,0.09421,0.98869,0.09824,-0.00936,0.09439,0.99063,0.07971,-0.0076,0.09455,0.99229,0.06089,-0.0058,0.09468,0.99363,0.04211,-0.00401,0.09477,0.9946,0.02371,-0.00226,0.09483,0.99521,0.006,-0.00057,0.09486,0.99547,-0.01071,0.00102,0.09485,0.99543,-0.02613,0.00249,0.09482,0.99515,-0.03999,0.00381,0.09478,0.99469,-0.05205,0.00496,0.09473,0.99413,-0.06211,0.00592,0.09467,0.99355,-0.06999,0.00667,0.09462,0.99303,-0.07558,0.0072,0.09458,0.99262,-0.07877,0.00751,0.09456,0.99237,-0.07951,0.00758,0.09455,0.99231,-0.07778,0.00741,0.09457,0.99245],"lowerarm_r.quaternion":[-0.15318,0.12318,-0.01925,0.9803,-0.15318,0.12318,-0.01925,0.9803,-0.15318,0.12318,-0.01925,0.9803,-0.15318,0.12318,-0.01925,0.9803,-0.15318,0.12318,-0.01925,0.9803,-0.15318,0.12318,-0.01925,0.9803,-0.15318,0.12318,-0.01925,0.9803,-0.15318,0.12318,-0.01925,0.9803,-0.15318,0.12318,-0.01925,0.9803,-0.15318,0.12318,-0.01925,0.9803,-0.15318,0.12318,-0.01925,0.9803,-0.15318,0.12318,-0.01925,0.9803,-0.15318,0.12318,-0.01925,0.9803,-0.15318,0.12318,-0.01925,0.9803,-0.15318,0.12318,-0.01925,0.9803,-0.15318,0.12318,-0.01925,0.9803,-0.15318,0.12318,-0.01925,0.9803,-0.15318,0.12318,-0.01925,0.9803,-0.15318,0.12318,-0.01925,0.9803,-0.15318,0.12318,-0.01925,0.9803,-0.15318,0.12318,-0.01925,0.9803,-0.15318,0.12318,-0.01925,0.9803,-0.15318,0.12318,-0.01925,0.9803,-0.15318,0.12318,-0.01925,0.9803,-0.15318,0.12318,-0.01925,0.9803,-0.15318,0.12318,-0.01925,0.9803,-0.15318,0.12318,-0.01925,0.9803,-0.15318,0.12318,-0.01925,0.9803,-0.15318,0.12318,-0.01925,0.9803,-0.15318,0.12318,-0.01925,0.9803,-0.15318,0.12318,-0.01925,0.9803,-0.15318,0.12318,-0.01925,0.9803,-0.15318,0.12318,-0.01925,0.9803,-0.15318,0.12318,-0.01925,0.9803,-0.15318,0.12318,-0.01925,0.9803,-0.15318,0.12318,-0.01925,0.9803,-0.15318,0.12318,-0.01925,0.9803,-0.15318,0.12318,-0.01925,0.9803,-0.15318,0.12318,-0.01925,0.9803,-0.15318,0.12318,-0.01925,0.9803,-0.15318,0.12318,-0.01925,0.9803,-0.15318,0.12318,-0.01925,0.9803,-0.15318,0.12318,-0.01925,0.9803,-0.15318,0.12318,-0.01925,0.9803,-0.15318,0.12318,-0.01925,0.9803,-0.15318,0.12318,-0.01925,0.9803,-0.15318,0.12318,-0.01925,0.9803,-0.15318,0.12318,-0.01925,0.9803,-0.15318,0.12318,-0.01925,0.9803],"spine_01.quaternion":[0.05483,0.07183,0.00395,0.9959,0.05495,0.07113,0.00555,0.99594,0.05506,0.06921,0.00704,0.99606,0.05517,0.06611,0.00842,0.99625,0.05525,0.06188,0.00965,0.99651,0.05531,0.05658,0.01072,0.99681,0.05535,0.05033,0.01161,0.99713,0.05535,0.0432,0.0123,0.99746,0.05532,0.03534,0.01278,0.99776,0.05527,0.02687,0.01304,0.99802,0.05518,0.01794,0.01308,0.99823,0.05508,0.0087,0.01289,0.99836,0.05497,-0.00069,0.01248,0.99841,0.05485,-0.01006,0.01186,0.99837,0.05473,-0.01927,0.01103,0.99825,0.05463,-0.02814,0.01001,0.99806,0.05454,-0.03653,0.00882,0.9978,0.05448,-0.04429,0.00748,0.9975,0.05445,-0.0513,0.00602,0.99718,0.05445,-0.05742,0.00445,0.99685,0.05448,-0.06256,0.0028,0.99655,0.05453,-0.06663,0.00111,0.99629,0.05461,-0.06956,-0.0006,0.99608,0.05472,-0.0713,-0.0023,0.99595,0.05483,-0.07183,-0.00395,0.9959,0.05495,-0.07113,-0.00555,0.99594,0.05506,-0.06921,-0.00704,0.99606,0.05517,-0.06611,-0.00842,0.99625,0.05525,-0.06188,-0.00965,0.99651,0.05531,-0.05658,-0.01072,0.99681,0.05535,-0.05033,-0.01161,0.99713,0.05535,-0.0432,-0.0123,0.99746,0.05532,-0.03534,-0.01278,0.99776,0.05527,-0.02687,-0.01304,0.99802,0.05518,-0.01794,-0.01308,0.99823,0.05508,-0.0087,-0.01289,0.99836,0.05497,0.00069,-0.01248,0.99841,0.05485,0.01006,-0.01186,0.99837,0.05473,0.01927,-0.01103,0.99825,0.05463,0.02814,-0.01001,0.99806,0.05454,0.03653,-0.00882,0.9978,0.05448,0.04429,-0.00748,0.9975,0.05445,0.0513,-0.00602,0.99718,0.05445,0.05742,-0.00445,0.99685,0.05448,0.06256,-0.0028,0.99655,0.05453,0.06663,-0.00111,0.99629,0.05461,0.06956,0.0006,0.99608,0.05472,0.0713,0.0023,0.99595,0.05483,0.07183,0.00395,0.9959],"neck_01.quaternion":[-0.02496,-0.05246,0.00131,0.99831,-0.02496,-0.05201,0.0013,0.99833,-0.02497,-0.05067,0.00127,0.9984,-0.02497,-0.04847,0.00121,0.99851,-0.02497,-0.04544,0.00114,0.99865,-0.02498,-0.04163,0.00104,0.99882,-0.02498,-0.0371,0.00093,0.999,-0.02498,-0.03194,0.0008,0.99918,-0.02499,-0.02624,0.00066,0.99934,-0.02499,-0.02008,0.0005,0.99949,-0.025,-0.01358,0.00034,0.9996,-0.025,-0.00685,0.00017,0.99966,-0.025,0,0,0.99969,-0.025,0.00685,-0.00017,0.99966,-0.025,0.01358,-0.00034,0.9996,-0.02499,0.02008,-0.0005,0.99949,-0.02499,0.02624,-0.00066,0.99934,-0.02498,0.03194,-0.0008,0.99918,-0.02498,0.0371,-0.00093,0.999,-0.02498,0.04163,-0.00104,0.99882,-0.02497,0.04544,-0.00114,0.99865,-0.02497,0.04847,-0.00121,0.99851,-0.02497,0.05067,-0.00127,0.9984,-0.02496,0.05201,-0.0013,0.99833,-0.02496,0.05246,-0.00131,0.99831,-0.02496,0.05201,-0.0013,0.99833,-0.02497,0.05067,-0.00127,0.9984,-0.02497,0.04847,-0.00121,0.99851,-0.02497,0.04544,-0.00114,0.99865,-0.02498,0.04163,-0.00104,0.99882,-0.02498,0.0371,-0.00093,0.999,-0.02498,0.03194,-0.0008,0.99918,-0.02499,0.02624,-0.00066,0.99934,-0.02499,0.02008,-0.0005,0.99949,-0.025,0.01358,-0.00034,0.9996,-0.025,0.00685,-0.00017,0.99966,-0.025,0,0,0.99969,-0.025,-0.00685,0.00017,0.99966,-0.025,-0.01358,0.00034,0.9996,-0.02499,-0.02008,0.0005,0.99949,-0.02499,-0.02624,0.00066,0.99934,-0.02498,-0.03194,0.0008,0.99918,-0.02498,-0.0371,0.00093,0.999,-0.02498,-0.04163,0.00104,0.99882,-0.02497,-0.04544,0.00114,0.99865,-0.02497,-0.04847,0.00121,0.99851,-0.02497,-0.05067,0.00127,0.9984,-0.02496,-0.05201,0.0013,0.99833,-0.02496,-0.05246,0.00131,0.99831]},{"pelvis.position":[0.00012,-0.03891,0.01981,0.00281,-0.04373,0.01981,0.00537,-0.04824,0.01981,0.00785,-0.05207,0.01981,0.01018,-0.05496,0.01981,0.01234,-0.05673,0.01981,0.01432,-0.05724,0.01981,0.01602,-0.05646,0.01981,0.01747,-0.05443,0.01981,0.01864,-0.05131,0.01981,0.01946,-0.04729,0.01981,0.01997,-0.04265,0.01981,0.02016,-0.0377,0.01981,0.01997,-0.02994,0.01981,0.01946,-0.01851,0.01981,0.01864,-0.00555,0.01981,0.01747,0.00621,0.01981,0.01602,0.01422,0.01981,0.01432,0.01668,0.01981,0.01234,0.01302,0.01981,0.01018,0.00407,0.01981,0.00785,-0.00818,0.01981,0.00537,-0.02107,0.01981,0.00281,-0.03196,0.01981,0.00021,-0.03885,0.01981,-0.00239,-0.04373,0.01981,-0.00495,-0.04824,0.01981,-0.00742,-0.05207,0.01981,-0.00975,-0.05496,0.01981,-0.01192,-0.05673,0.01981,-0.0139,-0.05724,0.01981,-0.0156,-0.05646,0.01981,-0.01705,-0.05443,0.01981,-0.01822,-0.05131,0.01981,-0.01904,-0.04729,0.01981,-0.01955,-0.04265,0.01981,-0.01974,-0.0377,0.01981,-0.01955,-0.02994,0.01981,-0.01904,-0.01851,0.01981,-0.01822,-0.00555,0.01981,-0.01705,0.00621,0.01981,-0.0156,0.01422,0.01981,-0.0139,0.01668,0.01981,-0.01192,0.01302,0.01981,-0.00975,0.00407,0.01981,-0.00742,-0.00818,0.01981,-0.00495,-0.02107,0.01981,-0.00239,-0.03196,0.01981,0.00021,-0.03885,0.01981],"thigh_l.quaternion":[-0.36427,-0.04933,-0.08468,0.92612,-0.4511,-0.05957,-0.08308,0.8866,-0.48181,-0.06492,-0.08412,0.86981,-0.48826,-0.06806,-0.08663,0.86572,-0.48026,-0.06964,-0.09006,0.86971,-0.46148,-0.06986,-0.0942,0.87937,-0.43343,-0.06873,-0.09886,0.89311,-0.39662,-0.06617,-0.10381,0.90969,-0.35067,-0.0621,-0.10895,0.92806,-0.29404,-0.05627,-0.11416,0.94728,-0.22267,-0.04813,-0.11923,0.96638,-0.12562,-0.0363,-0.12419,0.98361,0.03011,-0.01644,-0.12864,0.9911,0.17539,0.00262,-0.12936,0.97596,0.22792,0.00954,-0.12822,0.96515,0.23969,0.01099,-0.1268,0.96247,0.2512,0.01231,-0.1248,0.95978,0.26258,0.01352,-0.12236,0.95702,0.21184,0.00689,-0.12021,0.96986,0.02673,-0.01525,-0.11628,0.99274,-0.09049,-0.02796,-0.11036,0.98937,-0.23179,-0.04203,-0.10184,0.96651,-0.22616,-0.03993,-0.09848,0.96828,-0.27862,-0.04342,-0.09255,0.95494,-0.33009,-0.04632,-0.08652,0.93883,-0.38453,-0.04899,-0.08028,0.91831,-0.44317,-0.0515,-0.07385,0.89191,-0.50457,-0.05361,-0.06744,0.85906,-0.56526,-0.05432,-0.06217,0.82077,-0.50728,-0.04909,-0.06202,0.85814,-0.50727,-0.04704,-0.0597,0.85843,-0.76964,-0.06413,-0.03557,0.63425,-0.72237,-0.06093,-0.03676,0.68783,-0.71898,-0.05965,-0.03543,0.69156,-0.7152,-0.05963,-0.03326,0.69558,-0.54878,-0.04287,-0.05173,0.83326,-0.50769,-0.04101,-0.05278,0.85894,-0.50767,-0.04121,-0.053,0.85893,-0.54914,-0.04344,-0.05229,0.83296,-0.35829,-0.03395,-0.0603,0.93104,-0.23976,-0.02723,-0.06561,0.96823,-0.23894,-0.02807,-0.06772,0.96826,-0.23501,-0.02885,-0.07029,0.96902,-0.2439,-0.03073,-0.07287,0.96657,-0.24052,-0.03184,-0.07609,0.96713,-0.21791,-0.03147,-0.08019,0.97216,-0.21311,-0.03254,-0.08395,0.97287,-0.24828,-0.03716,-0.0864,0.96411,-0.36382,-0.04936,-0.08482,0.92629],"calf_l.quaternion":[0.26539,0.00061,-0.00222,0.96414,0.42611,0.0093,-0.01983,0.90441,0.5098,0.01806,-0.03048,0.85956,0.55968,0.02519,-0.03716,0.82749,0.59002,0.03044,-0.04138,0.80575,0.60643,0.03365,-0.04373,0.79322,0.61127,0.03465,-0.04447,0.78941,0.6052,0.03334,-0.04354,0.79418,0.58752,0.02961,-0.04063,0.80765,0.55582,0.02342,-0.03508,0.83023,0.50436,0.01485,-0.02563,0.86299,0.41856,0.00443,-0.00971,0.90813,0.25495,-0.00459,0.0173,0.96679,0.08225,-0.00344,0.03653,0.99594,0.02341,-0.00154,0.03982,0.99893,0.02326,-0.00152,0.0388,0.99898,0.02317,-0.00147,0.03732,0.99903,0.02312,-0.00141,0.0355,0.9991,0.10776,-0.00336,0.02769,0.99379,0.36431,0.00217,-0.00552,0.93126,0.52665,0.01989,-0.03212,0.84924,0.33419,0.00153,-0.00434,0.94249,0.70443,0.0558,-0.05475,0.70545,0.75869,0.06967,-0.05727,0.64518,0.79878,0.08006,-0.05686,0.59355,0.82978,0.0876,-0.05495,0.54842,0.85395,0.0927,-0.05234,0.50935,0.87142,0.09532,-0.04962,0.47863,0.88219,0.09486,-0.04698,0.45884,0.88733,0.09579,-0.04585,0.44874,0.87832,0.0914,-0.04635,0.46696,0.87627,0.09162,-0.04746,0.47064,0.85269,0.08645,-0.05029,0.51275,0.82263,0.0792,-0.05242,0.56058,0.78465,0.07209,-0.0549,0.61328,0.73824,0.0545,-0.04858,0.67057,0.69077,0.04673,-0.04792,0.71997,0.60976,0.03415,-0.04371,0.79064,0.46298,0.01686,-0.03194,0.88563,0.18315,0.00249,-0.01305,0.983,0.02468,0.00015,-0.005,0.99968,0.02478,0.0001,-0.00326,0.99969,0.02492,0.00004,-0.00121,0.99969,0.02508,-0.00003,0.00117,0.99968,0.02529,-0.00011,0.00378,0.99967,0.02549,-0.0002,0.00659,0.99965,0.02575,-0.00028,0.00958,0.99962,0.09113,-0.00089,0.00951,0.99579,0.2648,0.00057,-0.00208,0.9643],"foot_l.quaternion":[0.09908,0,0,0.99508,0.00891,0,0,0.99996,-0.05819,0,0,0.99831,-0.1117,0,0,0.99374,-0.15622,0,0,0.98772,-0.19347,0,0,0.98111,-0.22475,0,0,0.97442,-0.25012,0,0,0.96821,-0.27063,0,0,0.96268,-0.28634,0,0,0.95813,-0.29871,0,0,0.95434,-0.3115,0,0,0.95025,-0.33668,0,0,0.94162,-0.33392,0,0,0.9426,-0.31868,0,0,0.94786,-0.30663,0,0,0.95183,-0.29428,0,0,0.95572,-0.28213,0,0,0.95938,-0.26687,0,0,0.96373,-0.23354,0,0,0.97235,-0.2352,0,0,0.97195,0.14801,0,0,0.98899,-0.27603,0,0,0.96115,-0.29265,0,0,0.95622,-0.30058,0,0,0.95376,-0.30151,0,0,0.95346,-0.29498,0,0,0.9555,-0.27838,0,0,0.96047,-0.24965,0,0,0.96834,-0.29755,0,0,0.95471,-0.2758,0,0,0.96122,-0.02722,0,0,0.99963,-0.0421,0,0,0.99911,0.00452,0,0,0.99999,0.05673,0,0,0.99839,-0.03112,0,0,0.99952,-0.00745,0,0,0.99997,0.08401,0,0,0.99647,0.26993,0,0,0.96288,0.39326,0,0,0.91943,0.42622,0,0,0.90462,0.39976,0,0,0.91662,0.36979,0,0,0.92911,0.35112,0,0,0.93633,0.321,0,0,0.94708,0.27157,0,0,0.96242,0.239,0,0,0.97102,0.1846,0,0,0.98281,0.09908,0,0,0.99508],"hand_l.quaternion":[-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583],"index_01_l.quaternion":[0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826],"index_02_l.quaternion":[0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094],"index_03_l.quaternion":[0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233],"middle_01_l.quaternion":[0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826],"middle_02_l.quaternion":[0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094],"middle_03_l.quaternion":[0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233],"ring_01_l.quaternion":[0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826],"ring_02_l.quaternion":[0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094],"ring_03_l.quaternion":[0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233],"pinky_01_l.quaternion":[0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826],"pinky_02_l.quaternion":[0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094],"pinky_03_l.quaternion":[0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233],"upperarm_l.quaternion":[0.28365,0.26656,-0.24215,0.88874,0.27507,0.25822,-0.25312,0.89084,0.26391,0.24741,-0.26497,0.89383,0.25043,0.23437,-0.27726,0.89749,0.23496,0.21945,-0.28935,0.90161,0.21785,0.20297,-0.301,0.90595,0.19945,0.18528,-0.31183,0.9103,0.18024,0.16683,-0.32139,0.91454,0.16052,0.14792,-0.32965,0.91852,0.14066,0.12889,-0.33645,0.92217,0.12103,0.11011,-0.34166,0.92547,0.10185,0.09178,-0.3454,0.92838,0.08338,0.07415,-0.34776,0.93092,0.06583,0.05741,-0.34878,0.93313,0.04936,0.04172,-0.34866,0.93502,0.03414,0.02724,-0.34756,0.93664,0.02027,0.01406,-0.34558,0.93807,0.00795,0.00236,-0.34293,0.93933,-0.00268,-0.00772,-0.33973,0.94049,-0.01154,-0.01611,-0.33608,0.94162,-0.01842,-0.0226,-0.33213,0.94278,-0.02318,-0.02707,-0.32794,0.94403,-0.02574,-0.02944,-0.32356,0.9454,-0.02593,-0.02955,-0.31905,0.94692,-0.02368,-0.02734,-0.31443,0.94859,-0.01892,-0.02273,-0.3097,0.95038,-0.01164,-0.01573,-0.30483,0.95221,-0.0019,-0.00637,-0.29978,0.95398,0.01033,0.00536,-0.29456,0.95556,0.02483,0.01926,-0.28908,0.95679,0.04141,0.03514,-0.28328,0.9575,0.05993,0.05288,-0.2772,0.95748,0.07999,0.07209,-0.27075,0.95661,0.10122,0.09242,-0.26395,0.95475,0.12331,0.11357,-0.25691,0.95178,0.14572,0.13503,-0.24966,0.94774,0.16799,0.15637,-0.24234,0.94266,0.18965,0.17711,-0.23523,0.93666,0.21021,0.1968,-0.22851,0.92998,0.22923,0.21501,-0.22248,0.92289,0.24625,0.2313,-0.21752,0.91572,0.26097,0.24538,-0.21391,0.90881,0.27312,0.25699,-0.21194,0.90246,0.2824,0.26582,-0.21189,0.89705,0.28874,0.27183,-0.2139,0.89274,0.29206,0.27493,-0.21805,0.8897,0.29224,0.27501,-0.22424,0.88808,0.28942,0.2722,-0.23236,0.88778,0.28365,0.26656,-0.24215,0.88874],"lowerarm_l.quaternion":[-0.33229,-0.49451,-0.1331,0.79204,-0.33584,-0.49216,-0.12867,0.79274,-0.34016,-0.4894,-0.12337,0.79345,-0.34519,-0.48637,-0.11733,0.79405,-0.35074,-0.48333,-0.1109,0.7944,-0.35685,-0.48035,-0.10411,0.79441,-0.36341,-0.47756,-0.09712,0.794,-0.3702,-0.47518,-0.09027,0.7931,-0.37722,-0.47319,-0.08356,0.79172,-0.38429,-0.47164,-0.07715,0.78989,-0.39122,-0.47059,-0.07122,0.78767,-0.3979,-0.46995,-0.06579,0.78517,-0.40419,-0.46968,-0.06094,0.78251,-0.40994,-0.46972,-0.05672,0.77981,-0.41504,-0.47,-0.05317,0.77718,-0.41942,-0.47049,-0.0503,0.77473,-0.42304,-0.47109,-0.04809,0.77252,-0.42585,-0.47183,-0.04658,0.77062,-0.42782,-0.4727,-0.04579,0.76904,-0.42903,-0.47361,-0.04559,0.76782,-0.42943,-0.47464,-0.04608,0.76693,-0.42902,-0.47578,-0.04726,0.76638,-0.42793,-0.47692,-0.04893,0.76618,-0.42608,-0.47813,-0.05123,0.7663,-0.4235,-0.47938,-0.0541,0.76676,-0.4203,-0.48054,-0.05735,0.76756,-0.4164,-0.48165,-0.06108,0.76869,-0.41185,-0.48268,-0.06523,0.77016,-0.40676,-0.48352,-0.06964,0.77195,-0.40111,-0.48424,-0.07437,0.77401,-0.39497,-0.48484,-0.07937,0.77629,-0.38848,-0.48532,-0.08453,0.77872,-0.38172,-0.48577,-0.08988,0.78118,-0.3748,-0.48626,-0.09536,0.78357,-0.36791,-0.48684,-0.10089,0.78578,-0.36117,-0.48759,-0.10645,0.7877,-0.35473,-0.48857,-0.11197,0.78926,-0.34872,-0.48978,-0.11733,0.79041,-0.34326,-0.49119,-0.12245,0.79114,-0.33845,-0.49275,-0.1272,0.7915,-0.33436,-0.49435,-0.13145,0.79155,-0.33105,-0.49586,-0.13505,0.79139,-0.32859,-0.49714,-0.13785,0.79112,-0.32697,-0.49808,-0.13977,0.79087,-0.32626,-0.49854,-0.14065,0.79072,-0.32646,-0.49843,-0.14041,0.79074,-0.32751,-0.49774,-0.13911,0.79097,-0.32947,-0.49643,-0.13666,0.79141,-0.33229,-0.49451,-0.1331,0.79204],"thigh_r.quaternion":[-0.33012,0.04664,0.08708,0.93876,-0.38455,0.04926,0.0807,0.91825,-0.44318,0.0518,0.07425,0.89185,-0.50458,0.05394,0.06782,0.859,-0.56527,0.0547,0.0625,0.82072,-0.50728,0.04943,0.0624,0.85809,-0.50727,0.04737,0.06007,0.85838,-0.77,0.06457,0.0358,0.63376,-0.72257,0.06132,0.03707,0.68758,-0.71897,0.06004,0.03573,0.69152,-0.49794,0.04157,0.05436,0.86451,-0.54819,0.04321,0.0521,0.83361,-0.50765,0.04134,0.05316,0.85893,-0.50763,0.04154,0.05338,0.85891,-0.54912,0.04379,0.05265,0.83293,-0.35838,0.03421,0.06073,0.93097,-0.23975,0.02742,0.06607,0.9682,-0.23895,0.02827,0.06818,0.96822,-0.23502,0.02905,0.07075,0.96898,-0.24381,0.03092,0.07333,0.96655,-0.2404,0.03203,0.07656,0.96712,-0.21791,0.03166,0.08065,0.97211,-0.21308,0.03272,0.08441,0.97283,-0.24834,0.03737,0.08685,0.96405,-0.3638,0.04962,0.08525,0.92624,-0.45105,0.05988,0.08349,0.88657,-0.48176,0.06524,0.08451,0.86977,-0.48821,0.06838,0.08702,0.86568,-0.48022,0.06996,0.09045,0.86966,-0.46144,0.07017,0.0946,0.87932,-0.43339,0.06903,0.09927,0.89306,-0.39658,0.06645,0.10424,0.90964,-0.35063,0.06235,0.10939,0.92801,-0.294,0.0565,0.11461,0.94723,-0.22261,0.04831,0.1197,0.96632,-0.12555,0.03643,0.12468,0.98355,0.03017,0.01649,0.12915,0.99103,0.1754,-0.00263,0.12987,0.97589,0.22794,-0.00959,0.12873,0.96508,0.23971,-0.01104,0.1273,0.9624,0.25122,-0.01236,0.12531,0.95971,0.2626,-0.01358,0.12287,0.95695,0.21182,-0.00693,0.12071,0.9698,0.02678,0.01531,0.11678,0.99268,-0.09046,0.02808,0.11085,0.98931,-0.23182,0.04223,0.1023,0.96644,-0.22615,0.04012,0.09894,0.96822,-0.27863,0.04364,0.093,0.95489,-0.3301,0.04657,0.08696,0.93878],"calf_r.quaternion":[0.79877,-0.0803,0.057,0.59353,0.82973,-0.08781,0.05506,0.54846,0.8539,-0.09294,0.05246,0.50938,0.87137,-0.09559,0.04975,0.47865,0.88214,-0.09516,0.04712,0.45887,0.88723,-0.09607,0.04598,0.44886,0.87823,-0.09167,0.04648,0.46706,0.87558,-0.0917,0.04766,0.4719,0.85279,-0.08667,0.05038,0.51254,0.82259,-0.07937,0.05253,0.56061,0.78308,-0.06493,0.04994,0.6165,0.7382,-0.05462,0.0487,0.67061,0.69077,-0.04679,0.04798,0.71997,0.60983,-0.03416,0.04372,0.79059,0.46298,-0.0168,0.03182,0.88564,0.18331,-0.00243,0.01274,0.98297,0.0247,-0.00014,0.00462,0.99968,0.02481,-0.00009,0.00288,0.99969,0.02494,-0.00002,0.00083,0.99969,0.02511,0.00005,-0.00156,0.99968,0.02532,0.00012,-0.00417,0.99967,0.02553,0.00021,-0.00697,0.99965,0.02578,0.00029,-0.00997,0.99962,0.09124,0.00092,-0.00987,0.99578,0.26482,-0.00049,0.0018,0.9643,0.42607,-0.00922,0.01966,0.90443,0.50976,-0.018,0.03038,0.85959,0.55963,-0.02515,0.03711,0.82753,0.58997,-0.03042,0.04135,0.80579,0.60637,-0.03363,0.04372,0.79326,0.61121,-0.03464,0.04446,0.78946,0.60514,-0.03332,0.04352,0.79423,0.58746,-0.02958,0.0406,0.80769,0.55576,-0.02336,0.03502,0.83028,0.50429,-0.01478,0.02551,0.86303,0.41849,-0.00433,0.00952,0.90816,0.2549,0.00467,-0.01761,0.9668,0.08224,0.00348,-0.03692,0.99592,0.02338,0.00156,-0.04023,0.99892,0.02323,0.00153,-0.0392,0.99896,0.02314,0.00149,-0.03772,0.99902,0.02308,0.00143,-0.0359,0.99909,0.10777,0.0034,-0.02807,0.99377,0.36426,-0.00208,0.00529,0.93128,0.52659,-0.01983,0.03203,0.84928,0.33332,-0.0014,0.00398,0.94281,0.70438,-0.05586,0.05481,0.70549,0.75864,-0.0698,0.05736,0.64522,0.79873,-0.08023,0.05697,0.59359],"foot_r.quaternion":[-0.30058,0,0,0.95376,-0.30151,0,0,0.95346,-0.29498,0,0,0.9555,-0.27838,0,0,0.96047,-0.24965,0,0,0.96834,-0.29755,0,0,0.95471,-0.27556,0,0,0.96128,-0.02527,0,0,0.99968,-0.0421,0,0,0.99911,0.00452,0,0,0.99999,-0.12722,0,0,0.99187,-0.03161,0,0,0.9995,-0.00745,0,0,0.99997,0.08401,0,0,0.99647,0.26993,0,0,0.96288,0.39326,0,0,0.91943,0.42622,0,0,0.90462,0.39976,0,0,0.91662,0.36979,0,0,0.92911,0.35089,0,0,0.93642,0.32077,0,0,0.94716,0.27157,0,0,0.96242,0.239,0,0,0.97102,0.1846,0,0,0.98281,0.09908,0,0,0.99508,0.00891,0,0,0.99996,-0.05819,0,0,0.99831,-0.1117,0,0,0.99374,-0.15598,0,0,0.98776,-0.19347,0,0,0.98111,-0.22451,0,0,0.97447,-0.25012,0,0,0.96821,-0.2704,0,0,0.96275,-0.28611,0,0,0.9582,-0.29848,0,0,0.95442,-0.3115,0,0,0.95025,-0.33668,0,0,0.94162,-0.33392,0,0,0.9426,-0.31868,0,0,0.94786,-0.30663,0,0,0.95183,-0.29428,0,0,0.95572,-0.28213,0,0,0.95938,-0.26687,0,0,0.96373,-0.23354,0,0,0.97235,-0.2352,0,0,0.97195,0.14898,0,0,0.98884,-0.2758,0,0,0.96122,-0.29242,0,0,0.95629,-0.30058,0,0,0.95376],"hand_r.quaternion":[-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583],"index_01_r.quaternion":[0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826],"index_02_r.quaternion":[0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094],"index_03_r.quaternion":[0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233],"middle_01_r.quaternion":[0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826],"middle_02_r.quaternion":[0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094],"middle_03_r.quaternion":[0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233],"ring_01_r.quaternion":[0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826],"ring_02_r.quaternion":[0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094],"ring_03_r.quaternion":[0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233],"pinky_01_r.quaternion":[0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826],"pinky_02_r.quaternion":[0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094],"pinky_03_r.quaternion":[0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233],"upperarm_r.quaternion":[-0.02368,0.02734,0.31443,0.94859,-0.01892,0.02273,0.3097,0.95038,-0.01164,0.01573,0.30483,0.95221,-0.0019,0.00637,0.29978,0.95398,0.01033,-0.00536,0.29456,0.95556,0.02483,-0.01926,0.28908,0.95679,0.04141,-0.03514,0.28328,0.9575,0.05993,-0.05288,0.2772,0.95748,0.07999,-0.07209,0.27075,0.95661,0.10122,-0.09242,0.26395,0.95475,0.12331,-0.11357,0.25691,0.95178,0.14572,-0.13503,0.24966,0.94774,0.16799,-0.15637,0.24234,0.94266,0.18965,-0.17711,0.23523,0.93666,0.21021,-0.1968,0.22851,0.92998,0.22923,-0.21501,0.22248,0.92289,0.24625,-0.2313,0.21752,0.91572,0.26097,-0.24538,0.21391,0.90881,0.27312,-0.25699,0.21194,0.90246,0.2824,-0.26582,0.21189,0.89705,0.28874,-0.27183,0.2139,0.89274,0.29206,-0.27493,0.21805,0.8897,0.29224,-0.27501,0.22424,0.88808,0.28942,-0.2722,0.23236,0.88778,0.28365,-0.26656,0.24215,0.88874,0.27507,-0.25822,0.25312,0.89084,0.26391,-0.24741,0.26497,0.89383,0.25043,-0.23437,0.27726,0.89749,0.23496,-0.21945,0.28935,0.90161,0.21785,-0.20297,0.301,0.90595,0.19945,-0.18528,0.31183,0.9103,0.18024,-0.16683,0.32139,0.91454,0.16052,-0.14792,0.32965,0.91852,0.14066,-0.12889,0.33645,0.92217,0.12103,-0.11011,0.34166,0.92547,0.10185,-0.09178,0.3454,0.92838,0.08338,-0.07415,0.34776,0.93092,0.06583,-0.05741,0.34878,0.93313,0.04936,-0.04172,0.34866,0.93502,0.03414,-0.02724,0.34756,0.93664,0.02027,-0.01406,0.34558,0.93807,0.00795,-0.00236,0.34293,0.93933,-0.00268,0.00772,0.33973,0.94049,-0.01154,0.01611,0.33608,0.94162,-0.01842,0.0226,0.33213,0.94278,-0.02318,0.02707,0.32794,0.94403,-0.02574,0.02944,0.32356,0.9454,-0.02593,0.02955,0.31905,0.94692,-0.02368,0.02734,0.31443,0.94859],"lowerarm_r.quaternion":[-0.4235,0.47938,0.0541,0.76676,-0.4203,0.48054,0.05735,0.76756,-0.4164,0.48165,0.06108,0.76869,-0.41185,0.48268,0.06523,0.77016,-0.40676,0.48352,0.06964,0.77195,-0.40111,0.48424,0.07437,0.77401,-0.39497,0.48484,0.07937,0.77629,-0.38848,0.48532,0.08453,0.77872,-0.38172,0.48577,0.08988,0.78118,-0.3748,0.48626,0.09536,0.78357,-0.36791,0.48684,0.10089,0.78578,-0.36117,0.48759,0.10645,0.7877,-0.35473,0.48857,0.11197,0.78926,-0.34872,0.48978,0.11733,0.79041,-0.34326,0.49119,0.12245,0.79114,-0.33845,0.49275,0.1272,0.7915,-0.33436,0.49435,0.13145,0.79155,-0.33105,0.49586,0.13505,0.79139,-0.32859,0.49714,0.13785,0.79112,-0.32697,0.49808,0.13977,0.79087,-0.32626,0.49854,0.14065,0.79072,-0.32646,0.49843,0.14041,0.79074,-0.32751,0.49774,0.13911,0.79097,-0.32947,0.49643,0.13666,0.79141,-0.33229,0.49451,0.1331,0.79204,-0.33584,0.49216,0.12867,0.79274,-0.34016,0.4894,0.12337,0.79345,-0.34519,0.48637,0.11733,0.79405,-0.35074,0.48333,0.1109,0.7944,-0.35685,0.48035,0.10411,0.79441,-0.36341,0.47756,0.09712,0.794,-0.3702,0.47518,0.09027,0.7931,-0.37722,0.47319,0.08356,0.79172,-0.38429,0.47164,0.07715,0.78989,-0.39122,0.47059,0.07122,0.78767,-0.3979,0.46995,0.06579,0.78517,-0.40419,0.46968,0.06094,0.78251,-0.40994,0.46972,0.05672,0.77981,-0.41504,0.47,0.05317,0.77718,-0.41942,0.47049,0.0503,0.77473,-0.42304,0.47109,0.04809,0.77252,-0.42585,0.47183,0.04658,0.77062,-0.42782,0.4727,0.04579,0.76904,-0.42903,0.47361,0.04559,0.76782,-0.42943,0.47464,0.04608,0.76693,-0.42902,0.47578,0.04726,0.76638,-0.42793,0.47692,0.04893,0.76618,-0.42608,0.47813,0.05123,0.7663,-0.4235,0.47938,0.0541,0.76676],"spine_01.quaternion":[0.03697,0.03393,0.00126,0.99874,0.03704,0.03222,0.00328,0.99879,0.0371,0.02995,0.00525,0.99885,0.03714,0.02718,0.00713,0.99891,0.03717,0.02393,0.00889,0.99898,0.03718,0.02028,0.0105,0.99905,0.03717,0.01628,0.01192,0.99911,0.03714,0.012,0.01315,0.99915,0.0371,0.00752,0.01414,0.99918,0.03704,0.0029,0.0149,0.9992,0.03697,-0.00176,0.0154,0.9992,0.03689,-0.00639,0.01564,0.99918,0.03682,-0.01092,0.01561,0.99914,0.03675,-0.01525,0.01531,0.99909,0.03669,-0.01933,0.01475,0.99903,0.03665,-0.02307,0.01393,0.99896,0.03662,-0.02642,0.01288,0.9989,0.03661,-0.02932,0.01161,0.99883,0.03662,-0.03171,0.01014,0.99877,0.03665,-0.03356,0.0085,0.99873,0.03669,-0.03484,0.00671,0.9987,0.03675,-0.03553,0.00481,0.99868,0.03682,-0.0356,0.00282,0.99868,0.0369,-0.03507,0.00079,0.9987,0.03697,-0.03393,-0.00126,0.99874,0.03704,-0.03222,-0.00328,0.99879,0.0371,-0.02995,-0.00525,0.99885,0.03714,-0.02718,-0.00713,0.99891,0.03717,-0.02393,-0.00889,0.99898,0.03718,-0.02028,-0.0105,0.99905,0.03717,-0.01628,-0.01192,0.99911,0.03714,-0.012,-0.01315,0.99915,0.0371,-0.00752,-0.01414,0.99918,0.03704,-0.0029,-0.0149,0.9992,0.03697,0.00176,-0.0154,0.9992,0.03689,0.00639,-0.01564,0.99918,0.03682,0.01092,-0.01561,0.99914,0.03675,0.01525,-0.01531,0.99909,0.03669,0.01933,-0.01475,0.99903,0.03665,0.02307,-0.01393,0.99896,0.03662,0.02642,-0.01288,0.9989,0.03661,0.02932,-0.01161,0.99883,0.03662,0.03171,-0.01014,0.99877,0.03665,0.03356,-0.0085,0.99873,0.03669,0.03484,-0.00671,0.9987,0.03675,0.03553,-0.00481,0.99868,0.03682,0.0356,-0.00282,0.99868,0.0369,0.03507,-0.00079,0.9987,0.03697,0.03393,0.00126,0.99874],"neck_01.quaternion":[-0.03398,-0.03107,0.00106,0.99894,-0.03398,-0.02957,0.00101,0.99898,-0.03398,-0.02757,0.00094,0.99904,-0.03398,-0.02509,0.00085,0.99911,-0.03399,-0.02218,0.00075,0.99918,-0.03399,-0.0189,0.00064,0.99924,-0.03399,-0.01529,0.00052,0.99931,-0.03399,-0.01142,0.00039,0.99936,-0.03399,-0.00735,0.00025,0.9994,-0.03399,-0.00316,0.00011,0.99942,-0.03399,0.00109,-0.00004,0.99942,-0.03399,0.00532,-0.00018,0.99941,-0.03399,0.00945,-0.00032,0.99938,-0.03399,0.01343,-0.00046,0.99933,-0.03399,0.01717,-0.00058,0.99927,-0.03399,0.02062,-0.0007,0.99921,-0.03398,0.02372,-0.00081,0.99914,-0.03398,0.02641,-0.0009,0.99907,-0.03398,0.02865,-0.00097,0.99901,-0.03398,0.0304,-0.00103,0.99896,-0.03398,0.03163,-0.00108,0.99892,-0.03398,0.03232,-0.0011,0.9989,-0.03398,0.03246,-0.0011,0.99889,-0.03398,0.03204,-0.00109,0.99891,-0.03398,0.03107,-0.00106,0.99894,-0.03398,0.02957,-0.00101,0.99898,-0.03398,0.02757,-0.00094,0.99904,-0.03398,0.02509,-0.00085,0.99911,-0.03399,0.02218,-0.00075,0.99918,-0.03399,0.0189,-0.00064,0.99924,-0.03399,0.01529,-0.00052,0.99931,-0.03399,0.01142,-0.00039,0.99936,-0.03399,0.00735,-0.00025,0.9994,-0.03399,0.00316,-0.00011,0.99942,-0.03399,-0.00109,0.00004,0.99942,-0.03399,-0.00532,0.00018,0.99941,-0.03399,-0.00945,0.00032,0.99938,-0.03399,-0.01343,0.00046,0.99933,-0.03399,-0.01717,0.00058,0.99927,-0.03399,-0.02062,0.0007,0.99921,-0.03398,-0.02372,0.00081,0.99914,-0.03398,-0.02641,0.0009,0.99907,-0.03398,-0.02865,0.00097,0.99901,-0.03398,-0.0304,0.00103,0.99896,-0.03398,-0.03163,0.00108,0.99892,-0.03398,-0.03232,0.0011,0.9989,-0.03398,-0.03246,0.0011,0.99889,-0.03398,-0.03204,0.00109,0.99891,-0.03398,-0.03107,0.00106,0.99894]},{"pelvis.position":[0.00012,-0.03895,0.01981,0.00281,-0.04373,0.01981,0.00537,-0.04824,0.01981,0.00785,-0.05207,0.01981,0.01018,-0.05496,0.01981,0.01234,-0.05673,0.01981,0.01432,-0.05724,0.01981,0.01602,-0.05646,0.01981,0.01747,-0.05443,0.01981,0.01864,-0.05131,0.01981,0.01946,-0.04729,0.01981,0.01997,-0.04265,0.01981,0.02016,-0.0377,0.01981,0.01997,-0.02994,0.01981,0.01946,-0.01851,0.01981,0.01864,-0.00555,0.01981,0.01747,0.00621,0.01981,0.01602,0.01422,0.01981,0.01432,0.01668,0.01981,0.01234,0.01302,0.01981,0.01018,0.00407,0.01981,0.00785,-0.00818,0.01981,0.00537,-0.02107,0.01981,0.00281,-0.03196,0.01981,0.00021,-0.03885,0.01981,-0.00239,-0.04373,0.01981,-0.00495,-0.04824,0.01981,-0.00742,-0.05207,0.01981,-0.00975,-0.05496,0.01981,-0.01192,-0.05673,0.01981,-0.0139,-0.05724,0.01981,-0.0156,-0.05646,0.01981,-0.01705,-0.05443,0.01981,-0.01822,-0.05131,0.01981,-0.01904,-0.04729,0.01981,-0.01955,-0.04265,0.01981,-0.01974,-0.0377,0.01981,-0.01955,-0.02994,0.01981,-0.01904,-0.01851,0.01981,-0.01822,-0.00555,0.01981,-0.01705,0.00621,0.01981,-0.0156,0.01422,0.01981,-0.0139,0.01668,0.01981,-0.01192,0.01302,0.01981,-0.00975,0.00407,0.01981,-0.00742,-0.00818,0.01981,-0.00495,-0.02107,0.01981,-0.00239,-0.03196,0.01981,0.00021,-0.03885,0.01981],"thigh_l.quaternion":[-0.36413,-0.04931,-0.08468,0.92618,-0.45381,-0.05982,-0.08291,0.88521,-0.4825,-0.06499,-0.08407,0.86942,-0.48555,-0.0678,-0.08684,0.86724,-0.47325,-0.06893,-0.09061,0.87354,-0.44927,-0.06857,-0.09514,0.88567,-0.41501,-0.06671,-0.10024,0.90181,-0.37065,-0.06321,-0.10564,0.92058,-0.3151,-0.05792,-0.11123,0.94074,-0.24493,-0.05034,-0.11689,0.96115,-0.15062,-0.03919,-0.12246,0.98019,-0.00127,-0.02045,-0.12776,0.99159,0.11916,-0.0048,-0.1296,0.98437,0.21027,0.00725,-0.12918,0.96904,0.25234,0.01279,-0.12794,0.95906,0.26548,0.01439,-0.12646,0.95568,0.23139,0.00974,-0.12503,0.96474,0.10981,-0.00574,-0.12297,0.9863,-0.01196,-0.02029,-0.11868,0.99265,-0.23231,-0.04488,-0.10835,0.96555,-0.16128,-0.03578,-0.10808,0.98032,-0.21309,-0.04007,-0.10262,0.9708,-0.26013,-0.04334,-0.09702,0.95971,-0.3079,-0.04622,-0.09119,0.94591,-0.36083,-0.04909,-0.08498,0.92745,-0.42188,-0.05214,-0.07827,0.90176,-0.49184,-0.05525,-0.07109,0.86602,-0.5677,-0.05709,-0.0646,0.81871,-0.50736,-0.05136,-0.06456,0.85777,-0.72398,-0.06726,-0.04174,0.68527,-0.74202,-0.06521,-0.03909,0.66606,-0.7665,-0.06399,-0.03582,0.63805,-0.77582,-0.06246,-0.03387,0.62694,-0.7732,-0.06077,-0.03313,0.63037,-0.76082,-0.05919,-0.03336,0.64539,-0.73947,-0.05786,-0.03413,0.66983,-0.72402,-0.05753,-0.03424,0.68652,-0.50767,-0.04121,-0.053,0.85893,-0.50761,-0.04173,-0.05361,0.8589,-0.38748,-0.03573,-0.05926,0.91928,-0.25852,-0.02846,-0.06509,0.96339,-0.25148,-0.02892,-0.06736,0.96508,-0.24606,-0.02964,-0.06997,0.96627,-0.23932,-0.03039,-0.07301,0.96771,-0.23189,-0.03117,-0.07637,0.96924,-0.22333,-0.03191,-0.08001,0.97093,-0.21563,-0.03275,-0.08386,0.97232,-0.23956,-0.03639,-0.08673,0.96631,-0.36341,-0.04933,-0.08484,0.92645],"calf_l.quaternion":[0.26504,0.0006,-0.00219,0.96424,0.43351,0.00998,-0.02082,0.90085,0.51814,0.01919,-0.03166,0.85449,0.56716,0.02646,-0.03825,0.82229,0.59564,0.03153,-0.0422,0.80152,0.60925,0.03424,-0.04416,0.79101,0.61011,0.03442,-0.04431,0.79033,0.59836,0.03191,-0.04248,0.79947,0.57217,0.02659,-0.03807,0.81882,0.52655,0.01841,-0.02989,0.84942,0.44853,0.00765,-0.01541,0.8936,0.29737,-0.00336,0.01079,0.95469,0.16202,-0.005,0.02915,0.98634,0.06086,-0.00285,0.03813,0.99741,0.02295,-0.00158,0.03985,0.99894,0.02278,-0.00156,0.03882,0.99899,0.08805,-0.0034,0.03304,0.99556,0.2668,-0.00331,0.01173,0.96367,0.44168,0.00823,-0.01675,0.89698,0.34064,0.00068,-0.0019,0.94019,0.65966,0.04547,-0.05101,0.74845,0.73042,0.06357,-0.05726,0.67762,0.78523,0.07927,-0.05837,0.61133,0.82756,0.09209,-0.0558,0.55095,0.85979,0.1012,-0.05157,0.49786,0.88297,0.10513,-0.04879,0.45489,0.89662,0.10591,-0.0465,0.42743,0.90488,0.10412,-0.0442,0.41036,0.90137,0.10217,-0.0442,0.41851,0.91243,0.10574,-0.04322,0.39297,0.91374,0.10344,-0.04211,0.39065,0.90279,0.09845,-0.04353,0.41639,0.88065,0.09142,-0.04633,0.46255,0.85022,0.08318,-0.0491,0.5175,0.81067,0.07387,-0.05135,0.57855,0.76067,0.06373,-0.05273,0.64385,0.70848,0.05459,-0.05298,0.70162,0.63447,0.03773,-0.0452,0.7707,0.53725,0.02492,-0.03863,0.84217,0.19898,0.00288,-0.01391,0.9799,0.02467,0.00015,-0.005,0.99968,0.02478,0.0001,-0.00326,0.99969,0.02491,0.00004,-0.00121,0.99969,0.02508,-0.00003,0.00117,0.99968,0.02528,-0.00011,0.00378,0.99967,0.0255,-0.00019,0.00659,0.99965,0.02575,-0.00028,0.00958,0.99962,0.07701,-0.00082,0.0103,0.99698,0.26409,0.00055,-0.00201,0.9645],"foot_l.quaternion":[0.09932,0,0,0.99506,0.00305,0,0,1,-0.06745,0,0,0.99772,-0.12334,0,0,0.99236,-0.16947,0,0,0.98554,-0.20806,0,0,0.97812,-0.23995,0,0,0.97079,-0.26569,0,0,0.96406,-0.28564,0,0,0.95834,-0.30128,0,0,0.95354,-0.31544,0,0,0.94894,-0.33874,0,0,0.94088,-0.33736,0,0,0.94137,-0.33253,0,0,0.94309,-0.32423,0,0,0.94598,-0.31475,0,0,0.94918,-0.3057,0,0,0.95213,-0.28423,0,0,0.95875,-0.27134,0,0,0.96248,0.10879,0,0,0.99406,-0.30616,0,0,0.95198,-0.33322,0,0,0.94285,-0.35751,0,0,0.93391,-0.37455,0,0,0.92721,-0.38178,0,0,0.92425,-0.37455,0,0,0.92721,-0.34723,0,0,0.93778,-0.3036,0,0,0.9528,-0.33207,0,0,0.94325,-0.17043,0,0,0.98537,-0.15163,0,0,0.98844,-0.09446,0,0,0.99553,-0.03503,0,0,0.99939,0.01721,0,0,0.99985,0.0638,0,0,0.99796,0.10758,0,0,0.9942,0.15356,0,0,0.98814,0.04649,0,0,0.99892,0.14898,0,0,0.98884,0.39371,0,0,0.91924,0.43569,0,0,0.9001,0.40535,0,0,0.91416,0.37523,0,0,0.92693,0.3431,0,0,0.9393,0.30988,0,0,0.95078,0.27486,0,0,0.96148,0.24018,0,0,0.97073,0.18868,0,0,0.98204,0.09957,0,0,0.99503],"hand_l.quaternion":[-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583,-0.02651,0.07617,0.04259,0.99583],"index_01_l.quaternion":[0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826],"index_02_l.quaternion":[0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094],"index_03_l.quaternion":[0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233],"middle_01_l.quaternion":[0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826],"middle_02_l.quaternion":[0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094],"middle_03_l.quaternion":[0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233],"ring_01_l.quaternion":[0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826],"ring_02_l.quaternion":[0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094],"ring_03_l.quaternion":[0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233],"pinky_01_l.quaternion":[0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826,0.10568,-0.30382,-0.29942,0.89826],"pinky_02_l.quaternion":[0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094,0.13379,-0.38464,-0.37907,0.83094],"pinky_03_l.quaternion":[0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233,0.08696,-0.25,-0.24638,0.93233],"upperarm_l.quaternion":[0.33658,0.31759,-0.20224,0.86311,0.32588,0.30718,-0.21671,0.86746,0.31169,0.29341,-0.23294,0.87322,0.29424,0.27652,-0.25019,0.87998,0.27391,0.25689,-0.26749,0.88737,0.25112,0.23493,-0.28429,0.89494,0.22638,0.21112,-0.29993,0.90234,0.2003,0.18606,-0.31372,0.90931,0.17337,0.16022,-0.32547,0.91561,0.14614,0.13414,-0.33497,0.92111,0.11915,0.10832,-0.34206,0.92578,0.09277,0.08311,-0.34692,0.92959,0.06737,0.05886,-0.3497,0.93258,0.04325,0.03587,-0.35056,0.93485,0.02068,0.01438,-0.34985,0.93647,-0.0001,-0.00538,-0.34784,0.93754,-0.01892,-0.02327,-0.34478,0.9382,-0.03553,-0.03903,-0.34102,0.93857,-0.04969,-0.05246,-0.33682,0.93879,-0.0613,-0.06346,-0.33236,0.93902,-0.07008,-0.07175,-0.32788,0.93938,-0.07586,-0.07719,-0.32354,0.94,-0.07855,-0.07969,-0.31936,0.941,-0.07797,-0.07908,-0.31543,0.94243,-0.07409,-0.07533,-0.3117,0.94429,-0.06686,-0.06838,-0.30807,0.94654,-0.05632,-0.05828,-0.30444,0.94908,-0.04257,-0.04513,-0.30064,0.95172,-0.02568,-0.02897,-0.29652,0.95424,-0.00592,-0.01008,-0.29189,0.95638,0.01645,0.01131,-0.28657,0.95785,0.04121,0.035,-0.28048,0.95834,0.06787,0.0605,-0.27343,0.95759,0.09599,0.08741,-0.26536,0.95537,0.12512,0.11531,-0.25633,0.95149,0.15463,0.14357,-0.24635,0.94593,0.1839,0.17162,-0.23558,0.93874,0.21231,0.19886,-0.22435,0.93008,0.23922,0.22467,-0.21299,0.92029,0.26404,0.24849,-0.20197,0.9098,0.28621,0.26976,-0.1919,0.89916,0.30534,0.28811,-0.18333,0.8889,0.32111,0.30324,-0.17687,0.87957,0.33321,0.31482,-0.17306,0.87173,0.34157,0.3228,-0.17231,0.8657,0.34613,0.3271,-0.1749,0.86175,0.34675,0.32761,-0.18084,0.86008,0.34356,0.32442,-0.19006,0.86058,0.33658,0.31759,-0.20224,0.86311],"lowerarm_l.quaternion":[-0.35995,-0.54955,-0.15481,0.73788,-0.36179,-0.54455,-0.14962,0.74175,-0.36398,-0.53816,-0.1431,0.74661,-0.36652,-0.5306,-0.13543,0.75219,-0.36929,-0.52221,-0.12697,0.75816,-0.37237,-0.51322,-0.1178,0.76425,-0.37574,-0.50391,-0.10818,0.77019,-0.37924,-0.49464,-0.0985,0.77576,-0.38292,-0.48557,-0.08883,0.78083,-0.3867,-0.4769,-0.0794,0.78532,-0.3904,-0.46879,-0.07045,0.78921,-0.39399,-0.46127,-0.06204,0.79256,-0.39734,-0.45438,-0.05428,0.79543,-0.40033,-0.44814,-0.04729,0.79792,-0.40289,-0.44254,-0.04111,0.80009,-0.40494,-0.43762,-0.03583,0.80202,-0.40648,-0.43337,-0.03144,0.80372,-0.40746,-0.4299,-0.02806,0.80522,-0.40787,-0.42728,-0.02575,0.80648,-0.40782,-0.4255,-0.02442,0.80748,-0.40728,-0.42471,-0.02422,0.80818,-0.40626,-0.42494,-0.02515,0.80854,-0.40491,-0.42611,-0.02704,0.80855,-0.40316,-0.42827,-0.02999,0.80818,-0.40103,-0.43135,-0.03392,0.80744,-0.39865,-0.43515,-0.0386,0.80637,-0.39594,-0.43965,-0.04404,0.80499,-0.39293,-0.4447,-0.05014,0.80333,-0.38973,-0.45012,-0.05665,0.80143,-0.38632,-0.45589,-0.06359,0.7993,-0.38275,-0.46193,-0.07085,0.79694,-0.37916,-0.46817,-0.07829,0.79431,-0.37558,-0.47467,-0.08591,0.79136,-0.37211,-0.48145,-0.09367,0.78802,-0.36886,-0.48851,-0.10147,0.78422,-0.36591,-0.49588,-0.1093,0.77991,-0.3633,-0.50353,-0.11709,0.77509,-0.36108,-0.51135,-0.12471,0.7698,-0.35926,-0.5192,-0.13208,0.76415,-0.35782,-0.52688,-0.13901,0.75831,-0.35675,-0.53413,-0.14536,0.75253,-0.35602,-0.54069,-0.15093,0.74707,-0.35563,-0.54629,-0.1555,0.74224,-0.35553,-0.5507,-0.15895,0.73829,-0.35575,-0.55369,-0.16108,0.73547,-0.35632,-0.55513,-0.16176,0.73396,-0.35717,-0.55494,-0.16099,0.73386,-0.35838,-0.55307,-0.15867,0.73519,-0.35995,-0.54955,-0.15481,0.73788],"thigh_r.quaternion":[-0.36088,0.04943,0.08553,0.92737,-0.42191,0.05244,0.07868,0.90169,-0.49189,0.05558,0.07147,0.86594,-0.56775,0.05747,0.06493,0.81862,-0.50738,0.0517,0.06493,0.85771,-0.72414,0.06765,0.04205,0.68503,-0.74202,0.06562,0.03937,0.66599,-0.76649,0.06441,0.03609,0.638,-0.77581,0.06289,0.03413,0.6269,-0.77319,0.0612,0.03339,0.63033,-0.7608,0.05961,0.03363,0.64536,-0.73945,0.05827,0.03442,0.6698,-0.72413,0.05793,0.03454,0.68636,-0.50763,0.04154,0.05338,0.85891,-0.50757,0.04206,0.05399,0.85889,-0.38756,0.036,0.05968,0.9192,-0.25841,0.02866,0.06555,0.96338,-0.25149,0.02913,0.06782,0.96504,-0.24607,0.02984,0.07042,0.96623,-0.23933,0.03059,0.07347,0.96767,-0.2319,0.03137,0.07683,0.96919,-0.22334,0.03211,0.08048,0.97088,-0.21559,0.03294,0.08433,0.97228,-0.23962,0.03659,0.08718,0.96625,-0.3634,0.04959,0.08527,0.9264,-0.45376,0.06012,0.08331,0.88518,-0.48245,0.06531,0.08446,0.86939,-0.4855,0.06812,0.08722,0.8672,-0.4732,0.06925,0.091,0.8735,-0.44923,0.06887,0.09555,0.88562,-0.41497,0.06699,0.10065,0.90176,-0.37061,0.06348,0.10607,0.92053,-0.31505,0.05815,0.11168,0.94068,-0.24488,0.05054,0.11736,0.9611,-0.15056,0.03934,0.12294,0.98014,-0.00121,0.02052,0.12826,0.99153,0.11919,0.00482,0.13011,0.9843,0.21027,-0.00729,0.12969,0.96898,0.25235,-0.01285,0.12844,0.95899,0.2655,-0.01445,0.12696,0.9556,0.23139,-0.00978,0.12553,0.96468,0.10985,0.00576,0.12348,0.98623,-0.01191,0.02037,0.11918,0.99259,-0.23235,0.04508,0.10881,0.96548,-0.16127,0.03594,0.10856,0.98026,-0.21309,0.04025,0.10309,0.97074,-0.26014,0.04356,0.09748,0.95965,-0.30791,0.04646,0.09163,0.94585,-0.36086,0.04936,0.08541,0.92739],"calf_r.quaternion":[0.85957,-0.10163,0.05158,0.49815,0.88271,-0.10536,0.04893,0.45534,0.89641,-0.10617,0.04664,0.42779,0.90471,-0.10442,0.04435,0.41065,0.90117,-0.10244,0.04434,0.41885,0.91232,-0.106,0.04334,0.39314,0.91363,-0.10373,0.04223,0.39082,0.90275,-0.09874,0.04365,0.41641,0.88061,-0.09168,0.04645,0.46257,0.85017,-0.0834,0.04923,0.51752,0.81063,-0.07404,0.05147,0.57857,0.76064,-0.06383,0.05282,0.64387,0.70865,-0.05466,0.05302,0.70143,0.63449,-0.03774,0.04522,0.77068,0.53736,-0.02489,0.03857,0.8421,0.19913,-0.00282,0.0136,0.97987,0.02469,-0.00014,0.00461,0.99968,0.0248,-0.00009,0.00287,0.99969,0.02494,-0.00002,0.00082,0.99969,0.02511,0.00005,-0.00155,0.99968,0.02531,0.00012,-0.00417,0.99967,0.02554,0.00021,-0.00697,0.99965,0.02579,0.00029,-0.00997,0.99962,0.07712,0.00085,-0.01067,0.99696,0.26411,-0.00047,0.00173,0.96449,0.43348,-0.0099,0.02067,0.90087,0.5181,-0.01914,0.03158,0.85452,0.56711,-0.02643,0.03821,0.82233,0.59559,-0.03151,0.04218,0.80156,0.60919,-0.03423,0.04415,0.79105,0.61005,-0.0344,0.0443,0.79037,0.5983,-0.03189,0.04245,0.79951,0.57211,-0.02655,0.03802,0.81887,0.52648,-0.01835,0.02979,0.84946,0.44846,-0.00756,0.01524,0.89364,0.29731,0.00344,-0.01108,0.95471,0.16199,0.00506,-0.02951,0.98634,0.06086,0.00288,-0.03852,0.9974,0.02292,0.0016,-0.04025,0.99893,0.02275,0.00157,-0.03923,0.99897,0.08805,0.00344,-0.03342,0.99555,0.26676,0.0034,-0.01203,0.96368,0.44163,-0.00814,0.01658,0.89701,0.34027,-0.00057,0.00161,0.94033,0.65961,-0.04549,0.05104,0.74849,0.73036,-0.06366,0.05733,0.67766,0.78518,-0.07943,0.05846,0.61137,0.8275,-0.09235,0.05586,0.55099,0.85966,-0.10157,0.05155,0.49801],"foot_r.quaternion":[-0.38133,0,0,0.92444,-0.3741,0,0,0.92739,-0.34677,0,0,0.93795,-0.30314,0,0,0.95295,-0.33161,0,0,0.94342,-0.17019,0,0,0.98541,-0.15139,0,0,0.98847,-0.09446,0,0,0.99553,-0.03503,0,0,0.99939,0.01721,0,0,0.99985,0.0638,0,0,0.99796,0.10782,0,0,0.99417,0.15356,0,0,0.98814,0.04649,0,0,0.99892,0.14874,0,0,0.98888,0.39371,0,0,0.91924,0.43547,0,0,0.9002,0.40512,0,0,0.91426,0.37523,0,0,0.92693,0.3431,0,0,0.9393,0.30988,0,0,0.95078,0.27486,0,0,0.96148,0.23995,0,0,0.97079,0.18868,0,0,0.98204,0.09957,0,0,0.99503,0.00305,0,0,1,-0.06745,0,0,0.99772,-0.12334,0,0,0.99236,-0.16947,0,0,0.98554,-0.20806,0,0,0.97812,-0.23995,0,0,0.97079,-0.26546,0,0,0.96412,-0.28564,0,0,0.95834,-0.30128,0,0,0.95354,-0.31521,0,0,0.94902,-0.33851,0,0,0.94096,-0.33736,0,0,0.94137,-0.33253,0,0,0.94309,-0.32423,0,0,0.94598,-0.31475,0,0,0.94918,-0.3057,0,0,0.95213,-0.28423,0,0,0.95875,-0.2711,0,0,0.96255,0.10928,0,0,0.99401,-0.30593,0,0,0.95205,-0.33299,0,0,0.94293,-0.35728,0,0,0.934,-0.37455,0,0,0.92721,-0.38156,0,0,0.92435],"hand_r.quaternion":[-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583,-0.02651,-0.07617,-0.04259,0.99583],"index_01_r.quaternion":[0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826],"index_02_r.quaternion":[0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094],"index_03_r.quaternion":[0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233],"middle_01_r.quaternion":[0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826],"middle_02_r.quaternion":[0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094],"middle_03_r.quaternion":[0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233],"ring_01_r.quaternion":[0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826],"ring_02_r.quaternion":[0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094],"ring_03_r.quaternion":[0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233],"pinky_01_r.quaternion":[0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826,0.10568,0.30382,0.29942,0.89826],"pinky_02_r.quaternion":[0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094,0.13379,0.38464,0.37907,0.83094],"pinky_03_r.quaternion":[0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233,0.08696,0.25,0.24638,0.93233],"upperarm_r.quaternion":[-0.07409,0.07533,0.3117,0.94429,-0.06686,0.06838,0.30807,0.94654,-0.05632,0.05828,0.30444,0.94908,-0.04257,0.04513,0.30064,0.95172,-0.02568,0.02897,0.29652,0.95424,-0.00592,0.01008,0.29189,0.95638,0.01645,-0.01131,0.28657,0.95785,0.04121,-0.035,0.28048,0.95834,0.06787,-0.0605,0.27343,0.95759,0.09599,-0.08741,0.26536,0.95537,0.12512,-0.11531,0.25633,0.95149,0.15463,-0.14357,0.24635,0.94593,0.1839,-0.17162,0.23558,0.93874,0.21231,-0.19886,0.22435,0.93008,0.23922,-0.22467,0.21299,0.92029,0.26404,-0.24849,0.20197,0.9098,0.28621,-0.26976,0.1919,0.89916,0.30534,-0.28811,0.18333,0.8889,0.32111,-0.30324,0.17687,0.87957,0.33321,-0.31482,0.17306,0.87173,0.34157,-0.3228,0.17231,0.8657,0.34613,-0.3271,0.1749,0.86175,0.34675,-0.32761,0.18084,0.86008,0.34356,-0.32442,0.19006,0.86058,0.33658,-0.31759,0.20224,0.86311,0.32588,-0.30718,0.21671,0.86746,0.31169,-0.29341,0.23294,0.87322,0.29424,-0.27652,0.25019,0.87998,0.27391,-0.25689,0.26749,0.88737,0.25112,-0.23493,0.28429,0.89494,0.22638,-0.21112,0.29993,0.90234,0.2003,-0.18606,0.31372,0.90931,0.17337,-0.16022,0.32547,0.91561,0.14614,-0.13414,0.33497,0.92111,0.11915,-0.10832,0.34206,0.92578,0.09277,-0.08311,0.34692,0.92959,0.06737,-0.05886,0.3497,0.93258,0.04325,-0.03587,0.35056,0.93485,0.02068,-0.01438,0.34985,0.93647,-0.0001,0.00538,0.34784,0.93754,-0.01892,0.02327,0.34478,0.9382,-0.03553,0.03903,0.34102,0.93857,-0.04969,0.05246,0.33682,0.93879,-0.0613,0.06346,0.33236,0.93902,-0.07008,0.07175,0.32788,0.93938,-0.07586,0.07719,0.32354,0.94,-0.07855,0.07969,0.31936,0.941,-0.07797,0.07908,0.31543,0.94243,-0.07409,0.07533,0.3117,0.94429],"lowerarm_r.quaternion":[-0.40103,0.43135,0.03392,0.80744,-0.39865,0.43515,0.0386,0.80637,-0.39594,0.43965,0.04404,0.80499,-0.39293,0.4447,0.05014,0.80333,-0.38973,0.45012,0.05665,0.80143,-0.38632,0.45589,0.06359,0.7993,-0.38275,0.46193,0.07085,0.79694,-0.37916,0.46817,0.07829,0.79431,-0.37558,0.47467,0.08591,0.79136,-0.37211,0.48145,0.09367,0.78802,-0.36886,0.48851,0.10147,0.78422,-0.36591,0.49588,0.1093,0.77991,-0.3633,0.50353,0.11709,0.77509,-0.36108,0.51135,0.12471,0.7698,-0.35926,0.5192,0.13208,0.76415,-0.35782,0.52688,0.13901,0.75831,-0.35675,0.53413,0.14536,0.75253,-0.35602,0.54069,0.15093,0.74707,-0.35563,0.54629,0.1555,0.74224,-0.35553,0.5507,0.15895,0.73829,-0.35575,0.55369,0.16108,0.73547,-0.35632,0.55513,0.16176,0.73396,-0.35717,0.55494,0.16099,0.73386,-0.35838,0.55307,0.15867,0.73519,-0.35995,0.54955,0.15481,0.73788,-0.36179,0.54455,0.14962,0.74175,-0.36398,0.53816,0.1431,0.74661,-0.36652,0.5306,0.13543,0.75219,-0.36929,0.52221,0.12697,0.75816,-0.37237,0.51322,0.1178,0.76425,-0.37574,0.50391,0.10818,0.77019,-0.37924,0.49464,0.0985,0.77576,-0.38292,0.48557,0.08883,0.78083,-0.3867,0.4769,0.0794,0.78532,-0.3904,0.46879,0.07045,0.78921,-0.39399,0.46127,0.06204,0.79256,-0.39734,0.45438,0.05428,0.79543,-0.40033,0.44814,0.04729,0.79792,-0.40289,0.44254,0.04111,0.80009,-0.40494,0.43762,0.03583,0.80202,-0.40648,0.43337,0.03144,0.80372,-0.40746,0.4299,0.02806,0.80522,-0.40787,0.42728,0.02575,0.80648,-0.40782,0.4255,0.02442,0.80748,-0.40728,0.42471,0.02422,0.80818,-0.40626,0.42494,0.02515,0.80854,-0.40491,0.42611,0.02704,0.80855,-0.40316,0.42827,0.02999,0.80818,-0.40103,0.43135,0.03392,0.80744],"spine_01.quaternion":[0.03697,0.03393,0.00126,0.99874,0.03704,0.03222,0.00328,0.99879,0.0371,0.02995,0.00525,0.99885,0.03714,0.02718,0.00713,0.99891,0.03717,0.02393,0.00889,0.99898,0.03718,0.02028,0.0105,0.99905,0.03717,0.01628,0.01192,0.99911,0.03714,0.012,0.01315,0.99915,0.0371,0.00752,0.01414,0.99918,0.03704,0.0029,0.0149,0.9992,0.03697,-0.00176,0.0154,0.9992,0.03689,-0.00639,0.01564,0.99918,0.03682,-0.01092,0.01561,0.99914,0.03675,-0.01525,0.01531,0.99909,0.03669,-0.01933,0.01475,0.99903,0.03665,-0.02307,0.01393,0.99896,0.03662,-0.02642,0.01288,0.9989,0.03661,-0.02932,0.01161,0.99883,0.03662,-0.03171,0.01014,0.99877,0.03665,-0.03356,0.0085,0.99873,0.03669,-0.03484,0.00671,0.9987,0.03675,-0.03553,0.00481,0.99868,0.03682,-0.0356,0.00282,0.99868,0.0369,-0.03507,0.00079,0.9987,0.03697,-0.03393,-0.00126,0.99874,0.03704,-0.03222,-0.00328,0.99879,0.0371,-0.02995,-0.00525,0.99885,0.03714,-0.02718,-0.00713,0.99891,0.03717,-0.02393,-0.00889,0.99898,0.03718,-0.02028,-0.0105,0.99905,0.03717,-0.01628,-0.01192,0.99911,0.03714,-0.012,-0.01315,0.99915,0.0371,-0.00752,-0.01414,0.99918,0.03704,-0.0029,-0.0149,0.9992,0.03697,0.00176,-0.0154,0.9992,0.03689,0.00639,-0.01564,0.99918,0.03682,0.01092,-0.01561,0.99914,0.03675,0.01525,-0.01531,0.99909,0.03669,0.01933,-0.01475,0.99903,0.03665,0.02307,-0.01393,0.99896,0.03662,0.02642,-0.01288,0.9989,0.03661,0.02932,-0.01161,0.99883,0.03662,0.03171,-0.01014,0.99877,0.03665,0.03356,-0.0085,0.99873,0.03669,0.03484,-0.00671,0.9987,0.03675,0.03553,-0.00481,0.99868,0.03682,0.0356,-0.00282,0.99868,0.0369,0.03507,-0.00079,0.9987,0.03697,0.03393,0.00126,0.99874],"neck_01.quaternion":[-0.03398,-0.03107,0.00106,0.99894,-0.03398,-0.02957,0.00101,0.99898,-0.03398,-0.02757,0.00094,0.99904,-0.03398,-0.02509,0.00085,0.99911,-0.03399,-0.02218,0.00075,0.99918,-0.03399,-0.0189,0.00064,0.99924,-0.03399,-0.01529,0.00052,0.99931,-0.03399,-0.01142,0.00039,0.99936,-0.03399,-0.00735,0.00025,0.9994,-0.03399,-0.00316,0.00011,0.99942,-0.03399,0.00109,-0.00004,0.99942,-0.03399,0.00532,-0.00018,0.99941,-0.03399,0.00945,-0.00032,0.99938,-0.03399,0.01343,-0.00046,0.99933,-0.03399,0.01717,-0.00058,0.99927,-0.03399,0.02062,-0.0007,0.99921,-0.03398,0.02372,-0.00081,0.99914,-0.03398,0.02641,-0.0009,0.99907,-0.03398,0.02865,-0.00097,0.99901,-0.03398,0.0304,-0.00103,0.99896,-0.03398,0.03163,-0.00108,0.99892,-0.03398,0.03232,-0.0011,0.9989,-0.03398,0.03246,-0.0011,0.99889,-0.03398,0.03204,-0.00109,0.99891,-0.03398,0.03107,-0.00106,0.99894,-0.03398,0.02957,-0.00101,0.99898,-0.03398,0.02757,-0.00094,0.99904,-0.03398,0.02509,-0.00085,0.99911,-0.03399,0.02218,-0.00075,0.99918,-0.03399,0.0189,-0.00064,0.99924,-0.03399,0.01529,-0.00052,0.99931,-0.03399,0.01142,-0.00039,0.99936,-0.03399,0.00735,-0.00025,0.9994,-0.03399,0.00316,-0.00011,0.99942,-0.03399,-0.00109,0.00004,0.99942,-0.03399,-0.00532,0.00018,0.99941,-0.03399,-0.00945,0.00032,0.99938,-0.03399,-0.01343,0.00046,0.99933,-0.03399,-0.01717,0.00058,0.99927,-0.03399,-0.02062,0.0007,0.99921,-0.03398,-0.02372,0.00081,0.99914,-0.03398,-0.02641,0.0009,0.99907,-0.03398,-0.02865,0.00097,0.99901,-0.03398,-0.0304,0.00103,0.99896,-0.03398,-0.03163,0.00108,0.99892,-0.03398,-0.03232,0.0011,0.9989,-0.03398,-0.03246,0.0011,0.99889,-0.03398,-0.03204,0.00109,0.99891,-0.03398,-0.03107,0.00106,0.99894]}]
const clips37=strides37.map((table,i)=>new T.AnimationClip(['Walk','Run','Sprint'][i],1,
 Object.entries(table).map(([name,data])=>new (name.endsWith('position')?T.VectorKeyframeTrack:T.QuaternionKeyframeTrack)(name,Array.from({length:49},(_,j)=>j/48),data))))
let portrait44=false,view45=false
let hero,walking=true,route='walk',door=0,distance=0
let pace37=0,held37=0,phase37=0,blend37=0
let px=44,pz=14,yaw=Math.PI
const patrons=[]
let cup29,order29='',ready29=0,toast29=0,drinking29=false
const drinkColors=[0x502416,0xf2bc71,0xab6535,0xf5c13f]
const drinks29=['Эспрессо','Капучино','Айс-латте','Лимонад']
const now29=()=>performance.now()/1000
const atCafe=()=>bar38()||walking&&!seated&&px>=-29.9&&px<=-18.1&&pz>45.66&&pz<48.22
const atSunset=()=>seated?.terrace||bar38()||walking&&px< -12&&pz>33&&pz<53
function cafeTick(t,dt){
 for(const [actor,i,mix] of patrons){
  const barman=i===0||i===5
  actor.visible=walking&&Math.hypot(px-actor.position.x,pz-actor.position.z)<36&&!gallery
  if(!actor.visible)continue
  mix.update(dt)
  const preparing=barman&&ready29>now29()
  if(!barman)seatedPose(actor,null)
  const neck=actor.getObjectByName('neck_01')
  neck.rotation.y=Math.sin(t*.72+i)*.26
  neck.rotation.x=preparing?.35:.07*Math.cos(t*1.1+i)
  if(barman){
   const target=i===5?(bar38()?T.MathUtils.clamp(px,11.8,18.2):15):atCafe()?Math.max(-25.65,Math.min(-19.62,px-.54)):-24
   actor.position.x+=Math.max(-dt*1.35,Math.min(dt*1.35,target-actor.position.x))
   actor.rotation.y=(i===5?0:pi)+Math.max(-.84,Math.min(.84,(actor.position.x-px)*(i===5?-.28:.28)))
   for(const side of ['l','r']){
    const elbow=actor.getObjectByName('lowerarm_'+side)
    elbow.rotation.x=preparing?-1.31+Math.sin(t*9)*.35:-.49
   }
  }
 }
 if(!cup29)return
 cup29.visible=walking&&!!order29&&ready29<=now29()&&!gallery
 if(cup29.visible){
  const arm=hero.getObjectByName('lowerarm_r')
  const lift=drinking29?Math.sin(Math.min(1,(now29()-drinking29)/1.9)*pi):0
  if(drinking29&&now29()-drinking29>1.9){drinking29=false;order29='';cup29.visible=false;return}
  arm.quaternion.setFromUnitVectors(hero.getObjectByName('hand_r').position.clone().normalize(),V(.1,.23+1.15*lift,1-.87*lift).applyQuaternion(hero.quaternion).applyQuaternion(arm.parent.getWorldQuaternion(new T.Quaternion()).invert()).normalize())
  hero.getObjectByName('hand_r').getWorldPosition(cup29.position)
  cup29.position.add(V(.075,.053,.08).applyQuaternion(hero.quaternion))
  cup29.quaternion.copy(hero.quaternion);cup29.rotateX(-lift*.57)
 }
}
function initCafe(){
 const panel=$('#sunset29'),message=$('#msg29'),link=$('#link29')
 function render(){
  const serving=ready29>now29()
  $('#order29').hidden=!atCafe()||!!order29
  $('#sip29').hidden=!order29||serving||!!drinking29
  message.textContent=serving?'Бариста готовит заказ…':order29?'Твой напиток · '+order29:atCafe()?'Выбирай напиток · за счёт клуба':'Встретимся у стойки на закате'
 }
 for(const [i,name] of drinks29.entries()){
  const button=document.createElement('button')
  button.textContent=name;button.onclick=()=>{
   if(!atCafe()||order29)return
   order29=name;ready29=now29()+2.8;toast29=ready29+4
   cup29.children[1].material.color.setHex(drinkColors[i])
   panel.close()
  }
  $('#order29').append(button)
 }
 $('#cafe29').onclick=()=>{
  if(!atSunset())return
  keys.clear();render();link.hidden=true;panel.showModal()
 }
 $('#sip29').onclick=()=>{drinking29=now29();panel.close()}
 $('#back29').onclick=()=>panel.close()
 $('#invite29').onclick=async()=>{
  let url
  try{
   url=new URL(parent.location.href)
   if(url.protocol!=='https:')throw Error()
   const key=url.hash.slice(1)||sessionStorage.getItem('monkey-coast-preview')
   if(!/^[A-Za-z0-9_-]{43}$/.test(key))throw Error()
   url.search=seated?.terrace||bar38()?'?meet=bar':'?meet=sunset';url.hash=key
  }catch{message.textContent='Приглашения доступны в онлайн-превью';return}
  link.value=url.href;link.hidden=false
  try{await navigator.clipboard.writeText(link.value);message.textContent='Ссылка скопирована · отправь её другу'}
  catch{link.focus();link.select();message.textContent='Скопируй выделенную ссылку'}
 }
 try{
  const params36=new URL(parent.location.href).searchParams
  const entries36={look45:[2.6,-236,.386],terrace45:[9.61,-255,1.07],gallery45:[3,-237,.38],port45:[6,-289,.39],vista:[3,-237,.38],kotik:[-20.28,-22.87,2.1],club43:[9.44,-114,.87],estate43:[9.44,-238,1.46],bay43:[9.44,-284,1.69],atelier:[10.26,-158.3,.99],promenade:[-20.1,-13.7,-.59],marina:[-20.82,-125,-.48],gallery41:[9,-255,.89],bench:[-22.24,-24.86,2.17],bar:[16.65,65.62,-.43],run:[-12.72,-53,0],coast:[0,59,pi-.32],ski:[32,84.6,pi],workout:[-16.58,-41.41,-1.7],chess:[-16.86,-31,-1.57],beach:[-22.14,-82,-1.57],bike:[-16.51,-18,-1.57],music:[-15.69,-27,-1.57]}
  const place36=params36.get('meet')
  if(Object.hasOwn(entries36,place36)){
   ;[px,pz,yaw]=entries36[place36];walking=true;dirty=true;lighting(1)
   view45=place36==='look45'
   if(place36==='kotik'){portrait44=true;lighting(0)}
   if(place36==='workout')challenge36=Math.max(0,Math.min(35,parseInt(params36.get('score'))||0))
  }
  if(new URL(parent.location.href).searchParams.get('meet')==='park'){px=-15.43;pz=-22.8;yaw=-.23;walking=true;dirty=true;lighting(1)}
  if(new URL(parent.location.href).searchParams.get('meet')==='sunset'){
   px=-20.8;pz=40;yaw=-2.72;walking=true;dirty=true;lighting(1)
  }
 }catch{}
}

let seated=null
let clock38=0,aboard38=false,speed38=0
const swimming38=()=>walking&&!aboard38&&pz>86&&sandY38(px,pz)<-1.98
const bar38=()=>walking&&pz>61.4&&pz<64&&px>10.4&&px<19.6
function spot38(){
 if(!walking||seated||pz<54)return ''
 if(aboard38)return 'Вернуть гидроцикл'
 if(Math.hypot(px-32,pz-87)<3.15)return 'На гидроцикл'
 if(lounges38.some(([a,b])=>Math.hypot(px-a,pz-b)<2.06))return 'На шезлонг'
 return ''
}
function use38(){
 keys.clear();dirty=true
 if(aboard38||pz>82){
  aboard38=!aboard38;speed38=0;px=32;pz=aboard38?87:84.6;yaw=aboard38?pi:0
 }else{
  const [a,b]=lounges38.find(([a,b])=>Math.hypot(px-a,pz-b)<2.06)
  seated={previous:[px,pz,yaw],beach:true};px=a;pz=b;yaw=pi
 }
}
function marine38(dt,force,turn){
 speed38+=((force>0?16:force<0?-4:0)-speed38)*(1-Math.exp(-dt*(force>0?1.35:3)))
 yaw+=turn*dt*1.73
 const z1=pz-Math.cos(yaw)*speed38*dt,x1=px+Math.sin(yaw)*speed38*dt
 // Leave the swimming area behind the buoy line.
 pz=T.MathUtils.clamp(z1,px<30?102:87,205)
 px=T.MathUtils.clamp(x1,pz<102?30:-110,pz<102?45:140)
 if(pz!==z1||px!==x1)speed38*=.75
}
function pose38(t,turn){
 const swim=swimming38()
 if(aboard38||swim){
  const pitch=swim?(pace37?1.08:.28):.15
  hero.rotation.order='YXZ';hero.rotation.x=pitch
  hero.position.y=(aboard38?-.815:-1.99)+.048*Math.sin(t*3)
  if(aboard38){hero.position.x-=.39*Math.sin(yaw);hero.position.z+=.39*Math.cos(yaw)}
  if(swim){hero.position.x-=Math.sin(yaw)*.96*Math.sin(pitch);hero.position.z+=Math.cos(yaw)*.96*Math.sin(pitch)}
  for(const s of [-1,1]){
   const side=s===1?'l':'r',phase=t*(pace37?5:2)+s*pi/2
   const set=(name,a,b,c)=>{
    const bone=hero.getObjectByName(name+'_'+side)
    standingPose.set(bone,bone.quaternion.clone());bone.rotation.set(a,b,c)
   }
   if(swim){
    set('upperarm',pace37?-phase:-.73,0,-s*(.65+.24*Math.cos(phase)))
    set('lowerarm',-.61-.44*Math.cos(phase),0,0)
    set('thigh',.27*Math.cos(phase*3),0,0);set('calf',.32+.25*Math.sin(phase*3),0,0)
   }else{
    set('thigh',-1.25,0,s*.59);set('calf',1.55,0,0)
    const upper=hero.getObjectByName('upperarm_'+side),fore=hero.getObjectByName('lowerarm_'+side),hand=hero.getObjectByName('hand_'+side)
    const grip=V(s*.37,1.01,.42).applyAxisAngle(V(0,1,0),pi-yaw).add(V(px,-.75+.048*Math.sin(clock38*3),pz))
    const align=(bone,end,point)=>{
     standingPose.set(bone,bone.quaternion.clone())
     const q=bone.parent.worldToLocal(point.clone()).sub(bone.position).normalize()
     bone.quaternion.setFromUnitVectors(end.position.clone().multiply(bone.scale).normalize(),q)
    }
    const elbow=hero.localToWorld(V(s*.45,1.05,.48))
    align(upper,fore,elbow);align(fore,hand,grip)
   }
  }
  if(swim){
   const neck=hero.getObjectByName('neck_01')
   standingPose.set(neck,neck.quaternion.clone());neck.rotation.x=-pitch*.86
  }
 }
}

const standingPose=new Map()
const nearbyBench=()=>!walking||typeof landingSeats==='undefined'?null:landingSeats.find(([a,b])=>Math.hypot(px-a,pz-b)<1.86)
const onPier=(a,b)=>a< -10.6&&(
 a> -32.8&&b>37.59&&b<42.41||
 a> -43.32&&a< -32.55&&b>34.67&&b<45.32||
 a> -31.43&&a< -16.57&&b>=42.4&&b<52.39)
function seatedPose(actor=hero,pose=standingPose){
 const turn=(parent,child,goal)=>{
  const bone=actor.getObjectByName(parent),end=actor.getObjectByName(child)
  if(!bone||!end)return
  const to=goal.applyQuaternion(actor.quaternion).applyQuaternion(bone.parent.getWorldQuaternion(new T.Quaternion()).invert()).normalize()
  pose?.set(bone,bone.quaternion.clone())
  bone.quaternion.setFromUnitVectors(end.position.clone().normalize(),to)
 }
 for(const s of [-1,1]){
  const side=s===1?'l':'r'
  turn('thigh_'+side,'calf_'+side,V(s*.24,-.12,1))
  turn('calf_'+side,'foot_'+side,V(s*.05,-1,.19))
  turn('foot_'+side,'ball_'+side,V(0,-.34,1))
  turn('upperarm_'+side,'lowerarm_'+side,V(.2*s,-1,.38))
  turn('lowerarm_'+side,'hand_'+side,V(-.42*s,-.49,1))
 }
}

const nearCar=()=>Math.hypot(px-x,pz-z)<3.55
function roadOK(a,b){
 if(Math.hypot(a,b-40)<2.57||parkedAt(a,b,1.1))return false
 return (b< -329&&locateRoad(a,b).dist<5.96)||Math.abs(a)<(6.13-1.54*Math.max(0,Math.min(1,(b+326)/6,(20-b)/4)))&&b>-341&&b<45.6 || a>0&&a<10.5&&b>16&&Math.abs(b-24)<3.15+Math.max(0,9.7-a)*1.24 || a>0&&a<50.9&&Math.abs(b-24)<3.06
}
function free(a,b,cam=false){
 if(!cam&&(parkedAt(a,b,.38)||approachingVehicle(px,pz,a,b,true)))return false
 if(b< -329&&locateRoad(a,b).dist<(cam?11.2:8.72))return true
 if(b>=49&&((a> -9&&a<46&&b<54)||(b>=54&&a> -8.7&&a<(b>84?28:46)&&b<111||a>=28&&a<46&&b>=84&&b<87)||cam&&b>=54))return cam||!walls.some(([u,w,r,h])=>Math.abs(u-a)<r+.31&&Math.abs(w-b)<h+.31)
 // Walk through either gate, clear the planters and stop at the entrance.
 const garden43=a>=10.26&&a<18.84&&[-239,-283].some(z=>{
  const d=Math.abs(b-z)
  return d<1.01 || a>12.31&&a<16.17&&d<(z===-239?2.16:1.37)
 })
 if(!garden43&&!(a>=-35.44&&a<=-22.8&&b>=-95.51&&b<=-74.49&&(a<=-24.62||Math.abs(b+82.5)<2.06||Math.abs(b+87.5)<2.06))&&!(a>=-23.48&&a<=-10&&b>=-319.44&&b<=19.44)&&!onPier(a,b)&&!(Math.abs(a)<(a<0?11.2:b< -18&&b> -39?16.65:b< -131&&b> -153?15:b< -11?10.3:9.33)&&b>-341&&b<50.8||
   a>7&&a<42&&b>19.5&&b<28.5||
   a>11.4&&a<70.65&&b>-10.4&&b<50||
   a>70.15&&a<74.47&&b>7.23&&b<40||a>38&&a<73.7&&b>=36&&b<51))return false
 const pad=cam?.16:.36
 if(walls.some(([u,w,r,h])=>!(cam&&seated&&Math.abs(u-px)<.1&&w===pz)&&Math.abs(u-a)<r+pad&&Math.abs(w-b)<h+pad))return false
 if(a>38&&a<40&&b>16&&b<31&&Math.abs(b-24)>3.96)return false
 if(!cam){
  if((b< -18&&b> -39)&&Math.hypot(a-14.1,Math.min(Math.abs(b+32),Math.abs(b+38)))<1.53)return false
  if(Math.abs(Math.abs(a)-8.94)<.83&&Math.abs(Math.abs(b+84.5)-9.5)<.83)return false
  if(Math.abs(Math.abs(a)-8.84)<.52 && b<5 && Math.abs(4-b-18*Math.round((4-b)/18))<.51)return false
  if(a<0&&Math.abs(a)>10.85&&b< -319.44)return false
  let dx=a-x,dz=b-z
  if(Math.abs(dx*Math.cos(angle)+dz*Math.sin(angle))<1.38&&Math.abs(dx*Math.sin(angle)-dz*Math.cos(angle))<2.25)return false
 }
 return true
}
function interact(){
 if(typeof play36!=='undefined'&&play36.open)return
 if(gallery||atlasPanel.open||$('#sunset29').open)return
 if(walking){
   if(seated){
    ;[px,pz,yaw]=seated.previous
    seated=null;dirty=true;keys.clear();return
   }
   if(spot38()){use38();return}
   if(typeof spot36==='function'&&spot36()){open36(spot36());return}
   const bench=nearbyBench()
   if(bench){
    seated={previous:[px,pz,yaw]}
    seated.terrace=bench[1]===64.75
    px=bench[0]-(seated.terrace?0:.05);pz=bench[1]+(seated.terrace?.05:0);yaw=seated.terrace?pi:-pi/2;dirty=true;keys.clear();return
   }
   if(!nearCar())return
   walking=false
 }else{
   if(Math.abs(v)>.65){v=throttle=0;return}
   let found=false
   for(let side of [-1,1])for(let s of [0,1,-1,2,-2]){
    let a=x+side*1.97*Math.cos(angle)+s*Math.sin(angle),b=z+side*1.97*Math.sin(angle)-s*Math.cos(angle)
    if(found||!free(a,b))continue
    px=a;pz=b;found=true;break
   }
   if(!found)return
   yaw=angle;walking=true
 }
 v=steer=throttle=braking=reverseDelay=drift33=0;dirty=true;keys.clear();route=walking?'walk':'road'
}
$('#action').onclick=interact
addEventListener('keydown',e=>{if(!e.repeat&&e.code==='KeyE')interact()})
$('#reset').onclick=()=>{aboard38=false;speed38=0;if(ride36)open36('');order29='';ready29=0;drinking29=false;seated=null;walking=true;route='walk';px=44;pz=14;yaw=pi;x=44;z=24;angle=-pi/2;steer=v=throttle=braking=reverseDelay=drift33=0;dirty=true;keys.clear()}
$('#home').hidden=true
$('#classic').hidden=true
$('#villa').hidden=!bridge
$('#villa').onclick=()=>bridge?.leave()
let drift33=0,throttle=0,braking=0,reverseDelay=0,footBrake=false
addEventListener('keydown',e=>{if(e.code==='Space')footBrake=true})
addEventListener('keyup',e=>{if(e.code==='Space')footBrake=false})
addEventListener('blur',()=>{footBrake=false;reverseDelay=0})
function drivetrain(dt,force,turn){
 const stepCount=Math.max(1,Math.ceil(dt*120)),h=dt/stepCount
 for(let j=0;j<stepCount;j++){
  const speed=Math.abs(v),dir=Math.sign(v)
  const stop=footBrake||force*dir<0
  if(force>=0||footBrake)reverseDelay=0
  if(force<0&&v>0)reverseDelay=.36
  const waiting=force<0&&v===0&&reverseDelay>0
  if(waiting)reverseDelay=Math.max(0,reverseDelay-h)
  throttle+=((stop||waiting?0:force)-throttle)*(1-Math.exp(-h*(force?9:16)))
  braking+=(+stop-braking)*(1-Math.exp(-h*21))
  const slope=(roadY(x+Math.sin(angle),z-Math.cos(angle))-roadY(x-Math.sin(angle),z+Math.cos(angle)))*.5
  const drag=.65+.044*speed+.0026*speed*speed+.72*Math.abs(steer)*Math.min(1,speed/9)
  if(stop||waiting)v=dir*Math.max(0,speed-h*(drag*.38+braking*(speed<3?7.2:5.82-.58*Math.abs(steer))))
  else{
   const torque=force&&throttle*force>0?throttle*(force<0?4.6:7.45-.0049*speed*speed):0
   const rolling=dir*Math.max(0,speed-h*drag)
   v=T.MathUtils.clamp(rolling+h*(torque-9.81*slope*Math.min(1,speed)), -6.5,26)
  }
  if(x>6&&v>9)v=Math.max(9,v-12*h)
  steer+=(turn-steer)*(1-Math.exp(-h*10))
  const rate=Math.min(1.62,Math.abs(v)*.28,18/Math.max(1,Math.abs(v)))
  const load=braking*Math.max(0,Math.min(1,(v-4)/8))
  drift33+=(steer*load*.235-drift33)*(1-Math.exp(-h*(load>.2?6:9)))
  if(v<2)drift33=0
  angle+=h*steer*Math.sign(v)*rate*(1+.21*load)
 }
}

function movePlayer(dt){
 const force=+keys.has('up')-keys.has('down'),turn=+keys.has('right')-keys.has('left')
 if(walking){
  let traveled=0
  if(aboard38)marine38(dt,force,turn)
  else if(!seated){
  if(typeof ride36!=='undefined'&&ride36){
   velocity36+=((force>0?7:force<0?-2:0)-velocity36)*(1-Math.exp(-dt*(force<0?5:2.2)))
   yaw+=turn*dt*1.77
   const dx=Math.sin(yaw),dz=-Math.cos(yaw),step=velocity36*dt
   const a=px+dx*step,b=pz+dz*step
   const safe=(u,w)=>u< -5.69&&u> -23.18&&w<17&&w> -318&&free(u,w)
   if(safe(a,b)&&safe(a+dx*.61,b+dz*.61)&&safe(a-dx*.61,b-dz*.61)){
    px=a;pz=b;cycle36.spin+=step
   }else velocity36=0
   cycle36.n.position.set(px,.18,pz);cycle36.n.rotation.y=pi-yaw;cycle36.n.visible=true
   cycle36.body.rotation.z=-turn*velocity36*.023;pedal36(cycle36)
  }else{
  held37=force>0?held37+dt:0
  const fast=force>0&&!keys.has('stroll')&&(keys.has('sprint')||held37>.64)
  const target=force*(swimming38()?2.45:fast?(keys.has("sprint")?4.65:3.96):1.75)
  pace37=force?pace37+T.MathUtils.clamp(target-pace37,-dt*12,dt*9):0
  yaw+=turn*dt*2.15
  const count=Math.ceil(Math.abs(pace37*dt)/.14)||1
  const dx=pace37*dt*Math.sin(yaw)/count,dz=-pace37*dt*Math.cos(yaw)/count
  const ox=px,oz=pz
  for(let i=0;i<count;i++){
   if(free(px+dx,pz))px+=dx
   if(free(px,pz+dz))pz+=dz
  }
  traveled=Math.hypot(px-ox,pz-oz)
  blend37=T.MathUtils.smoothstep(Math.abs(pace37),1.85,3.88)
  phase37=(phase37+1+Math.sign(pace37)*traveled/(1.26+1.36*blend37+.24*T.MathUtils.smoothstep(Math.abs(pace37),3.96,4.65)))%1
  }
  }
  if(!traveled)pace37=held37=blend37=0
  hero.position.set(px,seated?-.061:roadY(px,pz)+(pz>28&&Math.abs(px)>7&&px<10?.145:pz< -340&&locateRoad(px,pz).dist>7.25&&!nearJ(px,pz,16)?.15:(pz>-340&&Math.abs(px)>(pz>=-320&&pz<16?5.57:7)&&(px<11||pz< -11)&&pz<19?.18:.035)),pz)
  if(pz>=53)hero.position.y=seated?.terrace?-.212:sandY38(px,pz)+(seated?-.38:0)
  hero.rotation.x=0;hero.rotation.y=pi-yaw
  const moving=traveled>0?Math.min(1,Math.abs(pace37)/1.2):0
  hero.Walk.weight=moving*(1-blend37)
  if(hero.Run){hero.Run.weight=moving*blend37;hero.Run.time=hero.Walk.time=phase37}
  if(hero.Sprint){
   hero.Sprint.weight=moving*blend37*T.MathUtils.smoothstep(Math.abs(pace37),3.96,4.65)
   hero.Run.weight-=hero.Sprint.weight
   hero.Sprint.time=phase37
  }
  for(const [bone,q] of standingPose)bone.quaternion.copy(q)
  standingPose.clear()
  hero.Idle.weight=1-moving;hero.mix.update(dt)
  if(seated)seatedPose()
  if(pz>82)pose38(clock38+=dt,turn)
 }else{
  pace37=held37=blend37=0
  drivetrain(dt,force,turn)
  const n=Math.ceil(Math.abs(dt*v)*5)||1
  for(let i=0;i<n;i++){
   let a=x+v*dt*Math.sin(angle-drift33)/n,b=z-v*dt*Math.cos(angle-drift33)/n
   const travel=slideTraffic(x,z,a,b)
   if(!travel||enteringCrosswalk(x,z,...travel)){v=0;break}
   if(travel[0]!==a||travel[1]!==b){
    v*=Math.exp(-dt*.36/n)
    a=travel[0];b=travel[1]
    if(!roadOK(a,b)){v=0;break}
   }
   if(!roadOK(a,b)){
    // Slide along the curb without snapping yaw or the view to the road axis.
    let tx=0,tz=1
    if(Math.hypot(x,z-40)<2.8){
     const r=Math.hypot(x,z-40)||1;tx=(z-40)/r;tz=-x/r
    }else if(z<-335){
     const {edge}=locateRoad(x,z)
     tx=edge.dx;tz=edge.dz
    }else if(x>6&&Math.abs(z-24)<8&&x<10.5){
     const sx=roadOK(a,z),sz=roadOK(x,b)
     if(sx||sz){
      const alongX=sx&&(!sz||Math.abs(a-x)>Math.abs(b-z))
      if(approachingVehicle(x,z,alongX?a:x,alongX?z:b)){v=0;break}
      if(alongX)x=a;else z=b
      v*=Math.exp(-dt*2/n);continue
     }
    }else if(x>6){tx=1;tz=0}
    const step=(a-x)*tx+(b-z)*tz
    if(Math.abs(step)>.08*Math.abs(v*dt/n)&&roadOK(x+tx*step,z+tz*step)&&!approachingVehicle(x,z,x+tx*step,z+tz*step)){
     x+=tx*step;z+=tz*step;v*=Math.exp(-dt*2/n);continue
    }
    v=0;break
   }
   x=a;z=b
  }
 }
 distance=Math.round(Math.hypot(x-px,z-pz))
 const action=$('#action')
 const bench=nearbyBench()
 action.hidden=walking&&!nearCar()&&!bench&&!seated
 action.textContent=seated?'Встать · E':bench?'На скамейку · E':walking?'Сесть · E':Math.abs(v)>.65?'Стоп':'Выйти · E'
 if(typeof spot36==='function'&&spot36()){action.hidden=false;action.textContent=spot36()+' · E'}
 if(spot38()){action.hidden=false;action.textContent=spot38()+' · E'}
 $('#view').hidden=walking
 $('#up').textContent=walking?(blend37>.5?'Бег':'Идти'):'Газ'
 $('#down').textContent=walking?'Назад':'Тормоз'
 if(typeof ride36!=='undefined'&&ride36){$('#up').textContent='Ехать';$('#down').textContent='Тормоз'}
 if(aboard38||swimming38())$('#up').textContent=aboard38?'Газ':'Плыть'
 document.body.classList.toggle('foot',walking)
 $('#note').textContent=seated?'':walking&&pz>50?(aboard38?'Гидроцикл · '+Math.round(Math.abs(speed38)*3.6)+' км/ч':swimming38()?'Заплыв · развернись к пляжу':pz>77?'Гидроцикл у жёлтых буйков':'Городской пляж'):walking&&px< -11&&pz<20?(Math.abs(pz+43)<7?"Воркаут":[-31,-114,-199].some(b=>Math.abs(pz-b)<4)?"Шахматы":"Приморский парк"):walking&&px< -12?(pz>43&&px> -32?'Sunset Café':'Закатный пирс'):!walking&&z>32?'Закатная набережная · к пирсу пешком':walking?(nearCar()?'':distance>30?'Карт · '+distance+' м':pz<17&&px>38?'Прямо в гараж · W':'' ):x>9?'Через ворота, затем направо':z<-270?wayfinding(x,z,angle):z>13&&z<32&&Math.cos(angle)<-.4?'Вилла слева':''
}
// Campaign map origin 571,581. The legacy world has the house at 98,147.
const atlas=(a,b)=>[571+(a-55)/5.6,581+(b-11)/5.6]
function wayfinding(a,b,heading){
 const near=(p,r)=>Math.hypot(p[0]-a,p[1]-b)<r
 if(near(Port,87))return 'Порт · круговой разворот'
 if(a<-461)return Math.sin(heading)<0?'Порт · '+Math.round(Math.hypot(a-Port[0],b-Port[1]))+' м':'Мост → Марина'
 if(near(South,82)&&Math.cos(heading)>.5)return '← Мост    ↑ Квартал'
 if(near(South,64))return 'К вилле · на юг ↓'
 if(near(East,67))return 'Поворот к марине'
 if(near(Fork,68))return 'Порт ↙   Марина ↑   Вилла ↘'
 if(near(West,62))return 'Вдоль марины'
 if(near(North,46)||near(Square,46))return 'Квартал маяка'
 if(b<-398)return 'Район марины'
 return Math.cos(heading)<0?'К вилле':'Перекрёсток · '+Math.round(Math.hypot(a-South[0],b-South[1]))+' м'
}
const atlasPanel=$('#atlasPanel')
function mapPlace(id,a,b){
 const [u,w]=atlas(a,b)
 $(id).setAttribute('transform','translate('+u+' '+w+')')
}
$('#district').onclick=()=>{
 keys.clear()
 const lines=[[[44,24],[0,24],[0,-340]],[[0,24],[0,40],[-43,40]],[[0,40],[0,76],[32,76],[32,87]],[[-26,40],[-26,47]],...districtRoutes]
 const trace=lines.map(r=>'M'+r.map(([a,b])=>atlas(a,b).join(',')).join('L')).join(' ')
 $('#routeBorder').setAttribute('d',trace);$('#routeLine').setAttribute('d',trace)
 mapPlace('#myKart',x,z);mapPlace('#myPlace',walking?px:x,walking?pz:z)
 $('#locationText').textContent=walking&&pz>51?'Городской пляж · до виллы '+Math.round(Math.hypot(px-44,pz-24))+' м':walking?'До карта · '+Math.round(Math.hypot(px-x,pz-z))+' м':'За рулём · до гаража '+Math.round(Math.hypot(x-44,z-24))+' м'
 atlasPanel.showModal()
}
$('#closeAtlas').onclick=()=>atlasPanel.close()

import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {clone as cloneSkin} from 'three/addons/utils/SkeletonUtils.js';
import {HDRLoader} from 'three/addons/loaders/HDRLoader.js';
// Reuse original vertex attributes and skin weights. Only the index changes.
const distantMeshes=new WeakMap()
function distant(g,resolution){
 if(distantMeshes.has(g))return distantMeshes.get(g)
 g.computeBoundingBox()
 const box=g.boundingBox, size=box.getSize(V()),scale=resolution/Math.max(...size.toArray())
 const p=g.attributes.position,lookup=new Map(),vertex=new Uint32Array(p.count)
 for(let i=0;i<p.count;i++){
   const k=Math.round((p.getX(i)-box.min.x)*scale)+128*Math.round((p.getY(i)-box.min.y)*scale)+16384*Math.round((p.getZ(i)-box.min.z)*scale)
   if(!lookup.has(k))lookup.set(k,i)
   vertex[i]=lookup.get(k)
 }
 const ids=[],idx=g.index?.array
 for(let i=0;i<(idx?idx.length:p.count);i+=3){
   const a=vertex[idx?idx[i]:i],b=vertex[idx?idx[i+1]:i+1],c=vertex[idx?idx[i+2]:i+2]
   if(a!==b&&b!==c&&c!==a)ids.push(a,b,c)
 }
 const reduced=new T.BufferGeometry()
 for(const key in g.attributes)reduced.setAttribute(key,g.attributes[key])
 reduced.setIndex(ids);reduced.boundingBox=g.boundingBox
 distantMeshes.set(g,reduced);return reduced
}

async function prepareAssets(){
 const pack=JSON.parse($('#payload').textContent);$('#payload').remove()
 const [blade,suite]=await Promise.all(['frond.webp','lounge.jpg'].map(n=>new T.TextureLoader().loadAsync('data:image/'+(n.endsWith('jpg')?'jpeg':'webp')+';base64,'+pack[n])))
 for(let tex of [blade,suite]){tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4}
 frond.map=blade;frond.alphaTest=.4;frond.needsUpdate=true
 suites29.forEach((m,i)=>{
  const t=suite.clone();t.repeat.set(i%2?-.49:.49,.87);t.offset.set([0,.66,.36,.99][i],.04);t.needsUpdate=true
  m.map=m.emissiveMap=t;m.needsUpdate=true
 })
 rooms.map=rooms.emissiveMap=suite;rooms.needsUpdate=true
 const bytes=n=>Uint8Array.from(atob(pack[n]),c=>c.charCodeAt(0)).buffer
 const loader=new GLTFLoader()
 panoramas=new Image();panoramas.src='data:image/jpeg;base64,'+pack['sky.jpg'];await panoramas.decode();skyPaint(mode)
 const hd=new HDRLoader().parse(bytes('sunset.hdr'))
 const hdr=new T.DataTexture(hd.data,hd.width,hd.height,T.RGBAFormat,hd.type)
 hdr.mapping=T.EquirectangularReflectionMapping;hdr.flipY=true;hdr.needsUpdate=true; scene.environment=hdr
 async function finish(m,name,y){
 for(let key of ['map','normalMap']){
 let tex=await new T.TextureLoader().loadAsync('data:image/jpeg;base64,'+pack[name+(key==='map'?'':'_n')+'.jpg'])
 if(key==='map')tex.colorSpace=T.SRGBColorSpace
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(m===road?2.3:1,y);tex.anisotropy=8;m[key]=tex
 }
 m.normalScale.setScalar(m===road?.47:.54);m.needsUpdate=true
 }
 road.bumpMap=null;road.color.set(0xcabeb8)
 const [sport,...models]=await Promise.all(['Apex','Monkey'].map(async n=>loader.parseAsync(await new Response(new Blob([bytes(n+'.glb')]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(),'')))
 await Promise.all([finish(road,'asphalt_02',59),finish(limestone,'beige_wall_001',2)])
 for(const slot of ['map','normalMap']){highway[slot]=road[slot].clone();highway[slot].repeat.set(2.3,1.8);highway[slot].needsUpdate=true}
 highway.color.copy(road.color);highway.normalScale.copy(road.normalScale);highway.needsUpdate=true
 for(const m of limestone.userData.facades){
  for(const slot of ['map','normalMap']){
   m[slot]=limestone[slot].clone();m[slot].repeat.set(3,3);m[slot].needsUpdate=true
  }
  m.normalScale.set(.44,.44);m.needsUpdate=true
 }

 // Trim follows the measured rear profile of the 4.72 m roadster.
 const rearKit45=new T.Group()
 {
  const bins=new Map(),ruby=basic(0xff3023),chrome=mat(0xb4b5aa,{metalness:.75,roughness:.19})
  function part(m,g,x,y,z,rx=0,ry=0,rz=0){
   const b=g.index?g.toNonIndexed():g
   b.applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,rz))).translate(x,y,z)
   if(!bins.has(m))bins.set(m,[])
   bins.get(m).push(b)
  }
  const pad=(m,x,y,z,w,h,d,r,ry=0)=>part(m,new RoundedBoxGeometry(w,h,d,2,r),x,y,z,0,ry)
  function strip(m,r,pts){
   part(m,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>V(...p))),18,r,7),0,0,0)
  }
  pad(grill,0,.526,-2.36,.74,.235,.066,.029)
  pad(chrome,0,.528,-2.397,.534,.142,.017,.007)
  const plate=new T.PlaneGeometry(.51,.121)
  part(number45,plate,0,.528,-2.407,0,pi)
  pad(grill,0,.251,-2.299,1.81,.206,.137,.055)
  pad(grill,0,.742,-2.322,1.21,.122,.091,.032)
  pad(ruby,0,.752,-2.374,1.12,.021,.015,.006)
  pad(chrome,0,.663,-2.36,.136,.021,.019,.008)
  for(const s of [-1,1]){
   pad(grill,s*.697,.742,-2.298,.593,.168,.104,.047,s*.146)
   for(const y of [.728,.773])strip(ruby,.014,[[s*.472,y,-2.368],[s*.696,y,-2.357],[s*.924,y+.027,-2.323],[s*.955,y+.04,-2.287]])
   strip(chrome,.015,[[0,.889,-2.313],[s*.46,.902,-2.304],[s*.89,.891,-2.236]])
   for(let j=0;j<2;j++){
    const x=s*(.674+j*.141)
    part(chrome,new T.CylinderGeometry(.065,.067,.154,18),x,.254,-2.335,pi/2)
    part(grill,new T.CircleGeometry(.051,18),x,.254,-2.414,0,pi)
   }
   for(let j=0;j<3;j++)pad(grill,s*(.094+.175*j),.169,-2.281,.026,.13,.253,.009)
   pad(ruby,s*.823,.418,-2.315,.153,.022,.03,.008,s*.13)
  }
  for(const [m,g] of bins){
   const o=new T.Mesh(mergeGeometries(g),m)
   o.receiveShadow=true;rearKit45.add(o)
  }
 }

 for(let a of autos)if(a.sport){
 const car=sport.scene.clone(true)
 car.traverse(o=>{
 if(/^Wheel(Front|Rear)[LR]$/.test(o.name)){
 if(o.name.includes('Front'))o.quaternion.premultiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0,0,1),pi/6))
 a.wheels.push(o)
 }
 if(!o.isMesh)return
 o.castShadow=o.receiveShadow=true
 if(o.material.name.startsWith('Paint')){
 let m=o.material=o.material.clone()
 enamel45(m);m.color.set(a.blue45?0x075bc6:a.side===1?0x125ba3:0xdc1028);m.metalness=.53;m.roughness=.22
 }
 })
 let box=new T.Box3().setFromObject(car,true),scale=4.72/box.getSize(new T.Vector3()).z
 car.scale.setScalar(scale);box.getCenter(car.position).multiplyScalar(-scale);car.position.y=-box.min.y*scale+.005
 a.n.add(car,rearKit45.clone());scene.add(a.n)
 }

 const source=models[0]
 const weave37=tex(256,256,c=>{
  c.fillStyle='#888';c.fillRect(0,0,256,256)
  for(let y=0;y<256;y+=2)for(let x=y%4;x<256;x+=4){
   c.fillStyle='#bbb';c.fillRect(x,y,2,1);c.fillStyle='#555';c.fillRect(x,y+1,2,1)
  }
 })
 weave37.repeat.set(10,10)
 const hair37=coat37(0xffffff).map
 hair37.repeat.set(3,3)
 source.scene.traverse(o=>{
  if(!o.isMesh)return
  const m=o.material
  if(m.name.startsWith('clothes/male'))Object.assign(m,{bumpMap:weave37,bumpScale:.0018,roughness:.58})
  if(o.name==='Cranium'||o.name.startsWith('Auricle'))Object.assign(m,{bumpMap:hair37,bumpScale:.0018,roughness:.81})
  if(/glass|lens/i.test(o.name))Object.assign(m,{roughness:.17,metalness:.39})
  if(/chain/i.test(o.name))Object.assign(m,{roughness:.26,metalness:.74})
 })
 const original=source.animations.find(c=>c.name==='Walk')
 for(const clip of clips37)for(const track of original.tracks)
  if(!clip.tracks.some(a=>a.name===track.name))clip.tracks.push(track.clone().scale(1/original.duration))
 hero=cloneSkin(source.scene);scene.add(hero)
 hero.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=true;o.frustumCulled=false}})
 hero.traverse(o=>{if(o.isMesh&&o.material.name.startsWith('clothes/shoes')){o.material=o.material.clone();o.material.color.set(0xfff0ce)}})
 const crest37=tex(512,512,c=>{
  c.textAlign='center';c.fillStyle=c.strokeStyle='#ffda89';c.lineWidth=8
  c.beginPath();c.arc(256,209,172,0,2*pi);c.stroke()
  c.lineWidth=3;c.beginPath();c.arc(256,209,156,0,2*pi);c.stroke()
  c.font='bold 292px Georgia,serif';c.fillText('♠',256,301)
  c.font='bold 68px Georgia,serif';c.fillText('TWO ACES',256,467,470)
  c.globalCompositeOperation='source-atop';c.fillStyle='#65351555'
  for(let i=-512;i<512;i+=5){c.beginPath();c.moveTo(i,0);c.lineTo(i+512,512);c.strokeStyle=c.fillStyle;c.lineWidth=2;c.stroke()}
 })
 crest37.wrapS=crest37.wrapT=T.ClampToEdgeWrapping
 hero.traverse(o=>{
  if(!o.isMesh||!o.material.name.startsWith('clothes/male'))return
  const m=o.material=o.material.clone()
  m.onBeforeCompile=s=>{
   s.uniforms.clubPatch={value:crest37}
   s.vertexShader='varying vec3 jacket;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\njacket=position;')
   s.fragmentShader='varying vec3 jacket;uniform sampler2D clubPatch;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
    vec2 patchUV=(jacket.xy-vec2(0.,1.334))*vec2(-3.45,3.2)+.5;
    vec4 thread=texture2D(clubPatch,patchUV);
    diffuseColor.rgb=mix(diffuseColor.rgb,thread.rgb,thread.a*step(jacket.z,-.047));`)
  }
 })
 hero.mix=new T.AnimationMixer(hero)
 for(const clip of source.animations)hero[clip.name]=hero.mix.clipAction(clip.name==='Walk'?clips37[0]:clip).play()
 hero.Run=hero.mix.clipAction(clips37[1]).play()
 hero.Sprint=hero.mix.clipAction(clips37[2]).play();hero.Sprint.weight=0;hero.Sprint.paused=true
 hero.Run.weight=0;hero.Run.paused=hero.Walk.paused=true
 hero.Walk.weight=0
 const brim=new T.CylinderGeometry(1,1,1,36),dome=new T.SphereGeometry(1,32,14,0,2*pi,0,pi/2)
 const straw=mat(0xc5934a),dark=mat(0x171820),jade=mat(0x006e61),ivory=mat(0xffedce),wine=mat(0x732143)
 function hat(root,type){
   const add=(g,m,x,y,z,w,h,d)=>mesh(g,m,x,y,z,w,h,d,root)
   if(type===1||type===5){
    const cloth=type===1?straw:ivory
    add(brim,cloth,0,.605,-.071,1.02,.051,.966)
    add(new T.CylinderGeometry(.604,.763,.448,36),cloth,0,.823,-.081,1,1,1.07)
    add(brim,type===1?jade:dark,0,.699,-.082,.756,.132,.804)
   }else if(type===3||type===6){
    let fabric=type===3?wine:dark
    add(dome,fabric,0,.509,-.096,.804,.588,.893)
    add(brim,fabric,0,.518,-.091,.81,.115,.9)
    add(brim,fabric,0,.488,.729,.697,.05,.535).rotation.x=.075
    add(ball,brass,0,.786,.712,.071,.071,.071)
   }else if(type===4){
    add(dome,dark,0,.547,-.106,.84,.661,.94)
    add(brim,dark,0,.529,-.1,.85,.242,.935)
    add(cube,brass,0,.548,.836,.25,.084,.013)
   }
 }
 spawn33(source)
 const coats=[[1,1,1],[4.4,.62,.34],[1,1,1],[.57,.54,1.48],[.5,.38,.35],[4.6,1.25,1.32],[3.9,.26,.35],[1.6,.47,1.76]]
 populate35(source,hat,coats)
 for(let i=0;i<32+crossingSites.length*2+20;i++){
 const n=new T.Group(),k=(i+2*Math.floor(i/8))%8,h=cloneSkin(source.scene)
 scene.add(n);n.add(h);n.position.set(i%2?9.57:-9.57,.176,-i*9.56-4)
 let size=[1.01,.95,1,.92,1.047,.965,1.02,.97][k]
 n.scale.set(size*[1,.96,1,.94,1.055,1.02,.97,1.05][k],size,size)
 const crown=h.getObjectByName('PokerCrown')
 hat(crown,k)
 h.getObjectByName('Sunglasses').visible=![3,4,7].includes(k)
 h.getObjectByName('Cranium').material=h.getObjectByName('Cranium').material.clone()
 h.getObjectByName('Cranium').material.color.set([0xffffff,0xffeee0,0xffffff,0xedc4a5,0xdeddec,0xf6e3d8,0xebd2bd,0xffdfcf][k])
 h.traverse(o=>{if(o.isMesh){
 o.castShadow=o.receiveShadow=true
 if(o.isSkinnedMesh)o.frustumCulled=false
 if(o.material.name.startsWith('clothes/male')){o.material=o.material.clone();o.material.color.setRGB(...coats[k])}
 if(o.material.name.startsWith('clothes/shoes')&&[1,3,5].includes(k)){o.material=o.material.clone();o.material.color.set(0xfff3d9)}
 }})
 const levels=[],ornaments=[]
 h.traverse(o=>{
   if(!o.isMesh)return
   if(o.name==='Cranium'||o.name.startsWith('Auricle'))levels.push([o,o.geometry,distant(o.geometry,o.name==='Cranium'?24:11)])
   if(o.name.toLowerCase().includes('chain')||o.geometry.attributes.position.count===55104)ornaments.push(o)
 })
 let p={levels,ornaments,n,offset:i,base:n.position.z,mix:new T.AnimationMixer(h),size}
 for(let clip of source.animations)p[clip.name]=p.mix.clipAction(clip.name==='Walk'?clips37[0]:clip).play()
 people.push(p)
 }
 for(const [i,[a,b,theta,k]] of [[-24,49.83,pi,6],[-29.08,44.96,pi/2,1],[-26.92,44.96,-pi/2,3],[-18.72,44.96,-pi/2,5],[-20.88,44.96,pi/2,7],[15,59.98,0,1],[12,62.29,pi,3],[18,62.29,pi,5]].entries()){
  const actor=cloneSkin(source.scene)
  scene.add(actor);actor.position.set(a,i===5?.1:i>5?.108:i?-.109:.29,b);actor.rotation.y=theta
  hat(actor.getObjectByName('PokerCrown'),k)
  actor.getObjectByName('Sunglasses').visible=i===1||i===3
  actor.traverse(o=>{
   if(!o.isMesh)return
   o.castShadow=o.receiveShadow=true
   if(o.isSkinnedMesh)o.frustumCulled=false
   if(o.material.name.startsWith('clothes/male')){o.material=o.material.clone();o.material.color.setRGB(...(i?coats[k]:[2.2,1.56,.86]))}
  })
  const mix=new T.AnimationMixer(actor)
  mix.clipAction(source.animations.find(c=>c.name==='Idle')).play();mix.update(i*.38)
  patrons.push([actor,i,mix])
 }
 cup29=new T.Group();scene.add(cup29)
 mesh(new T.CylinderGeometry(.085,.062,.17,24),porcelain,0,0,0,1,1,1,cup29)
 mesh(cyl,mat(0x482716),0,.087,0,.079,.005,.079,cup29)
 mesh(cyl,emerald,0,0,0,.079,.056,.079,cup29)
 mesh(cyl,honey,0,.078,0,.087,.009,.087,cup29)

}

// Damped body movement is visual only. Positive local Z points to the nose.
function roadFeel(){
 const state={pitch:0,roll:0,heave:0,zoom:0,lift:0,heading:0,boom:0}
 const rate={pitch:0,roll:0,heave:0,zoom:0,lift:0}
 let last=0,previousAngle=0,active=false
 function step(dt,speed,heading,enabled,reset){
  if(!enabled||reset||!active){
   for(const k of Object.keys(rate))rate[k]=state[k]=0
   state.heading=previousAngle=heading;state.boom=0;last=speed;active=enabled
   return state
  }
  if(dt<=0)return state
  const clamp=(a,b)=>Math.max(-b,Math.min(b,a))
  const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a))
  const accel=clamp((speed-last)/dt,13)
  const lateral=clamp(speed*wrap(heading-previousAngle)/dt,15)
  last=speed;previousAngle=heading
  const fast=Math.min(1,Math.abs(speed)/26)
  const n=Math.ceil(dt*120),h=dt/n
  function spring(key,target,f,damping){
   for(let i=0;i<n;i++){
    rate[key]+=h*(f*f*(target-state[key])-2*f*damping*rate[key])
    state[key]+=h*rate[key]
   }
  }
  spring('pitch',-accel*.0028,13,.74)
  spring('roll',-lateral*.0031,11,.77)
  spring('heave',-.0011*Math.abs(accel)-.0006*Math.abs(lateral),15,.64)
  spring('zoom',fast*4.2+Math.max(0,accel)*.17,6,.94)
  spring('lift',accel*.024+fast*.49,7,.91)
  state.heading=heading-clamp(wrap(heading-state.heading)*Math.exp(-dt*8.6),.155)
  return state
 }
 return {state,step}
}

async function start() {
 await prepareAssets();
  let bytes = Uint8Array.from(atob($("#kart").textContent), (c) =>
      c.charCodeAt(0),
    ),
    data = await new Response(
      new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip")),
    ).json();
  for (let g of data.mesh.geometries)
    for (let a of Object.values(g.data.attributes))
      if (a.scale) {
        let b = Uint8Array.from(atob(a.array), (c) => c.charCodeAt(0));
        a.array = Float32Array.from(
          new Int16Array(b.buffer),
          (v) => v / a.scale,
        );
      }
  let car = await new T.ObjectLoader().parseAsync(data.mesh),
    wheels = data.wheels.map((id) => car.getObjectByProperty("uuid", id));
  const owned=bridge?.vehicle
  if(owned){
    car=owned.root;wheels=owned.wheels
    // WebGLRenderer checks instanceof in the iframe realm.
    const seen=new Set()
    car.traverse(o=>{
      const g=o.geometry
      if(!g)return
      for(const attr of [g.index,...Object.values(g.attributes)]){
        const buffer=attr?.isInterleavedBufferAttribute?attr.data:attr
        if(!buffer||seen.has(buffer))continue
        seen.add(buffer)
        buffer.array=structuredClone(buffer.array)
      }
    })
  }
  scene.add(car);
  car.traverse((a) => {
    if (a.isMesh) {
      a.castShadow = a.receiveShadow = true;
    }
  });
  let bounds = new T.Box3().setFromObject(car);
  car.traverse(o=>{if(o.isMesh&&o.material.isMeshStandardMaterial){
   o.material.envMapIntensity=1.75
   if(o.material.metalness>.48)o.material.roughness=T.MathUtils.clamp(o.material.roughness,.18,.38)
  }})
  console.log("kart", bounds.min.toArray(), bounds.max.toArray());
  let driver = new T.Group();
  driver.position.set(0, 0.96, -0.55);
  car.add(driver);
  let fur = mat(0x302119),
    skin = mat(0xa46b47),
    coat = mat(0x05503a);
  function part(m, x, y, z, w, h, d) {
    return mesh(ball, m, x, y, z, w, h, d, driver);
  }
  const torso=part(coat, 0, 0.19, 0, 0.249, 0.29, 0.16);
  // Kart chassis local forward +Z. The asset uses +X before its root transform.
  const steeringHub = new T.Group(), rimAxis=V(0,-.459,.888).normalize()
  steeringHub.position.set(0,1.10,.42)
  car.add(steeringHub)
  if(!owned?.closedCabin){
  const rimParts=[]
  car.updateMatrixWorld(true)
  car.traverse(o=>{
    if(!o.isMesh)return
    const box=new T.Box3().setFromObject(o),center=box.getCenter(V()),extent=box.getSize(V())
    if(Math.abs(center.x)<.01&&Math.abs(center.y-1.11)<.05&&Math.abs(center.z-.4)<.065&&extent.x<.73&&extent.y<.65)rimParts.push(o)
  })
  if(!owned&&rimParts.length!==5)throw Error('Не найдены детали руля')
  rimParts.forEach(o=>steeringHub.attach(o))
  // The gold inlay shares a draw call with chassis trim. Split only triangles
  // inside the inclined steering disc, retaining UVs and vertex normals.
  let trim
  car.traverse(o=>{if(o.isMesh&&o.geometry.index&&o.material.color?.getHex()===0xe6b544)trim=o})
  if(trim){
  const geo=trim.geometry,points=geo.attributes.position,indices=geo.index.array
  const fixed=[],rotating=[],local=new T.Matrix4().copy(car.matrixWorld).invert().multiply(trim.matrixWorld)
  const inside=Array.from({length:points.count},(_,i)=>{
    const p=V().fromBufferAttribute(points,i).applyMatrix4(local).sub(steeringHub.position)
    return Math.abs(p.dot(rimAxis))<.095&&p.length()<.402
  })
  for(let i=0;i<indices.length;i+=3){
    const a=indices[i],b=indices[i+1],c=indices[i+2]
    ;(inside[a]&&inside[b]&&inside[c]?rotating:fixed).push(a,b,c)
  }
  const inlay=new T.Mesh(geo.clone(),trim.material)
  inlay.position.copy(trim.position);inlay.rotation.copy(trim.rotation);inlay.scale.copy(trim.scale)
  for(const a of Object.values(inlay.geometry.attributes))a.array=structuredClone(a.array)
  geo.setIndex(new T.Uint32BufferAttribute(fixed,1));inlay.geometry.setIndex(new T.Uint32BufferAttribute(rotating,1))
  trim.parent.add(inlay);steeringHub.attach(inlay)
  }
  }
  // Leather grain and inset palm panels in local wheel coordinates.
  const hide=tex(256,256,c=>{
    let seed=714
    for(let i=0;i<65536;i++){
      seed=(Math.imul(seed,1664525)+1013904223)>>>0
      const k=120+(seed>>>26)
      c.fillStyle='rgb('+k+','+k+','+k+')';c.fillRect(i%256,i>>8,1,1)
    }
  })
  hide.wrapS=hide.wrapT=T.RepeatWrapping
  const leather=mat(0x15191a,{roughness:.48,bumpMap:hide,bumpScale:.0018})
  const forest=mat(0x095544,{roughness:.53,bumpMap:hide,bumpScale:.0016})
  const stitch=mat(0xdcb468,{metalness:.48,roughness:.42})
  const handGeo=new T.SphereGeometry(1,20,14)
  const head=[part(fur,0,.54,.04,.183,.196,.18)]
  function combine(group){
    const materials=new Set(group.children.map(o=>o.material))
    for(const material of materials){
      const parts=group.children.filter(o=>o.material===material)
      const geometry=mergeGeometries(parts.map(o=>{
        o.updateMatrix()
        return o.geometry.clone().applyMatrix4(o.matrix)
      }))
      group.remove(...parts)
      const joined=new T.Mesh(geometry,material)
      joined.receiveShadow=true
      joined.castShadow=material===leather
      group.add(joined)
    }
  }
  const arms=[]
  for(let side of [-1,1]){
    head.push(part(skin,side*.18,.52,.025,.054,.072,.035))
    const palm=new T.Group()
    steeringHub.add(palm)
    palm.position.set(side*.303,.083,.045)
    palm.rotation.set(.475,0,-side*.21,'XYZ')
    function pad(m,x,y,z,w,h,d){
      return mesh(handGeo,m,side*x,y,z,w,h,d,palm)
    }
    pad(leather,.013,0,-.027,.058,.082,.054)
    pad(forest,.008,.001,-.061,.048,.069,.024)
    for(let i=0;i<4;i++){
      let y=.051-i*.032,len=.046-.003*Math.abs(1-i)
      pad(leather,.047,y,-.002,.027,.019,len)
      pad(leather,.009,y,.032,len,.018,.021)
      pad(forest,.03,y,-.045,.022,.015,.017)
    }
    pad(leather,-.032,.045,-.052,.028,.058,.024).rotation.z=side*.51
    pad(forest,-.047,.079,-.043,.023,.032,.021).rotation.z=side*.64
    for(let s of [-1,1])pad(stitch,.012+s*.031,.001,-.079,.0016,.046,.0016)
    const cuff=new T.Group();car.add(cuff)
    for(let [m,r,h,z] of [[leather,.073,.105,0],[stitch,.074,.005,.041],[stitch,.074,.004,-.043],[forest,.074,.049,-.004]]){
      mesh(cyl,m,0,0,z,r,h,r,cuff).rotation.x=pi/2
    }
    combine(palm);combine(cuff)
    arms.push({side,palm,cuff,upper:mesh(handGeo,coat,0,0,0,1,1,1,car),lower:mesh(handGeo,forest,0,0,0,1,1,1,car)})
  }
  const screen=tex(512,160,()=>{})
  const pod=new T.Group()
  pod.position.set(0,.944,.266);pod.rotation.x=.475;steeringHub.parent.add(pod)
  mesh(cube,leather,0,0,0,.226,.083,.045,pod)
  const panelFace=mesh(new T.PlaneGeometry(.21,.066),basic(0xffffff,{map:screen}),0,0,-.024,1,1,1,pod)
  panelFace.rotation.y=pi
  panelFace.castShadow=false
  let lastSpeed=-999
  function dash(){
    pod.visible=!owned?.closedCabin&&driverView&&!gallery
    const speed=Math.round(v*3.6)
    if(!pod.visible||speed===lastSpeed)return
    lastSpeed=speed
    const c=screen.image.getContext('2d')
    c.fillStyle='#061618';c.fillRect(0,0,512,160)
    c.fillStyle='#fff4d5';c.font='bold 110px Arial';c.textAlign='right'
    c.fillText(Math.abs(speed),286,141)
    c.fillStyle='#efc367';c.font='bold 38px Arial';c.textAlign='left';c.fillText('КМ/Ч',306,128)
    c.fillStyle='#71eac2';c.fillText(speed<0?'R':speed===0?'N':'D',54,126)
    for(let i=0;i<22;i++){
      c.fillStyle=i/22<=Math.abs(speed)/90?(i>18?'#ff7b51':'#78e9c2'):'#324545'
      c.fillRect(26+i*21,14,16,16)
    }
    screen.needsUpdate=true
  }
  function sleeve(o,a,b,r){
    o.position.lerpVectors(a,b,.5)
    o.scale.set(r,r,a.distanceTo(b)*.5+.048)
    o.quaternion.setFromUnitVectors(V(0,0,1),b.clone().sub(a).normalize())
  }
  if(owned?.closedCabin){
    driver.visible=steeringHub.visible=false
    arms.forEach(a=>a.upper.visible=a.lower.visible=a.cuff.visible=false)
  }
  const suspension=roadFeel()
  car.updateMatrixWorld(true)
  const groundWheels=wheels.map(w=>{
    const hub=car.worldToLocal(w.getWorldPosition(V()))
    const inverse=new T.Matrix3().setFromMatrix4(w.parent.matrixWorld.clone().invert().multiply(car.matrixWorld))
    return {w,hub,base:w.position.clone(),work:V(),inverse}
  })
  const chassisInverse=new T.Quaternion(),offset=V(),rotation30=new T.Euler()
  function groundAxles(body){
    // Leave wheel centres on the graded road, independently of sprung body rotation.
    chassisInverse.setFromEuler(rotation30.set(body.pitch,0,body.roll,'YXZ')).invert()
    for(const {w,hub,base,work,inverse} of groundWheels){
      work.copy(hub);work.y-=body.heave;work.applyQuaternion(chassisInverse)
      offset.copy(work).sub(hub)
      offset.applyMatrix3(inverse)
      w.position.copy(base).add(offset)
    }
  }
  function driveRig(dt){
    steeringHub.quaternion.setFromAxisAngle(rimAxis,steer*.98)
    torso.visible=!driverView||!!gallery;head.forEach(o=>o.visible=!driverView||!!gallery)
    dash()
    for(const {side,palm,cuff,upper,lower} of arms){
      const hand=palm.position.clone().applyQuaternion(steeringHub.quaternion).add(steeringHub.position)
      const shoulder=V(side*.199,1.258,-.514)
      const elbow=shoulder.clone().lerp(hand,.47).add(V(side*.092,-.142,.018))
      sleeve(upper,shoulder,elbow,.089);sleeve(lower,elbow,hand,.071)
      cuff.quaternion.copy(lower.quaternion)
      cuff.position.copy(hand).addScaledVector(hand.clone().sub(elbow).normalize(),-.092)
    }
    if(owned){
      for(const w of wheels){
        w.rotation.order='YXZ'
        w.rotation[w.userData.spinAxis||'x']+=v*dt/(w.userData.rollingRadius||.43)*(w.userData.spinSign||1)
      }
      for(const w of owned.frontWheels)w.rotation.y=-steer*.32
      owned.animate?.(dt)
      return
    }
    for(const w of wheels){
      const front=w.position.x>0
      w.rotation.order='YXZ'
      w.rotation.y=front?-Math.atan2(steer*.49,1+steer*.13*Math.sign(w.position.z)):0
      w.rotation.z-=dt*v/.35
    }
  }
  let exhaust = basic(0xff3519);
  for (let s of [-1, 1]) {
    mesh(
      cube,
      exhaust,
      s * 0.63,
      0.66,
      bounds.min.z + 0.21,
      0.13,
      0.055,
      0.06,
      car,
    );
    glow(s * 0.63, 0.66, bounds.min.z + 0.11, 1.1, 0.65, 0xff2808, 0.68, car);
  }
  let contact = tex(128, 128, (c) => {
    c.fillStyle = "black";
    c.filter = "blur(7px)";
    c.fillRect(15, 14, 98, 100);
  });
  let shadow = mesh(
    new T.PlaneGeometry(2.95, 5.66),
    basic(0x000000, {
      map: contact,
      transparent: true,
      opacity: 0.8,
      depthWrite: false,
    }),
    0,
    0.026,
    0,
  );
  shadow.rotation.x = -pi / 2;
  shadow.castShadow = false;
  // Light positions and aim are in world space, including the bridge grade.
  const beams=[-1,1].map(side=>{
    const light=new T.SpotLight(0xfff1d8,0,29,.36,.78,1)
    scene.add(light,light.target)
    return {side,light}
  })
  let highBeam=false
  const headSwitch=$('#headSwitch')
  function configureLights(high){
    highBeam=high
    headSwitch.setAttribute('aria-pressed',String(high))
    headSwitch.querySelector('span').textContent=high?'Дальний':'Ближний'
    for(const {light} of beams){
      light.angle=high?.154:.39
      light.decay=high?.55:1
      light.distance=high?74:28
      light.penumbra=high?.65:.78
      light.color.set(high?0xf3f8ff:0xfff1d8)
    }
  }
  configureLights(false)
  const toggleLight=()=>{
    if(mode===2&&!walking&&!gallery&&!atlasPanel.open)configureLights(!highBeam)
  }
  headSwitch.onclick=toggleLight
  addEventListener('keydown',e=>{if(e.code==='KeyF'&&!e.repeat&&!e.metaKey&&!e.ctrlKey&&!e.altKey)toggleLight()})
  function aimLights(elevation){
    const on=mode===2&&!walking&&!gallery
    if(!on&&highBeam)configureLights(false)
    if(headSwitch.hidden===on)headSwitch.hidden=!on
    const dx=Math.sin(angle),dz=-Math.cos(angle)
    for(const {light,side} of beams){
      light.intensity=on?(highBeam?104:118):0
      if(!on)continue
      const far=highBeam?24:9
      const lateral=side*.61
      light.position.set(x+dx*1.76-dz*lateral,elevation+.76,z+dz*1.76+dx*lateral)
      const grade=(roadY(x+dx*3,z+dz*3)-roadY(x-dx*3,z-dz*3))/6
      light.target.position.set(x+dx*far-dz*side*.92,elevation+far*grade-.12,z+dz*far+dx*side*.92)
    }
  }
  const note = $("#note");
  const clean=()=>document.body.classList.toggle('clean')
  document.querySelector('#photo').onclick=clean
  renderer.domElement.addEventListener('click',()=>document.body.classList.remove('clean'))
  addEventListener('keydown',e=>{if(e.code==='KeyH'&&!e.repeat)clean();if(e.code==='Escape')document.body.classList.remove('clean')})
  setTimeout(()=>{if(!done)note.textContent=''},3700)
  note.textContent =
    innerWidth < 600
      ? "Газ — ехать · Свайп — обзор · Кадр — скрыть кнопки"
      : "WASD · Потяни мышью, чтобы осмотреться";
  x=44;z=24;angle=-pi/2
  let prev = performance.now(),
    time = 0;
  let look = 0, tilt = 0,
    pan = null,
    release = 0;
  const canvas = renderer.domElement;
  canvas.onpointerdown = (e) => {
    canvas.setPointerCapture(e.pointerId);
    pan = [e.clientX, look, e.pointerId,e.clientY,tilt];
  };
  canvas.onpointermove = (e) => {
    if (pan && e.pointerId === pan[2] && walking && !gallery) tilt=T.MathUtils.clamp(pan[4]+(e.clientY-pan[3])*1.34/innerHeight,-.31,.87)
    if (pan && e.pointerId === pan[2])
      look = T.MathUtils.clamp(
        pan[1] + ((e.clientX - pan[0]) / innerWidth) * 3.4,
        -1.43,
        1.43,
      );
  };
  canvas.onlostpointercapture = () => {
    pan = null;
    release = performance.now() + 900;
  };
  let driverView = false;
  // All voices are synthesised locally. Create the context on a user gesture.
  const soundButton=$('#sound')
  let cityAudio=null,muted=false
  try{muted=localStorage.getItem('twoaces.world.muted')==='1'}catch{}
  function displaySound(){
    soundButton.setAttribute('aria-pressed',String(!muted))
    soundButton.title=(muted?'Включить звук':'Выключить звук')+' · M'
  }
  function createSound(){
    const ctx=new (window.AudioContext||window.webkitAudioContext)()
    const master=ctx.createGain(),limiter=ctx.createDynamicsCompressor()
    master.gain.value=0;limiter.threshold.value=-12;limiter.ratio.value=5
    master.connect(limiter).connect(ctx.destination)
    const smooth=(p,v,t=.07)=>p.setTargetAtTime(v,ctx.currentTime,t)
    const buf=ctx.createBuffer(1,ctx.sampleRate*5,ctx.sampleRate),data=buf.getChannelData(0)
    for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
    function voice(hz,type,pan=0){
      const f=ctx.createBiquadFilter(),amp=ctx.createGain(),pos=ctx.createStereoPanner()
      f.type=type;f.frequency.value=hz;f.Q.value=.72
      amp.gain.value=0;pos.pan.value=pan
      f.connect(amp).connect(pos).connect(master)
      return {f,amp,pos}
    }
    function noise(hz,type,pan){
      const n=ctx.createBufferSource(),o=voice(hz,type,pan)
      n.buffer=buf;n.loop=true;n.connect(o.f);n.start(0,Math.random()*4.7)
      return o
    }
    const harmonic=ctx.createPeriodicWave(new Float32Array(11),new Float32Array([0,.31,.8,.36,.19,.28,.14,.12,.075,.05,.058]))
    function motor(){
      const osc=ctx.createOscillator(),o=voice(500,'lowpass')
      osc.setPeriodicWave(harmonic);osc.frequency.value=38;osc.connect(o.f);osc.start()
      return {...o,osc}
    }
    const engine=motor(),pass=motor(),tyres=noise(680,'bandpass'),air=noise(260,'lowpass'),rub=noise(1800,'bandpass')
    const surf=[noise(330,'lowpass',-.68),noise(1450,'bandpass',-.48)],feet=noise(330,'lowpass')
    const tunnel=ctx.createDelay(.2),echo=ctx.createGain()
    tunnel.delayTime.value=.064;echo.gain.value=0;engine.amp.connect(tunnel).connect(echo).connect(master)
    let musicBeat=-1
    let gear=0,shift=0,lastFoot=-1
    const level=(o,v,t)=>smooth(o.amp.gain,v,t)
    function tick(t,dt){
      const a=walking?px:x,b=walking?pz:z,speed=Math.abs(v),load=Math.abs(throttle)
      const loud=Math.max(0,1-Math.hypot(a+19,b+27)/14)
      const beat=Math.floor(t*3.03)
      if(loud&&musicBeat!==beat&&dt){
       musicBeat=beat
       const o=ctx.createOscillator(),gain=ctx.createGain(),now=ctx.currentTime
       o.type='triangle';o.frequency.value=220*2**([0,7,12,15,3,7,12,10,-5,2,7,10,-2,5,9,5][beat%16]/12)
       gain.gain.setValueAtTime(.001,now);gain.gain.linearRampToValueAtTime(loud*.13,now+.017)
       gain.gain.exponentialRampToValueAtTime(.0001,now+.83)
       o.connect(gain);gain.connect(master);o.start(now);o.stop(now+.85)
      }
      const garage=Math.max(0,Math.min(1,(a-31)/12))*Math.max(0,1-Math.abs(b-24)/11)
      const span=Math.min(1,roadY(a,b)/7)
      const sea=Math.max(span,Math.exp(-Math.abs(a+12)/35)*Math.max(0,Math.min(1,(b+370)/45)),Math.exp(-Math.hypot(a+382,b+580)/94))
      const outside=walking?1:driverView?.48:.76
      smooth(master.gain,muted||gallery||atlasPanel.open||document.hidden?0:.62,.042)
      if(!dt)return
      if(walking||speed<1)gear=0
      else if(v>0&&gear<3&&speed>[8,15,22][gear]){gear++;shift=.16}
      else if(gear&&speed<[6,12,19][gear-1]){gear--;shift=.09}
      shift=Math.max(0,shift-dt)
      const pitch=32+speed*[9.4,6.1,4.7,3.8][gear]+load*8+Math.sin(13*t)*.46
      smooth(engine.osc.frequency,pitch,.068)
      smooth(engine.f.frequency,240+load*760+speed*17)
      level(engine,walking?0:(.069+.065*load+.024*speed/26)*(driverView?1.18:1)*(shift?.57:1))
      smooth(echo.gain,garage*.48)
      level(tyres,.135*speed/26*(1+.5*span));smooth(tyres.f.frequency,420+speed*25)
      level(air,(.035+.24*(speed/26)**2+.08*span)*outside)
      const slip=Math.max(0,Math.abs(steer)*speed-11)/15
      level(rub,.09*slip+.042*braking*Math.min(speed/6,1),.06)
      const wash=(.5+.5*Math.sin(t*1.12+.55*Math.sin(.63*t)))**2
      level(surf[0],(.07+.3*wash)*sea*outside,.2);level(surf[1],(.013+.058*wash)*sea*outside,.18)
      smooth(surf[1].f.frequency,650+wash*1050,.24)
      const heading=walking?yaw:angle
      for(const o of surf)smooth(o.pos.pan,-.67*Math.cos(heading))
      const step=Math.floor(phase37*2)
      if(walking&&pace37&&step!==lastFoot){
        lastFoot=step;const now=ctx.currentTime
        feet.f.frequency.value=step%2?460:395
        feet.amp.gain.cancelScheduledValues(now);feet.amp.gain.setTargetAtTime(.42,now,.007)
        feet.amp.gain.setTargetAtTime(0,now+.017,.034)
      }
      let nearest=39,dx=0,dz=0,velocity=0
      for(const car of [...autos,...cityCars]){
        const u=car.n.position.x-a,w=car.n.position.z-b,d=Math.hypot(u,w)
        if(d<nearest){nearest=d;dx=u;dz=w;velocity=car.speed}
      }
      const pan=(dx*Math.cos(heading)+dz*Math.sin(heading))/Math.max(.5,nearest)
      smooth(pass.pos.pan,Math.max(-1,Math.min(1,pan)),.12)
      smooth(pass.osc.frequency,36+velocity*3.1,.18)
      level(pass,.123*(1-nearest/39)**3*outside,.12)
    }
    return {ctx,tick,quiet(){smooth(master.gain,0,.018)}}
  }
  function wakeSound(){
    if(muted||document.hidden)return
    try{
      cityAudio??=createSound()
      if(cityAudio.ctx.state!=='running')cityAudio.ctx.resume().catch(()=>{})
    }catch{muted=true;displaySound()}
  }
  function toggleSound(){
    muted=!muted
    try{localStorage.setItem('twoaces.world.muted',muted?'1':'0')}catch{}
    displaySound()
    if(muted)cityAudio?.quiet();else wakeSound()
  }
  displaySound();soundButton.onclick=toggleSound
  addEventListener('pointerdown',e=>{if(!soundButton.contains(e.target))wakeSound()},{passive:true})
  addEventListener('keydown',e=>{
    if(e.repeat||e.ctrlKey||e.altKey||e.metaKey)return
    if(e.code==='KeyM')toggleSound()
    else if(bindings[e.code]||e.code==='KeyE')wakeSound()
  })
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden){keys.clear();cityAudio?.quiet();cityAudio?.ctx.suspend().catch(()=>{})}
    else if(cityAudio)wakeSound()
  })

  $("#view").onclick = () => {
    driverView = !driverView;
    $("#view").textContent = driverView ? "Сзади" : "За руль";
  };

  const titles = [
    "",
    "Спорткупе",
    "Седан",
    "Кроссовер",
    "PokerMonkey World",
    "Клуб Two Aces","Марина","Вилла Two Aces","Терраса",
  ];
  function inspect(i) {
    if (!gallery && i)
      backup = {
        pos: autos.map((a) => a.n.position.z),
        z,
        time,
        tip: note.textContent,
      };
    if (!i && gallery) {
      autos.forEach((a, j) => (a.n.position.z = backup.pos[j]));
      z = backup.z;
      time = backup.time;
      note.textContent = backup.tip;
    }
    gallery = i;
    orbit = look = 0;
    pan = null;
    keys.clear();
    if (i) {
      z = i===7?11:i===8?44:-39;
      time = 0;
      autos.forEach(
        (a, j) => (a.n.position.z = i <= 3 && j === i - 1 ? -39 : -88 - j * 22),
      );
      note.textContent = "";
    }
    document.body.classList.toggle("gallery", !!i);
    document.querySelector('#crew').hidden=i!==4;
    $("#label").textContent = titles[i];
    $("#inspect").textContent = i ? "К заезду" : "Осмотр";
  }
  $("#inspect").onclick = () => inspect(gallery ? 0 : 4);
  $("#tour").onclick=()=>inspect(8)
  $("#prev").onclick = () => inspect(gallery === 1 ? 8 : gallery - 1);
  $("#next").onclick = () => inspect(gallery === 8 ? 1 : gallery + 1);
  $('#motion').onclick=()=>{parade=!parade;$('#motion').textContent=parade?'Стоп':'Походка'}
  $('#variants').onclick=()=>{trio=(trio+3)%8;look=0}
  function photo() {
    let wide = camera.aspect > 1;
    if (gallery <= 3) {
      const a = autos[gallery - 1],
        s = -a.side,
        theta = (gallery === 2 ? 2.36 : 0.77) + look * 2,
        dist = wide ? 5.9 : 10.45;
      camera.position.set(
        a.n.position.x + s * Math.sin(theta) * dist,
        1.58,
        a.n.position.z + s * Math.cos(theta) * dist,
      );
      camera.lookAt(a.n.position.x, 0.8, a.n.position.z);
    } else if (gallery === 4) {
      camera.position.set(9.56-Math.max(3.35,1.82/(Math.tan(camera.fov*pi/360)*camera.aspect)), 1.32, -39.49);
      camera.lookAt(9.56, 1.15, -39.49);
    } else if(gallery===7){
      camera.position.set(18,5,14);camera.lookAt(38,5.3,11)
    } else if(gallery===8){
      camera.position.set(49,3.65,35);camera.lookAt(63,1.96,46)
    } else if(gallery===6){
      camera.position.set(-26,3.35,-69-Math.max(18,10/(Math.tan(camera.fov*pi/360)*camera.aspect)))
      camera.lookAt(-20,1,-69)
    } else {
      camera.position.set(-3.15, 2.1, -21);
      camera.lookAt(17.85, 6.6, -51);
    }
  }
  initCafe()
  function frame(now) {
    let dt = Math.min(0.09, (now - prev) / 1000);
    prev = now;
    if (gallery||atlasPanel.open) dt = 0;
    time += dt;
    if($('#sunset29').open||play36.open)keys.clear()
    if(!gallery&&!atlasPanel.open)movePlayer(dt)
    jet38.position.set(aboard38?px:32,-.75+.048*Math.sin(time*3),aboard38?pz:87)
    jet38.rotation.set(.033*Math.sin(time*3)-speed38*.005,aboard38?pi-yaw:0,aboard38?-.13*(+keys.has('right')-keys.has('left')):0,'YXZ')
    wake38.visible=aboard38&&Math.abs(speed38)>1
    wake38.scale.z=.48+Math.abs(speed38)*.053+.066*Math.sin(time*18)
    updateStreet(time, dt, look);
    cafeTick(time,dt)
    const cafe=$('#cafe29')
    cafe.hidden=!atSunset()||gallery||atlasPanel.open
    cafe.textContent=ready29>now29()?'Готовим…':order29?order29+' · Выпить':atCafe()?'Заказать напиток':'Пригласить друга'
    if(order29&&atSunset()&&now29()<toast29)$('#note').textContent=ready29>now29()?'Бариста готовит заказ':'Готово · '+order29

    if(cityAudio)cityAudio.tick(time,dt);
    const body=suspension.step(dt,v,angle,!walking&&!gallery,dirty)
    const fov=(innerWidth>innerHeight?49:60)+body.zoom*(driverView?.61:1)
    if(Math.abs(camera.fov-fov)>.002){camera.fov=fov;camera.updateProjectionMatrix()}
    const elevation=roadY(x,z)
    car.position.set(x, elevation-bounds.min.y + 0.016+body.heave, z);
    car.rotation.order='YXZ'
    car.rotation.x=(roadY(x-Math.sin(angle),z+Math.cos(angle))-roadY(x+Math.sin(angle),z-Math.cos(angle)))*.5
    const grade=car.rotation.x
    car.rotation.y = pi - angle
    car.rotation.x+=body.pitch
    car.rotation.z=body.roll
    marks33()
    groundAxles(body)
    driveRig(dt);
    shadow.position.set(x, elevation+.043, z);
    shadow.rotation.z = -angle;
    aimLights(elevation)
    if(!gallery){
      hero.visible=walking&&!ride36; driver.visible=!walking&&!owned?.closedCabin
      for(const a of arms)for(const o of [a.palm,a.upper,a.lower,a.cuff])o.visible=driver.visible
      const ax=walking?px:x,az=walking?pz:z
      const opening=T.MathUtils.clamp((25-Math.abs(ax-10))/12,0,1)*T.MathUtils.clamp((18-Math.abs(az-24))/9,0,1)
      gatePanels.forEach((g,i)=>g.position.set(10,0,24+(i?1:-1)*(2.47+opening*4.86)))
      garageDoor.position.y=2.18+4.5*T.MathUtils.clamp((23-Math.abs(ax-39))/10,0,1)
      if(dirty){tilt=0;look=seated?.beach||seated?.terrace?0:seated?(pz<20?-2.13:px>0?1.43:.68):0;pan=null;dirty=false}
      if(!seated&&!pan&&now>release){look*=Math.exp(-dt*3.5);tilt*=Math.exp(-dt*3)}
      const dir=(walking?yaw:driverView?angle:body.heading)-look+(atCafe()&&order29?.48:0)
      const sx=Math.sin(dir),sz=-Math.cos(dir)
      if(!walking&&driverView){
        const back=owned?.closedCabin?-1.6:Math.min(1.13,Math.max(.65,.402/(camera.aspect*Math.tan(camera.fov*pi/360))-.42))
        camera.position.set(x-Math.sin(angle)*back,1.54+body.heave-body.pitch*.43,z+Math.cos(angle)*back)
        camera.lookAt(x+sx*10,-.45-10*grade-4.1*body.pitch,z+sz*10)
        camera.rotateZ(-body.roll*.36)
      }else{
        let gap=aboard38?6.6:atCafe()?2.35:seated?3.53:walking?4.28:camera.aspect>1?9.6:Math.max(7.85,4.34/camera.aspect)
        if(!walking)gap+=body.lift
        for(let g=.23;g<gap;g+=.14)if(!atCafe()&&!seated?.terrace&&!(seated&&px< -12)&&!free(ax-sx*g,az-sz*g,true)){gap=Math.max(.12,g-.18);break}
        if(!walking){
         if(body.boom>0&&gap>body.boom)gap=body.boom+(gap-body.boom)*(1-Math.exp(-dt*6))
         body.boom=gap
        }
        if(walking&&gap<1.2)hero.visible=false
        const height=atCafe()?1.99:seated?1.69:walking?1.54+gap*.226:1.48+gap*(camera.aspect>1?.211:.313)
        camera.position.set(ax-sx*gap,height+(walking?0:grade*gap+body.heave*.4),az-sz*gap)
        camera.lookAt(ax+sx*5,height-(gap+5)*(walking?(camera.aspect>1&&!seated&&!atCafe()&&!aboard38?.269:.158):camera.aspect>1?.106:.146),az+sz*5)
        if(walking)camera.rotateX(tilt)
        else {camera.rotateX(-grade*5/(gap+5)-body.pitch*.14);camera.rotateZ(-body.roll*.12)}
      }
      camera.position.y+=roadY(ax,az)+(walking&&pz>=54?Math.max(-1.26,sandY38(px,pz)):0)
    }else hero.visible=false

    if(cup29&&!hero.visible)cup29.visible=false
    car.visible = shadow.visible = !gallery;
    if (gallery) {
      photo();
    }
    if(gym36){
      const lift=Math.max(0,1-Math.abs((performance.now()-gym36.hit)/295-1))
      hero.rotation.y=0;hero.position.set(-19.28,.22,-42)
      for(const sign of [-1,1]){
       const side=sign===1?'l':'r'
       for(const [name,child,goal] of [['upperarm','lowerarm',V(.64*sign,1-1.6*lift,.11-.5*lift)],['lowerarm','hand',V(-.27*sign,1,.04+.34*lift)]]){
        const bone=hero.getObjectByName(name+'_'+side),end=hero.getObjectByName(child+'_'+side)
        standingPose.set(bone,bone.quaternion.clone())
        bone.quaternion.setFromUnitVectors(end.position.clone().normalize(),goal.applyQuaternion(bone.parent.getWorldQuaternion(new T.Quaternion()).invert()).normalize())
       }
      }
      const hand=hero.getObjectByName('hand_l').getWorldPosition(V())
      hero.position.y+=2.84-hand.y;hero.position.z+=-42-hand.z
      hero.visible=true;camera.position.set(-16.55,1.94,-39.15);camera.lookAt(-19.28,1.47,-42)
    }
    if(view45){
     if(gallery||!walking||seated||pan||keys.size||Math.hypot(px-2.6,pz+236)>.01)view45=false
     else{
      hero.visible=false
      camera.position.set(2.6,1.85,-236)
      camera.lookAt(8.7,1.98,-251)
     }
    }
    if(portrait44){
     if(gallery||!walking||seated||pan||keys.size||Math.hypot(px+20.28,pz+22.87)>.01)portrait44=false
     else{
      hero.visible=false
      const d=Math.max(1,.92/camera.aspect)
      camera.position.set(-19.58-.74*d,.89+.165*d,-22.35-.32*d)
      camera.lookAt(-19.58,.89,-22.35)
     }
    }
    sky.position.copy(camera.position);
    const focus=gallery>=7?48:gallery?0:walking?px:x;const fz=walking&&!gallery?pz:z;sun.position.set(focus-(mode===2?6:mode===1?26:49), mode === 1 ? 14 : 47, fz + (mode===1?-61:mode===2?-51:-42));
    sun.target.position.set(focus, 0, fz - 8);
    wind.value=now*.001;waterMat.uniforms.time.value = gallery?now*.001:time;
    $("#speed").textContent = Math.round(Math.abs(v) * 3.6);
    for (let a of night.children) a.visible = Math.abs(a.position.z - fz) < 90 && Math.abs(a.position.x-focus)<95;
    updateLights(camera.position);reflectedView();shops42();drawCity();
    window.ready = true;
    window.stats = { ...renderer.info.render,body:{...body},fov:camera.fov, route,distance,px,pz,yaw,angle,z,v,x,driverView,steer,rim:steeringHub.quaternion.z,axles:wheels.map(w=>w.rotation.y) };
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
start().catch((e) => {
  console.error(e);
  $("#note").textContent = e.message;
});
