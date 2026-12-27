// Tracking-link events, share stats, and visitor counters.
var pokerDirectLaunchRef = "";
var POKER_VISITOR_STATS_TTL_MS = 5 * 60 * 1000;
var pokerVisitorStatsCache = null;
var pokerVisitorStatsCacheAt = 0;

function isLocalEnv() {
  if (typeof window === "undefined" || !window.location) return true;
  const hostname = window.location.hostname || "";
  const protocol = window.location.protocol || "";
  if (protocol === "file:") return true;
  if (!hostname) return true;
  if (hostname === "localhost" || hostname === "127.0.0.1" || hostname === "0.0.0.0") return true;
  if (/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(hostname)) return true;
  return false;
}

/** Код ссылки вида ref_xxxxxxxx (8 hex) из Telegram start_param или ?startapp= / ?ref= */
function getPokerTrackingRefFromEnv() {
  try {
    var sp =
      typeof pokerReadTelegramLaunchStartParam === "function" ? pokerReadTelegramLaunchStartParam() : "";
    if (!sp) {
      var tg = window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : null;
      sp = (tg && tg.initDataUnsafe && tg.initDataUnsafe.start_param) || "";
      if (!sp && tg && tg.initData) {
        try {
          var p = new URLSearchParams(tg.initData);
          sp = p.get("start_param") || "";
        } catch (e1) {}
      }
    }
    var q = new URLSearchParams(typeof location !== "undefined" ? location.search : "");
    var launch = String(sp || q.get("startapp") || "").trim().replace(/__ref_ID\d{6}$/i, "");
    var tagged = [launch, q.get("ref")].find(function (value) { return /^ref_[a-f0-9]{8}$/i.test(value || ""); });
    if (tagged) {
      pokerDirectLaunchRef = "";
      return tagged.toLowerCase();
    }
    if (!launch && pokerDirectLaunchRef && !q.has("_push_open")) return pokerDirectLaunchRef;
    if (launch && !q.has("_push_open") && typeof window.pokerDirectLinkSlug === "function") {
      var slug = window.pokerDirectLinkSlug(launch);
      if (slug) return (pokerDirectLaunchRef = "ref_" + slug);
    }
  } catch (e) {}
  return "";
}

function pokerNormalizeTrackingLinkParams(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  var out = {};
  Object.keys(raw).forEach(function (key) {
    if (!key) return;
    var safeKey = String(key).slice(0, 80);
    var value = raw[key];
    if (value == null) return;
    if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
      out[safeKey] = typeof value === "string" ? value.slice(0, 500) : value;
    }
  });
  return out;
}

function pokerSaveTrackingLinkContext(ref, link) {
  var params = pokerNormalizeTrackingLinkParams(link && link.params);
  var slug = String(ref || "").replace(/^ref_/, "");
  var ctx = {
    ref: ref,
    id: slug,
    label: link && link.label ? String(link.label).slice(0, 200) : "",
    params: params,
    clickedAt: new Date().toISOString(),
  };
  try {
    window.__pokerTrackingLinkContext = ctx;
  } catch (eWin) {}
  try {
    sessionStorage.setItem("poker_session_tracking_ref", ref);
    sessionStorage.setItem("poker_session_tracking_context", JSON.stringify(ctx));
    sessionStorage.setItem("poker_session_tracking_params", JSON.stringify(params));
    if (ctx.label) sessionStorage.setItem("poker_session_tracking_label", ctx.label);
  } catch (eStore) {}
  return ctx;
}

function pokerGetTrackingLinkContext() {
  try {
    if (window.__pokerTrackingLinkContext) return window.__pokerTrackingLinkContext;
  } catch (eWin) {}
  try {
    var raw = sessionStorage.getItem("poker_session_tracking_context");
    if (raw) return JSON.parse(raw);
  } catch (eStore) {}
  return null;
}

