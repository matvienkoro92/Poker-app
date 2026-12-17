import * as T from '../../vendor/three/three.module.min.js'
import {VILLA,waterfrontWaterEdges} from './world.mjs'
import {quayHouses} from './quayside-block.mjs'

// Preserve the two open portals and the original walkable ground floor.
export function residence(scene,textures){
 let seed=547
 const R=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const pi=Math.PI,C=n=>new T.Color(n),load=name=>{
  const map=new T.TextureLoader().load('./'+name+'.webp')
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;textures.push(map);return map
 }
 const lit=(color,options={})=>new T.MeshStandardMaterial({color,...options})
 const sandstone=load('beige_wall_001')
 const cream=lit(0xffefd7,{map:sandstone,roughness:.7}),brass=lit(0xd4a15b,{metalness:.69,roughness:.29}),pine=lit(0x06352f),bronze=lit(0x261e19),walnut=lit(0x73432a),black=lit(0x121f20),jade=lit(0x214333)
 const light=new T.MeshBasicMaterial({color:0xffdc92,toneMapped:false})
 const suite=load('lounge')
 const rooms=lit(0x9dadae,{map:suite,emissiveMap:suite,emissive:0xffc583,emissiveIntensity:.75,roughness:.24,metalness:.15})
 const geo=new T.BoxGeometry(),plane=new T.PlaneGeometry(),ball=new T.SphereGeometry(1,7,5)
 const group=new T.Group();scene.add(group);group.name='Two Aces · coastal district'
 const bins=new Map(),tmp=new T.Object3D()
 let area='villa'
 function put(g,m,x,y,z,w,h,d,ry=0,rx=0,rz=0){
  const key=area+g.uuid+m.uuid
  if(!bins.has(key))bins.set(key,{g,m,list:[]})
  tmp.position.set(x,y,z);tmp.rotation.set(rx,ry,rz,'YXZ');tmp.scale.set(w,h,d);tmp.updateMatrix()
  bins.get(key).list.push(tmp.matrix.clone())
 }
 const box=(...v)=>put(geo,...v)
 const face=(m,x,y,z,w,h,ang=-pi/2)=>put(plane,m,x,y,z,w,h,1,ang)
 function canvas(w,h,paint,props={}){
  const c=document.createElement('canvas');c.width=w;c.height=h;paint(c.getContext('2d'),w,h)
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;textures.push(map)
  return new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,toneMapped:false,...props})
 }
 const glow=canvas(128,128,c=>{
  const g=c.createRadialGradient(64,64,1,64,64,64)
  for(const [a,b] of [[0,'#ffb350aa'],[.32,'#ff9b353e'],[1,'#ff902000']])g.addColorStop(a,b)
  c.fillStyle=g;c.fillRect(0,0,128,128)
 },{blending:T.AdditiveBlending})
 const shade=canvas(128,128,c=>{
  const g=c.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'#130b09d9');g.addColorStop(1,'#100a0700')
  c.fillStyle=g;c.fillRect(0,0,128,128)
 })
 const floor=(mat,x,y,z,w,d)=>put(plane,mat,x,y,z,w,d,1,0,-pi/2)
 function word(str,x,y,z,w,h,ang=-pi/2){
  const ink=canvas(1024,256,(c,a,b)=>{
   c.font='bold 188px Georgia';c.textAlign='center';c.textBaseline='middle'
   c.shadowColor='#faa239';c.shadowBlur=15;c.fillStyle='#ffdc8a';c.fillText(str,a/2,b*.54,a*.96)
  })
  face(ink,x,y,z,w,h,ang)
 }
 const spade=canvas(512,512,c=>{
  c.font='510px Georgia';c.textAlign='center';c.textBaseline='middle';c.shadowColor='#ffad32';c.shadowBlur=23
  const g=c.createLinearGradient(0,40,360,485);g.addColorStop(0,'#c17b2b');g.addColorStop(.47,'#fff4ae');g.addColorStop(1,'#dc8f36')
  c.fillStyle=g;c.fillText('♠',256,281)
 })
 const X=VILLA.x-16,Z=VILLA.z
 // Recessed upper suites, deep eaves, brass balustrades and a stepped central crest.
 box(cream,X+16,8.05,Z,31.8,4.95,43.9)
 for(const y of [5.66,10.55]){
  box(cream,X+15,y,Z,34,.43,45.3)
  box(bronze,X+15,y+.26,Z,34.2,.11,45.42)
  box(light,X-1.94,y-.24,Z,.08,.07,45)
  box(brass,X-2.04,y+.07,Z,.06,.085,45.28)
 }
 for(const s of [-1,1]){
  for(let i=0;i<5;i++){
   const z=Z+s*(6.05+3.46*i)
   face(rooms,X+.061,8.14,z,3.37,4.16)
   for(const a of [-1,0,1])box(bronze,X-.02,8.15,z+a*1.68,.22,4.3,.085)
   box(brass,X-.15,9.42,z,.07,.07,3.4)
   box(cream,X-.35,8.1,z+s*1.73,.92,4.45,.31)
   for(let j=-4;j<=4;j++)box(black,X-1.73,6.51,z+j*.385,.049,1.12,.044)
   box(brass,X-1.73,7.08,z,.08,.08,3.52)
   if(i%2===1)box(pine,X-1.85,6.05,z,.6,.51,2.52)
  }
  for(const y of [6.8,8.74])box(cream,X+16,y,Z+s*22,31.8,.12,.17)
  for(let j=0;j<7;j++){
   const x=X+2.55+j*4.44
   face(rooms,x,8.13,Z+s*22.11,3.6,3.6,s>0?0:pi)
   box(black,x,8.13,Z+s*22.18,.075,3.7,.1)
  }
 }
 box(pine,X-1.75,8.49,Z,2.1,6.03,7.76)
 box(cream,X-1.78,11.58,Z,2.44,.22,8.22)
 face(spade,X-2.85,9.48,Z,3.66,3.65)
 word('TWO ACES',X-2.87,6.98,Z,6.41,1.48)
 for(let s of [-1,1]){
  const z=Z+s*3.96
  box(cream,X-2.14,5.74,z,1.95,11.48,.69)
  box(brass,X-3.13,5.76,z,.11,11.45,.34)
  box(light,X-3.21,5.7,z,.04,10.95,.064)
  face(glow,X-3.25,4.8,z,1.85,11)
  floor(glow,X-3.75,.163,z,3,2)
 }
 for(let z of [128,133,138]){
   face(rooms,81.48,2.65,z,3.4,3.6)
   for(let dz of [-1.72,0,1.72])box(brass,81.42,2.65,z+dz,.09,3.61,.062)
   box(cream,81.26,.75,z,1,.26,3.78)
 }
 for(let z of [125.6,140.2,153.6,167.52]){
  box(black,81.02,2.49,z,.64,4.98,.52)
  box(brass,80.67,2.53,z,.13,2.37,.32)
  box(light,80.58,2.53,z,.08,2.18,.17)
  face(glow,80.47,2.52,z,2.45,5)
  floor(glow,80.3,.165,z,4.24,2.37)
 }
 box(pine,81,4.98,160.5,.4,.83,12.85)
 word('GARAGE     •     01',80.76,4.99,160.5,6.55,.76)
 for(let x of [56,64,73,78])for(let z of [151,168])floor(glow,x,.163,z,2.35,2.87)
 floor(shade,80,.163,147,6.4,9.8)
 // The player's arrival view faces the south garage wall.
 const motor=canvas(1024,512,(c,w,h)=>{
   c.fillStyle='#092d27';c.fillRect(0,0,w,h);c.lineWidth=7;c.strokeStyle='#c39756';c.strokeRect(16,16,w-32,h-32)
   c.textAlign='center';c.fillStyle='#ffe1a0';c.font='200px Georgia';c.fillText('♠',512,217)
   c.font='bold 99px Georgia';c.fillText('TWO ACES',512,331);c.font='42px Arial';c.fillText('M O T O R   C L U B',512,424)
 })
 for(let z of [168.27]){
  box(black,90,2.55,z,15.3,5.05,.14)
  for(let j=0;j<55;j++)box(walnut,82.6+.273*j,2.55,z-.13,.12,4.9,.13)
  face(motor,89.94,3.14,z-.23,4.6,2.28,pi)
  for(let x of [83.7,87.05,92.9,96.3]){
   box(brass,x,2.55,z-.24,.16,4.87,.17)
   box(light,x,2.57,z-.35,.048,4.45,.05)
   face(glow,x,2.77,z-.42,1.58,5.68,pi)
   floor(glow,x,.074,z-1.22,1.74,4.8)
  }
 }
 for(let x of [83,87,91,95]){
  box(bronze,x,5.06,161,.26,.28,13.7)
  box(light,x,4.91,161,.073,.04,12.7)
 }
 for(let x of [83.2,90.7,96.2]){
  box(brass,x,.073,160,.041,.013,12.2)
  floor(glow,x,.083,160,.5,11)
 }
 for(let x of [84,88,92,96])for(let z of [141.36,152.63]){
   box(walnut,x,5.06,z,3.95,.18,.38)
   box(light,x,4.95,z,3.88,.045,.075)
   floor(glow,x,.077,z,3.93,2.12)
 }
 face(spade,97.14,3.04,147,2.1,2.1)
 for(let z of [143.9,150.1]){
   box(brass,97.18,2.51,z,.11,4.91,.16)
   box(light,97.1,2.51,z,.045,4.64,.052)
   face(glow,97.04,2.52,z,1.64,5.32)
 }
 for(let x of [83.6,88,92.4,96.8]){
  box(walnut,x,5.06,147,.24,.31,11.55)
  box(brass,x,4.89,147,.13,.033,11.5)
 }
 for(let x of [84,96]){
  const mat=new T.PointLight(0xffc178,0,8,2)
  mat.position.set(x,3.86,x===84?160:147);scene.add(mat)
  if(x===84)group.userData.bay=mat;else group.userData.hall=mat
 }
