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
