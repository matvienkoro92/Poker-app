import * as T from '../../vendor/three/three.module.min.js'
import {series} from '../shared/prize-series.mjs'
// All models share the garage +X front axis and city wheel interface.
export function prizeVehicle(scene,look){
 const id=look.villaKit.vehicle,p=series[id],car=new T.Group()
 car.name='TA / '+p.name;scene.add(car)
 const material=(color,m=.48,r=.29)=>new T.MeshStandardMaterial({color,metalness:m,roughness:r})
 const paint=material(look.villaKit.paint===id?'#d8a34d':id===6?'#b6802d':id===7?'#111b2b':['#48237a','#145340','#14395f','#006c76','#8d101e','#ef560e'][id]),trim=material(p.trim,.74,.19),base=material(p.base),black=material('#16191e',.04,.8),glass=material('#172839',.52,.13),metal=material('#bbc8cf',.76,.24),light=new T.MeshBasicMaterial({color:'#fff6c0'}),red=new T.MeshBasicMaterial({color:'#ff392c'})
 const carbon=material('#0c1016',.27,.38),brake=material('#565963',.5,.4),champagne=material('#ceb384',.78,.22),ice=new T.MeshBasicMaterial({color:'#64ffe7'})
 Object.assign(paint,{metalness:.61,roughness:.21})
 glass.color.set('#0d1b2b');glass.roughness=.105
 const cube=new T.BoxGeometry(),cylinder=new T.CylinderGeometry(1,1,1,32)
 function add(g,m,x,y,z,w=1,h=1,d=1,parent=car){const o=new T.Mesh(g,m);o.scale.set(w,h,d);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;parent.add(o);return o}
 function box(...a){return add(cube,...a)}
 function disk(m,x,y,z,r,d,parent){let o=add(cylinder,m,x,y,z,r,d,r,parent);o.rotation.x=Math.PI/2;return o}
 // Sweep a closed, rounded cross-section along a Catmull-Rom spine.
 // The winding is outward even on the underside. End caps have separate normals.
 function shell(mat,rows,power=.46,steps=42){
  const curves=[1,2,3].map(k=>new T.CatmullRomCurve3(rows.map(row=>new T.Vector3(row[0],row[k],0)),false,'catmullrom',.42))
  const v=[],idx=[],N=32
  const pow=x=>Math.sign(x)*Math.abs(x)**power
  for(let j=0;j<=steps;j++){
   const [w,b,t]=curves.map(c=>c.getPoint(j/steps))
   for(let k=0;k<N;k++){
    const a=2*Math.PI*k/N,h=pow(Math.sin(a)),z=pow(Math.cos(a)),i=j*N+k,n=j*N+(k+1)%N
    v.push(w.x,(t.y+b.y+(t.y-b.y)*h)/2,w.y*z*(1-.05*h))
    if(j)idx.push(i-N,i,n,n,n-N,i-N)
   }
  }
  for(const end of [0,steps*N]){
   const start=v.length/3
   v.push(...v.slice(3*end,3*(end+N)))
   for(let i=1;i<N-1;i++)idx.push(start,start+(end?i+1:i),start+(end?i:i+1))
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(v,3));geo.setIndex(idx);geo.computeVertexNormals()
  return add(geo,mat,0,0,0)
 }
 function strip(mat,r,points,parent=car){
  const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)))
  return add(new T.TubeGeometry(curve,Math.max(8,points.length*3),r,6,false),mat,0,0,0,1,1,1,parent)
 }
 function oval(mat,x,y,z,w,h,d,parent=car){
  return add(new T.SphereGeometry(1,20,12),mat,x,y,z,w,h,d,parent)
 }
 function wheel(x,z,r,d){
  const g=new T.Group();g.userData.groundWheel=true;g.position.set(x,r,z);car.add(g)
  const s=Math.sign(z),f=s*d/2,R=r*(tractor||truck?.61:formula?.64:.76)
  disk(black,0,0,0,r*.98,d*.84,g)
  const torus=(m,rad,tube,depth)=>add(new T.TorusGeometry(rad,tube,8,40),m,0,0,depth,1,1,1,g)
  torus(black,r*.87,r*.128,f*.69)
  disk(black,0,0,f*.92,r*.883,.045,g)
  disk(metal,0,0,f*.99,R,.026,g);disk(carbon,0,0,f*1.04,R*.94,.028,g)
  disk(brake,0,0,f*1.12,R*.72,.012,g)
  torus(metal,R*.96,.016,f*1.16)
  torus(black,R*.57,.013,f*1.16)
  const count=limo?18:tractor?8:muscle?5:9
  for(let j=0;j<count;j++){
   const a=j*2*Math.PI/count
   const spoke=box(limo||id===6||tractor?trim:metal,Math.sin(a)*R*.56,Math.cos(a)*R*.56,f*1.22,R*(muscle?.26:.105),R*.8,.042,g)
   spoke.rotation.z=-a+.14
  }
  disk(carbon,0,0,f*1.29,R*.29,.06,g);disk(trim,0,0,f*1.43,R*.16,.02,g)
  if(tractor||truck)for(let j=0;j<28;j++){const a=j*Math.PI/14;box(black,r*.974*Math.sin(a),r*.974*Math.cos(a),0,r*.14,.095,d*1.03,g).rotation.z=-a}
 }
 const truck=id===4,tractor=id===1,formula=id===5,hover=id===3,limo=id===7,muscle=id===2
 const y=truck?1.54:tractor?1.44:limo||muscle?1.22:.97
 if(tractor){
 box(base,0,.74,0,5.2,.43,1.52)
 shell(paint,[[.3,.76,.82,2],[2.25,.78,.85,1.94],[2.65,.66,.92,1.74]])
 box(black,2.67,1.36,0,.07,.74,1.13)
 for(let j=-5;j<=5;j++)box(metal,2.72,1.36,j*.09,.03,.64,.029)
 for(let j=-3;j<=3;j++)box(j%2?paint:trim,2.85,.71,j*.18,.55,.49,.16)
 box(black,-.8,1.25,0,.9,.16,.9);box(black,-1.2,1.65,0,.16,.86,.92)
 shell(paint,[[-1.53,.81,3.04,3.11],[-1,.94,3.04,3.185],[.15,.85,3.05,3.13]],.55,10)
 box(paint,-1.26,3.04,0,.18,.22,1.66)
 for(let j=-2;j<=2;j++)box(light,-1.14,3.04,j*.285,.12,.17,.22)
 for(let s of [-1,1]){
 wheel(-1.48,s*1.16,1.08,.61);wheel(1.75,s*1.02,.67,.43)
 shell(paint,[[-2.43,.34,1.95,2.02],[-1.48,.411,2.231,2.313],[-.53,.357,1.95,2.023]],.43,18).position.z=s*1.16;strip(trim,.018,[[-2.36,2.037,s*1.51],[-1.48,2.29,s*1.563],[-.613,2.049,s*1.51]])
 box(base,-1.26,2.1,s*.72,.14,1.9,.14)
 add(cylinder,metal,1.25,2.34,s*.62,.08,1.19,.08)
 strip(trim,.03,[[.41,1.91,s*.7],[1.73,1.89,s*.72],[2.48,1.706,s*.699]])
 box(trim,1.4,1.53,s*.78,1.87,.09,.04)
 oval(carbon,2.684,1.535,s*.45,.127,.144,.146);oval(light,2.762,1.535,s*.45,.067,.095,.095);add(cylinder,carbon,1.25,2.941,s*.62,.064,.023,.064)
 for(let j=0;j<3;j++)box(metal,-.06,.94-j*.19,s*(.77+j*.13),.44,.05,.27)
 }
 }else if(!formula){
  const sport=id===0||id===6
  const H=limo?1.27:truck?1.6:muscle?1.21:hover?1.06:1.04
  const front=truck?2.02:1.91,rear=truck?-2.07:-1.9
  const w=truck?1.23:1.16,rad=truck?.674:sport?.505:.534
  const nose=limo||truck?H-.03:muscle?1.02:hover?.84:.74
  const tail=truck?H:limo?1.16:sport?1.08:1.12
  const belt=truck?.67:hover?.4:.32
  shell(paint,[[-3.04,w*.78,belt+.19,tail-.16],[-2.92,w*.93,belt+.08,tail],[-2.52,w*.996,belt,tail+.04],[rear,w*1.025,belt,H+.15],[-1.28,w*.975,belt,H+.085],[-.35,w*.962,belt,H],[.84,w*.966,belt,H+.015],[front,w*1.015,belt,H+.12],[2.43,w*.985,belt+.02,nose+.224],[2.93,w*.88,belt+.06,nose],[3.04,w*.76,belt+.13,nose-.072]],.49)
  shell(carbon,[[-3.06,.94,belt-.023,belt+.18],[-2.78,1.08,belt-.04,belt+.105],[0,1.105,belt-.048,belt+.05],[2.74,1.07,belt-.052,belt+.12],[3.09,.85,belt-.05,belt+.11]],.37,18)
  const top=truck?2.45:limo?1.994:muscle?1.85:hover?1.72:1.625
  const aft=truck?-.88:limo?-2.19:sport?-2.47:-2.06,roofBack=truck?-.68:limo?-1.35:-1.02,roofFront=truck?.41:limo?.04:.09,foot=truck?1.13:limo?1.05:1.49
  shell(glass,[[aft,.82,H-.15,H+.064],[roofBack-.055,.83,H-.12,top-.058],[roofBack+.32,.864,H-.09,top],[roofFront,.858,H-.08,top-.022],[foot-.19,.944,H-.09,H+.144],[foot,.923,H-.08,H+.02]],.63,32)
  shell(limo?champagne:paint,[[roofBack-.19,.54,top-.105,top-.063],[roofBack+.09,.736,top-.046,top+.052],[roofFront-.24,.724,top-.043,top+.058],[roofFront+.17,.607,top-.092,top-.021]],.69,16)
  if(sport||muscle){
   for(const side of [-1,1]){
    shell(paint,[[1.27,.13,H-.18,H+.04],[1.68,.22,H-.1,H+.132],[1.952,.231,H-.084,H+.141],[2.352,.204,nose-.07,nose+.265],[2.67,.135,nose-.057,nose+.092]],.75,16).position.z=side*.988
   }
  }
  if(truck){box(carbon,-1.88,H+.11,0,1.92,.1,1.87);for(let n=-4;n<=4;n++)box(base,-1.9,H+.17,n*.2,1.72,.035,.075)}
  for(const s of [-1,1]){
   const rail=[[aft,H+.05,.875*s],[roofBack,top-.069,.732*s],[roofBack+.44,top-.027,.714*s],[roofFront,top-.054,.715*s],[foot,H+.037,.946*s]]
   strip(paint,.047,rail)
   strip(limo?champagne:carbon,.019,rail.map(([x,y,z])=>[x,y-.025,z+s*.038]))
   strip(carbon,.04,[[roofBack+.42,H,.899*s],[roofBack+.43,top-.086,.78*s]])
   strip(metal,.016,[[aft,H+.043,.912*s],[-.23,H,.984*s],[foot,H+.033,.969*s]])
   strip(carbon,.025,[[.75,H+.034,.94*s],[.74,H+.134,1.13*s]])
   oval(paint,.747,H+.153,1.205*s,.155,.069,.154)
   oval(glass,.65,H+.15,1.21*s,.072,.054,.124)
   const z=w*s
   strip(metal,.018,[[-.99,H-.13,z],[-.8,H-.13,z]])
   strip(limo?champagne:base,.024,[[-1.38,belt+.117,z*1.025],[-.19,belt+.084,z],[1.22,belt+.136,z*1.02]])
   if(sport||hover){
    oval(carbon,-.97,.715,s*1.131,.338,.193,.085).rotation.z=.47
    strip(paint,.035,[[-1.27,.568,1.2*s],[-.91,.612,1.198*s],[-.42,.896,1.122*s]])
   }
   if(!hover)for(const x of truck?[rear,-.61,front]:[rear,front]){
    const side=s*(w+.021)
    wheel(x,side,rad,truck?.445:.396)
    const points=Array.from({length:15},(_,j)=>{const a=-.22+j*(Math.PI+.44)/14;return [x+Math.cos(a)*(rad+.048),rad+Math.sin(a)*(rad+.048),side]})
    strip(carbon,.065,points)
    strip(truck?carbon:paint,.052,points.map(([x,y,z])=>[x,y+.034,z+.051*s]))
   }
   if(hover){
    for(const x of [-1.76,1.76]){
     oval(carbon,x,.39,.795*s,.695,.23,.55)
     add(new T.TorusGeometry(.478,.039,8,36),ice,x,.19,s*.808).rotation.x=Math.PI/2
    }
    strip(ice,.023,[[-2.715,.51,1.045*s],[0,.417,1.115*s],[2.61,.513,1.077*s]])
   }
   const head=[[3.026,nose-.179,.542*s],[3.016,nose-.153,.795*s],[2.87,nose-.11,.978*s],[2.652,nose+.022,1.016*s]]
   strip(carbon,.079,head)
   strip(hover?ice:light,.024,head.map(([x,y,z])=>[x+.071,y+.047,z+.05*s]))
   if(limo||muscle||truck)strip(light,.015,head.map(([x,y,z])=>[x+.079,y-.012,z+.058*s]))
   strip(carbon,.076,[[-3.044,tail-.236,.121*s],[-3.024,tail-.215,.808*s],[-2.815,tail-.177,1.081*s]])
   strip(red,.033,[[-3.118,tail-.22,.12*s],[-3.09,tail-.198,.826*s],[-2.83,tail-.137,1.142*s]])
   if(!hover){oval(metal,-3.065,belt+.074,s*.67,.109,.089,.147);oval(black,-3.106,belt+.074,s*.67,.084,.071,.122)}
   strip(limo?champagne:base,.014,[[1.27,H+.074,.63*s],[1.941,H+.128,.693*s],[2.44,nose+.165,.61*s],[2.89,nose+.023,.46*s]])
  }
  if(truck||limo){
   const h=(nose-belt)*.9
   box(limo?champagne:metal,3.051,belt+h*.55,0,.097,h,1.075)
   box(carbon,3.108,belt+h*.55,0,.04,h-.074,.99)
   for(let n=-7;n<=7;n++)box(limo?champagne:metal,3.141,belt+h*.55,n*.064,.032,h-.095,.023)
   if(limo){oval(champagne,2.943,nose+.048,0,.05,.106,.022);oval(champagne,2.934,nose+.105,0,.112,.032,.03)}
  }else{
   const h=nose-belt
   oval(carbon,3.04,belt+h*.42,0,.111,h*.295,.692)
   strip(metal,.015,[[3.074,belt+.086,-.72],[3.135,belt+.038,0],[3.074,belt+.086,.72]])
   if(muscle){shell(carbon,[[1.445,.282,H+.013,H+.084],[1.95,.408,H+.076,H+.243],[2.21,.372,H+.082,H+.241]],.43,10)}
  }
  if(sport||muscle){
   for(const s of [-1,1])box(carbon,-2.678,tail+.145,s*.68,.096,.27,.046)
   shell(id===0?paint:carbon,[[-2.989,1.224,tail+.29,tail+.324],[-2.815,1.235,tail+.25,tail+.303],[-2.621,1.173,tail+.239,tail+.255]],.62,8)
  }
 }else{
 const w=formula?.54:1.13
 shell(paint,[[-3,w*.84,.48,y],[-2.2,w,.34,y+.13],[-.65,w,.34,y],[1.3,w,.34,y+.05],[2.24,w,.35,y],[3,formula?.23:w*.85,.37,formula?.6:y-.14]])
 if(formula){
 box(black,-.66,1.13,0,1.17,.23,.69);shell(paint,[[-2.23,.136,1.04,1.19],[-1.57,.246,1,1.769],[-1.226,.183,1,1.78]],.56,14);oval(carbon,-1.21,1.59,0,.1,.132,.157)
 box(base,2.69,.32,0,.76,.15,3.01);box(base,-2.62,1.56,0,.68,.16,2.6)
 for(let s of [-1,1]){box(trim,-2.64,1.5,s*1.27,.8,.41,.09);box(black,-2.64,1.17,s*.38,.12,.8,.1);shell(paint,[[-1.28,.12,.43,.57],[-.61,.302,.35,.76],[.54,.35,.32,.94],[.82,.262,.44,.91]],.55,14).position.z=.747*s;for(let x of [-1.88,1.86])box(metal,x,.49,s*.82,.095,.09,1)}
 for(const s of [-1,1]){
  strip(carbon,.054,[[.021,1.07,0],[-.14,1.48,.324*s],[-.65,1.484,.49*s],[-1.158,1.406,.412*s]])
  strip(trim,.024,[[2.84,.624,.09*s],[1.295,1.074,.146*s],[.43,1.04,.27*s]])
  oval(carbon,.817,.764,.72*s,.166,.212,.226)
  box(carbon,2.55,.486,s*1.435,.962,.405,.06)
 }
 }
 for(let s of [-1,1]){
 if(!hover)for(let x of truck?[-2.13,-.65,1.96]:[-1.88,1.86])wheel(x,s*(formula?1.27:1.12),truck?.74:formula?.52:.55,truck?.52:.39)
 box(light,3.03,formula?.49:y-.27,s*(formula?.14:.72),.07,.1,formula?.16:.46)
 }
 }
 if(tractor||formula)for(let s of [-1,1])box(red,-3.02,tractor?.91:y-.18,s*.66,.07,.11,.44)
 if(tractor)box(base,-2.74,.94,0,.58,.23,1.84)
 return {car,update(){},measureClearance(){return 0}}
}
