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
 let weeklyDialog,entryDialog;
 window.pokerWeeklyDialogOpen=()=>!!(weeklyDialog?.open||entryDialog?.open);
 window.pokerPresentWeeklyAwards=(hall,queue,valid)=>{
  if(!hall?.self||!hall.linked||!valid()||window.pokerWeeklyDialogOpen())return;
  const earned=queue.filter(({series,tier})=>tier>=1&&tier<=3&&series>=0&&series<7&&hall.collections.counts[series]>=tier);
  if(!earned.length)return;
  const root=document.createElement('div');
  document.body.append(root);
  entryDialog=mountWeekly(root,revision,hall,{earned,valid});
  entryDialog.addEventListener('close',()=>{root.remove();entryDialog=null},{once:true});
  return entryDialog;
 };
 function mountWeekly(root, token, initial,entry){
  const stale=()=>entry?(!entry.valid()||!root.isConnected):token!==revision;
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
   .entry{width:100%;min-height:46px;margin:10px 0 3px;padding:8px 3px;gap:5px;border-top:1px solid #bca16144;font-weight:750;text-align:left;color:#ffda87;container-type:inline-size}
   .entry>span:first-child{color:#fff0cd;font-size:clamp(12px,3.55cqw,15px);text-wrap:balance;line-height:1.15}
   .entry-cups{display:flex;flex:none;gap:clamp(1px,.45cqw,3px);margin-inline:auto;color:#50605a}
   .entry-cups svg:not(.won){color:#50605a;stroke:#50605a}
   .entry-cups svg{width:clamp(12px,4.2cqw,19px);height:auto}
   .entry-cups .won{color:#ffcb60;fill:#ffbf4966;filter:drop-shadow(0 0 3px #ffbb332e)}
   .entry b{font-size:clamp(13px,3.8cqw,16px)}
   .entry>svg{flex:none;width:14px}
   .entry:active{background:#ffcb6010}
   @container (max-width:350px){.entry>span:first-child{max-width:10em}}
   .entry b,.title b{margin-left:auto;white-space:nowrap}
   dialog{padding:0;border:0;width:min(100vw,520px);max-width:100vw;height:100dvh;max-height:100dvh;margin:auto;background:radial-gradient(ellipse at 30% 0,#143428,transparent 45%),#050c0a;color:#fff1cf;overscroll-behavior:contain}
   dialog::backdrop{background:#000c}
   .head{position:sticky;top:0;background:#071713fa;z-index:2;padding:env(safe-area-inset-top) 48px 0;text-align:center;justify-content:center;min-height:calc(54px + env(safe-area-inset-top));font-size:clamp(17px,5vw,22px);letter-spacing:-.4px;border-bottom:1px solid #dcb27126}
   .head button{position:absolute;left:6px;width:42px;height:42px;transform:rotate(180deg);display:grid;place-items:center}
   .head button svg{width:30px;height:30px;padding:5px;border:1px solid #d9b6774d;border-radius:50%;background:#ffffff08}
   main{padding:10px 11px calc(18px + env(safe-area-inset-bottom))}
   section,.series{overflow:hidden;border-radius:14px;border:1px solid #e8cc8c33;box-shadow:0 3px 8px #0003,inset 0 1px #ffffff08}
   section{padding:13px 15px 15px 27%;position:relative;background:repeating-linear-gradient(120deg,transparent 0 5px,#ffeeb707 6px),radial-gradient(circle at 12% 40%,#87663477,transparent 30%),linear-gradient(112deg,#302619,#144535 55%,#0c241e);border-color:#ceaa64a6;margin-bottom:12px}
   section img{position:absolute;left:0;top:3%;width:26%;height:94%;object-fit:contain;filter:drop-shadow(0 4px 4px #0009)}
   section small{display:block;color:#edd095;font-size:10px;text-transform:uppercase;letter-spacing:1.9px;margin-bottom:3px}
   .title{font:bold clamp(20px,6vw,27px)/1.15 Georgia,serif;color:#fff4dc}
   .title b{font:700 16px system-ui}
   .slam-prize{margin-top:5px;font:550 clamp(12px,3.3vw,15px)/1.3 system-ui;color:#fff4dc;text-wrap:balance}
   .slam-prize strong{white-space:nowrap;color:#ffda80;font-weight:850}
   .bar{margin-top:10px;gap:4px}
   .bar i{height:6px;flex:1;background:#041612;box-shadow:0 1px #ffffff24;border-radius:4px}
   .bar .won{background:linear-gradient(#fff0b0,#d69b3c);box-shadow:0 0 8px #ffc94a55}
   .series{background:linear-gradient(110deg,#17211e,#10231f 53%,#0b1c19);margin-bottom:7px}
   .active{border-color:#deb56a;background:linear-gradient(105deg,#163d31,#102c23);box-shadow:0 4px 16px #0006}
   .row{padding-right:12px;width:100%;text-align:left;gap:10px}
   .car{display:grid;place-items:center;overflow:hidden;width:39%;height:clamp(51px,14vw,68px);flex-shrink:0;position:relative;background:radial-gradient(ellipse at 50% 80%,var(--glow),transparent 69%)}
   .car img{width:var(--width);height:auto;position:absolute;filter:drop-shadow(0 4px 3px #000b)}
   @media(max-width:350px){.series .row{gap:5px;padding-right:7px}}
   .tournament-info{display:block;margin-top:3px;color:#a1b6af;font:500 clamp(10px,2.5vw,11px)/1.3 system-ui}
   .row strong{flex:1;min-width:0;padding:5px 0;font-size:clamp(13px,4.1vw,19px);font-weight:720;color:#fff5df}
   .state{color:#edc77e;font-size:12px;margin-top:3px;gap:5px;font-weight:600}
   .state svg{width:13px;height:13px}
   svg,b{color:#f3ce89;flex-shrink:0}
   .series:not(.closed,.active){border-color:#d6ad59;background:linear-gradient(110deg,#24382e,#144536 52%,#0d3028);box-shadow:inset 0 1px #ffedac26,0 0 8px #ffc65616}
   .series:not(.closed) .car img{filter:brightness(1.12) saturate(1.15) drop-shadow(0 3px 4px #000b) drop-shadow(0 0 6px var(--glow))}
   .series:not(.closed) .state,.series:not(.closed) .row svg{color:#ffda78;opacity:1}
   .series:not(.closed) .tournament-info{color:#b7cfc4}
   .closed .state,.closed .state svg{color:#a7b6af}
   .closed img{filter:saturate(.6) brightness(.83) drop-shadow(0 3px 3px #000)}
   .row>svg{transform:rotate(90deg);opacity:.7}
   .active .row>svg{transform:rotate(-90deg);opacity:1}
   .wear-weekly{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;min-height:48px;margin:9px 0;border-radius:13px;border:1px solid #ffdc84;background:linear-gradient(#ffebaf,#edb853);color:#231603;font:800 16px system-ui}
   .wear-weekly:disabled{background:#163d34;border-color:#528d75;color:#b9efce}
   .prizes{padding:0 8px 8px}
   .steps{gap:6px;align-items:stretch}
   .step{position:relative;overflow:hidden;border-radius:11px;border:1px solid #ebc88a38;background:radial-gradient(ellipse at 50% 30%,var(--glow),transparent 80%),linear-gradient(150deg,#1d2829,#080f11);box-shadow:inset 0 1px #ffffff12}
   .step{flex:1;min-width:0;display:grid;grid-template-rows:1fr auto;justify-items:center;align-items:center;padding:0 0 8px}
   .step small{font:650 clamp(10px,2.9vw,14px)/1.2 system-ui;color:#fff4da;position:relative}
   .step svg{position:absolute;top:6px;right:6px;width:14px;height:14px;filter:drop-shadow(0 1px 3px #000)}
   img.art{object-fit:contain}
   .step .art{width:93%;filter:drop-shadow(0 4px 5px #0009)}

   .step:first-child .art{transform:scale(.88)}
   .step:active{transform:scale(.97)}
   .step.worn{border-color:#f7d38a}
   .set-note{display:flex;align-items:center;justify-content:center;gap:6px;color:#b9ecd3;font-size:12px;padding:4px 0 10px}
   .set-note svg{color:inherit}
   .closed .set-note{color:#f2d69a}
   .series.active{background:radial-gradient(ellipse at 15% 0%,var(--glow),transparent 45%),linear-gradient(150deg,#142924,#071512 85%);box-shadow:inset 0 1px #ffecab38,0 6px 16px #0006}
   .active .row{min-height:clamp(72px,19vw,90px);background:linear-gradient(110deg,#ffffff08,transparent 58%)}
   .active .car{width:46%;height:clamp(66px,18vw,88px)}
   .active .row strong{font-size:clamp(15px,4.7vw,22px)}
   .active .state{margin-top:5px}
   .series.equipped{border-color:#72edaf;box-shadow:inset 0 0 0 1px #72edaf55,0 0 12px #42d89126;background:linear-gradient(110deg,#14382d,#104330 53%,#0b251f)}
   .equipped .state{flex-wrap:wrap}
   .equipped .state small{color:#09291c;background:#92f2bd;border-radius:8px;font-weight:700;font-size:11px;line-height:16px;padding:0 6px;white-space:nowrap}
   .series .row>svg{transition:transform .18s ease}
   .series:not(.active) .row{min-height:56px}
   .series:not(.active) .car:after{content:'';position:absolute;bottom:2px;width:80%;height:2px;background:linear-gradient(90deg,transparent,var(--glow),transparent)}
   .series .car img{object-fit:contain;max-height:92%}
   .active .car img{filter:drop-shadow(0 5px 4px #000b)}
   .active .car{background:radial-gradient(ellipse at 50% 83%,#fff5,transparent 58%)}
   .active .car:before{content:'';position:absolute;top:3%;height:2px;width:62%;background:linear-gradient(90deg,transparent,#fff8d8,transparent);box-shadow:0 4px 14px #fff7}
   .bar i{position:relative}
   .bar i:after{content:attr(data-day);position:absolute;top:10px;left:0;right:0;text-align:center;font:650 9px system-ui;color:#98afa6}
   .bar i.won:after{color:#ffdc91}
   section{padding-bottom:31px}
   .step:last-child .art{transform:scale(1.02)}
   .set-note:before,.set-note:after{content:'';height:1px;flex:1;background:linear-gradient(90deg,transparent,#dfbc7355)}
   .set-note:after{transform:scaleX(-1)}
   p{font-size:13px;line-height:1.45;color:#eadcbf;margin:6px 13px 12px}
   .retry{padding:12px;color:#ffdf91;border:1px solid;border-radius:9px}
   .art{display:block;width:100%;aspect-ratio:1;background-size:400% 400%;background-repeat:no-repeat;pointer-events:none}
   .stage:has(.art:only-child){overflow:hidden}
   .locked .art{filter:brightness(.58)}
   .stage.dressed .art+.art,.stage.dressed canvas+.art{transform:scaleY(2.16)}
   .stage.dressed:has(.art+.art) .art:first-child,.stage.dressed:has(canvas+.art) canvas{transform:translateY(3%) scale(.83)}
   .stage.dressed{margin:12px auto}
   .fitting{text-align:center;background:radial-gradient(ellipse at 50% 30%,#204036,#03110e 62%)}
   .stage{position:relative;width:min(92%,54dvh);margin:8px auto}
   .stage canvas{height:100%;width:100%;object-fit:contain;display:block}
   .stage.vehicle canvas{position:absolute;inset:0}
   .stage.vehicle[data-yaw] .art{visibility:hidden}
   .stage.dressed{aspect-ratio:1}
   .stage canvas+.art,.stage .art+.art{position:absolute;inset:0}
   .fitting h2{margin:8px 0}
   .remove-weekly{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;min-height:46px;margin:10px 0 12px;border:1px solid #aa874c;border-radius:14px;background:linear-gradient(#14362c,#071813);color:#ffe2a1}
   .remove-weekly:disabled{opacity:.55}
   .remove-weekly[hidden]{display:none}
   .apply,.try{display:block;margin:10px auto;min-height:44px;width:86%;border-radius:12px;padding:10px;border:1px solid #997840}
   .apply{color:#211709;background:linear-gradient(#ffebaf,#edb853)}
   .fitting button:disabled{opacity:.6}
   .fitting p{padding-bottom:8px}
   .extras{margin-top:7px}
   .extras .step{grid-template-rows:1fr auto auto;gap:3px}
   .art.jewel{object-fit:contain;padding:7%}
   .extras .art.jewel{height:clamp(74px,22vw,115px);width:100%;padding:5px 12px}
   .extras .threshold{color:#92e5b7;font-size:11px}
   .extras .locked .threshold{color:#efc985}
   .extras .locked .art{filter:brightness(.78)}
   .prizes [data-fit]{width:100%;border:1px solid #dcb77166;border-radius:12px;margin:9px auto 0}
   .award .medals .art{width:100%;aspect-ratio:1;object-fit:contain}
   .award .medals figure{max-width:22%}
   .award .medals figure small{font-size:11px}
   .award .podium .award-jewel{object-position:center;height:90%;bottom:10%}
   .replay{display:block;margin:auto;min-height:42px;color:#ffe0a2;font-size:14px}
   .award{overflow-x:hidden;overflow-y:auto;text-align:center;background:#06070b;color:#fff4d7}
   .award[open]{display:grid;place-items:safe center}
   .award>canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
   .award-body{position:relative;width:100%;isolation:isolate;padding:calc(18px + env(safe-area-inset-top)) 0 calc(10px + env(safe-area-inset-bottom))}
   .hall-lights{position:absolute;inset:-10% 0 29%;width:100%;height:81%;z-index:-1;background:radial-gradient(ellipse at 50% 68%,var(--tone),transparent 62%);mask-image:linear-gradient(transparent,#000 20%,#000 82%,transparent)}
   .award-close{position:absolute;right:14px;top:calc(14px + env(safe-area-inset-top));width:42px;height:42px;background:#06080c99;border-radius:50%;border:1px solid #ffdc9544;font-size:24px;z-index:3}
   .award-cup{height:min(11dvh,97px);filter:drop-shadow(0 0 20px #ffbd4977)}
   .award-kicker,.award-count{display:flex;justify-content:center;align-items:center;gap:12px;color:#ffdda0}
   .award-kicker{font:700 11px system-ui;text-transform:uppercase;letter-spacing:2.6px;margin:9px auto 4px}
   .award-kicker:before,.award-kicker:after,.award-count:before,.award-count:after{content:'';height:1px;width:12%;background:linear-gradient(90deg,transparent,#eac680)}
   .award-kicker:after,.award-count:after{transform:rotate(180deg)}
   .award h2{margin:0;font:900 clamp(28px,min(11vw,6.6dvh),54px)/1.2 Georgia,serif;background:linear-gradient(#fff,#ffeac1 48%,#de9d47 78%,#fff5bc);background-clip:text;color:transparent;filter:drop-shadow(0 4px 8px #000)}
   .podium{position:relative;margin:0 auto 2dvh;height:min(32dvh,65vw,310px);width:min(100%,56dvh)}
   .plinth{position:absolute;bottom:-4%;left:0;width:100%;height:43%;filter:drop-shadow(0 7px 8px #000)}
   .podium img{position:absolute;left:4%;width:92%;height:85%;bottom:14%;object-fit:contain;object-position:center bottom;filter:drop-shadow(0 8px 6px #000a)}
   .turntable{position:absolute;inset:-2% 0 -5%;touch-action:none;opacity:0}
   .turntable canvas{width:100%;height:100%}
   .turntable[data-yaw]{opacity:1}
   .turntable[data-yaw]+img{display:none}
   .medals{display:flex;justify-content:center;gap:2%;margin:1.6dvh auto 2dvh}
   .medals figure{margin:0;width:min(36%,18dvh);font-size:13px;color:#ffe6b1}
   .medals .art{margin:0 auto 6px;width:88%;filter:drop-shadow(0 6px 6px #000)}
   .medals figure{background:radial-gradient(ellipse at 50% 47%,var(--tone),transparent 71%),linear-gradient(128deg,#ffffff10,transparent 58%),#0e0e14;border:1px solid #be965e99;border-radius:15px;box-shadow:inset 0 1px #fff3,0 6px 14px #0008;padding:4px 0 10px}
   .award-count{font-size:14px}
   .award .apply{width:88%;min-height:50px;border:1px solid #ffedba;background:linear-gradient(175deg,#fff1bc,#ffc967 57%,#d89a40);font-weight:800;box-shadow:inset 0 2px #fff7,0 3px #8f561d,0 0 26px #f7bc3726}
   .award-more{min-height:44px;font-size:14px}
   .award-status{position:absolute;left:50%;transform:translateX(-50%);bottom:1%;white-space:nowrap;background:#080911ef;border-radius:12px;padding:5px 12px;font-size:11px;color:#ffeac4;text-shadow:0 1px 3px #000}
   .award-status:empty{display:none}
   @keyframes unveil{from{opacity:0;transform:translateY(16px)}}
   @keyframes ignite{from{opacity:0;transform:scale(.3) translateY(28dvh)}45%{opacity:1;transform:scale(1.7) translateY(11dvh)}}
   @keyframes revealCar{from{clip-path:inset(0 100% 0 0);filter:brightness(3)}to{clip-path:inset(0);filter:brightness(1)}}
   @media(prefers-reduced-motion:no-preference){
    .award-cup{animation:ignite 1.1s both}
    .award-kicker,.award h2,.podium,.medals figure,.award-count{animation:unveil .5s .75s both}
    .podium{animation-delay:1s}
    .podium img{animation:revealCar .8s 1.15s both}
    .medals figure{animation-delay:1.8s}
    .medals figure+figure{animation-delay:2s}
    .award-count{animation-delay:2.2s}
   }
   @media(max-height:700px){.award-body{padding-block:8px}.medals figure{width:15dvh}.award-more{min-height:36px}}
   @media(max-height:560px){.award-body{padding:0;width:90%}.award-cup{display:none}.medals figure{width:15dvh;padding:2px 0}.podium{height:32dvh}}
  </style><button class="entry" type="button"><span>Бонусы за кубки</span><span class="entry-cups" aria-hidden="true">${cup.repeat(7)}</span><b></b>${arrow}</button>
  <dialog aria-label="Бонусы за кубки"><div class="head"><button type="button" aria-label="Назад">${arrow}</button>Бонусы за кубки</div><main aria-live="polite"></main></dialog>`;
  const dialog=ui.querySelector('dialog'), main=ui.querySelector('main'), badge=ui.querySelector('.entry b');
  if(!entry)weeklyDialog=dialog;
  function updateProgress(counts){
   const week=counts?.slice(0,7);
   badge.textContent=week?.length===7?week.filter(Boolean).length+' / 7':'';
   ui.querySelectorAll('.entry-cups svg').forEach((el,i)=>el.classList.toggle('won',!!week?.[i]));
  }
  ui.querySelector('.entry').onclick=()=>{if(!entryDialog?.open){dialog.showModal();refresh()}};
  ui.querySelector('.head button').onclick=()=>dialog.close();
  let account, saving=false;
  const slots=['vehicle','outfit','ring','cue','table','backgammon','checkers','chess','frame','goldRing','paint','platinum','edition'];
  const labels=['Транспорт','Образ','Перстень','Кий','Бильярдный стол','Нарды','Фишки нард','Шахматы','Рамка профиля','Золотой перстень','Золотая окраска','Платиновый образ','Серия V'];

  slots[16]='seriesBand';slots[17]='seriesChain';
  labels[16]='Браслет серии';labels[17]='Цепь чемпиона';
  const need=j=>j===16?2:j===17?3:1;
  const winText=tier=>['','1 победа','2 победы','3 победы'][tier];
  const jewelry=(i,j)=>'./villa-collections/'+slots[j]+'-'+i+'.webp';
  const carFile=(i,j=0)=>'fleet-'+i+'-'+j;
  const art=(i,j)=>j===16||j===17
   ?`<img class="art jewel" alt="" src="${jewelry(i,j)}">`
   :j===2||j===9
   ?`<span aria-hidden="true" class="art" style="background-image:url('./villa-collections/weekly-hd-rings.webp');background-position:${i%4*100/3}% ${(Math.floor(i/4)+(j===2?2:0))*100/3}%"></span>`
   :i===4&&[1,11,13,14,15].includes(j)
   ?`<span aria-hidden="true" class="art" style="background:center/contain no-repeat url(./villa-collections/knockout-500-${j===11||j===14?11:1}.webp)"></span>`
   :[0,10,12].includes(j)
   ?`<span aria-hidden="true" class="art" style="background-image:url('./villa-collections/${carFile(i,j)}.webp');background-position:center;background-size:contain"></span>`
   :`<span aria-hidden="true" class="art" style="background-image:url('./villa-collections/weekly-${i}.webp');background-position:${j%4*100/3}% ${Math.floor(j/4)*100/3}%"></span>`;
  function thumbnail(i,j){
   const file=j===12?carFile(i,j):'previews/'+i+'-'+j;
   return `<img class="art${j>=16?' jewel':''}" src="./villa-collections/${file}.webp" alt="">`;
  }
  function current(i,j){
   const {kit={},equipped}=account.collections;
   if(j===2||j===9)return equipped?.ring===i&&((j===9)===(equipped.gold!==false));
   if(j===0&&(kit.edition===i||kit.paint===i))return false;
   if(j===1&&kit.platinum===i)return false;
   return kit[slots[j]]===i;
  }
  const collectionPieces=[9,11,12,16,17];
  const unlocked=n=>collectionPieces.filter(j=>n>=need(j));
  function wearingCollection(i){
   const n=account.collections.counts[i];
   return n>0&&unlocked(n).every(j=>current(i,j));
  }
  function rewards(n,i){
   const check=icon('<path d="m5 12 4 4 10-10"/>',16);
   const wornSet=wearingCollection(i);
   const cards=collectionPieces.map(j=>{
    const locked=n<need(j),worn=!locked&&current(i,j),title=labels[j],caption={9:'Золото',11:'Платина',12:'Серия V',16:'Браслет',17:'Цепь чемпиона'}[j];
    const state=locked?'нужно побед: '+need(j):worn?'выбрано':'открыто';
    return `<button type="button" class="step${locked?' locked':''}${worn?' worn':''}" data-piece="${j}" aria-label="${title} · ${state}">${thumbnail(i,j)}${locked?lock:worn?check:''}<small>${caption}</small>${j>12?`<small class="threshold">${locked?winText(need(j)):worn?'Надето':'Открыто'}</small>`:''}</button>`;
   });
   return `<div class="prizes"><div class="set-note">${n?(n>=3?check:'')+'Открыто '+unlocked(n).length+' из 5':'За первую победу · 3 награды'}</div>
    <div class="steps">${cards.slice(0,3).join('')}</div>
    <div class="steps extras">${cards.slice(3).join('')}</div>
    <button class="replay" type="button" data-fit="${i}">Примерить весь комплект</button>
    ${n&&account.self?`<button class="wear-weekly" type="button" data-collection="${i}" ${wornSet?'disabled':''}>${wornSet?'✓ Коллекция надета':'Надеть коллекцию'}</button>`:''}
    ${n&&account.self?`<button class="replay" type="button" data-replay="${i}">▶ Вручение коллекции</button>`:''}
    </div>`;
  }
  // Symmetric brass fins, spotlights and a machined turntable.
  function awardStage(){
   const fins=Array.from({length:10},(_,k)=>{
    const x=k*13;
    return `<path d="M${x} 0v${490-k*16}l11 -10V0" fill="url(#fin)"/>`;
   }).join('');
   return `<svg class="hall-lights" aria-hidden="true" viewBox="0 0 400 600" preserveAspectRatio="none">
    <defs>
     <linearGradient id="fin"><stop stop-color="#ffe4a1" stop-opacity=".45"/><stop offset=".14" stop-color="#ab8258" stop-opacity=".17"/><stop offset="1" stop-color="#030307" stop-opacity=".8"/></linearGradient>
     <linearGradient id="cone" x2="0" y2="1"><stop stop-color="#fff5dd" stop-opacity=".66"/><stop offset="1" stop-color="#ffe7ce" stop-opacity="0"/></linearGradient>
     <radialGradient id="lamp"><stop stop-color="white"/><stop offset=".17" stop-color="#ffdf92"/><stop offset="1" stop-color="#f8a545" stop-opacity="0"/></radialGradient>
     <filter id="haze"><feGaussianBlur stdDeviation="10"/></filter><g id="wing">${fins}
      <path d="M3 32L118 144V290L0 420M0 54L104 156V284L0 390" fill="none" stroke="#deb26d" stroke-width="1.3"/>
      <path d="M0 68L90 162V280L0 370" fill="none" stroke="#ffe8b5" stroke-width="3"/>
      <path d="M53 119L63 119L315 491H96Z" fill="url(#cone)" opacity=".4" filter="url(#haze)"/>
      <ellipse cx="58" cy="122" rx="39" ry="21" fill="url(#lamp)"/>
      <path d="M50 115l16 15" stroke="#fff" stroke-width="4"/>
     </g>
    </defs>
    <use href="#wing"/><use href="#wing" transform="translate(400 0) scale(-1 1)"/>
   </svg>`;
  }
  function awardPlinth(){
   return `<svg class="plinth" aria-hidden="true" viewBox="0 0 400 110" preserveAspectRatio="none">
    <defs>
     <linearGradient id="rim">${['#382214','#ffda7d','#91592a','#fff5cf','#aa6e33','#5b381d','#f7c275','#fff5d6','#693719'].map((c,k)=>`<stop offset="${k/8}" stop-color="${c}"/>`).join('')}</linearGradient>
     <radialGradient id="deck"><stop stop-color="#060609"/><stop offset=".7" stop-color="#191722"/><stop offset=".91" stop-color="var(--tone)"/><stop offset="1" stop-color="#100e14"/></radialGradient>
    </defs>
    <ellipse cx="200" cy="61" rx="196" ry="46" fill="#06060b" stroke="url(#rim)" stroke-width="2"/>
    <ellipse cx="200" cy="54" rx="194" ry="46" fill="url(#rim)"/>
    <ellipse cx="200" cy="50" rx="194" ry="46" fill="#101016" stroke="#ffda91"/>
    <ellipse cx="200" cy="45" rx="194" ry="43" fill="url(#deck)" stroke="url(#rim)" stroke-width="3"/>
    <ellipse cx="200" cy="45" rx="183" ry="39" fill="none" stroke="#ffefc5"/>
    <ellipse cx="200" cy="45" rx="146" ry="26" fill="#030208" opacity=".8"/>
    <ellipse cx="200" cy="45" rx="174" ry="36" fill="none" stroke="#ebbf76" stroke-dasharray="1 5"/>
   </svg>`;
  }
  async function turntable(scene,i){
   const host=scene.querySelector('.turntable'),status=scene.querySelector('.award-status');
   status.textContent='Загружаем 3D…';
   try{
    await window.pokerEnsureScriptDomains?.(['garage']);
    if(!scene.open)return;
    await window.pokerLoadGarageViewer();
    if(!scene.open)return;
    const look={...window.PokerGarage.defaults,transport:'kart',villaKit:{vehicle:i,edition:i}};
    await window.pokerPrepareGarageVehicle(look);
    if(!scene.open)return;
    const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
    const state={manual:still,yaw:still ? .72 : 1.42,pitch:.16,neon:0,zoom:i===1||i===6?1.03:1.15};
    const view=window.pokerCreateGarage3D(host,look,state);
    if(!view)throw Error('3D');
    status.textContent='';
    const start=performance.now();
    function spin(now){
     if(!scene.open||!scene.isConnected||state.manual)return;
     const t=Math.min(1,(now-start)/3400);
     state.yaw=.72+.70*(1-t)**3;
     view.invalidate();
     if(t<1)requestAnimationFrame(spin);
    }
    if(!still)requestAnimationFrame(spin);
   }catch{
    host.replaceChildren();
    status.textContent='Повторить загрузку 3D';
    status.onclick=()=>{status.onclick=null;turntable(scene,i)};
   }
  }
  function present(i,tier=Math.min(3,account.collections.counts[i]),rest=[]){
   const reward=tier===2?16:tier===3?17:12;
   if(!dialog.open||!account.self||!account.collections.counts[i]||ui.querySelector('.award'))return;
   const scene=document.createElement('dialog');
   scene.className='award';
   scene.setAttribute('aria-label','Вручение коллекции '+names[i]);
   scene.style.setProperty('--tone',main.querySelectorAll('.series')[i].style.getPropertyValue('--glow'));
   const worn=wearingCollection(i);
   scene.innerHTML=`<canvas aria-hidden="true"></canvas>
    <button class="award-close" aria-label="Закрыть вручение">×</button>
    <div class="award-body">${awardStage()}<img class="award-cup" alt="" src="./assets/player-hall/award-cup-v3.webp">
    <div class="award-kicker">${['','Первая победа','Вторая победа','Третья победа'][tier]}</div><h2>${names[i]}</h2>
    <div class="podium">${awardPlinth()}${tier===1?`<div class="turntable"></div><img alt="Транспорт серии V" src="./villa-collections/${carFile(i,12)}.webp"><button class="award-status"></button>`:`<img class="award-jewel" alt="${labels[reward]}" src="${jewelry(i,reward)}">`}</div>
    <div class="medals">${unlocked(tier).filter(j=>j!==reward).map(j=>`<figure>${thumbnail(i,j)}<small>${({9:'Перстень',11:'Костюм',12:'Серия V',16:'Браслет'})[j]}</small></figure>`).join('')}</div>
    <div class="award-count">${tier===1?'Открыты первые 3 награды':labels[reward]+' · '+unlocked(tier).length+' из 5'}</div>
    ${rest.length?`<button class="apply next">Следующая награда · ещё ${rest.length}</button>`:`<button class="apply" ${worn?'disabled':''}>${worn?'✓ Коллекция надета':'Надеть коллекцию'}</button>`}
    <button class="award-more">Посмотреть награды</button></div>`;
   dialog.append(scene);
   scene.showModal();
   if(tier===1)turntable(scene,i);
   let recorded=false;
   function mark(){
    if(recorded||stale()||!scene.open||!dialog.open||document.hidden||!account.accountId)return;
    recorded=true;
    const receipt={action:'weekly-seen',accountId:account.accountId,series:i,tier};
    window.pokerSocialRequest('player-hall',receipt).catch(()=>{
     if(!stale())window.pokerSocialRequest('player-hall',receipt).catch(()=>{});
    });
   }
   const close=()=>scene.close();
   dialog.addEventListener('close',close,{once:true});
   // An explicit tap advances immediately. Automatic acknowledgement waits
   // for the prize images, even if the mobile connection outlasts the intro.
   let timer;
   const introStart=performance.now();
   Promise.all(Array.from(scene.querySelectorAll('.podium img,.medals img'),image=>image.decode())).then(()=>{
    if(scene.open&&!recorded)timer=setTimeout(mark,Math.max(800,2800-(performance.now()-introStart)));
   }).catch(()=>{});
   scene.onclose=()=>{
    clearTimeout(timer);
    dialog.removeEventListener('close',close);
    scene.remove();
    if(scene.returnValue==='next'&&dialog.open&&!stale())present(rest[0].series,rest[0].tier,rest.slice(1));
   };
   function openSet(){
    mark();close();
    for(const image of main.querySelectorAll('img[data-src]')){
     image.src=image.dataset.src;
     image.removeAttribute('data-src');
    }
    const row=main.querySelectorAll('.row')[i];
    if(row.getAttribute('aria-expanded')==='false')row.click();
    row.scrollIntoView({block:'center'});
    return row.nextElementSibling;
   }
   scene.querySelector('.award-close').onclick=()=>openSet();
   scene.oncancel=e=>{e.preventDefault();openSet()};
   scene.querySelector('.award-more').onclick=()=>openSet().querySelector('[data-piece="'+reward+'"]').focus();
   scene.querySelector('.apply').onclick=()=>{
    if(rest.length){mark();scene.close('next');return}
    openSet().querySelector('.wear-weekly').click();
   };
   if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
   const canvas=scene.querySelector('canvas'),ctx=canvas.getContext('2d');
   if(!ctx)return;
   const w=canvas.width=scene.clientWidth*2,h=canvas.height=scene.clientHeight*2;
   const sparks=Array.from({length:135},(_,k)=>({
    x:w*(k%2),vx:(k%2?-1:1)*w*(.08+Math.random()*.54),
    vy:-h*(.58+Math.random()*.57),delay:.95+Math.random()*.5,
    size:2+Math.random()*6,color:['#fff5d5','#ffca55','#efa14b'][k%3]
   }));
   const start=performance.now();
   function frame(now){
    if(!scene.open||!scene.isConnected)return;
    const t=(now-start)/1000;
    ctx.clearRect(0,0,w,h);
    for(const s of sparks){
     const a=t-s.delay;
     if(a<0||a>2.6)continue;
     ctx.fillStyle=s.color;
     ctx.globalAlpha=Math.min(1,2.6-a);
     ctx.setTransform(Math.cos(a*6),Math.sin(a*6),-Math.sin(a*6),Math.cos(a*6),s.x+s.vx*a,h*.61+s.vy*a+h*.47*a*a);
     ctx.fillRect(0,0,s.size*Math.cos(a*9),s.size*1.7);
    }
    ctx.resetTransform();
    if(t<4.2)requestAnimationFrame(frame);
   }
   requestAnimationFrame(frame);
  }
  function selection(i,j){
   const kit={...account.collections.kit},jewels={...account.collections.equipped};
   const remove=current(i,j);
   const slot=slots[j];
   if(j===2||j===9){jewels.ring=remove?null:i;jewels.gold=j===9;}
   else if(remove){
    delete kit[slot];
    if(j===11)delete kit.outfit;
    if(j===12)delete kit.vehicle;
   }
   else{
    kit[slot]=i;
    if(j===0){delete kit.paint;delete kit.edition;delete kit.royalCoupe}
    if(j===1)delete kit.platinum;
    if(j===10||j===12){
     kit.vehicle=i;
     delete kit.royalCoupe;
     delete kit[j===10?'edition':'paint'];
    }
    if(j===11)kit.outfit=i;
   }
   for(const k of ['paint','edition','royalCoupe'])if(kit[k]!==kit.vehicle)delete kit[k];
   if(kit.platinum!==kit.outfit)delete kit.platinum;
   return {villaKit:kit,jewels};
  }
  function preview(i,j,btn,whole=false){
   const n=account.collections.counts[i],worn=current(i,j);
   const itemArt=j===9||j===2
    ?`<img class="art" alt="" style="object-fit:contain;padding:7%" src="./villa-collections/${i===0&&j===9?'mystery-gold-ring':'ring-'+i+'-'+(j===9?'gold':'silver')}.webp">`
    :art(i,j);
   const d=document.createElement('dialog');
   d.className='fitting';
   d.setAttribute('aria-label',labels[j]);
   const locked=n<need(j),wearable=[1,2,8,9,11,16,17].includes(j);
   const note=locked?'Для открытия · '+winText(need(j))+' в турнире «'+names[i]+'»':worn?'Сейчас выбрано':'Получено за победу в турнире «'+names[i]+'»';
   const hint= j===12||j===10?'При выборе меняется транспорт.':j===11?'Применится вместе с образом этой серии.':'';
   d.innerHTML=`<div class="head"><button type="button" aria-label="Назад">${arrow}</button>${names[i]}</div>
    <div class="stage">${itemArt}</div><small class="preview-note"></small><h2>${labels[j]}</h2><p>${note}</p>
    ${wearable?'<button class="try">На персонаже</button>':''}
    ${!locked&&account.self?'<button class="apply">'+(worn?'Снять':'Применить')+'</button>':''}
    <p role="status">${!locked&&!worn?hint:''}</p>`;
   if(whole){
    d.querySelector('h2').textContent='Примерка комплекта';
    d.querySelector('p').textContent='Костюм, перстень, браслет и цепь. Примерка не меняет твои вещи.';
    d.querySelector('.apply')?.remove();
    d.querySelector('.try')?.remove();
    d.querySelector('[role=status]').textContent='';
   }
   ui.append(d);
   const closePreview=()=>d.close();
   dialog.addEventListener('close',closePreview,{once:true});
   const back=d.querySelector('.head button'),action=d.querySelector('.apply');
   back.onclick=()=>d.close();
   let viewer,portrait;
   d.onclose=()=>{viewer?.dispose();dialog.removeEventListener('close',closePreview);d.remove();if(btn.isConnected)btn.focus({preventScroll:true})};
   d.oncancel=e=>{if(saving)e.preventDefault()};
   const toggle=d.querySelector('.try');
   let dressed=false,drawId=0;
   if(toggle)toggle.onclick=async()=>{
    const request=++drawId;dressed=!dressed;
    toggle.textContent=dressed?'Вернуться к предмету':'На персонаже';
    const stage=d.querySelector('.stage');
    stage.classList.toggle('dressed',dressed);
    stage.innerHTML=dressed?art(i,j===11?14:j===9||j!==2&&n>0?13:15)+(j===8?art(i,8):''):itemArt;
    if(!dressed){if(portrait)stage.replaceChildren(portrait);d.querySelector('.preview-note').textContent='';return;}
    const hint=d.querySelector('.preview-note');
    const ringDetail=j===9||j===2;
    hint.textContent=ringDetail?'Загружаем примерку…':'Образ коллекции';
    if(!window.pokerWeeklyPortrait)try{await window.pokerEnsureScriptDomains?.(['garage'])}catch{}
    if(!d.open||request!==drawId)return;
    const original=account.garage?.loadout||window.PokerGarage?.defaults;
    if(!original||!window.pokerWeeklyPortrait){
     stage.innerHTML=itemArt;hint.textContent='Примерка недоступна';
     return;
    }
    const v={...original,villaKit:{...account.collections.kit},villaJewels:{arms:[[],[]],...account.collections.equipped}};
    if(j===1||j===11){
     v.outfitCups=n;
     v.villaKit.outfit=i;
     if(j===11)v.villaKit.platinum=i;
     else delete v.villaKit.platinum;
    }
    if(j===9||j===2){v.villaJewels.ring=i;v.villaJewels.gold=j===9}
    if(j===16||j===17)v.villaKit[slots[j]]=i;
    const detailMode=j===16||j===17?slots[j]:ringDetail;
    window.pokerWeeklyPortrait(v,detailMode).then(canvas=>{
     if(!d.open||request!==drawId||!canvas?.width)return;
     const copy=document.createElement('canvas');
     copy.width=canvas.width;copy.height=canvas.height;
     copy.getContext('2d').drawImage(canvas,0,0);
     stage.firstElementChild.replaceWith(copy);
     hint.textContent=j===17?'На шее · крупный план':detailMode?'На руке · крупный план':'Твой персонаж · примерка';
    }).catch(()=>{
     if(d.open&&request===drawId){
      stage.innerHTML=itemArt;
      hint.textContent='Не удалось загрузить примерку';
     }
    });
   };
   if(action)action.onclick=async()=>{
    if(saving||stale())return;
    saving=true;action.disabled=back.disabled=true;
    const status=d.querySelector('[role=status]');
    status.textContent='Сохраняем…';
    try{
     const {version,featured,theme,goal,shelves}=account;
     const payload={action:'save',version,featured,theme,goal,shelves,...selection(i,j)};
     const {hall}=await window.pokerSocialRequest('player-hall',payload);
     if(stale())return;
     if(!hall?.self||hall.accountId!==account.accountId||!hall.collections)throw Error();
     account=hall;
     syncWeeklyState();
     if(current(i,j)===worn)throw Error();
     status.textContent=worn?'Предмет снят':'Выбор сохранён';
     action.remove();
     const panel=btn.closest('.prizes');
     panel.outerHTML=rewards(n,i);
     btn=main.querySelector('.active [data-piece="'+j+'"]')||main.querySelector('.active .row');
     window.dispatchEvent(new CustomEvent('weekly-kit-saved',{detail:hall}));
     window.pokerCaptureCityGarage?.(hall);
    }catch{
     status.textContent='Не удалось подтвердить сохранение. Обнови коллекции и проверь выбор.';
     action.textContent='Обновить коллекции';
     action.onclick=()=>{d.close();refresh()};
    }finally{saving=false;action.disabled=back.disabled=false}
   };
   d.showModal();
   const vehicle=[0,10,12].includes(j);
   if(vehicle){
    const credits=document.createElement('a');
    credits.href='./assets/garage/models/weekly-credits.txt';
    credits.target='_blank';credits.rel='noopener';
    credits.textContent='ⓘ';
    credits.title='Авторы и лицензии 3D-моделей';
    credits.setAttribute('aria-label',credits.title);
    credits.style.cssText='position:absolute;right:6px;display:grid;place-items:center;width:42px;height:42px;color:#ecd5a0;font-size:20px;text-decoration:none';
    d.querySelector('.head').append(credits);
   }
   if(!vehicle&&j!==1&&j!==11)return;
   const display=d.querySelector('.stage'),message=d.querySelector('.preview-note');
   display.style.aspectRatio='1';
   if(vehicle)display.classList.add('vehicle');
   else display.replaceChildren();
   message.textContent=vehicle?'Загружаем 3D-модель…':'Загружаем образ…';
   async function loadDetail(){
    await window.pokerEnsureScriptDomains?.(['garage']);
    if(!d.open)return;
    const G=window.PokerGarage;
    if(vehicle){
     await window.pokerLoadGarageViewer();
     if(!d.open)return;
     const villaKit={vehicle:i};
     if(j===10)villaKit.paint=i;
     if(j===12)villaKit.edition=i;
     const modelLook={...G.defaults,villaKit,transport:'kart',roadLevel:account.garage?.loadout?.roadLevel||1};
     await window.pokerPrepareGarageVehicle(modelLook);
     if(!d.open)return;
     viewer=window.pokerCreateGarage3D(display,modelLook,{manual:true,yaw:.79,pitch:.23,neon:0});
     if(!viewer)throw Error('3D');
     display.querySelector('canvas').style.touchAction='none';
     message.textContent='Поверни машину пальцем';
    }else{
     const look={...G.defaults,outfitCups:n,villaKit:{outfit:i},watch:'none'};
     if(j===11)look.villaKit.platinum=i;
     if(whole){
      Object.assign(look.villaKit,{seriesBand:i,seriesChain:i});
      look.villaJewels={arms:[[],[]],ring:i,gold:true};
     }
     await G.loadWardrobe(look);
     if(!d.open)return;
     portrait=G.royalPortrait(look);
     if(!portrait)throw Error('portrait');
     if(!dressed){display.replaceChildren(portrait);message.textContent=''}
    }
   }
   loadDetail().catch(()=>{
    if(!d.open||dressed)return;
    display.innerHTML=art(i,j);
    message.textContent='Доступна только миниатюра';
   });
  }
  main.addEventListener('click',event=>{
   const fit=event.target.closest('[data-fit]');
   if(fit)return preview(Number(fit.dataset.fit),11,fit,true);
   const replay=event.target.closest('[data-replay]');
   if(replay){
    const series=Number(replay.dataset.replay);
    return present(series,1,[2,3].filter(tier=>account.collections.counts[series]>=tier).map(tier=>({series,tier})));
   }
   const wear=event.target.closest('[data-collection]');
   if(wear)return saveWeekly(wear,Number(wear.dataset.collection));
   const btn=event.target.closest('[data-piece]');
   if(btn)preview([...main.querySelectorAll('.series')].indexOf(btn.closest('.series')),Number(btn.dataset.piece),btn);
  });
  function syncWeeklyState(){
   main.querySelectorAll('.series').forEach((series,i)=>{
    const worn=!!account.collections.counts[i]&&wearingCollection(i);
    series.classList.toggle('equipped',worn);
    const state=series.querySelector('.row .state');
    state.querySelector('small')?.remove();
    if(worn){
     const label=document.createElement('small');
     label.textContent='✓ Надета';
     state.append(label);
    }
   });
   const remove=main.querySelector('.remove-weekly');
   if(remove)remove.hidden=!account.self||!names.some((_,i)=>collectionPieces.some(j=>current(i,j)));
  }
  async function saveWeekly(button,i=null){
   if(saving||stale()||!account.self)return;
   const remove=i===null;
   if(!remove&&(!account.collections.counts[i]||wearingCollection(i)))return;
   saving=true;
   button.disabled=true;
   button.textContent=remove?'Возвращаем прежний выбор…':'Надеваем коллекцию…';
   main.inert=true;
   try{
    const {version,featured,theme,goal,shelves,accountId,collections}=account;
    const change=remove?{removeWeekly:true,appearanceOnly:true}:{};
    if(!remove){
     const villaKit={...collections.kit};
     delete villaKit.paint;
     delete villaKit.royalCoupe;
     for(const key of ['vehicle','edition','outfit','platinum'])villaKit[key]=i;
     for(const j of [16,17]){
      if(collections.counts[i]>=need(j))villaKit[slots[j]]=i;
      else delete villaKit[slots[j]];
     }
     change.villaKit=villaKit;
     change.jewels={...collections.equipped,ring:i,gold:true};
    }
    const {hall}=await window.pokerSocialRequest('player-hall',{action:'save',version,featured,theme,goal,shelves,...change});
    if(stale())return;
    if(!hall?.self||hall.accountId!==accountId||!hall.collections)throw Error();
    account=hall;
    if(remove)draw(hall.collections.counts.slice(0,7));
    else{
     if(!wearingCollection(i))throw Error();
     const panel=button.closest('.prizes');
     panel.outerHTML=rewards(hall.collections.counts[i],i);
     syncWeeklyState();
    }
    window.dispatchEvent(new CustomEvent('weekly-kit-saved',{detail:hall}));
    window.pokerCaptureCityGarage?.(hall);
   }catch{
    button.disabled=false;
    button.removeAttribute('data-collection');
    button.textContent=remove?'Не удалось снять. Обновить коллекции':'Не удалось надеть. Обновить коллекции';
    button.onclick=refresh;
   }finally{saving=false;main.inert=false}
  }
  function tournamentInfo(item){
   if(!item)return '';
   const price=value=>value.replace(/\s*₽$/, ' ₽').replaceAll(' ',' ');
   const guarantee=price(item.guarantee).replace(/ 000 ₽$/, 'К ₽');
   return `<span class="tournament-info">${esc(item.day)} · ${esc(item.name)}<br><span title="${esc(item.time)}">${esc(item.time.replace(" МСК",""))}</span> · <span title="Бай-ин">${esc(price(item.buyin))}</span> · <span title="Гарантия">GTD ${esc(guarantee)}</span></span>`;
  }
  function draw(counts,deferCars=false){
   const tournaments=window.pokerGetEveningTournamentOptions?.(undefined,{weeklyOnly:true}) || [];
   const total=counts.filter(Boolean).length+' / 7';
   updateProgress(counts);
   main.innerHTML='<section><img src="./assets/player-hall/award-cup-v3.webp" alt=""><small>Турнирные серии</small><div class="title">Гранд-слэм<b>'+total+'</b></div><div class="slam-prize">Собери 7 кубков первым и получи <strong>50 000 ₽</strong></div><div class="bar">'+counts.map((n,k)=>'<i data-day="'+['ПН','ВТ','СР','ЧТ','ПТ','СБ','ВС'][k]+'" class="'+(n?'won':'')+'"></i>').join('')+'</div></section>'+
    names.map((name,i)=>{
     const n=counts[i], last=n%10;
     const word=n%100>=11&&n%100<=14?'побед':last===1?'победа':last>=2&&last<=4?'победы':'побед';
     return `<div class="series ${n?'':'closed'}" style="--glow:${['#994dce88','#a4a92e66','#4873cd88','#36c3bc77','#dc493c77','#f3733077','#ebb75077'][i]}"><button type="button" class="row" aria-expanded="false"><span class="car" style="--width:${[92,54,90,90,88,91,75][i]}%"><img ${deferCars?'data-src':'src'}="./villa-collections/previews/${i}-0.webp" alt=""></span><strong>${name}${n?'<span class="state">'+cup+n+' '+word+'</span>':'<span class="state">'+lock+'Нужна победа</span>'}${tournamentInfo(tournaments[i])}</strong>${arrow}</button><div hidden></div></div>`;
    }).join('');
   const remove=document.createElement('button');
   remove.type='button';
   remove.className='remove-weekly';
   remove.innerHTML=icon('<path d="M3 11a9 9 0 1 1 2 7M3 4v7h7"/>')+'Снять коллекцию';
   remove.onclick=()=>saveWeekly(remove);
   main.querySelector('section').after(remove);
   syncWeeklyState();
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
    else if(rect.bottom>innerHeight)dialog.scrollTop+=Math.min(rect.top-top-6,rect.bottom-innerHeight+8);
   });
  }
  async function refresh(){
   main.innerHTML='<p>Загружаем коллекции…</p>';
   try{
    const {hall}=await window.pokerSocialRequest('player-hall',{action:'get'});
    if(stale()||!host.isConnected)return;
    if(hall?.linked===false){
     account={...hall,self:false,collections:{counts:Array(7).fill(0),kit:{}}};
     draw(account.collections.counts);
     main.insertAdjacentHTML('afterbegin','<p>Привяжи Poker21 в профиле, чтобы получить награды за победы.</p>');
     return;
    }
    const counts=hall?.collections?.counts?.slice(0,7);
    if(!Array.isArray(counts)||counts.length!==7||!counts.every(n=>Number.isSafeInteger(n)&&n>=0))throw Error('Missing weekly totals');
    account=hall;draw(counts);
   }catch{
    if(stale())return;
    updateProgress(null);
    main.innerHTML='<p>Не удалось загрузить коллекции.</p><button class="retry" type="button">Повторить</button>';
    main.querySelector('button').onclick=refresh;
   }
  }
  if(entry){
   account=initial;
   ui.querySelector('.entry').remove();
   dialog.showModal();
   draw(initial.collections.counts.slice(0,7),true);
   const [first,...rest]=entry.earned;
   present(first.series,first.tier,rest);
   return dialog;
  }
  updateProgress(initial.linked?initial.collections?.counts:null);
 }
 async function load(){
  weeklyDialog?.close();
  weeklyDialog=null;
  const root=document.getElementById('homeMyCups'),token=++revision;if(!root)return;root.hidden=true;root.replaceChildren();if(detail?.open)detail.close();if(collection?.open)collection.close();
  const auth=typeof pokerApiAuthJsonBody==='function'?pokerApiAuthJsonBody({}):{};
  if(!auth.initData&&!auth.pwaSession&&!auth.pwaVkSession)return;
  root.hidden=false;root.innerHTML='<p role="status">Загружаем кубки…</p>';
  try{
   const data=await readCups(token);if(token!==revision)return;
   const items=(data.items||[]).slice().sort((a,b)=>b.history.results[0].reward-a.history.results[0].reward);
   root.innerHTML=(items.length?'<header><div><button type="button" class="home-my-cups__all" data-cups-all>Все (<span>'+items.length+'</span>) →</button><button data-cups-step="-1" aria-label="Кубки левее">‹</button><button data-cups-step="1" aria-label="Кубки правее">›</button></div></header>':'')+(items.length?'<div class="home-my-cups__track" tabindex="0" aria-label="Кубки по убыванию выигрыша">'+items.map((item,i)=>{
    const h=item.history,amount=money(h.results[0].reward);
    const date=/^(\d{4})-(\d{2})-(\d{2})/.exec(h.date||'');
    const short=date?date[3]+'.'+date[2]+'.'+date[1].slice(-2):'';
    const label=h.tournament+' · '+amount+(date?' · '+date[3]+'.'+date[2]+'.'+date[1]:'');
    return '<button class="home-my-cups__item" data-cup-index="'+i+'" aria-label="'+esc(label)+'"><img loading="'+(i<6?'eager':'lazy')+'" fetchpriority="'+(i<6?'high':'low')+'" decoding="async" width="144" height="180" src="'+esc(cupThumbnail(item))+'" alt=""><span>'+amount+'</span>'+
      (date?'<time datetime="'+date[0]+'">'+short+'</time>':'')+'</button>';
   }).join('')+'</div>':'<p>Выиграйте первый турнир от 100 ₽, чтобы у вас появился кубок</p>');root.hidden=false;
   if(data.canViewCupBonuses===true)mountWeekly(root,token,data);
   const track=root.querySelector('.home-my-cups__track');root.onclick=e=>{if(e.target.closest('[data-cups-all]')){showAll(items);return;}const cup=e.target.closest('[data-cup-index]'),step=e.target.closest('[data-cups-step]');if(cup)show(items[Number(cup.dataset.cupIndex)]);if(step)track.scrollBy({left:Number(step.dataset.cupsStep)*track.clientWidth*.75,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});};
  }catch(error){if(token!==revision)return;root.hidden=false;root.innerHTML='<p role="status">Не удалось загрузить кубки</p><button class="home-my-cups__retry" type="button">Повторить</button>';root.querySelector('button').onclick=load;console.warn('[home-cups]',error.message);}
 }
 window.pokerOpenMyCups=async valid=>{
  if(document.body.dataset.view!=='profile')document.querySelector('.bottom-nav__item[data-view-target="profile"]')?.click();
  for(let i=0;i<120&&valid();i++){
   const all=document.querySelector('#homeMyCups [data-cups-all]');
   if(all&&document.body.dataset.view==='profile'){all.click();return}
   await new Promise(resolve=>setTimeout(resolve,100));
  }
 };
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
