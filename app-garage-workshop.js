(function(){'use strict';
const G=window.PokerGarage;if(!G)return;const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));let sequence=0,viewerLoad=null;
// Older WebView shells may load the workshop without its stylesheet.
const bundledSalonCSS='__SALON_CSS__';
function ensureSalonStyle(){
 if(!bundledSalonCSS.startsWith(':root')||document.getElementById('poker-salon-recovery'))return;
 if(getComputedStyle(document.documentElement).getPropertyValue('--poker-salon-ready').trim()==='1')return;
 const style=document.createElement('style');
 style.id='poker-salon-recovery';
 style.textContent=bundledSalonCSS;
 document.head.appendChild(style);
}
const garageRendererRevision='weekly-studio-gifts-v4';
function loadViewer(){if(window.pokerCreateGarage3D)return Promise.resolve();if(!viewerLoad)viewerLoad=new Promise((resolve,reject)=>{const script=document.createElement('script');script.src='./app-garage-3d.js?v='+garageRendererRevision+'-roster2';script.onload=resolve;script.onerror=()=>{viewerLoad=null;reject(Error('Не удалось загрузить 3D-просмотр'));};document.head.appendChild(script);});return viewerLoad;}

const wardrobeSource=G.compactHallArt?G.wardrobeImage('body','bodySlim'):new Image();
if(!wardrobeSource.src)wardrobeSource.src=G.characterBasePath;
function trimShelfArt(canvas){const ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height,data=ctx.getImageData(0,0,w,h).data;let x0=w,y0=h,x1=-1,y1=-1;for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(data[(y*w+x)*4+3]>32){x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y);}if(x1<x0)return;const crop=ctx.getImageData(x0,y0,x1-x0+1,y1-y0+1);canvas.width=crop.width;canvas.height=crop.height;canvas.getContext('2d').putImageData(crop,0,0);}
function paintWardrobeShoes(canvas,look){if(G.paintWardrobePreview(canvas,'shoes',look))return;if(!wardrobeSource.naturalWidth)return;const art=G.renderCharacter(wardrobeSource,{...look,helmet:'none'});canvas.width=752;canvas.height=270;canvas.getContext('2d').drawImage(art,140,1266,752,270,0,0,752,270);const halves=[];for(let n=0;n<2;n++){const part=document.createElement('canvas');part.width=376;part.height=270;part.getContext('2d').drawImage(canvas,n*376,0,376,270,0,0,376,270);trimShelfArt(part);halves.push(part);}canvas.width=752;canvas.height=Math.max(...halves.map(p=>p.height));const ctx=canvas.getContext('2d');halves.forEach((part,n)=>ctx.drawImage(part,n*376+(376-part.width)/2,canvas.height-part.height));trimShelfArt(canvas);}
function paintWardrobeSuit(canvas,look){if(G.paintWardrobePreview(canvas,'suit',look))return;if(!wardrobeSource.naturalWidth)return;const art=G.renderCharacter(wardrobeSource,{...look,helmet:'none'});canvas.width=760;canvas.height=505;const ctx=canvas.getContext('2d');ctx.save();ctx.beginPath();ctx.moveTo(230,0);ctx.lineTo(315,35);ctx.lineTo(380,125);ctx.lineTo(445,35);ctx.lineTo(510,0);ctx.lineTo(628,65);ctx.lineTo(744,473);ctx.lineTo(655,500);ctx.lineTo(575,278);ctx.lineTo(580,500);ctx.lineTo(180,500);ctx.lineTo(185,278);ctx.lineTo(105,500);ctx.lineTo(16,473);ctx.lineTo(132,65);ctx.closePath();ctx.clip();ctx.drawImage(art,132,215,760,505,0,0,760,505);ctx.restore();const jacket=document.createElement('canvas');jacket.width=canvas.width;jacket.height=canvas.height;jacket.getContext('2d').drawImage(canvas,0,0);canvas.height+=70;const hanger=canvas.getContext('2d');hanger.strokeStyle='#b8a17a';hanger.lineWidth=8;hanger.lineCap='round';hanger.lineJoin='round';hanger.beginPath();hanger.moveTo(380,46);hanger.bezierCurveTo(350,22,398,-8,406,20);hanger.bezierCurveTo(411,36,380,43,380,60);hanger.lineTo(210,116);hanger.lineTo(550,116);hanger.closePath();hanger.stroke();hanger.drawImage(jacket,0,65);trimShelfArt(canvas);}
window.pokerPaintSavedGarageSuit=function(canvas,look){const paint=()=>{if(canvas.isConnected)paintWardrobeSuit(canvas,look);};if(wardrobeSource.naturalWidth)paint();else wardrobeSource.addEventListener('load',paint,{once:true});};
const shelfAtlas=new Image();
function shelfArt(slot){return slot.empty?'':'<canvas width="512" height="512" data-shelf-art="'+slot.kind+'" aria-hidden="true"></canvas>';}
function paintShelf(world,garage,preview){
 const slots=preview||garage.rewardSlots||G.shelfSlots(garage);
 const paint=async()=>{if(!world.isConnected)return;const revision=(world._shelfPaintRevision||0)+1;world._shelfPaintRevision=revision;
 if(slots.some(slot=>['paint','light'].includes(slot.kind))){
  if(!shelfAtlas.src||shelfAtlas.complete&&!shelfAtlas.naturalWidth)shelfAtlas.src='./assets/player-hall/garage-collection-atlas-v1-lite.webp';
  await shelfAtlas.decode();
 }
 if(slots.some(slot=>['pants','suit','shoes'].includes(slot.kind))&&!wardrobeSource.naturalWidth)await wardrobeSource.decode();
 for(const slot of slots){await new Promise(resolve=>setTimeout(resolve,0));const room=world.closest?.('.player-hall__room');if(!world.isConnected||world._shelfPaintRevision!==revision||room&&room.dataset.space!=='garage'){if(world._shelfPaintRevision===revision)delete world._garagePaintKey;return;}const canvas=world.querySelector(garage.rewardSlots?'[data-shelf-key="'+slot.selected.key+'"] canvas':'[data-shelf-art="'+slot.kind+'"]');if(!canvas)continue;
 if(slot.kind==='special'&&!G.levelImage(slot.selected)){
  const c=canvas.getContext('2d'),gift=!!slot.selected.options;
  canvas.width=canvas.height=512;
  const gold=c.createLinearGradient(0,40,0,464);
  ['#ac661b','#fff5b4','#d89432','#ffd982','#955012'].forEach((value,i)=>gold.addColorStop(i/4,value));
  c.strokeStyle=gold;c.fillStyle=gold;c.lineWidth=16;
  if(gift){
   for(const sign of [-1,1]){
    c.beginPath();c.moveTo(256,165);c.bezierCurveTo(256+sign*210,160,256+sign*97,-67,256,165);c.stroke();
   }
   for(const [x,y,w,h] of [[85,210,342,229],[60,158,392,82]]){
    c.fillStyle='#611e27';c.beginPath();c.roundRect(x,y,w,h,12);c.fill();c.stroke();
   }
   c.fillStyle=gold;c.fillRect(221,159,70,280);
  }else{
   c.beginPath();c.arc(256,256,190,0,Math.PI*2);c.stroke();
   c.textAlign='center';c.textBaseline='middle';c.font='bold 310px serif';c.fillText('♠',256,266);
  }
  continue;
 }
 if(slot.kind==='vehicle'&&typeof slot.selected.id==='string'){
  if(slot.selected.id==='scooter')paintBasicTransport(canvas,'scooter').catch(()=>{canvas.hidden=true;});
  else paintSavedVehicle(canvas,{...G.defaults,roadLevel:slot.selected.target},{transport:slot.selected.id,trim:true,night:false});
  continue;
 }
 if(slot.kind==='vehicle'||slot.kind==='special'){
  const image=new Image();image.src=G.levelImage(slot.selected);
  image.decode().then(()=>{
   if(!canvas.isConnected||world._shelfPaintRevision!==revision)return;
   canvas.width=image.naturalWidth;canvas.height=image.naturalHeight;
   canvas.getContext('2d').drawImage(image,0,0);
  }).catch(()=>{canvas.hidden=true;});
  continue;
 }
 if(G.paintWardrobePreview(canvas,slot.kind,{...garage.loadout,[slot.kind]:slot.selected.id}))continue;if(slot.kind==='pants'){if(!wardrobeSource.naturalWidth)continue;const art=G.renderCharacter(wardrobeSource,{...garage.loadout,pants:slot.selected.id,helmet:'none'});canvas.width=570;canvas.height=565;canvas.getContext('2d').drawImage(art,227,710,570,565,0,0,570,565);continue;}if(!['paint','wheels','light','helmet','suit','shoes'].includes(slot.kind)){G.drawUpgradePreview(canvas,slot.kind,{...garage.loadout,[slot.kind]:slot.selected.id});trimShelfArt(canvas);continue;}if(slot.kind==='wheels'){G.drawWheelPreview(canvas,slot.selected.id,garage.loadout?.wheelColor);trimShelfArt(canvas);continue;}if(slot.kind==='helmet'&&slot.selected.id!=='none'){const helmetLook={...garage.loadout,helmet:slot.selected.id},helmet=G.loadHelmet(true,helmetLook.visor,true,helmetLook.helmet);const draw=()=>{if(!canvas.isConnected||!helmet.naturalWidth)return;canvas.width=canvas.height=512;canvas.getContext('2d').drawImage(G.helmetArt(true,helmetLook,true),0,0,512,512);trimShelfArt(canvas);};if(!helmet.naturalWidth)await helmet.decode();draw();continue;}if(slot.kind==='shoes'){paintWardrobeShoes(canvas,{...garage.loadout,shoes:slot.selected.id});continue;}if(slot.kind==='suit'){paintWardrobeSuit(canvas,{...garage.loadout,suit:slot.selected.id});continue;}const index=['paint','wheels','light','helmet','suit','shoes'].indexOf(slot.kind),ctx=canvas.getContext('2d',{willReadFrequently:true}),w=shelfAtlas.naturalWidth/3,h=shelfAtlas.naturalHeight/2;ctx.clearRect(0,0,512,512);ctx.drawImage(shelfAtlas,(index%3)*w,Math.floor(index/3)*h,w,h,0,0,512,512);const alpha=ctx.getImageData(0,0,512,512).data;let minX=512,minY=512,maxX=0,maxY=0;for(let y=0;y<512;y++)for(let x=0;x<512;x++)if(alpha[(y*512+x)*4+3]>24){minX=Math.min(minX,x);minY=Math.min(minY,y);maxX=Math.max(maxX,x);maxY=Math.max(maxY,y);}if(maxX>minX&&maxY>minY){canvas.width=maxX-minX+1;canvas.height=maxY-minY+1;ctx.drawImage(shelfAtlas,(index%3)*w+minX*w/512,Math.floor(index/3)*h+minY*h/512,canvas.width*w/512,canvas.height*h/512,0,0,canvas.width,canvas.height);}if(slot.selected.id===G.defaults[slot.kind])continue;const color=slot.selected.color,rgb=[1,3,5].map(n=>parseInt(color.slice(n,n+2),16)),pixels=ctx.getImageData(0,0,canvas.width,canvas.height),d=pixels.data;for(let n=0;n<d.length;n+=4){const r=d[n],g=d[n+1],b=d[n+2];const match=['paint','suit'].includes(slot.kind)?g>r*1.18&&g>b*1.12:slot.kind==='light'?b>r*1.5&&g>r*1.5:slot.kind==='shoes'?Math.min(r,g,b)>130&&Math.max(r,g,b)-Math.min(r,g,b)<40:r>b*1.5&&g>b*1.2;if(match){const light=Math.max(r,g,b)/255;d[n]=rgb[0]*light;d[n+1]=rgb[1]*light;d[n+2]=rgb[2]*light;}}ctx.putImageData(pixels,0,0);}};
 paint().then(()=>{if(!preview)world.dataset.wallReady='yes';},()=>{if(!preview){world.dataset.wallReady='error';delete world._garagePaintKey;}});
}
window.pokerPaintRoadPart=function(area,canvas,item,garage){
 canvas.dataset.shelfArt=item.kind;
 paintShelf(area,{...garage,rewardSlots:null},[{kind:item.kind,selected:item}]);
};
function rewardButton(item){
 return '<button type="button" class="garage-reward-slot" data-shelf-key="'+esc(item.key)+'"><span>'+
   esc(item.title)+'</span><small>'+(item.unlocked?'✓ ':'')+item.target+' ур.</small></button>';
}
function groupedRewards(garage,options={}){
 const byLevel=new Map();
 for(const item of G.allLevelRewards(garage.stats)){
  if(options.lockedOnly&&item.unlocked)continue;
  const n=Math.floor((item.target-1)/10)*10;
  if(!byLevel.has(n))byLevel.set(n,[]);
  byLevel.get(n).push(item);
 }
 const next=[...byLevel.keys()].find(n=>garage.stats.level<n+10);
 return [...byLevel].map(([n,items])=>
  '<details class="garage-level-group"'+(n===next?' open':'')+'><summary>Уровни '+(n+1)+'–'+(n+10)+
  '</summary>'+items.map(options.render||rewardButton).join('')+'</details>').join('');
}
window.pokerGarageShelf=function(garage,progress=0,slots=G.rewardShelfSlots({stats:garage?.stats},{displayCompleted:true}).slice(0,3)){
 const first=slots[0]?.selected,next=first?.unlocked?null:first;
 const pct=next?.target===Number(garage?.stats?.level)+1?progress:0;
 const progressBar=!next?'<span>Открыто</span>':Number(garage?.stats?.level)+1===next.target?
  `<span class="garage-xp"><progress max="100" value="${pct}"></progress>${pct}%</span>`:
  `<span>Ещё ${slots[0]?.remaining} ур.</span>`;
 const label=item=>item.slot==='cue'?'Именной кий':item.title.length>16?item.title.split(' · ')[0]:item.title;
 const cards=slots.map(({selected:item,kind},i)=>`<button type="button" class="garage-reward-slot" data-reward-slot="${i}" data-shelf-key="${esc(item.key)}" aria-label="${esc(item.title)} · ${item.target} ур.">
 <span class="garage-shelf-art">${shelfArt({kind})}</span>
 <span class="garage-engraving"><b>${esc(i?label(item):item.title)}</b><small>${item.target} ур.</small>${i===0?progressBar:''}</span></button>`).join('');
 return `<div class="garage-display"><strong>${next?'Ближайшие награды':'Коллекция открыта'}</strong>
 ${cards}
 <button type="button" data-all-rewards>Награды за уровни →</button></div>`;
};
function showRewards(garage){
 const list=document.createElement('dialog');
 list.className='garage-reward-dialog garage-collection';
 list.innerHTML='<button type="button" aria-label="Закрыть">×</button><h3>Награды за уровни</h3>'+
  '<p>Новые детали доступны в мастерской сразу после повышения уровня.</p>'+groupedRewards(garage);
 list._garage=garage;
 document.body.append(list);
 list.querySelector('button').onclick=()=>list.close();
 list.addEventListener('close',()=>list.remove());
 list.showModal();
 list.querySelector('details[open]')?.scrollIntoView({block:'nearest'});
}
document.addEventListener('click',e=>{
 const all=e.target.closest('[data-all-rewards]');
 if(all){e.preventDefault();e.stopImmediatePropagation();showRewards(all.closest('.garage-shelf-inventory')._garage);return;}
 const slot=e.target.closest('.garage-reward-slot[data-shelf-key]');if(!slot)return;
 e.preventDefault();e.stopImmediatePropagation();
 const garage=slot.closest('.garage-collection,.garage-shelf-inventory')?._garage;
 const item=G.allLevelRewards(garage?.stats).find(i=>i.key===slot.dataset.shelfKey);
 if(!item)return;
 const character=G.characterFields.includes(item.kind);
 const vehicle=item.kind==='vehicle';
 const description=item.slot==='finish'?'Один стиль для двух комнат. В зале и в гараже нажми «Интерьер». Оформление можно менять по отдельности.':
  item.kind==='special'?item.action+(item.slot==='cue'?' в бильярдной.':' · Зал достижений → Мои награды.'):vehicle?item.detail:item.outfit?'Цельный образ. После открытия вещи можно носить по отдельности.':
  'Меняет оформление '+(character?'персонажа':'машины')+'.';
 const dialog=document.createElement('dialog');dialog.className='garage-reward-dialog';
 dialog.innerHTML='<button type="button" aria-label="Закрыть">×</button><small>'+esc(vehicle?'Транспорт':item.outfit?'Образ':item.caption||G.groups[item.kind])+'</small><h3>'+esc(item.title)+'</h3><canvas role="img" aria-label="'+esc(item.title)+'"></canvas><p>'+esc(description)+'</p><strong>Откроется на '+item.target+' уровне</strong><p>После открытия можно выбрать '+(vehicle?'в гараже':character?'в гардеробе':'в мастерской')+'.</p>';
 document.body.append(dialog);const source=slot.querySelector('canvas'),canvas=dialog.querySelector('canvas');if(source){canvas.width=source.width;canvas.height=source.height;canvas.getContext('2d').drawImage(source,0,0);}
 if(item.kind==='special')dialog.querySelector('p:last-child').hidden=true;
 if(garage&&item.unlocked){dialog.querySelector('strong').textContent=item.personalized?'Именной подарок':'Открыто · '+item.target+' уровень';dialog.querySelector('p:last-child').remove();}
 if(item.slot==='finish'&&item.garagePreview){
  const pair=document.createElement('div');
  pair.className='garage-interior-pair';
  pair.innerHTML=`<figure><img alt="" src="${esc(item.image)}"><figcaption>Зал</figcaption></figure>
   <figure><img alt="" src="${esc(item.garagePreview)}"><figcaption>Гараж</figcaption></figure>`;
  canvas.replaceWith(pair);
 }else if(item.outfit&&garage){
  // Only render the full outfit when the player opens it, not for each shelf thumbnail.
  const look=G.outfitLoadout({...G.defaults,body:garage.loadout?.body||G.defaults.body},item.outfit);
  Promise.all([wardrobeSource.decode(),G.loadWardrobe(look)]).then(()=>{
   if(!canvas.isConnected)return;
   const art=G.renderCharacter(wardrobeSource,look);
   canvas.width=512;
   canvas.height=Math.round(art.height*canvas.width/art.width);
   canvas.getContext('2d').drawImage(art,0,0,canvas.width,canvas.height);
  }).catch(()=>{if(!source)canvas.hidden=true;});
 }else if((!source||vehicle)&&garage){
  canvas.width=canvas.height=512;canvas.dataset.shelfArt=item.kind;
  paintShelf(dialog,{...garage,rewardSlots:null},[{kind:item.kind,selected:item}]);
 }
 dialog.querySelector('button').onclick=()=>dialog.close();dialog.addEventListener('close',()=>dialog.remove());dialog.showModal();
},true);
// Use the same vehicle model for the saved room view and the customizer.
const savedVehicleCache=new Map(),savedVehicleJobs=[];
let savedVehicleViewer=null,savedVehicleHost=null,savedVehicleIdle=null,savedVehicleScheduled=false;
// Store rendered pixels, not account records. A changed appearance has a new key.
const previewCacheName='poker-garage-preview-v1',previewWrites=new Set();
async function previewRequest(key){const bytes=new TextEncoder().encode(key),hash=await crypto.subtle.digest('SHA-256',bytes);return new Request(new URL('./__garage_preview/'+Array.from(new Uint8Array(hash),b=>b.toString(16).padStart(2,'0')).join(''),location.href));}
window.pokerGaragePreviewCache={
 async read(key){try{if(!window.caches||!crypto.subtle)return null;const cache=await caches.open(previewCacheName),response=await cache.match(await previewRequest(key));if(!response)return null;const bitmap=await createImageBitmap(await response.blob()),canvas=document.createElement('canvas');canvas.width=bitmap.width;canvas.height=bitmap.height;canvas.getContext('2d').drawImage(bitmap,0,0);bitmap.close();return canvas;}catch(_){return null;}},
 write(key,canvas){const pending=new Promise(resolve=>{try{if(!window.caches||!crypto.subtle)return resolve();canvas.toBlob(async blob=>{try{if(blob){const cache=await caches.open(previewCacheName);await cache.put(await previewRequest(key),new Response(blob,{headers:{'Content-Type':'image/png'}}));const keys=await cache.keys();await Promise.all(keys.slice(0,Math.max(0,keys.length-64)).map(k=>cache.delete(k)));}}catch(_){}finally{resolve();}},'image/png');}catch(_){resolve();}});previewWrites.add(pending);pending.finally(()=>previewWrites.delete(pending));return pending;},
 async flush(){await Promise.all([...previewWrites]);}
};
function releaseSavedVehicleViewer(){savedVehicleViewer?.dispose();savedVehicleViewer=null;savedVehicleHost?.remove();savedVehicleHost=null;}
function scheduleSavedVehicle(){if(savedVehicleScheduled||!savedVehicleJobs.length)return;savedVehicleScheduled=true;requestAnimationFrame(()=>setTimeout(()=>{savedVehicleScheduled=false;const job=savedVehicleJobs.shift();if(job)job();scheduleSavedVehicle();},0));}
const basicTransportImages=new Map();
function paintBasicTransport(canvas,id){const key='basic-transport:'+id;if(canvas.dataset.vehicleLoadout===key)return;const revision=(canvas._vehicleRevision||0)+1;canvas._vehicleRevision=revision;clearTimeout(canvas._vehicleTimer);canvas.dataset.vehicleLoadout=key;canvas.dataset.vehicleRenderer='basic';canvas.dataset.transport=id;canvas.setAttribute('aria-label',id==='bicycle'?'Велосипед':'Самокат');if(!basicTransportImages.has(id))basicTransportImages.set(id,new Promise((resolve,reject)=>{const img=new Image();img.onload=()=>resolve(img);img.onerror=()=>{basicTransportImages.delete(id);reject(Error('Транспорт временно недоступен'));};img.src=id==='bicycle'?'./assets/player-hall/bicycle-basic-v2.webp':'./assets/player-hall/scooter-basic-v1.webp';}));return basicTransportImages.get(id).then(img=>{if(!canvas.isConnected||canvas._vehicleRevision!==revision)return;canvas.width=900;canvas.height=600;const ctx=canvas.getContext('2d'),scale=Math.min(840/img.naturalWidth,550/img.naturalHeight),w=img.naturalWidth*scale,h=img.naturalHeight*scale;ctx.clearRect(0,0,900,600);ctx.save();ctx.translate(900,0);ctx.scale(-1,1);ctx.drawImage(img,(900-w)/2,(600-h)/2,w,h);ctx.restore();canvas.style.opacity='1';canvas.setAttribute('aria-busy','false');}).catch(error=>{if(canvas._vehicleRevision===revision)delete canvas.dataset.vehicleLoadout;throw error;});}
function paintSavedVehicle(canvas,look,options){
 if(!canvas)return;const transport=options?.transport;
 // A lazy catalogue can still be in flight when the player enters the garage.
 if(canvas.classList.contains('player-hall__parked-kart')&&
    ((transport==='bicycle'&&!window.PokerBicycle&&!options.bicycle&&!look.bicycle)||
     (transport==='scooter'&&!window.PokerScooter&&!options.scooter&&!look.scooter))){
  if(canvas.dataset.vehicleLoadout==='basic-transport:'+transport)return;
  canvas.setAttribute('aria-busy','true');canvas.dataset.fallback='loading';
  return paintBasicTransport(canvas,transport).then(()=>{
   if(canvas.dataset.vehicleLoadout==='basic-transport:'+transport)canvas.dataset.fallback='ready';
  },()=>{if(canvas.dataset.vehicleRenderer==='basic'&&!canvas.dataset.vehicleLoadout)canvas.dataset.fallback='error'});
 }
 delete canvas.dataset.fallback;
 if(G.adminTransport(transport))look={...look,transport};if(transport==='bicycle')look={...look,transport,bicycle:options?.bicycle||look.bicycle||window.PokerBicycle.defaults};if(transport==='scooter')look={...look,transport,scooter:options?.scooter||look.scooter||window.PokerScooter.defaults};if(transport==='hoverboard')look={...look,transport};delete canvas.dataset.transport;const parking=canvas.classList.contains('player-hall__parked-kart'),side=options?.side===true,trim=parking||side||options?.trim===true,night=options?.night??(canvas.closest('.player-hall__room')?.dataset.theme==='midnight');
 const characterKeys=new Set(['suit','pants','shoes','helmet','visor','patch','patchText','hair','body','hat','glasses','watch','necklace','ring','bracelet','gloves','carry','belt','target']);
 const profileCar=!side&&!!canvas.closest('#profilePublicShowcase .garage-showcase--compact')&&(!transport||transport==='kart'||G.adminTransport(transport));
 const roster=!!canvas.closest('#hallFishRatingBody .hall-fish-level-list, #profilePublicShowcase .garage-showcase--compact, #homeFriendNewsList [data-day-rank]')&&!side;
 // Fill more of the snapshot with the BMW before trimming. Keep the roster cache small.
 const profileHD=parking || (!!profileCar && (window.devicePixelRatio||1)>1);
 // Fill the parking render target before trimming the small board and its shadow.
 const parkedBoard=parking&&transport==='hoverboard';
 const previewScale=parkedBoard?2.5:parking?(transport==='bicycle'?2.2:transport==='kart'?1.55:G.adminTransport(transport)?1.16:1):profileHD&&transport==='bmw-e60'?1.35:1;
 if(roster)canvas.dataset.rosterVehicle=look.transport||'kart';
 const neon = roster ? 0.06 : (window.pokerGarageNeonBrightness?.() ?? 1.5);
 const yaw = side ? 0 : roster ? 0.81 : parking ? (transport==='bicycle'?0.45:0.98) : 0.9, pitch = side ? 0 : roster ? 0.055 : parking ? (transport==='bicycle'?0.16:0.22) : 0.30;
 const vehicle=Object.fromEntries(Object.keys(look).sort().filter(k=>!characterKeys.has(k)).map(k=>[k,look[k]]));const geometryKey='vehicle:'+garageRendererRevision+':'+JSON.stringify(vehicle)+(profileHD?':profile-hd-v1':roster?':roster-low-v2':'')+(side?':side':'')+(trim?':trim':'')+(parkedBoard?':skyboard-hd-v1':parking?':studio-v3':''),lightingOnly=canvas.dataset.vehicleRenderer==='3d'&&canvas.dataset.vehicleGeometry===geometryKey;const key=geometryKey+(night?':night':'')+':neon:'+neon;
 if(canvas.dataset.vehicleRenderer==='3d'&&canvas.dataset.vehicleLoadout===key)return;
 const revision=(canvas._vehicleRevision||0)+1;canvas._vehicleRevision=revision;
 clearTimeout(canvas._vehicleTimer);
 const current=()=>canvas.isConnected&&canvas._vehicleRevision===revision;
 let loading;
 if(!lightingOnly&&canvas.classList.contains('player-hall__parked-kart')){
  const loadingHost=canvas.closest('.player-hall__room')||canvas.parentElement;
  loading=loadingHost.querySelector('.garage-vehicle-loading');
  if(!loading){loading=document.createElement('button');loading.type='button';loading.className='garage-vehicle-loading';loading.setAttribute('role','status');loadingHost.appendChild(loading);}
  loading.hidden=false;loading.disabled=true;loading.textContent='Загружаем транспорт…';loading.dataset.state='loading';canvas.setAttribute('aria-busy','true');
 }
 const failed=()=>{if(!current())return;if(canvas.dataset.rosterVehicle)canvas.dispatchEvent(new Event('roster-vehicle-error'));if(canvas.matches('.garage-showcase__news-art'))canvas.dispatchEvent(new Event('news-vehicle-error'));canvas.setAttribute('aria-busy','false');if(loading){loading.disabled=false;loading.textContent='Не удалось загрузить · Повторить';loading.dataset.state='error';loading.onclick=()=>paintSavedVehicle(canvas,look,options);}};
 const apply=image=>{if(!current())return;if(canvas.width!==image.width)canvas.width=image.width;if(canvas.height!==image.height)canvas.height=image.height;const ctx=canvas.getContext('2d');ctx.clearRect(0,0,canvas.width,canvas.height);ctx.drawImage(image,0,0);canvas.dataset.vehicleRenderer='3d';canvas.dataset.vehicleLoadout=key;canvas.dataset.vehicleGeometry=geometryKey;
 if(canvas.dataset.rosterVehicle)canvas.dispatchEvent(new Event('roster-vehicle-ready',{bubbles:true}));
 canvas.setAttribute('aria-busy','false');if(loading)loading.hidden=true;};
 if((!transport||transport==='kart')&&look.villaKit?.vehicle>=8&&look.villaKit.vehicle<=16){
  return G.prizeCar(look.villaKit.vehicle,look.roadLevel).then(apply,failed)
 }
 if(savedVehicleCache.has(key)){apply(savedVehicleCache.get(key));return;}
 const remember=image=>{savedVehicleCache.set(key,image);while(savedVehicleCache.size>24)savedVehicleCache.delete(savedVehicleCache.keys().next().value);};
 // News lists often contain cached vehicles. Avoid loading WebGL and GLBs on a cache hit.
 const prepare=()=>loadViewer().then(()=>window.pokerPrepareGarageVehicle?.(look));
 const viewerReady=roster||canvas.closest('#homeFriendNewsList')?null:prepare();
 viewerReady?.catch(()=>{});
 window.pokerGaragePreviewCache.read(key).then(cached=>{
  if(!current())return;if(cached){remember(cached);apply(cached);return;}
  return (viewerReady||prepare()).then(()=>{
   if(!current())return;
   const render=()=>{if(!current())return;const world=canvas.closest('.player-hall__spaces');if(world&&world.getAnimations().some(a=>a.playState==='running')){canvas._vehicleTimer=setTimeout(()=>{savedVehicleJobs.push(render);scheduleSavedVehicle();},150);return;}
    if(savedVehicleCache.has(key)){apply(savedVehicleCache.get(key));return;}
    clearTimeout(savedVehicleIdle);
    try{
     if(savedVehicleViewer&&(savedVehicleViewer._level!==look.roadLevel||savedVehicleViewer._series!==JSON.stringify(look.villaKit)||savedVehicleViewer.state.parking!==parking||savedVehicleViewer.state.roster!==roster||savedVehicleViewer.state.profileHD!==profileHD||savedVehicleViewer._transport!==(look.transport||'kart')))releaseSavedVehicleViewer();
     if(!savedVehicleViewer){savedVehicleHost=document.createElement('div');savedVehicleHost.style.cssText='position:fixed;left:-10000px;top:0;width:900px;height:600px;pointer-events:none';if(parking){savedVehicleHost.style.width="1500px";savedVehicleHost.style.height="1000px";}else if(profileHD){savedVehicleHost.style.width=previewScale>1?'1080px':'1350px';savedVehicleHost.style.height=previewScale>1?'720px':'900px';}document.body.append(savedVehicleHost);savedVehicleViewer=window.pokerCreateGarage3D(savedVehicleHost,look,{yaw,pitch,manual:true,snapshotOnly:true,parking,night,neon,roster,profileHD,previewScale});if(!savedVehicleViewer)throw Error('3D-просмотр недоступен');}
     else{if(savedVehicleViewer._vehicleGeometry!==geometryKey)savedVehicleViewer.update(look);savedVehicleViewer.state.yaw=yaw;savedVehicleViewer.state.pitch=pitch;savedVehicleViewer.state.neon=neon;savedVehicleViewer.state.parking=parking;savedVehicleViewer.setNight(night);}
     savedVehicleViewer._level=look.roadLevel;savedVehicleViewer._series=JSON.stringify(look.villaKit);savedVehicleViewer._transport=look.transport||'kart';savedVehicleViewer._vehicleGeometry=geometryKey;const image=savedVehicleViewer.snapshot();if(trim)trimShelfArt(image);remember(image);apply(image);if(!lightingOnly)window.pokerGaragePreviewCache.write(key,image);
    }catch(error){releaseSavedVehicleViewer();failed();console.warn('Saved vehicle render failed',error);}
    finally{savedVehicleIdle=setTimeout(releaseSavedVehicleViewer,8000);}
   };
   savedVehicleJobs.push(render);scheduleSavedVehicle();
  });
 }).catch(error=>{failed();console.warn('Saved vehicle viewer failed',error);});
}

