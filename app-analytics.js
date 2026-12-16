// Deduplicated installation/session/event analytics. Business identity is verified on the server.
(function () {
  var SESSION_TIMEOUT_MS = 30 * 60 * 1000;
  var SESSION_KEY = "poker_analytics_session_v1";
  var lastSessionFingerprint = "";
  var sectionThrottle = {};
  var ciReady = Promise.resolve(false),ciSeen = new Set(),ciGesture = false;
  // Only the originating trusted input task counts as direct navigation.
  function gesture(e) {
    if(!e.isTrusted)return;
    ciGesture=true;
    setTimeout(function(){ciGesture=false;},0);
  }
  window.addEventListener('click',gesture,true);
  window.addEventListener('keydown',gesture,true);
  window.pokerActivityMode=function(){return ciGesture?'manual':'unknown';};
  var ciActive = false, activeFingerprint = "";
  function sessionFingerprint(session){
    var visitor=typeof getVisitorId==='function'?String(getVisitorId()||''):'';
    return session.id + "|" + visitor;
  }
  function activityFingerprint(visitor){
    return [visitor,window.__pokerTelegramAuth?.status||'',Math.floor((Date.now()-10800000)/86400000)].join('|');
  }
  window.pokerClubActivity=function(action,mode){
    try {
      mode=mode||window.pokerActivityMode();
      if(!lastSessionFingerprint)return;
      var who=activeFingerprint, ready=ciReady;
      var key=who+'|'+action+'|'+mode+'|'+Math.floor((Date.now()-10800000)/86400000);
      if(ciSeen.has(key))return;
      ciSeen.add(key);
      ciReady.then(function(on){
        if(!on||ready!==ciReady||who!==activityFingerprint(sessionFingerprint(readSession()))){ciSeen.delete(key);return;}
        return postEvent('club_activity',{action:action,mode:mode||window.pokerActivityMode()})
          .then(function(result){if(!result.ok)ciSeen.delete(key);});
      }).catch(function(){ciSeen.delete(key);});
    } catch (_) {}
  };

  function randomId(prefix) {
    try {
      if (window.crypto && typeof window.crypto.randomUUID === "function") return prefix + window.crypto.randomUUID().replace(/-/g, "");
    } catch (e) {}
    return prefix + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 14);
  }

  function installationId() {
    return typeof getInstallationId === "function" ? getInstallationId() : "";
  }

  function readSession() {
    var now = Date.now();
    var current = null;
    try { current = JSON.parse(localStorage.getItem(SESSION_KEY) || "null"); } catch (e) {}
    if (!current || !current.id || !current.lastAt || now - Number(current.lastAt) >= SESSION_TIMEOUT_MS) {
      current = { id: randomId("ses_"), startedAt: now, lastAt: now };
    } else {
      current.lastAt = now;
    }
    try { localStorage.setItem(SESSION_KEY, JSON.stringify(current)); } catch (eStore) {}
    return current;
  }

  function postEvent(type, details) {
    var base = typeof getApiBase === "function" ? getApiBase() : "";
    var install = installationId();
    if (!base || !install) return Promise.resolve({ ok: false });
    var session = readSession();
    var body = {
      type: type,
      surface: window.Telegram?.WebApp?.initData ? 'miniapp' :
        (window.navigator?.standalone || window.matchMedia?.('(display-mode: standalone)').matches ? 'pwa' : 'web'),
      installation_id: install,
      session_id: session.id,
      event_id: randomId("evt_"),
      at_ms: Date.now(),
      tracking_ref: typeof getPokerTrackingRefFromEnv === "function" ? getPokerTrackingRefFromEnv() : "",

    };
    Object.keys(details || {}).forEach(function (key) { body[key] = details[key]; });
    if (typeof pokerGuestOrAuthedPostBody === "function") body = pokerGuestOrAuthedPostBody(body);
    // Retry the exact event ID: both analytics and attribution writes are idempotent.
    function send(attempt) {
      return fetch(base + "/api/analytics", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body), keepalive: true,
      }).then(function (response) {
        if (response.status >= 500 && attempt < 2) return send(attempt + 1);
        return response.json().catch(function () { return { ok: false }; });
      }).catch(function () { return attempt < 2 ? send(attempt + 1) : { ok: false }; });
    }
    return send(0);
  }

  window.pokerAnalyticsEnsureSession = function () {
    var session = readSession();
    var fingerprint=sessionFingerprint(session);
    var current = activityFingerprint(fingerprint);
    if (fingerprint === lastSessionFingerprint && (!ciActive || current === activeFingerprint)) {
      return Promise.resolve({ ok: true, skipped: true });
    }
    lastSessionFingerprint = fingerprint;
    activeFingerprint = current;
    ciActive = false;
    ciSeen.clear();
    var request = postEvent("session_started", {});
    var ready = request.then(function (result) {
      if (ready !== ciReady) return false;
      ciActive = !!(result.ok && result.clubActivity);
      return ciActive;
    }, function () { return false; });
    ciReady = ready;
    return request;
  };

  window.pokerTrackAnalyticsEvent = function (type, details) {
    if (type === "section_opened") {
      var section = String(details && details.section || "");
      details=Object.assign({},details,{mode:details?.mode||window.pokerActivityMode()});
      var key = readSession().id + "|" + section + (ciActive ? "|" + details.mode : "");
      var now = Date.now();
      if (sectionThrottle[key] && now - sectionThrottle[key] < 1200) return Promise.resolve({ ok: true, skipped: true });
      sectionThrottle[key] = now;
    }
    var identity = typeof getVisitorId === "function" ? String(getVisitorId() || "") : "";
    return window.pokerAnalyticsEnsureSession().then(function () {
      var current = typeof getVisitorId === "function" ? String(getVisitorId() || "") : "";
      if (identity !== current) return {ok:false};
      return postEvent(type, details || {});
    });
  };

  var engagementSeen = new Set();
  window.pokerTrackEngagement = function (type, details) {
    details = details || {};
    var identity = typeof getVisitorId === "function" ? String(getVisitorId() || "") : "";
    var entity = String(details.entity || "");
    // Hash opaque content IDs; never collect message text, titles or image URLs.
    var hash = 2166136261;
    for (var i=0;i<entity.length;i++) { hash ^= entity.charCodeAt(i); hash = Math.imul(hash,16777619); }
    var token = entity ? "item_" + (hash >>> 0).toString(16) : "";
    var key = [readSession().id,identity,type,token,details.target||"",details.onceKey||""].join("|");
    if(details.once && engagementSeen.has(key))return Promise.resolve({ok:true,skipped:true});
    if(details.once)engagementSeen.add(key);
    return window.pokerTrackAnalyticsEvent(type,{entity_id:token,source:details.source||"",target:details.target||""}).then(function(result){if(!result.ok)engagementSeen.delete(key);return result;});
  };

  window.addEventListener("poker-telegram-auth", function () {

    window.pokerAnalyticsEnsureSession();
  });
  window.addEventListener("focus", function () {
    window.pokerAnalyticsEnsureSession();
  });
})();
