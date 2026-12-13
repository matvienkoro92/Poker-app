function pokerIsPwaDisplayStandalone() {
  try {
    if (window.__pokerDisplayStandaloneBoot === true) return true;
    if (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) return true;
    if (window.matchMedia && window.matchMedia("(display-mode: minimal-ui)").matches) return true;
    if (window.matchMedia && window.matchMedia("(display-mode: window-controls-overlay)").matches) return true;
    if (window.navigator && window.navigator.standalone) return true;
  } catch (e) {}
  return false;
}

/**
 * Web Push для личных сообщений: Android/Desktop в вкладке браузера; на iOS — только добавленное на экран «Домой» PWA
 * (в обычном Safari пуши сайта недоступны). В Telegram Mini App Push API часто отсутствует — тогда остаётся уведомление от бота в Telegram.
 */
function pokerChatPushClientSupported() {
  try {
    if (!("serviceWorker" in navigator) || !("PushManager" in window)) return false;
    if (typeof window.isSecureContext !== "undefined" && !window.isSecureContext) return false;
  } catch (e) {
    return false;
  }
  var ios =
    /iPhone|iPad|iPod/i.test(navigator.userAgent || "") ||
    (navigator.platform === "MacIntel" && (navigator.maxTouchPoints || 0) > 1);
  if (ios && !pokerIsPwaDisplayStandalone()) return false;
  return true;
}

(function syncTelegramMiniAppRootClass() {
  try {
    var root = document.documentElement;
    if (!root || !root.classList) return;
    var standalone = false;
    try {
      standalone =
        (typeof pokerIsPwaDisplayStandalone === "function" && pokerIsPwaDisplayStandalone()) ||
        (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) ||
        (window.matchMedia && window.matchMedia("(display-mode: minimal-ui)").matches) ||
        !!(window.navigator && window.navigator.standalone);
    } catch (eStandalone) {}
    var tg = window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : null;
    var realTelegram = false;
    if (tg && !standalone) {
      realTelegram = !!(
        (tg.initData && String(tg.initData).trim()) ||
        (tg.initDataUnsafe &&
          (tg.initDataUnsafe.user ||
            (tg.initDataUnsafe.start_param != null && String(tg.initDataUnsafe.start_param).trim()))) ||
        (tg.platform && String(tg.platform).trim().toLowerCase() !== "unknown")
      );
    }
    root.classList.toggle("poker-telegram-miniapp", realTelegram);
  } catch (e) {}
})();

/** iOS / iPadOS: в обычном WebView (Telegram, Safari вне «Домой») веб-пуш недоступен — подписка в Redis не сохранится. */
function pokerChatPushIosNeedsStandalonePwa() {
  try {
    var ios =
      /iPhone|iPad|iPod/i.test(navigator.userAgent || "") ||
      (navigator.platform === "MacIntel" && (navigator.maxTouchPoints || 0) > 1);
    return ios && !pokerIsPwaDisplayStandalone();
  } catch (e) {
    return false;
  }
}

/** Класс на <html> для отступов таббара/главной на iOS PWA (14‑я серия и др.): надёжнее, чем только display-mode. */
function pokerSyncIosPwaRootClass() {
  try {
    var root = document.documentElement;
    var ios =
      /iPhone|iPad|iPod/i.test(navigator.userAgent || "") ||
      (navigator.platform === "MacIntel" && (navigator.maxTouchPoints || 0) > 1);
    if (pokerIsPwaDisplayStandalone() && ios) root.classList.add("poker-ios-pwa");
    else root.classList.remove("poker-ios-pwa");
  } catch (e) {}
}
pokerSyncIosPwaRootClass();
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", pokerSyncIosPwaRootClass);
}
window.addEventListener("orientationchange", pokerSyncIosPwaRootClass);
window.addEventListener("orientationchange", function pokerPwaTabbarGapOnOrientation() {
  try {
    var oRoot = document.documentElement;
    oRoot.style.removeProperty("--pwa-ios-tabbar-bottom-gap");
    oRoot.style.removeProperty("--pwa-ios-tabbar-pad-bottom");
  } catch (eOr) {}
  try {
    if (typeof pokerApplyBottomTabbarPad === "function") pokerApplyBottomTabbarPad();
  } catch (ePad) {}
});

function pokerChatPushUrlBase64ToUint8Array(base64String) {
  if (!base64String || typeof base64String !== "string") return null;
  try {
    var padding = "=".repeat((4 - (base64String.length % 4)) % 4);
    var base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");
    var rawData = atob(base64);
    var outputArray = new Uint8Array(rawData.length);
    for (var i = 0; i < rawData.length; ++i) outputArray[i] = rawData.charCodeAt(i);
    return outputArray;
  } catch (e2) {
    return null;
  }
}

