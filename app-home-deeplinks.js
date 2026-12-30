// Home deep links: Telegram/PWA startapp routing and notification open glue.

function pokerInitHomeDeepLinks(opts) {
  opts = opts || {};
  var openGazette = typeof opts.openGazette === "function" ? opts.openGazette : null;
  var startParam = pokerReadTelegramLaunchStartParam();
  startParam = pokerNormalizeWebAppStartParam(startParam);
  function parseStreamsRoomIdFromStartParam(val) {
    if (!val) return null;
    val = String(val).trim();
    if (!val) return null;
    var m =
      val.match(/^streams_(\d{6})$/) ||
      val.match(/startapp=streams_(\d{6})/i);
    if (m && m[1]) return m[1];
    if (/^\d{6}$/.test(val)) return val;
    return null;
  }
  function resolveHallFameStartParamLocal(val) {
    val = String(val || "").trim();
    if (!val) return null;
    if (val === "hall_fame" || val === "blog_top15" || val === "hall_top15" || val === "hall_fame_top2026") return "top2026";
    if (val === "hall_fame_legends") return "legends";
    if (val === "hall_fame_cups") return "cups";
    if (val === "hall_fame_photos") return "photos";
    if (val === "hall_fame_shame") return "shame";
    if (/^hall_fame_achievements(?:_[A-Za-z0-9_-]+)?$/.test(val)) return "achievements";
    return null;
  }
  function openViewThen(viewName, afterReady, fallbackDelay) {
    setTimeout(function () {
      if (typeof setView === "function") setView(viewName);
      var ready = false;
      try {
        ready = typeof window.pokerEnsureViewScripts === "function"
          ? window.pokerEnsureViewScripts(viewName)
          : false;
      } catch (eEnsureViewScripts) {
        ready = false;
      }
      function runAfterReady() {
        setTimeout(function () {
          if (typeof afterReady === "function") afterReady();
        }, fallbackDelay == null ? 80 : fallbackDelay);
      }
      if (ready && typeof ready.then === "function") {
        ready.then(runAfterReady).catch(runAfterReady);
        return;
      }
      runAfterReady();
    }, 0);
  }
  var coolerDuel = String(startParam || "").match(/^cooler_duel_([a-f0-9]{12})$/i);
  try {
    var coolerQuery = new URLSearchParams(location.search).get("coolerDuel");
    if (coolerQuery && /^[a-f0-9]{12}$/i.test(coolerQuery)) coolerDuel = [coolerQuery, coolerQuery];
  } catch (eCoolerQuery) {}
  if (coolerDuel) {
    openViewThen("profile");
    return;
  }
  function retryDeepLinkAction(action, attemptsLeft) {
    var left = attemptsLeft == null ? 40 : Math.max(1, Number(attemptsLeft) || 1);
    var run = function () {
      var opened = false;
      try { opened = action() === true; } catch (eAction) { opened = false; }
      if (!opened && --left > 0) setTimeout(run, 250);
    };
    run();
  }
  function ensureHomeViewForDeepLink() {
    var currentView = document.body && document.body.getAttribute("data-view");
    if (!currentView || currentView === "home") return;
    try {
      if (typeof setView === "function") setView("home");
    } catch (eSetHomeView) {}
  }
  function ensureHomeModalDependencies(domains) {
    var pending = [];
    try {
      if (typeof window.pokerEnsureGlobalModalsHtml === "function") {
        pending.push(window.pokerEnsureGlobalModalsHtml());
      }
    } catch (eGlobalModals) {}
    try {
      if (domains && domains.length && typeof window.pokerEnsureLazyDomains === "function") {
        pending.push(window.pokerEnsureLazyDomains(domains, { styles: true, scripts: true }));
      }
    } catch (eLazyDomains) {}
    return Promise.all(pending.map(function (item) {
      return Promise.resolve(item).catch(function () { return false; });
    }));
  }
  function openHomeModalDeepLink(action, domains) {
    ensureHomeViewForDeepLink();
    ensureHomeModalDependencies(domains).then(function () {
      retryDeepLinkAction(action, 40);
    });
  }
  /**
   * Один вход для deep link: Telegram start_param и PWA/браузер ?startapp=… (+ ?with= для club_chat_dm).
   * Раньше почти всё обрабатывалось только из Telegram — ссылки с query открывали главную.
   */
  function pokerConsumeScheduleStartAppQuery() {
    try {
      if (typeof window === "undefined" || !window.location || typeof window.history === "undefined") return;
      if (!window.history || typeof window.history.replaceState !== "function") return;
      var url = new URL(window.location.href);
      var startApp = pokerNormalizeWebAppStartParam(pokerStartAppQueryFromUrlSearchParams(url.searchParams));
      if (startApp !== "schedule") return;
      url.searchParams.delete("startapp");
      window.history.replaceState(window.history.state, "", url.pathname + url.search + url.hash);
    } catch (eConsumeScheduleStartApp) {}
  }
	  var trackedPushClicks = new Set();
  function pokerApplyStartAppDeepLink(startParamRaw, opts) {
    opts = opts || {};
    var withPeerOpt = opts.withPeer != null ? String(opts.withPeer).trim() : "";
    var startParam = startParamRaw != null ? String(startParamRaw).trim() : "";
    if (!startParam) return;
    try {
      var clickToken=new URL(window.location.href).searchParams.get('_push_open');
      if(clickToken&&!trackedPushClicks.has(clickToken)&&typeof window.pokerTrackEngagement==='function') {
        trackedPushClicks.add(clickToken);
        var reviewId=/^review_([a-f0-9]{24})$/.exec(startParam);
        window.pokerTrackEngagement('push_opened',{entity:reviewId?reviewId[1]:startParam,source:'notification',once:true,onceKey:clickToken}).then(function(result){if(!result.ok)trackedPushClicks.delete(clickToken);});
      }
    } catch (_) {}
    if (typeof pokerSplitReferralStartParam === "function") {
      var refSplit = pokerSplitReferralStartParam(startParam);
      if (refSplit && refSplit.routeStartParam) startParam = refSplit.routeStartParam;
    }
    if (window.pokerPlayerChatEnabled === false && /^club_chat(?:$|_dm)/.test(startParam)) return;
    var prizeLink = /^club_prizes_(month|year|all)$/.exec(startParam);
    if (prizeLink) {
      openHomeModalDeepLink(function () {
        return window.pokerOpenPrizeLink?.(["month", "year", "all"].indexOf(prizeLink[1]));
      });
      return;
    }
    if (startParam === "hands") {
      openHomeModalDeepLink(function () {
        return typeof window.pokerOpenHandFeed === "function" && window.pokerOpenHandFeed();
      });
      return;
    }
    var sharedHand = /^hand_([a-z0-9]{1,48})(?:_([a-f0-9]{32}))?$/.exec(startParam);
    if (sharedHand) {
      openHomeModalDeepLink(function () {
        if (typeof window.pokerOpenSharedHand !== "function") return false;
        window.pokerOpenSharedHand(sharedHand[1],sharedHand[2]);
        return true;
      });
      return;
    }
    var statsGrant = /^link_stats_([a-f0-9]{64})(?:_([a-f0-9]{64}))?$/.exec(startParam);
    if (statsGrant) {
      var token = statsGrant[1] + (statsGrant[2] ? "." + statsGrant[2] : "");
      window.location.replace("./link-stats.html#" + token);
      return;
    }
    var tableAlertsLink = /^table_alerts_(game|player)$/.exec(startParam);
    if (tableAlertsLink) {
      openHomeModalDeepLink(function () {
        if (typeof window.pokerOpenTableAlertSettings !== 'function') return false;
        window.pokerOpenTableAlertSettings(tableAlertsLink[1]);
        return true;
      });
      return;
    }
    var createGame=/^create_(billiards|chess|short|long)$/.exec(startParam);
    if(createGame){openHomeModalDeepLink(function(){return createGame[1]==='billiards'?typeof window.pokerOpenBilliardsInvite==='function'&&window.pokerOpenBilliardsInvite('',false,true):typeof window.pokerOpenBoardGames==='function'&&window.pokerOpenBoardGames(createGame[1],null,false,null,false,true);},['villa']);return;}
    if(startParam==='games_chess'){openHomeModalDeepLink(function(){return typeof window.pokerOpenVillaGameRoom==='function'&&window.pokerOpenVillaGameRoom('chess');},['villa']);return;}
    if(startParam==='games_hall'){openHomeModalDeepLink(function(){return typeof window.pokerOpenVillaGameRoom==='function'&&window.pokerOpenVillaGameRoom('nards');},['villa']);return;}
    var nardsAppearance=/^nards_appearance_(outside|inside|pieces|dice)$/.exec(startParam);
    if(nardsAppearance){openHomeModalDeepLink(function(){return typeof window.pokerOpenBoardGames==='function'&&window.pokerOpenBoardGames('long',null,false,nardsAppearance[1]);},['villa']);return;}
    var dartsLink=/^darts_(watch_)?([A-HJ-NP-Z2-9]{10})$/.exec(startParam);
    if(dartsLink){openHomeModalDeepLink(function(){return typeof window.pokerOpenDarts==='function'&&window.pokerOpenDarts(dartsLink[2],!!dartsLink[1]);},['villa']);return;}
    var nardsTournament=/^nards_tour_([A-HJ-NP-Z2-9]{10})(?:_([A-HJ-NP-Z2-9]{10}))?$/.exec(startParam);
    if(nardsTournament){openHomeModalDeepLink(function(){return typeof window.pokerOpenNardsTournaments==='function'&&window.pokerOpenNardsTournaments(nardsTournament[1],nardsTournament[2]);},['villa']);return;}
    var boardLink=/^board_(watch_)?([A-HJ-NP-Z2-9]{10})$/.exec(startParam);
    if(boardLink){openHomeModalDeepLink(function(){return typeof window.pokerOpenBoardGames==='function'&&window.pokerOpenBoardGames('chess',boardLink[2],!!boardLink[1]);},['villa']);return;}
    if(startParam==='nards'||startParam==='chess'){
      openHomeModalDeepLink(function(){return typeof window.pokerOpenBoardGames==='function'&&window.pokerOpenBoardGames(startParam==='chess'?'chess':'long');},['villa']);
      return;
    }
    if(startParam==='billiards'){
      openHomeModalDeepLink(function(){return typeof window.pokerOpenBilliardsRoom==='function'&&window.pokerOpenBilliardsRoom();},['villa']);
      return;
    }
    var billiardsWatch=/^billiards_watch_([A-HJ-NP-Z2-9]{10})$/.exec(startParam);
    if(billiardsWatch){openHomeModalDeepLink(function(){return typeof window.pokerOpenBilliardsInvite==='function'&&window.pokerOpenBilliardsInvite(billiardsWatch[1],true);},['villa']);return;}
    var billiardsInvite=/^billiards_([A-HJ-NP-Z2-9]{10})$/.exec(startParam);
    if(billiardsInvite){openHomeModalDeepLink(function(){return typeof window.pokerOpenBilliardsInvite==='function'&&window.pokerOpenBilliardsInvite(billiardsInvite[1]);},['villa']);return;}
    if(startParam==='admin_deposits'){
      openHomeModalDeepLink(function(){return typeof window.pokerOpenDepositsDeepLink==='function'&&window.pokerOpenDepositsDeepLink();}, ['admin-deposits']);
      return;
    }
    if (startParam === "villa" || startParam === "player_hall" || startParam === "garage") {
      openHomeModalDeepLink(function () {
        var open = startParam === "garage" ? window.pokerOpenPlayerGarage : window.pokerOpenPlayerHall;
        if (typeof open !== "function") return false;
        open();
        return true;
      }, ["villa"]);
      return;
    }
    var tournamentBetMatch = startParam.match(/^tournament_bet_(tb_[a-z0-9_:-]+)$/i);
    if (startParam === "tournament_bet" || tournamentBetMatch) {
      openHomeModalDeepLink(function () {
        if (typeof window.pokerOpenTournamentBetDeepLink !== "function") return false;
        window.pokerOpenTournamentBetDeepLink(tournamentBetMatch ? tournamentBetMatch[1] : "");
        return true;
      }, ["tournament-bet"]);
      return;
    }
    if (startParam === "news" || startParam.indexOf("news_") === 0) {
      var articleNum = startParam === "news" ? undefined : parseInt(startParam.replace("news_", ""), 10);
      if (startParam !== "news" && (Number.isNaN(articleNum) || articleNum < 0)) articleNum = undefined;
      openHomeModalDeepLink(function () {
        var openNews = typeof window.openGazette === "function" ? window.openGazette : openGazette;
        if (typeof openNews !== "function") return false;
        openNews("news", articleNum);
        return true;
      });
      return;
    }
    var clubNewsEventMatch = startParam.match(/^club_news_([a-z0-9]+)$/i);
    if (startParam === "club_news" || startParam === "club_feed" || clubNewsEventMatch) {
      if (startParam === "club_feed" && opts.initial) {
        if (window.pokerInitialClubFeedHandled) return;
        window.pokerInitialClubFeedHandled = true;
      }
      window.pokerPendingClubNewsEventToken = clubNewsEventMatch ? clubNewsEventMatch[1].toLowerCase() : "";
      ensureHomeViewForDeepLink();
      // The feed script mounts the modal itself. Waiting for the DOM alone
      // cannot start a cold club_news launch.
      if (!document.getElementById("homeFriendNewsModal") && typeof window.pokerEnsureLazyDomains === "function") {
        window.pokerNewsOpening?.(true);
        Promise.resolve(window.pokerEnsureLazyDomains(["home-news-feed"])).catch(function () {
          window.pokerNewsOpening?.(false);
        });
      }
      retryDeepLinkAction(function () {
        if (typeof window.pokerOpenClubNewsModal !== "function") return false;
        if (!document.getElementById("homeFriendNewsModal")) return false;
        window.pokerOpenClubNewsModal();
        window.pokerNewsOpening?.(false);
        return true;
      }, 40);
      return;
    }
    if (startParam === "club_guestbook_reviews" || startParam === "club_guestbook_complaints" || startParam === "club_guestbook_suggestions") {
      openHomeModalDeepLink(function () {
        if (typeof window.pokerOpenClubGuestbook !== "function") return false;
        var tabName = startParam === "club_guestbook_complaints" ? "complaint" : (startParam === "club_guestbook_suggestions" ? "suggestion" : "review");
        window.pokerOpenClubGuestbook(tabName);
        return true;
      });
      return;
    }
    var reviewMatch = /^review_([a-f0-9]{24})$/.exec(startParam);
    if (reviewMatch || startParam === "club_reviews") {
      window.pokerPendingReviewId = reviewMatch ? reviewMatch[1] : "";
      openViewThen("club-reviews");
      return;
    }
    if (startParam === "friend_news") {
      if (typeof setView === "function") setView("profile", { behindModal: true });
      retryDeepLinkAction(function () {
        if (typeof window.pokerOpenFriendNews !== "function") return false;
        window.pokerOpenFriendNews();
        return true;
      });
      return;
    }
    if (startParam === "profile_friends") {
      setTimeout(function () {
        if (typeof setView === "function") setView("profile", { behindModal: true });
        retryDeepLinkAction(function () {
          var friendsButton = document.getElementById("profileFriendsBtn");
          if (!friendsButton) return false;
          friendsButton.click();
          return true;
        }, 40);
      }, 0);
      return;
    }
    if (startParam === "winter_rating") {
      setTimeout(function () {
        if (typeof setView === "function") setView("winter-rating");
      }, 0);
      return;
    }
    if (startParam === "spring_rating") {
      setTimeout(function () {
        if (typeof setView === "function") setView("spring-rating");
      }, 0);
      return;
    }
    if (startParam === "summer_rating") {
      setTimeout(function () {
        if (typeof setView === "function") setView("summer-rating");
      }, 0);
      return;
    }
    var playerProfileMatch = startParam.match(/^player_profile_([A-Za-z0-9_-]+)$/);
    if (playerProfileMatch && playerProfileMatch[1]) {
      var sharedProfileId = playerProfileMatch[1];
      var commentEventId = new URLSearchParams(window.location.search).get("profile_event");
      if (commentEventId) {
        var commentAttempts = 0;
        var focusComment = function () {
          var row = Array.from(document.querySelectorAll("[data-profile-event-id]")).find(function (node) { return node.getAttribute("data-profile-event-id") === commentEventId; });
          if (row) {
            var toggle = row.querySelector("[data-profile-event-comments]");
            var comments = row.querySelector(".chat-user-modal__news-comments");
            if (toggle && comments && comments.hidden) toggle.click();
            var updated = Array.from(document.querySelectorAll("[data-profile-event-id]")).find(function (node) { return node.getAttribute("data-profile-event-id") === commentEventId; });
            if (updated) updated.scrollIntoView({block:"center"});
          } else if (++commentAttempts < 40) setTimeout(focusComment, 400);
        };
        setTimeout(focusComment, 400);
      }

      setTimeout(function () {
        if (typeof setView === "function") setView("home");
        var ready = typeof window.pokerEnsureLazyDomains === "function"
          ? window.pokerEnsureLazyDomains(["public-player"], { styles: true, scripts: true })
          : Promise.resolve();
        Promise.resolve(ready).catch(function () {}).then(function () {
          retryDeepLinkAction(function () {
            if (typeof window.pokerOpenChatUserModalSafe === "function") {
              window.pokerOpenChatUserModalSafe(sharedProfileId, "Игрок", "");
              return true;
            }
            if (typeof window.openChatUserModalById === "function" && window.openChatUserModalById.__pokerFallback !== true) {
              window.openChatUserModalById(sharedProfileId, "Игрок", "");
              return true;
            }
            return false;
          }, 40);
        });
      }, 0);
      return;
    }
    if (startParam === "spring_rating_league_1" || startParam === "spring_rating_league_2") {
      var leagueNum = startParam === "spring_rating_league_1" ? "1" : "2";
      openViewThen("spring-rating", function () {
        if (typeof window.switchSpringRatingMainTab === "function") window.switchSpringRatingMainTab(leagueNum);
      }, 120);
      return;
    }
    if (startParam === "summer_rating_league_1" || startParam === "summer_rating_league_2") {
      var summerLeagueNum = startParam === "summer_rating_league_1" ? "1" : "2";
      openViewThen("summer-rating", function () {
        if (typeof window.switchSpringRatingMainTab === "function") window.switchSpringRatingMainTab(summerLeagueNum);
      }, 120);
      return;
    }
    if (startParam === "summer_rating_days" || startParam === "spring_rating_days") {
      var daysView = startParam === "summer_rating_days" ? "summer-rating" : "spring-rating";
      openViewThen(daysView, function () {
        if (typeof window.switchSpringRatingMainTab === "function") window.switchSpringRatingMainTab("top");
      }, 120);
      return;
    }
    if (startParam.indexOf("winter_rating_player_") === 0) {
      var playerNickW = decodeURIComponent(startParam.replace("winter_rating_player_", "").replace(/\+/g, " "));
      if (playerNickW) {
        openViewThen("winter-rating", function () {
          if (typeof openWinterRatingPlayerModal === "function") openWinterRatingPlayerModal(playerNickW);
        }, 120);
      }
      return;
    }
    if (startParam.indexOf("spring_rating_player_") === 0) {
      var playerNickS = decodeURIComponent(startParam.replace("spring_rating_player_", "").replace(/\+/g, " "));
      if (playerNickS) {
        openViewThen("spring-rating", function () {
          if (typeof openWinterRatingPlayerModal === "function") openWinterRatingPlayerModal(playerNickS);
        }, 120);
      }
      return;
    }
    if (startParam.indexOf("summer_rating_player_") === 0) {
      var playerNickSummer = decodeURIComponent(startParam.replace("summer_rating_player_", "").replace(/\+/g, " "));
      if (playerNickSummer) {
        openViewThen("summer-rating", function () {
          if (typeof openWinterRatingPlayerModal === "function") openWinterRatingPlayerModal(playerNickSummer);
        }, 120);
      }
      return;
    }
    if (startParam.indexOf("rating_") === 0 && startParam.indexOf("spring_rating_date_") !== 0 && startParam.indexOf("summer_rating_date_") !== 0) {
      var dateParamR = startParam.replace("rating_", "").replace(/_/g, ".");
      openViewThen("winter-rating", function () {
        if (typeof window.openWinterRatingDatePanel === "function") window.openWinterRatingDatePanel(dateParamR);
      }, 120);
      return;
    }
    if (startParam.indexOf("summer_rating_date_") === 0) {
      var dateParamSummer = startParam.replace("summer_rating_date_", "").replace(/_/g, ".");
      openViewThen("summer-rating", function () {
        if (typeof window.openWinterRatingDatePanel === "function") window.openWinterRatingDatePanel(dateParamSummer);
      }, 120);
      return;
    }
    if (startParam.indexOf("spring_rating_date_") === 0) {
      var dateParamSp = startParam.replace("spring_rating_date_", "").replace(/_/g, ".");
      openViewThen("spring-rating", function () {
        if (typeof window.openWinterRatingDatePanel === "function") window.openWinterRatingDatePanel(dateParamSp);
      }, 120);
      return;
    }
    if (
      startParam === "rating_top_past" ||
      startParam === "rating_top_current" ||
      startParam === "rating_top_february" ||
      startParam === "rating_top_mar"
    ) {
      var ratingTopKind =
        startParam === "rating_top_current" ? "current" : startParam === "rating_top_february" ? "feb" : startParam === "rating_top_mar" ? "feb" : "past";
      var viewForTop = startParam === "rating_top_mar" ? "spring-rating" : "winter-rating";
      openViewThen(viewForTop, function () {
        if (typeof window.openWinterRatingWeekTopModal === "function") window.openWinterRatingWeekTopModal(ratingTopKind);
      }, 120);
      return;
    }
    if (startParam === "daily_prediction") {
      setTimeout(function () {
        openHomeModalDeepLink(function () {
          if (typeof openDailyPredictionModal !== "function") return false;
          openDailyPredictionModal(); return true;
        }, ["learning"]);
      }, 0);
      return;
    }
    var hallSecStart = typeof resolveHallFameSectionFromStartParam === "function"
      ? resolveHallFameSectionFromStartParam(startParam)
      : resolveHallFameStartParamLocal(startParam);
    if (hallSecStart) {
      window.__pendingHallFameSection = hallSecStart;
      if (hallSecStart === "achievements") {
        window.__pendingHallAchievementStartParam = startParam;
      }
      setTimeout(function () {
        if (typeof navigateToHallFameSection === "function") navigateToHallFameSection(hallSecStart);
        else if (typeof setView === "function") setView("hall-of-fame");
      }, 0);
      return;
    }
    var raffleCompletedTargetId = typeof window !== "undefined" && typeof window.pokerParseRaffleCompletedStartParam === "function"
      ? window.pokerParseRaffleCompletedStartParam(startParam)
      : "";
    var raffleActiveTargetId = typeof window !== "undefined" && typeof window.pokerParseRaffleActiveStartParam === "function"
      ? window.pokerParseRaffleActiveStartParam(startParam)
      : "";
    if (startParam === "raffles" || raffleActiveTargetId || raffleCompletedTargetId) {
      if (raffleActiveTargetId) window.__pendingRaffleActiveId = raffleActiveTargetId;
      if (raffleCompletedTargetId) window.__pendingRaffleCompletedId = raffleCompletedTargetId;
      setTimeout(function () {
        if (typeof setView === "function") {
          setView(
            "raffles",
            raffleCompletedTargetId
              ? { raffleCompletedTarget: true }
              : raffleActiveTargetId
                ? { raffleActiveTarget: true }
                : undefined
          );
        }
      }, 0);
      return;
    }
    if (startParam === "video_lessons") {
      setTimeout(function () {
        if (typeof setView === "function") setView("video-lessons");
      }, 0);
      return;
    }
    if (startParam === "vl_reviews_nikolay" || startParam === "video_lessons_reviews_nikolay") {
      window.__pendingVideoLessonsOpenReviews = true;
      setTimeout(function () {
        if (typeof setView === "function") setView("video-lessons");
      }, 0);
      return;
    }
    if (startParam === "club_chat") {
      window.__pendingOpenClubChatGeneral = true;
      setTimeout(function () {
        if (typeof setView === "function") setView("chat");
        if (typeof window.tryTelegramWebAppExpandBurst === "function") window.tryTelegramWebAppExpandBurst();
      }, 0);
      return;
    }
    var dmDeepLink = typeof pokerParseClubChatDmStartParam === "function"
      ? pokerParseClubChatDmStartParam(startParam, withPeerOpt)
      : { match: startParam === "club_chat_dm", peer: withPeerOpt };
    if (dmDeepLink && dmDeepLink.match) {
      if (dmDeepLink.peer) {
        window.__pendingOpenChatPersonalFromDeepLink = {
          userId: dmDeepLink.peer,
          userName: null,
          peerP21Id: null,
        };
      }
      setTimeout(function () {
        if (typeof setView === "function") setView("chat");
        if (typeof window.tryTelegramWebAppExpandBurst === "function") window.tryTelegramWebAppExpandBurst();
      }, 0);
      return;
    }
    if (startParam === "club_charter") {
      setTimeout(function () {
        openHomeModalDeepLink(function () {
          if (typeof window.openClubCharterModal !== "function") return false;
          window.openClubCharterModal(); return true;
        });
      }, 0);
      return;
    }
    if (startParam === "private_cash") {
      setTimeout(function () {
        if (typeof setView === "function") setView("home");
        retryDeepLinkAction(function () {
          if (typeof window.pokerOpenHomeWidgetModal === "function") {
            window.pokerOpenHomeWidgetModal("private-cash"); return true;
          }
          if (typeof window.openPrivateCashModal !== "function") return false;
          window.openPrivateCashModal(); return true;
        });
      }, 0);
      return;
    }
    if (startParam === "sng_champions") {
      setTimeout(function () {
        if (typeof setView === "function") setView("home");
        var attempts = 0;
        var openSngChampions = function () {
          attempts += 1;
          if (typeof window.pokerOpenHomeWidgetModal === "function") {
            Promise.resolve(window.pokerOpenHomeWidgetModal("sng-champions")).then(function (opened) {
              if (opened) return;
              if (typeof window.openSngChampionsModal === "function") window.openSngChampionsModal();
              else if (attempts < 40) setTimeout(openSngChampions, 250);
            }).catch(function () {
              if (typeof window.openSngChampionsModal === "function") window.openSngChampionsModal();
              else if (attempts < 40) setTimeout(openSngChampions, 250);
            });
            return;
          }
          if (typeof window.openSngChampionsModal === "function") {
            window.openSngChampionsModal();
            return;
          }
          if (attempts < 40) setTimeout(openSngChampions, 250);
        };
        setTimeout(openSngChampions, 250);
      }, 0);
      return;
    }
    if (startParam === "club_choice_vote" || startParam === "club_choice_vote_current") {
      setTimeout(function () {
        if (typeof setView === "function") setView("home");
        retryDeepLinkAction(function () {
          if (typeof window.pokerOpenHomeWidgetModal === "function") {
            window.pokerOpenHomeWidgetModal("club-choice-vote"); return true;
          }
          if (typeof window.openClubChoiceVoteModal !== "function") return false;
          window.openClubChoiceVoteModal(); return true;
        });
      }, 0);
      return;
    }
    if (startParam === "vpn_proxy" || startParam === "vpn_proxy_vpn") {
      setTimeout(function () {
        openHomeModalDeepLink(function () {
          if (typeof window.openVpnProxyModal !== "function") return false;
          window.openVpnProxyModal({ tab: "vpn" }); return true;
        });
      }, 0);
      return;
    }
    if (startParam === "vpn_proxy_proxy" || startParam === "vpn_proxy_tab_proxy") {
      setTimeout(function () {
        openHomeModalDeepLink(function () {
          if (typeof window.openVpnProxyModal !== "function") return false;
          window.openVpnProxyModal({ tab: "proxy" }); return true;
        });
      }, 0);
      return;
    }
    if (startParam === "gazette") {
      setTimeout(function () {
        openHomeModalDeepLink(function () {
          if (typeof window.openGazette !== "function") return false;
          window.openGazette(); return true;
        });
      }, 0);
      return;
    }
    if (startParam === "club_tasks") {
      setTimeout(function () {
        if (typeof setView === "function") setView("poker-tasks");
      }, 0);
      return;
    }
    if (startParam === "stream") {
      setTimeout(function () {
        if (typeof setView === "function") setView("streams");
      }, 0);
      return;
    }
    if (startParam === "streams_delayed" || startParam === "stream_delayed") {
      window.__pendingStreamsDelayed = true;
      setTimeout(function () {
        if (typeof setView === "function") setView("streams");
      }, 0);
      return;
    }
    var streamsRoomId = parseStreamsRoomIdFromStartParam(startParam);
    if (streamsRoomId) {
      window.__pendingStreamsRoomId = streamsRoomId;
      setTimeout(function () {
        if (typeof setView === "function") setView("streams");
      }, 0);
      return;
    }
    if (startParam.indexOf("poker_task_") === 0) {
      setTimeout(function () {
        if (typeof setView === "function") setView("poker-tasks");
        setTimeout(function () {
          if (typeof window.startMttChallenge === "function") window.startMttChallenge();
        }, 400);
      }, 0);
      return;
    }
    var downloadPageByStartApp = {
      download_poker21: "poker21",
      download_xpoker: "xpoker",
      download_pppoker: "pppoker",
      download_supremapoker: "supremapoker",
    };
    if (downloadPageByStartApp[startParam]) {
      var downloadPage = downloadPageByStartApp[startParam];
      setTimeout(function () {
        if (typeof setView === "function") setView("download", { downloadPage: downloadPage });
        if (typeof setDownloadPage === "function") setDownloadPage(downloadPage);
      }, 0);
      return;
    }
    var simpleViewByStartApp = {
      home: "home",
      schedule: "schedule",
      download: "download",
      equilator: "equilator",
      cashout: "cashout",
      transfers: "transfers",
      profile: "profile",
      streams: "streams",
      daily_poker: "home",
      summer_rating: "summer-rating",
      learn_play_hub: "learn-play-hub",
      bonus_game: "bonus-game",
      plasterer_game: "plasterer-game",
      cooler_game: "cooler-game",
      cooler_flight: "profile",
    };
    if (simpleViewByStartApp[startParam]) {
      var vn = simpleViewByStartApp[startParam];
      setTimeout(function () {
        if (typeof setView === "function") setView(vn);
        if (startParam === "daily_poker" && document.querySelector(".home-daily-poker")?.getClientRects().length) {
          window.pokerRecordSectionViewOpen?.("daily-poker", "auto");
        }
      }, 0);
    }
  }
  function pokerFindChatContactByPeerId(peerId) {
    var pid = peerId != null ? String(peerId).trim() : "";
    if (!pid) return null;
    var data = window.__pokerLastContactsApiData;
    if ((!data || !Array.isArray(data.contacts) || data.contacts.length === 0) && typeof pokerTryReadContactsCache === "function") {
      try {
        var cached = pokerTryReadContactsCache();
        if (cached && cached.ok && Array.isArray(cached.contacts)) data = cached;
      } catch (eCtFind) {}
    }
    if (!data || !Array.isArray(data.contacts)) return null;
    for (var i = 0; i < data.contacts.length; i++) {
      var c = data.contacts[i];
      if (!c || !c.id) continue;
      if (peerChatIdsEqual(c.id, pid)) return c;
    }
    return null;
  }
  function pokerResolveChatPeerLabel(peerId, fallbackName) {
    var pid = peerId != null ? String(peerId).trim() : "";
    var fallback = fallbackName != null ? String(fallbackName).trim() : "";
    if (!pid) return fallback;
    try {
      var found = pokerFindChatContactByPeerId(pid);
      if (found) {
        var contactLabel = found.contactName != null && String(found.contactName).trim() ? String(found.contactName).trim() : "";
        var baseLabel = found.name != null && String(found.name).trim() ? String(found.name).trim() : "";
        if (contactLabel) return contactLabel;
        if (baseLabel) return baseLabel;
      }
      if (chatWithUserId && peerChatIdsEqual(chatWithUserId, pid) && chatWithUserName && String(chatWithUserName).trim()) {
        return String(chatWithUserName).trim();
      }
    } catch (ePeerLbl) {}
    return fallback || pid;
  }
  function pokerOpenResolvedChatPeer(peerId, fallbackName) {
    var pid = peerId != null ? String(peerId).trim() : "";
    if (!pid || typeof pokerOpenPushDmHard !== "function") return false;
    var found = pokerFindChatContactByPeerId(pid);
    if (found) {
      try {
        pokerPushOpenDebug("openConv-resolved", pid);
      } catch (eOpenResolvedDbg) {}
      return pokerOpenPushDmHard(
        found.id,
        found.contactName || found.name || fallbackName || found.id,
          found.p21Id != null ? found.p21Id : undefined,
          found.avatar || undefined
      );
    }
    return false;
  }
  function pokerPendingPushDmNeedsContacts(peerId) {
    var pid = peerId != null ? String(peerId).trim() : "";
    if (!pid) return false;
    return !pokerFindChatContactByPeerId(pid);
  }
  function pokerHydrateOpenDmHeaderFromContacts(peerId) {
    var pid = peerId != null ? String(peerId).trim() : "";
    if (!pid) return false;
    var found = pokerFindChatContactByPeerId(pid);
    if (!found) return false;
    try {
      var resolvedName = found.contactName || found.name || "";
      if (resolvedName) {
        chatWithUserName = resolvedName;
        if (convTitle) setTextContentIfChanged(convTitle, resolvedName);
      }
      setChatConvTitleIdText(found.p21Id != null ? found.p21Id : "");
      var resolvedAvatar = found.avatar != null && String(found.avatar).trim() ? String(found.avatar).trim() : "";
      if (resolvedAvatar) {
        chatWithPeerAvatarUrl = resolvedAvatar;
        applyConvPeerAvatarHeader(resolvedAvatar, chatWithUserName || resolvedName || pid);
      } else if (chatWithUserName || resolvedName) {
        applyConvPeerAvatarHeader("", chatWithUserName || resolvedName || pid);
      }
      pokerPushOpenDebug("header-hydrated", pid);
      return true;
    } catch (eHdrHydrate) {}
    return false;
  }
  function pokerSchedulePushDmHeaderHydrate(peerId) {
    var pid = peerId != null ? String(peerId).trim() : "";
    if (!pid || typeof loadContacts !== "function") return;
    try {
      if (pokerHydrateOpenDmHeaderFromContacts(pid)) return;
    } catch (eHdrHydrateCache) {}
    try {
      clearTimeout(window.__pokerPushDmHeaderHydrateTimer || 0);
    } catch (eHdrHydrateClr) {}
    window.__pokerPushDmHeaderHydrateTimer = setTimeout(function () {
      try {
        if (pokerHydrateOpenDmHeaderFromContacts(pid)) return;
        loadContacts({
          metaOnly: true,
          onLoaded: function () {
            try {
              if (pokerHydrateOpenDmHeaderFromContacts(pid)) return;
              if (typeof pokerHydrateOpenDmHeaderFromProfile === "function") pokerHydrateOpenDmHeaderFromProfile(pid);
            } catch (eHdrHydrateLoaded) {}
          },
        });
      } catch (eHdrHydrateLoad) {}
    }, 80);
  }
  function pokerHydrateOpenDmHeaderFromProfile(peerId) {
    var pid = peerId != null ? String(peerId).trim() : "";
    if (!pid) return false;
    fetch(base + "/api/users?userId=" + encodeURIComponent(pid) + pokerApiAuthQuery("&"))
      .then(function (r) {
        return r.json().catch(function () { return { ok: false }; });
      })
      .then(function (data) {
        try {
          if (!data || !data.ok) return;
          if (!chatWithUserId || !peerChatIdsEqual(chatWithUserId, pid)) return;
          var profileName =
            data.contactName != null && String(data.contactName).trim()
              ? String(data.contactName).trim()
              : data.chatDisplayName != null && String(data.chatDisplayName).trim()
                ? String(data.chatDisplayName).trim()
                : data.userName != null && String(data.userName).trim()
                  ? String(data.userName).trim()
                  : "";
          if (profileName) {
            chatWithUserName = profileName;
            if (convTitle) setTextContentIfChanged(convTitle, profileName);
          }
          setChatConvTitleIdText(data.p21Id != null ? data.p21Id : "");
          var profileAvatar = data.avatar != null && String(data.avatar).trim() ? String(data.avatar).trim() : "";
          if (profileAvatar) {
            chatWithPeerAvatarUrl = profileAvatar;
            applyConvPeerAvatarHeader(profileAvatar, chatWithUserName || profileName || pid);
          } else if (profileName) {
            applyConvPeerAvatarHeader("", profileName);
          }
          pokerPushOpenDebug("header-profile-hydrated", pid);
        } catch (eHdrProfileApply) {}
      })
      .catch(function () {});
    return true;
  }
  function pokerSchedulePendingPushDmContactsReload(peerId, fallbackName) {
    var pid = peerId != null ? String(peerId).trim() : "";
    if (!pid || typeof loadContacts !== "function") return;
    if (window.__pokerPendingChatDeepLinkContactsLoading) return;
    window.__pokerPendingChatDeepLinkContactsLoading = true;
    loadContacts({
      metaOnly: !pokerPendingPushDmNeedsContacts(pid),
      onLoaded: function () {
        window.__pokerPendingChatDeepLinkContactsLoading = false;
        try {
          if (!window.__pendingOpenChatPersonalFromDeepLink) return;
          if (pokerOpenResolvedChatPeer(pid, fallbackName || pid)) {
            window.__pendingOpenChatPersonalFromDeepLink = null;
            return;
          }
          if (typeof window.__pokerEnsureOpenPendingChatPersonalFromDeepLink === "function") {
            window.__pokerEnsureOpenPendingChatPersonalFromDeepLink();
          }
        } catch (ePendingReload) {}
      },
    });
  }
  function pokerGetActivePushDmTarget() {
    var pending = window.__pendingOpenChatPersonalFromDeepLink;
    if (pending && pending.userId != null && String(pending.userId).trim()) {
      return String(pending.userId).trim();
    }
    var forcedPeer = window.__pokerForcePushDmPeer ? String(window.__pokerForcePushDmPeer).trim() : "";
    var forcedUntil = Number(window.__pokerForcePushDmPeerUntil || 0);
    if (forcedPeer && forcedUntil > Date.now()) return forcedPeer;
    return "";
  }
  function pokerGuardDefaultDialogsOpen() {
    var activePeer = pokerGetActivePushDmTarget();
    if (!activePeer) return false;
    pokerPushOpenDebug("dialogs-guard-reroute", activePeer);
    try {
      if (typeof window.closeChatNavDropdown === "function") window.closeChatNavDropdown();
      if (dialogsView) dialogsView.classList.add("chat-dialogs-view--hidden");
      if (generalView) {
        generalView.classList.add("chat-general-view--hidden");
        generalView.style.display = "none";
      }
      if (personalView) personalView.classList.remove("chat-personal-view--hidden");
      if (listView) listView.classList.add("chat-list-view--hidden");
      if (convView) convView.classList.remove("chat-conv-view--hidden");
      chatActiveTab = "personal";
      if (!chatWithUserId) chatWithUserId = normalizePeerIdForChat(activePeer);
      if (!chatWithUserName) chatWithUserName = activePeer;
      updateChatHeaderStats();
      updateUnreadDots();
    } catch (eGuardShell) {}
    if (typeof window.__pokerEnsureOpenPendingChatPersonalFromDeepLink === "function") {
      if (window.__pokerEnsureOpenPendingChatPersonalFromDeepLink()) return true;
    }
    if (typeof pokerOpenChatPeerDirectFallback === "function") {
      pokerOpenChatPeerDirectFallback(activePeer, activePeer);
    }
    return true;
  }
  function pokerOpenPushDmHard(peerId, fallbackName, peerP21Id, peerAvatarOpt) {
    var pid = peerId != null ? String(peerId).trim() : "";
    if (!pid || typeof showConv !== "function") return false;
    try {
      pokerPushOpenDebug("openConv-hard", pid);
      window.__pokerForcePushDmPeer = normalizePeerIdForChat(pid);
      window.__pokerForcePushDmPeerUntil = Date.now() + 15000;
      window.__pokerForceAllowPendingPushConvOpen = true;
      if (typeof window.closeChatNavDropdown === "function") window.closeChatNavDropdown();
      if (dialogsView) dialogsView.classList.add("chat-dialogs-view--hidden");
      if (generalView) {
        generalView.classList.add("chat-general-view--hidden");
        generalView.style.display = "none";
      }
      if (personalView) personalView.classList.remove("chat-personal-view--hidden");
      if (listView) listView.classList.add("chat-list-view--hidden");
      if (convView) convView.classList.remove("chat-conv-view--hidden");
      chatActiveTab = "personal";
      chatWithUserId = normalizePeerIdForChat(pid);
      chatWithUserName = fallbackName || pid;
      showConv(
        normalizePeerIdForChat(pid),
        fallbackName || pid,
        peerP21Id != null ? peerP21Id : undefined,
        peerAvatarOpt || undefined
      );
      try {
        pokerSchedulePushDmHeaderHydrate(pid);
      } catch (ePushHdrHydrate) {}
      return true;
    } catch (eOpenHard) {}
    finally {
      window.__pokerForceAllowPendingPushConvOpen = false;
    }
    return false;
  }
  function pokerSchedulePushDmHardStabilize(peerId, fallbackName, peerP21Id, peerAvatarOpt) {
    var pid = peerId != null ? String(peerId).trim() : "";
    if (!pid) return;
    try {
      clearTimeout(window.__pokerPushDmHardStabilizeTimer || 0);
    } catch (eHardStableClr) {}
    window.__pokerPushDmHardStabilizeTimer = setTimeout(function () {
      try {
        var samePeer = !!(chatWithUserId && peerChatIdsEqual(chatWithUserId, pid));
        var convVisible = !!(convView && !convView.classList.contains("chat-conv-view--hidden"));
        if (samePeer && convVisible) return;
        pokerPushOpenDebug("openConv-hard-stabilize", pid);
        pokerOpenPushDmHard(pid, fallbackName || pid, peerP21Id, peerAvatarOpt);
      } catch (eHardStable) {}
    }, 500);
  }
  function pokerOpenChatPeerDirectFallback(peerId, fallbackName) {
    var pid = peerId != null ? String(peerId).trim() : "";
    if (!pid) return false;
    try {
      pokerPushOpenDebug("openConv-direct", pid);
      if (typeof pokerOpenPushDmHard === "function") {
        if (!pokerOpenPushDmHard(normalizePeerIdForChat(pid), fallbackName || pid)) return false;
      } else if (typeof window.__pokerOpenPushDmImmediate === "function") {
        window.__pokerOpenPushDmImmediate(normalizePeerIdForChat(pid), fallbackName || pid);
      } else {
        return false;
      }
      try {
        clearTimeout(window.__pokerPushDmOpenRetryTimer || 0);
      } catch (eRetryClr) {}
      window.__pokerPushDmOpenRetryTimer = setTimeout(function retryPushDmOpen() {
        try {
          var convVisible = !!(convView && !convView.classList.contains("chat-conv-view--hidden"));
          var samePeer = !!(chatWithUserId && peerChatIdsEqual(chatWithUserId, pid));
          if (convVisible && samePeer) return;
          pokerPushOpenDebug("openConv-retry", pid);
          if (typeof pokerOpenPushDmHard === "function") {
            pokerOpenPushDmHard(normalizePeerIdForChat(pid), fallbackName || pid);
          } else if (typeof window.__pokerOpenPushDmImmediate === "function") {
            window.__pokerOpenPushDmImmediate(normalizePeerIdForChat(pid), fallbackName || pid);
          }
          setTimeout(function () {
            try {
              var convVisible2 = !!(convView && !convView.classList.contains("chat-conv-view--hidden"));
              var samePeer2 = !!(chatWithUserId && peerChatIdsEqual(chatWithUserId, pid));
              if (convVisible2 && samePeer2) return;
              pokerPushOpenDebug("openConv-retry2", pid);
              if (typeof pokerOpenPushDmHard === "function") {
                pokerOpenPushDmHard(normalizePeerIdForChat(pid), fallbackName || pid);
              } else if (typeof window.__pokerOpenPushDmImmediate === "function") {
                window.__pokerOpenPushDmImmediate(normalizePeerIdForChat(pid), fallbackName || pid);
              }
            } catch (eRetry2) {}
          }, 700);
        } catch (eRetry1) {}
      }, 350);
      return true;
    } catch (eOpenPeerFallback) {}
    return false;
  }
  function pokerOpenPendingPushDmWithoutContacts(peerId, fallbackName) {
    var pid = peerId != null ? String(peerId).trim() : "";
    if (!pid || (typeof pokerOpenPushDmHard !== "function" && typeof window.__pokerOpenPushDmImmediate !== "function")) return false;
    try {
      pokerPushOpenDebug("openPendingNoContacts", pid);
      if (typeof pokerOpenPushDmHard === "function") {
        if (!pokerOpenPushDmHard(normalizePeerIdForChat(pid), fallbackName || pid)) return false;
      } else {
        window.__pokerOpenPushDmImmediate(normalizePeerIdForChat(pid), fallbackName || pid);
      }
      try {
        clearTimeout(window.__pokerPushDmNoContactsRetryTimer || 0);
      } catch (eNoContactsClr) {}
      window.__pokerPushDmNoContactsRetryTimer = setTimeout(function () {
        try {
          var convVisible = !!(convView && !convView.classList.contains("chat-conv-view--hidden"));
          var samePeer = !!(chatWithUserId && peerChatIdsEqual(chatWithUserId, pid));
          if (convVisible && samePeer) return;
          pokerPushOpenDebug("openPendingNoContacts-retry", pid);
          if (typeof pokerOpenPushDmHard === "function") {
            pokerOpenPushDmHard(normalizePeerIdForChat(pid), fallbackName || pid);
          } else {
            window.__pokerOpenPushDmImmediate(normalizePeerIdForChat(pid), fallbackName || pid);
          }
        } catch (eNoContactsRetry) {}
      }, 400);
      return true;
    } catch (eOpenNoContacts) {
    }
    return false;
  }
  function pokerEnsureOpenPendingChatPersonalFromDeepLink() {
    try {
      var pending = window.__pendingOpenChatPersonalFromDeepLink;
      if (!pending) return false;
      var peerId = pending.userId != null ? String(pending.userId).trim() : "";
      if (!peerId) return false;
      pokerPushOpenDebug("pending-dm", peerId);
      if (
        typeof pokerOpenPushDmHard === "function" &&
        pokerOpenPushDmHard(peerId, pending.userName || peerId, pending.peerP21Id, pending.avatar || pending.peerAvatar)
      ) {
        try {
          pokerSchedulePushDmHardStabilize(
            peerId,
            pending.userName || peerId,
            pending.peerP21Id,
            pending.avatar || pending.peerAvatar
          );
        } catch (ePendingHardStable) {}
        try {
          pokerSchedulePendingPushDmContactsReload(peerId, pending.userName || peerId);
        } catch (ePendingHardBg) {}
        return true;
      }
      if (pokerOpenResolvedChatPeer(peerId, pending.userName || peerId)) {
        window.__pendingOpenChatPersonalFromDeepLink = null;
        return true;
      }
      if (typeof window.__pokerOpenPushDmImmediate === "function") {
        if (pokerOpenPendingPushDmWithoutContacts(peerId, pending.userName || peerId)) {
          try {
            pokerSchedulePendingPushDmContactsReload(peerId, pending.userName || peerId);
          } catch (ePendingDmNoContactsBg) {}
          return true;
        }
      }
      if (window.chatListenersAttached && typeof window.chatOpenConvFromDialogs === "function") {
        if (pokerOpenChatPeerDirectFallback(peerId, pending.userName || peerId)) {
          try {
            pokerSchedulePendingPushDmContactsReload(peerId, pending.userName || peerId);
          } catch (ePendingDmContactsBg) {}
          return true;
        }
      }
      if (!window.chatListenersAttached) {
        pokerSchedulePendingPushDmContactsReload(peerId, pending.userName || peerId);
      }
      if (pokerOpenChatPeerDirectFallback(peerId, pending.userName || peerId)) {
        pokerSchedulePendingPushDmContactsReload(peerId, pending.userName || peerId);
        return true;
      }
    } catch (eEnsurePendingDm) {}
    return false;
  }
  window.__pokerEnsureOpenPendingChatPersonalFromDeepLink = pokerEnsureOpenPendingChatPersonalFromDeepLink;
  function pokerOpenChatFromCurrentUrlIfAny() {
    if (window.pokerPlayerChatEnabled === false) return false;
    try {
      if (typeof location === "undefined" || !location.search) return false;
      var sp = new URLSearchParams(String(location.search || ""));
      var startApp = pokerNormalizeWebAppStartParam(pokerStartAppQueryFromUrlSearchParams(sp));
      var withPeer = (sp.get("with") || "").trim();
      if (startApp === "club_chat" && typeof window.openClubChat === "function") {
        window.openClubChat();
        return true;
      }
      var dmUrl = typeof pokerParseClubChatDmStartParam === "function"
        ? pokerParseClubChatDmStartParam(startApp, withPeer)
        : { match: startApp === "club_chat_dm", peer: withPeer };
      if (dmUrl && dmUrl.match && dmUrl.peer) {
        if (pokerOpenResolvedChatPeer(dmUrl.peer, dmUrl.peer)) {
          return true;
        }
        window.__pendingOpenChatPersonalFromDeepLink = {
          userId: dmUrl.peer,
          userName: dmUrl.peer,
        };
        if (typeof window.__pokerEnsureOpenPendingChatPersonalFromDeepLink === "function") {
          window.__pokerEnsureOpenPendingChatPersonalFromDeepLink();
        }
        if (typeof setView === "function") setView("chat");
        return true;
      }
    } catch (eCurPushUrl) {}
    return false;
  }
  window.__pokerApplyStartAppDeepLink = pokerApplyStartAppDeepLink;
  window.__pokerFlushPendingChatDeepLink = function () {
    try {
      if (pokerOpenChatFromCurrentUrlIfAny()) return true;
      if (window.__pendingOpenClubChatGeneral) {
        window.__pendingOpenClubChatGeneral = false;
        if (typeof window.openClubChat === "function") {
          window.openClubChat();
          return true;
        }
      }
      if (window.__pendingOpenChatPersonalFromDeepLink && typeof window.chatOpenConvFromDialogs === "function") {
        if (
          typeof window.__pokerEnsureOpenPendingChatPersonalFromDeepLink === "function" &&
          window.__pokerEnsureOpenPendingChatPersonalFromDeepLink()
        ) {
          return true;
        }
      }
    } catch (eFlushDeep) {}
    return false;
  };
  window.__pokerOpenChatFromPushUrl = function (rawUrl) {
    try {
      var urlObj = new URL(String(rawUrl || "").trim() || "./?startapp=club_chat", window.location.href);
      var sp = new URLSearchParams(urlObj.search || "");
      var startApp = pokerNormalizeWebAppStartParam(pokerStartAppQueryFromUrlSearchParams(sp));
      var withPeer = (sp.get("with") || "").trim();
      var dmPushUrl = typeof pokerParseClubChatDmStartParam === "function"
        ? pokerParseClubChatDmStartParam(startApp, withPeer)
        : { match: startApp === "club_chat_dm", peer: withPeer };
      if (!startApp) return;
      pokerPushOpenDebug("push-url", startApp + (dmPushUrl && dmPushUrl.peer ? " with=" + dmPushUrl.peer : ""));
      try {
        window.__pokerLastPushOpenUrl = String(rawUrl || "");
        window.__pokerLastPushOpenAt = Date.now();
      } catch (ePushMark) {}
      try {
        if (startApp === "club_chat" || (dmPushUrl && dmPushUrl.match)) {
          window.__pokerPushNeedsFullChatBootstrap = true;
        }
      } catch (ePushBootstrapMark) {}
      try {
        if (typeof history !== "undefined" && history && typeof history.replaceState === "function") {
          history.replaceState(history.state, "", urlObj.href);
        }
      } catch (ePushHistory) {}
      pokerApplyStartAppDeepLink(startApp, { withPeer: dmPushUrl && dmPushUrl.peer ? dmPushUrl.peer : withPeer });
      if (startApp !== "club_chat" && !(dmPushUrl && dmPushUrl.match)) return;
      if (dmPushUrl && dmPushUrl.match && dmPushUrl.peer) {
        try {
          if (typeof window.__pokerEnsureOpenPendingChatPersonalFromDeepLink === "function") {
            window.__pokerEnsureOpenPendingChatPersonalFromDeepLink();
          }
        } catch (ePushOpenDmEnsure) {}
      }
      setTimeout(function () {
        try {
          if (typeof setView === "function") setView("chat");
        } catch (ePushView) {}
        try {
          if (typeof window.__pokerFlushPendingChatDeepLink === "function") window.__pokerFlushPendingChatDeepLink();
        } catch (ePushFlush1) {}
        setTimeout(function () {
          try {
            if (typeof window.__pokerFlushPendingChatDeepLink === "function") window.__pokerFlushPendingChatDeepLink();
          } catch (ePushFlush2) {}
        }, 180);
      }, 0);
    } catch (ePushDeep) {}
  };
  var qStartApp = "";
  var qWithParam = "";
  try {
    var qsDeep = new URLSearchParams(typeof location !== "undefined" && location.search ? location.search : "");
    qStartApp = pokerNormalizeWebAppStartParam(pokerStartAppQueryFromUrlSearchParams(qsDeep));
    qWithParam = (qsDeep.get("with") || "").trim();
  } catch (eQsDeep) {}
  var pendingPushUrl = window.__pokerPendingPushOpenUrl;
  if (pendingPushUrl) {
    window.__pokerPendingPushOpenUrl = "";
    setTimeout(function () { window.__pokerOpenChatFromPushUrl(pendingPushUrl); }, 0);
  }
  var deepLinkParam = pendingPushUrl ? "" : ((startParam && String(startParam).trim()) || qStartApp);
  var hadDeepLinkAtInit = !!deepLinkParam || !!pendingPushUrl;
  if (deepLinkParam) {
    var applyInitialDeepLink = function () {
      pokerApplyStartAppDeepLink(deepLinkParam, { withPeer: qWithParam, initial: true });
      if (qStartApp === "schedule") pokerConsumeScheduleStartAppQuery();
    };
    // This initializer can run while the shell-ready bootstrap is still
    // attaching home modal handlers. Queueing the route in the next task
    // prevents a present button from producing a false-positive click before
    // its handler is attached, and gives late home globals time to register.
    var queueInitialDeepLink = function () { setTimeout(applyInitialDeepLink, 0); };
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", queueInitialDeepLink, { once: true });
    } else {
      queueInitialDeepLink();
    }
  }
  if (isTelegramWebApp()) {
    setTimeout(function () {
      try {
        var normLate = pokerNormalizeWebAppStartParam(pokerReadTelegramLaunchStartParam());
        var qsLate = new URLSearchParams(typeof location !== "undefined" && location.search ? location.search : "");
        var qStartLate = pokerNormalizeWebAppStartParam(pokerStartAppQueryFromUrlSearchParams(qsLate));
        var qWithLate = (qsLate.get("with") || "").trim();
        var deepLate = (normLate && String(normLate).trim()) || qStartLate;
        if (deepLate && !hadDeepLinkAtInit) {
          pokerApplyStartAppDeepLink(deepLate, { withPeer: qWithLate });
          return;
        }
        if (normLate === "raffles") {
          var vNow = document.body && document.body.getAttribute("data-view");
          if (vNow === "raffles") return;
          pokerApplyStartAppDeepLink("raffles", { withPeer: qWithParam });
        }
      } catch (eTgRaffleRetry) {}
    }, 220);
  }
  if (window.location.hash === "#streams") {
    setTimeout(function () {
      if (typeof setView === "function") setView("streams");
    }, 0);
  }
  if (window.location.hash === "#stream") {
    setTimeout(function () {
      if (typeof setView === "function") setView("streams");
    }, 0);
  }
  if (window.location.hash && window.location.hash.indexOf("#poker_task_") === 0) {
    setTimeout(function () {
      if (typeof setView === "function") setView("poker-tasks");
      setTimeout(function () {
        if (typeof window.startMttChallenge === "function") window.startMttChallenge();
      }, 400);
    }, 0);
  }
}

// Confirm before the chat shortcut leaves the app; retain native link navigation.
window.addEventListener("click", function (event) {
  var link = event.target && event.target.closest
    ? event.target.closest("[data-confirm-telegram-chat]") : null;
  if (!link) return;
  if (!window.confirm("Действительно ли хотите перейти в Telegram?")) {
    event.preventDefault();
    event.stopImmediatePropagation();
  }
}, true);