function pokerApplyTrackingLinkLanding(ctx) {
  ctx = ctx || pokerGetTrackingLinkContext();
  if (!ctx || !ctx.ref || !ctx.params) return;
  var params = ctx.params || {};
  var targetStartApp = params.target_startapp ? String(params.target_startapp).trim() : "";
  var targetView = params.target_view ? String(params.target_view).trim() : "";
  var targetUrl = params.target_url ? String(params.target_url).trim() : "";
  if (!targetStartApp && !targetView && !targetUrl) return;
  var onceKey = "poker_session_tracking_landing_applied_" + String(ctx.ref).replace(/^ref_/, "");
  try {
    if (sessionStorage.getItem(onceKey)) return;
  } catch (eOnce) {}
  var attempts = 0;
  var applyLanding = function () {
    var current = pokerGetTrackingLinkContext();
    if (current && current.ref !== ctx.ref) return;
    attempts += 1;
    try {
      if (targetStartApp && targetStartApp !== "home" && typeof window.__pokerApplyStartAppDeepLink !== "function") {
        if (attempts < 40) setTimeout(applyLanding, 250);
        return;
      }
      if (targetStartApp && targetStartApp !== "home" && typeof window.__pokerApplyStartAppDeepLink === "function") {
        window.__pokerApplyStartAppDeepLink(targetStartApp, {});
      } else if (targetView && typeof setView === "function") {
        setView(targetView);
      } else if (targetStartApp === "home" && typeof setView === "function") {
        setView("home");
      } else if (/^https?:\/\//i.test(targetUrl)) {
        try { sessionStorage.setItem(onceKey, "1"); } catch (eMarkExternal) {}
        if (typeof trackLinkSessionEvent === "function") trackLinkSessionEvent("landing:external", params.target_label || "");
        if (!window.location || String(window.location.href || "") !== targetUrl) window.location.href = targetUrl;
        return;
      } else {
        if ((targetStartApp || targetView) && attempts < 40) setTimeout(applyLanding, 250);
        return;
      }
      try { sessionStorage.setItem(onceKey, "1"); } catch (eMark) {}
      if (typeof trackLinkSessionEvent === "function") trackLinkSessionEvent("landing:" + (targetView || targetStartApp || "url"), params.target_label || "");
    } catch (eApply) {}
  };
  setTimeout(applyLanding, 80);
}
var pokerTrackingEventThrottle = {};
var pokerLinkVisits = new Map();
function pokerVisitNonce() {
  var bytes = window.crypto.getRandomValues(new Uint8Array(16));
  return Array.from(bytes, function (n) { return n.toString(16).padStart(2, "0"); }).join("");
}
function pokerLinkVisit(ref) {
  if (typeof getInstallationId !== "function" || !window.crypto?.getRandomValues) return null;
  var key = "poker_link_visit_v2:" + ref;
  var visit = pokerLinkVisits.get(ref);
  if (!visit) {
    try { visit = JSON.parse(sessionStorage.getItem(key)); } catch (_) {}
  }
  if (!visit || !visit.token || !(Date.now() - visit.at < 86400000)) {
    visit = {token:pokerVisitNonce(), at:Date.now(), installation:getInstallationId()};
    try { sessionStorage.setItem(key, JSON.stringify(visit)); } catch (_) {}
  }
  pokerLinkVisits.set(ref, visit);
  return visit;
}
function recordTrackingLinkHit(ref, refresh) {
  if (!ref) return;
  var slug = ref.replace(/^ref_/, "");
  var visitorId = getVisitorId();
  var visit = pokerLinkVisit(ref);
  var direct = typeof pokerDirectLaunchRef !== "undefined" && pokerDirectLaunchRef === ref;
  var key = "poker_track_ref_" + slug;
  if (!refresh) {
    try { sessionStorage.setItem("poker_session_tracking_ref", ref); } catch (_) {}
  }
  var cachedContext = pokerGetTrackingLinkContext();
  var cached = cachedContext && cachedContext.ref === ref;
  if (visit?.pending) {
    if (!refresh && visit.visitor === visitorId) return visit.pending;
    if (!visit.next) visit.next = visit.pending.then(function () {
      visit.next = null;
      return recordTrackingLinkHit(ref, true);
    });
    return visit.next;
  }
  try {
    if (!refresh && sessionStorage.getItem(key) === visitorId && cached &&
        (!visit || visit.ready)) {
      if (!direct) pokerApplyTrackingLinkLanding(cachedContext);
      return;
    }
  } catch (_) {}
  var base = getApiBase();
  if (!base) return;
  var body = {ref:ref,visitor_id:visitorId};
  if (typeof pokerApiAuthJsonBody === "function") body = pokerApiAuthJsonBody(body);
  else body.initData = window.Telegram?.WebApp?.initData || undefined;
  delete body.referralStartParam;
  if (visit) {
    visit.visitor = visitorId;
    visit.ready = false;
    body.visit_id = visit.token;
    body.installation_id = visit.installation;
  }
  if (direct) body.direct = true;
  function send(retry) {
    return fetch(base + "/api/tracking-link-hit", {
      method:"POST", headers:{"Content-Type":"application/json"}, keepalive:true,
      body:JSON.stringify(body)
    }).then(function (res) {
      if (res.status >= 500) throw Error("tracking_hit_unavailable");
      return res.json();
    }).catch(function () { return visit && retry ? send(false) : null; });
  }
  var hitRequest = send(true).then(function (data) {
    if (!data?.recorded) {
      if (data?.reason === "identity_changed" && visit) {
        visit.closed = true;
        sessionStorage.removeItem("poker_link_visit_v2:" + ref);
        if (sessionStorage.getItem("poker_session_tracking_ref") === ref) sessionStorage.removeItem("poker_session_tracking_ref");
      }
      return;
    }
    if (visit) visit.ready = true;
    try { sessionStorage.setItem(key, visitorId); } catch (_) {}
    if (!data.link || refresh && cached) return;
    var current = sessionStorage.getItem("poker_session_tracking_ref");
    if (current && current !== ref) return;
    var ctx = pokerSaveTrackingLinkContext(ref, data.link);
    // The regular router already handles direct URLs, including private deep-link parameters.
    if (!direct) pokerApplyTrackingLinkLanding(ctx);
    if (typeof window.pokerTrackAnalyticsEvent === "function" && (!cached || !visit)) {
      window.pokerTrackAnalyticsEvent("referral_opened", {tracking_ref:ref});
    }
  }).catch(function () {}).finally(function () {
    if (visit) visit.pending = null;
    if (pokerTrackingEventThrottle.__hitPending === hitRequest) pokerTrackingEventThrottle.__hitPending = null;
  });
  if (visit) visit.pending = hitRequest;
  pokerTrackingEventThrottle.__hitPending = hitRequest;
  return hitRequest;
}

