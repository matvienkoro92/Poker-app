// PWA email login/register form.
(function initPwaAuthEmailLoginModule() {
  function pokerMountPwaEmailLogin(mount, initialMode, deps) {
    deps = deps || {};
    if (!mount) return;
    if (mount.querySelector(".auth-banner__email-login")) return;
    var wrap = document.createElement("div");
    wrap.className = "auth-banner__email-login auth-banner__code-login";
    mount.appendChild(wrap);
    var base = getTelegramAuthApiBase();
    var EMAIL_LAST_KEY = "poker_auth_last_email";
    function readLastEmail() {
      try {
        var raw = typeof localStorage !== "undefined" ? localStorage.getItem(EMAIL_LAST_KEY) : "";
        raw = String(raw || "").trim().toLowerCase();
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw) ? raw : "";
      } catch (eLastEmail) {
        return "";
      }
    }
    function saveLastEmail(email) {
      try {
        if (typeof localStorage === "undefined") return;
        var v = String(email || "").trim().toLowerCase();
        if (v) localStorage.setItem(EMAIL_LAST_KEY, v);
      } catch (eSaveEmail) {}
    }
    function getEmailDtIdHint() {
      try {
        var v = (typeof localStorage !== "undefined" && localStorage.getItem("poker_dt_id")) || "";
        v = String(v || "").trim().toUpperCase();
        return /^ID\d{6}$/.test(v) ? v : "";
      } catch (eDtHint) {
        return "";
      }
    }

    function completeEmailPasswordAuth(data, email) {
      if (!(data && data.ok && data.user && data.pwaSession)) return false;
      saveLastEmail(email);
      if (step !== "login") pokerPersistPasswordPreference("", false);
      var u = normalizeVerifiedUser(data.user, null);
      try {
        if (data.dtId) {
          sessionStorage.setItem("poker_dt_id", data.dtId);
          if (typeof localStorage !== "undefined") localStorage.setItem("poker_dt_id", data.dtId);
        }
      } catch (eDtSave) {}
      if (
        !pokerSavePwaTgSession(
          data.pwaSession,
          data.user,
          {
            gazettePlannerAccess: data.gazettePlannerAccess === true,
            adminAccess: data.adminAccess === true,
            adminReportAccess: data.adminReportAccess === true,
            authMethod: "email",
          }
        )
      ) {
        pwaSessionPersistenceWarning();
      }
      pokerSavePwaGuestMode(false);
      window.__pokerTelegramAuth = { status: "verified", user: u, error: null };
      if (data.gazettePlannerAccess === true) window.__pokerTelegramAuth.gazettePlannerAccess = true;
      if (data.adminAccess === true) window.__pokerTelegramAuth.adminAccess = true;
      if (data.adminReportAccess === true) window.__pokerTelegramAuth.adminReportAccess = true;
      pokerMaybeRememberMemberIdFromUser(u);
      pokerSetAuthMethod("email");
      try {
        hint("", false);
      } catch (eClearHint) {}
      try {
        (deps.updateHeaderGreeting || function () {})();
      } catch (eUpdateGreeting) {}
      try {
        (deps.showAuthorized || function () {})(u);
      } catch (eShowAuthorized) {}
      try {
        if (typeof pokerForceClosePwaAuthScreenAfterSuccess === "function") pokerForceClosePwaAuthScreenAfterSuccess();
      } catch (eForceCloseAuth) {}
      try {
        (deps.loadHeaderAvatar || function () {})();
      } catch (eLoadAvatar) {}
      try {
        window.dispatchEvent(new CustomEvent("poker-telegram-auth", { detail: { verified: true, user: u, newAccount: data.newAccount === true, pwa: true, email: true } }));
      } catch (eEmailDispatch) {}
      try {
        pokerClearUiCachesAfterAuthSwitch();
      } catch (eClearUiCaches) {}
      return true;
    }
    var email = readLastEmail(), code = "", step, busy = false, separate = false, existing = false;
    var t = pwaAuthT;
    function exit() { deps.remountCurrentAuthEnterScreen(); }
    function hint(message, error) {
      var el = wrap.querySelector('[role=status]');
      el.textContent = message;
      el.classList.toggle('is-error', !!error);
    }
    function button(key, action, secondary) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = secondary ? 'res-link' : 'res-primary';
      btn.textContent = t(key);
      btn.onclick = action;
      wrap.appendChild(btn);
      return btn;
    }
    var retryAt = 0;
    function resendButton() {
      var btn = button('emailAgain',function () { send(false); },true);
      function update() {
        if (!btn.isConnected) return;
        var seconds = Math.max(0,Math.ceil((retryAt-Date.now())/1000));
        btn.disabled = busy || seconds > 0;
        btn.textContent = seconds ? t('emailRetry')+' 00:'+String(seconds).padStart(2,'0') : t('emailAgain');
        if (seconds) setTimeout(update,500);
      }
      setTimeout(update,0);
    }
    function render(next) {
      step = next;
      wrap.dataset.scene = step;
      wrap.dataset.channel = 'mail';
      var screen = wrap.closest('#pwaAuthScreen');
      if (screen) screen.scrollTop = 0;
      var title = {email:'emailTitle',confirm:'emailSeparate',code:'emailCodeTitle',login:'emailSignIn',password:'emailCreateTitle'}[step];
      wrap.innerHTML = '<button type="button" class="res-back" id="authPwaEmailBackBtn">←</button><h2></h2>';
      var heading = wrap.querySelector('h2');
      heading.textContent = t(step === 'password' && existing ? 'newPassword' : title);
      var number = {email:1,code:2,password:3}[step];
      if (number) {
        var counter = document.createElement('span');
        counter.className = 'res-step';
        counter.textContent = t('emailStep').replace('#',number);
        heading.before(counter);
      }
      var back = wrap.querySelector('button');
      back.setAttribute('aria-label', t('backToChoice'));
      back.onclick = function () {
        if (step === 'login') return exit();
        if (step === 'email' || (step === 'code' && existing)) return render('login');
        if (step === 'password') return render('code');
        render('email');
      };
      if (step === 'email') {
        code = '';
        separate = false;
        var label = document.createElement('label');
        label.htmlFor = 'authPwaEmailInput';
        label.textContent = t('emailLabel');
        wrap.appendChild(label);
        var address = field('email','authPwaEmailInput','email','your@email.com');
        address.value = email;
        address.onkeydown = submitOnEnter(start);
        button('emailNext',start).id = 'authPwaEmailSendBtn';
        address.oninput = function () { email = address.value.trim(); };
        note(t('emailLinkTip')).className = 'res-tip';
        function start() {
          email = address.value.trim().toLowerCase();
          if (!email || !address.validity.valid || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return hint(t('emailInvalid'), true);
          send(true);
        }
      } else if (step === 'confirm') {
        note(email);
        note(t('emailWarning'));
        button('emailReturn',exit);
        button('emailSeparateYes',function () { separate = true; send(false); },true);
      } else if (step === 'code') {
        note(t('emailSentTo') + ' ' + email);
        code = '';
        mountDigits();
        resendButton();
        button('emailEdit',function () { render('email'); },true);
      } else {
        var login = step === 'login';
        if (login) {
          code = '';
          separate = false;
          var loginEmail = field('email','authPwaEmailInput','username',t('emailLabel'));
          loginEmail.value = email;
          loginEmail.oninput = function () { email = loginEmail.value.trim().toLowerCase(); };
        } else note(t('emailDone')).className = 'res-confirmed';
        var row = document.createElement('div');
        row.className = 'res-password';
        wrap.appendChild(row);
        var pass = field('password','authPwaEmailPasswordInput',login ? 'current-password' : 'new-password',t('emailPassword'));
        row.appendChild(pass);
        var eye = button('showPassword',function () {
          pass.type = pass.type === 'password' ? 'text' : 'password';
          eye.setAttribute('aria-label',t(pass.type === 'password' ? 'showPassword' : 'hidePassword'));
          eye.setAttribute('aria-pressed',String(pass.type === 'text'));
        });
        eye.id = 'authPwaEmailPasswordToggle';
        eye.className = 'res-eye';
        eye.setAttribute('aria-label',eye.textContent);
        eye.innerHTML = '<svg viewBox="0 0 24 24" width="23" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M2 12Q12 -3 22 12Q12 27 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>';
        row.appendChild(eye);
        var repeat;
        if (!login) {
          var second = document.createElement('div');
          second.className = 'res-password';
          wrap.appendChild(second);
          repeat = field('password','authPwaEmailPasswordConfirmInput','new-password',t('repeatPassword'));
          second.appendChild(repeat);
          var toggle = eye.cloneNode(true);
          toggle.removeAttribute('id');
          toggle.onclick = function () {
            repeat.type = repeat.type === 'password' ? 'text' : 'password';
            toggle.setAttribute('aria-label',t(repeat.type === 'password' ? 'showPassword' : 'hidePassword'));
            toggle.setAttribute('aria-pressed',String(repeat.type === 'text'));
          };
          second.appendChild(toggle);
          repeat.onkeydown = submitOnEnter(submit);
        }
        function submit() {
          if (login) {
            email = loginEmail.value.trim().toLowerCase();
            if (!email || !loginEmail.validity.valid) return hint(t('emailInvalid'),true);
          }
          if (!pass.value) return hint(t('passwordRequired'),true);
          if (!login && pass.value !== repeat.value) return hint(t('passwordsMismatch'),true);
          request(login ? 'login' : 'verify',{password:pass.value,code:code},login ? 'emailCheckingPassword' : 'emailBusy');
        }
        pass.onkeydown = submitOnEnter(submit);
        if (login) button('emailForgot',function () {
          email = loginEmail.value.trim().toLowerCase();
          if (!email || !loginEmail.validity.valid) return hint(t('emailInvalid'),true);
          send(false);
        },true);
        button(login ? 'login' : existing ? 'emailSave' : 'emailCreate',submit).id = login ? 'authPwaEmailLoginModeBtn' : 'authPwaEmailRegisterSubmitBtn';
        if (login) button('emailCreate',function () { render('email'); },true);
      }
      var status = document.createElement('div');
      status.setAttribute('role','status');
      wrap.appendChild(status);
      if (step === 'code') wrap.querySelector('input').focus();
    }
    function field(type,id,autocomplete,label) {
      var input = document.createElement('input');
      input.type = type;
      input.id = id;
      input.autocomplete = autocomplete;
      input.placeholder = label;
      input.setAttribute('aria-label',label);
      wrap.appendChild(input);
      return input;
    }
    function note(text) {
      var p = document.createElement('p');
      p.textContent = text;
      wrap.appendChild(p);
      return p;
    }
    function submitOnEnter(fn) {
      return function (event) {
        if (event.key === 'Enter' && !event.isComposing) { event.preventDefault(); if (!busy) fn(); }
      };
    }
    function mountDigits() {
      var row = document.createElement('div');
      row.className = 'res-digits';
      wrap.appendChild(row);
      var cells = Array.from({length:6},function (_,i) {
        var cell = field('text',i ? 'authPwaEmailDigit'+i : 'authPwaEmailCodeInput',i ? 'off' : 'one-time-code','');
        cell.setAttribute('aria-label',t('emailDigit')+' '+(i+1));
        cell.inputMode = 'numeric';
        row.appendChild(cell);
        cell.onfocus = function () { cell.select(); };
        cell.onkeydown = function (event) {
          if (event.key === 'Backspace' && !cell.value && i) {
            event.preventDefault();
            cells[i-1].value = '';
            cells[i-1].focus();
          }
        };
        cell.onpaste = function (event) {
          event.preventDefault();
          insert(event.clipboardData.getData('text'), true);
        };
        cell.oninput = function () { insert(cell.value); };
        function insert(raw, paste) {
          if (busy) return;
          var digits = raw.replace(/\D/g,'').slice(0,6);
          if (!digits) { cell.value = ''; return; }
          var start = digits.length === 6 ? 0 : i;
          if (!paste && digits.length === 2 && raw.length === 2) digits = digits.slice(-1);
          digits.split('').forEach(function (d,j) { if (cells[start+j]) cells[start+j].value = d; });
          code = cells.map(function (el) { return el.value; }).join('');
          if (code.length === 6) request('verify',{code:code},'emailCheckingCode');
          else (cells[start+digits.length] || cells.find(function (el) { return !el.value; })).focus();
        }
        return cell;
      });
    }
    function send(preferPassword) {
      request('request',{preferPassword:preferPassword,confirmNewAccount:separate},'emailSendingCode');
    }
    async function request(action,fields,message) {
      if (busy) return;
      if (!base) return hint(t('emailLoginFailed'),true);
      busy = true;
      var controls = wrap.querySelectorAll('button,input');
      controls.forEach(function (el) { el.disabled = true; });
      hint(t(message));
      try {
        var response = await pokerAuthFetch(base + "/api/auth-email",{
          method:'POST',headers:{'Content-Type':'application/json'},
          body:JSON.stringify(Object.assign({
            action:action,email:email,dtIdHint:getEmailDtIdHint(),memberIdHint:pokerReadLastMemberIdHint(),
            referralStartParam:typeof pokerReadReferralStartParam === 'function' ? pokerReadReferralStartParam() : ''
          },fields))
        });
        var data = await response.json();
        if (!wrap.isConnected) return;
        if (data.code === 'NEW_EMAIL_ACCOUNT_CONFIRMATION_REQUIRED') return render('confirm');
        if (!response.ok || !data.ok) {
          if (step === 'code') render('code');
          hint(data.error || t('emailLoginFailed'),true);
          return;
        }
        if (action === 'request') {
          if (data.mode !== 'password') retryAt = Date.now()+45000;
          existing = data.mode !== 'register';
          render(data.mode === 'password' ? 'login' : 'code');
        } else if (action === 'verify' && !fields.password && data.confirmed) {
          render('password');
        } else if (!completeEmailPasswordAuth(data,email)) hint(t('emailLoginFailed'),true);
      } catch (err) {
        if (step === 'code') render('code');
        hint(t(action === 'request' ? 'emailSendFailed' : 'emailLoginFailed'),true);
      } finally {
        busy = false;
        controls.forEach(function (el) { if (el.isConnected) el.disabled = false; });
      }
    }
    wrap.refreshLocale = function () { if (!busy) render(step); };
    render(initialMode === 'register' ? 'email' : 'login');
  }
  window.pokerMountPwaEmailLogin = pokerMountPwaEmailLogin;
})();