function pokerFetchChatPushConfig() {
  var base = typeof getApiBase === "function" ? getApiBase() : "";
  if (!base) return Promise.resolve(null);
  return fetch(base + "/api/chat-push-subscribe", { cache: "no-store" })
    .then(function (x) {
      return x.json();
    })
    .catch(function () {
      return null;
    })
    .then(function (r) {
      return r && r.ok ? r : null;
    });
}

function pokerChatPushSetServerEnabled(wantOn) {
  var base = typeof getApiBase === "function" ? getApiBase() : "";
  if (!base || !pokerApiHasCredential()) return Promise.resolve({ ok: false, error: "no auth" });
  return fetch(base + "/api/chat-push-subscribe", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(pokerApiAuthJsonBody({ action: wantOn ? "enable" : "disable" })),
  })
    .then(function (x) {
      return x.json();
    })
    .catch(function () {
      return { ok: false };
    });
}

/** После POST subscribe статус иногда кратко отстаёт (Redis); несколько попыток перед откатом галочки. */
function pokerChatPushVerifySubscriptionAfterSave(base, attempt) {
  attempt = attempt || 0;
  return fetch(base + "/api/chat-push-subscribe", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(pokerApiAuthJsonBody({ action: "status" })),
    cache: "no-store",
  })
    .then(function (rs) {
      return rs.json().catch(function () {
        return null;
      });
    })
    .then(function (st) {
      if (st && st.ok && st.hasSubscription) return { ok: true };
      if (attempt < 8) {
        return new Promise(function (resolve) {
          setTimeout(function () {
            pokerChatPushVerifySubscriptionAfterSave(base, attempt + 1).then(resolve);
          }, 100);
        });
      }
      try {
        if (typeof console !== "undefined" && console.warn) {
          console.warn("[chat-push] subscribe ok но status.hasSubscription false после ожидания", st);
        }
      } catch (eSt) {}
      return {
        ok: false,
        error:
          "Сервер ответил на подписку, но не видит endpoint (пуш не сохранится). Проверьте домен API в приложении и повторите выкл/вкл.",
      };
    })
    .catch(function () {
      if (attempt < 8) {
        return new Promise(function (resolve) {
          setTimeout(function () {
            pokerChatPushVerifySubscriptionAfterSave(base, attempt + 1).then(resolve);
          }, 100);
        });
      }
      return { ok: false, error: "Не удалось проверить подписку на сервере." };
    });
}

var pokerChatPushSubscribeInFlight = null;
var POKER_CHAT_PUSH_VAPID_CACHE_KEY = "poker_chat_push_vapid_public_key_v1";

function pokerChatPushStoredVapidKey() {
  try {
    return String(localStorage.getItem(POKER_CHAT_PUSH_VAPID_CACHE_KEY) || "");
  } catch (e) {
    return "";
  }
}

function pokerChatPushStoreVapidKey(publicKey) {
  try {
    if (publicKey) localStorage.setItem(POKER_CHAT_PUSH_VAPID_CACHE_KEY, String(publicKey));
  } catch (e) {}
}

function pokerChatPushSubscribeToBrowser() {
  if (pokerChatPushSubscribeInFlight) return pokerChatPushSubscribeInFlight;
  var base = typeof getApiBase === "function" ? getApiBase() : "";
  if (!base || !pokerApiHasCredential()) return Promise.resolve({ ok: false, error: "auth" });
  if (!("serviceWorker" in navigator)) return Promise.resolve({ ok: false, error: "no_sw" });
  var run = pokerFetchChatPushConfig()
    .then(function (cfg) {
      if (!cfg || !cfg.pushConfigured || !cfg.publicKey) return { ok: false, error: "not_configured" };
      var keyArr = pokerChatPushUrlBase64ToUint8Array(cfg.publicKey);
      if (!keyArr) return { ok: false, error: "bad_key" };
      return navigator.serviceWorker.ready.then(function (reg) {
        return reg.pushManager
          .getSubscription()
          .then(function (existing) {
            if (existing) return existing.unsubscribe().catch(function () {});
          })
          .then(function () {
            return reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: keyArr });
          })
          .then(function (sub) {
            var json = sub.toJSON();
            return fetch(base + "/api/chat-push-subscribe", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(pokerApiAuthJsonBody({ action: "subscribe", subscription: json })),
            }).then(function (r) {
              return r
                .json()
                .catch(function () {
                  return {};
                })
                .then(function (data) {
                  if (!r.ok) {
                    return { ok: false, error: (data && data.error) || "HTTP " + r.status };
                  }
                  if (!(data && data.ok)) {
                    return { ok: false, error: (data && data.error) || "subscribe_save_failed" };
                  }
                  /* Сервер уже ответил ok на subscribe — не откатываем из‑за гонки status/hasSubscription. */
                  pokerChatPushVerifySubscriptionAfterSave(base, 0).then(function (ver) {
                    if (!ver || !ver.ok) {
                      try {
                        if (typeof console !== "undefined" && console.warn) {
                          console.warn("[chat-push] subscribe сохранён, status ещё без HLEN (догонит)", ver);
                        }
                      } catch (eV) {}
                    }
                  });
                  pokerChatPushStoreVapidKey(cfg.publicKey);
                  return { ok: true };
                });
            });
          });
      });
    })
    .catch(function (e) {
      var msg = e && e.message ? String(e.message) : "subscribe_failed";
      try {
        if (typeof console !== "undefined" && console.warn) console.warn("[chat-push] subscribe", msg);
      } catch (e2) {}
      return { ok: false, error: msg };
    });
  pokerChatPushSubscribeInFlight = run.finally(function () {
    pokerChatPushSubscribeInFlight = null;
  });
  return pokerChatPushSubscribeInFlight;
}

