import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {Scene} from '../vendor/three/three.module.min.js';
import PokerGarage from '../app-garage-catalog.js';

test('road upgrades preserve imported paint shaders, trim and tyres on all nine cars',async t=>{
 // Parse the shipped GLBs without a GPU. Only image decoding is stubbed.
 globalThis.window={PokerGarage};
 globalThis.document={currentScript:null};
 globalThis.location={href:'http://garage.test/'};
 globalThis.self=globalThis;
 globalThis.ProgressEvent??=class extends Event {};
 globalThis.createImageBitmap=async()=>({width:1,height:1});
 globalThis.matchMedia=()=>({matches:true});
 const fetchBlob=globalThis.fetch;
 t.mock.method(globalThis,'fetch',async request=>{
  if(String(request.url||request).startsWith('blob:'))return fetchBlob(request);
  const url=new URL(request.url);
  assert.equal(url.host,'garage.test');
  return new Response(await readFile(new URL('..'+url.pathname,import.meta.url)));
 });
 const {makeModel}=await import('../scripts/garage-3d/viewer.mjs');
 for(const id of [0,1,2,3,4,5,6,'bmw-e60','mustang-gt500']){
  const look={...PokerGarage.defaults,...(typeof id==='number'?{transport:'kart',villaKit:{vehicle:id,edition:id}}:{transport:id})};
  await window.pokerPrepareGarageVehicle(look);
  function materials(level){
   const {car}=makeModel(new Scene(),{...look,roadLevel:level});
   const result=[];
   car.traverse(o=>{
    if(!o.isMesh)return;
    const m=o.material;
    result.push([m.name,m.color?.getHex(),m.emissive?.getHex(),m.metalness,m.roughness,m.onBeforeCompile.toString()]);
   });
   assert.ok(result.length);
   if(level>1)assert.equal(car.userData.roadStage,PokerGarage.roadSetup(look,level).stage);
   return result;
  }
  const base=materials(1);
  for(const level of [81,100])assert.deepEqual(materials(level),base,'vehicle '+id+' at level '+level);
 }
});
