(function initTournamentBet() {
  "use strict";

  var API_PATH = "/api/tournament-bet";
  var modal = null;
  var bodyEl = null;
  var statusEl = null;
  var state = null;
  var loading = false;
  var loadPromise = null;
  var authGeneration = 0;
  var subscribed = false;
  var refreshTimer = 0;
  var EVENT_REFRESH_MS = 180000;
  var homePlaqueHasActiveEvent = false;
  var homePlaqueLastRefreshAt = 0;
  var HOME_PLAQUE_REFRESH_MS = 180000;
  var activeTab = "event";
  var selectedEventId = "";
  var deepLinkEventId = "";
  var deepLinkSection = false;
  try { window.localStorage.removeItem("pokerTournamentBetEventId"); } catch (error) {}

  try {
    var startParams = new URLSearchParams(window.location.search || "");
    var startValue = typeof pokerStartAppQueryFromUrlSearchParams === "function" ? pokerStartAppQueryFromUrlSearchParams(startParams) : startParams.get("startapp") || "";
    deepLinkSection = String(startValue || "").toLowerCase() === "tournament_bet";
    var startMatch = String(startValue || "").match(/^tournament_bet_(tb_[a-z0-9_:-]+)$/i);
    if (startMatch) { deepLinkEventId = startMatch[1]; selectedEventId = deepLinkEventId; }
  } catch (error) {}

  function baseUrl() {
    return typeof getApiBase === "function" ? getApiBase().replace(/\/$/, "") : "";
  }

  function authQuery(lead) {
    return typeof pokerApiAuthQuery === "function" ? pokerApiAuthQuery(lead) : lead + "initData=";
  }

  function authBody(extra) {
    return typeof pokerApiAuthJsonBody === "function" ? pokerApiAuthJsonBody(extra || {}) : extra || {};
  }

  function esc(value) {
    return String(value == null ? "" : value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function rub(value) {
    return Math.max(0, Math.floor(Number(value) || 0)).toLocaleString("ru-RU").replace(/\u00a0/g, " ") + " ₽";
  }

  function signedRub(value) {
    var amount = Math.trunc(Number(value) || 0);
    return (amount > 0 ? "+" : amount < 0 ? "−" : "") + Math.abs(amount).toLocaleString("ru-RU").replace(/\u00a0/g, " ") + " ₽";
  }

  function betTime(value) {
    var date = new Date(value || "");
    if (!Number.isFinite(date.getTime())) return "";
    try {
      return date.toLocaleString("ru-RU", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });
    } catch (error) { return ""; }
  }

  function eveningTournaments() {
    if (typeof window.pokerGetEveningTournamentOptions !== "function") return [];
    var rows = window.pokerGetEveningTournamentOptions();
    return Array.isArray(rows) ? rows : [];
  }

  function stakeTournaments() {
    if (typeof window.pokerGetStakeTournamentOptions !== "function") return [];
    var rows = window.pokerGetStakeTournamentOptions();
    return Array.isArray(rows) ? rows : [];
  }

  function declinedPersonalEvents() {
    try { return JSON.parse(window.localStorage.getItem("pokerTournamentBetDeclined") || "[]"); } catch (error) { return []; }
  }

  function declinePersonalEvent(id) {
    var rows = declinedPersonalEvents().filter(Boolean);
    if (rows.indexOf(id) < 0) rows.push(id);
    try { window.localStorage.setItem("pokerTournamentBetDeclined", JSON.stringify(rows.slice(-100))); } catch (error) {}
  }

  function tournamentBannerUrl(file) {
    var clean = String(file || "").trim();
    if (!clean) return "";
    if (typeof getHomeTournamentBannerUrl === "function") return getHomeTournamentBannerUrl(clean);
    return "./assets/" + encodeURIComponent(clean);
  }

  function tournamentBannerHtml(data, preview) {
    var file = String(data && (data.tournamentBanner || data.banner) || "").trim();
    var src = data && data.bannerUrl || tournamentBannerUrl(file);
    if (!src) return "";
    var name = String(data && (data.tournamentBannerAlt || data.bannerAlt || data.title || data.name) || "Турнир вечера");
    var width = Math.max(1, Number(data && (data.tournamentBannerWidth || data.bannerWidth)) || 640);
    var height = Math.max(1, Number(data && (data.tournamentBannerHeight || data.bannerHeight)) || 915);
    return '<figure class="tournament-bet-modal__tournament-banner' + (preview ? ' tournament-bet-modal__tournament-banner--preview' : '') + '">' +
      '<img src="' + esc(src) + '" alt="' + esc(name) + '" width="' + width + '" height="' + height + '" loading="eager" decoding="async"></figure>';
  }

  function showAlert(message) {
    var tg = window.Telegram && window.Telegram.WebApp;
    if (tg && typeof tg.showAlert === "function") tg.showAlert(String(message || "Ошибка"));
    else window.alert(String(message || "Ошибка"));
  }

  function eventShareLink(id) {
    var startParam = "tournament_bet_" + String(id || "");
    if (typeof buildMiniAppStartLink === "function") return buildMiniAppStartLink(startParam);
    if (typeof pokerBuildWebsiteStartLink === "function") {
      var webLink = pokerBuildWebsiteStartLink(startParam);
      if (webLink) return webLink;
    }
    var base = typeof getAppBaseUrlForLinks === "function" ? getAppBaseUrlForLinks() : String(window.location.origin || "") + String(window.location.pathname || "/");
    base = String(base || "").replace(/\?.*$/, "").replace(/\/+$/, "");
    return base + "/?startapp=" + encodeURIComponent(startParam);
  }

  function copyEventLink(id) {
    var link = eventShareLink(id);
    var copied = typeof pokerCopyTextToClipboard === "function" ? pokerCopyTextToClipboard(link) : navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(link).then(function () { return true; }).catch(function () { return false; }) : Promise.resolve(false);
    Promise.resolve(copied).then(function (ok) { showAlert(ok ? "Ссылка на ставку скопирована." : "Скопируйте ссылку: " + link); });
  }

  function shareEvent(data) {
    var link = eventShareLink(data && data.id);
    var textValue = "Ставка на себя в турнире «" + String(data && data.title || "Турнир") + "» · " + rub(data && data.stakePrice);
    if (typeof pokerTryPwaWebShare === "function") {
      pokerTryPwaWebShare({ title: "Ставка на себя", text: textValue + "\n" + link, url: link }).then(function (ok) { if (!ok) openTelegramEventShare(link, textValue); });
    } else openTelegramEventShare(link, textValue);
  }

  function openTelegramEventShare(link, textValue) {
    var shareUrl = typeof pokerBuildTelegramShareUrlDialog === "function" ? pokerBuildTelegramShareUrlDialog(link, textValue) : "https://t.me/share/url?url=" + encodeURIComponent(link) + "&text=" + encodeURIComponent(textValue);
    var tg = window.Telegram && window.Telegram.WebApp;
    if (tg && typeof tg.openTelegramLink === "function") tg.openTelegramLink(shareUrl);
    else if (tg && typeof tg.openLink === "function") tg.openLink(shareUrl);
    else window.open(shareUrl, "_blank", "noopener,noreferrer");
  }

  function setStatus(message, tone) {
    var value = String(message || "");
    var inline = modal && modal.querySelector("[data-tournament-bet-inline-status]");
    if (inline) {
      inline.textContent = value;
      inline.dataset.tone = tone || "";
      inline.hidden = !value;
    }
    if (!statusEl) return;
    statusEl.textContent = inline ? "" : value;
    statusEl.dataset.tone = inline ? "" : tone || "";
  }

  function ensureModal() {
    if (modal) return modal;
    modal = document.createElement("div");
    modal.className = "club-choice-vote-modal tournament-bet-modal";
    modal.hidden = true;
    modal.innerHTML =
      '<div class="club-choice-vote-modal__backdrop" data-tournament-bet-close></div>' +
      '<section class="club-choice-vote-modal__panel tournament-bet-modal__panel" role="dialog" aria-modal="true" aria-labelledby="tournamentBetTitle">' +
        '<header class="club-choice-vote-modal__head tournament-bet-modal__head"><div>' +
          '<p class="club-choice-vote-modal__eyebrow">Турнир вечера</p>' +
          '<h2 class="club-choice-vote-modal__title" id="tournamentBetTitle">Ставка на себя</h2>' +
        '</div><button type="button" class="club-choice-vote-modal__close" data-tournament-bet-close aria-label="Закрыть">×</button></header>' +
        '<div class="club-choice-vote-modal__status" data-tournament-bet-status role="status" aria-live="polite"></div>' +
        '<div class="club-choice-vote-modal__body tournament-bet-modal__body" data-tournament-bet-body></div>' +
      '</section>';
    document.body.appendChild(modal);
    bodyEl = modal.querySelector("[data-tournament-bet-body]");
    statusEl = modal.querySelector("[data-tournament-bet-status]");
    modal.addEventListener("click", onClick);
    modal.addEventListener("submit", onSubmit);
    return modal;
  }

  function participantHtml(entry, index, data) {
    var art = "";
    if (typeof window.pokerGetSummerRatingPlayerArt === "function") {
      var sharedArt = window.pokerGetSummerRatingPlayerArt(entry && entry.name);
      if (sharedArt && sharedArt.src) art = String(sharedArt.src);
    }
    var avatarSrc = art || entry.avatar || "";
    var avatar = avatarSrc
      ? '<span class="sng-champions-modal__entry-avatar-media"><img class="sng-champions-modal__entry-avatar-img' + (art ? ' sng-champions-modal__entry-avatar-img--art' : '') + '" src="' + esc(avatarSrc) + '" alt="" loading="lazy" decoding="async"></span>'
      : '<span>' + esc(String(entry.name || "И").slice(0, 1).toUpperCase()) + '</span>';
    var level = entry.level == null ? "" : String(Math.max(0, Math.floor(Number(entry.level) || 0)));
    var city = String(entry.profileCity || "").trim();
    var poker21Id = data && data.isAdmin ? String(entry.poker21Id || "").trim() : "";
    var joined = betTime(entry.joinedAt);
    var status = data.status === "cancelled" ? "Ставка возвращена" : data.status === "cancelling" ? "Возврат ставок" : entry.winner ? "Победитель · забрал банк" : entry.mine ? "Ваша ставка принята" : "Ставка принята";
    return '<article class="sng-champions-modal__entry tournament-bet-modal__entry' + (entry.mine ? ' tournament-bet-modal__entry--mine' : '') + (entry.winner ? ' tournament-bet-modal__entry--winner' : '') + '">' +
      '<span class="tournament-bet-modal__place">' + (index + 1) + '</span>' +
      '<span class="sng-champions-modal__entry-avatar tournament-bet-modal__avatar">' + avatar + (level ? '<em>' + esc(level) + '</em>' : '') + '</span>' +
      '<div class="sng-champions-modal__entry-main tournament-bet-modal__entry-main">' +
        '<strong class="sng-champions-modal__entry-name">' + esc(entry.name || "Игрок") + '</strong>' +
        '<span class="sng-champions-modal__entry-status">✓ ' + esc(status) + '</span>' +
        (poker21Id ? '<span class="sng-champions-modal__entry-poker21"><small>ID Poker21</small><strong>' + esc(poker21Id) + '</strong></span>' : '') +
        ((level || city) ? '<small class="sng-champions-modal__entry-meta">' + (level ? '<span>Уровень ' + esc(level) + '</span>' : '') + (city ? '<span>' + esc(city) + '</span>' : '') + '</small>' : '') +
        '<span class="tournament-bet-modal__entry-stake"><small>Ставка' + (joined ? ' · ' + esc(joined) : '') + '</small><strong>' + rub(entry.stake || data.stakePrice) + '</strong></span>' +
      '</div>' +
    '</article>';
  }

  function ratingHtml(data) {
    var rows = (Array.isArray(data.rating) ? data.rating : []).filter(function (entry) {
      return Number(entry.net) >= 0;
    });
    if (!rows.length) return '<section class="tournament-bet-modal__rating-empty"><strong>Рейтинг пока пуст</strong><p>Здесь появятся участники с результатом от 0 ₽.</p></section>';
    return '<section class="tournament-bet-modal__rating"><header><h3>Рейтинг ставочников</h3><span>' + rows.length + '</span></header><div class="tournament-bet-modal__rating-list">' + rows.map(function (entry) {
      var art = "";
      if (typeof window.pokerGetSummerRatingPlayerArt === "function") {
        var sharedArt = window.pokerGetSummerRatingPlayerArt(entry.name);
        if (sharedArt && sharedArt.src) art = String(sharedArt.src);
      }
      var src = art || entry.avatar || "";
      var avatar = src ? '<span class="sng-champions-modal__entry-avatar-media"><img class="sng-champions-modal__entry-avatar-img' + (art ? ' sng-champions-modal__entry-avatar-img--art' : '') + '" src="' + esc(src) + '" alt="" loading="lazy" decoding="async"></span>' : '<b>' + esc(String(entry.name || "И").slice(0, 1).toUpperCase()) + '</b>';
      var level = entry.level == null ? "" : '<em>' + esc(Math.max(0, Math.floor(Number(entry.level) || 0))) + '</em>';
      return '<article class="tournament-bet-modal__rating-row' + (entry.mine ? ' tournament-bet-modal__rating-row--mine' : '') + '">' +
        '<strong class="tournament-bet-modal__rating-place">' + esc(entry.place) + '</strong>' +
        '<span class="sng-champions-modal__entry-avatar tournament-bet-modal__rating-avatar">' + avatar + level + '</span>' +
        '<div class="tournament-bet-modal__rating-player"><strong>' + esc(entry.name || "Игрок") + '</strong><small>' + esc(entry.profileCity || "Участник клуба") + '</small></div>' +
        '<dl><div><dt>Участий</dt><dd>' + esc(entry.participations) + '</dd></div><div><dt>Побед</dt><dd>' + esc(entry.wins) + '</dd></div><div><dt>Внесено</dt><dd>' + rub(entry.totalStaked) + '</dd></div><div><dt>Выиграно</dt><dd>' + rub(entry.totalWon) + '</dd></div><div><dt>Результат</dt><dd class="' + (entry.net >= 0 ? 'is-positive' : 'is-negative') + '">' + signedRub(entry.net) + '</dd></div><div><dt>Винрейт</dt><dd>' + esc(entry.winRate) + '%</dd></div></dl>' +
      '</article>';
    }).join("") + '</div></section>';
  }

  function createBetHtml(data) {
    var tournaments = stakeTournaments();
    var declined = declinedPersonalEvents();
    var personalEvents = Array.isArray(data && data.events) ? data.events.filter(function (item) { return item && item.createdByPlayer && declined.indexOf(item.id) < 0; }) : [];
    var personalList = personalEvents.length ? '<section class="tournament-bet-modal__personal-events"><h3>Персональные ставки</h3><div>' + personalEvents.map(function (item) {
      var accept = item.joined ? '<button type="button" disabled>✓ Ставка принята</button>' : '<button type="button" data-tournament-bet-personal-accept="' + esc(item.id) + '" data-stake-price="' + esc(item.stakePrice) + '">Принять</button>';
      return '<article><button type="button" class="tournament-bet-modal__personal-open" data-tournament-bet-personal-event="' + esc(item.id) + '"><strong>' + esc(item.title || "Турнир") + '</strong><span>Ставка ' + rub(item.stakePrice) + ' · банк ' + rub(item.bank) + ' · участников ' + esc(item.participantsCount || 0) + '</span></button><div>' + accept + '<button type="button" data-tournament-bet-personal-decline="' + esc(item.id) + '">Отклонить</button></div></article>';
    }).join("") + '</div></section>' : "";
    return personalList + '<form class="tournament-bet-modal__player-create" data-tournament-bet-player-create>' +
      '<h3>Создать персональную ставку</h3><p>Выберите турнир, в котором хотите поставить на себя</p>' +
      '<label><span>Турнир</span><select name="tournamentId" required><option value="">Выберите турнир</option>' + tournaments.map(function (item) {
        return '<option value="' + esc(item.id) + '">' + esc(item.day + ' · ' + item.time + ' · ' + item.name + ' · вход ' + item.buyinLabel) + '</option>';
      }).join("") + '</select></label>' +
      '<label><span>Цена вашей ставки</span><input name="stakePrice" type="text" inputmode="numeric" pattern="[0-9 ]*" autocomplete="off" placeholder="500" required></label>' +
      '<small>Стартового банка нет. Банк начнётся с вашей ставки и будет расти с каждой новой ставкой участника.</small>' +
      '<div class="tournament-bet-modal__inline-status" data-tournament-bet-inline-status role="status" aria-live="assertive" hidden></div>' +
      '<button type="submit">Создать и поставить на себя</button>' +
    '</form>';
  }

  function subscriptionButtonHtml() {
    return '<button type="button" data-tournament-bet-subscribe aria-pressed="' + subscribed + '">' +
      'Уведомления о новых событиях<span aria-hidden="true"></span>' + '</button>';
  }

  function eventDateHtml(data) {
    var value = data.createdAt || data.winnerPaidAt;
    var date = value ? new Date(value) : null;
    if (!date || isNaN(date.getTime())) return "";
    return '<time class="tournament-bet-modal__event-date" datetime="' + esc(value) + '">' + esc(date.toLocaleDateString("ru-RU", { timeZone: "Europe/Moscow", day: "numeric", month: "long", year: "numeric" })) + '</time>';
  }

  var hiddenCancelledEvents = [];
  try { var savedHidden = JSON.parse(localStorage.getItem("pokerHiddenCancelledBetEvents") || "[]"); if (Array.isArray(savedHidden)) hiddenCancelledEvents = savedHidden.filter(function (id) { return typeof id === "string"; }); } catch (_) {}
  function setCancelledEventHidden(id, hidden) {
    hiddenCancelledEvents = hiddenCancelledEvents.filter(function (item) { return item !== id; });
    if (hidden) hiddenCancelledEvents.push(id);
    try { localStorage.setItem("pokerHiddenCancelledBetEvents", JSON.stringify(hiddenCancelledEvents)); } catch (_) {}
  }

  function closedEventHtml(data, archived) {
    if (data.status === "cancelled" && hiddenCancelledEvents.indexOf(String(data.id)) !== -1) {
      return '<section class="tournament-bet-modal__empty"><p>Отменённое событие скрыто из списка.</p><button type="button" data-tournament-bet-restore="' + esc(data.id) + '">Показать снова</button></section>';
    }
    var entries = Array.isArray(data.entries) ? data.entries : [];
    var winner = entries.find(function (entry) { return entry.winner; });
    var winnerArt = winner && typeof window.pokerGetSummerRatingPlayerArt === "function" ? window.pokerGetSummerRatingPlayerArt(winner.name) : null;
    var winnerArtSrc = winnerArt && winnerArt.src || "";
    if (!winnerArtSrc && winner && /^(frankl|andrushamorf|4ezzi)$/i.test(String(winner.name || "").trim())) winnerArtSrc = "./assets/summer-rating-player-morf-light-v1.webp";
    var settled = data.status === "settled";
    var cancelled = data.status === "cancelled";
    var cancelling = data.status === "cancelling";
    var expanded = bodyEl && Array.prototype.some.call(bodyEl.querySelectorAll(".tournament-bet-modal__closed-event[open]"), function (item) { return item.getAttribute("data-result-id") === String(data.id); });
    var payout = data.winnerPaidAmount == null ? data.bank : data.winnerPaidAmount;
    return '<details data-result-id="' + esc(data.id) + '" class="tournament-bet-modal__closed-event"' + (expanded ? ' open' : '') + '><summary' + (winnerArtSrc ? ' class="tournament-bet-modal__result-with-art"' : '') + '>' +
      (winnerArtSrc ? '<img class="tournament-bet-modal__result-art" src="' + esc(winnerArtSrc) + '" alt="" loading="lazy" decoding="async">' : '') +
      '<span class="tournament-bet-modal__result-status">' + (cancelled ? 'Событие отменено' : cancelling ? 'Возврат ставок не завершён' : settled ? 'Событие завершено' : 'Приём ставок закрыт') + '</span>' + eventDateHtml(data) +
      '<strong class="tournament-bet-modal__result-title">СТАВКА НА СЕБЯ<span class="tournament-bet-modal__result-tournament">В ' + esc(/^magic\s+mko$/i.test(String(data.title || "").trim()) ? "Magik MKO" : (data.title || "турнире")) + '</span></strong>' +
      (winner ? '<span class="tournament-bet-modal__result-winner">🏆 ' + esc(winner.name || "Игрок") + '</span>' +
        '<span class="tournament-bet-modal__result-amounts"><span>Поставил <strong>' + rub(winner.stake || data.stakePrice) + '</strong></span><span>Забрал <strong>' + rub(payout) + '</strong></span></span>' :
        '<span class="tournament-bet-modal__result-pending">' + (cancelled ? 'Ставки возвращены участникам на баланс Poker21' : cancelling ? 'Администратор может продолжить возврат ставок кнопкой отмены' : settled ? 'Победитель не указан' : 'Ожидаем результат турнира') + '</span>') +
      '<button type="button" class="tournament-bet-result-share" data-tournament-bet-result-share aria-label="Поделиться изображением карточки">Поделиться ↗</button>' +
      '<span class="tournament-bet-modal__result-toggle">Участники: ' + entries.length + ' · Подробнее <span aria-hidden="true">⌄</span></span></summary>' +
      '<div class="tournament-bet-modal__participants-grid">' + entries.map(function (entry, index) { return participantHtml(entry, index, data); }).join("") + '</div>' +
      (cancelled ? '<div class="tournament-bet-modal__share"><button type="button" data-tournament-bet-dismiss="' + esc(data.id) + '">Убрать из списка</button></div>' : '') +
      (archived ? "" : '<div class="tournament-bet-modal__share"><button type="button" data-tournament-bet-copy>Скопировать ссылку</button><button type="button" data-tournament-bet-share>Поделиться</button></div>') + '</details>' +
      (archived ? "" : '<div class="tournament-bet-modal__share">' + subscriptionButtonHtml() + '</div>' + adminHtml(data));
  }

  var archiveDetails = Object.create(null);
  var archiveOpen = Object.create(null);
  var archivePending = Object.create(null);
  var archiveErrors = Object.create(null);
  function loadMoreArchive(button) {
    if (!state || button.disabled) return;
    var current = state;
    var skip = [current.id].concat(current.archiveEvents.map(function (item) { return item.id; }));
    button.disabled = true;
    button.textContent = "Загружаем события…";
    return fetch(baseUrl() + API_PATH + authQuery("?mode=archive&skip=" + encodeURIComponent(skip.join(",")) + "&"), { cache: "no-store" })
      .then(function (response) { return response.json().then(function (data) {
        if (!response.ok || !data.ok || !Array.isArray(data.archiveEvents)) throw new Error("archive");
        if (!button.isConnected) return;
        if (state !== current) throw new Error("archive changed");
        current.archiveEvents = current.archiveEvents.concat(data.archiveEvents);
        current.archiveHasMore = false;
        button.closest(".tournament-bet-modal__history").outerHTML = completedEventsHtml(current);
      }); })
      .catch(function () {
        button.disabled = false;
        button.textContent = "Не удалось загрузить. Повторить";
      });
  }

  function completedEventsHtml(data) {
    var seen = {};
    var events = (Array.isArray(data.archiveEvents) ? data.archiveEvents : []).filter(function (item) {
      if (!item || !item.id || item.id === data.id || item.status !== "settled" || item.createdByPlayer || seen[item.id]) return false;
      seen[item.id] = true;
      return true;
    });
    if (!events.length) return "";
    return '<section class="tournament-bet-modal__history"><h3>Прошлые события</h3>' + events.map(function (item) {
      var id = item.id;
      var detail = archiveDetails[id];
      var entries = detail && Array.isArray(detail.entries) ? detail.entries : [];
      return '<section class="tournament-bet-modal__history-card tournament-bet-modal__closed-event">' +
        '<div class="tournament-bet-modal__history-summary">' +
        '<span class="tournament-bet-modal__result-status">Событие завершено</span>' + eventDateHtml(item) +
        '<strong class="tournament-bet-modal__result-title">СТАВКА НА СЕБЯ<span class="tournament-bet-modal__result-tournament">В ' + esc(item.title || "турнире") + '</span></strong>' +
        (item.winnerName ? '<span class="tournament-bet-modal__result-winner">🏆 ' + esc(item.winnerName) + '</span>' +
          '<span class="tournament-bet-modal__result-amounts"><span>Поставил <strong>' + rub(item.winnerStake) + '</strong></span><span>Забрал <strong>' + rub(item.winnerPaidAmount) + '</strong></span></span>' :
          '<span class="tournament-bet-modal__result-pending">Победитель не указан</span>') +
        '<button type="button" class="tournament-bet-modal__history-toggle" data-tournament-bet-archive="' + esc(id) + '" aria-expanded="' + !!archiveOpen[id] + '" aria-controls="tournament-bet-archive-' + esc(id) + '">' +
          'Участники: ' + esc(item.participantsCount || 0) + ' · ' + (archiveOpen[id] ? 'Свернуть ▴' : 'Подробнее ▾') + '</button></div>' +
        (archiveOpen[id] ? '<div class="tournament-bet-modal__history-details" id="tournament-bet-archive-' + esc(id) + '">' +
          (detail ? '<div class="tournament-bet-modal__participants-grid">' + entries.map(function (entry, index) { return participantHtml(entry, index, detail); }).join("") + '</div>' :
            archiveErrors[id] ? '<p role="alert">' + esc(archiveErrors[id]) + '</p><button type="button" data-tournament-bet-archive-retry="' + esc(id) + '">Повторить</button>' : '<p role="status">Загружаем участников…</p>') +
          '</div>' : '') + '</section>';
    }).join("") + (data.archiveHasMore ? '<button type="button" class="tournament-bet-modal__more" data-tournament-bet-more>Загрузить ещё</button>' : '') + '</section>';
  }

  function loadArchiveEvent(id) {
    if (archiveDetails[id] || archivePending[id]) return;
    var generation = authGeneration;
    archivePending[id] = true;
    delete archiveErrors[id];
    fetch(baseUrl() + API_PATH + authQuery("?eventId=" + encodeURIComponent(id) + "&"), { cache: "no-store" })
      .then(function (response) { return response.json().then(function (data) {
        if (!response.ok || !data.ok || data.id !== id) throw new Error(data.error || "Не удалось загрузить событие");
        if (generation === authGeneration) archiveDetails[id] = data;
      }); })
      .catch(function (error) { if (generation === authGeneration) archiveErrors[id] = error.message; })
      .finally(function () { if (generation === authGeneration) { delete archivePending[id]; if (modal && !modal.hidden) render(); } });
  }

  function eventHtml(data) {
    if (data.status === "cancelled" || data.status === "cancelling" || data.status === "settled" || data.status === "closed") return closedEventHtml(data);
    var tournament = eveningTournaments().concat(stakeTournaments()).find(function (item) {
      return String(item.id) === String(data.tournamentId) && item.name === data.title;
    }) || {};
    var startTime = data.tournamentTime || tournament.time || "";
    if (startTime && !/МСК/i.test(startTime)) startTime += " МСК";
    var details = [["Гарантия", data.tournamentGuarantee || tournament.guarantee || "Уточняется"],
      ["Старт", startTime || "Уточняется"],
      ["Вход", data.tournamentBuyin || tournament.buyinLabel || tournament.buyin || "Уточняется"]];
    if (!data.createdByPlayer) details.push(["Регистрация до", "20:00 МСК"]);
    var joined = !!data.myEntry;
    var action = data.authenticated === false
      ? '<button type="button" class="tournament-bet-modal__bet" disabled>Войдите в аккаунт, чтобы сделать ставку</button>'
      : data.status === "open"
      ? joined
        ? '<button type="button" class="tournament-bet-modal__bet tournament-bet-modal__bet--done" disabled>✓ Ваша ставка принята</button>'
        : '<button type="button" class="tournament-bet-modal__bet" data-tournament-bet-action="bet">Сделать ставку на себя · ' + rub(data.stakePrice) + '</button>'
      : data.status === "settled"
        ? '<div class="tournament-bet-modal__closed">Событие завершено</div>'
        : '<div class="tournament-bet-modal__closed">Приём ставок закрыт</div>';
    var entries = Array.isArray(data.entries) ? data.entries : [];
    var back = data.createdByPlayer ? '<button type="button" class="tournament-bet-modal__personal-back" data-tournament-bet-personal-back>← Все персональные ставки</button>' : "";
    return back + '<p class="tournament-bet-modal__intro"><span aria-hidden="true">✓</span> Пройдите в турнире дальше тех, кто сделал ставку на себя, и заберите весь банк.</p>' + '<section class="tournament-bet-modal__feature"><div class="tournament-bet-modal__offer">' +
        '<p>Турнир вечера</p><h3>' + esc(data.title || "Турнир вечера") + '</h3>' +
        (/^magic\s+mko$/i.test(String(data.title || "").trim()) ? '<p class="tournament-bet-modal__subtitle">ПЯТНИЦА 18:00 мск</p>' : '') +
        '<dl class="tournament-bet-modal__details">' + details.map(function (item) {
          return '<div><dt>' + esc(item[0]) + '</dt><dd>' + esc(item[1]) + '</dd></div>';
        }).join("") + '</dl>' +
        '<h4>Сделай ставку на себя</h4>' +
        '<div class="tournament-bet-modal__bank"><span>Банк сейчас</span><strong>' + rub(data.bank) + '</strong></div>' +
      '</div><figure class="tournament-bet-modal__feature-art"><img src="./assets/tournament-bet-self-hero-v2.jpg" alt="" width="511" height="768" loading="eager" decoding="async"></figure></section>' +
      '<section class="tournament-bet-modal__participants"><header><h3>Участники</h3><span>' + entries.length + '</span></header>' +
        (entries.length ? '<div class="tournament-bet-modal__participants-grid">' + entries.map(function (entry, index) { return participantHtml(entry, index, data); }).join("") + '</div>' : '<p class="tournament-bet-modal__participants-empty">Пока никто не сделал ставку. Будьте первым.</p>') +
      '</section>' +
      '<div class="tournament-bet-modal__share"><button type="button" data-tournament-bet-copy>Скопировать ссылку</button><button type="button" data-tournament-bet-share>Поделиться</button>' + subscriptionButtonHtml() + '</div>' +
      adminHtml(data) +
      '<div class="tournament-bet-modal__sticky-action"><div class="tournament-bet-modal__inline-status" data-tournament-bet-inline-status role="status" aria-live="assertive" hidden></div>' + action + '</div>';
  }

  function adminHtml(data, createTab) {
    if (!data.isAdmin) return "";
    if (!data.id || data.status === "cancelled" || data.status === "settled" || (data.status !== "open" && !(data.entries && data.entries.length))) {
      if (!createTab) return "";
      var tournaments = eveningTournaments();
      var today = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(new Intl.DateTimeFormat("en-US", { timeZone: "Europe/Moscow", weekday: "short" }).format(new Date()));
      var first = tournaments.find(function (item) { return Number(item.weekday) === today; }) || tournaments[0] || null;
      return '<form class="tournament-bet-modal__admin" data-tournament-bet-create>' +
        '<h3>Создать событие</h3><label><span>Турнир вечера</span><select name="tournamentId" data-tournament-bet-tournament required>' +
          '<option value="">Выберите турнир</option>' + tournaments.map(function (item, index) {
            return '<option value="' + esc(item.id) + '"' + (first && String(item.id) === String(first.id) ? ' selected' : '') + '>' +
              esc(item.day + " · " + item.name + (item.buyin ? " · " + item.buyin : "")) + '</option>';
          }).join("") + '</select></label>' +
        '<div data-tournament-bet-banner-preview>' + tournamentBannerHtml(first, true) + '</div>' +
        '<label><span>Стартовый банк</span><input name="startingBank" type="number" min="1" step="1" placeholder="10000" required></label>' +
        '<label><span>Цена ставки</span><input name="stakePrice" type="number" min="1" step="1" placeholder="500" required></label>' +
        '<div class="tournament-bet-modal__inline-status" data-tournament-bet-inline-status role="status" aria-live="assertive" hidden></div>' +
        '<button type="submit">Создать и открыть ставки</button></form>';
    }
    if (createTab) return '<section class="tournament-bet-modal__empty"><strong>Событие уже создано</strong><p>Завершите текущее событие во вкладке «Ставка на себя», чтобы создать новое.</p></section>';
    var cancelButton = '<button type="button" data-tournament-bet-action="cancel">' + (data.status === "cancelling" ? 'Продолжить возврат ставок' : 'Отменить событие и вернуть ставки') + '</button>';
    if (data.status === "cancelling") return '<section class="tournament-bet-modal__admin"><h3>Отмена события</h3>' + cancelButton + '</section>';
    var closeButton = data.status === "open" ? '<button type="button" data-tournament-bet-action="close">Закрыть приём ставок</button>' : "";
    var startingBankForm = data.status !== "settled" ? '<form data-tournament-bet-starting-bank><label><span>Стартовый банк</span><input name="startingBank" type="text" inputmode="numeric" pattern="[0-9 ]*" autocomplete="off" value="' + esc(data.startingBank || 0) + '" required></label><button type="submit" aria-label="Изменить стартовый банк">Сохранить</button></form>' : "";
    var settle = data.entries && data.entries.length && data.status !== "settled"
      ? '<form data-tournament-bet-settle><label><span>Кто прошёл дальше всех</span><select name="winnerAccountId" required><option value="">Выберите победителя</option>' + data.entries.map(function (entry) {
          return '<option value="' + esc(entry.accountId) + '">' + esc(entry.name) + '</option>';
        }).join("") + '</select></label><button type="submit">Выплатить весь банк · ' + rub(data.bank) + '</button></form>' : "";
    return '<details class="tournament-bet-modal__manage"><summary>Управление событием</summary>' +
      '<section class="tournament-bet-modal__admin">' + startingBankForm + closeButton + settle + cancelButton + '</section></details>';
  }

  function render() {
    ensureModal();
    var data = state || { active: false, entries: [] };
    if (activeTab === "admin-create" && !data.isAdmin) activeTab = "event";
    var tabs = '<nav class="tournament-bet-modal__tabs' + (data.isAdmin ? ' tournament-bet-modal__tabs--admin' : '') + '" aria-label="Разделы"><button type="button" data-tournament-bet-tab="event" class="' + (activeTab === "event" ? 'is-active' : '') + '">Ставка на себя</button><button type="button" data-tournament-bet-tab="rating" class="' + (activeTab === "rating" ? 'is-active' : '') + '">Рейтинг</button>' + (data.isAdmin ? '<button type="button" data-tournament-bet-tab="admin-create" class="' + (activeTab === "admin-create" ? 'is-active' : '') + '">Создать</button>' : '') + '</nav>';
    if (!data.id) {
      var emptyEvent = '<section class="tournament-bet-modal__empty"><span aria-hidden="true">♠</span><strong>Ставки ещё не открыты</strong><p>Администратор создаст событие перед турниром.</p></section><div class="tournament-bet-modal__share">' + subscriptionButtonHtml() + '</div>' + adminHtml(data);
      bodyEl.innerHTML = tabs + '<div class="tournament-bet-modal__tab-panel">' + (activeTab === "admin-create" ? adminHtml(data, true) : activeTab === "rating" ? ratingHtml(data) : activeTab === "create" ? createBetHtml(data) : emptyEvent + completedEventsHtml(data)) + '</div>';
      updateHomeButton(data);
      return;
    }
    var keepOpen = bodyEl.querySelector(".tournament-bet-modal__manage[open]") && bodyEl.dataset?.eventId === String(data.id);
    var panel = activeTab === "admin-create" ? adminHtml(data, true) : activeTab === "rating" ? ratingHtml(data) : activeTab === "create" ? (data.createdByPlayer ? eventHtml(data) : createBetHtml(data)) : eventHtml(data) + completedEventsHtml(data);
    bodyEl.innerHTML = tabs + '<div class="tournament-bet-modal__tab-panel">' + panel + '</div>';
    if (bodyEl.dataset) bodyEl.dataset.eventId = String(data.id);
    var management = keepOpen && bodyEl.querySelector(".tournament-bet-modal__manage");
    if (management) management.open = true;
    updateHomeButton(data);
  }

  var stripTimer = 0;
  function startStripTimer(strip, data) {
    if (stripTimer) window.clearInterval(stripTimer);
    stripTimer = 0;
    var label = strip.querySelector("[data-last-longer-countdown]");
    if (!label) return;
    label.hidden = true;
    if (strip.hidden || !Number.isFinite(data?.registrationEndsAt)) return;
    function tick() {
      var seconds = Math.ceil((data.registrationEndsAt - Date.now()) / 1000);
      if (seconds <= 0) {
        updateHomeButton(Object.assign({}, data, { status: "closed", active: false }), true);
        return;
      }
      var time = [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60]
        .map(function (n) { return String(n).padStart(2, "0"); }).join(":");
      label.textContent = "До конца реги " + time;
      label.hidden = false;
    }
    stripTimer = window.setInterval(tick, 1000);
    tick();
  }

  var homePlaqueData = null;
  window.pokerRefreshTournamentBetSelection = function () { updateHomeButton(homePlaqueData, true); };

  function updateHomeButton(data, selectionOnly) {
    homePlaqueData = data;
    var amount = document.querySelector("[data-tournament-bet-home-bank]");
    var button = document.querySelector("[data-tournament-bet-open]");
    var hasEvent = typeof window.pokerTournamentBetMatchesHome === "function" && window.pokerTournamentBetMatchesHome(data) && (!Number.isFinite(data?.registrationEndsAt) || data.registrationEndsAt > Date.now());
    homePlaqueHasActiveEvent = hasEvent;
    var strip = document.querySelector("[data-last-longer-strip]");
    if (strip && !(data && data.createdByPlayer)) {
      strip.hidden = !hasEvent;
      strip.dataset.eventId = hasEvent ? data.id : "";
      if (hasEvent) {
        var chip = strip.querySelector("img[data-src]");
        if (chip && chip.dataset && chip.dataset.src && !chip.hasAttribute("src")) chip.src = chip.dataset.src;
        var stripCount = Math.max(0, Number(data.participantsCount) || 0);
        var stripWord = stripCount % 100 >= 11 && stripCount % 100 <= 14 ? "участников" : stripCount % 10 === 1 ? "участник" : stripCount % 10 >= 2 && stripCount % 10 <= 4 ? "участника" : "участников";
        strip.querySelector("[data-last-longer-strip-bank]").textContent = "Банк " + rub(data.bank);
        strip.querySelector("[data-last-longer-strip-players]").textContent = stripCount + " " + stripWord;
        var stripStake = strip.querySelector("[data-last-longer-strip-stake]");
        var stakeLabel = Number(data.stakePrice) > 0 ? "ставка " + rub(data.stakePrice) : "";
        if (stripStake) stripStake.textContent = stakeLabel ? "* " + stakeLabel : "";
        strip.setAttribute("aria-label", "Ласт-лонгер к турниру вечера. Банк " + rub(data.bank) + ", " + stripCount + " " + stripWord + (stakeLabel ? ". " + stakeLabel : "") + ". Открыть регистрацию");
      }
    }
    if (strip && !(data && data.createdByPlayer)) startStripTimer(strip, data);
    if (!selectionOnly) homePlaqueLastRefreshAt = Date.now();
    if (button) {
      button.classList.toggle("home-last-longer-dock--unannounced", !hasEvent);
      var emptyLabel = button.querySelector(".home-last-longer-dock__empty");
      if (!emptyLabel) {
        var bar = button.querySelector(".home-last-longer-dock__bar");
        if (bar) {
          emptyLabel = document.createElement("span");
          emptyLabel.className = "home-last-longer-dock__empty";
          emptyLabel.textContent = "Пока не объявлен";
          bar.appendChild(emptyLabel);
        }
      }
      if (emptyLabel) emptyLabel.hidden = hasEvent;
    }
    if (amount) {
      amount.hidden = false;
      amount.textContent = hasEvent ? rub(data.bank) : "—";
    }
    var players = document.querySelector("[data-tournament-bet-home-players]");
    var stake = document.querySelector("[data-tournament-bet-home-stake]");
    if (players) players.textContent = hasEvent ? String(data.participantsCount || 0) : "—";
    var playersLabel = document.querySelector("[data-tournament-bet-home-players-label]");
    if (playersLabel) {
      var count = Math.abs(Number(data && data.participantsCount) || 0);
      playersLabel.textContent = count % 100 >= 11 && count % 100 <= 14 ? "участников" : count % 10 === 1 ? "участник" : count % 10 >= 2 && count % 10 <= 4 ? "участника" : "участников";
    }
    if (stake) stake.textContent = hasEvent ? rub(data.stakePrice) : "—";
    if (button) {
      button.classList.toggle("home-mini-icon-item--vote-active", !!hasEvent);
      // The plaque describes this tournament; the section also manages earlier events.
      button.disabled = false;
      button.setAttribute("aria-label", hasEvent ? "Last Longer — участники и банк" : "Открыть Last Longer — к этому турниру ставки пока не открыты");
    }
  }

  function load(silent) {
    if (loading) return Promise.resolve(state);
    loading = true;
    var requestAuthGeneration = authGeneration;
    if (!silent && bodyEl) bodyEl.innerHTML = '<div class="club-choice-vote-modal__loading">Идёт загрузка…</div>';
    var eventQuery = selectedEventId ? "eventId=" + encodeURIComponent(selectedEventId) + "&" : "";
    loadPromise = fetch(baseUrl() + API_PATH + authQuery("?" + eventQuery + (activeTab === "rating" ? "mode=rating&" : "")), { cache: "no-store" }).then(function (response) {
      return response.json().catch(function () { return {}; }).then(function (data) {
        if (requestAuthGeneration !== authGeneration) return null;
        if (!response.ok || !data.ok) throw new Error(data.error || "Не удалось загрузить событие");
        var activeField = modal && document.activeElement && modal.contains(document.activeElement) && document.activeElement.matches("input, select, textarea");
        if (silent && state && state.id === data.id && state.archiveHasMore === false &&
            state.archiveEvents?.length > 2 && state.archiveEvents[0].id === data.archiveEvents?.[0]?.id) {
          data.archiveEvents = state.archiveEvents;
          data.archiveHasMore = false;
        }
        if (typeof data.subscribed === "boolean") subscribed = data.subscribed;
        state = data;
        if (deepLinkEventId && data && data.id === deepLinkEventId) { activeTab = data.createdByPlayer ? "create" : "event"; deepLinkEventId = ""; }
        syncRefreshTimer();
        var adminForm = bodyEl && bodyEl.querySelector("form");
        if (!(silent && (activeTab === "create" || activeField || adminForm))) render();
        else updateHomeButton(data);
        return data;
      });
    }).catch(function (error) {
      if (requestAuthGeneration === authGeneration && !silent) setStatus(error.message, "error");
      return null;
    }).finally(function () { loading = false; loadPromise = null; if (requestAuthGeneration !== authGeneration && modal && !modal.hidden) load(false); });
    return loadPromise;
  }

  function syncRefreshTimer() {
    var shouldRefresh = modal && !modal.hidden && document.visibilityState !== "hidden" &&
      activeTab === "event" && !selectedEventId && state && state.status === "open";
    if (!shouldRefresh) {
      clearInterval(refreshTimer);
      refreshTimer = 0;
    } else if (!refreshTimer) {
      refreshTimer = window.setInterval(function () {
        if (modal && !modal.hidden && document.visibilityState !== "hidden" && activeTab === "event" && !selectedEventId && state && state.status === "open") load(true);
        else syncRefreshTimer();
      }, EVENT_REFRESH_MS);
    }
  }

  async function postWithLockRetry(url, options, onBusy) {
    for (var attempt = 0; ; attempt++) {
      var response = await fetch(url, options);
      if (response.status !== 409 || attempt >= 5) return response;
      var data = await response.clone().json().catch(function () { return {}; });
      if (data.code !== "EVENT_BUSY") return response;
      if (onBusy) onBusy();
      await new Promise(function (resolve) { setTimeout(resolve, 2000); });
    }
  }

  function post(payload, pendingText) {
    var postAuthGeneration = authGeneration;
    if (loadPromise) {
      setStatus(pendingText || "Сохраняю…", "loading");
      return loadPromise.then(function () { return postAuthGeneration === authGeneration ? post(payload, pendingText) : null; });
    }
    if (loading) return Promise.resolve(null);
    loading = true;
    setStatus(pendingText || "Сохраняю…", "loading");
    if (state && state.id && payload.action !== "create" && payload.action !== "create_player" && !payload.eventId) payload.eventId = state.id;
    return postWithLockRetry(baseUrl() + API_PATH, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(authBody(payload)),
    }, function () { setStatus("Событие занято. Жду завершения обновления…", "loading"); }).then(function (response) {
      return response.json().catch(function () { return {}; }).then(function (data) {
        if (postAuthGeneration !== authGeneration) return null;
        if (!response.ok || !data.ok) throw new Error(data.error || "Не удалось выполнить действие");
        if (typeof window.pokerInvalidateTournamentBetHome === "function") window.pokerInvalidateTournamentBetHome();
        if (payload.action === "subscribe" || payload.action === "unsubscribe") {
          subscribed = data.subscribed === true;
          render();
          setStatus(subscribed ? "Подписка включена. Новые события будут приходить в бот." : "Подписка отключена.", "success");
          return data;
        }
        if (state && data.id === state.id && state.archiveEvents) {
          data.archiveEvents = state.archiveEvents;
          data.archiveHasMore = state.archiveHasMore;
        }
        state = data;
        if (data && data.id && payload.action === "create_player") {
          selectedEventId = data.id;
        } else if (payload.action === "create") {
          selectedEventId = "";
          activeTab = "event";
        }
        setStatus("Готово", "success");
        render();
        return data;
      });
    }).catch(function (error) {
      if (postAuthGeneration !== authGeneration) return null;
      setStatus(error.message, "error");
      showAlert(error.message);
      return null;
    }).finally(function () { loading = false; if (postAuthGeneration !== authGeneration && modal && !modal.hidden) load(false); });
  }

  function open() {
    var styles = typeof window.pokerEnsureStyleDomains === "function" ? window.pokerEnsureStyleDomains(["tournament", "tournament-bet"]) : null;
    return Promise.resolve(styles).then(function () {
      ensureModal();
      modal.hidden = false;
      document.body.classList.add("tournament-bet-modal-open");
      setStatus("");
      load(false);
      syncRefreshTimer();
    }).catch(function () { setStatus("Не удалось открыть турнир. Попробуйте ещё раз."); });
  }

  function close() {
    if (!modal) return;
    modal.hidden = true;
    document.body.classList.remove("tournament-bet-modal-open");
    syncRefreshTimer();
  }

  async function shareResultImage(button) {
    var card = button.closest(".tournament-bet-modal__closed-event");
    if (!card) return;
    button.disabled = true;
    try {
      if (document.fonts) await document.fonts.ready;
      var summary = card.querySelector("summary"), rect = card.getBoundingClientRect();
      var width = Math.ceil(rect.width), height = Math.ceil(summary.getBoundingClientRect().height + 2);
      var wrapper = document.createElement("div");
      var clone = summary.cloneNode(true);
      async function embed(url) {
        var response = await fetch(url);
        if (!response.ok) throw new Error("Не удалось загрузить изображение");
        var blob = await response.blob();
        return new Promise(function (resolve, reject) { var reader = new FileReader(); reader.onload = function () { resolve(reader.result); }; reader.onerror = reject; reader.readAsDataURL(blob); });
      }
      var originals = [card, summary].concat(Array.from(summary.querySelectorAll("*")));
      var copies = [wrapper, clone].concat(Array.from(clone.querySelectorAll("*")));
      await Promise.all(originals.map(async function (original, i) {
        var copy = copies[i], style = getComputedStyle(original);
        for (var j = 0; j < style.length; j++) copy.style.setProperty(style[j], style.getPropertyValue(style[j]));
        copy.style.animation = "none"; copy.style.transition = "none";
        if (original.tagName === "IMG") { copy.src = await embed(original.currentSrc || original.src); copy.removeAttribute("srcset"); copy.removeAttribute("loading"); }
        var background = style.backgroundImage;
        for (var match of Array.from(background.matchAll(/url\(["']?([^"')]+)["']?\)/g))) background = background.replace(match[0], 'url("' + await embed(new URL(match[1], location.href)) + '")');
        copy.style.backgroundImage = background;
      }));
      clone.querySelectorAll("[data-tournament-bet-result-share]").forEach(function (node) { node.remove(); });
      wrapper.style.margin = "0"; wrapper.style.width = width + "px"; wrapper.style.height = height + "px";
      wrapper.style.position = "relative"; wrapper.style.transform = "none"; wrapper.style.boxSizing = "border-box";
      wrapper.appendChild(clone);
      wrapper.setAttribute("xmlns", "http://www.w3.org/1999/xhtml");
      var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + width + '" height="' + height + '"><foreignObject width="100%" height="100%">' + new XMLSerializer().serializeToString(wrapper) + '</foreignObject></svg>';
      var rendered = new Image();
      await new Promise(function (resolve, reject) { rendered.onload = resolve; rendered.onerror = reject; rendered.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg); });
      var canvas = document.createElement("canvas"); canvas.width = width * 2; canvas.height = height * 2;
      var ctx = canvas.getContext("2d"); ctx.scale(2, 2); ctx.drawImage(rendered, 0, 0);
      var blob = await new Promise(function (resolve) { canvas.toBlob(resolve, "image/png"); });
      if (!blob) throw new Error("Не удалось создать картинку");
      var url = URL.createObjectURL(blob), file = new File([blob], "poker21-result.png", {type:"image/png"});
      var dialog = document.createElement("dialog");
      dialog.className = "tournament-bet-share-preview";
      dialog.innerHTML = '<button type="button" data-close>Закрыть ×</button><img alt="Карточка результата"><button type="button" data-send>Поделиться картинкой</button><button type="button" data-save>Скачать PNG</button><p role="status"></p>';
      dialog.querySelector("img").src = url;
      dialog.querySelector("[data-close]").onclick = function () { dialog.close(); };
      dialog.addEventListener("close", function () { URL.revokeObjectURL(url); dialog.remove(); }, {once:true});
      dialog.querySelector("[data-save]").onclick = function () { var a = document.createElement("a"); a.href = url; a.download = file.name; dialog.appendChild(a); a.click(); a.remove(); };
      dialog.querySelector("[data-send]").onclick = async function () {
        try { await navigator.share({files:[file]}); } catch (error) { if (error.name !== "AbortError") dialog.querySelector("p").textContent = "Не удалось отправить. Скачайте PNG и прикрепите к сообщению."; }
      };
      dialog.querySelector("[data-send]").hidden = !(navigator.canShare && navigator.canShare({files:[file]}));
      document.body.appendChild(dialog); dialog.showModal();
    } catch (error) { showAlert(error.message || "Не удалось создать картинку"); }
    finally { button.disabled = false; }
  }

  function onClick(event) {
    var more = event.target.closest("[data-tournament-bet-more]");
    if (more) { loadMoreArchive(more); return; }
    var dismiss = event.target.closest("[data-tournament-bet-dismiss], [data-tournament-bet-restore]");
    if (dismiss) {
      event.preventDefault(); event.stopPropagation();
      var hidden = dismiss.hasAttribute("data-tournament-bet-dismiss");
      var id = dismiss.getAttribute(hidden ? "data-tournament-bet-dismiss" : "data-tournament-bet-restore");
      if (state && state.status === "cancelled" && String(state.id) === id) { setCancelledEventHidden(id, hidden); render(); }
      return;
    }
    var resultShare = event.target.closest("[data-tournament-bet-result-share]");
    if (resultShare) { event.preventDefault(); event.stopPropagation(); shareResultImage(resultShare); return; }
    if (event.target.closest("[data-tournament-bet-subscribe]")) {
      post({ action: subscribed ? "unsubscribe" : "subscribe" }, "Сохраняю подписку…");
      return;
    }
    if (event.target.closest("[data-tournament-bet-close]")) { close(); return; }
    var tabEl = event.target.closest("[data-tournament-bet-tab]");
    if (tabEl) {
      var requestedTab = tabEl.getAttribute("data-tournament-bet-tab");
      activeTab = requestedTab === "admin-create" && state && state.isAdmin ? "admin-create" : requestedTab === "rating" || requestedTab === "create" ? requestedTab : "event";
      syncRefreshTimer();
      if (activeTab === "admin-create") { selectedEventId = ""; load(false); } else if (activeTab === "event") { selectedEventId = ""; load(false); } else if (activeTab === "rating") load(false); else if (activeTab === "create" && state && state.createdByPlayer) render(); else render();
      return;
    }
    var personalEvent = event.target.closest("[data-tournament-bet-personal-event]");
    if (personalEvent) { selectedEventId = personalEvent.getAttribute("data-tournament-bet-personal-event") || ""; activeTab = "create"; syncRefreshTimer(); load(false); return; }
    var personalAccept = event.target.closest("[data-tournament-bet-personal-accept]");
    if (personalAccept) {
      var acceptId = personalAccept.getAttribute("data-tournament-bet-personal-accept") || "";
      var acceptPrice = personalAccept.getAttribute("data-stake-price") || "";
      if (!acceptId || !window.confirm("Списать " + rub(acceptPrice) + " с баланса Poker21 и принять ставку?")) return;
      post({ action: "bet", eventId: acceptId }, "Проверяю баланс и принимаю ставку…").then(function (result) { if (result) { selectedEventId = ""; activeTab = "create"; load(false); } });
      return;
    }
    var personalDecline = event.target.closest("[data-tournament-bet-personal-decline]");
    if (personalDecline) { declinePersonalEvent(personalDecline.getAttribute("data-tournament-bet-personal-decline") || ""); render(); return; }
    var archiveButton = event.target.closest("[data-tournament-bet-archive], [data-tournament-bet-archive-retry]");
    if (archiveButton) {
      var archiveId = archiveButton.getAttribute("data-tournament-bet-archive") || archiveButton.getAttribute("data-tournament-bet-archive-retry");
      archiveOpen[archiveId] = archiveButton.hasAttribute("data-tournament-bet-archive-retry") || !archiveOpen[archiveId];
      if (archiveOpen[archiveId]) loadArchiveEvent(archiveId);
      render();
      return;
    }
    if (event.target.closest("[data-tournament-bet-personal-back]")) { selectedEventId = ""; activeTab = "create"; load(false); return; }
    if (event.target.closest("[data-tournament-bet-copy]")) { if (state && state.id) copyEventLink(state.id); return; }
    if (event.target.closest("[data-tournament-bet-share]")) { if (state && state.id) shareEvent(state); return; }
    var actionEl = event.target.closest("[data-tournament-bet-action]");
    if (!actionEl) return;
    var action = actionEl.getAttribute("data-tournament-bet-action");
    if (action === "bet") {
      if (!state || state.myEntry || state.authenticated === false || !window.confirm("Списать " + rub(state.stakePrice) + " с баланса Poker21 и сделать ставку на себя?")) return;
      post({ action: "bet" }, "Проверяю баланс и принимаю ставку…");
    } else if (action === "cancel" && window.confirm("Отменить событие без победителя и вернуть каждому участнику его ставку на баланс Poker21?")) {
      post({ action: "cancel" }, "Отменяю событие и возвращаю ставки…");
    } else if (action === "close" && window.confirm("Закрыть приём ставок?")) {
      post({ action: "close" }, "Закрываю приём ставок…");
    }
  }

  function onChange(event) {
    var eventSelect = event.target.closest("[data-tournament-bet-event]");
    if (eventSelect) {
      selectedEventId = String(eventSelect.value || "");
      load(false);
      return;
    }
    var select = event.target.closest("[data-tournament-bet-tournament]");
    if (!select) return;
    var form = select.closest("[data-tournament-bet-create]");
    var preview = form && form.querySelector("[data-tournament-bet-banner-preview]");
    var selected = eveningTournaments().find(function (item) { return String(item.id) === String(select.value); });
    if (preview) preview.innerHTML = tournamentBannerHtml(selected, true);
  }

  function onSubmit(event) {
    var startingBank = event.target.closest("[data-tournament-bet-starting-bank]");
    if (startingBank) {
      event.preventDefault();
      post({ action: "update_starting_bank", startingBank: startingBank.elements.startingBank.value }, "Обновляю стартовый банк…");
      return;
    }
    var playerCreate = event.target.closest("[data-tournament-bet-player-create]");
    if (playerCreate) {
      event.preventDefault();
      var tournament = stakeTournaments().find(function (item) { return String(item.id) === String(playerCreate.elements.tournamentId.value); });
      var stakePrice = playerCreate.elements.stakePrice.value;
      if (!tournament) { showAlert("Выберите турнир"); return; }
      if (!window.confirm("Списать " + rub(stakePrice) + " с Poker21 и создать ставку на турнир «" + tournament.name + "»?")) return;
      post({ action: "create_player", tournamentId: tournament.id, tournamentTitle: tournament.name, tournamentBuyin: tournament.buyin,
        tournamentBuyinLabel: tournament.buyinLabel, tournamentGuarantee: tournament.guarantee, tournamentTime: tournament.time, stakePrice: stakePrice }, "Создаю ставку и проверяю баланс…").then(function (result) {
        if (result) { activeTab = "create"; render(); }
      });
      return;
    }
    var create = event.target.closest("[data-tournament-bet-create]");
    if (create) {
      event.preventDefault();
      var selected = eveningTournaments().find(function (item) {
        return String(item.id) === String(create.elements.tournamentId.value);
      });
      if (!selected) { showAlert("Выберите турнир вечера"); return; }
      post({
        action: "create",
        tournamentId: selected.id,
        tournamentTitle: selected.name,
        tournamentBanner: selected.banner,
        tournamentBannerAlt: selected.bannerAlt,
        tournamentBannerWidth: selected.bannerWidth,
        tournamentBannerHeight: selected.bannerHeight,
        tournamentBuyin: selected.buyin,
        tournamentGuarantee: selected.guarantee,
        tournamentTime: selected.time,
        startingBank: create.elements.startingBank.value,
        stakePrice: create.elements.stakePrice.value,
      }, "Создаю событие…");
      return;
    }
    var settle = event.target.closest("[data-tournament-bet-settle]");
    if (settle) {
      event.preventDefault();
      var winnerId = settle.elements.winnerAccountId.value;
      if (!winnerId || !window.confirm("Начислить выбранному игроку весь банк " + rub(state && state.bank) + "?")) return;
      post({ action: "settle", winnerAccountId: winnerId }, "Начисляю банк победителю…");
    }
  }

  document.addEventListener("click", function (event) {
    var strip = event.target && event.target.closest ? event.target.closest("[data-last-longer-strip]") : null;
    if (strip && !strip.hidden && strip.dataset.eventId) {
      event.preventDefault();
      window.pokerOpenTournamentBetDeepLink(strip.dataset.eventId);
      return;
    }
    var trigger = event.target && event.target.closest ? event.target.closest("[data-tournament-bet-open]") : null;
    if (!trigger) return;
    event.preventDefault();
    open();
  });
  document.addEventListener("change", onChange);
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && modal && !modal.hidden) close();
  });
  // Refresh the public home plaque independently of any selected personal event.
  var homePlaqueLoading = false;
  function refreshHomePlaque() {
    if (Date.now() - homePlaqueLastRefreshAt < HOME_PLAQUE_REFRESH_MS) return;
    if (homePlaqueLoading || loading || document.visibilityState === "hidden") return;
    var home = document.querySelector('.app--view-home');
    if (!home || (modal && !modal.hidden)) return;
    homePlaqueLoading = true;
    homePlaqueLastRefreshAt = Date.now();
    return window.pokerLoadTournamentBetHome(true)
      .then(function (data) {
        if (data && data.ok && !loading && !(modal && !modal.hidden)) updateHomeButton(data);
      })
      .catch(function () {})
      .finally(function () { homePlaqueLoading = false; });
  }
  window.setInterval(refreshHomePlaque, HOME_PLAQUE_REFRESH_MS);
  window.addEventListener("online", refreshHomePlaque);
  window.addEventListener("pageshow", refreshHomePlaque);
  document.addEventListener("visibilitychange", refreshHomePlaque);
  document.addEventListener("visibilitychange", syncRefreshTimer);
  function initialLoad() {
    if (deepLinkEventId || deepLinkSection) open();
    else window.pokerLoadTournamentBetHome().then(function (data) {
      if (!loading && !(modal && !modal.hidden)) updateHomeButton(data);
    }).catch(function () {});
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initialLoad, { once: true });
  else initialLoad();
  window.addEventListener("poker-telegram-auth", function () {
    authGeneration++;
    archiveDetails = Object.create(null); archiveOpen = Object.create(null); archivePending = Object.create(null); archiveErrors = Object.create(null);
    state = null;
    syncRefreshTimer();
    subscribed = false;
    activeTab = "event";
    if (modal && !modal.hidden) {
      if (bodyEl) bodyEl.innerHTML = '<div class="club-choice-vote-modal__loading">Проверяю аккаунт…</div>';
      if (!loading) load(false);
    }
  });
  window.openTournamentBetModal = open;
  window.pokerOpenTournamentBetDeepLink = function (eventId) {
    // Finish a previous event request before switching the selection.
    return Promise.resolve(loadPromise).then(function () {
      selectedEventId = String(eventId || "");
      deepLinkEventId = selectedEventId;
      deepLinkSection = !selectedEventId;
      activeTab = "event";
      return open();
    });
  };
})();
