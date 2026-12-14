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
  var welcomeRequest = 0;
  var welcomePreview = ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname) &&
    new URLSearchParams(location.search).get("preview") === "welcome-bonus";

  var welcomePreviewStep = 1;
  if (welcomePreview && /^[1-5]$/.test(new URLSearchParams(location.search).get("step") || "")) {
    welcomePreviewStep = Number(new URLSearchParams(location.search).get("step"));
  }

  function renderWelcome(data) {
    welcomeStatus = data;
    welcomeStrip.hidden = (welcomePreview && welcomePreviewStep === 5) || (!data.available && !data.guest);
    if (!welcomeDialog.open) return;
    var steps = welcomeDialog.querySelector("[data-welcome-steps]");
    var previewSteps = [
      {label:"Зарегистрироваться", spins:1, raffleAccess:true},
      {label:"Вступить в чат", spins:3, locked:true},
      {label:"Подписаться на канал", spins:3, locked:true},
      {label:"Привязать Poker21", amount:500, locked:true}
    ];
    var rows = (data.guest ? previewSteps : data.steps || []).map(function (step, index) {
      if (welcomePreview) step = Object.assign({}, step, {
        claimed: index + 1 < welcomePreviewStep,
        locked: index + 1 > welcomePreviewStep
      });
      var reward = step.spins ? step.spins + (step.spins === 1 ? " крутка" : " крутки") : step.amount + " ₽";
      if (step.raffleAccess) reward += " и доступ к розыгрышу";
      var state = step.claimed ? "done" : step.locked || step.unavailable ? "locked" : "active";
      var action = ["Зарегистрироваться", "Подписаться на чат", "Подписаться на канал", "Привязать Poker21"][index];
      var button = "";
      if (state === "active" && welcomePreview) {
        button = '<button class="welcome-action" type="button" aria-disabled="true">' + action +
          (index > 0 && index < 3 ? ' ↗' : ' →') + '</button>';
      } else if (state === "active" && step.url) {
        button = '<a class="welcome-action" href="' + esc(step.url) + '" target="_blank" rel="noopener">' + action + ' ↗</a>';
      } else if (state === "active" && data.guest) {
        button = '<button class="welcome-action" type="button" data-welcome-register>' + action + ' →</button>';
      } else if (state === "active" && step.amount) {
        button = '<button class="welcome-action" type="button" data-view-target="profile">' + action + ' →</button>';
      }
      var badge = step.claimed ? "Получено ✓" : step.unavailable ? "Недоступно" : step.locked ? "🔒" : "Текущий шаг";
      return '<li class="welcome-step welcome-step--' + state + '"><span class="welcome-step-number">' + (index + 1) +
        '</span><div class="welcome-step-copy"><strong>' + esc(step.label) + '</strong><small>' + esc(reward) +
        '</small>' + button + '</div><span class="welcome-step-badge">' + badge + '</span></li>';
    }).join("");
    steps.innerHTML = '<ol class="welcome-steps">' + rows + '</ol>' +
      (data.available && !data.guest && !welcomePreview ? '<button type="button" class="welcome-check" data-welcome-check>Проверить текущий шаг</button>' : "");
    welcomeDialog.querySelector("[data-welcome-message]").textContent = data.message || "";
  }
  function refreshWelcome(claim) {
    if (!welcomeStrip || !welcomeDialog) return;
    if (welcomePreview) {
      renderWelcome({guest:true,message:"Локальный предпросмотр. Начисления отключены."});
      return;
    }
    // Guests can see the public offer even in a static copy of the app.
    if (!claim && typeof pokerApiHasCredential === "function" && !pokerApiHasCredential()) {
      ++welcomeRequest;
      renderWelcome({guest:true});
      return;
    }
    var seq = ++welcomeRequest;
    var button = welcomeDialog.querySelector("[data-welcome-check]");
    if (button) button.disabled = true;
    var deviceId = claim && typeof pokerGetRaffleStableDeviceId === "function" ? pokerGetRaffleStableDeviceId() : "";
    request(claim ? {deviceId:deviceId} : undefined).then(function (data) {
      if (seq !== welcomeRequest) return;
      renderWelcome(data);
      if (claim) window.dispatchEvent(new CustomEvent("poker-welcome-claimed", {detail:data}));
      if (claim && data.available === false && !data.message) {
        welcomeDialog.querySelector("[data-welcome-message]").textContent = "Бонусы уже получены или недоступны.";
      }
    }).catch(function () {
      if (seq !== welcomeRequest) return;
      if (button) button.disabled = false;
      if (welcomeDialog.open) welcomeDialog.querySelector("[data-welcome-message]").textContent = "Не удалось проверить бонус. Попробуйте ещё раз.";
    });
  }
  if (welcomeStrip && welcomeDialog) {
    welcomeStrip.addEventListener("click", function () {
      welcomeDialog.showModal();
      renderWelcome(welcomeStatus || {});
      if (welcomeStatus && welcomeStatus.available) refreshWelcome(true);
    });
    welcomeDialog.addEventListener("click", function (event) {
      if (event.target.closest("[data-welcome-register]") && typeof window.__pokerOpenRegistration === "function") {
        welcomeDialog.close();
        window.__pokerOpenRegistration();
      }
      if (event.target.closest("[data-welcome-check]")) refreshWelcome(true);
      if (event.target.closest("[data-view-target]")) welcomeDialog.close();
    });
    window.addEventListener("poker-telegram-auth", function () {
      welcomeStrip.hidden = true;
      welcomeStatus = null;
      if (welcomeDialog.open) welcomeDialog.close();
      refreshWelcome(false);
    });
    document.addEventListener("visibilitychange", function () {
      if (!document.hidden && welcomeDialog.open && welcomeStatus && welcomeStatus.available) refreshWelcome(true);
    });
    refreshWelcome(false);
  }
})();
