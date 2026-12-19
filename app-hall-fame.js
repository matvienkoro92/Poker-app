function setHallOfFameSubtabActive(section) {
  var view = document.getElementById("hallOfFameView") || document.querySelector('[data-view="hall-of-fame"]');
  if (!view) return;
  var tabs = view.querySelectorAll(".hall-of-fame__subtab[data-hall-section]");
  tabs.forEach(function (btn) {
    var on = btn.getAttribute("data-hall-section") === section;
    btn.classList.toggle("hall-of-fame__subtab--active", on);
    btn.setAttribute("aria-selected", on ? "true" : "false");
  });
}

var HALL_TOP2026_QUOTES = [
  "Да какие проценты, это покер, ты хоть все проценты пересчитай тебе это не поможет, понимаю когда фул на каре, стрит флэш на флэш рояль вот это жëтское, а это так флэш закрыл сет, несчастный детский уровень (C) Владимир",
  "Ты пасть закрой башка лошадиная,чепушило ты (с) Морпех",
  "А почему ты а не Я?, ебать дахуище мозга, как дало так и дало, все одинаковые, мне вообще раз в год прет и че теперь, говорить что всё вокруг гавно а вот мне не повезло, иди умойся в себя приди, сколько соплей это пиздэсь,!!! (с) John",
  "Игру-то понимать надо (с) Кулер",
  "Ебаный дракон всю масть сбил (с) Зевс",
  "Перед тем как поставить 3333р и проиграть раздачу - Сколько бы поставить, чтобы было красиво? (с) Кулер"
];

function initHallTop2026Quotes() {
  var openBtn = document.getElementById("hallTop2026QuotesOpen");
  var wrap = document.getElementById("hallTop2026QuoteModal");
  var textEl = document.getElementById("hallTop2026QuoteText");
  var countEl = document.getElementById("hallTop2026QuoteCount");
  var prevBtn = document.getElementById("hallTop2026QuotePrev");
  var nextBtn = document.getElementById("hallTop2026QuoteNext");
  var closeBtn = document.getElementById("hallTop2026QuoteClose");
  if (!wrap || !openBtn || !textEl || !prevBtn || !nextBtn || !closeBtn) return;
  if (wrap.getAttribute("data-quote-bound") === "1") return;
  wrap.setAttribute("data-quote-bound", "1");
  var quoteIndex = 0;
  function renderQuote() {
    textEl.textContent = HALL_TOP2026_QUOTES[quoteIndex] || "";
    if (countEl) countEl.textContent = (quoteIndex + 1) + "/" + HALL_TOP2026_QUOTES.length;
  }
  function moveQuote(dir) {
    quoteIndex = (quoteIndex + dir + HALL_TOP2026_QUOTES.length) % HALL_TOP2026_QUOTES.length;
    renderQuote();
  }
  function setQuoteModalOpen(open) {
    if (open) {
      wrap.hidden = false;
      wrap.setAttribute("aria-hidden", "false");
      renderQuote();
      setTimeout(function () {
        try { closeBtn.focus({ preventScroll: true }); } catch (eFocus) {}
      }, 0);
      return;
    }
    wrap.hidden = true;
    wrap.setAttribute("aria-hidden", "true");
    try { openBtn.focus({ preventScroll: true }); } catch (eOpenFocus) {}
  }
  openBtn.addEventListener("click", function () { setQuoteModalOpen(true); });
  closeBtn.addEventListener("click", function () { setQuoteModalOpen(false); });
  wrap.addEventListener("click", function (e) {
    if (e && e.target === wrap) setQuoteModalOpen(false);
  });
  document.addEventListener("keydown", function (e) {
    if (!wrap.hidden && e && e.key === "Escape") setQuoteModalOpen(false);
  });
  prevBtn.addEventListener("click", function () { moveQuote(-1); });
  nextBtn.addEventListener("click", function () { moveQuote(1); });
  renderQuote();
}

function getHallTop2026PlaqueNick(nick, place) {
  var text = String(nick || "").trim();
  if (place === 1 && /^sarmat1305$/i.test(text)) return "Сармат";
  return text;
}

function normalizeHallTop2026PlaqueAmount(text) {
  var value = String(text || "").replace(/\s*₽/g, "р").replace(/\s+/g, " ").trim();
  return value.replace(/\s+р$/i, "р");
}

function readHallTop2026Rows(list) {
  return Array.prototype.map.call(list.querySelectorAll(".winter-rating__single-top-item"), function (item) {
    var nickEl = item.querySelector(".winter-rating__single-top-nick");
    var amountEl = item.querySelector(".winter-rating__single-top-amount");
    return {
      nick: String(nickEl && nickEl.textContent || "").trim(),
      amount: normalizeHallTop2026PlaqueAmount(amountEl && amountEl.textContent)
    };
  }).filter(function (row) {
    return !!row.nick;
  });
}

function fitHallTop2026TextLine(el, minSize) {
  if (!el) return;
  el.style.fontSize = "";
  el.style.transform = "";
  if (!el.clientWidth) return;
  var size = parseFloat(window.getComputedStyle ? window.getComputedStyle(el).fontSize : "") || 10;
  while (el.scrollWidth > el.clientWidth && size > minSize) {
    size -= 0.25;
    el.style.fontSize = size.toFixed(2) + "px";
  }
  if (el.scrollWidth > el.clientWidth) {
    var scale = Math.max(0.78, Math.min(1, el.clientWidth / Math.max(1, el.scrollWidth)));
    el.style.transform = "scaleX(" + scale.toFixed(3) + ")";
  }
}

function fitHallTop2026PlaqueText(plaque) {
  var nameEl = plaque && plaque.querySelector("span:first-child");
  var amountEl = plaque && plaque.querySelector("small");
  fitHallTop2026TextLine(nameEl, 8.2);
  fitHallTop2026TextLine(amountEl, 7.2);
}

function fitHallTop2026Plaques() {
  Array.prototype.forEach.call(document.querySelectorAll("[data-hall-top2026-place]"), fitHallTop2026PlaqueText);
}

function updateHallTop2026Plaques() {
  var list = document.getElementById("hallFameSingleTopList");
  if (!list) return false;
  var rows = readHallTop2026Rows(list);
  if (!rows.length) return false;
  Array.prototype.forEach.call(document.querySelectorAll("[data-hall-top2026-place]"), function (plaque) {
    var place = Number(plaque.getAttribute("data-hall-top2026-place"));
    var fixedName = String(plaque.getAttribute("data-hall-top2026-fixed-name") || "").trim();
    if (!place || (!fixedName && !rows[place - 1])) return;
    var row = rows[place - 1] || {};
    var nameEl = plaque.querySelector("span:first-child");
    var amountEl = plaque.querySelector("small");
    var fixedAmount = String(plaque.getAttribute("data-hall-top2026-fixed-amount") || "").trim();
    var plaqueNick = fixedName || getHallTop2026PlaqueNick(row.nick, place);
    if (nameEl) nameEl.textContent = plaqueNick;
    if (amountEl) amountEl.textContent = fixedAmount || row.amount || "";
  });
  var raf = window.requestAnimationFrame || function (fn) { setTimeout(fn, 16); };
  raf(fitHallTop2026Plaques);
  return true;
}

function initHallTop2026PlaqueSync() {
  var list = document.getElementById("hallFameSingleTopList");
  if (!list) return;
  updateHallTop2026Plaques();
  if (list.getAttribute("data-hall-top2026-plaque-bound") === "1") return;
  list.setAttribute("data-hall-top2026-plaque-bound", "1");
  if (typeof MutationObserver === "function") {
    list.__hallTop2026PlaqueObserver = new MutationObserver(updateHallTop2026Plaques);
    list.__hallTop2026PlaqueObserver.observe(list, { childList: true, subtree: true });
  }
  [80, 240, 700, 1400].forEach(function (delay) {
    setTimeout(updateHallTop2026Plaques, delay);
  });
}

/**
 * Переключение разделов зала славы в одном экране (как лиги в рейтинге), без модалок.
 * @param {string} section
 * @param {{ activeSubtabBtn?: HTMLElement }} [opts] — кнопка вкладки для focus({ preventScroll }) после смены панели
 */
function showHallOfFamePanel(section, opts) {
  opts = opts || {};
  var view = document.getElementById("hallOfFameView");
  if (!view) return;
  if (section === "achievements") {
    var startParam = window.__pendingHallAchievementStartParam || "";
    window.__pendingHallAchievementStartParam = "";
    showHallOfFamePanel("top2026");
    var achievementKey = hallFishAchievementKeyFromStartParam(startParam);
    if (achievementKey) {hallFishActiveAchievementTab = achievementKey;hallFishAchievementDetailsOpen=true;}
    var sharedPeriod = String(startParam).match(/^hall_fame_achievements_period-(all|\d{6})$/);
    if (sharedPeriod) {
      var period = sharedPeriod[1];
      if (period === "all" || /^(0[1-9]|1[0-2])\d{4}$/.test(period)) {
        hallFishActiveDayHeroMonth = period === "all" ? "all" : period.slice(0, 2) + "." + period.slice(2);
        hallFishAchievementDetailsOpen = false;
      }
    }
    openHallFishAchievementTab();
    return;
  }
  var yBefore = getMainDocumentScrollY();
  var activePanel = view.querySelector(".hall-of-fame__panel.hall-of-fame__panel--active[data-hall-panel]");
  var prevSection = activePanel ? activePanel.getAttribute("data-hall-panel") : null;
  if (prevSection && prevSection !== section) {
    hallFamePanelScrollMemory[prevSection] = yBefore;
  }
  var restoreY = Object.prototype.hasOwnProperty.call(hallFamePanelScrollMemory, section)
    ? hallFamePanelScrollMemory[section]
    : yBefore;

  view.querySelectorAll(".hall-of-fame__panel[data-hall-panel]").forEach(function (panel) {
    var on = panel.getAttribute("data-hall-panel") === section;
    panel.classList.toggle("hall-of-fame__panel--active", on);
    if (on) panel.removeAttribute("hidden");
    else panel.setAttribute("hidden", "");
  });
  view.classList.toggle("hall-of-fame--top2026", section === "top2026");
  setHallOfFameSubtabActive(section);
  if (section === "top2026") {
    try {
      if (typeof window.pokerInitWinterRatingWeekTops === "function") window.pokerInitWinterRatingWeekTops();
      if (typeof window.updateWinterRatingWeekTopPreviews === "function") window.updateWinterRatingWeekTopPreviews();
    } catch (eTop2026Init) {}
    scheduleHallTop2026ViewerLoginUpdate();
    initHallTop2026Quotes();
    initHallTop2026PlaqueSync();
    initHallTop2026ProfileRows();
  }

  function applyHallFameScroll() {
    setMainDocumentScrollY(clampMainDocumentScrollY(restoreY));
  }
  applyHallFameScroll();
  var rafH = window.requestAnimationFrame || function (fn) {
    setTimeout(fn, 16);
  };
  rafH(function () {
    applyHallFameScroll();
    rafH(function () {
      applyHallFameScroll();
      rafH(applyHallFameScroll);
    });
  });
  [0, 48, 120, 220].forEach(function (ms) {
    setTimeout(applyHallFameScroll, ms);
  });

  var subBtn = opts.activeSubtabBtn;
  if (subBtn && typeof subBtn.focus === "function") {
    setTimeout(function () {
      try {
        subBtn.focus({ preventScroll: true });
      } catch (eFocus) {
        try {
          subBtn.focus();
        } catch (eFocus2) {}
      }
      applyHallFameScroll();
    }, 0);
    setTimeout(applyHallFameScroll, 32);
  }
}

window.pokerUpdateHallTop2026Plaques = updateHallTop2026Plaques;

window.showHallOfFamePanel = showHallOfFamePanel;
window.openHallOfFameSectionModal = showHallOfFamePanel;

function getHallTop2026ViewerLoginText() {
  var user = null;
  try {
    user = typeof getPokerResolvedTelegramUser === "function" ? getPokerResolvedTelegramUser() : null;
  } catch (eResolvedViewer) {}
  try {
    if (!user && window.Telegram && window.Telegram.WebApp && window.Telegram.WebApp.initDataUnsafe) {
      user = window.Telegram.WebApp.initDataUnsafe.user || null;
    }
  } catch (eUnsafeViewer) {}
  try {
    if (!user && window.__pokerTelegramAuth && window.__pokerTelegramAuth.user) {
      user = window.__pokerTelegramAuth.user;
    }
  } catch (eAuthViewer) {}
  var username = user && user.username != null ? String(user.username).replace(/^@+/, "").trim() : "";
  return username ? "@" + username : "";
}

function fitHallTop2026ViewerLogin(el) {
  if (!el || !el.textContent) return;
  el.style.fontSize = "";
  var size = parseFloat(window.getComputedStyle ? window.getComputedStyle(el).fontSize : "") || 6;
  var minSize = 3.2;
  while (el.scrollWidth > el.clientWidth && size > minSize) {
    size -= 0.25;
    el.style.fontSize = size.toFixed(2) + "px";
  }
}

function updateHallTop2026ViewerLogin() {
  var text = getHallTop2026ViewerLoginText();
  var els = document.querySelectorAll(".hall-of-fame__top2026-trophy-login");
  if (!els.length) return;
  els.forEach(function (el) {
    if (!text) {
      el.textContent = "";
      el.setAttribute("hidden", "");
      return;
    }
    el.textContent = text;
    el.removeAttribute("hidden");
    el.setAttribute("title", text);
    var raf = window.requestAnimationFrame || function (fn) { setTimeout(fn, 16); };
    raf(function () { fitHallTop2026ViewerLogin(el); });
  });
}

function scheduleHallTop2026ViewerLoginUpdate() {
  [0, 180, 700].forEach(function (delay) {
    setTimeout(updateHallTop2026ViewerLogin, delay);
  });
}

window.pokerUpdateHallTop2026ViewerLogin = updateHallTop2026ViewerLogin;
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", scheduleHallTop2026ViewerLoginUpdate);
} else {
  scheduleHallTop2026ViewerLoginUpdate();
}
window.addEventListener("poker-telegram-auth", scheduleHallTop2026ViewerLoginUpdate);
window.addEventListener("resize", function () {
  setTimeout(updateHallTop2026ViewerLogin, 80);
  setTimeout(fitHallTop2026Plaques, 80);
});

/** Уникальный startapp для каждой вкладки зала славы (плюс legacy для топ‑15). */
var HALL_FAME_SECTION_STARTAPP = {
  legends: "hall_fame_legends",
  cups: "hall_fame_cups",
  top2026: "hall_fame_top2026",
  photos: "hall_fame_photos",
  shame: "hall_fame_shame"
};

var HALL_FAME_SHARE_INTRO = {
  legends: "Зал славы — Легенды клуба «Два туза»",
  cups: "Зал славы — Кубки",
  top2026: "Зал славы — Топ выигрышей за один турнир (2026)",
  photos: "Зал славы — Фотоальбом",
  shame: "Зал славы — Доска позора"
};

function getHallFameSectionStartParam(section) {
  return HALL_FAME_SECTION_STARTAPP[section] || null;
}

/** Прямая ссылка в мини‑апп на вкладку зала славы */
function getHallFameSectionShareUrl(section) {
  var p = getHallFameSectionStartParam(section);
  if (!p || typeof buildMiniAppStartLink !== "function") return "";
  return buildMiniAppStartLink(p);
}

function hallFishAchievementStartParam(key) {
  var value = String(key || "").trim() || "big50";
  return "hall_fame_achievements_" + value;
}