if (window.addEventListener) window.addEventListener("poker-telegram-auth", function () {
  try {
    var ref = sessionStorage.getItem("poker_session_tracking_ref");
    if (ref && !pokerLinkVisits.get(ref)?.closed && pokerLinkVisit(ref)) recordTrackingLinkHit(ref, true);
  } catch (_) {}
});

function trackLinkSessionEvent(action, detail) {
  if (!action) return;
  try {
    var ref = sessionStorage.getItem("poker_session_tracking_ref");
    if (!ref) return;
    var throttleKey = ref + "|" + action + "|" + String(detail || "");
    var now = Date.now();
    if (pokerTrackingEventThrottle[throttleKey] && now - pokerTrackingEventThrottle[throttleKey] < 1200) return;
    pokerTrackingEventThrottle[throttleKey] = now;
    var base = getApiBase();
    if (!base) return;
    var visitorId = getVisitorId();
    var visit = pokerLinkVisit(ref);
    if (visit?.closed) return;
    var ready = visit ? visit.next || visit.pending : pokerTrackingEventThrottle.__hitPending;
    if (visit && !ready && (!visit.ready || visitorId !== visit.visitor)) ready = recordTrackingLinkHit(ref, true);
    var body = JSON.stringify({ref:ref, visit_id:visit?.token, event_id:visit ? pokerVisitNonce() : undefined,
      visitor_id:visitorId, action:action, detail:detail ? String(detail).slice(0,200) : undefined});
    function send(retry) {
      return fetch(base + "/api/tracking-link-event", {
        method:"POST", headers:{"Content-Type":"application/json"}, keepalive:true, body:body
      }).then(function (response) {
        if (response.status >= 500) throw Error("tracking_event_unavailable");
      }).catch(function () { if (visit && retry) return send(false); });
    }
    Promise.resolve(ready).then(function () {
      // Login may be queued while the first hit is still in flight.
      return visit?.next || visit?.pending;
    }).then(function () {
      if (visit && !visit.ready) return;
      return send(true);
    }).catch(function () {});
  } catch (_) {}
}

