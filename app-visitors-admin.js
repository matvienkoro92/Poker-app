// Посетители (админ): кнопка в футере, модалка со списком, отправка сообщения
(function () {
  var visitorState = { data: null };
  var crmAccessProbeState = "idle";
  var crmAccessProbeKey = "";
  var visitorsAdminCheckPromise = null;
  var visitorsAdminCheckLastAt = 0;
  var visitorsAdminCheckKey = "";
  var visitorsAdminCheckLastResult = false;
  var reportAccessProbeState = "idle";
  var reportAccessProbeKey = "";

  function esc(s) {
    if (s == null) return "";
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function collectAdminIdentityCandidates() {
    var users = [];
    try {
      var resolved = typeof getPokerResolvedTelegramUser === "function" ? getPokerResolvedTelegramUser() : null;
      if (resolved) users.push(resolved);
    } catch (eResolved) {}
    try {
      if (window.Telegram && window.Telegram.WebApp && window.Telegram.WebApp.initDataUnsafe && window.Telegram.WebApp.initDataUnsafe.user) {
        users.push(window.Telegram.WebApp.initDataUnsafe.user);
      }
    } catch (eTg) {}
    try {
      var auth = window.__pokerTelegramAuth;
      if (auth && auth.user) users.push(auth.user);
    } catch (eAuth) {}
    try {
      var rec = typeof pokerReadPwaTgSessionRecord === "function" ? pokerReadPwaTgSessionRecord() : null;
      if (rec && rec.user) users.push(rec.user);
    } catch (eRec) {}
    return users;
  }

  function isKnownAdminUser(user) {
    if (!user) return false;
    var id = user.id != null ? String(user.id).replace(/^tg_/, "").trim() : "";
    if (id === "388008256" || id === "5053253480" || id === "2144406710" || id === "1897001087") return true;
    var username = user.username != null ? String(user.username).replace(/^@+/, "").trim().toLowerCase() : "";
    if (username === "roman1_matvienko") return true;
    var email = user.email != null ? String(user.email).trim().toLowerCase() : "";
    return email === "matvienkoro92@gmail.com";
  }

  function isKnownReportUser(user) {
    if (!user) return false;
    var id = user.id != null ? String(user.id).replace(/^tg_/, "").trim() : "";
    if (id === "388008256" || id === "5053253480" || id === "2144406710" || id === "1897001087") return true;
    var names = [user.username, user.telegramUsername, user.pwaUsername];
    for (var i = 0; i < names.length; i++) {
      var username = names[i] != null ? String(names[i]).replace(/^@+/, "").trim().toLowerCase() : "";
      if (username === "roman1787443" || username === "roman1_matvienko") return true;
    }
    var email = user.email != null ? String(user.email).trim().toLowerCase() : "";
    return email === "matvienkoro92@gmail.com";
  }

  function isKnownBonusAdminUser(user) {
    if (isKnownAdminUser(user)) return true;
    if (!user) return false;
    var names = [user.username, user.telegramUsername, user.pwaUsername];
    for (var i = 0; i < names.length; i++) {
      var username = names[i] != null ? String(names[i]).replace(/^@+/, "").trim().toLowerCase() : "";
      if (username === "roman1787443") return true;
    }
    return false;
  }

  function isCrmOwnerUser(user) {
    if (!user) return false;
    var id = user.id != null ? String(user.id).replace(/^tg_/, "").trim() : "";
    if (id === "388008256" || id === "5053253480") return true;
    var names = [user.username, user.telegramUsername, user.pwaUsername];
    for (var i = 0; i < names.length; i++) {
      var username = names[i] != null ? String(names[i]).replace(/^@+/, "").trim().toLowerCase() : "";
      if (username === "roman1787443" || username === "roman1_matvienko") return true;
    }
    var email = user.email != null ? String(user.email).replace(/^@+/, "").trim().toLowerCase() : "";
    return email === "matvienkoro92@gmail.com" || email === "matvienko.r2@yandex.ru";
  }

  function syncOwnerGameEntries() {
    var allowed = collectAdminIdentityCandidates().some(isCrmOwnerUser);
    document.querySelectorAll('[data-owner-game-entry]').forEach(function (entry) { entry.hidden = !allowed; });
  }
  window.pokerSyncOwnerGameEntries = syncOwnerGameEntries;
  window.addEventListener('poker-admin-access', syncOwnerGameEntries);

  function isCrmMenuUser(user) {
    if (!user) return false;
    var id = user.id != null ? String(user.id).replace(/^tg_/, "").trim() : "";
    if (id === "388008256") return true;
    var names = [user.username, user.telegramUsername, user.pwaUsername];
    for (var i = 0; i < names.length; i++) {
      var username = names[i] != null ? String(names[i]).replace(/^@+/, "").trim().toLowerCase() : "";
      if (username === "roman1787443" || username === "roman1_matvienko") return true;
    }
    return false;
  }

  function buildCrmAccessProbeUrl() {
    var base = getApiBase();
    if (!base || typeof pokerApiHasCredential !== "function" || !pokerApiHasCredential()) return "";
    var q = typeof pokerRafflesApiQueryLeading === "function" ? pokerRafflesApiQueryLeading() : "?initData=";
    return base + "/api/player-menu-access" + q;
  }

  function setCrmButtonAllowed(btn, allowed) {
    if (!btn) return;
    btn.hidden = !allowed;
    btn.classList.toggle("header-crm-btn--hidden", !allowed);
    btn.toggleAttribute("aria-hidden", !allowed);
    btn.disabled = !allowed;
  }

  function userCanOpenCrm() {
    var users = collectAdminIdentityCandidates();
    for (var i = 0; i < users.length; i++) {
      if (isCrmOwnerUser(users[i])) return true;
    }
    return false;
  }

  function userCanSeeCrmMenuButton() {
    var users = collectAdminIdentityCandidates();
    for (var i = 0; i < users.length; i++) {
      if (isCrmMenuUser(users[i])) return true;
    }
    return false;
  }

  function syncCrmButtonAccess() {
    var btn = document.getElementById("adminCrmBtn");
    var menuBtn = document.getElementById("headerCrmBtn");
    if (!btn && !menuBtn) return;
    var url = buildCrmAccessProbeUrl();
    var previewOwner = !!url && crmAccessProbeState !== "denied" && typeof userCanOpenCrm === "function" && userCanOpenCrm();
    var allowedForSession = !!url && ((crmAccessProbeState === "allowed" && crmAccessProbeKey === url) || previewOwner);
    setCrmButtonAllowed(menuBtn, allowedForSession);
    setCrmButtonAllowed(btn, allowedForSession);
    syncHeaderAdminShortcuts();
    if (url && crmAccessProbeState === "allowed" && crmAccessProbeKey === url) {
      setCrmButtonAllowed(menuBtn, true);
      setCrmButtonAllowed(btn, true);
      syncHeaderAdminShortcuts();
      return;
    }
    if (!url || (crmAccessProbeState === "pending" && crmAccessProbeKey === url)) return;
    if (crmAccessProbeState === "denied" && crmAccessProbeKey === url) return;
    crmAccessProbeState = "pending";
    crmAccessProbeKey = url;
    fetch(url)
      .then(function (r) {
        return r.ok ? r.json() : null;
      })
      .then(function (data) {
        if (buildCrmAccessProbeUrl() !== url) return;
        crmAccessProbeState = data && data.ok ? "allowed" : "denied";
        setCrmButtonAllowed(menuBtn, crmAccessProbeState === "allowed");
        setCrmButtonAllowed(btn, crmAccessProbeState === "allowed");
        syncHeaderAdminShortcuts();
      })
      .catch(function () {
        crmAccessProbeState = "denied";
        setCrmButtonAllowed(menuBtn, false);
        setCrmButtonAllowed(btn, false);
        syncHeaderAdminShortcuts();
      });
  }

  function syncHeaderAdminShortcuts() {
    var wrap = document.getElementById("headerAdminShortcuts");
    var reportShortcut = document.getElementById("headerReportsShortcutBtn");
    var balanceShortcut = document.getElementById("headerBalancesShortcutBtn");
    var rafflesShortcut = document.getElementById("headerRafflesShortcutBtn");
    if (!wrap || !reportShortcut || !balanceShortcut || !rafflesShortcut) return;
    var authState = window.__pokerTelegramAuth || {};
    var guestViewer = authState.status === "guest" ||
      (typeof pokerReadPwaGuestMode === "function" && pokerReadPwaGuestMode()) ||
      (typeof pokerApiHasCredential === "function" && !pokerApiHasCredential());
    if (guestViewer) {
      wrap.hidden = true;
      wrap.querySelectorAll("button").forEach(function (button) { button.hidden = true; });
      wrap.classList.remove("header-admin-shortcuts--with-crm");
      var guestHeader = wrap.closest(".card__header");
      if (guestHeader) guestHeader.classList.remove("card__header--admin-shortcuts", "card__header--owner-crm");
      return;
    }
    var ownerSeesCrm = crmAccessProbeState === "allowed" || (crmAccessProbeState !== "denied" && userCanOpenCrm());
    var crmBtn = document.getElementById("headerCrmBtn");
    var reportBtn = document.getElementById("adminReportBtn");
    var balanceBtn = document.getElementById("adminBonusBalancesHeaderBtn");
    var showReport = !!(reportBtn && !reportBtn.hidden && !reportBtn.disabled);
    var showBalances = !!(balanceBtn && !balanceBtn.hidden);
    var depositShortcut = document.getElementById("headerDepositsShortcutBtn");
    if (depositShortcut) depositShortcut.hidden = !showReport;
    var showRaffles = ownerSeesCrm || showReport || showBalances;
    reportShortcut.hidden = !showReport;
    balanceShortcut.hidden = !showBalances;
    rafflesShortcut.hidden = !showRaffles;
    wrap.hidden = !ownerSeesCrm && !showReport && !showBalances && !showRaffles;
    var header = wrap.closest ? wrap.closest(".card__header") : null;
    if (header) {
      header.classList.toggle("card__header--admin-shortcuts", ownerSeesCrm || !wrap.hidden);
      header.classList.toggle("card__header--owner-crm", ownerSeesCrm);
    }
    wrap.classList.toggle("header-admin-shortcuts--with-crm", ownerSeesCrm);
    if (crmBtn) crmBtn.classList.toggle("header-crm-shortcut--compact", ownerSeesCrm && (showReport || showBalances));
  }

  function renderHomeAdminIdentityStatus(forceVisible) {
    var el = document.getElementById("homeAdminVersionTop");
    if (!el) return;
    var version = document.documentElement.getAttribute("data-app-version") || "";
    el.textContent = version ? "v" + version : "";
    if (version || forceVisible) el.classList.remove("home-admin-version--hidden");
  }

  function checkAdminAndShowVisitorsButton() {
    syncOwnerGameEntries();
    var wrap = document.getElementById("footerAdminVisitorsWrap");
    var keyboardLabWrap = document.getElementById("footerKeyboardLabWrap");
    var ratingAdminRow = document.getElementById("winterRatingAdminRow");
    var gazetteAdminRow = document.getElementById("gazetteAdminRow");
    var reportBtn = document.getElementById("adminReportBtn");
    var crmMenuBtn = document.getElementById("headerCrmBtn");
    var bonusAdminBtn = document.getElementById("adminBonusBalancesHeaderBtn");
    var reportsShortcutBtn = document.getElementById("headerReportsShortcutBtn");
    var balancesShortcutBtn = document.getElementById("headerBalancesShortcutBtn");
    var rafflesShortcutBtn = document.getElementById("headerRafflesShortcutBtn");
    var homeFooterVersion = document.getElementById("homeFooterAppVersion");
    var homeAdminVersion = document.getElementById("homeAdminVersionTop");
    if (!wrap && !keyboardLabWrap && !ratingAdminRow && !gazetteAdminRow && !reportBtn && !bonusAdminBtn && !reportsShortcutBtn && !balancesShortcutBtn && !homeAdminVersion) return;
    if (reportsShortcutBtn && reportsShortcutBtn.dataset.adminShortcutBound !== "1") {
      reportsShortcutBtn.dataset.adminShortcutBound = "1";
      reportsShortcutBtn.addEventListener("click", function () {
        if (reportBtn && !reportBtn.hidden && !reportBtn.disabled) { reportBtn.dataset.openRakeback = "1"; reportBtn.click(); }
      });
    }
    if (balancesShortcutBtn && balancesShortcutBtn.dataset.adminShortcutBound !== "1") {
      balancesShortcutBtn.dataset.adminShortcutBound = "1";
      balancesShortcutBtn.addEventListener("click", function () {
        if (bonusAdminBtn && !bonusAdminBtn.hidden) bonusAdminBtn.click();
      });
    }
    if (rafflesShortcutBtn && rafflesShortcutBtn.dataset.adminShortcutBound !== "1") {
      rafflesShortcutBtn.dataset.adminShortcutBound = "1";
      rafflesShortcutBtn.addEventListener("click", function () {
        window.__pokerRafflesOpenCompletedTab = true;
        window.__pokerRafflesOpenActiveTab = false;
        if (typeof setView === "function") setView("raffles", { raffleCompletedTarget: true });
      });
    }
    var accessQuery = typeof pokerRafflesApiQueryLeading === "function" ? pokerRafflesApiQueryLeading() : "?initData=";
    var accessBase = getApiBase();
    var hasCredential = typeof pokerApiHasCredential === "function" && pokerApiHasCredential();
    var sameAdminSession = hasCredential && visitorsAdminCheckKey === accessBase + accessQuery && visitorsAdminCheckLastResult;
    var sameReportSession = hasCredential && reportAccessProbeState === "allowed" && reportAccessProbeKey === accessBase + "/api/admin-report-shifts" + accessQuery + "&access=1";
    var knownUsers = collectAdminIdentityCandidates();
    var previewReports = hasCredential && reportAccessProbeState !== "denied" && knownUsers.some(isKnownReportUser);
    var previewBonuses = hasCredential && !(visitorsAdminCheckKey === accessBase + accessQuery && !visitorsAdminCheckPromise && !visitorsAdminCheckLastResult) && knownUsers.some(isKnownBonusAdminUser);
    if (reportBtn && previewReports) {
      reportBtn.hidden = false;reportBtn.disabled = false;
      reportBtn.classList.remove("header-admin-report--hidden");reportBtn.removeAttribute("aria-hidden");
    }
    if (bonusAdminBtn && previewBonuses) {bonusAdminBtn.hidden=false;bonusAdminBtn.removeAttribute("aria-hidden");}
    if (reportBtn && !sameReportSession && !previewReports) {
      reportBtn.hidden = true;
      reportBtn.classList.add("header-admin-report--hidden");
      reportBtn.setAttribute("aria-hidden", "true");
      reportBtn.disabled = true;
    }
    if (bonusAdminBtn && !sameAdminSession && !previewBonuses) {
      bonusAdminBtn.hidden = true;
      bonusAdminBtn.setAttribute("aria-hidden", "true");
    }
    syncCrmButtonAccess();
    function showKeyboardLabOnly() {
      if (homeFooterVersion) homeFooterVersion.setAttribute("hidden", "hidden");
      renderHomeAdminIdentityStatus(true);
    }
    function showReportUi() {
      try {
        var auth = window.__pokerTelegramAuth || {};
        auth.adminReportAccess = true;
        if (!auth.status) auth.status = "verified";
        window.__pokerTelegramAuth = auth;
      } catch (eReportAuth) {}
      if (reportBtn) {
        reportBtn.hidden = false;
        reportBtn.classList.remove("header-admin-report--hidden");
        reportBtn.removeAttribute("aria-hidden");
        reportBtn.disabled = false;
      }
      syncHeaderAdminShortcuts();
      if (window.__pokerAllowEagerAdminReportPrewarm === true) {
        var prewarmAdminReportModal = window.pokerPrewarmAdminReportModal;
        if (typeof prewarmAdminReportModal === "function") {
          setTimeout(function () {
            try {
              prewarmAdminReportModal();
            } catch (ePrewarmReport) {}
          }, 0);
        }
      }
    }
    function showBonusAdminUi() {
      try {
        var auth = window.__pokerTelegramAuth || {};
        auth.adminBonusAccess = true;
        if (!auth.status) auth.status = "verified";
        window.__pokerTelegramAuth = auth;
      } catch (eBonusAuth) {}
      renderHomeAdminIdentityStatus(true);
      if (bonusAdminBtn) {
        bonusAdminBtn.hidden = false;
        bonusAdminBtn.removeAttribute("aria-hidden");
      }
      syncHeaderAdminShortcuts();
    }
    function showAdminUi() {
      try {
        var auth = window.__pokerTelegramAuth || {};
        auth.adminAccess = true;
        if (!auth.status) auth.status = "verified";
        window.__pokerTelegramAuth = auth;
      } catch (eAdminAuth) {}
      var footerStats = document.getElementById("footerVisitorStatsWrap");
      if (footerStats) footerStats.removeAttribute("hidden");
      if (homeFooterVersion) homeFooterVersion.setAttribute("hidden", "hidden");
      renderHomeAdminIdentityStatus(true);
      if (wrap) wrap.classList.remove("footer-admin-visitors--hidden");
      syncCrmButtonAccess();
      if (ratingAdminRow) ratingAdminRow.classList.remove("winter-rating__admin-row--hidden");
      if (window.updateRatingSubsCount) window.updateRatingSubsCount();
      if (gazetteAdminRow) gazetteAdminRow.classList.remove("gazette-admin-row--hidden");
      if (bonusAdminBtn) {
        bonusAdminBtn.hidden = false;
        bonusAdminBtn.removeAttribute("aria-hidden");
      }
      syncHeaderAdminShortcuts();
      if (window.updateGazetteSubsCount) window.updateGazetteSubsCount();
      if (typeof window.pokerInitAdminSectionViewsUi === "function") window.pokerInitAdminSectionViewsUi();
      if (typeof window.__pokerSyncRomanTaskPlanner === "function") window.__pokerSyncRomanTaskPlanner();
      try {
        if (typeof updateVisitorCounter === "function") updateVisitorCounter();
      } catch (eVisAd) {}
    }
    function verifyReportUiAccess() {
      if (!reportBtn) return;
      var reportBase = getApiBase();
      if (!reportBase || typeof pokerApiHasCredential !== "function" || !pokerApiHasCredential()) {
        window.__pokerAdminReportAccessVerified = false;
        return;
      }
      var reportQuery = typeof pokerRafflesApiQueryLeading === "function" ? pokerRafflesApiQueryLeading() : "?initData=";
      var reportUrl = reportBase + "/api/admin-report-shifts" + reportQuery + "&access=1";
      if (reportAccessProbeState === "allowed" && reportAccessProbeKey === reportUrl) {
        window.__pokerAdminReportAccessVerified = true;
        showReportUi();
        return;
      }
      if (reportAccessProbeState === "denied" && reportAccessProbeKey === reportUrl) return;
      if (reportAccessProbeState === "pending" && reportAccessProbeKey === reportUrl) return;
      reportAccessProbeState = "pending";
      reportAccessProbeKey = reportUrl;
      window.__pokerAdminReportAccessVerified = false;
      fetch(reportUrl, { cache: "no-store" })
        .then(function (response) {
          if (!response.ok) return null;
          return response.json();
        })
        .then(function (data) {
          var currentQuery = typeof pokerRafflesApiQueryLeading === "function" ? pokerRafflesApiQueryLeading() : "?initData=";
          if (currentQuery !== reportQuery) return;
          var allowed = !!(data && data.ok && data.allowed === true);
          reportAccessProbeState = allowed ? "allowed" : "denied";
          window.__pokerAdminReportAccessVerified = allowed;
          if (allowed) showReportUi();
          else {reportBtn.hidden=true;reportBtn.disabled=true;syncHeaderAdminShortcuts();}
        })
        .catch(function () {
          reportAccessProbeState = "denied";
          window.__pokerAdminReportAccessVerified = false;
          reportBtn.hidden=true;reportBtn.disabled=true;syncHeaderAdminShortcuts();
        });
    }
    verifyReportUiAccess();
    function pokerIsKnownClientAdmin() {
      try {
        var authFlag = window.__pokerTelegramAuth;
        if (authFlag && authFlag.adminAccess === true) return true;
        var recFlag = typeof pokerReadPwaTgSessionRecord === "function" ? pokerReadPwaTgSessionRecord() : null;
        if (recFlag && recFlag.adminAccess === true) return true;
      } catch (eFlag) {}
      var users = collectAdminIdentityCandidates();
      for (var i = 0; i < users.length; i++) {
        if (isKnownAdminUser(users[i])) return true;
      }
      return false;
    }
    function pokerIsKnownClientReportUser() {
      try {
        var authReportFlag = window.__pokerTelegramAuth;
        if (authReportFlag && (authReportFlag.adminAccess === true || authReportFlag.adminReportAccess === true)) return true;
        var recReportFlag = typeof pokerReadPwaTgSessionRecord === "function" ? pokerReadPwaTgSessionRecord() : null;
        if (recReportFlag && (recReportFlag.adminAccess === true || recReportFlag.adminReportAccess === true)) return true;
      } catch (eReportFlag) {}
      var users = collectAdminIdentityCandidates();
      for (var i = 0; i < users.length; i++) {
        if (isKnownReportUser(users[i])) return true;
      }
      return false;
    }
    function pokerIsKnownClientBonusAdmin() {
      try {
        var authBonusFlag = window.__pokerTelegramAuth;
        if (authBonusFlag && (authBonusFlag.adminAccess === true || authBonusFlag.adminBonusAccess === true)) return true;
        var recBonusFlag = typeof pokerReadPwaTgSessionRecord === "function" ? pokerReadPwaTgSessionRecord() : null;
        if (recBonusFlag && recBonusFlag.adminAccess === true) return true;
      } catch (eBonusFlag) {}
      var users = collectAdminIdentityCandidates();
      for (var i = 0; i < users.length; i++) {
        if (isKnownBonusAdminUser(users[i])) return true;
      }
      return false;
    }
    if (typeof pokerShouldShowHomeTopVersionForSpecialUser === "function" && pokerShouldShowHomeTopVersionForSpecialUser()) {
      showKeyboardLabOnly();
    }
    var base = getApiBase();
    if (!base || typeof pokerApiHasCredential !== "function" || !pokerApiHasCredential()) return;
    var q = typeof pokerRafflesApiQueryLeading === "function" ? pokerRafflesApiQueryLeading() : "?initData=";
    var now = Date.now();
    var adminKey = base + q;
    if (sameAdminSession) showAdminUi();
    if (visitorsAdminCheckPromise && visitorsAdminCheckKey === adminKey) return;
    if (visitorsAdminCheckKey === adminKey && now - visitorsAdminCheckLastAt < 30000) return;
    visitorsAdminCheckKey = adminKey;
    visitorsAdminCheckLastAt = now;
    visitorsAdminCheckPromise = fetch(base + "/api/visitors-list" + q + "&adminCheck=1")
      .then(function (r) { return r.json(); })
      .then(function (data) {
        var currentQuery = typeof pokerRafflesApiQueryLeading === "function" ? pokerRafflesApiQueryLeading() : "?initData=";
        if (currentQuery !== q) return;
        visitorsAdminCheckLastResult = !!(data && data.ok && data.isAdmin);
        if (visitorsAdminCheckLastResult) showAdminUi();
        else {if(bonusAdminBtn)bonusAdminBtn.hidden=true;syncHeaderAdminShortcuts();}
      })
      .catch(function () {
        visitorsAdminCheckLastResult = false;
        if(bonusAdminBtn)bonusAdminBtn.hidden=true;syncHeaderAdminShortcuts();
      })
      .finally(function () {
        visitorsAdminCheckPromise = null;
      });
    renderHomeAdminIdentityStatus(false);
    syncCrmButtonAccess();
  }

  var MONTH_NAMES = ["январь", "февраль", "март", "апрель", "май", "июнь", "июль", "август", "сентябрь", "октябрь", "ноябрь", "декабрь"];
  function getMonthValue(d) {
    var y = d.getFullYear();
    var m = d.getMonth() + 1;
    return y + "-" + (m < 10 ? "0" + m : String(m));
  }
  function fillMonthFilterSelect() {
    var sel = document.getElementById("visitorsAdminMonthFilter");
    if (!sel) return;
    var d = new Date();
    sel.innerHTML = "";
    for (var i = 0; i < 12; i++) {
      var value = getMonthValue(d);
      var label = MONTH_NAMES[d.getMonth()] + " " + d.getFullYear();
      var opt = document.createElement("option");
      opt.value = value;
      opt.textContent = label;
      sel.appendChild(opt);
      d.setMonth(d.getMonth() - 1);
    }
    sel.value = getMonthValue(new Date());
  }
  function fetchVisitorsAdminStats(monthValue) {
    var elUnique = document.getElementById("visitorsAdminUnique");
    var elTotal = document.getElementById("visitorsAdminTotal");
    var elGazette = document.getElementById("visitorsAdminGazette");
    var elRating = document.getElementById("visitorsAdminRating");
    var elRaffle = document.getElementById("visitorsAdminRaffle");
    var base = getApiBase();
    if (!base || typeof pokerApiHasCredential !== "function" || !pokerApiHasCredential()) return Promise.resolve(null);
    var url = base + "/api/visitors-list" + (typeof pokerRafflesApiQueryLeading === "function" ? pokerRafflesApiQueryLeading() : "?initData=");
    return fetch(url)
      .then(function (r) { return r.json(); })
      .then(function (data) {
        if (!data || !data.ok || !data.isAdmin) return data || null;
        visitorState.data = data;
        try {
          var auth = window.__pokerTelegramAuth || {};
          auth.adminAccess = true;
          if (!auth.status) auth.status = "verified";
          window.__pokerTelegramAuth = auth;
        } catch (eAdminStatsAuth) {}
        if (elUnique) elUnique.textContent = String(data.unique != null ? data.unique : data.uniqueThisMonth != null ? data.uniqueThisMonth : "—");
        if (elTotal) elTotal.textContent = String(data.total != null ? data.total : "—");
        if (elGazette) elGazette.textContent = String(data.gazetteSubscribers != null ? data.gazetteSubscribers : "—");
        if (elRating) elRating.textContent = String(data.ratingSubscribers != null ? data.ratingSubscribers : "—");
        if (elRaffle) elRaffle.textContent = String(data.raffleSubscribers != null ? data.raffleSubscribers : "—");
        return data;
      })
      .catch(function () {
        return null;
      });
  }

  function ensureVisitorsAdminAccess() {
    if (visitorState.data && visitorState.data.isAdmin === true) return Promise.resolve(true);
    return fetchVisitorsAdminStats(null).then(function (data) {
      return !!(data && data.ok && data.isAdmin === true);
    });
  }

  function pokerInitVisitorsAdminUi() {
    checkAdminAndShowVisitorsButton();
    Array.prototype.slice.call(document.querySelectorAll('[data-crm-open="player-crm"]')).forEach(function (crmBtn) {
      if (!crmBtn || crmBtn.dataset.crmAccessBound === "1") return;
      crmBtn.dataset.crmAccessBound = "1";
      crmBtn.addEventListener("click", function (e) {
        if (crmAccessProbeState === "allowed") return;
        e.preventDefault();
        e.stopPropagation();
        syncCrmButtonAccess();
      });
    });
    syncCrmButtonAccess();
    try {
      window.pokerRecheckAdminFooter = checkAdminAndShowVisitorsButton;
    } catch (eExp) {}
    if (typeof window.pokerBindVisitorDialogs === "function") {
      window.pokerBindVisitorDialogs(visitorState, ensureVisitorsAdminAccess, esc);
    }
  }

  window.pokerInitVisitorsAdminUi = pokerInitVisitorsAdminUi;
  window.pokerEnsureVisitorsAdminAccess = ensureVisitorsAdminAccess;
  window.pokerRenderHomeAdminIdentityStatus = renderHomeAdminIdentityStatus;
  window.addEventListener("poker-telegram-auth", checkAdminAndShowVisitorsButton);
  window.addEventListener("poker-admin-access", checkAdminAndShowVisitorsButton);
  window.addEventListener("pageshow", function (event) {
    if (event.persisted) checkAdminAndShowVisitorsButton();
  });
  // Auth changes have dedicated events. Retry once for late WebView credentials.
  setTimeout(function () {
    if (!visitorsAdminCheckPromise && !visitorsAdminCheckKey &&
        typeof pokerApiHasCredential === "function" && pokerApiHasCredential()) {
      checkAdminAndShowVisitorsButton();
    }
  }, 1500);
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", pokerInitVisitorsAdminUi);
  } else {
    pokerInitVisitorsAdminUi();
  }
})();
