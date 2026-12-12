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
  var DAILY_POKER_INVITE_TEXT = "В клубе Два туза можно крутить 1 раздачу в день бесплатно и выиграть билет на турнир от 300 ₽ до 10 000 ₽";
  var DAILY_POKER_AUTH_ERROR_TEXT = "Авторизация не подтвердилась. Войдите заново через профиль или откройте мини-приложение из Telegram.";
  var DAILY_POKER_WINNERS_CACHE_MS = 60 * 1000;
  var DAILY_POKER_WINNERS_PREVIEW_LIMIT = 3;
  var DAILY_POKER_DEAL_SOUND_SRC = "./assets/daily-poker-here-we-go-again.mp3?v=20260706";
  var dailyPokerDealAudio = null;
  var dailyPokerWinnersCache = null;
  var dailyPokerWinnersCacheAt = 0;
  var dailyPokerWinnersPromise = null;
  var dailyPokerWinnersExpanded = false;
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

  function withQuery(url, query) {
    return String(url || "") + (String(url || "").indexOf("?") === -1 ? "?" : "&") + query;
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
    var reward = String(payload.reward && payload.reward.message ? payload.reward.message : "Сегодня без приза. Возвращайся завтра за новой раздачей.").trim();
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

  function setResultText(text, isError) {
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

  function showLoginRequiredMessage(text) {
    var resultEl = $("dailyPokerResult");
    if (!resultEl) return;
    resultEl.innerHTML =
      '<span class="daily-poker__result-primary">' +
      esc(text || "Войдите в аккаунт, чтобы продолжить.") +
      "</span>" +
      '<button type="button" class="daily-poker__login-btn" data-poker-login-action="1">Войти</button>';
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
    return attempts > 1 ? "Доступна раздача и дополнительная попытка." : "Раздача доступна.";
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
    if (parts.length) return "Всего: " + parts.join(" + ");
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
    if (prizeEl) prizeEl.textContent = formatRubles(totalPrize);
  }

  function winnerHtml(winner, index) {
    var row = winner || {};
    var rank = Math.max(1, index + 1);
    var subline = winnerSubline(row);
    var fishLevel = winnerFishLevelHtml(row);
    var telegram = winnerTelegramHtml(row);
    return '<article class="daily-poker-winner">' +
      '<div class="daily-poker-winner__avatar" aria-hidden="true">' + rank + '</div>' +
      '<div class="daily-poker-winner__body">' +
        '<div class="daily-poker-winner__top">' +
          winnerIdentityHtml(row) +
          '<span class="daily-poker-winner__rank">#' + rank + '</span>' +
        '</div>' +
        fishLevel +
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
    renderHeroStats(data);
    var list = $("dailyPokerWinnersList");
    var meta = $("dailyPokerWinnersMeta");
    if (!list) return;
    var winners = data && Array.isArray(data.winners) ? data.winners : [];
    var totalRubles = Math.max(0, parseInt(data && data.totalPrizeRubles || "0", 10) || 0);
    if (meta) meta.textContent = totalRubles ? "За всё время: " + formatRubles(totalRubles) : "За всё время";
    renderSpinStats(data);
    if (!winners.length) {
      setWinnersMessage("Рублёвых выигрышей пока нет.");
      return;
    }
    var visibleCount = dailyPokerWinnersExpanded ? winners.length : Math.min(DAILY_POKER_WINNERS_PREVIEW_LIMIT, winners.length);
    var visibleWinners = winners.slice(0, visibleCount);
    list.innerHTML = visibleWinners.map(winnerHtml).join("") + winnersToggleHtml(winners, visibleCount);
  }

  function toggleWinnersExpanded(evt) {
    var target = evt && evt.target && evt.target.closest ? evt.target.closest("[data-daily-poker-winners-toggle]") : null;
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
    if (!force && dailyPokerWinnersPromise) return dailyPokerWinnersPromise;
    var base = apiBase();
    if (!base) {
      setWinnersMessage("Не удалось загрузить победителей.");
      renderHeroStats(null);
      renderSpinStats(null);
      return Promise.resolve(false);
    }
    dailyPokerWinnersPromise = fetch(withQuery(authUrl("winners"), "limit=50"), { cache: "no-store" })
      .then(readJson)
      .then(function (data) {
        if (!data || data.ok === false) throw new Error(data && data.error ? data.error : "winners failed");
        dailyPokerWinnersCache = data;
        dailyPokerWinnersCacheAt = Date.now();
        renderWinners(data);
        return true;
      })
      .catch(function () {
        setWinnersMessage("Не удалось загрузить победителей.", true);
        renderHeroStats(null);
        renderSpinStats(null);
        return false;
      })
      .then(function (ok) {
        dailyPokerWinnersPromise = null;
        return ok;
      });
    return dailyPokerWinnersPromise;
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

  function updateHomeDealStatus() {
    var badge = $("homeDealStatus");
    if (!badge) return;
    var state = dailyPokerState;
    var status = state.status;
    if (!status || state.revealing || state.stagedDealResult || Date.now() < state.boardUntil) {
      badge.hidden = true;
      return;
    }
    var remaining = Math.ceil((Date.parse(status.nextFreeAttemptAt) - currentServerMs()) / 1000);
    var ready = badge.querySelector(".deal-ready");
    var clock = badge.querySelector(".deal-clock");
    ready.hidden = !status.canPlay;
    clock.hidden = !!status.canPlay || !(remaining > 0);
    if (!clock.hidden) {
      var output = clock.querySelector("strong");
      var label = formatDuration(remaining);
      if (output.textContent !== label) output.textContent = label;
    }
    badge.hidden = ready.hidden && clock.hidden;
  }

  function syncDealClock(data) {
    var serverMs = Date.parse(data.serverTime || "");
    if (Number.isFinite(serverMs)) dailyPokerState.serverDeltaMs = serverMs - Date.now();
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
      var n = Math.max(0, Math.floor(count));
      var suffix = n%100 >= 11 && n%100 <= 14 ? 'ок' : n%10 === 1 ? 'ка' : n%10 >= 2 && n%10 <= 4 ? 'ки' : 'ок';
      text = data && Number.isFinite(count) ? n + ' попыт' + suffix : '—';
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
      dialog.innerHTML = '<h2 id="dailyPokerSpinsHelpTitle">Как заработать крутки</h2><p><strong>Одна бесплатная крутка — каждые 24 часа.</strong> Отсчёт начинается после использования бесплатной крутки.</p><p>Играйте в нарды, шахматы или бильярд со ставкой от <strong>300 фишек с каждого игрока</strong>.</p><p>За завершённую разовую партию <strong>оба игрока получают по 1 бесплатной крутке</strong>, в том числе при ничьей.</p><p>Если создан матч на очки или до нескольких побед — по одной крутке за весь матч. За отменённые и незавершённые игры крутки не начисляются.</p><button type="button">Понятно</button>';
      dialog.querySelector("button").onclick = function () { dialog.close(); };
      document.body.appendChild(dialog);
    }
    if (!dialog.open) dialog.showModal();
  }

  function syncStatus(data) {
    if (!data) return;
    dailyPokerState.status = data;
    syncSpinsCounter(data);
    setSubscribeRequirementsVisible(!!(data.subscriptionRequired || isDailyPokerRequirementCode(data.code)));
    if (Object.prototype.hasOwnProperty.call(data, "dailyPokerReminderSubscribed")) {
      setReminderButtonState(!!data.dailyPokerReminderSubscribed, false);
    }
    var balanceEl = $("dailyPokerBalance");
    var playBtn = $("dailyPokerPlayBtn");
    var extraBtn = $("dailyPokerExtraBtn");
    if (balanceEl) {
      balanceEl.innerHTML = buildDailyPokerBalanceHtml(data.bonusBalance);
    }
    if (playBtn) {
      playBtn.hidden = !!(data.baseAttemptUsedToday && data.attemptsLeft > 0);
      playBtn.disabled = !data.canPlay || dailyPokerState.revealing;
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
            ctx.beginPath(); ctx.roundRect(0, 0, card.w, card.h, bounds.width * .014); ctx.fill();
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

  function setDealReaction(result) {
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
    dailyPokerState.boardUntil = Date.now() + 4000;
    syncStatus(result);
    dailyPokerWinnersCacheAt = 0;
    if (document.querySelector('[data-view="daily-poker"].view--active')) loadWinners({ force: true });
  }

  function advanceManualDeal() {
    var board = $("dailyPokerBoardCards");
    var result = dailyPokerState.stagedDealResult;
    if (!result || dailyPokerState.revealing) return;
    if (dailyPokerState.dealStage === "hole") {
      if (board) board.innerHTML = boardHtml(result.boardCards || [], 3, [0, 1, 2]);
      dailyPokerState.dealStage = "flop";
      setResultText("Флоп открыт. Следующий ход — терн.", false);
      setDealButtonLabel("Раздать терн");
      return;
    }
    if (dailyPokerState.dealStage === "flop") {
      if (board) board.innerHTML = boardHtml(result.boardCards || [], 4, [3]);
      dailyPokerState.dealStage = "turn";
      setResultText("Терн открыт. Следующий ход — ривер.", false);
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
  var lastDealLine = {};

  function openingHandLine(cards) {
    var ranks = ["2","3","4","5","6","7","8","9","10","J","Q","K","A"];
    var a = cards && cards[0], b = cards && cards[1];
    if (!a || !b) return "Ну-ка, что там на флопе?";
    var x = ranks.indexOf(a.rank), y = ranks.indexOf(b.rank);
    var high = ranks[Math.max(x,y)], low = ranks[Math.min(x,y)];
    if (high === "K" && low === "10") return "Масть Эмиля в моих руках!";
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
    var choices = options.filter(function (line) { return line !== lastDealLine[group]; });
    var line = choices[Math.floor(Math.random() * choices.length)];
    lastDealLine[group] = line;
    return line;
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
    setDealButtonLabel("Раздать флоп");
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
    if (!url && data && data.code === "CHANNEL_REQUIRED") url = "https://t.me/Dva_tuza_club";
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
    return code === "CHANNEL_REQUIRED" || code === "BOT_REQUIRED" || code === "SUBSCRIPTION_REQUIRED" || code === "TELEGRAM_REQUIRED";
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
      showLoginRequiredMessage("Войдите в аккаунт, чтобы сыграть в Раздачу дня.");
      syncStatus({ canPlay: false, attemptsLeft: 0, bonusBalance: 0, nextFreeAttemptAt: "", serverTime: new Date().toISOString() });
      return Promise.resolve(false);
    }
    var promise = fetch(authUrl("status"), { cache: "no-store" })
      .then(readJson)
      .then(function (data) {
        if (!data || data.ok === false) throw new Error(data && data.error ? data.error : "status failed");
        if(request!==dailyPokerState.statusRequest||epoch!==dailyPokerState.sessionEpoch)return false;
        syncDealClock(data);
        syncStatus(data);
        restoreDailyPokerHand(data);
        return true;
      })
      .catch(function (err) {
        if(request!==dailyPokerState.statusRequest||epoch!==dailyPokerState.sessionEpoch)return false;
        showMessage(errorTextFrom(err, POKER_NET_ERR), true);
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
  function startDealFire(hand) {
    if (stopDealFire) stopDealFire();
    var hero = hand && hand.closest(".home-daily-poker");
    if (!hero || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var canvas = document.createElement("canvas");
    canvas.className = "deal-fire";
    canvas.width = 600;
    canvas.height = 508;
    canvas.setAttribute("aria-hidden", "true");
    var ctx = canvas.getContext("2d");
    if (!ctx) return;
    hero.appendChild(canvas);
    var start = performance.now(), frame;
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
      var age = Math.max(0,now-start);
      if (age >= 1220 || !hero.contains(hand) || document.hidden) return stop();
      ctx.setTransform(1,0,0,1,-540,0);
      ctx.clearRect(540,0,600,508);
      ctx.globalCompositeOperation = "lighter";
      var heat = Math.min(1,age/160,(1220-age)/470);
      var flash = Math.exp(-Math.pow((age-425)/130,2));
      if (aces && age < 370) {
        var eyes = Math.sin(Math.PI*age/370);
        glow(700,248,35,"#ff9b08",eyes);
        glow(817,231,35,"#ff2600",eyes);
      }
      // Opposite curls, with a bright core and sparks drifting off each tail.
      for (var side=0;side<2;side++) {
        var color = side ? "#ff3206" : "#ffac0a";
        var phase = age*.0078 + side*Math.PI;
        for (var i=0;i<64;i++) {
          var tail = i/64, angle = phase-tail*2.7;
          var radius = Math.min(1,age/270) * (1-.32*flash);
          var x = 773 + Math.cos(angle)*163*radius;
          var y = 282 + Math.sin(angle)*82*radius - (x-773)*.27 + Math.sin(angle*3)*12;
          var power = heat*(1-tail);
          glow(x,y,22+10*Math.sin(i*.45+age*.02),color,.18*power);
          glow(x,y,6+4*Math.cos(i*.32),color,.74*power);
          var drift = tail*((i*43)%109);
          ctx.globalAlpha = power;
          ctx.fillStyle = i%3 ? color : "#fffbd4";
          ctx.fillRect(x+drift*Math.cos(angle),y-drift,2+i%3,3+i%5);
        }
      }
      // Reflections stay inside the lenses, away from the character's eyes.
      for (var lens=0;lens<2;lens++) {
        var cx=lens?1056:970, cy=lens?125:136;
        ctx.save();
        ctx.beginPath();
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

  function play(evt) {
    var base = apiBase();
    if (dailyPokerState.revealing) return;
    if (dailyPokerState.stagedDealResult) {
      advanceManualDeal();
      return;
    }
    if (!base || !hasCredential()) {
      showLoginRequiredMessage("Войдите в аккаунт, чтобы сыграть.");
      return;
    }
    var epoch=dailyPokerState.sessionEpoch;
    dailyPokerState.statusRequest++;
    setDealReaction(null);
    dailyPokerState.revealing = true;
    dailyPokerState.boardUntil = 0;
    updateHomeDealStatus();
    var hand = $("dailyPokerHoleCards");
    var startedAt = Date.now();
    if (hand) {
      hand.classList.remove("from-aces");
      hand.classList.add("is-dealing");
      startDealFire(hand);
    }
    spendAttemptImmediately();
    setBusy(true);
    showMessage("Начинаем раздачу", false);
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
          hand.style.setProperty("--deal-wait", Math.max(0, Date.now() - startedAt) + "ms");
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
        if (err && err.data && isDailyPokerIdentityConflictCode(err.data.code)) {
          setResultText("", false);
        } else if (err && err.data && isDailyPokerRequirementCode(err.data.code)) {
          setSubscribeRequirementsVisible(true);
          showMessage(errorTextFrom(err, "Для игры нужно открыть бота и подписаться на канал."), true);
          openDailyPokerRequirementLink(err.data);
        } else {
          showMessage(errorTextFrom(err, POKER_NET_ERR), true);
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
    if(document.querySelector('[data-view="daily-poker"].view--active'))window.pokerMountDailyPokerTable(null);
    if(dailyPokerState.initialized){
      bind();
      if(!dailyPokerState.stagedDealResult&&!dailyPokerState.revealing&&Date.now()-dailyPokerState.lastStatusAt>30000)loadStatus();
      if(document.querySelector('[data-view="daily-poker"].view--active'))loadWinners();
      updateTimer();return;
    }
    dailyPokerState.initialized=true;
    dailyPokerState.identity=dailyPokerIdentity();
    resetManualDeal();
    bind();
    dailyPokerWinnersExpanded = false;
    renderEmptyCards();
    setBusy(true);
    setResultPrompt(DAILY_POKER_START_PROMPT, [], false);
    setWinnersMessage("Загружаем победителей…");
    if(document.querySelector('[data-view="daily-poker"].view--active'))loadWinners();
    loadStatus();
    if (dailyPokerState.timer) clearInterval(dailyPokerState.timer);
    dailyPokerState.timer = setInterval(updateTimer, 1000);
  };
  document.addEventListener('click',function(e){if(e.target.closest('[data-daily-poker-status-retry]'))loadStatus();if(e.target.closest('[data-daily-poker-spins-info]'))showSpinsHelp();});
  window.addEventListener('poker-telegram-auth',function(){
    if(!dailyPokerState.initialized)return;
    var identity=dailyPokerIdentity();
    if(identity===dailyPokerState.identity)return;
    setDealReaction(null);
    if (stopDealFire) stopDealFire();
    dailyPokerState.identity=identity;
    dailyPokerState.sessionEpoch++;dailyPokerState.statusRequest++;
    dailyPokerState.boardUntil=0;dailyPokerState.checkedDeadline=0;
    dailyPokerState.status=null;updateHomeDealStatus();syncSpinsCounter(null);dailyPokerState.revealing=false;
    clearOptimisticSpend();resetManualDeal();renderEmptyCards();setBusy(true);
    setResultPrompt('Проверяем доступность раздачи…',[],false);loadStatus();
  });
})();
