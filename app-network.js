// Needed by the first Play render before analytics has loaded.
function getApiBase() {
  const app = document.getElementById("app");
  const dataBase = app && app.getAttribute("data-api-base");
  if (dataBase && dataBase.trim()) return dataBase.trim().replace(/\/$/, "");
  if (typeof window !== "undefined" && window.location && window.location.origin) return window.location.origin;
  return "";
}

/** Единый текст при проблемах с сетью (показываем пользователю) */
var POKER_NET_ERR =
  "Нет связи с сервером. Проверьте интернет и попробуйте снова или перезайдите в приложение.";

/** Таймаут одного HTTP-запроса (мс): обрывает зависшие соединения без смены Wi-Fi/LTE. */
var POKER_FETCH_TIMEOUT_MS = 20000;

/**
 * fetch с таймаутом (AbortController). Не дублирует signal из init - перезапись signal.
 */
function pokerFetchWithTimeout(url, init, timeoutMs) {
  var ms = timeoutMs != null && timeoutMs > 0 ? timeoutMs : POKER_FETCH_TIMEOUT_MS;
  var ac = typeof AbortController !== "undefined" ? new AbortController() : null;
  var timer = null;
  var baseInit = init || {};
  var merged = {};
  var k;
  for (k in baseInit) {
    if (Object.prototype.hasOwnProperty.call(baseInit, k)) merged[k] = baseInit[k];
  }
  if (ac) merged.signal = ac.signal;
  return new Promise(function (resolve, reject) {
    timer = setTimeout(function () {
      try {
        if (ac) ac.abort();
      } catch (eAb) {}
      var err = new Error("fetch timeout");
      err.name = "AbortError";
      reject(err);
    }, ms);
    try {
      fetch(url, merged).then(resolve, reject);
    } catch (eFetch) {
      reject(eFetch);
    }
  }).then(function (res) {
    try {
      clearTimeout(timer);
    } catch (eCl) {}
    return res;
  }, function (err) {
    try {
      clearTimeout(timer);
    } catch (eCl2) {}
    return Promise.reject(err);
  });
}

/**
 * Повтор при сетевой ошибке / таймауте / abort (1 попытка + повторы).
 * Успешный HTTP-ответ не разбирается - возвращается как у fetch.
 */
function pokerFetchRetry(url, init, opts) {
  opts = opts || {};
  var timeoutMs = opts.timeoutMs != null && opts.timeoutMs > 0 ? opts.timeoutMs : POKER_FETCH_TIMEOUT_MS;
  var maxAttempts = opts.maxAttempts != null && opts.maxAttempts > 0 ? opts.maxAttempts : 3;
  var retryDelayMs = opts.retryDelayMs != null && opts.retryDelayMs >= 0 ? opts.retryDelayMs : 650;
  function sleep(d) {
    return new Promise(function (resolve) {
      setTimeout(resolve, d);
    });
  }
  function run(attemptIndex) {
    return Promise.resolve().then(function () {
      return pokerFetchWithTimeout(url, init, timeoutMs);
    }).catch(function (err) {
      if (attemptIndex + 1 < maxAttempts) {
        return sleep(retryDelayMs * (attemptIndex + 1)).then(function () {
          return run(attemptIndex + 1);
        });
      }
      return Promise.reject(err);
    });
  }
  return run(0);
}