window.pokerInspectRoyal=async function(level,series){
 const isV=Number.isInteger(series)&&series>=0&&series<7
 const d=document.createElement('dialog')
 d.style.cssText='padding:0;width:min(96vw,1100px,145dvh);max-width:96vw;max-height:96dvh;background:#101516;border:1px solid #816942;border-radius:18px;color:#f7d8a4;font-family:Arial,sans-serif'
 d.innerHTML='<header style="padding:12px 18px;display:flex;align-items:center;justify-content:space-between"><strong style="letter-spacing:3px">♠　ROYAL</strong><button aria-label="Закрыть" style="border:0;background:none;color:inherit;font-size:23px;cursor:pointer">×</button></header><div tabindex="0" style="position:relative;overflow:hidden;aspect-ratio:16/9;background:#221e1e url(./villa-collections/garage.webp) center/cover"></div><footer style="display:flex;flex-wrap:wrap;justify-content:center;gap:6px;padding:12px 4px"></footer>'
 document.body.append(d)
 const host=d.querySelector('div'),footer=d.querySelector('footer')
 d.querySelector('button').onclick=()=>d.close()
 let viewer
 d.onclose=()=>{viewer?.dispose();d.remove()}
 d.showModal()
 try{
  await loadViewer()
  if(!d.open)return
  if(isV)await window.pokerPrepareGarageVehicle({villaKit:{vehicle:series}})
  if(!d.open)return
  if(isV)d.querySelector('strong').textContent=['Mystery','Тракторист','Боевой Касарь','Magic','Нокаут','Фаст-трек','Боевой Пятак'][series]+' · V'
  viewer=window.pokerCreateGarage3D(host,{...G.defaults,villaKit:isV?{vehicle:series,edition:series}:{vehicle:7},roadLevel:level},{royalView:isV?'':'front',neon:0,manual:true})
  if(!viewer)return
  host.querySelector('canvas').style.cssText='display:block;width:100%;height:100%;touch-action:none'
  function show(id){
   if(isV)Object.assign(viewer.state,{seriesDetail:id==='rim'?'rim':id==='cabin',yaw:id==='rear'?-1:.79,pitch:.23,zoom:1.12})
   else viewer.state.royalView=id
   host.style.cursor=id?'default':'grab'
   for(const b of footer.children){
    const active=b.dataset.shot===id
    b.setAttribute('aria-pressed',String(active));b.style.background=active?'#ecc284':'#242b2c';b.style.color=active?'#171a1a':'#eee5d7'
   }
   viewer.invalidate()
  }
  for(const [id,title] of isV?[['front','Кузов'],['rim','Диски'],['cabin','Салон'],['rear','Сзади'],['','360°']]:[['front','Кузов'],['lights','Фары'],['cabin','Салон'],['seats','Кресла'],['rear','Сзади'],['','360°']]){
   const b=document.createElement('button');b.textContent=title;b.dataset.shot=id
   b.style.cssText='border:none;border-radius:16px;padding:10px clamp(8px,1vw,18px);font:600 13px Arial;cursor:pointer'
   b.onclick=()=>show(id);footer.append(b)
  }
  show('front')
 }catch(err){host.textContent='Не удалось открыть 3D-гараж. Закрой окно и попробуй ещё раз.';console.warn(err)}
}
window.pokerLoadGarageViewer=loadViewer;
window.pokerPaintSavedGarageVehicle=paintSavedVehicle;
// The hall already paints a full-size character. Retain the source instead of
// decoding the scaled profile thumbnail or fetching the wardrobe a second time.
const fittingFrames=new Map(), fittingWrites=new Set();
const frameVersion='salon-stage7-v23';
function frameKey(look){
 return JSON.stringify([frameVersion,G.compactHallArt,G.characterFields.map(k=>look[k]??G.defaults[k]),
  look.ownerNickname,look.giftKeys,look.villaKit,look.villaJewels,look.honorGear,look.outfitCups]);
}
function rememberFrame(key,art){
 fittingFrames.delete(key);fittingFrames.set(key,art);
 while(fittingFrames.size>(G.compactHallArt?2:4))fittingFrames.delete(fittingFrames.keys().next().value);
 return art;
}
function idleFrame(fn){
 if(window.requestIdleCallback)window.requestIdleCallback(fn,{timeout:2000});
 else setTimeout(fn,250);
}
const frameReads=new Map();
async function diskFrame(key,state){
 try{
  if(!window.caches||!crypto.subtle||!window.createImageBitmap||!localStorage.getItem(frameVersion))return;
  const request=await previewRequest(key);
  if(!localStorage.getItem(request.url))return;
  const response=await (await caches.open(frameVersion)).match(request);
  if(!response){localStorage.removeItem(request.url);return}
  const hands=JSON.parse(response.headers.get('X-Motion-Hands')||'null');
  const blob=await response.blob();
  if(state.expired)return;
  state.decoding=true;
  const bitmap=await createImageBitmap(blob);
  try{
   if(state.expired||bitmap.width!==1024||![1536,1616].includes(bitmap.height))return;
   const canvas=document.createElement('canvas');
   canvas.width=bitmap.width;canvas.height=bitmap.height;
   canvas.getContext('2d').drawImage(bitmap,0,0);
   if(hands)canvas.motionHands=hands;
   encodedFrames.set(canvas,blob);
   return rememberFrame(key,canvas);
  }finally{bitmap.close()}
 }catch{}
}
async function restoreOrRender(key,render){
 // Share only the disk lookup. Fitting and villa use different render callbacks.
 let read=frameReads.get(key);
 if(!read){
  const state={};
  let timer;
  const deadline=new Promise(resolve=>{
   timer=setTimeout(()=>{
    // Give a confirmed hit one extra interval to finish decoding.
    if(state.decoding)timer=setTimeout(resolve,80);
    else resolve();
   },80);
  });
  read=Promise.race([diskFrame(key,state),deadline]).finally(()=>{
   clearTimeout(timer);
   state.expired=true;
   frameReads.delete(key);
  });
  frameReads.set(key,read);
 }
 const art=await read;
 return art||render();
}
function persistFrame(key,art){
 if(art.width!==1024||![1536,1616].includes(art.height)||fittingWrites.has(key)||!window.caches||!crypto.subtle)return;
 fittingWrites.add(key);
 const pending=(async()=>{
  try{
   if(document.hidden||fittingFrames.get(key)!==art)return;
   const request=await previewRequest(key);
   if(localStorage.getItem(request.url))return;
   const blob=await pngFrame(art);
   if(!blob)return;
   const cache=await caches.open(frameVersion);
   await cache.put(request,new Response(blob,{headers:{'Content-Type':'image/png','X-Motion-Hands':JSON.stringify(art.motionHands||null)}}));
   localStorage.setItem(request.url,'1');
   localStorage.setItem(frameVersion,'1');
   const keys=await cache.keys();
   for(const old of keys.slice(0,-3)){await cache.delete(old);localStorage.removeItem(old.url)}
  }catch{}finally{fittingWrites.delete(key)}
 })();
 previewWrites.add(pending);
 pending.finally(()=>previewWrites.delete(pending));
}
function existingFrame(key){
 const frame=fittingFrames.get(key);
 if(frame)return rememberFrame(key,frame);
 const profile=window.pokerWeeklyPortrait?.fullFrame;
 if(profile&&profile.compact===G.compactHallArt&&key===frameKey(profile.look)){
  const art=profile.ref.deref();
  if(art)return rememberFrame(key,art);
 }
}
const encodedFrames=new WeakMap();
function pngFrame(art){
 return encodedFrames.get(art)||new Promise(resolve=>art.toBlob(blob=>{
  if(blob)encodedFrames.set(art,blob);
  resolve(blob);
 },'image/png'));
}
async function hallFrameURL(art){
 try{
  const blob=await pngFrame(art);
  return await new Promise((resolve,reject)=>{
   const reader=new FileReader();
   reader.onload=()=>resolve(reader.result);
   reader.onerror=reject;
   reader.readAsDataURL(blob);
  });
 }catch{return art.toDataURL()}
}
const hallCharacterArtCache=new Map();
window.pokerPrepareHallCharacter=function(garage,firstFrame=false){
 const look=G.savedLoadout(garage&&garage.loadout,garage&&garage.stats),key=JSON.stringify(look);
 if(hallCharacterArtCache.has(key))return hallCharacterArtCache.get(key);
 const signature=frameKey(look);
 const cached=existingFrame(signature);
 const renderFrame=()=>Promise.all([
  wardrobeSource.naturalWidth?wardrobeSource:wardrobeSource.decode().then(()=>wardrobeSource),
  G.loadWardrobe(look),
  look.helmet==='none'?Promise.resolve():new Promise((resolve,reject)=>{const image=G.loadHelmet(true,look.visor,true,look.helmet);if(image.naturalWidth)return resolve();image.addEventListener('load',resolve,{once:true});image.addEventListener('error',reject,{once:true});})
 ]).then(([image])=>rememberFrame(signature,G.renderCharacter(image,look)));
 const ready=cached?Promise.resolve(cached):garage?.accountId?restoreOrRender(signature,renderFrame):renderFrame();
 // A new villa can draw the native canvas while the reusable PNG is encoding.
 const pending=ready.then(async art=>{
  const url=await hallFrameURL(art);
  // No preparatory work on the entry path, or on memory-constrained phones.
  if(garage?.accountId&&!document.hidden&&(navigator.deviceMemory||4)>=4&&(navigator.hardwareConcurrency||4)>=4){
   setTimeout(()=>idleFrame(()=>persistFrame(signature,art)),1600);
  }
  return url;
 }).catch(error=>{hallCharacterArtCache.delete(key);throw error;});
 hallCharacterArtCache.set(key,pending);while(hallCharacterArtCache.size>4)hallCharacterArtCache.delete(hallCharacterArtCache.keys().next().value);
 if(firstFrame){pending.catch(()=>{});return ready}
 return pending;
};
window.pokerPaintGarageRoom=function(world,garage){if(!world)return;const room=world.closest('.player-hall__room');const fit=()=>{if(!world.isConnected){if(world._garageResize)world._garageResize.disconnect();return;}const scale=Math.min(.76,Math.max(.5,(room.clientWidth-32)/(world.offsetWidth*.44)));const scaleValue=String(scale),panValue=(-43+2.5*scale)+'%';if(room.style.getPropertyValue('--garage-scale')!==scaleValue)room.style.setProperty('--garage-scale',scaleValue);if(room.style.getPropertyValue('--garage-pan')!==panValue)room.style.setProperty('--garage-pan',panValue);};fit();if(!world._garageResize&&typeof ResizeObserver!=='undefined'){world._garageResize=new ResizeObserver(fit);world._garageResize.observe(room);}const look=G.savedLoadout(garage&&garage.loadout,garage&&garage.stats);if(room.dataset.space==='garage'){
 if(look.villaKit?.interior===8)room.dataset.garageSunset='true';
 else delete room.dataset.garageSunset;
 const paintGarage=()=>{if(!world.isConnected||room.dataset.space!=='garage')return;const shelf=world.querySelector('.garage-shelf-inventory'),shelfKey=JSON.stringify({progress:room.dataset.levelProgress,loadout:look,stats:garage&&garage.stats});if(shelf&&shelf._garagePaintKey!==shelfKey){shelf._garagePaintKey=shelfKey;shelf._garage=garage;const slots=G.rewardShelfSlots({stats:garage?.stats},{displayCompleted:true}).slice(0,3);shelf.innerHTML=window.pokerGarageShelf(garage,Number(room.dataset.levelProgress),slots);paintShelf(shelf,{...garage,rewardSlots:slots});}const slot=room.dataset.garageVehicle;
 const imported=room.dataset.adminGarage==='true'&&({'1':'mustang-gt500','2':'bmw-e60'})[slot];
 const canvas=world.querySelector('.player-hall__parked-kart');
 if(imported)paintSavedVehicle(canvas,{...G.defaults,...garage?.importedCars?.[imported],roadLevel:look.roadLevel},{transport:imported});
 else if(!slot||['0','5','6','7'].includes(slot)){
 let preview=look;
 if(slot==='0'&&room.dataset.previewVehicle){
  const [id,style]=room.dataset.previewVehicle.split(':');
  const villaKit={...look.villaKit};
  for(const key of ['vehicle','paint','edition','royalCoupe'])delete villaKit[key];
  if(style&&['vehicle','paint','edition','royalCoupe'].includes(style))villaKit.vehicle=villaKit[style]=Number(id);
  preview={...look,villaKit};
 }
 paintSavedVehicle(canvas,preview,{transport:({'5':'bicycle','6':'scooter','7':'hoverboard'})[slot]||'kart',bicycle:garage?.bicycle?.loadout,scooter:garage?.scooter?.loadout});}};
 const revision=(world._garagePaintRevision||0)+1;world._garagePaintRevision=revision;
 // Let the camera finish before canvas pixel processing and wardrobe composition.
 requestAnimationFrame(()=>{const current=()=>world.isConnected&&world._garagePaintRevision===revision;const animations=world.getAnimations().filter(a=>a.playState==='running');if(animations.length)Promise.all(animations.map(a=>a.finished.catch(()=>{}))).then(()=>{if(current())paintGarage();});else if(current())paintGarage();});
}const character=world.querySelector('.player-hall__character');if(character){const lookKey=JSON.stringify(look);if(character._garageLookKey===lookKey)return;character._garageLookKey=lookKey;character.dataset.wardrobeHat=look.hat;const revision=(character._garageRevision||0)+1;character._garageRevision=revision;const current=()=>character.isConnected&&character._garageRevision===revision;window.pokerPrepareHallCharacter(garage).then(src=>{if(current()){character.src=src;character.style.opacity='1';}}).catch(()=>{if(current())character._garageLookKey=null;});}
};

