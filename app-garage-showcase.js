(function(){
'use strict';
const garage=()=>window.PokerGarage||window.PokerPortraitCatalog;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function allowed(){
 const auth=window.__pokerTelegramAuth;
 return garage()?garage().canAccessHall(auth):auth?.adminAccess===true||auth?.status==='verified';
}
let epoch=0,active=0;const cache=new Map(),queue=[],images=new Map(),characters=new Map();
function image(src){if(!images.has(src))images.set(src,new Promise((resolve,reject)=>{const im=new Image();im.onload=()=>resolve(im);im.onerror=()=>{images.delete(src);reject(Error('Не удалось загрузить изображение'));};im.src=src;}));return images.get(src);}
function drain(){while(active<4&&queue.length){const job=queue.shift();active++;Promise.resolve().then(()=>{if(job.epoch!==epoch||!allowed())throw Error('Доступ закрыт');return !job.id && window.pokerLoadOwnShowcase ? window.pokerLoadOwnShowcase() : window.pokerSocialRequest('player-hall',{action:'showcase',targetId:job.id||undefined});}).then(r=>job.resolve(r.showcase),job.reject).finally(()=>{active--;drain();});}}
function load(id){id=String(id||'');const hit=cache.get(id);if(hit&&Date.now()-hit.at<60000)return hit.promise;const promise=new Promise((resolve,reject)=>{queue.push({id,resolve,reject,epoch});drain();});cache.set(id,{at:Date.now(),promise});promise.catch(()=>{if(cache.get(id)?.promise===promise)cache.delete(id);});return promise;}
function transportName(d){const v=d.garage?.loadout?.villaKit?.vehicle;if(v!=null)return garage().levelVehicles?.find(x=>x.id===v)?.title||['Mystery','Тракторист','Боевой Касарь','Magic','Нокаут','Фаст-трек','Боевой Пятак','Royal','Rosso','Cobalt','Black Diamond','Ivory'][v];return d.selectedTransport==='bmw-e60'?'BMW M5 E60':d.selectedTransport==='mustang-gt500'?'Mustang Shelby GT500':d.selectedTransport==='bicycle'?'Велосипед':d.selectedTransport==='hoverboard'?'Летающий скейт':d.selectedTransport==='scooter'?'Самокат':'Машина';}
function transportDescription(d){const motor=garage().levelVehicles?.find(x=>x.id===d.garage?.loadout?.villaKit?.vehicle);if(motor)return motor.level+' уровень · '+motor.detail;return garage().adminTransport(d.selectedTransport)?(d.garage.importedCar?.paint&&d.garage.importedCar.paint!=='classic'?garage().item('paint',d.garage.importedCar.paint).title:'Заводская окраска'):d.selectedTransport==='bicycle'?'3D-велосипед · улучшения с 1-го по 12-й уровень':d.selectedTransport==='hoverboard'?'Skyboard · четыре подъёмных двигателя':d.selectedTransport==='scooter'?'3D-самокат · улучшения с 3-го по 12-й уровень':garage().item('paint',d.garage.loadout.paint).title;}
function badgeMarkup(look){return (look.badges||[]).map(id=>{const def=garage().badgeDefinitions.find(b=>b[0]===id);return def?'<span class="garage-showcase__badge" title="'+esc(def[1])+'"><canvas width="96" height="96" data-showcase-badge="'+esc(id)+'" role="img" aria-label="'+esc(def[1])+'"></canvas></span>':'';}).join('');}
function paintBadges(root){root.querySelectorAll('[data-showcase-badge]').forEach(c=>c.getContext('2d').drawImage(garage().badgeCanvas(c.dataset.showcaseBadge,root._showcase?.garage?.loadout),0,0,96,96));}
function vehicleLook(d,look){return garage().adminTransport(d?.selectedTransport)?{...garage().defaults,...d.garage.importedCar,roadLevel:look.roadLevel}:look;}
function prizeVehicle(look){
 const id=look.villaKit?.vehicle
 return Number.isInteger(id)&&id>=7&&id<17&&look.villaKit.paint!==id
}
function stockPodiumKart(d,look){
 const G=garage();
 if(d?.selectedTransport!=='kart'||look.villaKit?.vehicle!=null||!G?.defaults?.chassis)return false;
 // Compare the entire vehicle, including custom plates and decals. Clothing can differ.
 return Object.keys(G.defaults).every(k=>k==='target'||G.characterFields.includes(k)||
  JSON.stringify(look[k]??G.defaults[k])===JSON.stringify(G.defaults[k]));
}
function drawVehiclePreview(c,art){
 if(!c.isConnected)return;
 c.width=art.naturalWidth||art.width;c.height=art.naturalHeight||art.height;
 c.getContext('2d').drawImage(art,0,0);
 c.dataset.vehicleRenderer='preview';
 c.dataset.newsVehicle='ready';
 c.dispatchEvent(new Event('roster-vehicle-ready',{bubbles:true}));
}
function podiumPreview(d,look){
 if(stockPodiumKart(d,look))return './assets/player-hall/wardrobe/vehicles/kart-podium.webp';
 const id=look.villaKit?.vehicle;
 if(!Number.isInteger(id)||id<0||id>=7)return '';
 const style=look.villaKit.edition===id?12:look.villaKit.paint===id?10:0;
 const src=style?'fleet-'+id+'-'+style:'previews/'+id+'-0';
 return './villa-collections/'+src+'.webp';
}
async function carCanvas(c,look){
 const id=look.villaKit?.vehicle;
 const podium=c.closest('[data-day-rank],#clubPrizeRanking .prize-stage');
 const d=c.parentElement?._yearShowcase||c.closest('.garage-showcase,[data-hall-showcase]')?._showcase;
 const weekly=Number.isInteger(id)&&id>=0&&id<7;
 const preview=podium&&podiumPreview(d,look);
 if(preview){
  try{return drawVehiclePreview(c,await image(preview))}
  catch{} // Fall back to the full renderer if the thumbnail is unavailable.
 }
 if(prizeVehicle(look)||(weekly&&(podium||c.parentElement?._yearShowcase||c.closest('#profilePublicShowcase')))){
  await ensurePortraitRenderer();
  if(garage()?.prizeCar){
   const art=await garage().prizeCar(id,look.roadLevel,look.villaKit.edition===id||look.villaKit.royalCoupe===id,look.villaKit.paint===id);
   return drawVehiclePreview(c,art);
  }
 }
 if(!c.isConnected)return;
 if(!window.pokerPaintSavedGarageVehicle)await window.pokerEnsureScriptDomains?.(['news-vehicles']);
 if(!c.isConnected)return;
 if(!window.pokerPaintSavedGarageVehicle)throw Error('Просмотр машины недоступен');
 await window.pokerPaintSavedGarageVehicle(c,vehicleLook(d,look),{transport:d?.selectedTransport,bicycle:d?.garage?.bicycle?.loadout,scooter:d?.garage?.scooter?.loadout,trim:!!c.parentElement?._yearShowcase||!!c.closest('.garage-showcase--inline,[data-hall-showcase],#profilePublicShowcase')});
}
async function ensurePortraitRenderer(){
 if(!garage())await window.pokerEnsureScriptDomains(['portrait-renderer']);
}
window.pokerWeeklyPortrait=characterArt;
window.pokerYearVehicleName=transportName;
window.pokerYearPortrait=look=>characterArt(look,'year-cover');
window.pokerYearVehicle=function(canvas,showcase){
 canvas.parentElement._yearShowcase=showcase;
 return carCanvas(canvas,showcase.garage.loadout);
};
async function characterArt(look,detail=false){
 const ringDetail=detail===true;
 await ensurePortraitRenderer();
 const fields=garage().characterFields;
 const naturalOutfit=look.villaKit?.outfit!=null&&look.villaKit.platinum===look.villaKit.outfit;
 const key=(naturalOutfit?'original-colors-v1:':'')+(detail?'jewelry-detail-v7:'+detail+':':(look.villaKit?.outfit===4?'character-atelier-ko-v18:':'character-atelier-v17:'))+JSON.stringify([look.villaJewels,look.villaKit,look.outfitCups,look.honorGear,look.ownerNickname,look.giftKeys])+JSON.stringify(fields.map(k=>look[k]??garage().defaults[k]));if(characters.has(key)){const hit=characters.get(key);characters.delete(key);characters.set(key,hit);return hit;}
 const pending=(async()=>{
  const cached=await window.pokerGaragePreviewCache?.read(key);if(cached)return cached;
  const helmetReady=look.helmet==='none'?Promise.resolve():new Promise((resolve,reject)=>{const helmet=garage().loadHelmet(true,look.visor,true,look.helmet);if(helmet.naturalWidth)return resolve();if(helmet.complete)return reject(Error('Не удалось загрузить шлем'));helmet.addEventListener('load',resolve,{once:true});helmet.addEventListener('error',reject,{once:true});});
  const renderer=garage();
  const body=renderer.portraitBodyImage?.(look);
  const base=body ? null : image(renderer.characterBasePath);
  const [fallback]=await Promise.all([base,renderer.loadWardrobe(look),helmetReady]);
  const im=body?.naturalWidth ? body : fallback || await image(renderer.characterBasePath);
  const rendered=renderer.renderCharacter(im,look,detail?2:1,ringDetail),art=document.createElement('canvas');
  if(detail==='year-cover'){
   art.width=Math.min(1200,rendered.width);art.height=Math.round(art.width*rendered.height/rendered.width);
   art.getContext('2d').drawImage(rendered,0,0,art.width,art.height);
   return art;
  }
  if(detail){
   const center=ringDetail?rendered.ringCenter:detail==='seriesBand'?rendered.bandCenter:rendered.chainCenter;
   if(!center)throw Error('Украшение не отрисовано');
   const {x,y}=center;
   const size=Math.round(rendered.width*(ringDetail? .215:detail==='seriesBand'? .30:.44));
   art.width=art.height=size;
   art.getContext('2d').drawImage(rendered,Math.round(size*.5-x),Math.round(size*.51-y));
   return art;
  }
  // The workshop can reuse the original while it is resident. Never pin
  // a full-size canvas for every profile, chat or news portrait.
  if(typeof WeakRef==='function'&&rendered.width===1024&&rendered.height===1536&&
     (renderer===window.PokerGarage||window.innerWidth<=600&&navigator.maxTouchPoints)){
   characterArt.fullFrame={look:{...look},compact:renderer===window.PokerGarage?renderer.compactHallArt:true,ref:new WeakRef(rendered)};
  }
  art.width=600;art.height=Math.round(600*rendered.height/rendered.width);art.getContext('2d').drawImage(rendered,0,0,art.width,art.height);window.pokerGaragePreviewCache?.write(key,art);return art;
 })();characters.set(key,pending);const portraitLimit=window.matchMedia?.('(max-width: 760px), (pointer: coarse)')?.matches?8:24;while(characters.size>portraitLimit)characters.delete(characters.keys().next().value);pending.catch(()=>{if(characters.get(key)===pending)characters.delete(key);});return pending;
}
async function characterCanvas(c,look){const art=await characterArt(look);if(!c.isConnected)return;c.width=art.width;c.height=art.height;c.getContext('2d').drawImage(art,0,0);}

function restoreProfileActions(node){const actions=node.querySelector('.chat-user-modal__profile-actions');if(actions)node.insertAdjacentElement('beforebegin',actions);}
let profileVisit;
function profileEngineKey(model,id){
 const series=window.PokerWeeklyMotors?.idFor(model,id)??-1;
 return series>=0?'cup'+series:'motor';
}
const profileAudio={},profileAudioLoading={};
function loadProfileAudio(key,ctx){
 if(profileAudio[key])return Promise.resolve(profileAudio[key]);
 if(profileAudioLoading[key])return profileAudioLoading[key];
 if(key.startsWith('cup')){
  const id=Number(key.slice(3));
  const render=window.PokerWeeklyMotors.render;
  return profileAudioLoading[key]=Promise.all([render(ctx,id,'start'),render(ctx,id,'rev')])
   .then(([idle,rev])=>{
    profileAudio[key+'Rev']=rev;
    return profileAudio[key]=idle;
   }).finally(()=>{delete profileAudioLoading[key]});
 }
 const url=key==='v8'?'./assets/player-hall/profile-v8-pops.mp3?v=5':'./assets/player-hall/profile-motor.mp3';
 return profileAudioLoading[key]=fetch(url).then(r=>{
  if(!r.ok)throw Error('Vehicle audio unavailable');
  return r.arrayBuffer();
 }).then(raw=>ctx.decodeAudioData(raw)).then(b=>{
  if(key==='motor'){
   // Blend the tail into the idle sound immediately preceding the loop point.
   const samples=b.getChannelData(0),fade=Math.round(.32*b.sampleRate),start=Math.round(4.5*b.sampleRate);
   for(let i=0;i<fade;i++){
    const t=i/fade,j=samples.length-fade+i;
    samples[j]=samples[j]*Math.cos(t*Math.PI/2)+samples[start-fade+i]*Math.sin(t*Math.PI/2);
   }
  }
  profileAudio[key]=b;
  return b;
 }).finally(()=>{delete profileAudioLoading[key]});
}
function warmVehicleAudio(model,key='motor'){
 if(key!=='motor'){
  if(profileAudio[key])return;
  const decoder=new OfflineAudioContext(1,1,24000);
  loadProfileAudio(key,decoder).catch(()=>{});
  return;
 }
 const v8=['bmw-e60','mustang-gt500'].includes(model);
 if(!v8&&model!=='kart')return;
 if(profileAudio.motor&&(!v8||profileAudio.v8))return;
 // Decode silently while the garage renders, without starting an audio output.
 try{
  const decoder=new OfflineAudioContext(1,1,44100);
  loadProfileAudio('motor',decoder).catch(()=>{});
  if(v8)loadProfileAudio('v8',decoder).catch(()=>{});
 }catch{} // Older WebViews can decode with the playback context instead.
}
function profileUncovered(){
 return !document.hidden && !['appBootOverlay','pokerSectionLoadingOverlay'].some(id=>{
  const el=document.getElementById(id);
  if(!el||!el.getClientRects().length)return false;
  const css=getComputedStyle(el);
  return css.visibility!=='hidden'&&Number(css.opacity)>0;
 });
}
// Wait through the loader fade, then give the browser a frame to paint the profile.
function afterProfilePaint(anchor,callback){
 const view=anchor.closest('#profileView');
 let frame,timer;
 const inView=anchor.classList.contains('club-vehicle')&&window.IntersectionObserver
  ?new IntersectionObserver(([entry])=>{onScreen=entry.intersectionRatio>=.5;check()},{threshold:.5}):null;
 let onScreen=!inView;
 if(inView)inView.observe(anchor);
 function cancel(){
  cancelAnimationFrame(frame);
  clearTimeout(timer);
  observer.disconnect();
  inView?.disconnect();
  document.removeEventListener('visibilitychange',check);
 }
 function check(){
  cancelAnimationFrame(frame);
  clearTimeout(timer);
  if(!anchor.isConnected)return cancel();
  if(!view.classList.contains('view--active')||document.hidden||!anchor.getClientRects().length||!onScreen)return;
  if(!profileUncovered()){timer=setTimeout(check,50);return}
  frame=requestAnimationFrame(()=>frame=requestAnimationFrame(()=>{
   if(!anchor.isConnected||!view.classList.contains('view--active')||!anchor.getClientRects().length||!onScreen||!profileUncovered())return check();
   cancel();
   callback();
  }));
 }
 const observer=new MutationObserver(check);
 observer.observe(view,{attributes:true,attributeFilter:['class']});
 observer.observe(anchor.closest('#profilePublicShowcase'),{attributes:true,attributeFilter:['hidden','class'],childList:true});
 document.addEventListener('visibilitychange',check);
 check();
 return cancel;
}
// Lens centres in the trimmed profile render (% x, % y, radius in % width, angle).
// Formula Legend has no front lamps.
const profileLampLayout={
 classic:[[77,60,4],[92,57,1.9]],
 formula:[[87,63,3],[90,59,1.5]],
 aeroPrototype:[[87,63,3],[90,59,1.5]],
 'bmw-e60':[[74,55,6,9],[93,50,2]],
 'mustang-gt500':[[67,49,6,8]],
 0:[[70,64,5,14],[87,58,2,24]],
 1:[[73,46,3,55],[82,44,1.6,60]],
 2:[[69,44,4],[92,38,2.4]],
 3:[[71,49,4],[94,43,2]],
 4:[[70,56,4.7,35],[92,49,2.5,35]],
 5:[[71,53,6,7],[91,52,2.1]],
 6:[[71,52,4],[91,50,1.8]],
 7:[[75,44,6],[96,43,2.4]],
 '7p':[[74,52,3.8],[93,48,2.4]],
 8:[[79,53,3.8,45],[93,45,2,35]],
 9:[[85,55,5,23]],
 10:[[75,59,5,20],[93,54,2.8,30]],
 11:[[89,52,3]],
 12:[[75,17,3.6]],
 13:[[78,19,4]],
 14:[[83,36,4,30]],
 15:[[77,48,4,30]],
 16:[]
};
let lampSequence=0;
function mountProfileHeadlights(stage,look){
 const art=stage.querySelector('canvas');
 if(!art?.width||!art.height)return;
 const kit=look.villaKit||{};
 const key=stage.dataset.model!=='kart'?stage.dataset.model:kit.vehicle??look.chassis??'classic';
 const lamps=profileLampLayout[key===7&&kit.paint===7?'7p':key];
 if(!lamps?.length)return;
 // Match object-fit:contain / center bottom, including letterboxing on tall screens.
 const glow=document.createElementNS('http://www.w3.org/2000/svg','svg');
 glow.setAttribute('class','profile-headlights');
 glow.setAttribute('aria-hidden','true');
 glow.setAttribute('viewBox','0 0 '+art.width+' '+art.height);
 glow.setAttribute('preserveAspectRatio','xMidYMax meet');
 const id='profile-beam-'+(++lampSequence);
 glow.innerHTML='<defs><radialGradient id="'+id+'">'+
  '<stop stop-color="#fff"/><stop offset=".18" stop-color="#fffde7" stop-opacity=".96"/>'+
  '<stop offset=".43" stop-color="#ffe4ae" stop-opacity=".53"/><stop offset="1" stop-color="#ffd084" stop-opacity="0"/>'+
  '</radialGradient></defs>'+lamps.map(([x,y,r,angle=0])=>{
   const radius=art.width*r/100;
   return '<g transform="translate('+art.width*x/100+' '+art.height*y/100+') rotate('+angle+')" fill="url(#'+id+')">'+
    '<ellipse rx="'+radius*2.1+'" ry="'+radius*1.35+'" opacity=".43"/>'+
    '<ellipse rx="'+radius+'" ry="'+radius*.46+'"/></g>';
  }).join('');
 stage.append(glow);
}
function prepareProfileIgnition(stage,look={}){
 const view=stage.closest('#profileView');
 const motorized=car=>['kart','bmw-e60','mustang-gt500'].includes(car?.dataset.model);
 if(!view||!motorized(stage))return;
 stage.classList.add('ignition-wait');
 const rearLight=document.createElement('i');
 rearLight.className='profile-tail-reflection';
 stage.prepend(rearLight);
 mountProfileHeadlights(stage,look);
 const chip=view.querySelector('#profilePublicLevelText');
 if(!chip)return;
 if(profileVisit?.chip!==chip){
  profileVisit?.dispose();
  const off=document.createElement('button');
  off.type='button';
  off.className='profile-motor-off';
  off.textContent='⏻  Завести';
  off.hidden=true;
  view.querySelector('.profile-header-tools').append(off);
  let motorKey,ctx,buffer,source,gain,loading,tail,exhaust;
  let running=false,visible=false,revPending=false;
  const car=()=>view.querySelector('#profilePublicHero .club-vehicle');
  const usesV8=()=>['bmw-e60','mustang-gt500'].includes(car()?.dataset.model);
  function fadeExhaust(){
   if(!exhaust)return;
   const now=ctx.currentTime;
   exhaust.level.gain.setTargetAtTime(0,now,.009);
   exhaust.tone.stop(now+.05);
   exhaust=null;
  }
  function rev(){
   if(!source)return;
   const revBuffer=motorKey==='motor'?(usesV8()?profileAudio.v8:null):profileAudio[motorKey+'Rev'];
   revPending=false;
   fadeExhaust();
   const now=ctx.currentTime;
   if(revBuffer){
    const tone=ctx.createBufferSource(),level=ctx.createGain();
    tone.buffer=revBuffer;
    // Undo the fixed headroom used to mix in pops without ducking the rev.
    level.gain.value=motorKey==='motor' ? .78/.75 : .89;
    tone.connect(level).connect(ctx.destination);
    exhaust={tone,level};
    tone.onended=()=>{if(exhaust?.tone===tone)exhaust=null};
    // The sample includes its own idle. Crossfade back to the running engine.
    const volume=gain.gain,current=volume.value;
    volume.cancelScheduledValues(now);
    volume.setValueAtTime(current,now);
    volume.linearRampToValueAtTime(.08,now+.09);
    volume.setValueAtTime(.08,now+2.1);
    volume.linearRampToValueAtTime(.58,now+revBuffer.duration);
    tone.start(now);
    return;
   }
   for(const [param,peak,idle] of [[source.playbackRate,1.88,1],[gain.gain,.94,.58]]){
    const current=param.value;
    param.cancelScheduledValues(now);
    param.setValueAtTime(current,now);
    param.linearRampToValueAtTime(peak,now+.20);
    param.exponentialRampToValueAtTime(idle,now+.94);
   }
  }
  function stop(){
   revPending=false;
   fadeExhaust();
   if(!source)return;
   gain.gain.cancelScheduledValues(ctx.currentTime);
   gain.gain.setTargetAtTime(0,ctx.currentTime,.045);
   source.stop(ctx.currentTime+.22);
   source=null;
  }
  function cancelTail(){
   if(!tail)return;
   const now=ctx.currentTime;
   tail.gain.cancelScheduledValues(now);
   tail.gain.setTargetAtTime(0,now,.012);
   tail=null;
  }
  async function shutdown(){
   if(!ctx)return;
   try{
    await ctx.resume();
    if(!buffer)await loading;
    if(!visible||running||!buffer||ctx.state!=='running')return;
    const now=ctx.currentTime,engine=ctx.createBufferSource(),out=ctx.createGain();
    tail=out;
    // Slow the recorded idle down to the last few crankshaft turns.
    engine.buffer=buffer;
    engine.playbackRate.setValueAtTime(1,now);
    engine.playbackRate.exponentialRampToValueAtTime(.32,now+.88);
    out.gain.setValueAtTime(0,now);
    out.gain.linearRampToValueAtTime(.78,now+.06);
    out.gain.linearRampToValueAtTime(.56,now+.49);
    out.gain.exponentialRampToValueAtTime(.001,now+1.02);
    engine.connect(out).connect(ctx.destination);
    engine.start(now,5.2);
    engine.stop(now+1.04);
    engine.onended=()=>{if(tail===out)tail=null};
    for(const [delay,hz] of [[.52,94],[.68,70],[.87,190]]){
     const hit=ctx.createOscillator(),level=ctx.createGain(),at=now+delay;
     hit.type='triangle';
     hit.frequency.setValueAtTime(hz,at);
     hit.frequency.exponentialRampToValueAtTime(hz*.4,at+.08);
     level.gain.setValueAtTime(0,at);
     level.gain.linearRampToValueAtTime(.23,at+.005);
     level.gain.exponentialRampToValueAtTime(.001,at+.11);
     hit.connect(level).connect(out);
     hit.start(at);hit.stop(at+.12);
    }
   }catch{}
  }
  async function play(){
   if(!visible||!running)return;
   try{
    ctx??=new (window.AudioContext||window.webkitAudioContext)();
    if(ctx.state!=='running')ctx.resume().catch(()=>{});
    if(usesV8())loadProfileAudio('v8',ctx).catch(()=>{});
    if(source)return;
    if(!buffer){
     const request=loading=loadProfileAudio(motorKey,ctx);
     const decoded=await request;
     if(request!==loading)return;
     buffer=decoded;
    }
    if(!visible||!running||source)return;
    source=ctx.createBufferSource();
    source.buffer=buffer;
    source.loop=true;
    source.loopStart=4.5;
    source.loopEnd=buffer.duration;
    gain=ctx.createGain();
    gain.gain.value=.58;
    source.connect(gain).connect(ctx.destination);
    source.start();
    if(revPending)rev();
   }catch{loading=null;source=null;revPending=false}
  }
  let paintedCar,cancelPaint;
  function sync(){
   const current=car();
   const available=motorized(current);
   const key=current?.dataset.engine||'motor';
   if(key!==motorKey){
    stop();cancelTail();
    motorKey=key;
    buffer=loading=null;
   }
   const shown=available&&view.classList.contains('view--active')&&!document.hidden&&!!current.getClientRects().length;
   if(!shown||current!==paintedCar||!profileUncovered()){
    cancelPaint?.();
    paintedCar=null;
    if(shown)cancelPaint=afterProfilePaint(current,()=>{paintedCar=current;sync()});
   }
   visible=shown&&paintedCar===current;
   if(!shown)running=false;
   off.classList.toggle('is-ready',available&&!running);
   off.hidden=!available;
   off.textContent=running?'⏻  Заглушить':'⏻  Завести';
   if(!visible||running)cancelTail();
   if(available)current.classList.toggle('ignition-wait',!visible||!running);
   const ready=chip.closest('[data-level-state="ready"]');
   if(available&&ready){
    chip.setAttribute('aria-label','Уровень '+chip.textContent.trim()+(running?' · Крутить фишку':' · Завести машину'));
   }else if(ready){
    chip.removeAttribute('aria-label');
   }
   if(!shown||!running)stop();
   else if(visible)play();
   else if(source)stop();
  }
  function start(){
   if(!chip.matches('[role="button"]'))return;
   revPending=true;
   running=true;sync();
   if(revPending)rev();
  }
  off.onclick=e=>{
   e.stopPropagation();
   running=!running;
   sync();
   if(!running)shutdown();
  };
  chip.addEventListener('click',start);
  const unlock=()=>{if(ctx?.state!=='running')play()};
  const observer=new MutationObserver(sync);
  observer.observe(view,{attributes:true,attributeFilter:['class']});
  observer.observe(stage.parentElement,{childList:true});
  observer.observe(chip.parentElement,{attributes:true,attributeFilter:['data-level-state']});
  observer.observe(chip,{childList:true,subtree:true});
  observer.observe(stage.closest('#profilePublicShowcase'),{attributes:true,attributeFilter:['hidden']});
  document.addEventListener('visibilitychange',sync);
  document.addEventListener('click',unlock);
  profileVisit={chip,sync,dispose(){
   cancelPaint?.();visible=false;cancelTail();stop();ctx?.close().catch(()=>{});
   observer.disconnect();off.remove();
   chip.removeEventListener('click',start);
   document.removeEventListener('click',unlock);
   document.removeEventListener('visibilitychange',sync);
  }};
 }
 profileVisit.sync();
}

function profileJewelry(holder,look){
 holder.querySelectorAll('.profile-glint').forEach(el=>el.remove());
 for(const key of ['necklace','watch','bracelet','ring']){
  if(!look[key]||look[key]==='none')continue;
  const star=document.createElement('i');
  star.className='profile-glint profile-glint--'+key;
  star.setAttribute('aria-hidden','true');
  holder.append(star);
 }
}

function profileVehicleKey(d){
 const kit=d.garage.loadout.villaKit||{};
 if(kit.vehicle==null)return d.selectedTransport;
 const style=['paint','edition','royalCoupe'].find(k=>kit[k]===kit.vehicle)||'vehicle';
 return kit.vehicle+':'+style;
}
function profileCarousel(d){
 const selected=profileVehicleKey(d),models=new Map();
 for(const choice of d.profileVehicles||[]){
  const id=choice.vehicle;
  if(id==null){
   if(['bicycle','scooter','kart'].includes(choice.key))models.set(choice.key,choice);
  }else if((id>=0&&id<7)||garage().levelVehicles?.some(v=>v.id===id)){
   // Keep the equipped finish in the single slot for this model.
   if(choice.style==='vehicle'||choice.key===selected){
    if(models.get(id)?.key!==selected)models.set(id,choice);
   }
  }
 }
 const profileVehicles=[...models.values()];
 if(profileVehicles.some(o=>o.key===selected))return {...d,profileVehicles};
 if(!d.profileVehicles&&d.selectedTransport!=='hoverboard')return d;
 const fallback=models.get('kart')||models.get('bicycle')||{transport:'bicycle'};
 const villaKit={...d.garage.loadout.villaKit};
 for(const slot of ['vehicle','paint','edition','royalCoupe'])delete villaKit[slot];
 return {...d,profileVehicles,selectedTransport:fallback.transport,vehicleSource:fallback.source,
  garage:{...d.garage,loadout:{...d.garage.loadout,villaKit}}};
}
function profileVehicleControls(node,holder,d){
 const section=holder.closest('#profilePublicShowcase')?.querySelector('#profilePublicStatusSection');
 if(!section)return;
 section.querySelector('.profile-car-picker')?.remove();
 const options=d.profileVehicles;
 if(!d.self||!options?.length||options.length<2)return;
 const kit=d.garage.loadout.villaKit||{};
 let saved=profileVehicleKey(d);
 let index=options.findIndex(o=>o.key===saved),version=d.version,timer,busy=false;
 const controls=document.createElement('div'),stamp=epoch;
 controls.className='profile-car-picker';
 controls.innerHTML=['Предыдущий транспорт','Следующий транспорт'].map((label,i)=>
  '<button type="button" aria-label="'+label+'" data-step="'+(i?1:-1)+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+(i?'M9 5l7 7-7 7':'M15 5l-7 7 7 7')+'"/></svg></button>'
 ).join('')+'<span role="status" aria-live="polite"></span>';
 section.append(controls);
 const status=controls.lastElementChild;
 function show(choice){
  const next={...kit};
  for(const key of ['vehicle','paint','edition','royalCoupe'])delete next[key];
  if(choice.vehicle!=null){next.vehicle=choice.vehicle;next[choice.style]=choice.vehicle;}
  const preview={...d,version,vehicleSource:choice.source,selectedTransport:choice.transport,garage:{...d.garage,
   importedCar:d.importedCars?.[choice.transport],loadout:{...d.garage.loadout,villaKit:next}}};
  node._showcase=preview;
  paintProfileCar(node,holder,preview);
 }
 async function save(){
  if(busy||stamp!==epoch)return;
  const choice=options[index];
  if(!choice||choice.key===saved){status.textContent='';return;}
  busy=true;
  status.textContent='Сохраняем…';
  try{
   const {hall}=await window.pokerSocialRequest('player-hall',{action:'save',profileVehicle:choice.key,version});
   if(stamp!==epoch)return;
   version=hall.version;saved=choice.key;
   if(options[index]!==choice)return;
   node._showcase.version=version;
   status.textContent='';
   window.pokerClubActivity?.('vehicle','manual');
   window.dispatchEvent(new CustomEvent('poker-garage-saved',{detail:{profilePicker:node,selectedTransport:hall.selectedTransport,loadout:hall.garage.loadout}}));
  }catch(error){
   if(stamp!==epoch||options[index]!==choice)return;
   status.innerHTML='<button type="button">Не сохранено · Повторить</button>';
   status.firstChild.onclick=async()=>{
    status.textContent='Обновляем…';
    try{
     const fresh=await window.pokerSocialRequest('player-hall',{action:'showcase'});
     if(stamp!==epoch||options[index]!==choice)return;
     version=fresh.showcase.version;
     await save();
    }catch{status.textContent='Нет связи. Выберите ещё раз';}
   };
  }finally{
   busy=false;
   if(stamp===epoch&&options[index]!==choice){clearTimeout(timer);timer=setTimeout(save,250);}
  }
 }
 controls.querySelectorAll('[data-step]').forEach(button=>button.onclick=()=>{
  index=(index+Number(button.dataset.step)+options.length)%options.length;
  clearTimeout(timer);
  status.textContent='';
  show(options[index]);
  timer=setTimeout(save,400);
 });
}
function paintProfileCar(node,holder,d){
  const look=d.garage.loadout;
  const car=node.querySelector('[data-showcase-detail="car"]');
  const wardrobe=node.querySelector('[data-showcase-detail="character"]');
  car.innerHTML='<strong>Гараж ›</strong><small>'+esc(transportName(d))+'</small><canvas aria-hidden="true"></canvas>';
  wardrobe.innerHTML='<strong>Гардероб ›</strong>';
  const model=d.selectedTransport||'kart';
  const engineKey=profileEngineKey(model,look.villaKit?.vehicle);
  const preview=car.querySelector('canvas'),scene=holder.parentElement;
  // Weekly prizes have an exact transparent render for every finish.
  // Keep the 3D workshop for vehicles with player-specific tuning.
  const id=look.villaKit?.vehicle;
  const weekly=Number.isInteger(id)&&id>=0&&id<7;
  const current=()=>preview.isConnected&&node._showcase===d;
  const vehicleKey=profileVehicleKey(d);
  let previous=scene.querySelector(':scope > .club-vehicle');
  if(previous&&previous.dataset.vehicleKey!==vehicleKey){previous.remove();previous=null;}
  scene.querySelector(':scope > .profile-vehicle-loading')?.remove();
  const loading=document.createElement('span');
  loading.className='profile-vehicle-loading';
  loading.setAttribute('role','status');
  loading.style.cssText='position:absolute;z-index:4;right:9%;top:48%;color:#ffe6ab;font:600 13px system-ui;pointer-events:none';
  loading.textContent='Загружаем транспорт…';
  scene.append(loading);
  let timer,finished=false;
  const finish=()=>{
   if(!current()||finished)return;
   finished=true;
   clearTimeout(timer);
   previous?.remove();
   scene.querySelector(':scope > .profile-vehicle-fallback')?.remove();
   const vehicle=document.createElement('canvas');
   const stage=document.createElement('div');
   stage.className='club-vehicle';
   stage.dataset.model=model;
   stage.dataset.vehicleKey=vehicleKey;
   if(model==='bicycle'||[12,13,14].includes(id))stage.classList.add('compact-vehicle');
   if(d.vehicleSource)stage.dataset.source=d.vehicleSource;
   stage.dataset.engine=engineKey;
   stage.setAttribute('aria-hidden','true');
   stage.append(vehicle);
   vehicle.width=preview.width;vehicle.height=preview.height;
   vehicle.getContext('2d').drawImage(preview,0,0);
   loading.remove();
   scene.prepend(stage);
   prepareProfileIgnition(stage,look);
  };
  const failed=()=>{
   if(!current()||finished||loading.querySelector('button'))return;
   clearTimeout(timer);
   const retry=document.createElement('button');
   retry.type='button';
   retry.style.cssText='pointer-events:auto;background:#18150def;color:#ffd47c;border:1px solid #d5ab60;border-radius:14px;padding:8px';
   retry.textContent='Транспорт · Повторить';
   retry.onclick=()=>{if(current())paintProfileCar(node,holder,d)};
   loading.replaceChildren(retry);
   // Never substitute another player's car or a different model.
   if(!previous){
    const src=weekly?'./villa-collections/previews/'+id+'-0.webp':
     id==null&&['bicycle','scooter','hoverboard','bmw-e60','mustang-gt500','kart'].includes(model)?
      './assets/player-hall/wardrobe/vehicles/'+(model==='kart'?'kart-classic-v1':model)+'.webp':'';
    if(src){
     const fallback=new Image();
     fallback.alt='Базовый вид транспорта';
     fallback.style.cssText='position:absolute;right:2%;top:24%;width:55%;height:34%;object-fit:contain;pointer-events:none';
     fallback.onload=()=>{if(current()&&!finished)loading.before(fallback)};
     fallback.className='profile-vehicle-fallback';
     fallback.src=src;
    }
   }
  };
  scene.querySelector(':scope > .profile-vehicle-fallback')?.remove();
  preview.addEventListener('roster-vehicle-ready',finish,{once:true});
  preview.addEventListener('roster-vehicle-error',failed,{once:true});
  node._cancelVehiclePaint?.();
  timer=setTimeout(failed,12000);
  node._cancelVehiclePaint=()=>clearTimeout(timer);
  carCanvas(preview,look).catch(failed);
  try{warmVehicleAudio(model,engineKey)}
  catch{console.warn('Звук коллекции недоступен')}

}
function compactProfile(node,d){
 restoreProfileActions(node);
 const levelRewards=node.parentElement?.querySelector("#profileLevelRewards");
 if(levelRewards)node.insertAdjacentElement("beforebegin",levelRewards);
 const look=d.garage.loadout;node._showcase=d;node.classList.add('garage-showcase--compact');
 node.innerHTML='<div class="garage-showcase__collection"><button type="button" data-showcase-detail="car"><strong>'+esc(transportName(d))+'</strong><small>'+esc(transportDescription(d))+'</small><b>Открыть гараж ↗</b></button><button type="button" data-showcase-detail="character"><strong>Одежда</strong><small>'+esc(garage().activeOutfit(look)?.title||garage().item('suit',look.suit).title)+'</small><b>Открыть гардероб ↗</b></button></div><p class="garage-showcase__status" role="status"></p>';
 const actions=node.closest('#chatUserModal')?.querySelector('.chat-user-modal__profile-actions');if(actions){node.querySelector('.garage-showcase__collection').append(actions);node.classList.add('garage-showcase--with-actions');}
 const holder=node.parentElement.querySelector('#profilePublicRatingArt, #chatUserModalRatingArt');if(!holder)return;
 holder.querySelector('.weekly-frame')?.remove()
 const src=garage().weeklyFrame?.(look.villaKit?.frame)
 if(src){
  const img=new Image()
  img.src=src;img.alt='';img.className='weekly-frame'
  img.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2;object-fit:fill'
  holder.append(img)
 }
 const accent=['#be78fa' ,'#59ce8d','#579eff','#2adbc9','#ff5860','#ff8734','#ffcb47','#efd9ac'][look.villaKit?.frame];
 holder.style.boxShadow=accent&&!src?'inset 0 0 0 3px '+accent+',inset 0 0 24px '+accent+'55':'';
 let canvas=holder.querySelector('.garage-profile-character');if(!canvas){canvas=document.createElement('canvas');canvas.className='garage-profile-character';canvas.setAttribute('role','img');canvas.setAttribute('aria-label','Персонаж игрока в выбранной одежде');holder.append(canvas);}
 if(holder.id==='profilePublicRatingArt'){
  d=profileCarousel(d);
  node._showcase=d;
  profileJewelry(holder,look);
  profileVehicleControls(node,holder,d);
  paintProfileCar(node,holder,d);
 }
 const nameRow=node.parentElement.querySelector('#profilePublicHero .profile-public-showcase__hero-name')
 nameRow?.querySelector('.profile-month-award')?.remove()
 if(d.monthSignets>0||d.absolute||d.grandSlam){
  const honors=document.createElement('div')
  honors.style.cssText='display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:8px;padding:5px;color:#edce8f;font:600 13px system-ui'
  if(d.monthSignets>0){
   const ring=new Image(33,33);ring.src='./assets/play-card/month-champion-ring.webp';ring.alt='Перстень';ring.style.objectFit='contain'
   const award=document.createElement('span')
   award.append(ring,'Игрок месяца × '+Number(d.monthSignets))
   if(nameRow){award.className='profile-month-award';nameRow.append(award)}
   else {award.style.cssText='display:flex;align-items:center;gap:8px';honors.append(award)}
  }
  if(d.grandSlam){const tag=document.createElement('span');tag.textContent='Обладатель Гранд-слэма';honors.append(tag)}
  if(d.absolute){const tag=document.createElement('span');tag.textContent='♛ Абсолютный чемпион · 8/8';honors.append(tag)}
  if(honors.childElementCount)node.querySelector('.garage-showcase__collection').after(honors)
 }
 const stamp=epoch;characterCanvas(canvas,look).then(()=>{if(stamp===epoch&&canvas.isConnected)holder.classList.add('garage-profile-character-ready');}).catch(()=>{});
}

function profileRender(node,d,tab){if(node.parentElement?.id==='profilePublicShowcase'||node.closest('#chatUserModal')){compactProfile(node,d);return;}node._viewer?.dispose();node._viewer=null;const look=d.garage.loadout,car=tab==='car';node._showcase=d;node.innerHTML='<header class="garage-showcase__header"><span><small>ЛИЧНАЯ КОЛЛЕКЦИЯ</small><strong>'+esc(d.self?'Ваш образ':d.nick||d.name||'Образ игрока')+'</strong></span><span class="garage-showcase__edition">TWO ACES</span></header><div class="garage-showcase__tabs" role="tablist" aria-label="Витрина игрока">'+[['character','Персонаж'],['car',transportName(d)]].map(([id,title])=>'<button type="button" role="tab" data-showcase-tab="'+id+'" aria-selected="'+(tab===id)+'">'+title+'</button>').join('')+'</div><div class="garage-showcase__stage '+(!car?'garage-showcase__stage--character':'')+'"><span class="garage-showcase__floor" aria-hidden="true"></span><canvas class="garage-showcase__art" role="img" aria-label="'+(car?transportName(d):'Персонаж')+' '+esc(d.nick||d.name||'игрока')+'"></canvas></div><div class="garage-showcase__details"><strong>'+esc(car?transportDescription(d):garage().activeOutfit(look)?.title||garage().item('suit',look.suit).title)+'</strong><span>'+esc(car?(garage().adminTransport(d.selectedTransport)||d.selectedTransport==='bicycle'||d.selectedTransport==='scooter'?transportName(d):'TWO ACES · '+look.number+' · '+look.region):(garage().activeOutfit(look)?'✦ '+garage().activeOutfit(look).bonus:garage().item('shoes',look.shoes).title))+'</span></div>'+(car&&(!d.selectedTransport||d.selectedTransport==='kart')?'<div class="garage-showcase__badges">'+badgeMarkup(look)+'</div>':'')+(allowed()?'<button type="button" class="garage-showcase__open" data-showcase-focus="'+(car?(d.selectedTransport==='bicycle'||d.selectedTransport==='scooter'?'':'kart'):'suit')+'" data-showcase-open="'+esc(d.accountId)+'"'+(!d.self?' data-showcase-hall':'')+'> '+(d.self?(car?'Выбрать транспорт':'Изменить одежду'):'В зал игрока')+' <span aria-hidden="true">↗</span></button>':'')+'<p class="garage-showcase__status" role="status"></p>';
paintBadges(node);if(car&&!prizeVehicle(look)&&(!d.selectedTransport||(garage().adminTransport(d.selectedTransport)||['kart','bicycle','scooter','hoverboard'].includes(d.selectedTransport)))&&node.closest('.garage-showcase-dialog')){const stage=node.querySelector('.garage-showcase__stage');stage.innerHTML='<div class="garage-showcase__interactive" tabindex="0" aria-label="Потяните, чтобы повернуть машину"></div>';const host=stage.firstElementChild;window.pokerLoadGarageViewer().then(()=>window.pokerPrepareGarageVehicle?.({...vehicleLook(d,look),transport:d.selectedTransport,bicycle:d.garage.bicycle?.loadout,scooter:d.garage.scooter?.loadout})).then(()=>{if(host.isConnected)node._viewer=window.pokerCreateGarage3D(host,{...vehicleLook(d,look),transport:d.selectedTransport,bicycle:d.garage.bicycle?.loadout,scooter:d.garage.scooter?.loadout},host.closest(".roster-garage") ? {yaw:.81,pitch:.055,manual:true,roster:true,neon:.06} : {yaw:.9,pitch:.3,manual:true});}).catch(()=>{if(host.isConnected)stage.textContent='Не удалось загрузить машину';});return;}(car?carCanvas:characterCanvas)(node.querySelector('.garage-showcase__art'),look).catch(()=>{if(node.isConnected)node.querySelector('[role="status"]').textContent='Не удалось показать образ. Откройте гараж.';});}
window.pokerMountGarageShowcase=function(root,targetId){if(!root||!garage())return;let node=root.querySelector('.garage-showcase--profile');if(!allowed()){node?.remove();root.querySelector('.profile-month-award')?.remove();root.querySelector('.club-vehicle')?.remove();return;}const holder=root.querySelector('#profilePublicRatingArt, #chatUserModalRatingArt');if(holder){holder.classList.add('garage-profile-character-pending');}const key=String(targetId||'');if(node&&node.dataset.target===key&&Date.now()-Number(node.dataset.requestAt)<60000)return;if(!node){node=document.createElement('section');node.className='garage-showcase garage-showcase--profile';node.setAttribute('data-chat-user-profile-panel','main');const hero=root.querySelector('#profileActivity')||root.querySelector('.chat-user-modal__profile-actions')||root.querySelector('.chat-user-modal__hero');if(hero)hero.insertAdjacentElement('afterend',node);else root.appendChild(node);}const refreshing=!!(node._showcase&&node.dataset.target===key&&root.id==='profilePublicShowcase');if(holder&&!refreshing){holder.parentElement.querySelector(".club-vehicle")?.remove();holder.classList.remove('garage-profile-character-ready');holder.querySelector('.garage-profile-character')?.remove();}node.dataset.target=key;node.dataset.requestAt=String(Date.now());node.hidden=false;restoreProfileActions(node);if(!refreshing)node.innerHTML='<p class="garage-showcase__loading" role="status">Собираем образ игрока…</p>';const stamp=epoch;load(key).then(d=>{if(stamp!==epoch||!allowed()||!node.isConnected||node.dataset.target!==key)return;profileRender(node,d,'character');}).catch(()=>{if(node.dataset.target===key){if(refreshing)node.dataset.requestAt='0';else node.remove();}});};
window.pokerGarageNewsShowcaseHtml=function(row,id,options){if(!allowed())return '';const featured=!!options?.featured,inline=!!options?.inline;if((!id&&!options?.nick)||row?._eventKind==='self-bet-result'||!(inline||featured||row?.type==='achievement'||Number(row?.tournamentPlace)===1||Number(row?.prizeAmount)>=50000))return '';return '<span class="garage-showcase garage-showcase--news'+(featured?' garage-showcase--day-hero':'')+(inline?' garage-showcase--inline':'')+'" data-showcase-news="'+esc(id||'')+'"'+(options?.nick?' data-showcase-nick="'+esc(options.nick)+'"':'')+' hidden></span>';};
let observer;
window.pokerHydrateGarageNews=function(root){if(!root||!allowed()||!root.querySelector('[data-showcase-news]'))return;
 const nodes=[...root.querySelectorAll('[data-showcase-news]')],chosen=new Map();for(const node of nodes){if(node.classList.contains('garage-showcase--inline'))continue;const old=chosen.get(node.dataset.showcaseNews);if(!old||node.classList.contains('garage-showcase--day-hero'))chosen.set(node.dataset.showcaseNews,node);}
 if(!observer)observer=new IntersectionObserver(entries=>{
  for(const entry of entries){
   if(!entry.isIntersecting)continue;
   observer.unobserve(entry.target);
   hydrateNews(entry.target);
  }
 },{rootMargin:'480px 0px'});
 for(const node of nodes){if(!node.classList.contains('garage-showcase--inline')&&chosen.get(node.dataset.showcaseNews)!==node){node.dataset.showcaseSuppressed='1';node.hidden=true;observer.unobserve(node);continue;}delete node.dataset.showcaseSuppressed;if(node.dataset.observed)continue;node.dataset.observed='1';node.hidden=false;observer.observe(node);}};
function unavailableNewsPortrait(node) {
 node.removeAttribute('aria-busy');
 node.hidden=true;
 loadNewsAvatar(node);
}
function loadNewsAvatar(node){
 const avatar=node.parentElement?.querySelector('[data-profile-avatar]');
 if(avatar && !avatar.hasAttribute('src')){
  avatar.onload=()=>avatar.classList.add('is-loaded');
  avatar.src=avatar.dataset.profileAvatar;
 }
}
function retryNewsPortrait(node,stamp){
 if(stamp!==epoch || !node.isConnected)return;
 if(!node.classList.contains('garage-showcase--inline') || node.dataset.portraitRetried){
  unavailableNewsPortrait(node);
  return;
 }
 node.dataset.portraitRetried='1';
 setTimeout(()=>{if(node.isConnected && stamp===epoch && allowed())hydrateNews(node);},1200);
}
// A player can appear in several results before the public level list arrives.
const newsIdentities=new Map();
function newsIdentity(nick){
 const hit=newsIdentities.get(nick);
 if(hit && Date.now()-hit.at<60000)return hit.promise;
 const base=typeof getApiBase==='function'?getApiBase():'';
 const auth=typeof pokerApiAuthQuery==='function'?pokerApiAuthQuery('?'):'?';
 const url=base+'/api/users'+(auth||'?')+((auth||'?').length>1?'&':'')+'ratingNick='+encodeURIComponent(nick);
 const request=typeof pokerFetchWithTimeout==='function'?pokerFetchWithTimeout(url,{},6000):fetch(url);
 const promise=request.then(async response=>{
  if(response.status===404)return '';
  if(!response.ok)throw Error('Ошибка загрузки профиля');
  const player=await response.json();
  return player.ok?String(player.userId||player.chatUserId||player.dtId||player.id||''):'';
 });
 newsIdentities.set(nick,{promise,at:Date.now()});
 if(newsIdentities.size>200)newsIdentities.delete(newsIdentities.keys().next().value);
 promise.catch(()=>{if(newsIdentities.get(nick)?.promise===promise)newsIdentities.delete(nick);});
 return promise;
}
// Reuse the same identity, showcase, vehicle and character promises as the visible cards.
window.pokerWarmPrizeLeaders=function(nicks){
 if(!allowed())return;
 const stamp=epoch;
 for(const nick of nicks.slice(0,3)){
  newsIdentity(nick).then(async id=>{
   if(!id||stamp!==epoch||!allowed())return;
   const [d]=await Promise.all([load(id),ensurePortraitRenderer()]);
   if(!d?.garage?.loadout||stamp!==epoch||!allowed())return;
   const look=d.garage.loadout;
   const src=podiumPreview(d,look);
   if(src)image(src).catch(()=>{});
   await characterArt(look);
  }).catch(()=>{}); // The visible card handles failures and retries.
 }
};
async function hydrateNews(node){
 const stamp=epoch;
 const current=()=>stamp===epoch&&node.isConnected&&allowed()&&!node.dataset.showcaseSuppressed;
 if(!current())return;
 node.setAttribute('aria-busy','true');
 try{
  if(node.closest('[data-day-rank]'))loadNewsAvatar(node);
  // Resolve the identity and load the drawing code concurrently.
  const identity=node.dataset.showcaseNews || (node.dataset.showcaseNick?newsIdentity(node.dataset.showcaseNick):'');
  const profile=Promise.resolve(identity).then(id=>{
   if(!current()||!id)return null;
   node.dataset.showcaseNews=id;
   return load(id);
  });
  const [d]=await Promise.all([profile,ensurePortraitRenderer()]);
  if(!current())return;
  if(!d||(!d.customized&&!node.classList.contains('garage-showcase--inline'))){
   unavailableNewsPortrait(node);return;
  }
  node._showcase=d;
  node.innerHTML='<button type="button" class="garage-showcase__news-open" data-showcase-view="'+esc(d.accountId)+'" aria-label="Рассмотреть образ '+esc(d.nick||d.name||'игрока')+'"><span class="garage-showcase__news-stage"><canvas class="garage-showcase__news-art" role="img" aria-label="'+esc(transportName(d))+' '+esc(d.nick||d.name||'игрока')+'"></canvas><canvas class="garage-showcase__news-character" role="img" aria-label="Персонаж '+esc(d.nick||d.name||'игрока')+'"></canvas></span><span class="garage-showcase__news-copy"><small>'+ (node.classList.contains('garage-showcase--day-hero')?'СОБРАНО ИГРОКОМ':'СОБРАНО ИГРОКОМ') +'</small><strong>'+esc(transportName(d))+' и экипировка</strong><span class="garage-showcase__badges">'+badgeMarkup(d.garage.loadout)+'</span><b>Рассмотреть <span aria-hidden="true">↗</span></b></span></button>';paintBadges(node);const media=await Promise.allSettled([
 characterCanvas(node.querySelector('.garage-showcase__news-character'),d.garage.loadout).then(()=>{
  if(current()){node.classList.add('garage-showcase--character-ready');node.removeAttribute('aria-busy');}
 }),
 paintNewsVehicle(node,d.garage.loadout,current)
]);if(stamp!==epoch||!node.isConnected)return;
 const hasCharacter=media[0].status==='fulfilled';
 if(!hasCharacter&&(node.parentElement?.classList.contains('home-friend-news-modal__icon--showcase')||media[1].status==='rejected'))retryNewsPortrait(node,stamp);}catch(_){retryNewsPortrait(node,stamp);}}
async function paintNewsVehicle(node,look,current){
 const canvas=node.querySelector('.garage-showcase__news-art');
 const failed=()=>canvas.dataset.newsVehicle='failed';
 const retry=()=>setTimeout(()=>{
  if(!current()||!canvas.isConnected)return;
  canvas.addEventListener('news-vehicle-error',failed,{once:true});
  carCanvas(canvas,look).catch(failed);
 },1200);
 canvas.addEventListener('news-vehicle-error',retry,{once:true});
 try{await carCanvas(canvas,look);}catch(error){
  canvas.removeEventListener('news-vehicle-error',retry);
  retry();
  throw error;
 }
}
// Passive player media: the enclosing leaderboard row remains the profile button.
window.pokerGarageHallMediaHtml=function(id,options={}){if(!allowed()||!id)return '';return '<span class="hall-fish-level-row__media hall-fish-level-row__media--garage" data-hall-showcase="'+esc(id)+'"><span class="hall-garage-stage">'+(options.characterOnly?'':'<canvas class="hall-garage-car" aria-label="Машина игрока" role="img"></canvas>')+'<canvas class="hall-garage-character" aria-label="Персонаж игрока" role="img"></canvas></span></span>';};
let hallObserver;
window.pokerHydrateGarageHall=function(root){if(!root||!allowed())return;
 if(!hallObserver)hallObserver=new IntersectionObserver(entries=>{for(const entry of entries){if(!entry.isIntersecting)continue;hallObserver.unobserve(entry.target);const node=entry.target,stamp=epoch;load(node.dataset.hallShowcase).then(d=>{if(stamp!==epoch||!allowed()||!node.isConnected)return;const look=d.garage.loadout;node._showcase=d;const car=node.querySelector('.hall-garage-car');return Promise.all([...(car?[carCanvas(car,look)]:[]),characterCanvas(node.querySelector('.hall-garage-character'),look)]);}).catch(()=>{if(node.isConnected){node.dataset.hallObserved='';node.setAttribute('aria-label','Образ временно недоступен');}});}},{rootMargin:'600px'});
 root.querySelectorAll('[data-hall-showcase]').forEach(node=>{if(node.dataset.hallObserved)return;node.dataset.hallObserved='1';hallObserver.observe(node);});
};
const ratingIdentityCache=new Map();
window.pokerMountRatingLooks=function(root,rows){if(!root)return;root.querySelector('.garage-rating-looks')?.remove();if(!allowed())return;const names=(rows||[]).slice(0,3).map(r=>String(r.nick||'').trim()).filter(Boolean);if(!names.length)return;const strip=document.createElement('aside');strip.className='garage-rating-looks';strip.setAttribute('aria-label','Машины и образы лидеров');strip.innerHTML=names.map(n=>'<span class="garage-showcase garage-showcase--news" data-rating-look="'+esc(n)+'" hidden></span>').join('');root.append(strip);
 const watch=new IntersectionObserver(entries=>{for(const entry of entries){if(!entry.isIntersecting)continue;watch.unobserve(entry.target);const node=entry.target,nick=node.dataset.ratingLook;let pending=ratingIdentityCache.get(nick);if(!pending){const base=typeof getApiBase==='function'?getApiBase():'';const auth=typeof pokerApiAuthQuery==='function'?pokerApiAuthQuery('?'):'?';pending=fetch(base+'/api/users'+(auth||'?')+((auth||'?').length>1?'&':'')+'ratingNick='+encodeURIComponent(nick)).then(r=>r.json()).then(d=>d.ok?String(d.userId||d.chatUserId||d.dtId||d.id||''):'');ratingIdentityCache.set(nick,pending);pending.catch(()=>ratingIdentityCache.delete(nick));}pending.then(id=>{if(!id||!node.isConnected){node.hidden=true;return;}node.dataset.showcaseNews=id;return hydrateNews(node);}).catch(()=>{node.hidden=true;});}},{rootMargin:'120px'});
 strip.querySelectorAll('[data-rating-look]').forEach(node=>{node.hidden=false;watch.observe(node);});};
async function openLook(d,tab){
 if(!window.pokerLoadGarageViewer&&typeof window.pokerEnsureLazyDomains==='function'){
  await window.pokerEnsureLazyDomains(['garage'],{styles:true,scripts:true});
 }
 if(!allowed())return;
 const dialog=document.createElement('dialog');dialog.className='garage-showcase-dialog';dialog.setAttribute('aria-label','Машина и персонаж игрока');dialog.innerHTML='<button type="button" class="garage-showcase-dialog__close" aria-label="Закрыть">×</button><section class="garage-showcase garage-showcase--profile"></section>';document.body.append(dialog);const root=dialog.querySelector('section');dialog.querySelector('button').onclick=()=>dialog.close();dialog.addEventListener('close',()=>{root._viewer?.dispose();dialog.remove();});dialog.showModal();profileRender(root,d,tab||'character');if(d.self&&tab==='character')window.pokerClubHint?.('wardrobe',dialog);return dialog;}
window.pokerOpenRosterGarage=async function(row,openProfile){
 if(!allowed())return false;
 const media=row.querySelector('[data-hall-showcase]');
 const d=media?._showcase||await load(row.dataset.userId);
 if(!d?.garage?.loadout||!row.isConnected||row.closest('[hidden]'))return false;
 await window.pokerEnsureStyleDomains?.(['news-portraits']);
 if(!row.isConnected||row.closest('[hidden]'))return false;
 const dialog=await openLook(d,'character');
 if(!dialog)return false;
 dialog.classList.add('roster-garage');
 const summary=document.createElement('div');
 summary.className='roster-summary';
 const level=row.querySelector('.hall-fish-level-row__level')?.textContent;
 const xp=row.querySelector('.hall-fish-level-row__xp-label')?.textContent;
 const score=document.createElement('strong');
 score.textContent=[level,xp].filter(Boolean).join(' · ');
 summary.append(score);
 for(const ring of row.querySelectorAll('.hall-level-honors__ring'))summary.append(ring.cloneNode(true));
 const profile=document.createElement('button');
 profile.type='button';
 profile.textContent='Профиль и статистика';
 profile.onclick=()=>{dialog.close();openProfile();};
 summary.append(profile);
 dialog.append(summary);
 return true;
};
document.addEventListener('click',async e=>{const detail=e.target.closest('[data-showcase-detail]');if(detail){e.preventDefault();e.stopImmediatePropagation();const root=detail.closest('.garage-showcase');if(root?._showcase)openLook(root._showcase,detail.dataset.showcaseDetail);return;}const view=e.target.closest('[data-showcase-view]');if(view){e.preventDefault();e.stopImmediatePropagation();const root=view.closest('[data-showcase-news]');if(root?._showcase)openLook(root._showcase);return;}const tab=e.target.closest('[data-showcase-tab]');if(tab){e.stopImmediatePropagation();const root=tab.closest('.garage-showcase');if(root?._showcase)profileRender(root,root._showcase,tab.dataset.showcaseTab);return;}const b=e.target.closest('[data-showcase-open]');if(!b)return;e.preventDefault();e.stopImmediatePropagation();if(!allowed()||b.disabled)return;b.disabled=true;try{const visitHall=b.hasAttribute('data-showcase-hall'),api=visitHall?'pokerOpenPlayerHall':'pokerOpenPlayerGarage';if(!window[api]&&window.pokerEnsureLazyDomains)await window.pokerEnsureLazyDomains(['villa'],{styles:true,scripts:true});if(!window[api])throw Error(visitHall?'Зал пока недоступен':'Гараж пока недоступен');b.closest('.garage-showcase-dialog')?.close();await window[api](b.dataset.showcaseOpen,visitHall?undefined:b.dataset.showcaseFocus);}catch(err){const root=b.closest('.garage-showcase');let status=root.querySelector('[role="status"]');if(!status){status=document.createElement('span');status.setAttribute('role','status');root.appendChild(status);}status.textContent=err.message;}finally{b.disabled=false;}},true);
window.addEventListener('weekly-kit-saved',e=>{
 const root=document.getElementById('profilePublicShowcase')
 const node=root?.querySelector('.garage-showcase--profile')
 cache.clear();characters.clear()
 if(node&&node._showcase&&e.detail?.garage){
  const old=node._showcase
  if(old.accountId&&old.accountId!==e.detail.accountId)return
  compactProfile(node,{...old,garage:{...old.garage,...e.detail.garage},selectedTransport:e.detail.selectedTransport})
 }
})
function clear(){document.querySelectorAll('.profile-month-award,.weekly-frame').forEach(x=>x.remove());document.querySelectorAll('.garage-profile-character-ready').forEach(n=>n.classList.remove('garage-profile-character-ready'));document.querySelectorAll('.garage-profile-character, .club-vehicle, .profile-vehicle-fallback, .profile-vehicle-loading, .profile-car-picker').forEach(n=>n.remove());epoch++;cache.clear();newsIdentities.clear();characters.clear();ratingIdentityCache.clear();observer?.disconnect();hallObserver?.disconnect();document.querySelectorAll('.garage-showcase-dialog').forEach(d=>d.close());document.querySelectorAll('.garage-showcase--profile').forEach(n=>{restoreProfileActions(n);n.remove();});document.querySelectorAll('[data-showcase-news]').forEach(n=>{n.innerHTML='';n.hidden=true;n.classList.remove('garage-showcase--character-ready');delete n.dataset.observed;delete n.dataset.portraitRetried;n.removeAttribute('aria-busy');delete n._showcase;});}
function refreshNewsAccess(){
 clear();
 const list=document.getElementById('homeFriendNewsList');
 if(list && allowed())window.pokerHydrateGarageNews(list);
}
window.addEventListener('poker-telegram-auth',refreshNewsAccess);
window.addEventListener('poker-auth-changed',refreshNewsAccess);
window.addEventListener('poker-admin-access',()=>{if(!allowed()){clear();return;}window.pokerMountGarageShowcase(document.getElementById('profilePublicShowcase'),'');window.pokerHydrateGarageNews(document.getElementById('homeFriendNewsList'));});
window.addEventListener('poker-garage-saved',event=>{if(!event.detail?.profilePicker)epoch++;cache.clear();newsIdentities.clear();document.querySelectorAll('[data-hall-showcase]').forEach(node=>{delete node.dataset.hallObserved;});window.pokerHydrateGarageHall(document.getElementById('hallFishRatingBody'));document.querySelectorAll('.garage-showcase--profile').forEach(node=>{if(event.detail?.profilePicker===node){cache.set('',{at:Date.now(),promise:Promise.resolve(node._showcase)});node.dataset.requestAt=String(Date.now());return;}const root=node.parentElement,id=node.dataset.target;restoreProfileActions(node);node.remove();window.pokerMountGarageShowcase(root,id);});document.querySelectorAll('[data-showcase-news]').forEach(node=>{if(node.dataset.showcaseSuppressed)return;node.innerHTML='';node.classList.remove('garage-showcase--character-ready');delete node.dataset.observed;delete node.dataset.portraitRetried;});window.pokerHydrateGarageNews(document.getElementById('homeFriendNewsList'));});
})();
