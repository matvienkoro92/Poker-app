import {mayakTerraceTables,quayHouses,quayKiosk} from './quayside-block.mjs'
import {selectedVillaAwards,villaAwardCaption} from './villa-awards.mjs'
const table=mayakTerraceTables[1],tailor=quayHouses[2]
export const stops=[
 {id:'mayak-table',name:'Маяк · бронь Кулера',x:table.x,z:table.z-1.35,action:'Бронь',detail:'Выйди из машины у кафе. Осмотри средний столик.',story:'Кулер: «Я просил столик на двоих. Зачем вы посадили третьего туза?» На чеке штамп ателье.'},
 {id:'mayak-pocket',name:'Ателье · запасной карман',x:tailor.x,z:tailor.z+tailor.d/2+1.6,action:'Карман',detail:'Подойди к ступеням ателье со стороны кафе.',story:'Портной: «Рыбнадзор просил третий карман. Теперь понятно зачем». Из подкладки торчит газета.'},
 {id:'mayak-paper',name:'Пресса · особый выпуск',x:quayKiosk.x-quayKiosk.w/2-1.55,z:quayKiosk.z,action:'Газета',detail:'Перейди дорогу к киоску. Загляни на первую полосу.',story:'Капитан Колл: «Разыскивается третий туз. Первые два уже дали показания».'}
]
export function headline(hall){
 const award=selectedVillaAwards(hall)[0]
 return award?String(villaAwardCaption(award).title).slice(0,44):'Третий туз всё ещё на свободе'
}
export function localWalk(owner,storage){
 const key=owner?'twoaces:mayak:v1:'+owner:null
 let found=new Set()
 try{if(key)found=new Set(stops.filter(p=>JSON.parse(storage.getItem(key)||'[]').includes(p.id)).map(p=>p.id))}catch{}
 return {
  has:p=>found.has(p.id),
  next:()=>stops.find(p=>!found.has(p.id)),
  near:s=>s.driving||s.failed||s.heat||s.carrying?null:stops.find(p=>Math.hypot(s.player.x-p.x,s.player.z-p.z)<2.05),
  read(p){
    const fresh=!found.has(p.id)
    found.add(p.id)
    try{if(key)storage.setItem(key,JSON.stringify([...found]))}catch{}
    return {fresh,count:found.size,complete:found.size===stops.length}
  }
 }
}
export function decorateMayak({box,cylinder,label},hall){
 const gold='#deb462',green='#073932',paper='#f7e7c2'
 const {x,z}=table
 box(green,x,1.35,z,.29,.26,.055)
 label('КУЛЕР',x,1.37,z-.031,.28,.099,Math.PI,green,gold)
 for(const n of [-1,1]){
  box(paper,x+n*.051,1.218,z-.2,.09,.009,.14,n*.16)
  cylinder(n<0?green:'#972f29',x+n*.051,1.229,z-.2,.021,.009)
 }
 const front=tailor.z+tailor.d/2
 box(green,tailor.x+2,1.98,front+.16,1.37,1.99,.1)
 label('♠',tailor.x+2,2.27,front+.22,1.21,1.14,0,green,gold)
 label('КАРМАН ДЛЯ ТУЗА',tailor.x+2,1.41,front+.22,1.32,.37,0,green,paper)
 label('ГАЗЕТА ДВУХ ТУЗОВ',81.55,2.35,quayKiosk.z,3.55,.47,-Math.PI/2,paper,green)
 label(headline(hall),81.54,1.97,quayKiosk.z,3.55,.29,-Math.PI/2,paper,green)
}
// The estate exit follows the road centres. On foot use the two marked crossings.
export function walkRoute(p,spot,driving){
 const [cafe,tailor,kiosk]=stops
 const points=[]
 const via=(x,z)=>points.push({x,z})
 if(p.x<30||p.x>120||p.z<76||p.z>175)return null
 if(p.z>116){
   if(p.x>49)via(53,160)
   via(40,Math.min(160,p.x>49?160:p.z));via(40,105)
 }else if(p.x<46)via(40,105)
 if(driving){
  if(points.length||p.z>=100){
   if(spot===cafe)via(65,105)
   else {via(72,105);via(72,96)}
  }else if(spot===cafe){via(72,105);via(65,105)}
  else via(72,96)
 }else{
  if(points.length)via(48,110.5)
  if(spot!==cafe&&(points.length||p.z>106&&p.x<77)){via(62,110.5);via(62,99.4)}
  else if(spot===cafe&&!points.length&&p.z<104){
   if(p.x>77){via(80,96);via(65,96)}
   via(62,99.4);via(62,110.5)
  }
  if(spot===kiosk&&p.x<77){if(p.x<59)via(60,99.4);via(65,96);via(80,96)}
  if(spot===tailor&&p.x>77){via(80,96);via(65,96);via(64,99.4)}
 }
 return points.filter((a,i)=>i||Math.hypot(a.x-p.x,a.z-p.z)>1.5)
}
