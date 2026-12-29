// Separate from the analytics bootstrap. Never start a tour based on a missing card.
window.clubTour=(()=>{
  const tips=[
    [".home-daily-poker","Раздача дня","Для игры привяжи Poker21. Каждые 24 часа — 2 бесплатные попытки. Билеты: фулл-хаус — 300 ₽, каре — 800 ₽, стрит-флеш — 3 000 ₽, роял-флеш — 10 000 ₽ на «Нокаут».","Раздать"],
    [".home-lounge-link--raffles","Розыгрыши","Здесь мы разыгрываем турнирные билеты и другие подарки клуба.","Посмотреть розыгрыши"],
    ["#homeWelcomeBonus","Бонус новичка","Вступи в чат, привяжи Poker21 и подпишись на канал. Нажми «Проверить», чтобы получить до 500 ₽ и 6 круток.","Привязать Poker21"]
  ];
  const guestTips=[
    [".home-daily-poker","Раздача дня","Я тут каждый день раздаю билеты до 10 000 ₽. У тебя 2 бесплатные попытки каждые 24 часа. Покажи, кто тут везучий.","Дальше →"],
    [".home-lounge-link--raffles","Розыгрыши","Здесь ежедневные розыгрыши турнирных билетов и бай-инов в приватный кеш — в среднем на 20 000 ₽. Сам бы участвовал, но мне нельзя.","Дальше →"],
    ["#homeWelcomeBonus","Бонус новичка","Я тебе кое-что припас. До 500 ₽ на бонус-баланс и 6 дополнительных круток. Потом спасибо скажешь.","Дальше →"],
    ['.bottom-nav__item[data-view-target="player-hall"]',"Твоя вилла","Пока в гараже велосипед. На 12-м уровне откроется машина. Права проверять не буду.","Вступить в клуб"]
  ];
  const guestKey="two-aces:guest-tour:v1";
  const guestId=()=>String(window.Telegram?.WebApp?.initDataUnsafe?.user?.id||"browser");
  const guestStorage=()=>guestKey+":"+guestId();
  let guestSeen=0;
  function guest(){
    if(active||!home()||window.__pokerTelegramAuth?.status!=="guest")return;
    try{guestSeen=Number(localStorage.getItem(guestStorage()))||guestSeen;}catch{}
    if(guestSeen)return;
    const intro=new AbortController();
    const cancel=()=>intro.abort();
    for(const type of ["pointerdown","keydown","wheel","pagehide"])
      window.addEventListener(type,cancel,{capture:true,signal:intro.signal});
    const timer=setTimeout(()=>{
      cancel();
      if(!active&&!overlay&&home()&&!document.querySelector("dialog[open]"))guide(0,0,true);
    },1200);
    intro.signal.addEventListener("abort",()=>clearTimeout(timer));
  }
  let key,progress,active=false,overlay,events,watch,waiting;
  const entryKey="two-aces:tour:entry";
  function entry(step){
    // Before login, do not attribute anonymous visits to a previous account.
    try{sessionStorage.setItem(entryKey,step);}catch{}
  }
  // Some sections replace the active view, others cover it without changing data-view.
  const coversHome=[
    "dialog[open]", '[aria-modal="true"]', '[role="dialog"]', '[role="alertdialog"]',
    ".hf", ".home-friend-news-modal--club", "#clubNewsOpening",
    ".app-boot-overlay:not(.app-boot-overlay--hidden)"
  ].join(",");
  function blocked(){
    if(!home()||document.body.hasAttribute("data-poker-loading-view"))return true;
    const page=document.querySelector('.view[data-view="home"]');
    if(page&&(!page.classList.contains("view--active")||!page.getClientRects().length))return true;
    for(const node of document.querySelectorAll(coversHome)){
      if(node.closest('.cw-guide,[hidden],[aria-hidden="true"],dialog:not([open])'))continue;
      if(node.getClientRects().length&&getComputedStyle(node).visibility!=="hidden")return true;
    }
    return false;
  }
  let screenWatch;
  function watchHome(resume){
    const paused=blocked();
    if(paused&&!resume)return true;
    screenWatch=new MutationObserver(()=>{
      if(blocked()===paused)return;
      clear();
      if(!resume||!active)return;
      if(paused)resume();
      else watchHome(resume);
    });
    screenWatch.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:["hidden","data-view","data-poker-loading-view","class","open","aria-hidden","aria-modal","role","style"]});
    return paused;
  }
  const home=()=>document.body.dataset.view==="home";
  function track(step,kind){
    window.pokerClubActivity?.("tour2_"+kind+"_"+step,kind==="seen"||kind==="interrupt"?"auto":"manual");
  }
  function save(){
    if(key)try{localStorage.setItem(key,JSON.stringify(progress));}catch{}
  }
  function enter(step,draft){
    if(!active)return;
    progress={...progress,step,...draft};
    save(); track(step,"seen");
  }
  function clear(){
    screenWatch?.disconnect(); events?.abort(); watch?.disconnect(); overlay?.remove();
    overlay=waiting=null;
    document.body.classList.remove("cw-guiding","cw-guest-paused");
  }
  function finish(kind,keepView=false){
    if(active){
      track(progress.step,kind);
      if(kind==="complete")track(progress.step,"done");
      progress={ended:kind};save();
    }
    active=false;clear();
    if(!keepView&&!home())window.setView?.("home");
    queueMicrotask(()=>window.dispatchEvent(new CustomEvent("club-tour-ended")));
  }
  function interrupt(){
    if(active)track(progress.step,"interrupt");
  }
  window.addEventListener("pagehide",interrupt);
  function auth(data){
    const id=data?.user?.memberId||data?.user?.id;
    const next=data?.verified&&id?"two-aces:tour:v3:"+id:null;
    if(next&&next===key&&active)return false;
    interrupt();clear();active=false;key=next;
    if(!key)return;
    try{progress=JSON.parse(localStorage.getItem(key));}catch{progress=null;}
    let source;
    try{source=sessionStorage.getItem(entryKey);sessionStorage.removeItem(entryKey);}catch{}
    if(progress?.ended)return;
    active=true;
    if(!progress?.step){
      try{guestSeen=Number(localStorage.getItem(guestStorage()))||guestSeen;}catch{}
      progress={step:"entrance",guestSeen,name:String(data.user.first_name||data.user.username||"").slice(0,24)};
      save();
      queueMicrotask(()=>{
        track("entry","seen");track("entry","done");
        if(source==="guest"){track("guest","seen");track("guest","done");}
      });
    }
    return progress;
  }
  function replay(){
    const session=window.__pokerTelegramAuth;
    const id=session?.user?.memberId||session?.user?.id;
    if(session?.status!=="verified" || !id)return;
    clear();
    key="two-aces:tour:v3:"+id;
    active=true;
    progress={step:"intro0"};
    if(!home())window.setView?.("home");
    homeIntro();
  }
  function defer(){
    active=false;
    clear();
  }
  function onReturn(index,action){
    clear();
    progress.step=index===3?"finish":"tip"+index;save();
    let left=!home(),opened=false;
    watch=new MutationObserver(()=>{
      if(!home())left=true;
      if(left&&home())guide(index);
      if(!opened&&index===3&&document.body.dataset.view==="profile"){
        const tab=document.getElementById("profilePoker21TabBtn");
        if(tab&&document.getElementById("profileView")?.dataset.profileTabsBound==="1"){
          opened=true;
          tab.click();
        }
      }
    });
    watch.observe(document.body,{attributes:true,attributeFilter:["data-view","data-profile-tabs-bound"],childList:true,subtree:true});
    action();
    if(!home())left=true;
  }
  function homeIntro(index=0){
    if(!active)return;
    clear();
    if(watchHome(()=>homeIntro(index)))return;
    enter("intro"+index);
    events=new AbortController();
    const signal=events.signal;
    for(const type of ["pointerdown","keydown","wheel"])
      window.addEventListener(type,()=>finish("skip",true),{capture:true,signal});
    const timer=setTimeout(()=>guide(index,0,"member"),1200);
    events.signal.addEventListener("abort",()=>clearTimeout(timer));
  }
  function guide(index,attempt=0,preview=false){
    const member=preview==="member";
    if((member&&!active) || (preview&&!member&&active))return;
    const dismiss=()=>member?finish("skip"):clear();
    const prior=preview&&index&&overlay?.querySelector(".cw-hole")?.style;
    clear();
    if(!preview&&!active)return;
    if(preview&&!member&&window.__pokerTelegramAuth?.status!=="guest")return;
    if(watchHome(member?()=>homeIntro(index):preview?null:()=>guide(index)))return;
    if(!preview&&progress.guestSeen>index&&index<2)index=Math.min(progress.guestSeen,2);
    const linkOnly=!preview&&progress.guestSeen>=3&&index===2;
    const [selector,title,copy,label,note]=(preview?guestTips:tips)[index]||[null,"Ну всё, теперь ты свой!","Увидимся за столами! ♠️","В клуб"];
    const villa=preview&&index===guestTips.length-1;
    const element=selector&&document.querySelector(selector);
    const target=villa&&!element?.getClientRects().length?null:element;
    if(!villa&&selector&&!target?.getClientRects().length){
      if(attempt<16){
        events=new AbortController();
        const retry=setTimeout(()=>guide(index,attempt+1,preview),150);
        events.signal.addEventListener("abort",()=>clearTimeout(retry));
        return;
      }
      if(member)return guide(index+1,0,preview);
      if(preview)return clear();
      if(index===2)return guide(3);
      return guide(index+1);
    }
    const step=selector?"tip"+index:"finish";
    if(member){
      if(progress.step!=="intro"+index)enter("intro"+index);
    }else if(preview){
      guestSeen=Math.max(guestSeen,index+1);
      try{localStorage.setItem(guestStorage(),String(guestSeen));}catch{}
    }else enter(step);
    events=new AbortController();
    const {signal}=events;
    const layer=overlay=document.createElement("div");
    layer.className="cw-guide";layer.dataset.step=step;
    if(!preview)document.body.classList.add("cw-guiding");
    document.body.append(layer);
    layer.innerHTML='<div class="cw-hole"></div><aside class="cw-tip" role="dialog" aria-labelledby="cw-hint"><div class="cw-mascot"></div><strong id="cw-hint"></strong><p></p><div class="cw-options"></div></aside>';
    const tip=layer.querySelector("aside"),hole=layer.firstChild;
    tip.querySelector("strong").textContent=title;
    const description=tip.querySelector("p");
    if(villa){
      const question=document.createElement("b");
      question.textContent=member?"А вот и твоя вилла у океана!":"А вот и твоя будущая вилла у океана!";
      description.append(question,document.createElement("br"));
    }
    if(preview){
      const highlight=/(\d+(?: \d{3})* ₽(?: на бонус-баланс)?|6 дополнительных круток|2 бесплатные попытки каждые 24 часа)/;
      for(const part of copy.split(highlight)){
        if(highlight.test(part)){
          const amount=document.createElement("b");
          amount.textContent=part;
          description.append(amount);
        }else description.append(part);
      }
    }else description.textContent=copy;
    if(note){
      const line=document.createElement("b");
      line.className="cw-guest-note";
      line.textContent=note;
      tip.querySelector("p").append(line);
    }
    if(target||preview){
      const count=document.createElement("small");
      count.textContent=(index+1)+" из "+(preview?guestTips:tips).length;
      tip.querySelector("strong").prepend(count);
    }
    function button(text,cls,fn){
      const b=document.createElement("button");b.type="button";b.textContent=text;
      b.className=cls;b.onclick=fn;tip.lastChild.append(b);return b;
    }
    const advance=()=>{track(step,"done");guide(index+1);};
    function dealButton(){
      return document.querySelector('.home-daily-poker :is(#dailyPokerPlayBtn,#dailyPokerExtraBtn):not([hidden])');
    }
    function pokerChoice(){
      const options=tip.lastChild;
      options.replaceChildren();
      options.classList.add("cw-choice");
      tip.querySelector("strong").textContent="У тебя уже есть аккаунт в Poker21?";
      tip.querySelector("p").textContent="Poker21 — наше отдельное приложение для игры в покер.";
      const link=()=>{track(step,"done");onReturn(3,()=>window.setView("profile"));};
      button("Да, хочу привязать","cw-primary",link).focus({preventScroll:true});
      button("Нет, хочу создать","cw-link",()=>{
        options.replaceChildren();
        tip.querySelector("strong").textContent="Как начать";
        tip.querySelector("p").textContent="Скачай Poker21, зарегистрируйся и вступи в «Два туза». Затем вернись в профиль и привяжи аккаунт по ключу клуба.";
        button("Скачать Poker21","cw-primary",()=>onReturn(2,()=>{
          const download=document.querySelector('[data-view-target="download"][data-download-panel="poker21"]');
          if(download)download.click();else window.setView("download");
        })).focus({preventScroll:true});
        button("Назад","cw-link",pokerChoice);
        button("Позже","cw-link",advance);
      });
      button("Позже","cw-link",advance);
      if(!linkOnly)button("Назад","cw-link",()=>guide(2));
    }
    if(preview){
      layer.classList.add("cw-guest-tour");
      layer.dataset.step=(member?"intro":"guest")+index;
      const motion=!window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const duration=motion?(index===0?680:420):0;
      const freeze=()=>document.body.classList.add("cw-guest-paused");
      if(duration){
        const timer=setTimeout(freeze,duration);
        signal.addEventListener("abort",()=>clearTimeout(timer));
        tip.animate([{opacity:0,translate:"0 12px"},{opacity:1,translate:"0 0"}],
          {duration:260,delay:duration,easing:"ease-out",fill:"backwards"});
        if(index===0){
          layer.animate([{opacity:0},{opacity:1}],{duration,easing:"ease-out"});
        }else if(target){
          const from=prior?{left:prior.left,top:prior.top,width:prior.width,height:prior.height}:
            {left:"-4px",top:"-4px",width:innerWidth+8+"px",height:innerHeight+8+"px",opacity:0};
          hole.animate([from,{}],{duration,easing:"cubic-bezier(.22,.65,.3,1)"});
        }else layer.animate([{opacity:0},{opacity:1}],{duration});
      }else freeze();
      document.addEventListener("keydown",e=>{if(e.key==="Escape")dismiss();},{signal});
      if(villa){
        layer.classList.add("cw-villa-tour");
        const photo=document.createElement("div");
        photo.className="cw-villa-photo";
        photo.setAttribute("role","img");
        photo.setAttribute("aria-label","Вилла Two Aces у океана с бассейном и пальмами");
        tip.querySelector("p").before(photo);
        if(!target)layer.classList.add("cw-end");
        if(member){
          button("На главную →","cw-primary",()=>finish("complete")).focus({preventScroll:true});
        }else{
          button(label,"cw-primary",()=>{clear();window.__pokerOpenRegistration();}).focus({preventScroll:true});
          button("Продолжить как гость →","cw-link",clear);
        }
        if(!target)return;
      }
    }
    const main=villa?tip.querySelector(".cw-primary"):button(label,"cw-primary",()=>{
      if(member)track(progress.step,"done");
      if(preview)return guide(index+1,0,preview);
      if(!target)return finish("complete");
      if(index===0){
        const btn=dealButton();
        if(!btn||btn.disabled)return;
        clear();waiting="deal";
        btn.click();return;
      }
      if(index===2)return pokerChoice();
      track(step,"done");
      onReturn(index+1,()=>target.click());
    });
    if(!target){
      layer.classList.add("cw-end");main.focus({preventScroll:true});return;
    }
    if(preview&&!villa)button("Пропустить","cw-link",dismiss);
    else if(linkOnly)pokerChoice();
    else if(!preview){
      button(index===2?"Позже":"Дальше","cw-link",advance);
      button("Пропустить","cw-link cw-quit",()=>finish("skip"));
      if(index&&index>(progress.guestSeen||0))button("←","cw-link cw-prev",()=>guide(index-1)).ariaLabel="Назад";
      if(index===0){
        function sync(){
          const btn=dealButton();
          main.disabled=!btn||btn.disabled||!btn.getClientRects().length;
        }
        sync();watch=new MutationObserver(sync);
        watch.observe(target,{childList:true,subtree:true,attributes:true,attributeFilter:["disabled","hidden"]});
      }
    }
    function bounds(){
      const box=target.getBoundingClientRect();
      const winter=target.closest(".winter-deal");
      if(!winter)return box;
      const cap=getComputedStyle(winter,"::after");
      if(cap.content==="none")return box;
      const capTop=winter.getBoundingClientRect().top+(parseFloat(cap.top)||0);
      const scale=parseFloat(cap.width)/240;
      if(!scale || capTop>=box.top)return box;
      const capLeft=winter.getBoundingClientRect().right-parseFloat(cap.right)-240*scale;
      return {left:box.left,width:box.width,top:capTop,bottom:box.bottom,tableTop:box.top,capLeft,scale};
    }
    function outline(r,top,bottom){
      hole.classList.toggle("cw-cap",!!r.scale);
      if(!r.scale){hole.replaceChildren();return;}
      if(!hole.firstChild){
        hole.innerHTML='<svg aria-hidden="true"><path fill="#000" fill-opacity=".68" fill-rule="evenodd"/><path class="cw-cap-glow"/><path class="cw-cap-rim"/></svg>';
      }
      const [shade,glow,rim]=hole.firstChild.children;
      const w=r.width+6,h=bottom-top,y=r.tableTop-top-3;
      // Follow the crown and the top of the pompom in home-winter-cap.svg coordinates.
      const x=n=>r.capLeft-r.left+3+n*r.scale;
      const v=n=>r.top-top+n*r.scale;
      const d='M18 '+y+' H'+x(-4)+
        ' Q'+x(5)+' '+y+' '+x(14)+' '+v(54)+
        ' Q'+x(30)+' '+v(22)+' '+x(66)+' '+v(15)+
        ' C'+x(92)+' '+v(9)+' '+x(111)+' '+v(-6)+' '+x(145)+' '+v(0)+
        ' Q'+x(182)+' '+v(4)+' '+x(201)+' '+v(31)+
        ' L'+x(212)+' '+v(40)+' Q'+x(220)+' '+y+' '+x(232)+' '+y+
        ' H'+(w-18)+' q18 0 18 18 V'+(h-18)+' q0 18 -18 18 H18 q-18 0 -18 -18 V'+(y+18)+' q0 -18 18 -18Z';
      const pad=2*Math.max(innerWidth,innerHeight);
      shade.setAttribute("d",'M-'+pad+' -'+pad+' H'+pad+' V'+pad+' H-'+pad+' Z '+d);
      for(const path of [rim,glow])path.setAttribute("d",d);
    }
    function place(){
      const r=bounds();
      const top=Math.max(4,r.top-3),bottom=Math.min(innerHeight-4,r.bottom+3);
      Object.assign(hole.style,{left:r.left-3+"px",top:top+"px",width:r.width+6+"px",height:Math.max(0,bottom-top)+"px"});
      outline(r,top,bottom);
      if(villa)tip.style.maxHeight=Math.max(100,top-28)+"px";
      const h=tip.offsetHeight;
      const limit=visibleBottom();
      const y=limit-bottom>=top?bottom+12:top-h-12;
      tip.style.top=Math.max(8,Math.min(y,limit-h-12))+"px";
    }
    const nav=document.querySelector(".bottom-nav");
    function visibleBottom(){
      const bar=nav?.getBoundingClientRect();
      return !villa&&bar?.height&&bar.top>0?Math.min(innerHeight,bar.top):innerHeight;
    }
    function reveal(){
      if(villa)return;
      const rect=bounds();
      if(rect.top<7||rect.bottom+8>visibleBottom())
        target.scrollIntoView({block:"center",behavior:"instant"});
    }
    if(!preview&&!villa)target.scrollIntoView({block:"center",behavior:"instant"});
    else reveal();
    place();
    const ro=new ResizeObserver(()=>{reveal();place();});ro.observe(target);ro.observe(tip);
    if(nav&&!villa)ro.observe(nav);
    signal.addEventListener("abort",()=>ro.disconnect());
    window.addEventListener("resize",()=>{reveal();place();},{signal});
    window.addEventListener("scroll",place,{capture:true,signal});
    if(!preview)document.addEventListener("keydown",e=>{if(e.key==="Escape")finish("skip");},{signal});
    if(!linkOnly)main.focus({preventScroll:true});
  }
  window.addEventListener("poker-daily-hand-finished",()=>{
    if(waiting!=="deal")return;
    waiting="result";track("tip0","done");progress.step="tip1";save();
    const current=progress;
    setTimeout(()=>{if(waiting==="result"&&current===progress)guide(1);},2200);
  });
  window.addEventListener("poker-daily-hand-failed",()=>{if(waiting==="deal")guide(0);});
  async function subscribe(unsubscribe=false){
    const tg=window.Telegram?.WebApp;
    const accountKey=key;
    if(!unsubscribe&&tg?.initData&&!tg.initDataUnsafe?.user?.allows_write_to_pm){
      if(!tg.requestWriteAccess)throw Error("Запрос недоступен. Обнови Telegram или продолжи без подписки.");
      const allowed=await new Promise((resolve,reject)=>{
        const timeout=setTimeout(()=>reject(Error("Нет ответа Telegram. Попробуй ещё раз.")),30000);
        tg.requestWriteAccess(ok=>{clearTimeout(timeout);resolve(ok);});
      });
      if(!allowed || key!==accountKey)return false;
    }
    const res=await fetch(getApiBase()+"/api/raffle-subscribe",{
      method:"POST",headers:{"Content-Type":"application/json"},signal:AbortSignal.timeout(12000),
      body:JSON.stringify(pokerApiAuthJsonBody({clubWelcome:true,unsubscribe}))
    });
    const data=await res.json();
    if(!res.ok||!data.ok||data.subscribed!==!unsubscribe)throw Error(data.error||"Не удалось изменить подписку.");
    window.dispatchEvent(new CustomEvent("poker-raffle-subscription-change",{detail:data}));
  }
  function draft(values){
    if(active){Object.assign(progress,values);save();}
  }
  return {auth,replay,defer,entry,guest,homeIntro,track,enter,guide,finish,subscribe,draft,isActive:()=>active};
})();
