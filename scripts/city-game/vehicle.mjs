import Bicycle from '../../app-bicycle-catalog.js';
import Scooter from '../../app-scooter-catalog.js';
import * as T from '../../vendor/three/three.module.min.js';
import {makeModel,sundayMustang} from '../garage-3d/viewer.mjs';
import {disposeSceneResources} from '../garage-3d/scene-resources.mjs';
// Retain the actual garage geometry and materials. Only subdivision and draw calls change.
function roadGeometry(g){const p=g.parameters;let reduced=null;if(!p)return g;switch(g.type){case 'SphereGeometry':reduced=new T.SphereGeometry(p.radius,Math.max(12,Math.round(p.widthSegments*.4)),Math.max(8,Math.round(p.heightSegments*.4)),p.phiStart,p.phiLength,p.thetaStart,p.thetaLength);break;case 'CylinderGeometry':reduced=new T.CylinderGeometry(p.radiusTop,p.radiusBottom,p.height,Math.max(12,Math.round(p.radialSegments*.4)),p.heightSegments,p.openEnded,p.thetaStart,p.thetaLength);break;case 'TorusGeometry':reduced=new T.TorusGeometry(p.radius,p.tube,Math.max(6,Math.round(p.radialSegments*.4)),Math.max(20,Math.round(p.tubularSegments*.4)),p.arc);break;case 'TubeGeometry':reduced=new T.TubeGeometry(p.path,Math.max(12,Math.round(p.tubularSegments*.4)),p.radius,Math.max(5,Math.round(p.radialSegments*.4)),p.closed);break;case 'LatheGeometry':reduced=new T.LatheGeometry(p.points,Math.max(16,Math.round(p.segments*.4)),p.phiStart,p.phiLength);break;}return reduced||g;}
// Garage editor metadata references scene nodes (for example the side plaque).
// Three.Material.copy JSON-serializes userData; the road model needs only render state.
export function cloneRoadMaterial(material){
 const renderSource=Object.assign(Object.create(Object.getPrototypeOf(material)),material,{userData:{}});
 return renderSource.clone();
}
export async function createOwnedVehicle(look){
 if(['bicycle','scooter','hoverboard'].includes(look.transport)){
  window.PokerBicycle=window.PokerBicycle||Bicycle;window.PokerScooter=window.PokerScooter||Scooter;
  await window.pokerPrepareGarageVehicle(look);
  const root=new T.Group(),aligned=new T.Group();aligned.rotation.y=-Math.PI/2;
  const model=makeModel(aligned,look),bounds=new T.Box3().setFromObject(aligned),length=bounds.max.z-bounds.min.z;
  aligned.scale.setScalar(({bicycle:1.85,scooter:1.52,hoverboard:1.24}[look.transport])/length);aligned.position.y=-bounds.min.y*aligned.scale.y;root.add(aligned);root.userData.garageLook={...look};
  return {root,wheels:[],frontWheels:[],riderPose:look.transport,closedCabin:false,seat:{side:0,forward:look.transport==='bicycle'?-.15:0,height:look.transport==='bicycle'?.93:look.transport==='scooter'?.82:.92,scale:.49},animate:model.animate,dispose(){disposeSceneResources(root);}};
 }

 if(!sundayMustang(look)&&!window.PokerGarage.adminTransport(look.transport))return createOwnedKart(look);
 await window.pokerPrepareGarageVehicle(look);
 const root=new T.Group(),aligned=new T.Group();
 aligned.rotation.y=-Math.PI/2;
 makeModel(aligned,look);
 // Match the street cars, whose bodies are about 4.7 world units long.
 const bounds=new T.Box3().setFromObject(aligned);
 const length=bounds.max.z-bounds.min.z;
 aligned.scale.setScalar((look.transport==='bmw-e60'?4.81:4.85)/length);
 aligned.position.y=-bounds.min.y*aligned.scale.y;
 root.add(aligned);
 root.userData.garageLook={...look};
 return {root,wheels:[],frontWheels:[],closedCabin:true,seat:{side:0,forward:0,height:.75,scale:.49},
  dispose(){disposeSceneResources(root);}};
}
export function createOwnedKart(look){
 const source=new T.Scene(),model=makeModel(source,look,{prepareGeometry:roadGeometry});source.updateMatrixWorld(true);
 const root=new T.Group(),aligned=new T.Group();aligned.rotation.y=-Math.PI/2;aligned.scale.setScalar(.72);root.add(aligned);const wheels=[],frontWheels=[],buckets=new Map(),clones=new Map();
 const wheelNodes=[];source.traverse(o=>{if(o.isGroup&&o.userData.groundWheel)wheelNodes.push(o);});
 const wheelGroups=new Map(wheelNodes.map(node=>{const g=new T.Group();g.position.copy(node.getWorldPosition(new T.Vector3()));g.userData.spinAxis='z';g.userData.spinSign=-1;aligned.add(g);wheels.push(g);if(node.position.x>0)frontWheels.push(g);return [node,g];}));
 function isVisible(o){while(o){if(!o.visible)return false;o=o.parent;}return true;}
 function materialKey(m){if(m.isShaderMaterial)return m.uuid;return Object.keys(m).sort().filter(k=>!['id','uuid','name','userData','version','_listeners'].includes(k)).flatMap(k=>{const v=m[k];if(v===null||['string','number','boolean'].includes(typeof v))return [[k,v]];if(v?.isColor)return [[k,v.getHexString()]];if(v?.isTexture)return [[k,v.uuid]];if(v?.toArray)return [[k,v.toArray()]];return [];}).map(v=>JSON.stringify(v)).join('|');}
 function material(m){const key=materialKey(m);if(!clones.has(key)){const n=cloneRoadMaterial(m);if(n.map)n.map=m.map.clone();if(n.map){n.map.needsUpdate=true;n.map.image?.addEventListener?.('vinyl-ready',()=>n.map.needsUpdate=true,{once:true});}for(const k of ['normalMap','bumpMap','emissiveMap','roughnessMap','metalnessMap','alphaMap'])if(m[k]){n[k]=m[k].clone();n[k].needsUpdate=true;}clones.set(key,n);}return clones.get(key);}
 source.traverse(o=>{if(!o.isMesh||!isVisible(o))return;let node=o;while(node&&!wheelGroups.has(node))node=node.parent;const parent=node?wheelGroups.get(node):aligned,key=(node?.uuid||'body')+':'+[].concat(o.material).map(materialKey).join(',');if(Array.isArray(o.material)){const g=o.geometry.clone().applyMatrix4(o.matrixWorld);if(node)g.translate(-parent.position.x,-parent.position.y,-parent.position.z);const mesh=new T.Mesh(g,o.material.map(material));mesh.castShadow=mesh.receiveShadow=true;parent.add(mesh);return;}if(!buckets.has(key))buckets.set(key,{parent,material:material(o.material),parts:[]});const geometry=o.geometry.clone().applyMatrix4(o.matrixWorld);if(node)geometry.translate(-parent.position.x,-parent.position.y,-parent.position.z);buckets.get(key).parts.push(geometry);});
 for(const b of buckets.values()){let count=0;for(const g of b.parts)count+=g.attributes.position.count;const positions=new Float32Array(count*3),normals=new Float32Array(count*3),uv=new Float32Array(count*2),indices=[];let at=0;for(const g of b.parts){positions.set(g.attributes.position.array,at*3);normals.set(g.attributes.normal.array,at*3);if(g.attributes.uv)uv.set(g.attributes.uv.array,at*2);if(g.index)for(const i of g.index.array)indices.push(at+i);else for(let i=0;i<g.attributes.position.count;i++)indices.push(at+i);at+=g.attributes.position.count;g.dispose();}const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(positions,3));geo.setAttribute('normal',new T.BufferAttribute(normals,3));geo.setAttribute('uv',new T.BufferAttribute(uv,2));geo.setIndex(indices);geo.computeBoundingSphere();const mesh=new T.Mesh(geo,b.material);mesh.castShadow=mesh.receiveShadow=true;b.parent.add(mesh);}
 // Source variants are no longer needed in the city. Shared cloned textures retain their images.
 disposeSceneResources(source);root.userData.garageLook={...look};return {root,wheels,frontWheels,closedCabin:[0,2,3,4,6,7,8,9,10,11].includes(look.villaKit?.vehicle),seat:{side:0,forward:[12,13,14].includes(look.villaKit?.vehicle)?-.33:-.55,height:[12,13,14].includes(look.villaKit?.vehicle)?.84:look.villaKit?.vehicle===1?.96:.94,scale:.49},dispose(){disposeSceneResources(root);}};
}