function hallFishAchievementShareUrl(key) {
  var start = hallFishAchievementStartParam(key);
  if (typeof buildMiniAppStartLink === "function") return buildMiniAppStartLink(start);
  var appUrl = typeof getAppBaseUrlForLinks === "function"
    ? String(getAppBaseUrlForLinks() || "").trim().replace(/\/+$/, "")
    : "";
  if (!appUrl) {
    var app = document.getElementById("app");
    appUrl = String((app && app.getAttribute("data-telegram-app-url")) || "").trim().replace(/\/+$/, "");
  }
  if (!appUrl) return "";
  var separator = appUrl.indexOf("?") >= 0 ? "&" : "?";
  var needsSlash = separator === "?" && /^https?:\/\/[^/?#]+$/i.test(appUrl);
  return appUrl + (needsSlash ? "/" : "") + separator + "startapp=" + encodeURIComponent(start);
}

function hallFishAchievementKeyFromStartParam(startParam) {
  var value = String(startParam || "").trim();
  var match = value.match(/^hall_fame_achievements(?:_([A-Za-z0-9_-]+))?$/);
  return match ? (/^period-/.test(match[1] || "") ? "dayHero" : (match[1] || "big50")) : "";
}

function resolveHallFameSectionFromStartParam(startParam) {
  if (!startParam) return null;
  var p = String(startParam).trim();
  /* Литералы: эта функция вызывается из раннего runGazetteAndTasksInit до присвоения HALL_FAME_SECTION_STARTAPP */
  if (p === "hall_fame" || p === "blog_top15" || p === "hall_top15" || p === "hall_fame_top2026") return "top2026";
  if (p === "hall_fame_legends") return "legends";
  if (p === "hall_fame_cups") return "cups";
  if (p === "hall_fame_photos") return "photos";
  if (p === "hall_fame_shame") return "shame";
  if (hallFishAchievementKeyFromStartParam(p)) return "achievements";
  return null;
}

/**
 * Открыть зал славы на нужной вкладке (deep link + кнопки «Поделиться»).
 */
function navigateToHallFameSection(section) {
  if (section === "achievements") {
    window.__pendingHallFameSection = section;
    if (typeof setView === "function") setView("hall-of-fame");
    return;
  }
  if (typeof setView === "function") setView("hall-of-fame");
  setTimeout(function () {
    if (section === "achievements") {
      openHallFishAchievementTab();
      return;
    }
    if (section === "top2026") {
      try {
        if (typeof window.updateWinterRatingWeekTopPreviews === "function") {
          window.updateWinterRatingWeekTopPreviews();
        }
      } catch (ePrev) {}
    }
    if (typeof showHallOfFamePanel === "function") showHallOfFamePanel(section || "top2026");
  }, 480);
}

/**
 * Зал славы → блок «Топ выигрышей за один турнир» (топ‑15).
 * Legacy: …?startapp=blog_top15 | hall_top15; новая ссылка: hall_fame_top2026
 */
function navigateToHallFameBlogTop15() {
  navigateToHallFameSection("top2026");
}

/** Обратная совместимость: теперь отдаём каноническую ссылку hall_fame_top2026 */
function getHallFameBlogTop15ShareUrl() {
  return getHallFameSectionShareUrl("top2026");
}

function hallFameCopyDone(ok) {
  var tgLocal = window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : null;
  if (tgLocal && tgLocal.showAlert) {
    tgLocal.showAlert(ok ? "Ссылка скопирована" : "Не удалось скопировать");
  } else if (ok) {
    alert("Ссылка скопирована");
  } else {
    alert("Не удалось скопировать");
  }
}

function hallFameCopyUrlToClipboard(url) {
  if (!url) {
    hallFameCopyDone(false);
    return Promise.resolve(false);
  }
  return pokerCopyTextToClipboard(url).then(function (copied) {
    hallFameCopyDone(copied);
    return copied;
  }, function () {
    hallFameCopyDone(false);
    return false;
  });
}

function hallFameOpenTelegramShareForSection(section) {
  var url = getHallFameSectionShareUrl(section);
  if (!url) {
    var tg0 = window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : null;
    if (tg0 && tg0.showAlert) {
      tg0.showAlert("Задайте в index.html атрибут data-telegram-app-url у #app.");
    } else {
      alert("Не задан URL мини‑приложения (data-telegram-app-url).");
    }
    return;
  }
  var intro = HALL_FAME_SHARE_INTRO[section] || "Зал славы «Два туза»";
  var text = intro + "\n\n" + url;
  var shareUrl =
    typeof pokerBuildTelegramShareUrlDialog === "function" ? pokerBuildTelegramShareUrlDialog(url, intro) : "";
  if (typeof window.tryTelegramWebAppExpandBurst === "function") window.tryTelegramWebAppExpandBurst();
  pokerTryPwaWebShare({ title: intro, text: text, url: url }).then(function (pwaOk) {
    if (pwaOk) return;
    var tg = window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : null;
    if (tg && tg.openTelegramLink) tg.openTelegramLink(shareUrl);
    else if (tg && tg.openLink) tg.openLink(shareUrl);
    else window.open(shareUrl, "_blank", "noopener,noreferrer");
  });
}

function initHallOfFamePanelShareButtons() {
  var root = document.getElementById("hallOfFameView");
  if (!root || root.dataset.hallShareBound === "1") return;
  root.dataset.hallShareBound = "1";
  root.addEventListener("click", function (e) {
    var btn = e.target && e.target.closest ? e.target.closest("[data-hall-fame-share][data-hall-fame-action]") : null;
    if (!btn) return;
    var section = btn.getAttribute("data-hall-fame-share");
    var action = btn.getAttribute("data-hall-fame-action");
    if (!section || (action !== "copy" && action !== "share")) return;
    e.preventDefault();
    if (typeof window.tryTelegramWebAppExpandBurst === "function") window.tryTelegramWebAppExpandBurst();
    if (action === "share") {
      hallFameOpenTelegramShareForSection(section);
    } else {
      var url = getHallFameSectionShareUrl(section);
      if (!url) {
        var tg0 = window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : null;
        if (tg0 && tg0.showAlert) {
          tg0.showAlert("Задайте в index.html атрибут data-telegram-app-url у #app.");
        } else {
          alert("Не задан URL мини‑приложения (data-telegram-app-url).");
        }
        return;
      }
      hallFameCopyUrlToClipboard(url);
    }
  });
}
window.pokerInitHallOfFamePanelShareButtons = initHallOfFamePanelShareButtons;
initHallOfFamePanelShareButtons();

var hallFishRatingRowsCache = null;
var hallFishRatingRowsPromise = null;
var hallFishAchievementRowsCache = null;
var hallFishAchievementRowsPromise = null;
var hallFishBirthdayRowsCache = null;
var hallFishBirthdayRenderedRows = null;
var hallFishBirthdayRowsPromise = null;
var hallFishCalendarEventsCache = null;
var hallFishCalendarEventsPromise = null;
var hallFishCurrentIdsCache = null;
var hallFishCurrentIdsPromise = null;
var hallFishProfileLoadingObserver = null;
var hallFishProfileLoadingTimer = null;
var hallFishActiveTab = "levels";
var hallFishCalendarEnabled = false;
var hallFishActiveAchievementTab = "dayHero";
var hallFishAchievementDetailsOpen=false;
var hallFishAchievementOverviewScroll=0;
function hallFishCurrentAchievementMonth(){var now=new Date();return String(now.getMonth()+1).padStart(2,'0')+'.'+now.getFullYear();}
var hallFishActiveDayHeroMonth = hallFishCurrentAchievementMonth();
var hallFishLevelSearchQuery = "";
var hallFishLevelBatchSize = 10;
var hallFishLevelVisibleCount = hallFishLevelBatchSize;
var hallFishLevelCurrentIds = [];
var hallFishCalendarMonthOffset = 0;
var hallFishUpcomingFilter = "all";
var hallFishUpcomingExpanded = false;
var hallFishPrefetchedProfiles = Object.create(null);
var HALL_FISH_LINK_HINT = "Чтобы попасть в рейтинг уровней, привяжите профиль из Покер21 в графе «Профиль».";
var HALL_FISH_ROWS_SESSION_CACHE_KEY = "poker_hall_fish_level_rows_v3";
var HALL_FISH_ROWS_SESSION_CACHE_MS = 15 * 60 * 1000;
var HALL_FISH_BIRTHDAYS_SESSION_CACHE_KEY = "poker_hall_fish_birthdays_v1";
var HALL_FISH_CALENDAR_EVENTS_LOCAL_KEY = "poker_hall_fish_calendar_events_v1";
var HALL_FISH_PRESET_AVATAR_SRC = {
  tiger: "./assets/avatar-tiger-display-v1.webp",
  raccoon: "./assets/avatar-raccoon-display-v1.webp",
  skull: "./assets/avatar-skull-display-v1.webp",
  phoenix: "./assets/avatar-phoenix-display-v1.webp",
  octopus: "./assets/avatar-octopus-display-v1.webp",
  cat: "./assets/avatar-cat-display-v1.webp",
  robot: "./assets/avatar-robot-display-v1.webp",
  bulldog: "./assets/avatar-bulldog-display-v1.webp",
  monkey: "./assets/daily-poker-monkey-display-v1.webp",
  fox: "./assets/avatar-fox-display-v1.webp",
  chip: "./assets/avatar-chip-display-v1.webp",
  koala: "./assets/avatar-koala-display-v1.webp",
  raven: "./assets/avatar-raven-display-v1.webp",
  crocodile: "./assets/avatar-crocodile-display-v1.webp",
  rabbit: "./assets/avatar-rabbit-display-v1.webp",
  chameleon: "./assets/avatar-chameleon-display-v1.webp",
  panda: "./assets/avatar-panda-display-v1.webp",
  wolf: "./assets/avatar-wolf-display-v1.webp",
  owl: "./assets/avatar-owl-display-v1.webp",
  bat: "./assets/avatar-bat-display-v1.webp",
  gorilla: "./assets/avatar-gorilla-display-v1.webp",
};

function hallFishEsc(s) {
  if (s == null) return "";
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function hallFishEncodeData(value) {
  try {
    return encodeURIComponent(JSON.stringify(value == null ? null : value));
  } catch (eEncodeHallFishData) {
    return "";
  }
}

function hallFishDecodeData(value) {
  try {
    return JSON.parse(decodeURIComponent(String(value || "")));
  } catch (eDecodeHallFishData) {
    return null;
  }
}

function hallFishResolveAvatarSrc(value) {
  if (typeof window.pokerPublicImageSrc === "function") value = window.pokerPublicImageSrc(value);
  var raw = String(value || "").trim();
  if (!raw) return "";
  if (raw.indexOf("preset:") === 0) {
    return HALL_FISH_PRESET_AVATAR_SRC[raw.slice("preset:".length)] || "";
  }
  return raw;
}

function hallFishStableAvatarSrc(value) {
  var keys = Object.keys(HALL_FISH_PRESET_AVATAR_SRC);
  if (!keys.length) return "";
  var source = String(value || "Игрок");
  var hash = 0;
  for (var i = 0; i < source.length; i += 1) hash = (hash * 31 + source.charCodeAt(i)) >>> 0;
  return HALL_FISH_PRESET_AVATAR_SRC[keys[hash % keys.length]] || HALL_FISH_PRESET_AVATAR_SRC[keys[0]] || "";
}

function hallFishLevelFishSrc(level) {
  var n = Math.max(1, Math.min(55, Math.round(Number(level) || 1)));
  var suffix = n < 10 ? "0" + n : String(n);
  return "./assets/profile-status-fish-level-" + suffix + ".png";
}

function hallFishDateStamp(dateStr) {
  var parts = String(dateStr || "").split(".");
  if (parts.length < 3) return 0;
  return (parseInt(parts[2], 10) || 0) * 10000 +
    (parseInt(parts[1], 10) || 0) * 100 +
    (parseInt(parts[0], 10) || 0);
}

function hallFishGetApiBase() {
  try {
    return typeof getApiBase === "function" ? getApiBase() : "";
  } catch (eBase) {
    return "";
  }
}

function hallFishFetch(url, init, timeoutMs) {
  if (typeof pokerFetchWithTimeout === "function") {
    return pokerFetchWithTimeout(url, init, timeoutMs || 9000);
  }
  return fetch(url, init);
}

function hallFishReadRowsSessionCache() {
  try {
    if (typeof sessionStorage === "undefined") return null;
    var raw = sessionStorage.getItem(HALL_FISH_ROWS_SESSION_CACHE_KEY);
    if (!raw) return null;
    var entry = JSON.parse(raw);
    if (!entry || !Array.isArray(entry.rows)) return null;
    if (Date.now() - Number(entry.ts || 0) > HALL_FISH_ROWS_SESSION_CACHE_MS) return null;
    return entry.rows;
  } catch (eHallFishRowsCacheRead) {
    return null;
  }
}

function hallFishWriteRowsSessionCache(rows) {
  try {
    if (typeof sessionStorage === "undefined" || !Array.isArray(rows)) return;
    sessionStorage.setItem(HALL_FISH_ROWS_SESSION_CACHE_KEY, JSON.stringify({ ts: Date.now(), rows: rows }));
  } catch (eHallFishRowsCacheWrite) {}
}

function hallFishReadBirthdaysSessionCache() {
  try {
    if (typeof sessionStorage === "undefined") return null;
    var raw = sessionStorage.getItem(HALL_FISH_BIRTHDAYS_SESSION_CACHE_KEY);
    if (!raw) return null;
    var entry = JSON.parse(raw);
    if (!entry || !Array.isArray(entry.rows)) return null;
    if (Date.now() - Number(entry.ts || 0) > HALL_FISH_ROWS_SESSION_CACHE_MS) return null;
    return entry.rows;
  } catch (eHallFishBirthdaysCacheRead) {
    return null;
  }
}

function hallFishWriteBirthdaysSessionCache(rows) {
  try {
    if (typeof sessionStorage === "undefined" || !Array.isArray(rows)) return;
    sessionStorage.setItem(HALL_FISH_BIRTHDAYS_SESSION_CACHE_KEY, JSON.stringify({ ts: Date.now(), rows: rows }));
  } catch (eHallFishBirthdaysCacheWrite) {}
}

function hallFishReadCalendarEventsLocal() {
  try {
    if (typeof localStorage === "undefined") return [];
    var raw = localStorage.getItem(HALL_FISH_CALENDAR_EVENTS_LOCAL_KEY);
    var arr = raw ? JSON.parse(raw) : [];
    return hallFishSanitizeCalendarEvents(arr);
  } catch (eHallFishCalendarLocalRead) {
    return [];
  }
}

function hallFishWriteCalendarEventsLocal(events) {
  try {
    if (typeof localStorage === "undefined" || !Array.isArray(events)) return;
    localStorage.setItem(HALL_FISH_CALENDAR_EVENTS_LOCAL_KEY, JSON.stringify(hallFishSanitizeCalendarEvents(events)));
  } catch (eHallFishCalendarLocalWrite) {}
}

function hallFishRefreshVisibleRows(rows) {
  try {
    var modal = document.getElementById("hallFishRatingModal");
    if (!modal || modal.hidden) return;
    if (hallFishActiveTab === "birthdays") {
      hallFishSetBirthdaysState("", rows);
      return;
    }
    if (hallFishActiveTab === "achievements") {
      // Keep the same object while game requests are filling it: their repaint
      // guard must still recognize the visible achievement data.
      if (hallFishAchievementRowsCache && hallFishAchievementRowsCache.pendingExtras) {
        Object.assign(hallFishAchievementRowsCache, hallFishAggregateTournamentAchievements(rows));
        hallFishSetAchievementState("", hallFishAchievementRowsCache);
      } else hallFishAchievementRowsCache = null;
      return;
    }
    if (hallFishActiveTab === "vote") return;
    if (hallFishActiveTab === "sng") {
      hallFishSetSngFinalistsState(rows);
      return;
    }
    hallFishLoadCurrentIds()
      .then(function (ids) {
        hallFishSetModalState("", rows, ids);
      })
      .catch(function () {});
  } catch (eHallFishVisibleRefresh) {}
}

function hallFishFetchRows() {
  if (hallFishRatingRowsPromise) return hallFishRatingRowsPromise;
  var base = hallFishGetApiBase();
  if (!base) return Promise.reject(new Error("no-api-base"));
  hallFishRatingRowsPromise = window.pokerLoadPublicLevelRows(base, 60000)
    .then(function (data) {
      if (!data || !data.ok) throw new Error((data && data.error) || "bad-response");
      hallFishRatingRowsCache = hallFishRowsFromCrmData(data);
      if (!hallFishAchievementRowsCache || !hallFishAchievementRowsCache.pendingExtras) hallFishAchievementRowsCache = null;
      hallFishBirthdayRowsCache = null;
      hallFishWriteRowsSessionCache(hallFishRatingRowsCache);
      return hallFishRatingRowsCache;
    })
    .finally(function () {
      hallFishRatingRowsPromise = null;
    });
  return hallFishRatingRowsPromise;
}

function hallFishEnsureModal() {
  var modal = document.getElementById("hallFishRatingModal");
  if (modal) {
    modal.classList.remove("hall-fish-modal--bootstrap-loading");
    return modal;
  }
  modal = document.createElement("div");
  modal.className = "hall-fish-modal";
  modal.id = "hallFishRatingModal";
  modal.hidden = true;
  modal.innerHTML =
    '<div class="hall-fish-modal__backdrop" data-hall-fish-close></div>' +
    '<section class="hall-fish-modal__panel" role="dialog" aria-modal="true" aria-label="Рейтинги игроков">' +
      '<button type="button" class="hall-fish-modal__close" data-hall-fish-close aria-label="Закрыть">×</button>' +
      '<div class="club-roster-head"><strong>Игроки клуба</strong><button type="button" aria-label="Поиск игрока" aria-expanded="false" data-roster-find><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="14" cy="10" r="8"/><path d="M8 16L2 22"/></svg></button><span data-roster-total></span></div>' +
        '<div class="hall-fish-modal__tabs" role="tablist" aria-label="Рейтинги игроков">' +
        '<button type="button" class="hall-fish-modal__tab hall-fish-modal__tab--active" data-hall-fish-tab="levels" role="tab" aria-selected="true">Уровень</button>' +
        '<button type="button" class="hall-fish-modal__tab" data-hall-fish-tab="achievements" role="tab" aria-selected="false">Достижения</button>' +
      '</div>' +
      '<div class="hall-fish-modal__body" id="hallFishRatingBody"></div>' +
    '</section>';
  document.body.appendChild(modal);
  return modal;
}

function hallFishEnsureAchievementDetailModal() {
  var modal = document.getElementById("hallFishAchievementDetailModal");
  if (modal) return modal;
  modal = document.createElement("div");
  modal.className = "hall-fish-achievement-detail";
  modal.id = "hallFishAchievementDetailModal";
  modal.hidden = true;
  modal.innerHTML =
    '<div class="hall-fish-achievement-detail__backdrop" data-hall-fish-achievement-detail-close></div>' +
    '<section class="hall-fish-achievement-detail__panel" role="dialog" aria-modal="true" aria-labelledby="hallFishAchievementDetailTitle">' +
      '<button type="button" class="hall-fish-achievement-detail__close" data-hall-fish-achievement-detail-close aria-label="Закрыть">×</button>' +
      '<p class="hall-fish-achievement-detail__eyebrow" id="hallFishAchievementDetailPlayer"></p>' +
      '<h3 class="hall-fish-achievement-detail__title" id="hallFishAchievementDetailTitle"></h3>' +
      '<div class="hall-fish-achievement-detail__list" id="hallFishAchievementDetailList"></div>' +
    '</section>';
  document.body.appendChild(modal);
  return modal;
}

function hallFishOpenAchievementDetail(row) {
  if (!row) return;
  var details = hallFishDecodeData(row.getAttribute("data-hall-fish-achievement-details")) || [];
  if (!Array.isArray(details)) details = [];
  var modal = hallFishEnsureAchievementDetailModal();
  var playerEl = document.getElementById("hallFishAchievementDetailPlayer");
  var titleEl = document.getElementById("hallFishAchievementDetailTitle");
  var listEl = document.getElementById("hallFishAchievementDetailList");
  var name = String(row.getAttribute("data-user-name") || "Игрок").trim();
  var title = String(row.getAttribute("data-hall-fish-achievement-title") || "Ачивка").trim();
  if (playerEl) playerEl.textContent = name;
  if (titleEl) titleEl.textContent = title;
  if (listEl) {
    listEl.innerHTML = details.length ? details.map(function (item, index) {
      var title = hallFishAchievementDetailTitleHtml(item && item.title || "Запись");
      return '<article class="hall-fish-achievement-detail__item">' +
        '<span class="hall-fish-achievement-detail__rank">' + hallFishEsc(index + 1) + '</span>' +
        '<span class="hall-fish-achievement-detail__text">' +
          '<strong>' + title + '</strong>' +
          (item && item.meta ? '<small>' + hallFishEsc(item.meta) + '</small>' : '') +
        '</span>' +
      '</article>';
    }).join("") : '<div class="hall-fish-modal__notice hall-fish-modal__notice--compact">Записей пока нет.</div>';
  }
  modal.hidden = false;
  modal.classList.add("hall-fish-achievement-detail--open");
}

function hallFishCloseAchievementDetail() {
  var modal = document.getElementById("hallFishAchievementDetailModal");
  if (!modal) return;
  modal.classList.remove("hall-fish-achievement-detail--open");
  modal.hidden = true;
}

function hallFishEnsureCalendarDetailModal() {
  var modal = document.getElementById("hallFishCalendarDetailModal");
  if (modal) return modal;
  modal = document.createElement("div");
  modal.className = "hall-fish-achievement-detail";
  modal.id = "hallFishCalendarDetailModal";
  modal.hidden = true;
  modal.innerHTML =
    '<div class="hall-fish-achievement-detail__backdrop" data-hall-fish-calendar-detail-close></div>' +
    '<section class="hall-fish-achievement-detail__panel" role="dialog" aria-modal="true" aria-labelledby="hallFishCalendarDetailTitle">' +
      '<button type="button" class="hall-fish-achievement-detail__close" data-hall-fish-calendar-detail-close aria-label="Закрыть">×</button>' +
      '<p class="hall-fish-achievement-detail__eyebrow">Клубный календарь</p>' +
      '<h3 class="hall-fish-achievement-detail__title" id="hallFishCalendarDetailTitle"></h3>' +
      '<div class="hall-fish-achievement-detail__list" id="hallFishCalendarDetailList"></div>' +
    '</section>';
  document.body.appendChild(modal);
  return modal;
}

function hallFishCalendarDateLabel(dateKey) {
  var parts = hallFishCalendarDateParts(dateKey);
  if (!parts) return "Дата";
  return (new Date(parts.year, parts.month - 1, parts.day)).toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function hallFishOpenCalendarDetail(dateKey, details) {
  if (!hallFishCalendarEnabled) return;
  var rows = Array.isArray(details) ? details : [];
  if (!rows.length && hallFishCanManageCalendarEvents()) {
    hallFishAddCalendarEvent(dateKey);
    return;
  }
  if (!rows.length) return;
  var modal = hallFishEnsureCalendarDetailModal();
  var titleEl = document.getElementById("hallFishCalendarDetailTitle");
  var listEl = document.getElementById("hallFishCalendarDetailList");
  if (titleEl) titleEl.textContent = hallFishCalendarDateLabel(dateKey);
  if (listEl) {
    listEl.innerHTML = rows.map(function (item, index) {
      var title = String(item && item.title || "Событие").trim();
      var meta = String(item && item.meta || "").trim();
      var note = String(item && item.note || "").trim();
      return '<article class="hall-fish-achievement-detail__item">' +
        '<span class="hall-fish-achievement-detail__rank">' + hallFishEsc(index + 1) + '</span>' +
        '<span class="hall-fish-achievement-detail__text">' +
          '<strong>' + hallFishEsc(title) + '</strong>' +
          (meta ? '<small>' + hallFishEsc(meta) + '</small>' : '') +
          (note ? '<small>' + hallFishEsc(note) + '</small>' : '') +
        '</span>' +
      '</article>';
    }).join("") + (hallFishCanManageCalendarEvents()
      ? '<button type="button" class="hall-fish-calendar-detail__add" data-hall-fish-calendar-add-date="' + hallFishEsc(dateKey) + '">Добавить событие</button>'
      : "");
  }
  modal.hidden = false;
  modal.classList.add("hall-fish-achievement-detail--open");
}

function hallFishCloseCalendarDetail() {
  var modal = document.getElementById("hallFishCalendarDetailModal");
  if (!modal) return;
  modal.classList.remove("hall-fish-achievement-detail--open");
  modal.hidden = true;
}

function hallFishRegistrationMap(rows) {
  var map = {};
  (Array.isArray(rows) ? rows : []).forEach(function (row) {
    var id = String((row && (row.accountId || row.dtId)) || "").trim();
    if (id) map[id] = row;
  });
  return map;
}

function hallFishTelegramLabel(row) {
  if (!row) return "";
  if (row.telegramUsername) return String(row.telegramUsername).replace(/^@?/, "@");
  if (Array.isArray(row.telegramIds) && row.telegramIds.length) return row.telegramIds[0];
  return "";
}

function hallFishRowsFromCrmData(data) {
  if (Array.isArray(data && data.levelRows)) {
    return data.levelRows
      .map(function (row) {
        var poker21Nick = String((row && (row.pokerPlusNickname || row.poker21Nickname || row.nickname)) || "").trim();
        return {
          accountId: String((row && row.accountId) || "").trim(),
          p21Id: String((row && (row.p21Id || row.pokerPlusUserId || row.poker21Id)) || "").trim(),
          name: String(poker21Nick || (row && row.name) || "").trim(),
          pokerPlusNickname: poker21Nick,
          telegram: String((row && row.telegram) || "").trim(),
          profileBirthDate: String((row && row.profileBirthDate) || "").trim(),
          profileCity: String((row && (row.profileCity || row.city)) || "").trim(),
          avatarUrl: String((row && (row.avatarUrl || row.avatar || row.photoUrl || row.photo_url)) || "").trim(),
          level: Number(row && row.level) || 0,
          levelXp: row && row.levelXp != null ? Number(row.levelXp) : null,
          levelXpTarget: row && row.levelXpTarget != null ? Number(row.levelXpTarget) : null,
          fee: Number(row && row.fee) || 0,
        };
      })
      .filter(function (row) { return row.level > 0; })
      .sort(function (a, b) {
        return b.level - a.level || b.fee - a.fee || String(a.name).localeCompare(String(b.name), "ru");
      });
  }
  var registrations = hallFishRegistrationMap(data && data.registeredAccounts);
  return (Array.isArray(data && data.pokerPlusAccounts) ? data.pokerPlusAccounts : [])
    .map(function (row) {
      var accountId = String((row && row.accountId) || "").trim();
      var reg = registrations[accountId] || null;
      var level = Number(row && row.level) || 0;
      var poker21Nick = String((row && (row.pokerPlusNickname || row.poker21Nickname || row.nickname)) || "").trim();
      return {
        accountId: accountId,
        p21Id: String((row && (row.p21Id || row.pokerPlusUserId || row.poker21Id)) || "").trim(),
        name: String(poker21Nick || (reg && reg.name) || accountId || "").trim(),
        pokerPlusNickname: poker21Nick,
        telegram: hallFishTelegramLabel(reg),
        profileBirthDate: String((row && row.profileBirthDate) || "").trim(),
        profileCity: String((row && (row.profileCity || row.city)) || "").trim(),
        avatarUrl: String((row && (row.avatarUrl || row.avatar || row.photoUrl || row.photo_url)) || "").trim(),
        level: level,
        levelXp: row && row.levelXp != null ? Number(row.levelXp) : null,
        levelXpTarget: row && row.levelXpTarget != null ? Number(row.levelXpTarget) : null,
        fee: Number(row && row.fee) || 0,
      };
    })
    .filter(function (row) { return row.level > 0; })
    .sort(function (a, b) {
      return b.level - a.level || b.fee - a.fee || String(a.name).localeCompare(String(b.name), "ru");
    });
}

function hallFishIdVariants(id) {
  var raw = String(id || "").trim();
  var out = [];
  function add(value) {
    var s = String(value || "").trim();
    if (!s) return;
    if (out.indexOf(s) === -1) out.push(s);
    var up = s.toUpperCase();
    if (out.indexOf(up) === -1) out.push(up);
  }
  add(raw);
  var noPrefix = raw.replace(/^(tg_|mail_)/i, "").replace(/^ID/i, "");
  add(noPrefix);
  if (/^\d+$/.test(noPrefix)) add("ID" + noPrefix);
  return out;
}

function hallFishReadLocalCurrentIds() {
  var ids = [];
  function add(value) {
    var s = String(value || "").trim();
    if (s && ids.indexOf(s) === -1) ids.push(s);
  }
  try { add(window.__pokerPlusUserId); } catch (eWinP21) {}
  try {
    var profileId = document.getElementById("profileUserId");
    add(profileId && profileId.textContent);
  } catch (eProfileId) {}
  try { add(sessionStorage.getItem("poker_dt_id")); } catch (eSessId) {}
  try { add(localStorage.getItem("poker_dt_id")); } catch (eLocalId) {}
  return ids;
}

function hallFishCurrentPoker21Linked() {
  try {
    if (window.__pokerHallFishPoker21Linked === true) return true;
    if (window.__pokerHeaderPoker21Linked === true) return true;
    if (String(window.__pokerPlusUserId || "").trim()) return true;
  } catch (eLinked) {}
  return false;
}

function hallFishSetSubtitle(subtitle) {
  if (!subtitle) return;
  var linked = hallFishCurrentPoker21Linked();
  subtitle.hidden = !!linked;
  subtitle.textContent = linked ? "" : HALL_FISH_LINK_HINT;
}

function hallFishLoadCurrentIds() {
  if (hallFishCurrentIdsCache) return Promise.resolve(hallFishCurrentIdsCache.slice());
  if (hallFishCurrentIdsPromise) return hallFishCurrentIdsPromise;
  var localIds = hallFishReadLocalCurrentIds();
  var base = hallFishGetApiBase();
  var hasCred = typeof pokerApiHasCredential === "function" && pokerApiHasCredential();
  if (!base || !hasCred || typeof pokerApiAuthQuery !== "function") {
    hallFishCurrentIdsCache = localIds;
    return Promise.resolve(localIds.slice());
  }
  var q = pokerApiAuthQuery("?");
  try {
    var cached = sessionStorage.getItem("poker_dt_id") || (typeof localStorage !== "undefined" && localStorage.getItem("poker_dt_id"));
    if (cached) q += "&dtIdHint=" + encodeURIComponent(cached);
  } catch (eHint) {}
  hallFishCurrentIdsPromise = hallFishFetch(base + "/api/users" + q, { cache: "no-store" })
    .then(function (r) { return r.json(); })
    .then(function (data) {
      var ids = localIds.slice();
      function add(value) {
        var s = String(value || "").trim();
        if (s && ids.indexOf(s) === -1) ids.push(s);
      }
      if (data && data.ok) {
        try {
          window.__pokerHallFishPoker21Linked = !!(data.pokerPlusVerified || data.p21Id || data.pokerPlusUserId);
        } catch (eLinkedFlag) {}
        add(data.p21Id);
        add(data.pokerPlusUserId);
        add(data.dtId);
        add(data.accountId);
      }
      hallFishCurrentIdsCache = ids;
      return ids.slice();
    })
    .catch(function () {
      hallFishCurrentIdsCache = localIds;
      return localIds.slice();
    })
    .finally(function () {
      hallFishCurrentIdsPromise = null;
    });
  return hallFishCurrentIdsPromise;
}

function hallFishFindMyRank(rows, currentIds) {
  var variants = {};
  (Array.isArray(currentIds) ? currentIds : []).forEach(function (id) {
    hallFishIdVariants(id).forEach(function (v) { variants[v] = true; });
  });
  if (!Object.keys(variants).length) return 0;
  for (var i = 0; i < rows.length; i += 1) {
    var rowVariants = hallFishIdVariants(rows[i] && rows[i].accountId);
    for (var j = 0; j < rowVariants.length; j += 1) {
      if (variants[rowVariants[j]]) return i + 1;
    }
  }
  return 0;
}

function hallFishFindMyLevelRow(rows, currentIds) {
  rows = Array.isArray(rows) ? rows : [];
  var variants = {};
  (Array.isArray(currentIds) ? currentIds : []).forEach(function (id) {
    hallFishIdVariants(id).forEach(function (v) { variants[v] = true; });
  });
  if (!Object.keys(variants).length) return null;
  for (var i = 0; i < rows.length; i += 1) {
    var rowVariants = hallFishIdVariants(rows[i] && rows[i].accountId);
    for (var j = 0; j < rowVariants.length; j += 1) {
      if (variants[rowVariants[j]]) return { row: rows[i], rank: i + 1 };
    }
  }
  return null;
}

function hallFishMyRankText(rows, currentIds) {
  rows = Array.isArray(rows) ? rows : [];
  var total = rows.length;
  if (!total) return "Ваш рейтинг —/—";
  var rank = hallFishFindMyRank(rows, currentIds);
  return "Ваш рейтинг " + (rank ? String(rank) : "—") + "/" + String(total);
}

function hallFishLevelPlayerImage(row, fallbackImage) {
  var nick = String((row && (row.pokerPlusNickname || row.name || row.nick)) || "").trim();
  if (nick && typeof window.pokerGetSummerRatingPlayerArt === "function") {
    try {
      var art = window.pokerGetSummerRatingPlayerArt(nick);
      if (art && art.src) return { src: art.src, kind: "art" };
    } catch (eHallFishArt) {}
  }
  var avatar = hallFishResolveAvatarSrc(row && (row.avatarUrl || row.avatar || row.photoUrl || row.photo_url));
  if (avatar) return { src: avatar, kind: "avatar" };
  if (fallbackImage) return fallbackImage;
  return {
    src: hallFishStableAvatarSrc(row && (row.accountId || row.p21Id || row.pokerPlusUserId || nick)),
    kind: "avatar",
  };
}

function hallFishLevelAgeText(value) {
  var parts = hallFishBirthDateParts(value);
  if (!parts) return "";
  var now = new Date();
  var age = now.getFullYear() - parts.year;
  var month = now.getMonth() + 1;
  var day = now.getDate();
  if (month < parts.month || (month === parts.month && day < parts.day)) age -= 1;
  if (!isFinite(age) || age < 0 || age > 130) return "";
  return String(age) + " " + hallFishAgeWord(age);
}

function hallFishLevelRowHtml(row, rank, extraClass) {
  var userId = String(row && row.accountId || "").trim();
  var p21Id = String(row && (row.p21Id || row.pokerPlusUserId || row.poker21Id) || "").trim();
  var name = row && (row.name || row.telegram) || "Игрок";
  var telegram = String(row && row.telegram || "").trim();
  var sub = [p21Id ? "ID Poker21: " + p21Id : "", telegram].filter(Boolean).join(" · ");
  var image = hallFishLevelPlayerImage(row);
  var city = String((row && (row.profileCity || row.city)) || "").trim();
  var meta = city;
  var levelDesign = !(extraClass && /sng|achievement/.test(extraClass));
  var podiumClass = levelDesign && rank >= 1 && rank <= 3 ? " hall-fish-level-row--podium hall-fish-level-row--place-" + rank : "";
  var sticky = !!(extraClass && extraClass.indexOf("--sticky") !== -1);
  if (sticky) sub = [p21Id ? "ID " + p21Id : "", city].filter(Boolean).join(" · ");
  var garageMedia = levelDesign && userId && typeof window.pokerGarageHallMediaHtml === "function"
    ? window.pokerGarageHallMediaHtml(userId) : "";
  var auth = typeof window !== "undefined" && window.__pokerTelegramAuth;
  if (levelDesign && userId && !window.pokerGarageHallMediaHtml && window.pokerEnsureScriptDomains &&
      auth && (auth.status === "verified" || auth.adminAccess)) {
    garageMedia = '<span class="hall-fish-level-row__media" data-roster-pending></span>';
  }
  var xp = row && row.levelXp;
  var xpTarget = row && row.levelXpTarget;
  var hasXp = levelDesign && xp != null && xpTarget != null && isFinite(xp) && isFinite(xpTarget) && xp >= 0 && xpTarget > 0;
  var xpHtml = hasXp ? '<span class="hall-fish-level-row__xp-track" role="meter" aria-label="Опыт до следующего уровня" aria-valuemin="0" aria-valuemax="' + xpTarget + '" aria-valuenow="' + Math.min(xp, xpTarget) + '"><span style="width:' + Math.min(100, 100 * xp / xpTarget) + '%"></span></span><span class="hall-fish-level-row__xp-label">' + Math.floor(xp).toLocaleString("ru-RU") + ' / ' + Math.floor(xpTarget).toLocaleString("ru-RU") + '</span>' : '';
  return '<button type="button" class="hall-fish-level-row hall-fish-level-row--player' + (extraClass ? " " + hallFishEsc(extraClass) : "") + (levelDesign ? " hall-fish-level-row--premium" : "") + podiumClass + '" data-user-id="' + hallFishEsc(userId) + '" data-user-name="' + hallFishEsc(name) + '" data-user-level="' + hallFishEsc(row && row.level) + '" aria-label="Открыть профиль ' + hallFishEsc(name) + '">' +
    '<span class="hall-fish-level-row__rank" data-digits="' + String(rank).length + '">' + (podiumClass ? '<span class="hall-fish-level-row__crown" aria-hidden="true">♛</span>' : '') + hallFishEsc(rank) + '</span>' +
    (garageMedia || '<span class="hall-fish-level-row__media hall-fish-level-row__media--' + hallFishEsc(image.kind) + '"><img src="' + hallFishEsc(image.src) + '" alt="" loading="lazy" decoding="async"></span>' ) +
    '<span class="hall-fish-level-row__main"><span class="hall-fish-level-row__headline">' + (sticky ? '<span class="hall-fish-level-row__you">Вы</span>' : '') + '<span class="hall-fish-level-row__name">' + hallFishEsc(row && row.name || "—") + '</span>' +
    (rank === 1 && levelDesign && !sticky ? '<span class="hall-fish-level-row__leader">♛ Лидер клуба</span>' : '') + '</span>' +
    (levelDesign ? '<span class="hall-level-honors" data-level-honors-id="'+hallFishEsc(userId)+'" data-level-honors-nick="'+hallFishEsc(row && (row.pokerPlusNickname || row.nick || row.name) || '')+'" hidden></span>' : '') +
    (sub ? '<span class="hall-fish-level-row__tg">' + hallFishEsc(sub) + '</span>' : '') +
    (meta ? '<span class="hall-fish-level-row__meta">' + hallFishEsc(meta) + '</span>' : '') + '</span>' +
    '<span class="hall-fish-level-row__score"><span class="hall-fish-level-row__level">' + hallFishEsc(row && row.level) + ' <small>ур.</small></span>' + xpHtml + '</span>' +
  '</button>';
}

function hallFishSearchLatinToCyrillic(value) {
  var text = String(value || "").toLowerCase();
  [
    ["shch", "щ"], ["yo", "ё"], ["zh", "ж"], ["kh", "х"], ["ts", "ц"],
    ["ch", "ч"], ["sh", "ш"], ["yu", "ю"], ["ya", "я"], ["ye", "е"],
    ["oo", "у"],
  ].forEach(function (pair) {
    text = text.split(pair[0]).join(pair[1]);
  });
  var map = {
    a: "а", b: "б", c: "к", d: "д", e: "е", f: "ф", g: "г", h: "х",
    i: "и", j: "дж", k: "к", l: "л", m: "м", n: "н", o: "о", p: "п",
    q: "к", r: "р", s: "с", t: "т", u: "у", v: "в", w: "в", x: "кс",
    y: "й", z: "з",
  };
  return text.replace(/[a-z]/g, function (letter) { return map[letter] || letter; });
}

function hallFishSearchCyrillicToLatin(value) {
  var map = {
    а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ё: "yo", ж: "zh",
    з: "z", и: "i", й: "y", к: "k", л: "l", м: "m", н: "n", о: "o",
    п: "p", р: "r", с: "s", т: "t", у: "u", ф: "f", х: "kh", ц: "ts",
    ч: "ch", ш: "sh", щ: "shch", ъ: "", ы: "y", ь: "", э: "e", ю: "yu",
    я: "ya",
  };
  return String(value || "").toLowerCase().replace(/[а-яё]/g, function (letter) {
    return map[letter] != null ? map[letter] : letter;
  });
}

function hallFishSearchPhoneticKey(value) {
  var text = hallFishSearchCyrillicToLatin(value)
    .replace(/[^a-z0-9]+/g, "")
    .replace(/0/g, "o");
  text = text
    .replace(/i([bcdfghjklmnpqrstvwxyz])e/g, "ai$1")
    .replace(/a([bcdfghjklmnpqrstvwxyz])e/g, "ei$1");
  [
    ["shch", "sch"], ["ph", "f"], ["wh", "w"], ["kh", "h"], ["ck", "k"],
    ["qu", "kv"], ["oo", "u"], ["ee", "i"], ["oe", "e"], ["x", "ks"],
    ["q", "k"], ["c", "k"], ["w", "v"], ["y", "i"],
  ].forEach(function (pair) {
    text = text.split(pair[0]).join(pair[1]);
  });
  return text;
}

function hallFishLevelSearchText(row) {
  var parts = [
    row && row.name,
    row && row.pokerPlusNickname,
    row && row.nick,
    row && row.telegram,
    row && row.p21Id,
    row && row.pokerPlusUserId,
    row && row.poker21Id,
    row && row.accountId,
    row && row.profileCity,
    row && row.city,
  ].map(function (value) {
    return String(value || "").toLowerCase().replace(/^@+/, "").replace(/\s+/g, "");
  }).filter(Boolean);
  parts.slice().forEach(function (part) {
    parts.push(hallFishSearchLatinToCyrillic(part));
    parts.push(hallFishSearchCyrillicToLatin(part));
    parts.push(hallFishSearchPhoneticKey(part));
  });
  var base = parts.join(" ");
  [
    ["porquinho", "поркиньо", "поркиньё", "поркинио"],
    ["shtukatur", "штукатур"],
    ["hakas", "хакас"],
    ["aza32", "aza", "аза32", "аза"],
    ["misterfox", "mrfox", "мистерfox", "мистерфокс", "фокс"],
  ].forEach(function (aliases) {
    if (aliases.some(function (alias) { return base.indexOf(alias) >= 0; })) {
      parts = parts.concat(aliases);
    }
  });
  return parts.join(" ");
}

function hallFishFilterLevelRows(rows, query) {
  var needle = String(query || "").toLowerCase().replace(/^@+/, "").replace(/\s+/g, "");
  if (!needle) return Array.isArray(rows) ? rows : [];
  var needles = [
    needle,
    hallFishSearchLatinToCyrillic(needle),
    hallFishSearchCyrillicToLatin(needle),
    hallFishSearchPhoneticKey(needle),
  ].filter(function (value, index, list) {
    return value && list.indexOf(value) === index;
  });
  return (Array.isArray(rows) ? rows : []).filter(function (row) {
    var searchText = hallFishLevelSearchText(row);
    return needles.some(function (variant) {
      return searchText.indexOf(variant) >= 0;
    });
  });
}

function hallFishLevelBatchHtml(rows, currentIds, start, end) {
  var mine = hallFishFindMyLevelRow(rows, currentIds);
  var sourceRows = hallFishRatingRowsCache || rows;
  return rows.slice(start, end).map(function (row, idx) {
    var sourceRank = sourceRows.indexOf(row) + 1;
    var rank = sourceRank > 0 ? sourceRank : start + idx + 1;
    return hallFishLevelRowHtml(row, rank, mine && mine.row === row ? "hall-fish-level-row--mine" : "");
  }).join("");
}

function hallFishLevelMoreHtml(total) {
  var remaining = total - hallFishLevelVisibleCount;
  return remaining > 0 ? '<button type="button" class="hall-fish-birthday-next__more hall-fish-level-more" data-hall-fish-level-more>Ещё ' + Math.min(hallFishLevelBatchSize, remaining) + ' · показано ' + Math.min(total, hallFishLevelVisibleCount) + ' из ' + total + '</button>' : '';
}

function hallFishRenderLevelResults(rows, currentIds, query) {
  if (!rows.length) {
    return '<div class="hall-fish-modal__notice">' +
      (String(query || "").trim() ? "Похожих игроков не найдено." : "Пока нет игроков с уровнем.") +
    '</div>';
  }
  var mine = hallFishFindMyLevelRow(rows, currentIds);
  return '<div class="hall-fish-level-list">' + hallFishLevelBatchHtml(rows, currentIds, 0, hallFishLevelVisibleCount) + '</div>' +
    hallFishLevelMoreHtml(rows.length) +
    (!String(query || "").trim() && mine ? '<div class="hall-fish-level-sticky-mine" aria-label="Ваша строка рейтинга">' +
      hallFishLevelRowHtml(mine.row, mine.rank, "hall-fish-level-row--mine hall-fish-level-row--sticky") +
    '</div>' : '');
}

function hallFishRenderRows(rows, currentIds) {
  var filteredRows = hallFishFilterLevelRows(rows, hallFishLevelSearchQuery);
  return '<div class="hall-fish-level-search">' +
      '<label class="hall-fish-level-search__field">' +
        '<span aria-hidden="true">⌕</span>' +
        '<input type="search" data-hall-fish-level-search value="' + hallFishEsc(hallFishLevelSearchQuery) + '" placeholder="Поиск по нику или ID" autocomplete="off" autocapitalize="none" spellcheck="false" aria-label="Поиск игрока по нику или ID">' +
      '</label>' +
      '<small class="hall-fish-level-search__count" data-hall-fish-level-search-count>' +
        (hallFishLevelSearchQuery ? "Найдено: " + hallFishEsc(filteredRows.length) : "Игроков: " + hallFishEsc(rows.length)) +
      '</small>' +
    '</div>' +
    '<div data-hall-fish-level-results>' + hallFishRenderLevelResults(filteredRows, currentIds, hallFishLevelSearchQuery) + '</div>';
}

var HALL_FISH_SNG_GROUPS = [
  {
    title: "2-й одиночный СНГ-баттл",
    subtitle: "26 августа 2026 · Гранд-финал: FrankL — FishKopcheny, 3:2",
    finalists: [
      { name: "FrankL", accountId: "ID627084", aliases: ["frankl"], winner: true },
      { name: "FishKopcheny", accountId: "ID709362", aliases: ["fishkopcheny"], finalist: true },
      { name: "GUCCI💱", accountId: "ID604155", aliases: ["gucci💱"], finalist: true },
    ],
  },
  {
    title: "1-й командный СНГ-баттл",
    subtitle: "Финалисты командного турнира",
    finalists: [
      { name: "Hakas", aliases: ["hakas", "хакас"], winner: true },
      { name: "Aza32", aliases: ["aza32", "aza", "аза32", "аза"], winner: true },
      { name: "Porquinho", aliases: ["porquinho", "поркиньо", "поркиньё"], finalist: true },
      { name: "Штукатур", aliases: ["штукатур", "shtukatur"], finalist: true },
    ],
  },
  {
    title: "1-й одиночный СНГ-баттл",
    subtitle: "Финалисты одиночного турнира",
    finalists: [
      { name: "Рыбнадзор", aliases: ["рыбнадзор", "мужначас", "muzhnachas"], winner: true },
      { name: "Фокс", aliases: ["фокс", "misterfox", "mrfox"], finalist: true },
    ],
  },
];

function hallFishFindSngFinalistRow(rows, finalist) {
  return (Array.isArray(rows) ? rows : []).find(function (row) {
    if (finalist.accountId && row.accountId) {
      return String(row.accountId).toUpperCase() === finalist.accountId;
    }
    var text = hallFishLevelSearchText(row);
    return finalist.aliases.some(function (alias) {
      var key = String(alias || "").toLowerCase();
      return text.split(/\s+/).indexOf(key) >= 0;
    });
  }) || null;
}

function hallFishRenderSngFinalists(rows) {
  var groups = HALL_FISH_SNG_GROUPS.map(function (group) {
    var cards = group.finalists.map(function (finalist, index) {
      var winnerBadge = finalist.winner
        ? '<span class="hall-fish-sng-finalists__winner">★ Победитель</span>'
        : (finalist.finalist ? '<span class="hall-fish-sng-finalists__winner hall-fish-sng-finalists__winner--finalist">Финалист</span>' : "");
      var row = hallFishFindSngFinalistRow(rows, finalist);
      if (row) {
        var card = hallFishLevelRowHtml(row, index + 1, "hall-fish-level-row--sng-finalist" + (finalist.winner ? " hall-fish-level-row--sng-winner" : ""));
        return winnerBadge
          ? card.replace('<span class="hall-fish-level-row__main">', '<span class="hall-fish-level-row__main">' + winnerBadge)
          : card;
      }
      return '<div class="hall-fish-level-row hall-fish-level-row--sng-finalist hall-fish-level-row--sng-missing' + (finalist.winner ? " hall-fish-level-row--sng-winner" : "") + '">' +
        '<span class="hall-fish-level-row__rank">' + hallFishEsc(index + 1) + '</span>' +
        '<span class="hall-fish-level-row__main">' + winnerBadge + '<span class="hall-fish-level-row__name">' + hallFishEsc(finalist.name) + '</span>' +
        '<span class="hall-fish-level-row__tg">Финалист СНГ-батла</span></span>' +
      '</div>';
    });
    return '<section class="hall-fish-sng-finalists__group">' +
      '<header class="hall-fish-sng-finalists__group-head"><h4>' + hallFishEsc(group.title) + '</h4><span>' + hallFishEsc(group.subtitle) + '</span></header>' +
      '<div class="hall-fish-level-list hall-fish-sng-finalists__list">' + cards.join("") + '</div>' +
    '</section>';
  });
  return '<section class="hall-fish-sng-finalists">' +
    '<header class="hall-fish-sng-finalists__head"><small>Лига чемпионов Два туза</small><h3>Финалисты СНГ-батла</h3><p>Нажмите на игрока, чтобы открыть его профиль.</p></header>' +
    groups.join("") +
  '</section>';
}

function hallFishRenderLevelSkeleton() {
  var rows = [];
  for (var i = 1; i <= 6; i += 1) {
    rows.push(
      '<div class="hall-fish-level-row hall-fish-level-row--skeleton" aria-hidden="true">' +
        '<span class="hall-fish-level-row__rank">' + i + '</span>' +
        '<span><span class="hall-fish-skeleton-line hall-fish-skeleton-line--name"></span>' +
        '<span class="hall-fish-skeleton-line hall-fish-skeleton-line--sub"></span></span>' +
        '<span class="hall-fish-skeleton-line hall-fish-skeleton-line--value"></span>' +
      '</div>'
    );
  }
  return '<div class="hall-fish-level-list hall-fish-level-list--skeleton" role="status" aria-live="polite" aria-label="Загрузка рейтинга">' + rows.join("") + '</div>';
}

function hallFishRenderAchievementSkeleton() {
  return '<div class="hall-fish-achievement-shell hall-fish-achievement-shell--skeleton" role="status" aria-live="polite" aria-label="Загрузка топов по ачивкам">' +
    '<div class="hall-fish-achievement-subtabs hall-fish-achievement-subtabs--skeleton">' +
      '<span class="hall-fish-skeleton-pill"></span><span class="hall-fish-skeleton-pill"></span><span class="hall-fish-skeleton-pill"></span>' +
    '</div>' +
    hallFishRenderLevelSkeleton() +
  '</div>';
}

function hallFishRenderBirthdaysSkeleton() {
  var cells = [];
  for (var i = 0; i < 35; i += 1) cells.push('<span class="hall-fish-birthday-calendar__cell hall-fish-birthday-calendar__cell--skeleton"></span>');
  return '<div class="hall-fish-birthdays hall-fish-birthdays--skeleton" role="status" aria-live="polite" aria-label="Загрузка дней рождения">' +
    '<div class="hall-fish-birthday-calendar">' +
      '<div class="hall-fish-skeleton-line hall-fish-skeleton-line--calendar-title"></div>' +
      '<div class="hall-fish-birthday-calendar__grid">' + cells.join("") + '</div>' +
    '</div>' +
  '</div>';
}

function hallFishNormalizeNick(nick) {
  if (typeof normalizeWinterNick === "function") return normalizeWinterNick(nick);
  return String(nick || "").trim().replace(/^@+/, "").replace(/\s+/g, " ").toLowerCase();
}

function hallFishFormatNumber(value) {
  var n = Number(value) || 0;
  return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

function hallFishFormatRub(value) {
  if (typeof formatRewardRound === "function") return formatRewardRound(value) + " ₽";
  return hallFishFormatNumber(value) + " ₽";
}

function hallFishLevelRowsByNick(rows) {
  var map = {};
  (Array.isArray(rows) ? rows : []).forEach(function (row) {
    var names = [row && row.name, row && row.pokerPlusNickname, row && row.telegram];
    names.forEach(function (name) {
      var key = hallFishNormalizeNick(String(name || "").replace(/^@+/, ""));
      if (key && !map[key]) map[key] = row;
    });
  });
  return map;
}

function hallFishPlayerMetaByNick(nick, map) {
  var key = hallFishNormalizeNick(nick);
  var row = key && map ? map[key] : null;
  if (!row) return { nick: nick || "Игрок", accountId: "", telegram: "", profileBirthDate: "", profileCity: "", avatarUrl: "", level: 0 };
  return {
    nick: row.name || row.pokerPlusNickname || nick || "Игрок",
    accountId: String(row.accountId || "").trim(),
    telegram: String(row.telegram || "").trim(),
    profileBirthDate: String((row && row.profileBirthDate) || "").trim(),
    profileCity: String((row && (row.profileCity || row.city)) || "").trim(),
    avatarUrl: String((row && (row.avatarUrl || row.avatar || row.photoUrl || row.photo_url)) || "").trim(),
    level: Number(row && row.level) || 0,
  };
}

function hallFishRowsWithRank(rows, limit) {
  var ranked = (Array.isArray(rows) ? rows : [])
    .filter(function (row) { return row && (Number(row.value) || 0) > 0; })
    .sort(function (a, b) {
      return (Number(b.value) || 0) - (Number(a.value) || 0) ||
        (Number(b.tie) || 0) - (Number(a.tie) || 0) ||
        String(a.nick || "").localeCompare(String(b.nick || ""), "ru");
    });
  if (limit !== 0) ranked = ranked.slice(0, Number(limit) > 0 ? Number(limit) : 10);
  return ranked.map(function (row, index) {
      return Object.assign({}, row, { rank: index + 1 });
    });
}

function hallFishAchievementMonthKey(value) {
  var text=String(value||'').trim(),m=text.match(/^(\d{2})\.(\d{4})$/);
  if(m)return m[1]+'.'+m[2];
  m=text.match(/^(\d{4})-(\d{2})(?:-|$)/);if(m)return m[2]+'.'+m[1];
  m=text.match(/^\d{2}\.(\d{2})\.(\d{4})$/);return m?m[1]+'.'+m[2]:'';
}

function hallFishAggregateTournamentAchievements(levelRows) {
  var allRows = typeof pokerRatingAchievementAllTournamentRows === "function" ? pokerRatingAchievementAllTournamentRows() : [];
  var byNick = {};
  var byMonth = {};
  var byDay = {};
  var indexedDayHeroes = window.POKER_CLUB_NEWS_DATA && window.POKER_CLUB_NEWS_DATA.dayHeroes;
  var metaByNick = hallFishLevelRowsByNick(levelRows);
  function entry(nick) {
    var key = hallFishNormalizeNick(nick);
    if (!key) return null;
    if (!byNick[key]) {
      var meta = hallFishPlayerMetaByNick(nick, metaByNick);
      byNick[key] = {
        key: key,
        nick: meta.nick || nick || "Игрок",
        accountId: meta.accountId,
        telegram: meta.telegram,
        profileBirthDate: meta.profileBirthDate,
        profileCity: meta.profileCity,
        avatarUrl: meta.avatarUrl,
        level: meta.level,
        topWin: 0,
        topWinRows: [],
        big50: 0,
        big50Best: 0,
        big100: 0,
        big100Best: 0,
        firstPlaces: 0,
        dayHero: 0,
        dayHeroReward: 0,
        monthChampion: 0,
        monthChampionBest: 0,
        viceChampion: 0,
        viceChampionBest: 0,
        big50Rows: [],
        big100Rows: [],
        firstPlaceRows: [],
        dayHeroRows: [],
        monthChampionRows: [],
        viceChampionRows: [],
      };
    }
    return byNick[key];
  }
  (Array.isArray(allRows) ? allRows : []).forEach(function (row) {
    var nick = row && row.nick;
    var item = entry(nick);
    if (!item) return;
    var reward = Number(row && row.reward) || 0;
    if(reward>0){item.topWin=Math.max(item.topWin,reward);item.topWinRows.push(row);}
    if (reward >= 100000) {
      item.big100 += 1;
      if (reward > item.big100Best) item.big100Best = reward;
      item.big100Rows.push(row);
    } else if (reward >= 50000) {
      item.big50 += 1;
      if (reward > item.big50Best) item.big50Best = reward;
      item.big50Rows.push(row);
    }
    if (Number(row && row.place) === 1) {
      item.firstPlaces += 1;
      item.firstPlaceRows.push(row);
    }
    if (!indexedDayHeroes && reward > 0 && hallFishDateStamp(row && row.date) >= 20260101) {
      var dayKey = String((row && row.date) || "").trim();
      if (!byDay[dayKey]) byDay[dayKey] = {};
      var currentDayWin = byDay[dayKey][item.key];
      if (!currentDayWin || reward > currentDayWin.reward) {
        byDay[dayKey][item.key] = { key: item.key, nick: item.nick, reward: reward, tournament: row && row.tournamentLabel || "" };
      }
    }
    var parts = String((row && row.date) || "").split(".");
    if (parts.length === 3) {
      var monthKey = parts[1] + "." + parts[2];
      if (!byMonth[monthKey]) byMonth[monthKey] = {};
      if (!byMonth[monthKey][item.key]) byMonth[monthKey][item.key] = { key: item.key, reward: 0 };
      byMonth[monthKey][item.key].reward += reward;
    }
  });
  if (indexedDayHeroes && typeof indexedDayHeroes === "object") {
    Object.keys(indexedDayHeroes).forEach(function (dayKey) {
      var hero = indexedDayHeroes[dayKey];
      if (hallFishDateStamp(dayKey) < 20260101 || !hero || !(Number(hero.reward) > 0)) return;
      var item = entry(hero.nick);
      if (!item) return;
      byDay[dayKey] = {};
      byDay[dayKey][item.key] = { key: item.key, nick: item.nick, reward: Number(hero.reward) || 0, tournament: hero.tournament || "" };
    });
  }
  Object.keys(byDay).forEach(function (dayKey) {
    var hero = Object.keys(byDay[dayKey]).map(function (key) { return byDay[dayKey][key]; })
      .sort(function (a, b) {
        return (Number(b.reward) || 0) - (Number(a.reward) || 0) ||
          String(a.nick || "").localeCompare(String(b.nick || ""), "ru");
      })[0];
    var item = hero && byNick[hero.key];
    if (!item) return;
    item.dayHero += 1;
    item.dayHeroReward += Number(hero.reward) || 0;
    item.dayHeroRows.push({ date: dayKey, reward: Number(hero.reward) || 0, tournament: hero.tournament || "" });
  });
  Object.keys(byMonth).forEach(function (monthKey) {
    var monthRows = Object.keys(byMonth[monthKey]).map(function (key) { return byMonth[monthKey][key]; })
      .filter(function (row) { return (Number(row.reward) || 0) > 0; })
      .sort(function (a, b) {
        return (Number(b.reward) || 0) - (Number(a.reward) || 0) ||
          String(a.key || "").localeCompare(String(b.key || ""), "ru");
      });
    if (!monthRows.length) return;
    monthRows.slice(0, 2).forEach(function (row, index) {
      var item = byNick[row.key];
      if (!item) return;
      if (index === 0) {
        item.monthChampion += 1;
        if ((Number(row.reward) || 0) > item.monthChampionBest) item.monthChampionBest = Number(row.reward) || 0;
        item.monthChampionRows.push({
          monthKey: monthKey,
          place: 1,
          reward: Number(row.reward) || 0,
        });
      } else if (index === 1) {
        item.viceChampion += 1;
        if ((Number(row.reward) || 0) > item.viceChampionBest) item.viceChampionBest = Number(row.reward) || 0;
        item.viceChampionRows.push({
          monthKey: monthKey,
          place: 2,
          reward: Number(row.reward) || 0,
        });
      }
    });
  });
  var list = Object.keys(byNick).map(function (key) { return byNick[key]; });
  function tournamentDetails(rows) {
    return (Array.isArray(rows) ? rows : []).slice().sort(function (a, b) {
      return hallFishDateStamp(b && b.date) - hallFishDateStamp(a && a.date) ||
        (Number(b && b.reward) || 0) - (Number(a && a.reward) || 0);
    }).map(function (row) {
      var amount = hallFishFormatRub(row && row.reward);
      var parts = [amount, row && row.date].filter(Boolean).join(" · ");
      var place = row && row.place ? String(row.place) + " место" : "";
      var tournament = String(row && row.tournamentLabel || "").trim();
      return {
        _monthKey:hallFishAchievementMonthKey(row && row.date),_reward:Number(row && row.reward)||0,
        title: parts || "Турнир",
        meta: [place, tournament].filter(Boolean).join(" · "),
      };
    });
  }
  function monthChampionDetails(rows) {
    return (Array.isArray(rows) ? rows : []).slice().sort(function (a, b) {
      var am = String(a && a.monthKey || "").split(".");
      var bm = String(b && b.monthKey || "").split(".");
      return ((parseInt(bm[1], 10) || 0) * 12 + (parseInt(bm[0], 10) || 0)) -
        ((parseInt(am[1], 10) || 0) * 12 + (parseInt(am[0], 10) || 0));
    }).map(function (row) {
      var month = typeof pokerRatingAchievementMonthLabel === "function"
        ? pokerRatingAchievementMonthLabel(row && row.monthKey)
        : String(row && row.monthKey || "");
      return {
        _monthKey:hallFishAchievementMonthKey(row && row.monthKey),_reward:Number(row && row.reward)||0,
        title: month ? "Месяц: " + month : "Месяц",
        meta: (row && row.place ? String(row.place) + " место" : "топ-3") + " · " + hallFishFormatRub(row && row.reward),
      };
    });
  }
  function dayHeroDetails(rows) {
    return (Array.isArray(rows) ? rows : []).slice().sort(function (a, b) {
      return hallFishDateStamp(b && b.date) - hallFishDateStamp(a && a.date);
    }).map(function (row) {
      return {
        _monthKey:hallFishAchievementMonthKey(row && row.date),_reward:Number(row && row.reward)||0,
        title: String((row && row.date) || "День"),
        meta: ["Лучший занос дня · " + hallFishFormatRub(row && row.reward), row && row.tournament].filter(Boolean).join(" · "),
      };
    });
  }
  var prizeRows = list.map(function(row) {
    return Object.assign({}, row, { detailRows: tournamentDetails(row.topWinRows) });
  });
  return {
    topWin: hallFishRowsWithRank(prizeRows.map(function(row) {
      return Object.assign({}, row, {value:row.topWin,tie:0,valueText:hallFishFormatRub(row.topWin),extraText:"Самый крупный разовый выигрыш"});
    }), 0),
    big50: hallFishRowsWithRank(list.map(function (row) {
      return Object.assign({}, row, { value: row.big50, tie: row.big50Best, valueText: row.big50 + " зан.", extraText: row.big50Best ? "лучший выигрыш " + hallFishFormatRub(row.big50Best) : "", detailRows: tournamentDetails(row.big50Rows) });
    }), 0),
    big100: hallFishRowsWithRank(list.map(function (row) {
      return Object.assign({}, row, { value: row.big100, tie: row.big100Best, valueText: row.big100 + " зан.", extraText: row.big100Best ? "лучший выигрыш " + hallFishFormatRub(row.big100Best) : "", detailRows: tournamentDetails(row.big100Rows) });
    }), 0),
    king: hallFishRowsWithRank(list.map(function (row) {
      return Object.assign({}, row, { value: row.firstPlaces, tie: row.firstPlaceRows.reduce(function(best, win){ return Math.max(best, Number(win.reward) || 0); }, 0), valueText: row.firstPlaces + " побед", extraText: "Первые места в турнирах", detailRows: tournamentDetails(row.firstPlaceRows) });
    }), 0),
    dayHero: hallFishRowsWithRank(list.map(function (row) {
      return Object.assign({}, row, { value: row.dayHero, tie: row.dayHeroReward, valueText: row.dayHero + " раз", extraText: "с 1 января 2026", detailRows: dayHeroDetails(row.dayHeroRows) });
    }), 0),
    dayHeroMonths: ["01.2026", "02.2026", "03.2026", "04.2026", "05.2026", "06.2026", "07.2026", "08.2026", "09.2026", "10.2026", "11.2026", "12.2026"].reduce(function (months, monthKey) {
      var monthRows = list.map(function (row) {
        var rows = row.dayHeroRows.filter(function (item) { return String(item && item.date || "").slice(3) === monthKey; });
        var total = rows.reduce(function (sum, item) { return sum + (Number(item && item.reward) || 0); }, 0);
        return Object.assign({}, row, { value: rows.length, tie: total, valueText: rows.length + " раз", extraText: hallFishFormatRub(total), detailRows: dayHeroDetails(rows) });
      });
      var ranked = hallFishRowsWithRank(monthRows, 0);
      if (ranked.length) months[monthKey] = ranked;
      return months;
    }, {}),
    monthChampion: hallFishRowsWithRank(prizeRows.map(function (row) {
      var total = row.detailRows.reduce(function(sum, result) { return sum + result._reward; }, 0);
      return Object.assign({}, row, { value: total, tie: 0, valueText: hallFishFormatRub(total), extraText: "Призовые за всё время" });
    }), 0),
    viceChampion: hallFishRowsWithRank(list.map(function (row) {
      return Object.assign({}, row, { value: row.viceChampion, tie: row.viceChampionBest, valueText: row.viceChampion + " раз", extraText: "топ-2 месяца по заносам", detailRows: monthChampionDetails(row.viceChampionRows) });
    }), 0),
  };
}

function hallFishAggregateClubChoiceRows(rows, levelRows) {
  var map = {};
  var metaByNick = hallFishLevelRowsByNick(levelRows);
  (Array.isArray(rows) ? rows : []).forEach(function (month) {
    var monthKey = String(month && (month.month || month.monthKey || month.period || month.key) || "").trim();
    var monthLabel = hallFishCalendarMonthLabel(monthKey);
    (Array.isArray(month && month.winners) ? month.winners : []).forEach(function (winner) {
      var nick = String((winner && winner.nick) || "").trim();
      var key = hallFishNormalizeNick(nick);
      if (!key) return;
      if (!map[key]) {
        var meta = hallFishPlayerMetaByNick(nick, metaByNick);
        map[key] = {
          nick: meta.nick || nick,
          accountId: String((winner && winner.accountId) || meta.accountId || "").trim(),
          telegram: meta.telegram,
          profileBirthDate: meta.profileBirthDate,
          profileCity: meta.profileCity,
          avatarUrl: meta.avatarUrl,
          level: meta.level,
          value: 0,
          tie: 0,
          months: [],
          descriptions: [],
          detailRows: [],
        };
      }
      map[key].value += 1;
      map[key].tie += Number(winner && winner.votes) || 0;
      if (monthLabel && map[key].months.indexOf(monthLabel) === -1) map[key].months.push(monthLabel);
      var description = hallFishClubChoiceDescription(nick, monthKey, winner && winner.description);
      if (description && map[key].descriptions.indexOf(description) === -1) map[key].descriptions.push(description);
      map[key].detailRows.push({
        _monthKey:hallFishAchievementMonthKey(monthKey),_votes:Number(winner && winner.votes)||0,_description:description,
        title: monthLabel ? monthLabel.charAt(0).toUpperCase() + monthLabel.slice(1) : "Народный герой",
        meta: [
          "Топ" + (parseInt(winner && winner.place, 10) || 1),
          winner && winner.votes != null ? String(parseInt(winner.votes, 10) || 0) + " голосов" : "",
          description,
        ].filter(Boolean).join(" · "),
      });
    });
  });
  return hallFishRowsWithRank(Object.keys(map).map(function (key) {
    var row = map[key];
    var monthText = row.months && row.months.length ? row.months.join(", ") : "";
    return Object.assign({}, row, {
      valueText: row.value + " раз",
      extraText: monthText || (row.tie ? row.tie + " голосов" : "Народный герой"),
      description: row.descriptions && row.descriptions.length ? row.descriptions.join("\n") : "",
      detailRows: row.detailRows,
    });
  }), 0);
}

function hallFishAggregateSngChampionRows(rows, levelRows) {
  var map = {};
  var metaByNick = hallFishLevelRowsByNick(levelRows);
  (Array.isArray(rows) ? rows : []).forEach(function (tournament) {
    var teamWinners = Array.isArray(tournament && tournament.winnerMembers) ? tournament.winnerMembers.filter(Boolean) : [];
    var singleWinners = (Array.isArray(tournament && tournament.winners) ? tournament.winners : []).filter(function (row) {
      return Number(row && row.place) === 1;
    });
    var champions = teamWinners.length ? teamWinners : singleWinners;
    champions.forEach(function (winner) {
      var nick = String((winner && (winner.pokerPlusNickname || winner.nick || winner.displayName)) || "").trim();
      var accountId = String((winner && winner.accountId) || "").trim();
      var key = accountId ? "account:" + accountId : "nick:" + hallFishNormalizeNick(nick);
      if (!key || key === "nick:") return;
      if (!map[key]) {
        var meta = hallFishPlayerMetaByNick(nick, metaByNick);
        map[key] = {
          nick: meta.nick || nick || "Игрок",
          accountId: accountId || meta.accountId,
          telegram: meta.telegram || (winner.telegramUsername ? "@" + String(winner.telegramUsername).replace(/^@+/, "") : ""),
          profileBirthDate: meta.profileBirthDate,
          profileCity: meta.profileCity,
          avatarUrl: meta.avatarUrl,
          level: meta.level,
          value: 0,
          tie: 0,
          detailRows: [],
        };
      }
      map[key].value += 1;
      var completedAt = String((tournament && tournament.completedAt) || "").trim();
      var completedDate = completedAt ? new Date(completedAt) : null;
      var dateLabel = completedDate && !isNaN(completedDate.getTime())
        ? completedDate.toLocaleDateString("ru-RU", {timeZone:"Europe/Moscow"})
        : "";
      map[key].detailRows.push({
        _monthKey:hallFishAchievementMonthKey(dateLabel),
        title: String((tournament && tournament.title) || "СНГ-баттл"),
        meta: [dateLabel, tournament && tournament.season].filter(Boolean).join(" · "),
      });
    });
  });
  return hallFishRowsWithRank(Object.keys(map).map(function (key) {
    var row = map[key];
    return Object.assign({}, row, {
      valueText: row.value + (row.value === 1 ? " победа" : row.value < 5 ? " победы" : " побед"),
      extraText: "Победитель СНГ-баттла",
    });
  }), 0);
}

function hallFishReferralsRows(data) {
  return hallFishRowsWithRank((Array.isArray(data && data.ranking) ? data.ranking : []).map(function (row) {
    var nick = String((row && (row.name || row.telegramLogin || row.accountId)) || "Игрок").trim();
    var login = String((row && row.telegramLogin) || "").trim();
    return {
      nick: nick,
      accountId: String((row && row.accountId) || "").trim(),
      telegram: login ? "@" + login.replace(/^@+/, "") : "",
      value: Number(row && row.invitedCount) || 0,
      tie: Number(row && row.totalPoker21Level) || 0,
      valueText: (Number(row && row.invitedCount) || 0) + " чел.",
      extraText: row && row.poker21LinkedInvited ? "Покер21: " + row.poker21LinkedInvited : "",
    };
  }));
}

function hallFishDayHeroPrize() {
  if (["11.2026", "12.2026", "all"].includes(hallFishActiveDayHeroMonth)) return "30 000";
  if (hallFishActiveDayHeroMonth === "10.2026") return "35 000";
  return hallFishActiveDayHeroMonth === "09.2026" ? "25 000" : "15 000";
}

function hallFishAchievementSpecs(data) {
  var septemberAward = hallFishActiveDayHeroMonth === "09.2026" || hallFishActiveDayHeroMonth === "all";
  var heroPrize = hallFishDayHeroPrize();
  return [
    {key:"goldenBall",title:"Золотой шар",sectionTitle:"Золотой шар",description:"Количество успешных суперударов. В месячном зачёте учитываются попадания с момента запуска награды; прежние попадания сохранены за всё время.",rows:data&&data.goldenBall},
    {key:"nardsKing",title:"Король нард",sectionTitle:"Король нард",description:"Общий рейтинг длинных и коротких нард на фишки. Очки рассчитываются по действующей формуле рейтинга: с учётом побед, поражений, входа и бонусов за марс/кокс. Ничьи и бесплатные партии не учитываются. За месяц считаются только партии этого месяца.",rows:data&&data.nardsKing},
    { key:"topWin",title:"Топ занос",sectionTitle:"Топ занос",description:"Самый крупный разовый выигрыш в турнире клуба за выбранный период. Сравнивается один лучший результат каждого игрока.",rows:data&&data.topWin },
    { key: "dayHero", title: "Герой дня (" + heroPrize + "р)", sectionTitle: "Герой дня", description: "", awardText: "Награду " + heroPrize + " ₽ получает игрок, который выиграл больше всех ачивок «Герой дня» " + (septemberAward ? "в сентябре." : "за выбранный месяц."), rows: data && data.dayHero },
    { key: "big50", title: "Заносы 50-100к", sectionTitle: "Заносы от 50 до 100к", description: "Считаются турнирные заносы от 50 000 ₽ до 99 999 ₽. В топе выше игроки с большим количеством таких заносов.", rows: data && data.big50 },
    { key: "big100", title: "Заносы 100к+", sectionTitle: "Заносы от 100к", description: "Считаются турнирные заносы от 100 000 ₽ и выше. При равенстве выше игрок с более крупным лучшим заносом.", rows: data && data.big100 },
    { key: "king", title: "Король МТТ", sectionTitle: "Король турниров", description: "Даётся за первые места в турнирах клуба. Чем больше побед, тем выше позиция в топе.", rows: data && data.king },
    { key: "monthChampion", title: "Скрудж Макдак", sectionTitle: "Скрудж Макдак", description: "Сумма всех турнирных призовых игрока за выбранный период.", rows: data && data.monthChampion, monthlyPrizeRows: data && data.topWin },
  ];
}

function hallFishAchievementShareLabel(key, title) {
  return "Зал славы — Топы по ачивкам: " + (title || key || "ачивка");
}

function hallFishAchievementShareHtml(key, title) {
  var label = hallFishAchievementShareLabel(key, title);
  return '<div class="hall-fish-achievement-share" data-hall-fish-achievement-share-row>' +
    '<button type="button" class="hall-fish-achievement-share__btn" data-hall-fish-achievement-share="' + hallFishEsc(key) + '" data-hall-fish-achievement-action="share" data-hall-fish-achievement-text="' + hallFishEsc(label) + '">Поделиться</button>' +
    '<button type="button" class="hall-fish-achievement-share__btn hall-fish-achievement-share__btn--copy" data-hall-fish-achievement-share="' + hallFishEsc(key) + '" data-hall-fish-achievement-action="copy" data-hall-fish-achievement-text="' + hallFishEsc(label) + '" aria-label="' + hallFishEsc("Скопировать ссылку: " + label) + '">Скопировать</button>' +
  '</div>';
}

function hallFishAchievementSectionHtml(title, rows, description, key, awardText) {
  var prizeMatch = String(awardText || "").match(/^Награду ([\d ]+ ₽)/);
  var list = Array.isArray(rows) ? rows : [];
  return '<section class="hall-fish-achievement-section">' +
    '<h4 class="hall-fish-achievement-section__title">' + hallFishEsc(title) + '</h4>' +
    (description ? '<p class="hall-fish-achievement-section__description">' + hallFishEsc(description) + '</p>' : '') +
    (awardText ? '<p class="hall-fish-achievement-section__award"><strong>' + hallFishEsc(prizeMatch ? "НАГРАДА " + prizeMatch[1] : "НАГРАДА") + '</strong><span>' + hallFishEsc(awardText.replace(/^Награду [\d ]+ ₽\s*/i, "")) + '</span></p>' : '') +
    (list.length ? '<div class="hall-fish-level-list hall-fish-achievement-list">' + list.map(function (row) {
      var userId = String(row.accountId || "").trim();
      var name = row.nick || "Игрок";
      var sub = row.extraText || row.telegram || "";
      var image = hallFishLevelPlayerImage(row);
      var age = hallFishLevelAgeText(row && row.profileBirthDate);
      var city = String((row && (row.profileCity || row.city)) || "").trim();
      var meta = city;
      var story = String(row.description || "").trim();
      var details = Array.isArray(row.detailRows) ? row.detailRows : [];
      var attrs = userId
        ? ' data-user-id="' + hallFishEsc(userId) + '" data-user-name="' + hallFishEsc(name) + '" data-user-level="' + hallFishEsc(row && row.level || "") + '"'
        : ' data-user-name="' + hallFishEsc(name) + '"';
      attrs += ' data-hall-fish-achievement-title="' + hallFishEsc(title) + '" data-hall-fish-achievement-details="' + hallFishEsc(hallFishEncodeData(details)) + '"';
      return '<button type="button" class="hall-fish-level-row hall-fish-level-row--player hall-fish-achievement-row"' + attrs + ' aria-label="' + hallFishEsc("Открыть ачивку " + title + " — " + name) + '">' +
        '<span class="hall-fish-level-row__rank">' + hallFishEsc(row.rank) + '</span>' +
        '<span class="hall-fish-level-row__media hall-fish-level-row__media--' + hallFishEsc(image.kind) + '"><img src="' + hallFishEsc(image.src) + '" alt="" loading="lazy" decoding="async"></span>' +
        '<span class="hall-fish-level-row__main"><span class="hall-fish-level-row__name">' + hallFishEsc(name) + '</span>' +
        '<span class="hall-fish-level-row__tg">' + hallFishEsc(sub) + '</span>' +
        (meta ? '<span class="hall-fish-level-row__meta">' + hallFishEsc(meta) + '</span>' : '') +
        (story ? '<span class="hall-fish-achievement-row__story">' + hallFishEsc(story) + '</span>' : '') + '</span>' +
        '<span class="hall-fish-level-row__level">' + hallFishEsc(row.valueText || row.value) + '</span>' +
      '</button>';
    }).join("") + '</div>' : '<div class="hall-fish-modal__notice hall-fish-modal__notice--compact">Пока нет данных.</div>') +
    hallFishAchievementShareHtml(key || hallFishActiveAchievementTab || "big50", title) +
  '</section>';
}

function hallFishDayHeroMonthLabel(monthKey) {
  if (monthKey === "all") return "Все";
  var label = typeof pokerRatingAchievementMonthLabel === "function"
    ? pokerRatingAchievementMonthLabel(monthKey)
    : String(monthKey || "");
  return String(label || monthKey || "").replace(/\s+2026$/, "");
}

function hallFishDayHeroMonthFilterHtml(data) {
  var months = data && data.dayHeroMonths && typeof data.dayHeroMonths === "object" ? data.dayHeroMonths : {};
  var periods=Object.assign({},months);
  hallFishAchievementSpecs(data).forEach(function(spec){(spec.rows||[]).forEach(function(row){(row.detailRows||[]).forEach(function(detail){if(detail._monthKey)periods[detail._monthKey]=true;});});});
  var keys = Object.keys(periods).sort(function (a, b) {
    return hallFishDateStamp("01." + b) - hallFishDateStamp("01." + a);
  });
  var current=hallFishCurrentAchievementMonth();
  if(keys.indexOf(current)===-1)keys.push(current);
  if(hallFishActiveDayHeroMonth!=='all'&&keys.indexOf(hallFishActiveDayHeroMonth)===-1)keys.push(hallFishActiveDayHeroMonth);
  keys.sort(function(a,b){return hallFishDateStamp('01.'+b)-hallFishDateStamp('01.'+a);});
  var all=hallFishActiveDayHeroMonth==='all';
  var position = keys.indexOf(hallFishActiveDayHeroMonth);
  function arrow(offset, label, icon) {
    var target = keys[position + offset];
    return '<button type="button" aria-label="'+label+'" '+(target && !all ? 'data-hall-fish-day-hero-month="'+hallFishEsc(target)+'"' : 'disabled')+'>'+icon+'</button>';
  }
  return '<div class="hall-fish-day-hero-months hall-fish-achievement-period" role="group" aria-label="Месяц для всех ачивок">'+
   '<button type="button" class="hall-fish-day-hero-month'+(all?' hall-fish-day-hero-month--active':'')+'" data-hall-fish-day-hero-month="all" aria-pressed="'+all+'">За всё время</button>'+
   '<div class="hall-fish-achievement-month-picker'+(!all?' hall-fish-achievement-month-picker--active':'')+'">'+arrow(1,'Предыдущий месяц','‹')+'<select data-hall-fish-achievement-month aria-label="Выбрать месяц ачивок">'+
   (all?'<option value="" selected disabled>Выбрать месяц</option>':'')+keys.map(function(key){var label=hallFishDayHeroMonthLabel(key).replace(/\s+\d{4}$/,'')+' '+key.split('.')[1];return '<option value="'+hallFishEsc(key)+'"'+(key===hallFishActiveDayHeroMonth?' selected':'')+'>'+hallFishEsc(label)+'</option>';}).join('')+'</select>'+arrow(-1,'Следующий месяц','›')+'</div><button type="button" class="hall-fish-period-copy" data-hall-fish-period-copy aria-label="Скопировать ссылку на выбранный месяц" title="Скопировать ссылку">⧉</button></div>';

}

function hallFishAchievementTrophyHtml(spec, compact, shelf) {
  // Full asset paths are required by the static build's asset collector.
  var art = {
    dayHero: shelf ? "./assets/achievement-trophy-day-hero-v2-240.webp" : "./assets/achievement-trophy-day-hero-v2.webp",
    king: shelf ? "./assets/achievement-trophy-king-v2-240.webp" : "./assets/achievement-trophy-king-v2.webp",
    monthChampion: shelf ? "./assets/achievement-trophy-month-v3-240.webp" : "./assets/achievement-trophy-month-v3.webp",
    viceChampion: "./assets/achievement-trophy-vice-month-v1.webp",
    big50: shelf ? "./assets/achievement-trophy-big50-v1-240.webp" : "./assets/achievement-trophy-big50-v1.webp?v=20260908-2",
    big100: shelf ? "./assets/achievement-trophy-big100-v1-240.webp" : "./assets/achievement-trophy-big100-v1.webp?v=20260908-2",
    topWin: shelf ? "./assets/achievement-trophy-top-win-v1-240.webp" : "./assets/achievement-trophy-top-win-v1.webp",
    goldenBall: shelf ? "./assets/achievement-trophy-golden-ball-v1-240.webp" : "./assets/achievement-trophy-golden-ball-v1.webp",
    nardsKing: shelf ? "./assets/achievement-trophy-nards-king-v1-240.webp" : "./assets/achievement-trophy-nards-king-v1.webp",
    clubChoice: "./assets/achievement-trophy-choice-v1.webp?v=20260908-2",
    sngChampion: "./assets/achievement-trophy-sng-v1.webp?v=20260908-2"
  }[spec.key];
  if (!art) return '<span class="hall-fish-trophy-fallback">' + hallFishEsc(spec.title) + '</span>';
  return '<img class="hall-fish-trophy-art" src="' + art + '" width="420" height="420" alt="' + hallFishEsc(spec.title) + '" decoding="async">' +
    (!compact && spec.key === "dayHero" ? '<span class="hall-fish-trophy-prize" aria-hidden="true">' + hallFishDayHeroPrize() + ' ₽</span>' : '');
}

function hallFishAchievementLeaderHtml(spec) {
  var rows=hallFishActiveDayHeroMonth==='all'?(spec.rows||[]):hallFishAchievementRowsForMonth(spec,hallFishActiveDayHeroMonth),leader=rows[0];
  if(!leader)return '<span class="hall-fish-achievement-leader hall-fish-achievement-leader--empty"><span class="hall-fish-achievement-leader__hologram" aria-hidden="true"><span class="hall-fish-hologram-vacant">?</span></span><span class="hall-fish-achievement-leader__name">Пока нет наград</span></span>';
  var image=hallFishLevelPlayerImage(leader),garage=!spec.staticCharacter&&leader.accountId&&typeof window.pokerGarageHallMediaHtml==='function'?window.pokerGarageHallMediaHtml(leader.accountId,{characterOnly:true}):'';
  return '<span class="hall-fish-achievement-leader"><span class="hall-fish-achievement-leader__hologram'+(!garage&&image.kind==='avatar'?' hall-fish-achievement-leader__hologram--avatar':'')+'">'+(garage||'<img src="'+hallFishEsc(image.src)+'" alt="" width="120" height="160" decoding="async">')+'</span><span class="hall-fish-achievement-leader__name">'+hallFishEsc(leader.nick||'Игрок')+'</span><span class="hall-fish-achievement-leader__count">'+hallFishEsc(leader.valueText||leader.value)+'</span></span>';
}

function hallFishAchievementRowsForMonth(spec,monthKey) {
  if(spec.key==='monthChampion'&&Array.isArray(spec.monthlyPrizeRows))return hallFishRowsWithRank(spec.monthlyPrizeRows.map(function(row){
    var details=(row.detailRows||[]).filter(function(detail){return detail._monthKey===monthKey;});
    var total=details.reduce(function(sum,detail){return sum+(Number(detail._reward)||0);},0);
    return Object.assign({},row,{value:total,tie:0,valueText:hallFishFormatRub(total),extraText:'Сумма призовых за месяц',detailRows:details});
  }),0);
  if(spec.key==='nardsKing')return (spec.rows||[]).map(function(row){var monthly=row.monthRatings&&row.monthRatings[monthKey];return Object.assign({},row,{value:monthly?monthly.value:0,valueText:monthly?monthly.valueText:'0 очк.',ratingRaw:monthly?monthly.rawScore||monthly.value:0,periodWins:monthly?monthly.wins:0,periodLosses:monthly?monthly.losses:0,tie:monthly?monthly.wins:0,extraText:monthly?'Побед: '+monthly.wins+' · Поражений: '+monthly.losses:'',detailRows:(row.detailRows||[]).filter(function(d){return d._monthKey===monthKey;})});}).filter(function(row){return row.value>0;}).sort(function(a,b){return b.ratingRaw-a.ratingRaw||b.periodWins-a.periodWins||a.periodLosses-b.periodLosses||String(b.accountId).localeCompare(String(a.accountId));}).map(function(row,i){return Object.assign({},row,{rank:i+1});});
  return hallFishRowsWithRank((spec.rows||[]).map(function(row){
    var details=(row.detailRows||[]).filter(function(d){return d._monthKey===monthKey;});
    var rewards=details.map(function(d){return Number(d._reward)||0;}),sum=rewards.reduce(function(a,b){return a+b;},0),best=Math.max.apply(null,[0].concat(rewards));
    var tie=spec.key==='dayHero'?sum:spec.key==='clubChoice'?details.reduce(function(a,d){return a+(Number(d._votes)||0);},0):best;
    var extra=spec.key==='dayHero'?hallFishFormatRub(sum):['big50','big100'].indexOf(spec.key)!==-1?'лучший выигрыш '+hallFishFormatRub(best):spec.key==='clubChoice'?tie+' голосов':row.extraText;
    if(spec.key==='topWin')return Object.assign({},row,{value:best,tie:0,valueText:hallFishFormatRub(best),extraText:"Самый крупный разовый выигрыш",detailRows:details.slice().sort(function(a,b){return b._reward-a._reward;})});
    return Object.assign({},row,{value:details.length,tie:tie,valueText:spec.key==='monthChampion'?hallFishFormatRub(sum):String(row.valueText||row.value).replace(/^\d+/,String(details.length)),extraText:extra,description:spec.key==='clubChoice'?details.map(function(d){return d._description||'';}).filter(Boolean).join('\n'):row.description,detailRows:details});
  }),spec.key==='dayHero'?0:10);
}

// A monthly category winner earns one final award, regardless of the number of
// underlying wins. Keep this separate from the source specs to avoid self-counting.
function hallFishPlayerMonthSpec(data,monthKey) {
  var byNick=Object.create(null),monthlyPrizes=Object.create(null);
  // topWin contains every paid tournament result; do not sum overlapping award categories.
  (data&&data.topWin||[]).forEach(function(row){
    var key=hallFishNormalizeNick(row.nick);
    monthlyPrizes[key]=(monthlyPrizes[key]||0)+(row.detailRows||[]).reduce(function(sum,detail){
      return sum+(detail._monthKey===monthKey?Number(detail._reward)||0:0);
    },0);
  });
  if(monthKey!=='all'&&!(data&&data.pendingExtras))hallFishAchievementSpecs(data).forEach(function(spec){
    var leader=hallFishAchievementRowsForMonth(spec,monthKey)[0];if(!leader)return;
    var key=hallFishNormalizeNick(leader.nick);if(!key)return;
    if(!byNick[key])byNick[key]=Object.assign({},leader,{value:0,tie:monthlyPrizes[key]||0,detailRows:[],awardTitles:[],awardKeys:[]});
    var row=byNick[key];row.accountId=row.accountId||leader.accountId;row.value++;
    row.awardKeys.push(spec.key);
    row.awardTitles.push(spec.sectionTitle||spec.title);
    row.detailRows.push({_monthKey:monthKey,title:spec.sectionTitle||spec.title,meta:'Первое место · '+hallFishDayHeroMonthLabel(monthKey),note:leader.valueText||String(leader.value)});
  });
  var rows=hallFishRowsWithRank(Object.keys(byNick).map(function(key){var row=byNick[key];row.valueText=row.value+' '+(row.value===1?'награда':row.value<5?'награды':'наград');row.extraText=row.awardTitles.join(' · ')+' · Призовые за месяц: '+hallFishFormatRub(row.tie);return row;}),0);
  rows.forEach(function(row,index){if(index&&row.value===rows[index-1].value&&row.tie===rows[index-1].tie)row.rank=rows[index-1].rank;});
  return {key:'playerMonth',title:'Игрок месяца',sectionTitle:'Игрок месяца',description:'Одна итоговая награда за первое место в каждой категории ниже. Число побед внутри категории не увеличивает этот счёт. При равенстве количества наград выше игрок с большей суммой призовых за месяц. При равенстве обеих величин — совместное лидерство.',rows:rows};
}

function hallFishPlayerMonthCardHtml(spec,active,data,showPrize) {
  var month=hallFishActiveDayHeroMonth,rows=spec.rows||[],leaders=rows.filter(function(row){return row.value===rows[0].value&&row.tie===rows[0].tie;});
  var period=month==='all'?'Выберите месяц':hallFishDayHeroMonthLabel(month)+' '+month.split('.')[1];
  var monthName = ['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'][Number(month.split('.')[0])-1];
  var status=month==='all'?'Главная награда по итогам каждого месяца':data&&data.pendingExtras?'Считаем итоговые награды…':!leaders.length?'В этом месяце пока нет итоговых наград':leaders.length>1?'Совместное лидерство':month===hallFishCurrentAchievementMonth()?'Текущий лидер '+monthName:'Главная награда клуба';
  var leaderPrefix = 'Текущий лидер ';
  var statusHtml = showPrize && status.startsWith(leaderPrefix)
    ? '<span>♛ Текущий лидер</span><strong>'+hallFishEsc(status.slice(leaderPrefix.length))+'</strong>'
    : hallFishEsc(status);
  var crown='<svg viewBox="0 0 64 48" aria-hidden="true"><path d="m7 12 13 10L32 5l12 17 13-10-6 27H13Z" fill="currentColor"/><path d="M15 44h34" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><circle cx="7" cy="9" r="4" fill="currentColor"/><circle cx="32" cy="4" r="4" fill="currentColor"/><circle cx="57" cy="9" r="4" fill="currentColor"/></svg>';
  var hasDayHero = leaders.some(function (row) { return row.awardKeys.includes('dayHero'); });
  var awardTotal = hallFishAchievementSpecs(data).length;
  if (showPrize && monthName && data && data.pendingExtras) {
    return '<div class="month-podium" role="status"><span class="month-podium__hero"><span class="month-podium__copy">' +
      statusHtml + '</span></span><span class="month-podium__prizes"><span class="month-podium__prize">Игрок месяца<strong>' +
      hallFishPlayerMonthPrize(month) + ' ₽</strong></span></span></div>';
  }
  if (showPrize && monthName && leaders.length === 1 && !(data && data.pendingExtras)) {
    var winner = leaders[0];
    var bars = Array.from({length:awardTotal}, function (_, i) {
      return i < winner.value ? '<i class="is-earned"></i>' : '<i></i>';
    }).join('');
    return '<button type="button" class="month-podium" aria-pressed="false" data-hall-fish-achievement-tab="playerMonth" aria-label="Игрок месяца — '+hallFishEsc(winner.nick)+'. Показать подробности">' +
      '<span class="month-podium__hero"><span class="month-podium__portrait" data-leader-id="'+hallFishEsc(winner.accountId || '')+'" data-leader-nick="'+hallFishEsc(winner.nick)+'"><img src="./assets/player-hall/standing-monkey-underwear-v1-384.webp" alt=""></span>' +
      '<span class="month-podium__copy"><b>'+crown+' Лидер '+monthName+'</b>' +
      '<strong>'+hallFishEsc(winner.nick)+'</strong><span>'+winner.value+' из '+awardTotal+' наград</span>' +
      '<span class="hall-fish-player-month__progress" aria-hidden="true">'+bars+'</span>' +
      '<span class="month-podium__total">Призовые <b>'+hallFishFormatRub(winner.tie)+'</b></span></span></span>' +
      '<span class="month-podium__prizes"><span class="month-podium__prize" aria-label="Игрок месяца, турнирными деньгами">Игрок месяца<strong>'+hallFishPlayerMonthPrize(month)+' ₽</strong></span>' +
      (hasDayHero ? '<span class="month-podium__prize">Герой дня<strong>+'+hallFishDayHeroPrize()+' ₽</strong></span>' : '') +
      '</span></button>';
  }
  var results = leaders.length > 3 ? '<span class="hall-fish-player-month__results"><span>Наград у каждого<b>' + leaders[0].value + '</b></span><span>Призовые за месяц<b>' + hallFishFormatRub(leaders[0].tie) + '</b></span></span>' : leaders.map(function (row) {
    var awards = row.detailRows.map(function (award, index) {
      if (row.awardKeys[index] === 'monthChampion') return '';
      return '<span>' + hallFishEsc(award.title) + '<b>' + hallFishEsc(award.note.replace(/^(\d+) раз$/, '× $1')) + '</b></span>';
    }).join('');
    return '<span class="hall-fish-player-month__results">' +
      '<span class="hall-fish-player-month__identity"><strong>' + hallFishEsc(row.nick) + '</strong>' +
      '<span><b>' + row.value + ' из ' + awardTotal + ' наград</b><span class="hall-fish-player-month__progress" aria-hidden="true">' +
      Array.from({length:awardTotal}, function (_, index) {
        return index < row.value ? '<i class="is-earned"></i>' : '<i></i>';
      }).join('') + '</span></span></span>'  + awards +
      '<span>Призовые за месяц<b>' + hallFishFormatRub(row.tie) + '</b></span></span>';
  }).join('');
  var prizes = showPrize ? '<span class="hall-fish-player-month__prizes">' +
    '<span>Лидеру по итогам ' + (monthName || 'месяца') + '<strong>' + hallFishPlayerMonthPrize(month) + ' ₽</strong><small>турнирными деньгами</small></span>' +
    (hasDayHero ? '<span>Лидеру «Герой дня»<strong>+' + hallFishDayHeroPrize() + ' ₽</strong><small>дополнительный бонус</small></span>' : '') +
    '</span>' : '';
  return '<button type="button" aria-label="Выбрать награду: Игрок месяца" aria-pressed="'+(active==='playerMonth'?'true':'false')+'" data-hall-fish-achievement-tab="playerMonth" class="hall-fish-player-month'+(active==='playerMonth'?' hall-fish-player-month--active':'')+'">'+
    '<span class="hall-fish-player-month__copy"><span class="hall-fish-player-month__eyebrow">'+crown+hallFishEsc(period)+'</span><span class="hall-fish-player-month__status">'+statusHtml+'</span>' + results + '</span>'+
    '<span class="hall-fish-player-month__stage">'+(leaders.length>1?'<span class="hall-fish-player-month__joint">'+crown+'<span class="hall-fish-player-month__joint-names">'+leaders.map(function(row){return '<span title="'+hallFishEsc(row.nick)+'">'+hallFishEsc(row.nick)+'</span>';}).join('')+'</span></span>':leaders.length?hallFishAchievementLeaderHtml({rows:leaders,staticCharacter:true}):'<span class="hall-fish-player-month__vacant">'+crown+'</span>')+'</span>'+prizes+'</button>';
}

function hallFishAchievementPending(data,key) {
  return !!(data && (data.pendingCategories ? data.pendingCategories[key] : data.pendingExtras && ['playerMonth','goldenBall','nardsKing'].indexOf(key)!==-1));
}

function hallFishAchievementPreviewHtml(spec,data) {
  var rows=spec.key==='playerMonth'||hallFishActiveDayHeroMonth==='all'?(spec.rows||[]):hallFishAchievementRowsForMonth(spec,hallFishActiveDayHeroMonth);
  var pending=hallFishAchievementPending(data,spec.key);
  return '<div class="hall-fish-achievement-preview">'+(spec.key==='dayHero'&&['11.2026','12.2026'].includes(hallFishActiveDayHeroMonth)?'<div class="hall-fish-achievement-prize-caption"><strong>+30 000 ₽</strong><span>лидеру ачивки</span></div>':'')+'<span class="hall-fish-achievement-preview__label">Топ-3</span>'+
    (pending?'<p class="hall-fish-achievement-preview__empty">Загружаем результаты…</p>':rows.length?'<ol>'+rows.slice(0,3).map(function(row,index){var amount=spec.key==='playerMonth'?Number(row.tie)||0:spec.key==='topWin'?Number(row.value)||0:(row.detailRows||[]).reduce(function(sum,detail){return sum+(Number(detail._reward)||0);},0);var amountText=amount>0&&spec.key!=='topWin'&&spec.key!=='monthChampion'?' ('+hallFishFormatRub(amount)+')':'';return '<li><b>'+(index+1)+'</b><span class="hall-fish-achievement-preview__player" title="'+hallFishEsc((row.nick||'Игрок')+amountText)+'"><span class="hall-fish-achievement-preview__nick">'+hallFishEsc(row.nick||'Игрок')+'</span>'+(amountText?'<small class="hall-fish-achievement-preview__amount">'+hallFishEsc(amountText)+'</small>':'')+'</span><strong>'+hallFishEsc(row.valueText||row.value)+'</strong></li>';}).join('')+'</ol>':'<p class="hall-fish-achievement-preview__empty">'+(spec.key==='playerMonth'&&hallFishActiveDayHeroMonth==='all'?'Выберите месяц':'Пока нет наград')+'</p>')+
    '<button type="button" class="hall-fish-achievement-preview__more" data-hall-fish-achievement-tab="'+hallFishEsc(spec.key)+'" aria-label="Подробнее: '+hallFishEsc(spec.sectionTitle||spec.title)+'">Подробнее <span aria-hidden="true">↗</span></button></div>';
}

function hallFishWinTopListsHtml(data, awards) {
  var month=hallFishActiveDayHeroMonth,totalWins=0,count50=0,count100=0;
  var wins=[];
  var players=(data&&data.topWin||[]).map(function(row){
    var details=(row.detailRows||[]).filter(function(detail){return month==='all'||detail._monthKey===month;});
    var amounts=details.map(function(detail){return Number(detail._reward)||0;});
    amounts.forEach(function(amount){wins.push({nick:row.nick,best:amount});totalWins+=amount;if(amount>=100000)count100++;else if(amount>=50000)count50++;});
    return {nick:row.nick,total:amounts.reduce(function(sum,value){return sum+value;},0)};
  });
  var lists=[{key:'best',title:'Единичный занос'},{key:'total',title:'Сумма заносов'}].map(function(spec){
    var rows=(spec.key==='best'?wins:players).filter(function(row){return row[spec.key]>0;}).sort(function(a,b){return b[spec.key]-a[spec.key]||String(a.nick).localeCompare(String(b.nick),'ru');}).slice(0,10);
    return '<details name="club-ranks" class="hall-fish-win-tops__column"><summary><span><b>Топ-10</b>'+spec.title+'</span></summary>'+(rows.length?'<ol>'+rows.map(function(row){return '<li><span>'+hallFishEsc(row.nick||'Игрок')+'</span><strong>'+hallFishEsc(hallFishFormatRub(row[spec.key]))+'</strong></li>';}).join('')+'</ol>':'<p>Пока нет заносов</p>')+'</details>';
  }).join('');
  return '<section class="club-rankings"><div class="hall-fish-win-summary"><span>Всего выиграно<strong>'+hallFishEsc(hallFishFormatRub(totalWins))+'</strong></span><span>Заносы 50–99 тыс. ₽<strong>'+count50+'</strong></span><span>Заносы от 100 тыс. ₽<strong>'+count100+'</strong></span></div><div class="hall-fish-win-tops">'+awards+lists+'</div></section>';
}

function hallFishAwardCaptions() {
  return {
    dayHero: 'Герой дня',
    king: 'Победы МТТ',
    monthChampion: 'Общие призовые',
    big50: 'Заносы 50–99к',
    big100: 'Заносы 100к+',
    topWin: 'Топ-занос',
    goldenBall: 'Суперудары',
    nardsKing: 'Рейтинг нард'
  };
}

function hallFishAwardCabinet(specs, data) {
  var captions = hallFishAwardCaptions();
  var shelves = '';
  for (var i = 0; i < specs.length; i += 2) {
    shelves += '<div class="club-award-shelf">' + specs.slice(i, i + 2).map(function (spec) {
      var rows = hallFishActiveDayHeroMonth === 'all' ? spec.rows : hallFishAchievementRowsForMonth(spec, hallFishActiveDayHeroMonth);
      var pending = hallFishAchievementPending(data, spec.key);
      var leader = !pending && rows && rows[0];
      var value = '';
      if (leader) {
        var count = Number(leader.value);
        if (['dayHero', 'king', 'big50', 'big100'].includes(spec.key)) {
          var forms = spec.key === 'king' ? ['победа','победы','побед'] : ['раз','раза','раз'];
          var last = count % 10;
          value = count + ' ' + forms[count % 100 >= 11 && count % 100 <= 14 ? 2 : last === 1 ? 0 : last >= 2 && last <= 4 ? 1 : 2];
        } else {
          value = String(leader.valueText || leader.value).replace(/\s*очк\.$/, '');
        }
      }
      var nick = pending ? 'Загрузка…' : leader ? leader.nick || 'Игрок' : 'Нет лидера';
      return '<button type="button" class="club-award" data-hall-fish-achievement-tab="' + hallFishEsc(spec.key) + '">' +
        '<span class="club-award-art" aria-hidden="true">' + hallFishAchievementTrophyHtml(spec, false, true) + '</span>' +
        '<span class="club-award-copy"><b>' + hallFishEsc(captions[spec.key] || spec.title) + '</b>' +
        '<span>' + hallFishEsc(nick) + '</span><strong' + (value.length > 9 ? ' class="is-long"' : '') + '>' + hallFishEsc(value) + '</strong></span></button>';
    }).join('') + '</div>';
  }
  return '<section class="club-awards"><h3>Награды клуба</h3>' + shelves + '<div class="club-award-base" aria-hidden="true"></div></section>';
}

function hallFishAwardRankings(specs, data, monthly) {
  var captions = hallFishAwardCaptions();
  return hallFishWinTopListsHtml(data, '<details name="club-ranks" class="club-award-tops"><summary><span><b>Топ-3</b>По наградам</span></summary><div>' +
    '<article class="hall-fish-achievement-card"><b>Игрок месяца</b>' + hallFishAchievementPreviewHtml(monthly,data) + '</article>' + specs.map(function (spec) {
      return '<article class="hall-fish-achievement-card"><b>' + hallFishEsc(captions[spec.key] || spec.title) + '</b>' + hallFishAchievementPreviewHtml(spec,data) + '</article>';
    }).join('') + '</div></details>');
}

function hallFishRenderAchievementRows(data) {
  var specs = hallFishAchievementSpecs(data);
  var trophyOrder = ["dayHero", "king", "monthChampion", "big50", "big100", "topWin", "goldenBall", "nardsKing"];
  specs.sort(function (a, b) { return trophyOrder.indexOf(a.key) - trophyOrder.indexOf(b.key); });
  specs.unshift(hallFishPlayerMonthSpec(data,hallFishActiveDayHeroMonth));
  var active = specs.some(function (spec) { return spec.key === hallFishActiveAchievementTab; })
    ? hallFishActiveAchievementTab
    : "dayHero";
  hallFishActiveAchievementTab = active;
  var activeSpec = specs.filter(function (spec) { return spec.key === active; })[0] || specs[0];
  var monthFilter = hallFishDayHeroMonthFilterHtml(data);
  if(hallFishActiveDayHeroMonth!=='all'&&active!=='playerMonth'){
    activeSpec=Object.assign({},activeSpec,{rows:hallFishAchievementRowsForMonth(activeSpec,hallFishActiveDayHeroMonth),sectionTitle:activeSpec.sectionTitle+' · '+hallFishDayHeroMonthLabel(hallFishActiveDayHeroMonth)});
  }
  if(hallFishActiveDayHeroMonth==='all'&&active!=='dayHero')activeSpec=Object.assign({},activeSpec,{rows:(activeSpec.rows||[]).slice(0,10)});
  if(active==='topWin')activeSpec=Object.assign({},activeSpec,{rows:(activeSpec.rows||[]).map(function(row){return Object.assign({},row,{detailRows:(row.detailRows||[]).filter(function(detail){return detail._reward===row.value;}).slice(0,1)});})});
  if (active === "monthChampion") {
    activeSpec.description = hallFishActiveDayHeroMonth === "all"
      ? "Сумма всех турнирных призовых игрока за всё время. Учитываются все призовые места."
      : "Места определяет сумма турнирных призовых за выбранный месяц. Награду получает лидер.";
  }
  if(hallFishAchievementDetailsOpen)return '<div class="hall-fish-achievements hall-fish-achievements--detail"><button type="button" class="hall-fish-achievement-back" data-hall-fish-achievement-back>← К наградам</button>'+monthFilter+(active==='playerMonth'?'':'<div class="hall-fish-achievement-trophy hall-fish-achievement-detail-trophy">'+hallFishAchievementTrophyHtml(activeSpec)+'</div>')+(hallFishAchievementPending(data,active)?hallFishRenderAchievementSkeleton():hallFishAchievementSectionHtml(activeSpec.sectionTitle||activeSpec.title,activeSpec.rows,activeSpec.description,activeSpec.key,activeSpec.awardText))+'</div>';
  return '<div class="hall-fish-achievements">' + monthFilter +
    '<div class="hall-fish-achievement-tabs-shell" aria-label="Фильтры топов по ачивкам">' +
    '<div class="hall-fish-achievement-tabs hall-fish-achievement-tabs--trophies hall-fish-achievement-tabs--matrix" role="group" aria-label="Награды и топы по ачивкам">' +
      '<article class="hall-fish-achievement-card hall-fish-achievement-card--featured">'+hallFishPlayerMonthCardHtml(specs[0],active,data,true)+'</article>' +
      hallFishAwardCabinet(specs.slice(1), data) +
    '</div></div>' + hallFishAwardRankings(specs.slice(1), data, specs[0]) +
  '</div>';
}

function hallFishBirthDateParts(value) {
  var m = String(value || "").trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return null;
  var year = parseInt(m[1], 10);
  var month = parseInt(m[2], 10);
  var day = parseInt(m[3], 10);
  if (!year || year < 1900 || year > 2100) return null;
  if (!month || month < 1 || month > 12 || !day || day < 1 || day > 31) return null;
  return { year: year, month: month, day: day };
}

function hallFishBirthdayRows(rows) {
  var byPoker21Id = Object.create(null);
  var byNickAndDate = Object.create(null);
  var uniqueRows = [];
  (Array.isArray(rows) ? rows : [])
    .map(function (row) {
      var parts = hallFishBirthDateParts(row && (row.profileBirthDate || row.birthDate || row.birthday));
      if (!parts) return null;
      var accountId = String((row && row.accountId) || "").trim();
      var poker21Id = String((row && (row.p21Id || row.pokerPlusUserId || row.poker21Id)) || "").trim();
      var nick = String((row && row.pokerPlusNickname) || "").trim();
      if (!poker21Id || !nick || /^guest_[a-f0-9]+$/i.test(nick)) return null;
      return {
        accountId: accountId,
        poker21Id: poker21Id,
        nick: nick,
        telegram: String((row && row.telegram) || "").trim(),
        birthYear: parts.year,
        month: parts.month,
        day: parts.day,
      };
    })
    .filter(Boolean)
    .forEach(function (row) {
      var nickKey = String(row.nick || "").toLowerCase().replace(/[^a-zа-яё0-9]+/gi, "");
      var dateKey = [row.birthYear, row.month, row.day].join("-");
      var nickDateKey = nickKey ? nickKey + ":" + dateKey : "";
      var existing = (row.poker21Id && byPoker21Id[row.poker21Id]) || (nickDateKey && byNickAndDate[nickDateKey]) || null;
      if (existing) {
        if (!existing.accountId && row.accountId) existing.accountId = row.accountId;
        if (!existing.poker21Id && row.poker21Id) existing.poker21Id = row.poker21Id;
        if (!existing.telegram && row.telegram) existing.telegram = row.telegram;
        if (row.poker21Id) byPoker21Id[row.poker21Id] = existing;
        if (nickDateKey) byNickAndDate[nickDateKey] = existing;
        return;
      }
      uniqueRows.push(row);
      if (row.poker21Id) byPoker21Id[row.poker21Id] = row;
      if (nickDateKey) byNickAndDate[nickDateKey] = row;
    });
  return uniqueRows;
}

function hallFishBirthdayDateForYear(row, year) {
  var date = new Date(year, Number(row && row.month) - 1, Number(row && row.day));
  if (date.getMonth() !== Number(row && row.month) - 1) return null;
  date.setHours(0, 0, 0, 0);
  return date;
}

function hallFishFormatBirthdayDate(row, year) {
  var date = hallFishBirthdayDateForYear(row, year || (new Date()).getFullYear());
  if (!date) return "";
  return date.toLocaleDateString("ru-RU", { day: "numeric", month: "long" });
}

function hallFishAgeWord(age) {
  var value = Math.abs(Number(age) || 0);
  var lastTwo = value % 100;
  var last = value % 10;
  if (lastTwo >= 11 && lastTwo <= 14) return "лет";
  if (last === 1) return "год";
  if (last >= 2 && last <= 4) return "года";
  return "лет";
}

function hallFishBirthdayAgeText(row, targetDate, today) {
  var birthYear = Number(row && row.birthYear);
  var date = targetDate instanceof Date ? targetDate : null;
  var targetYear = date ? date.getFullYear() : NaN;
  if (!birthYear || !targetYear || targetYear <= birthYear) return "";
  var age = targetYear - birthYear;
  var base = today instanceof Date ? new Date(today.getFullYear(), today.getMonth(), today.getDate()) : new Date();
  base.setHours(0, 0, 0, 0);
  var compareDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  compareDate.setHours(0, 0, 0, 0);
  var verb = compareDate < base ? "Исполнилось" : compareDate > base ? "Исполнится" : "Исполняется";
  return verb + " " + String(age) + " " + hallFishAgeWord(age);
}

function hallFishCalendarDateKey(year, monthIndex, day) {
  var mm = String(Number(monthIndex) + 1).padStart(2, "0");
  var dd = String(Number(day) || 0).padStart(2, "0");
  return String(year) + "-" + mm + "-" + dd;
}

function hallFishCalendarMonthLabel(key) {
  var parts = String(key || "").split("-");
  if (parts.length !== 2) return "";
  var year = parseInt(parts[0], 10);
  var month = parseInt(parts[1], 10);
  if (!year || !month) return "";
  var date = new Date(year, month - 1, 1);
  if (!isFinite(date.getTime())) return "";
  return date.toLocaleDateString("ru-RU", { month: "long" });
}

function hallFishClubChoiceDescription(nick, monthKey, description) {
  var text = String(description || "").trim();
  if (text) return text;
  if (String(monthKey || "") === "2026-05" && hallFishNormalizeNick(nick) === hallFishNormalizeNick("Em13!!")) {
    return "Выигрыш 2 300 000р в мейне в Калининграде за 1е место. Отобрался с сателлита за 300р в сателлит за 1200р, там выиграл путевку за 120 000р в Калининград, включающую билет на мейн, и выиграл Мейн.";
  }
  return "";
}

function hallFishCalendarDateParts(dateKey) {
  var m = String(dateKey || "").trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return null;
  var year = parseInt(m[1], 10);
  var month = parseInt(m[2], 10);
  var day = parseInt(m[3], 10);
  var d = new Date(year, month - 1, day);
  if (d.getFullYear() !== year || d.getMonth() !== month - 1 || d.getDate() !== day) return null;
  return { year: year, month: month, day: day };
}

function hallFishSanitizeCalendarEvents(input) {
  var seen = {};
  return (Array.isArray(input) ? input : []).map(function (event) {
    var parts = hallFishCalendarDateParts(event && event.date);
    var title = String((event && event.title) || "").replace(/\s+/g, " ").trim().slice(0, 80);
    if (!parts || !title) return null;
    var id = String((event && event.id) || "").trim().slice(0, 80) || (event.date + ":" + title.toLowerCase());
    if (seen[id]) return null;
    seen[id] = true;
    var row = {
      id: id,
      date: String(event.date),
      title: title,
      createdAt: Number(event && event.createdAt) || Date.now(),
    };
    var note = String((event && event.note) || "").replace(/\s+/g, " ").trim().slice(0, 180);
    if (note) row.note = note;
    return row;
  }).filter(Boolean).sort(function (a, b) {
    return String(a.date).localeCompare(String(b.date)) || String(a.title).localeCompare(String(b.title), "ru");
  });
}

function hallFishCanManageCalendarEvents() {
  try {
    var auth = window.__pokerTelegramAuth;
    if (auth && auth.adminAccess === true) return true;
    var rec = typeof pokerReadPwaTgSessionRecord === "function" ? pokerReadPwaTgSessionRecord() : null;
    if (rec && rec.adminAccess === true) return true;
  } catch (eHallFishAdminFlag) {}
  return false;
}

function hallFishCalendarEventDate(event) {
  var parts = hallFishCalendarDateParts(event && event.date);
  if (!parts) return null;
  var d = new Date(parts.year, parts.month - 1, parts.day);
  d.setHours(0, 0, 0, 0);
  return d;
}

function hallFishUpcomingCalendarEvents(events) {
  var today = new Date();
  today.setHours(0, 0, 0, 0);
  return hallFishSanitizeCalendarEvents(events).map(function (event) {
    var date = hallFishCalendarEventDate(event);
    if (!date || date < today) return null;
    return Object.assign({}, event, {
      nextDate: date,
      daysLeft: Math.round((date - today) / 86400000),
    });
  }).filter(Boolean).sort(function (a, b) {
    return a.daysLeft - b.daysLeft || String(a.title || "").localeCompare(String(b.title || ""), "ru");
  });
}

function hallFishCalendarYearEvents(events, year) {
  var today = new Date();
  today.setHours(0, 0, 0, 0);
  return hallFishSanitizeCalendarEvents(events).map(function (event) {
    var parts = hallFishCalendarDateParts(event && event.date);
    if (!parts || parts.year !== year) return null;
    var date = hallFishCalendarEventDate(event);
    if (!date) return null;
    return Object.assign({}, event, {
      nextDate: date,
      daysLeft: Math.round((date - today) / 86400000),
    });
  }).filter(Boolean).sort(function (a, b) {
    return a.nextDate - b.nextDate || String(a.title || "").localeCompare(String(b.title || ""), "ru");
  });
}

function hallFishCalendarRelativeLabel(daysLeft) {
  if (daysLeft === 0) return "сегодня";
  if (daysLeft === 1) return "завтра";
  if (daysLeft > 1) return "через " + daysLeft + " дн.";
  if (daysLeft === -1) return "вчера";
  return Math.abs(daysLeft) + " дн. назад";
}

function hallFishCalendarMonthEvents(events, year, monthIndex) {
  var today = new Date();
  today.setHours(0, 0, 0, 0);
  return hallFishSanitizeCalendarEvents(events).map(function (event) {
    var parts = hallFishCalendarDateParts(event && event.date);
    if (!parts || parts.year !== year || parts.month !== monthIndex + 1) return null;
    var date = hallFishCalendarEventDate(event);
    if (!date) return null;
    return Object.assign({}, event, {
      nextDate: date,
      daysLeft: Math.round((date - today) / 86400000),
    });
  }).filter(Boolean).sort(function (a, b) {
    return a.nextDate - b.nextDate || String(a.title || "").localeCompare(String(b.title || ""), "ru");
  });
}

function hallFishUpcomingBirthdays(rows) {
  var today = new Date();
  today.setHours(0, 0, 0, 0);
  return hallFishBirthdayRows(rows).map(function (row) {
    var next = hallFishBirthdayDateForYear(row, today.getFullYear());
    if (!next) return null;
    if (next < today) next = hallFishBirthdayDateForYear(row, today.getFullYear() + 1);
    if (!next) return null;
    return Object.assign({}, row, {
      nextDate: next,
      daysLeft: Math.round((next - today) / 86400000),
    });
  }).filter(Boolean).sort(function (a, b) {
    return a.daysLeft - b.daysLeft || String(a.nick || "").localeCompare(String(b.nick || ""), "ru");
  });
}

function hallFishRenderBirthdays(rows, calendarEvents) {
  var birthdays = hallFishBirthdayRows(rows);
  var events = hallFishSanitizeCalendarEvents(calendarEvents);
  if (!birthdays.length && !events.length) return '<div class="hall-fish-modal__notice">Пока нет событий в клубном календаре.</div>';
  var canManage = hallFishCanManageCalendarEvents();
  var now = new Date();
  var viewDate = new Date(now.getFullYear(), now.getMonth() + hallFishCalendarMonthOffset, 1);
  var year = viewDate.getFullYear();
  var month = viewDate.getMonth();
  var monthRowsByDay = {};
  var monthEventsByDay = {};
  birthdays.forEach(function (row) {
    if (Number(row.month) !== month + 1) return;
    if (!monthRowsByDay[row.day]) monthRowsByDay[row.day] = [];
    monthRowsByDay[row.day].push(row);
  });
  events.forEach(function (event) {
    var parts = hallFishCalendarDateParts(event.date);
    if (!parts || parts.year !== year || parts.month !== month + 1) return;
    if (!monthEventsByDay[parts.day]) monthEventsByDay[parts.day] = [];
    monthEventsByDay[parts.day].push(event);
  });
  Object.keys(monthRowsByDay).forEach(function (day) {
    monthRowsByDay[day].sort(function (a, b) { return String(a.nick || "").localeCompare(String(b.nick || ""), "ru"); });
  });
  Object.keys(monthEventsByDay).forEach(function (day) {
    monthEventsByDay[day].sort(function (a, b) { return String(a.title || "").localeCompare(String(b.title || ""), "ru"); });
  });
  var first = new Date(year, month, 1);
  var daysInMonth = new Date(year, month + 1, 0).getDate();
  var offset = (first.getDay() + 6) % 7;
  var cells = [];
  for (var empty = 0; empty < offset; empty += 1) cells.push('<span class="hall-fish-birthday-calendar__cell hall-fish-birthday-calendar__cell--empty"></span>');
  for (var day = 1; day <= daysInMonth; day += 1) {
    var marked = monthRowsByDay[day] || [];
    var dayEvents = monthEventsByDay[day] || [];
    var isToday = day === now.getDate() && month === now.getMonth() && year === now.getFullYear();
    var dateKey = hallFishCalendarDateKey(year, month, day);
    var cellDate = new Date(year, month, day);
    cellDate.setHours(0, 0, 0, 0);
    var detailRows = marked.map(function (row) {
      var ageText = hallFishBirthdayAgeText(row, cellDate, now);
      return {
        kind: "birthday",
        title: row.nick || "Игрок",
        meta: "День рождения" + (ageText ? " · " + ageText : ""),
      };
    }).concat(dayEvents.map(function (event) {
      return {
        kind: "event",
        title: event.title,
        meta: "Праздник клуба",
        note: event.note || "",
      };
    }));
    var isClickable = canManage || detailRows.length;
    var tag = isClickable ? "button" : "span";
    var attrs = isClickable
      ? ' type="button" data-hall-fish-calendar-date="' + hallFishEsc(dateKey) + '" data-hall-fish-calendar-details="' + hallFishEsc(hallFishEncodeData(detailRows)) + '" aria-label="' + hallFishEsc(detailRows.length ? "Открыть события на " + day + " число" : "Добавить событие на " + day + " число") + '"'
      : "";
    cells.push(
      '<' + tag + attrs + ' class="hall-fish-birthday-calendar__cell' + (marked.length ? " hall-fish-birthday-calendar__cell--marked" : "") + (dayEvents.length ? " hall-fish-birthday-calendar__cell--event" : "") + (isToday ? " hall-fish-birthday-calendar__cell--today" : "") + (isClickable ? " hall-fish-birthday-calendar__cell--editable" : "") + '">' +
        '<span class="hall-fish-birthday-calendar__day">' + hallFishEsc(day) + '</span>' +
        (isToday ? '<span class="hall-fish-birthday-calendar__today-label">Сегодня</span>' : "") +
        (marked.length ? '<span class="hall-fish-birthday-calendar__names">' + marked.slice(0, 3).map(function (row) { return hallFishEsc(row.nick); }).join("<br>") + (marked.length > 3 ? "<br>+" + hallFishEsc(marked.length - 3) : "") + '</span>' : "") +
        (dayEvents.length ? '<span class="hall-fish-birthday-calendar__events">' + dayEvents.slice(0, 2).map(function (event) { return hallFishEsc(event.title); }).join("<br>") + (dayEvents.length > 2 ? "<br>+" + hallFishEsc(dayEvents.length - 2) : "") + '</span>' : "") +
      '</' + tag + '>'
    );
  }
  var upcomingAll = hallFishUpcomingBirthdays(rows).map(function (row) {
    return Object.assign({ kind: "birthday", title: row.nick || "Игрок" }, row);
  }).concat(hallFishUpcomingCalendarEvents(events).map(function (event) {
    return Object.assign({ kind: "event" }, event);
  })).sort(function (a, b) {
    return a.daysLeft - b.daysLeft || String(a.title || a.nick || "").localeCompare(String(b.title || b.nick || ""), "ru");
  });
  var yearEnd = new Date(year, 11, 31);
  yearEnd.setHours(23, 59, 59, 999);
  var filteredUpcoming = hallFishUpcomingFilter === "club"
    ? hallFishCalendarYearEvents(events, year).map(function (event) { return Object.assign({ kind: "event" }, event); })
    : upcomingAll.filter(function (row) {
    if (hallFishUpcomingFilter === "birthdays") {
      return row.kind === "birthday" && Number(row.daysLeft) >= 0 && Number(row.daysLeft) <= 365;
    }
    return true;
  });
  var upcomingUntilYearEnd = filteredUpcoming.filter(function (row) {
    return row.nextDate && row.nextDate <= yearEnd;
  });
  var showAllBirthdays = hallFishUpcomingFilter === "birthdays";
  var canShowMore = !showAllBirthdays && upcomingUntilYearEnd.length > 10;
  var upcoming = showAllBirthdays
    ? filteredUpcoming
    : (hallFishUpcomingExpanded ? upcomingUntilYearEnd : filteredUpcoming.slice(0, 10));
  var upcomingTabs = [
    { key: "all", label: "Все ближайшие события" },
    { key: "birthdays", label: "Дни рождения" },
    { key: "club", label: "Праздники клуба" },
  ];
  var upcomingHtml = upcoming.length
    ? upcoming.map(function (row) {
        var label = hallFishCalendarRelativeLabel(Number(row.daysLeft) || 0);
        if (row.kind === "event") {
          var detailRows = [{ kind: "event", title: row.title, meta: "Праздник клуба", note: row.note || "" }];
          return '<button type="button" class="hall-fish-birthday-next__row hall-fish-birthday-next__row--event" data-hall-fish-calendar-date="' + hallFishEsc(row.date) + '" data-hall-fish-calendar-details="' + hallFishEsc(hallFishEncodeData(detailRows)) + '" aria-label="' + hallFishEsc("Открыть событие " + row.title) + '">' +
            '<strong>' + hallFishEsc(row.title) + '</strong>' +
            '<span>' + hallFishEsc(row.nextDate.toLocaleDateString("ru-RU", { day: "numeric", month: "long" })) + ' · ' + hallFishEsc(label) + '</span>' +
          '</button>';
        }
        var userId = String(row.accountId || "").trim();
        var name = row.nick || "Игрок";
        var ageText = hallFishBirthdayAgeText(row, row.nextDate, now);
        var attrs = userId
          ? ' data-user-id="' + hallFishEsc(userId) + '" data-user-name="' + hallFishEsc(name) + '" data-user-level=""'
          : ' disabled aria-disabled="true"';
        var birthDateValue = String(row.birthYear) + "-" + String(row.month).padStart(2, "0") + "-" + String(row.day).padStart(2, "0");
        var adminEdit = canManage && userId
          ? '<span class="hall-fish-birthday-next__edit" role="button" tabindex="0" data-hall-fish-birthday-edit="' + hallFishEsc(userId) + '" data-hall-fish-birthday-name="' + hallFishEsc(name) + '" data-hall-fish-birthday-value="' + hallFishEsc(birthDateValue) + '" aria-label="Изменить дату рождения ' + hallFishEsc(name) + '">✎</span>'
          : '';
        return '<button type="button" class="hall-fish-birthday-next__row"' + attrs + ' aria-label="' + hallFishEsc("Открыть профиль " + name) + '">' +
          '<span class="hall-fish-birthday-next__main">' +
            '<strong>' + hallFishEsc(row.nick) + '</strong>' +
            '<span>' + hallFishEsc(hallFishFormatBirthdayDate(row, row.nextDate.getFullYear())) + ' · ' + hallFishEsc(label) + '</span>' +
          '</span>' +
          (ageText ? '<span class="hall-fish-birthday-next__age">' + hallFishEsc(ageText) + '</span>' : '') +
          adminEdit +
        '</button>';
      }).join("")
    : '<div class="hall-fish-modal__notice hall-fish-modal__notice--compact">' + (hallFishUpcomingFilter === "club" ? "Ближайших праздников клуба нет." : "Ближайших событий нет.") + '</div>';
  var upcomingMoreHtml = canShowMore
    ? '<button type="button" class="hall-fish-birthday-next__more" data-hall-fish-upcoming-more aria-expanded="' + (hallFishUpcomingExpanded ? "true" : "false") + '">' + (hallFishUpcomingExpanded ? "Свернуть" : "Еще") + '</button>'
    : "";
  return '<div class="hall-fish-birthdays">' +
    '<div class="hall-fish-birthday-calendar">' +
      '<div class="hall-fish-birthday-calendar__head">' +
        '<button type="button" class="hall-fish-birthday-calendar__nav" data-hall-fish-calendar-month="-1" aria-label="Предыдущий месяц">‹</button>' +
        '<div class="hall-fish-birthday-calendar__title">' + hallFishEsc(viewDate.toLocaleDateString("ru-RU", { month: "long", year: "numeric" })) + '</div>' +
        '<button type="button" class="hall-fish-birthday-calendar__nav" data-hall-fish-calendar-month="1" aria-label="Следующий месяц">›</button>' +
      '</div>' +
      '<div class="hall-fish-birthday-calendar__weekdays"><span>Пн</span><span>Вт</span><span>Ср</span><span>Чт</span><span>Пт</span><span>Сб</span><span>Вс</span></div>' +
      '<div class="hall-fish-birthday-calendar__grid">' + cells.join("") + '</div>' +
    '</div>' +
    '<section class="hall-fish-birthday-next">' +
      '<h4 class="hall-fish-achievement-section__title">Ближайшие события</h4>' +
      '<div class="hall-fish-birthday-next__tabs" role="tablist" aria-label="Фильтр ближайших событий">' +
        upcomingTabs.map(function (tab) {
          var active = hallFishUpcomingFilter === tab.key;
          return '<button type="button" class="hall-fish-birthday-next__tab' + (active ? " hall-fish-birthday-next__tab--active" : "") + '" data-hall-fish-upcoming-filter="' + hallFishEsc(tab.key) + '" role="tab" aria-selected="' + (active ? "true" : "false") + '">' + hallFishEsc(tab.label) + '</button>';
        }).join("") +
      '</div>' +
      upcomingHtml +
      upcomingMoreHtml +
    '</section>' +
  '</div>';
}

function hallFishClearProfileLoadingRows() {
  if (hallFishProfileLoadingTimer) {
    clearTimeout(hallFishProfileLoadingTimer);
    hallFishProfileLoadingTimer = null;
  }
  if (hallFishProfileLoadingObserver) {
    try {
      hallFishProfileLoadingObserver.disconnect();
    } catch (eHallFishDisconnect) {}
    hallFishProfileLoadingObserver = null;
  }
  document.querySelectorAll(".hall-fish-level-row--loading,.hall-fish-birthday-next__row--loading").forEach(function (row) {
    row.classList.remove("hall-fish-level-row--loading");
    row.classList.remove("hall-fish-birthday-next__row--loading");
    row.removeAttribute("aria-busy");
    row.disabled = false;
    var level = row.querySelector(".hall-fish-level-row__level");
    if (level && level.dataset.originalText) {
      level.textContent = level.dataset.originalText;
      delete level.dataset.originalText;
    }
  });
}

function hallFishSetProfileRowLoading(row) {
  if (!row) return;
  hallFishClearProfileLoadingRows();
  var level = row.querySelector(".hall-fish-level-row__level");
  if (level && !level.dataset.originalText) level.dataset.originalText = level.textContent || "";
  if (level) level.textContent = "Загрузка...";
  row.classList.add("hall-fish-level-row--loading");
  if (row.classList && row.classList.contains("hall-fish-birthday-next__row")) row.classList.add("hall-fish-birthday-next__row--loading");
  row.setAttribute("aria-busy", "true");
  row.disabled = true;
  hallFishProfileLoadingTimer = setTimeout(hallFishClearProfileLoadingRows, 10000);
}

function hallFishLevelFromRow(row) {
  if (!row) return "";
  var attr = String(row.getAttribute("data-user-level") || "").trim();
  if (attr) return attr;
  var level = row.querySelector(".hall-fish-level-row__level");
  var text = String((level && (level.dataset.originalText || level.textContent)) || "").trim();
  var match = text.match(/\d+/);
  return match && match[0] ? match[0] : "";
}

function hallFishClearLoadingWhenProfileOpens() {
  var modal = document.getElementById("chatUserModal");
  function isOpen() {
    return !!(modal && modal.classList.contains("chat-user-modal--open"));
  }
  if (isOpen()) {
    hallFishClearProfileLoadingRows();
    return;
  }
  if (modal && typeof MutationObserver !== "undefined") {
    hallFishProfileLoadingObserver = new MutationObserver(function () {
      if (isOpen()) hallFishClearProfileLoadingRows();
    });
    hallFishProfileLoadingObserver.observe(modal, { attributes: true, attributeFilter: ["class", "aria-hidden"] });
  }
}

function hallFishAchievementDetailTitleHtml(title) {
  var text = String(title || "").trim();
  var match = text.match(/^([\d\s]+₽)(\s*·\s*.+)?$/);
  if (!match) return hallFishEsc(text || "Запись");
  return '<span class="hall-fish-achievement-detail__amount">' + hallFishEsc(match[1]) + '</span>' +
    (match[2] ? hallFishEsc(match[2]) : "");
}

function hallFishStatusFishLevel(level) {
  if (typeof pokerProfileStatusFishLevel === "function") return pokerProfileStatusFishLevel(level);
  var n = parseInt(level, 10);
  if (!isFinite(n) || n < 1) n = 1;
  return Math.min(100, n);
}

function hallFishStatusFishSrc(level) {
  if (typeof pokerProfileStatusFishSrc === "function") return pokerProfileStatusFishSrc(level);
  var fishLevel = hallFishStatusFishLevel(level);
  return "./assets/profile-status-fish-level-" + (fishLevel < 10 ? "0" : "") + fishLevel + ".png";
}

function hallFishEnsureProfileModal() {
  if (typeof window.openChatUserModalById === "function" && window.openChatUserModalById.__pokerFallback !== true) return true;
  if (typeof initChatUserModals !== "function") return false;
  if (!document.getElementById("chatUserModal")) return false;
  initChatUserModals({
    base: hallFishGetApiBase(),
    tg: window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : null,
  });
  return typeof window.openChatUserModalById === "function" && window.openChatUserModalById.__pokerFallback !== true;
}

function hallFishEnsureProfileModalReady() {
  if (typeof window.pokerEnsureLazyDomains !== "function" ||
      typeof window.pokerEnsureGlobalModalsHtml !== "function") return Promise.resolve(false);
  return Promise.all([
    Promise.resolve(window.pokerEnsureLazyDomains(["public-player"])),
    Promise.resolve(window.pokerEnsureGlobalModalsHtml()),
  ]).then(function () {
    return hallFishEnsureProfileModal();
  }).catch(function () {
    return false;
  });
}

var hallTop2026ProfileLookupCache = {};

function hallTop2026ProfileFromLevelRows(nick, rows) {
  var key = hallFishNormalizeNick(nick).toLocaleLowerCase("ru-RU");
  var match = (Array.isArray(rows) ? rows : []).find(function (row) {
    return [row && row.name, row && row.pokerPlusNickname].some(function (name) {
      return hallFishNormalizeNick(name).toLocaleLowerCase("ru-RU") === key;
    });
  });
  var userId = String(match && match.accountId || "").trim();
  if (!userId) return null;
  return {
    userId: userId,
    name: String(match.name || match.pokerPlusNickname || nick).trim() || nick,
  };
}

function hallTop2026FindProfileByNick(nick) {
  var cleanNick = String(nick || "").replace(/^@+/, "").trim();
  var cacheKey = cleanNick.toLocaleLowerCase("ru-RU");
  if (!cleanNick) return Promise.resolve(null);
  if (hallTop2026ProfileLookupCache[cacheKey]) return hallTop2026ProfileLookupCache[cacheKey];
  hallTop2026ProfileLookupCache[cacheKey] = hallFishLoadRows().catch(function () {
    return hallFishRatingRowsCache || hallFishReadRowsSessionCache() || [];
  }).then(function (rows) {
    var knownProfile = hallTop2026ProfileFromLevelRows(cleanNick, rows);
    if (knownProfile) return knownProfile;
    var base = hallFishGetApiBase();
    if (!base || typeof fetch !== "function") return null;
    var auth = typeof pokerApiAuthQuery === "function" ? pokerApiAuthQuery("&") : "";
    return hallFishFetch(
      base + "/api/users?ratingNick=" + encodeURIComponent(cleanNick) + auth,
      { cache: "no-store" }
    ).then(function (response) {
      if (!response.ok) return null;
      return response.json();
    }).then(function (data) {
      var userId = String(data && (data.userId || data.chatUserId || data.dtId || data.id) || "").trim();
      if (!userId) return null;
      return {
        userId: userId,
        name: String(data.name || data.displayName || cleanNick).trim() || cleanNick,
      };
    });
  }).catch(function () {
    return null;
  }).then(function (profile) {
    if (!profile) delete hallTop2026ProfileLookupCache[cacheKey];
    return profile;
  });
  return hallTop2026ProfileLookupCache[cacheKey];
}

function hallTop2026OpenProfileRow(row) {
  var nickEl = row && row.querySelector(".winter-rating__single-top-nick");
  var nick = String(nickEl && nickEl.textContent || "").trim();
  if (!nick || row.getAttribute("data-hall-profile-loading") === "1") return;
  row.setAttribute("data-hall-profile-loading", "1");
  row.setAttribute("aria-busy", "true");
  Promise.all([hallTop2026FindProfileByNick(nick), hallFishEnsureProfileModalReady()]).then(function (parts) {
    var profile = parts[0];
    if (!profile || !parts[1] || typeof window.openChatUserModalById !== "function") return;
    window.openChatUserModalById(profile.userId, profile.name || nick, null, { ratingNick: nick });
  }).finally(function () {
    row.removeAttribute("data-hall-profile-loading");
    row.removeAttribute("aria-busy");
  });
}

function initHallTop2026ProfileRows() {
  var list = document.getElementById("hallFameSingleTopList");
  if (!list || list.getAttribute("data-hall-profile-bound") === "1") return;
  function markStaticRowsInteractive() {
    Array.prototype.forEach.call(list.querySelectorAll(".winter-rating__single-top-item"), function (row) {
      if (row.querySelector("button")) return;
      row.setAttribute("tabindex", "0");
      row.setAttribute("role", "button");
      var nickEl = row.querySelector(".winter-rating__single-top-nick");
      if (nickEl) row.setAttribute("aria-label", "Открыть профиль " + String(nickEl.textContent || "Игрок").trim());
    });
  }
  list.setAttribute("data-hall-profile-bound", "1");
  list.addEventListener("click", function (event) {
    var row = event.target && event.target.closest ? event.target.closest(".winter-rating__single-top-item") : null;
    if (!row || !list.contains(row)) return;
    event.preventDefault();
    event.stopPropagation();
    hallTop2026OpenProfileRow(row);
  }, true);
  list.addEventListener("keydown", function (event) {
    var row = event.target && event.target.closest ? event.target.closest(".winter-rating__single-top-item") : null;
    if (!row || !list.contains(row) || (event.key !== "Enter" && event.key !== " ")) return;
    event.preventDefault();
    event.stopPropagation();
    hallTop2026OpenProfileRow(row);
  }, true);
  markStaticRowsInteractive();
  if (typeof MutationObserver === "function") {
    new MutationObserver(markStaticRowsInteractive).observe(list, { childList: true, subtree: true });
  }
}

function hallFishPrefetchProfile(userId) {
  var id = String(userId || "").trim();
  if (!id || hallFishPrefetchedProfiles[id]) return;
  var base = hallFishGetApiBase();
  if (!base || typeof fetch !== "function") return;
  if (typeof pokerApiAuthQuery !== "function") return;
  hallFishPrefetchedProfiles[id] = true;
  hallFishFetch(base + "/api/users?userId=" + encodeURIComponent(id) + pokerApiAuthQuery("&"), { cache: "default" })
    .then(function (r) { return r.json(); })
    .then(function (data) {
      try {
        if (data && data.ok && typeof sessionStorage !== "undefined") {
          sessionStorage.setItem("poker_chat_user_profile_v2:" + encodeURIComponent(id), JSON.stringify({ ts: Date.now(), data: data }));
        }
      } catch (eProfilePrefetchCache) {}
    })
    .catch(function () {});
}

function hallFishPrefetchTopProfiles(rows) {
  if (!Array.isArray(rows) || !rows.length) return;
  rows.slice(0, 4).forEach(function (row, index) {
    setTimeout(function () {
      hallFishPrefetchProfile(row && row.accountId);
    }, 350 + index * 180);
  });
}

function hallFitRosterNames(root, settled) {
  if (!root || !root.isConnected) return;
  if (!settled) {
    requestAnimationFrame(function () {
      document.fonts.ready.then(function () { hallFitRosterNames(root, true); });
    });
  }
  var names = root.querySelectorAll(".hall-fish-level-list .hall-fish-level-row--premium .hall-fish-level-row__name");
  names.forEach(function (name) { name.style.removeProperty("--nick-fit"); });
  var changes = [];
  names.forEach(function (name) {
    var width = name.clientWidth;
    if (width && name.scrollWidth > width) {
      changes.push([name, Math.max(0.62, (width - 2) / name.scrollWidth)]);
    }
  });
  changes.forEach(function (pair) {
    pair[0].style.setProperty("--nick-fit", pair[1]);
  });
}

function hallFishSetModalState(message, rows, currentIds) {
  hallFishDetachEmbeddedVote();
  var modal = hallFishEnsureModal();
  var subtitle = document.getElementById("hallFishRatingSubtitle");
  var myRank = document.getElementById("hallFishRatingMyRank");
  var body = document.getElementById("hallFishRatingBody");
  hallFishSetSubtitle(subtitle);
  hallFishUpdateTabs("levels");
  hallFishLevelCurrentIds = Array.isArray(currentIds) ? currentIds.slice() : [];
  if (myRank) {
    myRank.hidden = false;
    myRank.textContent = rows ? hallFishMyRankText(rows, currentIds) : "Ваш рейтинг —/—";
  }
  if (body) body.innerHTML = rows ? hallFishRenderRows(rows, currentIds) : hallFishRenderLevelSkeleton();
  var find = modal.querySelector("[data-roster-find]");
  if (find) {
    modal.querySelector("[data-roster-total]").textContent = rows ? rows.length : "";
    find.disabled = !rows;
    find.setAttribute("aria-expanded", String(!!hallFishLevelSearchQuery));
    find.onclick = function () {
      var input = body.querySelector("[data-hall-fish-level-search]");
      if (!input) return;
      var open = find.getAttribute("aria-expanded") !== "true";
      find.setAttribute("aria-expanded", String(open));
      body.scrollTop = 0;
      if (open) input.focus();
      else if (input.value) {
        input.value = "";
        input.dispatchEvent(new Event("input", {bubbles:true}));
      }
    };
  }
  if (rows) hallFishPrefetchTopProfiles(rows);
  if (hallRosterMotion) hallRosterMotion.refresh();
  if (body && window.pokerHydrateGarageHall) window.pokerHydrateGarageHall(body);
    if (body && window.pokerHydrateLevelHonors) window.pokerHydrateLevelHonors(body);
  modal.hidden = false;
  if (rows) hallFitRosterNames(body);
  if (document.body) document.body.classList.add("player-crm-dialog-modal-open");
}

async function hallFishMountMonthlyCharacter(body) {
  var slot = body.querySelector('.month-podium__portrait');
  var auth = window.__pokerTelegramAuth;
  if (!slot || !auth || !(auth.status === 'verified' || auth.adminAccess)) return;
  try {
    var id = slot.dataset.leaderId;
    if (!id) {
      var profile = await hallTop2026FindProfileByNick(slot.dataset.leaderNick);
      id = profile && profile.userId;
    }
    if (!id || !slot.isConnected) return;
    if (!window.pokerGarageHallMediaHtml) await window.pokerEnsureScriptDomains(['news-portraits']);
    if (!slot.isConnected) return;
    var media = window.pokerGarageHallMediaHtml(id, {characterOnly:true});
    if (!media) return;
    slot.insertAdjacentHTML('beforeend', media);
    window.pokerHydrateGarageHall(slot);
  } catch (_) {
    // The standard Villa character stays visible if the profile cannot be loaded.
  }
}

// The tournament totals, billiards and nards arrive separately. Keep the
// existing shelves (and decoded images) mounted while their captions settle.
function hallFishPaintAchievements(body, html) {
  var current = body.firstElementChild;
  if (current && current.hallRenderedHtml === html) return;
  var overview = '.hall-fish-achievements:not(.hall-fish-achievements--detail)';
  if (current && current.matches(overview)) {
    var template = document.createElement('template');
    template.innerHTML = html;
    var next = template.content.firstElementChild;
    if (next && next.matches(overview)) {
      var featured = '.hall-fish-achievement-card--featured';
      var updateLeader = current.hallLeaderHtml !== next.querySelector(featured).innerHTML;
      // The order of the eight shelves is fixed by hallFishRenderAchievementRows.
      var selector = '.hall-fish-achievement-period, .club-award-copy, .club-award-art .hall-fish-trophy-prize, .club-award-tops > div, .hall-fish-win-tops__column > :last-child, .hall-fish-win-summary';
      var oldNodes = current.querySelectorAll(selector);
      var newNodes = next.querySelectorAll(selector);
      if (oldNodes.length === newNodes.length) {
        oldNodes.forEach(function (node, i) {
          if (!node.isEqualNode(newNodes[i])) node.replaceWith(newNodes[i]);
        });
        if (updateLeader) {
          current.hallLeaderHtml = next.querySelector(featured).innerHTML;
          current.querySelector(featured).replaceWith(next.querySelector(featured));
          hallFishMountMonthlyCharacter(body);
        }
        current.hallRenderedHtml = html;
        return;
      }
    }
  }
  body.innerHTML = html;
  var root = body.firstElementChild;
  if (root) {
    root.hallRenderedHtml = html;
    var leader = root.querySelector('.hall-fish-achievement-card--featured');
    if (leader) root.hallLeaderHtml = leader.innerHTML;
  }
  hallFishMountMonthlyCharacter(body);
  if (window.pokerHydrateGarageHall) window.pokerHydrateGarageHall(body);
}

function hallFishSetAchievementState(message, data) {
  hallFishDetachEmbeddedVote();
  var modal = hallFishEnsureModal();
  var subtitle = document.getElementById("hallFishRatingSubtitle");
  var myRank = document.getElementById("hallFishRatingMyRank");
  var body = document.getElementById("hallFishRatingBody");
  hallFishSetSubtitle(subtitle);
  hallFishUpdateTabs("achievements");
  if (myRank) myRank.hidden = true;
  var scrollPositions = [];
  var bodyScrollTop = body ? body.scrollTop : 0;
  if (body) {
    [".hall-fish-achievement-tabs", ".hall-fish-day-hero-months"].forEach(function (selector) {
      var strip = body.querySelector(selector);
      if (strip) scrollPositions.push({ selector: selector, left: strip.scrollLeft });
    });
    hallFishPaintAchievements(body, data ? hallFishRenderAchievementRows(data) : hallFishRenderAchievementSkeleton());
  }
  modal.hidden = false;
  if (body) {
    scrollPositions.forEach(function (position) {
      var strip = body.querySelector(position.selector);
      if (strip) strip.scrollLeft = position.left;
    });
    body.scrollTop = bodyScrollTop;
  }
  if (document.body) document.body.classList.add("player-crm-dialog-modal-open");
}

function hallFishSetBirthdaysState(message, rows, events) {
  if (!hallFishCalendarEnabled) return;
  hallFishDetachEmbeddedVote();
  var modal = hallFishEnsureModal();
  var subtitle = document.getElementById("hallFishRatingSubtitle");
  var myRank = document.getElementById("hallFishRatingMyRank");
  var body = document.getElementById("hallFishRatingBody");
  hallFishSetSubtitle(subtitle);
  hallFishUpdateTabs("birthdays");
  if (Array.isArray(rows) && (hallFishBirthdayRows(rows).length || !hallFishBirthdayRenderedRows)) {
    hallFishBirthdayRenderedRows = rows;
  }
  if (myRank) myRank.hidden = true;
  if (body) body.innerHTML = rows ? hallFishRenderBirthdays(rows, events || hallFishCalendarEventsCache || []) : hallFishRenderBirthdaysSkeleton();
  modal.hidden = false;
  if (document.body) document.body.classList.add("player-crm-dialog-modal-open");
}

function hallFishSetSngFinalistsState(rows) {
  hallFishDetachEmbeddedVote();
  var modal = hallFishEnsureModal();
  var myRank = document.getElementById("hallFishRatingMyRank");
  var body = document.getElementById("hallFishRatingBody");
  hallFishUpdateTabs("sng");
  if (myRank) myRank.hidden = true;
  if (body) body.innerHTML = rows ? hallFishRenderSngFinalists(rows) : hallFishRenderLevelSkeleton();
  modal.hidden = false;
  if (document.body) document.body.classList.add("player-crm-dialog-modal-open");
}

function hallFishMoveCalendarMonth(delta) {
  var d = parseInt(delta, 10);
  if (!d) return;
  hallFishCalendarMonthOffset += d;
  hallFishSetBirthdaysState("", hallFishBirthdayRenderedRows || hallFishBirthdayRowsCache || hallFishReadBirthdaysSessionCache() || [], hallFishCalendarEventsCache || hallFishReadCalendarEventsLocal());
}

function hallFishSetUpcomingFilter(filter) {
  var next = String(filter || "all").trim();
  var body = document.getElementById("hallFishRatingBody");
  var anchor = body ? body.querySelector(".hall-fish-birthday-next") : null;
  var anchorViewportOffset = anchor && body ? anchor.offsetTop - body.scrollTop : null;
  hallFishUpcomingFilter = next === "birthdays" || next === "club" ? next : "all";
  hallFishUpcomingExpanded = false;
  hallFishSetBirthdaysState("", hallFishBirthdayRenderedRows || hallFishBirthdayRowsCache || hallFishReadBirthdaysSessionCache() || [], hallFishCalendarEventsCache || hallFishReadCalendarEventsLocal());
  body = document.getElementById("hallFishRatingBody");
  anchor = body ? body.querySelector(".hall-fish-birthday-next") : null;
  if (body && anchor && anchorViewportOffset !== null) body.scrollTop = Math.max(0, anchor.offsetTop - anchorViewportOffset);
}

function hallFishToggleUpcomingExpanded() {
  var body = document.getElementById("hallFishRatingBody");
  var anchor = body ? body.querySelector(".hall-fish-birthday-next") : null;
  var anchorViewportOffset = anchor && body ? anchor.offsetTop - body.scrollTop : null;
  hallFishUpcomingExpanded = !hallFishUpcomingExpanded;
  hallFishSetBirthdaysState("", hallFishBirthdayRenderedRows || hallFishBirthdayRowsCache || hallFishReadBirthdaysSessionCache() || [], hallFishCalendarEventsCache || hallFishReadCalendarEventsLocal());
  body = document.getElementById("hallFishRatingBody");
  anchor = body ? body.querySelector(".hall-fish-birthday-next") : null;
  if (body && anchor && anchorViewportOffset !== null) body.scrollTop = Math.max(0, anchor.offsetTop - anchorViewportOffset);
}

function hallFishUpdateTabs(activeTab) {
  if (activeTab !== "levels" && hallRosterMotion) hallRosterMotion.stop();
  hallFishActiveTab = ["achievements", "vote", "sng"].indexOf(activeTab) >= 0 ? activeTab : "levels";
  var modal = hallFishEnsureModal();
  var panel = modal ? modal.querySelector(".hall-fish-modal__panel") : null;
  if (panel) {
    panel.classList.toggle("hall-fish-modal__panel--achievements", hallFishActiveTab === "achievements");
    panel.classList.toggle("hall-fish-modal__panel--birthdays", hallFishActiveTab === "birthdays");
    panel.classList.toggle("hall-fish-modal__panel--sng", hallFishActiveTab === "sng");
    panel.classList.toggle("hall-fish-modal__panel--vote", hallFishActiveTab === "vote");
    panel.classList.toggle("hall-fish-modal__panel--levels", hallFishActiveTab === "levels");
  }
  document.querySelectorAll("[data-hall-fish-tab]").forEach(function (tab) {
    var isActive = tab.getAttribute("data-hall-fish-tab") === hallFishActiveTab;
    tab.classList.toggle("hall-fish-modal__tab--active", isActive);
    tab.setAttribute("aria-selected", isActive ? "true" : "false");
  });
}

function hallFishDetachEmbeddedVote() {
  if (typeof window.pokerUnmountClubChoiceVoteInline === "function") {
    window.pokerUnmountClubChoiceVoteInline();
    return;
  }
  var embedded = document.querySelector(".club-choice-vote-modal--embedded");
  if (!embedded) return;
  embedded.classList.remove("club-choice-vote-modal--embedded", "club-choice-vote-modal--open");
  document.body.appendChild(embedded);
}

function openHallFishVoteTab() {
  var modal = hallFishEnsureModal();
  var body = document.getElementById("hallFishRatingBody");
  var myRank = document.getElementById("hallFishRatingMyRank");
  hallFishUpdateTabs("vote");
  if (myRank) myRank.hidden = true;
  if (body) body.innerHTML = '<div class="hall-fish-modal__notice">Загружаем голосования…</div>';
  modal.hidden = false;
  if (document.body) document.body.classList.add("player-crm-dialog-modal-open");
  var ready = typeof window.pokerEnsureLazyDomains === "function"
    ? window.pokerEnsureLazyDomains(["home-widget-club-choice"], { styles: true, scripts: true })
    : Promise.resolve();
  Promise.resolve(ready).then(function () {
    if (hallFishActiveTab !== "vote") return;
    var currentBody = document.getElementById("hallFishRatingBody");
    if (!currentBody || typeof window.pokerMountClubChoiceVoteInline !== "function") throw new Error("vote-inline-unavailable");
    currentBody.innerHTML = "";
    if (!window.pokerMountClubChoiceVoteInline(currentBody)) throw new Error("vote-inline-mount-failed");
  }).catch(function () {
    if (hallFishActiveTab === "vote" && body) {
      body.innerHTML = '<div class="hall-fish-modal__notice">Не удалось загрузить голосования. Попробуйте ещё раз позже.</div>';
    }
  });
}

function openHallFishSngFinalistsTab() {
  hallFishSetSngFinalistsState(null);
  hallFishLoadRows()
    .then(function (rows) {
      hallFishSetSngFinalistsState(Array.isArray(rows) ? rows : []);
    })
    .catch(function () {
      var body = document.getElementById("hallFishRatingBody");
      hallFishUpdateTabs("sng");
      if (body) body.innerHTML = '<div class="hall-fish-modal__notice">Не удалось загрузить финалистов. Попробуйте ещё раз позже.</div>';
    });
}

function hallFishCloseModal() {
  if (hallRosterMotion) hallRosterMotion.stop();
  hallFishAchievementDetailsOpen=false;
  hallFishDetachEmbeddedVote();
  hallFishClearProfileLoadingRows();
  var modal = document.getElementById("hallFishRatingModal");
  if (modal) modal.hidden = true;
  if (document.body) document.body.classList.remove("player-crm-dialog-modal-open");
  document.dispatchEvent(new CustomEvent("poker:hall-fish-close"));
}

function hallFishLoadRows() {
  if (hallFishRatingRowsCache) {
    var memoryRows = hallFishRatingRowsCache;
    hallFishFetchRows()
      .then(function (freshRows) {
        hallFishRefreshVisibleRows(freshRows);
      })
      .catch(function () {});
    return Promise.resolve(memoryRows);
  }
  var cachedRows = hallFishReadRowsSessionCache();
  if (cachedRows) {
    hallFishRatingRowsCache = cachedRows;
    hallFishFetchRows()
      .then(function (freshRows) {
        hallFishRefreshVisibleRows(freshRows);
      })
      .catch(function () {});
    return Promise.resolve(cachedRows);
  }
  return hallFishFetchRows();
}

function hallFishLoadBirthdayRows(forceRefresh) {
  if (!hallFishCalendarEnabled) return Promise.resolve([]);
  if (!forceRefresh && hallFishBirthdayRowsCache) {
    var memoryRows = hallFishBirthdayRowsCache;
    hallFishLoadBirthdayRows(true)
      .then(function (freshRows) { hallFishRefreshVisibleRows(freshRows); })
      .catch(function () {});
    return Promise.resolve(memoryRows);
  }
  if (hallFishBirthdayRowsPromise) return hallFishBirthdayRowsPromise;
  var cachedRows = forceRefresh ? null : hallFishReadBirthdaysSessionCache();
  if (cachedRows) {
    hallFishBirthdayRowsCache = cachedRows;
    hallFishLoadBirthdayRows(true)
      .then(function (freshRows) { hallFishRefreshVisibleRows(freshRows); })
      .catch(function () {});
    return Promise.resolve(cachedRows);
  }
  var base = hallFishGetApiBase();
  if (!base) return hallFishLoadRows();
  hallFishBirthdayRowsPromise = hallFishFetch(base + "/api/public-player-directory?publicBirthdays=1&_t=" + Date.now(), { cache: "no-store" })
    .then(function (r) { return r.json(); })
    .then(function (data) {
      if (!data || !data.ok || !Array.isArray(data.birthdayRows)) throw new Error((data && data.error) || "bad-response");
      hallFishBirthdayRowsCache = data.birthdayRows;
      hallFishWriteBirthdaysSessionCache(hallFishBirthdayRowsCache);
      return hallFishBirthdayRowsCache;
    })
    .catch(function () {
      return hallFishLoadRows();
    })
    .finally(function () {
      hallFishBirthdayRowsPromise = null;
    });
  return hallFishBirthdayRowsPromise;
}

function hallFishLoadCalendarEvents() {
  if (!hallFishCalendarEnabled) return Promise.resolve([]);
  if (hallFishCalendarEventsCache) return Promise.resolve(hallFishCalendarEventsCache);
  if (hallFishCalendarEventsPromise) return hallFishCalendarEventsPromise;
  var base = hallFishGetApiBase();
  if (!base) {
    hallFishCalendarEventsCache = hallFishReadCalendarEventsLocal();
    return Promise.resolve(hallFishCalendarEventsCache);
  }
  hallFishCalendarEventsPromise = hallFishFetch(base + "/api/club-calendar-events?_t=" + Date.now(), { cache: "no-store" })
    .then(function (r) { return r.json(); })
    .then(function (data) {
      if (!data || !data.ok || !Array.isArray(data.events)) throw new Error((data && data.error) || "bad-response");
      hallFishCalendarEventsCache = hallFishSanitizeCalendarEvents(data.events);
      hallFishWriteCalendarEventsLocal(hallFishCalendarEventsCache);
      return hallFishCalendarEventsCache;
    })
    .catch(function () {
      hallFishCalendarEventsCache = hallFishReadCalendarEventsLocal();
      return hallFishCalendarEventsCache;
    })
    .finally(function () {
      hallFishCalendarEventsPromise = null;
    });
  return hallFishCalendarEventsPromise;
}

function hallFishSaveCalendarEvents(events) {
  if (!hallFishCalendarEnabled) return Promise.resolve([]);
  var sanitized = hallFishSanitizeCalendarEvents(events);
  var base = hallFishGetApiBase();
  hallFishCalendarEventsCache = sanitized;
  hallFishWriteCalendarEventsLocal(sanitized);
  if (!base || typeof pokerApiAuthJsonBody !== "function") return Promise.resolve(sanitized);
  return hallFishFetch(base + "/api/club-calendar-events", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(pokerApiAuthJsonBody({ events: sanitized })),
  }, 9000)
    .then(function (r) { return r.json(); })
    .then(function (data) {
      if (!data || !data.ok || !Array.isArray(data.events)) throw new Error((data && data.error) || "bad-response");
      hallFishCalendarEventsCache = hallFishSanitizeCalendarEvents(data.events);
      hallFishWriteCalendarEventsLocal(hallFishCalendarEventsCache);
      return hallFishCalendarEventsCache;
    });
}

function hallFishLoadClubChoiceAchievementRows() {
  var base = hallFishGetApiBase();
  if (!base) return Promise.resolve([]);
  return hallFishFetch(base + "/api/club-choice-vote?mode=achievements", { cache: "default" })
    .then(function (r) { return r.json(); })
    .then(function (data) {
      return data && data.ok && Array.isArray(data.rows) ? data.rows : [];
    })
    .catch(function () {
      return Array.isArray(window.POKER_CLUB_CHOICE_ACHIEVEMENTS) ? window.POKER_CLUB_CHOICE_ACHIEVEMENTS : [];
    });
}

function hallFishLoadSngChampionAchievementRows() {
  return Promise.resolve(window.pokerSavedSngAchievementRows());
}

function hallFishLoadReferralRows() {
  var base = hallFishGetApiBase();
  var hasCred = typeof pokerApiHasCredential === "function" && pokerApiHasCredential();
  if (!base || !hasCred || typeof pokerApiAuthQuery !== "function") return Promise.resolve([]);
  return hallFishFetch(base + "/api/referrals" + pokerApiAuthQuery("?") + "&_t=" + Date.now(), { cache: "no-store" })
    .then(function (r) { return r.json(); })
    .then(function (data) {
      return data && data.ok ? hallFishReferralsRows(data) : [];
    })
    .catch(function () { return []; });
}

function hallFishAchievementRatingDataReady() {
  return typeof WINTER_RATING_TOURNAMENTS_BY_DATE !== "undefined" &&
    (typeof SPRING_RATING_TOURNAMENTS_BY_DATE !== "undefined" || !!window.pokerAchievementHistory) &&
    typeof SUMMER_RATING_TOURNAMENTS_BY_DATE !== "undefined";
}

function hallFishEnsureAchievementRatingData() {
  if (hallFishAchievementRatingDataReady()) return Promise.resolve(true);
  if (typeof window.pokerEnsureScriptDomains !== "function") return Promise.resolve(false);
  return Promise.resolve(window.pokerEnsureScriptDomains(["rating-winter", "achievement-history", "rating-summer"]))
    .then(function () { return hallFishAchievementRatingDataReady(); })
    .catch(function () { return hallFishAchievementRatingDataReady(); });
}

function hallFishEnsureLevelPlayerArtData() {
  if (typeof window.pokerGetSummerRatingPlayerArt === "function") return Promise.resolve(true);
  if (typeof window.pokerEnsureScriptDomains !== "function") return Promise.resolve(false);
  return Promise.resolve(window.pokerEnsureScriptDomains(["rating-summer"]))
    .then(function () { return typeof window.pokerGetSummerRatingPlayerArt === "function"; })
    .catch(function () { return typeof window.pokerGetSummerRatingPlayerArt === "function"; });
}

function hallFishLoadBilliardsAchievementRows() {
  var base=hallFishGetApiBase();
  var body=typeof pokerApiAuthJsonBody==='function'?pokerApiAuthJsonBody({action:'achievements'}):{action:'achievements'};
  body.action='achievements';
  return hallFishFetch(base+'/api/billiards',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}).then(function(r){if(!r.ok)throw Error('Billiards achievements unavailable');return r.json();}).then(function(data){return data.ok?data:{};}).catch(function(){return {};});
}

function hallFishLoadNardsAchievementRows() {
  var body=typeof pokerApiAuthJsonBody==='function'?pokerApiAuthJsonBody({action:'achievements'}):{action:'achievements'};body.action='achievements';
  return hallFishFetch(hallFishGetApiBase()+'/api/board-games',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}).then(function(r){if(!r.ok)throw Error('Nards achievements unavailable');return r.json();}).then(function(data){return data.ok?data:{};}).catch(function(){return {};});
}

function hallFishLoadAchievementRows() {
  if (hallFishAchievementRowsCache && hallFishAchievementRatingDataReady()) return Promise.resolve(hallFishAchievementRowsCache);
  if (hallFishAchievementRowsCache && hallFishAchievementRowsCache.pendingExtras) return Promise.resolve(hallFishAchievementRowsCache);
  if (hallFishAchievementRowsCache && !hallFishAchievementRatingDataReady()) hallFishAchievementRowsCache = null;
  if (hallFishAchievementRowsPromise) return hallFishAchievementRowsPromise;
  // Each game category can finish independently of unrelated services.
  var billiardsReady = hallFishLoadBilliardsAchievementRows();
  var nardsReady = hallFishLoadNardsAchievementRows();
  hallFishAchievementRowsPromise = Promise.all([
    hallFishEnsureAchievementRatingData(),
    hallFishLoadRows().catch(function () {
      return hallFishRatingRowsCache || hallFishReadRowsSessionCache() || [];
    })
  ]).then(function (parts) {
    var levelRows = parts[1];
    var data = hallFishAggregateTournamentAchievements(levelRows);
    data.pendingExtras = true;
    data.pendingCategories = {goldenBall:true,nardsKing:true,playerMonth:true};
    hallFishAchievementRowsCache = data;
    function repaint() {
      // A player-list refresh may invalidate the cache while this load is active.
      // Recover that cache, but never overwrite a newer load.
      if (hallFishAchievementRowsCache && hallFishAchievementRowsCache !== data) return;
      hallFishAchievementRowsCache = data;
      try { if (typeof hallFishRenderHomePlayerMonth === "function" && window.homeRewardRailStarted) hallFishRenderHomePlayerMonth(data); } catch (error) { console.error('[achievement-home]', error); }
      var modal = document.getElementById("hallFishRatingModal");
      if (modal && !modal.hidden && hallFishActiveTab === "achievements") {
        try { hallFishSetAchievementState("", data); } catch (error) { console.error('[achievement-render]', error); }
      }
    }
    function acceptCategory(key, result) {
      data[key] = result && result[key] || [];
      data.pendingCategories[key] = false;
      data.pendingExtras = data.pendingCategories.goldenBall || data.pendingCategories.nardsKing;
      data.pendingCategories.playerMonth = data.pendingExtras;
      repaint();
    }
    data.categoriesReady = Promise.all([
      billiardsReady.then(function(result){acceptCategory('goldenBall',result);},function(){acceptCategory('goldenBall',{});}),
      nardsReady.then(function(result){acceptCategory('nardsKing',result);},function(){acceptCategory('nardsKing',{});})
    ]);
    repaint();
    return data;
  }).finally(function () {
    hallFishAchievementRowsPromise = null;
  });
  return hallFishAchievementRowsPromise;
}

function openHallFishAchievementTab() {
  if (typeof window.pokerRecordSectionViewOpen === "function") window.pokerRecordSectionViewOpen("club-achievements");
  hallFishSetAchievementState("Загрузка…", hallFishAchievementRowsCache || undefined);
  hallFishLoadAchievementRows()
    .then(function (data) {
      var modal = document.getElementById("hallFishRatingModal");
      if (modal && !modal.hidden && hallFishActiveTab === "achievements") hallFishSetAchievementState("", data);
    })
    .catch(function () {
      var modal = document.getElementById("hallFishRatingModal");
      if (!modal || modal.hidden || hallFishActiveTab !== "achievements") return;
      var body = document.getElementById("hallFishRatingBody");
      var subtitle = document.getElementById("hallFishRatingSubtitle");
      var myRank = document.getElementById("hallFishRatingMyRank");
      hallFishSetSubtitle(subtitle);
      hallFishUpdateTabs("achievements");
      if (myRank) myRank.hidden = true;
      if (body) body.innerHTML = '<div class="hall-fish-modal__notice">Не удалось загрузить топы по ачивкам. Попробуйте ещё раз позже.</div>';
    });
}
window.openHallFishAchievementsModal = function (achievementKey) {
  var key = String(achievementKey || "").trim();
  hallFishAchievementDetailsOpen=!!key;
  if (key) hallFishActiveAchievementTab = key;
  openHallFishAchievementTab();
};

function hallFishShareAchievementTop(key, text) {
  var url = hallFishAchievementShareUrl(key);
  if (!url) {
    hallFameCopyDone(false);
    return;
  }
  var intro = text || hallFishAchievementShareLabel(key, "ачивка");
  var shareUrl = typeof pokerBuildTelegramShareUrlDialog === "function" ? pokerBuildTelegramShareUrlDialog(url, intro) : "";
  if (typeof window.tryTelegramWebAppExpandBurst === "function") window.tryTelegramWebAppExpandBurst();
  pokerTryPwaWebShare({ title: intro, text: intro + "\n" + url, url: url }).then(function (pwaOk) {
    if (pwaOk) return;
    var tg = window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : null;
    if (shareUrl && tg && tg.openTelegramLink) tg.openTelegramLink(shareUrl);
    else if (shareUrl && tg && tg.openLink) tg.openLink(shareUrl);
    else if (shareUrl) window.open(shareUrl, "_blank", "noopener,noreferrer");
  });
}

function openHallFishBirthdaysTab() {
  if (!hallFishCalendarEnabled) return;
  hallFishSetBirthdaysState("Загрузка…");
  Promise.all([hallFishLoadBirthdayRows(), hallFishLoadCalendarEvents()])
    .then(function (parts) {
      hallFishSetBirthdaysState("", parts[0], parts[1]);
    })
    .catch(function () {
      var body = document.getElementById("hallFishRatingBody");
      var subtitle = document.getElementById("hallFishRatingSubtitle");
      var myRank = document.getElementById("hallFishRatingMyRank");
      hallFishSetSubtitle(subtitle);
      hallFishUpdateTabs("birthdays");
      if (myRank) myRank.hidden = true;
      if (body) body.innerHTML = '<div class="hall-fish-modal__notice">Не удалось загрузить дни рождения. Попробуйте ещё раз позже.</div>';
    });
}

function hallFishAddCalendarEvent(dateKey) {
  if (!hallFishCalendarEnabled) return;
  if (!hallFishCanManageCalendarEvents()) return;
  var parts = hallFishCalendarDateParts(dateKey);
  if (!parts) return;
  var label = (new Date(parts.year, parts.month - 1, parts.day)).toLocaleDateString("ru-RU", { day: "numeric", month: "long", year: "numeric" });
  var title = "";
  try {
    title = window.prompt("Событие на " + label, "");
  } catch (ePrompt) {
    title = "";
  }
  title = String(title || "").replace(/\s+/g, " ").trim();
  if (!title) return;
  var events = hallFishSanitizeCalendarEvents(hallFishCalendarEventsCache || hallFishReadCalendarEventsLocal());
  events.push({
    id: dateKey + ":" + Date.now(),
    date: dateKey,
    title: title,
    createdAt: Date.now(),
  });
  hallFishCalendarEventsCache = hallFishSanitizeCalendarEvents(events);
  hallFishSetBirthdaysState("", hallFishBirthdayRowsCache || hallFishReadBirthdaysSessionCache() || [], hallFishCalendarEventsCache);
  hallFishSaveCalendarEvents(hallFishCalendarEventsCache)
    .then(function (savedEvents) {
      hallFishSetBirthdaysState("", hallFishBirthdayRowsCache || hallFishReadBirthdaysSessionCache() || [], savedEvents);
    })
    .catch(function () {
      hallFishSetBirthdaysState("", hallFishBirthdayRowsCache || hallFishReadBirthdaysSessionCache() || [], hallFishCalendarEventsCache);
      try {
        window.alert("Не удалось сохранить событие на сервере. Оно временно осталось на этом устройстве.");
      } catch (eAlert) {}
    });
}

function hallFishEditPlayerBirthday(accountId, playerName, currentValue) {
  if (!hallFishCalendarEnabled) return;
  if (!hallFishCanManageCalendarEvents()) return;
  var targetId = String(accountId || "").trim();
  if (!targetId) return;
  var nextValue = "";
  try {
    nextValue = window.prompt("Дата рождения " + String(playerName || "игрока") + " (ГГГГ-ММ-ДД)", String(currentValue || ""));
  } catch (ePrompt) {
    return;
  }
  if (nextValue === null) return;
  nextValue = String(nextValue || "").trim();
  var parts = hallFishBirthDateParts(nextValue);
  if (!parts || parts.year < 1965 || parts.year > 2010 || !hallFishBirthdayDateForYear({ month: parts.month, day: parts.day }, parts.year)) {
    try { window.alert("Введите корректную дату в формате ГГГГ-ММ-ДД. Год — от 1965 до 2010."); } catch (eAlert) {}
    return;
  }
  var base = hallFishGetApiBase();
  if (!base || typeof pokerApiAuthJsonBody !== "function") return;
  hallFishFetch(base + "/api/users", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(pokerApiAuthJsonBody({ targetUserId: targetId, birthDate: nextValue })),
  }, 9000)
    .then(function (r) {
      return r.json().then(function (data) {
        if (!r.ok || !data || data.ok === false) throw new Error((data && data.error) || "Ошибка сохранения");
        return data;
      });
    })
    .then(function () {
      hallFishBirthdayRowsCache = null;
      try { sessionStorage.removeItem(HALL_FISH_BIRTHDAYS_SESSION_CACHE_KEY); } catch (eCache) {}
      return hallFishLoadBirthdayRows(true);
    })
    .then(function (rows) {
      hallFishSetBirthdaysState("", rows, hallFishCalendarEventsCache || []);
    })
    .catch(function (err) {
      try { window.alert(err && err.message ? err.message : "Не удалось сохранить дату рождения"); } catch (eAlert) {}
    });
}