(function initTrackingLinkActivityCapture() {
  if (typeof document === "undefined" || !document.addEventListener) return;
  document.addEventListener(
    "click",
    function (ev) {
      var t = ev.target;
      if (!t || !t.closest) return;
      if (t.closest("#trackingLinksAdminModal") || t.closest("#trackingLinksVisitorsModal")) return;
      var el = t.closest("[data-view-target]");
      if (!el) return;
      var tgt = el.getAttribute("data-view-target");
      if (!tgt) return;
      var hint = el.getAttribute("aria-label") || el.getAttribute("title") || "";
      if (typeof trackLinkSessionEvent === "function") trackLinkSessionEvent("open:" + tgt, hint);
    },
    true
  );
})();

function recordShareButtonClick(buttonId) {
  var base = getApiBase();
  if (!base) return;
  try {
    fetch(base + "/api/share-button-stats", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ buttonId: buttonId })
    }).catch(function () {});
  } catch (e) {}
}

function updateVisitorCounter() {
  const elTotal = document.getElementById("visitorTotal");
  const elUnique = document.getElementById("visitorUnique");
  const elReturning = document.getElementById("visitorReturning");
  const hasCounterEls = !!(elUnique && elReturning);

  const setDash = function () {
    if (elTotal) elTotal.textContent = "—";
    if (elUnique) elUnique.textContent = "—";
    if (elReturning) elReturning.textContent = "—";
  };

  const base = getApiBase();
  const isLocal = isLocalEnv();
  if (isLocal && !(document.getElementById("app") && document.getElementById("app").getAttribute("data-api-base"))) {
    if (hasCounterEls) setDash();
    return;
  }

  if (!base) {
    if (hasCounterEls) setDash();
    return;
  }

  if (typeof pokerAnalyticsEnsureSession === "function") pokerAnalyticsEnsureSession();
  (function tryTrackRef() {
    var ref = getPokerTrackingRefFromEnv();
    if (ref) recordTrackingLinkHit(ref);
  })();
  // Legacy /api/visit increments on every request and is no longer a source for business analytics.
  // Keep its read-only admin counters available without writing another artificial visit.
  if (hasCounterEls) fetchVisitorStatsOnly();
}

function applyVisitorCounts(data, elTotal, elUnique, elReturning) {
  if (data && data.ok === false) {
    if (elTotal) elTotal.textContent = "—";
    elUnique.textContent = "—";
    elReturning.textContent = "—";
    return;
  }
  if (data && typeof data.unique === "number" && typeof data.returning === "number") {
    if (elTotal) elTotal.textContent = typeof data.total === "number" ? data.total : data.unique + data.returning;
    elUnique.textContent = String(data.unique);
    elReturning.textContent = String(data.returning);
  } else {
    if (elTotal) elTotal.textContent = "—";
    elUnique.textContent = "—";
    elReturning.textContent = "—";
  }
}

function fetchVisitorStatsOnly() {
  var force = arguments.length > 0 && arguments[0] && arguments[0].force === true;
  const elTotal = document.getElementById("visitorTotal");
  const elUnique = document.getElementById("visitorUnique");
  const elReturning = document.getElementById("visitorReturning");
  if (!elUnique || !elReturning) return;
  const setDash = function () {
    if (elTotal) elTotal.textContent = "—";
    elUnique.textContent = "—";
    elReturning.textContent = "—";
  };
  const base = getApiBase();
  const isLocal = isLocalEnv();
  if (isLocal && !(document.getElementById("app") && document.getElementById("app").getAttribute("data-api-base"))) {
    setDash();
    return;
  }
  if (!base) {
    setDash();
    return;
  }
  if (!force && pokerVisitorStatsCache && Date.now() - pokerVisitorStatsCacheAt < POKER_VISITOR_STATS_TTL_MS) {
    applyVisitorCounts(pokerVisitorStatsCache, elTotal, elUnique, elReturning);
    return;
  }
  var authLeadingSt =
    typeof pokerRafflesApiQueryLeading === "function" ? pokerRafflesApiQueryLeading() : "?";
  var statsUrl =
    base +
    "/api/visit" +
    (authLeadingSt === "?" ? "?stats=1" : authLeadingSt + "&stats=1");
  fetch(statsUrl)
    .then(function (res) {
      if (!res.ok) return Promise.reject(new Error("stats " + res.status));
      return res.json();
    })
    .then(function (data) {
      pokerVisitorStatsCache = data;
      pokerVisitorStatsCacheAt = Date.now();
      applyVisitorCounts(data, elTotal, elUnique, elReturning);
    })
    .catch(function () {
      setDash();
    });
}
