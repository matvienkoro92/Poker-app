(function(){
 'use strict';
 let revision=0,detail,collection;
 const money=n=>Number(n).toLocaleString('ru-RU',{maximumFractionDigits:0})+' ₽';
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 // Older deployments or cached pages may request a missing thumbnail. Keep
 // the actual trophy visible by retrying its original artwork once.
 document.addEventListener('error',event=>{
  const img=event.target;
  if(img.tagName!=='IMG'||!img.closest('.home-my-cups,.home-cups-all'))return;
  const source=img.getAttribute('src')||'';
  if(/-thumb-v2\.webp(?:\?|$)/.test(source))img.src=source.replace(/-thumb-v2\.webp(?=\?|$)/,'.webp');
 },true);
 function cupThumbnail(item){return (window.PokerHallTrophies.thumbnailForItem||window.PokerHallTrophies.forItem)(item);}
 function cupTitle(item){
  const h=item.history;
  return h.date.slice(0,10)==='2026-06-25'&&window.PokerHallTrophies.family(h.tournament)==='thursday'?'Мистери за 1200р':h.tournament;
 }
 function cupGroups(items){
  const labels={mok:'МОК',addon:'Аддоник',rebuy:'Rebuy',monday:'Турнир Понедельника',tuesday:'Турнир Вторника',wednesday:'Турнир Среды',thursday:'Турнир Четверга',friday:'Турнир Пятницы',saturday:'Турнир Субботы',sunday:'Турнир Воскресенья',month:'Турнир Месяца',boss:'Big Boss',fantastic:'Fantastic Boss',crazy:'Crazy',fivehundred:'Пятихатка',classic:'Классический турнир',freeroll:'Фриролл'};
  const groups=new Map();
  items.forEach((item,index)=>{
   const title=cupTitle(item),family=window.PokerHallTrophies.family(item.history.tournament,item.history.blue);
   const name=title==='Мистери за 1200р'?title:labels[family]||title;
   if(!groups.has(name))groups.set(name,[]);
   groups.get(name).push({item,index});
  });
  return [...groups].sort((a,b)=>a[0].localeCompare(b[0],'ru'));
 }
 function showAll(items){
  if(!collection){
   collection=document.createElement('dialog');collection.className='home-cups-all';collection.setAttribute('aria-label','Все мои кубки');document.body.append(collection);
   collection.addEventListener('click',e=>{if(e.target===collection||e.target.closest('[data-cups-close]'))collection.close();});
  }
  collection.innerHTML='<header><div><h2>Все мои кубки</h2><p>'+items.length+' · По турнирам</p></div><button type="button" data-cups-close aria-label="Закрыть">×</button></header><div class="home-cups-all__groups">'+cupGroups(items).map(([name,entries])=>'<section><h3>'+esc(name)+' <span>'+entries.length+'</span></h3><div class="home-cups-all__grid">'+entries.map(({item,index})=>'<button type="button" data-all-cup="'+index+'" aria-label="'+esc(cupTitle(item)+' · '+item.history.date.slice(0,10)+' · '+money(item.history.results[0].reward))+'"><img loading="lazy" src="'+esc(cupThumbnail(item))+'" alt=""><strong>'+money(item.history.results[0].reward)+'</strong><small>'+esc(item.history.date.slice(0,10).split('-').reverse().join('.'))+'</small></button>').join('')+'</div></section>').join('')+'</div>';
  collection.onclick=e=>{const button=e.target.closest('[data-all-cup]');if(button)show(items[Number(button.dataset.allCup)]);};
  if(!collection.open)collection.showModal();
 }
 function show(item){
  if(!detail){detail=document.createElement('dialog');detail.className='home-cup-detail';document.body.append(detail);detail.addEventListener('click',e=>{if(e.target===detail||e.target.closest('[data-cup-close]'))detail.close();});}
  const h=item.history,r=h.results[0];
  const title=cupTitle(item);
  detail.innerHTML='<button data-cup-close aria-label="Закрыть">×</button><img src="'+esc(window.PokerHallTrophies.forItem(item))+'" alt=""><h2>'+esc(title)+'</h2><p>'+esc(h.date.slice(0,10).split('-').reverse().join('.'))+' · '+r.place+'-е место</p><strong>'+money(r.reward)+'</strong>'+(window.PokerHallTrophies.family(h.tournament)==='boss'?'<p class="home-cup-detail__terms">Вход 5 000 ₽ · Нокаут</p>':window.PokerHallTrophies.family(h.tournament)==='month'?'<p class="home-cup-detail__terms">Вход 3 000 ₽</p>':'');detail.showModal();
 }
 // Reuse trophy artwork and collection dialogs in a player's prize statistics.
 window.pokerMountTournamentCups=function(details,rows){
  if(!details||!window.PokerHallTrophies)return;
  const items=(rows||[]).filter(r=>Number(r.place)===1&&Number(r.reward)>0).map(r=>{
   const date=String(r.date||''),parts=date.match(/^(\d{2})\.(\d{2})\.(\d{4})$/);
   return {kind:'cups',history:{blue:r.blue,date:parts?parts[3]+'-'+parts[2]+'-'+parts[1]:date,tournament:r.tournamentLabel||r.tournament||'Турнир',results:[{place:1,reward:Number(r.reward)}]}};
  }).sort((a,b)=>b.history.results[0].reward-a.history.results[0].reward||b.history.date.localeCompare(a.history.date));
  if(!items.length)return;
  const root=document.createElement('section');root.className='home-my-cups prize-cups';root.setAttribute('aria-label','Кубки игрока');
  root.innerHTML='<header><strong>Кубки <span>'+items.length+'</span></strong><div><button type="button" class="home-my-cups__all" data-cups-all>ВСЕ</button><button type="button" data-cups-step="-1" aria-label="Кубки левее">‹</button><button type="button" data-cups-step="1" aria-label="Кубки правее">›</button></div></header><div class="home-my-cups__track" tabindex="0" aria-label="Кубки по убыванию выигрыша">'+items.map((item,i)=>'<button type="button" class="home-my-cups__item" data-cup-index="'+i+'" aria-label="'+esc(cupTitle(item)+' · '+money(item.history.results[0].reward))+'"><img loading="'+(i<6?'eager':'lazy')+'" fetchpriority="'+(i<6?'high':'low')+'" decoding="async" width="144" height="180" src="'+esc(cupThumbnail(item))+'" alt=""><span>'+money(item.history.results[0].reward)+'</span></button>').join('')+'</div>';
  root.onclick=e=>{const all=e.target.closest('[data-cups-all]'),cup=e.target.closest('[data-cup-index]'),step=e.target.closest('[data-cups-step]');if(!all&&!cup&&!step)return;e.preventDefault();e.stopPropagation();if(all)showAll(items);if(cup)show(items[Number(cup.dataset.cupIndex)]);if(step)root.querySelector('.home-my-cups__track').scrollBy({left:Number(step.dataset.cupsStep)*root.clientWidth*.75,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});};
  details.querySelector('.prize-cups')?.remove();details.prepend(root);
 };
 // A cold connection can fail while the app is starting. Retry this read only;
 // auth changes invalidate the old attempt before it can render another account.
 async function readCups(token){
  for(let attempt=0;attempt<3;attempt++){
   if(token!==revision)return null;
   try{return await window.pokerSocialRequest('player-hall',{action:'cups'});}
   catch(error){
    if(token!==revision)return null;
    if(attempt===2)throw error;
    await new Promise(resolve=>setTimeout(resolve,500*(attempt+1)));
   }
  }
 }
 let weeklyDialog;
 function mountWeekly(root, token, initial){
  const names=['Mystery','Тракторист','Боевой Касарь','Magic','Нокаут','Фаст-трек','Боевой Пятак'];
  const host=document.createElement('div');
  host.style.cssText='width:100%;grid-column:1/-1;flex-basis:100%';
  root.append(host);
  const ui=host.attachShadow({mode:'open'});
  const icon=(path,size=19)=>'<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">'+path+'</svg>';
  const cup=icon('<path d="M6 3h12v6a6 6 0 0 1-12 0zM6 5H2q0 7 5 7m11-7h4q0 7-5 7M12 15v6m-5 0h10"/>');
  const lock=icon('<rect x="5" y="10" width="14" height="11" rx="2" fill="currentColor"/><path d="M12 14v3" stroke="#433015"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',16);
  const arrow=icon('<path d="m9 5 7 7-7 7"/>',16);
  ui.innerHTML=`<style>
   :host{display:block;color:#ffdf91;font:600 15px/1.2 system-ui}
   *{box-sizing:border-box}
   button{font:inherit;color:inherit;background:none;border:0;cursor:pointer;padding:0}
   button:focus-visible{outline:2px solid white;outline-offset:-3px}
   .entry,.head,.title,.row,.state,.steps,.bar{display:flex;align-items:center;gap:8px}
   .entry{width:100%;min-height:46px;margin:10px 0 3px;padding:8px 12px;border:1px solid #dfb75b;border-radius:12px;background:linear-gradient(115deg,#154431,#061e17);font-weight:760;text-align:left}
   .entry b,.title b{margin-left:auto;white-space:nowrap}
   dialog{padding:0;border:0;width:min(100vw,520px);max-width:100vw;height:100dvh;max-height:100dvh;margin:auto;background:radial-gradient(ellipse at 30% 0,#143428,transparent 45%),#050c0a;color:#fff1cf;overscroll-behavior:contain}
   dialog::backdrop{background:#000c}
   .head{position:sticky;top:0;background:#071713fa;z-index:2;padding:env(safe-area-inset-top) 12px 0;justify-content:center;min-height:calc(54px + env(safe-area-inset-top));font-size:clamp(17px,5vw,22px);letter-spacing:-.4px;border-bottom:1px solid #dcb27126}
   .head button{position:absolute;left:6px;width:42px;height:42px;transform:rotate(180deg);display:grid;place-items:center}
   .head button svg{width:30px;height:30px;padding:5px;border:1px solid #d9b6774d;border-radius:50%;background:#ffffff08}
   main{padding:10px 11px calc(18px + env(safe-area-inset-bottom))}
   section,.series{overflow:hidden;border-radius:14px;border:1px solid #e8cc8c33;box-shadow:0 3px 8px #0003,inset 0 1px #ffffff08}
   section{padding:13px 15px 15px 27%;position:relative;background:repeating-linear-gradient(120deg,transparent 0 5px,#ffeeb707 6px),radial-gradient(circle at 12% 40%,#87663477,transparent 30%),linear-gradient(112deg,#302619,#144535 55%,#0c241e);border-color:#ceaa64a6;margin-bottom:12px}
   section img{position:absolute;left:0;top:3%;width:26%;height:94%;object-fit:contain;filter:drop-shadow(0 4px 4px #0009)}
   section small{display:block;color:#edd095;font-size:10px;text-transform:uppercase;letter-spacing:1.9px;margin-bottom:3px}
   .title{font:bold clamp(20px,6vw,27px)/1.15 Georgia,serif;color:#fff4dc}
   .title b{font:700 16px system-ui}
   .bar{margin-top:10px;gap:4px}
   .bar i{height:6px;flex:1;background:#041612;box-shadow:0 1px #ffffff24;border-radius:4px}
   .bar .won{background:linear-gradient(#fff0b0,#d69b3c);box-shadow:0 0 8px #ffc94a55}
   .series{background:linear-gradient(110deg,#17211e,#10231f 53%,#0b1c19);margin-bottom:7px}
   .active{border-color:#deb56a;background:linear-gradient(105deg,#163d31,#102c23);box-shadow:0 4px 16px #0006}
   .row{padding-right:12px;width:100%;text-align:left;gap:10px}
   .car{display:grid;place-items:center;overflow:hidden;width:39%;height:clamp(51px,14vw,68px);flex-shrink:0;position:relative;background:radial-gradient(ellipse at 50% 80%,var(--glow),transparent 69%)}
   .car img{width:var(--width);height:auto;position:absolute;filter:drop-shadow(0 4px 3px #000b)}
   .row strong{flex:1;font-size:clamp(13px,4.1vw,19px);font-weight:720;color:#fff5df}
   .state{color:#edc77e;font-size:12px;margin-top:3px;gap:5px;font-weight:600}
   .state svg{width:13px;height:13px}
   svg,b{color:#f3ce89;flex-shrink:0}
   .closed .state,.closed .state svg{color:#a7b6af}
   .closed img{filter:saturate(.6) brightness(.83) drop-shadow(0 3px 3px #000)}
   .row>svg{transform:rotate(90deg);opacity:.7}
   .active .row>svg{transform:rotate(-90deg);opacity:1}
   .prizes{background:#071c17;border-radius:10px;margin:0 6px 6px;overflow:hidden}
   .steps{gap:5px;padding:6px}
   .step{flex:1;display:grid;justify-items:center;position:relative;background:radial-gradient(ellipse at 50% 40%,#604f2b77,transparent 75%),#1d2820;border:1px solid #d8b15f55;border-radius:9px;padding:5px 0;color:#ffe1a3;font-size:11px}
   .step img{width:84%;height:clamp(43px,13vw,68px);object-fit:contain;filter:drop-shadow(0 3px 4px #000);margin-bottom:3px}
   .step svg{position:absolute;right:3px;top:3px;padding:2px;border-radius:50%;background:#09261e;color:#89edbc}
   .step.locked{background:#122521;border-color:#ffffff12;color:#b9c5c0}
   .step.locked svg{background:#061410;color:#dfc795}
   .step.locked img{filter:saturate(.35) brightness(.65)}
   p{font-size:13px;line-height:1.45;color:#eadcbf;margin:6px 13px 12px}
   details{font-size:13px;color:#ffdf91}
   summary{cursor:pointer;list-style:none;padding:4px 12px 10px;text-align:center;color:#f5d399}
   summary:after{content:'⌄';margin-left:7px}
   details[open] summary:after{content:'⌃'}
   summary::-webkit-details-marker{display:none}
   summary:focus-visible{outline:2px solid white}
   .retry{padding:12px;color:#ffdf91;border:1px solid;border-radius:9px}
  </style><button class="entry" type="button">${cup} Бонусы за кубки <b>…</b>${arrow}</button>
  <dialog aria-label="Бонусы за кубки"><div class="head"><button type="button" aria-label="Назад">${arrow}</button>Бонусы за кубки</div><main aria-live="polite"></main></dialog>`;
  const dialog=weeklyDialog=ui.querySelector('dialog'), main=ui.querySelector('main'), badge=ui.querySelector('.entry b');
  ui.querySelector('.entry').onclick=()=>dialog.showModal();
  ui.querySelector('.head button').onclick=()=>dialog.close();
  const art=['./villa-collections/reward-0.webp','./villa-collections/reward-1.webp','./villa-collections/reward-2.webp'];
  function rewards(n,i){
   const next=[1,2,3,5].find(t=>n<t);
   const progress=next?['','Коллекция','Золото','Платина','','Серия V'][next]+' · '+n+' / '+next:'Серия V · 5 / 5 ✓';
   const labels=['Золотой перстень','Платиновый костюм','Машина серии V'];
   return '<div class="prizes"><div class="steps">'+[2,3,5].map((t,j)=>{
    const src=j===2&&n>=5?'./villa-collections/car-'+i+'.webp':art[j];
    return `<div class="step ${n<t?'locked':''}"><img src="${src}" alt="${labels[j]} · ${n<t?'закрыто':'открыто'}">${n<t?lock:icon('<path d="m5 12 4 4 10-10"/>',16)}${t} ${t===5?'побед':'победы'}</div>`;
   }).join('')+'</div><details><summary aria-label="'+progress+'. Состав коллекции">'+progress+'</summary><p><b>1 победа — коллекция.</b> Машина, образ, перстень, кий, бильярдный стол, нарды, фишки, шахматы и рамка профиля.</p><p>2 победы — золотой перстень и окраска машины.<br>3 победы — платиновый образ.<br>5 побед — машина серии V.</p></details></div>';
  }
  function draw(counts){
   const total=counts.filter(Boolean).length+' / 7';
   badge.textContent=total;
   main.innerHTML='<section><img src="./assets/player-hall/award-cup-v3.webp" alt=""><small>Коллекции клуба</small><div class="title">Гранд-слэм<b>'+total+'</b></div><div class="bar">'+counts.map((_,k)=>'<i class="'+(k<counts.filter(Boolean).length?'won':'')+'"></i>').join('')+'</div></section>'+
    names.map((name,i)=>{
     const n=counts[i], last=n%10;
     const word=n%100>=11&&n%100<=14?'побед':last===1?'победа':last>=2&&last<=4?'победы':'побед';
     return `<div class="series ${n?'':'closed'}" style="--glow:${['#994dce88','#a4a92e66','#4873cd88','#36c3bc77','#dc493c77','#f3733077','#ebb75077'][i]}"><button type="button" class="row" aria-expanded="false"><span class="car" style="--width:${[92,54,76,89,68,84,92][i]}%"><img src="./villa-collections/car-${i}.webp" alt=""></span><strong>${name}${n?'<span class="state">'+cup+n+' '+word+'</span>':'<span class="state">'+lock+'Закрыто</span>'}</strong>${arrow}</button><div hidden></div></div>`;
    }).join('');
   main.querySelectorAll('.row').forEach((btn,i)=>btn.onclick=()=>{
    const expand=btn.nextElementSibling.hidden;
    for(const row of main.querySelectorAll('.row')){
     row.parentElement.classList.remove('active');
     row.setAttribute('aria-expanded','false');
     row.nextElementSibling.hidden=true;
     row.nextElementSibling.replaceChildren();
    }
    if(!expand)return;
    btn.parentElement.classList.add('active');
    btn.setAttribute('aria-expanded','true');
    const panel=btn.nextElementSibling;
    panel.innerHTML=rewards(counts[i],i);
    panel.hidden=false;
    const rect=btn.parentElement.getBoundingClientRect();
    const top=ui.querySelector('.head').getBoundingClientRect().bottom;
    if(rect.top<top)dialog.scrollTop+=rect.top-top-6;
    else if(rect.bottom>innerHeight)dialog.scrollTop+=rect.bottom-innerHeight+8;
   });
  }
  async function refresh(){
   main.innerHTML='<p>Загружаем коллекции…</p>';
   try{
    const hall=initial || await readCups(token);
    initial=null;
    if(token!==revision||!host.isConnected)return;
    if(hall?.linked===false){badge.textContent='';main.innerHTML='<p>Привяжи Poker21 в профиле, чтобы увидеть свои победы.</p>';return;}
    const counts=hall?.collections?.counts?.slice(0,7);
    if(!Array.isArray(counts)||counts.length!==7||!counts.every(n=>Number.isSafeInteger(n)&&n>=0))throw Error('Missing weekly totals');
    draw(counts);
   }catch{
    if(token!==revision)return;
    badge.textContent='';
    main.innerHTML='<p>Не удалось загрузить коллекции.</p><button class="retry" type="button">Повторить</button>';
    main.querySelector('button').onclick=refresh;
   }
  }
  refresh();
 }
 async function load(){
  weeklyDialog?.close();
  const root=document.getElementById('homeMyCups'),token=++revision;if(!root)return;root.hidden=true;root.replaceChildren();if(detail?.open)detail.close();if(collection?.open)collection.close();
  const auth=typeof pokerApiAuthJsonBody==='function'?pokerApiAuthJsonBody({}):{};
  if(!auth.initData&&!auth.pwaSession&&!auth.pwaVkSession)return;
  root.hidden=false;root.innerHTML='<p role="status">Загружаем кубки…</p>';
  try{
   const data=await readCups(token);if(token!==revision)return;
   const items=(data.items||[]).slice().sort((a,b)=>b.history.results[0].reward-a.history.results[0].reward);
   root.innerHTML=(items.length?'<header><div><button type="button" class="home-my-cups__all" data-cups-all>Все (<span>'+items.length+'</span>) →</button><button data-cups-step="-1" aria-label="Кубки левее">‹</button><button data-cups-step="1" aria-label="Кубки правее">›</button></div></header>':'')+(items.length?'<div class="home-my-cups__track" tabindex="0" aria-label="Кубки по убыванию выигрыша">'+items.map((item,i)=>'<button class="home-my-cups__item" data-cup-index="'+i+'" aria-label="'+esc(item.history.tournament+' · '+money(item.history.results[0].reward))+'"><img loading="'+(i<6?'eager':'lazy')+'" fetchpriority="'+(i<6?'high':'low')+'" decoding="async" width="144" height="180" src="'+esc(cupThumbnail(item))+'" alt=""><span>'+money(item.history.results[0].reward)+'</span></button>').join('')+'</div>':'<p>Выиграйте первый турнир от 100 ₽, чтобы у вас появился кубок</p>');root.hidden=false;
   mountWeekly(root,token,data);
   const track=root.querySelector('.home-my-cups__track');root.onclick=e=>{if(e.target.closest('[data-cups-all]')){showAll(items);return;}const cup=e.target.closest('[data-cup-index]'),step=e.target.closest('[data-cups-step]');if(cup)show(items[Number(cup.dataset.cupIndex)]);if(step)track.scrollBy({left:Number(step.dataset.cupsStep)*track.clientWidth*.75,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});};
  }catch(error){if(token!==revision)return;root.hidden=false;root.innerHTML='<p role="status">Не удалось загрузить кубки</p><button class="home-my-cups__retry" type="button">Повторить</button>';root.querySelector('button').onclick=load;console.warn('[home-cups]',error.message);}
 }
 window.pokerMountProfileCups=function(anchor){
  if(!anchor)return;
  let root=document.getElementById('homeMyCups'),created=!root;
  if(!root){root=document.createElement('section');root.id='homeMyCups';root.className='home-my-cups profile-my-cups';root.setAttribute('aria-label','Кубки');root.hidden=true;}
  if(anchor.previousElementSibling!==root)anchor.insertAdjacentElement('beforebegin',root);
  if(created)load();
 };
 window.addEventListener('online',()=>{if(document.getElementById('homeMyCups')?.querySelector('.home-my-cups__retry'))load();});
 window.addEventListener('poker-auth-changed',load);window.addEventListener('poker-telegram-auth',load);
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&document.getElementById('homeMyCups')?.hidden)load();});
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',load,{once:true});else load();
})();
