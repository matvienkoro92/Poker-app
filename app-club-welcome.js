// First visit and club card setup.
(() => {
  "use strict";
  const rooms = [
    ["Гостиная",45,41,"./assets/player-hall/living-ocean-v1.webp","Здесь можно сыграть в шахматы или нарды с друзьями."],
    ["Бильярдная",72,43,"./assets/player-hall/billiards-table-classic-v4.webp","За этим столом играют в русский бильярд и пул."],
    ["Гараж",66,68,"./assets/player-hall/friends-hall-garage-panorama-v5-hd.webp","Здесь можно выбрать транспорт и подготовиться к заезду."],
    ["Покерная «Свои»",28,61,"./assets/player-hall/friends-lounge-two-aces-v1.webp","Место за общим столом для встреч с друзьями клуба."],
    ["Комната достижений",46,70,"./assets/player-hall/lounge-room-v4.webp","Здесь можно посмотреть свои награды и вспомнить победы."]
  ];
  const tour=window.clubTour;
  const stages=["keys","contact","look","map","garage","social"];
  let dialog,state,controller,pageEvents;
  function el(parent, tag, cls, text) {
    const node = document.createElement(tag);
    node.className = cls;
    if (text != null) node.textContent = text;
    parent.append(node);
    return node;
  }
  function button(parent, label, action, cls = "cw-primary") {
    const btn = el(parent,"button",cls,label);
    btn.type = "button";
    btn.onclick = action;
    return btn;
  }
  function leave(){
    tour.finish("skip");
    close();
  }
  function close() {
    pageEvents?.abort();
    controller?.abort();
    dialog?.close();
    dialog?.remove();
    dialog = state = null;
  }
  function begin(draft={}, welcome=false) {
    close();

    state = {name:"",room:0,...draft};
    dialog = el(document.body,"dialog","club-welcome");
    dialog.setAttribute("aria-labelledby","cw-title");
    dialog.oncancel = event => { event.preventDefault(); if(stages.indexOf(dialog.dataset.page)>=2)leave(); };
    dialog.showModal();
    if (welcome) showEntrance();
    else if (["gift","card"].includes(draft.step)) {close();tour.guide(0);}
    else render(stages.includes(draft.step)?draft.step:"keys");
  }
  function showEntrance() {
    dialog.dataset.page = "entrance";
    const nav = el(dialog,"header","cw-nav");
    const languages = el(nav,"div","cw-languages");
    const content = el(dialog,"div","cw-entrance");
    const bubble = el(content,"div","club-entry-bubble club-entry-intro");
    const title = el(bubble,"h2","");
    title.id = "cw-title";
    const invite = el(bubble,"p","");
    const tg=window.Telegram?.WebApp;
    const canAsk=!!(tg?.initData && tg.requestWriteAccess && !tg.initDataUnsafe?.user?.allows_write_to_pm);
    function proceed(){
      close();
      tour.homeIntro();
    }
    const enter=button(content,"",async()=>{
      if(enter.disabled)return;
      if(!canAsk)return proceed();
      const current=dialog;
      enter.disabled=true;
      enter.setAttribute("aria-busy","true");
      translate();
      try{
        await tour.subscribe();
      }catch{
        // Notification failures must not block entry.
      }
      if(dialog===current)proceed();
    });
    function translate() {
      const t = window.pwaAuthT;
      title.textContent = state.name ? t("clubGreeting").replace("{name}",()=>state.name) : t("clubHello");
      invite.textContent = t("clubInvite");
      enter.textContent=t("clubEnter");
      for (const btn of languages.children) {
        btn.setAttribute("aria-pressed",btn.lang === window.getPwaAuthLocale());
      }
    }
    for (const lang of ["ru","en"]) {
      button(languages,lang.toUpperCase(),()=>{
        window.setPwaAuthLocale(lang);
        translate();
      },"cw-link").lang = lang;
    }
    translate();
  }
  async function saveAppearance() {
    const current = state;
    const body = {action:"club-card"};
    body.chatDisplayName = state.name.trim();
    body.issueCard = true;
    const status = dialog.querySelector(".cw-status") || el(dialog,"p","cw-status");
    status.setAttribute("role","status");
    status.textContent = "Сохраняю профиль…";
    const controls = dialog.querySelectorAll("input,button:not(.cw-skip)");
    const enabled=[...controls].filter(btn=>!btn.disabled);
    enabled.forEach(btn=>btn.disabled=true);
    controller = new AbortController();
    const request = controller;
    const timer = setTimeout(()=>request.abort(),12000);
    try {
      const res = await fetch(getApiBase()+"/api/users",{
        method:"POST",headers:{"Content-Type":"application/json"},signal:request.signal,
        body:JSON.stringify(pokerApiAuthJsonBody(body))
      });
      const data = await res.json();
      if (current !== state) return;
      if (!res.ok || !data.ok || !data.card) throw Error(data.error || "Профиль недоступен");
      state.accountId=data.accountId;
      state.card = data.card;
      state.name = data.card.name;
      {
        window.pokerClearProfileUserInfoCache?.();
        window.__pokerChatDisplayName = state.name;
        const editor = document.getElementById("profileChatDisplayNameInput");
        if (editor) editor.value = state.name;
        window.pokerWriteStoredProfileDisplayName?.(state.name);
        window.updateProfileUserName?.();
      }
      render("map");
    } catch (e) {
      if (state !== current) return;
      enabled.forEach(btn=>btn.disabled=false);
      status.textContent = "Не удалось сохранить. Попробуй ещё раз.";
    } finally { clearTimeout(timer); }
  }
  function render(page) {
    pageEvents?.abort();
    pageEvents=new AbortController();
    const root = dialog;
    root.replaceChildren();
    const previous=root.dataset.page;
    {
      if(previous&&stages.indexOf(page)===stages.indexOf(previous)+1)tour.track(previous,"done");
      const {name,card,accountId,room}=state;
      tour.enter(page,{name,card,accountId,room});
    }
    root.dataset.page = page;
    const nav = el(root,"header","cw-nav");
    if (stages.indexOf(page)>0) {
      button(nav,"←",()=>render(stages[stages.indexOf(page)-1]),"cw-link").ariaLabel="Назад";
    }
    el(nav,"span","","♠  TWO ACES");
    if(stages.indexOf(page)>=2)button(nav,"Пропустить",leave,"cw-skip");
    const scene = el(root,"div","cw-scene");
    const panel = el(root,"div","cw-panel");
    {
      const steps = el(panel,"div","cw-progress");
      stages.forEach((_,i)=>el(steps,"i",i<=stages.indexOf(page)?"cw-on":""));
    }
    function title(text) { el(panel,"h2","",text).id = "cw-title"; }
    if (page==="keys") {
      title((state.name?state.name+", ты":"Ты")+" в клубе!");
      el(panel,"p","","Я ПокерМанки. Добро пожаловать в «Два туза»! Держи ключ от своей виллы у океана.");
      button(panel,"Забрать ключ",()=>render("contact"));
    } else if(page==="contact"){
      title("Будем на связи?");
      el(panel,"p","","Присылать тебе в Telegram новости клуба, анонсы турниров и розыгрышей?");
      el(panel,"small","","Отключить можно в профиле → «Аккаунт и подписки».");
      const status=el(panel,"small","cw-status");
      status.setAttribute("role","status");
      const join=button(panel,"Включить уведомления",async()=>{
        const signal=pageEvents.signal;
        const back=nav.querySelector("button");back.disabled=true;
        join.disabled=pass.disabled=true;
        status.textContent="Проверяем доступ к Telegram…";
        try{
          await tour.subscribe();
          if(!signal.aborted)render("look");
        }catch(error){
          status.textContent=error.message||"Не удалось подписаться. Попробуй ещё раз.";
          back.disabled=join.disabled=pass.disabled=false;join.textContent="Повторить";
        }
      });
      const pass=button(panel,"Продолжить без подписки",()=>render("look"),"cw-link");
    } else if (page==="look") {
      const art = el(scene,"img","cw-person");
      art.src="./assets/player-hall/profile-crest-v2.webp";
      art.alt="Два туза";
      title("Как тебя называть?");
      el(panel,"label","cw-nick","Твой ник").htmlFor="clubTourNick";
      const name = el(panel,"input","");
      name.id="clubTourNick";
      name.placeholder = "Твой ник в клубе";
      name.setAttribute("aria-label",name.placeholder);
      name.maxLength = 24;
      name.autocomplete = "off";
      name.value = state.name;
      name.oninput = ()=>{state.name=name.value;tour.draft({name:state.name});name.setCustomValidity("");};
      el(panel,"small","","Этот ник увидят в чате.");
      const submit = button(panel,"Это я!",()=>{
        if (!name.value.trim()) { name.setCustomValidity("Введи ник"); name.reportValidity(); return; }
        saveAppearance();
      });
      name.onkeydown=e=>{if(e.key==="Enter"&&!e.isComposing)submit.click();};
    } else if (page==="map") {
      const map = el(scene,"div","cw-map");
      title("Твоя вилла");
      el(panel,"p","","Нажми на метку, чтобы заглянуть в комнату.");
      const preview = el(panel,"div","cw-room");
      const image = el(preview,"img","");
      image.alt = "";
      const info = el(preview,"div","");
      info.setAttribute("aria-live","polite");
      const heading = el(info,"strong","");
      const text = el(info,"p","");
      function choose(i) {
        state.room=i;tour.draft({room:i});
        const room=rooms[i];
        image.style.objectPosition=i===2?"right center":"center";
        image.src=room[3]; heading.textContent=room[0]; text.textContent=room[4];
        [...map.children].forEach((pin,k)=>pin.setAttribute("aria-pressed",String(k===i)));
      }
      rooms.forEach(([name,x,y],i)=>{
        const pin=button(map,i+1,()=>choose(i),"cw-pin");
        pin.style.left=x+"%";pin.style.top=y+"%";pin.ariaLabel=name;
      });
      choose(state.room);
      button(panel,"В гараж",()=>render("garage"));
    } else if (page==="garage") {
      const room = el(scene,"div","cw-villa-view");
      const car=el(room,"img","cw-kart");
      car.src="./assets/player-hall/bicycle-basic-v2.webp";
      car.alt="Стартовый велосипед";
      title("Твой гараж");
      el(panel,"p","","Твой первый транспорт — велосипед. Выбирай цвет рамы и улучшай детали в мастерской.");
      el(panel,"small","","Скутер откроется на 3-м уровне, автомобиль — на 12-м.");
      button(panel,"Дальше",()=>render("social"));
    } else if (page==="social") {
      const room = el(scene,"div","cw-villa-view");
      room.setAttribute("aria-hidden","true");
      for (const src of ["./assets/player-hall/live-seated-waaar-fast-v2.webp",
        "./assets/player-hall/live-seated-pokermanki-fast-v2.webp",
        "./assets/player-hall/live-seated-cooler-fast-v2.webp"]) {
        const guest = el(room,"img","cw-guest");
        guest.alt="";
        guest.src=src;
      }
      title("Жизнь клуба");
      el(panel,"p","","Знакомься с игроками в чате и приглашай друзей на виллу. Здесь есть покер, нарды, шахматы и бильярд.");
      button(panel,"Показать клуб",()=>{tour.track("social","done");close();tour.guide(0);});
      button(panel,"На главную",()=>{tour.finish("complete");close();},"cw-link");
    }
    const actions=el(panel,"div","cw-actions");
    const primary=panel.querySelector(".cw-primary");
    actions.append(primary);
    const extra=panel.querySelector(":scope > .cw-link:not(.cw-settings,.cw-retry)");
    if (extra) actions.append(extra);
    root.scrollTop=0;
  }
  window.addEventListener("poker-telegram-auth",event=>{
    const data=event.detail;
    const draft=tour.auth(data);
    if(draft===false)return;
    close();
    if(!draft)return;
    // The deep-link router owns navigation, including links resolved after login.
    const dest=window.Telegram?.WebApp?.initDataUnsafe?.start_param||new URLSearchParams(location.search).get("startapp");
    if((draft.step==="keys" || draft.step==="entrance" || /^intro[0-3]$/.test(draft.step)) && (document.body.dataset.view==="raffles" ||
      /^(raffles|schedule|garage|villa|player_hall|news|club_feed|club_news|club_prizes_(?:month|year|all)|profile_friends|daily_prediction|winter_rating|spring_rating|summer_rating)$/.test(dest) ||
      window.pokerParseRaffleActiveStartParam?.(dest) || window.pokerParseRaffleCompletedStartParam?.(dest))){
      tour.defer();
      return;
    }
    if(/^intro[0-3]$/.test(draft.step))return tour.homeIntro(Number(draft.step.slice(-1)));
    if(/^tip[012]$/.test(draft.step)||draft.step==="finish")tour.guide(draft.step==="finish"?3:Number(draft.step.slice(-1)));
    else {
      const welcome = draft.step === "entrance";
      queueMicrotask(()=>begin(draft,welcome));
    }
  });
  document.addEventListener("click",event=>{
    const replay=event.target.closest("#clubTourReplay");
    if(replay){
      replay.closest("details").open=false;
      tour.replay();
      return;
    }
    const off=event.target.closest("#clubMessagesOff");
    if(off && !off.disabled && window.__pokerTelegramAuth?.status==="verified"){
      off.disabled=true;
      off.textContent="Отключаем…";
      tour.subscribe(true).then(()=>{off.textContent="Уведомления отключены";})
        .catch(()=>{off.disabled=false;off.textContent="Не удалось отключить. Повторить";});
    }

  });
})();
