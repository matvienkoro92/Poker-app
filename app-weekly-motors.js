// Shared by the profile and city. RPMs and exhaust voicing are sound-design
// choices, not measured dynamometer data. One pattern spans two crank turns.
(function(){
'use strict';
const rate=24000,tau=2*Math.PI;
const motors=[
 // Alternating banks on a flat-plane V8, followed by turbo spool and vent.
 {name:'McLaren P1 GT',rpm:980,red:8050,fire:[1,.62,.96,.58,1,.68,.94,.64],pipe:252,voice:940,start:.32,rise:.69,fall:2.55,turbo:.044,vent:.42,crackle:.15},
 {name:'New Holland T7',rpm:740,red:2180,fire:[1,.76,.9,.98,.79,.92],pipe:109,voice:475,start:.86,rise:1.28,fall:1.95,diesel:true,turbo:.024},
 // Uneven pulse groups in the Cobra's side pipes and the G63's side exhaust.
 {name:'Shelby Cobra',rpm:815,red:5960,fire:[1,.33,.41,.98,.39,1,.91,.35],pipe:139,voice:530,start:.61,rise:.83,fall:2.08,lope:.042,crackle:.43},
 {name:'Ferrari 250 GT California',rpm:870,red:6340,fire:[1,.58,.9,.61,.97,.56,1,.59,.9,.64,.99,.6],pipe:216,voice:684,start:.56,rise:1.04,fall:2.15},
 {name:'Ferrari 250 GTO',rpm:1140,red:7640,fire:[1,.79,.95,.81,1,.82,.97,.8,1,.77,.94,.81],pipe:360,voice:1250,start:.44,rise:.65,fall:2.75,crackle:.36},
 {name:'BMW M4',rpm:830,red:7340,fire:[1,.72,.92,.75,.98,.7],pipe:189,voice:796,start:.38,rise:.78,fall:2.65,turbo:.022,vent:.72,crackle:.34},
 {name:'Mercedes-AMG G63',rpm:690,red:5870,fire:[1,.51,.47,.97,.47,1,.89,.53],pipe:103,voice:378,start:.48,rise:.95,fall:2.22,lope:.017,turbo:.009,vent:.17,crackle:.19}
];
function idFor(model,id){
 return (!model||model==='kart')&&Number.isInteger(id)&&id>=0&&id<motors.length?id:-1;
}
// Damped exhaust resonators. Drive them with combustion pulses rather than
// scaling a single recording, so the pipe resonances stay fixed as RPM rises.
function resonator(hz,q){
 const w=tau*hz/rate,d=Math.exp(-w/(2*q)),a=2*d*Math.cos(w),b=d*d,k=w*w;
 let y=0,z=0;
 return x=>{const next=a*y-b*z+k*x;z=y;y=next;return y};
}
function* synthesize(ctx,id,mode){
 const m=motors[id],rev=mode==='rev',road=mode==='road',idle=mode==='idle';
 const duration=rev?3.2:road||idle?2:7;
 const buffer=ctx.createBuffer(1,Math.round(rate*duration),rate),out=buffer.getChannelData(0);
 const bass=resonator(m.pipe,1.65),bark=resonator(m.voice,1.45),intake=resonator(m.voice*1.82,1.2);
 const n=m.fire.length,rough=m.lope||(m.diesel? .027:.008),rise=m.rise;
 let phase=0,spool=0,whistle=0,air=0,breath=0,seed=4217+id,pressure=1,dc=0,energy=0,peak=0;
 let burst=0,nextPop=0,jitter=0,rumble=0;
 const rasp=resonator(m.voice*.66,1.3),thud=resonator(81,1.4);
 const grit=[.85,1.1,1.94,.74,1.18,1.3,1.22][id];
 const pops=[.17,.27,.54,.79];
 for(let i=0;i<out.length;i++){
  // Share the main thread with the first 3D paint on slower phones.
  if(i && !(i%16384))yield;
  const t=i/rate,x=t-m.start;
  seed=(Math.imul(seed,1664525)+1013904223)>>>0;
  const noise=seed/2147483648-1;
  air+=.29*(noise-air);
  breath+=.014*(air-breath);
  const crank=!rev&&!road&&!idle&&x<0;
  const lift=t-rise;
  let throttle=road? .42:idle?0:rev?(lift<0?Math.sin(1.57*t/rise)**2:Math.exp(-lift*m.fall)):
   x<0?0:(m.diesel? .48:.29)*(1-Math.exp(-x*20))*Math.exp(-x*2.7);
  if(rev){
   // A second throttle blip through the Cobra side pipes. The GTO
   // holds high revs briefly and the M4 vents as its throttle shuts.
   if(id===2)throttle=throttle*.82+.59*Math.exp(-32*(t-1.42)**2);
   if(id===4&&lift>0)throttle=Math.exp(-Math.max(0,lift-.23)*m.fall);
   if(id===5&&lift>0)throttle*=.78+.22*Math.exp(-lift*25);
  }
  const rpm=crank?220+48*Math.sin(40*t):m.rpm+(m.red-m.rpm)*throttle;
  const wobble=rough*(1-.82*throttle)*(Math.sin(17*t)+.64*Math.sin(29*t)+breath*8);
  const step=rpm*n/120/rate*(1+wobble+jitter);
  phase+=step;
  const cycle=phase%1;
  if(cycle<step){
   pressure=m.fire[Math.floor(phase)%n]*(1+noise*(.33-throttle*.16));
   jitter=noise*grit*(.046-.03*throttle);
  }
  const pulse=pressure*(1-cycle)**7;
  const angle=tau*phase;
  // Combustion, induction noise and a quieter half-order exhaust note.
  const gas=pulse*(1+air*.97)-.1+breath*.94;
  // A noise burst through the exhaust at each valve opening, plus
  // lower-frequency buffeting. Both follow cylinder pressure.
  const blow=air*(.095+throttle*.28+1.6*pulse)*grit;
  const exhaust=rasp(blow)+thud(blow)*1.6;
  rumble+=.06*(blow-rumble);
  const low=bass(gas),mid=bark(gas+air*(.042+.15*throttle));
  const high=intake((noise-air)*(.08+.27*throttle)+pulse);
  let sample=low*.89+mid*(.31+.27*throttle)+high*(.1+.18*throttle)+exhaust*1.45+rumble*1.2
    +Math.sin(angle)*.073+Math.sin(angle*.5)*(n===8? .092:.054);
  if(m.diesel)sample+=pulse*(noise*1.32+Math.sin(angle*12)*.88)+.18*Math.sin(angle*3);
  if(m.turbo){
   spool+=(throttle-spool)*(throttle>spool? .00036:.00014);
   whistle+=tau*(640+2100*spool)/rate;
   sample+=m.turbo*spool*Math.sin(whistle)+(m.vent||0)*air*Math.max(0,spool-throttle)*2.8;
  }
  if(crank){
   const click=Math.exp(-65*t);
   sample=sample*.42+air*(.1+click)+click*Math.sin(1160*t)+.21*Math.sin(angle*12)*(.6+.4*Math.sin(angle));
  }
  if(rev&&m.crackle){
   if(nextPop<pops.length&&lift>=pops[nextPop]+(id===2? .71:id===4? .23:0))burst=m.crackle*[1,.6,.81,.37][nextPop++];
   sample+=burst*(noise*1.35+Math.sin(t*760));
   burst*=.9986;
  }
  dc+=.004*(sample-dc);
  const level=crank? .39:.49+.43*throttle;
  const value=level*Math.tanh((sample-dc)*1.48);
  out[i]=value;energy+=value*value;peak=Math.max(peak,Math.abs(value));
 }
 // Equalize levels between cars while retaining headroom for the crossfade.
 const gain=Math.min(.91/peak,(rev? .206:.145)/Math.sqrt(energy/out.length));
 const loopStart=road||idle? .25:4.5;
 const fade=Math.round(rate*.18);
 if(!rev){
  const before=Math.round(loopStart*rate)-fade;
  for(let i=0;i<fade;i++){
   const j=out.length-fade+i,w=i/fade;
   out[j]=out[j]*(1-w)+out[before+i]*w;
  }
 }
 for(let i=0;i<out.length;i++)out[i]*=gain*Math.min(1,i/360,rev?(out.length-1-i)/1200:1);
 return buffer;
}
async function render(ctx,id,mode){
 const task=synthesize(ctx,id,mode);
 for(;;){
  const step=task.next();
  if(step.done)return step.value;
  await new Promise(resolve=>setTimeout(resolve,0));
 }
}
window.PokerWeeklyMotors={motors,idFor,render};
})();