var hallFishLevelOpenSequence = 0;
// One observer and one occasional highlight for the entire open leaderboard.
var hallRosterMotion;
function hallStartRosterMotion(body) {
  if (hallRosterMotion) hallRosterMotion.stop();
  if (!body || !window.IntersectionObserver || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var seen = new Map(), lit = new Set(), visible = new Set(), idle, wave, scrolling = false, cursor = 0;
  function reveal() {
    visible.forEach(function (row) {
      if (!row.isConnected) return;
      var key = row.dataset.userId || row.dataset.userName;
      var now = performance.now();
      if (!seen.has(key)) seen.set(key, now);
      var elapsed = now - seen.get(key);
      if (elapsed < 800 && !row.classList.contains("roster-awake")) {
        row.style.setProperty("--roster-delay", -elapsed + "ms");
        row.classList.add("roster-awake");
      }
      if (!lit.has(key) && row.querySelector("[data-roster-vehicle][data-vehicle-renderer]")) {
        lit.add(key);
        row.classList.add("roster-lit");
      }
    });
  }
  function onVehicleReady() {
    if (!scrolling) reveal();
  }
  function onScroll() {
    scrolling = true;
    clearTimeout(idle);
    idle = setTimeout(function () { scrolling = false; reveal(); }, 180);
  }
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.intersectionRatio >= .45) visible.add(entry.target);
      else visible.delete(entry.target);
    });
    if (!scrolling) reveal();
  }, {root:body, threshold:.45});
  function refresh() {
    observer.disconnect();
    visible.clear();
    body.querySelectorAll(".hall-fish-level-list .hall-fish-level-row--premium").forEach(function (row) {
      observer.observe(row);
    });
  }
  function highlight() {
    if (!scrolling && !document.hidden && !document.querySelector("dialog[open]")) {
      var bars = Array.from(visible).map(function (row) {
        return row.querySelector(".hall-fish-level-row__xp-track > span");
      }).filter(function (bar) { return bar && bar.offsetWidth > 24; });
      if (bars.length) {
        var bar = bars[cursor++ % bars.length];
        bar.classList.add("roster-sheen");
        setTimeout(function () { bar.classList.remove("roster-sheen"); }, 1350);
      }
    }
    wave = setTimeout(highlight, 10500);
  }
  body.addEventListener("roster-vehicle-ready", onVehicleReady);
  body.addEventListener("scroll", onScroll, {passive:true});
  wave = setTimeout(highlight, 5200);
  hallRosterMotion = {refresh:refresh, stop:function () {
    observer.disconnect();
    clearTimeout(idle);
    clearTimeout(wave);
    body.removeEventListener("roster-vehicle-ready", onVehicleReady);
    body.removeEventListener("scroll", onScroll);
    hallRosterMotion = null;
  }};
  refresh();
}

