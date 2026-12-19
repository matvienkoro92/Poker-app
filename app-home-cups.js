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
 function mountWeekly(root, token){
  const names=['Mystery','Тракторист','Боевой Касарь','Magic','Нокаут','Фаст-трек','Боевой Пятак'];
  const host=document.createElement('div');
  host.style.cssText='width:100%;grid-column:1/-1;flex-basis:100%';
  root.append(host);
  const ui=host.attachShadow({mode:'open'});
  const icon=(path,size=19)=>'<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">'+path+'</svg>';
  const cup=icon('<path d="M6 3h12v6a6 6 0 0 1-12 0zM6 5H2q0 7 5 7m11-7h4q0 7-5 7M12 15v6m-5 0h10"/>');
  const lock=icon('<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/>',16);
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
   .head{position:sticky;top:0;background:#08120ff7;z-index:1;padding:calc(8px + env(safe-area-inset-top)) 8px 8px;font-size:clamp(18px,5.6vw,24px);font-weight:800}
   .head button{width:42px;height:42px;transform:rotate(180deg)}
   main{padding:8px 12px calc(22px + env(safe-area-inset-bottom))}
   section,.series{border:1px solid #816735;border-radius:14px;background:linear-gradient(115deg,#14221d,#060e0b);margin-bottom:9px;overflow:hidden}
   section,.active{background:linear-gradient(125deg,#174a34,#031710);border-color:#e3ba63}
   section{padding:14px;margin-bottom:16px}
   .title{font-size:19px;font-weight:800}
   .bar{margin-top:12px;gap:5px}
   .bar i{height:7px;flex:1;background:#ffffff25;border-radius:6px}
   .bar .won{background:linear-gradient(#fff0ac,#db931b)}
   .row{padding:6px 10px 6px 5px;width:100%;min-height:72px;text-align:left}
   .row img{width:34%;height:62px;object-fit:contain}
   .row strong{flex:1;font-size:clamp(14px,4.2vw,18px)}
   .state{color:#ffda80;font-size:13px;margin-top:5px;gap:5px}
   svg,b{color:#ffda80;flex-shrink:0}
   .active .row>svg:last-child{transform:rotate(90deg)}
   .steps{padding:6px 7px;gap:5px;align-items:stretch}
   .step{flex:1;min-width:0;text-align:center;padding:7px 1px;border-radius:10px;background:#0005;font-size:12px}
   .step svg{display:block;margin:0 auto 5px;width:100%;height:48px}
   .step small{display:block;color:#ffdd91;margin-top:4px;font-size:11px}
   .locked svg{filter:grayscale(1);opacity:.55}
   p{font-size:13px;line-height:1.45;color:#eadcbf;margin:6px 13px 12px}
   details{margin:8px 13px 14px;font-size:13px;color:#ffdf91}
   summary{cursor:pointer;padding:6px 0}
   details p{margin:5px 0}
   .retry{padding:12px;color:#ffdf91;border:1px solid;border-radius:9px}
  </style><button class="entry" type="button">${cup} Коллекции турниров <b>…</b>${arrow}</button>
  <dialog aria-label="Коллекции турниров"><div class="head"><button type="button" aria-label="Назад">${arrow}</button>Коллекции турниров</div><main aria-live="polite"></main></dialog>`;
  const dialog=weeklyDialog=ui.querySelector('dialog'), main=ui.querySelector('main'), badge=ui.querySelector('.entry b');
  ui.querySelector('.entry').onclick=()=>dialog.showModal();
  ui.querySelector('.head button').onclick=()=>dialog.close();
  const art=[
   '<ellipse cx="46" cy="33" rx="20" ry="17" fill="none" stroke="url(#metal2)" stroke-width="10"/><path fill="url(#metal2)" d="M15 22 27 3 55 6 61 24 43 38 22 34Z"/><path fill="#008655" stroke="#fff1a4" d="M23 20 31 8 50 10 54 22 41 31 28 28Z"/><path fill="#54e9ab" d="M23 20 31 8 50 10 34 15 28 28Z"/>',
   '<path fill="#fff" d="M29 5h22L40 40Z"/><path fill="#111" d="m36 8 8 0-2 5 2 17-4 8-4-8 2-17Z"/><path fill="url(#metal3)" d="M29 4 14 11 7 49l10 2 6-24-2 26h38l-2-26 6 24 10-2-7-38-15-7-11 34Z"/><path stroke="#555" fill="none" d="m28 6-1 11 13 21 13-21-1-11M40 38v15m7-27h9"/>',
   '<path fill="url(#metal5)" d="M2 32 14 25 25 13Q40 9 53 13L65 25 78 30v14H2Z"/><path fill="#192328" d="M19 25 29 15h21l10 10Z"/><circle cx="18" cy="43" r="8" fill="#222" stroke="#afa379"/><circle cx="62" cy="43" r="8" fill="#222" stroke="#afa379"/>'
  ];
  function rewards(n){
   const next=[1,2,3,5].find(t=>n<t);
   return '<div class="steps">'+[2,3,5].map((t,j)=>{
    const gold=t===2||t===5;
    return `<div class="step ${n<t?'locked':''}"><svg aria-hidden="true" viewBox="0 0 80 56"><defs><linearGradient id="metal${t}" x2="1" y2="1"><stop stop-color="${gold?'#b57b20':'#545c66'}"/><stop offset=".45" stop-color="${gold?'#ffeb99':'#fff'}"/><stop offset="1" stop-color="${gold?'#995812':'#656f78'}"/></linearGradient></defs>${art[j]}</svg>${['Перстень','Костюм','Серия V'][j]}<small>${n>=t?'✓ Открыто':n+' / '+t}</small></div>`;
   }).join('')+'</div><p>'+(next?['','Первая победа откроет коллекцию','За 2 победы — золотой перстень и окраска','За 3 победы — платиновый образ','','За 5 побед — машина серии V'][next]:'Все награды серии открыты')+'</p>'+
    '<details><summary>Состав коллекции · '+(n?'открыта':'за 1 победу')+'</summary><p>Машина, образ, перстень, кий, бильярдный стол, нарды, фишки, шахматы и рамка профиля.</p><p>2 победы — золотой перстень и окраска машины.<br>3 победы — платиновый образ.<br>5 побед — машина серии V.</p></details>';
  }
  function draw(counts){
   const total=counts.filter(Boolean).length+' / 7';
   badge.textContent=total;
   main.innerHTML='<section><div class="title">Гранд-слэм<b>'+total+'</b></div><div class="bar">'+counts.map(n=>'<i class="'+(n?'won':'')+'"></i>').join('')+'</div></section>'+
    names.map((name,i)=>{
     const n=counts[i], last=n%10;
     const word=n%100>=11&&n%100<=14?'побед':last===1?'победа':last>=2&&last<=4?'победы':'побед';
     return `<div class="series"><button type="button" class="row" aria-expanded="false"><img src="./villa-collections/car-${i}.webp" alt=""><strong>${name}<span class="state">${n?cup+n+' '+word:lock+'Нет побед'}</span></strong>${arrow}</button><div hidden></div></div>`;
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
    panel.innerHTML=rewards(counts[i]);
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
    const {hall}=await window.pokerSocialRequest('player-hall',{action:'get'});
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
  const root=document.getElementById('homeMyCups'),token=++revision;weeklyDialog?.close();if(!root)return;root.hidden=true;root.replaceChildren();if(detail?.open)detail.close();if(collection?.open)collection.close();
  const auth=typeof pokerApiAuthJsonBody==='function'?pokerApiAuthJsonBody({}):{};
  if(!auth.initData&&!auth.pwaSession&&!auth.pwaVkSession)return;
  root.hidden=false;root.innerHTML='<header><strong>Мои кубки</strong></header><p role="status">Загружаем кубки…</p>';
  try{
   const data=await readCups(token);if(token!==revision)return;
   const items=data.items||[];root.innerHTML='<header><strong>Мои кубки'+(items.length?' · <span>'+items.length+'</span>':'')+'</strong>'+(items.length?'<div><button type="button" class="home-my-cups__all" data-cups-all>Все →</button><button data-cups-step="-1" aria-label="Кубки левее">‹</button><button data-cups-step="1" aria-label="Кубки правее">›</button></div>':'')+'</header>'+(items.length?'<div class="home-my-cups__track" tabindex="0" aria-label="Кубки по убыванию выигрыша">'+items.map((item,i)=>'<button class="home-my-cups__item" data-cup-index="'+i+'" aria-label="'+esc(item.history.tournament+' · '+money(item.history.results[0].reward))+'"><img loading="'+(i<6?'eager':'lazy')+'" fetchpriority="'+(i<6?'high':'low')+'" decoding="async" width="144" height="180" src="'+esc(cupThumbnail(item))+'" alt=""><span>'+money(item.history.results[0].reward)+'</span></button>').join('')+'</div>':'<p>Выиграйте первый турнир от 100 ₽, чтобы у вас появился кубок</p>');root.hidden=false;
   mountWeekly(root,token);
   const track=root.querySelector('.home-my-cups__track');root.onclick=e=>{if(e.target.closest('[data-cups-all]')){showAll(items);return;}const cup=e.target.closest('[data-cup-index]'),step=e.target.closest('[data-cups-step]');if(cup)show(items[Number(cup.dataset.cupIndex)]);if(step)track.scrollBy({left:Number(step.dataset.cupsStep)*track.clientWidth*.75,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});};
  }catch(error){if(token!==revision)return;root.hidden=false;root.innerHTML='<header><strong>Мои кубки</strong></header><p role="status">Не удалось загрузить кубки</p><button class="home-my-cups__retry" type="button">Повторить</button>';root.querySelector('button').onclick=load;mountWeekly(root,token);console.warn('[home-cups]',error.message);}
 }
 window.pokerMountProfileCups=function(anchor){
  if(!anchor)return;
  let root=document.getElementById('homeMyCups'),created=!root;
  if(!root){root=document.createElement('section');root.id='homeMyCups';root.className='home-my-cups profile-my-cups';root.setAttribute('aria-label','Мои кубки');root.hidden=true;}
  if(anchor.previousElementSibling!==root)anchor.insertAdjacentElement('beforebegin',root);
  if(created)load();
 };
 window.addEventListener('online',()=>{if(document.getElementById('homeMyCups')?.querySelector('.home-my-cups__retry'))load();});
 window.addEventListener('poker-auth-changed',load);window.addEventListener('poker-telegram-auth',load);
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&document.getElementById('homeMyCups')?.hidden)load();});
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',load,{once:true});else load();
})();

