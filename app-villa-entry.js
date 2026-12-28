/* The arrival screen opens before the optional profile bundle is downloaded. */
(function(){
  'use strict';
  window.pokerVillaLoadingMarkup=function(){
    return '<header class="villa-loading__header"><span class="villa-loading__brand">TWO ACES <i>♠</i></span><button type="button" data-hall-close aria-label="Закрыть загрузку виллы">✕</button></header>'+
      '<section class="villa-loading" aria-busy="true"><div class="villa-loading__eyebrow">ВАШ ДОМ У ОКЕАНА</div><h2 id="playerHallTitle">Вилла</h2><div class="villa-loading__coordinates" aria-hidden="true">PRIVATE RESIDENCE · TWO ACES</div>'+
      '<div class="villa-loading__aerial" aria-hidden="true"><div class="villa-loading__orbit"></div><div class="villa-loading__map"><img src="./assets/player-hall/coastal-house-map-v8-small.webp" alt="" width="720" height="420" fetchpriority="low"><div class="villa-loading__indicator" aria-hidden="true"><span class="villa-loading__spinner">♠</span><span>Загрузка…</span></div><span class="villa-loading__water"></span><span class="villa-loading__water villa-loading__water--pool"></span><span class="villa-loading__scan"></span><span class="villa-loading__light villa-loading__light--home"></span><span class="villa-loading__light villa-loading__light--lounge"></span><span class="villa-loading__light villa-loading__light--garage"></span><svg class="villa-loading__route" viewBox="0 0 100 58.33"><path d="M47 53V44L44 36V24H72V32L68 41"/></svg></div><span class="villa-loading__north">N<br>↑</span><span class="villa-loading__caption">ВИД СВЕРХУ / РЕЗИДЕНЦИЯ</span></div>'+
      '<div class="villa-loading__welcome"><span class="villa-loading__key" aria-hidden="true">♠</span><p class="villa-loading__status" role="status">Загружаем виллу…</p><p class="villa-loading__hint">Ваше место силы уже близко</p><div class="villa-loading__track" aria-hidden="true"><span></span></div><div class="villa-loading__destinations" aria-hidden="true"><span>Дом</span><i></i><span>Лаунж</span><i></i><span>Гараж</span></div></div></section>';
  };
  window.pokerShowVillaLoading=function(){
    var shell=window.pokerVillaDialog;
    if(!shell){shell=document.createElement('dialog');window.pokerVillaDialog=shell;document.body.appendChild(shell);}
    shell.className='player-hall-dialog player-hall-dialog--pending';
    shell.setAttribute('aria-labelledby','playerHallTitle');
    shell.innerHTML=window.pokerVillaLoadingMarkup();
    if(!shell.open)shell.showModal();
    var mobile = window.innerWidth <= 600 && (navigator.maxTouchPoints > 0 || 'ontouchstart' in window);
    // Start the same panorama that the room will display, alongside the Villa bundle.
    if(!shell._roomImage || (shell._roomImage.complete && !shell._roomImage.naturalWidth)){
      var image = new Image();
      if (mobile) {
        var picture = document.createElement('picture');
        var source = document.createElement('source');
        source.type = 'image/avif';
        source.srcset = './assets/player-hall/friends-hall-garage-panorama-v6-mobile.avif';
        picture.append(source, image);
      }
      image.src = mobile
        ? './assets/player-hall/friends-hall-garage-panorama-v6-mobile.webp'
        : './assets/player-hall/friends-hall-garage-panorama-v5-hd.webp';
      shell._roomImage = image;
    }
    // The wardrobe renderer always uses this base, including for a guest.
    if (mobile &&
        typeof window.pokerProfileLayerImage === 'function') {
      window.pokerProfileLayerImage('bodyBaseSlim-v4');
      window.pokerProfileLayerImage('hand-detail-v3');
    }
    return shell;
  };
  window.pokerFailVillaLoading=function(shell,message){
    if(!shell||!shell.open)return;
    var status=shell.querySelector('.villa-loading__status');
    if(status){status.textContent=message;status.setAttribute('role','alert');}
    var section=shell.querySelector('.villa-loading');
    if(section){section.setAttribute('aria-busy','false');var retry=document.createElement('button');retry.type='button';retry.className='villa-loading__retry';retry.dataset.villaLoadRetry='';retry.textContent='Попробовать ещё раз';section.appendChild(retry);}
  };
  document.addEventListener('click',function(e){
    var close=e.target.closest('[data-hall-close]'),retry=e.target.closest('[data-villa-load-retry]'),shell=window.pokerVillaDialog;
    if(!shell||!shell.open||!shell.classList.contains('player-hall-dialog--pending'))return;
    if(close&&shell.contains(close))shell.close();
    if(retry&&shell.contains(retry)){shell.close();var entry=document.querySelector('.bottom-nav__item[data-view-target="player-hall"]');if(entry)entry.click();}
  });
})();

