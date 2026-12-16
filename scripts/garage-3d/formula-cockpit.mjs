import * as T from '../../vendor/three/three.module.min.js';
export function formulaCockpit({paint,carbon,metal}){
 const group=new T.Group();group.name='formula-cockpit';
 function tube(points,r,mat,name){const mesh=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))),40,r,10,false),mat);mesh.name=name;mesh.castShadow=mesh.receiveShadow=true;group.add(mesh);return mesh;}
 // The upper halo clears the shoulder-to-wheel corridor; only its rear
 // mounts descend beside the seat. The front pillar lands beyond the wheel.
 tube([[-1.03,1.47,-.64],[-.99,2.48,-.64],[-.38,2.55,-.65],[.53,2.49,-.46],[1.00,2.40,0],[.53,2.49,.46],[-.38,2.55,.65],[-.99,2.48,.64],[-1.03,1.47,.64]],.043,carbon,'halo-ring');
 tube([[1.00,2.40,0],[1.13,1.93,0],[1.22,1.44,0]],.038,metal,'halo-pillar');
 tube([[-1.25,1.4,-.34],[-1.27,2.53,-.28],[-1.22,2.65,0],[-1.27,2.53,.28],[-1.25,1.4,.34]],.048,carbon,'roll-hoop');
 // Exposed double wishbones, pushrods and coilovers.
 const steel=new T.MeshStandardMaterial({color:0xb1b5b7,metalness:.89,roughness:.27});
 const brass=new T.MeshStandardMaterial({color:0xd9a74b,metalness:.82,roughness:.3});
 const jointGeo=new T.SphereGeometry(.052,12,8);
 function joint(p){const m=new T.Mesh(jointGeo,steel);m.position.set(...p);group.add(m);}
 for(const sign of [-1,1]){
  const pt=(x,y,z)=>[x,y,sign*z];
  for(const y of [.68,1.12]){
   const knuckle=pt(1.72,y,1.31);
   joint(knuckle);
   for(const x of [1.32,2.1]){
    const mount=pt(x,1.02,x<1.5?.61:.16);
    tube([mount,knuckle],.033,carbon,'front-wishbone');joint(mount);
   }
  }
  tube([pt(1.72,.68,1.27),pt(1.48,1.18,.37)],.026,steel,'pushrod');
  tube([pt(1.7,.67,.91),pt(1.7,1.32,.91)],.042,steel,'damper');
  const helix=Array.from({length:97},(_,i)=>{
   const a=i*Math.PI/6;
   return pt(1.7+.079*Math.cos(a),.8+i*.0048,.91+.079*Math.sin(a));
  });
  const coil=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(helix.map(p=>new T.Vector3(...p))),144,.014,7,false),brass);
  coil.name='coilover';group.add(coil);
  for(const y of [.78,1.29]){
   const collar=new T.Mesh(new T.CylinderGeometry(.098,.098,.05,20),steel);
   collar.position.set(...pt(1.7,y,.91));group.add(collar);
  }
 }
 const engine=new T.Group();engine.name='formula-engine-cover';
 const positions=[],indices=[],sections=[[-2.43,.98,.18,.10],[-2.12,1.18,.32,.26],[-1.64,1.37,.42,.40],[-1.26,1.40,.41,.44],[-.99,1.26,.32,.25]],sides=32;
 sections.forEach(([x,y,w,h],row)=>{for(let n=0;n<=sides;n++){const a=n/sides*Math.PI*2;positions.push(x,y+Math.sin(a)*h,Math.cos(a)*w);if(row<sections.length-1&&n<sides){const k=row*(sides+1)+n,j=k+sides+1;indices.push(k,j,k+1,k+1,j,j+1);}}});
 for(const row of [0,sections.length-1])for(let n=1;n<sides-1;n++){const k=row*(sides+1);if(row===0)indices.push(k,k+n,k+n+1);else indices.push(k,k+n+1,k+n);}
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));geo.setIndex(indices);geo.computeVertexNormals();const skin=new T.Mesh(geo,paint);skin.castShadow=skin.receiveShadow=true;engine.add(skin);
 for(const sign of [-1,1])for(let n=0;n<5;n++){const vent=new T.Mesh(new T.BoxGeometry(.025,.07,.19),carbon);vent.position.set(-1.48-n*.13,1.57-n*.055,sign*.31);vent.rotation.z=-.2;engine.add(vent);}
 group.add(engine);return {group,engine};
}
