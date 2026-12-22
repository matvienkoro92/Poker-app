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
const special=[0x9843ef,0x188149,0x235bf2,0x008680,0xf2070f,0xff780e,0x988776]
function finish(material,id,kit){
 const part=Number(material.name.split('_')[1])
 if(id===0&&part===1){
  // The source omits metallicFactor, which defaults to solid metal in glTF.
  material.metalness=0
  material.roughness=.86
  material.color.setHex(0x595959)
 }
 // Cobra tread and sidewalls are separate, both imported as pure metal.
 if(id===2&&(part===1||part===2)){
  material.metalness=0
  material.roughness=.88
  material.color.setHex(part===1?0x191919:0x121212)
 }
 // The California's tread texture has warm light baked into the rubber.
 if(id===3&&part===33){
  material.color.setHex(0x707e8d)
  material.metalness=0
  material.roughness=.85
 }
 if(id===5&&part===61)material.roughness=.84
 if(!panels[id].includes(part))return
 if(material.clearcoat>0){
  material.clearcoat=.32
  material.clearcoatRoughness=.19
 }
 const gold=kit.paint===id,edition=kit.edition===id
 const color=new T.Color(gold?0xe1a438:edition?special[id]:colors[id])
 if(id===1||id===4){
  const mask=id===1?'tex.b-max(tex.r,tex.g)':'tex.r-max(tex.g,tex.b)'
  material.onBeforeCompile=shader=>{
   shader.uniforms.paintColor={value:color}
   // T7 is a single scanned mesh. Protect the two axle regions from
   // recoloring blue reflections in the tread along with the body paint.
   if(id===1){
    shader.vertexShader='varying vec3 tractorPos;\n'+shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\ntractorPos=position;')
    shader.fragmentShader='varying vec3 tractorPos;\n'+shader.fragmentShader
   }
   shader.fragmentShader='uniform vec3 paintColor;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
    #include <map_fragment>
    vec3 tex=diffuseColor.rgb;
    float painted=smoothstep(.018,.09,${mask});
    ${id===1?`
    float rear=length(tractorPos.zy-vec2(-.49,-.24));
    float front=length(tractorPos.zy-vec2(.62,-.36));
    float wheel=smoothstep(.19,.27,abs(tractorPos.x));
    float rubber=wheel*max(smoothstep(.18,.22,rear)*(1.-smoothstep(.38,.41,rear)),
                           smoothstep(.13,.16,front)*(1.-smoothstep(.285,.32,front)));
    painted*=1.-rubber;
    tex=mix(tex,vec3(dot(tex,vec3(.2126,.7152,.0722))*.075),rubber);
    `:''}
    diffuseColor.rgb=mix(tex,paintColor*(.48+max(tex.r,tex.b)),painted);
   `)
  }
  material.customProgramCacheKey=()=> 'weekly-atlas-'+id
  material.roughness=id===1?.59:.25
  material.metalness=id===1?.08:.36
 }else{
  material.color.copy(color)
  material.metalness=edition?.62:.54
  material.roughness=gold?.22:.29
  if(id===0&&!gold){
   material.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <normal_fragment_maps>',`
     #include <normal_fragment_maps>
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.008,.22,.52),pow(clamp(1.-abs(dot(normal,normalize(vViewPosition))),0.,1.),1.2));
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