var pokerChatPushEnrollDebounce = null;
/** После успешного входа: тихая подписка при уже выданном разрешении; иначе один запрос разрешения за сессию (sessionStorage). */
function pokerMaybeAutoEnrollChatPush() {
  try {
    if (pokerChatPushEnrollDebounce) clearTimeout(pokerChatPushEnrollDebounce);
  } catch (eDeb) {}
  pokerChatPushEnrollDebounce = setTimeout(function () {
    pokerChatPushEnrollDebounce = null;
    pokerMaybeAutoEnrollChatPushInner();
  }, 1800);
}

function pokerMaybeAutoEnrollChatPushInner() {
  if (!pokerChatPushClientSupported() || !pokerApiHasCredential()) return;
  var base = typeof getApiBase === "function" ? getApiBase() : "";
  if (!base) return false;
  pokerFetchChatPushConfig().then(function (cfg) {
    if (!cfg || !cfg.pushConfigured || !cfg.publicKey) return;
    fetch(base + "/api/chat-push-subscribe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(pokerApiAuthJsonBody({ action: "status" })),
    })
      .then(function (r) {
        return r.json();
      })
      .then(function (d) {
        if (!d || !d.ok || !d.notificationsEnabled) return;
        if (d.hasSubscription) { pokerChatPushSyncIfNeeded(); return; }
        if (typeof Notification === "undefined") return;
        if (Notification.permission === "granted") {
          pokerChatPushSubscribeToBrowser().catch(function () {});
          return;
        }
        if (Notification.permission !== "default") return;
        setTimeout(function () {
          if (!pokerApiHasCredential() || !pokerChatPushClientSupported()) return;
          if (typeof Notification === "undefined" || Notification.permission !== "default") return;
          try {
            if (sessionStorage.getItem("poker_chat_push_prompted") === "1") return;
            sessionStorage.setItem("poker_chat_push_prompted", "1");
          } catch (eS) {}
          Notification.requestPermission().then(function (perm) {
            if (perm !== "granted") return;
            pokerChatPushSetServerEnabled(true).then(function (en) {
              if (en && en.ok) pokerChatPushSubscribeToBrowser().catch(function () {});
            });
          });
        }, 2200);
      });
  });
}

/** При возврате во вкладку: восстановить подписку, если разрешение есть, а endpoint пропал (обновление SW и т.п.). */
var pokerChatPushSyncInFlight = null;
function pokerChatPushSyncIfNeeded() {
  if (pokerChatPushSyncInFlight) return pokerChatPushSyncInFlight;
  if (!pokerChatPushClientSupported() || !pokerApiHasCredential()) return;
  if (typeof Notification === "undefined" || Notification.permission !== "granted") return;
  var base = typeof getApiBase === "function" ? getApiBase() : "";
  if (!base) return;
  pokerChatPushSyncInFlight = Promise.all([pokerFetchChatPushConfig(), navigator.serviceWorker.ready])
    .then(function (pair) {
      var cfg = pair[0], reg = pair[1];
      if (!cfg || !cfg.pushConfigured || !cfg.publicKey) return;
      return reg.pushManager.getSubscription().then(function (sub) {
        return fetch(base + "/api/chat-push-subscribe", {
          method: "POST", headers: { "Content-Type": "application/json" }, cache: "no-store",
          body: JSON.stringify(pokerApiAuthJsonBody({ action: "status", endpoint: sub ? sub.endpoint : "" })),
        }).then(function (r) { return r.json(); }).then(function (status) {
          if (!status || !status.ok || !status.notificationsEnabled) return;
          var storedKey = pokerChatPushStoredVapidKey();
          if (!sub || storedKey !== String(cfg.publicKey)) return pokerChatPushSubscribeToBrowser();
          if (status.hasCurrentSubscription === false) {
            // Save this device without invalidating an otherwise healthy browser subscription.
            return fetch(base + "/api/chat-push-subscribe", {
              method: "POST", headers: { "Content-Type": "application/json" },
              body: JSON.stringify(pokerApiAuthJsonBody({ action: "subscribe", subscription: sub.toJSON() })),
            });
          }
        });
      });
    }).catch(function () {}).finally(function () { pokerChatPushSyncInFlight = null; });
  return pokerChatPushSyncInFlight;
}

