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
   .head{position:sticky;top:0;background:#040e0bf7;z-index:1;padding:env(safe-area-inset-top) 6px 6px;font-size:clamp(18px,5.75vw,26px);font-weight:800;gap:4px;line-height:1.08}
   .head button{width:40px;height:42px;transform:rotate(180deg)}
   .head svg{width:23px;height:23px;stroke-width:3}
   main{padding:1px 5px calc(22px + env(safe-area-inset-bottom))}
   section,.series{border:1px solid #977749;border-radius:10px;background:radial-gradient(ellipse at 18% 68%,#44322188,transparent 39%),linear-gradient(115deg,#161812,#03110e 84%);margin-bottom:6px;overflow:hidden}
   section,.active{background:radial-gradient(ellipse at 22% 24%,#69552955,transparent 42%),linear-gradient(125deg,#062a1b,#00160f);border-color:#f8d172;box-shadow:inset 0 0 0 .6px #ffe08a,0 0 9px #ffcf533b}
   .active{box-shadow:inset 0 0 0 1px #fff3a7,0 0 10px #ffc54485}
   section{padding:8px 17px 11px;margin-bottom:13px;border-radius:14px}
   .title{font-size:clamp(18px,5vw,24px);font-weight:820}
   .title b{font-size:.87em}
   .bar{margin-top:9px;gap:6px}
   .bar i{height:8px;flex:1;background:linear-gradient(#474b41,#242821);box-shadow:inset 0 1px 1px #ffffff38,0 2px 3px #0007;border-radius:6px}
   .bar .won{background:linear-gradient(#fff5b3,#f9b234);box-shadow:0 0 7px #ffc94a55}
   .row{padding:0 9px 0 5px;width:100%;min-height:clamp(45px,11.9vw,62px);text-align:left;gap:clamp(6px,2.4vw,14px)}
   .car{display:grid;place-items:center;overflow:hidden;width:34%;height:clamp(64px,18vw,82px);flex-shrink:0;position:relative}
   .car .art{position:absolute;width:auto;height:145%}
   .car img{width:var(--width);position:absolute;height:auto;filter:drop-shadow(0 2px 2px #000b)}
   .row strong{flex:1;font-size:clamp(13px,4.05vw,20px);font-weight:780}
   .state{color:#ffda80;font-size:.81em;margin-top:2px;gap:4px}
   .state svg{width:14px;height:14px}
   svg,b{color:#ffda80;flex-shrink:0}
   .row>svg:last-child{stroke-width:3}
   .active .row>svg:last-child{transform:rotate(90deg)}
   .prizes{background:radial-gradient(ellipse at 52% 25%,#1e372c,#00130e 72%);border:1px solid #487e5a;border-radius:10px;margin:1px 6px 6px;overflow:hidden}
   .steps{gap:0}
   .step{flex:1;display:grid;place-items:center;position:relative;height:clamp(50px,15vw,80px)}
   .step img{width:94%;height:94%;position:absolute;object-fit:contain;filter:drop-shadow(0 2px 4px #000)}
   .step:first-child img{height:97%}
   .step+.step:before{content:'';position:absolute;left:0;height:65%;width:1px;background:linear-gradient(transparent,#f9cc69,transparent)}
   .step svg{position:relative;filter:drop-shadow(0 1px 4px black);width:22px;height:22px}
   .step.locked img{filter:brightness(.9)}
   p{font-size:13px;line-height:1.45;color:#eadcbf;margin:6px 13px 12px}
   details{font-size:13px;color:#ffdf91}
   summary{cursor:pointer;list-style:none;padding:2px 12px;width:fit-content;min-width:46%;margin:0 auto 4px;text-align:center;border-radius:15px;border:1px solid #fcdc81;color:#fff4d6;background:linear-gradient(90deg,#05180e,#22432a,#05180e);font-weight:750}
   summary::-webkit-details-marker{display:none}
   summary:focus-visible{outline:2px solid white}
   .retry{padding:12px;color:#ffdf91;border:1px solid;border-radius:9px}
   .art{display:block;width:100%;aspect-ratio:1;background-size:400% 400%;background-repeat:no-repeat;pointer-events:none}
   .step .art{width:auto;height:100%;position:absolute}
   .step:last-child .art{height:115%}
   .step .art{max-width:none}
   .stage:has(.art:only-child){overflow:hidden}
   .step{overflow:hidden}
   .locked .art{filter:brightness(.58)}
   
   .row .car .art{max-height:140%}
   .stage.dressed:has(.art+.art) .art:first-child,.stage.dressed:has(canvas+.art) canvas{transform:translateY(3%) scale(.83)}
   .stage.dressed{margin:12px auto}
   .tier{text-align:left;color:#ffdb91;font-size:13px;margin:14px 10px 6px}
   .pieces{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;padding:0 6px 7px}
   .piece{position:relative;display:flex;flex-direction:column;align-items:center;padding:3px 2px 6px;border:1px solid #695632;background:linear-gradient(150deg,#174134,#071612);border-radius:11px;font-size:12px;color:#ffefd2;overflow:hidden}
   .piece .art{width:85%}
   .piece svg{position:absolute;right:5px;top:6px}
   .piece b{color:#92efbd;font-size:10px}
   .piece[data-piece="0"] .art,.piece[data-piece="10"] .art,.piece[data-piece="12"] .art,.piece[data-piece="7"] .art{width:98%}
   .fitting{text-align:center;background:radial-gradient(ellipse at 50% 30%,#204036,#03110e 62%)}
   .stage{position:relative;width:min(92%,54dvh);margin:8px auto}
   .stage canvas{height:100%;width:100%;object-fit:contain;display:block}
   .stage.dressed{aspect-ratio:1}
   .stage canvas+.art,.stage .art+.art{position:absolute;inset:0}
   .fitting h2{margin:8px 0}
   .apply,.try{display:block;margin:10px auto;min-height:44px;width:86%;border-radius:12px;padding:10px;border:1px solid #997840}
   .apply{color:#211709;background:linear-gradient(#ffebaf,#edb853)}
   .fitting button:disabled{opacity:.6}
   .fitting p{padding-bottom:8px}
  </style><button class="entry" type="button">${cup} Коллекции турниров <b>…</b>${arrow}</button>
  <dialog aria-label="Коллекции турниров"><div class="head"><button type="button" aria-label="Назад">${arrow}</button>Коллекции турниров</div><main aria-live="polite"></main></dialog>`;
  const dialog=weeklyDialog=ui.querySelector('dialog'), main=ui.querySelector('main'), badge=ui.querySelector('.entry b');
  ui.querySelector('.entry').onclick=()=>dialog.showModal();
  ui.querySelector('.head button').onclick=()=>dialog.close();
  let account, saving=false;
  const slots=['vehicle','outfit','ring','cue','table','backgammon','checkers','chess','frame','goldRing','paint','platinum','edition','seriesBand'];
  const labels=['Транспорт','Образ','Перстень','Кий','Бильярдный стол','Нарды','Фишки нард','Шахматы','Рамка профиля','Золотой перстень','Золотая окраска','Платиновый образ','Эксклюзивный транспорт','Браслет серии'];
  const targets=slots.map(()=>1);
  const art=(i,j)=>`<span aria-hidden="true" class="art" style="background-image:url('./villa-collections/victory/${i}.webp');background-position:${j%4*100/3}% ${Math.floor(j/4)*100/3}%"></span>`;
  function current(i,j){
   const {kit={},equipped,counts}=account.collections;
   if(j===14)return [3,4,5,6,7,8,9,11,12,13].every(id=>current(i,id));
   if(j===2||j===9)return equipped?.ring===i&&((j===9)===(equipped.gold??(counts[i]>=2)));
   if(j===0&&(kit.edition===i||kit.paint===i))return false;
   if(j===1&&kit.platinum===i)return false;
   return kit[slots[j]]===i;
  }
  function rewards(n,i){
   const progress=n?'Весь комплект открыт':'Нужна одна победа';
   const cards=(ids,small)=>ids.map(j=>{
    const locked=n<targets[j];
    return `<button type="button" class="${small?'step':'piece'}${locked?' locked':''}" data-piece="${j}" aria-label="${labels[j]} · ${locked?'закрыто':current(i,j)?'выбрано':'открыто'}">${art(i,j)}${locked?lock:''}${small?'':'<span>'+labels[j]+'</span>'+(current(i,j)?'<b>Выбрано</b>':'')}</button>`
   }).join('');
   return '<div class="prizes"><div class="steps">'+cards([9,13,12],true)+'</div>'+(n&&account.self?'<button class="apply full" type="button" data-piece="14">Применить комплект</button>':'')+'<details><summary>'+progress+'　›　Все 14</summary>'+
    '<div class="pieces">'+cards(slots.map((_,j)=>j),false)+'</div></details></div>';
  }
  function selection(i,j){
   const kit={...account.collections.kit},jewels={...account.collections.equipped};
   if(j===14){
    for(const slot of ['outfit','platinum','vehicle','edition','seriesBand','frame','cue','table','backgammon','checkers','chess'])kit[slot]=i;
    delete kit.paint;delete kit.royalCoupe;
    return {villaKit:kit,jewels:{...jewels,ring:i,gold:true}};
   }
   const remove=current(i,j);
   const slot=slots[j];
   if(j===2||j===9){jewels.ring=remove?null:i;jewels.gold=j===9&&!remove;}
   else if(remove)delete kit[slot];
   else{
    kit[slot]=i;
    if(j===0){delete kit.paint;delete kit.edition;delete kit.royalCoupe}
    if(j===1)delete kit.platinum;
    if(j===10||j===12){
     delete kit.royalCoupe;
     kit.vehicle=i;
     delete kit[j===10?'edition':'paint'];
    }
    if(j===11)kit.outfit=i;
   }
   for(const k of ['paint','edition','royalCoupe'])if(kit[k]!==kit.vehicle)delete kit[k];
   if(kit.platinum!==kit.outfit)delete kit.platinum;
   return {villaKit:kit,jewels};
  }
  function preview(i,j,btn){
   const n=account.collections.counts[i],t=targets[j]||1,worn=current(i,j),title=labels[j]||"Комплект серии";
   const d=document.createElement('dialog');
   d.className='fitting';
   d.setAttribute('aria-label',title);
   const locked=n<t,wearable=[1,2,8,9,11,13].includes(j);
   const target=t+(t===1?' победа':t===5?' побед':' победы');
   const note=locked?'Пока закрыто · '+n+' / '+t:'Открыто · '+target;
   const hint= j===14?"Платиновый образ, золотой перстень, браслет, эксклюзивный транспорт, рамка и игровой инвентарь заменят текущий выбор.":j===12||j===10?'При выборе меняется транспорт. Золотая окраска и эксклюзивная версия применяются по отдельности.':j===11?'Применится вместе с образом этой серии.':'';
   d.innerHTML=`<div class="head"><button type="button" aria-label="Назад">${arrow}</button>${names[i]}</div>
    <div class="stage">${art(i,j===14?11:j)}</div><small class="preview-note"></small><h2>${title}</h2><p>${note}</p>
    ${wearable?'<button class="try">На персонаже</button>':''}
    ${!locked&&account.self&&!(j===14&&worn)?'<button class="apply">'+(worn?'Снять':'Применить')+'</button>':''}
    <p role="status">${j===14&&worn?'Комплект уже выбран':!locked&&!worn?hint:''}</p>`;
   ui.append(d);
   const back=d.querySelector('.head button'),action=d.querySelector('.apply');
   back.onclick=()=>d.close();
   d.onclose=()=>{d.remove();if(btn.isConnected)btn.focus({preventScroll:true})};
   d.oncancel=e=>{if(saving)e.preventDefault()};
   const toggle=d.querySelector('.try');
   let dressed=false,drawId=0;
   if(toggle)toggle.onclick=async()=>{
    const request=++drawId;dressed=!dressed;
    toggle.textContent=dressed?'Вернуться к предмету':'На персонаже';
    const stage=d.querySelector('.stage');
    stage.classList.toggle('dressed',dressed);
    stage.innerHTML=dressed?'<span></span>'+(j===8?art(i,8):''):art(i,j);
    if(!dressed){d.querySelector('.preview-note').textContent='';return;}
    const hint=d.querySelector('.preview-note');
    hint.textContent='Загружаем персонажа…';
    const original=account.garage?.loadout;
    if(!window.pokerWeeklyPortrait)try{await window.pokerEnsureScriptDomains?.(['reward-catalogs','garage'])}catch{}
    if(!original||!window.pokerWeeklyPortrait){hint.textContent='Примерка недоступна';stage.innerHTML=art(i,j);return}
    if(!d.open||request!==drawId)return;
    const v={...original,villaKit:{...account.collections.kit},villaJewels:{...account.collections.equipped}};
    if(j===1||j===11){
     v.villaKit.outfit=i;
     if(j===11)v.villaKit.platinum=i;
     else delete v.villaKit.platinum;
    }
    if(j===13)v.villaKit.seriesBand=i;
    if(j===9||j===2){v.villaJewels.ring=i;v.villaJewels.gold=j===9}
    window.pokerWeeklyPortrait(v).then(canvas=>{
     if(!d.open||request!==drawId||!canvas?.width)return;
     const copy=document.createElement('canvas');
     copy.width=canvas.width;copy.height=canvas.height;
     copy.getContext('2d').drawImage(canvas,0,0);
     stage.firstElementChild.replaceWith(copy);
     hint.textContent='Твой персонаж · примерка';
    }).catch(()=>{if(request===drawId){hint.textContent="Примерка недоступна";stage.innerHTML=art(i,j)}});
   };
   if(action)action.onclick=async()=>{
    if(saving||token!==revision)return;
    saving=true;action.disabled=back.disabled=true;
    const status=d.querySelector('[role=status]');
    status.textContent='Сохраняем…';
    try{
     const {version,featured,theme,goal,shelves}=account;
     const payload={action:'save',version,featured,theme,goal,shelves,...selection(i,j)};
     const {hall}=await window.pokerSocialRequest('player-hall',payload);
     if(token!==revision)return;
     if(!hall?.self||hall.accountId!==account.accountId||!hall.collections)throw Error();
     account=hall;
     if(current(i,j)===worn)throw Error();
     status.textContent=worn?'Предмет снят':'Выбор сохранён';
     action.remove();
     if(j===14)d.close();
     const panel=btn.closest('.prizes'),open=panel.querySelector('details').open;
     panel.outerHTML=rewards(n,i);
     main.querySelector('.active details').open=open;
     btn=main.querySelector('.active '+(open?'.piece':'.step')+'[data-piece="'+j+'"]')||main.querySelector('.active .row');
     window.dispatchEvent(new CustomEvent('weekly-kit-saved',{detail:hall}));
     window.pokerCaptureCityGarage?.(hall);
    }catch{
     status.textContent='Не удалось подтвердить сохранение. Обнови коллекции и проверь выбор.';
     action.textContent='Обновить коллекции';
     action.onclick=()=>{d.close();refresh()};
    }finally{saving=false;action.disabled=back.disabled=false}
   };
   d.showModal();
  }
  main.addEventListener('click',event=>{
   const btn=event.target.closest('[data-piece]');
   if(btn)preview([...main.querySelectorAll('.series')].indexOf(btn.closest('.series')),Number(btn.dataset.piece),btn);
  });
  function draw(counts){
   const total=counts.filter(Boolean).length+' / 7';
   badge.textContent=total;
   main.innerHTML='<section><div class="title">Гранд-слэм<b>'+total+'</b></div><div class="bar">'+counts.map((_,k)=>'<i class="'+(k<counts.filter(Boolean).length?'won':'')+'"></i>').join('')+'</div></section>'+
    names.map((name,i)=>{
     const n=counts[i], last=n%10;
     const word=n%100>=11&&n%100<=14?'побед':last===1?'победа':last>=2&&last<=4?'победы':'побед';
     return `<div class="series"><button type="button" class="row" aria-expanded="false"><span class="car" style="--width:${[98,62,81,94,77,87,98][i]}%">${art(i,0)}</span><strong>${name}${n?'<span class="state">'+cup+n+' '+word+'</span>':''}</strong>${n?'':lock+'<span style="position:absolute;clip-path:inset(100%)">Нет побед</span>'}${arrow}</button><div hidden></div></div>`;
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
    const {hall}=await window.pokerSocialRequest('player-hall',{action:'get'});
    if(token!==revision||!host.isConnected)return;
    if(hall?.linked===false){badge.textContent='';main.innerHTML='<p>Привяжи Poker21 в профиле, чтобы увидеть свои победы.</p>';return;}
    const counts=hall?.collections?.counts?.slice(0,7);
    if(!Array.isArray(counts)||counts.length!==7||!counts.every(n=>Number.isSafeInteger(n)&&n>=0))throw Error('Missing weekly totals');
    account=hall;draw(counts);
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