// Atelier: a local fitting room. Never write preview-only clothing to the server.
// One GPU rig for the visible fitting room. Keep portraits, save data and exports at rest.
let fittingGPU,releaseFittingTimer;
function releaseIdleFitting(){
 clearTimeout(releaseFittingTimer);
 releaseFittingTimer=setTimeout(()=>{
  fittingGPU?.dispose?.();
  fittingGPU=undefined;
 },3000);
}
function createFittingGPU(){
 const surface=typeof OffscreenCanvas==='function'?new OffscreenCanvas(1,1):document.createElement('canvas');
 const gl=surface.getContext('webgl2',{alpha:true,antialias:false,depth:false,premultipliedAlpha:true});
 if(!gl)return null;
 const program=gl.createProgram();
 function shader(type,source){
  const s=gl.createShader(type);
  gl.shaderSource(s,'#version 300 es\nprecision highp float;\nuniform vec4 pose,face,hand,gear,action;\n'+source);
  gl.compileShader(s);
  if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));
  gl.attachShader(program,s);gl.deleteShader(s);
 }
 shader(gl.VERTEX_SHADER,`
 in vec2 point;
 out vec2 uv;
 mat2 rotate(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
 void main(){
  uv=point;
  vec2 p=point*vec2(342.,522.);
  float x=p.x-171.,y=p.y,side=sign(x);
  if(action.w>0.){
   p=rotate(.028*pose.y+.045*action.x)*(p-vec2(171.,147.))+vec2(171.,147.);
   p.y+=pose.x*3.-action.x*7.;
   p+=(p-vec2(171.,261.))*.075;
   float tips=smoothstep(278.,436.,p.y);
   p.y-=tips*(4.+3.*sin(p.x*.095))*(1.+sin(pose.w*2.7));
   p.x+=tips*side*3.*sin(pose.w*2.4);
  }else{
   float stance=1.-smoothstep(275.,451.,y);
   float chest=smoothstep(66.,127.,y)*(1.-smoothstep(157.,291.,y));
   float skull=1.-smoothstep(105.,144.,y);
   float lift=1.-smoothstep(96.,281.,y);
   float wrist=x<0.?hand.x:hand.y;
   float arm=smoothstep(abs(wrist-171.)-24.,abs(wrist-171.)-7.,abs(x))*
    smoothstep(151.,hand.z,y)*(1.-smoothstep(hand.z+43.,hand.z+78.,y));
   float reach=action.x*max(0.,action.y*side);
   float flick=sin(pose.w*1.72+side)*.5;
   vec2 pivot=vec2(wrist,hand.z);
   vec2 joint=rotate(side*(.047*flick+.12*reach))*(p-pivot)-(p-pivot);
   float fingers=smoothstep(hand.z+20.,hand.z+50.,y);
   joint.y-=fingers*(1.6+sin((p.x-wrist)*.48))*(.55+flick+reach);
   p+=arm*(joint+vec2(side*(1.6*flick+4.*reach),1.2*flick-7.*reach));
   p.x+=pose.y*stance*(1.2-.4*smoothstep(130.,270.,y))+x*chest*(.012*pose.x+.012*action.z);
   p.y+=(-2.2*pose.x-2.*action.z)*lift+.011*x*pose.y*chest+1.15*abs(pose.y)*stance;
   vec2 neck=vec2(171.,99.);
   p+=skull*((rotate(pose.z)*(point*vec2(342.,522.)-neck))-(point*vec2(342.,522.)-neck)+vec2(.8*face.z,action.x*3.6));
  }
  gl_Position=vec4(p.x/171.-1.,1.-p.y/261.,0.,1.);
 }`);
 shader(gl.FRAGMENT_SHADER,`
 in vec2 uv;
 out vec4 result;
 uniform sampler2D photo;
 vec3 metal(float m){
  return m>2.5?vec3(.78,.89,1.):m>1.5?vec3(1.,.79,.39):vec3(.84,.9,.94);
 }
 float flash(vec2 delta,float size){
  vec2 d=abs(delta)/size;
  return exp(-dot(d,d)*2.)+.38*exp(-min(d.x,d.y)*12.-max(d.x,d.y)*.9);
 }
 void main(){
  vec2 p=uv*vec2(342.,522.);
  vec2 sampleAt=uv;
  float lid=0.;
  if(face.x>0. && abs(p.y-face.y)<5.){
   vec2 d=vec2(abs(p.x-171.)-face.x,p.y-face.y);
   float eye=1.-smoothstep(.66,1.,length(d/vec2(5.1,2.65)));
   sampleAt.x-=face.z*.86*eye/342.;
   sampleAt.y-=action.x*.85*eye/522.;
   lid=eye*smoothstep(d.y-.65,d.y+.65,-3.6+7.3*face.w);
  }
  vec4 col=texture(photo,sampleAt);
  if(lid>0.){
   vec4 skin=texture(photo,vec2(uv.x,(face.y-3.4)/522.));
   col=mix(col,skin*vec4(.84,.80,.78,1.),lid);
  }
  if(gear.w>0. && (abs(p.y-hand.z)<52. || abs(p.y-hand.w)<8.)){
   float t=pose.w;
   float shine=0.;
   if(gear.x>0.)shine+=flash(p-vec2(hand.x-4.+sin(t*3.)*2.,hand.z),1.6)*pow(max(0.,sin(2.4*t)),8.);
   if(gear.y>0.)shine+=flash(p-vec2(hand.y-4.,hand.z-2.),2.1)*pow(max(0.,sin(2.4*t+.45)),8.);
   if(gear.z>0.)shine+=flash(p-vec2(hand.y+3.,hand.w),1.45)*pow(max(0.,sin(2.9*t-1.)),10.);
   bool ring=gear.z>0.&&abs(p.y-hand.w)<10.;
   float m=ring?gear.z:p.x<171.?gear.x:gear.y;
   col.rgb+=metal(m)*shine*col.a;
   if(action.w>0.&&(gear.z>0.||gear.x>0.)){
    vec2 d=p-vec2(171.,gear.z>0.?261.:hand.z);
    vec2 q=d/(gear.z>0.?vec2(20.,18.):vec2(69.,12.));
    float sweep=q.x+q.y*.38-1.6*sin(t*1.52-.6);
    float gate=(1.-smoothstep(.42,1.,length(q)))*smoothstep(.2,.82,max(col.r,col.b));
    col.rgb+=metal(max(gear.z,gear.x))*gate*exp(-sweep*sweep*26.)*.28;
    if(gear.z>0.)col.rgb+=vec3(.66,.83,1.)*flash(d-vec2(-7.,-6.),2.3)*pow(max(0.,sin(t*2.9+.7)),16.);
   }
  }
  bool lens=face.x<0.&&abs(p.y-58.)<7.;
  if(lens||gear.y>0.&&abs(p.y-hand.z+2.)<7.){
   vec2 d=lens?vec2(p.x-172.-sign(p.x-172.)*10.,p.y-58.):p-hand.yz+vec2(0,2);
   float k=d.x+.42*d.y-11.*sin(.94*pose.w-.8);
   col.rgb+=vec3(.13,.15,.17)*exp(-k*k*.22)*(1.-smoothstep(4.,7.,length(d)))*col.a;
  }
  result=col;
 }`);
 gl.linkProgram(program);
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
 gl.useProgram(program);
 const loc=Object.fromEntries(['pose','face','hand','gear','action'].map(k=>[k,gl.getUniformLocation(program,k)]));
 const grid=[],triangles=[],w=86,h=132;
 for(let j=0;j<=h;j++)for(let i=0;i<=w;i++){
  grid.push(i/w,j/h);
  if(i<w&&j<h){const a=j*(w+1)+i,b=a+w+1;triangles.push(a,b,a+1,b,b+1,a+1)}
 }
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(grid),gl.STATIC_DRAW);
 const point=gl.getAttribLocation(program,'point');
 gl.vertexAttribPointer(point,2,gl.FLOAT,false,0,0);gl.enableVertexAttribArray(point);
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(triangles),gl.STATIC_DRAW);
 gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
 for(const key of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,key,gl.CLAMP_TO_EDGE);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
 gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
 let current;
 draw.dispose=()=>{
  gl.getExtension('WEBGL_lose_context')?.loseContext();
  surface.width=surface.height=1;
 };
 return draw;
 function draw(state,t){
  if(gl.isContextLost())return false;
  const {source,canvas,eyes,hands,metals,side,tailor,close,nod,turn}=state;
  if(current!==state.id){
   current=state.id;
   surface.width=canvas.width;surface.height=canvas.height;gl.viewport(0,0,canvas.width,canvas.height);
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,source);
   gl.uniform4fv(loc.gear,metals);gl.uniform4fv(loc.hand,hands);
  }
  if(source.pendant&&!state.reach){
   const {paint,left,top}=source.pendant;
   const angle=.049*Math.sin(1.63*t-.42)+.018*Math.sin(2.83*t);
   gl.texSubImage2D(gl.TEXTURE_2D,0,left,top,gl.RGBA,gl.UNSIGNED_BYTE,paint(angle));
  }
  if(state.reach){
   const frame=t<2.1?state.reach(t):source;
   gl.texSubImage2D(gl.TEXTURE_2D,0,frame===source?0:state.reach.left,0,gl.RGBA,gl.UNSIGNED_BYTE,frame);
   // Highlights are bound to resting wrist coordinates.
   gl.uniform4fv(loc.gear,frame===source?metals:[0,0,0,0]);
   if(frame===source)state.reach=null;
  }
  const sin=Math.sin,breath=sin(t*1.63+.14*sin(.7*t)),weight=.78*sin(.94*t)+.21*sin(t*1.8);
  // Lead with the eyes, settle the shoulders and wrist a moment later.
  const pulse=u=>sin(Math.PI*Math.min(1,Math.max(0,u)))**2;
  const reaction=pulse((t-.09)/1.65),glance=pulse(t/1.26);
  const down=nod*reaction,tilt=turn*glance;
  const gaze=.73*Math.tanh(3*sin(1.43*t))*(1.-glance)+1.15*(side*glance+tilt);
  const blink=Math.max(...[1.33,4.87,8.94,9.34,13.4,16.57].map(x=>Math.max(0,1-Math.abs(t%19-x)/.145)));
  gl.uniform4f(loc.pose,breath,weight,.009*sin(1.14*t)+.042*tilt+.026*side*reaction,t);
  gl.uniform4f(loc.face,...eyes,gaze,Math.min(1,blink*1.55));
  gl.uniform4f(loc.action,side?reaction:down,side,tailor?reaction:0,close?1:0);
  gl.clear(gl.COLOR_BUFFER_BIT);gl.drawElements(gl.TRIANGLES,triangles.length,gl.UNSIGNED_SHORT,0);
  const output=surface.transferToImageBitmap&&canvas.getContext('bitmaprenderer');
  if(output)output.transferFromImageBitmap(surface.transferToImageBitmap());
  else drawFittingStill(canvas,surface);
  return true;
 };
}
function drawFittingStill(canvas,source){
 const ctx=canvas.getContext('2d');
 if(ctx){ctx.clearRect(0,0,canvas.width,canvas.height);ctx.drawImage(source,0,0)}
 else createImageBitmap(source).then(bitmap=>{
  if(canvas.fittingSource===source)canvas.getContext('bitmaprenderer').transferFromImageBitmap(bitmap);
  else bitmap.close();
 });
}
// Apply once to the close-up only. Never write into a saved portrait or a shared frame.
function salonDetail(source,slot){
 const hand=['watch','ring','bracelet'].includes(slot);
 const band=hand?[0,1]:slot==='shoes'?[.72,1]:slot==='pants'?[.38,.95]:
  slot==='carry'?[.35,1]:['gloves','belt'].includes(slot)?[.28,.78]:
  ['hat','hair','helmet','glasses'].includes(slot)?[0,.34]:[.06,.62];
 const {width:w,height:h}=source,top=Math.floor(h*band[0]),height=Math.ceil(h*band[1])-top;
 const cv=document.createElement('canvas');cv.width=w;cv.height=h;
 cv.motionHands=source.motionHands;cv.pendant=source.pendant;
 const ctx=cv.getContext('2d');ctx.drawImage(source,0,0);
 const im=ctx.getImageData(0,top,w,height),d=im.data,src=d.slice();
 const micro=slot==='shoes'?.61:['suit','pants','hat','belt'].includes(slot)?.43:hand?.08:.2;
 const r=hand?1:2,dx=4*r,dy=w*dx;
 for(let y=r;y<height-r;y++){
  const fade=Math.min(1,y/20,(height-y)/20);
  for(let p=y*w*4+dx,end=(y+1)*w*4-dx;p<end;p+=4){
   if(Math.min(src[p+3],src[p+3-dx],src[p+3+dx],src[p+3-dy],src[p+3+dy])<250)continue;
   if(!hand&&Math.min(src[p-1],src[p+7],src[p+3-w*4],src[p+3+w*4])<250)continue;
   const q=p+1,v=src[q];
   const edge=v-(src[q-dx]+src[q+dx]+src[q-dy]+src[q+dy])*.25;
   // Enhance local weave, seams and laces without creating halos at cutouts.
   const coarse=v-(src[q-4]+src[q+4]+src[q-w*4]+src[q+w*4])*.25;
   const gain=fade*Math.max(-12,-v*.14,Math.min(12,(255-v)*.19,edge*(hand?.34:.53)+coarse*micro));
   d[p]+=gain;d[q]+=gain;d[p+2]+=gain;
  }
 }
 ctx.putImageData(im,0,top);
 return cv;
}
// Split a posed sleeve at the actual transparent seam. Keep the cuff and
// fingers rigid, foreshorten the forearm as the elbow folds toward the viewer.
function fittingReach(source,look,slot,hands,art){
 const glasses=slot==='glasses'&&look.glasses!=='none';
 const watch=slot==='watch'&&look.watch!=='none';
 const front=slot==='suit'&&look.suit!=='none';
 if(!(glasses||front||watch)||look.villaKit?.outfit!=null||
    (look.carry&&look.carry!=='none')||(look.gloves&&look.gloves!=='none'))return;
 const make=(w,h)=>{
  const cv=document.createElement('canvas');cv.width=w;cv.height=h;
  const c=cv.getContext('2d');c.imageSmoothingQuality='high';return c;
 };
 const probe=make(342,522);
 probe.drawImage(source,0,0,342,522);
 const pixels=probe.getImageData(0,0,342,522).data;
 const arms=[],s=source.width/342,r=source.height/522;
 for(const dir of glasses||watch?[1]:[1,-1]){
  const alpha=(x,y)=>pixels[4*(y*342+(dir===1?x:341-x))+3];
  const wrist=hands[2],cx=dir===1?hands[1]:342-hands[0];
  const seams=[];let gap=0;
  const elbow=glasses?165:181;
  const half=art?({bodySlim:12,bodyNormal:16,bodyBelly:19}[look.body]):20;
  // Follow the channel between hip and sleeve rather than the gaps between fingers.
  const outside=y=>{
   let x=Math.min(341,Math.round(cx+42));
   while(x>cx-11&&alpha(x,y)<48)x--;
   return x;
  };
  let bottom=wrist+20;
  while(bottom<339&&outside(bottom)>cx-8)bottom++;
  if(bottom<wrist+27||bottom>=339)return;
  bottom+=2;
  const ex=outside(elbow)-half+1,radius=half;
  if(Math.abs(ex-cx)>30)return;
  let cut=cx-half-4;
  for(let y=bottom+3;y>=elbow-32;y--){
   const aim=Math.min(cx-half-2, outside(Math.min(y,wrist))-2*half-1);
   let best=Infinity,next=cut;
   for(let x=Math.round(aim)-12;x<=Math.round(aim)+9;x++){
    if(x>cx-half+(y>wrist+6?-2:1))continue;
    const cost=Math.abs(x-aim)+Math.abs(x-cut)*.55+alpha(x,y)*.32+(alpha(x-1,y)+alpha(x+1,y))*.06;
    if(cost<best){best=cost;next=x}
   }
   cut=next;seams[y]=cut;
   if(y>wrist-12&&y<wrist+14&&alpha(cut,y)<64)gap++;
  }
  if(gap<5)return;
  // Restore a continuous trouser edge where a thumb touches the hip.
  let edge=Math.round(cx-half);
  while(edge>171&&alpha(edge,bottom+1)<45)edge--;
  for(let y=wrist+5;y<=bottom+3;y++)if(alpha(seams[y],y)>45)seams[y]=Math.min(seams[y],edge+1);
  // Don't pick up the bottom of the jacket with the thumb.
  for(let y=wrist-18;y<=wrist+5;y++)seams[y]=Math.min(seams[y],seams[wrist-19]+2);
  for(let y=elbow+32;y>=elbow-32;y--)seams[y]=Math.max(seams[y],ex-radius-Math.max(0,y-elbow)*.27);
  for(let y=elbow-14;y<wrist+5;y++)seams[y]=Math.min(seams[y],seams[y-1]+1);
  for(let y=wrist+4;y>elbow-15;y--)seams[y]=Math.min(seams[y],seams[y+1]+1);
  const boundary=new Path2D();
  boundary.moveTo(342,elbow-32);
  for(let y=elbow-32;y<=bottom+3;y++)boundary.lineTo(seams[y]||cut,y);
  boundary.lineTo(342,bottom+3);boundary.closePath();
  const origin=Math.floor((ex-radius-30)*s);
  const arm=make(source.width-origin,Math.ceil((bottom+4)*r));
  arm.translate(-origin,0);
  arm.scale(s,r);arm.clip(boundary);
  arm.beginPath();arm.arc(ex,elbow,radius,Math.PI,2*Math.PI);
  arm.lineTo(ex+radius+7,elbow+24);arm.lineTo(342,elbow+24);
  arm.lineTo(342,346);arm.lineTo(171,346);arm.lineTo(171,elbow+24);
  arm.lineTo(ex-radius-7,elbow+24);arm.clip();
  if(dir<0){arm.translate(342,0);arm.scale(-1,1)}
  arm.drawImage(source,0,0,342,522);
  // Exclude the faint rectangular matte outside the moving hand.
  const part=arm.getImageData(0,0,arm.canvas.width,arm.canvas.height);
  for(let i=3;i<part.data.length;i+=4)if(part.data[i]<36)part.data[i]=0;
  // Model the rounded cross-section using the actual sleeve and palm contours.
  const {width,data}=part;
  for(let y=Math.floor((elbow-radius)*r);y<part.height;y++){
   let a=y*width,b=a+width-1;
   while(a<b&&!data[a*4+3])a++;
   while(b>a&&!data[b*4+3])b--;
   for(let j=a;j<b;j++){
    const x=2*(j-a)/(b-a)-1;
    const light=1.09-.46*x*x+.16*x;
    for(let i=j*4;i<j*4+3;i++)data[i]*=light;
   }
  }
  arm.putImageData(part,0,0);
  arms.push({dir,elbow,ex,cx,radius,boundary,arm:arm.canvas,bottom,wrist,origin:origin/s});
 }
 // Upload only the moving region. The original texture retains the legs and feet.
 const left=glasses?Math.floor(70*s):0;
 const c=make(source.width-left,Math.ceil(350*r));
 const render=t=>{
  c.setTransform(1,0,0,1,-left,0);c.clearRect(0,0,source.width,source.height);c.drawImage(source,0,0);
  for(const {dir,elbow,ex,cx,radius,boundary,arm,bottom,wrist,origin} of arms){
   const u=Math.min(1,Math.max(0,Math.min(t,2.1-t)*1.28)),f=u*u*(3-2*u);
   if(!f)continue;
   const press=Math.sin(Math.PI*Math.min(1,Math.max(0,(t-.78)/.54)))**2;
   const tx=glasses?(art?193:189)-press*2:watch?162:174-press*3;
   const ty=glasses?(art?60:40)-press*3:watch?148-press*6:
    214+(dir===1?-13:13)-press*4;
   const joint=wrist-10,palm=bottom-joint;
   const rest=Math.atan2(ex-cx,joint-elbow);
   const length=Math.hypot(cx-ex,joint-elbow);
   const angle=Math.atan2(ex-tx,ty-elbow);
   const swing=rest+(angle-rest)*f;
   const depth=Math.max(.16,1+((Math.hypot(ex-tx,ty-elbow)-palm)/length-1)*f-.36*Math.sin(Math.PI*f));
   c.save();c.scale(s,r);
   if(dir<0){c.translate(342,0);c.scale(-1,1)}
   c.save();c.clip(boundary);c.beginPath();
   c.arc(ex,elbow,radius,Math.PI,0,true);
   c.lineTo(ex+radius+7,elbow-18);c.lineTo(342,elbow-18);
   c.lineTo(342,346);c.lineTo(171,346);c.lineTo(171,elbow);c.clip();c.clearRect(0,0,342,522);c.restore();
   c.shadowColor='rgba(20,9,3,'+.32*f+')';c.shadowBlur=4*s*f;c.shadowOffsetY=5*r*f;
   c.translate(ex,elbow);c.rotate(swing);
   c.save();c.scale(1,depth);c.rotate(-rest);
   c.drawImage(arm,0,0,arm.width,joint*r,origin-ex,-elbow,342-origin,joint);c.restore();
   c.translate(0,length*depth);c.shadowColor='rgba(20,9,3,'+.57*f+')';c.rotate(rest*(f-1));c.scale(1-.12*f,1);
   c.drawImage(arm,0,(joint-4)*r,arm.width,arm.height-(joint-4)*r,origin-cx,-4,342-origin,arm.height/r-joint+4);
   c.restore();
  }
  return c.canvas;
 };
 render.left=left;
 return render;
}
function fitMotion(canvas,source,look,slot,close=false,gesture=slot){
 canvas.stopFitting?.();
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 canvas.fittingSource=source;canvas.commitLens?.();canvas.dispatchEvent(new Event('portrait-ready'));
 if(canvas.width!==source.width||canvas.height!==source.height){canvas.width=source.width;canvas.height=source.height}
 if(reduce.matches){drawFittingStill(canvas,source);return}
 const body=['bodySlim','bodyNormal','bodyBelly'].indexOf(look.body);
 const art=!!source.motionHands||source.width===1026;
 const left=art?[106,91,67][body]:[67,66,59][body];
 const hands=close?[175,170,slot==='bracelet'?208:195,261]:source.motionHands||[left,342-left,art?273:258,art?301:287];
 const worn=k=>look[k]&&look[k]!=='none';
 const hide=close||worn('helmet')||worn('glasses')||[2,4,15].includes(Number(look.atelier?.split(',')[0]));
 // Negative eye spacing selects the aviator reflections instead of eyelids.
 const eyes=[!close&&source.motionHands&&['aviatorGold','wayfarerBlack','tortoise','final_miami_glasses'].includes(look.glasses)?-1:hide?0:art?9.8:11.6,art?58:37];
 const side=!gesture||!worn(slot)||worn('gloves')?0:slot==='bracelet'||(slot==='ring'&&look.ring==='monthChampion')?-1:['watch','ring'].includes(slot)?1:0;
 const metals=['bracelet','watch','ring'].map(k=>{
  if(close&&slot!==k)return 0;
  let id=look[k];
  if(k==='ring'&&look.villaJewels?.ring!=null)id=look.villaJewels.gold?'gold':'silver';
  if(k==='bracelet'&&look.villaKit?.seriesBand!=null)id='gold';
  if(!id||id==='none'||/bath_bracelet|garden_bracelet|fisherman_bracelet/.test(id))return 0;
  return /gold|ruby|emerald|month|bronze|rose|royal|DayDate/i.test(id)?2:/silver|diamond|polaris/i.test(id)?3:1;
 });
 const nod=['shoes','pants','belt'].includes(slot)?1:slot==='necklace' ? .55 : 0;
 const turn=['glasses','hair','hat','helmet'].includes(slot)?(slot==='glasses'?-1:1):0;
 const state={id:Symbol(),canvas,source,eyes,hands,metals:[...metals,+metals.some(Boolean)],side,nod,turn,tailor:['suit','body','outfits','gloves'].includes(slot),close};
 if(!close&&gesture&&source instanceof HTMLCanvasElement){
  try{state.reach=fittingReach(source,look,gesture,hands,art)}
  catch(e){console.warn('Sleeve rig unavailable',e)}
 }
 let raf,start,last=-Infinity;
 function stop(){cancelAnimationFrame(raf);delete canvas.stopFitting;releaseIdleFitting()}
 canvas.stopFitting=stop;
 function tick(now){
  if(!canvas.isConnected){stop();return}
  if(reduce.matches){drawFittingStill(canvas,source);stop();return}
  if((!canvas.motionPaused||start===undefined) && !document.hidden && now-last>=32 && canvas.getClientRects().length){
   const dialogs=document.querySelectorAll('dialog[open]');
   if(dialogs.length&&!dialogs[dialogs.length-1].contains(canvas.getRootNode().host||canvas)){raf=requestAnimationFrame(tick);return}
   clearTimeout(releaseFittingTimer);
   start??=now;last=now;
   try{
    if(fittingGPU===undefined)fittingGPU=createFittingGPU();
    if(!fittingGPU?.(state,(now-start)/1000)){drawFittingStill(canvas,source);stop();return}
   }catch(error){console.warn('Wardrobe motion',error);drawFittingStill(canvas,source);stop();return}
  }
  raf=requestAnimationFrame(tick);
 }
 // Present the full-quality still before compiling the first WebGL program.
 if(fittingGPU===undefined){
  if(typeof createImageBitmap==='function'&&typeof OffscreenCanvas==='function'&&canvas.getContext('bitmaprenderer')){
   createImageBitmap(source).then(bitmap=>{
    if(canvas.stopFitting!==stop){bitmap.close();return}
    canvas.getContext('bitmaprenderer').transferFromImageBitmap(bitmap);
   }).catch(()=>{}).finally(()=>{if(canvas.stopFitting===stop)raf=requestAnimationFrame(()=>{raf=requestAnimationFrame(tick)})});
  }else{
   drawFittingStill(canvas,source);raf=requestAnimationFrame(()=>{raf=requestAnimationFrame(tick)});
  }
 }else tick(performance.now());
}

