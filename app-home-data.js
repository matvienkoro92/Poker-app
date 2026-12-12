(function () {
  "use strict";
  // Retire the large public-list caches that embedded every uploaded avatar.
  try {
    sessionStorage.removeItem("poker_home_friend_news_remote_v1:public-levels");
    sessionStorage.removeItem("poker_hall_fish_level_rows_v2");
  } catch (error) {}
  // Public standings of the four completed SNG tournaments.
  window.pokerSavedSngAchievementRows = function () {
    if (Array.isArray(window.POKER_SNG_CHAMPIONS_ACHIEVEMENTS)) return window.POKER_SNG_CHAMPIONS_ACHIEVEMENTS;
    return window.POKER_SNG_CHAMPIONS_ACHIEVEMENTS = [
      {"title": "3й СНГ-баттл Лига чемпионов Два туза","completedAt": "2026-10-03T10:49:22.629Z","season": "2026-10","winners": [{"place": 1,"entryId": "sng_mu9pw4u0_0c757010","accountId": "ID468499","memberId": "tg_8407822915","displayName": "Jeweler","pokerPlusNickname": "Jeweler","telegramUsername": "","nick": "Jeweler"},{"place": 2,"entryId": "sng_mtr7t403_683e7684","accountId": "ID285267","memberId": "tg_5372752723","displayName": "Пряник","pokerPlusNickname": "Пряник","telegramUsername": "pryanik2la","nick": "Пряник"},{"place": 3,"entryId": "sng_mu725mag_c2f2740f","accountId": "ID546639","memberId": "tg_8331922152","displayName": "VRay","pokerPlusNickname": "VRay","telegramUsername": "VitRayend","nick": "VRay"}]},
      {"title": "2ый СНГ-баттл Лига чемпионов Два туза","completedAt": "2026-08-26T09:34:29.550Z","season": "2026-08","winners": [{"place": 1,"entryId": "sng_msmzfazp_6f6869a8","accountId": "ID627084","memberId": "tg_267057934","displayName": "FrankL","pokerPlusNickname": "FrankL","telegramUsername": "Drops2010","nick": "FrankL"},{"place": 2,"entryId": "sng_msj4yibk_814803dd","accountId": "ID709362","memberId": "tg_402998988","displayName": "FishKopcheny","pokerPlusNickname": "FishKopcheny","telegramUsername": "KOLT777","nick": "FishKopcheny"},{"place": 3,"entryId": "sng_mssyojfv_8dc7758a","accountId": "ID495718","memberId": "tg_338695611","displayName": "NeCoo1er91","pokerPlusNickname": "NeCoo1er91","telegramUsername": "Sergey_FCSM","nick": "NeCoo1er91"}]},
      {"title": "1ый КОМАНДНЫЙ СНГ-нокаут баттл Два туза","completedAt": "2026-07-26T12:09:19.557Z","season": "2026-07","winners": [{"place": 1,"entryId": "sng_mri8en2p_66df5a6d","accountId": "ID496042","memberId": "mail_pending_1782990536503_x7nyk2ud","displayName": "Hakas","pokerPlusNickname": "Hakas","telegramUsername": "","nick": "Hakas"},{"place": 1,"entryId": "sng_mrhskjtu_229fdb57","accountId": "ID435268","memberId": "tg_5471470379","displayName": "Aza32","pokerPlusNickname": "Aza32","telegramUsername": "Kyaj00","nick": "Aza32"}]},
      {"title": "1ый СНГ-баттл Лига чемпионов Два туза","completedAt": "2026-07-12T09:54:10.301Z","season": "2026-07","winners": [{"place": 1,"entryId": "sng_mr9b14ma_40712fac","accountId": "ID606441","memberId": "tg_5195624215","displayName": "МужНаЧас","pokerPlusNickname": "МужНаЧас","telegramUsername": "PbI6HAD3OP","nick": "МужНаЧас"},{"place": 2,"entryId": "sng_mr9hj87z_0b4f9960","accountId": "ID372004","memberId": "tg_6393266202","displayName": "мистерFox","pokerPlusNickname": "мистерFox","telegramUsername": "Mr_Fox61rus","nick": "мистерFox"},{"place": 3,"entryId": "sng_mr8a2llb_8941b97b","accountId": "ID627084","memberId": "tg_267057934","displayName": "Andrey","pokerPlusNickname": "","telegramUsername": "Drops2010","nick": "Andrey"},{"place": 3,"entryId": "sng_mr4w2tsv_24f36952","accountId": "ID285267","memberId": "tg_5372752723","displayName": "@pryanik2la","pokerPlusNickname": "","telegramUsername": "pryanik2la","nick": "@pryanik2la"}]}
    ];
  };
  var archiveRequest = null;
  window.pokerLoadClubNewsArchive = function () {
    var version = window.POKER_CLUB_NEWS_DATA?.archiveVersion;
    var cached = window.pokerClubNewsArchive;
    if (cached && (!version || cached.version === version)) return Promise.resolve(cached);
    if (!archiveRequest) {
      var initial = window.pokerInitialNewsArchive;
      window.pokerInitialNewsArchive = null;
      archiveRequest = Promise.resolve(initial).then(function (response) {
        return response || fetch(new URL("./club-news-archive.json", document.baseURI), { cache: "no-cache" });
      })
        .then(function (response) {
          if (!response.ok) throw new Error("Club news archive unavailable");
          return response.json();
        }).then(function (archive) {
          if (!archive.version || !Array.isArray(archive.achievementNews) || !archive.monthlySummaries) {
            throw new Error("Invalid club news archive");
          }
          window.pokerClubNewsArchive = archive;
          return archive;
        }).finally(function () { archiveRequest = null; });
    }
    return archiveRequest;
  };
  var countVersion = 0;
  function showClubPlayerCount(data) {
    var label = document.getElementById("homeMiniLevelsLabel");
    if (!label) return;
    // Match the level list opened by this card.
    countVersion++;
    var count = Number.isSafeInteger(data.count) ? data.count : data.levelRows.filter(function (row) { return Number(row && row.level) > 0; }).length;
    var forms = { one: "участник", few: "участника", many: "участников" };
    var number = document.createElement("b");
    number.textContent = count.toLocaleString("ru-RU");
    var caption = document.getElementById("homeClubPlayerCount");
    if (!caption) return;
    caption.replaceChildren(number, " " + forms[new Intl.PluralRules("ru").select(count)]);
    label.parentElement.setAttribute("aria-label", "Наши игроки · " + caption.textContent + ". Открыть список и достижения");
  }
  window.addEventListener("load", function () {
    var base = typeof getApiBase === "function" && getApiBase();
    if (base && document.getElementById("homeMiniLevelsLabel")) {
      if (countVersion || directoryRequests.size) return;
      var url = String(base).replace(/\/$/, "") + "/api/public-player-directory?publicLevels=1&countOnly=1";
      fetch(url, { priority: "low" }).then(function (response) {
        return response.ok ? response.json() : null;
      }).then(function (result) {
        if (!countVersion && result && result.ok && Number.isSafeInteger(result.count) && result.count >= 0)
          showClubPlayerCount(result);
      }).catch(function () {});
    }
  }, { once: true });
  var directoryRequests = new Map();
  window.pokerLoadPublicLevelRows = function (base, maxAge) {
    var url = String(base || "").replace(/\/$/, "") + "/api/public-player-directory?publicLevels=1&avatarFormat=url";
    var key = "poker_public_level_rows_v1:" + url;
    if (directoryRequests.has(url)) return directoryRequests.get(url);
    try {
      if (maxAge > 0) {
        var saved = JSON.parse(localStorage.getItem(key));
        var age = saved && Date.now() - saved.at;
        if (saved && age >= 0 && age < maxAge && Array.isArray(saved.data.levelRows)) {
          showClubPlayerCount(saved.data);
          return Promise.resolve(saved.data);
        }
      }
    } catch (_) {}
    var options = { cache: maxAge > 0 ? "default" : "no-store" };
    var response = typeof pokerFetchWithTimeout === "function" ? pokerFetchWithTimeout(url, options, 9000) : fetch(url, options);
    var request = response.then(function (res) {
      if (!res.ok) throw new Error("public_levels_http_" + res.status);
      return res.json();
    }).then(function (data) {
      if (!data || !data.ok || !Array.isArray(data.levelRows)) throw new Error("public_levels_invalid");
      showClubPlayerCount(data);
      try { localStorage.setItem(key, JSON.stringify({ at: Date.now(), data: data })); } catch (_) {}
      return data;
    }).finally(function () { directoryRequests.delete(url); });
    directoryRequests.set(url, request);
    return request;
  };
  var pending = null, value = null, updatedAt = 0, generation = 0;
  window.pokerInvalidateTournamentBetHome = function () {
    generation += 1;
    value = null;
    pending = null;
  };
  window.pokerPublicImageSrc = function (src) {
    if (typeof src === "string" && src.indexOf("/api/avatar?") === 0) {
      var base = typeof getApiBase === "function" ? String(getApiBase() || "").replace(/\/$/, "") : "";
      return base + src;
    }
    return src;
  };
  // The plaque shows the current open event even when another tournament day is selected.
  window.pokerTournamentBetMatchesHome = function (data) {
    return !!(data && data.id && !data.createdByPlayer && data.status === "open");
  };
  // A tournament share still links only the Last Longer for that dated tournament.
  window.pokerTournamentBetMatchesSelected = function (data, selected, now) {
    selected = selected || window._tournamentDayShare;
    if (!data || !data.id || data.createdByPlayer || data.status !== "open" || !selected) return false;
    if (data.tournamentId !== "weekly-" + selected.weekday) return false;
    var created = Date.parse(data.createdAt);
    if (!Number.isFinite(created)) return false;
    var date = new Date(created + 10800000).toISOString().slice(0, 10);
    return date === selected.date && (now == null ? Date.now() : now) < Date.parse(date + "T20:00:00+03:00");
  };
  window.pokerLoadTournamentBetHome = function (force) {
    if (pending) return pending;
    if (!force && value && Date.now() - updatedAt < 60000) return Promise.resolve(value);
    var base = typeof getApiBase === "function" ? String(getApiBase() || "").replace(/\/$/, "") : "";
    var requestGeneration = generation;
    var request = fetch(base + "/api/tournament-bet?mode=home", { cache: "no-store" }).then(function (response) {
      if (!response.ok) throw new Error("Tournament summary unavailable");
      return response.json();
    }).then(function (data) {
      if (!data || data.ok !== true) throw new Error("Invalid tournament summary");
      if (requestGeneration === generation) {
        value = data;
        updatedAt = Date.now();
      }
      return data;
    }).finally(function () { if (pending === request) pending = null; });
    pending = request;
    return pending;
  };
})();

// Decorative motion never needs player data or polling.
(function initHomeMotion() {
  if (!window.IntersectionObserver || !window.matchMedia) return;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      entry.target.classList.toggle("home-motion", entry.isIntersecting && !document.hidden && !reduced.matches);
    });
  });
  function syncMotion() {
    observer.disconnect();
    document.querySelectorAll(".home-daily-deal-hero, .home-daily-shortcuts--lounge, #headerNardsShortcut").forEach(function (el) {
      el.classList.remove("home-motion");
      if (!document.hidden && !reduced.matches) observer.observe(el);
    });
  }
  document.addEventListener("visibilitychange", syncMotion);
  if (reduced.addEventListener) reduced.addEventListener("change", syncMotion);
  syncMotion();
})();
