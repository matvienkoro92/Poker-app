// PWA auth entry buttons and overlay entry-screen mounting.

function initPwaAuthEntryScreenRuntime(deps) {
  deps = deps || {};
  var pwaAuthT = typeof deps.pwaAuthT === "function" ? deps.pwaAuthT : function () { return ""; };

  function getPwaAuthLoginMountEl() {
    return typeof deps.getPwaAuthLoginMountEl === "function"
      ? deps.getPwaAuthLoginMountEl()
      : document.getElementById("pwaAuthLoginMount");
  }

  function mountPwaEmailLogin(mount, initialMode) {
    if (typeof deps.mountPwaEmailLogin === "function") return deps.mountPwaEmailLogin(mount, initialMode);
    return undefined;
  }

  function mountPwaUsernameCodeLogin(mount, initialMode) {
    if (typeof deps.mountPwaUsernameCodeLogin === "function") return deps.mountPwaUsernameCodeLogin(mount, initialMode);
    return undefined;
  }

  function ensurePwaVerificationForm(mount) {
    return typeof deps.ensurePwaVerificationForm === "function" ? deps.ensurePwaVerificationForm(mount) : mount;
  }

  function mountAuthEnterButtons(mount, opts) {
    opts = opts || {};
    var standaloneMode = !!opts.standaloneMode;
    var includeGuest = !!opts.includeGuest && !window.Telegram?.WebApp?.initData;
    var mountedAttr = opts.mountedAttr || "data-pwa-enter-mounted";
    var emailBtnId = opts.emailBtnId || "authEnterEmailBtn";
    var telegramBtnId = opts.telegramBtnId || "authEnterTelegramBtn";
    var guestBtnId = opts.guestBtnId || "authEnterGuestBtn";
    var guestBlock = includeGuest
      ? '<div class="pwa-auth-screen__guest-block">' +
        '<button type="button" class="pwa-auth-screen__enter-btn pwa-auth-screen__enter-btn--secondary" id="' + guestBtnId + '">' + pwaAuthT("enterGuest") + " →</button>" +
        '<p class="pwa-auth-screen__guest-note">' + pwaAuthT("guestNote") + "</p>" +
        "</div>"
      : "";
    var wrapperClass = standaloneMode ? "pwa-auth-screen__enter-actions" : "auth-banner__verify-actions pwa-auth-screen__enter-actions";
    if (!mount) return false;
    if (mount.getAttribute(mountedAttr) === "1" && mount.querySelector("#" + telegramBtnId)) return true;
    mount.setAttribute(mountedAttr, "1");
    mount.innerHTML =
      '<div class="' + wrapperClass + '">' +
        (includeGuest ? '<h2 class="pwa-auth-screen__welcome">' + pwaAuthT("entryWelcome") + '</h2><p class="entry-subtitle">' + pwaAuthT("entrySubtitle") + "</p>" : "") +
        '<button type="button" class="pwa-auth-screen__enter-btn" id="' + telegramBtnId + '">' + (includeGuest ? '<svg aria-hidden="true" viewBox="0 0 24 24"><path fill="currentColor" d="M22 3 2 11q-2 1 0 1.7l5 1.6 11-7-8.5 8 7.4 5.4q1.6 1.1 2-1L23 4q.3-1.6-1-1Z"/></svg>' : '') + pwaAuthT("enterTelegram") + "</button>" +
        '<button type="button" class="pwa-auth-screen__enter-btn" id="' + emailBtnId + '">' + (includeGuest ? '<svg aria-hidden="true" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.8"><rect x="1" y="5" width="22" height="14" rx="2"/><path d="m2 6 10 7 10-7"/></g></svg>' : '') + pwaAuthT(includeGuest?"existingAccount":"enterEmail") + "</button>" +
        guestBlock +
      "</div>";
    var emailBtn = mount.querySelector("#" + emailBtnId);
    var btn = mount.querySelector("#" + telegramBtnId);
    var guestBtn = includeGuest ? mount.querySelector("#" + guestBtnId) : null;
    if (includeGuest) {
      const mail=document.createElement("button");
      mail.type="button";mail.id="clubEmailJoin";mail.className="pwa-auth-screen__enter-btn";
      mail.textContent=pwaAuthT("enterEmail");
      mail.onclick=()=>{
        deps.pokerSavePwaGuestMode?.(false);
        mount.removeAttribute(mountedAttr);mount.replaceChildren();
        mountPwaEmailLogin(mount,"register");
      };
      btn.after(mail);
    }
    if (!emailBtn || !btn || (includeGuest && !guestBtn)) return true;
    emailBtn.addEventListener("click", function () {
      if (typeof deps.pokerSavePwaGuestMode === "function") deps.pokerSavePwaGuestMode(false);
      try {
        mount.removeAttribute(mountedAttr);
      } catch (e0) {}
      mount.innerHTML = "";
      if (!includeGuest) return mountPwaEmailLogin(mount);
      const choices = document.createElement("div");
      choices.className = "pwa-auth-screen__enter-actions club-login-choice";
      const heading = document.createElement("h2");
      heading.className = "pwa-auth-screen__welcome";
      heading.textContent = pwaAuthT("loginWelcome");
      const description = document.createElement("p");
      description.textContent = pwaAuthT("loginChoice");
      choices.append(heading, description);
      function choice(label, source, open) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = label;
        const icon = source?.querySelector("svg");
        if (icon) button.append(icon.cloneNode(true));
        button.append((source ? "" : "← ") + pwaAuthT(label));
        button.onclick = () => {
          choices.remove();
          open();
        };
        choices.append(button);
      }
      choice("loginTelegram", btn, () => mountPwaUsernameCodeLogin(ensurePwaVerificationForm(mount) || mount, "login"));
      choice("loginEmail", emailBtn, () => mountPwaEmailLogin(mount, "login"));
      choice("entryBack", null, () => mountAuthEnterButtons(mount, opts));
      mount.append(choices);
    });
    btn.addEventListener("click", function () {
      if (typeof deps.pokerSavePwaGuestMode === "function") deps.pokerSavePwaGuestMode(false);
      try {
        mount.removeAttribute(mountedAttr);
      } catch (e) {}
      mount.innerHTML = "";
      var actionsMount = ensurePwaVerificationForm(mount) || mount;
      mountPwaUsernameCodeLogin(actionsMount, includeGuest ? "register" : "login");
    });
    if (guestBtn) {
      guestBtn.addEventListener("click", function () {
        window.clubTour?.entry("guest");
        if (typeof deps.pokerSavePwaGuestMode === "function") deps.pokerSavePwaGuestMode(true);
        try {
          window.__pokerTelegramAuth = { status: "guest", user: null, error: null };
        } catch (eAuth) {}
        if (typeof deps.updateHeaderGreeting === "function") deps.updateHeaderGreeting();
        if (typeof deps.updateProfileExitBtnVisibility === "function") deps.updateProfileExitBtnVisibility();
        try {
          if (typeof window.__pokerResetHeaderPoker21GuestStatus === "function") window.__pokerResetHeaderPoker21GuestStatus();
        } catch (eGuestFish) {}
        if (typeof deps.hidePwaAuthScreen === "function") deps.hidePwaAuthScreen();
        if (typeof deps.hideIdentifyingMini === "function") deps.hideIdentifyingMini();
        try {
          var banner = typeof deps.getBanner === "function" ? deps.getBanner() : null;
          if (banner) {
            banner.classList.add("auth-banner--hidden");
            banner.classList.remove("auth-banner--verifying");
          }
        } catch (eB) {}
        try {
          mount.removeAttribute(mountedAttr);
          mount.innerHTML = "";
        } catch (eM) {}
        window.dispatchEvent(new Event("poker-guest-entered"));
        requestAnimationFrame(()=>window.clubTour?.guest?.());
      });
    }
    return true;
  }

  function mountPwaStandaloneEnterButton() {
    var m = getPwaAuthLoginMountEl();
    if (!m) return false;
    return mountAuthEnterButtons(m, {
      standaloneMode: true,
      includeGuest: true,
      mountedAttr: "data-pwa-enter-mounted",
      emailBtnId: "pwaAuthEnterEmailBtn",
      telegramBtnId: "pwaAuthEnterTelegramBtn",
      guestBtnId: "pwaAuthEnterGuestBtn"
    });
  }

  function mountMiniAppAuthEnterButtons() {
    var mount = document.getElementById("authBannerLoginMount");
    if (!mount) return false;
    return mountAuthEnterButtons(mount, {
      standaloneMode: false,
      includeGuest: false,
      mountedAttr: "data-miniapp-auth-enter-mounted",
      emailBtnId: "miniAppAuthEnterEmailBtn",
      telegramBtnId: "miniAppAuthEnterTelegramBtn"
    });
  }

  function remountPwaStandaloneEnterScreen() {
    var m = getPwaAuthLoginMountEl();
    if (!m) return;
    m.innerHTML = "";
    try {
      m.removeAttribute("data-pwa-enter-mounted");
    } catch (eRm) {}
    mountPwaStandaloneEnterButton();
  }

  function ensureOverlayAuthEntryMounted() {
    var mount = getPwaAuthLoginMountEl();
    if (!mount) return false;
    if (mount.querySelector(".pwa-auth-screen__enter-actions, .auth-banner__email-login, .auth-banner__code-login")) {
      return true;
    }
    try {
      mount.innerHTML = "";
      mount.removeAttribute("data-pwa-enter-mounted");
      mount.removeAttribute("data-pwa-widget-mounted");
    } catch (eEnsureMount) {}
    return !!mountPwaStandaloneEnterButton();
  }

  function remountCurrentAuthEnterScreen() {
    var useOverlay = false;
    try {
      useOverlay =
        (typeof deps.shouldUseOverlayAuthScreen === "function" && deps.shouldUseOverlayAuthScreen()) ||
        (typeof deps.isOverlayAuthScreenActive === "function" && deps.isOverlayAuthScreenActive());
    } catch (eOverlay) {}
    if (useOverlay) {
      remountPwaStandaloneEnterScreen();
      return;
    }
    var mount = document.getElementById("authBannerLoginMount");
    if (!mount) return;
    mount.innerHTML = "";
    try {
      mount.removeAttribute("data-miniapp-auth-enter-mounted");
      mount.removeAttribute("data-pwa-widget-mounted");
    } catch (eMiniRm) {}
    mountMiniAppAuthEnterButtons();
  }

  function showPwaStandaloneEntryScreen() {
    if (typeof deps.shouldUseOverlayAuthScreen === "function" && !deps.shouldUseOverlayAuthScreen()) return;
    try {
      if (typeof deps.showPwaAuthScreen === "function") deps.showPwaAuthScreen();
    } catch (eShowPwa) {}
    try {
      if (typeof deps.setPwaAuthIdentifyingPhase === "function") deps.setPwaAuthIdentifyingPhase(false);
    } catch (eIdOff) {}
    try {
      if (typeof deps.hideIdentifyingMini === "function") deps.hideIdentifyingMini();
    } catch (eMini) {}
    try {
      if (typeof deps.resetBannerForPwaLogin === "function") deps.resetBannerForPwaLogin();
    } catch (eBanner) {}
    try {
      remountPwaStandaloneEnterScreen();
    } catch (eRemount) {}
  }

  // Recover an empty standalone screen after session restoration or guest exit.
  // Wait for synchronous form switches to finish and never replace an active form.
  if (typeof MutationObserver === "function" && deps.shouldUseOverlayAuthScreen?.()) {
    const screen = document.getElementById("pwaAuthScreen");
    const mount = getPwaAuthLoginMountEl();
    if (screen && mount) {
      function recoverEmptyEntry() {
        if (screen.getAttribute("aria-hidden") !== "false" ||
            screen.classList.contains("pwa-auth-screen--hidden") ||
            screen.classList.contains("pwa-auth-screen--identifying") ||
            screen.getAttribute("aria-busy") === "true" || mount.childElementCount) return;
        remountPwaStandaloneEnterScreen();
      }
      const observer = new MutationObserver(recoverEmptyEntry);
      observer.observe(screen, { attributeFilter: ["class", "aria-hidden", "aria-busy"] });
      observer.observe(mount, { childList: true });
      queueMicrotask(recoverEmptyEntry);
    }
  }

  return {
    mountPwaStandaloneEnterButton: mountPwaStandaloneEnterButton,
    mountMiniAppAuthEnterButtons: mountMiniAppAuthEnterButtons,
    remountPwaStandaloneEnterScreen: remountPwaStandaloneEnterScreen,
    ensureOverlayAuthEntryMounted: ensureOverlayAuthEntryMounted,
    remountCurrentAuthEnterScreen: remountCurrentAuthEnterScreen,
    showPwaStandaloneEntryScreen: showPwaStandaloneEntryScreen,
  };
}