function pokerChatPushForceRepair(reason) {
  if (!pokerChatPushClientSupported() || !pokerApiHasCredential()) return;
  if (typeof Notification === "undefined" || Notification.permission !== "granted") return;
  var base = typeof getApiBase === "function" ? getApiBase() : "";
  if (!base) return;
  pokerFetchChatPushConfig().then(function (cfg) {
    if (!cfg || !cfg.pushConfigured || !cfg.publicKey) return;
    pokerChatPushSetServerEnabled(true).then(function (en) {
      if (!en || !en.ok) return;
      pokerChatPushSubscribeToBrowser().catch(function (eRepair) {
        try {
          if (typeof console !== "undefined" && console.warn) {
            console.warn("[chat-push] force repair failed", reason || "repair", eRepair && eRepair.message ? eRepair.message : eRepair);
          }
        } catch (eLogRepair) {}
      });
    });
  });
}

function pokerChatPushUnsubscribeBrowser() {
  if (!("serviceWorker" in navigator)) return Promise.resolve();
  return navigator.serviceWorker.ready
    .then(function (reg) {
      return reg.pushManager.getSubscription();
    })
    .then(function (sub) {
      if (sub) return sub.unsubscribe();
    })
    .catch(function () {});
}

var PROFILE_CHAT_PUSH_UI_CACHE_KEY = "poker_profile_chat_push_ui_v1";
function pokerGetChatMemberIdForPushCache() {
  try {
    var dtId =
      (typeof sessionStorage !== "undefined" && sessionStorage.getItem("poker_dt_id")) ||
      (typeof localStorage !== "undefined" && localStorage.getItem("poker_dt_id")) ||
      "";
    dtId = String(dtId || "").trim().toUpperCase();
    if (/^ID\d{6}$/.test(dtId)) return dtId;
  } catch (eDtCache) {}
  try {
    var _auth = window.__pokerTelegramAuth;
    if (_auth && _auth.user && _auth.user.id != null && (_auth.status === "verified" || _auth.status === "dev_skip")) {
      var u = _auth.user;
      if (u.memberId != null && String(u.memberId).trim() !== "") return String(u.memberId).trim();
      var raw = String(u.id);
      if (raw.indexOf("tg_") === 0 || raw.indexOf("vk_") === 0) return raw;
      if (u.is_vk || u.vk) return "vk_" + raw;
      return "tg_" + raw;
    }
  } catch (eA) {}
  try {
    var wtg = window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : null;
    if (wtg && wtg.initDataUnsafe && wtg.initDataUnsafe.user && wtg.initDataUnsafe.user.id != null) {
      return "tg_" + String(wtg.initDataUnsafe.user.id);
    }
  } catch (eT) {}
  if (typeof window.pokerResolveMyChatMemberId === "function") {
    try {
      var m = window.pokerResolveMyChatMemberId();
      if (m) return String(m);
    } catch (eR) {}
  }
  return "";
}
function pokerProfileChatPushReadUiCache() {
  try {
    var raw = localStorage.getItem(PROFILE_CHAT_PUSH_UI_CACHE_KEY);
    if (!raw) return null;
    var o = JSON.parse(raw);
    if (!o || typeof o !== "object") return null;
    return o;
  } catch (e) {
    return null;
  }
}
function pokerProfileChatPushWriteUiCache(memberId, notificationsEnabled, hasSubscription) {
  window.__pokerProfilePushInviteStatus = { enabled: !!notificationsEnabled && !!hasSubscription };
  if (typeof profileReviewInviteRender === "function") profileReviewInviteRender();
  try {
    localStorage.setItem(
      PROFILE_CHAT_PUSH_UI_CACHE_KEY,
      JSON.stringify({
        memberId: String(memberId || ""),
        notificationsEnabled: !!notificationsEnabled,
        hasSubscription: !!hasSubscription,
        t: Date.now(),
      })
    );
  } catch (e) {}
}
function pokerProfileChatPushClearUiCache() {
  try {
    localStorage.removeItem(PROFILE_CHAT_PUSH_UI_CACHE_KEY);
  } catch (e) {}
}
function pokerProfileChatPushApplyCachedToggle(toggle) {
  if (!toggle) return;
  var me = pokerGetChatMemberIdForPushCache();
  if (!me) return;
  var c = pokerProfileChatPushReadUiCache();
  if (!c || String(c.memberId) !== String(me)) return;
  if (typeof c.t === "number" && Date.now() - c.t > 86400000 * 30) return;
  toggle.checked = !!c.notificationsEnabled;
  window.__pokerProfilePushInviteStatus = { enabled: !!c.notificationsEnabled && !!c.hasSubscription };
  if (typeof profileReviewInviteRender === "function") profileReviewInviteRender();
}

