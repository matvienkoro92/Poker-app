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
function transportName(d){const v=d.garage?.loadout?.villaKit?.vehicle;if(v!=null)return garage().levelVehicles?.find(x=>x.id===v)?.title||['Mystery','Тракторист','Боевой Касарь','Magic','Нокаут 6×6','Фаст-трек','Боевой Пятак','Royal','Rosso','Cobalt','Black Diamond','Ivory'][v];return d.selectedTransport==='bmw-e60'?'BMW M5 E60':d.selectedTransport==='mustang-gt500'?'Mustang Shelby GT500':d.selectedTransport==='bicycle'?'Велосипед':d.selectedTransport==='hoverboard'?'Летающий скейт':d.selectedTransport==='scooter'?'Самокат':'Машина';}
function transportDescription(d){const motor=garage().levelVehicles?.find(x=>x.id===d.garage?.loadout?.villaKit?.vehicle);if(motor)return motor.level+' уровень · '+motor.detail;return garage().adminTransport(d.selectedTransport)?(d.garage.importedCar?.paint&&d.garage.importedCar.paint!=='classic'?garage().item('paint',d.garage.importedCar.paint).title:'Заводская окраска'):d.selectedTransport==='bicycle'?'3D-велосипед · улучшения с 1-го по 12-й уровень':d.selectedTransport==='hoverboard'?'Skyboard · четыре подъёмных двигателя':d.selectedTransport==='scooter'?'3D-самокат · улучшения с 3-го по 12-й уровень':garage().item('paint',d.garage.loadout.paint).title;}
function badgeMarkup(look){return (look.badges||[]).map(id=>{const def=garage().badgeDefinitions.find(b=>b[0]===id);return def?'<span class="garage-showcase__badge" title="'+esc(def[1])+'"><canvas width="96" height="96" data-showcase-badge="'+esc(id)+'" role="img" aria-label="'+esc(def[1])+'"></canvas></span>':'';}).join('');}
function paintBadges(root){root.querySelectorAll('[data-showcase-badge]').forEach(c=>c.getContext('2d').drawImage(garage().badgeCanvas(c.dataset.showcaseBadge,root._showcase?.garage?.loadout),0,0,96,96));}
function vehicleLook(d,look){return garage().adminTransport(d?.selectedTransport)?{...garage().defaults,...d.garage.importedCar,roadLevel:look.roadLevel}:look;}
function prizeVehicle(look){
 const id=look.villaKit?.vehicle
 return Number.isInteger(id)&&id>=0&&id<17&&(id<7||look.villaKit.paint!==id)
}
async function carCanvas(c,look){
 if(prizeVehicle(look)){
  await ensurePortraitRenderer()
  if(garage()?.prizeCar){
   const art=await garage().prizeCar(look.villaKit.vehicle,look.roadLevel,look.villaKit.edition===look.villaKit.vehicle,look.villaKit.paint===look.villaKit.vehicle)
   if(!c.isConnected)return
   c.width=art.width;c.height=art.height;c.getContext('2d').drawImage(art,0,0)
   c.dataset.newsVehicle='ready';c.dispatchEvent(new Event('roster-vehicle-ready'));return
  }
 }
 if(!c.isConnected)return;
 if(!window.pokerPaintSavedGarageVehicle)await window.pokerEnsureScriptDomains?.(['news-vehicles']);
 if(!c.isConnected)return;
 if(!window.pokerPaintSavedGarageVehicle)throw Error('Просмотр машины недоступен');
 const d=c.closest('.garage-showcase,[data-hall-showcase]')?._showcase;
 await window.pokerPaintSavedGarageVehicle(c,vehicleLook(d,look),{transport:d?.selectedTransport,bicycle:d?.garage?.bicycle?.loadout,scooter:d?.garage?.scooter?.loadout,trim:!!c.closest('.garage-showcase--inline,[data-hall-showcase],#profilePublicShowcase')});
}
async function ensurePortraitRenderer(){
 if(!garage())await window.pokerEnsureScriptDomains(['portrait-renderer']);
}
window.pokerWeeklyPortrait=characterArt;
async function characterArt(look){
 await ensurePortraitRenderer();
 const fields=garage().characterFields;const key='character-fit-villa-weekly-v4:'+JSON.stringify([look.villaJewels,look.villaKit])+JSON.stringify(fields.map(k=>look[k]??garage().defaults[k]));if(characters.has(key))return characters.get(key);
 const pending=(async()=>{
  const cached=await window.pokerGaragePreviewCache?.read(key);if(cached)return cached;
  const helmetReady=look.helmet==='none'?Promise.resolve():new Promise((resolve,reject)=>{const helmet=garage().loadHelmet(true,look.visor,true,look.helmet);if(helmet.naturalWidth)return resolve();if(helmet.complete)return reject(Error('Не удалось загрузить шлем'));helmet.addEventListener('load',resolve,{once:true});helmet.addEventListener('error',reject,{once:true});});
  const renderer=garage();
  const body=renderer.portraitBodyImage?.(look);
  const base=body ? null : image(renderer.characterBasePath);
  const [fallback]=await Promise.all([base,renderer.loadWardrobe(look),helmetReady]);
  const im=body?.naturalWidth ? body : fallback || await image(renderer.characterBasePath);
  const rendered=renderer.renderCharacter(im,look),art=document.createElement('canvas');art.width=600;art.height=Math.round(600*rendered.height/rendered.width);art.getContext('2d').drawImage(rendered,0,0,art.width,art.height);window.pokerGaragePreviewCache?.write(key,art);return art;
 })();characters.set(key,pending);while(characters.size>24)characters.delete(characters.keys().next().value);pending.catch(()=>{if(characters.get(key)===pending)characters.delete(key);});return pending;
}
async function characterCanvas(c,look){const art=await characterArt(look);if(!c.isConnected)return;c.width=art.width;c.height=art.height;c.getContext('2d').drawImage(art,0,0);}