function openHallFishRatingModal() {
  if (typeof window.pokerRecordSectionViewOpen === "function") window.pokerRecordSectionViewOpen("club-players");
  var sequence = ++hallFishLevelOpenSequence;
  var currentIds = hallFishReadLocalCurrentIds();
  var visibleRows = hallFishRatingRowsCache || hallFishReadRowsSessionCache();
  hallFishLevelSearchQuery = "";
  hallFishLevelVisibleCount = hallFishLevelBatchSize;
  hallFishSetModalState(visibleRows ? "" : "Загрузка…", visibleRows || undefined, currentIds);
  hallStartRosterMotion(document.getElementById("hallFishRatingBody"));
  function stillVisible() {
    var modal = document.getElementById("hallFishRatingModal");
    return sequence === hallFishLevelOpenSequence && modal && !modal.hidden && hallFishActiveTab === "levels";
  }
  var auth = window.__pokerTelegramAuth;
  if (auth && (auth.status === "verified" || auth.adminAccess) && window.pokerEnsureScriptDomains && (!window.pokerGarageHallMediaHtml || !window.PokerGarage)) {
    window.pokerEnsureScriptDomains(["news-vehicles", "news-portraits"]).then(function () {
      if (!stillVisible() || !window.pokerGarageHallMediaHtml) return;
      var list = document.getElementById("hallFishRatingBody");
      if (!list) return;
      list.querySelectorAll("[data-roster-pending]").forEach(function (media) {
        var row = media.closest(".hall-fish-level-row[data-user-id]");
        var html = row && window.pokerGarageHallMediaHtml(row.dataset.userId);
        if (html) media.outerHTML = html;
        else media.setAttribute("aria-label", "Образ временно недоступен");
      });
      window.pokerHydrateGarageHall(list);
    }).catch(function () {
      if (!stillVisible()) return;
      document.querySelectorAll("#hallFishRatingBody [data-roster-pending]").forEach(function (media) {
        media.setAttribute("aria-label", "Образ временно недоступен");
      });
    });
  }
  hallFishEnsureLevelPlayerArtData().then(function () {
    if (visibleRows && stillVisible()) hallFishRefreshVisibleRows(hallFishRatingRowsCache || visibleRows);
  }).catch(function () {});
  hallFishLoadCurrentIds().then(function (ids) {
    currentIds = Array.isArray(ids) ? ids : currentIds;
    if (!stillVisible()) return;
    hallFishLevelCurrentIds = currentIds.slice();
    if (visibleRows) hallFishRefreshVisibleRows(hallFishRatingRowsCache || visibleRows);
  }).catch(function () {});
  return hallFishLoadRows().then(function (rows) {
    visibleRows = Array.isArray(rows) ? rows : [];
    if (stillVisible()) hallFishSetModalState("", visibleRows, currentIds);
  }).catch(function () {
    if (!stillVisible() || visibleRows) return;
    var body = document.getElementById("hallFishRatingBody");
    if (body) body.innerHTML = '<div class="hall-fish-modal__notice">Не удалось загрузить уровни. Попробуйте ещё раз позже.</div>';
  });
}
window.openHallFishRatingModal = openHallFishRatingModal;