window.pokerMountGarageWorkshop=function(root,garage,self,onSave,imported){if(!root)return;
const importedKinds=imported?G.importedCarUpgradeKinds(imported.transport):null;
const recipes=G.themedOutfits.filter(o=>!o.hidden).sort((a,b)=>b.level-a.level);
const outfitKeys=new Set([...recipes,...G.outfitSets].flatMap(o=>Object.entries(o.pieces).map(([k,v])=>k+':'+v)));
const token=++sequence,stats=G.stats(garage&&garage.stats),catalog=G.catalog(stats).filter(i=>outfitKeys.has(i.key)||!G.temporarilyHiddenWardrobeItem(i)&&(G.curatedWardrobeItem(i)||G.archivedWardrobeItem(i,stats.level)||garage?.loadout?.[i.kind]===i.id||G.defaults[i.kind]===i.id)),original=imported?{...G.defaults,...garage?.importedCars?.[imported.transport]}:G.savedLoadout(garage?.loadout,stats);let outfitBefore=null,draft={...original},section=root.dataset.focus||'kart',kind=section==='outfits'?'outfits':G.groups[section]?section:section==='tools'?'suit':'paint',pending=false,notice='',renderedKind=null,bodyPreview=true,watchDetail=true;
const chassisDrafts={};
let category=['outfits','hair','body','hat','helmet','suit','pants','patch','shoes','glasses','watch','necklace','ring','bracelet','gloves','carry','belt'].includes(kind)?'character':'car';
const carFamilies={body:{title:'Кузов',kinds:['chassis','paint','trim','frontBumper','rearBumper','sideSkirts','spoiler','fenders','mirrors','windshield','glassTint']},wheels:{title:'Колёса',kinds:['wheels','wheelSize','tyreWidth','tyres']},tech:{title:'Техника',kinds:['brakes','suspension','nitrous','turbine','exhaust']},interior:{title:'Салон',kinds:['seat','upholstery','steering','pedals']},decor:{title:'Декор',kinds:['plates','vinyl','light','headlights','cards','chips','badge']}};
if(importedKinds){for(const [id,family] of Object.entries(carFamilies)){family.kinds=family.kinds.filter(k=>importedKinds.includes(k));if(!family.kinds.length)delete carFamilies[id];}}
const familyOf=k=>Object.keys(carFamilies).find(id=>carFamilies[id].kinds.includes(k))||'body';let carFamily=familyOf(kind);const familyChoices={};
function carMenu(){return Object.fromEntries(carFamilies[carFamily].kinds.map(k=>[k,k==='plates'?'Номера':G.groups[k]]));}
const wardrobeFamilies={
 body:{title:'Персонаж',kinds:['hair','body']},
 clothes:{title:'Одежда',kinds:['suit','pants','shoes','hat','patch']},
 jewelry:{title:'Аксессуары',kinds:['glasses','watch','necklace','ring','bracelet','carry','helmet','gloves','belt']},
 outfits:{title:'Образы',kinds:['outfits']},
 rewards:{title:'Награды',kinds:['outfits']}
};
const wardrobeChoices={};
let rewardMode=false;
function wardrobeFamily(){if(kind==="outfits"&&rewardMode)return "rewards";return Object.keys(wardrobeFamilies).find(id=>wardrobeFamilies[id].kinds.includes(kind))||'clothes';}
const wardrobeIcons={
 body:'M4 21q0-7 8-7t8 7z M12 2a5 5 0 1 0 .01 10A5 5 0 0 0 12 2',
 clothes:'M8 3q4 5 8 0l6 3-2 5-3-1v11H7V10l-3 1-2-5z',
 rewards:'M6 3h12v5a6 6 0 0 1-12 0z M6 5H2q0 7 5 7m11-7h4q0 7-5 7 M12 14v6m-5 1h10',
 jewelry:'M2 8l5-5h10l5 5-10 13z M2 8h20 M7 3l5 18 5-18',
 head:'M7 22v-5l-3-5h2V9a7 7 0 1 1 14 0v4l-3 4v5 M7 19l5-2',
 outfits:'M2 7l10-5 10 5-10 5z M2 12l10 5 10-5 M2 17l10 5 10-5'
};
function wardrobeFamilyMenu(){
 return '<nav class="garage-car-families garage-wardrobe-families" aria-label="Группы гардероба">'+Object.entries(wardrobeFamilies).filter(([,f])=>!f.hidden).map(([id,f])=>
 '<button type="button" data-wardrobe-family="'+id+'" aria-pressed="'+(wardrobeFamily()===id)+'"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"><path d="'+wardrobeIcons[id]+'"/></svg>'+f.title+'</button>').join('')+'</nav>';
}
let clothingType='',expanded=false,filterMode='all',outfitPage='outfits';
// The normal rail, the archive and complete sets all use the same validated choices.
function visibleChoice(i){
 if(category!=='character')return true;
 const archive=G.archivedWardrobeItem(i,stats.level);
 if(filterMode==='archive')return archive||i.id===G.defaults[i.kind];
 if(archive)return selected(i)||installed(i);
 return G.curatedWardrobeItem(i)||outfitKeys.has(i.key)||installed(i);
}
const sets=G.outfitSets.filter(s=>Object.entries(s.pieces).every(([k,id])=>catalog.some(i=>i.kind===k&&i.id===id)));
const inSet=i=>sets.some(s=>s.pieces[i.kind]===i.id)||G.themedOutfits.some(s=>s.pieces[i.kind]===i.id);
function changed(){return !!draft.clearWear||prizeChanged()||JSON.stringify(draft.honorGear)!==JSON.stringify(original.honorGear)||G.characterFields.some(k=>draft[k]!==original[k]);}
function blocked(){if(prizeChanged()&&draft.villaKit?.outfit!=null&&!granted(draft.villaKit.outfit))return {metric:'honor',title:prizeTitles[draft.villaKit.outfit],condition:prizeCondition(draft.villaKit.outfit)};return catalog.find(i=>G.characterFields.includes(i.kind)&&selected(i)&&!i.unlocked&&i.id!==original[i.kind]);}
function condition(i){return ['achievement','honor'].includes(i.metric)?i.condition||'За достижение':i.target+' ур.';}
function updateSave(){
 const save=root.querySelector('[data-save]'),reset=root.querySelector('[data-reset]');
 if(!save)return;
 const lock=blocked(),invalid=root.querySelector('[data-patch-text][aria-invalid=true]');
 save.disabled=pending||!changed()||!!lock||!!invalid;
 if(reset)reset.disabled=pending||!changed();
 save.textContent=pending?'Сохраняем…':lock?'🔒 '+condition(lock):invalid?'Проверьте надпись':'Сохранить';
}
// An entry award starts a fitting, never a save. Keep the original loadout
// so cancelling, switching sets and reverting work just like a manual fitting.
root.previewLevelReward=plan=>{
 if(!self||pending||kind!==plan.focus)return;
 if(kind==='paint'){
  const reward=catalog.find(i=>i.kind==='paint'&&i.key===plan.wearable?.key&&i.unlocked);
  if(!reward)return;
  draft={...draft,paint:reward.id};
  if(reward.personalized)Object.assign(orbit,{yaw:.19,pitch:.16,zoom:1.28});
  notice='Предпросмотр · цвет ещё не сохранён';
  render();
  root.querySelector('[data-choice="'+reward.key+'"]')?.scrollIntoView({block:'nearest',inline:'center'});
  return;
 }
 if(category!=='character')return;
 if(plan.outfit)rememberOutfit();
 draft=G.previewLevelReward(original,stats,plan);if(plan.outfit){equipPrize(null);fitClothes()}
 filterMode='all';clothingType='';outfitPage='outfits';watchDetail=true;
 notice='Примерка · изменения ещё не сохранены';
 render();
 const choice=plan.wearable?.key||'outfits:'+plan.outfit?.outfit;
 const selectedButton=Array.from(root.querySelectorAll('[data-choice]')).find(el=>el.dataset.choice===choice);
 selectedButton?.scrollIntoView({block:'nearest',inline:'center'});
};
function equipPrize(id,platinum=false){
 draft.villaKit={...draft.villaKit};
 delete draft.villaKit.outfit;delete draft.villaKit.platinum;
 if(id!=null){
  draft.villaKit.outfit=id;
  if(platinum)draft.villaKit.platinum=id;
 }
}
const prizeTitles=['Плащ','Форма','1000','Мантия','Нокаут 500','Гонщик','Шуба','Royal','Кожаная куртка'];
function prizeCondition(id){return id===8?'10 побед':id===7?'Победа в Royal':'Победа · '+['Пн','Вт','Ср','Чт','Пт','Сб','Вс'][id]}
function granted(id){return garage?.grants?.includes(id+':outfit')}
function prizeChanged(){return ['outfit','platinum'].some(k=>draft.villaKit?.[k]!==original.villaKit?.[k])}
function rememberOutfit(){
 if(!outfitBefore)outfitBefore={...Object.fromEntries(G.characterFields.map(k=>[k,draft[k]])),villaKit:draft.villaKit};
}
function trySet(set){
 if(!self||pending)return;
 rememberOutfit();equipPrize(null);Object.assign(draft,{hat:'none',glasses:'none',helmet:'none',patch:'none',atelier:''},set.pieces);fitClothes();
 expanded=false;watchDetail=false;notice='';render();
}
root.addEventListener('villa-preset',e=>{
 const preset=G.roadLooks.find(o=>o.level===e.detail);
 if(preset&&category==='character')trySet({pieces:{helmet:'none',hat:'none',...preset.pieces}});
});
function mountCollection(){
 if(!self||!['suit','pants','shoes'].includes(kind)||!draft[kind]||draft[kind]==='none')return;
 const count=set=>Object.entries(set.pieces).filter(([k,id])=>draft[k]===id).length;
 const set=sets.filter(o=>o.pieces[kind]===draft[kind]).sort((a,b)=>count(b)-count(a))[0];
 if(!set||count(set)===Object.keys(set.pieces).length)return;
 const btn=document.createElement('button');
 btn.className='wardrobe-set';
 btn.textContent=watchDetail?'♠ Примерить комплект ›':'Комплект ›';
 btn.setAttribute('aria-label','Примерить комплект');
 btn.onclick=()=>trySet(set);
 root.querySelector('.garage-character-stage').append(btn);
}
function chooseCategory(next){
 if(pending)return;
 [kind,clothingType]=next.split(':');wardrobeChoices[wardrobeFamily()]=kind;filterMode='all';
 watchDetail=!['suit','body','outfits'].includes(kind);notice='';render();
}
function pickRegion(event){
 const canvas=event.target;
 if(!canvas.matches('.garage-character-photo')||category!=='character'||pending)return;
 if(expanded){expanded=false;render();return;}
 if(watchDetail&&['watch','ring','bracelet'].includes(kind))return;
 const r=canvas.getBoundingClientRect(),scale=Math.min(r.width/canvas.width,r.height/canvas.height);
 const w=canvas.width*scale,h=canvas.height*scale;
 const x=(event.clientX-r.left-(r.width-w)/2)/w;
 const topAligned=getComputedStyle(canvas).objectPosition.split(' ')[1]==='0%';
 const y=(event.clientY-r.top-(topAligned?0:(r.height-h)/2))/h;
 if(x<0||x>=1||y<0||y>=1||!canvas.fittingSource?.getContext?.('2d')?.getImageData(x*canvas.width,y*canvas.height,1,1).data[3])return;
 const offset=h-w*1.5,py=(y*h-offset)/(w*1.5);
 chooseCategory(py<.045&&draft.hat!=='none'&&kind!=='hair'?'hat':py<.063?'hair':py<.108?'glasses':py<.19?'hair':
 py>.42&&py<.64&&(x<.3||x>.7)?(x<.3?'bracelet':py>.54?'ring':'watch'):
 py<.25&&Math.abs(x-.5)<.09?'necklace':py<.49?'suit':py<.86?'pants':'shoes');
}
root.addEventListener('click',pickRegion);
const hallDialog=root.closest('dialog');
if(hallDialog){
 const onCancel=e=>{
  if(!root.isConnected){hallDialog.removeEventListener('cancel',onCancel);return;}
  if(category!=='character')return;
  e.preventDefault();
  root.querySelector('[data-garage-close]')?.click();
 };
 hallDialog.addEventListener('cancel',onCancel);
}
function mountDrawer(){
 const nav=root.querySelector('.garage-wardrobe-families');
 const handle=document.createElement('button');
 handle.className='wardrobe-grip';handle.setAttribute('aria-expanded',String(expanded));
 handle.setAttribute('aria-label',expanded?'Свернуть каталог':'Развернуть каталог');
 nav.before(handle);
 root.classList.toggle('is-open-catalog',expanded);
 const toggle=next=>{
  const list=root.querySelector('.garage-options');
  const first=[...list.children].find(el=>!el.hidden&&el.getBoundingClientRect()[expanded?'bottom':'right']>list.getBoundingClientRect()[expanded?'top':'left']+6);
  expanded=next;root.classList.toggle('is-open-catalog',next);
  handle.setAttribute('aria-expanded',String(next));handle.setAttribute('aria-label',next?'Свернуть каталог':'Развернуть каталог');
  if(first){const a=first.getBoundingClientRect(),b=list.getBoundingClientRect();if(next)list.scrollTop+=a.top-b.top-5;else list.scrollLeft+=a.left-b.left-10;}
 };
 let start=null;
 handle.onclick=()=>toggle(!expanded);
 handle.onpointerdown=e=>{start=e.clientY;handle.setPointerCapture(e.pointerId)};
 handle.onpointercancel=()=>{start=null};
 handle.onpointerup=e=>{
  if(start!==null&&Math.abs(e.clientY-start)>20){
   toggle(e.clientY<start);handle.onclick=null;setTimeout(()=>{handle.onclick=()=>toggle(!expanded)},350);
  }
  start=null;
 };
}
function atelierSelection(){
 // Derive the closest recipe from actual inventory IDs, without persisting previews.
 if(G.atelierIds(draft))return G.atelierIds(draft);
 const list=[...recipes,
  ...Array(10).fill(null),...G.outfitSets];
 const index=list.findIndex(o=>o&&o.pieces.suit===draft.suit);
 if(index<0)return null;
 return ['hat','suit','pants','shoes'].map(field=>{
  const matches=o=>o&&(o.pieces[field]||'none')===draft[field];
  // A bare head must not inherit the level of a different themed outfit.
  const neutral=field==='hat'&&draft.hat==='none'?list.findIndex((o,i)=>i>=26&&matches(o)):-1;
  const found=matches(list[index])?index:neutral>=0?neutral:list.findIndex(matches);
  return found<0?index:found;
 });
}
const owner=self&&garage?.accountId;
const localKey='twoaces.closet.v1.'+encodeURIComponent(!self?'visitor':owner||window.__pokerTelegramAuth?.user?.id||stats.ownerNickname||'device');
// Per-account, device-local history. A first visit establishes the inventory baseline.
const piecesOf=v=>Object.fromEntries(G.characterFields.map(k=>[k,v[k]??G.defaults[k]??'']));
const collection=catalog.filter(i=>!G.temporarilyHiddenWardrobeItem(i)&&G.characterFields.includes(i.kind)&&i.id!==G.defaults[i.kind]&&i.id!=='none'&&G.curatedWardrobeItem(i));
const ownedKeys=collection.filter(i=>i.unlocked).map(i=>i.key);
for(let id=0;id<9;id++)if(granted(id))ownedKeys.push('cup:'+id);
const collectionTotal=collection.length+9;
const historyKey=localKey+'.history';
let history={recent:[],fresh:{}};
function saveHistory(){
 if(!owner||category!=='character')return;
 try{localStorage.setItem(historyKey,JSON.stringify(history))}catch{}
}
function rememberWear(v){
 if(!owner||category!=='character')return;
 const entry={pieces:piecesOf(v),prize:v.villaKit?.outfit??null};
 const same=x=>x.prize===entry.prize&&JSON.stringify(x.pieces)===JSON.stringify(entry.pieces);
 history.recent=[entry,...history.recent.filter(x=>!same(x))].slice(0,9);
 saveHistory();
}
if(owner&&category==='character'){
 try{
  const prev=JSON.parse(localStorage.getItem(historyKey));
  if(Array.isArray(prev?.owned)){
   const last=new Set(prev.owned);
   for(const key of ownedKeys){
    const time=last.has(key)?prev.fresh?.[key]:Date.now();
    if(time>Date.now()-7*86400000)history.fresh[key]=time;
   }
   history.recent=(prev.recent||[]).filter(x=>x?.pieces&&typeof x.pieces==='object');
  }
 }catch{}
 history.owned=ownedKeys;rememberWear(original);
}
const emptyBook=()=>({looks:[],stars:[],room:0});
let notebook=emptyBook(),base=null,folded=false,syncing=false,dirty=false;
const online=!!owner&&category==='character'&&typeof window.pokerSocialRequest==='function';
function readBook(key){
 try{
  const n=JSON.parse(localStorage.getItem(key));
  if(n&&Array.isArray(n.looks)&&Array.isArray(n.stars)&&[0,1,2].includes(n.room))return n;
 }catch{}
}
if(self){
 base=readBook(localKey+'.remote');
 const prior=readBook(localKey);
 const telegram=window.__pokerTelegramAuth?.user?.id;
 const legacyKey=telegram||stats.ownerNickname;
 const legacy=legacyKey&&readBook('twoaces.closet.v1.'+encodeURIComponent(legacyKey));
 notebook=prior||legacy||base||emptyBook();
}
function storeBook(){
 try{
  localStorage.setItem(localKey,JSON.stringify(notebook));
  if(base)localStorage.setItem(localKey+'.remote',JSON.stringify(base));
  return true;
 }catch{return false}
}
function mergeBook(remote){
 const old=base||emptyBook();
 const stars=new Set(notebook.stars);
 for(const key of old.stars)if(!remote.stars.includes(key))stars.delete(key);
 for(const key of remote.stars)if(!old.stars.includes(key))stars.add(key);
 const looks=remote.looks.filter(l=>!old.looks.some(o=>o.name===l.name)||notebook.looks.some(n=>n.name===l.name));
 for(const look of notebook.looks){
  const identical=l=>l.name===look.name&&G.characterFields.every(k=>(l.pieces[k]||'')===(look.pieces[k]||''));
  if(old.looks.some(identical)||looks.some(identical))continue;
  let name=look.name;
  for(let i=2;looks.some(l=>l.name===name);i++)name=look.name.slice(0,25)+' ('+i+')';
  looks.unshift({...look,name});
 }
 return {looks,stars:[...stars],room:notebook.room===old.room?remote.room:notebook.room};
}
async function synchronize(refresh=false){
 if(!online||syncing)return;
 syncing=true;
 try{
  const send=payload=>window.pokerSocialRequest('player-hall',{action:'wardrobe',owner,...payload});
  let remote=(!refresh&&base)||(await send({})).notebook||{...emptyBook(),version:0};
  for(let attempt=0;attempt<6;attempt++){
   notebook=mergeBook(remote);base=remote;dirty=false;
   storeBook();
   if(root.isConnected&&token===sequence){
    root.dataset.salon=notebook.room;
    const button=root.querySelector('.ac-room');
    if(button)button.textContent=roomNames[notebook.room]+'  ›';if(kind==='outfits'&&outfitPage==='saved'&&!root.querySelector('dialog[open]'))render();
    root.querySelectorAll('.ac-star').forEach(el=>{
     const active=notebook.stars.includes(el.closest('.garage-option')?.querySelector('[data-choice]')?.dataset.choice);
     el.textContent=active?'♥':'♡';el.setAttribute('aria-pressed',active);el.setAttribute('aria-label',active?'Убрать из избранного':'В избранное');
    });
   }
   if(JSON.stringify(notebook)===JSON.stringify({looks:remote.looks,stars:remote.stars,room:remote.room}))return;
   const result=await send({notebook,version:remote.version});
   remote=result.notebook;
   if(!result.conflict){
    base=remote;if(!dirty)notebook={looks:remote.looks,room:remote.room,stars:remote.stars};storeBook();
    if(!dirty)return;
   }
  }
  throw Error();
 }catch{
  if(root.isConnected&&token===sequence){
   const status=root.querySelector('[role=status]')||root.querySelector('.ac-bar');
   if(status){
    const retry=document.createElement('button');retry.type='button';retry.textContent='Ошибка синхронизации · Повторить';
    retry.onclick=()=>{retry.remove();synchronize()};status.append(retry);
   }
  }
 }finally{syncing=false}
}
function persist(next){
 const previous=notebook;notebook=next;
 if(!storeBook()&&!online){notebook=previous;window.alert('Нет доступа к памяти устройства. Изменения не сохранены.');return false}
 dirty=true;synchronize();return true;
}
const roomNames=['Клуб','Галерея','Сейф'];
if(online)synchronize(true);
const tier=i=>/royal/i.test(i.id+' '+i.title)?'Royal':['achievement','honor'].includes(i.metric)?'Трофей':i.target>=75?'Легенда':i.target>=40?'Эпик':i.target>=15?'Редкая':'Базовая';
function mountJewelView(){
 const id=draft[kind];
 if(!(kind==='watch'&&id==='rolexDayDate'||kind==='ring'&&id==='monthChampion'))return;
 const item=catalog.find(i=>i.kind===kind&&i.id===id);
 if(!item)return;
 const btn=document.createElement('button');
 btn.type='button';btn.className='garage-jewel-open';btn.textContent='3D';btn.setAttribute('aria-label','Рассмотреть в 3D · '+item.title);
 root.querySelector('.garage-character-stage').append(btn);
 btn.onclick=event=>{
  event.stopPropagation();
  const modal=document.createElement('dialog');
  modal.className='garage-jewel';
  modal.innerHTML='<form method="dialog"><button aria-label="Закрыть">✕</button></form><small>ДВА ТУЗА · ГАРДЕРОБ</small><h2>'+esc(item.title)+'</h2><div><img alt=""></div><p role="status"></p><footer hidden><button aria-label="Уменьшить">−</button><button aria-label="Увеличить">+</button></footer>';
  document.body.append(modal);
  const area=modal.querySelector('div'),photo=area.firstChild,status=modal.querySelector('p'),controls=modal.querySelector('footer');
  const source=kind==='watch'?'./assets/player-hall/wardrobe/summer/rolexDayDate.webp':'./assets/player-hall/wardrobe/summer/ring-photo-monthChampion-v2.webp';
  let view;
  const owner=root.closest('dialog'),close=()=>modal.close();
  owner?.addEventListener('close',close);
  modal.onclose=()=>{owner?.removeEventListener('close',close);view?.dispose();modal.remove();};
  modal.showModal();
  async function load(retry=false){
   status.textContent='Загружаем 3D…';
   photo.src=source;
   try{
    const [module]=await Promise.all([retry?import('./garage-jewels.mjs?v=1&retry='+Date.now()):import('./garage-jewels.mjs?v=1'),photo.decode()]);
    if(!modal.open)return;
    const canvas=document.createElement('canvas');
    area.append(canvas);
    view=module.exhibit(canvas,id,photo);
    photo.hidden=true;
    status.textContent='Проведите пальцем, чтобы повернуть';
    controls.hidden=false;
    controls.firstChild.onclick=()=>view.zoom(.55);
    controls.lastChild.onclick=()=>view.zoom(-.55);
   }catch(error){
    area.querySelector('canvas')?.remove();
    status.innerHTML='3D недоступно. <button>Повторить</button>';
    status.querySelector('button').onclick=()=>load(true);
   }
  }
  load();
 };
}
// Display-only looks. Never route a runway selection through draft or onSave.
function showCollection(ui){
 const modal=document.createElement('dialog');
 modal.className='ac-panel ac-runway';
 modal.setAttribute('aria-label','Показ образов');
 modal.innerHTML='<div></div><div><canvas></canvas></div><div><span role="status"></span></div><div></div>';
 root.append(modal);
 const [top,scene,nav,sizes]=modal.children,cv=scene.firstChild,title=nav.firstChild;
 const outfits=[null,...recipes,...G.outfitSets],reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const current={...draft},owner=root.closest('dialog');
 let body=current.body,index=0,revision=0,movie,light,playing=!reduce.matches;
 const close=()=>modal.close();
 const detach=new MutationObserver(()=>{if(!modal.isConnected)close()});
 detach.observe(root,{childList:true});
 function sync(){
  const run=playing&&!document.hidden;
  if(!run&&movie&&!movie.currentTime)movie.currentTime=1250;
  for(const a of [movie,light])if(a)run?a.play():a.pause();
  cv.motionPaused=!run;
  toggle.textContent=playing?'Ⅱ Пауза':'▶ Пуск';
 }
 const toggle=ui(top,'',()=>{playing=!playing;sync()});
 ui(top,'Закрыть',close);
 function move(delta){
  index=(index+delta+outfits.length)%outfits.length;
  load();
 }
 nav.prepend(ui(nav,'‹',()=>move(-1)));
 nav.firstChild.setAttribute('aria-label','Предыдущий образ');
 ui(nav,'›',()=>move(1)).setAttribute('aria-label','Следующий образ');
 for(const [id,label] of G.bodyTypes)ui(sizes,id==='bodyBelly'?'Плотный':label,()=>{body=id;load()});
 function stop(){
  movie?.cancel();light?.cancel();movie=light=null;
  cv.stopFitting?.();
 }
 function motionChange(){playing=!reduce.matches;load()}
 modal.onclose=()=>{
  stop();detach.disconnect();owner?.removeEventListener('close',close);
  document.removeEventListener('visibilitychange',sync);
  reduce.removeEventListener('change',motionChange);
  modal.remove();
 };
 owner?.addEventListener('close',close);
 document.addEventListener('visibilitychange',sync);
 reduce.addEventListener('change',motionChange);
 modal.showModal();
 load();
 async function load(){
  const token=++revision,set=outfits[index];
  const id=index<=recipes.length?index-1:26+G.outfitSets.indexOf(set);
  const look=set?{...G.defaults,...set.pieces,atelier:Array(4).fill(id).join(','),body}:{...current,body};
  stop();sync();cv.style.visibility='hidden';
  title.textContent='Загружаем…';
  title.onclick=null;
  G.bodyTypes.forEach(([key],i)=>sizes.children[i].setAttribute('aria-pressed',String(key===body)));
  const live=()=>modal.open&&modal.isConnected&&revision===token;
  try{
   await Promise.all([wardrobeSource.decode(),G.loadWardrobe(look),look.helmet!=='none'?G.loadHelmet(true,look.visor,true,look.helmet).decode():null]);
   if(!live())return;
   const art=G.renderCharacter(wardrobeSource,look);
   cv.style.visibility='';
   fitMotion(cv,art,look,'');
   title.textContent=set?index+' / '+(outfits.length-1)+' · '+set.title:'Текущая примерка';
   // Pan the whole composed frame. Coordinates are relative to the actual bitmap.
   const wrist=look.watch&&look.watch!=='none'&&look.gloves==='none';
   const x=art.motionHands?.[1]/342||({bodySlim:.80,bodyNormal:.81,bodyBelly:.84}[body]);
   const target=wrist?[x,.518,2.18]:look.necklace!=='none'?[.5,.30,1.9]:
    index%3===2?[.5,.79,1.64]:[.5,.26,1.68];
   const [cx,cy,z]=target;
   const view=k=>'scale('+k+') translate('+((.5-cx)*100)+'%,'+((.5-cy)*100)+'%)';
   const wide={transform:'none',opacity:1},ease='cubic-bezier(.32,0,.19,1)';
   movie=cv.animate(reduce.matches?[wide,wide]:[
    {...wide,opacity:0},{...wide,offset:.06},{...wide,offset:.21,easing:ease},
    {transform:view(z),offset:.47},{transform:view(z*1.035),offset:.68,easing:ease},
    {...wide,offset:.91},{...wide,opacity:0}
   ],{duration:7000,fill:'both'});
   if(!reduce.matches)light=scene.animate([{filter:'brightness(1)'},{filter:'brightness(1.07) saturate(1.05)',offset:.47},{filter:'brightness(1)'}],7000);
   movie.onfinish=()=>{if(live()&&playing)move(1)};
   sync();
  }catch{
   if(live()){
    stop();title.textContent='Не загрузилось';
    ui(title,'Повторить',load);
   }
  }
 }
}
function closet(){
 const stage=root.querySelector('.garage-character-stage');
 if(!stage)return;
 const $=s=>root.querySelector(s);
 root.classList.add('garage-workshop');
 root.dataset.salon=notebook.room;
 mountJewelView();
 ensureSalonStyle();
 root.classList.toggle('folded',folded);
 const ui=(parent,title,action,cls='')=>{
  const el=document.createElement('button');el.type='button';el.className='ac '+cls;el.textContent=title;
  el.onclick=e=>{e.preventDefault();e.stopPropagation();if(!pending)action(el)};
  parent.append(el);return el
 };
 const layer=document.createElement('div');layer.className='ac-tools';stage.append(layer);
 const btn=ui(layer,roomNames[notebook.room]+'  ›',()=>show('room'),'ac-room');
 const header=$('.garage-workshop__header');
 header.querySelector('[data-garage-close]').before(ui(header,'▶ Показ',()=>showCollection(ui),'ac-show'));
 const before=ui(layer,'Сравнить',()=>show('compare'),'ac-compare');
 before.disabled=!changed();
 ui(stage,folded?'Показать вещи':'⌄',()=>{folded=!folded;expanded=false;render()},'ac-fold').setAttribute('aria-label',folded?'Показать вещи':'Свернуть вещи');
 const footer=$('.garage-workshop__footer');
 const bar=document.createElement('div');bar.className='ac-bar';footer.prepend(bar);
 ui(bar,'♡',()=>show('stars'),'ac-stars').setAttribute('aria-label','Избранное');
 ui(bar,'Мои образы',()=>show('looks'));
 const map=new Map(catalog.map(i=>[i.key,i]));
 const worn=(k,id)=>original[k]===id;
 const ok=pieces=>Object.entries(pieces).every(([k,id])=>worn(k,id)||id===G.defaults[k]||['patchText','atelier','visor'].includes(k)||map.get(k+':'+id)?.unlocked);
 const wear=pieces=>{
  if(!self||pending)return;
  Object.assign(draft,pieces);if(!pieces.villaKit&&['suit','hat','pants','glasses','shoes','helmet','patch'].some(k=>k in pieces))equipPrize(null);if(!pieces.atelier||!G.atelierIds(draft))fitClothes();expanded=folded=watchDetail=false;bodyPreview=false;
  notice='Примерка';render()
 };
 function favorite(el,key){
  const active=notebook.stars.includes(key);
  el.textContent=active?'♥':'♡';el.setAttribute('aria-pressed',active);el.setAttribute('aria-label',active?'Убрать из избранного':'В избранное');
 }
 for(const button of root.querySelectorAll('.garage-option [data-choice]')){
  const item=map.get(button.dataset.choice);
  if(!item)continue;
  const card=button.closest('.garage-option');
  card.dataset.tier=tier(item);
  const title=button.querySelector('strong');
  if(title)title.title=item.title;
  const action=button.querySelector('.garage-option-action');
  if(action)action.textContent=history.fresh[item.key]&&!installed(item)?'Новое':!item.unlocked?condition(item):installed(item)?'Надето':selected(item)?'Примерка':tier(item);
  if(item.id==='none'||!self)continue;
  if(inSet(item)){
   const gem=document.createElement('span');gem.className='ac-gem';gem.title='Входит в коллекцию';gem.textContent='♦';gem.setAttribute('aria-label',gem.title);card.append(gem)
  }
  const star=ui(card,'♡',el=>{
   const stars=notebook.stars.includes(item.key)?notebook.stars.filter(k=>k!==item.key):[item.key,...notebook.stars];
   if(persist({...notebook,stars}))favorite(el,item.key)
  },'ac-star');
  favorite(star,item.key)
 }
 const lock=blocked();
 if(lock){
  const alert=document.createElement('span');alert.setAttribute('role','status');alert.className='ac-lock';
  alert.textContent=lock.title+' · '+(lock.condition||condition(lock));stage.append(alert)
 }
 const detail=watchDetail&&['watch','ring','bracelet'].includes(kind);
 const focus=detail?'hand':!watchDetail?'all':kind==='shoes'?'feet':['hat','glasses','hair','helmet'].includes(kind)?'face':kind==='pants'?'legs':
  kind==='carry'&&draft.carry==='spadeCane'?'cane':['carry','gloves','belt'].includes(kind)?kind:'chest';
 const camera=$('.garage-character-photo');
 stage.dataset.focus=camera?.dataset.lens||'all';
 // Commit the crop with the matching texture, including the independent hand camera.
 if(camera)camera.commitLens=()=>{
  const old=camera.dataset.lens;camera.dataset.lens=focus;
  stage.dataset.focus=focus;
  camera.reveal?.cancel();
  if(focus!=='all'&&!matchMedia('(prefers-reduced-motion: reduce)').matches)
   camera.reveal=camera.animate([{scale:old===focus?'.975':'.91',opacity:.86},{scale:'1',opacity:1}],{duration:460,easing:'cubic-bezier(.2,.7,.21,1)'});
 };
 function show(page){
  const panel=document.createElement('dialog');panel.className='ac-panel';panel.dataset.salon=notebook.room;
  root.append(panel);
  const close=()=>panel.close();
  panel.onclose=()=>{panel.remove();if(kind==='outfits'&&outfitPage==='saved'&&!root.querySelector('dialog[open]')&&token===sequence)render()};
  panel.onclick=e=>{e.stopPropagation();if(e.target===panel)close()};
  const section=document.createElement('section');panel.append(section);
  const caption=document.createElement('h2');caption.textContent=({compare:'Сравнение',share:'Показать образ',recent:'Недавно надевал',looks:'Мои образы',stars:'Избранное',room:'Интерьер'})[page];
  section.append(caption);ui(caption,'×',close,'ac-x').setAttribute('aria-label','Закрыть');
  const label=t=>{const p=document.createElement('p');p.textContent=t;section.append(p);return p};
  const go=tab=>{close();show(tab)};
  const row=(name,meta,fn)=>{
   const b=ui(section,'',fn,'ac-row');b.innerHTML='<strong>'+esc(name)+'</strong><small>'+esc(meta)+'</small>';return b
  };
  if(page==='room'){
   roomNames.forEach((name,j)=>{
    const b=ui(section,name+(j===notebook.room?'  ✓':''),()=>{if(persist({...notebook,room:j})){close();root.dataset.salon=j;btn.textContent=name+'  ›'}},'ac-backdrop');
    b.style.backgroundPosition=j*50+'% center'
   })
  }
  if(page==='compare'||page==='share'){
   const grid=document.createElement('div');grid.className='ac-portraits';section.append(grid);
   const preview=async(v,title)=>{
    const box=document.createElement('div'),cv=document.createElement('canvas');
    cv.width=640;cv.height=960;box.append(cv,title);grid.append(box);
    const look={...v};await Promise.all([G.loadWardrobe(look),wardrobeSource.decode()]);
    const art=G.renderCharacter(wardrobeSource,look);
    const c=cv.getContext('2d'),bg=c.createRadialGradient(320,370,60,320,500,630);
    bg.addColorStop(0,'#977549');bg.addColorStop(1,'#081813');c.fillStyle=bg;c.fillRect(0,0,640,960);
    c.imageSmoothingQuality='high';c.drawImage(art,10,15,620,930);
    return cv;
   };
   const status=label('Загружаем…');
   if(page==='compare'){
    Promise.all([preview(original,'Сейчас'),preview(draft,'Примерка')]).then(()=>status.remove()).catch(()=>status.textContent='Не удалось загрузить сравнение');
   }else{
    preview(draft,'').then(cv=>cv.toBlob(blob=>{
     if(!blob){status.textContent='Не удалось создать карточку';return}
     const file=new File([blob],'poker-manki.png',{type:'image/png'});
     status.textContent='Карточка показывает текущую примерку. Отправку выбираешь ты.';
     if(navigator.canShare?.({files:[file]}))ui(section,'Поделиться карточкой',()=>navigator.share({files:[file]}).catch(e=>{if(e.name!=='AbortError')status.textContent='Сохрани карточку и отправь её вручную.'}));
     ui(section,'Сохранить картинку',()=>{
      const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
     });
     if(owner&&typeof buildMiniAppStartLink==='function')ui(section,'Скопировать ссылку на профиль',async()=>{
      const url=buildMiniAppStartLink('player_profile_'+String(owner).replace(/[^A-Za-z0-9_-]/g,'_'));
      try{await navigator.clipboard.writeText(url);status.textContent='Ссылка скопирована. В профиле виден сохранённый образ.'}
      catch{const input=document.createElement('input');input.readOnly=true;input.value=url;section.append(input);input.select()}
     });
    })).catch(()=>status.textContent='Не удалось загрузить образ');
   }
  }
  if(page==='recent'){
   const recent=history.recent.slice(1);
   if(!recent.length)label('Здесь появятся предыдущие образы после сохранения на этом устройстве.');
   for(const {pieces,prize} of recent){
    const title=prizeTitles[prize]||map.get('suit:'+pieces.suit)?.title||'Базовый образ';
    const b=row(title,['pants','shoes','hat','watch'].map(k=>map.get(k+':'+pieces[k])?.title).filter(Boolean).join(' · '),()=>{
     close();equipPrize(prize);wear({...pieces,villaKit:draft.villaKit});
    });
    b.disabled=!ok(pieces)||(prize!=null&&!granted(prize));
   }
  }
  if(page==='looks'){
   if(self){
    const percent=Math.floor(100*ownedKeys.length/collectionTotal);
    label('Коллекция гардероба · '+ownedKeys.length+' из '+collectionTotal+' · '+percent+'%');
    const progress=document.createElement('progress');progress.max=collectionTotal;progress.value=ownedKeys.length;section.append(progress);
    const details=document.createElement('details'),summary=document.createElement('summary');
    summary.textContent='Прогресс по категориям';details.append(summary);section.append(details);
    const line=(name,n,total)=>{
     const text=document.createElement('p');text.textContent=name+' · '+n+' из '+total;details.append(text);
    };
    for(const k of G.characterFields){
     const rows=collection.filter(i=>i.kind===k);
     if(rows.length)line(G.groups[k],rows.filter(i=>i.unlocked).length,rows.length);
    }
    line('Призовые образы',ownedKeys.filter(key=>key.startsWith('cup:')).length,9);
    ui(section,'Недавно надевал',()=>go('recent'));
    ui(section,'Показать образ',()=>go('share'));
    if(changed())ui(section,'Вернуть сохранённый образ',()=>{close();draft={...original};outfitBefore=null;watchDetail=false;notice='';render()});
    ui(section,'Снять всё',()=>{
     close();const kit={...draft.villaKit};
     for(const k of ['outfit','platinum','watch','chain','shades','crown','seriesChain','seriesBand'])delete kit[k];
     draft={...draft,...piecesOf(G.defaults),body:draft.body,hair:draft.hair,villaKit:kit,villaJewels:undefined,honorGear:undefined,clearWear:true};
     outfitBefore=null;watchDetail=bodyPreview=folded=false;notice='Примерка · нажми «Сохранить» для подтверждения';render();
    });
   }
   label(online?'Мои образы · выбери образ для примерки':'На этом устройстве · выбери образ для примерки');
   const input=document.createElement('input');input.placeholder='Название образа';input.maxLength=32;section.append(input);
   const add=ui(section,'+ Запомнить текущий образ',()=>{
    const name=input.value.trim();if(!name){input.focus();return}
    if(notebook.looks.some(v=>v.name===name)){input.setCustomValidity('Такое имя уже есть');input.reportValidity();return}
    const pieces=Object.fromEntries(G.characterFields.map(k=>[k,draft[k]??G.defaults[k]??'']));
    if(persist({...notebook,looks:[{name,pieces,...(draft.villaKit?.outfit!=null?{prize:draft.villaKit.outfit}:{})},...notebook.looks]}))go(page)
   },'ac-add');
   input.oninput=()=>input.setCustomValidity('');
   input.onkeydown=e=>{if(e.key==='Enter')add.click()};
   add.disabled=!self||!!blocked();
   if(add.disabled)label('Сохраняются только доступные вещи.');
   notebook.looks.forEach(({name,pieces,prize},j)=>{
    const wrap=document.createElement('div');wrap.className='ac-pair';section.append(wrap);
    const b=row(name,ok(pieces)?['suit','pants','shoes'].map(k=>map.get(k+':'+pieces[k])?.title).filter(Boolean).join(' · '):'Есть недоступные вещи',()=>{close();equipPrize(prize);wear({...pieces,villaKit:draft.villaKit})});
    b.disabled=!ok(pieces)||(prize!=null&&!granted(prize));wrap.append(b);
    ui(wrap,'×',el=>{if(el.textContent==='×'){el.textContent='Удалить?';return}
     if(persist({...notebook,looks:notebook.looks.filter((_,k)=>k!==j)}))go(page)
    }).setAttribute('aria-label','Удалить '+name);
   })
  }
  if(page==='stars'){
   label(online?'Избранное · выбери вещь для примерки':'На этом устройстве · выбери вещь для примерки');
   const opts=notebook.stars.map(k=>map.get(k)).filter(Boolean);
   if(!opts.length)label('Нажми ♡ на карточке вещи — она появится здесь.');
   for(const i of opts){
    const b=row(i.title,[G.groups[i.kind],tier(i),i.unlocked?'Доступно':i.condition||condition(i)].join(' · '),()=>{
     close();kind=i.kind;clothingType='';filterMode='all';wear({[i.kind]:i.id})
    });b.dataset.tier=tier(i);
   }
  }
  panel.showModal()
 }
}

function styleWardrobe(){
 const header=root.querySelector('.garage-workshop__header>div');
 header.innerHTML='<h3>Гардероб</h3><span>♠ '+Number(stats.level||0)+' ур.</span>';
 const portrait=!['body','outfits'].includes(kind);
 root.dataset.wardrobeKind=kind;
 root.dataset.zoomable=String(portrait);
 root.dataset.portrait=String(portrait&&watchDetail);
 const zoom=root.querySelector('[data-watch-back]');
 if(kind==='ring'&&draft.gloves!=='none'&&draft.ring!=='none'){
  const hint=document.createElement('div');
  hint.className='garage-glove-hint';
  hint.textContent='Перчатки скрывают кольцо';
  if(self){
   const remove=document.createElement('button');
   remove.type='button';remove.textContent='Снять перчатки';remove.disabled=pending;
   remove.onclick=()=>{if(!pending){draft.gloves='none';notice='';render()}};
   hint.append(remove);
  }
  zoom.before(hint);
 }
 if(portrait)zoom.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="'+(watchDetail?'M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7':'M20 4l-7 7V5m0 6h6M4 20l7-7v6m0-6H5')+'"/></svg>'+(watchDetail?'В полный рост':'Крупный план');
 if(portrait)zoom.setAttribute('aria-label',zoom.textContent);
 mountCollection();
 root.querySelector('[data-garage-defaults]')?.remove();
 root.querySelector('[data-reset]')?.remove();
 for(const button of root.querySelectorAll('[data-choice]')){
   const action=button.querySelector('.garage-option-action');
   if(!action)continue;
   const key=button.dataset.choice;
   if(key.endsWith(':none'))button.querySelector('.garage-option-art').innerHTML='<svg class="wardrobe-hanger" viewBox="0 0 64 64" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M25 14a7 7 0 1 1 10 6l-3 2v3L6 44q-5 5 2 5h8m10 0h30q7 0 2-5L42 32M9 56L55 10"/></svg>';
   if(key==='hair:hairNatural')button.querySelector('strong').textContent='Классика';
   if(key==='suit:acesGoldTank')button.querySelector('strong').textContent='Два туза · Золото';
   if(key==='suit:acesIvoryTank')button.querySelector('strong').textContent='Клубная майка';
   if(key==='belt:none')button.querySelector('strong').textContent='Без пояса';
   const worn=installed({kind,id:key.slice(kind.length+1)});
   const locked=button.closest('.garage-option--locked');
   const item=catalog.find(i=>i.key===key);
   action.textContent=history.fresh[key]&&!worn?'Новое':locked?'🔒 '+(item?condition(item):'Закрыто'):worn?'✓':'';
   if(worn)action.setAttribute('aria-label','Сохранено');
   action.classList.toggle('is-worn',worn);
 }
}

function familyMenu(){return '<nav class="garage-car-families" aria-label="Основные категории машины">'+Object.entries(carFamilies).map(([id,f])=>'<button type="button" data-car-family="'+id+'" aria-pressed="'+(carFamily===id)+'">'+f.title+'</button>').join('')+'</nav>';}
let viewer=null,viewerHost=null,viewerLoading=false;const orbit={previewScale:.8742},characterOrbit={};let characterRevision=0,characterKey="",lastFitting;
function previewLook(){return imported?{...draft,transport:imported.transport}:draft;}
function paint(){const characterCanvas=root.querySelector('.garage-character-photo');if(characterCanvas){if(viewer){viewer.dispose();viewer=null;viewerHost=null;}const revision=++characterRevision,look={...draft};if(kind==='hair'&&!look.atelier&&(watchDetail||draft.hair!==original.hair)){look.hat='none';look.helmet='none'}if(kind==='body'&&bodyPreview&&!look.atelier){look.suit='none';look.pants='boxers';look.shoes='none';}
const full=!['hair','glasses','hat'].includes(kind)&&!(['watch','ring','bracelet'].includes(kind)&&watchDetail);
const signature=full&&frameKey(look);
const saved=full&&self&&signature===frameKey(original);
const load=()=>{const sourceReady=wardrobeSource.naturalWidth?Promise.resolve():new Promise((resolve,reject)=>{wardrobeSource.addEventListener('load',resolve,{once:true});wardrobeSource.addEventListener('error',reject,{once:true});});const helmetReady=look.helmet==='none'?Promise.resolve():new Promise((resolve,reject)=>{const image=G.loadHelmet(true,look.visor,true,look.helmet);if(image.naturalWidth)return resolve();image.addEventListener('load',resolve,{once:true});image.addEventListener('error',reject,{once:true});});return Promise.all([sourceReady,G.loadWardrobe({...look,detailBody:look.suit==='none'&&['hair','glasses','hat'].includes(kind),detailHand:['watch','ring','bracelet'].includes(kind)&&watchDetail}),helmetReady]);};
const hit=full&&existingFrame(signature);
const ready=hit?Promise.resolve(hit):saved&&!/Pendant|Bling|silverTag|spadeDiamond/.test(look.necklace)?restoreOrRender(signature,load):load();
ready.then(result=>{if(!characterCanvas.isConnected||revision!==characterRevision)return;const detail=['watch','ring','bracelet'].includes(kind)&&watchDetail;
// Compare the accepted frame only. Category navigation and stale decodes must not replay a gesture.
const gesture=lastFitting&&(draft[kind]!==lastFitting[kind]?kind:
 G.characterFields.some(k=>lastFitting[k]!==draft[k])?'outfits':'');
lastFitting={...draft};
if(detail){
 const detailArt=document.createElement('canvas');
 G.paintHandPreview(detailArt,look,kind);

 fitMotion(characterCanvas,salonDetail(detailArt,kind),look,kind,true,gesture);
 const wearing=look[kind]&&look[kind]!=='none';
 const label=kind==='bracelet'?'Правая рука с выбранным браслетом':kind==='watch'?'Рука с выбранными часами':'Рука с выбранным перстнем';
 const description=kind==='ring'&&look.gloves!=='none'?'Рука в перчатке':wearing?label:'Рука';
 characterCanvas.setAttribute('aria-label',description+' крупным планом');
}else{
 const art=result instanceof HTMLCanvasElement?result:G.renderCharacter(wardrobeSource,look,['hair' ,'glasses','hat'].includes(kind)?2:1);
 if(full){
  rememberFrame(signature,art);
  if(saved&&garage.accountId)persistFrame(signature,art);
 }
 fitMotion(characterCanvas,watchDetail?salonDetail(art,kind):art,look,gesture);characterCanvas.setAttribute('aria-label','Персонаж в выбранной одежде');}}).catch(()=>{if(characterCanvas.isConnected&&revision===characterRevision){const status=root.querySelector('[role="status"]');if(status)status.textContent='Не удалось загрузить изображение персонажа';}});return;}++characterRevision;const host=root.querySelector('.garage-3d-stage');if(!host)return;if(viewer&&viewerHost===host){viewer.update(previewLook());return;}if(viewerLoading)return;viewerLoading=true;host.textContent='Загружаем 3D-машину…';loadViewer().then(()=>window.pokerPrepareGarageVehicle?.(previewLook())).then(()=>{viewerLoading=false;if(!root.isConnected||token!==sequence)return;const current=root.querySelector('.garage-3d-stage');if(!current)return;if(viewer)viewer.dispose();viewerHost=current;current.textContent='';viewer=window.pokerCreateGarage3D(current,previewLook(),orbit);}).catch(e=>{viewerLoading=false;if(host.isConnected)host.textContent=e.message;});}
function plateFeedback(){const info=G.plateAvailability(draft.number,draft.region,stats.level);return '<p class="'+(info.allowed?'garage-plate-check--available':'garage-plate-check--blocked')+'">'+esc(info.message)+'</p><span>Ваш уровень: '+info.currentLevel+'. Например, доступен <strong>'+esc(info.example.number)+' · '+esc(info.example.region)+'</strong>.</span><button type="button" data-plate-example '+(!self?'disabled':'')+'>Использовать этот номер</button>';}
function targetCard(){const slot=G.rewardShelfSlots({stats,loadout:draft})[0],chosen=slot?.isTarget,t=slot?.selected;if(!t)return '<div class="garage-next"><strong>Все награды за уровни открыты</strong><p>Значки за достижения открываются отдельно.</p></div>';return '<div class="garage-next"><span>'+(chosen?'Твоя цель':'Ближайшее открытие')+'</span><strong>'+esc(t.title)+'</strong><p>'+esc(t.kind==='vehicle'?'Транспорт':t.outfit?'Образ':t.caption||G.groups[t.kind])+' · Уровень '+t.target+'</p><small>Сейчас уровень '+stats.level+' · осталось '+(t.target-stats.level)+' '+((t.target-stats.level)===1?'уровень':'ур.')+'</small></div>';}


function board(){const friend=garage&&garage.friendBest;return '<div class="garage-scoreboard"><span>ГОНКА МАНКИ</span><h3>Твой путь на трассе</h3><div class="garage-stat-grid"><div><b>'+stats.best.toLocaleString('ru-RU')+'</b><span>Личный рекорд</span></div><div><b>'+stats.runs+'</b><span>Заездов</span></div><div><b>'+stats.chips+'</b><span>Фишек</span></div></div>'+(friend?'<p class="garage-rival">Рекорд друга · '+esc(friend.name)+'<strong>'+Number(friend.best).toLocaleString('ru-RU')+' очков</strong><small>'+ (stats.best>friend.best?'Ты впереди на '+(stats.best-friend.best).toLocaleString('ru-RU')+' очков':stats.best===friend.best?'У вас одинаковый рекорд':'До его рекорда '+(friend.best-stats.best).toLocaleString('ru-RU')+' очков')+'</small></p>':'<p class="garage-muted">Рекорд друга появится после его подтверждённого заезда.</p>')+'<p class="garage-muted garage-counter-note">Заезды и фишки учитываются с появления гаража. Старый рекорд сохранён.</p>'+targetCard()+(self?'<details class="garage-goal-list"><summary>Выбрать следующую цель</summary>'+groupedRewards({stats},{lockedOnly:true,render:i=>i.kind==='vehicle'?'<p>'+esc(i.title)+' · '+i.target+' ур.</p>':'<button data-target="'+i.key+'" aria-pressed="'+(draft.target===i.key)+'"><strong>'+esc(i.title)+'</strong><span>'+esc(i.condition||i.caption+' · '+i.target+' ур.')+'</span></button>'})+'</details>':'')+(stats.best?'<div class="garage-race-trophy"><img src="./assets/player-hall/award-cup-v3.webp" alt="Кубок Poker21"> <span>Лучший заезд<strong>'+stats.best.toLocaleString('ru-RU')+' очков</strong></span></div>':'<p class="garage-muted">Детали открываются в мастерской автоматически.</p>')+'</div>';}

function upgradeIcon(kind){if(Object.values(carFamilies).some(f=>f.kinds.includes(kind)))return '<img src="./assets/player-hall/garage-icons/'+kind+'-v1.webp" alt="" width="36" height="36" decoding="async">';const wardrobeIcon=['outfits','hair','body','suit','pants','shoes','helmet','glasses','watch','necklace','ring','bracelet','gloves','hat','patch'].includes(kind);const paths={carry:'M3 8h18v13H3Z M8 8V4h8v4 M3 13h18',belt:'M2 8h20v8H2Z M9 6h6v12H9Z M12 8v8',chassis:'M7 3h10l3 8-6 10h-4L4 11Z M9 8h6v7H9Z',trim:'M4 7h16v10H4Z M4 10h16 M7 13h4 M15 13h2',frontBumper:'M3 8l3-3h12l3 3v9H3Z M3 11h18 M6 14h3 M15 14h3 M7 17v3 M17 17v3',rearBumper:'M3 9l2-4h14l2 4v9H3Z M3 12h5 M16 12h5 M9 13h6v3H9Z M5 18v3 M19 18v3',sideSkirts:'M2 14h20l-2 4H4Z M5 14l3-7h8l3 7 M8 18v2 M16 18v2',spoiler:'M2 5h20v4H2Z M7 9l-2 10 M17 9l2 10 M3 19h18',fenders:'M2 18v-4a10 10 0 0 1 20 0v4 M5 18v-4a7 7 0 0 1 14 0v4 M2 18h3 M19 18h3',mirrors:'M4 5h7v9H4a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3Z M11 10h3l5 9h3 M5 8h3',windshield:'M6 4h12l4 14H2Z M8 7l-2 7 M12 7l-2 7 M2 21h20',glassTint:'M6 4h12l4 14H2Z M9 4l-4 14 M14 4l-4 14 M19 7l-3 11',wheelSize:'M12 5a7 7 0 1 0 0 14 7 7 0 0 0 0-14 M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6 M2 3v18 M1 3h3 M1 21h3 M20 3h3 M20 21h3 M22 3v18',tyreWidth:'M6 4h12v16H6Z M9 4v16 M15 4v16 M2 12h4 M18 12h4 M3 10l-2 2 2 2 M21 10l2 2-2 2',tyres:'M7 3h10q4 9 0 18H7Q3 12 7 3Z M8 6l3 3-3 3 3 3-3 3 M16 6l-3 3 3 3-3 3 3 3',suspension:'M12 2v3 M7 5h10l-10 3 10 3-10 3 10 3H7 M12 17v5 M8 22h8',turbine:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18 M12 10l-2-6 M14 12l6-2 M12 14l2 6 M10 12l-6 2 M12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4',exhaust:'M3 5h6v7h7 M3 9h2v7h11 M16 10h5v8h-5Z M19 12v4',upholstery:'M4 3h16v18H4Z M4 8l5-5 M4 15L16 3 M7 21L20 8 M14 21l6-6 M4 8l13 13 M4 15l6 6 M9 3l11 11 M16 3l4 4',steering:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18 M12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4 M3 10l7 2 M21 10l-7 2 M12 14v7',plates:'M2 6h20v12H2Z M5 10h4v4H5Z M12 10h7 M12 14h4',cards:'M3 5l9-2 4 16-9 2Z M13 4h8v16h-6 M7 8l3 3-2 3-3-3Z',chips:'M3 8c0-5 18-5 18 0s-18 5-18 0Z M3 8v4c0 5 18 5 18 0V8 M3 12v4c0 5 18 5 18 0v-4 M7 11v4 M17 11v4',badge:'M12 2l8 4v6c0 5-8 10-8 10S4 17 4 12V6Z M8 11l3 3 5-6',hat:'M3 17h18 M6 17V9a6 6 0 0 1 12 0v8 M6 13h12',necklace:'M4 3v7a8 8 0 0 0 16 0V3 M12 18l3 3-3 2-3-2Z',ring:'M12 9a6 6 0 1 0 0 12 6 6 0 0 0 0-12 M8 5l2-3h4l2 3-4 4Z',patch:'M4 4h16v16H4Z M7 7h10v10H7Z M10 9l4 6 M14 9l-4 6',hair:'M6 3l12 18 M8 4l3-2 M10 7l3-2 M12 10l3-2 M14 13l3-2 M16 16l3-2',body:'M12 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4 M7 9l-2 8 M17 9l2 8 M8 8h8l-1 7 1 7 M9 15l-1 7',suit:'M8 3l4 3 4-3 4 4 2 14h-5L16 9v13H8V9L7 21H2L4 7Z M12 6v16',pants:'M7 3h10l2 19h-6l-1-13-1 13H5Z',shoes:'M4 12l3-7 5 2 1 6 7 3 2 5H2v-6Z M8 10l4 1 M7 13l5 1',helmet:'M5 20V11a7 7 0 0 1 14 0v9H5Z M5 10h14v5H5 M14 15v5',glasses:'M2 9h8l-1 7H3Z M14 9h8l-1 7h-6Z M10 11h4',watch:'M9 2h6v5 M9 17v5h6v-5 M12 6a6 6 0 1 0 0 12 6 6 0 0 0 0-12 M12 9v3l2 1',brakes:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18 M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8 M12 1v3 M12 20v3 M1 12h3 M20 12h3',nitrous:'M9 3h6 M10 3v4 M14 3v4 M8 9q4-4 8 0v12H8Z M10 12h4',pedals:'M4 8h6v13H4Z M14 3h6v18h-6Z M6 11h2 M6 15h2 M16 7h2 M16 11h2 M16 15h2',seat:'M8 3h5v10h5v7H6v-5h7 M6 20v2 M18 20v2',paint:'M5 17 17 3l4 4L9 21H5Z M13 7l4 4',vinyl:'M5 5h5L5 19H1Z M14 5h9l-5 14H9Z',wheels:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18 M12 12 7 5 M12 12l8-2 M12 12l4 8 M12 12l-7 6 M12 12l-8-2',light:'M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10 M12 1v3 M12 20v3 M1 12h3 M20 12h3 M4 4l2 2 M18 18l2 2 M4 20l2-2 M18 6l2-2',headlights:'M12 6v12H8a6 6 0 0 1 0-12Z M16 7h6 M16 12h6 M16 17h6'};const vector='<svg viewBox="0 0 24 24" aria-hidden="true"'+(wardrobeIcon?' data-garage-icon-fallback':'')+'><path d="'+(paths[kind]||'M4 5h16v14H4Z M8 9h8 M8 13h8 M8 17h4')+'"/></svg>';return wardrobeIcon?'<img data-garage-wardrobe-icon src="./assets/player-hall/wardrobe/icons/'+kind+'-v1.webp?v=20261017" alt="" width="36" height="36" decoding="async">'+vector:vector;}
function boardModeNow(){return section==='chips';}
function selected(i){if(i.kind==='outfits')return G.outfitSelected(draft,i.id);return i.kind==='badge'?(i.id==='none'?!draft.badges.length:draft.badges.includes(i.id)):draft[i.kind]===i.id;}
function installed(i){if(i.kind==='outfits')return G.outfitSelected(original,i.id);return i.kind==='badge'?(i.id==='none'?!original.badges.length:original.badges.includes(i.id)):original[i.kind]===i.id;}
function mountWardrobeFilter(){
 const nav=root.querySelector('.garage-categories'),list=root.querySelector('.garage-options');
 const names={hair:'Причёски',body:'Телосложение',suit:'Верх',pants:'Низ',patch:'Нашивки',hat:'Головные уборы',ring:'Кольца',carry:'В руку',necklace:'На шею',outfits:'За уровни',sets:'Клубные',saved:'Мои',cups:'Турнирные',royal:'Royal',levels:'За уровни',unique:'Уникальные'};
 const options=kind==='outfits'?rewardMode?['levels','cups','royal','unique']:['saved','sets','outfits','cups','royal']:wardrobeFamilies[wardrobeFamily()].kinds;
 const active=kind==='outfits'?outfitPage:clothingType?kind+':'+clothingType:kind;
 const tabs=document.createElement('div');
 tabs.className='wardrobe-subtabs';
 tabs.setAttribute('role','group');
 tabs.setAttribute('aria-label','Подкатегории');
 function addTab(value,title){
  const button=document.createElement('button');
  button.type='button';
  button.textContent=title;
  button.dataset.kind=value;
  button.setAttribute('aria-pressed',String(value===active));
  button.onclick=e=>{
   e.stopPropagation();
   if(pending||value===active)return;
   if(kind!=='outfits')return chooseCategory(value);
   outfitPage=value;filterMode='all';list.scrollLeft=list.scrollTop=0;render();
  };
  tabs.append(button);
 }
 for(const k of options)addTab(k,names[k]||G.groups[k]);
 if(wardrobeFamily()==='clothes'){
  for(const k of ['suit','pants']){
   for(const [id,title] of Object.entries(G.wardrobeSubcategories[k])){
    if(id!=='all'&&catalog.some(i=>i.kind===k&&G.wardrobeSubcategory(k,i.id)===id))addTab(k+':'+id,title);
   }
  }
 }
 nav.replaceChildren(tabs);
 requestAnimationFrame(()=>{
  const selected=tabs.querySelector('[aria-pressed=true]');
  if(tabs.isConnected&&selected)tabs.scrollLeft=selected.offsetLeft-(tabs.clientWidth-selected.offsetWidth)/2;
 });
 const filter=document.createElement('label');
 filter.className='studio-filter';
 filter.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M2 7h6m4 0h10M2 17h11m4 0h5"/><circle cx="10" cy="7" r="2"/><circle cx="15" cy="17" r="2"/></svg><select aria-label="Фильтр"><option value="all">Все предметы</option><option value="open">Доступные</option><option value="locked">Закрытые</option><option value="set">Комплектные</option></select>';
 const archived=catalog.filter(i=>i.kind===kind&&G.archivedWardrobeItem(i,stats.level));
 if(archived.length){
  filter.lastChild.add(new Option('Архив ('+archived.length+')','archive'));
  const toggle=document.createElement('button');
  toggle.type='button';toggle.dataset.wardrobeArchive='';
  toggle.textContent=filterMode==='archive'?'К вещам':'Архив';
  toggle.setAttribute('aria-pressed',String(filterMode==='archive'));
  toggle.onclick=e=>{
   e.stopPropagation();
   if(pending)return;
   filterMode=filterMode==='archive'?'all':'archive';
   clothingType='';list.scrollLeft=list.scrollTop=0;render();
  };
  nav.append(toggle);
 }else if(filterMode==='archive')filterMode='all';
 filter.lastChild.value=filterMode;
 filter.lastChild.onchange=e=>{filterMode=e.target.value;if(filterMode==='archive')clothingType='';list.scrollLeft=list.scrollTop=0;render()};
 nav.append(filter);
 const matches=(open,set)=>filterMode==='all'||filterMode==='archive'||(filterMode==='open'?open:filterMode==='locked'?!open:set);
 if(kind==='outfits'){
  list.replaceChildren();list.classList.add('look-strip');
  function card(title,status,open,action){
   const el=document.createElement('button');
   el.type='button';el.className='look-card';el.disabled=!self;
   el.title=title;el.innerHTML='<b>'+esc(title)+'</b><small>'+esc(status)+'</small>';
   el.dataset.open=String(open);
   if(action)el.onclick=e=>{e.stopPropagation();if(!pending)action()};
   list.append(el);return el;
  }
  function thumbnail(el,id){
   const img=new Image();img.alt='';img.decoding='async';el.prepend(img);
   img.dataset.src='./assets/player-hall/wardrobe/summer/previews/look-'+id+'.webp?v=4';
   if(!window.IntersectionObserver){img.src=img.dataset.src;return}
   root._lookObserver??=new IntersectionObserver(entries=>{
    for(const entry of entries)if(entry.isIntersecting&&entry.target.isConnected){
     entry.target.src=entry.target.dataset.src;root._lookObserver.unobserve(entry.target);
    }
   },{root:list,rootMargin:'12px'});
   root._lookObserver.observe(img);
  }
  if(outfitPage==='saved'){
   filter.remove();
   for(const entry of [{name:'Сейчас надето',pieces:original},...notebook.looks]){
    const current=entry.pieces===original;
    const look={...original,...entry.pieces,villaKit:{...original.villaKit}};
    if(!current){delete look.villaKit.platinum;delete look.villaKit.outfit;if(entry.prize!=null)look.villaKit.outfit=entry.prize}
    const el=card(entry.name,current?'Вернуть':'Примерить',true,()=>{
     if(current)outfitBefore=null;else rememberOutfit();
     draft={...look};expanded=false;notice='';render();
    });
    const cv=document.createElement('canvas');cv.width=160;cv.height=244;cv._look=look;cv.dataset.optionArt='saved';el.prepend(cv);
   }
  }else if(!rewardMode&&['sets','outfits'].includes(outfitPage)){
   const themed=recipes;
   const club=outfitPage==='sets';
   for(const set of club?sets:[...themed].reverse()){
    const parts=Object.entries(set.pieces);
    const count=parts.filter(([k,v])=>v===G.defaults[k]||catalog.some(i=>i.kind===k&&i.id===v&&i.unlocked)).length;
    const open=count===parts.length&&(club||stats.level>=set.level);
    if(!matches(open,true))continue;
    const status=(club?(open?set.season||'Клуб':condition(catalog.find(i=>set.pieces[i.kind]===i.id&&!i.unlocked)||{target:set.target})):set.level+' ур.')+' · '+count+'/'+parts.length+(open?' ✓':'');
    const el=card(set.title,open&&parts.some(([k,v])=>history.fresh[k+':'+v])?'Новое':status,open,club?()=>trySet(set):null);
    if(!club)el.dataset.choice='outfits:'+set.id;
    thumbnail(el,club?26+G.outfitSets.indexOf(set):themed.indexOf(set));
    el.setAttribute('aria-pressed',String(draft.villaKit?.outfit==null&&parts.every(([k,v])=>draft[k]===v)));
   }
  }else{
   if(['cups','royal'].includes(outfitPage)){

    for(const id of outfitPage==='royal'?[7]:[0,1,2,3,4,5,6,8]){
     const open=!!granted(id);
     if(!matches(open,true))continue;
     const el=card(prizeTitles[id],history.fresh['cup:'+id]?'Новое':open?'Доступно ✓':prizeCondition(id),open,()=>{
      rememberOutfit();equipPrize(id);notice=open?'Примерка':prizeCondition(id);render();
     });
     el.setAttribute('aria-pressed',String(draft.villaKit?.outfit===id));thumbnail(el,17+id);
    }
   }
   if(rewardMode)for(const item of catalog){
    if(!G.characterFields.includes(item.kind)||item.id==='none'||!matches(item.unlocked,inSet(item)))continue;
    const group=tier(item)==='Royal'?'royal':item.legacy?'unique':item.metric==='honor'?'unique':item.metric==='achievement'?'unique':item.target>0?'levels':'';
    if(group!==outfitPage)continue;
    const el=card(item.title,history.fresh[item.key]?'Новое':item.unlocked?'Доступно ✓':condition(item),item.unlocked);
    el.dataset.choice=item.key;el.setAttribute('aria-pressed',String(selected(item)));
    const cv=document.createElement('canvas');cv.width=cv.height=260;cv.dataset.optionArt=item.key;cv.dataset.shelfArt=item.kind;el.prepend(cv);
   }
  }
 }else{
  for(const btn of list.querySelectorAll('[data-choice]')){
   const i=catalog.find(i=>i.key===btn.dataset.choice);
   if(i&&((clothingType&&G.wardrobeSubcategory(i.kind,i.id)!==clothingType)||!matches(i.unlocked,i.kind==='outfits'||inSet(i))))btn.closest('.garage-option').remove();
  }
 }
 if(self&&window.pokerCollectionOwners){
  let key,title;
  if(kind==='outfits'&&['cups','royal'].includes(outfitPage)&&draft.villaKit?.outfit!=null){
   key='cup:'+draft.villaKit.outfit;title=prizeTitles[draft.villaKit.outfit];
  }else if(kind==='outfits'&&!rewardMode&&['sets','outfits'].includes(outfitPage)){
   const set=(outfitPage==='sets'?sets:recipes).find(o=>Object.entries(o.pieces).every(([k,v])=>draft[k]===v));
   if(set&&draft.villaKit?.outfit==null){key=(G.outfitSets.includes(set)?'set:':'theme:')+set.id;title=set.title}
  }else{
   const choice=list.querySelector('[data-choice][aria-pressed=true]');
   const item=catalog.find(i=>i.id!=='none'&&(kind==='outfits'?i.key===choice?.dataset.choice:i.kind===kind&&selected(i)));
   if(item){key=item.key;title=item.title}
  }
  if(key){
   const who=document.createElement('button');
   who.type='button';who.className='collection-who';who.textContent='У кого есть?';
   who.onclick=e=>{e.stopPropagation();window.pokerCollectionOwners(key,title)};
   nav.append(who);
  }
 }
 const undo=root.querySelector('[data-outfit-remove]');if(undo){if(kind==='outfits')nav.insertBefore(undo,filter.isConnected?filter:null);else undo.remove()}
 if(!list.children.length)list.innerHTML='<p class="studio-empty">Нет вещей по этому фильтру</p>';
 mountDrawer();updateSave();
}
function fitClothes(){
 const ids=atelierSelection();
 draft.atelier=ids&&G.atelierIds({...draft,atelier:ids.join(',')})?ids.join(','):'';
}
function render(){
 root._lookObserver?.disconnect();root._lookObserver=null;
 if(draft.atelier&&!G.atelierIds(draft)){
  // Ordinary inventory controls and Atelier share the same variant IDs.
  const next=atelierSelection();
  const candidate=next?next.join(','):'';
  draft.atelier=G.atelierIds({...draft,atelier:candidate})?candidate:'';
 }
 if(draft.atelier&&draft.patch!=='none')draft.atelier='';
 if(renderedKind!==kind)watchDetail=!['suit','body','outfits'].includes(kind);if(!imported&&category==='car'&&stats.level<G.CAR_UNLOCK_LEVEL){root.innerHTML='<header class="garage-workshop__header"><h3>Машина · с '+G.CAR_UNLOCK_LEVEL+'-го уровня</h3><button data-garage-close aria-label="Закрыть">×</button></header><p>Пока доступны велосипед и самокат.</p>';return;}root._wardrobeFilterResize?.disconnect();const oldStage=root.querySelector('.garage-3d-stage'),oldCharacter=root.querySelector('.garage-character-photo');const panel=root.closest('.player-hall__section-panel'),panelY=panel?panel.scrollTop:0,options=root.querySelector('.garage-options'),categories=root.querySelector('.garage-categories'),optionsX=options&&renderedKind===kind?options.scrollLeft:0,categoriesX=categories?categories.scrollLeft:0,categoriesY=categories?categories.scrollTop:0,optionsY=options&&renderedKind===kind?options.scrollTop:0,roadmap=root.querySelector('.garage-progression'),roadmapOpen=!!(roadmap&&roadmap.open);const boardMode=section==='chips';renderedKind=kind;root.classList.toggle('garage-workshop--fitted',!boardMode);root.classList.toggle('garage-workshop--car',category==='car'&&!boardMode);root.classList.toggle('garage-workshop--wardrobe',category==='character'&&!boardMode);root.dataset.wardrobeFocus=['watch','ring','bracelet'].includes(kind)&&!watchDetail?kind+'-full':kind;root.innerHTML='<header class="garage-workshop__header">'+(category==='car'&&!boardMode&&window.pokerGarageMusicButtonHtml?window.pokerGarageMusicButtonHtml():'')+'<div><span>POKER21 · TWO ACES</span><h3>'+(boardMode?'Рекорды и цели':category==='character'?'Ваш персонаж':esc(imported?.title||'Апгрейд машины'))+'</h3></div>'+(self&&!boardMode?'<button type="button" data-garage-defaults title="Вернуть базовые настройки" aria-label="Вернуть базовые настройки"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10a8 8 0 1 1 1 8 M4 4v6h6"/></svg></button>':'')+'<button data-garage-close aria-label="Закрыть настройки гаража">×</button></header>'+ (boardMode?board():'<div class="garage-customizer-layout" data-category="'+category+'">'+(category==='character'?'<div class="garage-character-stage"><canvas class="garage-character-photo" role="img" aria-label="Персонаж в выбранной одежде"></canvas><button type="button" class="garage-watch-back" data-watch-back>'+ (watchDetail?'← Весь персонаж':'↗ Увеличить') +'</button><nav class="garage-body-hotspots" aria-label="Быстрый выбор экипировки"><button type="button" data-kind="helmet">Шлемы <i></i></button><button type="button" data-kind="suit">Верх <i></i></button><button type="button" data-kind="pants">Низ <i></i></button><button type="button" data-kind="watch">Часы <i></i></button><button type="button" data-kind="shoes">Обувь <i></i></button></nav><p class="garage-orbit-hint">Примеряйте вещи и сохраняйте образ</p></div>':'<div class="garage-preview garage-preview--3d"><div class="garage-3d-stage" tabindex="0" aria-label="Повернуть машину перетаскиванием"></div><div class="garage-zoom" role="group" aria-label="Масштаб машины"><button type="button" data-car-zoom="out" aria-label="Уменьшить машину">−</button><button type="button" data-car-zoom="reset" aria-label="Исходный масштаб"><span data-car-zoom-value>100%</span></button><button type="button" data-car-zoom="in" aria-label="Увеличить машину">+</button></div><p class="garage-orbit-hint">Потяни, чтобы повернуть · ракурс сохранится</p></div>')+(category==='car'?familyMenu():wardrobeFamilyMenu())+'<nav class="garage-categories" aria-label="Что изменить"><small class="garage-categories-hint">Листайте меню вниз ↓</small>'+Object.entries(category==='character'?{hair:G.groups.hair,body:G.groups.body,suit:'Верх',pants:G.groups.pants,shoes:G.groups.shoes,helmet:G.groups.helmet,glasses:G.groups.glasses,carry:'В руку',necklace:'На шею',watch:G.groups.watch,ring:G.groups.ring,bracelet:G.groups.bracelet,gloves:G.groups.gloves,belt:G.groups.belt,outfits:'Готовые образы',hat:G.groups.hat,patch:G.groups.patch}:carMenu()).filter(([k])=>category!=='character'||wardrobeFamilies[wardrobeFamily()].kinds.includes(k)).map(([k,title])=>'<button data-kind="'+k+'" aria-pressed="'+(kind===k)+'">'+'<span class="garage-category-icon">'+upgradeIcon(k)+'</span><span>'+title+'</span>'+'</button>').join('')+'</nav></div>'+(kind==='helmet'?'<div class="garage-visor-tabs" role="group" aria-label="Положение визора">'+[['open','Открытый'],['closed','Закрытый']].map(([id,title])=>'<button type="button" data-visor="'+id+'" aria-pressed="'+(draft.visor===id)+'" '+(!self||draft.helmet==='none'?'disabled':'')+'>'+title+'</button>').join('')+'</div>':'')+(!imported&&kind==='glassTint'?'<div class="garage-tint-hint">'+(draft.windshield==='none'?'Сначала установите ветровое стекло, чтобы увидеть тонировку. <button type="button" data-kind="windshield">Выбрать стекло →</button>':'Тонировка применяется к выбранному ветровому стеклу.')+'</div>':'')+(kind==='plates'?'':'<nav class="garage-options-nav" aria-label="Листать вещи по уровням"><button type="button" data-options-scroll="prev" aria-label="Предыдущие вещи">←</button><span>Листайте вещи по уровням</span><button type="button" data-options-scroll="next" aria-label="Следующие вещи">→</button></nav><div class="garage-options">'+(!imported&&kind==='wheels'?'<article class="garage-option garage-wheel-color"><label>Цвет дисков <input type="color" data-wheel-color value="'+esc(G.wheelPaintColor(draft))+'" '+(!self?'disabled':'')+'></label><label>HEX <input data-wheel-hex value="'+esc(G.wheelPaintColor(draft))+'" maxlength="7" spellcheck="false" aria-label="Цвет дисков HEX" '+(!self?'disabled':'')+'></label><button type="button" data-wheel-color-reset '+(!self?'disabled':'')+'>Исходный цвет</button></article>':'')+(kind==='outfits'?[]:catalog).filter(i=>i.kind===kind&&(imported||G.compatiblePart(i.kind,i.id,draft))&&visibleChoice(i)).sort((a,b)=>(a.metric==='achievement'?Infinity:Number(a.target)||0)-(b.metric==='achievement'?Infinity:Number(b.target)||0)||Number(b.id==='none')-Number(a.id==='none')).map(i=>'<article class="garage-option '+(!i.unlocked?'garage-option--locked':'')+'"><button data-choice="'+i.key+'" '+(!self?'disabled':'')+' aria-pressed="'+(selected(i))+'"><span class="garage-option-art" style="--swatch:'+i.color+'">'+(i.kind==='helmet'&&i.id==='none'?'<span class="garage-option-none">Без шлема</span>':'<canvas width="512" height="512" data-option-art="'+i.key+'" data-shelf-art="'+i.kind+'" aria-hidden="true"></canvas>')+'<span class="garage-option-level" aria-label="'+(i.personalized?'Именной подарок':['achievement','honor'].includes(i.metric)?'За достижение':'Доступно с '+Math.max(1,Number(i.target)||0)+' уровня')+'">'+(!i.unlocked?'<span aria-hidden="true">🔒</span> ':'')+(i.personalized?'♠ Именной':['achievement','honor'].includes(i.metric)?(i.metric==='honor'?'За звание':'За ачивку'):Math.max(1,Number(i.target)||0)+' ур.')+'</span></span><strong>'+esc(i.title)+'</strong>'+'<small>'+(selected(i)?(i.unlocked?(installed(i)?'Установлено':'Примерка'):['achievement','honor'].includes(i.metric)?'🔒 Только примерка':'🔒 Примерка · '+i.target+' ур.'):i.unlocked?(i.target===0?'Бесплатно · примерить':'Примерить'):['achievement','honor'].includes(i.metric)?'🔒 За достижение':'🔒 '+i.target+' ур.')+'</small>'+(i.unlocked?'<small class="garage-option-availability">✓ Доступно · '+(['achievement','honor'].includes(i.metric)?'за достижение':i.target===0?'с первого уровня':'открыто на '+i.target+' уровне')+'</small>':'')+(!boardMode?'<span class="garage-option-action">'+(selected(i)?(installed(i)?'✓ Установлено':'✓ Примерка'):'Примерить')+'</span>':'')+'</button>'+(!i.unlocked?'<p>'+esc(i.condition)+' · можно примерить</p>'+(i.metric==='level'&&i.key===catalog.filter(x=>x.kind===kind&&!x.unlocked).sort((a,b)=>a.target-b.target)[0]?.key?'<progress aria-label="До открытия ближайшей вещи" value="'+Math.min(i.value,i.target)+'" max="'+i.target+'"></progress>':'')+'<button class="garage-target" data-target="'+i.key+'" '+(!self?'disabled':'')+'>'+(draft.target===i.key?'Цель выбрана':'Выбрать целью')+'</button>':'')+'</article>').join('')+'</div>')+(kind==='vinyl'&&draft.vinyl==='name'?'<label class="garage-patch-name">Слово на машине<input data-vinyl-text maxlength="16" autocomplete="off" spellcheck="false" placeholder="ТВОЁСЛОВО" value="'+esc(draft.vinylText)+'" '+(!self?'disabled':'')+'><small>Одно слово · 1–16 букв или цифр</small></label>':'')+((kind==='patch'&&draft.patch==='name'||kind==='necklace'&&draft.necklace==='nicknameBling')?'<label class="garage-patch-name">'+(kind==='necklace'?'Ник на кулоне':'Слово на нашивке')+'<input data-patch-text maxlength="12" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="ВашНик" value="'+esc(draft.patchText)+'" '+(!self?'disabled':'')+'><small>Одно слово · 1–12 букв или цифр</small><small data-patch-count>'+Array.from(draft.patchText).length+' / 12</small></label>':'')+ (kind==='plates'?'<section class="garage-plate-editor" aria-label="Настройка номера машины"><div class="garage-number"><label>Номер машины<input data-plate-number maxlength="6" value="'+esc(draft.number)+'" '+(!self?'disabled':'')+' aria-label="Буква, три цифры, две буквы"></label><label>Регион<input data-plate-region inputmode="numeric" maxlength="3" value="'+esc(draft.region)+'" '+(!self?'disabled':'')+' aria-label="Регион, две или три цифры"></label><span>А123ВС · регион 54 или 154<br>Буквы: А В Е К М Н О Р С Т У Х</span></div><div class="garage-plate-check" data-plate-feedback aria-live="polite">'+plateFeedback()+'</div><details class="garage-plate-levels"><summary>Редкие номера · открываются по уровням</summary><p>12 — обычные и зеркальные номера (121)<br>20 — круглые сотни (200)<br>30 — три одинаковые буквы<br>50 — три одинаковые цифры (555)<br>75 — 001, 007, АМР, ЕКХ, СКР<br>100 — 777 с тремя одинаковыми буквами</p><small>Если совпало несколько условий, нужен самый высокий уровень. Обычные номера доступны вместе с машиной с 12-го уровня.</small></details></section>':''))+'<footer class="garage-workshop__footer"><p role="status" class="'+(/^(Снято из примерки|Нельзя|На кузове три места|🔒)/.test(notice)?'garage-notice--warning':'')+'">'+esc(notice||(!imported&&kind==='glassTint'&&draft.windshield==='none'?'Установите ветровое стекло, чтобы увидеть тонировку.':kind==='glasses'&&draft.helmet!=='none'&&draft.visor==='closed'?'Очки будут видны с открытым визором или без шлема.':self?(boardMode?'Выбери цель и следи за прогрессом.':''):'Коллекция владельца · только просмотр'))+'</p>'+(self?'<div>'+(category==='character'&&outfitBefore?'<button type="button" data-outfit-remove '+(pending?'disabled':'')+'>Снять образ</button>':'')+'<button data-reset '+(pending?'disabled':'')+'>Сбросить примерку</button><button class="garage-save" data-save '+(pending?'disabled':'')+'>'+(pending?'Сохраняем…':boardMode?'Сохранить цель':'Сохранить')+'</button></div>':'')+'</footer>'+(imported?'<small class="garage-model-credit">Модель <a href="https://sketchfab.com/3d-models/'+esc(imported.source[0])+'" target="_blank" rel="noopener noreferrer">'+esc(imported.source[1])+'</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a></small>':'');if(category==='character'&&!boardMode){styleWardrobe();const visor=root.querySelector('.garage-visor-tabs'),menu=root.querySelector('.garage-categories');if(visor&&menu){if(draft.helmet==='none')visor.remove();else root.querySelector('.garage-character-stage').append(visor);}mountWardrobeFilter();const settings=document.createElement('div');settings.className='garage-wardrobe-settings';const list=root.querySelector('.garage-options');if(list){list.before(settings);for(const node of [...root.children])if(node.matches('.garage-visor-tabs,.garage-body-preview,.garage-subcategories,.garage-patch-name'))settings.append(node);if(!settings.children.length)settings.remove();}}const saveStatus=root.querySelector('.garage-workshop__footer [role="status"]'),orbitHint=root.querySelector('.garage-orbit-hint');if(saveStatus&&orbitHint&&!boardMode){const dirty=JSON.stringify(draft)!==JSON.stringify(original);saveStatus.classList.add('garage-orbit-hint','garage-save-status');saveStatus.setAttribute('aria-live','polite');saveStatus.textContent=pending?'Сохраняем…':saveStatus.textContent||(self?(dirty?'Есть несохранённые изменения':category==='character'?'Изменений нет':'Потяни, чтобы повернуть · изменений нет'):'Коллекция владельца · только просмотр');if(category==='character'&&['Изменений нет','Примерка · изменения ещё не сохранены','Есть несохранённые изменения'].includes(saveStatus.textContent))saveStatus.hidden=true;orbitHint.replaceWith(saveStatus);}const newStage=root.querySelector('.garage-3d-stage');if(oldStage&&newStage&&oldStage.classList.contains('garage-character-3d')===newStage.classList.contains('garage-character-3d'))newStage.replaceWith(oldStage);const nextCharacter=root.querySelector('.garage-character-photo');if(oldCharacter&&nextCharacter)nextCharacter.replaceWith(oldCharacter);const nextOptions=root.querySelector('.garage-options'),nextCategories=root.querySelector('.garage-categories'),nextRoadmap=root.querySelector('.garage-progression');if(nextRoadmap)nextRoadmap.open=roadmapOpen;if(nextOptions&&filterMode!=='archive'&&garage.grandSlam&&['ring','bracelet'].includes(kind)){
 const option=document.createElement('button')
 option.type='button';option.className='garage-save'
 option.setAttribute('aria-pressed',String(!!draft.honorGear?.[kind]))
 option.textContent=(draft.honorGear?.[kind]?'Снять':'Надеть')+' · Grand Slam VII'
 if(!G.grandArt[kind]){option.disabled=true;option.textContent='Grand Slam VII · в инвентаре'}
 option.onclick=async e=>{
  e.stopPropagation()
  if(pending)return
  const next={...draft,honorGear:{...draft.honorGear,[kind]:!draft.honorGear?.[kind]}}
  try{await G.loadWardrobe(next);draft=next;render()}
  catch{option.textContent='Не удалось загрузить. Повторить'}
 }
 nextOptions.before(option)
}
if(nextOptions){nextOptions.scrollLeft=optionsX;nextOptions.scrollTop=optionsY;}if(nextCategories){nextCategories.scrollLeft=categoriesX;nextCategories.scrollTop=categoriesY;}if(panel)panel.scrollTop=panelY;if(root._optionArtObserver)root._optionArtObserver.disconnect();const paintOptionArt=canvas=>{if(canvas._look){const look=canvas._look;Promise.all([wardrobeSource.decode(),G.loadWardrobe(look)]).then(()=>{if(!canvas.isConnected)return;const art=G.renderCharacter(wardrobeSource,look);canvas.getContext("2d").drawImage(art,0,0,canvas.width,canvas.height)}).catch(()=>canvas.hidden=true);return;}if(canvas.dataset.optionArt.startsWith('outfits:')){
 const id=canvas.dataset.optionArt.slice(8),look=G.outfitLoadout(draft,id);
 const ready=wardrobeSource.naturalWidth?Promise.resolve():wardrobeSource.decode();
 Promise.all([ready,G.loadWardrobe(look)]).then(()=>{if(!canvas.isConnected)return;const art=G.renderCharacter(wardrobeSource,look);canvas.width=340;canvas.height=440;const x=canvas.getContext('2d');x.clearRect(0,0,340,440);const scale=Math.min(340/art.width,440/art.height);x.drawImage(art,(340-art.width*scale)/2,0,art.width*scale,art.height*scale);}).catch(()=>{});return;
 }const i=catalog.find(i=>i.key===canvas.dataset.optionArt);if(i?.kind==='chassis'){const preview=G.switchChassis(draft,i.id,{...chassisDrafts});paintSavedVehicle(canvas,preview,{trim:true,night:false});return;}if(i&&G.paintWardrobePreview(canvas,i.kind,{...draft,[i.kind]:i.id}))return;if(i&&['chassis','glassTint','brakes','nitrous','pedals','seat','tow','vinyl','trim','upholstery','cards','chips','patch','badge','steering','turbine','exhaust','mirrors','frontBumper','rearBumper','sideSkirts','suspension','spoiler','headlights','fenders','windshield','wheelSize','tyres','tyreWidth'].includes(i.kind)){G.drawUpgradePreview(canvas,i.kind,{...draft,[i.kind]:i.id});return;}if(i&&i.kind==='pants'){const draw=()=>{if(!canvas.isConnected||!wardrobeSource.naturalWidth)return;const art=G.renderCharacter(wardrobeSource,{...draft,pants:i.id,helmet:'none'});canvas.width=570;canvas.height=565;const ctx=canvas.getContext('2d');ctx.save();ctx.beginPath();ctx.moveTo(65,0);ctx.lineTo(505,0);ctx.lineTo(551,565);ctx.lineTo(20,565);ctx.closePath();ctx.clip();ctx.drawImage(art,227,710,570,565,0,0,570,565);ctx.restore();};if(wardrobeSource.naturalWidth)draw();else wardrobeSource.addEventListener('load',draw,{once:true});return;}if(i)paintShelf({get isConnected(){return canvas.isConnected;},querySelector:selector=>selector==='[data-shelf-art="'+i.kind+'"]'?canvas:null},{stats:{level:100},loadout:{...draft,[i.kind]:i.id}},[{kind:i.kind,selected:i}]);};const optionCanvases=root.querySelectorAll('[data-option-art]');if(typeof IntersectionObserver==='function'){const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(!entry.isIntersecting)continue;observer.unobserve(entry.target);if(!entry.target.isConnected)continue;
 if(category!=='character')paintOptionArt(entry.target);
 else{
  const preview=root.querySelector('.garage-character-photo');
  const paintVisible=()=>idleFrame(()=>{if(entry.target.isConnected&&entry.target.getClientRects().length)paintOptionArt(entry.target)});
  if(!preview||preview.fittingSource)paintVisible();
  else{
   const ready=()=>{clearTimeout(timeout);preview.removeEventListener('portrait-ready',ready);paintVisible()};
   const timeout=setTimeout(ready,700);
   preview.addEventListener('portrait-ready',ready,{once:true});
  }
 }}},{root:nextOptions||null,rootMargin:category==='character'?'8px':'100px'});root._optionArtObserver=observer;optionCanvases.forEach(canvas=>observer.observe(canvas));}else optionCanvases.forEach(paintOptionArt);if(category==='character')closet();else delete root.dataset.salon;paint();if(category==='character'){if(self&&!root._ciCharacter)window.pokerClubHint?.('wardrobe',root);if(!root._ciCharacter)window.pokerClubActivity?.('wardrobe',window.pokerActivityMode?.());root._ciCharacter=true;const menu=root.querySelector('.garage-categories'),active=menu?.querySelector('[aria-pressed="true"]');if(menu&&active){const left=active.offsetLeft-menu.offsetLeft;if(left<menu.scrollLeft||left+active.offsetWidth>menu.scrollLeft+menu.clientWidth)menu.scrollLeft=Math.max(0,left-(menu.clientWidth-active.offsetWidth)/2);}}const zoomLabel=root.querySelector('[data-car-zoom-value]');if(zoomLabel)zoomLabel.textContent=Math.round((orbit.zoom||1)*100)+'%';if(window.pokerRefreshGarageMusic)window.pokerRefreshGarageMusic();}
