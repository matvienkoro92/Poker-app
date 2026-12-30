(function initHomeFriendNews() {
  "use strict";

  var dayHeroPushEnabled = null;
  var dayHeroPushBusy = false;
  var dayHeroPushAuth = "";
  var dayHeroPushError = "";
  function dayHeroPushRequest(payload) {
    if (typeof pokerApiHasCredential !== "function" || !pokerApiHasCredential()) return Promise.reject(new Error("Войдите, чтобы изменить уведомления"));
    return fetch((typeof getApiBase === "function" ? getApiBase() : "") + "/api/chat-push-subscribe", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify(pokerApiAuthJsonBody(payload)), cache: "no-store"
    }).then(function (response) { return response.json(); }).then(function (data) {
      if (!data.ok || typeof data.dayHeroEnabled !== "boolean") throw new Error(data.error || "Не удалось сохранить настройки");
      return data.dayHeroEnabled;
    });
  }
  function loadDayHeroPush() {
    var auth = typeof pokerApiAuthJsonBody === "function" ? JSON.stringify(pokerApiAuthJsonBody({})) : "";
    if (auth !== dayHeroPushAuth) { dayHeroPushEnabled = null; dayHeroPushError = ""; dayHeroPushAuth = auth; }
    if (dayHeroPushBusy || dayHeroPushEnabled !== null || dayHeroPushError) return;
    dayHeroPushBusy = true;
    dayHeroPushRequest({ action: "day_hero_status" }).then(function (enabled) {
      if (auth === dayHeroPushAuth) dayHeroPushEnabled = enabled;
    }).catch(function (error) { dayHeroPushError = error.message; }).finally(function () {
      dayHeroPushBusy = false;
      renderModalList(activeModalEvents());
    });
  }
  document.addEventListener("change", function (event) {
    if (!event.target.matches("[data-day-hero-push]")) return;
    var wanted = event.target.checked;
    dayHeroPushBusy = true;
    dayHeroPushError = "";
    renderModalList(activeModalEvents());
    dayHeroPushRequest({ action: "day_hero_set", enabled: wanted }).then(function (enabled) {
      dayHeroPushEnabled = enabled;
    }).catch(function (error) { dayHeroPushError = error.message; }).finally(function () {
      dayHeroPushBusy = false;
      renderModalList(activeModalEvents());
    });
  });

  var LEVELS_KEY = "poker_home_friend_levels_v1";
  var LEVEL_EVENTS_KEY = "poker_home_friend_level_events_v1";
  var TOURNAMENT_SNAPSHOTS_KEY = "poker_home_friend_tournament_snapshots_v2";
  var RATING_RISE_EVENTS_KEY = "poker_home_friend_rating_rise_events_v1";
  var CLUB_RATING_SNAPSHOTS_KEY = "poker_home_club_rating_snapshots_v1";
  var CLUB_RATING_RISE_EVENTS_KEY = "poker_home_club_rating_rise_events_v1";
  var CLUB_LEVELS_KEY = "poker_home_club_levels_v1";
  var CLUB_LEVEL_EVENTS_KEY = "poker_home_club_level_events_v1";
  var GENERATED_EVENTS_KEY = "poker_home_friend_generated_events_v6";
  var FRIEND_IDS_KEY = "poker_home_friend_ids_v3";
  var friendNewsAccountId = "";
  var friendAuthGeneration = 0;
  var friendTrackingSince = null;
  var friendReadIds = {};
  var friendReadPending = {};
  var friendReadTimer = 0;
  var friendReadObserver = null;
  var sharedFriendEvents = [];
  var badgeRows = null;
  var envelopePromise = null;
  var envelopeAt = 0;
  var envelopeValue = null;
  var MAX_EVENTS = 50;
  var MAX_FRIEND_EVENTS = 500;
  var HOME_NEWS_REACTIONS = ["❤️", "🔥", "👍", "👏", "😂", "😮", "😢", "😡"];
  var RECENT_EVENT_MS = 60 * 24 * 60 * 60 * 1000;
  var ROTATE_MS = 4600;
  var rotateTimer = null;
  var clubRotateTimer = null;
  var events = [];
  var clubEvents = [];
  var clubTickerEvents = [];
  var clubWallEvents = [];
  var clubNewsTab = "wins";
  var clubCashHighlights = null;
  var clubCashLoading = false;
  var clubCashError = false;
  var clubWinsDayTab = "latest";
  var activeIndex = 0;
  var clubActiveIndex = 0;
  var eventFeedback = {};
  var eventCommentsOpen = {};
  var eventCommentReplies = {};
  var eventCommentDrafts = {};
  var eventCommentSubmitting = {};
  var newsModalMode = "friends";
  var friendNewsLoading = true;
  var friendNewsLoaded = false;
  var lastFriendsSignature = "";
  var lastLoadAt = 0;
  var loadSequence = 0;
  var friendNewsLoadPromise = null;
  var remoteFetchInFlight = {};
  var REMOTE_CACHE_PREFIX = "poker_home_friend_news_remote_v1:";
  var RENDERED_EVENTS_CACHE_KEY = "poker_home_friend_news_rendered_v2";
  var PLAYER_EVENTS_CACHE_PREFIX = "poker_player_news_rendered_v2:";
  var CLUB_EVENTS_CACHE_KEY = "poker_home_club_news_rendered_v15";
  var CLUB_WALL_EVENTS_CACHE_KEY = "poker_home_club_wall_rendered_v1";
  var clubNewsLoading = true;
  var clubNewsLoaded = false;
  var clubNewsLoadPromise = null;
  var clubNewsUpdatedAt = 0;
  var clubWallLoadPromise = null;
  var clubWallLoading = false;
  var clubWallUpdatedAt = 0;
  var clubNewsRetryTimer = 0;
  var clubNewsRetryCount = 0;
  var clubProfileByNick = {};
  var clubRatingSnapshotsByNick = {};
  var clubProfileLookupPromises = {};
  var friendProfileByNick = {};
  var friendProfileById = {};
  var homeNewsLongPressTimer = 0;
  var homeNewsLongPressTriggered = false;
  var homeNewsLongPressPointerId = null;
  var homeNewsLongPressStartX = 0;
  var homeNewsLongPressStartY = 0;
  var homeNewsLongPressMoved = false;
  var homeNewsLastScrollAt = 0;
  var newsProfileReturnState = null;
  var returnToClubNewsAfterAchievements = false;
  var returnToClubNewsScrollTop = 0;
  var PLAYER_NEWS_COLORS = [
    { accent: "#65c7ff", rgb: "101, 199, 255" },
    { accent: "#68e2ad", rgb: "104, 226, 173" },
    { accent: "#ffbf59", rgb: "255, 191, 89" },
    { accent: "#ff829f", rgb: "255, 130, 159" },
    { accent: "#aa92ff", rgb: "170, 146, 255" },
    { accent: "#ff9368", rgb: "255, 147, 104" },
    { accent: "#64e2df", rgb: "100, 226, 223" },
    { accent: "#d9e56b", rgb: "217, 229, 107" },
    { accent: "#f080d8", rgb: "240, 128, 216" },
    { accent: "#7fa9ff", rgb: "127, 169, 255" },
  ];
  var HOME_COMMENT_EMOJIS = [
    "😀", "😂", "😍", "😎", "🤔", "😢", "😡", "🥳",
    "👍", "👎", "👏", "🙏", "💪", "🤝", "🔥", "❤️",
    "🎉", "🏆", "💰", "🎯", "♠️", "♥️", "♦️", "♣️",
  ];

  document.addEventListener("error", function (event) {
    var image = event && event.target;
    if (!image || !image.matches || !image.matches(".home-friend-news__avatar")) return;
    var fallback = String(image.getAttribute("data-news-image-fallback") || "").trim();
    image.removeAttribute("data-news-image-fallback");
    if (fallback && fallback !== image.getAttribute("src")) {
      image.src = fallback;
      return;
    }
    image.hidden = true;
  }, true);

  function isUndatedTournamentSnapshotEvent(row) {
    var id = String(row && row.id || "");
    return /^achievement:(?:bigWins50|bigWins100|firstPlaces|top10Finishes|seasonCups|raffleWins|luckyMonths|millionaire):/.test(id) ||
      /^rating:league[12]:/.test(id);
  }

  function readRenderedEventsCache() {
    if (!friendNewsAccountId) return [];
    try {
      var rows = JSON.parse(sessionStorage.getItem(RENDERED_EVENTS_CACHE_KEY + ":" + friendNewsAccountId) || "[]");
      return mergeRelatedPlayerEvents((Array.isArray(rows) ? rows : []).filter(function (row) {
        return row && row.id && !isUndatedTournamentSnapshotEvent(row) &&
          (row.type === "birthday" || isRecentEvent(row.at));
      })).slice(0, MAX_FRIEND_EVENTS);
    } catch (error) {
      return [];
    }
  }

  function writeRenderedEventsCache(rows) {
    try {
      sessionStorage.setItem(RENDERED_EVENTS_CACHE_KEY + ":" + friendNewsAccountId, JSON.stringify(
        (Array.isArray(rows) ? rows : []).filter(function (row) { return row && row.id !== "empty"; }).slice(0, MAX_FRIEND_EVENTS)
      ));
    } catch (error) {}
  }

  function readClubEventsCache() {
    try {
      var stored = localStorage.getItem(CLUB_EVENTS_CACHE_KEY) || sessionStorage.getItem(CLUB_EVENTS_CACHE_KEY) || "[]";
      var rows = JSON.parse(stored);
      return arrangeClubWinEvents(dedupeClubBirthdays((Array.isArray(rows) ? rows : []).filter(function (row) {
        return row && row.id && row.id !== "club-empty" && row.id !== "club-loading" && isCurrentClubEvent(row);
      }))).slice(0, MAX_EVENTS);
    } catch (error) {
      return [];
    }
  }

  function writeClubEventsCache(rows) {
    try {
      localStorage.setItem(CLUB_EVENTS_CACHE_KEY, JSON.stringify(
        (Array.isArray(rows) ? rows : []).filter(function (row) {
          return row && row.id !== "club-empty" && row.id !== "club-loading";
        }).slice(0, MAX_EVENTS)
      ));
    } catch (error) {}
  }

  function readClubWallEventsCache() {
    try {
      var stored = JSON.parse(sessionStorage.getItem(CLUB_WALL_EVENTS_CACHE_KEY) || "null");
      if (!stored || !Array.isArray(stored.rows)) return [];
      clubWallUpdatedAt = Math.max(0, Number(stored.at) || 0);
      return stored.rows.filter(function (row) {
        return row && row.id && isRecentEvent(row.at);
      }).slice(0, MAX_EVENTS);
    } catch (error) {
      return [];
    }
  }

  function writeClubWallEventsCache(rows) {
    try {
      sessionStorage.setItem(CLUB_WALL_EVENTS_CACHE_KEY, JSON.stringify({
        at: Date.now(),
        rows: (Array.isArray(rows) ? rows : []).slice(0, MAX_EVENTS),
      }));
    } catch (error) {}
  }

  function playerNewsCacheKey(identity) {
    var player = identity && typeof identity === "object" ? identity : {};
    var id = String(player.userId || player.accountId || player.id || "").trim();
    var nick = String(player.pokerPlusNickname || player.ratingNick || player.nick || player.name || "").replace(/^@+/, "").trim();
    return (friendNewsAccountId || "anonymous") + ":" + (id || matchKey(nick));
  }

  function readPlayerNewsCache(identity) {
    var key = playerNewsCacheKey(identity);
    if (!key) return [];
    try {
      var stored = JSON.parse(sessionStorage.getItem(PLAYER_EVENTS_CACHE_PREFIX + key) || "null");
      if (!stored || !Array.isArray(stored.rows)) return [];
      return mergeRelatedPlayerEvents(stored.rows.filter(function (row) {
        return row && row.id && !isUndatedTournamentSnapshotEvent(row) &&
          (row.type === "birthday" || isRecentEvent(row.at));
      })).slice(0, MAX_EVENTS);
    } catch (error) {
      return [];
    }
  }

  function writePlayerNewsCache(identity, rows) {
    var key = playerNewsCacheKey(identity);
    if (!key) return;
    try {
      sessionStorage.setItem(PLAYER_EVENTS_CACHE_PREFIX + key, JSON.stringify({
        at: Date.now(),
        rows: (Array.isArray(rows) ? rows : []).slice(0, MAX_EVENTS),
      }));
    } catch (error) {}
  }

  function cachedFetchJson(url, cacheKey, ttlMs, requestOptions) {
    var now = Date.now();
    // Both achievement endpoints return the same public history to every account.
    var publicHistory = cacheKey === "sng-achievements-v2" || cacheKey === "choice-achievements-v1";
    var storageKey = REMOTE_CACHE_PREFIX + (publicHistory ? url : cacheKey);
    try {
      var stored = JSON.parse((publicHistory ? localStorage : sessionStorage).getItem(storageKey) || "null");
      if (stored && stored.at && now - Number(stored.at) < ttlMs && stored.data) {
        return Promise.resolve(stored.data);
      }
    } catch (error) {}
    if (remoteFetchInFlight[cacheKey]) return remoteFetchInFlight[cacheKey];
    var request = fetch(url, requestOptions || {}).then(function (response) {
      if (!response.ok) throw new Error("news_http_" + response.status);
      return response.json();
    }).then(function (data) {
      if (!data || data.ok === false) throw new Error("news_data_unavailable");
      try {
        (publicHistory ? localStorage : sessionStorage).setItem(storageKey, JSON.stringify({ at: Date.now(), data: data }));
      } catch (error) {}
      return data;
    });
    remoteFetchInFlight[cacheKey] = request.then(function (data) {
      delete remoteFetchInFlight[cacheKey];
      return data;
    }, function (error) {
      delete remoteFetchInFlight[cacheKey];
      throw error;
    });
    return remoteFetchInFlight[cacheKey];
  }

  function friendNewsRequest(body) {
    return fetch(apiBase() + "/api/friend-news", {
      method: "POST", cache: "no-store", headers: { "Content-Type": "application/json" },
      body: JSON.stringify(typeof pokerApiAuthJsonBody === "function" ? pokerApiAuthJsonBody(body) : body),
    }).then(function (response) {
      if (!response.ok) throw new Error("friend_news_http_" + response.status);
      return response.json();
    }).then(function (data) {
      if (!data || data.ok !== true) throw new Error("friend_news_invalid");
      return data;
    });
  }

  var FRIEND_READ_CACHE_PREFIX = "poker_friend_news_read_v1:";
  function saveFriendReadCache() {
    if (!friendNewsAccountId) return;
    try {
      localStorage.setItem(FRIEND_READ_CACHE_PREFIX + friendNewsAccountId, JSON.stringify({
        pending: Object.keys(friendReadPending),
        read: Object.keys(friendReadIds).slice(-5000),
      }));
    } catch (_) {}
  }

  function restoreFriendReadCache() {
    try {
      var cache = JSON.parse(localStorage.getItem(FRIEND_READ_CACHE_PREFIX + friendNewsAccountId) || "{}");
      ["read", "pending"].forEach(function (kind) {
        var target = kind === "read" ? friendReadIds : friendReadPending;
        (Array.isArray(cache[kind]) ? cache[kind] : []).forEach(function (id) {
          if (typeof id === "string" && id.length > 0 && id.length <= 1000) target[id] = true;
        });
      });
    } catch (_) {}
  }

  function loadFriendNewsEnvelope() {
    if (!hasNewsAuth()) return Promise.resolve({ friends: [], sharedEvents: [], readIds: [] });
    if (envelopePromise) return envelopePromise;
    if (envelopeValue && Date.now() - envelopeAt < 30000) return Promise.resolve(envelopeValue);
    var generation = friendAuthGeneration;
    var request = friendNewsRequest({ action: "feed", scopedReadStatus: true }).then(function (data) {
      if (generation !== friendAuthGeneration) throw new Error("friend_news_stale");
      if (friendNewsAccountId !== data.accountId) {
        friendReadIds = {};
        friendReadPending = {};
      }
      friendNewsAccountId = data.accountId;
      restoreFriendReadCache();
      friendTrackingSince = Number.isFinite(Date.parse(data.trackingSince)) ? Date.parse(data.trackingSince) : null;
      (data.readIds || []).forEach(function (id) { friendReadIds[id] = true; delete friendReadPending[id]; });
      saveFriendReadCache();
      if (Object.keys(friendReadPending).length) {
        clearTimeout(friendReadTimer);
        friendReadTimer = setTimeout(flushFriendNewsRead, 500);
      }
      sharedFriendEvents = data.sharedEvents || [];
      envelopeValue = data;
      envelopeAt = Date.now();
      updateFriendNewsBadges();
      return data;
    }).finally(function () { if (envelopePromise === request) envelopePromise = null; });
    envelopePromise = request;
    return request;
  }

  function isUnreadFriendEvent(row) {
    return friendTrackingSince !== null && row && row.id !== "empty" && isRecentEvent(row.at) &&
      Date.parse(row.at) > friendTrackingSince && !friendReadIds[row.id] && !friendReadPending[row.id];
  }

  window.pokerGetFriendNewsSummary = function () {
    return { accountId: friendNewsAccountId, ready: (friendNewsLoaded || badgeRows !== null) && friendTrackingSince !== null, unread: friendNewsAccountId ? (badgeRows || events).filter(function (row) {
      return isUnreadFriendEvent(row);
    }).length : 0 };
  };

  function updateFriendNewsBadges() {
    var countLabel = el("profileFriendNewsUnread");
    if (countLabel) {
      var summary = window.pokerGetFriendNewsSummary();
      countLabel.textContent = summary.accountId && summary.ready ? (summary.unread ? summary.unread + " непрочитанных" : "Вы всё прочитали") : "События ваших друзей";
    }
    if (typeof window.dispatchEvent === "function" && typeof CustomEvent === "function") window.dispatchEvent(new CustomEvent("poker-friend-news-updated"));
    var unread = !!friendNewsAccountId && (badgeRows || events).some(function (row) {
      return isUnreadFriendEvent(row);
    });
    // The friends module owns the combined Profile/Friends indicators.
    document.querySelectorAll('[data-view-target="profile"], #profileFriendsTabBtn, #profileFriendsBtn').forEach(function (button) {
      button.classList.remove("has-unread-friend-news");
      var oldDot = button.querySelector(".friend-news-unread-dot");
      if (oldDot) oldDot.remove();
    });
    document.querySelectorAll("#homeFriendNewsOpen").forEach(function (button) {
      button.classList.toggle("has-unread-friend-news", unread);
      var dot = button.querySelector(".friend-news-unread-dot");
      if (!dot) {
        dot = document.createElement("span");
        dot.className = "friend-news-unread-dot";
        dot.setAttribute("role", "img");
        dot.setAttribute("aria-label", "Есть непрочитанные новости друзей");
        button.appendChild(dot);
      }
      dot.hidden = !unread;
    });
  }

  function flushFriendNewsRead() {
    clearTimeout(friendReadTimer);
    var ids = Object.keys(friendReadPending).slice(0, 500);
    if (!ids.length || !friendNewsAccountId) return;
    var account = friendNewsAccountId;
    friendNewsRequest({ action: "read", ids: ids }).then(function () {
      if (account !== friendNewsAccountId) return;
      ids.forEach(function (id) { friendReadIds[id] = true; delete friendReadPending[id]; });
      saveFriendReadCache();
      envelopeAt = 0;
      updateFriendNewsBadges();
      if (Object.keys(friendReadPending).length) friendReadTimer = setTimeout(flushFriendNewsRead, 500);
    }).catch(function () {
      if (account !== friendNewsAccountId) return;
      // Keep visible cards read locally and retry instead of relighting the dot.
      friendReadTimer = setTimeout(flushFriendNewsRead, 10000);
    });
  }

  var engagementObserver = null;
  function observeNewsEngagement() {
    if(engagementObserver)engagementObserver.disconnect();
    var modal=el("homeFriendNewsModal"),list=el("homeFriendNewsList");
    if(!modal||modal.hidden||!list||typeof IntersectionObserver!=="function")return;
    var account=friendNewsAccountId,mode=newsModalMode;
    engagementObserver=new IntersectionObserver(function(entries){entries.forEach(function(entry){
      var node=entry.target;
      if(node._engagementTimer)clearTimeout(node._engagementTimer);
      if(!entry.isIntersecting||entry.intersectionRatio<0.6)return;
      node._engagementTimer=setTimeout(function(){
        if(document.hidden||modal.hidden||!node.isConnected||mode!==newsModalMode||account!==friendNewsAccountId)return;
        var card=node.closest('[data-home-news-event-id]');
        var id=card&&card.getAttribute('data-home-news-event-id')||node.getAttribute('data-home-news-read-id');
        if(id&&typeof window.pokerTrackEngagement==='function')window.pokerTrackEngagement(mode==='friends'?'friend_news_read':'news_read',{entity:id,source:mode,once:true});
      },800);
    });},{root:newsScrollContainer(),threshold:0.6});
    list.querySelectorAll('[data-home-news-read-id]').forEach(function(node){engagementObserver.observe(node);});
  }

  function observeFriendNewsRead() {
    if (friendReadObserver) friendReadObserver.disconnect();
    var modal = el("homeFriendNewsModal");
    var list = el("homeFriendNewsList");
    if (!modal || modal.hidden || !list || newsModalMode !== "friends" || !friendNewsAccountId) return;
    if (typeof IntersectionObserver !== "function") return;
    var account = friendNewsAccountId;
    friendReadObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var id = entry.target.getAttribute("data-home-news-read-id");
        if (!entry.isIntersecting || entry.intersectionRatio < 0.6 || !id || document.hidden || modal.hidden || newsModalMode !== "friends" || account !== friendNewsAccountId) return;
        if (friendReadIds[id] || friendReadPending[id]) return;
        friendReadPending[id] = true;
        saveFriendReadCache();
        updateFriendNewsBadges();
        clearTimeout(friendReadTimer);
        friendReadTimer = setTimeout(flushFriendNewsRead, 500);
      });
    }, { root: list, threshold: 0.6 });
    list.querySelectorAll("[data-home-news-read-id]").forEach(function (node) { friendReadObserver.observe(node); });
  }

  function el(id) {
    return document.getElementById(id);
  }

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function scopedNewsKey(key) {
    return [LEVELS_KEY, LEVEL_EVENTS_KEY, TOURNAMENT_SNAPSHOTS_KEY, RATING_RISE_EVENTS_KEY, GENERATED_EVENTS_KEY, FRIEND_IDS_KEY].indexOf(key) !== -1
      ? key + ":" + (friendNewsAccountId || "anonymous") : key;
  }

  function readJson(key, fallback) {
    key = scopedNewsKey(key);
    try {
      var value = JSON.parse(localStorage.getItem(key) || "");
      return value == null ? fallback : value;
    } catch (error) {
      return fallback;
    }
  }

  function writeJson(key, value) {
    key = scopedNewsKey(key);
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (error) {}
  }

  function authSuffix() {
    try {
      if (typeof pokerApiAuthQuery === "function") return pokerApiAuthQuery("?");
      if (typeof authQuerySafe === "function") return authQuerySafe();
      if (typeof getAuthQuery === "function") return getAuthQuery();
    } catch (error) {}
    return "";
  }

  function hasNewsAuth() {
    var params = new URLSearchParams(authSuffix().replace(/^[?&]/, ""));
    return ["initData", "pwaSession", "pwaVkSession"].some(function (key) { return !!params.get(key); });
  }

  function apiBase() {
    try {
      if (typeof getApiBase === "function") {
        var configured = String(getApiBase() || "").replace(/\/$/, "");
        if (configured) return configured;
      }
      return window.location && window.location.origin ? String(window.location.origin).replace(/\/$/, "") : "";
    } catch (error) {
      return window.location && window.location.origin ? String(window.location.origin).replace(/\/$/, "") : "";
    }
  }

  function openNewsPlayerProfile(id, name, avatar) {
    id = String(id || "").trim();
    if (!id) return false;
    var openOptions = { deferReveal: true };
    if (typeof window.pokerOpenChatUserModalSafe === "function") {
      window.pokerOpenChatUserModalSafe(id, name || "Игрок", avatar || "", openOptions);
      return true;
    }
    if (typeof window.openChatUserModalById === "function" && window.openChatUserModalById.__pokerFallback !== true) {
      window.openChatUserModalById(id, name || "Игрок", avatar || "", openOptions);
      return true;
    }
    if (typeof window.pokerEnsureScriptDomains === "function") {
      Promise.resolve(window.pokerEnsureScriptDomains(["public-player"])).then(function () {
        if (typeof window.openChatUserModalById === "function") {
          window.openChatUserModalById(id, name || "Игрок", avatar || "", openOptions);
        }
      }).catch(function () {});
      return true;
    }
    return false;
  }

  function handoffNewsModalToPlayer(id, name, avatar) {
    var settled = false;
    var timeoutId = 0;
    var list = el("homeFriendNewsList");
    newsProfileReturnState = {
      mode: newsModalMode,
      scrollTop: list ? newsScrollContainer().scrollTop : 0,
    };
    setNewsProfileLoading(true, name);

    function restoreNewsAfterProfile() {
      document.removeEventListener("poker:chat-user-modal-close", restoreNewsAfterProfile);
      var state = newsProfileReturnState;
      newsProfileReturnState = null;
      if (!state) return;
      newsModalMode = state.mode === "club" ? "club" : "friends";
      syncNewsModalHeading();
      var rows = activeModalEvents();
      renderModalList(rows);
      var modal = el("homeFriendNewsModal");
      if (modal) modal.hidden = false;
      document.body.classList.add("home-friend-news-modal-open");
      window.requestAnimationFrame(function () {
        var restoredList = el("homeFriendNewsList");
        if (restoredList) newsScrollContainer().scrollTop = Number(state.scrollTop) || 0;
      });
    }

    function cancelHandoff() {
      setNewsProfileLoading(false);
      newsProfileReturnState = null;
      document.removeEventListener("poker:chat-user-modal-close", restoreNewsAfterProfile);
    }

    function profileOpened() {
      if (settled) return;
      settled = true;
      window.clearTimeout(timeoutId);
      document.removeEventListener("poker:chat-user-modal-open", profileOpened);
      setNewsProfileLoading(false);
      closeModal();
    }
    document.addEventListener("poker:chat-user-modal-open", profileOpened);
    document.addEventListener("poker:chat-user-modal-close", restoreNewsAfterProfile);
    timeoutId = window.setTimeout(function () {
      if (settled) return;
      settled = true;
      document.removeEventListener("poker:chat-user-modal-open", profileOpened);
      cancelHandoff();
    }, 15000);
    if (!openNewsPlayerProfile(id, name, avatar)) {
      settled = true;
      window.clearTimeout(timeoutId);
      document.removeEventListener("poker:chat-user-modal-open", profileOpened);
      cancelHandoff();
    }
  }

  function setNewsProfileLoading(active, name) {
    var overlay = el("homeNewsProfileLoading");
    if (!overlay) return;
    var label = el("homeNewsProfileLoadingName");
    if (label) label.textContent = active && name ? String(name) : "";
    overlay.hidden = !active;
  }

  function ensureDom() {
    var friendsPanel = el("profileFriendsPanel");
    if (friendsPanel && !el("homeFriendNews")) {
      friendsPanel.insertAdjacentHTML("beforebegin",
        '<section class="profile-friend-news-card" id="homeFriendNews" data-profile-friends-panel>' +
          '<button type="button" id="homeFriendNewsOpen" aria-haspopup="dialog" aria-controls="homeFriendNewsModal">' +
            '<span class="profile-friend-news-card__copy"><strong>Новости друзей</strong><b id="profileFriendNewsUnread">События ваших друзей</b><small>Результаты и события друзей.</small></span>' +
            '<img ' + (friendsPanel.closest("#profileView")?.dataset.profileActiveTab === "friends" ? "src" : "data-friends-src") + '="./assets/summary-friends-news-monkeys-v1.webp" alt="" aria-hidden="true" loading="lazy">' +
          '</button></section>');
    }
    if (!el("homeFriendNewsModal")) {
      document.body.insertAdjacentHTML("beforeend",
        '<div class="home-friend-news-modal" id="homeFriendNewsModal" hidden>' +
          '<button type="button" class="home-friend-news-modal__backdrop" data-home-friend-news-close aria-label="Закрыть новости"></button>' +
          '<section class="home-friend-news-modal__panel" role="dialog" aria-modal="true" aria-labelledby="homeFriendNewsModalTitle">' +
            '<header class="home-friend-news-modal__header"><div><span id="homeFriendNewsModalEyebrow">Друзья и клуб</span>' +
              '<h2 id="homeFriendNewsModalTitle">Новости друзей</h2></div>' +
              '<div class="home-friend-news-modal__header-actions">' +
                '<button type="button" class="home-friend-news-modal__copy-link" id="homeClubNewsCopyLink" aria-label="Копировать ссылку на новости клуба" title="Копировать ссылку" hidden>' +
                  '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="11" height="11" rx="2"></rect><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"></path></svg>' +
                '</button>' +
                '<button type="button" class="home-friend-news-modal__close" data-home-friend-news-close aria-label="Закрыть">×</button>' +
              '</div>' +
            '</header><div class="home-friend-news-modal__list" id="homeFriendNewsList"></div>' +
            '<div class="home-news-profile-loading" id="homeNewsProfileLoading" hidden role="status" aria-live="polite">' +
              '<span class="home-news-profile-loading__spinner" aria-hidden="true"></span>' +
              '<strong>Загрузка профиля…</strong>' +
              '<span id="homeNewsProfileLoadingName"></span>' +
            '</div>' +
          "</section>" +
        "</div>");
    }
  }

  function friendId(row) {
    return String(row && (row.userId || row.accountId || row.dtId || row.chatUserId) || "").trim();
  }

  function friendName(row) {
    var name = String(row && (row.pokerPlusNickname || row.pokerPlusName || row.contactName || row.chatDisplayName || row.userName) || "Ваш друг")
      .replace(/^@+/, "")
      .trim();
    return matchKey(name) === "романдий" ? "ПокерМанки" : name;
  }

  function friendPokerIdentity(row) {
    var nick = String(row && row.pokerPlusNickname || "").replace(/^@+/, "").trim();
    var name = String(row && (row.pokerPlusName || row.contactName || row.chatDisplayName) || "").replace(/^@+/, "").trim();
    var p21Id = String(row && (row.p21Id || row.poker21Id || row.pokerPlusUserId) || "").trim();
    var parts = [];
    if (nick) parts.push(nick);
    if (name && matchKey(name) !== matchKey(nick)) parts.push(name);
    if (p21Id) parts.push("Poker21 ID " + p21Id);
    return parts.join(" · ") || friendName(row);
  }

  function friendAvatar(row) {
    var value = String(row && (
      row.avatarUrl ||
      row.avatar ||
      row.photoUrl ||
      row.pokerPlusAvatarUrl ||
      row.profileAvatarUrl
    ) || "").trim();
    var presets = {
      tiger: "./assets/avatar-tiger-display-v1.webp", raccoon: "./assets/avatar-raccoon-display-v1.webp", skull: "./assets/avatar-skull-display-v1.webp",
      phoenix: "./assets/avatar-phoenix-display-v1.webp", octopus: "./assets/avatar-octopus-display-v1.webp", cat: "./assets/avatar-cat-display-v1.webp",
      robot: "./assets/avatar-robot-display-v1.webp", bulldog: "./assets/avatar-bulldog-display-v1.webp", monkey: "./assets/daily-poker-monkey-display-v1.webp",
      fox: "./assets/avatar-fox-display-v1.webp", chip: "./assets/avatar-chip-display-v1.webp", koala: "./assets/avatar-koala-display-v1.webp",
      raven: "./assets/avatar-raven-display-v1.webp", crocodile: "./assets/avatar-crocodile-display-v1.webp", rabbit: "./assets/avatar-rabbit-display-v1.webp",
      chameleon: "./assets/avatar-chameleon-display-v1.webp", panda: "./assets/avatar-panda-display-v1.webp", wolf: "./assets/avatar-wolf-display-v1.webp",
      owl: "./assets/avatar-owl-display-v1.webp", bat: "./assets/avatar-bat-display-v1.webp", gorilla: "./assets/avatar-gorilla-display-v1.webp",
    };
    return value.indexOf("preset:") === 0 ? (presets[value.slice(7)] || "") : (window.pokerPublicImageSrc?.(value) || "");
  }

  function clubNewsFallbackAvatar(value) {
    var avatars = [
      "./assets/avatar-tiger-display-v1.webp", "./assets/avatar-raccoon-display-v1.webp", "./assets/avatar-phoenix-display-v1.webp",
      "./assets/avatar-octopus-display-v1.webp", "./assets/avatar-cat-display-v1.webp", "./assets/avatar-robot-display-v1.webp",
      "./assets/daily-poker-monkey-display-v1.webp", "./assets/avatar-fox-display-v1.webp", "./assets/avatar-koala-display-v1.webp",
      "./assets/avatar-raven-display-v1.webp", "./assets/avatar-panda-display-v1.webp", "./assets/avatar-wolf-display-v1.webp",
    ];
    var source = matchKey(value) || "player";
    var hash = 0;
    for (var i = 0; i < source.length; i += 1) hash = (hash * 31 + source.charCodeAt(i)) >>> 0;
    return avatars[hash % avatars.length];
  }

  var CLUB_NEWS_PERSONAL_ART_BY_NICK = {
    "redrocket🚀": "./assets/club-news-personal/redrocket-monkey-personal-v1.webp?v=1",
    "redrocket": "./assets/club-news-personal/redrocket-monkey-personal-v1.webp?v=1",
    "bublik-rnd": "./assets/club-news-personal/bublik-rnd-personal-v2.webp",
    "бублик": "./assets/club-news-personal/bublik-rnd-personal-v2.webp",
    "🦈shark-eyed🦈": "./assets/club-news-personal/shark-eyed-personal-v1.webp?v=1",
    "shark-eyed": "./assets/club-news-personal/shark-eyed-personal-v1.webp?v=1",
    "jeweler": "./assets/club-news-personal/jeweler-personal-v1.webp?v=1",
    "киса": "./assets/club-news-personal/zalupa-personal-light-v1.webp?v=1",
    "залупа": "./assets/club-news-personal/zalupa-personal-light-v1.webp?v=1",
    "gucci💱": "./assets/club-news-personal/gucci-finalist-cutout.webp?v=1",
    "smile😎😊😺": "./assets/club-news-personal/smile-news-cutout.webp?v=4",
    "proxor": "./assets/club-news-personal/proxor-personal-cutout.webp?v=3",
    "luck_is_suck": "./assets/club-news-personal/luck-is-suck-personal-cutout.webp?v=3",
    "luckissuck": "./assets/club-news-personal/luck-is-suck-personal-cutout.webp?v=3",
    "paparabotaet": "./assets/club-news-personal/paparabotaet-personal-cutout-v2.webp?v=2",
    "porquinho": "./assets/sng-finalist-porquinho.webp", "поркиньо": "./assets/sng-finalist-porquinho.webp", "поркиньё": "./assets/sng-finalist-porquinho.webp",
    "штукатур": "./assets/sng-finalist-shtukatur.webp", "shtukatur": "./assets/sng-finalist-shtukatur.webp",
    "hakas": "./assets/sng-finalist-hakas.webp", "хакас": "./assets/sng-finalist-hakas.webp",
    "aza": "./assets/sng-finalist-aza.webp", "aza32": "./assets/sng-finalist-aza.webp", "аза": "./assets/sng-finalist-aza.webp", "аза32": "./assets/sng-finalist-aza.webp",
    "waaar": "./assets/summer-rating-player-waaar.webp", "waaarr": "./assets/summer-rating-player-waaar.webp", "waaaar": "./assets/summer-rating-player-waaar.webp", "waaaarr": "./assets/summer-rating-player-waaar.webp", "покерманки": "./assets/summer-rating-player-pokermanki-v3.webp",
    "coo1er91": "./assets/summer-rating-player-cooler.webp", "necoo1er91": "./assets/summer-rating-player-cooler.webp", "em13!!": "./assets/summer-rating-player-emil.webp",
    "winifly": "./assets/summer-rating-player-winifly.webp", "missclick": "./assets/summer-rating-player-missclick.webp?v=2",
    "рыбнадзор": "./assets/summer-rating-player-rybnadzor.webp", "nikola233": "./assets/summer-rating-player-nikola233.webp",
    "milkyway77": "./assets/summer-rating-player-milkyway.webp", "пряник": "./assets/summer-rating-player-pryanik.webp",
    "бардюр": "./assets/club-news-personal/bardur-news-cutout-display-v1.webp?v=2",
    "pryanik2la": "./assets/summer-rating-player-pryanik.webp", "prushnik": "./assets/summer-rating-player-prushnik.webp",
    "evgen1722": "./assets/summer-rating-player-evgen1722.webp", "хер вам)))))": "./assets/summer-rating-player-khervam.webp", "kriak": "./assets/summer-rating-player-kriak.webp",
    "frankl": "./assets/summer-rating-player-morf-light-v1.webp", "andrushamorf": "./assets/summer-rating-player-morf-light-v1.webp", "4ezzi": "./assets/summer-rating-player-morf-light-v1.webp", "morf": "./assets/summer-rating-player-morf-light-v1.webp", "морф": "./assets/summer-rating-player-morf-light-v1.webp",
    "alenast": "./assets/summer-rating-league2-player-alena.webp", "shkarubo": "./assets/summer-rating-league2-player-shkarubo-light-v1-display-v1.webp",
    "sarmat1305": "./assets/summer-rating-league2-player-sarmat-light-v1.webp", "палач": "./assets/summer-rating-league2-player-palach.webp",
    "nakurikota": "./assets/summer-rating-league2-player-nakurikota.webp", "накурикота": "./assets/summer-rating-league2-player-nakurikota.webp",
    "wildboar": "./assets/summer-rating-league2-player-wildboar.webp", "бабник": "./assets/summer-rating-league2-player-babnik.webp",
    "виктор": "./assets/summer-rating-league2-player-viktor.webp", "мистерfox": "./assets/summer-rating-league2-player-mr-fox.webp",
    "babyshark": "./assets/summer-rating-league2-player-babyshark.webp", "аспирин": "./assets/summer-rating-league2-player-aspirin.webp",
    "ksuha": "./assets/summer-rating-league2-player-ksyukha.webp", "ksuha🐍": "./assets/summer-rating-league2-player-ksyukha.webp",
    "ksuha🐊": "./assets/summer-rating-league2-player-ksyukha.webp", "ksuha🦖": "./assets/summer-rating-league2-player-ksyukha.webp", "ksuha🐉": "./assets/summer-rating-league2-player-ksyukha.webp",
    "zagrebnagreb": "./assets/summer-rating-league2-player-zagrebnagreb-light-v1.webp", "zagrebrnagreb": "./assets/summer-rating-league2-player-zagrebnagreb-light-v1.webp"
  };

  var CLUB_NEWS_CARD_ART_BY_NICK = {
    "smile😎😊😺": "smile",
    "porquinho": "porquinho", "поркиньо": "porquinho", "поркиньё": "porquinho",
    "штукатур": "shtukatur", "shtukatur": "shtukatur",
    "hakas": "hakas", "хакас": "hakas",
    "aza": "aza", "aza32": "aza", "аза": "aza", "аза32": "aza",
    "waaar": "waaar", "waaarr": "waaar", "покерманки": "pokermanki", "pokermanki": "pokermanki",
    "coo1er91": "cooler", "necoo1er91": "cooler", "em13!!": "emil",
    "winifly": "winifly", "missclick": "missclick",
    "рыбнадзор": "rybnadzor", "nikola233": "nikola233",
    "milkyway77": "milkyway", "пряник": "pryanik", "pryanik2la": "pryanik",
    "бардюр": "bardur",
    "prushnik": "prushnik", "evgen1722": "evgen1722", "хер вам)))))": "khervam",
    "frankl": "morf", "andrushamorf": "morf", "4ezzi": "morf", "morf": "morf", "морф": "morf",
    "alenast": "alena", "shkarubo": "shkarubo", "sarmat1305": "sarmat", "палач": "palach",
    "nakurikota": "nakurikota", "накурикота": "nakurikota", "wildboar": "wildboar",
    "бабник": "babnik", "виктор": "viktor", "мистерfox": "mrfox",
    "babyshark": "babyshark", "аспирин": "aspirin",
    "ksuha": "ksyukha", "ksuha🐍": "ksyukha", "ksuha🐊": "ksyukha",
    "ksuha🦖": "ksyukha", "ksuha🐉": "ksyukha",
    "zagrebnagreb": "zagrebnagreb", "zagrebrnagreb": "zagrebnagreb"
  };

  function clubNewsPersonalArt(nick) {
    if (matchKey(nick) === "рыбнадзор") return "./assets/club-news-personal/rybnadzor-big-fish-transparent-v2-display-v1.webp";
    if (["fishkopcheny", "фишкопченый", "фишкапченый"].indexOf(matchKey(nick)) !== -1) return "./assets/club-news-personal/fishkopcheny-coach-cutout-v2.svg";
    if (typeof window.pokerGetSummerRatingPlayerArt === "function") {
      var sharedArt = window.pokerGetSummerRatingPlayerArt(nick);
      if (sharedArt && sharedArt.src) return String(sharedArt.src);
    }
    return CLUB_NEWS_PERSONAL_ART_BY_NICK[nicknameMatchKeys(nick)[0]] || "";
  }

  function clubNewsCardArt(nick, occurrence) {
    if (matchKey(nick) === "рыбнадзор") return "./assets/club-news-personal/rybnadzor-big-fish-transparent-v2-display-v1.webp";
    if (["fishkopcheny", "фишкопченый", "фишкапченый"].indexOf(matchKey(nick)) !== -1) return "./assets/club-news-personal/fishkopcheny-coach-cutout-v2.svg";
    var slug = CLUB_NEWS_CARD_ART_BY_NICK[nicknameMatchKeys(nick)[0]] || "";
    var variantIndex = Math.max(0, Number(occurrence) || 0);
    if (slug === "emil") {
      return [
        "./assets/club-news-personal/emil-news-cutout-v2.webp?v=3",
        "./assets/club-news-personal/emil-news-cutout-v3.webp?v=3",
      ][variantIndex % 2];
    }
    if (slug === "pokermanki") {
      return [
        "./assets/club-news-personal/pokermanki-news-cutout-v2.webp?v=3",
        "./assets/club-news-personal/pokermanki-news-cutout-v4.webp?v=3",
      ][variantIndex % 2];
    }
    if (slug === "cooler") {
      return "./assets/club-news-personal/cooler-news-cutout.webp?v=4";
    }
    if (slug === "waaar") {
      return [
        "./assets/club-news-personal/waaar-news-cutout.webp?v=3",
        "./assets/club-news-personal/waaar-news-cutout-v3.webp?v=3",
      ][variantIndex % 2];
    }
    if (slug === "smile") return "./assets/club-news-personal/smile-news-cutout.webp?v=4";
    if (slug === "bardur") return "./assets/club-news-personal/bardur-news-cutout-display-v1.webp?v=4";
    if (slug === "babnik") return "./assets/club-news-personal/babnik-car-transparent-v3.webp?v=1";
    if (slug) return "./assets/club-news-personal/" + slug + "-news-cutout.webp?v=3";
    return clubNewsPersonalArt(nick);
  }

  function playerNewsColor(value) {
    var source = matchKey(value) || "player";
    var hash = 0;
    for (var i = 0; i < source.length; i += 1) hash = (hash * 31 + source.charCodeAt(i)) >>> 0;
    return PLAYER_NEWS_COLORS[hash % PLAYER_NEWS_COLORS.length];
  }

  window.pokerGetClubNewsPersonalArt = function (nick) {
    return clubNewsPersonalArt(nick);
  };
  window.pokerGetClubNewsPlayerColor = function (nick) {
    return playerNewsColor(nick);
  };

  function attachFriendAvatars(rows, friends) {
    var candidates = (friends || []).map(function (friend) {
      return {
        id: friendId(friend),
        nick: friendName(friend),
        nickKey: matchKey(friend && friend.pokerPlusNickname) || matchKey(friendName(friend)),
        avatar: friendAvatar(friend),
      };
    });
    return (rows || []).map(function (row) {
      if (!row || row.playerAccent) return row;
      var text = String(row.text || "");
      var actorNickKey = matchKey(row.actorNick);
      var actor = actorNickKey && candidates.find(function (candidate) {
        return candidate.nickKey && actorNickKey === candidate.nickKey;
      });
      if (!actor) {
        actor = candidates.find(function (candidate) {
          return candidate.id && String(row.actorId || "") === candidate.id;
        });
      }
      if (!actor) {
        actor = candidates.find(function (candidate) {
          return candidate.nick && text.indexOf(candidate.nick) !== -1;
        });
      }
      if (!actor) return row;
      var color = playerNewsColor(actor.nickKey || actor.nick || actor.id);
      return Object.assign({}, row, {
        actorAvatar: actor.avatar || row.actorAvatar || "",
        actorId: actorNickKey && actor.nickKey === actorNickKey ? (actor.id || row.actorId) : (row.actorId || actor.id),
        actorNick: row.actorNick || actor.nick,
        playerAccent: color.accent,
        playerRgb: color.rgb,
      });
    });
  }

  function enrichFriendsWithPoker21(friends, publicRows) {
    var byAccount = {};
    (Array.isArray(publicRows) ? publicRows : []).forEach(function (row) {
      [row && row.accountId, row && row.userId, row && row.dtId].forEach(function (id) {
        id = String(id || "").trim();
        if (id && !byAccount[id]) byAccount[id] = row;
      });
    });
    return (friends || []).map(function (friend) {
      var linked = byAccount[friendId(friend)];
      if (!linked) return friend;
      return Object.assign({}, friend, {
        p21Id: linked.p21Id || linked.poker21Id || linked.pokerPlusUserId || friend.p21Id || "",
        pokerPlusNickname: linked.pokerPlusNickname || linked.ratingNick || linked.ratingNickname ||
          linked.nickname || linked.nick || friend.pokerPlusNickname || "",
        pokerPlusName: linked.name || linked.pokerPlusName || "",
        statusLevel: linked.statusLevel || linked.level || friend.statusLevel || friend.level || 0,
      });
    });
  }

  function matchKey(value) {
    var normalized = String(value == null ? "" : value).replace(/^@+/, "").trim().toLowerCase();
    try { normalized = normalized.normalize("NFKC"); } catch (error) {}
    return normalized.replace(/[\uFE0E\uFE0F]/g, "").replace(/\s+/g, "");
  }

  function nicknameMatchKeys(value) {
    var exact = matchKey(value);
    if (!exact) return [];
    var aliases = ["waaar", "waaarr", "waaarrr", "waaaar", "waaaarr", "waaaaar", "ваар"];
    if (aliases.includes(exact)) return aliases;
    var relaxed = exact.replace(/[!！?？.,:;"'`~()\[\]{}<>«»]+$/g, "");
    var keys = relaxed && relaxed !== exact && relaxed.length >= 3 ? [exact, relaxed] : [exact];
    if (exact === "романдий" && keys.indexOf("покерманки") === -1) keys.push("покерманки");
    if (exact === "покерманки" && keys.indexOf("романдий") === -1) keys.push("романдий");
    return keys;
  }

  function clubProfileForNick(value) {
    var keys = nicknameMatchKeys(value);
    for (var i = 0; i < keys.length; i += 1) {
      if (clubProfileByNick[keys[i]]) return clubProfileByNick[keys[i]];
    }
    return null;
  }

  function resolveClubProfileForNick(value) {
    var nick = String(value || "").replace(/^@+/, "").trim();
    var key = matchKey(nick);
    var known = clubProfileForNick(nick);
    if (known && known.id) return Promise.resolve(known);
    if (!nick || !key) return Promise.resolve(null);
    if (clubProfileLookupPromises[key]) return clubProfileLookupPromises[key];
    var base = apiBase();
    if (!base) return Promise.resolve(null);
    var suffix = authSuffix();
    var url = base + "/api/users" + suffix + (suffix ? "&" : "?") + "ratingNick=" + encodeURIComponent(nick);
    var lookupFetch = typeof pokerFetchWithTimeout === "function"
      ? pokerFetchWithTimeout(url, { cache: "no-store" }, 5000)
      : fetch(url, { cache: "no-store" });
    clubProfileLookupPromises[key] = lookupFetch.then(function (response) {
      if (!response.ok) return null;
      return response.json();
    }).then(function (data) {
      var id = String(data && (data.userId || data.chatUserId) || "").trim();
      if (!id) return null;
      var profile = { id: id, avatar: "" };
      nicknameMatchKeys(nick).forEach(function (alias) {
        if (alias) clubProfileByNick[alias] = profile;
      });
      return profile;
    }).catch(function () {
      return null;
    }).then(function (profile) {
      delete clubProfileLookupPromises[key];
      return profile;
    });
    return clubProfileLookupPromises[key];
  }

  function friendRatingNickCandidates(friend) {
    var seen = {};
    return [
      friend && friend.pokerPlusNickname,
      friend && friend.ratingNick,
      friend && friend.ratingNickname,
      friend && friend.nickname,
      friend && friend.nick,
      friend && friend.pokerPlusName,
      friend && friend.contactName,
      friend && friend.chatDisplayName,
      friend && friend.userName,
    ].map(function (value) {
      return String(value || "").replace(/^@+/, "").trim();
    }).filter(function (value) {
      var key = matchKey(value);
      if (!key || seen[key]) return false;
      seen[key] = true;
      return true;
    });
  }

  function friendSnapshot(friend, snapshots) {
    var candidates = friendRatingNickCandidates(friend);
    for (var i = 0; i < candidates.length; i += 1) {
      var snapshot = snapshots && snapshots[matchKey(candidates[i])];
      if (snapshot) return snapshot;
    }
    return null;
  }

  function clubRatingSnapshotForNick(value) {
    var keys = nicknameMatchKeys(value);
    for (var i = 0; i < keys.length; i += 1) {
      if (clubRatingSnapshotsByNick[keys[i]]) return clubRatingSnapshotsByNick[keys[i]];
    }
    return null;
  }

  function eventTime(value) {
    var time = new Date(value || 0).getTime();
    return Number.isFinite(time) ? time : 0;
  }

  function formatRub(value) {
    return Math.max(0, Math.round(Number(value) || 0)).toLocaleString("ru-RU") + " ₽";
  }

  function eventTextHtml(value) {
    var text = String(value == null ? "" : value);
    var pattern = /\d(?:[\d\s\u00a0\u202f]*\d)?(?:[.,]\d{1,2})?\s*₽/g;
    var html = "";
    var cursor = 0;
    var match;
    while ((match = pattern.exec(text))) {
      var beforeAmount = text.slice(cursor, match.index);
      var hasSign = /[+−-]\s*$/.test(beforeAmount);
      html += esc(beforeAmount);
      html += '<span class="home-friend-news__amount">' + (hasSign ? "" : "+") + esc(match[0]) + "</span>";
      cursor = match.index + match[0].length;
    }
    return html + esc(text.slice(cursor));
  }

  function isRecentEvent(value) {
    var time = eventTime(value);
    return !!time && time <= Date.now() + 86400000 && Date.now() - time <= RECENT_EVENT_MS;
  }

  function isPreviousCalendarDay(value) {
    var date = new Date(value || 0);
    if (!Number.isFinite(date.getTime())) return false;
    var now = new Date();
    var previous = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
    return eventDayKey(date) === eventDayKey(previous);
  }

  function clubTournamentDayKey() {
    var data = window.POKER_CLUB_NEWS_DATA || {};
    var match = String(data.latestDate || "").match(/^(\d{2})\.(\d{2})\.(\d{4})$/);
    return match ? match[3] + "-" + match[2] + "-" + match[1] : "";
  }

  function clubTodayDayKey() {
    return eventDayKey(new Date());
  }

  function clubAvailableWinDayKeys(rows) {
    var today = clubTodayDayKey();
    var dates = (Array.isArray(rows) ? rows : []).filter(function (row) {
      return row && row.at && row.type !== "birthday" && row._eventKind !== "club-choice";
    }).map(function (row) { return eventDayKey(row.at); });
    return [...new Set(dates.filter(function (key) { return key <= today; }))].sort().reverse();
  }

  var archivedWinDays = new Map();
  var winDayRequest = 0;
  var pendingWinDays = new Map();
  function loadWinDay(key) {
    var url = "./club-win-days/" + key + ".json?v=" + encodeURIComponent(window.POKER_CLUB_NEWS_DATA.archiveVersion);
    if (pendingWinDays.has(url)) return pendingWinDays.get(url);
    var request = (typeof pokerFetchWithTimeout === "function" ? pokerFetchWithTimeout(url, {}, 8000) : fetch(url))
      .then(function (response) {
        if (!response.ok) throw Error();
        return response.json();
      }).then(function (rows) {
        if (!Array.isArray(rows) || !rows.length) throw Error();
        return rows.map(function (row) {
          return {...row,date:key+"T12:00:00",dateLabel:key.split("-").reverse().join(".")};
        });
      }).finally(function () { pendingWinDays.delete(url); });
    pendingWinDays.set(url, request);
    return request;
  }
  function winCalendar() {
    var days = window.POKER_CLUB_NEWS_DATA?.winDays || [];
    var today = clubTodayDayKey();
    return [...new Set(clubAvailableWinDayKeys(clubEvents).concat(days.filter(function (d) {
      return d <= today;
    })))].sort().reverse();
  }

  async function showWinDay(key, button) {
    var request = ++winDayRequest;
    var modalSequence = newsModalOpenSequence;
    if (key !== "latest" && key !== "heroes" && !archivedWinDays.has(key) &&
        !clubAvailableWinDayKeys(clubEvents).includes(key)) {
      if (!winCalendar().includes(key)) return;
      var label = button.textContent;
      button.textContent = "…";
      button.disabled = true;
      try {
        var version = window.POKER_CLUB_NEWS_DATA.archiveVersion;
        var rows = await loadWinDay(key);
        if (version !== window.POKER_CLUB_NEWS_DATA.archiveVersion) return;
        archivedWinDays.set(key, rows);
      } catch {
        var retry = button.parentElement?.querySelector("button:nth-child(2)");
        if (retry && request === winDayRequest) {
          retry.textContent = "Повторить";
          retry.dataset.clubWinsDay = key;
          retry.setAttribute("aria-label", "Повторить загрузку дня");
        }
        return;
      } finally {
        button.textContent = label;
        button.disabled = false;
      }
    }
    if (request !== winDayRequest || modalSequence !== newsModalOpenSequence || clubNewsTab !== "wins") return;
    clubWinsDayTab = key;
    var dayRows = clubWinsEventsForTab(clubEvents);
    renderModalList(dayRows);
    loadActiveModalFeedback(dayRows);
  }

  function clubWinsEventsForTab(rows) {
    var source = Array.isArray(rows) ? rows : [];
    if (clubWinsDayTab === "heroes") return clubCurrentMonthHeroEvents(source);
    var keys = clubAvailableWinDayKeys(source);
    var selectedKey = clubWinsDayTab === "latest" ? keys[0] : clubWinsDayTab;
    if (!keys.includes(selectedKey) && archivedWinDays.has(selectedKey)) {
      return buildClubEventsFromRows([], [], null, [], archivedWinDays.get(selectedKey));
    }
    var selectedRows = source.filter(function (row) {
      if (String(row && row._eventKind || "") === "club-choice" && !isUnpinnedAugustClubChoice(row)) return clubWinsDayTab === "latest";
      return !!selectedKey && eventDayKey(row && row.at) === selectedKey;
    });
    if (clubWinsDayTab !== "latest") return selectedRows;
    var todayKey = clubTodayDayKey();
    var todayBirthdays = source.filter(function (row) {
      return row && row.type === "birthday" && eventDayKey(row.at) === todayKey;
    });
    return todayBirthdays.concat(selectedRows.filter(function (row) {
      return todayBirthdays.indexOf(row) === -1;
    }));
  }

  function clubCurrentHeroMonth() {
    var now = new Date();
    return { month: now.getMonth() + 1, year: now.getFullYear() };
  }

  function clubHeroMonthLabel() {
    var months = ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"];
    return months[clubCurrentHeroMonth().month - 1] || "месяца";
  }

  function clubHeroMonthPrepositionLabel() {
    var months = ["январе", "феврале", "марте", "апреле", "мае", "июне", "июле", "августе", "сентябре", "октябре", "ноябре", "декабре"];
    return months[clubCurrentHeroMonth().month - 1] || "этом месяце";
  }

  function clubCurrentMonthHeroStandings() {
    var data = window.POKER_CLUB_NEWS_DATA || {};
    var heroes = data.dayHeroes && typeof data.dayHeroes === "object" ? data.dayHeroes : {};
    var month = clubCurrentHeroMonth();
    var leaders = {};
    Object.keys(heroes).forEach(function (label) {
      var match = String(label).match(/^(\d{2})\.(\d{2})\.(\d{4})$/);
      var hero = heroes[label];
      if (!match || Number(match[2]) !== month.month || Number(match[3]) !== month.year || !hero) return;
      var nick = String(hero.nick || "").trim();
      var key = matchKey(nick);
      // Poker21 reports the same player with a varying number of "a"/"r" letters.
      // Count all Waaar/Waaarr variants as one hero and show the club display name.
      if (/^wa+r+$/i.test(key)) {
        key = "ваар";
        nick = "Ваар";
      }
      if (!key) return;
      if (!leaders[key]) leaders[key] = { nick: nick, wins: 0, reward: 0 };
      leaders[key].wins += 1;
      leaders[key].reward += Math.max(0, Number(hero.reward) || 0);
    });
    return Object.keys(leaders).map(function (key) { return leaders[key]; }).sort(function (left, right) {
      return right.wins - left.wins || right.reward - left.reward || left.nick.localeCompare(right.nick, "ru");
    });
  }

  function clubHeroStandingHtml(standing, compact) {
    if (!standing) return "";
    var winsWord = standing.wins === 1 ? "раз" : standing.wins >= 2 && standing.wins <= 4 ? "раза" : "раз";
    var reward = Number(standing.reward).toLocaleString("ru-RU", { maximumFractionDigits: 2 }) + " ₽";
    return '<em>' + esc(standing.nick) + '</em><span>' + standing.wins + ' ' + winsWord + (compact ? '<br>' : ' · ') + esc(reward) + '</span>';
  }

  function clubCurrentMonthHeroEvents(rows) {
    var data = window.POKER_CLUB_NEWS_DATA || {};
    var heroes = data.dayHeroes && typeof data.dayHeroes === "object" ? data.dayHeroes : {};
    var month = clubCurrentHeroMonth();
    var source = Array.isArray(rows) ? rows : [];
    return Object.keys(heroes).map(function (label) {
      var match = String(label).match(/^(\d{2})\.(\d{2})\.(\d{4})$/);
      var hero = heroes[label];
      if (!match || Number(match[2]) !== month.month || Number(match[3]) !== month.year || !hero) return null;
      var dayKey = match[3] + "-" + match[2] + "-" + match[1];
      var reward = Math.max(0, Number(hero.reward) || 0);
      var nick = String(hero.nick || "").trim();
      var existing = source.find(function (row) {
        return eventDayKey(row && row.at) === dayKey && matchKey(row && row.actorNick) === matchKey(nick) &&
          Math.abs((Number(row && row.prizeAmount) || 0) - reward) < 0.01;
      });
      if (existing) return existing;
      var tournament = String(hero.tournament || "").trim();
      var color = playerNewsColor(nick);
      return {
        id: "day-hero:" + dayKey + ":" + matchKey(nick) + ":" + reward,
        type: "achievement",
        icon: "◆",
        text: nick + " — Герой дня, выигрыш " + formatRub(reward),
        newsTitle: nick,
        newsLines: [
          "Герой дня · выигрыш +" + formatRub(reward),
          tournament ? "Турнир " + tournament : "Самый крупный занос дня",
        ],
        prizeAmount: reward,
        tournamentName: tournament,
        at: dayKey + "T12:00:00+07:00",
        target: "winter-rating",
        actorId: "",
        actorNick: nick,
        actorAvatar: clubNewsFallbackAvatar(nick),
        playerAccent: color.accent,
        playerRgb: color.rgb,
        _eventKind: "tournament",
      };
    }).filter(Boolean).sort(compareClubEvents);
  }

  function clubStaticWinDayKeys() {
    var data = window.POKER_CLUB_NEWS_DATA || {};
    return clubAvailableWinDayKeys((Array.isArray(data.rows) ? data.rows : []).map(function (row) {
      return { at: row && row.date };
    }));
  }

  function clubWinsDayTabsHtml(summary) {
    if (newsModalMode !== "club" || clubNewsTab !== "wins") return "";
    var keys = winCalendar();
    var index = Math.max(0, keys.indexOf(clubWinsDayTab));
    var date = keys[index];
    var label = date ? eventDateLabel(date + "T12:00:00", false) : "Нет результатов";
    return '<div class="home-friend-news-modal__day-tabs awards-nav">' +
      '<div><button type="button" aria-label="Предыдущий день" data-club-wins-day="' + (keys[index+1] || "") + '"' + (!keys[index+1] ? ' disabled' : '') + '>‹</button>' +
      '<button type="button" aria-label="Последний день" data-club-wins-day="latest">' + esc(label) + '</button>' +
      '<button type="button" aria-label="Следующий день" data-club-wins-day="' + (index > 1 ? keys[index-1] : 'latest') + '"' + (!index ? ' disabled' : '') + '>›</button></div>' +
      (summary ? '<span>' + summary + '</span>' : '') + '</div>';
  }

  function clubCashCardsHtml(value) {
    var raw = String(value || ''), out = '', last = 0, match;
    var pattern = /(10|[2-9JQKA])([♠♥♦♣])/g;
    while ((match = pattern.exec(raw))) {
      out += esc(raw.slice(last, match.index));
      out += '<span class="playing-card suit-' + ({'♠':'s','♥':'h','♦':'d','♣':'c'}[match[2]]) + '">' + esc(match[0]) + '</span>';
      last = pattern.lastIndex;
    }
    return out + esc(raw.slice(last));
  }

  function clubCashReplayHtml(text) {
    var raises = 0;
    return '<div class="home-friend-news-modal__cash-replay">' + String(text || '').split(/\r?\n/).map(function (line) {
      if (!line || line === 'Два туза · Моя игра') return '';
      if (/^Раздача #/.test(line)) return '<div class="cash-replay-id">' + esc(line) + '</div>';
      if (/^Мои карты:|^Позиция:/.test(line)) return '<div class="cash-replay-meta">' + clubCashCardsHtml(line) + '</div>';
      var street = /^(Префлоп|Флоп|Тёрн|Ривер)(?::|\s*·|$)/.exec(line);
      if (street) {
        raises = 0;
        return '<div class="cash-replay-street cash-replay-street--' + ({'Префлоп':'preflop','Флоп':'flop','Тёрн':'turn','Ривер':'river'}[street[1]]) + '">' + clubCashCardsHtml(line) + '</div>';
      }
      if (/^Вскрытие:/.test(line)) return '<div class="cash-replay-showdown">' + clubCashCardsHtml(line) + '</div>';
      if (/^Итоговый банк:|^Результат:/.test(line)) return '<div class="cash-replay-result">' + clubCashCardsHtml(line) + '</div>';
      var action = /\s—\s(Колл|Рейз|Ставка|Олл-ин|Фолд|Чек)/.exec(line);
      if (action) {
        var kind = ({'Колл':'call','Ставка':'bet','Олл-ин':'allin','Фолд':'fold','Чек':'check'})[action[1]] || (raises++ ? 'reraise' : 'raise');
        return '<div class="cash-replay-action cash-replay-action--' + kind + '">' + clubCashCardsHtml(line.replace(/(^|\s)Вы(?=\s—)/, '$1Хиро')) + '</div>';
      }
      return '<div class="cash-replay-action">' + clubCashCardsHtml(line) + '</div>';
    }).join('') + '</div>';
  }

  function loadClubCashReplay(details) {
    if (details.dataset.loaded || details.dataset.loading || !details.open) return;
    var body = details.querySelector('[data-club-cash-replay-body]');
    if (!body) return;
    details.dataset.loading = '1';body.textContent = 'Загружаем раздачу…';
    pokerSocialRequest('club-cash-replay', {playerId:details.dataset.cashPlayer,handId:details.dataset.cashHand})
      .then(function (data) {
        if (!details.isConnected) return;
        details.dataset.loaded = '1';
        body.innerHTML = '<div class="cash-replay-units" role="group" aria-label="Единицы раздачи"><button type="button" data-cash-unit="rub" aria-pressed="true">₽</button><button type="button" data-cash-unit="bb" aria-pressed="false">BB</button></div>' +
          '<div data-cash-panel="rub">' + clubCashReplayHtml(data.text) + '</div><div data-cash-panel="bb" hidden>' + clubCashReplayHtml(data.textBb) + '</div>';
        body.querySelectorAll('[data-cash-unit]').forEach(function (button) {button.addEventListener('click',function () {
          var unit = button.dataset.cashUnit;
          body.querySelectorAll('[data-cash-unit]').forEach(function (choice) {choice.setAttribute('aria-pressed', String(choice.dataset.cashUnit === unit));});
          body.querySelectorAll('[data-cash-panel]').forEach(function (panel) {panel.hidden = panel.dataset.cashPanel !== unit;});
        });});
      }).catch(function () {if (details.isConnected) body.textContent = 'Не удалось загрузить раздачу. Закройте и откройте её ещё раз.';})
      .finally(function () {delete details.dataset.loading;});
  }

  function clubCashHighlightsHtml() {
    if (clubCashError) return '<div class="home-friend-news-modal__empty"><strong>Не удалось загрузить кеш-раздачи</strong><button type="button" data-club-cash-retry>Повторить</button></div>';
    if (!clubCashHighlights) return '<div class="home-friend-news-modal__loading" role="status">Загружаем кеш-раздачи…</div>';
    var data = clubCashHighlights;
    var format = function (value) { return new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 1 }).format(value); };
    var limitNumber = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 2 });
    var categories = [
      ['potBb', 'Крупнейший банк · BB', function (row) { return format(row.potMinor / row.bigBlindMinor) + ' BB'; }],
      ['potRub', 'Крупнейший банк · ₽', function (row) { return format(row.potMinor / 100) + ' ₽'; }],
      ['lossBb', 'Крупнейший проигрыш', function (row) { return '−' + format(-row.resultMinor / row.bigBlindMinor) + ' BB'; }],
      ['evBelow', 'Максимальный недобор EV', function (row) { return '−' + format((row.evResultMinor - row.resultMinor) / row.bigBlindMinor) + ' BB'; }],
      ['highCard', 'Вскрытие по Хай', function (row) { return esc(row.highCardRank) + '-хай · ' + format(row.potMinor / row.bigBlindMinor) + ' BB'; }],
    ];
    function groupHtml(groups, monthly) {
      return categories.map(function (category, index) {
        var rows = groups && groups[category[0]] || [];
        var value = rows.length ? category[2](rows[0]) : '—';
        var monthlySummary = '<span class="cash-monthly-title">' + (index < 2 ? 'Крупнейший банк' : category[1]) + '</span>' +
          (index === 4 ? '<span class="cash-monthly-context">После ставки</span>' : '') +
          '<b class="cash-monthly-value">' + value + '</b>' +
          '<small class="cash-monthly-description"><strong>' + (rows.length && rows[0].player ? esc(rows[0].player) : 'Нет данных') + '</strong></small>' +
          '<span class="cash-monthly-chevron" aria-hidden="true">›</span>';
        return '<details data-cash-category="' + category[0] + '" class="home-friend-news-modal__cash-group' + (monthly ? ' home-friend-news-modal__cash-group--monthly' + (index < 2 ? ' home-friend-news-modal__cash-group--featured' : '') + (index === 2 ? ' home-friend-news-modal__cash-group--loss' : '') : '') + '"><summary>' +
          (monthly ? monthlySummary : '<span>' + category[1] + '</span><b>' + value + '</b>') + '</summary>' +
          (rows.length ? rows.map(function (row) {
            var blind = Number(row.bigBlindMinor) / 100;
            var limit = blind > 0 ? ' · ' + limitNumber.format(blind / 2) + '/' + limitNumber.format(blind) + ' ₽' : '';
            return '<details class="home-friend-news-modal__cash-hand" data-cash-player="' + esc(row.playerId) + '" data-cash-hand="' + esc(row.handId) + '"><summary><span class="cash-hand-summary"><strong>' + esc(row.player) + '</strong>' +
              '<small>' + esc(new Date(row.playedAt).toLocaleDateString('ru-RU')) + ' · ' + esc(row.game) + limit + '</small></span><b>' + category[2](row) + '</b></summary>' +
              '<div class="cash-hand-details"><small>Банк ' + format(row.potMinor / 100) + ' ₽ · результат ' + (row.resultMinor > 0 ? '+' : '') + format(row.resultMinor / 100) + ' ₽' +
              (row.evResultMinor == null ? '' : ' · EV ' + format(row.evResultMinor / 100) + ' ₽') + '</small><div>Повтор раздачи временно недоступен</div></div></details>';
          }).join('') : '<p>Подходящих раздач пока нет.</p>') + '</details>';
      }).join('');
    }
    var currentMonth = (data.months || [])[0];
    var monthLabel = currentMonth ? new Date(currentMonth.month + '-01T12:00:00').toLocaleDateString('ru-RU', { month: 'long', year: 'numeric' }) : '';
    var cashDays = data.days || [];
    var yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    var previousDayKey = eventDayKey(yesterday);
    var previousDay = cashDays.find(function (day) { return day.date === previousDayKey; });
    var previousDayLabel = previousDay ? new Date(previousDay.date + 'T12:00:00').toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
    return '<div class="home-friend-news-modal__cash">' +
      '<section class="home-friend-news-modal__cash-month"><div class="cash-month-heading"><strong class="cash-month-brand"><i>♠</i> POKER<span>21</span> · ДВА ТУЗА</strong><span><h3>Топы месяца</h3><small>' + esc(monthLabel) + '</small></span></div>' +
        (currentMonth ? '<div class="home-friend-news-modal__cash-month-groups">' + groupHtml(currentMonth.groups, true) + '</div>' : '<p>Пока нет кеш-раздач.</p>') + '</section>' +
      '<h3 class="home-friend-news-modal__cash-days-title">' + (previousDay ? 'Предыдущий день · ' + esc(previousDayLabel) : 'Предыдущий день') + '</h3>' +
      (previousDay ? groupHtml(previousDay.groups) : '<p>За предыдущий день кеш-раздач нет.</p>') + '</div>';
  }

  function loadClubCashHighlights() {
    if (clubCashLoading) return;
    clubCashLoading = true; clubCashError = false;
    fetch('./club-cash-highlights.json?v=merged-imports-2').then(function (response) { if (!response.ok) throw new Error('cash'); return response.json(); })
      .then(function (data) { if (!data || !Array.isArray(data.days) || !Array.isArray(data.months)) throw new Error('cash'); clubCashHighlights = data; })
      .catch(function () { clubCashError = true; })
      .finally(function () { clubCashLoading = false; if (newsModalMode === 'club' && clubNewsTab === 'cash') renderModalList([]); });
  }

  function isDailyClubEvent(row) {
    return String(row && row.id || "").indexOf("daily:") === 0;
  }

  // August winner remains in history, but is no longer pinned to current news.
  function isUnpinnedAugustClubChoice(row) {
    return String(row && row.id || "").indexOf("achievement:choice:club:2026-08:") === 0;
  }

  function isCurrentClubEvent(row) {
    if (!row || !row.at) return false;
    if (String(row._eventKind || "") === "club-choice" && !isUnpinnedAugustClubChoice(row)) return isRecentEvent(row.at);
    var tournamentDay = clubTournamentDayKey();
    var rowDay = eventDayKey(row.at);
    var visibleWinDays = clubStaticWinDayKeys();
    // Birthday congratulations are useful only on the birthday itself. They
    // get a dedicated "today" group and must not become yesterday's news.
    if (row.type === "birthday") return rowDay === clubTodayDayKey();
    if (isDailyClubEvent(row)) {
      return tournamentDay ? visibleWinDays.indexOf(rowDay) !== -1 : isPreviousCalendarDay(row.at);
    }
    return tournamentDay ? visibleWinDays.indexOf(rowDay) !== -1 : isRecentEvent(row.at);
  }

  function compareClubEvents(a, b) {
    var timeOrder = eventTime(b && b.at) - eventTime(a && a.at);
    var amountOrder = Math.max(0, Number(b && b.prizeAmount) || 0) - Math.max(0, Number(a && a.prizeAmount) || 0);
    return timeOrder || amountOrder;
  }

  function distributeDailyClubEvents(rows) {
    var sorted = (Array.isArray(rows) ? rows : []).slice().sort(compareClubEvents).filter(function (row, index, list) {
      return row && list.findIndex(function (candidate) { return candidate && candidate.id === row.id; }) === index;
    });
    var regular = sorted.filter(function (row) { return !isDailyClubEvent(row); });
    var daily = sorted.filter(isDailyClubEvent);
    if (!daily.length) return regular;
    // A spin result must never lead the feed or sit next to another spin result.
    // Until there is a regular club event to separate it, keep it out of the feed.
    if (!regular.length) return [];
    daily = daily.slice(0, regular.length);
    var spread = [];
    var regularIndex = 0;
    daily.forEach(function (row, index) {
      var target = Math.max(
        regularIndex + 1,
        Math.round(((index + 1) * regular.length) / (daily.length + 1))
      );
      while (regularIndex < target && regularIndex < regular.length) {
        spread.push(regular[regularIndex]);
        regularIndex += 1;
      }
      spread.push(row);
    });
    while (regularIndex < regular.length) {
      spread.push(regular[regularIndex]);
      regularIndex += 1;
    }
    return spread;
  }

  function ratingChangePlaces(row) {
    var oldPlace = Math.max(0, Number(row && row._ratingOldPlace) || 0);
    var newPlace = Math.max(0, Number(row && row._ratingNewPlace) || 0);
    if (oldPlace && newPlace) return { oldPlace: oldPlace, newPlace: newPlace };
    var match = String(row && row.id || "").match(/:league\d+:(\d+):(\d+)(?::|$)/);
    return match ? { oldPlace: Number(match[1]) || 0, newPlace: Number(match[2]) || 0 } : null;
  }

  function isBelowTop10RatingChange(row) {
    if (!row || row.type !== "rating" || String(row._eventKind || "") !== "rating-change") return false;
    var places = ratingChangePlaces(row);
    return !!places && places.oldPlace > 10 && places.newPlace > 10;
  }

  function isStandaloneRatingDrop(row) {
    if (!row || row.type !== "rating" || String(row._eventKind || "") !== "rating-change") return false;
    var places = ratingChangePlaces(row);
    return !!places && places.oldPlace > 0 && places.newPlace > places.oldPlace;
  }

  function isClubWinEvent(row) {
    return !!row && (row._eventKind === "tournament" || isDailyClubEvent(row) || Number(row.prizeAmount) > 0);
  }

  function distributeBelowTop10RatingEvents(rows) {
    var source = Array.isArray(rows) ? rows : [];
    var ratingRows = source.filter(isBelowTop10RatingChange);
    if (!ratingRows.length) return source;
    var regular = source.filter(function (row) { return !isBelowTop10RatingChange(row); });
    var winCount = regular.filter(isClubWinEvent).length;
    // These secondary rating movements belong inside the wins feed, not in a
    // leading block. Keep one win between them whenever the feed has room.
    if (winCount < 2) return source;
    var firstSlot = Math.min(3, winCount);
    var lastSlot = Math.max(firstSlot, winCount - 1);
    var buckets = {};
    ratingRows.forEach(function (row, index) {
      var slot = Math.min(lastSlot, Math.max(firstSlot,
        firstSlot - 1 + Math.round(((index + 1) * Math.max(0, winCount - firstSlot)) / (ratingRows.length + 1))));
      if (!buckets[slot]) buckets[slot] = [];
      buckets[slot].push(row);
    });
    var spread = [];
    var seenWins = 0;
    regular.forEach(function (row) {
      spread.push(row);
      if (!isClubWinEvent(row)) return;
      seenWins += 1;
      if (buckets[seenWins]) spread = spread.concat(buckets[seenWins]);
    });
    return spread;
  }

  function pinLeadingClubWins(rows) {
    var source = Array.isArray(rows) ? rows : [];
    var days = [];
    source.forEach(function (row) {
      var day = eventDayKey(row && row.at);
      var group = days.find(function (item) { return item.day === day; });
      if (!group) {
        group = { day: day, rows: [] };
        days.push(group);
      }
      group.rows.push(row);
    });
    return days.reduce(function (result, group) {
      var hero = clubDayHero(group.rows[0] && group.rows[0].at);
      var heroRow = hero ? group.rows.filter(function (row) {
        return isClubWinEvent(row) && matchKey(row && row.actorNick) === matchKey(hero.nick);
      }).sort(function (a, b) {
        return (Number(b && b.prizeAmount) || 0) - (Number(a && a.prizeAmount) || 0);
      })[0] : null;
      var leadingWins = group.rows.filter(function (row) {
        return row !== heroRow && isClubWinEvent(row);
      }).slice(0, 2);
      [heroRow].concat(leadingWins).forEach(function (row) {
        if (row) result.push(row);
      });
      group.rows.forEach(function (row) {
        if (row !== heroRow && leadingWins.indexOf(row) === -1) result.push(row);
      });
      return result;
    }, []);
  }

  var selfBetNewsRows = [];
  function loadSelfBetNews() {
    return window.pokerLoadTournamentBetHome().then(function (data) {
      if (!data || data.ok !== true) throw new Error("self_bet_news_unavailable");
      selfBetNewsRows = clubSelfBetNewsEvents(data);
      return selfBetNewsRows;
    }).catch(function () { return selfBetNewsRows; });
  }

  function clubSelfBetNewsEvents(data) {
    if (!data) return selfBetNewsRows;
    var seen = {};
    return [data].concat(data.completedEvents || []).filter(function (event) {
      if (!event || !event.id || seen[event.id] || event.status !== "settled" || event.createdByPlayer) return false;
      seen[event.id] = true;
      return true;
    }).map(function (event) {
      var winner = (event.entries || []).find(function (entry) { return entry.winner; });
      var paidAt = Date.parse(event.winnerPaidAt);
      var amount = Number(event.winnerPaidAmount);
      if (!winner || !winner.name || !Number.isFinite(paidAt) || !isRecentEvent(event.winnerPaidAt) || !Number.isFinite(amount) || amount <= 0) return null;
      // Use the tournament's creation day: its payout may arrive the next morning.
      // Club reporting day rolls over at 06:00 Moscow time.
      var createdAt = Date.parse(event.createdAt);
      var day = new Date((Number.isFinite(createdAt) ? createdAt : paidAt) - 3 * 60 * 60 * 1000).toISOString().slice(0, 10);
      var color = playerNewsColor(winner.name);
      var stake = Number(winner.stake || event.stakePrice) || 0;
      var title = String(event.title || "Турнир");
      return {
        id: "club-self-bet:" + event.id, type: "achievement", _eventKind: "self-bet-result",
        at: day + "T12:00:00+03:00", actorId: "", actorNick: winner.name, actorAvatar: window.pokerPublicImageSrc?.(winner.avatar) || clubNewsFallbackAvatar(winner.name),
        playerAccent: color.accent, playerRgb: color.rgb,
        newsTitle: winner.name,
        lastLongerTitle: title, lastLongerStake: stake, lastLongerPayout: amount,
        lastLongerParticipants: event.participantsCount == null ? (event.entries || []).length : event.participantsCount,
        newsLines: ["Ставка на себя · " + title, "Поставил " + formatRub(stake) + " · забрал " + formatRub(amount), "Участников: " + (event.participantsCount == null ? (event.entries || []).length : event.participantsCount)],
        text: winner.name + " — Ставка на себя: поставил " + formatRub(stake) + ", забрал " + formatRub(amount), target: "profile"
      };
    }).filter(Boolean);
  }

  function friendSelfBetNewsEvents(friends) {
    return clubSelfBetNewsEvents().filter(function (row) {
      return isRecentEvent(row.at) && (friends || []).some(function (friend) {
        return friendRatingNickCandidates(friend).some(function (nick) {
          return nicknameMatchKeys(nick).some(function (key) { return nicknameMatchKeys(row.actorNick).indexOf(key) !== -1; });
        });
      });
    });
  }

  function placeSelfBetNewsAfterWinner(rows) {
    var result = rows.filter(function (row) { return row._eventKind !== "self-bet-result"; });
    rows.filter(function (row) { return row._eventKind === "self-bet-result"; }).forEach(function (row) {
      var day = eventDayKey(row.at);
      var winnerKeys = nicknameMatchKeys(row.actorNick);
      var betTitle = matchKey(row.lastLongerTitle);
      var isWinnerCard = function (candidate) {
        return candidate._eventKind !== "self-bet-result" && Number(candidate.prizeAmount) > 0 &&
          nicknameMatchKeys(candidate.actorNick).some(function (key) { return winnerKeys.indexOf(key) !== -1; });
      };
      var matchesTournament = function (candidate) {
        var title = matchKey(candidate.tournamentName);
        return !!title && !!betTitle && (betTitle.indexOf(title) !== -1 || title.indexOf(betTitle) !== -1);
      };
      var index = result.findIndex(function (candidate) {
        return isWinnerCard(candidate) && eventDayKey(candidate.at) === day && matchesTournament(candidate);
      });
      if (index < 0) index = result.findIndex(function (candidate) {
        return isWinnerCard(candidate) && matchesTournament(candidate) &&
          Math.abs(eventTime(candidate.at) - eventTime(row.at)) <= 3 * 86400000;
      });
      if (index < 0) index = result.findIndex(function (candidate) {
        return isWinnerCard(candidate) && eventDayKey(candidate.at) === day;
      });
      if (index !== -1) {
        // The win card uses the tournament day; payout can happen the next day.
        // Give both cards one day key so the grouped feed keeps them together.
        row.at = result[index].at;
        index += 1;
      } else index = result.findIndex(function (candidate) { return eventDayKey(candidate.at) < day; });
      if (index < 0) index = result.length;
      result.splice(index, 0, row);
    });
    return result;
  }

  function arrangeClubWinEvents(rows) {
    var merged = mergeRelatedPlayerEvents(Array.isArray(rows) ? rows : []).filter(function (row) {
      return !isStandaloneRatingDrop(row);
    });
    return placeSelfBetNewsAfterWinner(distributeBelowTop10RatingEvents(pinLeadingClubWins(distributeDailyClubEvents(merged))));
  }

  function eventDateLabel(value, includeYear) {
    var time = new Date(value || 0).getTime();
    if (!time) return "";
    var eventDate = new Date(time);
    var nowDate = new Date();
    return eventDate.toLocaleDateString("ru-RU", {
      day: "numeric",
      month: "long",
      year: includeYear || eventDate.getFullYear() !== nowDate.getFullYear() ? "numeric" : undefined,
    });
  }

  function eventDayKey(value) {
    var date = new Date(value || 0);
    if (!Number.isFinite(date.getTime())) return "unknown";
    return date.getFullYear() + "-" + String(date.getMonth() + 1).padStart(2, "0") + "-" + String(date.getDate()).padStart(2, "0");
  }

  function clubDayHero(value) {
    var date = new Date(value || 0);
    if (!Number.isFinite(date.getTime())) return null;
    var label = String(date.getDate()).padStart(2, "0") + "." +
      String(date.getMonth() + 1).padStart(2, "0") + "." + date.getFullYear();
    var data = window.POKER_CLUB_NEWS_DATA || {};
    return data.dayHeroes && data.dayHeroes[label] || null;
  }

  function eventActorKey(row) {
    var actor = matchKey(row && row.actorNick);
    if (actor) return actor;
    return String(row && row.actorId || "").trim().toLowerCase();
  }

  function playerNewsDisplayTitle(nick) {
    var value = String(nick || "").trim();
    return matchKey(value) === matchKey("Рыбнадзор") ? value + " (Мужначас)" : value;
  }

  function collapseDailyRatingChangeLines(lines) {
    var source = Array.isArray(lines) ? lines.slice() : [];
    var groups = {};
    source.forEach(function (line, index) {
      var match = String(line || "").trim().match(
        /^(?:Поднялся|Спустился) в рейтинге Лиги ([12]) с (\d+)-го на (\d+)-е место$/i
      );
      if (!match) return;
      var league = match[1];
      if (!groups[league]) groups[league] = [];
      groups[league].push({ index: index, from: Number(match[2]), to: Number(match[3]) });
    });
    Object.keys(groups).forEach(function (league) {
      var changes = groups[league];
      if (changes.length < 2) return;
      var fromPlaces = {};
      var toPlaces = {};
      changes.forEach(function (change) {
        fromPlaces[change.from] = true;
        toPlaces[change.to] = true;
      });
      var start = changes.map(function (change) { return change.from; }).find(function (place) {
        return !toPlaces[place];
      });
      var end = changes.map(function (change) { return change.to; }).find(function (place) {
        return !fromPlaces[place];
      });
      var firstIndex = changes.reduce(function (min, change) { return Math.min(min, change.index); }, source.length);
      changes.forEach(function (change) { source[change.index] = null; });
      // A closed chain (for example 91→48→91) did not change the final place.
      if (!start || !end || start === end) return;
      source[firstIndex] = (end < start ? "Поднялся" : "Спустился") +
        " в рейтинге Лиги " + league + " с " + start + "-го на " + end + "-е место";
    });
    return source.filter(Boolean);
  }

  function normalizeTournamentNewsLine(line) {
    var text = String(line || "").trim();
    if (/(?:Занял\s+)?\d+-е\s+место.*\bтурнире\b/i.test(text)) {
      text = text
        .replace(/^Занял\s+/i, "")
        .replace(/\s+и\s+выиграл\s+/i, ", выигрыш ");
    }
    return text.replace(/^Продвинулся в ачивке\s+/i, "+1 ачивка ");
  }

  function isRatingDropText(value) {
    return /(?:^|\s)(?:спустил(?:ся|ась)|покинул(?:а)?)\s+(?:в\s+)?(?:топ-10\s+)?рейтинга?\b/i.test(String(value || ""));
  }

  function ensureStructuredPlayerEvent(row) {
    if (!row || !row.actorNick) return row;
    if (!row.newsTitle || matchKey(row.newsTitle) === matchKey(row.actorNick)) {
      row.newsTitle = playerNewsDisplayTitle(row.actorNick);
    }
    if (!Array.isArray(row.newsLines) || !row.newsLines.length) {
      var text = String(row.text || "").trim();
      var title = String(row.newsTitle || "").trim();
      var actorTitle = String(row.actorNick || "").trim();
      if (actorTitle && matchKey(text.slice(0, actorTitle.length)) === matchKey(actorTitle)) text = text.slice(actorTitle.length).trim();
      else if (title && matchKey(text.slice(0, title.length)) === matchKey(title)) text = text.slice(title.length).trim();
      row.newsLines = text.split(/\.\s+(?:И\s+)?/).map(function (line) {
        return line.replace(/[.\s]+$/, "").trim();
      }).filter(Boolean);
    }
    var seenLines = {};
    row.newsLines = row.newsLines.map(normalizeTournamentNewsLine).filter(function (line) {
      if (isRatingDropText(line)) return false;
      var key = matchKey(String(line || "").replace(/[.\s]+$/, ""));
      if (!key || seenLines[key]) return false;
      seenLines[key] = true;
      return true;
    });
    row.newsLines = collapseDailyRatingChangeLines(row.newsLines);
    return row;
  }

  function mergeRelatedPlayerEvents(rows) {
    var source = (Array.isArray(rows) ? rows : []).filter(function (row) {
      if (!row) return false;
      var isRatingChange = row._eventKind === "rating-change" || String(row.id || "").indexOf("rating-change:") === 0;
      return !(isRatingChange && (row._ratingDirection === "down" || isRatingDropText(row.text)));
    });
    var consumed = {};
    source.forEach(function (row) {
      if (row && (row._eventKind === "tournament" || String(row.id || "").indexOf("history:tournament:") === 0)) {
        ensureStructuredPlayerEvent(row);
      }
    });
    source.forEach(function (extra, extraIndex) {
      if (extra._eventKind !== "rating-change" && String(extra.id || "").indexOf("rating-change:") !== 0 && extra.type !== "level") return;
      var actorKey = eventActorKey(extra);
      var dayKey = eventDayKey(extra.at);
      if (!actorKey || dayKey === "unknown") return;
      var tournament = source.map(function (row, index) { return { row: row, index: index }; }).filter(function (item) {
        return item.row && (item.row._eventKind === "tournament" || String(item.row.id || "").indexOf("history:tournament:") === 0) &&
          eventActorKey(item.row) === actorKey && eventDayKey(item.row.at) === dayKey;
      }).sort(function (a, b) {
        return (Number(b.row.prizeAmount) || 0) - (Number(a.row.prizeAmount) || 0);
      })[0];
      if (!tournament) return;
      ensureStructuredPlayerEvent(tournament.row);
      var prefix = String(extra.actorNick || "").trim();
      var detail = String(extra.text || "").trim();
      if (prefix && matchKey(detail.slice(0, prefix.length)) === matchKey(prefix)) {
        detail = detail.slice(prefix.length).trim();
      }
      if (!detail) return;
      detail = detail.charAt(0).toUpperCase() + detail.slice(1);
      detail = detail.replace(/[.\s]+$/, "");
      var detailKey = matchKey(detail);
      var alreadyIncluded = tournament.row.newsLines.some(function (line) {
        return matchKey(String(line || "").replace(/[.\s]+$/, "")) === detailKey;
      });
      if (!alreadyIncluded) tournament.row.newsLines.push(detail);
      tournament.row.newsLines = collapseDailyRatingChangeLines(tournament.row.newsLines);
      tournament.row.text = tournament.row.newsTitle + " " + tournament.row.newsLines.join(". ") + ".";
      // Feedback is keyed by the tournament event id. Keep it stable when
      // rating or level details are merged into the visible card.
      var legacyFeedbackId = String(tournament.row._feedbackLegacyTail || tournament.row.id || "") +
        ":with:" + String(extra.id || extraIndex);
      tournament.row._feedbackLegacyTail = legacyFeedbackId;
      tournament.row._feedbackLegacyIds = (tournament.row._feedbackLegacyIds || []).concat(legacyFeedbackId);
      consumed[extraIndex] = true;
    });
    return source.filter(function (row, index) { return !consumed[index]; });
  }

  function relativeTime(value) {
    var time = new Date(value || 0).getTime();
    if (!time) return "";
    var delta = Math.max(0, Date.now() - time);
    if (delta < 3600000) return Math.max(1, Math.floor(delta / 60000)) + " мин назад";
    if (delta < 86400000) return Math.floor(delta / 3600000) + " ч назад";
    if (delta < 172800000) return "вчера";
    return eventDateLabel(value, false);
  }

  function collectLevelEvents(friends) {
    var previous = readJson(LEVELS_KEY, {});
    var savedEvents = readJson(LEVEL_EVENTS_KEY, []);
    var next = {};
    (friends || []).forEach(function (friend) {
      var id = friendId(friend);
      var level = Math.max(0, Number(friend && (friend.statusLevel || friend.level)) || 0);
      if (!id || !level) return;
      next[id] = level;
      var oldLevel = Math.max(0, Number(previous[id]) || 0);
      if (oldLevel && level !== oldLevel) {
        var rose = level > oldLevel;
        savedEvents.unshift({
          id: "level:" + id + ":" + oldLevel + ":" + level,
          type: "level",
          icon: rose ? "▲" : "▼",
          text: rose
            ? friendName(friend) + " повысил уровень с " + oldLevel + " до " + level
            : friendName(friend) + " понизил уровень с " + oldLevel + " до " + level,
          at: new Date().toISOString(),
          actorId: id,
          actorNick: friendName(friend),
          actorAvatar: friendAvatar(friend),
        });
      }
    });
    writeJson(LEVELS_KEY, next);
    savedEvents = savedEvents.filter(function (row, index, rows) {
      return row && isRecentEvent(row.at) && rows.findIndex(function (candidate) { return candidate.id === row.id; }) === index;
    }).slice(0, MAX_EVENTS);
    writeJson(LEVEL_EVENTS_KEY, savedEvents);
    return savedEvents;
  }

  function collectClubLevelEvents(players) {
    var previous = readJson(CLUB_LEVELS_KEY, {});
    var savedEvents = readJson(CLUB_LEVEL_EVENTS_KEY, []);
    var next = {};
    var tournamentDay = clubTournamentDayKey();
    var changedAt = tournamentDay ? tournamentDay + "T23:55:00" : new Date().toISOString();
    (players || []).forEach(function (player) {
      var id = friendId(player);
      var level = Math.max(0, Number(player && (player.statusLevel || player.level)) || 0);
      if (!id || !level) return;
      next[id] = level;
      var oldLevel = Math.max(0, Number(previous[id]) || 0);
      if (!oldLevel || oldLevel === level) return;
      var rose = level > oldLevel;
      savedEvents.unshift({
        id: "club-level:" + id + ":" + oldLevel + ":" + level + ":" + eventDayKey(changedAt),
        type: "level",
        icon: rose ? "▲" : "▼",
        text: rose
          ? friendName(player) + " повысил уровень с " + oldLevel + " до " + level
          : friendName(player) + " понизил уровень с " + oldLevel + " до " + level,
        at: changedAt,
        actorId: id,
        actorNick: friendName(player),
        actorAvatar: friendAvatar(player),
      });
    });
    writeJson(CLUB_LEVELS_KEY, next);
    savedEvents = savedEvents.filter(function (row, index, rows) {
      return row && isCurrentClubEvent(row) && rows.findIndex(function (candidate) {
        return candidate && candidate.id === row.id;
      }) === index;
    }).slice(0, MAX_EVENTS);
    writeJson(CLUB_LEVEL_EVENTS_KEY, savedEvents);
    return savedEvents;
  }

  function collectNewFriendEvents(friends) {
    var next = {};
    var exactEvents = (friends || []).map(function (friend) {
      var id = friendId(friend);
      var friendSince = String(friend && friend.friendSince || "").trim();
      if (!id) return null;
      next[id] = true;
      if (!friendSince || !isRecentEvent(friendSince)) return null;
      return {
        id: "friend:" + id + ":" + friendSince,
        type: "friend",
        icon: "♣",
        text: "Вы теперь друзья с " + friendPokerIdentity(friend),
        at: friendSince,
      };
    }).filter(Boolean);
    writeJson(FRIEND_IDS_KEY, next);
    return exactEvents;
  }

  function saveGeneratedEvents(rows) {
    var saved = (Array.isArray(rows) ? rows : []).filter(function (row, index, list) {
      return row && isRecentEvent(row.at) && list.findIndex(function (candidate) { return candidate.id === row.id; }) === index;
    }).slice(0, MAX_EVENTS);
    writeJson(GENERATED_EVENTS_KEY, saved);
    return saved;
  }

  function collectRatingRiseEvents(friends, snapshots, snapshotKey, eventsKey) {
    var previous = readJson(snapshotKey, {});
    var next = {};
    var created = [];
    var recentRows = Array.isArray(snapshots && snapshots.__recentEvents) ? snapshots.__recentEvents : [];
    (friends || []).forEach(function (friend) {
      var id = friendId(friend);
      var current = friendSnapshot(friend, snapshots);
      if (!id || !current) return;
      next[id] = current;
      var before = previous[id];
      if (!before) return;
      var actorNicks = friendRatingNickCandidates(friend);
      var actorNick = actorNicks[0] || friendName(friend);
      var actorKeys = [];
      actorNicks.forEach(function (nick) {
        nicknameMatchKeys(nick).forEach(function (key) {
          if (actorKeys.indexOf(key) === -1) actorKeys.push(key);
        });
      });
      var latestAt = recentRows.filter(function (row) {
        return nicknameMatchKeys(row && (row.nick || row.nickKey)).some(function (key) {
          return actorKeys.indexOf(key) !== -1;
        });
      }).reduce(function (latest, row) {
        return eventTime(row && row.date) > eventTime(latest) ? row.date : latest;
      }, "") || new Date().toISOString();
      [1, 2].forEach(function (league) {
        var field = league === 1 ? "league1Place" : "league2Place";
        var oldPlace = Math.max(0, Number(before[field]) || 0);
        var newPlace = Math.max(0, Number(current[field]) || 0);
        var wasTop10 = oldPlace > 0 && oldPlace <= 10;
        var isTop10 = newPlace > 0 && newPlace <= 10;
        var changeText = "";
        var changeIcon = "▲";
        if (!oldPlace && isTop10) {
          changeText = actorNick + " вошёл в топ-10 рейтинга Лиги " + league + " на " + newPlace + "-е место";
        } else if (wasTop10 && !newPlace) {
          changeText = actorNick + " покинул топ-10 рейтинга Лиги " + league;
          changeIcon = "▼";
        } else if (!wasTop10 && isTop10) {
          changeText = actorNick + " вошёл в топ-10 рейтинга Лиги " + league +
            " — поднялся с " + oldPlace + "-го на " + newPlace + "-е место";
        } else if (wasTop10 && !isTop10) {
          changeText = actorNick + " покинул топ-10 рейтинга Лиги " + league +
            " — спустился с " + oldPlace + "-го на " + newPlace + "-е место";
          changeIcon = "▼";
        } else if (wasTop10 && isTop10 && newPlace < oldPlace) {
          changeText = actorNick + " поднялся в топ-10 рейтинга Лиги " + league +
            " с " + oldPlace + "-го на " + newPlace + "-е место";
        } else if (wasTop10 && isTop10 && newPlace > oldPlace) {
          changeText = actorNick + " спустился в топ-10 рейтинга Лиги " + league +
            " с " + oldPlace + "-го на " + newPlace + "-е место";
          changeIcon = "▼";
        } else if (oldPlace && newPlace && newPlace < oldPlace) {
          changeText = actorNick + " поднялся в рейтинге Лиги " + league +
            " с " + oldPlace + "-го на " + newPlace + "-е место";
        } else if (oldPlace && newPlace && newPlace > oldPlace) {
          changeText = actorNick + " спустился в рейтинге Лиги " + league +
            " с " + oldPlace + "-го на " + newPlace + "-е место";
          changeIcon = "▼";
        }
      if (!changeText || changeIcon === "▼") return;
        created.push({
          id: "rating-change:" + id + ":league" + league + ":" + oldPlace + ":" + newPlace,
          type: "rating",
          icon: changeIcon,
          text: changeText,
          at: latestAt,
          target: "winter-rating",
          actorId: id,
          actorNick: actorNick,
          _ratingLeague: league,
          _ratingOldPlace: oldPlace,
          _ratingNewPlace: newPlace,
          _ratingDirection: newPlace && (!oldPlace || newPlace < oldPlace) ? "up" : "down",
          _eventKind: "rating-change",
        });
      });
    });
    created.filter(function (row) {
      return row._ratingDirection === "up" && row._ratingNewPlace > 0;
    }).forEach(function (rise) {
      var displaced = created.filter(function (row) {
        if (row._ratingDirection !== "down" || row._ratingPaired) return false;
        if (row._ratingLeague !== rise._ratingLeague || !row._ratingOldPlace) return false;
        if (!rise._ratingOldPlace) {
          return row._ratingOldPlace <= 10 && (!row._ratingNewPlace || row._ratingNewPlace > 10);
        }
        return row._ratingOldPlace >= rise._ratingNewPlace &&
          (!row._ratingNewPlace || row._ratingNewPlace <= rise._ratingOldPlace);
      }).sort(function (a, b) {
        var aExact = a._ratingOldPlace === rise._ratingNewPlace ? 0 : 1;
        var bExact = b._ratingOldPlace === rise._ratingNewPlace ? 0 : 1;
        return aExact - bExact || a._ratingOldPlace - b._ratingOldPlace;
      })[0];
      if (!displaced) return;
      rise.text += ", сместив " + displaced.actorNick + " на " +
        (displaced._ratingNewPlace ? displaced._ratingNewPlace + "-е место" : "позицию ниже топ-10");
      rise.affectedActorNicks = [rise.actorNick, displaced.actorNick].filter(Boolean);
      rise.id += ":displaced:" + displaced.actorId + ":" + displaced._ratingOldPlace + ":" + displaced._ratingNewPlace;
      displaced._ratingPaired = true;
    });
    created = created.filter(function (row) {
      if (row._ratingPaired) return false;
      delete row._ratingLeague;
      delete row._ratingOldPlace;
      delete row._ratingNewPlace;
      delete row._ratingDirection;
      delete row._ratingPaired;
      return true;
    });
    writeJson(snapshotKey, next);
    var previousEvents = readJson(eventsKey, []).map(function (row) {
      if (row && String(row.id || "").indexOf(":displaced:") !== -1) {
        row.text = String(row.text || "").replace(
          /;\s+(.+?)\s+спустился на\s+(.+)$/,
          ", сместив $1 на $2"
        );
      }
      return row;
    });
    var saved = created.concat(previousEvents).filter(function (row, index, rows) {
      return row && isRecentEvent(row.at) && rows.findIndex(function (candidate) { return candidate.id === row.id; }) === index;
    }).slice(0, MAX_EVENTS);
    writeJson(eventsKey, saved);
    return saved;
  }

  function clubTop10RatingEventsForFriends(friends) {
    var friendNickKeys = {};
    (friends || []).forEach(function (friend) {
      friendRatingNickCandidates(friend).forEach(function (nick) {
        nicknameMatchKeys(nick).forEach(function (key) {
          if (key) friendNickKeys[key] = true;
        });
      });
    });
    return (Array.isArray(clubEvents) ? clubEvents : []).filter(function (row) {
      if (!row || row.type !== "rating" || String(row.text || "").indexOf("топ-10") === -1) return false;
      var actorNicks = Array.isArray(row.affectedActorNicks) && row.affectedActorNicks.length
        ? row.affectedActorNicks
        : [row.actorNick];
      var directlyAffected = actorNicks.some(function (nick) {
        return nicknameMatchKeys(nick).some(function (key) { return !!friendNickKeys[key]; });
      });
      if (directlyAffected) return true;
      var textKey = matchKey(row.text);
      return Object.keys(friendNickKeys).some(function (key) {
        return key.length >= 3 && textKey.indexOf(key) !== -1;
      });
    });
  }

  function collectTournamentEvents(friends, snapshots) {
    var ratingRiseEvents = collectRatingRiseEvents(
      friends,
      snapshots,
      TOURNAMENT_SNAPSHOTS_KEY,
      RATING_RISE_EVENTS_KEY
    );
    return saveGeneratedEvents(ratingRiseEvents.concat(readJson(GENERATED_EVENTS_KEY, []).filter(function (row) {
      return !isUndatedTournamentSnapshotEvent(row) &&
        String(row && row.id || "").indexOf("achievement:totalReward:") !== 0;
    })));
  }

  function recentTournamentEvents(friends, snapshots) {
    var byNick = {};
    (friends || []).forEach(function (friend) {
      friendRatingNickCandidates(friend).forEach(function (nick) {
        nicknameMatchKeys(nick).forEach(function (key) {
          if (key && !byNick[key]) byNick[key] = friend;
        });
      });
    });
    return (Array.isArray(snapshots && snapshots.__recentEvents) ? snapshots.__recentEvents : []).map(function (row) {
      var friend = nicknameMatchKeys(row && (row.nick || row.nickKey)).map(function (key) { return byNick[key]; }).find(Boolean);
      if (!friend) return null;
      var reward = Number(row && row.reward) || 0;
      var place = Number(row && row.place) || 0;
      var action = reward > 0 ? "выигрыш " + formatRub(reward) : "";
      if (!action) return null;
      var detail = String(row && row.tournament || "").trim();
      var displayName = String(row && row.nick || "").trim() || friendName(friend);
      var displayTitle = playerNewsDisplayTitle(displayName);
      var stableActorKey = "rating:" + (matchKey(displayName) || matchKey(friendName(friend)));
      var achievementParts = [];
      if (detail !== "Дневной итог" && place === 1) {
        var victoryCount = Math.max(1, Number(row && row.firstPlacesCount) || 1);
        var victoryWord = victoryCount % 10 === 1 && victoryCount % 100 !== 11
          ? "победа"
          : victoryCount % 10 >= 2 && victoryCount % 10 <= 4 && (victoryCount % 100 < 12 || victoryCount % 100 > 14)
            ? "победы"
            : "побед";
        achievementParts.push("+1 ачивка «Король турниров»: " + victoryCount + " " + victoryWord);
      }
      if (detail !== "Дневной итог" && reward >= 100000) {
        achievementParts.push("+1 ачивка «Занос от 100к»: " +
          Math.max(1, Number(row && row.bigWins100Count) || 1));
      } else if (detail !== "Дневной итог" && reward >= 50000) {
        achievementParts.push("+1 ачивка «Занос от 50 до 100к»: " +
          Math.max(1, Number(row && row.bigWins50Count) || 1));
      }
      var newsLines = [(place > 0 ? place + "-е место" : "Приз") +
        (detail ? " в турнире " + detail : "") + (action ? ", " + action : "")];
      achievementParts.forEach(function (part) {
        newsLines.push(part.charAt(0).toUpperCase() + part.slice(1));
      });
      return {
        id: "history:tournament:" + stableActorKey + ":" + String(row.dateLabel || row.date) + ":" + place + ":" + reward + ":" + detail,
        type: place === 1 || reward >= 50000 ? "achievement" : "rating",
        icon: place === 1 ? "◆" : "▲",
        text: displayTitle + " " + newsLines.join(". ") + ".",
        newsTitle: displayTitle,
        newsLines: newsLines,
        prizeAmount: reward,
        tournamentName: detail,
        tournamentPlace: place,
        at: row.date,
        target: "winter-rating",
        actorId: friendId(friend),
        // Keep the snapshot nickname authoritative. The matched profile row
        // may be stale and must not silently change which player opens.
        actorNick: displayName,
        _eventKind: "tournament",
      };
    // Do not cap the two-day static history here: the rows are chronological,
    // so an early slice drops late tournaments from the latest day (including
    // its day hero). The final arranged feed is capped after day selection.
    }).filter(Boolean);
  }

  function tournamentSnapshotsReady(friends) {
    var seen = {};
    var nicks = [];
    (friends || []).forEach(function (friend) {
      friendRatingNickCandidates(friend).forEach(function (nick) {
        var key = matchKey(nick);
        if (!key || seen[key]) return;
        seen[key] = true;
        nicks.push(nick);
      });
    });
    if (!nicks.length) return Promise.resolve({});
    return clubTournamentSnapshotsReady().then(function (snapshots) {
      var selected = {};
      nicks.forEach(function (nick) { var key = matchKey(nick); if (snapshots[key]) selected[key] = snapshots[key]; });
      selected.__recentEvents = (snapshots.__recentEvents || []).filter(function (event) {return !!selected[event.nickKey];});
      return selected;
    }).catch(function () {return {};});
  }

  var newsRatingSnapshotPromise = null;
  function clubTournamentSnapshotsReady() {
    if (!newsRatingSnapshotPromise) {
      newsRatingSnapshotPromise = fetch('./news-rating-snapshots.json', {cache:'no-cache'})
        .then(function (response) { if (!response.ok) throw new Error('rating_summary'); return response.json(); })
        .catch(function (error) { newsRatingSnapshotPromise = null; throw error; });
    }
    return newsRatingSnapshotPromise;
  }

  function applyRaffleSnapshots(friends, snapshots, raffles) {
    var candidates = (friends || []).map(function (friend) {
      return {
        friend: friend,
        nickKey: matchKey(friend && friend.pokerPlusNickname),
        keys: [
          friend && friend.userId,
          friend && friend.accountId,
          friend && friend.dtId,
          friend && friend.chatUserId,
          friend && friend.pokerPlusNickname,
          friend && friend.chatDisplayName,
          friend && friend.userName,
        ].map(matchKey).filter(Boolean),
      };
    });
    var monthly = {};
    candidates.forEach(function (candidate) {
      if (snapshots[candidate.nickKey]) {
        snapshots[candidate.nickKey].raffleWins = 0;
        snapshots[candidate.nickKey].luckyMonths = 0;
      }
    });
    (Array.isArray(raffles) ? raffles : []).forEach(function (raffle) {
      if (!raffle || raffle.status === "cancelled") return;
      var date = new Date(raffle.drawnAt || raffle.completedAt || raffle.endDate || raffle.createdAt || 0);
      var month = Number.isFinite(date.getTime()) ? date.getFullYear() + "-" + String(date.getMonth() + 1).padStart(2, "0") : "";
      (Array.isArray(raffle.winners) ? raffle.winners : []).forEach(function (winner) {
        var state = String(winner && winner.winnerReadyState || "").toLowerCase();
        if (!winner || winner.winnerReadyExpired === true || winner.winnerBurned === true || state === "missed" || state === "burned") return;
        var winnerKeys = [
          winner.userId, winner.accountId, winner.dtId, winner.memberId, winner.p21Id,
          winner.poker21Id, winner.pokerPlusId, winner.pokerPlusUserId,
          winner.pokerPlusNickname, winner.poker21Nickname, winner.ratingNick,
          winner.nickname, winner.nick, winner.name, winner.telegramUsername,
        ].map(matchKey).filter(Boolean);
        var candidate = candidates.find(function (item) {
          return item.keys.some(function (key) { return winnerKeys.indexOf(key) !== -1; });
        });
        var leaderKey = candidate ? "friend:" + friendId(candidate.friend) : "winner:" + (winnerKeys[0] || "");
        if (!leaderKey || leaderKey === "winner:") return;
        if (month) {
          if (!monthly[month]) monthly[month] = {};
          monthly[month][leaderKey] = (monthly[month][leaderKey] || 0) + 1;
        }
        if (candidate && snapshots[candidate.nickKey]) snapshots[candidate.nickKey].raffleWins += 1;
      });
    });
    Object.keys(monthly).forEach(function (month) {
      Object.keys(monthly[month]).map(function (key) {
        return { key: key, count: monthly[month][key] };
      }).sort(function (a, b) {
        return b.count - a.count || a.key.localeCompare(b.key);
      }).slice(0, 3).forEach(function (leader) {
        if (leader.key.indexOf("friend:") !== 0) return;
        var id = leader.key.slice(7);
        var candidate = candidates.find(function (item) { return friendId(item.friend) === id; });
        if (candidate && snapshots[candidate.nickKey]) snapshots[candidate.nickKey].luckyMonths += 1;
      });
    });
    return snapshots;
  }

  function winnerEvents(friends, winners) {
    var byId = {};
    var byName = {};
    (friends || []).forEach(function (friend) {
      var ids = [friend && friend.userId, friend && friend.accountId, friend && friend.dtId, friend && friend.chatUserId];
      ids.forEach(function (id) {
        id = String(id || "").trim();
        if (id) byId[id] = friend;
      });
      [friend && friend.pokerPlusNickname, friend && friend.chatDisplayName, friend && friend.userName].forEach(function (name) {
        var key = matchKey(name);
        if (key && !byName[key]) byName[key] = friend;
      });
    });
    return (winners || []).map(function (winner) {
      var friend = byId[String(winner && winner.id || "").trim()];
      if (!friend) {
        var winnerNames = [winner && winner.pokerPlusNickname, winner && winner.pokerPlusName, winner && winner.displayName];
        for (var ni = 0; ni < winnerNames.length && !friend; ni += 1) friend = byName[matchKey(winnerNames[ni])];
      }
      var premiumHandAt = String(winner && winner.lastPremiumHandAt || "").trim();
      if (!friend || !isRecentEvent(premiumHandAt)) return null;
      var prize = String(winner && winner.lastPremiumHandPrize || "").trim();
      var handRank = String(winner && winner.lastPremiumHandRank || "").trim();
      var handName = String(winner && winner.lastPremiumHandName || "Выигрышную комбинацию").trim();
      var prizeRub = Number(String(prize).replace(/[^\d.,-]/g, "").replace(/\s/g, "").replace(",", ".")) || 0;
      if (["full_house", "four_of_a_kind", "straight_flush", "royal_flush"].indexOf(handRank) === -1 || !prize || prizeRub <= 0) return null;
      return {
        id: "daily:" + String(winner.id || "") + ":premium-hand:" + handRank + ":" + premiumHandAt,
        type: "daily",
        icon: "★",
        text: friendName(friend) + " выиграл " + prize + " за комбинацию «" + handName + "» в Крутке дня",
        prizeAmount: prizeRub,
        at: premiumHandAt,
        target: "daily-poker",
      };
    }).filter(Boolean);
  }

  function birthdayEvents(friends) {
    var now = new Date();
    var todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    return (friends || []).map(function (friend) {
      var raw = String(friend && friend.profileBirthDate || "").trim();
      var match = raw.match(/^\d{4}-(\d{2})-(\d{2})$/);
      if (!match) return null;
      var month = Number(match[1]) - 1;
      var day = Number(match[2]);
      var birthday = new Date(now.getFullYear(), month, day);
      if (birthday < todayStart) birthday.setFullYear(now.getFullYear() + 1);
      var days = Math.round((birthday.getTime() - todayStart.getTime()) / 86400000);
      if (days > 14) return null;
      var text = days === 0
        ? "Сегодня день рождения у " + friendName(friend)
        : "У " + friendName(friend) + " день рождения " +
          birthday.toLocaleDateString("ru-RU", { day: "numeric", month: "long" });
      return {
        id: "birthday:" + friendId(friend) + ":" + birthday.getFullYear(),
        type: "birthday",
        icon: "♥",
        text: text,
        at: days === 0 ? new Date().toISOString() : birthday.toISOString(),
        upcomingDays: days,
      };
    }).filter(Boolean);
  }

  function dedupeClubBirthdays(rows) {
    var seen = new Set();
    return rows.filter(function (row) {
      if (row.type !== "birthday") return true;
      var keys = nicknameMatchKeys(row.actorNick).map(function (alias) { return "nick:" + alias; });
      if (row.actorId) keys.push("id:" + row.actorId);
      var duplicate = keys.some(function (key) { return seen.has(key); });
      keys.forEach(function (key) { seen.add(key); });
      return !duplicate;
    });
  }

  function clubBirthdayEvents(players, dayKey) {
    var parts = String(dayKey || "").match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!parts) return [];
    var year = Number(parts[1]);
    var monthDay = parts[2] + "-" + parts[3];
    return (players || []).map(function (player) {
      var birth = String(player && (player.profileBirthDate || player.birthDate) || "").trim();
      var match = birth.match(/^(\d{4})-(\d{2})-(\d{2})$/);
      if (!match || match[2] + "-" + match[3] !== monthDay) return null;
      var age = year - Number(match[1]);
      var ageLastTwo = age % 100;
      var ageLast = age % 10;
      var ageWord = ageLastTwo >= 11 && ageLastTwo <= 14
        ? "лет"
        : ageLast === 1 ? "год" : ageLast >= 2 && ageLast <= 4 ? "года" : "лет";
      var birthdayLine = age > 0 && age <= 100
        ? "День рождения · Исполнилось " + age + " " + ageWord
        : "День рождения";
      var actorId = friendId(player);
      var name = friendName(player);
      var key = actorId || matchKey(name);
      if (!key) return null;
      return {
        id: "birthday:club:" + key + ":" + year,
        type: "birthday",
        icon: "♥",
        text: "У " + name + " день рождения",
        at: dayKey + "T12:00:00+07:00",
        actorId: actorId,
        actorNick: name,
        actorAvatar: friendAvatar(player),
        newsTitle: name,
        newsLines: [birthdayLine],
        _eventKind: "birthday",
      };
    }).filter(Boolean);
  }

  function achievementEvents(friends, sngRows, choiceRows) {
    var friendKeys = [];
    (friends || []).forEach(function (friend) {
      var keys = [
        friend && friend.userId,
        friend && friend.accountId,
        friend && friend.dtId,
        friend && friend.chatUserId,
        friend && friend.pokerPlusNickname,
        friend && friend.chatDisplayName,
        friend && friend.userName,
      ].map(matchKey).filter(Boolean);
      friendKeys.push({ friend: friend, keys: keys });
    });
    function matchingFriend(row) {
      var keys = [
        row && row.userId,
        row && row.accountId,
        row && row.dtId,
        row && row.p21Id,
        row && row.pokerPlusUserId,
        row && row.pokerPlusNickname,
        row && row.nick,
        row && row.name,
      ].map(matchKey).filter(Boolean);
      var match = friendKeys.find(function (candidate) {
        return candidate.keys.some(function (key) { return keys.indexOf(key) !== -1; });
      });
      return match && match.friend;
    }
    var out = [];
    (sngRows || []).forEach(function (season) {
      var completedAt = String((season && (season.completedAt || season.updatedAt)) || "").trim();
      if (!isRecentEvent(completedAt)) return;
      (Array.isArray(season && season.winners) ? season.winners : []).forEach(function (winner) {
        var friend = matchingFriend(winner);
        var place = Math.max(0, Number(winner && winner.place) || 0);
        if (!friend || !place || place > 3) return;
        var title = place === 1 ? "Чемпион СНГ" : place + " место в СНГ";
        if (season.season) title += " · " + season.season;
        out.push({
          id: "achievement:sng:" + friendId(friend) + ":" + String(season.id || season.season || season.completedAt || title),
          type: "achievement",
          icon: "◆",
          text: friendName(friend) + " получил новую ачивку: " + title,
          at: completedAt,
        });
      });
    });
    (choiceRows || []).forEach(function (period) {
      var month = String(period && (period.month || period.monthKey || period.period) || "").trim();
      var completedAt = String(period && (period.completedAt || period.updatedAt) || "").trim();
      var eventAt = completedAt || (month ? month + "-01T00:00:00.000Z" : "");
      if (!isRecentEvent(eventAt)) return;
      var winners = Array.isArray(period && period.winners) ? period.winners
        : Array.isArray(period && period.top) ? period.top
          : Array.isArray(period && period.players) ? period.players : [];
      winners.forEach(function (winner) {
        var friend = matchingFriend(winner);
        var place = Math.max(0, Number(winner && winner.place) || 0);
        if (!friend || place !== 1) return;
        out.push({
          id: "achievement:choice:" + friendId(friend) + ":" + String(month || period.id || winner.description || "top"),
          type: "achievement",
          icon: "◆",
          text: friendName(friend) + " получил новую ачивку: выбор клуба",
          at: eventAt,
        });
      });
    });
    return out;
  }

  function personalPostEvents(friends, posts) {
    var byId = {};
    (friends || []).forEach(function (friend) {
      [friendId(friend), friend && friend.accountId, friend && friend.dtId].forEach(function (id) {
        id = String(id || "").trim();
        if (id) byId[id] = friend;
      });
    });
    return (Array.isArray(posts) ? posts : []).map(function (post) {
      var accountId = String(post && post.accountId || "").trim();
      var friend = byId[accountId];
      if (!friend && post && post.isMine) {
        friend = {
          accountId: accountId,
          userId: accountId,
          pokerPlusNickname: typeof profilePublicCardDisplayName === "function" ? profilePublicCardDisplayName() : "Вы",
          avatarUrl: typeof profilePublicCardAvatarUrl === "function" ? profilePublicCardAvatarUrl() : "",
        };
      }
      var text = String(post && post.text || "").trim();
      var image = String(post && post.image || "").trim();
      if (!friend || (!text && !image) || !isRecentEvent(post.createdAt)) return null;
      return {
        id: "wall:" + accountId + ":" + String(post.id || ""),
        type: "personal",
        icon: "✎",
        text: friendName(friend) + (text ? " написал: " + text : " опубликовал фото"),
        image: image,
        at: post.createdAt,
        actorId: friendId(friend) || accountId,
        actorNick: friendName(friend),
        actorAvatar: friendAvatar(friend),
        newsTitle: friendName(friend),
        newsLines: [text || "Опубликовал фото"],
        _eventKind: "wall",
      };
    }).filter(Boolean);
  }

  function eventIconSvg(type) {
    var icons = {
      friend: '<svg viewBox="0 0 24 24"><path d="M8.2 11.2a3.6 3.6 0 1 0 0-7.2 3.6 3.6 0 0 0 0 7.2Z"/><path d="M2.6 19.5v-1.1c0-2.8 2.5-5 5.6-5 1.2 0 2.3.3 3.2.9"/><path d="M16.7 10.1v7.2M13.1 13.7h7.2"/></svg>',
      level: '<svg viewBox="0 0 24 24"><path d="m12 3 4.3 4.3-2.2 2.2L12 7.4 9.9 9.5 7.7 7.3 12 3Z"/><path d="m12 9.3 4.3 4.3-2.2 2.2-2.1-2.1-2.1 2.1-2.2-2.2L12 9.3Z"/><path d="M5 20h14"/></svg>',
      rating: '<svg viewBox="0 0 24 24"><path d="M5 18V13M12 18V9M19 18V5"/><path d="m4 8 5-4 4 3 6-5"/><path d="M16 2h3v3"/></svg>',
      achievement: '<svg viewBox="0 0 24 24"><path d="M8 3h8v5a4 4 0 0 1-8 0V3Z"/><path d="M8 5H4v2a4 4 0 0 0 4 4M16 5h4v2a4 4 0 0 1-4 4M12 12v5M8 21h8M9 17h6"/></svg>',
      daily: '<svg viewBox="0 0 24 24"><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/><circle cx="12" cy="12" r="4.3"/><path d="m12 9.3.8 1.7 1.9.2-1.4 1.3.4 1.9-1.7-.9-1.7.9.4-1.9-1.4-1.3 1.9-.2.8-1.7Z"/></svg>',
      birthday: '<svg viewBox="0 0 24 24"><path d="M4 12h16v8H4v-8ZM3 9h18v4H3V9Z"/><path d="M12 9v11M12 9H8.5a2.5 2.5 0 1 1 2.5-2.5L12 9Zm0 0h3.5A2.5 2.5 0 1 0 13 6.5L12 9Z"/></svg>',
      personal: '<svg viewBox="0 0 24 24"><path d="M5 4h14v13H9l-4 3V4Z"/><path d="M8 8h8M8 12h6"/></svg>',
      empty: '<svg viewBox="0 0 24 24"><path d="M8.5 19h7M10 15h4M12 3a6 6 0 0 1 3.8 10.6c-.9.7-1.3 1.2-1.3 2.4h-5c0-1.2-.4-1.7-1.3-2.4A6 6 0 0 1 12 3Z"/></svg>',
    };
    return icons[type] || icons.achievement;
  }

  var feedbackSummaryCache = Object.create(null);
  function feedbackSummary(ids) {
    var batches = [];
    ids = Array.from(new Set(ids));
    for (var offset = 0; offset < ids.length; offset += 50) {
      (function (batch) {
        var key = friendAuthGeneration + ":" + newsModalMode + ":" + batch.join("|");
        var hit = feedbackSummaryCache[key];
        if (hit && (hit.pending || Date.now() - hit.at < 30000)) {
          batches.push(hit.promise);
          return;
        }
        if (Object.keys(feedbackSummaryCache).length > 16) feedbackSummaryCache = Object.create(null);
        var entry = { at: 0, pending: true };
        entry.promise = feedbackRequest({ action: "view", eventIds: batch, summary: true }).then(function (data) {
          entry.at = Date.now(); entry.pending = false;
          return data;
        }, function (error) {
          delete feedbackSummaryCache[key]; throw error;
        });
        feedbackSummaryCache[key] = entry;
        batches.push(entry.promise);
      })(ids.slice(offset, offset + 50));
    }
    return Promise.all(batches).then(function (results) {
      var feedback = {};
      results.forEach(function (data) { Object.assign(feedback, data.feedback || {}); });
      return { feedback: feedback };
    });
  }

  function feedbackRequest(payload) {
    if (payload && payload.action !== "view" && payload.action !== "list") feedbackSummaryCache = Object.create(null);
    payload = Object.assign({}, payload || {}, {
      scope: newsModalMode === "club" ? "club" : "friends",
    });
    var body = typeof pokerApiAuthJsonBody === "function" ? pokerApiAuthJsonBody(payload) : payload;
    return fetch(apiBase() + "/api/profile-event-feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }).then(function (response) {
      return response.json().then(function (data) {
        if (!response.ok || !data || !data.ok) throw new Error(data && data.error || "Ошибка");
        return data;
      });
    });
  }

  function optimisticFeedbackReaction(eventId, emoji, commentId) {
    var current = eventFeedback[eventId] || {};
    var snapshot = JSON.parse(JSON.stringify(current));
    var target = current;
    if (commentId) {
      target = (Array.isArray(current.comments) ? current.comments : []).find(function (row) {
        return String(row.id) === String(commentId);
      });
    }
    if (!target) return snapshot;
    target.reactions = target.reactions || {};
    var previous = String(target.myReaction || "");
    if (previous) target.reactions[previous] = Math.max(0, (Number(target.reactions[previous]) || 0) - 1);
    target.myReaction = previous === emoji ? "" : emoji;
    if (target.myReaction) target.reactions[emoji] = (Number(target.reactions[emoji]) || 0) + 1;
    eventFeedback[eventId] = current;
    renderModalList(activeModalEvents());
    return snapshot;
  }

  function sendOptimisticReaction(eventId, emoji, commentId) {
    var snapshot = optimisticFeedbackReaction(eventId, emoji, commentId);
    return feedbackRequest({ action: commentId ? "comment-reaction" : "reaction", eventId: eventId, commentId: commentId || "", emoji: emoji,
      summary: !commentId && !eventCommentsOpen[eventId] })
      .then(function (data) {
        eventFeedback[eventId] = Object.assign({}, eventFeedback[eventId] || {}, data.feedback || {});
        renderModalList(activeModalEvents());
      }).catch(function (error) {
        eventFeedback[eventId] = snapshot || {};
        renderModalList(activeModalEvents());
        if (typeof alertText === "function") alertText(error.message || "Не удалось поставить реакцию");
        else window.alert(error.message || "Не удалось поставить реакцию");
      });
  }

  function showReactionUsers(feedback, emoji) {
    return withReactionDialogs(function (dialogs) {
      dialogs.showUsers(feedback, emoji, esc, handoffNewsModalToPlayer);
    });
  }

  function withReactionDialogs(open) {
    if (window.pokerNewsReactionDialogs) return open(window.pokerNewsReactionDialogs);
    return Promise.resolve(window.pokerEnsureScriptDomains(["news-reaction-dialogs"])).then(function () {
      open(window.pokerNewsReactionDialogs);
    }).catch(function () {
      homeNewsLongPressTriggered = false;
      window.alert("Не удалось открыть реакции. Попробуйте ещё раз.");
    });
  }
  window.pokerShowProfileReactionUsers = showReactionUsers;

  document.addEventListener("contextmenu", function (event) {
    if (document.querySelector(".profile-reaction-picker")) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  }, true);

  function openReactionPicker(onSelect) {
    return withReactionDialogs(function (dialogs) {
      dialogs.openPicker(onSelect, HOME_NEWS_REACTIONS, esc, function () { homeNewsLongPressTriggered = false; });
    });
  }
  window.pokerOpenProfileReactionPicker = openReactionPicker;

  function eventFeedbackHtml(row, profileCueHtml) {
    var rowId = feedbackEventId(row);
    var shareToken = clubNewsEventShareToken(rowId);
    var feedback = eventFeedback[rowId] || {};
    var reactions = feedback.reactions || {};
    var reactionButtons = HOME_NEWS_REACTIONS.map(function (emoji) {
      var count = Math.max(0, Number(reactions[emoji]) || 0);
      if (!count) return "";
      return '<button type="button" class="chat-user-modal__news-reaction' +
        (feedback.myReaction === emoji ? " chat-user-modal__news-reaction--mine" : "") +
        '" data-home-news-reaction="' + esc(emoji) + '">' + esc(emoji) +
        (count ? '<span data-home-news-reaction-users="' + esc(emoji) + '" title="Кто поставил">' + count + "</span>" : "") + "</button>";
    }).join("");
    var comments = Array.isArray(feedback.comments) ? feedback.comments.slice().sort(function (a, b) {
      return String(a && a.at || "").localeCompare(String(b && b.at || ""));
    }) : [];
    var activeReply = eventCommentReplies[rowId] || null;
    var draft = String(eventCommentDrafts[rowId] || "");
    var commentsHtml = comments.length ? comments.map(function (comment) {
      var name = String(comment.author || "Игрок");
      var avatar = String(comment.authorAvatar || "");
      var profileId = String(comment.authorProfileId || comment.memberId || "");
      var commentReactions = comment.reactions || {};
      var commentReactionHtml = HOME_NEWS_REACTIONS.map(function (emoji) {
        var count = Math.max(0, Number(commentReactions[emoji]) || 0);
        if (!count) return "";
        return '<button type="button" class="chat-user-modal__comment-reaction' +
          (comment.myReaction === emoji ? " chat-user-modal__comment-reaction--mine" : "") +
          '" data-home-comment-reaction="' + esc(emoji) + '" data-comment-id="' + esc(comment.id || "") + '">' +
          esc(emoji) + (count ? '<span data-home-comment-reaction-users="' + esc(emoji) + '">' + count + "</span>" : "") + "</button>";
      }).join("");
      var replyQuote = comment.replyTo
        ? '<blockquote class="home-news-comment-quote"><strong>' + esc(comment.replyTo.fromName || "Игрок") +
          '</strong><span>' + esc(String(comment.replyTo.text || "").slice(0, 160)) + "</span></blockquote>"
        : "";
      return '<div class="chat-user-modal__news-comment' + (comment.pending ? " chat-user-modal__news-comment--pending" : "") +
        '" data-home-comment-id="' + esc(comment.id || "") + '">' +
        '<button type="button" class="chat-user-modal__news-comment-author" data-home-news-comment-author' +
          ' data-user-id="' + esc(profileId) + '" data-user-name="' + esc(name) +
          '" data-user-avatar="' + esc(avatar) + '">' +
          (avatar ? '<img src="' + esc(avatar) + '" alt="">' :
            '<span aria-hidden="true">' + esc((name || "И").charAt(0).toUpperCase()) + "</span>") +
          "<strong>" + esc(name) + "</strong></button>" +
        (comment.isMine && !comment.pending ? '<button type="button" class="chat-user-modal__news-comment-delete" data-home-comment-delete="' +
          esc(comment.id || "") + '" aria-label="Удалить комментарий" title="Удалить комментарий">×</button>' : "") +
        replyQuote + "<p>" + esc(comment.text || "") +
        (comment.pending ? '<small class="home-news-comment-pending-label">Отправка…</small>' : "") +
        '</p><span class="chat-user-modal__comment-reactions">' + commentReactionHtml +
          (comment.pending ? "" :
          '<button type="button" class="home-news-comment-reply-btn" data-home-news-add-reaction data-comment-id="' + esc(comment.id || "") + '" aria-label="Поставить реакцию на комментарий">☺</button>' +
          '<button type="button" class="home-news-comment-reply-btn" data-home-comment-reply="' + esc(comment.id || "") +
          '" aria-label="Ответить на комментарий">↩ Ответить</button>') +
        "</span></div>";
    }).join("") : '<p class="chat-user-modal__news-comments-empty">' + (feedback.commentsLoaded === false ? "Загружаем комментарии…" : "Комментариев пока нет") + "</p>";
    var replyPreview = activeReply
      ? '<span class="home-news-reply-preview"><span><strong>Ответ на ' + esc(activeReply.fromName || "Игрок") +
        '</strong><small>' + esc(String(activeReply.text || "").slice(0, 100)) +
        '</small></span><button type="button" data-home-comment-reply-cancel aria-label="Отменить ответ">×</button></span>'
      : "";
    var emojiPicker = '<span class="home-news-emoji-picker" hidden>' + HOME_COMMENT_EMOJIS.map(function (emoji) {
      return '<button type="button" data-home-comment-emoji="' + esc(emoji) + '" aria-label="Вставить ' + esc(emoji) + '">' + esc(emoji) + "</button>";
    }).join("") + "</span>";
    var toolsHtml = (newsModalMode === "club" && shareToken
          ? '<button type="button" class="home-friend-news-modal__event-copy" data-home-news-copy-event="' + esc(shareToken) +
            '" aria-label="Скопировать ссылку на новость" title="Скопировать ссылку">' +
            '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="11" height="11" rx="2"></rect><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"></path></svg>' +
            '</button>'
          : "") +
        (shareToken ? '<button type="button" class="home-friend-news-modal__event-copy" data-home-news-share-image aria-label="Поделиться карточкой" title="Поделиться"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m3.5 10 16-6.2c.6-.2 1.1.3.9.9l-4.5 15c-.2.7-1 .8-1.4.3l-4.1-5-6.8-3.5c-.7-.3-.7-1.2-.1-1.5Z" fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="m10.4 15 5.7-6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button>' : "");
    var portraitTools = newsModalMode === "club" && row.newsTitle && row.newsLines && row.newsLines.length && row.type !== "birthday";
    return {
      portraitTools: portraitTools && toolsHtml ? '<span class="home-news-portrait-tools">' + toolsHtml + '</span>' : "",
      actions: '<span class="home-friend-news-modal__action-row">' +
        (reactionButtons ? '<span class="chat-user-modal__news-actions">' + reactionButtons + '</span>' : '') +
        '<span class="home-friend-news-modal__action-controls">' +
        (newsModalMode === "club"
          ? '<span class="home-news-honors-slot" data-club-honors-nick="'+esc(row.actorNick||'')+'"></span>'
          : '<button type="button" class="chat-user-modal__news-comment-toggle' +
          (eventCommentsOpen[rowId] ? " chat-user-modal__news-comment-toggle--active" : "") +
          '" data-home-news-comments aria-label="Открыть комментарии">💬 <b aria-hidden="true">↓</b>' +
          (feedback.commentCount ? "<span>" + Number(feedback.commentCount) + "</span>" : "") +
        "</button>" +
        '<span class="home-friend-news-modal__action-meta">' + (profileCueHtml || "") + "</span>") +
        (portraitTools ? "" : toolsHtml) + "</span></span>",
      comments: '<span class="chat-user-modal__news-comments"' + (eventCommentsOpen[rowId] ? "" : " hidden") + ">" +
        '<span class="chat-user-modal__news-comments-list">' + commentsHtml + "</span>" +
        '<form class="chat-user-modal__news-comment-form" data-home-news-comment-form>' +
          replyPreview +
          '<span class="home-news-comment-input-wrap"><button type="button" class="home-news-comment-emoji-btn" data-home-comment-emoji-toggle aria-label="Выбрать смайл">☺</button>' +
          '<input type="text" maxlength="500" value="' + esc(draft) + '" placeholder="Написать комментарий…" aria-label="Комментарий к событию">' + emojiPicker + "</span>" +
          '<button type="submit"' + (eventCommentSubmitting[rowId] ? ' class="is-sending" disabled aria-busy="true">Отправка…' : '>Отправить') + '</button>' +
      "</form></span>",
    };
  }

  function focusHomeNewsCommentInput(eventId) {
    window.setTimeout(function () {
      Array.prototype.some.call(document.querySelectorAll("[data-home-news-comment-form]"), function (form) {
        var item = form.closest("[data-home-news-event-id]");
        if (!item || item.getAttribute("data-home-news-event-id") !== String(eventId || "")) return false;
        var input = form.querySelector("input");
        if (input) {
          input.focus();
          input.selectionStart = input.selectionEnd = input.value.length;
        }
        return true;
      });
    }, 0);
  }

  function insertHomeNewsCommentEmoji(input, emoji) {
    if (!input) return;
    var text = String(input.value || "");
    var start = typeof input.selectionStart === "number" ? input.selectionStart : text.length;
    var end = typeof input.selectionEnd === "number" ? input.selectionEnd : start;
    input.value = (text.slice(0, start) + emoji + text.slice(end)).slice(0, 500);
    input.selectionStart = input.selectionEnd = Math.min(start + emoji.length, input.value.length);
    input.dispatchEvent(new Event("input", { bubbles: true }));
    input.focus();
  }

  function clubTickerText(row) {
    var amount = Math.max(0, Number(row && row.prizeAmount) || 0);
    var actor = String(row && (row.newsTitle || row.actorNick) || "").trim();
    var tournament = String(row && row.tournamentName || "").trim();
    var place = Math.max(0, Number(row && row.tournamentPlace) || 0);
    var lines = Array.isArray(row && row.newsLines) ? row.newsLines : [];
    var source = lines.join(". ") || String(row && row.text || "");
    if (!place) {
      var placeMatch = source.match(/(?:Занял\s+)?(\d+)-е\s+место/i);
      if (placeMatch) place = Math.max(0, Number(placeMatch[1]) || 0);
    }
    if (!tournament) {
      var tournamentMatch = source.match(/в\s+турнире\s+(.+?)(?:\s+и\s+выиграл|,\s*выигрыш|[.]|$)/i);
      if (tournamentMatch) tournament = String(tournamentMatch[1] || "").trim();
    }
    if (!amount || !actor || !tournament) return String(row && row.text || "");
    return "+" + formatRub(amount) + " " + actor + " выиграл в " + tournament +
      (place ? " за " + place + "-е место" : "");
  }

  function eventHtml(row, ticker, isDayHero, clubTicker, artOccurrence, dayRank) {
    var isLastLonger = row && row._eventKind === "self-bet-result";
    var disqualifiedDay = eventDayKey(row && row.at).split("-").reverse().join(".");
    var disqualifiedNames = (window.POKER_CLUB_NEWS_DATA || {}).disqualifications || {};
    var isDisqualified = (disqualifiedNames[disqualifiedDay] || []).indexOf(String(row && row.actorNick || "").toLocaleLowerCase("ru").replace(/\s+/g, "")) !== -1;
    if (isDisqualified) isDayHero = false;
    var timeLabel = row.type === "birthday" && Number(row.upcomingDays) > 0
      ? "через " + Number(row.upcomingDays) + " дн."
      : relativeTime(row.at);
    var showCardTime = row.type !== "birthday" && newsModalMode !== "club";
    var linkedClubProfile = newsModalMode === "club" ? clubProfileForNick(row && row.actorNick) : null;
    var friendProfileKey = matchKey(row && row.actorNick);
    var linkedFriendProfile = newsModalMode === "friends"
      ? (friendProfileById[String(row && row.actorId || "").trim()] || friendProfileByNick[friendProfileKey] || null)
      : null;
    var linkedProfile = linkedClubProfile || linkedFriendProfile;
    // In club news only an exact, public nickname mapping may open a profile.
    // Snapshot actor ids can be stale, synthetic, or belong to another player.
    var eventPlayerId = newsModalMode === "club"
      ? String(linkedClubProfile && linkedClubProfile.id || "")
      : String(row && row.actorId || "");
    var avatar = String(linkedProfile && linkedProfile.avatar || row && row.actorAvatar || "").trim();
    var personalArt = isLastLonger ? "" : clubTicker
      ? clubNewsPersonalArt(row && row.actorNick)
      : clubNewsCardArt(row && row.actorNick, artOccurrence);
    var visualUrl = isLastLonger ? "./assets/last-longer-chip-transparent-v1.png" : (personalArt || avatar);
    var visualFallbackUrl = isLastLonger ? "" : personalArt
      ? (clubNewsPersonalArt(row && row.actorNick) || avatar)
      : "";
    if (personalArt.indexOf("/cooler-news-cutout.webp") !== -1) visualFallbackUrl = avatar;
    if (visualFallbackUrl === visualUrl) visualFallbackUrl = avatar && avatar !== visualUrl ? avatar : "";
    var inlineLook = !ticker && !isLastLonger && typeof window.pokerGarageNewsShowcaseHtml === "function"
      ? window.pokerGarageNewsShowcaseHtml(row, eventPlayerId, {featured:isDayHero,inline:true,nick:row.actorNick}) : "";
    var profilePortrait = !ticker && newsModalMode === "club" && !isLastLonger;
    var visual = inlineLook || (visualUrl && !profilePortrait
      ? '<img class="home-friend-news__avatar' + (personalArt ? ' home-friend-news__avatar--personal-art' : '') + '" src="' + esc(visualUrl) + '"' +
        (visualFallbackUrl ? ' data-news-image-fallback="' + esc(visualFallbackUrl) + '"' : '') +
        ' alt="" loading="lazy" decoding="async">'
      : eventIconSvg(row.type));
    if (profilePortrait) {
      visual = inlineLook + '<img class="home-news-stock-character" src="./assets/player-hall/salon-regular-768.webp" alt="" decoding="async">';
      var profileAvatar = linkedClubProfile && linkedClubProfile.profileAvatar;
      if (inlineLook && profileAvatar) visual += '<img class="home-news-profile-fallback" data-profile-avatar="' + esc(profileAvatar) + '" alt="">';
    }
    var playerStyle = row && row.playerAccent && row.playerRgb
      ? ' style="--friend-news-accent:' + esc(row.playerAccent) + ';--friend-news-rgb:' + esc(row.playerRgb) + '"'
      : "";
    var canResolveClubPlayer = newsModalMode === "club" && !!String(row && row.actorNick || "").trim();
    var canOpenProfile = !ticker && !!(eventPlayerId || canResolveClubPlayer);
    var profileLevel = Math.max(0, Number(linkedProfile && linkedProfile.level) || 0);
    var profileMetaHtml = !ticker && profileLevel
      ? '<span class="home-friend-news-modal__player-meta">Уровень ' + profileLevel + '</span>'
      : "";
    var poker21LinkedHtml = !ticker && linkedProfile && linkedProfile.poker21Linked
      ? '<span class="home-friend-news-modal__poker21-linked" title="Poker21 привязан" aria-label="Poker21 привязан">✓</span>'
      : "";
    var titleAmount = Math.max(0, Number(row && row.prizeAmount) || 0);
    var titleAmountHtml = !ticker && newsModalMode === "club" && titleAmount > 0
      ? '<span class="home-friend-news-modal__title-amount" style="--prize-size:' + Math.min(8.15, 91 / (formatRub(titleAmount).length + 1)) + 'cqw">+' + esc(formatRub(titleAmount)) + '</span>'
      : "";
    var playerAttrs = canOpenProfile
      ? ' data-home-news-player-id="' + esc(eventPlayerId) + '"' +
        ' data-home-news-player-name="' + esc(row.actorNick || "Игрок") + '"' +
        ' data-home-news-player-avatar="' + esc(avatar) + '"' +
        ' role="button" tabindex="0"'
      : "";
    var profileCue = canOpenProfile
      ? '<span class="home-friend-news-modal__profile-cue">' + (['ID400800'].includes(eventPlayerId) ? 'Профиль и образ' : 'Профиль') + ' <b aria-hidden="true">›</b></span>'
      : "";
    var winsCard = !ticker && newsModalMode === "club" && clubNewsTab === "wins" && !isLastLonger;
    var feedbackParts = winsCard ? {
      actions: '<span class="home-news-honors-slot" data-club-honors-nick="' + esc(row.actorNick || "") + '"></span>',
      portraitTools: "", comments: ""
    } : ticker || isLastLonger ? { actions: "", comments: "" } : eventFeedbackHtml(row, profileCue);
    var heroHeader = !ticker && isDayHero && !isLastLonger && newsModalMode === "club";
    var rewardTools = titleAmountHtml && (feedbackParts.portraitTools || (winsCard && row.newsTitle && row.newsLines?.length && row.type !== "birthday"));
    var structuredText = isLastLonger && !ticker
      ? '<span class="home-friend-news-modal__last-longer-line"><b>Ластлонгер</b> · ' + esc(row.newsTitle || row.actorNick || "Игрок") +
        ' · ' + esc(row.lastLongerTitle || "Турнир") + ' · ' + esc(formatRub(row.lastLongerStake)) +
        ' → ' + esc(formatRub(row.lastLongerPayout)) + ' · ' + esc(String(row.lastLongerParticipants)) + ' уч.</span>'
      : row && row.newsTitle && Array.isArray(row.newsLines) && row.newsLines.length
      ? '<span class="home-friend-news-modal__player-title">' + (heroHeader ? '<span class="home-news-hero-identity">' : "") + '<span class="home-friend-news-modal__player-name">' + esc(row.newsTitle) + '</span>' +
        (row.type === "birthday" ? profileMetaHtml : "") +
        (!ticker ? '<small data-news-admin-telegram="' + esc(eventPlayerId) + '" style="font-size:0.5em;color:#aac5d7;margin-left:8px"></small>' : '') +
        poker21LinkedHtml + (heroHeader ? "</span>" : "") + (rewardTools ? "" : !ticker && isDayHero && !isLastLonger
          ? '<span class="home-friend-news-modal__hero-reward">' + titleAmountHtml + '<span class="home-friend-news-modal__day-hero home-friend-news-modal__day-hero--inline">ГЕРОЙ ДНЯ</span></span>'
          : titleAmountHtml) + '</span>' +
        (rewardTools && heroHeader
          ? '<span class="home-news-hero-meta">' + profileMetaHtml + '<span class="home-news-hero-tag">Герой дня</span></span>'
          : row.type === "birthday" ? "" : profileMetaHtml) +
        '<span class="home-friend-news-modal__event-lines">' + row.newsLines.map(function (line, index) {
          if (titleAmountHtml && row.tournamentName && index === 0 && row.tournamentPlace > 0) {
            line = row.tournamentPlace + "-е место · " + row.tournamentName;
          }
          if (titleAmountHtml) line = line.replace(/^\+1 ачивка «([^»]+)»:/, "$1 ·");
          return "<strong>" + eventTextHtml(line) + "</strong>";
        }).join("") + "</span>"
      : "<strong>" + eventTextHtml(row.text) + "</strong>";
    var feedbackId = ticker ? "" : feedbackEventId(row);
    var shareToken = ticker ? "" : clubNewsEventShareToken(feedbackId);
    return '<span class="' + (ticker ? "home-friend-news__slide" : "home-friend-news-modal__item") +
      ' home-friend-news-event--' + esc(row.type) +
      (isDisqualified ? " home-friend-news-event--disqualified" : "") +
      (heroHeader ? " home-friend-news-event--featured-hero" : "") +
      (isLastLonger ? " home-friend-news-event--last-longer" : "") +
      (!ticker && !winsCard && eventCommentsOpen[feedbackId] ? " home-friend-news-modal__item--comments-open" : "") +
      (dayRank >= 10 ? " awards-double-rank" : "") +
      (dayRank && rewardTools ? '" data-day-rank="' + dayRank : "") +
      '" data-home-news-target="' + esc(!ticker && (eventPlayerId || canResolveClubPlayer) ? "" : row.target || "") + '"' +
      (ticker ? "" : ' data-home-news-event-id="' + esc(feedbackEventId(row)) + '"') +
      (shareToken ? ' data-home-news-share-token="' + esc(shareToken) + '"' : "") + playerAttrs + playerStyle + ">" +
      '<span class="' + (ticker ? "home-friend-news__event-icon" : "home-friend-news-modal__icon") +
      ' home-friend-news--' + esc(row.type) + (visualUrl ? " home-friend-news__event-icon--avatar" : "") + (inlineLook ? " home-friend-news-modal__icon--showcase" : "") +
      '" aria-hidden="' + (inlineLook || (!ticker && isDayHero) ? 'false' : 'true') + '">' + visual +
      "</span>" +
      '<span class="' + (ticker ? "home-friend-news__event-text" : "home-friend-news-modal__copy") + '">' +
      (ticker ? eventTextHtml(clubTicker ? clubTickerText(row) : row.text) :
        '<span data-home-news-read-id="' + esc(row.id) + '">' + (rewardTools ? '<span class="home-news-reward-actions">' + titleAmountHtml + feedbackParts.portraitTools + "</span>" : "") + structuredText + "</span>" +
        (row.image ? '<img class="chat-user-modal__wall-image" src="' + esc(row.image) + '" alt="Фото к записи" loading="lazy">' : "") +
        (showCardTime && !isLastLonger ? "<small>" + esc(timeLabel) + "</small>" : "") +
        feedbackParts.actions) +
      "</span>" + (rewardTools ? "" : feedbackParts.portraitTools || "") + feedbackParts.comments + (isDisqualified ? '<span class="home-news-disqualified-stamp">Дисквалифицирован</span>' : "") + "</span>";
  }

  function modalEventsHtml(rows) {
    var groups = [];
    (rows || []).forEach(function (row) {
      var day = eventDayKey(row && row.at);
      var group = groups.length ? groups[groups.length - 1] : null;
      if (!group || group.day !== day) {
        group = { day: day, at: row && row.at, rows: [] };
        groups.push(group);
      }
      group.rows.push(row);
    });
    return groups.map(function (group, groupIndex) {
      var count = group.rows.length;
      var mod10 = count % 10;
      var mod100 = count % 100;
      var countWord = mod10 === 1 && mod100 !== 11 ? "запись" : (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14) ? "записи" : "записей");
      var clubHero = clubDayHero(group.at);
      var dayHero = group.rows.filter(function (row) {
        return clubHero && matchKey(row && row.actorNick) === matchKey(clubHero.nick) &&
          Math.max(0, Number(row && row.prizeAmount) || 0) > 0;
      }).sort(function (a, b) {
        return (Number(b && b.prizeAmount) || 0) - (Number(a && a.prizeAmount) || 0);
      })[0];
      var ranked = newsModalMode === "club" && clubNewsTab === "wins" && clubWinsDayTab !== "heroes";
      var prizeRows = ranked ? group.rows.filter(function (row) {
        return row.prizeAmount > 0 && row.newsTitle && row.newsLines?.length && row.type !== "birthday" && row !== dayHero;
      }).sort(function (a,b) { return b.prizeAmount - a.prizeAmount; }) : [];
      if (ranked && dayHero) prizeRows.unshift(dayHero);
      var artOccurrenceBySlug = {};
      var dayEventsHtml = group.rows.map(function (row) {
        var artSlug = CLUB_NEWS_CARD_ART_BY_NICK[matchKey(row && row.actorNick)] || "";
        var artOccurrence = artSlug ? (artOccurrenceBySlug[artSlug] || 0) : 0;
        if (artSlug) artOccurrenceBySlug[artSlug] = artOccurrence + 1;
        return eventHtml(row, false, row === dayHero, false, artOccurrence, prizeRows.indexOf(row) + 1);
      }).join("");
      var dayTotalHtml = "";
      if (newsModalMode === "club" && clubNewsTab === "wins") {
        var totalRows = clubWinsDayTab === "heroes" ? clubEvents.filter(function (row) {
          return eventDayKey(row && row.at) === group.day;
        }) : group.rows;
        var dayTotal = totalRows.reduce(function (sum, row) {
          var amount = Number(row && row.prizeAmount);
          return sum + (Number.isFinite(amount) && amount > 0 ? Math.round(amount * 100) : 0);
        }, 0) / 100;
        if (dayTotal > 0) dayTotalHtml = ' · <strong>' + esc(dayTotal.toLocaleString("ru-RU", { maximumFractionDigits: 2 }) + " ₽") + '</strong>';
      }
      return '<section class="home-friend-news-modal__day-group">' +
        (ranked && groupIndex === 0 ? clubWinsDayTabsHtml(count + ' ' + countWord + dayTotalHtml) :
          (groupIndex === 0 ? clubWinsDayTabsHtml() : "") +
          '<div class="home-friend-news-modal__date"><span>' + esc(eventDateLabel(group.at, true)) +
          ' <small>(' + count + ' ' + countWord + ')</small>' + dayTotalHtml + '</span></div>') +
        '<div class="home-friend-news-modal__day-events">' +
          dayEventsHtml +
        "</div>" +
      "</section>";
    }).join("");
  }

  function showIndex(index, animate) {
    var track = el("homeFriendNewsTrack");
    var ticker = el("homeFriendNewsOpen");
    if (!track || !events.length) return;
    activeIndex = (index + events.length) % events.length;
    if (ticker) {
      var active = events[activeIndex] || {};
      ticker.setAttribute("data-news-type", String(active.type || "empty"));
      if (active.playerAccent && active.playerRgb) {
        ticker.style.setProperty("--friend-news-accent", active.playerAccent);
        ticker.style.setProperty("--friend-news-rgb", active.playerRgb);
      } else {
        ticker.style.removeProperty("--friend-news-accent");
        ticker.style.removeProperty("--friend-news-rgb");
      }
    }
    if (!animate) track.classList.add("home-friend-news__track--instant");
    track.style.transform = "translateY(-" + (activeIndex * 100) + "%)";
    if (!animate) requestAnimationFrame(function () { track.classList.remove("home-friend-news__track--instant"); });
  }

  function startRotation() {
    clearInterval(rotateTimer);
    if (events.length < 2) return;
    rotateTimer = setInterval(function () { showIndex(activeIndex + 1, true); }, ROTATE_MS);
  }

  function showClubIndex(index, animate) {
    var track = el("homeClubNewsTrack");
    var ticker = el("homeClubNewsOpen");
    if (!track || !clubTickerEvents.length) return;
    clubActiveIndex = (index + clubTickerEvents.length) % clubTickerEvents.length;
    var active = clubTickerEvents[clubActiveIndex] || {};
    if (ticker) {
      ticker.setAttribute("data-news-type", String(active.type || "empty"));
      if (active.playerAccent && active.playerRgb) {
        ticker.style.setProperty("--friend-news-accent", active.playerAccent);
        ticker.style.setProperty("--friend-news-rgb", active.playerRgb);
      } else {
        ticker.style.removeProperty("--friend-news-accent");
        ticker.style.removeProperty("--friend-news-rgb");
      }
    }
    if (!animate) track.classList.add("home-friend-news__track--instant");
    track.style.transform = "translateY(-" + (clubActiveIndex * 100) + "%)";
    if (!animate) requestAnimationFrame(function () { track.classList.remove("home-friend-news__track--instant"); });
  }

  function renderClubNews() {
    var root = el("homeClubNews");
    var track = el("homeClubNewsTrack");
    var label = el("homeClubNewsLabel");
    if (!root || !track) return;
    var latestDayKey = clubAvailableWinDayKeys(clubEvents)[0] || "";
    var todayKey = clubTodayDayKey();
    var todayBirthdays = clubEvents.filter(function (row) {
      return row && row.type === "birthday" && eventDayKey(row.at) === todayKey;
    });
    var latestRows = latestDayKey ? clubEvents.filter(function (row) {
      return eventDayKey(row && row.at) === latestDayKey;
    }) : clubEvents.filter(function (row) {
      return todayBirthdays.indexOf(row) === -1;
    });
    var displayRows = todayBirthdays.concat(latestRows);
    // Keep the generated/cached rows visible while the live sources refresh.
    // The network requests finish at different times, so hiding an already
    // usable first item behind the global loading state makes the ticker feel
    // much slower than it really is.
    var showLoading = clubNewsLoading && !clubNewsLoaded && !displayRows.length;
    if (!displayRows.length) {
      displayRows = [{
        id: showLoading ? "club-loading" : "club-empty",
        type: "empty",
        text: showLoading ? "Загрузка новостей клуба…" : "За последний игровой день новостей клуба нет",
        at: "",
      }];
    }
    clubTickerEvents = displayRows;
    if (label) {
      var labelDate = displayRows.map(function (row) { return row && row.at; }).find(function (value) {
        return eventTime(value) > 0;
      });
      label.textContent = "Новости клуба" + (labelDate ? " · " + eventDateLabel(labelDate, false) : "");
    }
    root.hidden = false;
    root.classList.toggle("home-club-news--loading", showLoading);
    if (showLoading) {
      track.innerHTML = '<span class="home-club-news__loading" role="status" aria-live="polite">' +
        '<span class="home-club-news__loading-spinner" aria-hidden="true"></span>' +
        '<span>Загрузка новостей клуба…</span></span>';
    } else {
      track.innerHTML = displayRows.map(function (row) { return eventHtml(row, true, false, true); }).join("");
    }
    showClubIndex(0, false);
    clearInterval(clubRotateTimer);
    if (displayRows.length > 1) {
      clubRotateTimer = setInterval(function () { showClubIndex(clubActiveIndex + 1, true); }, ROTATE_MS);
    }
  }

  function render() {
    updateFriendNewsBadges();
    var modal = el("homeFriendNewsModal");
    if (modal && !modal.hidden) renderModalList(activeModalEvents());
  }

  var adminNewsTelegramCache = {};
  var adminNewsTelegramAuth = "";
  var adminNewsTelegramLoading = false;
  var adminNewsTelegramDenied = false;
  function loadAdminNewsTelegram() {
    if (typeof pokerApiHasCredential === "function" && !pokerApiHasCredential()) return;
    var auth = authSuffix();
    if (adminNewsTelegramAuth !== auth) {
      adminNewsTelegramAuth = auth;
      adminNewsTelegramCache = {};
      adminNewsTelegramDenied = false;
    }
    var nodes = Array.prototype.slice.call(document.querySelectorAll("[data-news-admin-telegram]"));
    nodes.forEach(function (node) { node.textContent = adminNewsTelegramCache[node.dataset.newsAdminTelegram] || ""; });
    if (adminNewsTelegramDenied || adminNewsTelegramLoading) return;
    var ids = Array.from(new Set(nodes.map(function (node) { return node.dataset.newsAdminTelegram; }))).filter(function (id) {
      return /^(ID\d+|tg_\d+)$/.test(id) && !Object.prototype.hasOwnProperty.call(adminNewsTelegramCache, id);
    }).slice(0, 100);
    if (!ids.length) return;
    adminNewsTelegramLoading = true;
    fetch(apiBase() + "/api/users" + auth, {
      method: "POST", cache: "no-store", headers: { "Content-Type": "application/json" },
      body: JSON.stringify(typeof pokerApiAuthJsonBody === "function" ? pokerApiAuthJsonBody({ action: "admin-news-telegram", ids: ids }) : { action: "admin-news-telegram", ids: ids })
    }).then(function (response) {
      if (response.status === 403 || response.status === 401) { if (auth === authSuffix()) adminNewsTelegramDenied = true; return null; }
      return response.ok ? response.json() : null;
    }).then(function (data) {
      if (auth !== authSuffix() || !data || !data.ok) return;
      ids.forEach(function (id) { adminNewsTelegramCache[id] = data.usernames && data.usernames[id] || ""; });
      document.querySelectorAll("[data-news-admin-telegram]").forEach(function (node) { node.textContent = adminNewsTelegramCache[node.dataset.newsAdminTelegram] || ""; });
    }).catch(function () {}).then(function () { adminNewsTelegramLoading = false; });
  }
  // Keep decoded images, focused controls and cards in place when asynchronous
  // profile/feedback responses update the same feed. Replacing innerHTML on
  // each response used to restart image rendering and discard comment drafts.
  function patchNewsList(list, html) {
    if (list.__newsMarkup === html) {
      if (typeof window.pokerHydrateGarageNews === "function") window.pokerHydrateGarageNews(list);
      return;
    }
    var template = document.createElement("template");
    template.innerHTML = html;
    function key(node) {
      return node.nodeType === 1 ? node.getAttribute("data-home-news-event-id") || (node.hasAttribute("data-showcase-news") ? "showcase:" + (node.getAttribute("data-showcase-nick") || node.getAttribute("data-showcase-news")) : "") || node.id || "" : "";
    }
    function compatible(before, after) {
      return before && before.nodeType === after.nodeType && before.nodeName === after.nodeName && key(before) === key(after) &&
        !(after.dataset?.showcaseNews && before.dataset.showcaseNews !== after.dataset.showcaseNews);
    }
    function children(parent, next) {
      var keyed = Object.create(null);
      Array.prototype.forEach.call(parent.childNodes, function (node) {
        var id = key(node);
        if (id) (keyed[id] || (keyed[id] = [])).push(node);
      });
      var cursor = parent.firstChild;
      Array.prototype.forEach.call(next.childNodes, function (desired) {
        var candidates = keyed[key(desired)];
        var current = key(desired) ? candidates && candidates.shift() : cursor;
        if (!compatible(current, desired)) {
          current = desired.cloneNode(true);
          parent.insertBefore(current, cursor);
        } else {
          if (current !== cursor) parent.insertBefore(current, cursor);
          if (current.nodeType === 3) {
            if (current.nodeValue !== desired.nodeValue) current.nodeValue = desired.nodeValue;
          } else if (current.nodeType === 1 && !current.isEqualNode(desired)) {
            // Saved-look canvases are hydrated separately; a feed refresh must
            // preserve their pixels, visibility and observer state.
            if (current.hasAttribute("data-showcase-news")) {
              current.classList.toggle("garage-showcase--day-hero", desired.classList.contains("garage-showcase--day-hero"));
              cursor = current.nextSibling;
              return;
            }
            if (current.dataset.profileAvatar && current.dataset.profileAvatar === desired.dataset.profileAvatar) {
              cursor = current.nextSibling;
              return;
            }
            var keepHonors = current.hasAttribute("data-club-honors-nick") &&
              current.getAttribute("data-club-honors-nick") === desired.getAttribute("data-club-honors-nick");
            Array.prototype.slice.call(current.attributes).forEach(function (attr) {
              if (!desired.hasAttribute(attr.name) && !(attr.name === "open" && current.hasAttribute("data-month-ranking"))) current.removeAttribute(attr.name);
            });
            Array.prototype.forEach.call(desired.attributes, function (attr) {
              if (current.getAttribute(attr.name) !== attr.value) current.setAttribute(attr.name, attr.value);
            });
            // These values are maintained by the user or the separate admin
            // lookup, not by the feed's HTML snapshot.
            if (!keepHonors && !/^(INPUT|TEXTAREA)$/.test(current.nodeName) &&
                !(current.hasAttribute("data-news-admin-telegram") && !desired.textContent)) children(current, desired);
          }
        }
        cursor = current.nextSibling;
      });
      while (cursor) {
        var obsolete = cursor;
        cursor = cursor.nextSibling;
        parent.removeChild(obsolete);
      }
    }
    children(list, template.content);
    list.__newsMarkup = html;
    var summary = list.querySelector(".awards-nav > span");
    if (summary && summary.clientWidth && summary.scrollWidth > summary.clientWidth) {
      summary.style.fontSize = (3.3 * summary.clientWidth / summary.scrollWidth - 0.05) + "cqw";
    }
    if (typeof window.pokerHydrateGarageNews === "function") window.pokerHydrateGarageNews(list);
  }

  window.pokerOpenPrizeRanking = function (navigation, initialData, fetchPrizes, initialPeriod = 0, feedLink) {
    if (el("clubPrizeRanking")) return;
    const panel = document.createElement("dialog");
    panel.id = "clubPrizeRanking";
    panel.setAttribute("aria-label", "Рейтинг по призовым");
    panel.innerHTML = '<header class="club-feed-bar">' +
      '<button type="button" class="club-feed-copy" data-prize-copy aria-label="Скопировать ссылку на рейтинг" title="Скопировать ссылку на рейтинг"></button></header>' +
      '<div class="prize-periods"><nav aria-label="Период рейтинга">' +
      ["Месяц", "Год", "Всё время"].map((label, i) =>
        '<button type="button" data-prize-period="' + i + '" aria-pressed="' + (i === initialPeriod) + '">' + label + '</button>'
      ).join("") + '</nav></div>' +
      '<div class="prize-caption" role="status"></div>' +
      '<div class="prize-scroll" tabindex="0"></div><footer hidden></footer>';
    panel.querySelector("header").prepend(navigation);
    document.body.appendChild(panel);
    const list = panel.querySelector(".prize-scroll");
    const caption = panel.querySelector(".prize-caption");
    const footer = panel.querySelector("footer");
    const buttons = panel.querySelectorAll("[data-prize-period]");
    const month = new Date(Date.now() + 10800000).toISOString().slice(0, 7);
    const year = month.slice(0, 4);
    const rubles = new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 0 });
    let period = initialPeriod, data, identity = [], standings = [];

    const crown = `<svg class="prize-crown" aria-hidden="true" viewBox="0 0 72 44">
      <defs><linearGradient id="wins-gold"><stop stop-color="#995315"/><stop offset=".18" stop-color="#ffdf72"/>
      <stop offset=".34" stop-color="#9e5712"/><stop offset=".55" stop-color="#fffad2"/>
      <stop offset=".76" stop-color="#eea82a"/><stop offset="1" stop-color="#9c570e"/></linearGradient></defs>
      <g fill="url(#wins-gold)" stroke="#ffecac" stroke-width="1">
      <path d="M12 34 6 13Q28 37 36 6Q44 37 66 13L60 34Q36 30 12 34Z"/>
      <path d="M12 36Q36 32 60 36L59 41Q36 37 13 41Z"/>
      <circle cx="6" cy="12" r="3"/><circle cx="36" cy="6" r="4.5"/><circle cx="66" cy="12" r="3"/></g></svg>`;
    // Fine engraved lines sit behind the live garage canvases.
    const engraving = `<svg class="prize-spade" viewBox="0 0 120 152" aria-hidden="true" fill="none" stroke="currentColor">
      <path d="M60 2C48 34 2 49 2 92Q4 140 57 115L42 148H78L63 115Q116 140 118 92C118 49 72 34 60 2Z" stroke-width=".55"/>
      <g stroke-width=".24">${Array.from({length:28}, (_,i) =>
        `<path d="M60 2C${50+i} ${40+i} ${-15+i*2} ${47+i*3} 60 124M60 2C${70-i} ${40+i} ${135-i*2} ${47+i*3} 60 124"/>`
      ).join("")}</g></svg>`;

    function amount(row) {
      return rubles.format(row.total / 100) + " ₽";
    }

    function medals(row) {
      return '<span class="prize-medals">' + row.medals.map((count, i) =>
        '<span aria-label="' + (i + 1) + ' место, раз: ' + count + '">' + count + '</span>'
      ).join("") + '</span>';
    }

    function line(row, own) {
      return '<span class="prize-row"><b>' + row.rank + '</b><span><strong>' +
        (own ? '<i>Ты</i> ' : "") + esc(row.nick) + '</strong>' + medals(row) +
        '</span><b>' + amount(row) + '</b></span>';
    }

    function personal() {
      const me = identity.map(key => standings.find(row => row.key === key || row.aliases.includes(key))).find(Boolean);
      footer.hidden = !me;
      footer.innerHTML = me ? '<button type="button" data-prize-me aria-label="Перейти к своему месту">' +
        line(me, true) + '</button>' : "";
      footer.onclick = me ? () => {
        const index = standings.indexOf(me);
        const target = index < 3 ? list.querySelectorAll(".prize-leader")[index] :
          list.querySelectorAll(".prize-row")[index - 3];
        target.scrollIntoView({block: "center", behavior: "instant"});
        if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          target.animate([{backgroundColor:"#af792457"}, {backgroundColor:"transparent"}], {duration:1050});
        }
      } : null;
    }

    function render() {
      buttons.forEach((b, i) => b.setAttribute("aria-pressed", String(i === period)));
      if (!data) return;
      const prefix = [month, year, ""][period];
      standings = [];
      for (const player of data.players) {
        const row = { ...player, total: 0, medals: [0, 0, 0] };
        for (const [date, counts] of Object.entries(player.months)) {
          if (!date.startsWith(prefix)) continue;
          row.total += counts[0];
          for (let i = 0; i < 3; i++) row.medals[i] += counts[i + 1];
        }
        if (row.total) standings.push(row);
      }
      standings.sort((a,b) => b.total - a.total || a.nick.localeCompare(b.nick, "ru"));
      standings.forEach((row,i) => {
        row.rank = i && row.total === standings[i-1].total ? standings[i-1].rank : i + 1;
      });
      caption.textContent = "";
      const podium = standings.slice(0, 3).map(row => {
        const art = clubNewsPersonalArt(row.nick) || "./assets/player-hall/salon-regular-384.webp";
        return '<div class="prize-leader" data-place="' + row.rank + '">' +
          (row.rank === 1 ? crown : "") +
          '<div class="prize-stage">' + engraving + '<img data-profile-avatar="' + esc(art) + '" alt=""><b>' + row.rank + '</b></div>' +
          '<strong>' + esc(row.nick) + '</strong><small>' + amount(row) + '</small>' + medals(row) + '</div>';
      }).join("");
      list.scrollTop = 0;
      list.innerHTML = standings.length ? '<div class="prize-podium">' + podium + '</div>' +
        '<div class="prize-columns">Игроки · ' + standings.length + '<span>Призовые</span></div>' +
        standings.slice(3).map(row => line(row, false)).join("") :
        '<p>За этот период пока нет призовых.</p>';
      personal();
      const podiumNode = list.firstElementChild;
      if (!standings.length) return;
      function showFallback(stage) {
        const image = stage.querySelector("img[data-profile-avatar]");
        if (image && !image.hasAttribute("src")) image.src = image.dataset.profileAvatar;
      }
      requestAnimationFrame(() => {
        if (!panel.open || !list.contains(podiumNode)) return;
        Promise.resolve(window.pokerEnsureScriptDomains?.(["news-portraits"])).then(() => {
          if (!panel.open || !list.contains(podiumNode)) return;
          podiumNode.querySelectorAll(".prize-stage").forEach((stage, i) => {
            const nick = standings[i].nick;
            const garage = window.pokerGarageNewsShowcaseHtml?.({}, clubProfileForNick(nick)?.id, {inline:true, nick});
            if (garage && window.pokerHydrateGarageNews) stage.querySelector("img").insertAdjacentHTML("beforebegin", garage);
            else showFallback(stage);
          });
          window.pokerHydrateGarageNews?.(list);
        }).catch(() => {
          if (panel.open && list.contains(podiumNode)) podiumNode.querySelectorAll(".prize-stage").forEach(showFallback);
        });
      });
    }

    async function load(pending = fetchPrizes()) {
      caption.textContent = "Загружаем результаты…";
      list.innerHTML = "";
      try {
        data = await pending;
        if (!data) throw Error("ranking");
        if (panel.open) render();
      } catch {
        data = null;
        caption.textContent = "Не удалось загрузить рейтинг";
        list.innerHTML = '<button type="button" data-prize-retry>Повторить</button>';
      }
    }

    const copy = panel.querySelector("[data-prize-copy]");
    let resetCopy;
    copy.onclick = async () => {
      const link = feedLink("club_prizes_" + ["month", "year", "all"][period]);
      try {
        if (window.pokerCopyTextToClipboard) {
          if (!await window.pokerCopyTextToClipboard(link)) throw Error();
        } else await navigator.clipboard.writeText(link);
        copy.classList.add("copied");
        copy.setAttribute("aria-label", "Ссылка скопирована");
        clearTimeout(resetCopy);
        resetCopy = setTimeout(() => {
          copy.classList.remove("copied");
          copy.setAttribute("aria-label", copy.title);
        }, 1600);
      } catch {
        window.prompt("Скопируй ссылку на рейтинг", link);
      }
    };
    panel.addEventListener("click", event => {
      const tab = event.target.closest("[data-prize-period]");
      if (tab) {
        period = Number(tab.dataset.prizePeriod);
        render();
      } else if (event.target.closest("[data-prize-close]")) panel.close();
      else if (event.target.closest("[data-prize-retry]")) load();
    });
    panel.addEventListener("close", () => panel.remove(), {once:true});
    panel.showModal();
    load(initialData);
    Promise.resolve().then(() => window.loadCurrentProfileUserInfo?.()).then(info => {
      if (!panel.open || !info?.ok || info.bound === false) return;
      identity = [info.tournamentRatingNick, info.pokerPlusNickname, info.poker21Nickname, info.ratingNick]
        .filter(Boolean).map(n => n.trim().toLowerCase());
      personal();
    }).catch(() => {});
  };

  function renderModalList(rows, force) {
    var modal = el("homeFriendNewsModal");
    if (modal && modal.hidden && !force) return;
    setTimeout(observeFriendNewsRead, 0);
    setTimeout(loadAdminNewsTelegram, 0);
    var list = el("homeFriendNewsList");
    if (!list) return;
    var heroStandings = clubCurrentMonthHeroStandings();
    if (newsModalMode === "club" && clubNewsTab === "wins") loadDayHeroPush();
    var achievementPromo = newsModalMode === "club" && clubNewsTab === "wins"
      ? '<aside class="home-friend-news-modal__achievement-promo awards-header" aria-label="Награда за достижение Герой дня">' +
          '<img class="home-friend-news-modal__achievement-promo-art" src="./assets/achievement-trophy-day-hero-v2.webp" alt="" aria-hidden="true" fetchpriority="high">' +
          '<span class="home-friend-news-modal__achievement-promo-content"><b>ГЕРОЙ ДНЯ В ' + esc(clubHeroMonthPrepositionLabel().toUpperCase()) + '</b>' +
          '<strong>' + ([11, 12].includes(clubCurrentHeroMonth().month) && clubCurrentHeroMonth().year === 2026 ? '30 000' : clubCurrentHeroMonth().month === 10 && clubCurrentHeroMonth().year === 2026 ? '35 000' : clubCurrentHeroMonth().month === 9 && clubCurrentHeroMonth().year === 2026 ? '25 000' : '15 000') + ' ₽</strong>' +
          '<small class="home-friend-news-modal__achievement-promo-leader">' + (heroStandings[0] ? clubHeroStandingHtml(heroStandings[0]) : 'Награда лидеру месяца') + '</small></span>' +
          '<span class="home-friend-news-modal__achievement-promo-side">' +
          (heroStandings[1] ? '<small class="home-friend-news-modal__achievement-promo-runner">2-е место ' + clubHeroStandingHtml(heroStandings[1], true) + '</small>' : '') +
          '<button type="button" class="home-friend-news-modal__achievement-promo-action" data-home-news-achievements-open aria-label="К победам"></button></span>' +
        '<div class="awards-bell"><label title="Уведомления о героях дня">' +
          '<svg viewBox="0 0 28 28" aria-hidden="true" fill="currentColor">' +
          '<path d="M12.4 5a1.6 1.6 0 1 1 3.2 0v.8c3.5.8 5.3 3.6 5.3 7.7 0 2.4.7 3.7 2 5.1.7.9.2 2.1-1 2.1H6.1c-1.2 0-1.7-1.2-1-2.1 1.3-1.4 2-2.7 2-5.1 0-4.1 1.8-6.9 5.3-7.7zM11 22h6a3.1 3.1 0 0 1-6 0"/>' +
          '<path class="bell-mute" d="M4 4l20 20" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg>' +
          '<input type="checkbox" role="switch" data-day-hero-push aria-label="Пуши о героях дня"' +
          (dayHeroPushEnabled === true ? ' checked' : '') + (dayHeroPushBusy || dayHeroPushEnabled === null ? ' disabled' : '') + '></label>' +
          '<button type="button" class="awards-copy" data-copy-wins-link aria-label="Скопировать ссылку на победы" title="Скопировать ссылку">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v10a1 1 0 0 0 1 1h1"/></svg></button>' +
          '</div>' +
          '<button type="button" class="awards-heroes" aria-pressed="' + (clubWinsDayTab === "heroes") + '" data-club-wins-day="heroes">Герои ' + esc(clubHeroMonthLabel()) + ' <b>›</b></button>' + '</aside>' + (dayHeroPushError ? '<small role="status">' + esc(dayHeroPushError) + '</small>' : '')
      : "";
    var hasRealRows = Array.isArray(rows) && rows.some(function (row) { return row && row.id !== "empty"; });
    var activeClubLoading = newsModalMode === "club" &&
      (clubNewsTab === "wall"
        ? (clubWallLoading && !hasRealRows)
        : (clubNewsLoading && !clubNewsLoaded && !hasRealRows));
    if (activeClubLoading) {
      var skeletonAt = clubEvents[0] && clubEvents[0].at ||
        (clubTournamentDayKey() ? clubTournamentDayKey() + "T12:00:00" : new Date().toISOString());
      patchNewsList(list, achievementPromo + '<section class="home-friend-news-modal__day-group" aria-busy="true">' +
        '<div class="home-friend-news-modal__date"><span>' + esc(eventDateLabel(skeletonAt, true)) + '</span></div>' +
        clubWinsDayTabsHtml() +
        '<div class="home-friend-news-modal__skeleton" role="status" aria-label="Загружаем записи">' +
          '<span></span><span></span><span></span></div></section>');
      return;
    }
    if (newsModalMode === "friends" && friendNewsLoading && !friendNewsLoaded && !hasRealRows) {
      patchNewsList(list, '<div class="home-friend-news-modal__loading" role="status">' +
        '<span aria-hidden="true"></span><strong>' +
          (newsModalMode === "club" ? "Загружаем новости клуба…" : "Загружаем новости всех друзей…") +
        '</strong><small>Собираем результаты и достижения игроков</small></div>');
      return;
    }
    var snapshot = Array.isArray(rows) ? rows.slice() : [];
    if (!snapshot.length && newsModalMode === "club" && clubNewsTab === "wins") achievementPromo += clubWinsDayTabsHtml();
    var wallInvite = newsModalMode === "club" && clubNewsTab === "wall"
      ? '<div class="home-friend-news-modal__wall-invite">Добавьте запись у себя на стене, чтобы она отобразилась в новостях клуба. ' +
          '<button type="button" data-club-news-write>Написать</button></div>' : "";
    var emptyClubWall = newsModalMode === "club" && clubNewsTab === "wall" && !snapshot.length;
    var emptyClubWallHtml = emptyClubWall
      ? '<section class="home-friend-news-modal__day-group"><div class="home-friend-news-modal__date"><span>' +
          esc(eventDateLabel(clubEvents[0] && clubEvents[0].at, true)) + '</span></div>' +
          '<div class="home-friend-news-modal__empty"><span aria-hidden="true">✎</span><strong>Записей за этот день пока нет</strong></div></section>'
      : "";
    patchNewsList(list, achievementPromo + emptyClubWallHtml + (!emptyClubWall && snapshot[0] && snapshot[0].id === "empty"
      ? '<div class="home-friend-news-modal__empty"><span aria-hidden="true">♣</span><strong>Новостей пока нет</strong><small>Здесь появятся личные записи, повышения уровня, выигрыши, дни рождения и новые ачивки друзей.</small></div>'
      : (!emptyClubWall ? modalEventsHtml(snapshot) : "")) + wallInvite);
    if (modal && !modal.hidden && newsModalMode === "club" && clubNewsTab === "wins" &&
        clubWinsDayTab === "latest" && snapshot.some(function (row) {
          return row.prizeAmount > 0 && eventDayKey(row.at) === winCalendar()[0];
        })) window.pokerMarkWinsSeen?.();
    if(newsModalMode === "club" && window.pokerHydrateClubHonorsBadges)window.pokerHydrateClubHonorsBadges(list);
    window.setTimeout(focusPendingClubNewsEvent, 0);
  }

  function activeModalEvents() {
    return newsModalMode === "club" ? (clubNewsTab === "wall" ? clubWallEvents : clubWinsEventsForTab(clubEvents)) : events;
  }

  function feedbackEventId(row) {
    var ownId = String(row && row.id || "");
    if (newsModalMode !== "friends" || !row || !clubEvents.length) return ownId;
    var rowText = String(row.text || "").trim();
    var rowActor = matchKey(row.actorNick);
    var rowTime = eventTime(row.at);
    var linked = clubEvents.find(function (candidate) {
      if (!candidate || String(candidate.text || "").trim() !== rowText) return false;
      if (rowActor && matchKey(candidate.actorNick) !== rowActor) return false;
      return eventTime(candidate.at) === rowTime;
    });
    return String(linked && linked.id || ownId);
  }

  function clubNewsEventShareToken(value) {
    var source = String(value || "");
    if (!source) return "";
    var hash = 2166136261;
    for (var i = 0; i < source.length; i += 1) {
      hash ^= source.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    return (hash >>> 0).toString(36);
  }

  function focusPendingClubNewsEvent() {
    var token = String(window.pokerPendingClubNewsEventToken || "").trim().toLowerCase();
    var modal = el("homeFriendNewsModal");
    if (!token || newsModalMode !== "club" || !modal || modal.hidden) return;
    var target = clubEvents.find(function (row) {
      return clubNewsEventShareToken(String(row && row.id || "")) === token;
    });
    if (target && clubNewsTab === "wins") {
      var dayKeys = clubAvailableWinDayKeys(clubEvents);
      var targetDay = eventDayKey(target.at);
      var requestedDay = dayKeys.indexOf(targetDay) > 0 ? targetDay : "latest";
      if (clubWinsDayTab !== requestedDay) {
        clubWinsDayTab = requestedDay;
        renderModalList(clubWinsEventsForTab(clubEvents));
        return;
      }
    }
    var item = modal.querySelector('[data-home-news-share-token="' + token + '"]');
    if (!item) return;
    // The modal first renders cached/static rows and then replaces them with the
    // fresh feed. Keep the target until that refresh settles, otherwise the
    // second render puts the user back at the top of the section.
    if (!clubNewsLoadPromise) window.pokerPendingClubNewsEventToken = "";
    item.classList.add("home-friend-news-modal__item--linked");
    if (item.scrollIntoView) item.scrollIntoView({ behavior: "smooth", block: "center" });
    window.setTimeout(function () { item.classList.remove("home-friend-news-modal__item--linked"); }, 2600);
  }

  function renderClubCardForExport(row) {
    var previousMode = newsModalMode;
    try {
      newsModalMode = "club";
      return eventHtml(row, false, false, false, 0);
    } finally { newsModalMode = previousMode; }
  }

  async function shareClubNewsCard(button) {
    var card = button.closest("[data-home-news-event-id]");
    if (!card || button.disabled) return;
    var eventId = card.getAttribute("data-home-news-event-id");
    var row = activeModalEvents().find(function (entry) { return feedbackEventId(entry) === eventId; });
    var mode = newsModalMode;
    button.disabled = true;
    try {
      await window.pokerEnsureScriptDomains(["news-card-export"]);
      if (button.isConnected && mode === newsModalMode && !el("homeFriendNewsModal").hidden) {
        await window.pokerExportNewsCard(button, row, mode, renderClubCardForExport, clubNewsCardArt);
      }
    } catch (error) {
      window.alert("Не удалось открыть отправку карточки. Попробуйте ещё раз.");
    } finally { button.disabled = false; }
  }

  function copyClubNewsEventLink(button) {
    var token = String(button && button.getAttribute("data-home-news-copy-event") || "").trim();
    if (!token) return;
    var startParam = "club_news_" + token;
    var link = typeof buildMiniAppStartLink === "function"
      ? buildMiniAppStartLink(startParam)
      : window.location.origin + window.location.pathname + "?startapp=" + encodeURIComponent(startParam);
    function showResult(copied) {
      if (!copied) {
        var tg = window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : null;
        if (tg && tg.showAlert) tg.showAlert("Не удалось скопировать ссылку: " + link);
        else window.alert("Не удалось скопировать ссылку: " + link);
        return;
      }
      if(typeof window.pokerTrackEngagement==="function") { var card=button.closest('[data-home-news-event-id]');window.pokerTrackEngagement("news_link_copied",{entity:card?card.getAttribute("data-home-news-event-id"):token,source:newsModalMode}); }
      button.classList.add("home-friend-news-modal__event-copy--copied");
      button.setAttribute("aria-label", "Скопировано");
      button.setAttribute("title", "Скопировано");
      window.setTimeout(function () {
        button.classList.remove("home-friend-news-modal__event-copy--copied");
        button.setAttribute("aria-label", "Скопировать ссылку на новость");
        button.setAttribute("title", "Скопировать ссылку");
      }, 1800);
    }
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(link).then(function () { showResult(true); }).catch(function () { showResult(false); });
      return;
    }
    var input = document.createElement("textarea");
    input.value = link;
    input.setAttribute("readonly", "");
    input.style.position = "fixed";
    input.style.opacity = "0";
    document.body.appendChild(input);
    input.select();
    var copied = false;
    try { copied = document.execCommand("copy"); } catch (error) {}
    input.remove();
    showResult(copied);
  }

  function newsScrollContainer() {
    var list = el("homeFriendNewsList");
    return newsModalMode === "club" && list ? list.parentElement : list;
  }

  function syncNewsModalHeading() {
    var title = el("homeFriendNewsModalTitle");
    var eyebrow = el("homeFriendNewsModalEyebrow");
    var modal = el("homeFriendNewsModal");
    var copy = el("homeClubNewsCopyLink");
    if (title) title.textContent = newsModalMode === "club" ? "Новости клуба" : "Новости друзей";
    if (eyebrow) eyebrow.textContent = newsModalMode === "club" ? "Клуб · итоги игровых дней" : "Друзья и клуб";
    if (modal) modal.classList.toggle("home-friend-news-modal--club", newsModalMode === "club");
    if (copy) copy.hidden = newsModalMode !== "club" || clubNewsTab === "wins";
    if (modal && newsModalMode === "club") {
      window.pokerMountFeedTabs?.(modal, function () {
        closeModal();
        window.pokerOpenHandFeed(true);
      }, closeModal, copyClubNewsLink);
    }
  }

  function copyClubNewsLink(tab) {
    var startParam = tab === "news" ? "club_feed" : "club_news";
    var link = typeof buildMiniAppStartLink === "function"
      ? buildMiniAppStartLink(startParam)
      : window.location.origin + window.location.pathname + "?startapp=" + startParam;
    function notify(copied) {
      var tg = window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : null;
      var message = copied ? "Ссылка на новости клуба скопирована" : "Не удалось скопировать ссылку: " + link;
      if (tg && tg.showToast && copied) tg.showToast(message);
      else if (tg && tg.showAlert) tg.showAlert(message);
      else window.alert(message);
    }
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(link).then(function () { notify(true); }).catch(function () { notify(false); });
      return;
    }
    var input = document.createElement("textarea");
    input.value = link;
    input.setAttribute("readonly", "");
    input.style.position = "fixed";
    input.style.opacity = "0";
    document.body.appendChild(input);
    input.select();
    var copied = false;
    try { copied = document.execCommand("copy"); } catch (error) {}
    input.remove();
    notify(copied);
  }

  var feedbackDetailsPending = Object.create(null);
  function loadNewsFeedbackDetails(eventId) {
    var key = friendAuthGeneration + ":" + newsModalMode + ":" + eventId;
    if (feedbackDetailsPending[key]) return feedbackDetailsPending[key];
    var current = eventFeedback[eventId] || {};
    var sourceId = current._sourceEventId || eventId;
    var scope = newsModalMode, authGeneration = friendAuthGeneration;
    var pending = feedbackRequest({ action: "list", eventIds: [sourceId] }).then(function (data) {
      if (scope !== newsModalMode || authGeneration !== friendAuthGeneration) return;
      eventFeedback[eventId] = Object.assign({}, data.feedback && data.feedback[sourceId] || {}, {
        commentsLoaded: true, _sourceEventId: sourceId
      });
      var modal = el("homeFriendNewsModal");
      if (modal && !modal.hidden) renderModalList(activeModalEvents());
    }).finally(function () {
      if (feedbackDetailsPending[key] === pending) delete feedbackDetailsPending[key];
    });
    feedbackDetailsPending[key] = pending;
    return pending;
  }

  function loadActiveModalFeedback(rows) {
    if (typeof pokerApiHasCredential === "function" && !pokerApiHasCredential()) return;
    var sourceRows = Array.isArray(rows) ? rows : [];
    var ids = sourceRows.reduce(function (all, row) {
      return all.concat(feedbackEventId(row), Array.isArray(row && row._feedbackLegacyIds) ? row._feedbackLegacyIds : []);
    }, [])
      .filter(function (id) { return id && id !== "empty" && id !== "club-empty"; });
    if (!ids.length) return;
    var authGeneration = friendAuthGeneration, scope = newsModalMode;
    feedbackSummary(ids).then(function (data) {
      if (authGeneration !== friendAuthGeneration || scope !== newsModalMode) return;
      Object.keys(data.feedback || {}).forEach(function (id) {
        var previous = eventFeedback[id] || {};
        eventFeedback[id] = Object.assign({}, previous, data.feedback[id]);
        if (previous.commentsLoaded) eventFeedback[id].commentsLoaded = true;
      });
      sourceRows.forEach(function (row) {
        var currentId = feedbackEventId(row);
        var current = eventFeedback[currentId] || {};
        var currentActivity = (Number(current.commentCount) || 0) + Object.keys(current.reactions || {}).reduce(function (sum, emoji) {
          return sum + (Number(current.reactions[emoji]) || 0);
        }, 0);
        if (currentActivity) return;
        (Array.isArray(row && row._feedbackLegacyIds) ? row._feedbackLegacyIds : []).some(function (legacyId) {
          var legacy = eventFeedback[legacyId] || {};
          var legacyActivity = (Number(legacy.commentCount) || 0) + Object.keys(legacy.reactions || {}).reduce(function (sum, emoji) {
            return sum + (Number(legacy.reactions[emoji]) || 0);
          }, 0);
          if (!legacyActivity) return false;
          eventFeedback[currentId] = Object.assign({}, legacy, {
            _sourceEventId: legacyId,
            viewCount: Math.max(Number(current.viewCount) || 0, Number(legacy.viewCount) || 0),
          });
          return true;
        });
      });
      var modal = el("homeFriendNewsModal");
      if (modal && !modal.hidden) renderModalList(activeModalEvents());
    }).catch(function () {});
  }

  var newsModalOpenSequence = 0;
  function prewarmNewsModalStyles() {
    if (typeof window.pokerEnsureStyleDomains !== "function") return;
    var pending = window.pokerEnsureStyleDomains(["home-news-modal"]);
    if (pending && typeof pending.catch === "function") pending.catch(function () {});
  }


  function waitForNewsModalStyles(open, club) {
    if (typeof window.pokerEnsureStyleDomains !== "function") return false;
    var pending = club && window.pokerPrepareNewsModal ? window.pokerPrepareNewsModal() : typeof window.pokerEnsureLazyDomains === "function"
      ? window.pokerEnsureLazyDomains(["home-news-modal"], { styles: true, scripts: true })
      : window.pokerEnsureStyleDomains(["home-news-modal"]);
    if (!pending || typeof pending.then !== "function") return false;
    if (club) window.pokerNewsOpening?.(true);
    var sequence = ++newsModalOpenSequence;
    pending.then(function () {
      if (sequence === newsModalOpenSequence) { window.pokerNewsOpening?.(false); open(); }
    }).catch(function () {
      if (sequence !== newsModalOpenSequence) return;
      window.pokerNewsOpening?.(false);
      var message = "Не удалось загрузить оформление новостей. Попробуйте открыть новости ещё раз.";
      var tg = window.Telegram && window.Telegram.WebApp;
      if (tg && tg.initData && tg.showAlert) tg.showAlert(message);
      else window.alert(message);
    });
    return true;
  }

  function openModal() {
    if (waitForNewsModalStyles(openModal)) return;
    var modal = el("homeFriendNewsModal");
    if (!modal) return;
    newsModalMode = "friends";
    syncNewsModalHeading();
    renderModalList(activeModalEvents(), true);
    modal.hidden = false;
    document.body.classList.add("home-friend-news-modal-open");
    syncClubNewsNav(false);
    observeFriendNewsRead();
    observeNewsEngagement();
    Promise.resolve(window.pokerNewsStartupReady).then(function () {
      if (modal.hidden || newsModalMode !== "friends") return;
      loadActiveModalFeedback(events);
      load();
    });
  }

  function openClubModal(tab, prepared) {
    if (!prepared && waitForNewsModalStyles(function () { openClubModal(tab, true); }, true)) return;
    var modal = el("homeFriendNewsModal");
    if (!modal) return;
    var sequence = ++newsModalOpenSequence;
    newsModalMode = "club";
    clubNewsTab = "wins";
    clubWinsDayTab = "latest";
    syncNewsModalHeading();
    var list = el("homeFriendNewsList");
    if(list && !list.childElementCount)list.innerHTML='<div class="home-friend-news-modal__loading" role="status">Загружаем результаты турниров…</div>';
    modal.hidden = false;
    document.body.classList.add("home-friend-news-modal-open");
    syncClubNewsNav(true);
    window.pokerClubHint?.("wins",modal.querySelector(".home-friend-news-modal__panel"));
    // Paint the modal before constructing the feed and starting its live refresh.
    requestAnimationFrame(function () { setTimeout(function () {
      if(sequence !== newsModalOpenSequence || modal.hidden)return;
      if (!clubEvents.length && clubNewsStaticRows().length) {
        clubEvents = buildClubEventsFromRows([], []);
        clubNewsLoaded = clubEvents.length > 0;
      }
      renderModalList(activeModalEvents(), true);
      if (window.pokerInitialClubFeedHandled && window.pokerFinishInitialFeedBoot) window.pokerFinishInitialFeedBoot();
      Promise.resolve(window.pokerNewsStartupReady).then(function () {
        if (sequence === newsModalOpenSequence && !modal.hidden) return loadClubNews();
      }).then(function () {
        if (sequence === newsModalOpenSequence && newsModalMode === "club" && !modal.hidden) loadActiveModalFeedback(activeModalEvents());
      });
    },0); });
  }
  window.pokerOpenClubNewsModal = openClubModal;
  // Switching back keeps the selected day, expanded results and scroll position.
  window.pokerResumeClubWins = function () {
    var modal = el("homeFriendNewsModal");
    if (!modal || newsModalMode !== "club") return openClubModal();
    modal.hidden = false;
    document.body.classList.add("home-friend-news-modal-open");
    syncClubNewsNav(true);
    if (!el("homeFriendNewsList").querySelector(":not(.home-friend-news-modal__loading)")) {
      renderModalList(activeModalEvents(), true);
      loadClubNews();
    }
  };

  function syncClubNewsNav(isClubOpen) {
    document.querySelectorAll(".bottom-nav .bottom-nav__item").forEach(function (item) {
      var active = isClubOpen
        ? item.matches("[data-feed-open], [data-club-news-open]")
        : item.dataset.viewTarget === document.body.dataset.view ||
          (document.body.dataset.view === "chat" && item.dataset.viewTarget === "download");
      item.classList.toggle("bottom-nav__item--active", active);
    });
  }

  function closeModal() {
    el("clubPrizeRanking")?.close();
    newsModalOpenSequence += 1;
    var modal = el("homeFriendNewsModal");
    if (!modal) return;
    modal.hidden = true;
    document.body.classList.remove("home-friend-news-modal-open");
    syncClubNewsNav(false);
  }

  function bind() {
    if (!document.documentElement.dataset.newsNavBound) {
      document.documentElement.dataset.newsNavBound = "1";
      document.addEventListener("click", function (event) {
        var target = event.target.closest(".bottom-nav [data-view-target]");
        var modal = el("homeFriendNewsModal");
        if (target && !target.hasAttribute("data-club-news-open")) {
          newsModalOpenSequence++;
          if (modal && !modal.hidden && newsModalMode === "club") closeModal();
        }
      }, true);
    }
    var open = el("homeFriendNewsOpen");
    var clubOpen = el("homeClubNewsOpen");
    document.querySelectorAll("[data-club-news-open]").forEach(function(button){
      if(button.dataset.clubNewsBound === "1")return;
      button.dataset.clubNewsBound = "1";
      button.addEventListener("pointerdown", prewarmNewsModalStyles);
      button.addEventListener("focus", prewarmNewsModalStyles);
      button.addEventListener("click", openClubModal);
    });
    var clubCopy = el("homeClubNewsCopyLink");
    var modal = el("homeFriendNewsModal");
    if (open && open.dataset.friendNewsBound !== "1") {
      open.dataset.friendNewsBound = "1";
      open.addEventListener("click", openModal);
    }
    if (clubOpen && clubOpen.dataset.clubNewsBound !== "1") {
      clubOpen.dataset.clubNewsBound = "1";
      clubOpen.addEventListener("click", openClubModal);
    }
    if (clubCopy && clubCopy.dataset.clubNewsCopyBound !== "1") {
      clubCopy.dataset.clubNewsCopyBound = "1";
      clubCopy.addEventListener("click", copyClubNewsLink);
    }
    if (modal && modal.dataset.friendNewsBound !== "1") {
      modal.dataset.friendNewsBound = "1";
      modal.addEventListener("contextmenu", function (event) {
        if (newsModalMode === "club" && clubNewsTab === "wins") return;
        var item = event.target.closest("[data-home-news-event-id]");
        if (!item || event.target.closest("input, textarea")) return;
        event.preventDefault();
        event.stopPropagation();
        clearTimeout(homeNewsLongPressTimer);
        // Mobile browsers may emit contextmenu after a hold that has already
        // turned into scrolling. In that case suppress the native menu but do
        // not open the reaction picker.
        if (homeNewsLongPressMoved || Date.now() - homeNewsLastScrollAt < 450) return;
        homeNewsLongPressTriggered = true;
        window.setTimeout(function () { homeNewsLongPressTriggered = false; }, 400);
        var comment = event.target.closest("[data-home-comment-id]");
        var eventId = item.getAttribute("data-home-news-event-id");
        var commentId = comment && comment.getAttribute("data-home-comment-id");
        openReactionPicker(function (emoji) {
          sendOptimisticReaction(eventId, emoji, commentId);
        });
      });
      modal.addEventListener("pointerdown", function (event) {
        if (newsModalMode === "club" && clubNewsTab === "wins") return;
        var item = event.target.closest("[data-home-news-event-id]");
        var comment = event.target.closest("[data-home-comment-id]");
        if (!item || event.target.closest("button, input, textarea")) return;
        if (!comment && event.target.closest(".chat-user-modal__news-actions, .chat-user-modal__news-comments")) return;
        clearTimeout(homeNewsLongPressTimer);
        homeNewsLongPressTriggered = false;
        homeNewsLongPressPointerId = event.pointerId;
        homeNewsLongPressStartX = event.clientX;
        homeNewsLongPressStartY = event.clientY;
        homeNewsLongPressMoved = false;
        var eventId = item.getAttribute("data-home-news-event-id");
        var commentId = comment && comment.getAttribute("data-home-comment-id");
        homeNewsLongPressTimer = window.setTimeout(function () {
          if (homeNewsLongPressMoved) return;
          homeNewsLongPressTriggered = true;
          openReactionPicker(function (emoji) {
            sendOptimisticReaction(eventId, emoji, commentId);
          });
        }, 550);
      });
      modal.addEventListener("pointermove", function (event) {
        if (homeNewsLongPressPointerId !== event.pointerId || homeNewsLongPressMoved) return;
        var dx = event.clientX - homeNewsLongPressStartX;
        var dy = event.clientY - homeNewsLongPressStartY;
        if ((dx * dx) + (dy * dy) < 100) return;
        homeNewsLongPressMoved = true;
        clearTimeout(homeNewsLongPressTimer);
      }, { passive: true });
      modal.addEventListener("scroll", function () {
        homeNewsLastScrollAt = Date.now();
        homeNewsLongPressMoved = true;
        clearTimeout(homeNewsLongPressTimer);
      }, true);
      ["pointerup", "pointercancel", "pointerleave"].forEach(function (type) {
        modal.addEventListener(type, function (event) {
          clearTimeout(homeNewsLongPressTimer);
          if (homeNewsLongPressPointerId === event.pointerId) homeNewsLongPressPointerId = null;
        });
      });
      modal.addEventListener("click", function (event) {
        if (homeNewsLongPressTriggered) {
          homeNewsLongPressTriggered = false;
          event.preventDefault();
          event.stopPropagation();
          return;
        }
        if (event.target.closest("[data-home-friend-news-close]")) {
          closeModal();
          return;
        }
        if (event.target.closest("[data-copy-wins-link]")) {
          event.stopPropagation();
          copyClubNewsLink("wins");
          return;
        }
        var imageShareButton = event.target.closest("[data-home-news-share-image]");
        if (imageShareButton) {
          event.preventDefault(); event.stopPropagation();
          shareClubNewsCard(imageShareButton);
          return;
        }
        if (event.target.closest("[data-copy-wins-link]")) {
          event.stopPropagation();
          copyClubNewsLink("wins");
          return;
        }
        var eventCopyButton = event.target.closest("[data-home-news-copy-event]");
        if (eventCopyButton) {
          event.preventDefault();
          event.stopPropagation();
          copyClubNewsEventLink(eventCopyButton);
          return;
        }
        if (event.target.closest('[data-club-cash-retry]')) { clubCashError = false; renderModalList([]); loadClubCashHighlights(); return; }
        var winsDayTab = event.target.closest("[data-club-wins-day]");
        if (winsDayTab && !winsDayTab.disabled) {
          var requestedWinsDay = winsDayTab.getAttribute("data-club-wins-day");
          showWinDay(requestedWinsDay, winsDayTab);
          return;
        }
        if (event.target.closest("[data-club-news-write]")) {
          closeModal();
          var profileNav = document.querySelector('.bottom-nav__item[data-view-target="profile"]');
          if (profileNav) profileNav.click();
          else if (typeof setView === "function") setView("profile");
          window.setTimeout(function () {
            var attempts = 0;
            var openOwnWall = function () {
              var personalTab = document.querySelector('[data-profile-wall-tab="personal"]');
              var wall = document.getElementById("profileOwnWall");
              if (personalTab && wall) {
                personalTab.click();
                if (wall.scrollIntoView) wall.scrollIntoView({ behavior: "smooth", block: "start" });
                return;
              }
              attempts += 1;
              if (attempts < 12) window.setTimeout(openOwnWall, 150);
            };
            openOwnWall();
          }, 100);
          return;
        }
        var achievementsOpen = event.target.closest("[data-home-news-achievements-open]");
        if (achievementsOpen) {
          event.preventDefault();
          if (achievementsOpen.disabled) return;
          var list = el("homeFriendNewsList");
          returnToClubNewsAfterAchievements = true;
          returnToClubNewsScrollTop = list ? newsScrollContainer().scrollTop : 0;
          achievementsOpen.disabled = true;
          achievementsOpen.classList.add("is-loading");
          achievementsOpen.setAttribute("aria-busy", "true");
          achievementsOpen.textContent = "Загрузка…";
          var resetAchievementsButton = function () {
            achievementsOpen.disabled = false;
            achievementsOpen.classList.remove("is-loading");
            achievementsOpen.removeAttribute("aria-busy");
            achievementsOpen.textContent = "Смотреть";
          };
          var openAchievements = function () {
            if (typeof window.openHallFishAchievementsModal !== "function") return false;
            resetAchievementsButton();
            closeModal();
            window.openHallFishAchievementsModal("dayHero");
            return true;
          };
          Promise.all([
            typeof window.pokerEnsureStyleDomains === "function" ? window.pokerEnsureStyleDomains(["hall"]) : Promise.resolve(),
            typeof window.pokerEnsureScriptDomains === "function" ? window.pokerEnsureScriptDomains(["hall"]) : Promise.resolve(),
          ]).then(function () {
            if (openAchievements()) return;
            returnToClubNewsAfterAchievements = false;
            resetAchievementsButton();
          }).catch(function () {
            returnToClubNewsAfterAchievements = false;
            resetAchievementsButton();
          });
          return;
        }
        var author = event.target.closest("[data-home-news-comment-author]");
        if (author) {
          var authorId = author.getAttribute("data-user-id");
          if (authorId) {
            handoffNewsModalToPlayer(
              authorId,
              author.getAttribute("data-user-name") || "Игрок",
              author.getAttribute("data-user-avatar") || ""
            );
          }
          return;
        }
        var item = event.target.closest("[data-home-news-event-id]");
        var eventId = item && item.getAttribute("data-home-news-event-id");
        var addReaction = event.target.closest("[data-home-news-add-reaction]");
        if (eventId && addReaction) {
          event.preventDefault();
          var reactionCommentId = addReaction.getAttribute("data-comment-id") || "";
          openReactionPicker(function (emoji) { sendOptimisticReaction(eventId, emoji, reactionCommentId); });
          return;
        }
        var replyButton = event.target.closest("[data-home-comment-reply]");
        if (eventId && replyButton) {
          var replyId = replyButton.getAttribute("data-home-comment-reply");
          var replyComment = ((eventFeedback[eventId] || {}).comments || []).find(function (row) {
            return String(row && row.id || "") === String(replyId || "");
          });
          if (replyComment) {
            eventCommentReplies[eventId] = {
              id: String(replyComment.id || ""),
              fromName: String(replyComment.author || "Игрок"),
              text: String(replyComment.text || "").slice(0, 160),
            };
            eventCommentsOpen[eventId] = true;
            renderModalList(activeModalEvents());
            focusHomeNewsCommentInput(eventId);
          }
          return;
        }
        if (eventId && event.target.closest("[data-home-comment-reply-cancel]")) {
          delete eventCommentReplies[eventId];
          renderModalList(activeModalEvents());
          focusHomeNewsCommentInput(eventId);
          return;
        }
        var emojiToggle = event.target.closest("[data-home-comment-emoji-toggle]");
        if (eventId && emojiToggle) {
          var emojiForm = emojiToggle.closest("[data-home-news-comment-form]");
          var emojiPicker = emojiForm && emojiForm.querySelector(".home-news-emoji-picker");
          document.querySelectorAll(".home-news-emoji-picker").forEach(function (picker) {
            if (picker !== emojiPicker) picker.hidden = true;
          });
          if (emojiPicker) emojiPicker.hidden = !emojiPicker.hidden;
          var emojiInput = emojiForm && emojiForm.querySelector("input");
          if (emojiInput) emojiInput.focus();
          return;
        }
        var emojiChoice = event.target.closest("[data-home-comment-emoji]");
        if (eventId && emojiChoice) {
          var choiceForm = emojiChoice.closest("[data-home-news-comment-form]");
          insertHomeNewsCommentEmoji(choiceForm && choiceForm.querySelector("input"), emojiChoice.getAttribute("data-home-comment-emoji") || "");
          var choicePicker = choiceForm && choiceForm.querySelector(".home-news-emoji-picker");
          if (choicePicker) choicePicker.hidden = true;
          return;
        }
        var deleteComment = event.target.closest("[data-home-comment-delete]");
        if (eventId && deleteComment) {
          var deleteCommentId = deleteComment.getAttribute("data-home-comment-delete");
          if (!window.confirm("Удалить комментарий?")) return;
          deleteComment.disabled = true;
          feedbackRequest({ action: "delete-comment", eventId: eventId, commentId: deleteCommentId })
            .then(function (data) { eventFeedback[eventId] = data.feedback || {}; renderModalList(activeModalEvents()); })
            .catch(function (error) {
              deleteComment.disabled = false;
              if (typeof alertText === "function") alertText(error.message || "Не удалось удалить комментарий");
            });
          return;
        }
        var reaction = event.target.closest("[data-home-news-reaction]");
        var commentReaction = event.target.closest("[data-home-comment-reaction]");
        if (eventId && commentReaction) {
          var commentId = commentReaction.getAttribute("data-comment-id");
          var comment = ((eventFeedback[eventId] || {}).comments || []).find(function (row) { return String(row.id) === String(commentId); });
          var commentUsersTrigger = event.target.closest("[data-home-comment-reaction-users]");
          if (commentUsersTrigger) {
            showReactionUsers(comment || {}, commentUsersTrigger.getAttribute("data-home-comment-reaction-users"));
            return;
          }
          sendOptimisticReaction(eventId, commentReaction.getAttribute("data-home-comment-reaction"), commentId);
          return;
        }
        if (eventId && reaction) {
          var usersTrigger = event.target.closest("[data-home-news-reaction-users]");
          if (usersTrigger) {
            var reactionEmoji = usersTrigger.getAttribute("data-home-news-reaction-users");
            loadNewsFeedbackDetails(eventId).then(function () {
              showReactionUsers(eventFeedback[eventId] || {}, reactionEmoji);
            }).catch(function () {});
            return;
          }
          sendOptimisticReaction(eventId, reaction.getAttribute("data-home-news-reaction"), "");
          return;
        }
        if (eventId && event.target.closest("[data-home-news-comments]")) {
          var commentsList = el("homeFriendNewsList");
          var commentsCard = event.target.closest("[data-home-news-event-id]");
          var savedScrollTop = commentsList ? newsScrollContainer().scrollTop : 0;
          var savedCardTop = commentsCard && commentsList
            ? commentsCard.getBoundingClientRect().top - newsScrollContainer().getBoundingClientRect().top
            : 0;
          eventCommentsOpen[eventId] = !eventCommentsOpen[eventId];
          if (eventCommentsOpen[eventId]) loadNewsFeedbackDetails(eventId).catch(function () {
            var card = commentsCard && commentsCard.querySelector(".chat-user-modal__news-comments-empty");
            if (card) card.textContent = "Не удалось загрузить комментарии. Закройте и откройте их ещё раз.";
          });
          renderModalList(activeModalEvents());
          function restoreCommentsAnchor() {
            var restoredList = el("homeFriendNewsList");
            if (!restoredList) return;
            newsScrollContainer().scrollTop = savedScrollTop;
            var restoredCard = Array.prototype.find.call(
              restoredList.querySelectorAll("[data-home-news-event-id]"),
              function (item) {
                return item.getAttribute("data-home-news-event-id") === String(eventId);
              }
            );
            if (!restoredCard || !commentsCard) return;
            var currentTop = restoredCard.getBoundingClientRect().top - newsScrollContainer().getBoundingClientRect().top;
            newsScrollContainer().scrollTop += currentTop - savedCardTop;
          }
          restoreCommentsAnchor();
          window.requestAnimationFrame(function () {
            restoreCommentsAnchor();
            window.requestAnimationFrame(restoreCommentsAnchor);
          });
          return;
        }
        if (event.target.closest(".chat-user-modal__news-actions, .chat-user-modal__news-comments, .garage-showcase")) return;
        if(event.target.closest("[data-club-honors-open],[data-honors-award-month],[data-week-cup]"))return;
        var playerCard = event.target.closest("[data-home-news-player-id]");
        var playerId = playerCard && playerCard.getAttribute("data-home-news-player-id");
        if (playerCard) {
          var playerName = playerCard.getAttribute("data-home-news-player-name") || "Игрок";
          var linkedProfile = clubProfileForNick(playerName);
          // Club event snapshots can contain a stale or mismatched actor id.
          // The visible poker nickname is the authoritative identity here.
          if (newsModalMode === "club" && linkedProfile && linkedProfile.id) {
            playerId = linkedProfile.id;
          } else if (String(playerId).indexOf("rating:") === 0 && linkedProfile) {
            playerId = linkedProfile.id || playerId;
          }
          if (newsModalMode === "club" && (!linkedProfile || !linkedProfile.id)) {
            setNewsProfileLoading(true, playerName);
            resolveClubProfileForNick(playerName).then(function (resolvedProfile) {
              if (!resolvedProfile || !resolvedProfile.id) {
                setNewsProfileLoading(false);
                if (typeof alertText === "function") alertText("Профиль игрока «" + playerName + "» пока не найден");
                return;
              }
              handoffNewsModalToPlayer(resolvedProfile.id, playerName,
                resolvedProfile.avatar || playerCard.getAttribute("data-home-news-player-avatar") || "");
            });
            return;
          }
          if (playerId) {
            handoffNewsModalToPlayer(
              playerId,
              playerName,
              linkedProfile && linkedProfile.avatar || playerCard.getAttribute("data-home-news-player-avatar") || ""
            );
          }
          return;
        }
        var target = event.target.closest("[data-home-news-target]");
        var view = target && target.getAttribute("data-home-news-target");
        if (view && typeof setView === "function") {
          closeModal();
          setView(view);
        }
      });
      document.addEventListener("poker:hall-fish-close", function () {
        if (!returnToClubNewsAfterAchievements) return;
        returnToClubNewsAfterAchievements = false;
        var newsModal = el("homeFriendNewsModal");
        var list = el("homeFriendNewsList");
        newsModalMode = "club";
        syncNewsModalHeading();
        if (newsModal) newsModal.hidden = false;
        document.body.classList.add("home-friend-news-modal-open");
        if (list) newsScrollContainer().scrollTop = returnToClubNewsScrollTop;
      });
      modal.addEventListener("input", function (event) {
        var form = event.target.closest("[data-home-news-comment-form]");
        if (!form || event.target.tagName !== "INPUT") return;
        var item = form.closest("[data-home-news-event-id]");
        var eventId = item && item.getAttribute("data-home-news-event-id");
        if (eventId) eventCommentDrafts[eventId] = String(event.target.value || "").slice(0, 500);
      });
      modal.addEventListener("submit", function (event) {
        var form = event.target.closest("[data-home-news-comment-form]");
        if (!form) return;
        event.preventDefault();
        var item = form.closest("[data-home-news-event-id]");
        var eventId = item && item.getAttribute("data-home-news-event-id");
        var input = form.querySelector("input");
        var text = String(input && input.value || "").trim();
        if (!eventId || !text) return;
        var submit = form.querySelector('button[type="submit"]');
        eventCommentSubmitting[eventId] = true;
        if (submit) {
          submit.disabled = true;
          submit.classList.add("is-sending");
          submit.setAttribute("aria-busy", "true");
          submit.textContent = "Отправка…";
        }
        var previousFeedback = eventFeedback[eventId] || {};
        var previousReply = eventCommentReplies[eventId] || null;
        var payload = { action: "comment", eventId: eventId, text: text };
        if (previousReply) payload.replyTo = { id: previousReply.id };
        var optimisticComment = {
          id: "pending:" + Date.now().toString(36),
          author: "Вы",
          text: text,
          at: new Date().toISOString(),
          isMine: true,
          pending: true,
        };
        if (previousReply) {
          optimisticComment.replyTo = {
            id: previousReply.id,
            fromName: previousReply.fromName,
            text: previousReply.text,
          };
        }
        var previousComments = Array.isArray(previousFeedback.comments) ? previousFeedback.comments : [];
        eventFeedback[eventId] = Object.assign({}, previousFeedback, {
          comments: previousComments.concat([optimisticComment]),
          commentCount: previousComments.length + 1,
        });
        eventCommentsOpen[eventId] = true;
        delete eventCommentReplies[eventId];
        delete eventCommentDrafts[eventId];
        if (input) input.value = "";
        renderModalList(activeModalEvents());
        feedbackRequest(payload).then(function (data) {
          if(typeof window.pokerTrackEngagement==="function")window.pokerTrackEngagement("news_comment_created",{entity:eventId,source:newsModalMode});
          delete eventCommentSubmitting[eventId];
          eventFeedback[eventId] = data.feedback || {};
          eventCommentsOpen[eventId] = true;
          delete eventCommentReplies[eventId];
          delete eventCommentDrafts[eventId];
          renderModalList(activeModalEvents());
        }).catch(function (error) {
          delete eventCommentSubmitting[eventId];
          eventFeedback[eventId] = previousFeedback;
          eventCommentDrafts[eventId] = text;
          if (previousReply) eventCommentReplies[eventId] = previousReply;
          renderModalList(activeModalEvents());
          if (input && input.isConnected) input.value = text;
          if (typeof alertText === "function") alertText(error.message || "Не удалось отправить комментарий");
        });
      });
      modal.addEventListener("keydown", function (event) {
        if (event.key !== "Enter" && event.key !== " ") return;
        if (event.target.closest(".chat-user-modal__news-actions, .chat-user-modal__news-comments, .garage-showcase")) return;
        if(event.target.closest("[data-club-honors-open],[data-honors-award-month],[data-week-cup]"))return;
        var playerCard = event.target.closest("[data-home-news-player-id]");
        if (!playerCard) return;
        event.preventDefault();
        playerCard.click();
      });
    }
  }

  function mountWhenProfileReady() {
    ensureDom();
    // Club news lives on home and must be interactive before the lazy profile mounts.
    bind();
    if (el("homeFriendNews")) {
      render();
      return;
    }
    var observer = new MutationObserver(function () {
      if (!el("profileFriendsPanel")) return;
      observer.disconnect();
      ensureDom();
      bind();
      render();
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  function load(friendsOverride) {
    if (!hasNewsAuth()) {
      friendNewsLoading = false;
      friendNewsLoaded = true;
      events = [];
      render();
      return Promise.resolve();
    }
    var base = apiBase();
    if (!base) return;
    if (friendNewsLoadPromise) return friendNewsLoadPromise;
    if (Date.now() - lastLoadAt < 30000) return Promise.resolve();
    var requestSequence = ++loadSequence;
    friendNewsLoading = true;
    lastLoadAt = Date.now();
    var suffix = authSuffix();
    var joiner = suffix ? "&" : "?";
    var friendsPromise = loadFriendNewsEnvelope();
    var request = friendsPromise.then(function (friendsPayload) {
      if (requestSequence !== loadSequence) return null;
      var friends = friendsPayload && Array.isArray(friendsPayload.friends) ? friendsPayload.friends : [];
      if (!friends.length) {
        // Personal bet results remain available without fetching friend-only sources.
        return loadSelfBetNews().then(function (selfBetRows) {
          return [friendsPayload, { winners: [] }, { rows: [] }, { rows: [] }, {},
            { raffles: [] }, { levelRows: [] }, { posts: [] }, selfBetRows];
        });
      }
      var publicLevelsPromise = window.pokerLoadPublicLevelRows(base, 5 * 60 * 1000)
        .catch(function () { return { levelRows: [] }; });
      return Promise.all([
        Promise.resolve(friendsPayload),
        cachedFetchJson(base + "/api/promo/daily-poker/winners" + suffix + joiner + "limit=50", "daily-winners-50:" + suffix, 60 * 1000, { cache: "default" })
          .catch(function () { return { winners: [] }; }),
        { rows: window.pokerSavedSngAchievementRows() },
        cachedFetchJson(base + "/api/club-choice-vote?mode=achievements", "choice-achievements-v1", 5 * 60 * 1000, { cache: "default" })
          .catch(function () { return { rows: [] }; }),
        publicLevelsPromise.then(function (payload) {
          return tournamentSnapshotsReady(enrichFriendsWithPoker21(friends, payload.levelRows || []));
        }),
        cachedFetchJson(base + "/api/raffles" + suffix + joiner + "mode=achievements", "raffles:" + suffix, 5 * 60 * 1000, { cache: "default" })
          .catch(function () { return { raffles: [] }; }),
        publicLevelsPromise,
        fetch(base + "/api/profile-wall", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(typeof pokerApiAuthJsonBody === "function"
            ? pokerApiAuthJsonBody({ action: "friend-feed" })
            : { action: "friend-feed" }),
        }).then(function (response) {
          if (!response.ok) throw new Error("friend_feed_http_" + response.status);
          return response.json();
        }).then(function (payload) {
          if (!payload || payload.ok !== true || !Array.isArray(payload.posts)) throw new Error("friend_feed_invalid");
          return payload;
        }).catch(function () { return { posts: [], failed: true }; }),
        loadSelfBetNews(),
      ]);
    }).then(function (results) {
      if (!results || requestSequence !== loadSequence) return;
      var friends = enrichFriendsWithPoker21(
        results[0] && Array.isArray(results[0].friends) ? results[0].friends : [],
        results[6] && Array.isArray(results[6].levelRows) ? results[6].levelRows : []
      );
      var winners = results[1] && Array.isArray(results[1].winners) ? results[1].winners : [];
      var sngRows = results[2] && Array.isArray(results[2].rows) ? results[2].rows : [];
      var choiceRows = results[3] && Array.isArray(results[3].rows) ? results[3].rows : [];
      var tournamentSnapshots = applyRaffleSnapshots(
        friends,
        results[4] || {},
        results[5] && Array.isArray(results[5].raffles) ? results[5].raffles : []
      );
      friendProfileByNick = {};
      friendProfileById = {};
      friends.forEach(function (friend) {
        var snapshot = friendSnapshot(friend, tournamentSnapshots);
        var league1Place = Math.max(0, Number(snapshot && snapshot.league1Place) || 0);
        var league2Place = Math.max(0, Number(snapshot && snapshot.league2Place) || 0);
        var ratingLeague = league1Place && (!league2Place || league1Place <= league2Place) ? 1 : (league2Place ? 2 : 0);
        var profile = {
          id: friendId(friend),
          avatar: friendAvatar(friend),
          poker21Linked: !!String(friend && (friend.p21Id || friend.poker21Id || friend.pokerPlusUserId) || "").trim(),
          level: Math.max(0, Number(friend && (friend.statusLevel || friend.level)) || 0),
          ratingLeague: ratingLeague,
          ratingPlace: ratingLeague === 1 ? league1Place : (ratingLeague === 2 ? league2Place : 0),
        };
        if (profile.id) friendProfileById[profile.id] = profile;
        friendRatingNickCandidates(friend).forEach(function (nick) {
          nicknameMatchKeys(nick).forEach(function (key) {
            if (key && !friendProfileByNick[key]) friendProfileByNick[key] = profile;
          });
        });
      });
      var nextEvents = attachFriendAvatars(mergeRelatedPlayerEvents(collectLevelEvents(friends).concat(
        collectNewFriendEvents(friends),
        sharedFriendEvents,
        friendSelfBetNewsEvents(friends),
        personalPostEvents(friends, results[7] && results[7].posts),
        clubTop10RatingEventsForFriends(friends),
        collectTournamentEvents(friends, tournamentSnapshots),
        recentTournamentEvents(friends, tournamentSnapshots),
        winnerEvents(friends, winners),
        birthdayEvents(friends),
        achievementEvents(friends, sngRows, choiceRows)
      )), friends)
        .sort(function (a, b) {
          var aBirthday = a.type === "birthday" ? Number(a.upcomingDays) : null;
          var bBirthday = b.type === "birthday" ? Number(b.upcomingDays) : null;
          var aGroup = aBirthday === 0 ? 0 : (a.type === "birthday" ? 2 : 1);
          var bGroup = bBirthday === 0 ? 0 : (b.type === "birthday" ? 2 : 1);
          if (aGroup !== bGroup) return aGroup - bGroup;
          if (aGroup === 2) return aBirthday - bBirthday;
          return eventTime(b.at) - eventTime(a.at);
        })
        .filter(function (row, index, rows) {
          return rows.findIndex(function (candidate) { return candidate.id === row.id; }) === index;
        }).filter(function (row) {
          return friends.some(function (friend) {
            return String(row.actorId || "") === friendId(friend) ||
              friendRatingNickCandidates(friend).some(function (nick) {
                return nicknameMatchKeys(nick).some(function (key) { return nicknameMatchKeys(row.actorNick).indexOf(key) !== -1; });
              });
          });
        }).slice(0, MAX_FRIEND_EVENTS);
      var rows = placeSelfBetNewsAfterWinner(nextEvents);
      var account = friendNewsAccountId;
      var candidates = results[0].scopedReadStatus ? rows.filter(isUnreadFriendEvent)
        .map(function (row) { return row.id; })
        .filter(function (id) { return typeof id === "string" && id.length <= 1000; }) : [];
      var status = candidates.length ? friendNewsRequest({ action: "read-status", ids: candidates }) : Promise.resolve(null);
      return status.then(function (response) {
        if (requestSequence !== loadSequence || account !== friendNewsAccountId) return;
        if (response) {
          var bits = response.membership;
          if (response.accountId !== account || typeof bits !== "string" || bits.length !== candidates.length || /[^01]/.test(bits)) {
            throw new Error("friend_news_invalid_status");
          }
          candidates.forEach(function (id, i) {
            if (bits[i] === "1") friendReadIds[id] = true;
          });
          saveFriendReadCache();
        }
        badgeRows = null;
        events = rows;
        friendNewsLoading = false;
        friendNewsLoaded = true;
        writeRenderedEventsCache(events);
        render();
        var modal = el("homeFriendNewsModal");
        if (modal && !modal.hidden && newsModalMode === "friends") loadActiveModalFeedback(events);
      });
    }).catch(function () {
      if (requestSequence !== loadSequence) return;
      friendNewsLoading = false;
      friendNewsLoaded = false;
      lastLoadAt = 0;
      if (el("homeFriendNewsModal") && !el("homeFriendNewsModal").hidden) renderModalList(activeModalEvents());
    });
    friendNewsLoadPromise = request.then(function (result) {
      if (friendNewsLoadPromise === guardedRequest) friendNewsLoadPromise = null;
      return result;
    }, function (error) {
      if (friendNewsLoadPromise === guardedRequest) friendNewsLoadPromise = null;
      throw error;
    });
    var guardedRequest = friendNewsLoadPromise;
    return guardedRequest;
  }

  function scheduleClubNewsRetry() {
    if (clubNewsRetryTimer || clubEvents.length || clubNewsRetryCount >= 12) return;
    clubNewsRetryCount += 1;
    clubNewsRetryTimer = window.setTimeout(function () {
      clubNewsRetryTimer = 0;
      loadClubNews(true);
    }, Math.min(4000, 350 * Math.pow(1.45, clubNewsRetryCount - 1)));
  }

  function clubNewsStaticRows() {
    var data = window.POKER_CLUB_NEWS_DATA;
    return data && Array.isArray(data.rows) ? data.rows : [];
  }

  function clubNewsStaticBirthdayEvents(dayKey) {
    var data = window.POKER_CLUB_NEWS_DATA;
    var year = String(dayKey || "").slice(0, 4);
    return (data && Array.isArray(data.birthdays) ? data.birthdays : []).map(function (row) {
      var nick = String(row && row.nick || "").trim();
      var key = matchKey(nick);
      if (!key || String(row && row.date || "") !== dayKey) return null;
      return {
        id: "birthday:club:" + key + ":" + year,
        type: "birthday",
        icon: "♥",
        text: "У " + nick + " день рождения",
        at: dayKey + "T12:00:00+07:00",
        actorId: "",
        actorNick: nick,
        actorAvatar: clubNewsFallbackAvatar(nick),
        newsTitle: nick,
        newsLines: ["День рождения"],
        _eventKind: "birthday",
      };
    }).filter(Boolean);
  }

  function clubChoiceNewsEvents(players, choiceRows) {
    var playerRows = Array.isArray(players) ? players : [];
    var periods = Array.isArray(choiceRows) ? choiceRows : [];
    var latestMonth = periods.reduce(function (latest, period) {
      var value = String(period && (period.month || period.monthKey || period.period) || "").trim();
      return /^\d{4}-\d{2}$/.test(value) && value > latest ? value : latest;
    }, "");
    return periods.reduce(function (events, period) {
      var month = String(period && (period.month || period.monthKey || period.period) || "").trim();
      if (latestMonth && month !== latestMonth) return events;
      var completedAt = String(period && (period.completedAt || period.updatedAt) || "").trim();
      var eventAt = completedAt || (month ? month + "-01T12:00:00+03:00" : "");
      if (!isRecentEvent(eventAt)) return events;
      var winners = Array.isArray(period && period.winners) ? period.winners
        : Array.isArray(period && period.top) ? period.top
          : Array.isArray(period && period.players) ? period.players : [];
      winners.forEach(function (winner, index) {
        var place = Math.max(0, Number(winner && winner.place) || (index + 1));
        var nick = String(winner && (winner.nick || winner.name) || "").trim();
        if (place !== 1 || !nick) return;
        var nickKeys = nicknameMatchKeys(nick);
        var player = playerRows.find(function (candidate) {
          return friendRatingNickCandidates(candidate).some(function (candidateNick) {
            return nicknameMatchKeys(candidateNick).some(function (key) { return nickKeys.indexOf(key) !== -1; });
          });
        }) || {};
        var monthDate = month && /^\d{4}-\d{2}$/.test(month) ? new Date(month + "-01T12:00:00+03:00") : null;
        var monthLabel = monthDate && Number.isFinite(monthDate.getTime())
          ? monthDate.toLocaleDateString("ru-RU", { month: "long" }) : "месяца";
        var votes = Math.max(0, Number(winner && winner.votes) || 0);
        var color = playerNewsColor(nick);
        events.push({
          id: "achievement:choice:club:" + (month || eventAt) + ":" + matchKey(nick),
          type: "achievement",
          icon: "◆",
          text: nick + " — Народный герой клуба за " + monthLabel,
          at: eventAt,
          actorId: friendId(player),
          actorNick: nick,
          actorAvatar: friendAvatar(player) || clubNewsFallbackAvatar(nick),
          newsTitle: nick,
          newsLines: [
            "Народный герой клуба · " + monthLabel,
            votes ? votes + " голосов" : "Победитель клубного голосования",
          ],
          playerAccent: color.accent,
          playerRgb: color.rgb,
          _eventKind: "club-choice",
        });
      });
      return events;
    }, []);
  }

  function buildClubEventsFromRows(players, winners, tournamentSnapshots, choiceRows, archiveRows) {
    var sourceRows = archiveRows || clubNewsStaticRows();
    var allPlayers = Array.isArray(players) ? players.slice() : [];
    var knownNicks = {};
    allPlayers.forEach(function (row) {
      nicknameMatchKeys(row && row.pokerPlusNickname).forEach(function (key) { knownNicks[key] = true; });
    });
    sourceRows.forEach(function (row) {
      var nick = String(row && row.nick || "").trim();
      var key = matchKey(nick);
      var aliases = nicknameMatchKeys(nick);
      if (!key || aliases.some(function (alias) { return knownNicks[alias]; })) return;
      aliases.forEach(function (alias) { knownNicks[alias] = true; });
      allPlayers.push({
        userId: "rating:" + key,
        pokerPlusNickname: nick,
        pokerPlusName: nick,
        avatarUrl: clubNewsFallbackAvatar(nick),
      });
    });
    var snapshots = { __recentEvents: sourceRows };
    if (archiveRows) return arrangeClubWinEvents(attachFriendAvatars(recentTournamentEvents(allPlayers, snapshots), allPlayers));
    var ratingChanges = Array.isArray(tournamentSnapshots && tournamentSnapshots.__ratingChanges)
      ? tournamentSnapshots.__ratingChanges : [];
    var todayDay = clubTodayDayKey();
    // Unlike tournament results, birthdays are not tied to the reporting day:
    // only people whose birthday is today should appear in the news feed.
    var birthdays = dedupeClubBirthdays(
      clubBirthdayEvents(allPlayers, todayDay).concat(clubNewsStaticBirthdayEvents(todayDay))
    );
    return arrangeClubWinEvents(placeSelfBetNewsAfterWinner(attachFriendAvatars(
      recentTournamentEvents(allPlayers, snapshots).concat(
        winnerEvents(allPlayers, Array.isArray(winners) ? winners : []),
        birthdays,
        ratingChanges,
        clubChoiceNewsEvents(allPlayers, choiceRows),
        clubSelfBetNewsEvents()
      ),
      allPlayers
    )).filter(function (row) {
      return isCurrentClubEvent(row);
    }));
  }

  function loadClubWallEvents(players, tournamentDay) {
    if (!hasNewsAuth()) return Promise.resolve([]);
    var base = apiBase();
    var byAccount = {};
    var accountIds = [];
    (players || []).forEach(function (player) {
      var aliases = [player && player.dtId, player && player.accountId, player && player.userId]
        .map(function (id) { return String(id || "").trim(); })
        .filter(Boolean);
      aliases.forEach(function (id) { if (!byAccount[id]) byAccount[id] = player; });
      var canonicalId = aliases[0] || "";
      if (canonicalId && accountIds.indexOf(canonicalId) === -1) accountIds.push(canonicalId);
    });
    // Club news follows the reporting day: 06:00 MSK through 06:00 MSK,
    // so early-morning wall posts still belong to the displayed game day.
    var dayStart = tournamentDay ? new Date(tournamentDay + "T06:00:00+03:00") : null;
    var dayEnd = dayStart && Number.isFinite(dayStart.getTime()) ? new Date(dayStart.getTime() + 86400000) : null;
    var payload = {
      action: "club-feed",
      accountIds: accountIds,
      accountIdsAreCanonical: true,
      from: dayStart && Number.isFinite(dayStart.getTime()) ? dayStart.toISOString() : "",
      to: dayEnd ? dayEnd.toISOString() : "",
    };
    return fetch(base + "/api/profile-wall", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(typeof pokerApiAuthJsonBody === "function" ? pokerApiAuthJsonBody(payload) : payload),
    }).then(function (response) {
      if (!response.ok) throw new Error("club_wall_http_" + response.status);
      return response.json();
    }).then(function (data) {
      return (data && Array.isArray(data.posts) ? data.posts : []).map(function (post) {
        var accountId = String(post && post.accountId || "");
        var player = byAccount[accountId] || {};
        var name = friendName(player);
        return {
          id: "wall:" + accountId + ":" + String(post.id || ""),
          type: "personal",
          icon: "✎",
          text: String(post.text || ""),
          image: String(post.image || ""),
          at: post.createdAt,
          actorId: friendId(player) || accountId,
          actorNick: name,
          actorAvatar: friendAvatar(player),
          newsTitle: name,
          newsLines: [String(post.text || "")].filter(Boolean),
          _eventKind: "wall",
        };
      }).filter(function (row) { return row.text || row.image; });
    });
  }

  function loadClubWallNews(force) {
    if (clubWallLoadPromise) return clubWallLoadPromise;
    var base = apiBase();
    if (!base) return Promise.resolve();
    if (!force && clubWallUpdatedAt && Date.now() - clubWallUpdatedAt < 60 * 1000) {
      if (newsModalMode === "club" && clubNewsTab === "wall") renderModalList(clubWallEvents);
      return Promise.resolve();
    }
    clubWallLoading = true;
    if (newsModalMode === "club" && clubNewsTab === "wall") renderModalList(clubWallEvents);
    var request = window.pokerLoadPublicLevelRows(base, force ? 0 : 5 * 60 * 1000).then(function (data) {
      var players = (data && Array.isArray(data.levelRows) ? data.levelRows : []).map(function (row) {
        return Object.assign({}, row, {
          userId: row && (row.profileId || row.userId || row.accountId || row.dtId) || "",
          pokerPlusNickname: row && (row.pokerPlusNickname || row.ratingNick || row.nickname || row.nick) || "",
          pokerPlusName: row && (row.pokerPlusName || row.name || row.displayName) || "",
        });
      });
      return loadClubWallEvents(players, clubTournamentDayKey());
    }).then(function (rows) {
      clubWallEvents = Array.isArray(rows) ? rows : [];
      clubWallUpdatedAt = Date.now();
      writeClubWallEventsCache(clubWallEvents);
      if (newsModalMode === "club" && clubNewsTab === "wall") {
        renderModalList(clubWallEvents);
        loadActiveModalFeedback(clubWallEvents);
      }
    }).catch(function () {
      if (newsModalMode === "club" && clubNewsTab === "wall") renderModalList(clubWallEvents);
    }).finally(function () {
      clubWallLoading = false;
      if (clubWallLoadPromise === request) clubWallLoadPromise = null;
      if (newsModalMode === "club" && clubNewsTab === "wall") renderModalList(clubWallEvents);
    });
    clubWallLoadPromise = request;
    return request;
  }

  function stableClubEvents(nextRows, previousRows) {
    var rows = (Array.isArray(nextRows) ? nextRows : []).filter(function (row) {
      return isCurrentClubEvent(row);
    });
    (Array.isArray(previousRows) ? previousRows : []).forEach(function (row) {
      if (!isDailyClubEvent(row) || !isCurrentClubEvent(row)) return;
      if (/\b50\s*(?:₽|р\.?|руб)/i.test(String(row.text || ""))) return;
      if (!rows.some(function (candidate) { return candidate && candidate.id === row.id; })) rows.push(row);
    });
    return arrangeClubWinEvents(rows);
  }

  function publishClubNewsProgressively(tasks, publish) {
    var results = [{ levelRows: [] }, { winners: [] }, {}, { rows: [] }];
    var remaining = tasks.length, queued = false;
    function flush(){
      if(!queued)return;
      queued=false;
      publish(results.slice(),remaining===0);
    }
    return Promise.all(tasks.map(function (task, index) {
      return Promise.resolve(task).catch(function () { return { failed: true }; }).then(function (result) {
        results[index] = result || {};
        remaining -= 1;
        if(!queued){queued=true;Promise.resolve().then(flush);}
        if(remaining===0)flush();
      });
    }));
  }

  var clubNewsSourcePromise = null;
  var clubNewsSourceCheckedAt = typeof window !== "undefined" && window.POKER_CLUB_NEWS_DATA ? Date.now() : 0;
  function loadClubNews(force) {
    if (clubNewsSourcePromise) return clubNewsSourcePromise;
    if (!force && Date.now() - clubNewsSourceCheckedAt < 5 * 60000) return loadClubNewsContent(force);
    var previous = JSON.stringify(window.POKER_CLUB_NEWS_DATA || {});
    var sourceUrl = new URL("./club-news-recent.js", document.baseURI).href;
    clubNewsSourcePromise = (typeof pokerFetchWithTimeout === "function"
      ? pokerFetchWithTimeout(sourceUrl, { cache: "no-cache" }, 6000)
      : fetch(sourceUrl, { cache: "no-cache" }))
      .then(function (response) {
        if (!response.ok) throw new Error("Club news refresh failed");
        return response.text();
      }).then(function (text) {
        var marker = "window.POKER_CLUB_NEWS_DATA = ";
        var offset = text.indexOf(marker);
        if (offset < 0) throw new Error("Invalid club news data");
        var data = JSON.parse(text.slice(offset + marker.length).trim().replace(/;$/, ""));
        if (!data || !Array.isArray(data.rows) || !data.latestDate) throw new Error("Invalid club news payload");
        if (window.pokerClubNewsArchive && data.archiveVersion !== window.pokerClubNewsArchive.version) {
          window.pokerClubNewsArchive = null;
        }
        if (previous !== JSON.stringify(data)) archivedWinDays.clear();
        window.POKER_CLUB_NEWS_DATA = data;
        clubNewsSourceCheckedAt = Date.now();
      }).catch(function () {
        // Preserve the last usable feed when offline; retry on the next refresh.
      }).then(function () {
        return loadClubNewsContent(force || previous !== JSON.stringify(window.POKER_CLUB_NEWS_DATA || {}));
      }).finally(function () { clubNewsSourcePromise = null; });
    return clubNewsSourcePromise;
  }

  function loadClubNewsContent(force) {
    var base = apiBase();
    if (!base) {
      clubNewsLoading = true;
      renderClubNews();
      scheduleClubNewsRetry();
      return;
    }
    if (clubNewsLoadPromise) return clubNewsLoadPromise;
    if (!force && clubNewsLoaded && clubNewsUpdatedAt && Date.now() - clubNewsUpdatedAt < 60 * 1000) {
      return Promise.resolve();
    }
    if (!clubEvents.length && clubNewsStaticRows().length) {
      clubEvents = buildClubEventsFromRows([], []);
    }
    clubNewsLoading = !clubNewsLoaded;
    renderClubNews();
    var suffix = authSuffix();
    var joiner = suffix ? "&" : "?";
    var tournamentDay = clubTournamentDayKey();
    var dailyRangeQuery = tournamentDay ? "&from=" + encodeURIComponent(tournamentDay) + "&to=" + encodeURIComponent(tournamentDay) : "";
    var request = publishClubNewsProgressively([
      window.pokerLoadPublicLevelRows(base, 5 * 60 * 1000)
        .catch(function () { return { levelRows: [], failed: true }; }),
      cachedFetchJson(
        base + "/api/promo/daily-poker/winners" + suffix + joiner + "limit=100" + dailyRangeQuery,
        "club-news-daily:" + (tournamentDay || "latest") + ":" + suffix,
        60 * 1000,
        { cache: "default" }
      )
        .catch(function () { return { winners: [], failed: true }; }),
      clubTournamentSnapshotsReady().catch(function () { return {}; }),
      cachedFetchJson(base + "/api/club-choice-vote?mode=achievements", "choice-achievements-v1", 5 * 60 * 1000, { cache: "default" })
        .catch(function () { return { rows: [] }; }),
      loadSelfBetNews(),
    ], function (results, complete) {
      var players = (results[0] && Array.isArray(results[0].levelRows) ? results[0].levelRows : []).map(function (row) {
        return Object.assign({}, row, {
          userId: row && (row.profileId || row.userId || row.accountId || row.dtId) || "",
          pokerPlusNickname: row && (row.pokerPlusNickname || row.ratingNick || row.nickname || row.nick) || "",
          pokerPlusName: row && (row.pokerPlusName || row.name || row.displayName) || "",
        });
      });
      clubProfileByNick = {};
      clubRatingSnapshotsByNick = results[2] || {};
      clubProfileLookupPromises = {};
      var ambiguousClubProfileNicks = {};
      players.forEach(function (row) {
        var snapshot = friendSnapshot(row, results[2]);
        var league1Place = Math.max(0, Number(snapshot && snapshot.league1Place) || 0);
        var league2Place = Math.max(0, Number(snapshot && snapshot.league2Place) || 0);
        var ratingLeague = league1Place && (!league2Place || league1Place <= league2Place) ? 1 : (league2Place ? 2 : 0);
        var profile = {
          id: friendId(row),
          profileAvatar: friendAvatar(row),
          avatar: friendAvatar(row) || clubNewsFallbackAvatar(row && row.pokerPlusNickname),
          poker21Linked: !!String(row && (row.p21Id || row.poker21Id || row.pokerPlusUserId) || "").trim(),
          level: Math.max(0, Number(row && (row.statusLevel || row.level)) || 0),
          ratingLeague: ratingLeague,
          ratingPlace: ratingLeague === 1 ? league1Place : (ratingLeague === 2 ? league2Place : 0),
        };
        friendRatingNickCandidates(row).forEach(function (nickname) {
          nicknameMatchKeys(nickname).forEach(function (key) {
          if (!key || ambiguousClubProfileNicks[key]) return;
          if (clubProfileByNick[key] && clubProfileByNick[key].id !== profile.id) {
            delete clubProfileByNick[key];
            ambiguousClubProfileNicks[key] = true;
            return;
          }
          clubProfileByNick[key] = profile;
          });
        });
      });
      var winners = results[1] && Array.isArray(results[1].winners) ? results[1].winners : [];
      var nextClubEvents = stableClubEvents(
        buildClubEventsFromRows(
          players,
          winners,
          results[2],
          results[3] && Array.isArray(results[3].rows) ? results[3].rows : []
        ),
        []
      );
      // Wins are the default tab and must not wait for the optional wall feed.
      // Publish the core club news as soon as its two primary sources settle;
      // wall posts continue loading independently in the background.
      if (nextClubEvents.length) clubEvents = nextClubEvents;
      clubNewsLoaded = clubEvents.length > 0 || complete;
      clubNewsLoading = false;
      if (complete && !results.some(function (result) { return result && result.failed; })) clubNewsUpdatedAt = Date.now();
      clubNewsRetryCount = 0;
      writeClubEventsCache(clubEvents);
      renderClubNews();
      if (newsModalMode === "club") renderModalList(activeModalEvents());

    }).catch(function () {
      clubNewsLoading = true;
      renderClubNews();
      scheduleClubNewsRetry();
    }).finally(function () {
      if (clubNewsLoadPromise === request) clubNewsLoadPromise = null;
      if (newsModalMode === "club" && window.pokerPendingClubNewsEventToken) {
        window.setTimeout(focusPendingClubNewsEvent, 0);
      }
    });
    clubNewsLoadPromise = request;
    return request;
  }

  function init() {
    events = readRenderedEventsCache();
    clubEvents = readClubEventsCache();
    clubWallEvents = readClubWallEventsCache();
    // The generated tournament feed is already on the page. Use it for the
    // first paint instead of holding the ticker behind two network requests.
    // Remote data still replaces this snapshot with real profiles and daily
    // poker winners as soon as both requests finish.
    if (!clubEvents.length && clubNewsStaticRows().length) {
      clubEvents = buildClubEventsFromRows([], []);
    }
    // Cached/generated rows are the progressive first paint. The live refresh
    // can replace and extend them without blanking the ticker or the modal.
    clubNewsLoaded = false;
    function refreshVisibleClubNews() {
      var modal = el("homeFriendNewsModal");
      if ((document.body.dataset.view === "home" && el("homeClubNewsTrack")) || (modal && !modal.hidden && newsModalMode === "club")) loadClubNews();
    }
    var badgePending = null;
    var badgeAt = 0;
    function refreshFriendNews() {
      if (document.hidden || !hasNewsAuth()) return;
      var modal = el("homeFriendNewsModal");
      if (modal && !modal.hidden && newsModalMode === "friends") return load();
      if (friendNewsLoadPromise || badgePending || Date.now() - badgeAt < 30000) return;
      var generation = friendAuthGeneration;
      var sequence = loadSequence;
      var ids = (badgeRows || events).filter(isUnreadFriendEvent).map(function (row) { return row.id; });
      var request = friendNewsRequest({ action: "badge", accountId: friendNewsAccountId, ids: ids })
        .then(function (data) {
          if (generation !== friendAuthGeneration || sequence !== loadSequence || !data.accountId) return;
          if (friendNewsAccountId !== data.accountId) { friendReadIds = {}; friendReadPending = {}; }
          friendNewsAccountId = data.accountId;
          friendTrackingSince = Date.parse(data.trackingSince);
          restoreFriendReadCache();
          (data.readIds || []).forEach(function (id) { friendReadIds[id] = true; });
          var rows = new Map();
          readRenderedEventsCache().filter(function (row) { return !String(row.id).startsWith("shared-tournament:"); }).concat(data.shared || []).forEach(function (row) { rows.set(row.id, row); });
          badgeRows = Array.from(rows.values());
          badgeAt = Date.now();
          updateFriendNewsBadges();
        }).catch(function () {}).finally(function () { if (badgePending === request) badgePending = null; });
      badgePending = request;
    }
    mountWhenProfileReady();
    Promise.resolve(window.pokerNewsStartupReady).then(function () {
      refreshVisibleClubNews();
      refreshFriendNews();
    });
    window.addEventListener("poker-profile-friends-ready", function (event) {
      refreshFriendNews();
    });
    function resetFriendNewsForAuth() {
      friendAuthGeneration += 1;
      badgePending = null; badgeRows = null; badgeAt = 0;
      eventFeedback = {};
      feedbackDetailsPending = Object.create(null);
      feedbackSummaryCache = Object.create(null);
      loadSequence += 1;
      friendNewsLoadPromise = null;
      envelopePromise = null;
      envelopeValue = null;
      envelopeAt = 0;
      friendNewsAccountId = "";
      friendTrackingSince = null;
      friendReadIds = {};
      friendReadPending = {};
      sharedFriendEvents = [];
      lastFriendsSignature = "";
      lastLoadAt = 0;
      friendNewsLoading = true;
      friendNewsLoaded = false;
      events = [];
      try { sessionStorage.removeItem(RENDERED_EVENTS_CACHE_KEY); } catch (error) {}
      render();
      refreshFriendNews();
      refreshVisibleClubNews();
    }
    window.addEventListener("poker-admin-access", function () { renderModalList(activeModalEvents()); });
    window.addEventListener("poker-auth-changed", resetFriendNewsForAuth);
    window.addEventListener("poker-telegram-auth", resetFriendNewsForAuth);
    window.addEventListener("focus", function () { refreshFriendNews(); refreshVisibleClubNews(); });
    setInterval(function () {
      if (typeof document !== "undefined" && document.hidden) return;
      // Refresh badges even when Profile has not been opened.
      refreshFriendNews();
      refreshVisibleClubNews();
    }, 15 * 60 * 1000);
  }

  window.pokerOpenFriendNews = function () {
    ensureDom();
    bind();
    openModal();
  };
  window.pokerReadCachedPlayerNews = readPlayerNewsCache;

  function playerProgressEvents(id, nick) {
    var nickKey = matchKey(nick);
    return [
      LEVEL_EVENTS_KEY,
      CLUB_LEVEL_EVENTS_KEY,
      RATING_RISE_EVENTS_KEY,
      CLUB_RATING_RISE_EVENTS_KEY,
    ].reduce(function (rows, key) {
      return rows.concat(readJson(key, []));
    }, []).filter(function (row, index, rows) {
      if (!row || !isRecentEvent(row.at)) return false;
      var matches = !!id && String(row.actorId || "").trim() === id;
      if (!matches && nickKey) matches = matchKey(row.actorNick) === nickKey;
      if (!matches && nickKey && Array.isArray(row.affectedActorNicks)) {
        matches = row.affectedActorNicks.some(function (value) { return matchKey(value) === nickKey; });
      }
      if (!matches && nickKey) {
        var text = String(row.text || "").trim();
        matches = matchKey(text.slice(0, nick.length)) === nickKey &&
          (!text.charAt(nick.length) || /\s/.test(text.charAt(nick.length)));
      }
      return matches && rows.findIndex(function (candidate) { return candidate && candidate.id === row.id; }) === index;
    });
  }

  window.pokerGetPlayerNews = function (identity, options) {
    var playerNewsGeneration = friendAuthGeneration;
    options = options || {};
    var player = identity && typeof identity === "object" ? identity : {};
    var id = String(player.userId || player.accountId || player.id || "").trim();
    var nick = String(player.pokerPlusNickname || player.ratingNick || player.nick || player.name || "").replace(/^@+/, "").trim();
    if (!nick) return Promise.resolve([]);
    var base = apiBase();
    var suffix = authSuffix();
    var joiner = suffix ? "&" : "?";
    var pseudoFriend = {
      userId: id || ("player:" + matchKey(nick)),
      accountId: String(player.accountId || id || "").trim(),
      p21Id: String(player.p21Id || player.poker21Id || player.pokerPlusUserId || "").trim(),
      pokerPlusNickname: nick,
      pokerPlusName: String(player.pokerPlusName || player.displayName || "").trim(),
      profileBirthDate: String(player.profileBirthDate || player.birthDate || "").trim(),
      avatarUrl: String(player.avatarUrl || player.avatar || "").trim(),
    };
    var emptyRows = Promise.resolve({ rows: [] });
    var emptyWinners = Promise.resolve({ winners: [] });
    var snapshotsPromise = tournamentSnapshotsReady([pseudoFriend]);
    var dailyPromise = base
      ? cachedFetchJson(base + "/api/promo/daily-poker/winners" + suffix + joiner + "limit=50", "daily-winners-50:" + suffix, 60 * 1000, { cache: "default" })
        .catch(function () { return { winners: [] }; })
      : emptyWinners;
    var sngPromise = base
      ? { rows: window.pokerSavedSngAchievementRows() }
      : emptyRows;
    var choicePromise = base
      ? cachedFetchJson(base + "/api/club-choice-vote?mode=achievements", "choice-achievements-v1", 5 * 60 * 1000, { cache: "default" })
        .catch(function () { return { rows: [] }; })
      : emptyRows;
    snapshotsPromise.then(function (snapshots) {
      if (playerNewsGeneration !== friendAuthGeneration) return;
      if (typeof options.onUpdate !== "function") return;
      var quickRows = attachFriendAvatars(
        mergeRelatedPlayerEvents(recentTournamentEvents([pseudoFriend], snapshots || {}).concat(
          birthdayEvents([pseudoFriend]),
          playerProgressEvents(id, nick),
          readPlayerNewsCache(identity)
        )),
        [pseudoFriend]
      ).sort(function (a, b) { return eventTime(b && b.at) - eventTime(a && a.at); })
        .filter(function (row, index, rows) {
          return row && rows.findIndex(function (candidate) { return candidate.id === row.id; }) === index;
        }).slice(0, MAX_EVENTS);
      if (quickRows.length) options.onUpdate(quickRows);
    }).catch(function () {});
    return Promise.all([
      snapshotsPromise,
      dailyPromise,
      sngPromise,
      choicePromise,
      loadFriendNewsEnvelope().catch(function () { return { sharedEvents: [] }; }),
    ]).then(function (results) {
      if (playerNewsGeneration !== friendAuthGeneration) return [];
      var snapshots = results[0] || {};
      var shared = (results[4] && results[4].sharedEvents || []).filter(function (row) {
        return [id, player.accountId, player.dtId].filter(Boolean).some(function (account) {
          return (row.affectedActorIds || []).indexOf(String(account)) !== -1;
        });
      });
      var history = recentTournamentEvents([pseudoFriend], snapshots).concat(shared);
      var daily = winnerEvents(
        [pseudoFriend],
        results[1] && Array.isArray(results[1].winners) ? results[1].winners : []
      );
      var achievements = achievementEvents(
        [pseudoFriend],
        results[2] && Array.isArray(results[2].rows) ? results[2].rows : [],
        results[3] && Array.isArray(results[3].rows) ? results[3].rows : []
      );
      var birthdays = birthdayEvents([pseudoFriend]);
      var progress = playerProgressEvents(id, nick);
      var cached = readRenderedEventsCache().filter(function (row) {
        if (!row || row.id === "empty") return false;
        if (id && String(row.actorId || "").trim() === id) return true;
        if (nick && matchKey(row.actorNick) === matchKey(nick)) return true;
        var text = String(row.text || "").trim();
        return !!nick &&
          matchKey(text.slice(0, nick.length)) === matchKey(nick) &&
          (!text.charAt(nick.length) || /\s/.test(text.charAt(nick.length)));
      });
      var rows = attachFriendAvatars(mergeRelatedPlayerEvents(history.concat(daily, achievements, birthdays, progress, cached)), [pseudoFriend])
        .sort(function (a, b) { return eventTime(b && b.at) - eventTime(a && a.at); })
        .filter(function (row, index, rows) {
          return row && rows.findIndex(function (candidate) { return candidate.id === row.id; }) === index;
        })
        .slice(0, MAX_EVENTS);
      writePlayerNewsCache(identity, rows);
      return rows;
    }).catch(function () { return []; });
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true });
  else init();
})();