function restoreProfileActions(node){const actions=node.querySelector('.chat-user-modal__profile-actions');if(actions)node.insertAdjacentElement('beforebegin',actions);}
// One ignition per visit, including when the vehicle canvas is reused.
let profileVisit;
function prepareProfileIgnition(stage){
 const view=stage.closest('#profileView');
 const motorized=car=>['kart','bmw-e60','mustang-gt500'].includes(car?.dataset.model);
 if(!view||!motorized(stage))return;
 const rearLight=document.createElement('i');
 rearLight.className='profile-tail-reflection';
 stage.prepend(rearLight);
 if(stage.dataset.model==='bmw-e60'){
  const dimmer=document.createElement('i');
  dimmer.className='profile-lamp-dimmer';
  stage.append(dimmer);
 }
 if(profileVisit?.view!==view){
  profileVisit?.dispose();
  const sound=new Audio('./assets/player-hall/profile-ignition-m5.mp3');
  sound.volume=.65;
  let timer,started=false;
  const sync=()=>{
   const car=view.querySelector('#profilePublicHero .club-vehicle');
   const open=view.classList.contains('view--active');
   if(!open||document.hidden||!motorized(car)||!car.getClientRects().length){
    clearTimeout(timer);
    timer=null;
    sound.pause();
    if(!open)started=false;
    return;
   }
   if(started||timer)return;
   car.classList.add('ignition-wait');
   timer=setTimeout(()=>{
    timer=null;
    const current=view.querySelector('#profilePublicHero .club-vehicle');
    if(!motorized(current)||!current.getClientRects().length||document.hidden)return;
    started=true;
    current.classList.remove('ignition-wait');
    sound.currentTime=0;
    sound.play().catch(()=>{}); // WebViews may disallow audio without a gesture.
   },760);
  };
  const observer=new MutationObserver(sync);
  observer.observe(view,{attributes:true,attributeFilter:['class']});
  observer.observe(stage.parentElement,{childList:true});
  observer.observe(stage.closest('#profilePublicShowcase'),{attributes:true,attributeFilter:['hidden']});
  document.addEventListener('visibilitychange',sync);
  profileVisit={view,sync,dispose(){
   clearTimeout(timer);
   sound.pause();
   observer.disconnect();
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

function prestigeCard(d){
 const p=d.prestige,look=d.garage.loadout,kit=look.villaKit||{}
 if(!p||(!p.wins&&!p.sets&&!d.monthSignets))return
 const box=document.createElement('details')
 box.className='aces-prestige'
 box.style.cssText='display:block;width:100%;box-sizing:border-box;grid-column:1/-1;background:linear-gradient(145deg,#24382f,#101918);border:1px solid #dcbf8050;color:#ffefcf;padding:14px;border-radius:16px;font:14px/1.45 system-ui;text-align:left'
 const worn=look.villaJewels?.arms?.flat()||[],bands=worn.length?worn:p.bands
 const palette={1:'sepia(.7) saturate(1.6) brightness(.76)',5:'grayscale(1)',10:'none',25:'hue-rotate(155deg)',50:'hue-rotate(235deg)',100:'grayscale(1) brightness(.55)',250:'hue-rotate(-52deg)',500:'hue-rotate(115deg)'}
 const labels={1:'Бронза',5:'Серебро',10:'Золото',25:'Бриллиант',50:'Аметист',100:'Чёрный бриллиант',250:'Королевский',500:'Легендарный'}
 const outfit=['Mystery','Тракторист','Боевой Касарь','Magic','Нокаут','Фаст-трек','Боевой Пятак','Royal','Кожаная куртка'][kit.outfit]||garage().activeOutfit(look)?.title||garage().item('suit',look.suit)?.title
 const line=(name,value)=>'<div style="display:flex;justify-content:space-between;gap:12px;padding:7px 0;border-top:1px solid #fff2"><span>'+name+'</span><b style="text-align:right;color:#f1ce86">'+esc(value)+'</b></div>'
 box.innerHTML='<summary style="cursor:pointer;color:#f6d69d;font-weight:600">Коллекции '+p.sets+'/8　·　Победы '+p.wins+'</summary>'+
 (bands.length?'<div style="margin:15px 0 7px">'+(worn.length?'На руках':'Можно собрать')+'</div><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(78px,1fr));gap:7px;margin-bottom:12px">'+bands.map(n=>'<div style="text-align:center;font-size:12px"><div style="max-width:126px;margin:auto;aspect-ratio:4.18;background:url(./villa-collections/metal.webp) center 8.4% / 100% auto no-repeat;filter:'+palette[n]+'"></div>'+labels[n]+'</div>').join('')+'</div>':'')+
 line('Транспорт',transportName(d))+line('Образ',outfit||'Базовый')+
 (p.rare?'<div style="padding-top:10px;border-top:1px solid #fff2">Редкая награда<br><strong style="font:22px Georgia;color:#efcf90">'+esc(p.rare.title)+'</strong><div style="font-size:12px;color:#c0cfc4">Достигли порога по архиву на '+esc(p.archive)+' · '+p.rare.count+'</div></div>':'')
 return box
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
  profileJewelry(holder,look);
  const car=node.querySelector('[data-showcase-detail="car"]');
  const wardrobe=node.querySelector('[data-showcase-detail="character"]');
  car.innerHTML='<strong>Гараж ›</strong><small>'+esc(transportName(d))+'</small><canvas aria-hidden="true"></canvas>';
  wardrobe.innerHTML='<strong>Гардероб ›</strong>';
  const preview=car.querySelector('canvas'),scene=holder.parentElement;
  preview.addEventListener('roster-vehicle-ready',()=>{
   if(!preview.isConnected||node._showcase!==d)return;
   const vehicle=document.createElement('canvas');
   const stage=document.createElement('div');
   stage.className='club-vehicle';
   stage.dataset.model=d.selectedTransport||'kart';
   stage.setAttribute('aria-hidden','true');
   stage.append(vehicle);
   vehicle.width=preview.width;vehicle.height=preview.height;
   vehicle.getContext('2d').drawImage(preview,0,0);
   scene.prepend(stage);
   prepareProfileIgnition(stage);
  },{once:true});
  carCanvas(preview,look).catch(()=>preview.remove());
 }
 if(d.monthSignets>0||d.absolute){
  const honors=document.createElement('div')
  honors.style.cssText='display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:8px;padding:5px;color:#edce8f;font:600 13px system-ui'
  if(d.monthSignets>0){
   const ring=new Image(33,33);ring.src='./assets/play-card/month-champion-ring.webp';ring.alt='Перстень';ring.style.objectFit='contain'
   honors.append(ring,'Игрок месяца × '+Number(d.monthSignets))
  }
  if(d.absolute){const tag=document.createElement('span');tag.textContent='♛ Абсолютный чемпион · 8/8';honors.append(tag)}
  node.querySelector('.garage-showcase__collection').after(honors)
 }
 const card=prestigeCard(d);if(card)node.append(card)
 const stamp=epoch;characterCanvas(canvas,look).then(()=>{if(stamp===epoch&&canvas.isConnected)holder.classList.add('garage-profile-character-ready');}).catch(()=>{});
}

function profileRender(node,d,tab){if(node.parentElement?.id==='profilePublicShowcase'||node.closest('#chatUserModal')){compactProfile(node,d);return;}node._viewer?.dispose();node._viewer=null;const look=d.garage.loadout,car=tab==='car';node._showcase=d;node.innerHTML='<header class="garage-showcase__header"><span><small>ЛИЧНАЯ КОЛЛЕКЦИЯ</small><strong>'+esc(d.self?'Ваш образ':d.nick||d.name||'Образ игрока')+'</strong></span><span class="garage-showcase__edition">TWO ACES</span></header><div class="garage-showcase__tabs" role="tablist" aria-label="Витрина игрока">'+[['character','Персонаж'],['car',transportName(d)]].map(([id,title])=>'<button type="button" role="tab" data-showcase-tab="'+id+'" aria-selected="'+(tab===id)+'">'+title+'</button>').join('')+'</div><div class="garage-showcase__stage '+(!car?'garage-showcase__stage--character':'')+'"><span class="garage-showcase__floor" aria-hidden="true"></span><canvas class="garage-showcase__art" role="img" aria-label="'+(car?transportName(d):'Персонаж')+' '+esc(d.nick||d.name||'игрока')+'"></canvas></div><div class="garage-showcase__details"><strong>'+esc(car?transportDescription(d):garage().activeOutfit(look)?.title||garage().item('suit',look.suit).title)+'</strong><span>'+esc(car?(garage().adminTransport(d.selectedTransport)||d.selectedTransport==='bicycle'||d.selectedTransport==='scooter'?transportName(d):'TWO ACES · '+look.number+' · '+look.region):(garage().activeOutfit(look)?'✦ '+garage().activeOutfit(look).bonus:garage().item('shoes',look.shoes).title))+'</span></div>'+(car&&(!d.selectedTransport||d.selectedTransport==='kart')?'<div class="garage-showcase__badges">'+badgeMarkup(look)+'</div>':'')+(allowed()?'<button type="button" class="garage-showcase__open" data-showcase-focus="'+(car?(d.selectedTransport==='bicycle'||d.selectedTransport==='scooter'?'':'kart'):'suit')+'" data-showcase-open="'+esc(d.accountId)+'"'+(!d.self?' data-showcase-hall':'')+'> '+(d.self?(car?'Выбрать транспорт':'Изменить одежду'):'В зал игрока')+' <span aria-hidden="true">↗</span></button>':'')+'<p class="garage-showcase__status" role="status"></p>';
paintBadges(node);if(car&&!prizeVehicle(look)&&(!d.selectedTransport||(garage().adminTransport(d.selectedTransport)||['kart','bicycle','scooter','hoverboard'].includes(d.selectedTransport)))&&node.closest('.garage-showcase-dialog')){const stage=node.querySelector('.garage-showcase__stage');stage.innerHTML='<div class="garage-showcase__interactive" tabindex="0" aria-label="Потяните, чтобы повернуть машину"></div>';const host=stage.firstElementChild;window.pokerLoadGarageViewer().then(()=>window.pokerPrepareGarageVehicle?.({...vehicleLook(d,look),transport:d.selectedTransport,bicycle:d.garage.bicycle?.loadout,scooter:d.garage.scooter?.loadout})).then(()=>{if(host.isConnected)node._viewer=window.pokerCreateGarage3D(host,{...vehicleLook(d,look),transport:d.selectedTransport,bicycle:d.garage.bicycle?.loadout,scooter:d.garage.scooter?.loadout},host.closest(".roster-garage") ? {yaw:.81,pitch:.055,manual:true,roster:true,neon:.06} : {yaw:.9,pitch:.3,manual:true});}).catch(()=>{if(host.isConnected)stage.textContent='Не удалось загрузить машину';});return;}(car?carCanvas:characterCanvas)(node.querySelector('.garage-showcase__art'),look).catch(()=>{if(node.isConnected)node.querySelector('[role="status"]').textContent='Не удалось показать образ. Откройте гараж.';});}
window.pokerMountGarageShowcase=function(root,targetId){if(!root||!garage())return;let node=root.querySelector('.garage-showcase--profile');if(!allowed()){node?.remove();root.querySelector('.club-vehicle')?.remove();return;}const holder=root.querySelector('#profilePublicRatingArt, #chatUserModalRatingArt');if(holder){holder.classList.add('garage-profile-character-pending');}const key=String(targetId||'');if(node&&node.dataset.target===key&&Date.now()-Number(node.dataset.requestAt)<60000)return;if(!node){node=document.createElement('section');node.className='garage-showcase garage-showcase--profile';node.setAttribute('data-chat-user-profile-panel','main');const hero=root.querySelector('#profileActivity')||root.querySelector('.chat-user-modal__profile-actions')||root.querySelector('.chat-user-modal__hero');if(hero)hero.insertAdjacentElement('afterend',node);else root.appendChild(node);}if(holder){holder.parentElement.querySelector(".club-vehicle")?.remove();holder.classList.remove('garage-profile-character-ready');holder.querySelector('.garage-profile-character')?.remove();}node.dataset.target=key;node.dataset.requestAt=String(Date.now());node.hidden=false;restoreProfileActions(node);node.innerHTML='<p class="garage-showcase__loading" role="status">Собираем образ игрока…</p>';const stamp=epoch;load(key).then(d=>{if(stamp!==epoch||!allowed()||!node.isConnected||node.dataset.target!==key)return;profileRender(node,d,'character');}).catch(()=>{if(node.dataset.target===key)node.remove();});};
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
 },{rootMargin:'160px'});
 for(const node of nodes){if(!node.classList.contains('garage-showcase--inline')&&chosen.get(node.dataset.showcaseNews)!==node){node.dataset.showcaseSuppressed='1';node.hidden=true;observer.unobserve(node);continue;}delete node.dataset.showcaseSuppressed;if(node.dataset.observed)continue;node.dataset.observed='1';node.hidden=false;observer.observe(node);}};