// Install before home prefetch. Public requests and Mini App initData stay independent.
const pokerPwaGate = (function () {
  if (typeof window === "undefined" || !window.fetch || !window.addEventListener) return null;
  const send = window.fetch.bind(window);
  let verified = "", validUntil = 0, pending, rejected = "";
  let recovery;
  function offerLogin(reason) {
    if (recovery?.open) {
      if (reason !== "expired") return;
      recovery.close();
    }
    const expired = reason === "expired";
    const dialog = recovery = document.createElement("dialog");
    dialog.className = "pwa-session-help";
    dialog.setAttribute("aria-labelledby","sessionHelpHeading");
    dialog.innerHTML = '<h2 id="sessionHelpHeading"></h2><p></p>' +
      '<button type="button">Войти заново</button><button type="button">Выйти</button>';
    dialog.querySelector("h2").textContent = expired ? "Сессия завершена" : "Не удалось подтвердить вход";
    dialog.querySelector("p").textContent = reason === "network" ?
      "Проверь соединение и повтори проверку. Вход сохранён." :
      "На устройстве сохранился ник, но данные аккаунта недоступны. Войди заново или выйди в гостевой режим.";
    function leave(guest) {
      dialog.close();
      document.querySelectorAll("dialog[open]").forEach(d => d.close());
      pokerClearPwaAuthSessions();
      pokerSavePwaGuestMode(guest);
      window.__pokerTelegramAuth = {status:guest ? "guest" : "no_telegram",user:null,error:null};
      if (guest) window.location.reload();
      else if (window.__pokerClearSessionsAndReloadForLogin) window.__pokerClearSessionsAndReloadForLogin();
      else if (window.__pokerShowLoggedOutState) window.__pokerShowLoggedOutState();
      else window.location.reload();
    }
    const buttons = dialog.querySelectorAll("button");
    buttons[0].onclick = () => leave(false);
    buttons[1].onclick = () => leave(true);
    if (!expired) {
      const retry = document.createElement("button");
      retry.textContent = "Повторить";
      retry.onclick = () => window.location.reload();
      dialog.querySelector("p").after(retry);
    }
    dialog.oncancel = event => { if (expired || reason === "network") event.preventDefault(); };
    dialog.onclose = () => dialog.remove();
    document.body.append(dialog);
    dialog.showModal();
  }
  function current() {
    const auth = pokerApiAuthJsonBody({});
    return auth.initData ? "" : auth.pwaSession || auth.pwaVkSession || "";
  }
  async function validate(token, key, force) {
    try {
      const response = await pokerFetchWithTimeout(getApiBase()+"/api/auth-pwa-refresh", {
        method:"POST", cache:"no-store", headers:{"Content-Type":"application/json"},
        body:JSON.stringify({[key]:token})
      }, 10000);
      const result = await response.json();
      if (current() !== token) return false;
      const vk = key === "pwaVkSession";
      const record = vk ? pokerReadPwaVkSessionRecord() : pokerReadPwaTgSessionRecord();
      if (record && record.token !== token) {
        offerLogin("account");
        return false;
      }
      if (response.status === 401 && ["session_invalid","session_revoked"].includes(result.code)) {
        rejected = token;
        verified = "";
        pokerClearPwaAuthSessions();
        window.__pokerTelegramAuth = {status:"no_telegram",user:null,error:null};
        offerLogin("expired");
        return false;
      }
      if (!response.ok || !result.ok) throw Error("Session check unavailable");
      if (result.token && record?.user) {
        if (vk) pokerSavePwaVkSession(result.token,record.user);
        else pokerSavePwaTgSession(result.token,record.user,record);
      }
      verified = current();
      validUntil = Date.now()+3600000;
      if (force) offerLogin("account");
      return verified;
    } catch (_) {
      if (current() === token) offerLogin("network");
      return false;
    }
  }
  function check(force = false) {
    const auth = pokerApiAuthJsonBody({});
    const key = auth.pwaSession ? "pwaSession" : "pwaVkSession";
    const token = auth[key];
    if (!token || auth.initData || recovery?.open) return Promise.resolve(false);
    if (pending?.token === token) return pending.promise;
    if (!force && verified === token && Date.now() < validUntil) return Promise.resolve(token);
    const job = {token};
    pending = job;
    job.promise = validate(token,key,force).finally(() => { if (pending === job) pending = null; });
    return job.promise;
  }
  function credential(input, init) {
    const raw = input?.url || String(input);
    if (!raw.includes("/api/")) return "";
    const url = new URL(raw,location.href);
    if (url.origin !== new URL(getApiBase(),location.href).origin ||
        url.pathname.endsWith("/auth-pwa-refresh")) return "";
    const query = url.searchParams;
    let body = init?.body;
    if (typeof body === "string" && /pwa_?(vk_?)?session/i.test(body)) {
      try { body = JSON.parse(body); } catch (_) { body = new URLSearchParams(body); }
    }
    for (const name of ["pwaSession","pwaVkSession","pwa_session","pwa_vk_session"]) {
      const token = body?.[name] || body?.get?.(name) || query.get(name);
      if (token) return token;
    }
    return "";
  }
  window.fetch = async function(input, init) {
    const token = credential(input,init);
    if (!token) return send(input,init);
    const active = token !== rejected && token === current() && await check();
    if (!active || current() !== active)
      throw new DOMException("Вход не подтверждён","AbortError");
    const response = await send(input,init);
    if (response.status === 401 && current() === active && !recovery?.open) await check(true);
    return response;
  };
  function resume() {
    if (!document.hidden && !recovery?.open && typeof pokerApiAuthJsonBody === "function") check();
  }
  window.addEventListener("pageshow",resume);
  window.addEventListener("online",resume);
  document.addEventListener("visibilitychange",resume);
  window.setInterval(resume,3600000);
  return {check, current, ready: token => !!token && token === verified && Date.now() < validUntil && !recovery?.open};
})();
