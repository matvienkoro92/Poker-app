import * as T from '../../vendor/three/three.module.min.js'
import {GLTFLoader} from '../../vendor/three/addons/loaders/GLTFLoader.js'

const models=new Map()
const loader=new GLTFLoader()
const base=new URL('./assets/garage/models/',document.currentScript?.src||location.href)
const turns=[1,1,2,1,1,1,1]
const lengths=[6.25,4.6,5.75,6,6,6.2,5.95]
export function weeklyVehicle(look){
 const id=look?.villaKit?.vehicle
 return Number.isInteger(id)&&id>=0&&id<7&&(!look.transport||look.transport==='kart')
}
export function prepareWeeklyVehicle(look){
 const id=look.villaKit.vehicle
 if(!models.has(id)){
  const entry={}
  entry.ready=loader.loadAsync(new URL('weekly-'+id+'.glb',base).href).then(({scene})=>{
   scene.rotation.y=turns[id]*Math.PI/2
   const box=new T.Box3().setFromObject(scene,true),center=box.getCenter(new T.Vector3())
   const scale=lengths[id]/(box.max.x-box.min.x)
   scene.scale.multiplyScalar(scale)
   scene.position.set(-center.x,-box.min.y,-center.z).multiplyScalar(scale)
   entry.template=scene
  }).catch(error=>{models.delete(id);throw error})
  models.set(id,entry)
 }
 return models.get(id).ready
}
// Material IDs are stable in the optimized weekly GLBs, even when the
// source uses generic names. The tractor and GTO bake paint into an atlas.
const panels=[[15,36,46],[0],[17],[0,55],[5],[45],[16,43]]
const colors=[0x6823bd,0x126b38,0x154dc2,0x006051,0xc41219,0xf55a04,0x191b21]
const special=[0xb273ff,0x39aa73,0x497bff,0x10b5bc,0xff4845,0xffab35,0x988776]
function finish(material,id,kit){
 const part=Number(material.name.split('_')[1])
 if(!panels[id].includes(part))return
 const gold=kit.paint===id,edition=kit.edition===id
 const color=new T.Color(gold?0xe1a438:edition?special[id]:colors[id])
 if(id===1||id===4){
  const mask=id===1?'tex.b-max(tex.r,tex.g)':'tex.r-max(tex.g,tex.b)'
  material.onBeforeCompile=shader=>{
   shader.uniforms.paintColor={value:color}
   shader.fragmentShader='uniform vec3 paintColor;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
    #include <map_fragment>
    vec3 tex=diffuseColor.rgb;
    float painted=smoothstep(.018,.09,${mask});
    diffuseColor.rgb=mix(tex,paintColor*(.48+max(tex.r,tex.b)),painted);
   `)
  }
  material.customProgramCacheKey=()=> 'weekly-atlas-'+id
  material.roughness=id===1?.59:.25
  material.metalness=id===1?.08:.36
 }else{
  material.color.copy(color)
  material.metalness=edition?.79:.54
  material.roughness=gold?.22:.29
  if(id===0&&!gold){
   material.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <normal_fragment_maps>',`
     #include <normal_fragment_maps>
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.008,.22,.52),pow(1.-abs(dot(normal,normalize(vViewPosition))),1.2));
    `)
   }
  }
 }
}
export function prizeVehicle(scene,look){
 const id=look.villaKit.vehicle
 const car=models.get(id).template.clone()
 car.traverse(o=>{
  if(!o.isMesh)return
  o.castShadow=o.receiveShadow=true
  o.material=o.material.clone()
  finish(o.material,id,look.villaKit)
 })
 scene.add(car)
 return {car,update(){},measureClearance(){return 0}}
}
