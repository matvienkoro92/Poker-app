(function () {
  var domainPromises = Object.create(null);
  var loadedScriptDomains = Object.create(null);
  var loadedStyleDomains = Object.create(null);
  var scriptPromises = Object.create(null);
  var stylePromises = Object.create(null);
  var scriptPreloads = Object.create(null);
  var dailyPokerArtPrewarm = null;

  var DOMAIN_DEPS = {
    "tournament-bet": ["tournament"],
    "profile": ["profile-core"],
    "villa": ["garage"],
    "public-player": ["garage", "profile-core"],
    "chat": ["public-player"],
    "home-news-modal": ["news-portraits"],
    "home-widget-club-choice": ["home-widget-modals"],
    "home-widget-private-cash": ["home-widget-modals"],
    "home-widget-sng": ["home-widget-modals"],
    "rating-winter": ["rating-common"],
    "rating-spring": ["rating-common"],
    "rating-current": ["rating-common"],
    "rating-summer": ["rating-current"],
    "streams": ["peer-media"]
  };

  var VIEW_DOMAINS = {
    "home": [], // The daily tournament is eager. No updates widget on this page.
    "my-summary": ["personal-sections", "summary"],
    "club-reviews": ["personal-sections", "club-reviews"],
    "chat": ["chat"],
    "winter-rating": ["rating-common", "rating-winter"],
    "spring-rating": ["rating-common", "rating-spring"],
    "summer-rating": ["rating-common", "rating-current"],
    "raffles": ["raffles"],
    "daily-poker": ["daily-poker"],
    "learn-play-hub": ["learning", "video-lessons"],
    "bonus-game": ["learning"],
    "cooler-game": ["learning"],
    "monkey-race": ["monkey-race"],
    "cooler-flight": ["cooler-flight"],
    "plasterer-game": ["learning"],
    "poker-tasks": ["club-tasks"],
    "hall-of-fame": ["news-portraits", "hall"],
    "schedule": ["tournament", "schedule-tools"],
    "download": ["cashout"],
    "profile": ["profile"],
    "streams": ["streams"],
    "cashout": ["cashout", "deposit-manager"],
    "transfers": ["transfers"],
    "video-lessons": ["video-lessons"],
    "equilator": ["equilator"],
    "player-crm": ["player-crm"],
    "admin-bonuses": ["admin-bonuses"]
  };

  var GLOBAL_MODAL_DOMAIN_SELECTORS = [
    { selector: "#adminVisitorsBtn,#visitorsAdminBroadcastBtn,#adminPushToAdminsBtn,#adminPushToAllChatSubsBtn", domains: ["visitor-dialogs"] },
    { selector: "#partnershipOpenBtn", domains: ["club-tasks"] },
    { selector: "#headerDepositsShortcutBtn", domains: ["admin-deposits"] },
    { selector: "#adminReportBtn,#adminBroadcastReportsBtn", domains: ["admin-reports"] },
    { selector: "#adminAuthDebugBtn", domains: ["auth-debug"] },
    { selector: "#adminShareStatsBtn", domains: ["share-stats"] },
    { selector: "#adminTrackingLinksBtn", domains: ["tracking"] }
  ];

  function normalizeDomains(domains) {
    if (!domains) return [];
    var list = Array.isArray(domains) ? domains : String(domains).split(/[\s,]+/);
    var out = [];
    for (var i = 0; i < list.length; i++) {
      var name = String(list[i] || "").trim();
      if (name && out.indexOf(name) === -1) out.push(name);
    }
    return out;
  }

  function lazyScriptDomains(script) {
    return normalizeDomains(script && script.getAttribute ? script.getAttribute("data-poker-lazy-domain") : "");
  }

  function lazyScriptsForDomain(domain) {
    var nodes = document.querySelectorAll('script[type="application/poker-lazy"][data-poker-lazy-domain][src]');
    var out = [];
    for (var i = 0; i < nodes.length; i++) {
      if (lazyScriptDomains(nodes[i]).indexOf(domain) !== -1) out.push(nodes[i]);
    }
    return out;
  }

  function lazyStyleDomains(style) {
    return normalizeDomains(style && style.getAttribute ? style.getAttribute("data-poker-lazy-domain") : "");
  }

  function lazyStylesForDomain(domain) {
    var nodes = document.querySelectorAll('link[type="application/poker-lazy-style"][data-poker-lazy-domain][href]');
    var out = [];
    for (var i = 0; i < nodes.length; i++) {
      if (lazyStyleDomains(nodes[i]).indexOf(domain) !== -1) out.push(nodes[i]);
    }
    return out;
  }

  function loadLazyScript(sourceNode) {
    if (!sourceNode || !sourceNode.getAttribute) return Promise.resolve(true);
    if (sourceNode.getAttribute("data-poker-loaded") === "1") return Promise.resolve(true);
    var src = sourceNode.getAttribute("src");
    if (!src) return Promise.resolve(true);
    if (scriptPromises[src]) return scriptPromises[src];
    scriptPromises[src] = new Promise(function (resolve, reject) {
      function attempt(retried) {
        var script = document.createElement("script");
        script.src = src;
        script.async = false;
        script.setAttribute("data-poker-lazy-loaded-from", lazyScriptDomains(sourceNode).join(" "));
        ["crossorigin", "integrity", "referrerpolicy", "fetchpriority"].forEach(function (attr) {
          var value = sourceNode.getAttribute(attr);
          if (value) script.setAttribute(attr, value);
        });
        script.onload = function () {
          sourceNode.setAttribute("data-poker-loaded", "1");
          resolve(true);
        };
        script.onerror = function () {
          script.remove();
          if (!retried) {
            attempt(true);
            return;
          }
          delete scriptPromises[src];
          reject(new Error("Failed to load script " + src));
        };
        (document.head || document.documentElement).appendChild(script);
      }
      attempt(false);
    });
    return scriptPromises[src];
  }

  // Fetch a requested domain in parallel, but keep script evaluation and failure
  // handling sequential below: these classic scripts share globals.
  function preloadLazyScripts(nodes) {
    nodes.forEach(function (sourceNode) {
      var src = sourceNode.getAttribute("src");
      if (!src || scriptPreloads[src] || sourceNode.getAttribute("data-news-preloaded") || sourceNode.getAttribute("data-poker-loaded") === "1") return;
      var link = document.createElement("link");
      link.rel = "preload";
      link.as = "script";
      link.href = src;
      ["crossorigin", "integrity", "referrerpolicy", "fetchpriority"].forEach(function (attr) {
        var value = sourceNode.getAttribute(attr);
        if (value) link.setAttribute(attr, value);
      });
      scriptPreloads[src] = link;
      link.onerror = function () {
        delete scriptPreloads[src];
        link.remove();
      };
      (document.head || document.documentElement).appendChild(link);
    });
  }

  function loadLazyStyle(sourceNode) {
    if (!sourceNode || !sourceNode.getAttribute) return Promise.resolve(true);
    if (sourceNode.getAttribute("data-poker-loaded") === "1") return Promise.resolve(true);
    var href = sourceNode.getAttribute("href");
    if (!href) return Promise.resolve(true);
    if (stylePromises[href]) return stylePromises[href];
    stylePromises[href] = new Promise(function (resolve, reject) {
      var link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = href;
      link.setAttribute("data-poker-lazy-loaded-from", lazyStyleDomains(sourceNode).join(" "));
      ["crossorigin", "integrity", "referrerpolicy", "media"].forEach(function (attr) {
        var value = sourceNode.getAttribute(attr);
        if (value) link.setAttribute(attr, value);
      });
      link.onload = function () {
        sourceNode.setAttribute("data-poker-loaded", "1");
        resolve(true);
      };
      link.onerror = function () {
        delete stylePromises[href];
        reject(new Error("Failed to load stylesheet " + href));
      };
      if (sourceNode.getAttribute("data-poker-lazy-position") === "source" && sourceNode.parentNode) {
        sourceNode.parentNode.insertBefore(link, sourceNode);
      } else {
        (document.head || document.documentElement).appendChild(link);
      }
    });
    return stylePromises[href];
  }

  function ensureDomain(domain, opts) {
    domain = String(domain || "").trim();
    opts = opts || {};
    var loadStyles = opts.styles !== false;
    var loadScripts = opts.scripts !== false;
    if (!domain) return Promise.resolve(true);
    if ((!loadStyles || loadedStyleDomains[domain]) && (!loadScripts || loadedScriptDomains[domain])) return Promise.resolve(true);
    var promiseKey = domain + "|s:" + (loadStyles ? "1" : "0") + "|j:" + (loadScripts ? "1" : "0");
    if (domainPromises[promiseKey]) return domainPromises[promiseKey];
    var deps = normalizeDomains(DOMAIN_DEPS[domain]);
    var scripts = loadScripts && !loadedScriptDomains[domain] ? lazyScriptsForDomain(domain) : [];
    var earlyStyles = (domain === "profile" || domain === "villa" || domain === "home-news-modal" || domain === "news-portraits") && loadStyles ? lazyStylesForDomain(domain).map(loadLazyStyle) : [];
    var dependencies = Promise.all([ensureDomains(deps, opts)].concat(earlyStyles));
    preloadLazyScripts(scripts);
    domainPromises[promiseKey] = dependencies
      .then(function () {
        var styles = loadStyles && !loadedStyleDomains[domain] ? lazyStylesForDomain(domain) : [];
        // Insert in document order for the cascade, then wait for all styles together.
        var chain = Promise.all(styles.map(loadLazyStyle));
        if (loadScripts && !loadedScriptDomains[domain]) {
          scripts.forEach(function (script) {
            chain = chain.then(function () {
              return loadLazyScript(script);
            });
          });
        }
        return chain;
      })
      .then(function () {
        if (loadStyles) loadedStyleDomains[domain] = true;
        if (loadScripts) loadedScriptDomains[domain] = true;
        return true;
      })
      .catch(function (err) {
        delete domainPromises[promiseKey];
        throw err;
      });
    return domainPromises[promiseKey];
  }

  function ensureDomains(domains, opts) {
    var list = normalizeDomains(domains);
    if (!list.length) return Promise.resolve(true);
    return Promise.all(list.map(function (domain) {
      return ensureDomain(domain, opts);
    })).then(function () {
      return true;
    });
  }

  function ensureDomainsMaybeAsync(domains, opts) {
    var list = normalizeDomains(domains);
    opts = opts || {};
    var loadStyles = opts.styles !== false;
    var loadScripts = opts.scripts !== false;
    if (!list.length) return false;
    var allLoaded = list.every(function (domain) {
      return (!loadStyles || loadedStyleDomains[domain]) && (!loadScripts || loadedScriptDomains[domain]);
    });
    if (allLoaded) return true;
    return ensureDomains(list, opts);
  }

  function matchesTarget(target, selector) {
    if (!target || !selector) return false;
    try {
      if (target.matches && target.matches(selector)) return true;
      if (target.closest && target.closest(selector)) return true;
    } catch (eMatches) {}
    return false;
  }

  function globalModalDomainsForTarget(target) {
    var out = [];
    for (var i = 0; i < GLOBAL_MODAL_DOMAIN_SELECTORS.length; i++) {
      var row = GLOBAL_MODAL_DOMAIN_SELECTORS[i];
      if (!matchesTarget(target, row.selector)) continue;
      out = out.concat(row.domains || []);
    }
    return normalizeDomains(out);
  }

  function resolveHallStartParam(startParam) {
    var val = String(startParam || "").trim();
    if (!val) return null;
    if (val === "hall_fame" || val === "blog_top15" || val === "hall_top15" || val === "hall_fame_top2026") return "top2026";
    if (val === "hall_fame_legends") return "legends";
    if (val === "hall_fame_cups") return "cups";
    if (val === "hall_fame_photos") return "photos";
    if (val === "hall_fame_shame") return "shame";
    if (/^hall_fame_achievements(?:_[A-Za-z0-9_-]+)?$/.test(val)) return "achievements";
    return null;
  }

  function shouldSkipIntentPrewarm() {
    try {
      var connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
      if (!connection) return false;
      if (connection.saveData) return true;
      return /(^|-)2g$/i.test(String(connection.effectiveType || ""));
    } catch (eConnection) {
      return false;
    }
  }

  function prewarmDailyPokerArt(priority) {
    if (dailyPokerArtPrewarm) {
      dailyPokerArtPrewarm.forEach(function (image) { try { image.fetchPriority = priority || "high"; } catch (_) {} });
      return dailyPokerArtPrewarm;
    }
    if (shouldSkipIntentPrewarm()) return null;
    var sources = [
      "./assets/daily-poker-table-felt-v2-light-v1-fast.avif",
      "./assets/daily-poker-two-aces.svg"
    ];
    dailyPokerArtPrewarm = sources.map(function (src) {
      var image = new Image();
      try { image.fetchPriority = priority || "low"; } catch (_) {}
      image.decoding = "async";
      image.src = src;
      if (typeof image.decode === "function") image.decode().catch(function () {});
      return image;
    });
    return dailyPokerArtPrewarm;
  }

  function viewIntentTarget(target) {
    if (!target || !target.closest) return "";
    var el = target.closest("[data-view-target]");
    if (!el) return "";
    return String(el.getAttribute("data-view-target") || "").trim();
  }

  function prewarmViewFromIntent(event) {
    if (shouldSkipIntentPrewarm()) return;
    var viewName = viewIntentTarget(event && event.target);
    if (!viewName || viewName === "home" || /^(winter|spring|summer)-rating$/.test(viewName)) return;
    if (viewName === "player-crm" || (viewName === "chat" && window.pokerPlayerChatEnabled === false)) return;
    if (viewName === "daily-poker") prewarmDailyPokerArt("high");
    if (viewName === "profile" && typeof pokerReadPwaGuestMode === "function" && pokerReadPwaGuestMode()) return;
    var domains = VIEW_DOMAINS[viewName];
    if (!domains || !domains.length) return;
    var key = "view:" + viewName;
    if (window.__pokerViewIntentPrewarmed && window.__pokerViewIntentPrewarmed[key]) return;
    window.__pokerViewIntentPrewarmed = window.__pokerViewIntentPrewarmed || Object.create(null);
    window.__pokerViewIntentPrewarmed[key] = true;
    var ready = ensureDomainsMaybeAsync(domains, { styles: true, scripts: true });
    if (ready && typeof ready.catch === "function") ready.catch(function () {});
    try {
      if (typeof window.pokerEnsureViewHtml === "function") {
        var htmlViewName = (viewName === "spring-rating" || viewName === "summer-rating") ? "winter-rating" : viewName;
        var htmlReady = window.pokerEnsureViewHtml(htmlViewName);
        if (htmlReady && typeof htmlReady.catch === "function") htmlReady.catch(function () {});
      }
    } catch (eHtmlPrewarm) {}
  }

  document.addEventListener("pointerover", prewarmViewFromIntent, true);
  document.addEventListener("focusin", prewarmViewFromIntent, true);
  document.addEventListener("touchstart", prewarmViewFromIntent, { capture: true, passive: true });

  if (typeof window.resolveHallFameSectionFromStartParam !== "function") {
    window.resolveHallFameSectionFromStartParam = resolveHallStartParam;
  }
  if (typeof window.navigateToHallFameSection !== "function") {
    window.navigateToHallFameSection = function (section) {
      window.__pendingHallFameSection = section || "top2026";
      if (typeof setView === "function") setView("hall-of-fame");
    };
  }
  if (typeof window.navigateToHallFameBlogTop15 !== "function") {
    window.navigateToHallFameBlogTop15 = function () {
      window.navigateToHallFameSection("top2026");
    };
  }

  window.pokerEnsureScriptDomains = function (domains) {
    return ensureDomainsMaybeAsync(domains, { styles: false, scripts: true });
  };
  // Each modal owns cancellation; shared CSS requests remain deduplicated by the loader.
  window.pokerCreateModalStyleGate = function (domain) {
    var generation = 0;
    return {
      cancel: function () { generation += 1; },
      wait: function (open) {
        var current = ++generation;
        var pending = ensureDomainsMaybeAsync([domain], { styles: true, scripts: false });
        if (!pending || typeof pending.then !== "function") return false;
        pending.then(function () {
          if (current === generation) open();
        }).catch(function () {
          if (current !== generation) return;
          var message = "Не удалось загрузить оформление раздела. Попробуйте открыть его ещё раз.";
          var tg = window.Telegram && window.Telegram.WebApp;
          if (tg && tg.initData && tg.showAlert) tg.showAlert(message);
          else window.alert(message);
        });
        return true;
      }
    };
  };

  window.pokerEnsureStyleDomains = function (domains) {
    return ensureDomainsMaybeAsync(domains, { styles: true, scripts: false });
  };
  window.pokerEnsureLazyDomains = function (domains, opts) {
    return ensureDomainsMaybeAsync(domains, opts || { styles: true, scripts: true });
  };
  function prefetchRafflesData() {
    if (window.__pendingRaffleCompletedId || window.__pokerRafflesOpenCompletedTab) return;
    if (typeof getApiBase !== "function" || typeof pokerRafflesApiQueryLeading !== "function") return;
    var base = getApiBase();
    var query = pokerRafflesApiQueryLeading();
    if (typeof pokerApiHasCredential === "function" && !pokerApiHasCredential() &&
        typeof pokerGetRaffleStableDeviceId === "function") {
      query = "?guestDeviceId=" + encodeURIComponent(pokerGetRaffleStableDeviceId());
    }
    if (!base || query === "?initData=" || /localhost|127\.0\.0\.1/.test(base)) return;
    var key = base + query;
    var previous = window.__pokerRafflesPrefetch;
    if (previous && previous.key === key && Date.now() - previous.at < 30000) return;
    var controller = new AbortController();
    var timer = setTimeout(function () { controller.abort(); }, 15000);
    var entry = { key: key, at: Date.now() };
    entry.promise = fetch(base + "/api/raffles" + query + "&scope=active&results=deferred&_t=" + entry.at, { signal: controller.signal })
      .then(function (response) { entry.receivedAt = performance.now(); return response.ok ? response : null; })
      .catch(function () { return null; })
      .finally(function () { clearTimeout(timer); });
    window.__pokerRafflesPrefetch = entry;
  }

  window.pokerEnsureViewScripts = function (viewName) {
    if (viewName === "chat" && window.pokerPlayerChatEnabled === false) return Promise.resolve();
    if (String(viewName) === "raffles") prefetchRafflesData();
    if (String(viewName) === "daily-poker") prewarmDailyPokerArt("high");
    return ensureDomainsMaybeAsync(VIEW_DOMAINS[String(viewName || "")] || [], { styles: true, scripts: true });
  };
  window.pokerEnsureViewStyles = function (viewName) {
    if (viewName === "chat" && window.pokerPlayerChatEnabled === false) return Promise.resolve();
    return ensureDomainsMaybeAsync(VIEW_DOMAINS[String(viewName || "")] || [], { styles: true, scripts: false });
  };
  // Keep the first screen ahead of secondary downloads. Explicit navigation can
  // start the same promise immediately, including while the hero is decoding.
  var newsTrophy;
  function warmNewsArt() {
    if (!newsTrophy) {
      newsTrophy = new Image();
      newsTrophy.fetchPriority = "high";
      newsTrophy.onerror = function () { newsTrophy = null; };
      newsTrophy.src = "./assets/achievement-trophy-day-hero-v2.webp";
    }
    if (!window.PokerGarage && !window.PokerPortraitCatalog && window.__pokerTelegramAuth?.status === "verified") {
      preloadLazyScripts(lazyScriptsForDomain("portrait-renderer"));
    }
  }
  function prepareNewsModal() {
    warmNewsArt();
    return Promise.all([
      ensureDomain("home-news-modal", {scripts:false}),
      ensureDomain("home-news-modal", {styles:false})
    ]);
  }
  window.pokerPrepareNewsModal = prepareNewsModal;
  document.addEventListener("pointerdown", function (event) {
    if (!event.target.closest?.("[data-club-news-open]")) return;
    preloadLazyScripts(lazyScriptsForDomain("home-news-feed"));
    prepareNewsModal().catch(function () {});
  }, true);

  function slowMobileStart() {
    return window.matchMedia("(max-width: 600px)").matches &&
      (shouldSkipIntentPrewarm() || performance.now() >= 2500);
  }

  // The card layout no longer uses the old full-screen tournament scene.
  // Overlap Play downloads with the remaining deferred scripts. Don't apply them
  // or hydrate the hidden view until the player navigates.
  (function warmMobilePlay() {
    if (!document.body || !window.matchMedia) return;
    if (document.hidden || document.body.dataset.view !== "home" || shouldSkipIntentPrewarm() ||
        !window.matchMedia("(max-width: 600px)").matches || window.__pokerPendingPushOpenUrl) return;
    if (typeof pokerReadTelegramLaunchStartParam === "function" && pokerReadTelegramLaunchStartParam()) return;
    if (document.getElementById("playStylesPreloaded")) return;
    lazyStylesForDomain("cashout").forEach(function (source) {
      if (stylePromises[source.getAttribute("href")]) return;
      var hint = document.createElement("link");
      hint.rel = "preload";
      hint.as = "style";
      hint.href = source.href;
      hint.fetchPriority = "low";
      document.head.appendChild(hint);
    });
  })();

  // This loader itself is deferred. During its execution readyState can already
  // be interactive while later startup scripts still define shared helpers.
  var startupScriptsReady = document.readyState === "complete" ? Promise.resolve() :
    new Promise(function (resolve) { document.addEventListener("DOMContentLoaded", resolve, { once: true }); });
  window.pokerNewsStartupReady = startupScriptsReady;
  if (typeof pokerReadTelegramLaunchStartParam === "function" && pokerReadTelegramLaunchStartParam() === "club_feed") {
    // Open the initial feed as soon as its own controls and styles are ready.
    // The ordinary router can take over if it reaches this route first.
    Promise.all([prepareNewsModal(), ensureDomain("home-news-feed", { styles: false })]).then(function () {
      if (window.pokerInitialClubFeedHandled || window.__pokerPendingPushOpenUrl ||
          pokerReadTelegramLaunchStartParam() !== "club_feed" ||
          (document.body.dataset.view && document.body.dataset.view !== "home") ||
          !document.getElementById("homeFriendNewsModal")) return;
      window.pokerOpenClubNewsModal();
      window.pokerInitialClubFeedHandled = true;
    }).catch(function () {});
  }
  // The hero can decode before the router and Telegram auth scripts arrive.
  // Keep speculative news and profile requests behind those startup scripts.


  // Summary links can target a thread before the reviews view has ever opened.
  window.pokerOpenClubReview = function (id) {
    window.pokerPendingReviewId = id || "";
    setView("club-reviews");
  };

  // A reused profile card may switch players while the editor is downloading.
  var pendingHeroes = new WeakMap();
  window.addEventListener("poker-telegram-auth", function () { pendingHeroes = new WeakMap(); });
  window.pokerRenderProfileHero = function renderOnDemand(root, data) {
    if (!root) return;
    if (!data) { pendingHeroes.delete(root); return; }
    var token = {};
    pendingHeroes.set(root, token);
    ensureDomain("hero-editor").then(function () {
      if (pendingHeroes.get(root) !== token) return;
      pendingHeroes.delete(root);
      if (window.pokerRenderProfileHero !== renderOnDemand) window.pokerRenderProfileHero(root, data);
    }).catch(function (error) { console.warn("Profile hero", error); });
  };
  document.addEventListener("click", function (event) {
    var button = event.target.closest && event.target.closest("[data-profile-hero-open]");
    if (!button || window.pokerOpenHero || button.disabled) return;
    button.disabled = true;
    ensureDomain("hero-editor").then(function () {
      if (button.isConnected && button.getClientRects().length) return window.pokerOpenHero();
    }).catch(function () {
      if (button.isConnected) button.textContent = "Повторить загрузку героя";
    }).finally(function () { button.disabled = false; });
  });

  var newsIntent = 0;
  var pendingNewsButton = null;
  function showNewsButton(target) {
    if (!target || pendingNewsButton === target) return;
    clearNewsButton();
    pendingNewsButton = target;
    target.classList.add("bottom-nav__item--opening");
    target.setAttribute("aria-busy", "true");
    var status = document.createElement("div");
    status.id = "clubNewsOpening";
    status.setAttribute("role","status");
    status.textContent = "Загружаем победы клуба…";
    status.style.cssText = "position:fixed;inset:0 0 calc(78px + env(safe-area-inset-bottom)) 0;z-index:9999;display:grid;place-items:center;pointer-events:none;background:radial-gradient(ellipse at top,#4a0917,#130006 65%);color:#ffdb86;font:700 16px Arial";
    document.body.appendChild(status);
  }
  window.pokerNewsOpening = function (active) {
    if (active) showNewsButton(document.querySelector(".bottom-nav [data-feed-open]"));
    else clearNewsButton();
  };
  function clearNewsButton() {
    document.getElementById("clubNewsOpening")?.remove();
    if (!pendingNewsButton) return;
    pendingNewsButton.classList.remove("bottom-nav__item--opening");
    pendingNewsButton.removeAttribute("aria-busy");
    pendingNewsButton = null;
  }
  document.addEventListener("click", function (event) {
    if (event.target.closest && event.target.closest("[data-view-target]")) {
      newsIntent++;
      clearNewsButton();
    }
  }, true);

  function installEarlyOpener(name, domain) {
    function openWhenReady() {
      var args = arguments;
      preloadLazyScripts(lazyScriptsForDomain(domain));
      var ready = startupScriptsReady;
      if (domain === "home-news-feed") {
        var intent = ++newsIntent;
        return Promise.all([prepareNewsModal(), ensureDomain(domain, { styles: false })]).then(function () {
          if (intent === newsIntent && window[name] !== openWhenReady) return window[name].apply(window, args);
        }).finally(function () {
          if (intent === newsIntent) clearNewsButton();
        });
      }
      return ready.then(function () { return ensureDomain(domain, { styles: false }); }).then(function () {
        if (window[name] !== openWhenReady) return window[name].apply(window, args);
      });
    }
    if (!window[name]) window[name] = openWhenReady;
    return openWhenReady;
  }

  document.addEventListener("click", function (event) {
    var button = event.target.closest && event.target.closest("#profileFriendsBtn");
    if (!button || button.dataset.friendsBound) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    if (button.dataset.friendsOpening) return;
    button.dataset.friendsOpening = "1";
    Promise.resolve(window.pokerEnsureLazyDomains(["profile-friends"]))
      .then(function () {
        if (!button.isConnected) return;
        window.initProfileFriends();
        if (button.dataset.friendsBound) button.click();
      }).catch(function () { window.alert("Не удалось открыть список друзей. Попробуйте ещё раз."); })
      .finally(function () { delete button.dataset.friendsOpening; });
  }, true);

  // Both deep links and the first tap can arrive before the dialog exists.
  var alertOpening;
  function openAlerts(mode) {
    if (alertOpening) return alertOpening;
    alertOpening = ensureDomain("table-alerts").then(function () {
      if (window.pokerOpenTableAlertSettings === openAlerts) throw Error("Missing alerts dialog");
      return window.pokerOpenTableAlertSettings(mode);
    }).catch(function () {
      window.alert("Не удалось открыть оповещения. Попробуйте ещё раз.");
    }).finally(function () { alertOpening = null; });
    return alertOpening;
  }
  window.pokerOpenTableAlertSettings = openAlerts;
  document.addEventListener("click", function (event) {
    var button = event.target.closest && event.target.closest("[data-table-alerts-open]");
    if (button && window.pokerOpenTableAlertSettings === openAlerts) openAlerts(button.dataset.tableAlertsOpen);
  });

  // Keep the live event strip current without blocking first navigation.
  function loadEventStrip() {
    if (document.hidden || document.body.dataset.view !== "home") return;
    if (loadedScriptDomains["tournament-bet"]) return;
    if (typeof window.pokerLoadTournamentBetHome !== "function") return;
    window.pokerLoadTournamentBetHome().then(function (summary) {
      if (document.hidden || document.body.dataset.view !== "home") return;
      if (!window.pokerTournamentBetMatchesHome(summary)) return;
      return ensureDomain("tournament-bet", { styles: false });
    }).catch(function (error) {
      console.warn("Event strip unavailable", error);
    });
  }
  startupScriptsReady.then(function () {
    if (!document.querySelector || !document.querySelector("[data-last-longer-strip]")) return;
    var active = false;
    function schedule() {
      if (active || loadedScriptDomains["tournament-bet"] || document.hidden || document.body.dataset.view !== "home") return;
      active = true;
      setTimeout(function () { active = false; loadEventStrip(); }, 1800);
    }
    schedule();
    // While no event is active the full module has not installed its own refresh.
    var timer = window.setInterval(function () {
      if (loadedScriptDomains["tournament-bet"]) window.clearInterval(timer);
      else loadEventStrip();
    }, 180000);
    window.addEventListener("online", schedule);
    document.addEventListener("visibilitychange", schedule);
    if (typeof MutationObserver === "function") {
      new MutationObserver(schedule).observe(document.body, { attributes: true, attributeFilter: ["data-view"] });
    }
  });

  // Share preparation is expensive and is only needed after an explicit request.
  var shareTournament = installEarlyOpener("pokerShareTournamentScene", "tournament-share");
  document.addEventListener("click", function (event) {
    var button = event.target.closest && event.target.closest("#homeTournamentShareBtn");
    if (!button || window.pokerShareTournamentScene !== shareTournament) return;
    event.preventDefault();
    shareTournament(button.closest(".tournament-day-home-dual--tournament-focus")).catch(console.warn);
  });

  // Keep the unread badge for signed-in players without warming profile or modal styles.
  function refreshHomeBadge() {
    if (document.hidden || document.body.dataset.view !== "home") return;
    if (!document.getElementById("homeClubNewsTrack") &&
        !(typeof pokerApiHasCredential === "function" && pokerApiHasCredential())) return;
    ensureDomain("home-news-feed", { styles: false }).catch(function () {});
  }
  startupScriptsReady.then(function () { setTimeout(refreshHomeBadge, 5000); });
  window.addEventListener("poker-telegram-auth", function () { setTimeout(refreshHomeBadge, 5000); });
  document.addEventListener("visibilitychange", refreshHomeBadge);

  installEarlyOpener("pokerOpenClubReferralsModal", "referral-menu");
  document.addEventListener("click", function (event) {
    var trigger = event.target.closest && event.target.closest("#clubReferralsOpenBtn, [data-team-open]");
    if (!trigger) return;
    event.preventDefault();
    Promise.resolve(window.pokerOpenClubReferralsModal({ tab: trigger.dataset.teamOpen })).catch(function (error) { console.warn("Referrals unavailable", error); });
  });
  var earlyClubNews = installEarlyOpener("pokerOpenClubNewsModal", "home-news-feed");
  var earlyFriendNews = installEarlyOpener("pokerOpenFriendNews", "home-news-feed");
  installEarlyOpener("setProfileTab", "profile-core");
  document.addEventListener("click", function (event) {
    var target = event.target.closest && event.target.closest("[data-club-news-open], #homeClubNewsOpen, #homeFriendNewsOpen");
    if (!target) return;
    var open = target.id === "homeFriendNewsOpen" ? earlyFriendNews : earlyClubNews;
    if (open !== (target.id === "homeFriendNewsOpen" ? window.pokerOpenFriendNews : window.pokerOpenClubNewsModal)) return;
    if (pendingNewsButton === target) return;
    clearNewsButton();
    if (target.hasAttribute("data-club-news-open")) {
      showNewsButton(target);
    }
    open().catch(function (error) { console.warn("Club news unavailable", error); if (target.hasAttribute("data-club-news-open")) window.alert("Не удалось загрузить победы клуба. Попробуйте ещё раз."); });
  });
  window.pokerPrewarmLikelyViewAssets = function () {
    if (window.__pokerLikelyViewAssetsPrewarmed) return;
    window.__pokerLikelyViewAssetsPrewarmed = true;
    // Season archives load only when a view explicitly needs them.
    if (!slowMobileStart()) prewarmDailyPokerArt("low");
    // Styles are warmed by pointer/focus/touch intent, not speculatively at startup.
  };
  window.pokerHasGlobalModalScriptsForTarget = function (target) {
    return globalModalDomainsForTarget(target).length > 0;
  };
  window.pokerEnsureGlobalModalScriptsForTarget = function (target) {
    return ensureDomainsMaybeAsync(globalModalDomainsForTarget(target), { styles: true, scripts: true });
  };
})();
