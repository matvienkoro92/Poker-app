import {quayWheelRise} from './quayside-block.mjs';
import {circuits,cityDriver} from './metropolis.mjs';
import {createTraffic,advanceTraffic} from './traffic.mjs';
import {START,CAR_START,PICKUP,HOME,VILLA_ENTRY,GARAGE_RADIO,move,blocked,nearestRoad,roadRoute} from './world.mjs';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
export function create(checkpoint=null){const carrying=checkpoint?.carrying===true,briefed=carrying||checkpoint?.briefed===true||checkpoint?.completed===true;return {player:carrying?{x:PICKUP.x-3,z:PICKUP.z,yaw:0}:{...START,yaw:0},car:carrying?{x:PICKUP.x-5,z:PICKUP.z,yaw:Math.PI,speed:0}:{...CAR_START,speed:0},driving:false,phase:carrying?'escape':'car',carrying,briefed,health:100,heat:carrying?1:0,escape:0,elapsed:0,time:0,completed:checkpoint?.completed===true,missionActive:true,police:{x:PICKUP.x-38,z:PICKUP.z-35,yaw:Math.PI/2,speed:0,route:[],retarget:0},traffic:createTraffic(),metroTraffic:[],notice:carrying?'Кейс у тебя. Оторвись от патруля и вернись в TWO ACES.':'Рома: «Манки, приезжай из виллы в TWO ACES. Есть дело. Твой карт ждёт в гараже. Выезжай через ворота на прибрежную дорогу».',noticeTime:7,crashCooldown:0,rescueCooldown:0,failed:false,win:false};}
export function subject(s){return s.driving?s.car:s.player;}
export function prompt(s){if(s.failed)return '';if(!s.driving&&distance(s.player,GARAGE_RADIO)<2.8)return 'Магнитофон · музыка';if(!s.driving&&s.phase==='club'&&distance(s.player,HOME)<3)return 'Поговорить с Ромой';if(!s.driving&&s.carrying&&distance(s.player,HOME)<3)return s.heat?'Сначала оторвись от хвоста':'Вернуть кейс в TWO ACES';if(!s.driving&&!s.carrying&&s.briefed&&distance(s.player,PICKUP)<3)return 'Забрать кейс с билетами';if(s.driving)return Math.abs(s.car.speed)>2?'Остановись, чтобы выйти':'Выйти из машины';if(distance(s.player,s.car)<4)return 'Сесть за руль';if(distance(s.player,VILLA_ENTRY)<3)return 'Войти на виллу';if(!s.missionActive&&distance(s.player,HOME)<4)return 'Повторить доставку';return '';}
export function interact(s){if(s.failed)return false;if(!s.driving&&distance(s.player,GARAGE_RADIO)<2.8){s.openRadio=true;return true;}if(!s.driving&&s.phase==='club'&&distance(s.player,HOME)<3){s.briefed=true;s.phase='port';notice(s,'Рома: «Забери кейс с билетами у склада 04 в порту у аэропорта. Езжай на своём карте».',7);return true;}if(!s.driving&&s.carrying&&distance(s.player,HOME)<3&&!s.heat){s.phase='complete';s.win=true;s.completed=true;s.carrying=false;s.missionActive=false;notice(s,'Рома: «Все билеты на месте. Отличная работа, Манки!»',8);return true;}
if(!s.driving&&!s.carrying&&s.briefed&&s.missionActive&&distance(s.player,PICKUP)<3){s.carrying=true;s.phase='escape';s.heat=1;s.escape=0;s.police={x:PICKUP.x-38,z:PICKUP.z-35,yaw:Math.PI/2,speed:10,route:[],retarget:0};notice(s,'Нит заметил кейс! Уезжай и держись подальше от патруля 12 секунд.',7);return true;}
if(s.driving){if(Math.abs(s.car.speed)>2){notice(s,'Сначала останови машину.',2);return false;}for(const offset of [-1,1,2]){const x=s.car.x+Math.cos(s.car.yaw)*2.7*offset,z=s.car.z-Math.sin(s.car.yaw)*2.7*offset;if(!blocked(x,z,.5)&&!s.traffic.some(t=>Math.hypot(t.x-x,t.z-z)<2.7)){s.player={x,z,yaw:s.car.yaw};s.driving=false;return true;}}notice(s,'Дверь заблокирована. Отъедь от стены.',3);return false;}
if(distance(s.player,s.car)<4){s.driving=true;s.car.speed=0;if(s.phase==='car'){s.phase=s.briefed?'port':'club';notice(s,s.briefed?'Маршрут к порту восстановлен. Твой карт готов.':'Выезжай из двора через ворота на набережную. Рома ждёт в TWO ACES.',5);}return true;}
if(distance(s.player,VILLA_ENTRY)<3){s.openVilla=true;return true;}if(!s.missionActive&&distance(s.player,HOME)<4){const n=create();Object.assign(s,n);return true;}return false;}
export function notice(s,t,seconds=3){s.notice=t;s.noticeTime=seconds;}
export function rescue(s){if(s.rescueCooldown>0)return;const p=nearestRoad(s.car);if(blocked(p.x,p.z,1.6))return;s.car.x=p.x;s.car.z=p.z;s.car.speed=0;s.car.yaw=[-64,0,72].includes(p.x)?Math.PI:Math.PI/2;s.rescueCooldown=8;notice(s,'Машина возвращена на дорогу.',3);}
function hit(s,amount){if(s.crashCooldown>0)return;s.health=Math.max(0,s.health-amount);s.crashCooldown=1.2;if(!s.health){s.failed=true;notice(s,'Машина повреждена. Рома пришлёт другую.',5);}}
export function step(s,a,dt=1/60,drive){if(s.failed||s.win)return;s.time+=dt;if(s.missionActive)s.elapsed+=dt;s.crashCooldown=Math.max(0,s.crashCooldown-dt);s.rescueCooldown=Math.max(0,s.rescueCooldown-dt);s.noticeTime=Math.max(0,s.noticeTime-dt);
if(s.driving){
 const c=s.car,throttle=a.pedalBrake?0:clamp(a.forward||0,-1,1);
 const targetSteer=clamp(a.turn||0,-1,1);
 c.steer=(c.steer||0)+(targetSteer-(c.steer||0))*Math.min(1,dt*16);
 const braking=drive?.braking??1
 const accel=throttle>0?(drive?.accel??10):throttle<0?(c.speed>1?-20*braking:-6):0;
 c.speed+=accel*Math.abs(throttle)*dt;
 if(a.pedalBrake){
  c.reverseHold=(c.reverseHold||0)+dt;
  if(c.speed>.35||c.reverseHold<.35)c.speed*=Math.exp(-7*braking*dt);
  else c.speed=Math.max(-5,c.speed-5*dt);
 }else c.reverseHold=0;
 if(a.brake)c.speed*=Math.exp(-6*braking*dt);
 c.speed*=Math.exp(-(throttle?.36:.61)*dt);
 c.speed=clamp(c.speed,drive?-Math.min(7,drive.limit*.45):-7,drive?.limit??24);
 if(Math.abs(c.speed)<.06&&(!drive||!throttle))c.speed=0;
 c.yaw-=(drive?.steering??1)*c.steer*dt*Math.min(1.7,Math.abs(c.speed)*.17)*Math.sign(c.speed||1)*(a.brake?1.3:1);
 const previousRise=quayWheelRise(c.x,c.z,c.yaw);
 const crashed=move(c,Math.sin(c.yaw)*c.speed*dt,Math.cos(c.yaw)*c.speed*dt,1.6);
 const rise=quayWheelRise(c.x,c.z,c.yaw);
 if(rise>0||previousRise>0){
  // Uphill travel spends kinetic energy. Pavers add rolling resistance.
  const speedSquared=Math.max(0,c.speed*c.speed-2*9.81*(rise-previousRise));
  c.speed=Math.sign(c.speed)*Math.sqrt(speedSquared)*Math.exp(-.12*dt);
 }
 if(crashed&&Math.abs(c.speed)>3){hit(s,Math.min(15,Math.abs(c.speed)*.7));c.speed*=-.2;}
 s.player.x=c.x;s.player.z=c.z;s.player.yaw=c.yaw;
}else{let x=a.x||0,z=a.z||0;const len=Math.hypot(x,z);if(len>1){x/=len;z/=len;}const speed=a.run?7:4.5;move(s.player,x*speed*dt,z*speed*dt,.45);if(Math.hypot(x,z)>.1)s.player.yaw=Math.atan2(x,z);}
for(const t of s.traffic){advanceTraffic(t,dt,s.driving?s.car:null,s.time);if(s.driving){
 const dx=s.car.x-t.x,dz=s.car.z-t.z,side=dx*Math.cos(t.yaw)-dz*Math.sin(t.yaw),along=dx*Math.sin(t.yaw)+dz*Math.cos(t.yaw);
 const contact=Math.abs(side)<1.85&&Math.abs(along)<3.2;
 if(contact&&!t.touching){hit(s,Math.min(10,2+Math.abs(s.car.speed)*.45));s.car.speed*=-.25;}
 t.touching=contact;
}else if(!s.driving&&distance(t,s.player)<1.9){move(s.player,Math.cos(t.yaw)*2*dt*8,-Math.sin(t.yaw)*2*dt*8,.45);}}
s.metroTraffic.length=0;
const viewer=subject(s);
if(viewer.z<-100)for(const [id,c] of circuits.entries()){
 if(viewer.x<c.x-340||viewer.x>c.x+c.w+340||viewer.z<c.z-340||viewer.z>c.z+c.d+340)continue;
 const v=cityDriver(c,s.time);if(distance(viewer,v)>340)continue;
 s.metroTraffic.push({...v,id,speed:c.speed});
 if(s.driving&&distance(viewer,v)<2.3&&s.crashCooldown===0){hit(s,5);s.car.speed*=-.25;}
}
if(s.heat){const p=s.police,target=subject(s);p.retarget-=dt;if(p.retarget<=0){p.route=roadRoute(p,target).filter(v=>distance(v,p)>2);p.retarget=1;}const next=p.route[0];if(next){const d=distance(p,next);p.yaw=Math.atan2(next.x-p.x,next.z-p.z);const v=Math.min(13,d/dt);p.x+=Math.sin(p.yaw)*v*dt;p.z+=Math.cos(p.yaw)*v*dt;if(d<2)p.route.shift();}const dist=distance(p,target);if(dist<4&&s.driving){hit(s,5);s.car.speed*=.96;}s.escape=dist>25?Math.min(12,s.escape+dt):Math.max(0,s.escape-dt*1.5);if(s.escape>=12){s.heat=0;s.phase='return';notice(s,'Хвост потерян. Верни кейс Роме у входа в TWO ACES.',6);}}
}
export function objective(s){if(s.failed)return {title:'Нужна новая машина',detail:'Продолжи с последнего этапа'};if(!s.missionActive)return {title:'Город в твоём распоряжении',detail:'Гуляй, катайся или вернись к клубу за новой доставкой'};if(s.phase==='car')return {title:'Сядь в свой карт на вилле',detail:'Гараж справа от зала · кнопка «Действие»',target:s.car};if(s.phase==='club')return {title:'Доедь от виллы до TWO ACES',detail:s.car.z>98&&s.car.x<130?'Через ворота двора → прибрежная дорога → город':'Припаркуй свой карт, выйди и поговори с Ромой у входа',target:HOME};if(s.phase==='port')return {title:'Забери билеты в порту',detail:'Доедь до метки, выйди из машины и забери кейс',target:PICKUP};if(s.phase==='escape')return {title:'Оторвись от патруля',detail:'Держись дальше 25 м · '+Math.floor(s.escape)+' / 12 с',target:HOME};return {title:'Вернись в TWO ACES',detail:'Остановись у клуба и передай кейс Роме пешком',target:HOME};}
export function checkpoint(s){return {carrying:s.carrying,completed:s.completed,briefed:s.briefed};}
