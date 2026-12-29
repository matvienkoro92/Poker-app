(function initClubReferralsMenu() {
  "use strict";
  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function apiBase() {
    if (typeof getApiBase === "function")
      return String(getApiBase() || "").replace(/\/$/, "");
    try {
      var app = document.getElementById("app");
      var dataBase = app && app.getAttribute("data-api-base");
      if (dataBase && String(dataBase).trim())
        return String(dataBase).trim().replace(/\/$/, "");
    } catch (eDataBase) {}
    try {
      return String(location.origin || "").replace(/\/$/, "");
    } catch (eLocation) {}
    return "";
  }

  function authQuery(lead) {
    if (typeof pokerApiAuthQuery === "function")
      return pokerApiAuthQuery(lead || "?");
    return (lead || "?") + "initData=";
  }

  function referralsAuthQuery() {
    var query = authQuery("?");
    var refCode =
      typeof pokerGetMyReferralCode === "function"
        ? pokerGetMyReferralCode()
        : "";
    if (!refCode) return query;
    return (
      query +
      (query.indexOf("?") >= 0 && query !== "?" ? "&" : "") +
      "dtIdHint=" +
      encodeURIComponent(refCode)
    );
  }

  function closeHeaderMoreMenu() {
    var menu = document.getElementById("headerMoreMenu");
    var toggle = document.getElementById("headerMoreMenuBtn");
    if (menu) menu.hidden = true;
    if (toggle) toggle.setAttribute("aria-expanded", "false");
  }

  function buildStartLink(startParam) {
    if (typeof pokerBuildPersonalInviteLink === "function")
      return pokerBuildPersonalInviteLink(startParam);
    if (typeof buildMiniAppStartLink === "function")
      return buildMiniAppStartLink(startParam);
    return "";
  }

  function returnToRaffles() {
    try {
      if (typeof window !== "undefined")
        window.__pokerRafflesOpenActiveTab = true;
    } catch (eSetRafflesFlag) {}
    if (typeof setView === "function") {
      setView("raffles");
      return;
    }
    try {
      if (location && location.hash !== "#raffles") location.hash = "#raffles";
    } catch (eHash) {}
  }

  function shareReferralLink(link, title, text) {
    if (!link) return;
    var shareText = text || "Заходи в " + (title || "клуб «Два туза»") + ".";
    var shareUrl =
      typeof pokerBuildTelegramShareUrlDialog === "function"
        ? pokerBuildTelegramShareUrlDialog(link, shareText)
        : "https://t.me/share/url?url=" +
          encodeURIComponent(link) +
          "&text=" +
          encodeURIComponent(shareText);
    function fallback() {
      var tg =
        window.Telegram && window.Telegram.WebApp
          ? window.Telegram.WebApp
          : null;
      if (tg && typeof tg.openTelegramLink === "function")
        tg.openTelegramLink(shareUrl);
      else if (tg && typeof tg.openLink === "function") tg.openLink(shareUrl);
      else window.open(shareUrl, "_blank", "noopener");
      if (typeof recordShareButtonClick === "function")
        recordShareButtonClick("referrals_link_share");
    }
    if (typeof pokerTryPwaWebShare === "function") {
      pokerTryPwaWebShare({
        title: title || "Приглашение в клуб",
        text: shareText,
        url: link,
      })
        .then(function (ok) {
          if (ok) {
            if (typeof recordShareButtonClick === "function")
              recordShareButtonClick("referrals_link_share");
            return;
          }
          fallback();
        })
        .catch(fallback);
      return;
    }
    fallback();
  }

  const tabs = {
    team: "Команда",
    rewards: "Награды",
    ranking: "Рейтинг",
    rules: "Правила",
  };
  const periods = {
    week: "Неделя",
    month: "Месяц",
    season: "Сезон",
    all: "Всё время",
  };
  const states = {
    active: "Активен",
    registered: "Ждём Poker21",
    inactive: "Неактивен",
    review: "На проверке",
  };
  const routes = {
    home: "Главная",
    profile: "Привязать Poker21",
    schedule: "Расписание",
    daily_poker: "Раздача дня",
    raffles: "Розыгрыши",
    r_1: "Розыгрыш №1",
    sng_champions: "СНГ Лига чемпионов",
    news: "Газета клуба",
    club_charter: "Устав клуба",
    summer_rating: "Рейтинг лета",
    spring_rating: "Рейтинг весны",
    hall_fame_top2026: "Зал славы",
    video_lessons: "Видеоуроки",
    learn_play_hub: "Научиться играть",
    streams: "Стримы",
    cashout: "Касса клуба",
  };
  let dialog,
    body,
    data,
    tab,
    period,
    route,
    fromRaffles,
    preview,
    limit,
    observer,
    request = 0;
  const looks = new Map();
  const fmt = new Intl.DateTimeFormat("ru-RU", {
    timeZone: "Europe/Moscow",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
  function link() {
    const url = new URL(buildStartLink(route));
    if (!/^ID\d{6}$/.test(data.me.id) || url.protocol !== "https:")
      throw Error();
    url.searchParams.set("startapp", route + "__ref_" + data.me.id);
    return url.href;
  }
  function status(msg) {
    dialog.querySelector("[role=status]").textContent = msg;
  }
  function rowNav(items, selected, kind) {
    return Object.entries(items)
      .map(
        ([k, label]) =>
          `<button data-${kind}="${k}" aria-pressed="${
            k === selected
          }">${label}</button>`
      )
      .join("");
  }
  function art(p, car = false) {
    return `<span class="rt-art" data-id="${esc(p.id)}" data-look="${
      p.style
    }" aria-hidden="true"><i>♠</i><canvas class="rt-player" hidden></canvas>${
      car ? '<canvas class="rt-car" hidden></canvas>' : ""
    }</span>`;
  }
  async function portrait(el) {
    const id = el.dataset.id,
      style = Number(el.dataset.look);
    try {
      await window.pokerEnsureScriptDomains?.(["garage"]);
      if (!el.isConnected || !dialog.open) return;
      if (!looks.has(id)) {
        const own = id === data.me.id && window.pokerLoadOwnShowcase;
        const load = own
          ? own()
          : window.pokerSocialRequest("player-hall", {
              action: "showcase",
              targetId: id,
            });
        looks.set(
          id,
          load.then((r) => r.showcase)
        );
      }
      const show = await looks.get(id);
      if (
        !el.isConnected ||
        !show?.garage?.loadout ||
        (show.accountId && show.accountId !== id)
      )
        return;
      const look = { ...show.garage.loadout };
      const label = el.closest("[data-person]")?.querySelector("[data-name]");
      const name = [
        show.nick,
        look.ownerNickname,
        label?.textContent,
        show.name,
        look.patchText,
      ].find((value) => value && value !== id && !/^ID\d{6}$/.test(value));
      if (label && name && label.textContent === id) label.textContent = name;
      if (style === -1)
        Object.assign(look, {
          suit: "midnight",
          pants: "midnight",
          helmet: "none",
        });
      if (style >= 3)
        Object.assign(look, { glasses: "aviatorGold", helmet: "none" });
      if (style >= 5)
        Object.assign(look, {
          necklace: "nicknameBling",
          patchText: name || "Два туза",
        });
      if (style >= 10)
        Object.assign(look, { suit: "velvetDinner", pants: "onyx" });
      if (style >= 15) look.watch = "goldClassic";
      const img = await window.pokerWeeklyPortrait(look);
      if (!el.isConnected) return;
      const c = el.querySelector(".rt-player");
      c.width = img.width;
      c.height = img.height;
      c.getContext("2d").drawImage(img, 0, 0);
      c.hidden = false;
      el.querySelector("i").hidden = true;
      const car = el.querySelector(".rt-car");
      if (car) {
        car.hidden = false;
        await window.pokerYearVehicle(car, show);
      }
    } catch {
      if (el.isConnected) looks.delete(id);
    }
  }
  function paint() {
    observer?.disconnect();
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) {
            observer.unobserve(entry.target);
            portrait(entry.target);
          }
      },
      { root: body }
    );
    body.querySelectorAll(".rt-art").forEach((el) => observer.observe(el));
  }
  function autoBadge(style) {
    if (style < 25) return "";
    const coupe = style === 25;
    return `<svg class="rt-auto" viewBox="0 0 280 90" aria-label="${
      coupe ? "Porsche 911" : "Rolls-Royce"
    }">
    <g stroke="#ffdfa1" stroke-width="2" fill="#08231e">
    <path d="${
      coupe
        ? "M12 63L9 43L63 27Q99 -1 145 14L195 40Q248 40 270 61L265 71H15Z"
        : "M9 65V38L48 35L70 12H166L198 35L267 39V71H13Z"
    }"/>
    <path d="${
      coupe
        ? "M45 37Q100 -2 142 19L180 39ZM123 15L134 38"
        : "M58 34L75 17H162L187 35ZM121 17V34M258 39V68M252 39V68"
    }M84 56H196" fill="#356456"/>
    ${[56, 222]
      .map(
        (x) =>
          `<circle cx="${x}" cy="65" r="20"/><circle cx="${x}" cy="65" r="12" fill="#b79251"/><circle cx="${x}" cy="65" r="5"/>`
      )
      .join("")}</g></svg>`;
  }
  function hero(style, title, subtitle, foot) {
    return `<section class="rt-hero ${style === 100 ? "rt-villa" : ""} ${
      style > 0 ? "rt-gold" : ""
    }" data-person>
   ${art({ ...data.me, style })}${autoBadge(style)}
   <div><small>${esc(subtitle)}</small><h2>${esc(title)}</h2>
   <span data-name>${esc(data.me.name)}</span></div>${foot}</section>`;
  }
  function friends(n) {
    const ending =
      n % 100 >= 11 && n % 100 <= 14
        ? "друзей"
        : n % 10 === 1
        ? "друг"
        : [2, 3, 4].includes(n % 10)
        ? "друга"
        : "друзей";
    return n + " " + ending;
  }
  function team() {
    const n = data.active;
    const level = data.levels.filter(([i]) => i <= n).pop();
    const next = data.levels.find(([i]) => i > n);
    const count = data.invited.length;
    const progress = `<footer><div>${
      count
        ? `Активных друзей · <b>${n}</b> из ${count}`
        : "Собери свою команду"
    }</div><progress max="${next?.[0] || 50}" value="${n}"></progress><span>${
      !count
        ? "Пригласи первого друга и открой золотую карту"
        : next
        ? `До статуса «${next[1]}» ещё ${friends(next[0] - n)}`
        : "Высший статус клуба"
    }</span></footer>`;
    return (
      hero(
        data.me.style,
        level?.[1] || "Первый шаг",
        level ? "Твой статус" : "Твоя команда",
        progress
      ) +
      `<div class="rt-actions"><button class="rt-main" data-share><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M22 2 7 11 2 11 9 15 13 22Z M9 15 22 2"/></svg>Пригласить друга</button><button data-copy aria-label="Скопировать ссылку"><svg width="21" height="21" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6" fill="none"><rect x="8" y="8" width="13" height="13" rx="3"/><path d="M15 5V4Q15 2 12 2H5Q2 2 2 5V12Q2 15 5 15"/></svg></button></div>
   <label class="rt-target">Куда ведёт ссылка<select aria-label="Куда ведёт ссылка">${Object.entries(
     routes
   )
     .map(
       ([key, name]) =>
         `<option value="${key}" ${
           route === key ? "selected" : ""
         }>${name}</option>`
     )
     .join("")}</select></label>
   ${data.welcome ? welcomeCard() : ""}
   <h3>Приглашённые <em>${count}</em></h3>
   ${
     count
       ? data.invited
           .slice(0, limit)
           .map(
             (r) =>
               `<div class="rt-line" data-person>${art(
                 r
               )}<div><b data-name>${esc(r.name)}</b><span>${
                 r.at ? fmt.format(r.at) : "Дата уточняется"
               }</span></div><strong class="rt-${r.state}">${
                 states[r.state]
               }</strong></div>`
           )
           .join("")
       : "<p>Здесь появятся друзья, которые впервые зарегистрируются по твоей ссылке.</p>"
   }
   ${limit < count ? "<button data-more>Показать ещё</button>" : ""}`
    );
  }
  function welcomeCard() {
    const waiting = data.welcome === "registered";
    const bonus = document.getElementById("homeWelcomeBonus");
    return `<section class="rt-note"><b>Подарок за приглашение</b><p>${
      waiting
        ? "Привяжи Poker21, чтобы открыть образ «Ночная смена»."
        : "Тебе доступен образ «Ночная смена»."
    }</p>
   <button ${waiting ? "data-profile" : 'data-tab="rewards"'}>${
      waiting ? "Привязать Poker21" : "Примерить"
    }</button>
   ${bonus && !bonus.hidden ? "<button data-bonus>Бонус новичка</button>" : ""}
   ${
     window.openHomeFreerollsListModal
       ? "<button data-events>Фрироллы</button>"
       : ""
   }</section>`;
  }
  function rewards() {
    const options = [[0, "Мой образ"], ...data.rewards];
    if (data.welcome && data.welcome !== "registered")
      options.unshift([-1, "Ночная смена"]);
    const item = options.find(([n]) => n === preview) || options[0];
    const [n, title] = item;
    const locked = n > data.peak;
    return (
      hero(
        n,
        title,
        locked
          ? "Примерка"
          : n === data.me.style
          ? "На карточке"
          : "Образ команды",
        `<footer>${
          locked
            ? `Нужно ещё активных друзей — ${n - data.active}`
            : n === data.me.style
            ? "Твой образ в «Моей команде»"
            : '<button class="rt-main" data-save="' +
              n +
              '">Выбрать образ</button>'
        }</footer>`
      ) +
      `<p>Число слева — сколько нужно активных друзей. Выбери образ, чтобы сохранить открытые награды. Они действуют только в «Моей команде».</p>` +
      options
        .map(
          ([i, label]) =>
            `<button class="rt-line" data-preview="${i}" aria-pressed="${
              n === i
            }"><em>${
              i === 0 ? "♠" : i < 0 ? "♥" : i
            }</em><b>${label}</b><span>${
              i === data.me.style
                ? "Выбран"
                : i > data.peak
                ? "Примерить"
                : "Открыт"
            }</span></button>`
        )
        .join("")
    );
  }
  function ranking() {
    const list = data.ranking[period];
    return (
      `<nav>${rowNav(
        periods,
        period,
        "period"
      )}</nav><p>Считаем активных друзей, которых пригласили за этот период.</p>` +
      (list.length
        ? list
            .map(
              (r) =>
                `<section class="rt-line ${r.place <= 3 ? "rt-top" : ""} ${
                  r.id === data.me.id ? "rt-self" : ""
                }" data-person><em>${r.place}</em>${art(
                  r,
                  r.place <= 3
                )}<div><b data-name>${esc(r.name)}</b>${
                  r.id === data.me.id ? "<span>Твоя команда</span>" : ""
                }</div><strong>${r.score}</strong></section>`
            )
            .join("")
        : "<p>За этот период пока нет активных новичков.</p>")
    );
  }
  function rules() {
    return `<h3>Как собрать команду</h3><p>Отправь личную ссылку совершеннолетнему другу. При первой регистрации он попадёт в твою команду. У каждого игрока один пригласивший.</p>
   <h3>Кто считается активным</h3><p>Друг привязал свой Poker21 и был в приложении в последние 30 дней. Сама привязка тоже считается. Если друг вернётся после перерыва, он снова попадёт в зачёт.</p>
   <p>Повторные аккаунты, совпадения и спорные даты в зачёт не идут.</p>
   <h3>Статус по активным друзьям</h3>${data.levels
     .map(
       ([n, label]) => `<div class="rt-line"><em>${n}</em><b>${label}</b></div>`
     )
     .join("")}
   <p>Статус меняется вместе с активностью команды. Виртуальные награды остаются после сохранения образа. Неделя начинается в понедельник по Москве. Сезоны начинаются 1 марта, июня, сентября и декабря.</p>
   ${
     data.audit
       ? `<h3>Проверка · только для администрации</h3><p>Команд — ${
           data.audit.teams
         }. Приглашений — ${data.audit.total}. Активных — ${
           data.audit.active
         }. На проверке — ${data.audit.flagged.length}.</p>${data.audit.flagged
           .map(
             (r) => `<p>${esc(r.parent)} → ${esc(r.id)}<br>${esc(r.reason)}</p>`
           )
           .join("")}`
       : ""
   }`;
  }

  function render(keep = false) {
    const scroll = keep ? body.scrollTop : 0;
    dialog.querySelector("nav").innerHTML = rowNav(tabs, tab, "tab");
    body.innerHTML = { team, rewards, ranking, rules }[tab]();
    body.scrollTop = scroll;
    paint();
  }
  async function refresh(style) {
    const seq = ++request;
    const ctrl = new AbortController(),
      timer = setTimeout(() => ctrl.abort(), 15000);
    try {
      const options = { cache: "no-store", signal: ctrl.signal };
      if (style !== undefined)
        Object.assign(options, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ style }),
        });
      const response = await fetch(
        apiBase() + "/api/referrals" + referralsAuthQuery() + "&team=1",
        options
      );
      const result = await response.json();
      if (seq !== request || !dialog.open) return;
      if (!response.ok || !result.ok) {
        if (response.status === 401) {
          body.innerHTML =
            "<p>Войди в клуб, чтобы получить личную ссылку.</p><button data-login>Войти</button>";
          return;
        }
        if (data && response.status === 403) {
          status("Этот образ пока недоступен. Обнови команду.");
          return;
        }
        throw Error();
      }
      data = result;
      preview = data.me.style;
      if (style !== undefined) status("Образ сохранён");
      render();
    } catch {
      if (seq === request && dialog.open) {
        if (data) status("Сохранить не удалось. Попробуй ещё раз.");
        else
          body.innerHTML =
            "<p>Команда не загрузилась.</p><button data-retry>Повторить</button>";
      }
    } finally {
      clearTimeout(timer);
    }
  }
  async function action(e) {
    const btn = e.target.closest("button");
    if (!btn) return;
    const a = btn.dataset;
    status("");
    if ("close" in a) {
      dialog.close();
      return;
    }
    if ("back" in a) {
      dialog.close();
      returnToRaffles();
      return;
    }
    if ("login" in a) {
      dialog.close();
      window.__pokerOpenLogin?.({ forceOverlay: true });
      return;
    }
    if ("retry" in a) {
      body.textContent = "Загружаем команду…";
      return refresh();
    }
    if (!data) return;
    if (a.tab) {
      tab = a.tab;
      if (tab === "rewards")
        preview =
          data.me.style ||
          (data.welcome && data.welcome !== "registered" ? -1 : 0);
    } else if (a.period) period = a.period;
    else if (a.preview) preview = Number(a.preview);
    else if ("more" in a) {
      limit += 12;
      return render(true);
    } else if ("save" in a) {
      btn.disabled = true;
      await refresh(Number(a.save));
      btn.disabled = false;
      return;
    } else if ("share" in a || "copy" in a) {
      try {
        const url = link();
        if ("share" in a)
          return shareReferralLink(
            url,
            "Два туза",
            "Присоединяйся к моей команде в клубе «Два туза»! 18+"
          );
        if (typeof pokerCopyTextToClipboard === "function") {
          if (!(await pokerCopyTextToClipboard(url))) throw Error();
        } else await navigator.clipboard.writeText(url);
        status("Личная ссылка скопирована");
      } catch {
        status("Не удалось отправить ссылку. Попробуй ещё раз.");
      }
      return;
    } else if ("bonus" in a || "profile" in a || "events" in a) {
      dialog.close();
      if ("profile" in a) window.setView("profile");
      if ("events" in a) window.openHomeFreerollsListModal();
      if ("bonus" in a) document.getElementById("homeWelcomeBonus")?.click();
      return;
    } else return;
    render();
  }
  const styleGate = window.pokerCreateModalStyleGate?.("referral-menu");
  async function open(options = {}) {
    closeHeaderMoreMenu();
    if (styleGate?.wait(() => open(options))) return;
    if (!dialog) {
      dialog = document.createElement("dialog");
      dialog.id = "clubReferralsModal";
      dialog.setAttribute("aria-label", "Моя команда");
      dialog.innerHTML = `<header><button data-back aria-label="К розыгрышам">←</button><div>Моя команда</div><button data-close class="club-referrals-modal__close" aria-label="Закрыть">×</button></header><nav></nav><div role="status"></div><div class="rt-content"></div>`;
      document.body.append(dialog);
      body = dialog.querySelector(".rt-content");
      dialog.addEventListener("click", action);
      dialog.addEventListener("change", (e) => {
        if (e.target.matches("select")) {
          route = e.target.value;
          status("");
        }
      });
      dialog.addEventListener("close", () => {
        if (dialog.open) return;
        request++;
        looks.clear();
        observer?.disconnect();
        body.innerHTML = "";
        data = null;
        document.body.classList.remove("club-referrals-modal-open");
      });
      for (const event of ["poker-auth-changed", "poker-guest-entered"])
        window.addEventListener(event, () => dialog.close());
    }
    fromRaffles =
      options.from === "raffles" ||
      options.returnTo === "raffles" ||
      options.returnToRaffles;
    dialog.querySelector("[data-back]").hidden = !fromRaffles;
    tab = Object.hasOwn(tabs, options.tab || options.initialTab)
      ? options.tab || options.initialTab
      : "team";
    route = fromRaffles ? "r_1" : "home";
    period = "all";
    limit = 12;
    data = null;
    looks.clear();
    status("");
    dialog.querySelector("nav").innerHTML = "";
    body.textContent = "Загружаем команду…";
    document.body.classList.add("club-referrals-modal-open");
    dialog.showModal();
    await refresh();
  }
  window.openClubReferralsModal = window.pokerOpenClubReferralsModal = open;
})();
