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

// Auth may finish before or after this deferred script, including on Telegram resume.
(function(){
 'use strict';
 let session='',generation=0,job=0,active=null,busy=false,again=false,last=0,failures=0;
 function showCups(items,valid){
  const d=document.createElement('dialog');
  d.className='aces-entry-cups';
  d.setAttribute('aria-label','Кубки победителя');
  d.style.cssText='padding:0;border:none;width:100vw;max-width:none;height:100dvh;max-height:none;background:#03100f;color:#fff4d9';
  const host=document.createElement('div');d.append(host);
  const root=host.attachShadow({mode:'open'});
  root.innerHTML=`<style>
   main{min-height:100dvh;box-sizing:border-box;padding:max(20px,env(safe-area-inset-top)) 22px max(24px,env(safe-area-inset-bottom));display:flex;flex-direction:column;align-items:center;text-align:center;background:radial-gradient(ellipse at 50% 40%,#5f542c66,transparent 47%),linear-gradient(160deg,#10352c,#030b0b 70%);font:16px system-ui}
   header{width:min(100%,520px);display:flex;align-items:center;justify-content:space-between;font-size:12px;letter-spacing:2px;color:#edce8f}
   button{border:0;cursor:pointer;background:linear-gradient(115deg,#ffedb3,#dfad50);color:#281900;font:bold 16px system-ui;border-radius:30px;padding:14px 28px}
   header button{background:none;color:#ffebbd;font-size:14px;padding:12px 0 12px 14px}
   article{margin:auto;width:min(100%,500px);overflow-wrap:anywhere;padding:16px 0}
   h1{font:clamp(34px,6vh,60px) Georgia;margin:8px 0;color:#ffdf93}
   h2{font:bold 22px system-ui;margin:12px 0}
   img{display:block;width:100%;height:39dvh;object-fit:contain;filter:drop-shadow(0 10px 24px #dca54942);margin:10px auto}
   strong{display:block;font-size:32px;color:#ffd47d;margin:8px 0}
   small{color:#decda9}
   @media(prefers-reduced-motion:no-preference){img{animation:rise .75s ease-out both}@keyframes rise{from{opacity:0;transform:translateY(25px) scale(.8)}}}
  </style><main><header>♠ TWO ACES<button>Пропустить</button></header><article aria-live="polite"><small></small><h1>Победа!</h1><div></div><img alt="Кубок победителя"><h2></h2><strong></strong><small></small></article><button></button></main>`;
  const q=s=>root.querySelector(s),next=q('main > button');
  let n=0;
  function draw(){
   const item=items[n],h=item.history,r=h.results[0];
   q('small').textContent='КУБОК  ·  '+(n+1)+' / '+items.length;
   q('div').textContent=r.nick;
   const img=q('img').cloneNode(false);
   img.src=window.PokerHallTrophies?.forItem(item)||'./assets/player-hall/trophy-champion-v3.webp';
   q('img').replaceWith(img);
   q('h2').textContent=h.tournament;
   q('strong').textContent=r.reward.toLocaleString('ru-RU')+' ₽';
   q('article small:last-child').textContent='1-е место  ·  '+h.date.slice(0,10).split('-').reverse().join('.');
   next.textContent=n+1<items.length?'Следующий кубок →':'Готово';
  }
  function finish(){
   if(valid())for(let i=0;i<items.length;i+=100)
    window.pokerSocialRequest('player-hall',{action:'cups-seen',ids:items.slice(i,i+100).map(x=>x.id)}).catch(()=>{});
   d.close();
  }
  next.onclick=()=>++n<items.length?draw():finish();
  q('header button').onclick=finish;
  d.oncancel=e=>{e.preventDefault();finish()};
  d.onclose=()=>d.remove();
  draw();document.body.append(d);d.showModal();next.focus();return d;
 }
 function identity(){
  try{
   const body=pokerApiAuthJsonBody({});
   return body.pwaSession||body.pwaVkSession||body.initData||'';
  }catch{return ''}
 }
 function blocked(){
  return document.hidden||document.body.matches('.pwa-auth-gated,.pwa-auth-preinit')||
    Array.from(document.querySelectorAll('dialog[open],[aria-modal="true"]:not([hidden]):not([aria-hidden="true"])')).some(el=>el.getClientRects().length&&getComputedStyle(el).visibility!=='hidden');
 }
 function schedule(delay=160){
  clearTimeout(job);
  job=setTimeout(check,delay);
 }
 function reset(key){
  generation++;session=key;last=0;failures=0;again=false;busy=false;
  if(active){active.close();active=null}
 }
 function check(){
  const key=identity();
  if(key!==session)reset(key);
  if(!key||document.hidden||active?.open)return;
  if(busy){again=true;return}
  if(blocked()){schedule(450);return}
  const elapsed=Date.now()-last;
  if(elapsed<1200){schedule(1250-elapsed);return}
  const id=generation;
  const valid=()=>id===generation&&identity()===key;
  async function run(){
   if(!valid()||blocked()||active?.open)return;
   const {pending,accountId,cups=[]}=await window.pokerSocialRequest('player-hall',{action:'prizes-entry'});
   if(!valid())return;
   if(pending){
   const [result]=await Promise.all([
    window.pokerSocialRequest('player-hall',{action:'get'}),
    window.pokerEnsureScriptDomains(['reward-catalogs','villa','garage'])
   ]);
   if(!valid()||result.hall?.accountId!==accountId)return;
   if(blocked()){again=true;return}
   active=window.pokerPresentEntryPrizes(result.hall,valid)||null;
   const shown=active;
   if(shown)await new Promise(resolve=>shown.addEventListener('close',()=>{if(active===shown)active=null;resolve()},{once:true}));
   }
   if(!valid())return;
   if(cups.length){
    if(blocked()){again=true;return}
    const shown=active=showCups(cups,valid);
    await new Promise(resolve=>shown.addEventListener('close',()=>{if(active===shown)active=null;resolve()},{once:true}));
   }
   failures=0;
  }
  busy=true;last=Date.now();
  const locks=navigator.locks;
  const task=locks?locks.request('two-aces-prize-entry',{ifAvailable:true},lock=>lock?run():null):run();
  task.catch(()=>{if(valid()&&failures++<2)again=true}).finally(()=>{
   if(id!==generation)return;
   busy=false;
   if(again){again=false;schedule(failures?2500:500)}
  });
 }
 function auth(){
  const key=identity();
  if(key!==session)reset(key);
  schedule();
 }
 for(const name of ['poker-telegram-auth','poker-auth-changed','online','pageshow'])window.addEventListener(name,auth);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)auth()});
 window.Telegram?.WebApp?.onEvent?.('activated',auth);
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',auth,{once:true});
 else auth();
})();
