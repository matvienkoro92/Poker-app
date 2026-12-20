(function () {
  var dailyPokerState = {
    status: null,
    initialized: false,
    statusRequest: 0,
    pendingStatus: null,
    sessionEpoch: 0,
    identity: "",
    lastStatusAt: 0,
    serverDeltaMs: 0,
    boardUntil: 0,
    checkedDeadline: 0,
    timer: null,
    revealing: false,
    optimisticStatusBeforePlay: null,
    stagedDealResult: null,
    dealStage: "idle",
    activeDealButtonId: "",
    copyFeedbackTimer: null,
    reminderSubscribed: false,
  };

  var sharedTable=null, tableAnchor=null;
  window.pokerMountDailyPokerTable=function(host){
    if(!sharedTable){
      sharedTable=document.querySelector('[data-view="daily-poker"] .daily-poker__table');
      if(!sharedTable)throw Error('Не найден игровой стол');
      tableAnchor=document.createComment('daily poker table home');
      sharedTable.parentNode.insertBefore(tableAnchor,sharedTable);
    }
    if(host){if(sharedTable.parentNode!==host)host.replaceChildren(sharedTable);}
    else if(tableAnchor&&sharedTable.parentNode!==tableAnchor.parentNode)tableAnchor.after(sharedTable);
    syncSpinsCounter(dailyPokerState.status);
  };
  var DAILY_POKER_START_PROMPT = "Нажмите на кнопку «Раздать», чтобы начать";
  var DAILY_POKER_INVITE_TEXT = "В клубе Два туза можно бесплатно сыграть 2 раздачи в день и выиграть билет на турнир от 300 ₽ до 10 000 ₽";
  var DAILY_POKER_AUTH_ERROR_TEXT = "Авторизация не подтвердилась. Войдите заново через профиль или откройте мини-приложение из Telegram.";
  var DAILY_POKER_WINNERS_CACHE_MS = 60 * 1000;
  var DAILY_POKER_WINNERS_PREVIEW_LIMIT = 3;
  var DAILY_POKER_DEAL_SOUND_SRC = "./assets/daily-poker-here-we-go-again.mp3?v=20260706";
  var dailyPokerDealAudio = null;
  var dailyPokerWinnersCache = null;
  var dailyPokerWinnersCacheAt = 0;
  var winnerRequests = {};
  var dailyPokerWinnersExpanded = false;
  var winnersMode = "recent";
  var DAILY_POKER_HAND_ORDER = [
    "royal_flush",
    "straight_flush",
    "four_of_a_kind",
    "full_house",
    "flush",
    "straight",
    "three_of_a_kind",
    "two_pair",
    "pair",
    "high_card",
  ];
  var DAILY_POKER_HAND_LABELS = {
    royal_flush: "Роял-флеш",
    straight_flush: "Стрит-флеш",
    four_of_a_kind: "Каре",
    full_house: "Фулл-хаус",
    flush: "Флеш",
    straight: "Стрит",
    three_of_a_kind: "Сет",
    two_pair: "Две пары",
    pair: "Пара",
    high_card: "Старшая карта",
  };

  var suitSymbols = {
    spades: "♠",
    hearts: "♥",
    diamonds: "♦",
    clubs: "♣",
  };

  function $(id) {
    return document.getElementById(id);
  }

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function apiBase() {
    return typeof getApiBase === "function" ? getApiBase() : "";
  }

  function authQuery() {
    return typeof pokerRafflesApiQueryLeading === "function" ? pokerRafflesApiQueryLeading() : "?initData=";
  }

  function authUrl(path) {
    var q = authQuery();
    if (q && q.charAt(0) !== "?") q = "?" + q.replace(/^&+/, "");
    return apiBase() + "/api/promo/daily-poker/" + encodeURIComponent(path) + (q || "");
  }

  function authBody(extra) {
    return typeof pokerGuestOrAuthedPostBody === "function" ? pokerGuestOrAuthedPostBody(extra || {}) : extra || {};
  }

  function hasCredential() {
    return typeof pokerApiHasCredential === "function" && pokerApiHasCredential();
  }

  function dailyPokerIdentity(){
    if(!hasCredential())return 'guest';
    var user=typeof getPokerResolvedTelegramUser==='function'?getPokerResolvedTelegramUser():null;
    user=user||window.__pokerTelegramAuth&&window.__pokerTelegramAuth.user;
    if(user&&user.id!=null)return 'user:'+String(user.id);
    var credentials=authBody({});
    return String(credentials.pwaSession||credentials.pwaVkSession||credentials.initData||'authenticated');
  }

  function dailyPokerHistoryKey(){
    var user=typeof getPokerResolvedTelegramUser==='function'?getPokerResolvedTelegramUser():null;
    user=user||window.__pokerTelegramAuth&&window.__pokerTelegramAuth.user;
    return hasCredential()&&user&&user.id!=null?'p21:daily-poker:last-hand:'+String(user.id):'';
  }
  function rememberDailyPokerHand(result){
    var key=dailyPokerHistoryKey();if(!key)return;
    try{sessionStorage.setItem(key,JSON.stringify({at:Date.now(),holeCards:result.holeCards,boardCards:result.boardCards,handName:result.handName,reward:result.reward,ticketlessStreakAward:result.ticketlessStreakAward,nextFreeAttemptAt:result.nextFreeAttemptAt}));}catch(e){}
  }
  function restoreDailyPokerHand(status){
    var key=dailyPokerHistoryKey();if(!key||status.canPlay||dailyPokerState.stagedDealResult||dailyPokerState.revealing)return;
    try{
      var hand=JSON.parse(sessionStorage.getItem(key)||'null');
      if(!hand||Date.now()-hand.at>86400000||hand.at>Date.now()||!Array.isArray(hand.holeCards)||hand.holeCards.length!==2||!Array.isArray(hand.boardCards)||hand.boardCards.length!==5||!status.nextFreeAttemptAt||Date.parse(hand.nextFreeAttemptAt)!==Date.parse(status.nextFreeAttemptAt))return;
      var hole=$("dailyPokerHoleCards"),board=$("dailyPokerBoardCards");
      if(hole)hole.innerHTML=hand.holeCards.map(function(card){return cardHtml(card,false,false);}).join('');
      if(board)board.innerHTML=boardHtml(hand.boardCards,5);
      setResultText(formatResultLine(hand),false);
    }catch(e){}
  }

  function setLiveText(el, text) {
    if (!el) return;
    text = String(text || "");
    if (el.textContent !== text) el.textContent = text;
    el.hidden = !text.trim();
  }

  function cleanSentencePart(value) {
    return String(value == null ? "" : value).trim().replace(/[.!?]+$/g, "");
  }

  function formatResultLine(result) {
    var payload = result || {};
    var hand = cleanSentencePart(payload.handName || "Комбинация определена");
    var reward = String(payload.reward && payload.reward.message ? payload.reward.message : payload.canPlay ? "Мимо! Но есть ещё попытка." : "Сегодня без приза. Возвращайся завтра за новой раздачей.").trim();
    if (hand && reward.startsWith(hand) && /^[!?.:]/.test(reward.slice(hand.length))) return reward;
    if (hand && reward) return hand + ". " + reward;
    return hand || reward;
  }

  function normalizeErrorText(message, fallback) {
    var text = String(message || "").trim();
    var low = text.toLowerCase();
    if (!text) return fallback || (typeof POKER_NET_ERR !== "undefined" ? POKER_NET_ERR : "Ошибка сети");
    if (low === "auth required" || low === "member not resolved" || low === "unauthorized") {
      return DAILY_POKER_AUTH_ERROR_TEXT;
    }
    return text;
  }

  function errorTextFrom(err, fallback) {
    return normalizeErrorText(err && err.message, fallback);
  }

  var openingSpeech;
  function setResultText(text, isError) {
    if (openingSpeech) {
      openingSpeech.cancel();
      openingSpeech = null;
    }
    var resultEl = $("dailyPokerResult");
    if (resultEl) {
      var message = String(text || "");
      resultEl.innerHTML = message
        ? '<span class="daily-poker__result-primary">' + esc(message) + "</span>"
        : "";
      resultEl.hidden = !message.trim();
      resultEl.classList.toggle("daily-poker__result--error", !!isError);
      resultEl.classList.remove("daily-poker__result--prompt", "daily-poker__result--timer", "daily-poker__result--login");
      resultEl.dataset.dailyPokerPrompt = "";
    }
    setLiveText($("dailyPokerReward"), "");
  }

  function inviteGuest() {
    window.dispatchEvent(new Event("daily-deal-login"));
  }
  function offerPokerLink() {
    window.dispatchEvent(new Event("daily-deal-link"));
  }
  window.addEventListener("daily-deal-return", () => {
    window.setView("home");
    requestAnimationFrame(() => {
      document.querySelector(".home-daily-poker")?.scrollIntoView({block:"nearest"});
      getDealButton()?.focus({preventScroll:true});
    });
  });
  window.addEventListener("poker-pokerplus-status-change", event => {
    if (dailyPokerState.status && !dailyPokerState.status.subscriptionRequired && typeof event.detail?.linked === "boolean") {
      dailyPokerState.status.requiresPoker21Profile = !event.detail.linked;
    }
  });
  function showLoginRequiredMessage(text, offerRegistration) {
    var resultEl = $("dailyPokerResult");
    if (!resultEl) return;
    resultEl.innerHTML =
      '<span class="daily-poker__result-primary">' +
      esc(text || "Войдите в аккаунт, чтобы продолжить.") +
      "</span>" +
      '<button type="button" class="daily-poker__login-btn" data-poker-login-action="1">Войти</button>';
    if (offerRegistration && !hasCredential() && resultEl.closest(".home-daily-poker")) {
      resultEl.querySelector(".daily-poker__login-btn").textContent = "Войти или зарегистрироваться";
      resultEl.querySelector(".daily-poker__result-primary").textContent = "Для игры нужен аккаунт.";
    }
    resultEl.hidden = false;
    resultEl.classList.add("daily-poker__result--error", "daily-poker__result--login");
    resultEl.classList.remove("daily-poker__result--prompt", "daily-poker__result--timer");
    resultEl.dataset.dailyPokerPrompt = "";
    setLiveText($("dailyPokerReward"), "");
  }

  function playDailyPokerAudio(audio, src, preloadOnly) {
    try {
      if (!audio) {
        audio = new Audio(src);
        audio.preload = "auto";
        audio.volume = 1;
        try {
          audio.load();
        } catch (errLoad) {}
      }
      if (preloadOnly) return audio;
      audio.pause();
      audio.currentTime = 0;
      var p = audio.play();
      if (p && typeof p.catch === "function") p.catch(function () {});
    } catch (errAudio) {}
    return audio || null;
  }

  function playDailyPokerDealSound() {
    dailyPokerDealAudio = playDailyPokerAudio(dailyPokerDealAudio, DAILY_POKER_DEAL_SOUND_SRC);
  }

  window.playDailyPokerDealSound = playDailyPokerDealSound;

  function hasDailyPokerWin(result) {
    var reward = result && result.reward ? result.reward : {};
    var streak = result && result.ticketlessStreakAward ? result.ticketlessStreakAward : null;
    return !!(
      Number(reward.amount || 0) > 0 ||
      Number(reward.ticketAmount || 0) > 0 ||
      Number(reward.bonusAmount || 0) > 0 ||
      reward.grantsExtraAttempt === true ||
      (streak && Number(streak.amount || 0) > 0)
    );
  }

  function setResultPrompt(primary, detail, isTimer) {
    var resultEl = $("dailyPokerResult");
    if (!resultEl) return;
    var details = Array.isArray(detail) ? detail.map(function (part) {
      return String(part || "").trim();
    }).filter(Boolean) : [];
    var primaryHtml = esc(primary || "");
    if (primary === DAILY_POKER_START_PROMPT) {
      primaryHtml = '<span class="daily-poker__result-nowrap">Нажмите на кнопку «Раздать», чтобы начать</span>';
    }
    var html = '<span class="daily-poker__result-primary">' + primaryHtml + '</span>';
    if (details.length) {
      html += '<span class="daily-poker__result-meta">' + details.map(function (part) {
        var className = part === "Раздача доступна." ? ' class="daily-poker__result-meta-available"' : "";
        return '<span' + className + '>' + esc(part) + '</span>';
      }).join("") + '</span>';
    }
    resultEl.innerHTML = html;
    resultEl.hidden = !String(primary || "").trim();
    resultEl.classList.remove("daily-poker__result--error");
    resultEl.classList.add("daily-poker__result--prompt");
    resultEl.classList.remove("daily-poker__result--login");
    resultEl.classList.toggle("daily-poker__result--timer", !!isTimer);
    resultEl.dataset.dailyPokerPrompt = "1";
    setLiveText($("dailyPokerReward"), "");
  }

  function attemptStatusText(data) {
    var attempts = Math.max(0, parseInt(data && data.attemptsLeft || "0", 10) || 0);
    return "Попытки: " + attempts;
  }

  function availableStatusText(data) {
    if (!data) return "Проверяем доступность раздачи…";
    if (!data.canPlay) return "";
    if(data.welcomeSpins>0)return 'Доступно попыток: '+Number(data.attemptsLeft)+' · за бонус новичка: '+Number(data.welcomeSpins);
    if(data.activity&&data.activity.spinsAvailable>0)return 'Доступно попыток: '+Number(data.attemptsLeft)+' · за активность: '+Number(data.activity.spinsAvailable);
    if (data.specialDailyLimit) return "Раздача доступна.";
    var attempts = Math.max(0, parseInt(data.attemptsLeft || "0", 10) || 0);
    return attempts > 1 ? "Доступны две попытки." : "Раздача доступна.";
  }

  function countdownStatusText(data) {
    if (!data) return "Проверяем доступность раздачи…";
    if (!data.nextFreeAttemptAt) return "Не удалось проверить доступность раздачи.";
    var nextMs = Date.parse(data.nextFreeAttemptAt || "");
    var left = Math.max(0, Math.ceil((nextMs - currentServerMs()) / 1000) || 0);
    return "Следующая бесплатная раздача через: " + formatDuration(left);
  }

  function syncStartPrompt(data) {
    var resultEl = $("dailyPokerResult");
    if (!resultEl || dailyPokerState.revealing || dailyPokerState.stagedDealResult) return;
    var current = String(resultEl.textContent || "").trim();
    var isPrompt = resultEl.dataset.dailyPokerPrompt === "1" || current === DAILY_POKER_START_PROMPT;
    if (data && data.canPlay) {
      if (!current || isPrompt) setResultPrompt(DAILY_POKER_START_PROMPT, [availableStatusText(data), attemptStatusText(data)], false);
    } else if (data && !data.canPlay && data.nextFreeAttemptAt) {
      if (!current || isPrompt) setResultPrompt(countdownStatusText(data), [], true);
    } else if (isPrompt) {
      setResultText("", false);
    }
  }

  function formatBonus(value) {
    var n = Math.max(0, parseInt(value || "0", 10) || 0);
    return "Баланс Беккинг-бонусов: " + n + " бонусов";
  }

  function buildDailyPokerBalanceHtml(value) {
    var n = Math.max(0, parseInt(value || "0", 10) || 0);
    return (
      '<span class="daily-poker__balance-label">Баланс Беккинг-бонусов</span> ' +
      "<strong>" + n + "</strong> " +
      '<span class="daily-poker__balance-unit">бонусов</span>' +
      '<span class="daily-poker__balance-note">Поменяйте через менеджера на беккинг-билеты от 300 ₽. 1 бонус = 1 рубль</span>'
    );
  }

  function formatCompactAmount(value) {
    var n = Math.max(0, parseInt(value || "0", 10) || 0);
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  }

  function formatRubles(value) {
    return formatCompactAmount(value) + " ₽";
  }

  function nonNegativeInt(value) {
    return Math.max(0, parseInt(value || "0", 10) || 0);
  }

  function dailyPokerHandStatsHtml(stats) {
    var counts = stats && stats.handCounts && typeof stats.handCounts === "object" ? stats.handCounts : {};
    var parts = DAILY_POKER_HAND_ORDER.map(function (rank) {
      var count = Math.max(0, parseInt(counts[rank] || "0", 10) || 0);
      if (count <= 0) return "";
      return DAILY_POKER_HAND_LABELS[rank] + " " + formatCompactAmount(count);
    }).filter(Boolean);
    return parts.length
      ? '<span>Комбинации: <strong>' + esc(parts.join(" · ")) + '</strong></span>'
      : "";
  }

  function dailyPokerConsolationStatsHtml(stats) {
    var count = Math.max(0, parseInt(stats && stats.consolationBonusCount || "0", 10) || 0);
    var amount = Math.max(0, parseInt(stats && stats.consolationBonusAmount || "0", 10) || 0);
    if (count <= 0 && amount <= 0) return "";
    return '<span>Утешительные бонус-билеты: <strong>' +
      esc(formatCompactAmount(count)) + " на " + esc(formatRubles(amount)) +
    "</strong></span>";
  }

  function pluralRu(count, one, few, many) {
    var n = Math.abs(parseInt(count || "0", 10) || 0);
    var mod10 = n % 10;
    var mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return one;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
    return many;
  }

  function winnerSubline(row) {
    var wins = nonNegativeInt(row && row.winsCount);
    var spins = nonNegativeInt(row && row.spinCount);
    var parts = [];
    if (spins > 0) parts.push(spins + " " + pluralRu(spins, "крутка", "крутки", "круток"));
    if (wins > 0) parts.push(wins + " " + pluralRu(wins, "выигрыш", "выигрыша", "выигрышей"));
    if (row && row.bestPrize) parts.push("лучший: " + row.bestPrize);
    return parts.join(" · ");
  }

  function normalizeWinnerNamePart(value) {
    return String(value == null ? "" : value).trim();
  }

  function sameWinnerNamePart(a, b) {
    return normalizeWinnerNamePart(a).toLowerCase() === normalizeWinnerNamePart(b).toLowerCase();
  }

  function winnerFishLevelHtml(row) {
    if (!row || row.pokerPlusStatusLevel == null || row.pokerPlusStatusLevel === "") return "";
    var level = parseInt(row.pokerPlusStatusLevel, 10);
    if (!isFinite(level)) return "";
    level = Math.max(0, Math.min(100, level));
    var fishHtml = "";
    if (typeof pokerProfileStatusFishIconHtml === "function") {
      fishHtml = pokerProfileStatusFishIconHtml(level, "daily-poker-winner__fish");
    }
    var label = level > 0 ? "Уровень " + String(level) : "Привяжите аккаунт";
    return '<span class="daily-poker-winner__fish-level">' +
      fishHtml +
      '<span>' + esc(label) + '</span>' +
    '</span>';
  }

  function winnerIdentityHtml(row) {
    var name = normalizeWinnerNamePart(row && (row.pokerPlusName || row.displayName)) || "Игрок";
    var nick = normalizeWinnerNamePart(row && row.pokerPlusNickname);
    var nickHtml = nick && !sameWinnerNamePart(nick, name)
      ? '<span class="daily-poker-winner__poker-nick">' + esc(nick) + '</span>'
      : "";
    return '<span class="daily-poker-winner__identity"><strong>' + esc(name) + '</strong>' + nickHtml + '</span>';
  }

  function winnerTelegramHtml(row) {
    var login = normalizeWinnerNamePart(row && row.telegramUsername).replace(/^@+/g, "");
    var name = normalizeWinnerNamePart(row && row.telegramDisplayName);
    var parts = [];
    if (login) parts.push("@" + login);
    if (name && !sameWinnerNamePart(name, login) && !sameWinnerNamePart(name, "@" + login)) parts.push(name);
    if (!parts.length) return "";
    return '<small class="daily-poker-winner__telegram">Telegram: ' + esc(parts.join(" · ")) + '</small>';
  }

  function winnerPrizeText(row) {
    row = row || {};
    var hasTicketTotal = Object.prototype.hasOwnProperty.call(row, "ticketTotal");
    var hasBonusTotal = Object.prototype.hasOwnProperty.call(row, "bonusTotal");
    var ticketTotal = hasTicketTotal ? nonNegativeInt(row.ticketTotal) : 0;
    var bonusTotal = hasBonusTotal ? nonNegativeInt(row.bonusTotal) : 0;
    var totalAmount = nonNegativeInt(row.totalPrizeAmount);
    var extraAttempts = nonNegativeInt(row.extraAttempts);
    var parts = [];
    if (!hasTicketTotal && totalAmount > 0) ticketTotal = Math.max(0, totalAmount - bonusTotal);
    if (ticketTotal > 0) parts.push(formatRubles(ticketTotal));
    if (bonusTotal > 0) parts.push(formatCompactAmount(bonusTotal) + " бонусов");
    if (!parts.length && extraAttempts > 0) {
      parts.push(formatCompactAmount(extraAttempts) + " " + pluralRu(extraAttempts, "доп. попытка", "доп. попытки", "доп. попыток"));
    }
    if (parts.length) return parts.join(" + ");
    return row.prize || "Суммарный приз";
  }

  function setWinnersMessage(text, isError) {
    var list = $("dailyPokerWinnersList");
    if (!list) return;
    list.innerHTML = '<div class="daily-poker__winners-empty' + (isError ? " daily-poker__winners-empty--error" : "") + '">' + esc(text || "") + '</div>';
  }

  function formatDailyPokerStartDate(value) {
    var raw = String(value || "").trim();
    if (!raw) return "";
    var m = raw.match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (m) return m[3] + "." + m[2] + "." + m[1];
    var d = new Date(raw);
    if (!isNaN(d.getTime())) {
      try {
        return d.toLocaleDateString("ru-RU", { day: "2-digit", month: "2-digit", year: "numeric" });
      } catch (e) {
        return d.toLocaleDateString("ru-RU");
      }
    }
    return "";
  }

  function renderSpinStats(data) {
    var el = $("dailyPokerSpinStats");
    if (!el) return;
    if (!data) {
      el.hidden = true;
      el.innerHTML = "";
      return;
    }
    var stats = data.spinStats && typeof data.spinStats === "object" ? data.spinStats : data;
    var totalUnique = Math.max(0, parseInt(stats.totalUniquePlayers || data.totalUniquePlayers || "0", 10) || 0);
    var today = Math.max(0, parseInt(stats.todayUniquePlayers || data.todayUniquePlayers || "0", 10) || 0);
    var todayTotal = Math.max(0, parseInt(stats.todayTotalSpins || data.todayTotalSpins || "0", 10) || 0);
    var week = Math.max(0, parseInt(stats.weekUniquePlayers || data.weekUniquePlayers || "0", 10) || 0);
    var weekTotal = Math.max(0, parseInt(stats.weekTotalSpins || data.weekTotalSpins || "0", 10) || 0);
    var month = Math.max(0, parseInt(stats.monthUniquePlayers || data.monthUniquePlayers || "0", 10) || 0);
    var monthTotal = Math.max(0, parseInt(stats.monthTotalSpins || data.monthTotalSpins || "0", 10) || 0);
    var previousMonth = Math.max(0, parseInt(stats.previousMonthUniquePlayers || data.previousMonthUniquePlayers || "0", 10) || 0);
    var previousMonthTotal = Math.max(0, parseInt(stats.previousMonthTotalSpins || data.previousMonthTotalSpins || "0", 10) || 0);
    var firstSpinDate = formatDailyPokerStartDate(stats.firstSpinDate || data.firstSpinDate || stats.firstSpinAt || data.firstSpinAt);
    var handStatsHtml = dailyPokerHandStatsHtml(stats);
    var consolationStatsHtml = dailyPokerConsolationStatsHtml(stats);
    el.hidden = false;
    el.innerHTML =
      (firstSpinDate ? '<span>Игра запущена: <strong>' + esc(firstSpinDate) + '</strong></span>' : "") +
      '<span>Всего уникальных: <strong>' + esc(formatCompactAmount(totalUnique)) + '</strong></span>' +
      '<span>Сегодня крутили уникальных: <strong>' + esc(formatCompactAmount(today)) + '</strong></span>' +
      '<span>Сегодня крутили всего: <strong>' + esc(formatCompactAmount(todayTotal || today)) + '</strong></span>' +
      '<span>На этой неделе крутили уникальных: <strong>' + esc(formatCompactAmount(week)) + '</strong></span>' +
      '<span>На этой неделе крутили всего: <strong>' + esc(formatCompactAmount(weekTotal || week)) + '</strong></span>' +
      '<span>В этом месяце крутили уникальных: <strong>' + esc(formatCompactAmount(month)) + '</strong></span>' +
      '<span>В этом месяце крутили всего: <strong>' + esc(formatCompactAmount(monthTotal || month)) + '</strong></span>' +
      '<span>В прошлом месяце крутили уникальных: <strong>' + esc(formatCompactAmount(previousMonth)) + '</strong></span>' +
      '<span>В прошлом месяце крутили всего: <strong>' + esc(formatCompactAmount(previousMonthTotal || previousMonth)) + '</strong></span>' +
      handStatsHtml +
      consolationStatsHtml;
  }

  function renderHeroStats(data) {
    var uniqueEl = $("dailyPokerTotalUniquePlayers");
    var spinsEl = $("dailyPokerTotalSpins");
    var prizeEl = $("dailyPokerTotalPrize");
    if (!uniqueEl && !spinsEl && !prizeEl) return;
    var stats = data && data.spinStats && typeof data.spinStats === "object" ? data.spinStats : (data || {});
    var totalUnique = Math.max(0, parseInt(stats.totalUniquePlayers || (data && data.totalUniquePlayers) || "0", 10) || 0);
    var totalSpins = Math.max(0, parseInt(stats.totalSpins || (data && data.totalSpins) || "0", 10) || 0);
    var totalPrize = Math.max(0, parseInt((data && data.totalPrizeRubles) || "0", 10) || 0);
    if (uniqueEl) uniqueEl.textContent = formatCompactAmount(totalUnique);
    if (spinsEl) spinsEl.textContent = formatCompactAmount(totalSpins);
    if (prizeEl) {
      prizeEl.dataset.long = String(totalPrize >= 1000000);
      prizeEl.textContent = formatRubles(totalPrize);
    }
  }

  function winnerHtml(winner, index) {
    var row = winner || {};
    var rank = Math.max(1, index + 1);
    var subline = winnerSubline(row);
    var stamp = "";
    if (row.wonAt) {
      const time = new Date(row.wonAt).toLocaleString("ru-RU", {
        timeZone:"Europe/Moscow", day:"2-digit", month:"2-digit", hour:"2-digit", minute:"2-digit"
      });
      stamp = time + " мск";
      subline = row.handName;
    }
    var fishLevel = winnerFishLevelHtml(row);
    var telegram = winnerTelegramHtml(row);
    if (row.wonAt) {
      return '<article class="daily-poker-winner deal-win">' +
        '<span class="deal-win-card" aria-hidden="true">♠</span>' +
        '<div class="deal-win-player">' + winnerIdentityHtml(row) + '<small>' + esc(subline || "Раздача дня") + '</small></div>' +
        '<div class="deal-win-prize"><strong>' + esc(winnerPrizeText(row)) + '</strong><small>' + esc(stamp) + '</small></div></article>';
    }
    return '<article class="daily-poker-winner deal-rank">' +
      '<div class="daily-poker-winner__avatar" aria-hidden="true">' + rank + '</div>' +
      '<div class="daily-poker-winner__body">' +
        '<div class="daily-poker-winner__top">' +
          winnerIdentityHtml(row) +
          fishLevel +
        '</div>' +
        '<p>' + esc(winnerPrizeText(row)) + '</p>' +
        (subline ? '<small>' + esc(subline) + '</small>' : "") +
        telegram +
      '</div>' +
    '</article>';
  }

  function winnersToggleHtml(winners, visibleCount) {
    var hiddenCount = Math.max(0, winners.length - visibleCount);
    if (winners.length <= DAILY_POKER_WINNERS_PREVIEW_LIMIT) return "";
    var label = dailyPokerWinnersExpanded ? "Скрыть" : "Еще";
    var detail = dailyPokerWinnersExpanded ? "" : " +" + hiddenCount;
    return '<div class="daily-poker__winners-more">' +
      '<button type="button" class="daily-poker__winners-more-btn" data-daily-poker-winners-toggle="1" aria-expanded="' +
      (dailyPokerWinnersExpanded ? "true" : "false") +
      '">' + esc(label + detail) + '</button>' +
    '</div>';
  }

  function renderWinners(data) {
    if (data.winners) renderHeroStats(data);
    var list = $("dailyPokerWinnersList");
    var meta = $("dailyPokerWinnersMeta");
    if (!list) return;
    var recent = winnersMode === "recent";
    var winners = recent ? data.recent : data.winners;
    var tabs = '<div class="daily-win-tabs">' +
      '<button data-win-mode="recent" aria-pressed="' + recent + '">Последние</button>' +
      '<button data-win-mode="top" aria-pressed="' + !recent + '">За всё время</button></div>';
    var totalRubles = Math.max(0, parseInt(data && data.totalPrizeRubles || "0", 10) || 0);
    if (meta) meta.textContent = totalRubles ? "За всё время: " + formatRubles(totalRubles) : "За всё время";
    if (data.winners) renderSpinStats(data);
    if (!winners) {
      list.innerHTML = tabs + (winnerRequests[winnersMode]
        ? '<div class="daily-poker__winners-empty">Загружаем победителей…</div>'
        : '<div class="daily-poker__winners-empty">Не удалось загрузить список.</div><button type="button" class="daily-poker__winners-more-btn" data-win-retry>Повторить</button>');
      return;
    }
    if (!winners.length) {
      list.innerHTML = tabs + '<div class="daily-poker__winners-empty">Выигрышей пока нет.</div>';
      return;
    }
    var visibleCount = dailyPokerWinnersExpanded ? winners.length : Math.min(DAILY_POKER_WINNERS_PREVIEW_LIMIT, winners.length);
    var visibleWinners = winners.slice(0, visibleCount);
    list.innerHTML = tabs + visibleWinners.map(winnerHtml).join("") + winnersToggleHtml(winners, visibleCount);
  }

  function toggleWinnersExpanded(evt) {
    if (evt.target.closest("[data-win-retry]")) return loadWinners({force:true, mode:winnersMode});
    const tab = evt.target.closest("[data-win-mode]");
    if (tab && dailyPokerWinnersCache) {
      winnersMode = tab.dataset.winMode;
      dailyPokerWinnersExpanded = false;
      return renderWinners(dailyPokerWinnersCache);
    }
    var target = evt.target.closest("[data-daily-poker-winners-toggle]");
    if (!target) return;
    if (evt && typeof evt.preventDefault === "function") evt.preventDefault();
    dailyPokerWinnersExpanded = !dailyPokerWinnersExpanded;
    if (dailyPokerWinnersCache) renderWinners(dailyPokerWinnersCache);
  }

  function loadWinners(options) {
    options = options || {};
    var force = options.force === true;
    if (!force && dailyPokerWinnersCache && Date.now() - dailyPokerWinnersCacheAt < DAILY_POKER_WINNERS_CACHE_MS) {
      renderWinners(dailyPokerWinnersCache);
      return Promise.resolve(true);
    }
    const cache = dailyPokerWinnersCache || (dailyPokerWinnersCache = {});
    function request(mode) {
      if (winnerRequests[mode]) return winnerRequests[mode];
      const isRecent = mode === "recent";
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), isRecent ? 15000 : 45000);
      const field = isRecent ? "recent" : "winners";
      winnerRequests[mode] = Promise.resolve().then(function () {
        const base = authUrl("winners");
        const url = base + (base.includes("?") ? "&" : "?") + "limit=50&" + (isRecent ? "recent=1" : "leaderboard=1");
        return fetch(url, {cache:"no-store", signal:controller.signal});
      }).then(readJson).then(function (data) {
        if (!data || !Array.isArray(data[field]) || data.ok === false) throw new Error("winners failed");
        if (isRecent) cache.recent = data.recent;
        else Object.assign(cache, data);
        if (cache === dailyPokerWinnersCache && cache.recent && cache.winners) dailyPokerWinnersCacheAt = Date.now();
        return true;
      }).catch(function () {
        return false;
      }).finally(function () {
        clearTimeout(timer);
        if (cache !== dailyPokerWinnersCache) return;
        delete winnerRequests[mode];
        renderWinners(cache);
      });
      return winnerRequests[mode];
    }
    const pending = options.mode ? [request(options.mode)] : [request("recent"), request("top")];
    renderWinners(cache);
    return Promise.all(pending);
  }

  function formatDuration(seconds) {
    var s = Math.max(0, Math.floor(Number(seconds) || 0));
    var h = Math.floor(s / 3600);
    var m = Math.floor((s % 3600) / 60);
    var sec = s % 60;
    return [h, m, sec].map(function (part) {
      return String(part).padStart(2, "0");
    }).join(":");
  }

  function currentServerMs() {
    return Date.now() + (Number(dailyPokerState.serverDeltaMs) || 0);
  }

  var outgoingReady;
  function removeOutgoingReady() {
    if (outgoingReady) outgoingReady.remove();
    outgoingReady = null;
  }

  function homeDealGuest() {
    return window.__pokerTelegramAuth?.status === "guest" || !hasCredential();
  }

  function updateHomeDealStatus() {
    var badge = $("homeDealStatus");
    if (!badge) return;
    var state = dailyPokerState;
    var status = state.status;
    if (!status || state.revealing || state.stagedDealResult || clearHandEffect || Date.now() < state.boardUntil) {
      badge.hidden = true;
      return;
    }
    var remaining = Math.ceil((Date.parse(status.nextFreeAttemptAt) - currentServerMs()) / 1000);
    var ready = badge.querySelector(".deal-ready");
    var clock = badge.querySelector(".deal-clock");
    const guest = homeDealGuest();
    const caption = guest ? "🔒 Для игроков клуба" : "Доступно";
    if (ready.textContent !== caption) ready.textContent = caption;
    badge.classList.toggle("deal-locked",guest);
    const rules = badge.closest(".home-daily-poker")?.querySelector("p [data-home-daily-rules]");
    if (rules && rules.textContent !== (guest ? "i" : "?")) rules.textContent = guest ? "i" : "?";
    if(guest){
      const play=$("dailyPokerPlayBtn");
      if(play?.closest(".home-daily-poker")){
        play.hidden=false;
        play.disabled=false;
        if(play.textContent!=="Вступить в клуб")play.textContent="Вступить в клуб";
        const extra=$("dailyPokerExtraBtn");
        if(extra)extra.hidden=true;
        const balance=$("homeDealBalance");
        if(balance)balance.hidden=true;
        syncSpinsCounter(status);
      }
      clock.hidden=true;
      ready.hidden=badge.hidden=false;
      return;
    }
    ready.hidden = !status.canPlay;
    clock.hidden = !!status.canPlay || !(remaining > 0);
    if (!clock.hidden) {
      var output = clock.querySelector("strong");
      var label = formatDuration(remaining);
      if (output.textContent !== label) output.textContent = label;
    }
    badge.hidden = ready.hidden && clock.hidden;
  }

  function syncDealClock(data, receivedAt) {
    var serverMs = Date.parse(data.serverTime || "");
    if (Number.isFinite(serverMs)) dailyPokerState.serverDeltaMs = serverMs - (receivedAt || Date.now());
  }

  function updateTimer() {
    if (typeof document !== "undefined" && (
      document.hidden || !document.querySelector('[data-view="daily-poker"].view--active, [data-view="home"].view--active')
    )) return;
    var status = dailyPokerState.status || {};
    updateHomeDealStatus();
    var deadline = Date.parse(status.nextFreeAttemptAt);
    // Revalidate once per expired cooldown, never poll on a stale response.
    if (deadline <= currentServerMs() && !status.canPlay && !dailyPokerState.stagedDealResult &&
        !dailyPokerState.revealing && dailyPokerState.checkedDeadline !== deadline) {
      dailyPokerState.checkedDeadline = deadline;
      loadStatus();
    }
    if (!dailyPokerState.status) {
      var resultEl = $("dailyPokerResult");
      var current = resultEl ? String(resultEl.textContent || "").trim() : "";
      var isPrompt = resultEl && (resultEl.dataset.dailyPokerPrompt === "1" || current === DAILY_POKER_START_PROMPT);
      if (!current || isPrompt) setResultPrompt("Проверяем доступность раздачи…", [], false);
      return;
    }
    if (status.canPlay) {
      syncStartPrompt(status);
      return;
    }
    syncStartPrompt(status);
  }

  function syncSpinsCounter(data) {
    var el = $("dailyPokerAttemptsLeft");
    if (!el) return;
    var count = data && Number(data.attemptsLeft);
    var text = "Круток осталось: " + (data && Number.isFinite(count) ? Math.max(0, Math.floor(count)) : "—");
    if (el.closest && el.closest('.home-daily-poker')) {
      if(homeDealGuest()){
        const guestText="2 бесплатные попытки каждые 24 часа.";
        if(el.textContent!==guestText)el.textContent=guestText;
        return;
      }
      if (data?.subscriptionRequired) {
        const note = "2 бесплатные попытки каждые 24 часа";
        if (el.textContent !== note) el.textContent = note;
        return;
      }
      var n = Math.max(0, Math.floor(count));
      text = data && Number.isFinite(count)
        ? n + " " + pluralRu(n, "бесплатная попытка", "бесплатные попытки", "бесплатных попыток")
        : "—";
    }
    if (el.textContent !== text) el.textContent = text;
  }

  function showSpinsHelp() {
    var dialog = document.getElementById("dailyPokerSpinsHelp");
    if (!dialog) {
      dialog = document.createElement("dialog");
      dialog.id = "dailyPokerSpinsHelp";
      dialog.className = "daily-poker-spins-help";
      dialog.setAttribute("aria-labelledby", "dailyPokerSpinsHelpTitle");
      dialog.innerHTML = '<h2 id="dailyPokerSpinsHelpTitle">Как заработать крутки</h2><p><strong>Две бесплатные крутки каждые 24 часа.</strong> Отсчёт начинается с первой крутки.</p><p>Играйте в нарды, шахматы или бильярд со ставкой от <strong>300 фишек с каждого игрока</strong>.</p><p>За завершённую разовую партию <strong>оба игрока получают по 1 бесплатной крутке</strong>, в том числе при ничьей.</p><p>Если создан матч на очки или до нескольких побед — по одной крутке за весь матч. За отменённые и незавершённые игры крутки не начисляются.</p><button type="button">Понятно</button>';
      dialog.querySelector("button").onclick = function () { dialog.close(); };
      document.body.appendChild(dialog);
    }
    if (!dialog.open) dialog.showModal();
  }

  function setDealLoading(active) {
    var loading = $("homeDealLoading");
    if (loading) loading.hidden = !active;
  }

  function syncStatus(data) {
    if (!data) return;
    setDealLoading(false);
    dailyPokerState.status = data;
    syncSpinsCounter(data);
    setSubscribeRequirementsVisible(!!(data.subscriptionRequired || isDailyPokerRequirementCode(data.code)));
    if (Object.prototype.hasOwnProperty.call(data, "dailyPokerReminderSubscribed")) {
      setReminderButtonState(!!data.dailyPokerReminderSubscribed, false);
    }
    var homeBalance = $("homeDealBalance");
    if (homeBalance) {
      homeBalance.hidden = !Number.isFinite(data.bonusBalance);
      if (!homeBalance.hidden) {
        var amount = homeBalance.querySelector("b");
        amount.textContent = data.bonusBalance.toLocaleString("ru-RU");
        amount.nextSibling.textContent = " " + pluralRu(data.bonusBalance, "бонус", "бонуса", "бонусов");
      }
    }
    var balanceEl = $("dailyPokerBalance");
    var playBtn = $("dailyPokerPlayBtn");
    var extraBtn = $("dailyPokerExtraBtn");
    if (balanceEl) {
      balanceEl.innerHTML = data.bonusBalance == null ? "" : buildDailyPokerBalanceHtml(data.bonusBalance);
    }
    if(playBtn?.closest(".home-daily-poker") && homeDealGuest()){
      updateHomeDealStatus();
      return;
    }
    if (playBtn) {
      playBtn.hidden = !!(data.baseAttemptUsedToday && data.attemptsLeft > 0);
      playBtn.disabled = (!data.canPlay && !data.subscriptionRequired) || dailyPokerState.revealing;
      playBtn.textContent = "Раздать";
    }
    if (extraBtn) {
      extraBtn.hidden = !(data.baseAttemptUsedToday && data.attemptsLeft > 0);
      extraBtn.disabled = !data.canPlay || dailyPokerState.revealing;
      extraBtn.textContent = "Раздать";
    }
    updateTimer();
    syncStartPrompt(data);
  }

  function cloneStatus(status) {
    var out = {};
    Object.keys(status || {}).forEach(function (key) {
      out[key] = status[key];
    });
    return out;
  }

  function spendAttemptImmediately() {
    var status = dailyPokerState.status;
    if (!status) return;
    dailyPokerState.optimisticStatusBeforePlay = cloneStatus(status);
    var attemptsLeft = Math.max(0, parseInt(status.attemptsLeft || "0", 10) || 0);
    var next = cloneStatus(status);
    next.attemptsLeft = Math.max(0, attemptsLeft - 1);
    next.canPlay = next.attemptsLeft > 0 && status.canPlay !== false;
    dailyPokerState.status = next;
    syncSpinsCounter(next);
    syncStartPrompt(next);
  }

  function clearOptimisticSpend() {
    dailyPokerState.optimisticStatusBeforePlay = null;
  }

  function restoreOptimisticSpend() {
    var previous = dailyPokerState.optimisticStatusBeforePlay;
    dailyPokerState.optimisticStatusBeforePlay = null;
    if (previous) syncStatus(previous);
  }

  function hasStatusPayload(data) {
    return !!(data && (
      Object.prototype.hasOwnProperty.call(data, "canPlay") ||
      Object.prototype.hasOwnProperty.call(data, "attemptsLeft") ||
      Object.prototype.hasOwnProperty.call(data, "bonusBalance") ||
      Object.prototype.hasOwnProperty.call(data, "nextFreeAttemptAt")
    ));
  }

  function cardHtml(card, hidden, animate) {
    var suit = card && card.suit ? String(card.suit) : "";
    var rank = card && card.rank ? String(card.rank) : "";
    var suitClass = Object.prototype.hasOwnProperty.call(suitSymbols, suit) ? " daily-poker-card--suit-" + suit : "";
    if (hidden) return '<div class="daily-poker-card daily-poker-card--back" aria-hidden="true"></div>';
    return '<div class="daily-poker-card' + suitClass + (animate ? " daily-poker-card--dealt" : "") + '">' +
      '<span class="daily-poker-card__rank">' + esc(rank) + '</span>' +
      '<span class="daily-poker-card__corner-suit" aria-hidden="true">' + esc(suitSymbols[suit] || "?") + '</span>' +
      '<span class="daily-poker-card__suit">' + esc(suitSymbols[suit] || "?") + '</span>' +
      '</div>';
  }

  function setBoardActive(active) {
    var board = $("dailyPokerBoardCards");
    var zone = board && board.closest ? board.closest(".daily-poker__zone--board") : null;
    if (zone) zone.hidden = !active;
  }

  function renderEmptyCards() {
    var hole = $("dailyPokerHoleCards");
    var board = $("dailyPokerBoardCards");
    if (hole) {
      hole.classList.remove("is-dealing", "from-aces");
      hole.innerHTML = cardHtml(null, true) + cardHtml(null, true);
    }
    if (board) board.classList.remove("deal-slide");
    if (board) board.innerHTML = [0, 1, 2, 3, 4].map(function () { return cardHtml(null, true); }).join("");
    setBoardActive(true);
  }

  function resetManualDeal() {
    dailyPokerState.stagedDealResult = null;
    dailyPokerState.dealStage = "idle";
    dailyPokerState.activeDealButtonId = "";
  }

  function boardHtml(cards, openCount, animatedIndexes) {
    var source = Array.isArray(cards) ? cards : [];
    var animated = {};
    (Array.isArray(animatedIndexes) ? animatedIndexes : []).forEach(function (idx) {
      animated[Number(idx)] = true;
    });
    var out = [];
    for (var i = 0; i < 5; i += 1) {
      out.push(i < openCount && source[i] ? cardHtml(source[i], false, !!animated[i]) : cardHtml(null, true));
    }
    return out.join("");
  }

  function getDealButton() {
    if (dailyPokerState.activeDealButtonId) return $(dailyPokerState.activeDealButtonId);
    var extraBtn = $("dailyPokerExtraBtn");
    if (extraBtn && !extraBtn.hidden) return extraBtn;
    return $("dailyPokerPlayBtn");
  }

  function setDealButtonLabel(label) {
    var btn = getDealButton();
    if (btn) {
      btn.textContent = label;
      btn.disabled = false;
      btn.hidden = false;
    }
  }

  function setActiveDealButton(btn) {
    var playBtn = $("dailyPokerPlayBtn");
    var extraBtn = $("dailyPokerExtraBtn");
    dailyPokerState.activeDealButtonId = btn && btn.id ? btn.id : "";
    if (playBtn && extraBtn && dailyPokerState.activeDealButtonId) {
      playBtn.hidden = dailyPokerState.activeDealButtonId !== playBtn.id;
      extraBtn.hidden = dailyPokerState.activeDealButtonId !== extraBtn.id;
    }
  }

  function dailyPokerWinShareText(result) {
    var reward = result.reward || {}, prizes = [];
    if (Number(reward.ticketAmount) > 0) prizes.push("билет на турнир за " + formatRubles(reward.ticketAmount));
    if (Number(reward.bonusAmount) > 0) prizes.push(Number(reward.bonusAmount) + " бонусов");
    if (reward.grantsExtraAttempt) prizes.push("ещё одна попытка сегодня");
    var streak = result.ticketlessStreakAward;
    if (streak && Number(streak.amount) > 0) prizes.push("билет за " + formatRubles(streak.amount));
    if (!prizes.length && reward.title) prizes.push(cleanSentencePart(reward.title));
    return "♠ " + cleanSentencePart(result.handName || "Комбинация") + " в «Раздаче дня»!\n" +
      "Мой выигрыш: " + (prizes.join(" и ") || "без приза") + ".\n" +
      "Сыграй бесплатно в клубе «Два туза» ↓";
  }

  // Snapshot the live table geometry before another deal can replace the cards.
  // Canvas keeps the actual card layout and felt, without any action controls.
  function createDailyPokerWinImage() {
    var table = $("dailyPokerHoleCards").closest(".daily-poker__table");
    var bounds = table.getBoundingClientRect();
    var cards = Array.prototype.map.call(table.querySelectorAll(".daily-poker-card"), function (card) {
      var style = getComputedStyle(card), x = card.offsetWidth / 2, y = card.offsetHeight / 2;
      for (var node = card; node && node !== table; node = node.offsetParent) { x += node.offsetLeft; y += node.offsetTop; }
      // Ignore the temporary dealing animation when exporting the final hand.
      var translate = style.translate.split(/\s+/);
      y += parseFloat(translate[1]) || 0;
      return { x: x, y: y,
        w: card.offsetWidth, h: card.offsetHeight, angle: parseFloat(style.rotate) || 0,
        ink: style.getPropertyValue("--daily-poker-card-ink").trim() || "#101114",
        rank: card.querySelector(".daily-poker-card__rank").textContent,
        suit: card.querySelector(".daily-poker-card__suit").textContent };
    });
    var labels = Array.prototype.map.call(table.querySelectorAll(".daily-poker__zone-label"), function (label) {
      var rect = label.getBoundingClientRect(), style = getComputedStyle(label);
      return { text: label.textContent.trim(), x: rect.left + rect.width / 2 - bounds.left,
        y: rect.top + rect.height / 2 - bounds.top, size: parseFloat(style.fontSize), color: style.color };
    });
    // Home uses display:contents and places cards over the portrait.
    // Lay out those seven cards on the export felt independently of the banner.
    if (!bounds.width || !bounds.height) {
      bounds = { width: 1200, height: 900 };
      cards.forEach(function (card, i) {
        card.x = i < 2 ? 484 + i * 232 : 160 + (i - 2) * 220;
        card.y = i < 2 ? 260 : 665;
        card.w = 192;
        card.h = 276;
        card.angle = 0;
        card.ink = /[♥♦]/.test(card.suit) ? "#b5080b" : "#101114";
      });
      labels = labels.map(function (label, i) {
        return {text:label.text, x:600, y:i ? 470 : 70, size:40, color:"#fff2c7"};
      });
    }
    return new Promise(function (resolve, reject) {
      var image = new Image();
      image.onerror = function () { reject(new Error("Не удалось загрузить изображение стола")); };
      image.onload = function () {
        try {
          var canvas = document.createElement("canvas"), scale = 1200 / bounds.width;
          canvas.width = 1200; canvas.height = Math.round(bounds.height * scale);
          var ctx = canvas.getContext("2d");
          ctx.scale(scale, scale);
          ctx.drawImage(image, 0, 0, bounds.width, bounds.height);
          labels.forEach(function (label) {
            ctx.fillStyle = label.color; ctx.font = "bold " + label.size + "px Georgia";
            ctx.textAlign = "center"; ctx.textBaseline = "middle";
            ctx.fillText(label.text, label.x, label.y);
          });
          cards.forEach(function (card) {
            ctx.save(); ctx.translate(card.x, card.y); ctx.rotate(card.angle * Math.PI / 180);
            ctx.translate(-card.w / 2, -card.h / 2);
            var fill = ctx.createLinearGradient(0, 0, card.w, card.h);
            fill.addColorStop(0, "#fffdf3"); fill.addColorStop(1, "#e5decb");
            ctx.fillStyle = fill; ctx.strokeStyle = "#d8d0b9"; ctx.lineWidth = 1;
            ctx.shadowColor = "rgba(0,0,0,.48)"; ctx.shadowBlur = bounds.width * .016; ctx.shadowOffsetY = bounds.width * .012;
            ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(0, 0, card.w, card.h, bounds.width * .014); else ctx.rect(0, 0, card.w, card.h); ctx.fill();
            ctx.shadowColor = "transparent"; ctx.stroke(); ctx.fillStyle = card.ink;
            ctx.textAlign = "left"; ctx.textBaseline = "top";
            ctx.font = "900 " + bounds.width * .08 + "px Arial";
            ctx.fillText(card.rank, card.w * .08, card.h * .03);
            ctx.font = bounds.width * .045 + "px Arial";
            ctx.fillText(card.suit, card.w * .1, card.h * .34);
            ctx.font = bounds.width * .12 + "px Arial"; ctx.textAlign = "center";
            ctx.fillText(card.suit, card.w / 2, card.h * .45); ctx.restore();
          });
          canvas.toBlob(function (blob) {
            if (!blob) return reject(new Error("Не удалось подготовить картинку"));
            resolve(new File([blob], "daily-poker-win.png", { type: "image/png" }));
          }, "image/png");
        } catch (error) { reject(error); }
      };
      image.src = "./assets/daily-poker-table-felt-v2-light-v1.webp";
    });
  }

  function addWinShareButton(result) {
    if (!hasDailyPokerWin(result)) return;
    var host = $("dailyPokerResult");
    if (!host) return;
    var copy = document.createElement("div");
    copy.className = "daily-poker__result-copy";
    while (host.firstChild) copy.appendChild(host.firstChild);
    host.appendChild(copy);
    var button = document.createElement("button");
    button.type = "button"; button.className = "daily-poker__win-share";
    button.textContent = "Готовим картинку…"; button.disabled = true; host.appendChild(button);
    var text = dailyPokerWinShareText(result) + "\n" + buildDailyPokerInviteLink(), file = null;
    function prepare() {
      button.disabled = true; button.textContent = "Готовим картинку…";
      createDailyPokerWinImage().then(function (image) {
        file = image; button.disabled = false; button.textContent = "Поделиться";
      }).catch(function () {
        button.disabled = false; button.textContent = "Повторить подготовку картинки";
      });
    }
    prepare();
    function fallback() {
      var dialog = document.createElement("dialog"), objectUrl = URL.createObjectURL(file);
      dialog.style.cssText = "max-width: min(90vw, 480px); max-height: 85vh; overflow: auto; background: #101820; color: #ffda7d; border: 1px solid #ba9445; border-radius: 16px; padding: 16px";
      dialog.innerHTML = '<button type="button" data-close>Закрыть ×</button><p>Здесь нельзя отправить картинку автоматически. Сохраните её и прикрепите к сообщению вместе с текстом.</p><img alt="Ваша раскладка карт" style="width:100%;border-radius:12px"><p data-text style="white-space:pre-wrap"></p><a download="daily-poker-win.png">Сохранить картинку</a> <button type="button" data-copy>Скопировать текст и ссылку</button>';
      dialog.querySelector("img").src = objectUrl; dialog.querySelector("a").href = objectUrl;
      dialog.querySelector("[data-text]").textContent = text;
      dialog.querySelector("[data-close]").onclick = function () { dialog.close(); };
      dialog.querySelector("[data-copy]").onclick = function () {
        var copy = this;
        if (typeof pokerCopyTextToClipboard === "function") pokerCopyTextToClipboard(text).then(function (ok) {
          copy.textContent = ok ? "Скопировано" : "Выделите и скопируйте текст выше";
        });
      };
      dialog.addEventListener("close", function () { URL.revokeObjectURL(objectUrl); dialog.remove(); }, { once: true });
      document.body.appendChild(dialog); dialog.showModal();
    }
    button.onclick = function () {
      if (!file) { prepare(); return; }
      var payload = { files: [file], text: text };
      if (typeof navigator.share === "function" && navigator.canShare && navigator.canShare(payload)) {
        navigator.share(payload).catch(function (error) { if (!error || error.name !== "AbortError") fallback(); });
      } else fallback();
    };
  }

  // Only select the cards to illuminate. The server decides the hand and payout.
  function winningCardIndexes(result) {
    var cards = result.holeCards.concat(result.boardCards);
    var kind = result.handRank;
    var ranks = ["2","3","4","5","6","7","8","9","10","J","Q","K","A"];
    var order = cards.map(function (_, i) { return i; }).sort(function (a,b) {
      return ranks.indexOf(cards[b].rank) - ranks.indexOf(cards[a].rank);
    });
    if (["flush","straight_flush","royal_flush"].includes(kind)) {
      var suit = Object.keys(suitSymbols).find(function (s) {
        return cards.filter(function (c) { return c.suit === s; }).length >= 5;
      });
      order = order.filter(function (i) { return cards[i].suit === suit; });
      if (kind === "flush") return order.slice(0,5);
    }
    function same(rank) {
      return order.filter(function (i) { return cards[i].rank === rank; });
    }
    if (["straight","straight_flush","royal_flush"].includes(kind)) {
      var sequence = ["A"].concat(ranks);
      for (var end = sequence.length; end >= 5; end--) {
        var run = sequence.slice(end-5,end).map(function (r) { return same(r)[0]; });
        if (!run.includes(undefined)) return run;
      }
    }
    var groups = ranks.reverse().map(same);
    if (kind === "four_of_a_kind") return groups.find(function (g) { return g.length === 4; }) || [];
    var trips = groups.find(function (g) { return g.length === 3; });
    if (trips && kind === "three_of_a_kind") return trips;
    if (trips && kind === "full_house") {
      var pair = groups.find(function (g) { return g !== trips && g.length >= 2; });
      if (pair) return trips.concat(pair.slice(0,2));
    }
    return [];
  }

  // Two equal sprites. Source crops use the original 512px artwork coordinates.
  function drawDragon(ctx, art, red, x, y, height) {
    var half = art.naturalWidth / 2;
    ctx.drawImage(art,red ? half : 0,0,half,art.naturalHeight*height/512,x,y,256,height);
  }

  var clearHandEffect;
  function showHandEffect(result, hole, board) {
    var hero = hole && hole.closest(".home-daily-poker");
    var reward = result.reward;
    if (!hero || !board || !result.handRank || !reward || reward.boardOnly ||
        !(reward.ticketAmount || reward.bonusAmount || reward.grantsExtraAttempt)) return;
    var kind = result.handRank;
    var indexes = winningCardIndexes(result);
    if (!indexes.length) return;
    var cards = result.holeCards.concat(result.boardCards);
    var nodes = Array.from(hole.children).concat(Array.from(board.children));
    var chosen = indexes.map(function (i) { return nodes[i]; });
    var frame, canvas;
    clearHandEffect = function () {
      cancelAnimationFrame(frame);
      if (canvas) canvas.remove();
      chosen.forEach(function (el) { el.classList.remove("deal-lit"); });
      clearHandEffect = null;
    };
    chosen.forEach(function (el) { el.classList.add("deal-lit"); });
    var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    canvas = document.createElement("canvas");
    canvas.className = "deal-victory";
    canvas.dataset.hand = kind;
    canvas.setAttribute("aria-hidden","true");
    var ctx = canvas.getContext("2d");
    if (!ctx) return;
    // Use the original 1200 × 600 coordinates, with at most two pixels per CSS pixel.
    var width = Math.min(1200, Math.ceil((hero.clientWidth || 600) * Math.min(window.devicePixelRatio || 1, 2)));
    canvas.width = width;
    canvas.height = Math.ceil(width / 2);
    ctx.scale(width / 1200, canvas.height / 600);
    hero.appendChild(canvas);
    var royal = kind === "royal_flush", dragon = kind === "straight_flush";
    var set = kind === "three_of_a_kind", house = kind === "full_house";
    var back = new Image();
    back.src = "./assets/daily-poker-two-aces.svg";
    var art = new Image();
    if (dragon || royal) art.src = "./assets/home-ace-dragons.webp";
    var gold = "#ffe096", white = "#fffbe6", red = "#c4081b";
    var previousPaint, elapsed = 0;
    var cx = 280, cy = 273;
    var ticketAt = {three_of_a_kind:1.88,straight:2.24,flush:2.25,full_house:2.22,
      four_of_a_kind:2.19,straight_flush:2.55,royal_flush:3.06}[kind];

    function clamp(v) { return Math.min(1,Math.max(0,v)); }
    function ease(v) { v=clamp(v); return v*v*(3-2*v); }
    function pulse(v) { return Math.sin(Math.PI*clamp(v)); }
    function text(value,x,y,size,ink,width) {
      ctx.fillStyle = ink;
      ctx.font = "900 "+size+"px Arial,sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(value,x,y,width || 540);
    }
    function glint(x,y,r,color) {
      if (r<1) return;
      var glow=ctx.createRadialGradient(x,y,0,x,y,r);
      glow.addColorStop(0,white);
      glow.addColorStop(.24,color);
      glow.addColorStop(1,"transparent");
      ctx.fillStyle=glow;
      ctx.fillRect(x-r,y-r,2*r,2*r);
      ctx.fillStyle=white;
      ctx.fillRect(x-1.6,y-r,3.2,2*r);
      ctx.fillRect(x-r,y-1.6,2*r,3.2);
    }
    function burst(x,y,t,count) {
      if (t<0 || t>=1) return;
      ctx.save();
      ctx.globalAlpha=1-t;
      for (var i=0;i<count;i++) {
        var a=i*2.4, r=(23+i%9*13)*t;
        var px=x+Math.cos(a)*r, py=y+Math.sin(a)*r+37*t*t;
        if (i%6===0) glint(px,py,12*(1-t),gold);
        else {
          ctx.fillStyle=i%3 ? "#ffbc25" : white;
          ctx.fillRect(px,py,4,4);
        }
      }
      ctx.restore();
    }
    function suit(card,x,y,size) {
      text(suitSymbols[card.suit],x,y,size,["hearts","diamonds"].includes(card.suit)?red:"#10101a");
    }
    function face(card,x,y,scale,angle,light,alpha,flip) {
      if (alpha<=0) return;
      ctx.save();
      ctx.globalAlpha=alpha;
      ctx.translate(x,y);
      ctx.rotate(angle);
      ctx.scale(scale*(flip==null ? 1 : Math.max(.015,Math.abs(flip))),scale);
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(-50,-70,100,140,11);
      else ctx.rect(-50,-70,100,140);
      ctx.fillStyle=flip<0 ? "#121113" : white;
      ctx.strokeStyle=light ? "#ffcc44" : "#dfc285";
      ctx.shadowColor="#ffba11";
      ctx.shadowBlur=light*26*width/1200;
      ctx.lineWidth=3;
      ctx.fill();
      ctx.stroke();
      ctx.shadowBlur=0;
      if (flip<0) {
        ctx.clip();
        if (back.naturalWidth) ctx.drawImage(back,-50,-70,100,140);
        else text("♠",0,2,39,gold);
      } else {
        text(card.rank,0,-29,58,["hearts","diamonds"].includes(card.suit)?red:"#10101a",92);
        suit(card,0,30,70);
      }
      ctx.restore();
    }
    function bolt(x,age) {
      if (age<0 || age>.29) return;
      ctx.save();
      ctx.globalAlpha=clamp((.29-age)*7);
      ctx.shadowColor="#3aaaff";
      ctx.shadowBlur=22;
      ctx.lineJoin="round";
      ctx.beginPath();
      ctx.moveTo(x,232);
      for (var j=1;j<=23;j++) {
        var dx=Math.sin(j*j+Math.floor(age*28))*16+Math.sin(j*.5)*10;
        ctx.lineTo(x+dx,232-11*j);
        if (j%6===0) {
          ctx.lineTo(x+dx+23,242-11*j);
          ctx.lineTo(x+dx+37,240-11*j);
          ctx.moveTo(x+dx,232-11*j);
        }
      }
      ctx.strokeStyle="#4ccaff";
      ctx.lineWidth=9;
      ctx.stroke();
      ctx.strokeStyle="#fff";
      ctx.lineWidth=3;
      ctx.stroke();
      glint(x,235,88,"#9befff");
      ctx.restore();
      burst(x,253,age*3,25);
    }
    // Sample the flight through the head positions in the reference clips.
    var redFlight = [[500,290],[408,355],[269,363],[118,350],[64,289],[130,181],[278,142],[390,161],[502,249]];
    var redRoyal = [[835,343],[779,285],[614,173],[322,146],[158,262],[284,335],[440,180],[340,115],[280,218]];
    var goldRoyal = [[560,205],[602,301],[730,338],[698,200],[454,97],[209,130],[125,281],[274,344],[280,218]];
    function fly(path,t,black) {
      if (t<0 || t>1.15) return;
      var ink=black ? "#ffd743" : "#fc3813";
      ctx.save();
      ctx.lineCap="round";
      ctx.shadowColor=ink;
      ctx.shadowBlur=10;
      function at(u,k) {
        var n=u*(path.length-1), i=Math.min(path.length-2,Math.floor(n)), f=n-i;
        var a=path[Math.max(0,i-1)][k], b=path[i][k], c=path[i+1][k], d=path[Math.min(path.length-1,i+2)][k];
        return b+.5*f*(c-a+f*(2*a-5*b+4*c-d+f*(3*(b-c)+d-a)));
      }
      var prev;
      for (var j=46;j>=0;j--) {
        var u=t-j*(royal ? .006 : .005);
        if (u<0 || u>1) continue;
        var x=at(u,0), y=at(u,1);
        var w=(1-j/47)*clamp((1.08-t)*9);
        if (prev) {
          ctx.beginPath();
          ctx.moveTo(prev[0],prev[1]);
          ctx.lineTo(x,y);
          ctx.lineWidth=w*(royal?39:28);
          ctx.strokeStyle=ink;
          ctx.stroke();
          ctx.lineWidth=2;
          ctx.strokeStyle="#fff392";
          ctx.stroke();
          ctx.fillStyle=gold;
          ctx.fillRect(x+Math.sin(j*71)*21,y+Math.cos(j*41)*22,3,3);
        }
        prev=[x,y];
      }
      if (t<=1 && art.naturalWidth) {
        ctx.translate(at(t,0),Math.min(356,at(t,1)));
        var right=at(Math.min(1,t+.01),0)>at(t,0);
        var size=(royal ? .60 : .50)*clamp(t*14)*clamp((1-t)*12);
        ctx.scale(right?-size:size,size);
        ctx.beginPath();
        ctx.ellipse(0,-29,148,174,0,0,Math.PI*2);
        ctx.clip();
        drawDragon(ctx,art,!black,-129,-183,340);
      }
      ctx.restore();
    }

    var extra = reward.grantsExtraAttempt;
    var prize = reward.ticketAmount ? "Билет  "+formatRubles(reward.ticketAmount)
      : reward.bonusAmount ? reward.bonusAmount+" бонусов" : "+1 попытка";
    function ticket(t) {
      var two = extra && reward.bonusAmount;
      ctx.save();
      ctx.translate(cx,119);
      ctx.globalAlpha=ease(t/.24);
      var shape=new Path2D("M-244 -46 H244 V-14 A14 14 0 0 0 244 14 V46 H-244 V14 A14 14 0 0 0 -244 -14Z");
      var gradient=ctx.createLinearGradient(0,-46,0,46);
      gradient.addColorStop(0,"#fff5b3");
      gradient.addColorStop(.52,"#edb552");
      gradient.addColorStop(1,"#fff2b3");
      ctx.fillStyle=gradient;
      ctx.shadowBlur=18;
      ctx.shadowColor="#ffbc27";
      ctx.fill(shape);
      ctx.shadowBlur=0;
      ctx.clip(shape);
      ctx.strokeStyle="#ffe197";
      ctx.lineWidth=5;
      ctx.stroke(shape);
      ctx.fillStyle="#795024";
      for(var i=-44;i<46;i+=10) ctx.fillRect(-142,i,2,6);
      text("♛",-193,0,49,"#623300");
      text(prize,48,two?-16:0,two?34:41,"#321900",348);
      if (two) text("+1 попытка",48,21,26,"#392100");
      ctx.rotate(.3);
      ctx.fillStyle="#ffffff66";
      ctx.fillRect(-355+850*t,-180,41,360);
      ctx.restore();
    }

    var win = indexes.slice();
    if (kind==="flush" || set) win.sort(function(a,b){return (a+5)%7-(b+5)%7;});
    if (kind==="four_of_a_kind") {
      var suitOrder = ["hearts","spades","diamonds","clubs"];
      win.sort(function(a,b){return suitOrder.indexOf(cards[a].suit)-suitOrder.indexOf(cards[b].suit);});
    }
    function combination(t) {
      var gather=ease((t-.71)/.51);
      var gap=house ? pulse((t-1.11)/.87) : 0;
      var fan=set ? pulse((t-1.12)/.65) : 0;
      var merge=house ? pulse((t-1.89)/.38) : 0;
      // Fade only the unused board cards. Copies of the pocket cards leave the hand.
      for (var k=2;k<7;k++) {
        if (win.includes(k)) continue;
        face(cards[k],64+(k-2)*108,cy,1,0,0,1-gather,k===6?Math.cos(Math.PI*ease((t-.29)/.32)+Math.PI):1);
      }
      win.forEach(function (index,i) {
        var pos=i-(win.length-1)/2;
        var fromX=index<2 ? 675+index*136 : 64+(index-2)*108;
        var fromY=index<2 ? 266 : cy;
        var wave=kind==="straight" ? pulse((t-1.18-i*.16)/.29) : 0;
        var x=cx+pos*(set?139:108)+gap*(i<3?-6:24)+merge*(i<3?12:-12);
        var y=cy-31*fan-35*wave-22*Math.sin(gather*Math.PI);
        var angle=fan*pos*.21+gap*(i%3-1)*.09;
        var flip=index===6 ? Math.cos(Math.PI*ease((t-.29)/.32)+Math.PI) : 1;
        face(cards[index],fromX+(x-fromX)*gather,fromY+(y-fromY)*gather,
          1+(set ? .24*gather : 0)+wave*.09+fan*.09,angle,
          gather*(.56+wave+fan),index<2?clamp(gather*4):1,flip);
        if (kind==="straight") {
          glint(x,y+57,wave*58,gold);
          burst(x,y+56,(t-1.34-i*.16)/.33,12);
        }
        if (set) {
          glint(x,358,60*pulse((t-1.60)/.35),gold);
          burst(x,353,(t-1.7)/.49,18);
        }
      });
      glint(496,205,61*pulse((t-.28)/.34),white);
      if (kind==="four_of_a_kind") {
        for (var j=0;j<4;j++) bolt(118+108*j,t-1.23-j*.135);
      } else if (house) {
        burst(335,307,(t-1.96)/.57,58);
      } else if (kind==="flush") {
        var f=ease((t-1.15)/.55);
        ctx.save();
        ctx.shadowColor=["hearts","diamonds"].includes(cards[win[0]].suit)?"#ff1244":"#c0dfff";
        ctx.shadowBlur=24;
        ctx.globalAlpha=clamp((2.26-t)*5);
        win.forEach(function(index,i){
          var u=ease((t-1.13-i*.021)/.47);
          if (u>0 && u<1) suit(cards[index],64+108*i+(cx-64-108*i)*u,290+78*u,58);
        });
        if(f>.74) suit(cards[win[0]],cx,371,99*pulse((t-1.49)/.72));
        ctx.restore();
        burst(cx,360,(t-1.9)/.44,42);
      } else if (dragon) {
        fly(redFlight,(t-1.15)/1.34,false);
        burst(495,246,(t-2.42)/.51,42);
      } else if (royal) {
        var phase=(t-1.1)/1.65;
        fly(redRoyal,phase,false);
        fly(goldRoyal,phase,true);
        burst(cx,218,(t-2.62)/.54,60);
        if(t>2.65) text("♛",cx,378,54*ease((t-2.65)/.2),gold);
      }
    }
    function paint(now) {
      if (!hero.contains(hole) || !canvas.isConnected) return clearHandEffect();
      // Freeze the final frame until the next deal or an account switch.
      // Never skip the whole celebration after a long WebView frame.
      if (previousPaint != null) elapsed += Math.max(0, Math.min(100, now-previousPaint));
      previousPaint = now;
      var t=reduced ? ticketAt+.85 : Math.min(elapsed/1000,ticketAt+.85);
      if (t < ticketAt + .85) frame=requestAnimationFrame(paint);
      ctx.clearRect(0,0,1200,600);
      var rise=ease((t-ticketAt+.2)/.25);
      var title=t<.71?"Ривер":DAILY_POKER_HAND_LABELS[kind];
      if (!rise) text("Р А З Д А Ч А   Д Н Я",cx,43,22,gold);
      text(title,cx,122-82*rise,59-16*rise,white,520);
      combination(t);
      if (t>ticketAt) ticket(t-ticketAt);
    }
    paint(performance.now());
  }

  function setDealReaction(result) {
    if (clearHandEffect) clearHandEffect();
    var scene = document.querySelector(".home-daily-poker .deal-scene");
    if (!scene) return;
    if (result) scene.dataset.reaction = hasDailyPokerWin(result) ? "joy" : "anger";
    else delete scene.dataset.reaction;
  }

  function finishManualDeal() {
    if (stopDealFire) stopDealFire();
    var hole = $("dailyPokerHoleCards");
    var board = $("dailyPokerBoardCards");
    var result = dailyPokerState.stagedDealResult || {};
    if (hole) hole.innerHTML = (result.holeCards || []).map(function (card) { return cardHtml(card, false, false); }).join("");
    if (board) board.innerHTML = boardHtml(result.boardCards || [], 5, [4]);
    dailyPokerState.revealing = false;
    setResultText(formatResultLine(result), false);
    setDealReaction(result);
    addWinShareButton(result);
    resetManualDeal();
    dailyPokerState.boardUntil = Date.now() + (hasDailyPokerWin(result) ? 4300 : 4000);
    syncStatus(result);
    showHandEffect(result, hole, board);
    window.dispatchEvent(new Event("poker-daily-hand-finished"));
    dailyPokerWinnersCacheAt = 0;
    if (document.querySelector('[data-view="daily-poker"].view--active')) loadWinners({ force: true });
  }

  function advanceManualDeal() {
    var board = $("dailyPokerBoardCards");
    var result = dailyPokerState.stagedDealResult;
    if (!result || dailyPokerState.revealing) return;
    if (dailyPokerState.dealStage === "hole") {
      removeOutgoingReady();
      if (board) board.classList.remove("deal-slide");
      // The dragons can finish above the hand while the flop opens.
      if (board) board.innerHTML = boardHtml(result.boardCards || [], 3, [0, 1, 2]);
      dailyPokerState.dealStage = "flop";
      setResultText(streetLine(result.holeCards, result.boardCards.slice(0, 3)), false);
      setDealButtonLabel("Раздать терн");
      return;
    }
    if (dailyPokerState.dealStage === "flop") {
      if (board) board.innerHTML = boardHtml(result.boardCards || [], 4, [3]);
      dailyPokerState.dealStage = "turn";
      setResultText(streetLine(result.holeCards, result.boardCards.slice(0, 4)), false);
      setDealButtonLabel("Раздать ривер");
      return;
    }
    if (dailyPokerState.dealStage === "turn") {
      finishManualDeal();
    }
  }

  var dealLines = {
    trash: [
      "О, бесплатная проверка характера!",
      "Тренер сказал расширять диапазон…",
      "Главное, чтобы никто не вскрыл.",
      "На таких руках и строится легенда!",
      "Блефовать так блефовать!",
      "Зато соперник точно не положит меня на это.",
      "Карты слабые, зато я красивый.",
      "Сейчас покажу, зачем мне два банана.",
      "Кто-нибудь видел кнопку пересдачи?",
      "Дилер, у нас с тобой проблемы?",
      "Ну ок, до флопа все равны!",
      "Кулера от*издить хватит!",
      "О, любимая рука тренера!",
      "А фолд тут где?",
      "Так, ладно. Блефовать я умею.",
      "Такое даже в блеф показывать стыдно!"
    ],
    pair: [
      "Двое есть, ещё двоих и домой!",
      "Сетик, родной, я тебя жду.",
      "Пахнет каре. Или бананами.",
      "О, близнецы подъехали!",
      "Третья карта, выходи, я всё прощу!",
      "Сейчас бы флоп по-братски.",
      "Дилер, добавь ещё одну такую же!",
      "Начало фул-хауса положено!",
      "Опа, чувствую карешечку!",
      "Двое уже тут. Где остальные?",
      "Сет на флопе — и я молчу!",
      "Третьего ждём. Четвёртый тоже заходи!"
    ],
    premium: [
      "Так, спокойно. Не спугнуть бы рыбу.",
      "Где тут кнопка «Забрать всё»?",
      "Мам, я почти богат!",
      "Ради этого я и терпел!",
      "Только бы какой-нибудь 72 не переехал.",
      "Пристегнитесь, сейчас будет дорого!",
      "Уберите улыбку с моего лица!",
      "Наконец-то можно играть по чарту!",
      "Вот теперь я профессионал.",
      "Кто там хотел посмотреть флоп подешевле?",
      "Тренер, можно я сам?",
      "Так, главное — не улыбаться.",
      "С такой рукой я даже очки сниму!",
      "А вот теперь зовите Кулера!"
    ],
    suited: [
      "Красивые! Даже выбрасывать жалко.",
      "Флеш-дро мне и кофе без сахара.",
      "Ну всё, я за стрит-флешом!",
      "Такие руки тренер запрещал выбрасывать.",
      "Масть есть, осталось договориться с дилером.",
      "За красоту уже должны платить!",
      "Сейчас как натяну на ривере!",
      "Моя остановка — стрит-флеш!",
      "Ехала за флешом!",
      "И в масть, и по порядку. Кто мешал?",
      "Стрит или флеш? А давай оба!",
      "Три в масть, пожалуйста. Я подожду."
    ],
    connected: [
      "По порядку рассчитайсь!",
      "Два звена есть, собираем цепочку.",
      "Стрит сам себя не соберёт!",
      "Ещё три ступеньки — и мы наверху.",
      "А ведь могло быть и в масть…",
      "Ну давай, дилер, продолжи последовательность!",
      "Соседи! Зовите весь подъезд!",
      "Начало стрита есть. Дальше сам!",
      "Кто тут следующий по порядку?",
      "Ещё троих — и в линеечку!"
    ],
    other: [
      "Пора включать покерфейс!",
      "Такую руку я уже где-то проигрывал.",
      "Шансы есть. Математику не зовите.",
      "По ощущениям, процентов сто на победу.",
      "Я бы выкинул, но вы же смотрите.",
      "Сейчас узнаем, любит ли меня ГСЧ.",
      "Если что, это был мув по солверу.",
      "Записывайте, сейчас будет обучающий материал!",
      "Ну-ка, что там на флопе?",
      "Лицо каменное. Лапки потеют.",
      "Я в деле. Открывай!",
      "Пока по плану. План потом придумаю."
    ]
  };
  var previousDealLines = [];
  var currentDealLines = [];

  function pickDealLine(options) {
    function unused(line) {
      return !previousDealLines.includes(line) && !currentDealLines.includes(line);
    }
    var choices = options.filter(unused);
    if (!choices.length) choices = clubStreetLines.neutral.filter(unused);
    var line = choices[Math.floor(Math.random() * choices.length)];
    currentDealLines.push(line);
    return line;
  }

  function openingHandLine(cards) {
    previousDealLines = currentDealLines;
    currentDealLines = [];
    var ranks = ["2","3","4","5","6","7","8","9","10","J","Q","K","A"];
    var a = cards && cards[0], b = cards && cards[1];
    if (!a || !b) return pickDealLine(["Ну-ка, что там на флопе?"]);
    var x = ranks.indexOf(a.rank), y = ranks.indexOf(b.rank);
    var high = ranks[Math.max(x,y)], low = ranks[Math.min(x,y)];
    if (high === "K" && low === "10") {
      var emil = "Масть Эмиля в моих руках!";
      return pickDealLine(previousDealLines.includes(emil) ? ["Эмиль, опять твои король с десяткой!"] : [emil]);
    }
    var group = "other";
    if (high === low) group = "pair";
    else if (high === "A" && (low === "K" || low === "Q")) group = "premium";
    else if (Math.abs(x-y) === 1 || (high === "A" && low === "2")) {
      group = a.suit === b.suit ? "suited" : "connected";
    } else if (x >= 0 && y >= 0 && Math.max(x,y) <= ranks.indexOf("J") &&
               Math.min(x,y) <= ranks.indexOf("7") && Math.abs(x-y) >= 3) {
      group = "trash";
    }
    var options = dealLines[group];
    if (group === "pair" && ["A","K","Q","J"].includes(high)) options = options.concat(dealLines.premium);
    return pickDealLine(options);
  }

  // Only visible cards enter the commentary. The server still decides the result.
  function streetRead(hole, board) {
    var ranks = ["2","3","4","5","6","7","8","9","10","J","Q","K","A"];
    var cards = hole.concat(board);
    var count = rank => cards.filter(c => c.rank === rank).length;
    var onBoard = rank => board.filter(c => c.rank === rank).length;
    var groups = n => ranks.filter(r => count(r) === n);
    var pairs = groups(2), trips = groups(3);
    var suited = cards.filter(c => cards.filter(x => x.suit === c.suit).length >= 4);
    var flush = suited.length >= 5;
    var windows = ["A"].concat(ranks);
    var outs = new Set(), straight = false, draw = "";
    for (var i = 0; i < 10; i++) {
      var run = windows.slice(i, i + 5);
      if (run.every(r => suited.some(c => c.rank === r))) return {kind:i === 9 ? "royal" : "straightFlush"};
      var missing = run.filter(r => !count(r));
      if (!missing.length) straight = true;
      if (missing.length === 1) {
        outs.add(missing[0]);
        if (run.filter(r => suited.some(c => c.rank === r)).length === 4) draw = "straightFlushDraw";
      }
    }
    var quads = groups(4)[0];
    if (quads) return {kind:onBoard(quads) === 4 ? "boardQuads" : "quads"};
    if (trips.length && (pairs.length || trips.length > 1)) return {kind:"full"};
    if (flush) return {kind:"flush"};
    if (straight) return {kind:"straight"};
    if (trips.length) return {kind:["","set","trips","boardTrips"][onBoard(trips[0])]};
    var mine = pairs.filter(r => onBoard(r) < 2);
    if (pairs.length >= 2) return {kind:mine.length ? "two" : "boardTwo"};
    var pair = mine[0];
    var high = Math.max(...board.map(c => ranks.indexOf(c.rank)));
    var kind = "air";
    if (pair && !onBoard(pair)) kind = ranks.indexOf(pair) > high ? "over" : "pocket";
    else if (pair) kind = ranks.indexOf(pair) === high ? "top" : "lower";
    else if (pairs.length) kind = "boardPair";
    else if (hole.every(c => ranks.indexOf(c.rank) > high)) kind = "overs";
    var suit = suited[0]?.suit;
    var four = suit && hole.some(c => c.suit === suit);
    if (draw && four) kind = draw;
    else if (four && outs.size) kind = "combo";
    else if (four) kind = pair ? "pairFlush" : "flushDraw";
    else if (outs.size > 1) kind = "double";
    else if (outs.size) kind = "gut";
    else if (suit) kind = "boardFlush";
    return {kind, pair, suit, out:Array.from(outs)[0]};
  }

  var clubStreetLines = {
    blank: ["Вот и потух ваш Вааар"],
    "neutral": [
      "Кулер, только не подглядывай!",
      "Паша, открывай следующую!",
      "Марсель, как тебе такой поворот?",
      "Тони, держи кулаки!",
      "Игорь, что скажешь?",
      "Ярик, твой прогноз?"
    ],
    "miss": [
      "О, любимый флоп Кулера!"
    ],
    "lower": [
      "С такой парой Кулер бы запушил.",
      "С такой парой и я на аскезе, как Алёнка.",
      "Ярик бы уже объяснил, чья это вина.",
      "Даже Бабник такую пару не выбрал бы.",
      "Игорь бы тут Омаху хай-лоу предложил."
    ],
    "top": [
      "Капченый бы тут уже пустил дым в глаза.",
      "Топ-пара! Похоже, я влез в стрик Максимки.",
      "Ик бы тут сразу выдал «Чек не дам!»"
    ],
    "two": [
      "У Сани два кота, у меня две пары!",
      "Передайте Андрюхе спасибо за очко.",
      "Две пары! Бабник бы обеим клялся в любви.",
      "Марсель бы обе пары сдал в ломбард, чтоб на Тритон поехать."
    ],
    "double": [
      "Две дороги! Паша бы по полю срезал."
    ],
    "flushDraw": [
      "Тони бы из дракона ещё одну в масть выдоил.",
      "У Фокса из хвоста пятая в масть торчит!"
    ],
    "set": [
      "Капченый бы такой сет в дыму спрятал.",
      "У Сани свой сет — два кота и пиво.",
      "У Ебоборика на стрике сет — это промах.",
      "Ик бы и с сетом сказал «Чек не дам!»",
      "Фокс бы сет под лисий хвост спрятал."
    ],
    "full": [
      "Марсель бы этот дом продал ради Тритона.",
      "Даже Ярик Токсик не нашёл к чему придраться!",
      "Полный дом! Бабник опять всех позвал.",
      "Фулл! У Морпеха в доме ещё и конюшня.",
      "У меня фулл, а Игорь всё лоу ищет."
    ],
    "quads": [
      "Рон Добряк себе ни одной не оставил!"
    ],
    "royal": [
      "Роял! Марсель уже гуглит билеты на Тритон."
    ],
    "air": [
      "Капченый опять весь борд задымил.",
      "Так мимо, как будто летел во Владик, а оказался в Гродно.",
      "У Алёнки аскеза, а не попадаю я.",
      "Ярик за такой борд уже получил бы мут.",
      "Пока Ебоборик на стрике, нам ничего не светит.",
      "Андрюха бы уже предложил сыграть в очко.",
      "Тут даже Ик дал бы чек.",
      "Опять Морпех лошадиной бошкой борд закрыл.",
      "Фокс опять хвостом все ауты смахнул."
    ],
    "gut": [
      "Рон Добряк и гатшот бы мне закрыл.",
      "Из такой ямы только Паша Тракторист вытащит.",
      "Морпех бы эту дырку конём перепрыгнул."
    ],
    "straight": [
      "Пять в ряд! Опять за Пашиным трактором пробка.",
      "Андрюха Очко уже насчитал перебор."
    ],
    "straightFlushDraw": [
      "До стрит-флеша капля. Тони бы выдоил!"
    ],
    "straightFlush": [
      "Стрит-флеш! Тони всё-таки подоил дракона!"
    ],
    "strong": [
      "А вот теперь зовите Кулера!",
      "Капченый бы тут уже пустил дым в глаза."
    ]
  };

  function streetLine(hole, board) {
    var kind = streetRead(hole, board).kind;
    var group = {
      overs:"air", boardFlush:"air", boardPair:"air", boardTrips:"air",
      pocket:"lower", over:"strong", trips:"strong", flush:"strong",
      boardTwo:"two", boardQuads:"quads", pairFlush:"flushDraw", combo:"flushDraw"
    }[kind] || kind;
    var options = clubStreetLines[group];
    if (kind === "air") options = options.concat(clubStreetLines.blank);
    if (board.length === 3 && group === "air") options = options.concat(clubStreetLines.miss);
    return pickDealLine(options);
  }

  function revealCards(result, triggerBtn) {
    rememberDailyPokerHand(result);
    var hole = $("dailyPokerHoleCards");
    var board = $("dailyPokerBoardCards");
    dailyPokerState.stagedDealResult = result || {};
    dailyPokerState.dealStage = "hole";
    setActiveDealButton(triggerBtn || getDealButton());
    dailyPokerState.revealing = false;
    setResultText(hole && hole.closest(".home-daily-poker")
      ? openingHandLine(result.holeCards)
      : "Карты на руках. Следующий ход — флоп.", false);
    if (hole) hole.classList.toggle("from-aces", !!hole.querySelector(".daily-poker-card--back"));
    setBoardActive(true);
    if (hole) hole.innerHTML = (result.holeCards || []).map(function (card) { return cardHtml(card, false, true); }).join("");
    if (board) board.innerHTML = boardHtml(result.boardCards || [], 0);
    var animate = board && board.animate && hole && hole.closest(".home-daily-poker") &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setDealButtonLabel(animate ? "Раздаём…" : "Раздать флоп");
    if (animate) {
      var delay = Math.max(240,380-parseFloat(hole.style.getPropertyValue("--deal-wait") || 0));
      // Match the first card and status travel exactly. Each following card enters
      // from the same edge and brakes at its own slot.
      var easing = "cubic-bezier(.27,.12,.27,1)";
      var travel = board.clientWidth * 45.8 / 45;
      var statusCopy = outgoingReady;
      if (statusCopy) {
        var slide = statusCopy.animate([{transform:"none"},{transform:"translate3d(-"+travel+"px,0,0)"}],
          {delay:delay,duration:380,easing:easing,fill:"both"});
        slide.onfinish = function () { if (statusCopy === outgoingReady) removeOutgoingReady(); };
      }
      board.classList.add("deal-slide");
      Array.from(board.children).forEach(function (card,i) {
        card.animate([
          {transform:"translate3d("+(travel-card.offsetLeft)+"px,0,0)",opacity:0},
          {opacity:1,offset:.10},
          {transform:"none",opacity:1}
        ],{delay:delay+i*60,duration:380-i*45,easing:easing,fill:"backwards"});
      });
      var resultBox = $("dailyPokerResult");
      setTimeout(function () {
        if (dailyPokerState.stagedDealResult === result && dailyPokerState.dealStage === "hole") {
          setDealButtonLabel("Раздать флоп");
        }
      },delay+440);
      if (resultBox) openingSpeech = resultBox.animate([{opacity:0},{opacity:1}],{delay:delay+380,duration:150,fill:"backwards"});
    }
  }

  function idempotencyKey() {
    if (window.crypto && typeof window.crypto.randomUUID === "function") return window.crypto.randomUUID();
    return "daily_" + Date.now() + "_" + Math.random().toString(36).slice(2, 12);
  }

  function dailyPokerDeviceId() {
    return typeof pokerGetRaffleStableDeviceId === "function" ? pokerGetRaffleStableDeviceId() : "";
  }

  function setBusy(on) {
    var playBtn = $("dailyPokerPlayBtn");
    var extraBtn = $("dailyPokerExtraBtn");
    if (playBtn) playBtn.disabled = !!on;
    if (extraBtn) extraBtn.disabled = !!on;
  }

  function showMessage(text, isError) {
    setResultText(text || "", !!isError);
  }

  function openDailyPokerRequirementLink(data) {
    var url = data && data.openUrl ? String(data.openUrl) : "";
    if (!url && data && data.code === "BOT_REQUIRED") url = "https://t.me/Poker_dvatuza_bot";
    if (!url && data && data.code === "SUBSCRIPTION_REQUIRED") url = "https://t.me/Poker_dvatuza_bot";
    if (!url) return false;
    try {
      if (typeof window.tryTelegramWebAppExpandBurst === "function") window.tryTelegramWebAppExpandBurst();
      var tg = window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : null;
      if (tg && tg.openTelegramLink) {
        tg.openTelegramLink(url);
        return true;
      }
      if (typeof window.open === "function") {
        window.open(url, "_blank");
        return true;
      }
    } catch (e) {}
    return false;
  }

  function isDailyPokerRequirementCode(code) {
    return code === "BOT_REQUIRED" || code === "SUBSCRIPTION_REQUIRED" || code === "TELEGRAM_REQUIRED";
  }

  function isDailyPokerIdentityConflictCode(code) {
    return [
      "SAME_DEVICE",
      "SAME_TELEGRAM",
      "SAME_POKER21",
      "SAME_DT_ID",
      "SAME_IP",
    ].indexOf(String(code || "").toUpperCase()) !== -1;
  }

  function setSubscribeRequirementsVisible(visible) {
    var el = document.querySelector(".daily-poker__subscribe-requirements");
    if (!el) return;
    el.hidden = !visible;
    el.setAttribute("aria-hidden", visible ? "false" : "true");
  }

  function setReminderButtonState(subscribed, busy) {
    dailyPokerState.reminderSubscribed = !!subscribed;
    var btn = $("dailyPokerNotifyBtn");
    if (!btn) return;
    btn.disabled = !!busy;
    btn.dataset.subscribed = subscribed ? "1" : "0";
    btn.setAttribute(
      "aria-label",
      subscribed ? "Отключить уведомление об окончании таймера" : "Получать уведомление об окончании таймера"
    );
    btn.setAttribute("title", subscribed ? "Уведомление включено" : "Получать уведомление");
  }

  function readJson(r) {
    return r.text().then(function (text) {
      if (!text) return {};
      try {
        return JSON.parse(text);
      } catch (e) {
        var err = new Error("Сервер вернул неожиданный ответ. Обновите приложение и попробуйте ещё раз.");
        err.status = r && r.status;
        err.raw = String(text || "").slice(0, 120);
        throw err;
      }
    });
  }

  function buildDailyPokerInviteLink() {
    if (typeof pokerBuildPersonalInviteLink === "function") return pokerBuildPersonalInviteLink("daily_poker");
    if (typeof buildMiniAppStartLink === "function") return buildMiniAppStartLink("daily_poker");
    var appUrl = "";
    if (typeof getAppBaseUrlForLinks === "function") appUrl = getAppBaseUrlForLinks();
    if (!appUrl && typeof location !== "undefined") appUrl = String(location.origin || "") + "/";
    appUrl = String(appUrl || "").trim().replace(/\/+$/, "");
    if (!appUrl) return "";
    return appUrl + (appUrl.indexOf("?") >= 0 ? "&" : "?") + "startapp=daily_poker";
  }

  function openDailyPokerInvite(evt) {
    if (evt && typeof evt.preventDefault === "function") evt.preventDefault();
    if (evt && typeof evt.stopPropagation === "function") evt.stopPropagation();
    if (typeof window.tryTelegramWebAppExpandBurst === "function") window.tryTelegramWebAppExpandBurst();
    var link = buildDailyPokerInviteLink();
    if (link) {
      var original = new URL(link, location.href);
      var start = original.searchParams.get("startapp") || "daily_poker";
      var base = location.origin;
      link = new URL("/daily-poker-invite.html", base || location.origin).href + "?startapp=" + encodeURIComponent(start);
    }
    if (!link) {
      showMessage("Не удалось подготовить ссылку. Попробуйте обновить приложение.", true);
      return;
    }
    var shareUrl = typeof pokerBuildTelegramShareUrlDialog === "function"
      ? pokerBuildTelegramShareUrlDialog(link, DAILY_POKER_INVITE_TEXT)
      : "https://t.me/share/url?url=" + encodeURIComponent(link) + "&text=" + encodeURIComponent(DAILY_POKER_INVITE_TEXT);
    var tgw = window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : null;
    function recordInviteShare() {
      if (typeof recordShareButtonClick === "function") recordShareButtonClick("daily_poker_invite");
    }
    function openTelegramShare() {
      if (tgw && typeof tgw.openTelegramLink === "function") tgw.openTelegramLink(shareUrl);
      else if (tgw && typeof tgw.openLink === "function") tgw.openLink(shareUrl);
      else window.open(shareUrl, "_blank");
      recordInviteShare();
    }
    if (typeof pokerTryPwaWebShare === "function") {
      pokerTryPwaWebShare({ title: "Раздача дня", text: DAILY_POKER_INVITE_TEXT, url: link }).then(function (pwaOk) {
        if (pwaOk) {
          recordInviteShare();
          return;
        }
        openTelegramShare();
      });
      return;
    }
    openTelegramShare();
  }

  function copyTextToClipboard(text) {
    text = String(text || "");
    if (!text) return Promise.reject(new Error("empty"));
    function copyWithTextarea(resolve, reject) {
      var textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "readonly");
      textarea.style.position = "fixed";
      textarea.style.left = "-9999px";
      textarea.style.top = "0";
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      try {
        if (document.execCommand && document.execCommand("copy")) resolve();
        else reject(new Error("copy failed"));
      } catch (err) {
        reject(err);
      } finally {
        document.body.removeChild(textarea);
      }
    }
    if (typeof navigator !== "undefined" && navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      return navigator.clipboard.writeText(text).catch(function () {
        return new Promise(copyWithTextarea);
      });
    }
    return new Promise(copyWithTextarea);
  }

  function setCopyButtonCopied(btn) {
    if (!btn) return;
    btn.classList.add("daily-poker__copy-btn--copied");
    btn.setAttribute("aria-label", "Ссылка скопирована");
    if (dailyPokerState.copyFeedbackTimer) clearTimeout(dailyPokerState.copyFeedbackTimer);
    dailyPokerState.copyFeedbackTimer = setTimeout(function () {
      btn.classList.remove("daily-poker__copy-btn--copied");
      btn.setAttribute("aria-label", "Скопировать личную пригласительную ссылку на Раздачу дня");
      dailyPokerState.copyFeedbackTimer = null;
    }, 1400);
  }

  function copyDailyPokerLink(evt) {
    if (evt && typeof evt.preventDefault === "function") evt.preventDefault();
    if (evt && typeof evt.stopPropagation === "function") evt.stopPropagation();
    var btn = evt && evt.currentTarget ? evt.currentTarget : $("dailyPokerCopyLinkBtn");
    var link = buildDailyPokerInviteLink();
    if (!link) {
      showMessage("Не удалось подготовить ссылку. Попробуйте обновить приложение.", true);
      return;
    }
    copyTextToClipboard(link).then(function () {
      var tgw = window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : null;
      if (tgw && tgw.HapticFeedback && typeof tgw.HapticFeedback.notificationOccurred === "function") {
        tgw.HapticFeedback.notificationOccurred("success");
      }
      setCopyButtonCopied(btn);
      showMessage("Ссылка скопирована.", false);
    }).catch(function () {
      showMessage("Не удалось скопировать ссылку. Попробуйте кнопку «Позвать друга».", true);
    });
  }

  function toggleDailyPokerReminder(evt) {
    if (evt && typeof evt.preventDefault === "function") evt.preventDefault();
    if (!apiBase() || !hasCredential()) {
      showLoginRequiredMessage("Войдите в аккаунт, чтобы включить уведомление.");
      return;
    }
    var current = dailyPokerState.status || {};
    var previousSubscribed = dailyPokerState.reminderSubscribed === true;
    var unsubscribe = previousSubscribed;
    setReminderButtonState(previousSubscribed, true);
    fetch(apiBase().replace(/\/$/, "") + "/api/daily-poker-reminder", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(authBody({
        unsubscribe: unsubscribe,
        canPlay: current.canPlay,
        attemptsLeft: current.attemptsLeft,
        baseAttemptUsedToday: current.baseAttemptUsedToday,
        nextFreeAttemptAt: current.nextFreeAttemptAt || "",
      })),
    })
      .then(function (r) {
        return readJson(r).then(function (data) {
          if (!r.ok || !data || data.ok === false) {
            throw new Error(data && data.error ? data.error : "Не удалось обновить уведомление.");
          }
          return data;
        });
      })
      .then(function (data) {
        setReminderButtonState(!!data.subscribed, false);
        var tgw = window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : null;
        if (tgw && tgw.HapticFeedback && typeof tgw.HapticFeedback.notificationOccurred === "function") {
          tgw.HapticFeedback.notificationOccurred(data.subscribed ? "success" : "warning");
        }
        showMessage(data.subscribed ? "Уведомление включено. Напишем в бот, когда таймер закончится." : "Уведомление отключено.", false);
      })
      .catch(function (err) {
        setReminderButtonState(previousSubscribed, false);
        showMessage(errorTextFrom(err, "Не удалось обновить уведомление."), true);
      });
  }

  function loadStatus() {
    var pending = dailyPokerState.pendingStatus;
    if (pending && pending.request === dailyPokerState.statusRequest) return pending.promise;
    var request=++dailyPokerState.statusRequest,epoch=dailyPokerState.sessionEpoch;
    dailyPokerState.lastStatusAt=Date.now();
    var base = apiBase();
    if (!base || !hasCredential()) {
      const guestDeal=$("dailyPokerPlayBtn")?.closest(".home-daily-poker");
      if(guestDeal)setResultText("",false);else showLoginRequiredMessage("Войдите в аккаунт, чтобы сыграть в Раздачу дня.", true);
      syncStatus({ canPlay: false, attemptsLeft: 0, bonusBalance: 0, nextFreeAttemptAt: "", serverTime: new Date().toISOString() });
      if(guestDeal)$("dailyPokerPlayBtn").disabled=false;
      return Promise.resolve(false);
    }
    if (!dailyPokerState.status) setDealLoading(true);
    var url = authUrl("status");
    var early = window.pokerTakeFirstDealStatus?.(url);
    var promise = (early ? early.promise : fetch(url, { cache: "no-store" }))
      .then(readJson)
      .then(function (data) {
        if (!data || data.ok === false) throw new Error(data && data.error ? data.error : "status failed");
        if(request!==dailyPokerState.statusRequest||epoch!==dailyPokerState.sessionEpoch)return false;
        syncDealClock(data, early?.receivedAt);
        if ($("dailyPokerResult")?.querySelector("[data-daily-poker-status-retry]")) setResultText("", false);
        syncStatus(data);
        if (!data.subscriptionRequired) restoreDailyPokerHand(data);
        return true;
      })
      .catch(function (err) {
        if(request!==dailyPokerState.statusRequest||epoch!==dailyPokerState.sessionEpoch)return false;
        setDealLoading(false);
        showMessage(errorTextFrom(err), true);
        var result=$("dailyPokerResult");
        if(result)result.insertAdjacentHTML('beforeend','<button type="button" class="daily-poker__login-btn" data-daily-poker-status-retry>Проверить ещё раз</button>');
        return false;
      }).finally(function () {
        if (dailyPokerState.pendingStatus?.request === request) dailyPokerState.pendingStatus = null;
      });
    dailyPokerState.pendingStatus = {request:request, promise:promise};
    return promise;
  }

  // Draw only the light over the hand, in the coordinates of the 1280 × 610 scene.
  var stopDealFire = null;
  var dealDragons;
  function prepareDealDragons() {
    if (!dealDragons || (dealDragons.complete && !dealDragons.naturalWidth)) {
      dealDragons = new Image();
      dealDragons.src = "./assets/home-ace-dragons.webp";
    }
    return dealDragons;
  }
  function startDealFire(hand) {
    if (stopDealFire) stopDealFire();
    var hero = hand && hand.closest(".home-daily-poker");
    if (!hero) return;
    var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var canvas = document.createElement("canvas");
    canvas.className = "deal-fire";
    canvas.width = 600;
    canvas.height = 508;
    canvas.setAttribute("aria-hidden", "true");
    var ctx = canvas.getContext("2d");
    if (!ctx) return;
    hero.appendChild(canvas);
    var previous, frame, firstFrame, age = 0;
    var art = prepareDealDragons();
    var paths = [
      [700,248,635,123,843,121,918,195, 1010,282,881,357,791,324, 722,299,712,242,668,201],
      [817,231,852,354,684,389,614,309, 547,231,635,144,722,133, 792,114,868,136,922,167]
    ];
    var aces = !!hand.querySelector(".daily-poker-card--back");
    function stop() {
      cancelAnimationFrame(frame);
      canvas.remove();
      stopDealFire = null;
    }
    stopDealFire = stop;
    function glow(x,y,r,color,alpha) {
      var light = ctx.createRadialGradient(x,y,0,x,y,r);
      light.addColorStop(0,"#fffde5");
      light.addColorStop(.22,color);
      light.addColorStop(1,"transparent");
      ctx.globalAlpha = Math.min(1,alpha);
      ctx.fillStyle = light;
      ctx.fillRect(x-r,y-r,2*r,2*r);
    }
    function draw(now) {
      // A stalled mobile WebView can skip the entire orbit between two frames.
      if (previous == null) firstFrame = previous = now;
      age += Math.max(0, Math.min(80, now - previous));
      previous = now;
      if (!art.complete && now - firstFrame < 750) age = Math.min(age, 150);
      if (age >= 1220 || !hero.contains(hand) || document.hidden) return stop();
      ctx.setTransform(1,0,0,1,-540,0);
      ctx.clearRect(540,0,600,508);
      ctx.globalCompositeOperation = "lighter";
      if (reduced) {
        // Fade in two stationary dragons beside the cards, without orbit or flashes.
        if (art.naturalWidth) {
          ctx.globalCompositeOperation = "source-over";
          ctx.globalAlpha = Math.min(1,age/200,(1220-age)/320);
          for (var n=0;n<2;n++) {
            ctx.save();
            ctx.translate(n ? 928 : 606,248);
            ctx.scale(n ? .44 : -.44,.44);
            drawDragon(ctx,art,n,-128,-160,320);
            ctx.restore();
          }
        }
        frame=requestAnimationFrame(draw);
        return;
      }
      var heat = Math.min(1,age/160,(1220-age)/470);
      var flash = Math.exp(-Math.pow((age-425)/130,2));
      if (aces && age < 370) {
        var eyes = Math.sin(Math.PI*age/370);
        glow(700,248,35,"#ff9b08",eyes);
        glow(817,231,35,"#ff2600",eyes);
      }
      // The dragons leave opposite aces and circle the hand in opposite directions.
      for (var side=0;side<2;side++) {
        var color = side ? "#f32a03" : "#ffb00a";
        var elapsed = (age-175-side*55)/840;
        if (elapsed<=0 || elapsed>1.18) continue;
        var path = paths[side];
        for (var i=24;i>=0;i--) {
          var u=elapsed-i*.009;
          if (u<0 || u>1) continue;
          var segment=Math.min(2,Math.floor(u*3)), j=segment*6;
          var f=u*3-segment, g=1-f;
          var x=path[j]*g*g*g+3*path[j+2]*g*g*f+3*path[j+4]*g*f*f+path[j+6]*f*f*f;
          var y=path[j+1]*g*g*g+3*path[j+3]*g*g*f+3*path[j+5]*g*f*f+path[j+7]*f*f*f;
          var power=Math.min(1,u*7,(1-u)*7)*(1-i/25);
          glow(x,y,28,color,power*.44);
          glow(x,y,9,color,power*.9);
          ctx.fillStyle = "#ffdc65";
          ctx.fillRect(x+Math.sin(i*53)*i,y+Math.cos(i*23)*i,3,3);
          if (!i && art.naturalWidth) {
            var dx=(path[j+2]-path[j])*g*g+2*(path[j+4]-path[j+2])*g*f+(path[j+6]-path[j+4])*f*f;
            ctx.save();
            ctx.globalCompositeOperation="source-over";
            ctx.globalAlpha=power;
            ctx.translate(x,y);
            ctx.rotate((side ? 1 : -1)*.28*Math.sin(u*7));
            ctx.scale(dx>0 ? -.38 : .38,.38);
            ctx.shadowColor=color;
            ctx.shadowBlur=9;
            drawDragon(ctx,art,side,-142,-199,320);
            ctx.restore();
          }
        }
      }
      // Reflections stay inside the lenses, away from the character's eyes.
      for (var lens=0;lens<2;lens++) {
        var cx=lens?1056:970, cy=lens?125:136;
        ctx.save();
        ctx.beginPath();
        if (age<320) {
          var shine=Math.sin(Math.PI*age/320);
          glow(cx,cy,44,"#ffc33a",shine);
          ctx.fillStyle="#fffbe1";
          ctx.fillRect(cx-2,cy-33*shine,4,66*shine);
          ctx.fillRect(cx-43*shine,cy-2,86*shine,4);
        }
        ctx.ellipse(cx,cy,34,25,-.16,0,Math.PI*2);
        ctx.clip();
        glow(cx,cy,46,lens?"#ff5317":"#ffba18",heat*.32+flash*.38);
        ctx.globalAlpha = heat*.78;
        ctx.fillStyle = "#fff8d3";
        ctx.translate(cx+(age-435-lens*65)*.32,cy);
        ctx.rotate(.38);
        ctx.fillRect(-3,-38,6,76);
        ctx.restore();
      }
      frame = requestAnimationFrame(draw);
    }
    frame = requestAnimationFrame(draw);
  }

  let checkingBot = false, recheckBot = false;
  async function checkDealAccess(status) {
    if (checkingBot) return;
    const epoch = dailyPokerState.sessionEpoch;
    checkingBot = true;
    try {
      const tg = window.Telegram?.WebApp;
      if (recheckBot) {
        recheckBot = false;
      } else if (status.code === "BOT_REQUIRED" && tg?.initData && tg.requestWriteAccess) {
        const granted = await new Promise((resolve,reject)=>{
          const timer = setTimeout(()=>reject(Error("Нет ответа Telegram. Попробуй ещё раз.")),30000);
          try {
            tg.requestWriteAccess(ok=>{clearTimeout(timer);resolve(ok);});
          } catch (err) { clearTimeout(timer); reject(err); }
        });
        if (epoch !== dailyPokerState.sessionEpoch) return;
        if (!granted) {
          showMessage("Для раздачи разреши сообщения от бота. Попытка сохранена.",true);
          return;
        }
      } else if (isDailyPokerRequirementCode(status.code)) {
        recheckBot = openDailyPokerRequirementLink(status);
        return;
      }
      showMessage("Проверяем доступ…",false);
      // Telegram reports a new grant via a webhook. A client callback alone
      // cannot authorize a deal or expose the player's Poker21 status.
      for (const delay of [0,900,1800]) {
        if (delay) await new Promise(resolve=>setTimeout(resolve,delay));
        if (epoch !== dailyPokerState.sessionEpoch || !await loadStatus() || epoch !== dailyPokerState.sessionEpoch) return;
        const current = dailyPokerState.status;
        if (current.subscriptionRequired === false) {
          showMessage("",false);
          if (current.requiresPoker21Profile) offerPokerLink();
          else syncStartPrompt(current);
          return;
        }
        if (current.code !== "BOT_REQUIRED") break;
      }
      recheckBot = false;
      showMessage("Подтверждение от бота ещё не получено. Нажми «Раздать» ещё раз.",true);
    } catch {
      if (epoch === dailyPokerState.sessionEpoch) showMessage("Не удалось запросить доступ. Попробуй ещё раз.",true);
    } finally {
      checkingBot = false;
    }
  }

  function play(evt) {
    var base = apiBase();
    if (dailyPokerState.revealing) return;
    if($("dailyPokerPlayBtn")?.closest(".home-daily-poker") && homeDealGuest())return inviteGuest();
    if (dailyPokerState.stagedDealResult) {
      advanceManualDeal();
      return;
    }
    if (!base || !hasCredential()) {
      if($("dailyPokerPlayBtn")?.closest(".home-daily-poker"))return inviteGuest();
      showLoginRequiredMessage("Войдите в аккаунт, чтобы сыграть.", true);
      return;
    }
    if (checkingBot) return;
    if (dailyPokerState.status?.subscriptionRequired || dailyPokerState.status?.requiresPoker21Profile)
      return checkDealAccess(dailyPokerState.status);
    var epoch=dailyPokerState.sessionEpoch;
    dailyPokerState.statusRequest++;
    setDealReaction(null);
    dailyPokerState.revealing = true;
    dailyPokerState.boardUntil = 0;
    var hand = $("dailyPokerHoleCards");
    var hero = hand && hand.closest(".home-daily-poker");
    // After the result timeout the badge hides the last board, which is still in the DOM.
    var previousBoard = hero && hero.querySelector("#dailyPokerBoardCards .daily-poker-card:not(.daily-poker-card--back)");
    var ready = hero && !previousBoard && hero.querySelector("#homeDealStatus:not([hidden]) .deal-ready:not([hidden])");
    removeOutgoingReady();
    if (ready && ready.animate && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // Keep only a visual copy while the live availability and timer continue updating.
      outgoingReady = ready.cloneNode(true);
      outgoingReady.setAttribute("aria-hidden","true");
      hero.appendChild(outgoingReady);
    }
    updateHomeDealStatus();
    var startedAt = Date.now();
    // The finished hand stays visible until the next click. Restore both aces
    // for every new deal and keep the previous faces for network rollback.
    var lastFaces;
    if (hero && !hand.querySelector(".daily-poker-card--back")) {
      lastFaces = Array.from(hand.children);
      hand.innerHTML = cardHtml(null,true) + cardHtml(null,true);
    }
    if (hand) {
      hand.classList.remove("from-aces");
      hand.classList.add("is-dealing");
      startDealFire(hand);
    }
    spendAttemptImmediately();
    setBusy(true);
    var launchButton = hand && hand.closest(".home-daily-poker") && getDealButton();
    var previousLabel = launchButton && launchButton.textContent;
    if (launchButton) {
      launchButton.textContent = "Раздаём…";
      setResultText("",false);
    } else showMessage("Начинаем раздачу", false);
    var playIdempotencyKey = idempotencyKey();
    fetch(authUrl("play"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(authBody({ idempotencyKey: playIdempotencyKey, deviceId: dailyPokerDeviceId() })),
    })
      .then(function (r) {
        return readJson(r).then(function (data) {
          if (!r.ok || !data || data.success !== true) {
            var err = new Error(data && data.error ? data.error : "Раздача не сыграна");
            err.data = data;
            throw err;
          }
          return data;
        });
      })
      .then(function (data) {
        if(epoch!==dailyPokerState.sessionEpoch)return;
        if (hand) {
          // Reuse time already spent on the opening effect while waiting for the server.
          // Network time can overlap the warmup, but must not skip the reveal.
          hand.style.setProperty("--deal-wait", Math.min(140, Math.max(0, Date.now() - startedAt)) + "ms");
          hand.classList.remove("is-dealing");
        }
        clearOptimisticSpend();
        syncDealClock(data);
        dailyPokerState.lastStatusAt = Date.now();
        revealCards(data, evt && evt.currentTarget);
      })
      .catch(function (err) {
        if(epoch!==dailyPokerState.sessionEpoch)return;
        if (stopDealFire) stopDealFire();
        removeOutgoingReady();
        if (lastFaces) hand.replaceChildren(...lastFaces);
        if (launchButton) launchButton.textContent = previousLabel;
        if (hand) hand.classList.remove("is-dealing");
        resetManualDeal();
        dailyPokerState.revealing = false;
        setBusy(false);
        if (err && hasStatusPayload(err.data)) {
          clearOptimisticSpend();
          syncDealClock(err.data);
          syncStatus(err.data);
        } else {
          restoreOptimisticSpend();
        }
        if (err?.data?.code === "POKER21_REQUIRED") {
          if (dailyPokerState.status) dailyPokerState.status.requiresPoker21Profile = true;
          return offerPokerLink();
        }
        window.dispatchEvent(new Event("poker-daily-hand-failed"));
        if (err && err.data && isDailyPokerIdentityConflictCode(err.data.code)) {
          setResultText("", false);
        } else if (err && err.data && isDailyPokerRequirementCode(err.data.code)) {
          setSubscribeRequirementsVisible(true);
          showMessage(errorTextFrom(err, "Для игры запустите бота клуба в Telegram."), true);
          syncStatus({...err.data,subscriptionRequired:true,canPlay:false});
          checkDealAccess(err.data);
        } else {
          showMessage(errorTextFrom(err), true);
        }
      });
  }

  function bind() {
    var playBtn = $("dailyPokerPlayBtn");
    var extraBtn = $("dailyPokerExtraBtn");
    var inviteBtn = $("dailyPokerInviteBtn");
    var notifyBtn = $("dailyPokerNotifyBtn");
    var copyBtn = $("dailyPokerCopyLinkBtn");
    var winnersList = $("dailyPokerWinnersList");
    syncSpinsCounter(dailyPokerState.status);
    if (playBtn && playBtn.dataset.dailyPokerBound !== "1") {
      playBtn.dataset.dailyPokerBound = "1";
      playBtn.addEventListener("click", play);
    }
    if (extraBtn && extraBtn.dataset.dailyPokerBound !== "1") {
      extraBtn.dataset.dailyPokerBound = "1";
      extraBtn.addEventListener("click", play);
    }
    if (inviteBtn && inviteBtn.dataset.dailyPokerBound !== "1") {
      inviteBtn.dataset.dailyPokerBound = "1";
      inviteBtn.addEventListener("click", openDailyPokerInvite);
    }
    if (notifyBtn && notifyBtn.dataset.dailyPokerBound !== "1") {
      notifyBtn.dataset.dailyPokerBound = "1";
      notifyBtn.addEventListener("click", toggleDailyPokerReminder);
    }
    if (copyBtn && copyBtn.dataset.dailyPokerBound !== "1") {
      copyBtn.dataset.dailyPokerBound = "1";
      copyBtn.addEventListener("click", copyDailyPokerLink);
    }
    if (winnersList && winnersList.dataset.dailyPokerBound !== "1") {
      winnersList.dataset.dailyPokerBound = "1";
      winnersList.addEventListener("click", toggleWinnersExpanded);
    }
  }

  window.initDailyPoker = function () {
    const details = document.querySelector('[data-view="daily-poker"].view--active');
    if (details) {
      window.pokerMountDailyPokerTable(null);
      loadWinners();
    }
    if(dailyPokerState.initialized){
      bind();
      if(!dailyPokerState.stagedDealResult&&!dailyPokerState.revealing&&Date.now()-dailyPokerState.lastStatusAt>30000)loadStatus();
      updateTimer();return;
    }
    dailyPokerState.initialized=true;
    prepareDealDragons();
    dailyPokerState.identity=dailyPokerIdentity();
    resetManualDeal();
    bind();
    dailyPokerWinnersExpanded = false;
    renderEmptyCards();
    setBusy(true);
    setResultPrompt(DAILY_POKER_START_PROMPT, [], false);

    loadStatus();
    if (dailyPokerState.timer) clearInterval(dailyPokerState.timer);
    dailyPokerState.timer = setInterval(updateTimer, 1000);
  };
  document.addEventListener('click',function(e){if(e.target.closest('[data-daily-poker-status-retry]'))loadStatus();if(e.target.closest('[data-daily-poker-spins-info]'))showSpinsHelp();});
  window.addEventListener('poker-guest-entered',updateHomeDealStatus);
  window.addEventListener('poker-welcome-claimed',function(){
    if (dailyPokerState.initialized) loadStatus();
  });
  window.addEventListener('poker-telegram-auth',function(){
    if(!dailyPokerState.initialized)return;
    var identity=dailyPokerIdentity();
    if(identity===dailyPokerState.identity)return;
    setDealReaction(null);
    if (stopDealFire) stopDealFire();
    removeOutgoingReady();
    dailyPokerState.identity=identity;
    dailyPokerWinnersCache = null;
    dailyPokerWinnersCacheAt = 0;
    winnerRequests = {};
    if (document.querySelector('[data-view="daily-poker"].view--active')) loadWinners();
    recheckBot = false;
    dailyPokerState.sessionEpoch++;dailyPokerState.statusRequest++;
    dailyPokerState.boardUntil=0;dailyPokerState.checkedDeadline=0;
    dailyPokerState.status=null;updateHomeDealStatus();syncSpinsCounter(null);dailyPokerState.revealing=false;
    clearOptimisticSpend();resetManualDeal();renderEmptyCards();setBusy(true);
    setResultPrompt('Проверяем доступность раздачи…',[],false);loadStatus();
  });
})();