var profileChatPushBound = false;
/** Пока идёт вкл/выкл пуша — не вызывать refreshState (иначе старый status сбрасывает галочку). */
var profileChatPushApplying = false;
/** Инкремент при новом refresh / старте переключателя — отбрасываем устаревшие ответы fetch. */
var profileChatPushRefreshGen = 0;
function isInstalledPwaProfileMode() {
  try {
    if (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) return true;
    if (window.navigator && window.navigator.standalone === true) return true;
  } catch (ePwaProfileMode) {}
  return false;
}
function initProfileChatPush() {
  var row = document.getElementById("profileChatPushRow");
  var toggle = document.getElementById("profileChatPushToggle");
  var hint = document.getElementById("profileChatPushHint");
  if (!row || !toggle) return;
  var details = document.getElementById("profilePushDetails");
  var member = document.getElementById("profilePushMemberId");
  if (details) details.hidden = true;
  if (member) member.textContent = "";

  if (typeof isTelegramWebApp === "function" && isTelegramWebApp()) {
    row.classList.add("profile-chat-push--hidden");
    row.classList.remove("profile-chat-push--ios-miniapp");
    row.setAttribute("aria-hidden", "true");
    return;
  }

  if (!isInstalledPwaProfileMode()) {
    row.classList.add("profile-chat-push--hidden");
    row.classList.remove("profile-chat-push--ios-miniapp");
    row.setAttribute("aria-hidden", "true");
    return;
  }

  function setHint(t) {
    if (hint) hint.textContent = t;
  }

  var cred = pokerApiHasCredential();
  var canUsePush = pokerChatPushClientSupported();
  var iosNeedsHomeScreen = pokerChatPushIosNeedsStandalonePwa();

  if (!cred) {
    row.classList.add("profile-chat-push--hidden");
    row.classList.remove("profile-chat-push--ios-miniapp");
    row.setAttribute("aria-hidden", "true");
    return;
  }

  if (iosNeedsHomeScreen && !canUsePush) {
    row.classList.remove("profile-chat-push--hidden");
    row.classList.add("profile-chat-push--ios-miniapp");
    row.setAttribute("aria-hidden", "false");
    setHint(
      "На iPhone и iPad внутри Telegram (и в Safari без режима «с экрана Домой») браузер не даёт сохранить веб-пуш — на сервере не будет подписки (в логах: subscriptionEndpointsInRedis: 0). Добавьте «Два туза» на экран «Домой», откройте приложение оттуда и включите уведомления в этом профиле."
    );
    return;
  }

  row.classList.remove("profile-chat-push--ios-miniapp");

  if (!canUsePush) {
    row.classList.add("profile-chat-push--hidden");
    row.setAttribute("aria-hidden", "true");
    return;
  }

  row.classList.remove("profile-chat-push--hidden");
  row.setAttribute("aria-hidden", "false");

  function refreshState() {
    if (profileChatPushApplying) return;
    profileChatPushRefreshGen++;
    var myGen = profileChatPushRefreshGen;
    var base = typeof getApiBase === "function" ? getApiBase() : "";
    if (!base) return;
    fetch(base + "/api/chat-push-subscribe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(pokerApiAuthJsonBody({ action: "status" })),
    })
      .then(function (r) {
        return r.json();
      })
      .then(function (d) {
        if (profileChatPushApplying || myGen !== profileChatPushRefreshGen) return;
        if (!d || !d.ok) {
          setHint("Не удалось загрузить настройки.");
          return;
        }
        if (!d.pushConfigured) {
          setHint("Пуши на сервере не настроены (VAPID).");
          toggle.disabled = true;
          toggle.checked = false;
          return;
        }
        toggle.disabled = false;
        toggle.checked = !!d.notificationsEnabled;
        if (d.memberId) {
          pokerProfileChatPushWriteUiCache(d.memberId, d.notificationsEnabled, d.hasSubscription);
          if (details && member) {
            member.textContent = d.memberId;
            details.hidden = false;
          }
        }
        if (typeof Notification !== "undefined") {
          if (Notification.permission === "denied") {
            setHint("Уведомления заблокированы в настройках браузера.");
          } else if (d.notificationsEnabled && d.hasSubscription) {
            setHint(
              "Уведомления включены — приходят при закрытом приложении."
            );
          } else if (d.notificationsEnabled && !d.hasSubscription) {
            setHint("Разрешите уведомления в браузере — личные сообщения, когда приложение в фоне или закрыто.");
            if (Notification.permission === "granted" && !window.__pokerChatPushAutoSubOnce) {
              window.__pokerChatPushAutoSubOnce = true;
              pokerChatPushSubscribeToBrowser().then(function (subr) {
                if (!subr || !subr.ok) {
                  window.__pokerChatPushAutoSubOnce = false;
                  setHint((subr && subr.error) || "Не удалось подписаться. Выключите уведомления в профиле и включите снова.");
                }
                refreshState();
              });
            }
          } else {
            setHint("Уведомления о личных сообщениях: браузер Android/ПК или PWA с экрана «Домой» (iOS).");
          }
        }
      })
      .catch(function () {
        if (profileChatPushApplying || myGen !== profileChatPushRefreshGen) return;
        setHint("Ошибка сети.");
      });
  }

  if (!profileChatPushBound) {
    profileChatPushBound = true;
    toggle.addEventListener("change", function () {
      var on = toggle.checked;
      if (!on) {
        profileChatPushRefreshGen++;
        profileChatPushApplying = true;
        toggle.disabled = true;
        pokerChatPushUnsubscribeBrowser();
        pokerChatPushSetServerEnabled(false).then(function (r) {
          profileChatPushApplying = false;
          toggle.disabled = false;
          if (!r || !r.ok) toggle.checked = true;
          else pokerProfileChatPushClearUiCache();
          refreshState();
        });
        return;
      }
      profileChatPushRefreshGen++;
      profileChatPushApplying = true;
      toggle.disabled = true;
      /* requestPermission только в цепочке жеста: после await fetch Safari/Telegram часто дают «denied» без диалога. */
      function finishOnFail(msg, rollbackServer) {
        toggle.checked = false;
        if (rollbackServer) pokerChatPushSetServerEnabled(false);
        if (msg) setHint(msg);
        profileChatPushApplying = false;
        toggle.disabled = false;
        refreshState();
      }
      function runEnableAndSubscribe() {
        pokerChatPushSetServerEnabled(true)
          .then(function (r) {
            if (!r || !r.ok) {
              toggle.checked = false;
              profileChatPushApplying = false;
              toggle.disabled = false;
              refreshState();
              return;
            }
            pokerChatPushSubscribeToBrowser().then(function (subr) {
              if (!subr || !subr.ok) {
                toggle.checked = false;
                pokerChatPushSetServerEnabled(false);
                setHint((subr && subr.error) || "Не удалось подписаться.");
              }
              profileChatPushApplying = false;
              toggle.disabled = false;
              refreshState();
            });
          })
          .catch(function () {
            toggle.checked = false;
            profileChatPushApplying = false;
            toggle.disabled = false;
            refreshState();
          });
      }
      if (typeof Notification === "undefined") {
        finishOnFail(null, false);
        return;
      }
      if (Notification.permission === "denied") {
        finishOnFail(
          "Уведомления для этого сайта уже отключены в браузере или в системе. Включите их в настройках и попробуйте снова.",
          false
        );
        return;
      }
      if (Notification.permission === "granted") {
        runEnableAndSubscribe();
        return;
      }
      Notification.requestPermission().then(function (perm) {
        if (perm !== "granted") {
          finishOnFail(
            perm === "denied"
              ? "Разрешение не выдано (во встроенном браузере это бывает без запроса). Откройте приложение с экрана «Домой» или нажмите галочку ещё раз."
              : "Без разрешения пуши недоступны.",
            false
          );
          return;
        }
        runEnableAndSubscribe();
      });
    });
  }
  pokerProfileChatPushApplyCachedToggle(toggle);
  refreshState();
}
(function initPwaServiceWorkerGlobal() {
  var pokerSwUserApprovedReload = false;
  var pokerUpdateNoticeKey = "poker_app_update_notice_pending_v1";
  var pokerPendingUpdateMessage = "";
  function pokerShowUpdatedNotice(message) {
    var notice = document.createElement("div");
    notice.id = "pokerAppUpdatedNotice";
    notice.setAttribute("role", "status");
    notice.setAttribute("aria-live", "polite");
    var title = document.createElement("strong");
    title.textContent = "✓ Приложение обновлено";
    // Confirm installation without replaying release notes from an older build.
    notice.appendChild(title);
    notice.style.cssText = "position:fixed;top:calc(env(safe-area-inset-top,0px) + 8px);left:50%;transform:translate(-50%,-8px);z-index:2147483647;padding:8px 13px;border-radius:14px;background:#171a1ef2;color:#f3d998;border:1px solid #a985485c;box-shadow:0 8px 24px #0007;font:600 12px/1.25 sans-serif;max-width:min(82vw,360px);text-align:left;opacity:0;transition:opacity .18s ease,transform .18s ease;pointer-events:none";
    document.body.appendChild(notice);
    requestAnimationFrame(function () { notice.style.opacity = "1"; notice.style.transform = "translate(-50%,0)"; });
    setTimeout(function () {
      notice.style.opacity = "0";
      notice.style.transform = "translate(-50%,-8px)";
      setTimeout(function () { if (notice.parentNode) notice.parentNode.removeChild(notice); }, 220);
    }, 2800);
  }
  try {
    var pokerSavedUpdateNotice = sessionStorage.getItem(pokerUpdateNoticeKey);
    if (pokerSavedUpdateNotice) {
      sessionStorage.removeItem(pokerUpdateNoticeKey);
      var pokerSavedUpdateMessage = "";
      try { pokerSavedUpdateMessage = JSON.parse(pokerSavedUpdateNotice).message || ""; } catch (eUpdateNoticeParse) {}
      if (document.body) pokerShowUpdatedNotice(pokerSavedUpdateMessage);
      else document.addEventListener("DOMContentLoaded", function () { pokerShowUpdatedNotice(pokerSavedUpdateMessage); }, { once: true });
    }
  } catch (eUpdateNotice) {}
  function pokerPlaceUpdateButton() {
    var button = document.getElementById("pokerAppUpdateButton");
    if (!button) return;
    var dialogs = document.querySelectorAll("dialog[open]");
    var parent = dialogs.length ? dialogs[dialogs.length - 1] : document.body;
    if (parent && button.parentNode !== parent) parent.appendChild(button);
  }
  var pokerUpdateDialogObserver = new MutationObserver(pokerPlaceUpdateButton);
  if (document.body) pokerUpdateDialogObserver.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ["open"] });
  function pokerShowUpdateAvailable(message) {
    if (typeof message === "string" && message.trim()) pokerPendingUpdateMessage = message.trim().slice(0, 180);
    if (document.getElementById("pokerAppUpdateButton")) { pokerPlaceUpdateButton(); return; }
    var button = document.createElement("button");
    button.id = "pokerAppUpdateButton";
    button.type = "button";
    button.textContent = "↻ Обновить";
    button.setAttribute("aria-label", "Доступно обновление приложения. Обновить");
    button.title = "Доступно обновление приложения";
    // Telegram's top inset includes its native Close row, above the WebView controls.
    button.style.cssText = "position:fixed;top:calc(var(--app-top-from-tg, env(safe-area-inset-top,0px)) + 8px);left:calc(env(safe-area-inset-left,0px) + 12px);transform:none;z-index:2147483647;box-sizing:border-box;width:auto!important;min-width:0!important;height:30px!important;min-height:30px!important;max-height:30px!important;padding:5px 10px!important;border-radius:12px;background:#f5cb67;color:#17120b;border:1px solid #ac853b;font:600 11px/18px sans-serif!important;white-space:nowrap!important;max-width:90vw";
    button.addEventListener("click", function () {
      button.disabled = true;
      button.textContent = "Обновляем…";
      try { sessionStorage.setItem(pokerUpdateNoticeKey, JSON.stringify({ message: pokerPendingUpdateMessage })); } catch (eUpdateMark) {}
      var clearStatic = "caches" in window ? caches.keys().then(function (names) {
        return Promise.all(names.filter(function (name) { return name.indexOf("poker-static-") === 0; }).map(function (name) { return caches.delete(name); }));
      }).catch(function () {}) : Promise.resolve();
      clearStatic.then(function () {
      if (!("serviceWorker" in navigator)) { window.location.reload(); return; }
      navigator.serviceWorker.getRegistration().then(function (reg) {
        if (reg && reg.waiting) {
          pokerSwUserApprovedReload = true;
          reg.waiting.postMessage({ pokerApplyUpdate: true });
        } else window.location.reload();
      }).catch(function () { window.location.reload(); });
      });
    });
    document.body.appendChild(button);
    pokerPlaceUpdateButton();
  }
  var releaseId = document.documentElement.getAttribute("data-release-id");
  var releaseCheckPending = false;
  var lastReleaseCheck = 0;
  function checkPublishedRelease() {
    if (!releaseId || document.hidden || releaseCheckPending || Date.now() - lastReleaseCheck < 5 * 60 * 1000) return;
    releaseCheckPending = true;
    lastReleaseCheck = Date.now();
    var controller = new AbortController();
    var timeout = setTimeout(function () { controller.abort(); }, 10000);
    fetch(new URL("./app-release.json", document.baseURI).href, { cache: "no-store", signal: controller.signal })
      .then(function (response) { return response.ok ? response.json() : null; })
      .then(function (data) {
        if (data && typeof data.releaseId === "string" && data.releaseId && data.releaseId !== releaseId) {
          pokerShowUpdateAvailable(data.whatsNew);
          if ("serviceWorker" in navigator) navigator.serviceWorker.getRegistration().then(function (reg) { if (reg) return reg.update(); }).catch(function () {});
        }
      }).catch(function () {}).finally(function () { clearTimeout(timeout); releaseCheckPending = false; });
  }
  setInterval(checkPublishedRelease, 5 * 60 * 1000);
  window.addEventListener("focus", checkPublishedRelease);
  window.addEventListener("online", checkPublishedRelease);
  document.addEventListener("visibilitychange", checkPublishedRelease);
  setTimeout(checkPublishedRelease, 5000);
  if (!("serviceWorker" in navigator)) return;
  try {
    navigator.serviceWorker.addEventListener("message", function (ev) {
      var d = ev.data;
      if (!d) return;
      if (d.pokerAppReloadRequired || d.pokerAppUpdateAvailable) {
        pokerShowUpdateAvailable();
        return;
      }
      if (d.pokerChatPushSound) {
        if (typeof pokerPlayChatMessageNotificationSound === "function") {
          try {
            pokerPlayChatMessageNotificationSound();
          } catch (ePlayHelper) {}
        } else {
          var url = d.url || "";
          if (url) {
            try {
              var a = new Audio(url);
              a.volume = typeof d.volume === "number" ? d.volume : 0.88;
              var p = a.play();
              if (p && typeof p.catch === "function") p.catch(function () {});
            } catch (ePlay) {}
          }
        }
      }
      if (d.pokerChatPushEvent && typeof window.__pokerHandleIncomingChatPush === "function") {
        try {
          window.__pokerHandleIncomingChatPush(d);
        } catch (ePushUi) {}
      }
      if (d.pokerChatOpenUrl) {
        // A notification can wake the app before the home router is initialized.
        window.__pokerPendingPushOpenUrl = d.pokerChatOpenUrl;
        if (typeof window.__pokerOpenChatFromPushUrl === "function") {
          try {
            pokerPushOpenDebug("sw-message", d.pokerChatOpenUrl);
            window.__pokerOpenChatFromPushUrl(d.pokerChatOpenUrl);
            window.__pokerPendingPushOpenUrl = "";
          } catch (ePushOpen) {}
        }
      }
      if (d.pokerChatPushRepair) {
        try {
          pokerChatPushForceRepair(d.reason || "service_worker_message");
        } catch (ePushRepair) {}
      }
    });
  } catch (eMsg) {}
  try {
    navigator.serviceWorker.addEventListener("controllerchange", function () {
      if (pokerSwUserApprovedReload) { window.location.reload(); return; }
      setTimeout(function () {
        try {
          pokerChatPushSyncIfNeeded();
          pokerMaybeAutoEnrollChatPushInner();
        } catch (eCtlSync) {}
      }, 600);
    });
  } catch (eCtl) {}
  /** Разблокировка звука после первого жеста (iOS PWA / Safari) — иначе play() из push может быть тихим. */
  function pokerUnlockNotifyAudioFromGesture() {
    try {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      var ctx = new Ctx();
      ctx.resume().then(function () {
        try {
          ctx.close();
        } catch (eC) {}
      });
    } catch (eA) {}
    try {
      document.removeEventListener("pointerdown", pokerUnlockNotifyAudioFromGesture, true);
    } catch (eR) {}
  }
  try {
    // Creating an AudioContext can block the first tap on Android.
    var iosAudio = /iPhone|iPad|iPod/i.test(navigator.userAgent || "") ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    if (iosAudio && pokerIsPwaDisplayStandalone()) {
      document.addEventListener("pointerdown", pokerUnlockNotifyAudioFromGesture, { capture: true, passive: true, once: true });
    }
  } catch (eP) {}
  var swUrl = "./sw.js";
  try {
    var swBuild = document && document.documentElement ? String(document.documentElement.getAttribute("data-app-version") || document.documentElement.getAttribute("data-build") || "").trim() : "";
    if (swBuild) swUrl += "?v=" + encodeURIComponent(swBuild);
  } catch (eSwUrl) {}
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "visible") pokerChatPushSyncIfNeeded();
  });
  window.addEventListener("online", pokerChatPushSyncIfNeeded);
  navigator.serviceWorker.register(swUrl, { updateViaCache: "none" }).then(function (reg) {
    // Keep service worker messages and updates immediate, defer subscription maintenance.
    if (typeof window.requestIdleCallback === "function") {
      window.requestIdleCallback(function () { pokerChatPushSyncIfNeeded(); }, { timeout: 3500 });
    } else setTimeout(pokerChatPushSyncIfNeeded, 1500);
    try {
      if (reg && reg.waiting) {
        pokerShowUpdateAvailable();
        setTimeout(function () {
          try {
            pokerChatPushSyncIfNeeded();
          } catch (eWaitSync) {}
        }, 800);
      }
    } catch (eWait) {}
    if (reg) reg.addEventListener("updatefound", function () {
      var installing = reg.installing;
      if (installing) installing.addEventListener("statechange", function () {
        if (installing.state === "installed" && reg.waiting && navigator.serviceWorker.controller) pokerShowUpdateAvailable();
      });
    });
    return reg;
  }).catch(function () {});
})();