root.addEventListener('error',e=>{const image=e.target;if(image.matches?.('img[data-garage-wardrobe-icon]'))image.parentElement.classList.add('garage-category-icon--fallback');},true);
root.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b||pending)return;if(b.dataset.optionsScroll){const list=root.querySelector('.garage-options');if(list)list.scrollBy({left:(b.dataset.optionsScroll==='next'?1:-1)*Math.max(120,list.clientWidth*.75),behavior:'smooth'});return;}if(b.dataset.carZoom){orbit.zoom=b.dataset.carZoom==='reset'?1:Math.max(.7,Math.min(2.2,(orbit.zoom||1)+(b.dataset.carZoom==='in'?.15:-.15)));const label=root.querySelector('[data-car-zoom-value]');if(label)label.textContent=Math.round(orbit.zoom*100)+'%';viewer?.invalidate();return;}if(b.hasAttribute('data-garage-close')){if(category==='character'&&changed()&&!window.confirm('Выйти без сохранения примерки?'))return;root.closest('.player-hall__section-panel').querySelector('[data-hall-garage=""]').click();return;}if(b.dataset.garageCategory){category=b.dataset.garageCategory;root._ciCharacter=false;kind=category==='character'?'hair':'paint';if(category==='car')carFamily=familyOf(kind);notice='';render();return;}if(b.hasAttribute('data-watch-back')){watchDetail=!watchDetail;render();return;}if(b.dataset.wardrobeFamily&&wardrobeFamilies[b.dataset.wardrobeFamily]){clothingType='';filterMode='all';wardrobeChoices[wardrobeFamily()]=kind;const rewards=b.dataset.wardrobeFamily==='rewards';if(rewards!==rewardMode)outfitPage=rewards?'levels':'outfits';rewardMode=rewards;kind=wardrobeChoices[b.dataset.wardrobeFamily]||wardrobeFamilies[b.dataset.wardrobeFamily].kinds[0];watchDetail=!['suit','body','outfits'].includes(kind);notice='';render();return;}if(b.dataset.carFamily&&carFamilies[b.dataset.carFamily]){familyChoices[carFamily]=kind;carFamily=b.dataset.carFamily;kind=familyChoices[carFamily]||carFamilies[carFamily].kinds[0];notice='';render();const menu=root.querySelector('.garage-categories');if(menu)menu.scrollLeft=0;return;}if(b.dataset.kind){kind=b.dataset.kind;if(category==='car'){carFamily=familyOf(kind);familyChoices[carFamily]=kind;}watchDetail=!['suit','body','outfits'].includes(kind);notice='';render();return;}if(b.dataset.bodyPreview){bodyPreview=b.dataset.bodyPreview==='open';render();return;}if(!self)return;if(b.hasAttribute('data-plate-example')){const example=G.plateAvailability(draft.number,draft.region,stats.level).example;draft.number=example.number;draft.region=example.region;notice='Выбран доступный номер · сохраните настройки';render();return;}if(b.hasAttribute('data-wheel-color-reset')){draft.wheelColor='';notice='Исходный цвет дисков · сохраните настройки';render();return;}if(b.dataset.visor){draft.visor=b.dataset.visor;notice='Примерка · изменения ещё не сохранены';render();return;}if(b.hasAttribute('data-outfit-remove')&&outfitBefore){Object.assign(draft,outfitBefore);outfitBefore=null;notice='Образ снят · возвращён ваш комплект до примерки. Сохраните изменения.';render();return;}if(b.dataset.choice?.startsWith('outfits:')){const id=b.dataset.choice.slice(8),outfit=G.themedOutfits.find(o=>o.id===id);if(outfit){rememberOutfit();const base={...draft,...outfitBefore};draft=G.outfitLoadout(base,id);equipPrize(null);fitClothes();notice=stats.level>=outfit.level?'Весь образ надет · можно менять вещи отдельно':'🔒 Образ с '+outfit.level+' уровня · пока только примерка';render();
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const portrait=root.querySelector('.garage-character-photo');
  portrait?.addEventListener('portrait-ready',()=>{
   if(token!==sequence||!portrait.isConnected||!G.outfitSelected(draft,id))return;
   portrait.animate([{filter:'brightness(.76)'},{filter:'brightness(1.13)',offset:.52},{filter:'brightness(1)'}],{duration:1200,easing:'ease-out'});
  },{once:true});
 }
}return;}if(b.dataset.choice){const i=catalog.find(i=>i.key===b.dataset.choice);if(i){if(i.kind==='badge'){if(i.id==='none')draft.badges=[];else if(draft.badges.includes(i.id))draft.badges=draft.badges.filter(id=>id!==i.id);else if(draft.badges.length<3)draft.badges=[...draft.badges,i.id];else{notice='На кузове три места. Снимите один значок, чтобы поставить другой.';if(!boardModeNow())window.alert(notice);render();return;}}else {if(i.kind==='chassis')draft=G.switchChassis(draft,i.id,chassisDrafts);else draft[i.kind]=i.id;if(i.kind==='hat'&&i.id!=='none')draft.helmet='none';if(i.kind==='helmet'&&i.id!=='none')draft.hat='none';if(['hat','suit','pants','shoes','glasses','helmet','patch'].includes(i.kind)){equipPrize(null);fitClothes()}}if(i.kind==='chassis')draft=G.fitChassisParts(draft);notice=i.unlocked?'Примерка · изменения ещё не сохранены':['achievement','honor'].includes(i.metric)?'🔒 '+G.groups[i.kind]+': '+i.title+' · '+i.condition+' · пока только примерка':'🔒 Откроется на уровне '+i.target+' · пока только примерка';render();}return;}if(b.dataset.target){draft.target=b.dataset.target;notice='Цель выбрана · сохраните настройки';render();return;}if(b.hasAttribute('data-garage-defaults')){const character=category==='character';if(!window.confirm('Вернуть '+(character?'персонажа':'машину')+' к базовым настройкам? Текущая примерка будет сброшена. Для применения нажмите «Сохранить».'))return;if(character){outfitBefore=null;equipPrize(null)}if(!character)for(const key of Object.keys(chassisDrafts))delete chassisDrafts[key];const base=G.normalize(G.defaults,stats),keys=character?['hair','body','hat','helmet','visor','suit','pants','shoes','glasses','watch','necklace','ring','bracelet','gloves','carry','belt','patch','patchText']:Object.values(carFamilies).flatMap(f=>f.kinds).filter(k=>k!=='plates').concat(['wheelColor','vinylText','badges','number','region']);for(const key of keys)draft[key]=base[key];notice='Базовые настройки восстановлены · нажмите «Сохранить»';render();return;}if(b.hasAttribute('data-reset')){if(category==='car')for(const key of Object.keys(chassisDrafts))delete chassisDrafts[key];draft={...original};outfitBefore=null;notice='Примерка сброшена';render();return;}if(b.hasAttribute('data-save')){if(category==='character'&&(!changed()||blocked()))return;const plateInfo=G.plateAvailability(draft.number,draft.region,stats.level);if(!imported&&category!=='character'&&!plateInfo.allowed){notice='Нельзя сохранить: '+plateInfo.message+' Сейчас доступен, например, '+plateInfo.example.number+' · '+plateInfo.example.region+'.';if(!boardModeNow())window.alert(notice);render();return;}const locked=catalog.filter(i=>!i.unlocked&&selected(i)&&(!importedKinds||importedKinds.includes(i.kind)&&i.id!==G.defaults[i.kind])&&(G.characterFields.includes(i.kind)===(category==='character')));if(locked.length){notice='Снято из примерки: '+locked.map(i=>(G.groups[i.kind]||i.kind)+': «'+i.title+'» — '+(['achievement','honor'].includes(i.metric)?i.condition:'нужен '+i.target+' уровень')).join('; ')+'. Остальные изменения оставлены. Нажмите «Сохранить» ещё раз.';for(const i of locked){if(i.kind==='badge')draft.badges=draft.badges.filter(id=>id!==i.id);else draft[i.kind]=original[i.kind];}if(!boardModeNow())window.alert(notice);render();return;}try{if(!imported)draft={...G.normalize(draft,stats,true),honorGear:draft.honorGear,villaKit:draft.villaKit,...(draft.clearWear?{clearWear:true}:{})};}catch(e){notice=e.message;if(!boardModeNow())window.alert(notice);render();return;}pending=true;render();try{const result=await onSave(importedKinds?Object.fromEntries(importedKinds.map(k=>[k,draft[k]])):{...draft,...(category==='character'&&prizeChanged()?{wardrobePrize:draft.villaKit?.outfit??null}:{})},category==='character'?'character':'vehicle');rememberWear(result?.loadout||draft);if(!root.isConnected||token!==sequence)return;outfitBefore=null;delete draft.clearWear;if(result?.loadout){delete original.villaKit;delete original.villaJewels;delete original.honorGear;}Object.assign(original,result&&result.loadout||draft);draft={...original};notice=boardModeNow()?'Цель сохранена':'Сохранено · образ обновлён';}catch(e){notice=e.message||'Не удалось сохранить. Попробуйте ещё раз.';if(!boardModeNow())window.alert(notice);}finally{pending=false;if(root.isConnected)render();}}});root.addEventListener('input',e=>{if(!self)return;if(e.target.matches('[data-wheel-color],[data-wheel-hex]')){draft.wheelColor=e.target.value.trim();const valid=/^#[0-9a-f]{6}$/i.test(draft.wheelColor);e.target.setAttribute('aria-invalid',String(!valid));const status=root.querySelector('[role="status"]');if(status)status.textContent=valid?'Цвет дисков изменён · сохраните настройки':'Введите HEX-код цвета: #AABBCC';if(valid){paint();const other=root.querySelector(e.target.matches('[data-wheel-color]')?'[data-wheel-hex]':'[data-wheel-color]');if(other)other.value=draft.wheelColor;}return;}if(e.target.matches('[data-vinyl-text]')){draft.vinylText=e.target.value;paint();const status=root.querySelector('[role="status"]');if(status)status.textContent=/^[\p{L}\p{N}]{1,16}$/u.test(draft.vinylText.trim())?'':'Введите одно слово: 1–16 букв или цифр';return;}if(e.target.matches('[data-patch-text]')){draft.patchText=e.target.value;const counter=root.querySelector('[data-patch-count]');if(counter)counter.textContent=Array.from(draft.patchText).length+' / 12';const valid=/^[\p{L}\p{N}]{1,12}$/u.test(draft.patchText.trim());e.target.setAttribute('aria-invalid',String(!valid));updateSave();paint();for(const c of root.querySelectorAll('[data-option-art="patch:name"]'))G.drawUpgradePreview(c,'patch',draft);for(const c of root.querySelectorAll('[data-option-art="necklace:nicknameBling"]'))G.paintWardrobePreview(c,'necklace',{...draft,necklace:'nicknameBling'});const status=root.querySelector('[role="status"]');if(status)status.textContent=valid?'Примерка · изменения ещё не сохранены':'Введите одно слово: 1–12 букв или цифр, без пробелов и символов';return;}if(e.target.matches('[data-plate-number]'))draft.number=e.target.value.toUpperCase();else if(e.target.matches('[data-plate-region]'))draft.region=e.target.value;else return;const info=G.plateAvailability(draft.number,draft.region,stats.level);const feedback=root.querySelector('[data-plate-feedback]');if(feedback)feedback.innerHTML=plateFeedback();notice='';const status=root.querySelector('[role="status"]');if(status)status.textContent=info.allowed?'Номер доступен · можно сохранить':info.message;if(info.allowed)paint();});render();};
})();
