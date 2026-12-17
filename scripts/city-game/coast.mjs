import {loadCityGarage} from './garage.mjs'
import {createOwnedVehicle} from './vehicle.mjs'
import {animateOwnedWheels} from '../stadium-race/wheel-parts.mjs'
export async function beginCoast(token){
 const garage=await loadCityGarage()
 if(!garage.owner)throw Error('Missing garage owner')
 if(['bicycle','scooter','hoverboard'].includes(garage.look.transport))return false
 const vehicle=await createOwnedVehicle(garage.look)
 animateOwnedWheels(vehicle)
 const back=new URL('./?startapp=profile&cityVilla=1',location.href)
 const frame=document.createElement('iframe')
 frame.title='Вилла и набережная'
 frame.style.cssText='position:fixed;inset:0;width:100%;height:100%;border:0;z-index:2147483646;background:#051b16'
 window.PokerVillaRide={vehicle,leave(){
   try{sessionStorage.setItem('poker21-city:restore-villa','1')}catch{}
   location.assign(back.href)
 },classic(){location.assign('./city-play.html?classic=1')}}
 frame.src='./downloads/monkey-lab/index.html?garage=1#'+token
 document.body.append(frame)
 frame.focus()
 return true
}
