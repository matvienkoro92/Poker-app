(function () {
  "use strict";
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
  function request(body) {
    var path = "user/welcome-bonus";
    var controller = new AbortController(), timeout = setTimeout(function () { controller.abort(); }, 12000);
    var opts = {cache:"no-store", signal:controller.signal};
    if (body) { opts.method = "POST"; opts.headers = {"Content-Type":"application/json"}; opts.body = JSON.stringify(pokerApiAuthJsonBody(body)); }
    else path += pokerApiAuthQuery("?");
    var apiBase = typeof getApiBase === "function" ? getApiBase() : "";
    return fetch(apiBase + "/api/" + path, opts).then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); }).then(function (d) { if (d.ok === false) throw new Error(d.error || "API"); return d; }).finally(function () { clearTimeout(timeout); });
  }
  var welcomeStrip = document.getElementById("homeWelcomeBonus");
  var welcomeDialog = document.getElementById("homeWelcomeBonusDialog");
  var welcomeStatus;
  var welcomeRequest = 0, checking = false;
  var welcomePreview = ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname) &&
    new URLSearchParams(location.search).get("preview") === "welcome-bonus";

  var welcomePreviewStep = 1;
  if (welcomePreview && /^[1-4]$/.test(new URLSearchParams(location.search).get("step") || "")) {
    welcomePreviewStep = Number(new URLSearchParams(location.search).get("step"));
  }

  function guestMode() {
    return window.__pokerTelegramAuth?.status === "guest" ||
      (typeof pokerApiHasCredential === "function" && !pokerApiHasCredential());
  }
  function celebrate(reward) {
    if (!welcomeDialog.open || !reward || !(reward.amount || reward.spins)) return;
    const popup = document.createElement("dialog");
    popup.className = "wb-win";
    popup.setAttribute("aria-label","Бонус получен");
    popup.innerHTML = '<div class="wb-prize"><i aria-hidden="true"></i><strong>Бонус получен!</strong></div>';
    const card = popup.firstChild;
    const line = (tag,text) => {
      const el = document.createElement(tag);
      el.textContent = text;
      card.append(el);
    };
    if (reward.amount) {
      line("b","+" + reward.amount + " ₽");
      line("small","на бонусный баланс");
    }
    if (reward.spins) line("em","+" + reward.spins + (reward.spins === 3 ? " крутки" : " круток"));
    document.body.append(popup);
    popup.showModal();
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduced) {
      for (let i=0; i<30; i++) {
        const spark = document.createElement("span");
        spark.textContent = i%3 ? "✦" : "♦";
        spark.style.setProperty("--angle",i*137.5+"deg");
        spark.style.setProperty("--radius",29+(i%7)*3+"cqw");
        spark.style.animationDelay = 80+(i%8)*75+"ms";
        card.append(spark);
      }
    }
    const timer = setTimeout(() => popup.close(),3000);
    const dismiss = () => popup.close();
    welcomeDialog.addEventListener("close",dismiss);
    popup.onclick = dismiss;
    popup.onclose = () => {
      clearTimeout(timer);
      welcomeDialog.removeEventListener("close",dismiss);
      popup.remove();
      if (reduced || !welcomeDialog.open) return;
      for (const id of reward.steps) {
        const tick = welcomeDialog.querySelector(".wb-"+id+" em");
        tick?.animate([{transform:"scale(.5)"},{transform:"scale(1.45)"},{transform:"scale(1)"}],{duration:440});
      }
    };
  }
  function renderWelcome(data) {
    const guestOffer = data.guest && !welcomePreview;
    welcomeStatus = data;
    // The summary module can still be lazy-loaded on the home screen.
    const header = document.getElementById("headerBonusBalance");
    if (header && !welcomePreview && Number.isFinite(data.bonusBalance)) {
      header.querySelector("strong").textContent = data.bonusBalance.toLocaleString("ru-RU") + " ₽";
      header.hidden = false;
    }
    welcomeStrip.hidden = (welcomePreview && welcomePreviewStep === 4) || (!data.available && !data.guest);
    if (!welcomeDialog.open) return;
    const steps = welcomeDialog.querySelector("[data-welcome-steps]");
    const standard = [
      {id:"chat",amount:100,spins:3}, {id:"poker",amount:300}, {id:"channel",amount:100,spins:3}
    ];
    const list = (data.guest ? standard : data.steps || standard).map((step,i) =>
      welcomePreview ? {...step,claimed:i+1<welcomePreviewStep} : step);
    const titles={chat:"Вступи в чат",channel:"Подпишись на канал",poker:"Привяжи Poker21"};
    const received=list.filter(step=>step.claimed).length;
    const total=field=>list.reduce((n,step)=>n+Number(step[field]||0),0);
    welcomeDialog.querySelector(".wb-offer").innerHTML="до "+total("amount")+" ₽<br>и "+total("spins")+" круток";
    const rows=list.map(step=>{
      const reward=[step.amount && "+"+step.amount+" ₽",step.spins && (step.amount?"":"+")+step.spins+(step.spins===1?" крутка":" крутки")].filter(Boolean).join(" и ");
      const detail=step.id==="poker"?"Первая привязка на 1-м уровне":"";
      const disabled=!guestOffer&&(welcomePreview||step.claimed||step.locked||step.unavailable||!data.available);
      const link=!guestOffer&&!disabled&&step.url&&/^https:\/\//.test(step.url);
      const action=step.id==="poker"&&!disabled?"data-welcome-poker":guestOffer?"data-welcome-register":disabled?"disabled":link?'href="'+esc(step.url)+'" target="_blank" rel="noopener"':"disabled";
      const tag=link?"a":'button';
      const state=step.claimed?"Получено":step.unavailable?"Недоступно":step.locked?"Заблокировано":"";
      return '<'+tag+' class="wb-row wb-'+esc(step.id)+(step.claimed?' wb-done':'')+'" '+action+'>'+
        '<i aria-hidden="true"></i><span>'+esc(titles[step.id]||step.label)+'<b>'+esc(reward)+'</b>'+
        (detail?'<small>'+detail+'</small>':'')+(state?'<small>'+state+'</small>':'')+'</span>'+
        '<em aria-hidden="true">'+(step.claimed?'✓':disabled?'–':'›')+'</em></'+tag+'>';
    });
    steps.innerHTML='<div class="wb-progress">Получено '+received+' из '+list.length+
      '<div aria-hidden="true">'+list.map(step=>'<i class="'+(step.claimed?'earned':'')+'"></i>').join("")+'</div></div>'+
      '<div class="wb-list">'+rows.join("")+'</div>'+
      (!guestOffer&&data.available&&!welcomePreview?'<button type="button" class="welcome-check" data-welcome-check>Проверить подписки <br>и начислить бонус</button>':'');
    welcomeDialog.querySelector("[data-welcome-message]").textContent=data.message || "";
    welcomeDialog.querySelector(".wb-signup").hidden=!guestOffer;
    welcomeDialog.querySelector(".wb-info").hidden=guestOffer;
  }
  function refreshWelcome(claim) {
    if (!welcomeStrip || !welcomeDialog) return;
    if (welcomePreview) {
      renderWelcome({guest:true,message:"Локальный предпросмотр. Начисления отключены."});
      return;
    }
    // Guests can see the public offer even in a static copy of the app.
    if (guestMode()) {
      checking = false;
      ++welcomeRequest;
      renderWelcome({guest:true});
      return;
    }
    if (checking) return;
    checking = !!claim;
    var seq = ++welcomeRequest;
    var button = welcomeDialog.querySelector("[data-welcome-check]");
    if (button) button.disabled = true;
    var deviceId = claim && typeof pokerGetRaffleStableDeviceId === "function" ? pokerGetRaffleStableDeviceId() : "";
    if (claim) welcomeDialog.querySelector("[data-welcome-message]").textContent = "Проверяем условия…";
    request(claim ? {action:"check",deviceId:deviceId} : undefined).then(function (data) {
      if (seq !== welcomeRequest) return;
      checking = false;
      renderWelcome(data);
      if (!claim) window.dispatchEvent(new Event("bonus-status-ready"));
      if (claim) celebrate(data.reward);
      if (claim && data.reward) window.dispatchEvent(new CustomEvent("poker-welcome-claimed", {detail:data}));
      if (claim && data.available === false && !data.message) {
        welcomeDialog.querySelector("[data-welcome-message]").textContent = "Бонусы уже получены или недоступны.";
      }
    }).catch(function () {
      if (seq !== welcomeRequest) return;
      checking = false;
      if (button) button.disabled = false;
      if (welcomeDialog.open) welcomeDialog.querySelector("[data-welcome-message]").textContent = "Не удалось проверить бонус. Попробуйте ещё раз.";
    });
  }
  if (welcomeStrip && welcomeDialog) {
    const choice = document.getElementById("welcomePokerChoice");
    const join = document.getElementById("bonusJoin");
    let selected = "bonus";
    let dealChoice = false;
    window.addEventListener("raffle-login", event => {
      selected = "raffle:" + event.detail;
      join.showModal();
    });
    window.addEventListener("raffle-link", event => {
      dealChoice = false;
      choice.dataset.raffleId = event.detail;
      choice.showModal();
    });
    choice.addEventListener("close", () => { delete choice.dataset.raffleId; });
    window.addEventListener("daily-deal-login", () => {
      selected = "deal";
      join.showModal();
    });
    window.addEventListener("daily-deal-link", () => {
      dealChoice = true;
      choice.showModal();
    });
    const intentKey = "two-aces:bonus-return";
    let pending = "";
    try { pending = sessionStorage.getItem(intentKey) || ""; } catch {}
    function remember(id) {
      pending = id;
      try {
        if (id) sessionStorage.setItem(intentKey,id);
        else sessionStorage.removeItem(intentKey);
      } catch {}
    }
    // Transfer the guest selection to the verified member before the tour starts.
    // A different member in this browser must never inherit that return target.
    let memberKey = "";
    function syncIntent() {
      const auth = window.__pokerTelegramAuth;
      const id = auth?.user?.memberId || auth?.user?.id;
      if (auth?.status !== "verified" || !id) {
        if (memberKey) pending = "";
        memberKey = "";
        return;
      }
      const nextKey = intentKey + ":" + id;
      if (nextKey === memberKey) return;
      if (memberKey) pending = "";
      memberKey = nextKey;
      try {
        if (pending) {
          localStorage.setItem(memberKey,pending);
          sessionStorage.removeItem(intentKey);
        } else {
          pending = localStorage.getItem(memberKey) || "";
        }
      } catch {}
    }
    function clearIntent() {
      remember("");
      try { if (memberKey) localStorage.removeItem(memberKey); } catch {}
    }
    syncIntent();
    function resumeBonus() {
      if (!pending || window.clubTour?.isActive?.() || guestMode() ||
          window.__pokerTelegramAuth?.status !== "verified") return;
      if (pending.startsWith("raffle:")) {
        window.pendingRaffleConditions = pending.slice(7);
        clearIntent();
        window.setView("raffles");
        window.dispatchEvent(new Event("raffle-conditions-return"));
        return;
      }
      if (pending === "deal") {
        clearIntent();
        window.dispatchEvent(new Event("daily-deal-return"));
        return;
      }
      if (!welcomeStatus || welcomeStatus.guest) return;
      const step = pending;
      if (!welcomeStatus.available) return clearIntent();
      window.setView?.("home");
      welcomeDialog.querySelector("details").open=false;
      welcomeDialog.showModal();
      renderWelcome(welcomeStatus);
      const row = ["poker","chat","channel"].includes(step) && welcomeDialog.querySelector(".wb-"+step);
      if (row) {
        row.classList.add("wb-return");
        row.focus({preventScroll:true});
        row.scrollIntoView({block:"nearest"});
      }
      clearIntent();
    }
    window.addEventListener("club-tour-ended",resumeBonus);
    window.addEventListener("bonus-status-ready",resumeBonus);
    join.onclick = event => {
      const action = event.target.closest("[data-join]")?.dataset.join;
      if (!action) return;
      join.close();
      if (action === "later") return;
      remember(selected);
      welcomeDialog.close();
      if (action === "telegram") window.__pokerOpenRegistration();
      else {
        window.__pokerOpenLogin({forceOverlay:true});
        document.getElementById("pwaAuthEnterEmailBtn")?.click();
      }
    };
    choice.addEventListener("click", function (event) {
      const action = event.target.closest("[data-choice]")?.dataset.choice;
      if (!action) return;
      const fromDeal = dealChoice;
      const fromRaffle = choice.dataset.raffleId;
      choice.close();
      if (action === "later" || action === "close") return;
      if (action === "create") {
        welcomeDialog.close();
        const download = document.querySelector('[data-view-target="download"][data-download-panel="poker21"]');
        if (download) download.click();
        else window.setView("download");
        return;
      }
      if (guestMode()) {
        selected="poker";
        join.showModal();
        return;
      }
      welcomeDialog.close();
      // The profile tab is loaded lazily on the first visit.
      const observer = new MutationObserver(openTab);
      const timeout = setTimeout(() => observer.disconnect(), 10000);
      function openTab() {
        if (document.body.dataset.view !== "profile") return;
        const tab = document.getElementById("profilePoker21TabBtn");
        if (!tab || document.getElementById("profileView")?.dataset.profileTabsBound !== "1") return;
        observer.disconnect();
        clearTimeout(timeout);
        const profile = document.getElementById("profileView");
        if (fromDeal || fromRaffle) {
          delete profile.dataset.fromBonus;
          if (fromRaffle) profile.dataset.fromRaffle = fromRaffle;
          else profile.dataset.fromDeal = "1";
          const leave = new MutationObserver(() => {
            if (document.body.dataset.view !== "profile") {
              delete profile.dataset.fromDeal;
              delete profile.dataset.fromRaffle;
              leave.disconnect();
            }
          });
          leave.observe(document.body,{attributes:true,attributeFilter:["data-view"]});
        } else profile.dataset.fromBonus = "1";
        tab.click();
      }
      observer.observe(document.body, {subtree:true,childList:true,attributes:true,attributeFilter:["data-view","data-profile-tabs-bound"]});
      window.setView("profile");
      openTab();
    });
    welcomeDialog.addEventListener("close", () => { choice.close(); join.close(); });
    welcomeDialog.querySelector("form button").addEventListener("click", function (event) {
      event.preventDefault();
      welcomeDialog.close();
    });
    welcomeStrip.addEventListener("click", function () {
      welcomeDialog.querySelector("details").open=false;
      welcomeDialog.showModal();
      welcomeDialog.scrollTop=0;
      if (!welcomePreview && guestMode()) return refreshWelcome(false);
      renderWelcome(welcomeStatus || {});
      refreshWelcome(false);
    });
    welcomeDialog.addEventListener("click", function (event) {
      if (event.target.closest("[data-welcome-poker]")) {
        dealChoice = false;
        return choice.showModal();
      }
      if (event.target.closest("[data-welcome-register]") && typeof window.__pokerOpenRegistration === "function") {
        selected = event.target.closest(".wb-chat") ? "chat" : event.target.closest(".wb-channel") ? "channel" : "bonus";
        join.showModal();
      }
      if (event.target.closest("[data-welcome-check]")) refreshWelcome(true);

    });
    window.addEventListener("poker-guest-entered", function () { const header = document.getElementById("headerBonusBalance"); if (header) header.hidden = true; remember(""); refreshWelcome(false); });
    window.addEventListener("poker-telegram-auth", function () {
      const header = document.getElementById("headerBonusBalance");
      if (header) header.hidden = true;
      syncIntent();
      if (pending === "deal" || pending.startsWith("raffle:")) queueMicrotask(resumeBonus);
      welcomeStrip.hidden = true;
      checking = false;
      welcomeStatus = null;
      if (welcomeDialog.open) welcomeDialog.close();
      refreshWelcome(false);
    });
    refreshWelcome(false);
  }
})();