function initHallFishRatingModal() {
  if (window.__pokerHallFishRatingBound) return;
  window.__pokerHallFishRatingBound = true;
  document.addEventListener("poker:chat-user-modal-open", hallFishClearProfileLoadingRows);
  document.addEventListener("poker:chat-user-modal-close", hallFishClearProfileLoadingRows);
  document.addEventListener("click", function (e) {
    var openBtn = e.target && e.target.closest ? e.target.closest("#headerPokerStatus,.header-greeting--status,[data-hall-fish-open]") : null;
    if (openBtn) {
      e.preventDefault();
      openHallFishRatingModal();
      return;
    }
  });
  document.addEventListener("click", function (e) {
    var more = e.target && e.target.closest ? e.target.closest("[data-hall-fish-level-more]") : null;
    if (!more || hallFishActiveTab !== "levels") return;
    e.preventDefault();
    var body = document.getElementById("hallFishRatingBody");
    var list = body && body.querySelector(".hall-fish-level-list");
    if (!list) return;
    var rows = hallFishFilterLevelRows(hallFishRatingRowsCache || hallFishReadRowsSessionCache() || [], hallFishLevelSearchQuery);
    var start = hallFishLevelVisibleCount;
    hallFishLevelVisibleCount += hallFishLevelBatchSize;
    list.insertAdjacentHTML("beforeend", hallFishLevelBatchHtml(rows, hallFishLevelCurrentIds, start, hallFishLevelVisibleCount));
    more.outerHTML = hallFishLevelMoreHtml(rows.length);
    hallFitRosterNames(list);
    if (hallRosterMotion) hallRosterMotion.refresh();
    if (window.pokerHydrateGarageHall) window.pokerHydrateGarageHall(list);
    if (list && window.pokerHydrateLevelHonors) window.pokerHydrateLevelHonors(list);
  });
  document.addEventListener("input", function (e) {
    var input = e.target && e.target.matches && e.target.matches("[data-hall-fish-level-search]") ? e.target : null;
    if (!input) return;
    hallFishLevelSearchQuery = String(input.value || "");
    hallFishLevelVisibleCount = hallFishLevelBatchSize;
    var rows = hallFishRatingRowsCache || hallFishReadRowsSessionCache() || [];
    var filteredRows = hallFishFilterLevelRows(rows, hallFishLevelSearchQuery);
    var body = document.getElementById("hallFishRatingBody");
    var results = body && body.querySelector("[data-hall-fish-level-results]");
    var count = body && body.querySelector("[data-hall-fish-level-search-count]");
    if (results) results.innerHTML = hallFishRenderLevelResults(filteredRows, hallFishLevelCurrentIds, hallFishLevelSearchQuery);
    if (hallRosterMotion) hallRosterMotion.refresh();
    hallFitRosterNames(results);
    if (results && window.pokerHydrateGarageHall) window.pokerHydrateGarageHall(results);
    if (results && window.pokerHydrateLevelHonors) window.pokerHydrateLevelHonors(results);
    if (count) count.textContent = hallFishLevelSearchQuery ? "Найдено: " + filteredRows.length : "Игроков: " + rows.length;
  });
  document.addEventListener("click", function (e) {
    if (e.target && e.target.closest && e.target.closest("[data-hall-fish-close]")) hallFishCloseModal();
  });
  document.addEventListener("click", function (e) {
    var tab = e.target && e.target.closest ? e.target.closest("[data-hall-fish-tab]") : null;
    if (!tab) return;
    e.preventDefault();
    var tabKey = tab.getAttribute("data-hall-fish-tab");
    if (tabKey === "achievements") { hallFishAchievementDetailsOpen=false;openHallFishAchievementTab(); }
    else if (tabKey === "birthdays") openHallFishBirthdaysTab();
    else if (tabKey === "sng") openHallFishSngFinalistsTab();
    else if (tabKey === "vote") openHallFishVoteTab();
    else openHallFishRatingModal();
  });
  document.addEventListener("pointerenter", function (e) {
    var row = e.target && e.target.closest ? e.target.closest(".hall-fish-level-row[data-user-id],.hall-fish-birthday-next__row[data-user-id]") : null;
    if (!row) return;
    if (row.classList && row.classList.contains("hall-fish-achievement-row")) return;
    hallFishPrefetchProfile(row.getAttribute("data-user-id"));
  }, true);
  document.addEventListener("touchstart", function (e) {
    var row = e.target && e.target.closest ? e.target.closest(".hall-fish-level-row[data-user-id],.hall-fish-birthday-next__row[data-user-id]") : null;
    if (!row) return;
    if (row.classList && row.classList.contains("hall-fish-achievement-row")) return;
    hallFishPrefetchProfile(row.getAttribute("data-user-id"));
  }, { passive: true });
  document.addEventListener("click", function (e) {
    var tab = e.target && e.target.closest ? e.target.closest("[data-hall-fish-achievement-tab]") : null;
    if (!tab) return;
    e.preventDefault();
    e.stopPropagation();
    var overviewBody=document.getElementById("hallFishRatingBody");
    if(!hallFishAchievementDetailsOpen)hallFishAchievementOverviewScroll=overviewBody?overviewBody.scrollTop:0;
    hallFishAchievementDetailsOpen=tab.matches('.club-award, .month-podium, .hall-fish-player-month, .hall-fish-achievement-preview__more');
    hallFishActiveAchievementTab = String(tab.getAttribute("data-hall-fish-achievement-tab") || "dayHero").trim() || "dayHero";
    if (hallFishAchievementRowsCache) hallFishSetAchievementState("", hallFishAchievementRowsCache);
    else openHallFishAchievementTab();
    if(overviewBody){overviewBody.scrollTop=hallFishAchievementDetailsOpen?0:hallFishAchievementOverviewScroll;var focusTarget=hallFishAchievementDetailsOpen?overviewBody.querySelector('[data-hall-fish-achievement-back]'):overviewBody.querySelector('[data-hall-fish-achievement-tab="'+hallFishActiveAchievementTab+'"][aria-pressed]');focusTarget?.focus({preventScroll:true});}
  });
  document.addEventListener('click',function(e){var back=e.target&&e.target.closest?e.target.closest('[data-hall-fish-achievement-back]'):null;if(!back)return;e.preventDefault();hallFishAchievementDetailsOpen=false;hallFishSetAchievementState('',hallFishAchievementRowsCache);var body=document.getElementById('hallFishRatingBody');if(body){body.scrollTop=hallFishAchievementOverviewScroll;body.querySelector(':is(.club-award,.hall-fish-achievement-preview__more)[data-hall-fish-achievement-tab="'+hallFishActiveAchievementTab+'"]')?.focus({preventScroll:true});}});
  document.addEventListener('click', function(e) {
    var button = e.target.closest && e.target.closest('[data-hall-fish-period-copy]');
    if (!button) return;
    e.preventDefault();
    var period = hallFishActiveDayHeroMonth === 'all' ? 'all' : hallFishActiveDayHeroMonth.replace('.', '');
    hallFameCopyUrlToClipboard(hallFishAchievementShareUrl('period-' + period));
  });
  document.addEventListener('change',function(e){
    var select=e.target&&e.target.closest?e.target.closest('[data-hall-fish-achievement-month]'):null;
    if(!select||!/^\d{2}\.\d{4}$/.test(select.value))return;
    hallFishActiveDayHeroMonth=select.value;
    if(hallFishAchievementRowsCache)hallFishSetAchievementState('',hallFishAchievementRowsCache);else openHallFishAchievementTab();
  });
  document.addEventListener("click", function (e) {
    var month = e.target && e.target.closest ? e.target.closest("[data-hall-fish-day-hero-month]") : null;
    if (!month) return;
    e.preventDefault();
    e.stopPropagation();
    hallFishActiveDayHeroMonth = String(month.getAttribute("data-hall-fish-day-hero-month") || "all").trim() || "all";
    if (hallFishAchievementRowsCache) hallFishSetAchievementState("", hallFishAchievementRowsCache);
    else openHallFishAchievementTab();
  });
  document.addEventListener("click", function (e) {
    var shareBtn = e.target && e.target.closest ? e.target.closest("[data-hall-fish-achievement-share][data-hall-fish-achievement-action]") : null;
    if (!shareBtn) return;
    e.preventDefault();
    e.stopPropagation();
    var key = String(shareBtn.getAttribute("data-hall-fish-achievement-share") || hallFishActiveAchievementTab || "big50").trim() || "big50";
    var action = shareBtn.getAttribute("data-hall-fish-achievement-action") || "copy";
    var text = shareBtn.getAttribute("data-hall-fish-achievement-text") || hallFishAchievementShareLabel(key, "ачивка");
    if (action === "share") {
      hallFishShareAchievementTop(key, text);
      return;
    }
    var defaultLabel = shareBtn.dataset.copyDefaultLabel || shareBtn.textContent || "Скопировать";
    shareBtn.dataset.copyDefaultLabel = defaultLabel;
    window.clearTimeout(shareBtn._hallCopyResetTimer);
    shareBtn.disabled = true;
    shareBtn.classList.add("is-copying");
    shareBtn.textContent = "Копируем…";
    hallFameCopyUrlToClipboard(hallFishAchievementShareUrl(key)).then(function (copied) {
      shareBtn.classList.remove("is-copying");
      shareBtn.classList.toggle("is-copied", copied);
      shareBtn.classList.toggle("is-copy-failed", !copied);
      shareBtn.textContent = copied ? "✓ Ссылка скопирована" : "Не удалось скопировать";
      shareBtn.setAttribute("aria-label", shareBtn.textContent);
      shareBtn._hallCopyResetTimer = window.setTimeout(function () {
        shareBtn.disabled = false;
        shareBtn.classList.remove("is-copied", "is-copy-failed");
        shareBtn.textContent = defaultLabel;
        shareBtn.setAttribute("aria-label", "Скопировать ссылку: " + text);
      }, 2200);
    });
  });
  document.addEventListener("click", function (e) {
    var filterBtn = e.target && e.target.closest ? e.target.closest("[data-hall-fish-upcoming-filter]") : null;
    if (!filterBtn) return;
    e.preventDefault();
    e.stopPropagation();
    hallFishSetUpcomingFilter(filterBtn.getAttribute("data-hall-fish-upcoming-filter"));
  });
  document.addEventListener("click", function (e) {
    var moreBtn = e.target && e.target.closest ? e.target.closest("[data-hall-fish-upcoming-more]") : null;
    if (!moreBtn) return;
    e.preventDefault();
    e.stopPropagation();
    hallFishToggleUpcomingExpanded();
  });
  document.addEventListener("click", function (e) {
    var monthBtn = e.target && e.target.closest ? e.target.closest("[data-hall-fish-calendar-month]") : null;
    if (!monthBtn) return;
    e.preventDefault();
    e.stopPropagation();
    hallFishMoveCalendarMonth(monthBtn.getAttribute("data-hall-fish-calendar-month"));
  });
  document.addEventListener("click", function (e) {
    var day = e.target && e.target.closest ? e.target.closest("[data-hall-fish-calendar-date]") : null;
    if (!day) return;
    e.preventDefault();
    e.stopPropagation();
    hallFishOpenCalendarDetail(day.getAttribute("data-hall-fish-calendar-date"), hallFishDecodeData(day.getAttribute("data-hall-fish-calendar-details")) || []);
  });
  document.addEventListener("click", function (e) {
    if (e.target && e.target.closest && e.target.closest("[data-hall-fish-calendar-detail-close]")) {
      e.preventDefault();
      hallFishCloseCalendarDetail();
    }
  });
  document.addEventListener("click", function (e) {
    var addBtn = e.target && e.target.closest ? e.target.closest("[data-hall-fish-calendar-add-date]") : null;
    if (!addBtn) return;
    e.preventDefault();
    e.stopPropagation();
    var dateKey = addBtn.getAttribute("data-hall-fish-calendar-add-date");
    hallFishCloseCalendarDetail();
    hallFishAddCalendarEvent(dateKey);
  });
  document.addEventListener("click", function (e) {
    var achievementRow = e.target && e.target.closest ? e.target.closest(".hall-fish-achievement-row[data-hall-fish-achievement-title]") : null;
    if (!achievementRow) return;
    e.preventDefault();
    e.stopPropagation();
    hallFishOpenAchievementDetail(achievementRow);
  });
  document.addEventListener("click", function (e) {
    if (e.target && e.target.closest && e.target.closest("[data-hall-fish-achievement-detail-close]")) {
      e.preventDefault();
      hallFishCloseAchievementDetail();
    }
  });
  document.addEventListener("click", function (e) {
    var birthdayEdit = e.target && e.target.closest ? e.target.closest("[data-hall-fish-birthday-edit]") : null;
    if (!birthdayEdit) return;
    e.preventDefault();
    e.stopPropagation();
    hallFishEditPlayerBirthday(
      birthdayEdit.getAttribute("data-hall-fish-birthday-edit"),
      birthdayEdit.getAttribute("data-hall-fish-birthday-name"),
      birthdayEdit.getAttribute("data-hall-fish-birthday-value")
    );
  });
  document.addEventListener("keydown", function (e) {
    var birthdayEdit = e.target && e.target.closest ? e.target.closest("[data-hall-fish-birthday-edit]") : null;
    if (!birthdayEdit || (e.key !== "Enter" && e.key !== " ")) return;
    e.preventDefault();
    birthdayEdit.click();
  });
  document.addEventListener("click", function (e) {
    var row = e.target && e.target.closest ? e.target.closest(".hall-fish-level-row[data-user-id],.hall-fish-birthday-next__row[data-user-id]") : null;
    if (!row) return;
    if (row.classList && row.classList.contains("hall-fish-achievement-row")) return;
    var userId = String(row.getAttribute("data-user-id") || "").trim();
    if (!userId) return;
    var rowLevel = hallFishLevelFromRow(row);
    e.preventDefault();
    e.stopPropagation();
    function openProfile() {
      hallFishSetProfileRowLoading(row);
      hallFishEnsureProfileModalReady().then(function (ready) {
        if (!ready || typeof window.openChatUserModalById !== "function") {
          hallFishClearProfileLoadingRows();
          return;
        }
        window.openChatUserModalById(userId, row.getAttribute("data-user-name") || "Игрок", null, {
          level: rowLevel,
          ratingNick: row.getAttribute("data-user-name") || "",
        });
        hallFishClearLoadingWhenProfileOpens();
      });
    }
    if (!row.matches(".hall-fish-level-row--premium") || !window.pokerOpenRosterGarage) {
      openProfile();
      return;
    }
    if (row.dataset.openingGarage) return;
    row.dataset.openingGarage = "1";
    var delay = hallRosterMotion ? 170 : 0;
    setTimeout(function () {
      if (!row.isConnected || row.closest("[hidden]")) {
        delete row.dataset.openingGarage;
        return;
      }
      window.pokerOpenRosterGarage(row, openProfile).catch(function () { return false; }).then(function (opened) {
        delete row.dataset.openingGarage;
        if (!opened && row.isConnected && !row.closest("[hidden]")) openProfile();
      });
    }, delay);
  });
  document.addEventListener("keydown", function (e) {
    var detailModal = document.getElementById("hallFishAchievementDetailModal");
    if (e.key === "Escape" && detailModal && !detailModal.hidden) {
      hallFishCloseAchievementDetail();
      return;
    }
    if (e.key === "Escape") hallFishCloseModal();
  });
}