// Entry controller adapted from villa-repeat-3-5. Keep the heavy scene off the boot path.
(function(){
 'use strict';
 let session='',generation=0,job,active,busy=false,again=false,last=0,failures=0;
 function identity(){
  try{
   const body=pokerApiAuthJsonBody({});
   if(window.__pokerTelegramAuth?.status==='guest'&&!body.pwaSession&&!body.pwaVkSession)return '';
   return body.pwaSession||body.pwaVkSession||body.initData||'';
  }catch{return ''}
 }
 function onHome(){
  return document.body.dataset.view==='home'&&!document.body.hasAttribute('data-poker-loading-view');
 }
 // Resume automatic awards only when navigation has settled back on Home.
 const navigation=new MutationObserver(()=>{
  if(!onHome())return;
  navigation.disconnect();
  schedule(0);
 });
 function blocked(ownDialog){
  return !onHome()||document.hidden||document.body.matches('.pwa-auth-gated,.pwa-auth-preinit,.cw-guiding')||
   Array.from(document.querySelectorAll('dialog[open],.cw-guide,.modal--open,#pwaAuthScreen[aria-hidden="false"],[aria-modal="true"],[role="dialog"]'))
    .some(el=>el!==ownDialog&&!el.hidden&&el.getAttribute('aria-hidden')!=='true'&&el.getClientRects().length&&getComputedStyle(el).visibility!=='hidden');
 }
 function schedule(delay=400){
  clearTimeout(job);
  job=setTimeout(check,delay);
 }
 function reset(key){
  navigation.disconnect();
  generation++;session=key;last=0;failures=0;again=false;busy=false;
  active?.close();active=null;
 }
 function check(){
  const key=identity();
  if(key!==session)reset(key);
  if(!key||document.hidden||active?.open)return;
  if(busy){again=true;return}
  if(!onHome()){
   navigation.observe(document.body,{attributes:true,attributeFilter:['data-view','data-poker-loading-view']});
   return;
  }
  if(blocked()){schedule(900);return}
  const elapsed=Date.now()-last;
  if(elapsed<1500){schedule(1550-elapsed);return}
  const id=generation;
  const valid=()=>id===generation&&identity()===key;
  const request=payload=>window.pokerSocialRequest('player-hall',payload);
  async function waitForClose(dialog){
   active=dialog;
   await new Promise(resolve=>dialog.addEventListener('close',resolve,{once:true}));
   if(active===dialog)active=null;
   return dialog.returnValue;
  }
  async function run(){
   const {pending,accountId,cups,honors=[],weeklyAwards=[],yearPending}=await request({action:'prizes-entry'});
   if(!valid())return;
   if(yearPending&&accountId&&window.pokerOpenYear2026){
    if(blocked()){again=true;return}
    const grant=await request({action:'year-start',accountId}).catch(()=>null);
    if(!valid())return;
    if(blocked()){again=true;return}
    if(grant?.granted){
     const recap=window.pokerOpenYear2026(accountId);
     if(recap?.open)await waitForClose(recap);
     if(!valid())return;
    }
   }
   const firstCup=cups?.wins?.[0]||cups?.history?.[0];
   // Fetch the first artwork alongside the scene module and earlier awards.
   function warmCup(item){
    if(!item||!window.PokerHallTrophies)return;
    const image=new Image();
    image.src=window.PokerHallTrophies.forItem(item);
   }
   warmCup(firstCup);
   if(honors.length){
    const {openHonor}=await import('./app-honor-ceremony.mjs?v=4');
    for(const event of honors){
     if(!valid())return;
     if(blocked()){again=true;return}
     const dialog=await openHonor(event,accountId,valid,blocked);
     if(!dialog){if(valid())again=true;return}
     const action=await waitForClose(dialog);
     if(!valid())return;
     if(action==='collections'){
      await window.pokerEnsureLazyDomains(['villa','garage'],{scripts:true,styles:true});
      if(valid())await window.pokerOpenPrizeCollection();
      again=true;return;
     }
    }
   }
   let weeklyHall;
   if(weeklyAwards.length&&valid()&&window.pokerPresentWeeklyAwards){
    if(blocked()||window.pokerWeeklyDialogOpen?.()){again=true;return}
    try{
     const {hall}=await request({action:'get'});
     if(!valid()||hall?.accountId!==accountId)return;
     if(blocked()||window.pokerWeeklyDialogOpen?.()){again=true;return}
     weeklyHall=hall;
     const catalog=window.pokerPresentWeeklyAwards(hall,weeklyAwards,valid);
     if(catalog)await waitForClose(catalog);
    }catch(error){
     if(!valid())return;
     if(!firstCup)throw error;
     // Keep the award pending and continue with the already loaded cups.
    }
   }
   if(pending&&valid()){
   if(blocked()){again=true;return}
    try{
     await window.pokerEnsureScriptDomains(['prize-presentation','reward-catalogs']);
     if(!valid())return;
     const hall=weeklyHall||(await request({action:'get'})).hall;
     if(!valid()||hall?.accountId!==accountId)return;
     if(blocked()){again=true;return}
     if(window.pokerPresentNewPrizes?.(hall)){
      const weekly=document.querySelector('.aces-celebrate[open]');
      if(weekly)await waitForClose(weekly);
     }
    }catch(error){
     // A separate villa request must not strand already fetched tournament cups.
     if(!valid())return;
     if(!firstCup)throw error;
     if(blocked()){again=true;return}
    }
   }
   if(cups?.history?.length||cups?.wins?.length){
    const {prepare}=await import('./app-cup-ceremony.mjs?v=10');
    const queue=cups.wins.map(item=>({kind:'win',items:[item]}));
    for(const item of cups.history)queue.push({kind:'archive-win',items:[item]});
    let dialog;
    function present(show,next){
     dialog=show(dialog);
     active=dialog;
     warmCup(next);
     return new Promise(resolve=>{
      function resume(){
       dialog.removeEventListener('cup-next',resume);
       dialog.removeEventListener('close',resume);
       resolve();
      }
      dialog.addEventListener('cup-next',resume);
      dialog.addEventListener('close',resume);
     });
    }
    try{
     if(queue.length>=5){
      // Preview only. Each individual cup still gets its own server receipt.
      const items=queue.map(entry=>entry.items[0]).sort((a,b)=>
       Date.parse(b.history.date)-Date.parse(a.history.date)).slice(0,5);
      const preview=await prepare({kind:'history',items},0,queue.length);
      if(!valid())return;
      if(blocked()){again=true;return}
      await present(preview,queue[0].items[0]);
      if(!valid()||!dialog.open)return;
     }
     for(const [index,entry] of queue.entries()){
      if(!valid())return;
      if(blocked(dialog)){again=true;return}
      const show=await prepare(entry,index+1,queue.length);
      if(!valid())return;
      if(blocked(dialog)){again=true;return}
      const ids=entry.items.map(x=>x.history.tournamentId);
      const attempt=Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('');
      const receipt={action:'cups-seen',accountId,kind:entry.kind,ids,attempt};
      // Attach navigation handlers immediately, even for a fast tap on Skip.
      const advance=present(show,queue[index+1]?.items[0]);
      const visible=await new Promise(resolve=>{
       function finish(event){
        dialog.removeEventListener('cup-visible',finish);
        dialog.removeEventListener('close',finish);
        resolve(event.type==='cup-visible');
       }
       dialog.addEventListener('cup-visible',finish);
       dialog.addEventListener('close',finish);
      });
      if(!valid())return;
      if(!visible||!dialog.open||blocked(dialog)){again=true;return}
      let result;
      try{result=await request(receipt)}
      catch{
       if(!valid())return;
       result=await request({...receipt,retry:true});
      }
      if(!valid())return;
      if(!result.claimed){again=true;return}
      await advance;
      if(!valid()||!dialog.open)return;
     }
    }finally{
     if(dialog?.open)dialog.close();
     if(active===dialog)active=null;
    }
   }

  }
  busy=true;last=Date.now();
  run().then(()=>{if(valid())failures=0}).catch(()=>{if(valid()&&failures++<2)again=true}).finally(()=>{
   if(id!==generation)return;
   busy=false;
   if(again){again=false;schedule(failures?2500:500)}
  });
 }
 window.pokerReplayHonor=async(event,accountId)=>{
  const key=identity(),valid=()=>!!key&&identity()===key;
  if(active?.open||!valid()||document.querySelector('.aces-honor[open]'))return;
  const {openHonor}=await import('./app-honor-ceremony.mjs?v=4');
  const dialog=await openHonor(event,accountId,valid,()=>false,true);
  if(dialog)return waitForClose(dialog);
 };
 function auth(){
  const key=identity();
  if(key!==session)reset(key);
  if(!busy&&!active?.open)schedule(100);
 }
 for(const name of ['poker-telegram-auth','poker-auth-changed','online','pageshow'])window.addEventListener(name,auth);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)auth()});
 window.Telegram?.WebApp?.onEvent?.('activated',auth);
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',auth,{once:true});
 else auth();
})();