function unavailableNewsPortrait(node) {
 node.removeAttribute('aria-busy');
 node.hidden=true;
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
async function hydrateNews(node){
 const stamp=epoch;
 const current=()=>stamp===epoch&&node.isConnected&&allowed()&&!node.dataset.showcaseSuppressed;
 if(!current())return;
 node.setAttribute('aria-busy','true');
 try{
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
function clear(){document.querySelectorAll('.weekly-frame').forEach(x=>x.remove());document.querySelectorAll('.garage-profile-character-ready').forEach(n=>n.classList.remove('garage-profile-character-ready'));document.querySelectorAll('.garage-profile-character, .club-vehicle').forEach(n=>n.remove());epoch++;cache.clear();newsIdentities.clear();characters.clear();ratingIdentityCache.clear();observer?.disconnect();hallObserver?.disconnect();document.querySelectorAll('.garage-showcase-dialog').forEach(d=>d.close());document.querySelectorAll('.garage-showcase--profile').forEach(n=>{restoreProfileActions(n);n.remove();});document.querySelectorAll('[data-showcase-news]').forEach(n=>{n.innerHTML='';n.hidden=true;n.classList.remove('garage-showcase--character-ready');delete n.dataset.observed;delete n.dataset.portraitRetried;n.removeAttribute('aria-busy');delete n._showcase;});}
function refreshNewsAccess(){
 clear();
 const list=document.getElementById('homeFriendNewsList');
 if(list && allowed())window.pokerHydrateGarageNews(list);
}
window.addEventListener('poker-telegram-auth',refreshNewsAccess);
window.addEventListener('poker-auth-changed',refreshNewsAccess);
window.addEventListener('poker-admin-access',()=>{if(!allowed()){clear();return;}window.pokerMountGarageShowcase(document.getElementById('profilePublicShowcase'),'');window.pokerHydrateGarageNews(document.getElementById('homeFriendNewsList'));});
window.addEventListener('poker-garage-saved',()=>{epoch++;cache.clear();newsIdentities.clear();document.querySelectorAll('[data-hall-showcase]').forEach(node=>{delete node.dataset.hallObserved;});window.pokerHydrateGarageHall(document.getElementById('hallFishRatingBody'));document.querySelectorAll('.garage-showcase--profile').forEach(node=>{const root=node.parentElement,id=node.dataset.target;restoreProfileActions(node);node.remove();window.pokerMountGarageShowcase(root,id);});document.querySelectorAll('[data-showcase-news]').forEach(node=>{if(node.dataset.showcaseSuppressed)return;node.innerHTML='';node.classList.remove('garage-showcase--character-ready');delete node.dataset.observed;delete node.dataset.portraitRetried;});window.pokerHydrateGarageNews(document.getElementById('homeFriendNewsList'));});
})();
