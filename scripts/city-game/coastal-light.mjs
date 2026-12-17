import * as T from '../../vendor/three/three.module.min.js'
// Asphalt 02 by Poly Haven, CC0. Keep road paint and crossings in the original street mesh.
export function installCoast({scene,textures,mergeParts,sun,hemi,shadowOffset,sea,asphalt,basin}){
 const loader=new T.TextureLoader()
 let mode=1,panoramas=null,disposed=false
 let skyTex
 function skyPaint(mode){
 if(!panoramas)return
 // Three caches the converted cubemap by texture identity.
 skyTex?.dispose()
  skyTex=new T.CanvasTexture(document.createElement('canvas'))
 skyTex.image.width=2048;skyTex.image.height=1024
 skyTex.mapping=T.EquirectangularReflectionMapping;skyTex.colorSpace=T.SRGBColorSpace
 const c=skyTex.image.getContext('2d')
 c.setTransform(1,0,0,1,0,0);c.fillStyle=['#0971cc','#12417b','#041528'][mode];c.fillRect(0,0,2048,1024)
 c.fillStyle=['#c9eeff','#ffb46f','#384365'][mode];c.fillRect(0,512,2048,512)
 for(let i=-1;i<4;i++){
 c.save();c.translate(256+i*512+(i%2?512:0),0);c.scale(i%2?-1:1,1)
 c.drawImage(panoramas,0,mode*418+4,1254,409,0,377,512,138)
 c.restore()
 }
 const haze=c.createLinearGradient(0,376,0,410)
 haze.addColorStop(0,['#0971cc','#12417b','#041528'][mode]);haze.addColorStop(1,['#0971cc00','#12417b00','#04152800'][mode])
 c.fillStyle=haze;c.fillRect(0,375,2048,36)
 let x=mode===2?1572:1626,y=mode===2?435:485
 if(mode!==0){
 let g=c.createRadialGradient(x,y,1,x,y,mode===2?26:86)
 g.addColorStop(0,mode===2?'#deedff':'#ffffcb');g.addColorStop(.22,mode===2?'#bfdfff50':'#ffb54d8c');g.addColorStop(1,'#ffb54d00')
 c.fillStyle=g;c.fillRect(0,0,2048,540)
 c.fillStyle='#fffee3';c.beginPath();c.arc(x,y,mode===2?3.7:6.5,0,7);c.fill()
 }

 skyTex.needsUpdate=true
 scene.background=skyTex
 }
 const atlas=new Image()
 atlas.onload=()=>{if(!disposed){panoramas=atlas;skyPaint(mode)}}
 atlas.src='./sky.webp'
 function aggregate(file,normal){
  const t=loader.load('./'+file+'.webp',map=>{
    if(disposed){map.dispose();return}
    if(normal){asphalt.normalMap=map;asphalt.normalScale.set(.46,.46);asphalt.bumpMap=null}
    else asphalt.map=map
    asphalt.needsUpdate=true
  })
  t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(.154,.154);t.anisotropy=4
  if(!normal)t.colorSpace=T.SRGBColorSpace
  textures.push(t)
 }
 aggregate('asphalt_02',false);aggregate('asphalt_02_n',true)
 const water=new T.ShaderMaterial({
  uniforms:{time:{value:0},ink:{value:new T.Color()},foam:{value:new T.Color()},period:{value:1}},
  vertexShader:`varying vec3 p;void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
  fragmentShader:`varying vec3 p;
uniform vec3 ink,foam;uniform float period,time;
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
 vec2 q=p.xz*vec2(.94,.49);float dist=length(cameraPosition-p);
 float e=.034+dist*.002;
 float h=waves(q),a=waves(q+vec2(e,0)),b=waves(q+vec2(0,e));
 vec3 n=normalize(vec3(h-a,e*2.35,h-b));
 vec3 v=normalize(cameraPosition-p),r=reflect(-v,n);
 float fres=.055+.76*pow(1.-clamp(dot(n,v),0.,1.),4.);
 float shore=1.-smoothstep(0.,38.,24.-p.x);
 vec3 base=ink*mix(vec3(.29,.55,.81),vec3(.38,1.46,1.26),shore)*(.61+.68*h);
 vec3 sky=period>1.5?vec3(.022,.056,.127):period>.5?mix(vec3(.96,.43,.21),vec3(.12,.29,.58),smoothstep(.0,.52,r.y)):mix(vec3(.64,.84,.99),vec3(.04,.31,.73),smoothstep(.0,.62,r.y));
 vec3 color=mix(base,sky,fres);
 vec3 sun=normalize(vec3(-.69,period>.5?.14:.59,-.76));
 float spec=max(dot(r,sun),0.);
 color+=mix(vec3(1.,.84,.57),vec3(.42,.63,1.),step(1.5,period))*(pow(spec,175.)*1.83+pow(spec,16.)*.14);
 float crest=sin(p.x*1.62-time*1.87+noise(q*.22)*3.+h*2.);
 float lace=smoothstep(.75,1.18,crest*.55+.85*h+noise(q*5.)*.26);
 color=mix(color,foam,lace*(.09+.36*shore));
 color=mix(color,sky,.42*smoothstep(69.,230.,dist));
 gl_FragColor=vec4(color,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`
 })
 for(const object of [sea,basin]){
   object.material.dispose()
   object.material=water
   object.receiveShadow=false
 }
 const white=new T.MeshStandardMaterial({color:0xfff3da,side:T.DoubleSide}),
 tint=new T.MeshStandardMaterial({color:0x12323c,roughness:.19,metalness:.5,side:T.DoubleSide}),
 lamp=new T.MeshBasicMaterial({color:0xffd697}),
 cyl=new T.CylinderGeometry(1,1,1,8),ball=new T.SphereGeometry(1,10,7)
 function piece(group,g,m,x,y,z,w,h,d){
   const o=new T.Mesh(g,m);o.position.set(x,y,z);o.scale.set(w,h,d);group.add(o);return o
 }
 const V=(...a)=>new T.Vector3(...a),n=new T.Group()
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
 mergeParts(n)
 const fleet=[n,n.clone()]
 fleet.forEach((v,i)=>{scene.add(v);v.position.set(i?-18:7,0,i?126:147);v.rotation.y=i?-.79:1.04;v.scale.setScalar(i?.76:1)})
 function set(i){
  mode=i;skyPaint(i)
  sun.color.set([0xfff3dd,0xffcb95,0xaccaff][i]);hemi.color.set([0xe5f5ff,0xffe6d3,0x7499cd][i])
  shadowOffset.set(-48,[68,26,47][i],-39)
  scene.fog.color.set([0xb0deed,0xe5b09b,0x1c3455][i])
  water.uniforms.period.value=i
  water.uniforms.ink.value.set([0x108eab,0x247582,0x0d3551][i])
  water.uniforms.foam.value.set(i===2?0x508393:0xdeffff)
  asphalt.roughness=[.79,.65,.34][i]
 }
 set(1)
 return {get mode(){return mode},set,update(time){water.uniforms.time.value=time;fleet.forEach((v,i)=>{v.position.y=.045*Math.sin(time+i);v.rotation.z=.017*Math.sin(.82*time+i)})},
  get direct(){return [2.4,1.85,.64][mode]},get ambient(){return [1.48,1.16,.83][mode]},
  dispose(){disposed=true;atlas.onload=null;skyTex?.dispose()}}
}
