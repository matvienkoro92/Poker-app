// Просмотры разделов (админ): счётчик в Redis, полоска внизу каждого экрана
(function pokerAdminSectionViews() {
  var debounceTimer = null;
  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }
  function apiBase() {
    return typeof getApiBase === "function" ? getApiBase() : "";
  }
  function ensureBars() {
    if (window.__pokerSectionViewBarsDone) return;
    window.__pokerSectionViewBarsDone = true;
    var appVersion = "";
    try {
      appVersion =
        document && document.documentElement && document.documentElement.getAttribute
          ? String(document.documentElement.getAttribute("data-app-version") || "").trim()
          : "";
    } catch (eVer) {}
    document.querySelectorAll(".view[data-view]").forEach(function (view) {
      var name = view.getAttribute("data-view");
      if (!name || view.querySelector(".admin-section-views")) return;
      var bar = document.createElement("div");
      bar.className = "admin-section-views admin-section-views--hidden";
      bar.setAttribute("data-admin-section", name);
      bar.setAttribute("aria-hidden", "true");
      var inner = document.createElement("span");
      inner.className = "admin-section-views__text";
      inner.innerHTML =
        "Просмотры: <strong class=\"admin-section-views__count\">—</strong>" +
        (appVersion ? " · Версия: <strong class=\"admin-section-views__version\">" + escapeHtml(appVersion) + "</strong>" : "");
      bar.appendChild(inner);
      view.appendChild(bar);
    });
  }
  function applyCounts(counts) {
    counts = counts || {};
    var allTimeTotal = 0;
    Object.keys(counts).forEach(function (key) {
      var value = Number(counts[key]);
      if (value === value && value > 0) allTimeTotal += value;
    });
    document.querySelectorAll(".admin-section-views[data-admin-section]").forEach(function (bar) {
      var name = bar.getAttribute("data-admin-section");
      var strong = bar.querySelector(".admin-section-views__count");
      if (!strong || !name) return;
      var n = allTimeTotal || (counts[name] != null ? Number(counts[name]) : 0);
      strong.textContent = String(n === n ? n : 0);
    });
  }
  function fetchCounts() {
    if (!window.__pokerShowAdminSectionViews) return;
    var base = apiBase();
    if (!base || typeof pokerApiHasCredential !== "function" || !pokerApiHasCredential()) return;
    var q = typeof pokerRafflesApiQueryLeading === "function" ? pokerRafflesApiQueryLeading() : "?initData=";
    fetch(base + "/api/section-views" + q)
      .then(function (r) {
        return r.json();
      })
      .then(function (data) {
        if (!data || !data.ok || !data.counts) return;
        applyCounts(data.counts);
      })
      .catch(function () {});
  }
  window.pokerAdminRefreshSectionViewsDebounced = function () {
    if (!window.__pokerShowAdminSectionViews) return;
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(fetchCounts, 400);
  };
  var recordedScreen = false;
  window.pokerRecordSectionViewOpen = function (section,mode) {
    var base = apiBase();
    if (!base || !section) return;
    recordedScreen = true;
    try {
      if (typeof isLocalEnv === "function" && isLocalEnv() && !(document.getElementById("app") && document.getElementById("app").getAttribute("data-api-base"))) return;
    } catch (eL) {}
    try {
      if (typeof trackLinkSessionEvent === "function") trackLinkSessionEvent("view:" + section, "");
      if (typeof pokerTrackAnalyticsEvent === "function") pokerTrackAnalyticsEvent("section_opened", { section: section, mode: mode });
    } catch (ePost) {}
  };
  // These full-screen sections do not pass through setView. Count actual
  // openings, not renders, button clicks or the home view underneath.
  var screens = [
    [".hf:not([hidden])", "hands"],
    ["#chatUserModal.chat-user-modal--open", "player-profile"],
    ["#friendsListModal.friends-list-modal--open", "profile-friends"],
    ["dialog.table-alert-dialog[open]", "table-alerts"],
    ["#homeFriendNewsModal:not([hidden])", "friend-news"],
    ["#clubGuestbook:not([hidden])", "club-guestbook"],
    [".tournament-bet-modal:not([hidden])", "tournament-bet"],
    ["dialog.player-hall-dialog[open]", "villa"],
    ["dialog.garage-showcase-dialog[open]", "garage"],
    ["dialog.billiards-shell[open]", "billiards"]
  ];
  var openScreens = new Map(), returnTimer;
  function scanScreens() {
    var next = new Map();
    for (var pair of screens) {
      var element = document.querySelector(pair[0]);
      if (!element || !element.getClientRects().length) continue;
      var name = pair[1];
      if (name === "friend-news" && element.classList.contains("home-friend-news-modal--club")) name = "club-news";
      if (name === "villa") {
        var room = element.querySelector(".player-hall__room")?.dataset.space || element.dataset.entrySpace;
        if (["living","garage","billiards"].includes(room)) name = room;
      }
      if (name === "billiards" && element.classList.contains("board-games-shell")) {
        var label = element.getAttribute("aria-label") || "";
        name = label.includes("Шахматы") ? "chess" : label.includes("Нарды") ? "nards" : "board-games";
      }
      next.set(element, name);
      if (openScreens.get(element) !== name) window.pokerRecordSectionViewOpen(name);
    }
    if (openScreens.size && !next.size) {
      var behind = document.body.dataset.view;
      clearTimeout(returnTimer);
      returnTimer = setTimeout(function () {
        if (document.body.dataset.view === behind) recordCurrentViewOnce();
      }, 350);
    }
    openScreens = next;
  }
  if (typeof MutationObserver !== "undefined" && document.body) {
    var observer = new MutationObserver(function (changes) {
      for (var change of changes) {
        if (change.type === "childList" && change.target !== document.body &&
            !change.target.closest?.(".player-hall-dialog")) continue;
        if (change.attributeName === "class" && !["homeFriendNewsModal", "chatUserModal", "friendsListModal"].includes(change.target.id)) continue;
        if (change.attributeName === "hidden" && !change.target.matches(".hf,#homeFriendNewsModal,#clubGuestbook,.tournament-bet-modal")) continue;
        scanScreens();
        break;
      }
    });
    observer.observe(document.body, {subtree:true, childList:true, attributes:true,
      attributeFilter:["hidden","open","data-space","class"]});
    scanScreens();
  }
  function recordCurrentViewOnce() {
    var section = "";
    try {
      section = document.body && document.body.getAttribute ? document.body.getAttribute("data-view") || "" : "";
    } catch (eBody) {}
    if (!section || openScreens.size || document.body.hasAttribute("data-poker-loading-view")) return;
    if (document.querySelector("#clubNewsOpening,.app-boot-overlay:not(.app-boot-overlay--hidden)")) return;
    if (Array.from(document.querySelectorAll('dialog[open],[aria-modal="true"]')).some(function (node) {
      return !node.closest('[hidden],[aria-hidden="true"]') && node.getClientRects().length;
    })) return;
    window.pokerRecordSectionViewOpen(section,"auto");
  }
  window.pokerInitAdminSectionViewsUi = function () {
    window.__pokerShowAdminSectionViews = false;
    document.querySelectorAll(".admin-section-views").forEach(function (el) { el.remove(); });
  };
  function recordInitialScreen() {
    if (recordedScreen) return;
    // A slow deep link can leave the shell visible for more than 600 ms.
    // Wait for the campaign destination, then count only its real opening.
    var pending = typeof pokerTrackingEventThrottle !== "undefined" && pokerTrackingEventThrottle.__hitPending;
    if (pending) return pending.then(recordInitialScreen);
    var ref = typeof getPokerTrackingRefFromEnv === "function" && getPokerTrackingRefFromEnv();
    var ctx = ref && typeof pokerGetTrackingLinkContext === "function" && pokerGetTrackingLinkContext();
    if (ctx && ctx.ref === ref) {
      var target = ctx.params.target_startapp || ctx.params.target_view;
      if (target && typeof pokerNormalizeWebAppStartParam === "function") target = pokerNormalizeWebAppStartParam(target);
      if (document.body.dataset.view === "home" && ((target && target !== "home") || ctx.params.target_url)) return;
    }
    recordCurrentViewOnce();
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { setTimeout(recordInitialScreen, 600); });
  } else {
    setTimeout(recordInitialScreen, 600);
  }
})();
