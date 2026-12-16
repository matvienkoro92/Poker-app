// Single player for sign-in and the introductory tour. No audio on regular visits.
(() => {
  const src = document.currentScript.dataset.track;
  const entry = document.getElementById("pwaAuthScreen");
  if (!src || !entry) return;
  const key = "two-aces:entry-music-muted";
  const telegram = window.Telegram?.WebApp;
  let telegramActive = telegram?.isActive !== false;
  let pageActive = true;
  const foreground = () => telegramActive && pageActive && !document.hidden;
  let muted = false, context, track;
  try { muted = localStorage.getItem(key) === "1"; } catch {}
  const button = document.createElement("button");
  button.type = "button";
  button.id = "entryMusic";
  button.innerHTML = '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 4 5 9H2v6h3l6 5Z"/><path class="waves" d="M15 9q3 3 0 6M18 5q7 7 0 14"/><path class="cross" d="m16 9 6 6m0-6-6 6"/></svg>';
  function refresh() {
    // The preference stays on while the browser waits for a user gesture.
    const on = !muted;
    button.setAttribute("aria-pressed", String(!!on));
    button.setAttribute("aria-label", on ? "Выключить музыку" : "Включить музыку");
  }
  function play() {
    if (muted || !button.isConnected || !foreground()) return;
    if (!track) {
      track = new Audio(src);
      track.loop = true;
      track.volume = 0.2;
      try {
        const AudioEngine = window.AudioContext || window.webkitAudioContext;
        context = new AudioEngine();
        const gain = context.createGain();
        gain.gain.value = 0.2;
        gain.connect(context.destination);
        context.createMediaElementSource(track).connect(gain);
        track.volume = 1;
        context.onstatechange = refresh;
      } catch { context = null; }
      track.onplaying = track.onpause = refresh;
      track.onerror = () => { button.hidden = true; };
    }
    if (context?.state === "suspended" || context?.state === "interrupted") context.resume().catch(refresh);
    if (track.paused && !track.error) track.play().then(refresh, refresh);
    refresh();
  }
  let pauseTimer;
  function sync() {
    if (!foreground()) {
      track?.pause();
      refresh();
      return;
    }
    const nav = document.querySelector('dialog.club-welcome[open] .cw-nav');
    const guide = document.querySelector(".cw-guide");
    const login = !entry.hidden && !entry.classList.contains("pwa-auth-screen--hidden") &&
      entry.getAttribute("aria-hidden") !== "true" && entry.querySelector("#pwaAuthEnterGuestBtn, .club-login-choice");
    const host = nav && window.clubTour?.isActive() ? nav : guide || (login && entry);
    if (!host) {
      button.remove();
      // The first guest tip mounts 1.2 seconds after the login screen closes.
      if (track && !track.paused && !pauseTimer) pauseTimer = setTimeout(() => {
        pauseTimer = null;
        if (!button.isConnected) track.pause();
      }, 1800);
      return;
    }
    clearTimeout(pauseTimer);
    pauseTimer = null;
    if (button.parentElement !== host) host.append(button);
    refresh();
    play();
  }
  button.onclick = () => {
    muted = !muted;
    try { localStorage.setItem(key, muted ? "1" : "0"); } catch {}
    if (muted) track?.pause();
    else play();
    refresh();
  };
  function unlock(event) {
    if (muted || button.contains(event.target) || event.repeat) return;
    if (!track || track.paused || (context && context.state !== "running")) play();
  }
  for (const type of ["pointerdown","touchend","keydown","click"]) {
    document.addEventListener(type,unlock,{capture:true,passive:true});
  }
  document.addEventListener("visibilitychange",sync);
  // Telegram may minimize the WebView without hiding the browser document.
  telegram?.onEvent?.("deactivated", () => { telegramActive = false; sync(); });
  telegram?.onEvent?.("activated", () => { telegramActive = true; sync(); });
  window.addEventListener("pagehide", () => { pageActive = false; sync(); });
  window.addEventListener("pageshow", () => { pageActive = true; sync(); });
  window.addEventListener("club-tour-ended",sync);
  const observer = new MutationObserver(sync);
  observer.observe(document.body,{childList:true});
  observer.observe(entry,{childList:true,subtree:true,attributes:true,attributeFilter:["class","hidden","aria-hidden"]});
  const dialogs = new MutationObserver(() => {
    const dialog = document.querySelector("dialog.club-welcome[open]");
    if (dialog) observer.observe(dialog,{childList:true});
  });
  dialogs.observe(document.body,{childList:true});
  sync();
})();
