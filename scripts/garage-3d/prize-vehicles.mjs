import * as T from '../../vendor/three/three.module.min.js'
import {series} from '../shared/prize-series.mjs'
// All models share the garage +X front axis and city wheel interface.
export function prizeVehicle(scene,look){
 const id=look.villaKit.vehicle,p=series[id],car=new T.Group()
 car.name='TA / '+p.name;scene.add(car)
 const material=(color,m=.48,r=.29)=>new T.MeshStandardMaterial({color,metalness:m,roughness:r})
 const paint=material(look.villaKit.paint===id?'#ffd35b':id===6?'#e4a220':id===7?'#111523':p.color),trim=material(p.trim,.74,.19),base=material(p.base),black=material('#16191e',.04,.8),glass=material('#172839',.52,.13),metal=material('#bbc8cf',.76,.24),light=new T.MeshBasicMaterial({color:'#fff6c0'}),red=new T.MeshBasicMaterial({color:'#ff392c'})
 const cube=new T.BoxGeometry(),cylinder=new T.CylinderGeometry(1,1,1,32)
 function add(g,m,x,y,z,w=1,h=1,d=1,parent=car){const o=new T.Mesh(g,m);o.scale.set(w,h,d);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;parent.add(o);return o}
 function box(...a){return add(cube,...a)}
 function disk(m,x,y,z,r,d,parent){let o=add(cylinder,m,x,y,z,r,d,r,parent);o.rotation.x=Math.PI/2;return o}
 function loft(m,rows){
 const verts=[],indices=[]
 for(const [x,w,low,hi] of rows){
 const n=verts.length/3,bevel=Math.min(.14,(hi-low)*.3)
 for(let [y,z] of [[low,-w*.86],[low,w*.86],[low+bevel,w],[hi-bevel,w],[hi,w*.78],[hi,-w*.78],[hi-bevel,-w],[low+bevel,-w]])verts.push(x,y,z)
 if(n)for(let k=0;k<8;k++){let a=n+k,b=n+(k+1)%8;indices.push(a-8,b-8,b,a-8,b,a)}
 }
 const last=verts.length/3-8
 for(let k=1;k<7;k++)indices.push(0,k+1,k,last,last+k,last+k+1)
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setIndex(indices);g.computeVertexNormals();m.side=T.DoubleSide;add(g,m,0,0,0)
 }
 function wheel(x,z,r,d){
 const g=new T.Group();g.userData.groundWheel=true;g.position.set(x,r,z);car.add(g)
 const s=Math.sign(z)
 disk(black,0,0,0,r*.96,d,g)
 disk(trim,0,0,s*d*.51,r*.62,.05,g);disk(base,0,0,s*d*.56,r*.51,.05,g)
 for(let j=0;j<10;j++){let a=j*.2*Math.PI;box(trim,r*.3*Math.sin(a),r*.3*Math.cos(a),s*d*.62,.055,r*.48,.04,g).rotation.z=-a}
 disk(metal,0,0,s*d*.65,r*.15,.06,g)
 if(id===1||id===4)for(let j=0;j<28;j++){let a=j*Math.PI/14;box(black,r*.96*Math.sin(a),r*.96*Math.cos(a),0,r*.14,.095,d*1.03,g).rotation.z=-a}
 else add(new T.TorusGeometry(r*.81,r*.19,12,44),black,0,0,0,1,1,d/(.38*r),g)
 }
 const truck=id===4,tractor=id===1,formula=id===5,hover=id===3,limo=id===7,muscle=id===2
 const y=truck?1.54:tractor?1.44:limo||muscle?1.22:.97
 if(tractor){
 box(base,0,.74,0,5.2,.43,1.52)
 loft(paint,[[.3,.76,.82,2],[2.25,.78,.85,1.94],[2.65,.66,.92,1.74]])
 box(black,2.67,1.36,0,.07,.74,1.13)
 for(let j=-5;j<=5;j++)box(metal,2.72,1.36,j*.09,.03,.64,.029)
 for(let j=-3;j<=3;j++)box(j%2?paint:trim,2.85,.71,j*.18,.55,.49,.16)
 box(black,-.8,1.25,0,.9,.16,.9);box(black,-1.2,1.65,0,.16,.86,.92)
 box(paint,-1.26,3.04,0,.18,.22,1.66)
 for(let j=-2;j<=2;j++)box(light,-1.14,3.04,j*.285,.12,.17,.22)
 for(let s of [-1,1]){
 wheel(-1.48,s*1.16,1.08,.61);wheel(1.75,s*1.02,.67,.43)
 box(paint,-1.48,2.25,s*1.16,1.85,.12,.8);box(trim,-1.48,2.32,s*1.16,1.84,.025,.13)
 box(base,-1.26,2.1,s*.72,.14,1.9,.14)
 add(cylinder,metal,1.25,2.34,s*.62,.08,1.19,.08)
 box(trim,1.4,1.53,s*.78,1.87,.09,.04)
 box(light,2.73,1.54,s*.45,.09,.17,.19)
 for(let j=0;j<3;j++)box(metal,-.06,.94-j*.19,s*(.77+j*.13),.44,.05,.27)
 }
 }else{
 const w=formula?.54:1.13
 loft(paint,[[-3,w*.84,.48,y],[-2.2,w,.34,y+.13],[-.65,w,.34,y],[1.3,w,.34,y+.05],[2.24,w,.35,y],[3,formula?.23:w*.85,.37,formula?.6:y-.14]])
 if(formula){
 box(black,-.66,1.13,0,1.17,.23,.69);box(paint,-1.49,1.41,0,.55,.82,.39)
 box(base,2.69,.32,0,.76,.15,3.01);box(base,-2.62,1.56,0,.68,.16,2.6)
 for(let s of [-1,1]){box(trim,-2.64,1.5,s*1.27,.8,.41,.09);box(black,-2.64,1.17,s*.38,.12,.8,.1);box(paint,-.19,.65,s*.74,1.99,.53,.6);for(let x of [-1.88,1.86])box(metal,x,.49,s*.82,.095,.09,1)}
 }else{
 const h=truck?2.54:limo?1.96:muscle?1.89:1.62
 loft(glass,[[-2.05,.94,y-.08,y+.18],[-1.28,.88,y-.08,h],[.25,.84,y-.08,h],[1.41,1,y-.08,y+.08]])
 box(paint,-.5,h,0,1.62,.08,1.45)
 if(muscle){box(metal,1.83,1.44,0,.83,.5,.75);for(let j=-1;j<=1;j++)box(black,2.27,1.51,j*.23,.08,.2,.17)}
 if(limo||truck){box(black,3.02,y*.75,0,.09,.74,.98);for(let j=-5;j<=5;j++)box(metal,3.08,y*.75,j*.086,.06,.65,.03)}
 if(id===0||id===6){box(base,-2.82,1.38,0,.46,.085,2.47);for(let s of [-1,1])box(trim,-2.82,1.16,s*.68,.1,.49,.05)}
 for(let s of [-1,1]){
 box(trim,-.32,y*.62,s*1.14,2.62,.105,.04)
 box(paint,-.84,(h+y)/2,s*.9,.09,h-y,.1)
 box(base,.46,y+.2,s*1.12,.25,.12,.26)
 if(hover){for(let x of [-1.8,1.8])add(new T.TorusGeometry(.56,.068,8,36),new T.MeshBasicMaterial({color:0x42ebdb}),x,.24,s*.77).rotation.x=Math.PI/2}
 }
 }
 for(let s of [-1,1]){
 if(!hover)for(let x of truck?[-2.13,-.65,1.96]:[-1.88,1.86])wheel(x,s*(formula?1.27:1.12),truck?.74:formula?.52:.55,truck?.52:.39)
 box(light,3.03,formula?.49:y-.27,s*(formula?.14:.72),.07,.1,formula?.16:.46)
 }
 }
 for(let s of [-1,1])box(red,-3.02,tractor?.91:y-.18,s*.66,.07,.11,.44)
 if(tractor)box(base,-2.74,.94,0,.58,.23,1.84)
 return {car,update(){},measureClearance(){return 0}}
}
