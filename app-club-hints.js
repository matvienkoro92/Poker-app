// Contextual tips stay local and never advance the registration tour.
(()=>{
  const tips = {
    play:['Турнир вечера','Мы катим сутки напролёт, но в 18:00 МСК каждый день — общий сбор в главном турнире вечера. Каждый день — разный. Смотри не перепутай бай-ин и гарантию)'],
    wardrobe:['Гардероб','Приоденься. Встречают по одёжке, провожают по размеру стека.'],
    garage:['Гараж','Начнём с велосипеда. На 12-м уровне откроется первая машина. Главное — не проиграй и велик.'],
    cars:['Гараж','Я бы начал с выбора машины. Только не говори, что приехал сюда на велосипеде.'],
    living:['Гостиная','Здесь я играю с друзьями в нарды и шахматы. За бильярдом — в соседнюю комнату. Хоть где-то отдохну от переездов!'],
    billiards:['Бильярдная','Я тут осваиваю русский бильярд и пул. Приглашай друга. Посмотрим, у кого лучше с углами!'],
    profile:['Твой профиль','Здесь твой уровень и кубки. Загляни в «Друзья», чтобы принять заявки, а в Poker21 — чтобы посмотреть статистику.'],
    wins:['Победы клуба','Здесь я слежу за победами наших игроков. Увидишь знакомого — поздравь. Даже если это он тебя выбил.'],
    free:['Бесплатные турниры','Сыграй с нашими кентами из чата бесплатно в покер, нарды или бильярд. Хорошо отвлекает от переездов.'],
    jackpot:['За комбинации','Скупаем каре, стрит-флеши и роял-флеши — собирай, заплатим сразу.']
  };
  const seen=new Set();
  let current, timer;
  function owner(){
    const auth=window.__pokerTelegramAuth;
    return auth?.status==='verified' && (auth.user?.memberId || auth.user?.id);
  }
  function storageKey(name){
    return 'twoaces:hint:v1:'+owner()+':'+(name==='cars'?'garage':name);
  }
  function read(key){
    if(seen.has(key))return true;
    try{return localStorage.getItem(key)==='1';}catch{return false;}
  }
  const targets={
    play:'.play-card:not(.play-month)',
    hall:'.player-hall__lounge-arrow,.player-hall__space-arrow--right',
    garage:'.garage-vehicle-switch, .garage-basic-vehicle__label, .player-hall__garage-object--kart',
    wardrobe:'.garage-wardrobe-families, .garage-categories, .garage-showcase__open, .garage-character-stage',
    living:'.living-game-case',
    billiards:'.villa-billiards-table',
    wins:'#homeFriendNewsList',
    profile:'#profileTabs',
    free:'.home-free-tournament-cards',
    jackpot:'.home-jackpot-guide'
  };
  function spotlight(name,host,tip){
    if(name==='cars')name='garage';
    const hall=name==='hall';
    const layer=document.createElement('div');
    layer.className='club-focus';
    layer.setAttribute('aria-hidden','true');
    if(hall)layer.style.position='absolute';
    tip.before(layer);
    const controller=new AbortController();
    let frame=0;
    function layout(){
      frame=0;
      if(!tip.isConnected || !host.isConnected || host.closest('[hidden],dialog:not([open])'))return stop();
      const area=layer.getBoundingClientRect();
      const w=area.width,h=area.height;
      const homeTip=name==="free" || name==="jackpot";
      const limit=homeTip?homeBottom():h;
      const boxes=[];
      for(const selector of targets[name].split(',')){
        for(const el of host.querySelectorAll(selector)){
          const r=el.getBoundingClientRect();
          if(!r.width || !r.height || getComputedStyle(el).visibility==='hidden')continue;
          const x=Math.max(3,r.left-area.left-3), y=Math.max(3,r.top-area.top-3);
          const right=Math.min(w-3,r.right-area.left+3);
          let bottom=Math.min(limit-3,r.bottom-area.top+3);
          if(name==='wins')bottom=Math.min(bottom,y+Math.min(h*.38,310));
          if(right-x<12||bottom-y<12)continue;
          boxes.push({x,y,width:right-x,height:bottom-y});
        }
        if(boxes.length && !hall)break;
      }
      layer.replaceChildren();
      if(!boxes.length)return;
      const top=Math.min(...boxes.map(b=>b.y)),bottom=Math.max(...boxes.map(b=>b.y+b.height));
      if(homeTip){
        const above=top>limit-bottom;
        const y=above?Math.max(7,top-tip.offsetHeight-10):Math.min(bottom+10,limit-tip.offsetHeight-7);
        tip.style.top=Math.max(7,y)+'px';
        tip.style.bottom='auto';
      }else if(!hall && (host!==document.body || name==="play" || name==="profile")){
        const above=top>h-bottom;
        const available=(above?top:h-bottom)-24;
        tip.style.maxHeight=Math.max(88,available)+'px';
        tip.style.top=above?Math.max(8,top-tip.offsetHeight-12)+'px':Math.min(h-tip.offsetHeight-10,bottom+18)+'px';
        tip.style.bottom='auto';
      }
      const openings=boxes.map(({x,y,width,height})=>{
        const radius=Math.min(18,height/2,width/2);
        const rim=document.createElement('i');
        rim.style.cssText='left:'+x+'px;top:'+y+'px;width:'+width+'px;height:'+height+'px;border-radius:'+radius+'px';
        layer.append(rim);
        return '<rect x="'+x+'" y="'+y+'" width="'+width+'" height="'+height+'" rx="'+radius+'" fill="black"/>';
      });
      layer.insertAdjacentHTML('afterbegin','<svg width="100%" height="100%"><defs><mask id="club-tip-mask"><rect width="100%" height="100%" fill="white"/>'+openings.join('')+'</mask></defs><rect width="100%" height="100%" fill="black" opacity=".68" mask="url(#club-tip-mask)"/></svg>');
    }
    function update(){if(!frame)frame=requestAnimationFrame(layout);}
    const observer=new MutationObserver(()=>{
      if(!tip.isConnected || !host.isConnected || host.closest('[hidden],dialog:not([open])'))stop();
    });
    function stop(){
      observer.disconnect();
      controller.abort();
      cancelAnimationFrame(frame);
      layer.remove();
      tip.remove();
      if(current===tip)current=null;
    }
    observer.observe(tip.parentNode,{childList:true});
    const modal=host.closest('dialog,#homeFriendNewsModal');
    if(modal)observer.observe(modal,{childList:true,attributes:true,attributeFilter:['open','hidden']});
    window.addEventListener('resize',update,{signal:controller.signal});
    document.addEventListener('scroll',e=>{if(e.target!==tip)update();},{capture:true,passive:true,signal:controller.signal});
    layout();
  }
  window.pokerHallSpotlight=(room,tip)=>spotlight('hall',room,tip);
  function close(){
    clearTimeout(timer);
    current?.remove();
    current=null;
  }
  function show(name,host,delay=300){
    if(!owner() || !host || !tips[name])return;
    const key=storageKey(name);
    const space=host.dataset.space;
    if(read(key))return;
    close();
    timer=setTimeout(()=>{
      if(space!==host.dataset.space || !owner() || storageKey(name)!==key || !host.isConnected || !host.getClientRects().length ||
         host.closest('[hidden],dialog:not([open])') || window.clubTour?.isActive() ||
         document.querySelector('.cw-guide,.villa-key-intro[open],.villa-hall-hint'))return;
      if(name==='profile' && (document.body.dataset.view!=='profile' || !profileTabs?.getClientRects().length))return;
      if(name==='play'){
        const card=document.querySelector('.view--active[data-view="download"] [data-play-panel="tournament"] '+targets.play);
        if(document.body.dataset.view!=='download' || !card?.getClientRects().length || card.closest('[inert]'))return;
        const r=card.getBoundingClientRect();
        if(r.right<=0 || r.left>=innerWidth || r.bottom<=0 || r.top>=innerHeight)return;
      }
      const modal=host.closest('dialog');
      if(!modal && document.querySelector('dialog[open]'))return;
      const [title,copy]=tips[name];
      const node=document.createElement('aside');
      node.className='club-context-tip';
      node.dataset.hint=name;
      node.setAttribute('aria-label','Подсказка ПокерМанки');
      node.innerHTML='<strong></strong><p></p><button type="button">Понятно</button>';
      node.firstChild.textContent=title;
      node.querySelector('p').textContent=copy;
      node.querySelector('button').onclick=close;
      (modal || host).append(node);
      if(host===document.body){
        node.lastChild.textContent='×';
        node.lastChild.setAttribute('aria-label','Закрыть подсказку');
      }
      current=node;
      spotlight(name,host,node);
      seen.add(key);
      try{localStorage.setItem(key,'1');}catch{}
    },delay);
  }
  window.pokerClubHint=show;
  document.addEventListener('poker:first-play-frame',()=>show('play',document.body,500));
  document.addEventListener('click',e=>{
    if(!current?.contains(e.target))close();
  },true);
  document.addEventListener('close',e=>{if(current && e.target.contains(current))close();},true);
  window.addEventListener('poker-telegram-auth',close);
  let profileTabs;
  function checkProfile(){
    if(document.body.dataset.view!=='profile'){
      if(current?.dataset.hint==='profile')close();
      return;
    }
    if(profileTabs?.getClientRects().length)show('profile',document.body,450);
  }
  const profile=document.querySelector('.view[data-view="profile"]');
  if(profile){
    const visibility=new IntersectionObserver(([entry])=>{
      if(entry.isIntersecting)checkProfile();
      else if(current?.dataset.hint==='profile')close();
    });
    function watchTabs(){
      const tabs=document.getElementById('profileTabs');
      if(!tabs || tabs===profileTabs)return;
      loading.disconnect();
      visibility.disconnect();
      profileTabs=tabs;
      visibility.observe(tabs);
    }
    // The lazy fragment replaces its placeholder, including the view node.
    const loading=new MutationObserver(watchTabs);
    loading.observe(profile.parentNode,{childList:true});
    watchTabs();
    new MutationObserver(checkProfile).observe(document.body,{attributes:true,attributeFilter:['data-view']});
    window.addEventListener('poker-telegram-auth',checkProfile);
  }
  const sections=[['free','.home-free-tournament-cards'],['jackpot','.home-jackpot-guide']];
  let pause;
  function homeBottom(){
    const nav=document.querySelector('.bottom-nav')?.getBoundingClientRect();
    return nav?.height && nav.top>0?Math.min(innerHeight,nav.top):innerHeight;
  }
  function hideHomeTip(){
    clearTimeout(pause);
    if(current?.parentNode===document.body && current.dataset.hint!=='profile')close();
  }
  new MutationObserver(hideHomeTip).observe(document.body,{attributes:true,attributeFilter:['data-view']});
  document.addEventListener('scroll',e=>{
    const target=e.target===document?document.scrollingElement:e.target;
    const home=document.querySelector('.view[data-view="home"]');
    if(!home || !target?.contains?.(home))return;
    hideHomeTip();
    if(!owner() || document.body.dataset.view!=='home' || window.clubTour?.isActive())return;
    pause=setTimeout(()=>{
      if(current?.isConnected || document.body.dataset.view!=='home' || [...document.querySelectorAll('dialog[open],[aria-modal="true"]')].some(el=>el.getClientRects().length))return;
      const bottom=homeBottom();
      for(const [name,selector] of sections){
        const section=document.querySelector(selector);
        if(!section || read(storageKey(name)))continue;
        const r=section.getBoundingClientRect();
        // Tall sections may never fit between the header and the bottom navigation.
        const visible=Math.min(bottom,r.bottom)-Math.max(0,r.top);
        if(r.height && visible>=Math.min(r.height,bottom)*.55){
          show(name,document.body,0);
          break;
        }
      }
    },350);
  },{capture:true,passive:true});
})();