function palm(segments=16,count=23){
 const pts=[],uv=[],rgb=[],idx=[]
 for(let j=0;j<count;j++){
  const h=j/(count-1),a=j*2.4+.24*R(),L=(4.5+R())*(.44+.56*Math.sin(h*2.45)),start=pts.length/3,tw=R()-.5
  for(let i=0;i<=segments;i++)for(let v of [-1,0,1]){
    let t=i/segments,u=Math.sin(t*pi),r=L*t,b=v*.735+tw*u
    pts.push(Math.cos(a)*r-Math.sin(a)*b,(3.3-5.8*h)*t+(1.42+.45*h)*u+v*tw*t-(.36+.24*h)*Math.abs(v),Math.sin(a)*r+Math.cos(a)*b)
    uv.push(t,(v+1)/2)
    rgb.push(...C(0xfffeca).multiplyScalar((.37+.72*t)*(1.12-.46*h)).toArray())
    if(i<segments&&v<1){let k=start+i*3+v+1;idx.push(k,k+1,k+3,k+1,k+4,k+3)}
  }
 }
 const g=new T.BufferGeometry()
 for(let [key,data,size] of [['position',pts,3],['uv',uv,2],['color',rgb,3]])g.setAttribute(key,new T.Float32BufferAttribute(data,size))
 g.setIndex(idx);g.computeVertexNormals();return g
}
 const blade=load('frond')
 const leaf=lit(0xffffdf,{map:blade,alphaTest:.39,side:T.DoubleSide,vertexColors:true,roughness:.79})
 const rings=[[.35,0]]
 for(let i=1;i<=27;i++){let t=i/27,r=.147+.11*(1-t)**2;rings.push([r,t-.005],[r+.033,t])}
 const trunk=new T.LatheGeometry(rings.map(([r,y])=>new T.Vector2(r,y)),10)
 const fan=palm(12,21),low=palm(5,13),far=palm(6,14),petals=lit(0xd42560)
 function coconut(x,z,h,y=0,distant=false){
  const lean=(R()-.5)*.167
  put(trunk,walnut,x,y,z,1,h,1,0,0,lean)
  const k=h*.108
  put(distant?far:fan,leaf,x-Math.sin(lean)*h,y+h*Math.cos(lean)-.1,z,k,k,k,R()*6)
  if(!distant){
   floor(shade,x,y+.015,z,3.8,3.8)
   for(let j=0;j<4;j++)put(low,leaf,x+.45*Math.cos(j*1.57),y+.51,z+.45*Math.sin(j*1.57),.22,.31,.22,j)
  }
 }
 function flowers(x,y,z,n=13){
  put(low,leaf,x,y,z,.22,.21,.19,R()*6)
  for(let i=0;i<n;i++)put(ball,petals,x+R()*.58-.29,y+R()*.33,z+R()*.76-.38,.096,.11,.103)
 }
 for(let z of [151,168]){
  coconut(75,z,7.53,.68)
  for(let x of [74,76])flowers(x,1.05,z)
 }
 for(let [x,z,h] of [[77.5,124,8.2],[77.5,134,9.3],[57,139,8.55],[57,127,7.9],[61,120,7.7]])coconut(x,z,h,.72)
 for(let s of [-1,1])for(let i of [1,3])flowers(80.1,6.45,147+s*(6.05+3.46*i))
 for(let i=0;i<7;i++)flowers(77.45,.88,125+i*1.4)
 area='quay'
 for(const z of [110,118,127,135,143,153,163])coconut(31.8,z,8.66+1.4*Math.sin(z),.21)
 const urn=new T.LatheGeometry([[.29,0],[.31,.11],[.19,.22],[.17,.43],[.37,.64],[.46,.92],[.49,1]].map(([r,y])=>new T.Vector2(r,y)),12)
 for(let z of [114,122,131,139,148,158,165]){
  put(urn,cream,31.7,.21,z,.94,1,.94)
  floor(shade,31.7,.225,z,2.1,2.05)
  flowers(31.7,1.32,z,28)
 }
 // Accents follow the existing surveyed storefronts.
 const cafe=quayHouses[0],front=cafe.z-cafe.d/2
 for(let x of [60.75,64.9,69.15]){
  box(pine,x,2.77,front-.88,3.97,.1,1.42,0,-.22)
  box(brass,x,2.58,front-1.6,3.98,.088,.071)
  box(light,x,2.54,front-1.56,3.82,.047,.05)
  for(let d of [-1.25,1.25])flowers(x+d,4.35,front-.57)
 }
 for(let x of [59.24,62.76,67.1,71.2]){
  box(brass,x,1.64,front-.23,.11,2.5,.1)
  box(light,x,1.77,front-.31,.063,1.18,.063)
  face(glow,x,1.74,front-.42,1.26,2.97,pi)
 }
 // Hotel row across the bend. Add projecting loggias without moving the streets.
 area='avenue'
 const smoked=lit(0x44616b,{roughness:.18,metalness:.38,map:suite})
 for(const [x,z,w] of [[32,92,42],[-33,91,41]]){
  for(let i=-3;i<=3;i++){
   const cx=x+i*5.45
   for(let level=0;level<4;level++){
    const y=2.2+level*4.05
    face(level && Math.sin(i*37+level*13+x)>.05?smoked:rooms,cx,y,z+.12,4.72,3.22,0)
    for(let d of [-2.4,0,2.4])box(black,cx+d,y,z+.19,.096,3.42,.14)
    box(cream,cx,y-1.69,z+.53,5.46,.22,1.39)
    box(light,cx,y-1.8,z+1.18,5.38,.043,.045)
    if(level){
     box(brass,cx,y-.61,z+1.12,5.43,.07,.07)
     for(let j=-5;j<=5;j++)box(black,cx+j*.48,y-1.1,z+1.12,.044,1,.04)
     if((i+level)%2===0)flowers(cx,y-.52,z+1.12)
    }else{
     box(pine,cx,y+1.06,z+.94,5.13,.14,1.95,.0,.27)
     box(brass,cx,y+.8,z+1.87,5.13,.1,.1)
    }
   }
  }
 }
 area='lagoon'
 for(let i=0;i<34;i++){
  const z=105+i*1.83
  const x=waterfrontWaterEdges(z).west-1.8
  put(ball,jade,x,.61,z,2.46,1+R()*1.7,2.25)
  if(i%3===0)coconut(x-2,z,7.5+R()*6,0,true)
  if(z>123&&z<162){
   put(ball,jade,15-(z-123)*1.85,.1,170.8,3.45,1.28+R(),2.32)
   if(i%4===0)coconut(15-(z-123)*1.85,172,7+R()*5,0,true)
  }
 }
 for(let i=0;i<20;i++){
  const x=-107-R()*15,z=78+i*6.5,h=7+R()*26
  box(i%2?cream:jade,x,h/2-.65,z,9,h,6.3)
  for(let j=3;j<h-1;j+=3.2){
   box(black,x+4.57,j,z,.14,1.91,5.92)
   if(R()>.39)box(light,x+4.66,j,z+1,.046,1.21,1.45)
  }
  box(bronze,x,h-.43,z,9.28,.6,6.48)
 }
 for(const {g,m,list} of bins.values()){
  const o=new T.InstancedMesh(g,m,list.length)
  list.forEach((v,i)=>o.setMatrixAt(i,v))
  o.castShadow=!m.isMeshBasicMaterial&&g!==plane;o.receiveShadow=!m.isMeshBasicMaterial
  o.computeBoundingSphere();group.add(o)
 }
 return (position,mode)=>{
   const {bay,hall}=group.userData
   const power=(p)=>Math.max(0,1-Math.hypot(position.x-p.position.x,position.z-p.position.z)/19)
   bay.intensity=48*power(bay);hall.intensity=33*power(hall)
   rooms.emissiveIntensity=[.15,.53,1.05][mode]
   light.color.set([0xc3ac77,0xffdc92,0xffc276][mode])
 }
}