window.pokerInitHallFishRatingModal = initHallFishRatingModal;
initHallFishRatingModal();

window.pokerPrefetchHallFishRatingData = function () {
  hallFishLoadRows().catch(function () {});
  hallFishLoadCurrentIds().catch(function () {});
};

function syncInitialHallFameSectionFromStartParam() {
  var startParam = "";
  try {
    var qs = new URLSearchParams(typeof location !== "undefined" && location.search ? location.search : "");
    startParam =
      typeof pokerStartAppQueryFromUrlSearchParams === "function"
        ? pokerStartAppQueryFromUrlSearchParams(qs)
        : qs.get("startapp") || "";
    if (typeof pokerNormalizeWebAppStartParam === "function") startParam = pokerNormalizeWebAppStartParam(startParam);
  } catch (eHallStartParam) {}
  if (window.__pendingHallAchievementStartParam || resolveHallFameSectionFromStartParam(startParam) === "achievements") return;
  var section = resolveHallFameSectionFromStartParam(startParam) || window.__pendingHallFameSection || "";
  if (!section) return;
  var view = document.getElementById("hallOfFameView");
  if (!view || !view.classList.contains("view--active")) return;
  if (section === "achievements") {
    openHallFishAchievementTab();
    return;
  }
  var activePanel = view.querySelector(".hall-of-fame__panel--active[data-hall-panel]");
  if (activePanel && activePanel.getAttribute("data-hall-panel") === section) return;
  showHallOfFamePanel(section);
}

setTimeout(syncInitialHallFameSectionFromStartParam, 0);
setTimeout(syncInitialHallFameSectionFromStartParam, 640);

window.navigateToHallFameSection = navigateToHallFameSection;
window.getHallFameSectionShareUrl = getHallFameSectionShareUrl;
