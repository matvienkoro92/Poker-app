(() => {
  const {
    recapLesson, grade, savedGrade, evaluate, explainDecision, position, gradeLabels, sizeFromBB,
    hands,
    order: catalogOrder,
    streets,
    seatRoles,
    checkpoints,
    frame,
    settlement,
    decisions,
  } = window.handFeedCatalog;
  let order = catalogOrder;
  let index = order[0],
    start,
    opener;
  const feed = document.createElement("section");
  feed.className = "hf";
  feed.hidden = true;
  feed.innerHTML =
    '<header><button aria-label="Закрыть"><svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4l-6 6 6 6"/></svg></button><div class="hf-meta"><time></time><button data-ranking class="hf-rank-link" aria-label="Зачёт по раздачам и призы">Зачёт</button><button data-copy-feed aria-label="Скопировать ссылку на раздел Раздачи" aria-live="polite">Скопировать ссылку</button></div><button data-progress aria-label="Мои раздачи и статистика">Раздачи ☰</button></header><div class="hf-source" hidden><span class="hf-street"></span><span class="hf-format"></span><span class="hf-counter"></span></div><div class="hf-track"><article></article></div>';
  const clubButton = document.querySelector(".bottom-nav [data-feed-open]");
  let suspended = false, fromWins = false;
  function winsStamp() {
    const data = window.POKER_CLUB_NEWS_DATA;
    if (!data?.latestDate || !Array.isArray(data.rows)) return clubButton?.dataset.winsStamp;
    return data.latestDate + ":" + data.rows.filter(row => row.dateLabel === data.latestDate && row.reward > 0).length;
  }
  function updateWinsDot(seen = false) {
    const tab = feed.querySelector(".club-wins-tab");
    if (!tab) return;
    const stamp = winsStamp();
    const user = window.__pokerTelegramAuth?.user;
    const key = "poker21:wins-seen:" + (user?.memberId || user?.id || window.Telegram?.WebApp?.initDataUnsafe?.user?.id || "guest");
    let unread = false;
    try {
      if (seen && stamp) localStorage.setItem(key, stamp);
      unread = !!stamp && !stamp.endsWith(":0") && localStorage.getItem(key) !== stamp;
    } catch {}
    tab.classList.toggle("has-new-wins", unread);
    tab.setAttribute("aria-label", unread ? "Победы, есть новые результаты" : "Победы");
  }
  window.pokerMarkWinsSeen = () => updateWinsDot(true);
  // The snapshot is built once per release. Share the request across tab opens.
  let prizeRequest;
  function fetchPrizes() {
    if (!prizeRequest) {
      prizeRequest = requestPrizes().then(snapshot => {
        if (!snapshot) prizeRequest = null;
        return snapshot;
      });
    }
    return prizeRequest;
  }
  async function requestPrizes() {
    const version = document.documentElement.dataset.releaseId || window.POKER_CLUB_NEWS_DATA?.archiveVersion || "";
    const url = "./club-prize-ranking.json?v=" + encodeURIComponent(version);
    for (let attempt = 0; attempt < 2; attempt++) {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 20000);
      try {
        const response = await fetch(url, {
          cache: attempt ? "reload" : version ? "force-cache" : "no-cache",
          signal: controller.signal,
        });
        if (!response.ok) throw Error("HTTP " + response.status);
        const snapshot = await response.json();
        if (!Array.isArray(snapshot?.players)) throw Error("Invalid prize snapshot");
        return snapshot;
      } catch (error) {
        console.warn("Prize ranking request failed", attempt + 1, error);
      } finally {
        clearTimeout(timeout);
      }
      if (!attempt) await new Promise(resolve => setTimeout(resolve, 350));
    }
    return null;
  }
  window.pokerPrizeStandings = function(data, period) {
    const month = new Date(Date.now() + 10800000).toISOString().slice(0, 7);
    const year = month.slice(0, 4);
    const prefix = [month, year, ""][period];
    const standings = [];
    for (const player of data.players) {
      const row = { ...player, total: 0, medals: [0, 0, 0] };
      for (const [date, counts] of Object.entries(player.months)) {
        if (!date.startsWith(prefix)) continue;
        row.total += counts[0];
        for (let i = 0; i < 3; i++) row.medals[i] += counts[i + 1];
      }
      if (row.total) standings.push(row);
    }
    standings.sort((a,b) => b.total - a.total || a.nick.localeCompare(b.nick, "ru"));
    standings.forEach((row,i) => {
      row.rank = i && row.total === standings[i-1].total ? standings[i-1].rank : i + 1;
    });
    return standings;
  };
  function prepareLeaders(snapshot, period, background = false) {
    const auth = window.__pokerTelegramAuth;
    if (auth?.status !== "verified" && !auth?.adminAccess) return;
    const scripts = window.pokerEnsureScriptDomains;
    if (!scripts) return;
    // Load in parallel. Opening the table never waits for the garage.
    if (!window.PokerGarage && !window.PokerPortraitCatalog) {
      Promise.resolve(scripts(["portrait-renderer"])).catch(() => {});
    }
    Promise.all([snapshot, scripts(["news-portraits"])]).then(([data]) => {
      if (!data || (background && feed.hidden)) return;
      const leaders = window.pokerPrizeStandings(data, period).slice(0, 3);
      window.pokerWarmPrizeLeaders?.(leaders.map(row => row.nick));
    }).catch(() => {});
  }
  function tabs(active) {
    const group = document.createElement("div");
    group.className = "club-feed-switch";
    group.setAttribute("role", "group");
    group.setAttribute("aria-label", "Лента");
    group.innerHTML = ["Раздачи", "Победы", "Рейтинг"].map((name, i) =>
      `<button type="button" aria-pressed="${i === active}">${name}</button>`
    ).join("");
    const wins = group.children[1];
    wins.className = "club-wins-tab";
    const ranking = group.children[2];
    ranking.setAttribute("aria-label", "Рейтинг по призовым");
    if (active !== 2) ranking.onclick = async () => {
      if (ranking.disabled) return;
      ranking.disabled = true;
      ranking.textContent = "Загрузка…";
      try {
        await openPrizes(0, group, active);
      } finally {
        ranking.textContent = "Рейтинг";
        ranking.disabled = false;
      }
    };
    return group;
  }
  async function openPrizes(period, group, active) {
    const prizes = fetchPrizes();
    prepareLeaders(prizes, period);
    try {
      await Promise.all([
        window.pokerEnsureScriptDomains?.(["home-news-feed"]),
        window.pokerEnsureStyleDomains?.(["home-news-modal"]),
      ]);
      if (group && !group.getClientRects().length) return;
      const navigation = tabs(2);
      for (const index of [0, 1]) {
        navigation.children[index].onclick = () => {
          navigation.closest("dialog").close();
          if (group) {
            if (index !== active) group.children[index].click();
          } else if (index === 0) window.pokerOpenHandFeed();
          else window.pokerOpenClubNewsModal();
        };
      }
      const back = feed.querySelector("header > button").cloneNode(true);
      back.setAttribute("data-prize-close", "");
      back.setAttribute("aria-label", "Закрыть рейтинг");
      const controls = document.createDocumentFragment();
      controls.append(back, navigation);
      window.pokerOpenPrizeRanking(controls, prizes, fetchPrizes, period, feedLink);
    } catch {
      window.alert("Не удалось открыть рейтинг. Попробуй ещё раз.");
    }
  }
  let pendingPrizeLink;
  window.pokerOpenPrizeLink = period => {
    const current = document.querySelector("#clubPrizeRanking[open]");
    if (current) {
      current.querySelector('[data-prize-period="' + period + '"][aria-pressed="false"]')?.click();
    } else if (!pendingPrizeLink) {
      pendingPrizeLink = openPrizes(period).finally(() => { pendingPrizeLink = null; });
    }
    return true;
  };
  window.pokerMountFeedTabs = (modal, switchToHands, dismiss, copy) => {
    const panel = modal.querySelector(".home-friend-news-modal__panel");
    if (!panel || panel.querySelector(".club-feed-bar")) return;
    const bar = document.createElement("div");
    bar.className = "club-feed-bar";
    const back = feed.querySelector("header > button").cloneNode(true);
    back.onclick = dismiss;
    const group = tabs(1);
    group.firstElementChild.onclick = switchToHands;
    const link = document.createElement("button");
    link.type = "button";
    link.className = "club-feed-copy";
    link.title = "Скопировать ссылку на победы клуба";
    link.setAttribute("aria-label", "Скопировать ссылку на победы клуба");
    link.onclick = () => copy("wins");
    bar.append(back, group, link);
    panel.prepend(bar);
  };
  if (clubButton) {
    clubButton.onclick = () => {
      const wins = document.querySelector(".home-friend-news-modal--club:not([hidden]) .club-feed-switch");
      if (wins) wins.firstElementChild.click();
      else openHand(null, clubButton);
    };
    const group = tabs(0);
    group.children[1].onclick = async () => {
      if (busy) return;
      suspended = true;
      feed.hidden = true;
      if (fromWins && window.pokerResumeClubWins) window.pokerResumeClubWins();
      else {
        try {
          window.pokerNewsOpening?.(true);
          await window.pokerOpenClubNewsModal();
        } catch {
          window.pokerNewsOpening?.(false);
          window.pokerOpenHandFeed(true);
          window.alert("Не удалось загрузить победы клуба. Попробуй ещё раз.");
        }
      }
    };
    const bar = feed.querySelector("header");
    const copy = bar.querySelector("[data-copy-feed]");
    copy.classList.add("club-feed-copy");
    copy.title = copy.getAttribute("aria-label");
    const details = document.createElement("div");
    details.className = "hf-details";
    details.append(bar.querySelector(".hf-meta"), bar.querySelector("[data-progress]"));
    bar.classList.add("club-feed-bar");
    bar.append(group, copy, details);
  }
  document.body.append(feed);
  const article = feed.querySelector("article");
  function cards(value) {
    return value
      .split(" ")
      .map(
        (card, i) =>
          '<b style="--i:' +
          i +
          '" class="' +
          (/[♥♦]/.test(card) ? "red" : "") +
          '">' +
          card[0].replace("T", "10") +
          "<i>" +
          card[1] +
          "</i></b>"
      )
      .join("");
  }
  const faces = ["panda", "owl", "fox", "gorilla", "bulldog", "cat", "wolf"];
  const names = ["Ты", "Сова", "Лис", "Горилла", "Бульдог", "Кот", "Волк"];
  const layouts = {
    7: [
      [50, 90],
      [13, 71],
      [13, 26],
      [34, 10],
      [66, 10],
      [87, 26],
      [87, 71],
    ],
    5: [
      [50, 90],
      [13, 71],
      [13, 26],
      [87, 26],
      [87, 71],
    ],
    6: [
      [50, 90],
      [13, 71],
      [13, 26],
      [50, 10],
      [87, 26],
      [87, 71],
    ],
    4: [
      [50, 90],
      [13, 28],
      [50, 10],
      [87, 28],
    ],
    2: [
      [50, 90],
      [50, 10],
    ],
  };
  const seatDefinitions = {
    "BTN/SB":
      "Баттон и малый блайнд. Вдвоём ходит первым до флопа и последним после.",
    BTN: "Баттон. Последнее слово после флопа, если остался в игре.",
    SB: "Малый блайнд. Первым действует после флопа, если не сбросил карты.",
    BB: "Большой блайнд. Завершает первый круг торговли до флопа, если не было рейза.",
    UTG: "Первая позиция после большого блайнда. Открывает торги до флопа.",
    "MP+1": "Вторая средняя позиция перед кат-оффом.",
    MP: "Средняя позиция между UTG и кат-оффом.",
    CO: "Кат-офф. Сидит перед баттоном.",
  };
  function showPositions(stage = false) {
    const roles = seatRoles(hands[index]);
    const panel = document.createElement("dialog");
    panel.className = "hf-review hf-positions";
    const resume =
      !article.querySelector("[data-continue]") &&
      !paused &&
      !pending &&
      cursor < hands[index].actions.length - 1;
    if (resume) clearTimeout(timer);
    const start = (roles.indexOf("BB") + 1) % roles.length;
    panel.innerHTML =
      "<small>ПОРЯДОК ХОДА ДО ФЛОПА</small><h3>Позиции за столом</h3>" +
      roles
        .map((_, j) => {
          const seat = (start + j) % roles.length,
            role = roles[seat];
          return `<p><strong>${role} · ${names[seat]}</strong><br>${seatDefinitions[role]}</p>`;
        })
        .join("") +
      "<button>К столу</button>";
    if (stage) {
      const h = hands[index];
      panel.innerHTML = `<small>ТУРНИР №${h.competition || "31053"} · ${
        h.date
      } · ${h.time} МСК</small><h3>${h.stage}</h3>
      <p>Активных столов в записи — ${h.tables}. Участников в раздачах — ${h.dealt}, за этим столом — ${
        h.stacks.length
      }.</p>
      <p>Стадия восстановлена по времени раздач и составам столов. В экспорте нет отметок о баббле и призовой зоне.</p><button>К столу</button>`;
    }
    review = true;
    panel.querySelector("button").onclick = () => panel.close();
    panel.onclose = () => {
      review = false;
      panel.remove();
      if (resume && !feed.hidden) play(cursor);
    };
    document.body.append(panel);
    panel.showModal();
  }
  // Preserve the export's integer amounts for pot arithmetic and legal bounds.
  const bigBlind = () =>
    hands[index].actions.find(([, code]) => code === 19)[2];
  const bbNumber = (n) =>
    (n / bigBlind()).toLocaleString("ru-RU", {
      maximumFractionDigits: 2,
      useGrouping: false,
    });
  const money = (n) => bbNumber(n) + " ББ";
  // Each checkpoint precedes the recorded action. Choices never rewrite history.
  const scripts = [
    {
      hook: "С 10♥ 9♦ против четверых. Рискнёшь?",
      questions: [
        "Рейз и колл. Заходишь с 10♥ 9♦?",
        "Четыре чека. Ставить с двумя парами?",
        "Фулл-хаус. Дашь сопернику поставить позже?",
        "Олл-ин больше двух банков. Платишь?",
      ],
      analysis: [
        [
          "Скорее колл",
          "Пас экономит 3 ББ, но на баттоне ты последним увидишь, как сыграют остальные после флопа.",
          "Колл мне нравится. С 10♥9♦ на баттоне можно недорого посмотреть флоп и играть последним.",
          "Карты соседние по рангу, но разных мастей. Можно собрать сильное дро и решить, стоит ли за него платить, уже после ходов соперников. Но за тобой ещё блайнды и лимпер. Если кто-то из них часто переставляет, я бы чаще пасовал.",
        ],
        [
          "Чек или небольшая ставка",
          "Чек разумен. Против четверых любая семёрка впереди, а девятка с лучшим кикером тоже бьёт тебя.",
          "Я бы ставил около 5 ББ, а не все 15,5 ББ. Так ещё могут заплатить восьмёрки и стрит-дро.",
          "Четыре чека не исключают семёрку. В банке на пятерых ставка размером в банк часто выбивает именно те руки, с которых хочется добрать. Если на этом столе тянут стрит за любую цену, крупный размер интереснее.",
        ],
        [
          "Скорее небольшая ставка",
          "Чек даёт промахнувшемуся дро шанс блефовать. Но с семёрки я бы попробовал добрать уже сейчас.",
          "Мне нравится ставка около 15 ББ. С семёркой у соперника тоже фулл-хаус, только младше.",
          "На 9♥ 7♦ 7♥ 9♠ твои девятки с семёрками проигрывают только каре семёрок. После колла целого банка на флопе у соперника могут быть и 7x, и дро. Если он часто сам ставит на ривере после чека, ловушка становится привлекательнее.",
        ],
        [
          "Скорее колл",
          "Я бы не выбрасывал. Тебя бьют только 77, АА и А9. Даже с семёркой соперник может считать себя впереди.",
          "Колл оправдан, если соперник способен так поставить с семёркой или с несобранным дро.",
          "Из неизвестных карт можно составить лишь одну пару семёрок, три пары тузов и три сочетания А9. Это семь комбинаций сильнее твоей. Но они не равновероятны. Если соперник ставит два банка только с этими руками, пас лучше. 10♥ у тебя убирает часть возможных блефов с червами.",
        ],
      ],
      discussion: "Стоило ли ставить на тёрне с фулл-хаусом?",
    },
    {
      hook: "Одна десятка. Хватит ли её до конца?",
      questions: [
        "Рейз до 4 ББ. Защищаешь десятку?",
        "Старшая пара. Ставить после чека?",
        "Соперник ставит банк. Продолжаешь?",
        "Король и олл-ин. Веришь сопернику?",
      ],
      analysis: [
        [
          "Скорее пас",
          "Пас мне нравится. Нужно добавить 3 ББ, а даже с десяткой на флопе двойка часто окажется слабым кикером.",
          "Я бы чаще пасовал. Одна масть помогает, но после рейза до 4 ББ ты платишь дорого за слабую десятку.",
          "Вы играете вдвоём, и после флопа последнее слово за тобой. Это плюс. Но с 10♠2♠ нельзя собрать стрит с обеими картами. Для колла хочется знать, что большой блайнд повышает против лимпа очень широко.",
        ],
        [
          "Скорее небольшая ставка",
          "Чек сохраняет небольшой банк, но даёт двум старшим картам бесплатный шанс обогнать твою десятку.",
          "Я бы поставил 2,5–3 ББ в банк 8 ББ. Семёрка и карманные восьмёрки ещё могут заплатить.",
          "На 7♥ 10♣ 4♦ нет флеш-дро. Защищаться ставкой в банк незачем. Слабый кикер делает крупный банк неприятным против другой десятки. Если соперник часто отвечает чек-рейзом, чек вслед вполне разумен.",
        ],
        [
          "Погранично, склоняюсь к пасу",
          "Пас понятен. Восьмёрка закрыла стриты В9, 96 и 65, а соперник сразу поставил целый банк.",
          "Колл имеет смысл против частых полублефов. Против редких крупных ставок я бы выбросил.",
          "Восьмёрка помогла и рукам вроде 87. Почти любая другая десятка впереди или делит банк. Но на тёрне появилось бубновое дро. Если соперник часто ставит с ним или с одной девяткой, твоя пара ещё может быть впереди.",
        ],
        [
          "Скорее пас",
          "Я тоже за пас. Король усилил часть рук соперника, а размер ставки требует много слабых рук в его диапазоне.",
          "Для колла нужен соперник, который часто блефует. Без такого наблюдения я бы выбросил.",
          "Не закрылись бубны, и у тебя нет бубны, которая исключала бы часть этих блефов. Это довод за колл. Но стриты с тёрна никуда не делись, а К9 и КВ теперь бьют десятку. Одного возможного блефа мало.",
        ],
      ],
      discussion: "Что могло блефовать на короле?",
    },
    {
      hook: "Флеш-дро против агрессии. Где выйти?",
      questions: [
        "Ререйз до 9 ББ. Смотришь флоп?",
        "Пара и флеш-дро. За колл просят банк.",
        "Второй король на тёрне. Как ответишь?",
        "Две пары на столе. Поймаешь блеф?",
      ],
      analysis: [
        [
          "Зависит от частоты 3-бета",
          "Пас разумен против узкого 3-бета. Против широкого диапазона есть доводы за колл.",
          "Колл можно рассмотреть против частых 3-бетов. После флопа последнее слово за тобой.",
          "Ты открылся с баттона до 3 ББ, большой блайнд повысил до 9 ББ. Я бы пасовал против редкого 3-бета. Против частых ререйзов колл в позиции возможен. Запас над ценой колла в широком сценарии невелик. Рейк и дорогие решения со слабой парой могут его съесть.",
        ],
        [
          "Скорее колл",
          "Я бы продолжил. Кроме пары десяток у тебя девять треф на усиление, а против блефа ты уже впереди.",
          "Колл мне нравится. Можно усилиться до флеша или выиграть на вскрытии с парой против блефа.",
          "Шанс увидеть хотя бы одну трефу за две карты около 35%, но колл покупает только тёрн. На ближайшей карте шанс 9 из 47, около 19%. Не каждая трефа даст победу. Важны и другие пути — например, десятка против одной пары королей.",
        ],
        [
          "Скорее колл",
          "Пас осторожный. Но за 18 ББ можно побороться за 90 ББ, и иногда твои две пары уже впереди.",
          "Колл по такой цене близок к оправданному. Одна трефа придёт примерно в 19,6% случаев.",
          "Из 46 неизвестных карт девять треф. Это чуть меньше порога 20% до комиссии. Если соперник уже собрал фулл-хаус, флеш не поможет. Зато против блефов можно выиграть и без трефы. Поэтому оценка зависит от частоты блефа.",
        ],
        [
          "Скорее пас",
          "Пас мне нравится. Ты бьёшь блефы, но любой король или четвёрка уже дают сопернику как минимум фулл-хаус.",
          "Я бы пасовал. Для колла нужны частые блефы, а твои две трефы исключают часть несобранных флеш-дро.",
          "Ставка 134,4 ББ в банк 90 ББ. Даже АА, ДД и ВВ бьют твои две пары. Если крупной ставкой соперник изображает короля, ему нужны руки для блефа. Две трефы у тебя сокращают число естественных кандидатов.",
        ],
      ],
      discussion: "На какой улице ты бы вышел из раздачи?",
    },
    {
      hook: "Короткий стек. Зачем он ждёт ривера?",
      questions: [
        "Малый блайнд доплатил. Повысишь?",
        "У тебя гатшот. Попробуешь забрать банк?",
        "Снова чек. Есть смысл поставить?",
        "Поймал валета. Доплатишь 1,25 ББ?",
      ],
      analysis: [
        [
          "Чек",
          "Чек мне нравится. Флоп бесплатный, а у соперника всего 1,25 ББ за спиной при банке 4 ББ.",
          "Я бы выбрал чек. Повышением можно выиграть сразу, но короткому стеку очень дёшево уравнять.",
          "Если поставить его на оставшиеся 1,25 ББ, ему нужно добавить 1,25 ББ в итоговые 6,5 ББ. С такой ценой рассчитывать на частый пас рискованно. Бесплатный флоп особенно ценен с разномастными В2.",
        ],
        [
          "Чек",
          "Чек даёт бесплатно увидеть тёрн. Десятка соберёт стрит, а валет иногда даст лучшую пару.",
          "Я бы чекнул. Сопернику осталось 1,25 ББ, и ставкой трудно выбить даже слабое совпадение.",
          "Четыре десятки из 47 неизвестных карт дают стрит на тёрне. Но против валета его можно поделить, а против АВ проиграть. Поскольку ты ходишь последним, за следующую карту платить не нужно.",
        ],
        [
          "Чек",
          "Чек сохраняет бесплатный шанс на стрит. Четвёрка мало изменила на доске с королём и дамой.",
          "Я бы ставил только против того, кто часто сдаётся. У соперника осталось меньше трети банка.",
          "При ставке 1,25 ББ в банк 4 ББ чистому блефу без шансов на победу нужно около 24% пасов. У тебя есть шанс усилиться, но и чек даёт его бесплатно. Два чека соперника сами по себе не доказывают, что он выбросит пару.",
        ],
        [
          "Скорее колл",
          "Я бы чаще платил. По такой цене даже делёж с другим валетом заметно помогает.",
          "Колл мне нравится из-за цены. Необязательно выигрывать часто, и с частью валетов будет делёж.",
          "Любая десятка даёт стрит. Король и дама тоже впереди. Зато против В3 или В8 кикеры общие — король, дама и девятка. Если соперник никогда не ставит хуже дамы, даже дешёвый колл невыгоден.",
        ],
      ],
      discussion: "С чем здесь можно было ставить на тёрне?",
    },
  ];
  let cursor,
    timer,
    paused,
    answers = [],
    pending,
    review = false;
  const localPreview = location.protocol === "file:";
  const localKey = "poker21:hand-progress:v1";
  const idOf = (i) => hands[i].profile.toLowerCase();
  const byId = new Map(catalogOrder.map((i) => [idOf(i), i]));
  let guest = false;
  let statsRequest = 0;
  let records = {},
    votes = {},
    compared = [],
    percentile = null,
    admin = false,
    stats = {},
    invite = {},
    generation = 0,
    reviewing = false,
    busy = false;
  const stored = (i) => records[idOf(i)]?.answers || [];
  const today = (t) => new Date(t + 10800000).toISOString().slice(0, 10);
  const completedToday = () =>
    order.filter(
      (i) => stored(i)[3] && today(stored(i)[3].at) === today(Date.now())
    ).length;
  function status(i) {
    if (guest) return "Играть";
    const n = stored(i).length;
    return n === 4 ? "✓ Пройдена" : n ? "Начата · " + n + "/4" : "Новая";
  }
  function counts(i, p) {
    return [0, 1, 2].map((bit) =>
      Number(votes[idOf(i) + ":" + p + ":" + bit] || 0)
    );
  }
  function controversial(i) {
    return [0, 1, 2, 3].some((p) => {
      const c = counts(i, p),
        n = c.reduce((a, b) => a + b, 0);
      return n >= 10 && Math.max(...c) <= n * 0.55;
    });
  }
  const source = feed.querySelector(".hf-source");
  const copyButton = feed.querySelector("[data-copy-feed]");
  let copyTimer;
  function feedLink(route) {
    const base = window.getAppBaseUrlForLinks?.() || "https://t.me/Poker_dvatuza_bot/DvaTuza";
    return base + "?startapp=" + route;
  }
  async function copySectionLink() {
    const link = feedLink("hands");
    try {
      if (window.pokerCopyTextToClipboard) {
        if (!(await window.pokerCopyTextToClipboard(link))) throw Error();
      } else {
        await navigator.clipboard.writeText(link);
      }
      copyButton.textContent = "Скопировано ✓";
      copyButton.classList.add("copied");
      clearTimeout(copyTimer);
      copyTimer = setTimeout(() => {
        copyButton.textContent = "Скопировать ссылку";
        copyButton.classList.remove("copied");
      }, 2000);
    } catch {
      window.prompt("Скопируй ссылку на раздел «Раздачи»", link);
    }
  }
  function updateHeader() {
    const h = hands[index];
    source.hidden = false;
    const time = feed.querySelector(".hf-meta time");
    time.dateTime = h.startedAt;
    time.textContent = `№${h.number} · ${h.date}, ${h.time} МСК`;
    if (guest) {
      feed.querySelector("[data-progress]").textContent = "Гость ☰";
      return;
    }
    const count = order.filter(i => !stored(i).length).length;
    const singular = count % 10 === 1 && count % 100 !== 11;
    const label = count ? "🔥 " + count + (singular ? " новая" : " новых") : "Раздачи";
    feed.querySelector("[data-progress]").innerHTML =
      `<strong>${label}</strong><i aria-hidden="true"></i>`;
  }
  async function request(body) {
    const controller = new AbortController(),
      timeout = setTimeout(() => controller.abort(), 12000);
    try {
      const response = await fetch(
        (typeof getApiBase === "function"
          ? String(getApiBase() || "").replace(/\/$/, "")
          : "") + "/api/hand-feed",
        {
          method: "POST",
          cache: "no-store",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify(
            typeof pokerApiAuthJsonBody === "function"
              ? pokerApiAuthJsonBody(body)
              : body
          ),
        }
      );
      if (response.status === 401)
        throw Error("Войди в клуб, чтобы сохранять ответы.");
      const data = await response.json();
      if (!response.ok || !data.ok) throw Error();
      return data;
    } finally {
      clearTimeout(timeout);
    }
  }
  function applyList(data) {
    guest = data.guest === true;
    records = data.records || {};
    votes = data.votes || {};
    admin = !!data.admin;
    compared = data.compared || [];
    percentile = data.percentile ?? null;
    order = data.visible.map((id) => byId.get(id)).filter((i) => i != null);
  }
  function branch(path) {
    return Object.entries(stats.counts || {}).reduce(
      (n, [route, count]) => (route.startsWith(path) ? n + Number(count) : n),
      0
    );
  }
  function typicalSize(answer, prefix) {
    return stats.medians?.[prefix + (answer.options.length - 1)] || null;
  }
  function shareLabel(path) {
    if (guest) return "Войди в клуб, чтобы сохранять статистику.";
    if (!stats.counts)
      return stats.error ? "Статистика недоступна" : "Загружаем ответы…";
    if (!branch("")) return "Пока нет завершённых раздач";
    if (branch("") === 1 && stored(index).length === 4)
      return "Ждём ответов других игроков";
    return "Так же сыграли " + percent(branch(path), branch(""));
  }
  function localComments(id, payload = {}) {
    const key = "poker21:hand-comments:v1:" + id;
    let rows = JSON.parse(localStorage.getItem(key) || "[]");
    if (payload.action === "comment" && !rows.some(r => r.id === payload.requestId)) {
      rows.unshift({ id: payload.requestId, at: Date.now(), self: true, canDelete: true,
        text: payload.text, replyTo: payload.replyTo });
      rows = rows.slice(0, 80);
    }
    if (payload.action === "delete-comment")
      rows = rows.filter(r => r.id !== payload.commentId);
    if (payload.action && payload.action !== "comments")
      localStorage.setItem(key, JSON.stringify(rows));
    return rows;
  }
  function commentsLabel() {
    return "Комментарии" + (stats.commentCount ? " · " + stats.commentCount : "");
  }
  function openComments() {
    const id = idOf(index), hand = hands[index];
    const dialog = document.createElement("dialog");
    dialog.className = "hf-review hf-comments";
    dialog.setAttribute("aria-label", "Комментарии к раздаче");
    dialog.innerHTML = `<header><div><small>РАЗДАЧА №${hand.number} · ${hand.hole}</small>
      <h3>Комментарии</h3></div><button data-refresh aria-label="Обновить">↻</button>
      <button data-close aria-label="Закрыть">×</button></header>
      <div class="hf-thread"></div><div role="status"></div>
      <form><button type="button" data-reply hidden></button>
      <textarea maxlength="500" rows="2" placeholder="Как бы ты сыграл?" aria-label="Комментарий"></textarea>
      <div><small>${localPreview ? "Только на этом устройстве" : "Под твоим ником в клубе"}</small>
      <button type="submit">Отправить</button></div></form>`;
    const list = dialog.querySelector(".hf-thread");
    const note = dialog.querySelector("[role=status]");
    const form = dialog.querySelector("form");
    const input = form.querySelector("textarea");
    const send = form.querySelector("[type=submit]");
    const cancel = form.querySelector("[data-reply]");
    const refresh = dialog.querySelector("[data-refresh]");
    let loading = false, replyTo = null, attempt;
    const author = row => row.self ? "Ты" : row.name;
    const sync = () => { send.disabled = loading || !input.value.trim(); };
    function reply(row) {
      replyTo = row?.id || null;
      cancel.hidden = !row;
      cancel.textContent = row ? "Ответ · " + author(row) + "  ×" : "";
      if (row) input.focus();
    }
    function render(rows) {
      list.replaceChildren();
      if (!rows.length) {
        const hint = document.createElement("p");
        hint.textContent = (hand.story || scripts[index]).discussion;
        list.append(hint, "Начни обсуждение раздачи");
      }
      for (const row of rows) {
        const item = document.createElement("section");
        item.innerHTML = '<div><b></b><time></time></div><p></p><button>Ответить</button>';
        item.querySelector("b").textContent = author(row);
        item.querySelector("time").textContent = new Date(row.at).toLocaleString("ru-RU", {
          day:"numeric", month:"short", hour:"2-digit", minute:"2-digit", timeZone:"Europe/Moscow"
        }) + " МСК";
        item.querySelector("p").textContent = row.text;
        if (row.replyTo) {
          const parent = rows.find(r => r.id === row.replyTo);
          const quote = document.createElement("blockquote");
          quote.textContent = parent ? author(parent) + " · " + parent.text : "Комментарий недоступен";
          item.querySelector("p").before(quote);
        }
        item.querySelector("button").onclick = () => { if (!loading) reply(row); };
        if (row.canDelete) {
          const del = document.createElement("button");
          del.textContent = "Удалить";
          del.onclick = () => {
            if (!loading && confirm("Удалить комментарий?"))
              load({ action: "delete-comment", commentId: row.id });
          };
          item.append(del);
        }
        list.append(item);
      }
      if (!rows.some(r => r.id === replyTo)) reply(null);
      dialog.querySelector("h3").textContent = "Комментарии · " + rows.length;
      stats.commentCount = rows.length;
      const button = article.querySelector("[data-comments]");
      if (button) button.textContent = commentsLabel();
    }
    async function load(payload = { action: "comments" }) {
      if (loading) return;
      loading = true;
      const posting = payload.action === "comment";
      input.readOnly = cancel.disabled = refresh.disabled = true;
      sync();
      note.textContent = posting ? "Отправляем…" : "Загружаем…";
      try {
        const rows = localPreview ? localComments(id, payload) :
          (await request({ ...payload, id })).comments;
        if (!dialog.open) return;
        if (posting) {
          input.value = "";
          reply(null);
          attempt = null;
        }
        render(rows);
        if (posting) list.scrollTop = 0;
        note.textContent = "";
      } catch {
        note.textContent = posting ? "Не удалось отправить. Попробуй ещё раз." :
          payload.action === "delete-comment" ? "Не удалось удалить. Обнови обсуждение." :
          "Не удалось загрузить. Нажми ↻ для повтора.";
      } finally {
        loading = false;
        input.readOnly = cancel.disabled = refresh.disabled = false;
        sync();
      }
    }
    input.oninput = sync;
    form.onsubmit = e => {
      e.preventDefault();
      const text = input.value.trim();
      if (!text || loading) return;
      if (attempt?.text !== text || attempt.replyTo !== replyTo)
        attempt = { action: "comment", text, replyTo,
          requestId: Array.from(crypto.getRandomValues(new Uint32Array(4))).join("-") };
      load(attempt);
    };
    cancel.onclick = () => reply(null);
    refresh.onclick = () => load();
    dialog.querySelector("[data-close]").onclick = () => dialog.close();
    dialog.onclose = () => { review = false; dialog.remove(); };
    review = true;
    document.body.append(dialog);
    dialog.showModal();
    load();
  }
  function refreshResult() {
    const comments = article.querySelector("[data-comments]");
    if (comments) comments.textContent = commentsLabel();
    const node = article.querySelector("[data-result-share]");
    if (!node) return;
    node.textContent = stats.peers?.length
      ? "Сравнение с друзьями · " + stats.peers.length
      : shareLabel(myPath());
  }
  async function loadStats() {
    if (guest) return;
    const id = idOf(index),
      stamp = generation,
      seq = ++statsRequest;
    if (localPreview) {
      const a = stored(index),
        path = a.map((v) => v.bit).join("");
      stats = {
        commentCount: localComments(id).length,
        counts: a.length === 4 ? { [path]: 1 } : {},
        medians: {},
        peers: [],
      };
      refreshResult();
      return;
    }
    const token = invite[id];
    try {
      const data = await request({ action: "stats", id, invite: token });
      if (stamp !== generation || seq !== statsRequest) return;
      stats = data;
      if (data.peers.length) delete invite[id];
      if (data.peers.length && !compared.includes(id)) compared.push(id);
    } catch {
      if (stamp === generation && seq === statsRequest) stats = { error: true };
    }
    if (stamp === generation) refreshResult();
  }
  function restore(i) {
    const defs = decisions(hands[i]);
    return stored(i).map((a, p) => ({
      ...defs[p],
      ...a,
      pick: defs[p].options[a.bit],
    }));
  }
  function enter(i, repeat = false) {
    generation++;
    index = i;
    reviewing = repeat && stored(i).length === 4;
    stats = {};
    pending = null;
    answers = repeat ? [] : restore(i);
    updateHeader();
    const points = checkpoints(hands[i]);
    play(
      !answers.length
        ? 0
        : answers.length === 4
        ? hands[i].actions.length - 1
        : points[answers.length]
    );
    loadStats();
  }
  async function saveFirst(answer) {
    const id = idOf(index);
    const payload = {
      action: "answer",
      id,
      phase: answer.phase,
      bit: answer.bit,
      size: answer.size,
      ms: answer.ms,
    };
    let record;
    if (localPreview) {
      const saved = JSON.parse(localStorage.getItem(localKey) || "{}");
      record = saved[id] || { answers: [] };
      if (record.answers.length === answer.phase)
        record.answers.push({
          ...payload,
          at: Date.now(),
          pick: answer.pick,
          grade: grade(id, answer),
        });
      saved[id] = record;
      localStorage.setItem(localKey, JSON.stringify(saved));
    } else {
      ({ record } = await request(payload));
    }
    const savedAnswer = record?.answers?.[answer.phase];
    if (!savedAnswer) throw new Error("Missing saved hand decision");
    // A first answer from another session is immutable. Keep it for statistics,
    // but always explain the move just made before advancing the replay.
    if (savedAnswer.bit === answer.bit && savedAnswer.size === answer.size)
      answer.credited = savedGrade(savedAnswer);
    records[id] = record;
    if (record.answers.length === 4 &&
        (answer.phase < 3 || savedAnswer.bit !== answer.bit || savedAnswer.size !== answer.size))
      reviewing = true;
    updateHeader();
  }
  function compareHTML() {
    if (!stats.peers?.length) return "";
    const mine = restore(index);
    return stats.peers
      .map((peer, n) => {
        const matches = peer.filter(([bit], p) => bit === mine[p].bit).length;
        const label = (p, bit, size) =>
          mine[p].options[bit] + (size ? " " + money(size) : "");
        return `<details class="hf-pair" ${
          n === 0 ? "open" : ""
        }><summary>Друг ${n + 1} · совпало ${matches * 25}%</summary>
      <table><tr><th>Улица</th><th>Ты</th><th>Друг</th></tr>${peer
        .map(
          ([bit, size], p) =>
            `<tr><td>${streets[p]}</td><td>${label(
              p,
              mine[p].bit,
              mine[p].size
            )}</td><td>${label(p, bit, size)}</td></tr>`
        )
        .join(
          ""
        )}</table><small>Первые ответы · без учёта сумм</small></details>`;
      })
      .join("");
  }
  function showDecisionRating() {
    const panel = document.createElement("dialog");
    panel.className = "hf-review hf-ranking";
    panel.setAttribute("aria-label", "Рейтинг и призы");
    panel.innerHTML = `<header><span class="hf-rank-cards" aria-hidden="true"></span>Мои раздачи
      <button data-exit aria-label="Закрыть">×</button></header>
      <div class="hf-rank-heading">Рейтинг и призы
      <button data-info aria-label="Правила рейтинга и призы" aria-expanded="false">i</button></div>
      <div class="hf-rank-date"><span data-week></span><span data-count></span></div>
      <p class="hf-prize-conditions">Для участия в призовом рейтинге нужны <strong>привязка Poker21</strong> и <strong>уровень 3 или выше</strong>.<span data-minimum></span></p>
      <section data-rules hidden>
        <b>Билеты на Турнир недели</b>
        <p>1-е место — билет на 1 000 ₽<br>2–4-е места — каждому билет на 500 ₽</p>
        <p data-formula></p>
        <p data-scale>100 — отлично, 80–99 — хорошо, 65–79 — спорно, 25–64 — ошибка, 0–24 — грубая ошибка. Учитываем ход и размер ставки. В разборе один на один после префлопа сравниваем три сценария.</p>
        <p>Учитываем первые ответы в раздачах, завершённых за указанный период по Москве. Повторы и новые версии подсказок не меняют записанные баллы. В зачёте остаются пройденные раздачи, даже если их позже скрыли.</p>
        <p>При равных баллах выше тот, у кого точнее ответы. При равной точности — тот, кто раньше достиг результата. Билеты распределяются после окончания зачёта.</p>
      </section>
      <div data-results hidden>
        <div class="hf-rank-hero"><div data-kicker></div><b data-place></b>
          <div data-score></div><div data-gap></div></div>
        <div class="hf-rank-head"><span>Место</span><span>Игрок</span><span>Билет</span><span>Баллы</span></div>
        <ol></ol>
      </div>
      <div role="status" aria-live="polite"></div>
      <button data-more hidden></button>
      <button data-period hidden>Итоги прошлого зачёта</button>`;
    const el = selector => panel.querySelector(selector);
    const list = el("ol"), more = el("[data-more]"), period = el("[data-period]");
    const number = n => n.toLocaleString("ru-RU", { maximumFractionDigits: 2 });
    const score = n => n.toLocaleString("ru-RU", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const plural = (n, one, few, many) => {
      const form = new Intl.PluralRules("ru").select(n);
      return form === "one" ? one : form === "few" ? few : many;
    };
    const people = n => n + " " + plural(n, "игрок", "игрока", "игроков");
    const dates = new Intl.DateTimeFormat("ru-RU", { timeZone: "Europe/Moscow", day: "numeric", month: "long" });
    let previous = false, expanded = false, next = 0, count = 0, start;
    function ratingRules(minimum) {
      const legacy = minimum === 1;
      el("[data-minimum]").textContent = legacy ? "" : " Минимум " + minimum + " раздач за период.";
      el("[data-formula]").textContent = legacy
        ? "В этом периоде 67% давала активность и 33% — точность."
        : "70% за качество, 30% за активность. Среднюю оценку умножаем на 0,7. За активность даём 30 баллов, если ты прошёл больше всех раздач, и 15, если вдвое меньше.";
      el("[data-scale]").hidden = legacy;
    }
    ratingRules(5);
    function header(data) {
      const me = data.mine;
      const minimum = data.minimum ?? 5;
      const completed = data.completed || 0;
      ratingRules(minimum);
      count = data.count;
      start = data.week.start;
      const extended = data.week.end - start > 7 * 86400000;
      const range = extended
        ? dates.format(start) + " – " + dates.format(data.week.end - 1)
        : dates.formatRange(new Date(start), new Date(data.week.end - 1));
      el("[data-week]").textContent = range + " · МСК";
      el("[data-count]").textContent = people(count);
      const locked = !previous && data.access && data.access !== "eligible";
      const reason = {
        unlinked: "Привяжи Poker21 в профиле",
        level: "Достигни 3-го уровня",
        unverified: "Обнови профиль Poker21",
      };
      el("[data-kicker]").textContent = locked ? "Призовой рейтинг" : previous ? "Твой итог" : "Твой результат";
      el("[data-place]").textContent = me ? me.rank + " место" : locked || previous ? "Вне зачёта" : completed + " из " + minimum;
      el("[data-score]").innerHTML = me ? "<b>" + score(me.points) + "</b> из 100 баллов" :
        previous ? "Вне зачёта" : locked ? reason[data.access] : "До зачёта ещё " + (minimum-completed) + " " + plural(minimum-completed,"раздача","раздачи","раздач");
      el("[data-gap]").textContent = locked ? "Решения сохраняются" : !me ? "" : previous
        ? me.ticket ? "Билет на " + number(me.ticket) + " ₽" : "Зачёт завершён"
        : me.ticket ? "Билет на " + number(me.ticket) + " ₽"
        : me.gap ? "↗  До приза — " + score(me.gap) + " балла"
        : "По баллам наравне с 4-м местом";
      el(".hf-rank-head").hidden = !count;
      el("[data-results]").hidden = false;
    }
    function append(row) {
      const item = document.createElement("li");
      item.classList.toggle("hf-ranking-self", row.self);
      item.innerHTML = '<b></b><span></span><small></small><em></em><strong></strong>';
      item.querySelector("b").textContent = row.rank;
      item.querySelector("span").textContent = row.self ? "Ты" : row.name;
      item.querySelector("strong").textContent = score(row.points);
      item.querySelector("small").textContent = row.total + " " + plural(row.total, "решение", "решения", "решений") + " · " + number(100*row.hits/row.total) + "/100";
      if (row.ticket) item.querySelector("em").textContent = number(row.ticket) + " ₽";
      list.append(item);
    }
    async function load() {
      more.hidden = true;
      period.disabled = true;
      el("[role=status]").textContent = "Загружаем рейтинг…";
      try {
        do {
          const data = await request({ action: "leaderboard", offset: next, previous });
          if (!panel.open) return;
          if (!next || start !== data.week.start) {
            list.replaceChildren();
            if (next) { next = 0; continue; }
            header(data);
          }
          data.rows.forEach(append);
          next = data.next;
        } while (expanded && next != null);
        el("[role=status]").textContent = count ? "" : "Пока нет участников призового рейтинга";
        more.hidden = count <= 8;
        more.textContent = expanded ? "Свернуть  ⌃" : "Все " + people(count) + "  ⌄";
        period.hidden = false;
      } catch {
        el("[role=status]").textContent = "Не удалось загрузить рейтинг";
        more.hidden = false;
        more.textContent = "Повторить";
      } finally {
        period.disabled = false;
      }
    }
    more.onclick = () => {
      if (next == null || !expanded && list.children.length) {
        expanded = !expanded;
        list.classList.toggle("expanded", expanded);
      }
      if (next != null) return load();
      more.textContent = expanded ? "Свернуть  ⌃" : "Все " + people(count) + "  ⌄";
    };
    period.onclick = () => {
      previous = !previous;
      period.textContent = previous ? "Вернуться к текущему зачёту" : "Итоги прошлого зачёта";
      next = 0;
      expanded = false;
      list.classList.remove("expanded");
      list.replaceChildren();
      el("[data-results]").hidden = true;
      el("[data-week]").textContent = el("[data-count]").textContent = "";
      panel.scrollTop = 0;
      load();
    };
    el("[data-info]").onclick = e => {
      const rules = el("[data-rules]");
      rules.hidden = !rules.hidden;
      e.currentTarget.setAttribute("aria-expanded", String(!rules.hidden));
    };
    el("[data-exit]").onclick = () => panel.close();
    const nested = review;
    const resume = !nested && !paused && article.querySelector("[data-pause]");
    if (resume) clearTimeout(timer);
    panel.onclose = () => {
      review = nested;
      panel.remove();
      if (resume && !feed.hidden) play(cursor);
    };
    review = true;
    document.body.append(panel);
    panel.showModal();
    if (guest || localPreview) {
      el("[data-rules]").hidden = false;
      el("[data-info]").setAttribute("aria-expanded","true");
      el("[role=status]").textContent = "Войди в клуб, чтобы участвовать в рейтинге.";
    } else load();
  }
  async function progressPanel() {
    if (!guest && !localPreview) {
      const stamp = generation;
      const btn = feed.querySelector("[data-progress]");
      if (btn.disabled) return;
      btn.disabled = true;
      btn.textContent = "Загрузка…";
      try {
        const data = await request({ action: "list" });
        if (stamp !== generation) return;
        if (busy) return updateHeader();
        applyList(data);
      } catch {
        if (stamp === generation) btn.textContent = "Повторить ↻";
        return;
      } finally {
        btn.disabled = false;
      }
      if (order.includes(index)) updateHeader();
      else btn.textContent = "Раздачи ☰";
    }
    const dialog = document.createElement("dialog");
    dialog.className = "hf-review hf-library";
    const resume = !pending && !paused && article.querySelector("[data-pause]");
    if (resume) clearTimeout(timer);
    let jump = null,
      repeat = false;
    function draw() {
      const complete = order.filter((i) => stored(i).length === 4);
      const streetScores = streets.map(() => ({ sum: 0, count: 0 }));
      let agree = 0,
        measured = 0,
        majority = 0,
        eligible = 0,
        attacks = 0;
      for (const i of complete)
        stored(i).forEach((a, p) => {
          const credit = savedGrade(a);
          if (credit !== null) {
            measured++;
            agree += credit / 100;
            streetScores[p].sum += credit;
            streetScores[p].count++;
          }
          if (a.size) attacks++;
          const c = counts(i, p);
          c[a.bit]--;
          const total = c.reduce((x, y) => x + y, 0);
          if (total > 0 && Math.max(...c) > total / 2) {
            eligible++;
            majority += Number(c[a.bit] > total / 2);
          }
        });
      const remaining = order.length - complete.length;
      dialog.innerHTML = `<header><strong>Мои раздачи</strong><button data-dismiss aria-label="Закрыть">×</button></header>
      <p>Здесь собраны реальные раздачи игроков Poker21. Имена участников записи скрыты. После твоего ответа игра продолжается по записи.</p>
      ${guest ? "<p>Советы доступны после каждого хода. Войди в клуб, чтобы сохранять прогресс и статистику.</p>" : `<div class="hf-tally"><b>${completedToday()}<small>Сегодня</small></b><b>${
        complete.length
      }<small>Пройдено</small></b><b>${remaining}<small>Осталось</small></b></div>
      <p>${
        localPreview
          ? "Предпросмотр · ответы только на этом устройстве"
          : "Первые ответы видны под твоим ником · день по Москве"
      }</p>
      <button class="hf-rank-link" data-ranking>Рейтинг и призы</button>
      <details><summary>Моя статистика</summary>
      <p>Средняя оценка · ${
        measured ? percent(agree, measured) : "—"
      }</p>
      ${measured ? `<p>${streetScores.map(({sum, count}, phase) =>
        streets[phase] + " · " + (count ? Math.round(sum / count) + "/100" : "—")
      ).join("<br>")}</p>` : ""}
      <p>С большинством · ${
        eligible ? percent(majority, eligible) : "нет данных"
      }<br>Ставки и рейзы · ${
        complete.length ? percent(attacks, complete.length * 4) : "—"
      }</p>
      ${
        percentile == null
          ? ""
          : `<p>Ты чаще ставишь и повышаешь, чем ${percentile}% других игроков.</p>`
      }
      <p>Учитываем завершённые раздачи. Для большинства нужно больше половины голосов других игроков на улице. За ход можно получить от 0 до 100 баллов. Учитываем только первый ответ.</p></details>
      <p>🔥 Спорная — хотя бы на одной улице от 10 ответов и не больше 55% за один ход.</p>`}
      ${
        admin
          ? `<details><summary>Публикация раздач</summary><p>Показывать в ленте клуба</p>${catalogOrder
              .map(
                (i) =>
                  `<label><input data-public="${i}" type="checkbox" ${
                    order.includes(i) ? "checked" : ""
                  }> №${hands[i].number} · ${hands[i].hole} · ${hands[i].stage || "Кеш"} · ${
                    hands[i].date
                  } ${hands[i].time} МСК</label>`
              )
              .join("")}</details>`
          : ""
      }
      <div role="status"></div>
      ${order
        .map(
          (i) =>
            `<div class="hf-entry"><button data-go="${i}"><time datetime="${hands[i].startedAt}">№${hands[i].number} · ${hands[i].date}, ${hands[i].time} МСК</time><strong>${
              hands[i].hole
            } · ${hands[i].stage || "Кеш"}</strong><span>${status(i)}${
              controversial(i) ? " 🔥 Спорная" : ""
            }${
              compared.includes(idOf(i)) ? " · Сравнение" : ""
            }</span></button>${
              stored(i).length === 4
                ? `<button data-replay="${i}">↻ Повтор</button>`
                : ""
            }</div>`
        )
        .join("")}`;
    }
    draw();
    review = true;
    dialog.onclick = (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      if (b.hasAttribute("data-ranking")) return showDecisionRating();
      if (!b.hasAttribute("data-dismiss")) {
        repeat = b.hasAttribute("data-replay");
        jump = Number(b.dataset.go ?? b.dataset.replay);
      }
      dialog.close();
    };
    dialog.onchange = async (e) => {
      const input = e.target;
      if (!input.hasAttribute("data-public")) return;
      const i = +input.dataset.public,
        enabled = input.checked;
      const note = dialog.querySelector("[role=status]");
      note.textContent = "Сохраняем…";
      dialog.querySelectorAll("input").forEach((el) => (el.disabled = true));
      try {
        await request({ action: "publish", id: idOf(i), enabled });
        if (!dialog.open) return;
        order = catalogOrder.filter((v) => v === i ? enabled : order.includes(v));
        const scroll = dialog.scrollTop;
        draw();
        dialog.querySelector("input").closest("details").open = true;
        dialog.querySelector("[role=status]").textContent = "Сохранено";
        dialog.scrollTop = scroll;
      } catch {
        input.checked = !enabled;
        note.textContent = "Не удалось сохранить. Попробуй ещё раз.";
        dialog.querySelectorAll("input").forEach((el) => (el.disabled = false));
      }
    };
    dialog.onclose = () => {
      review = false;
      dialog.remove();
      if (jump != null) enter(jump, repeat);
      else if (!order.length) emptyFeed();
      else if (!order.includes(index)) enter(order[0]);
      else {
        updateHeader();
        if (resume && !feed.hidden && article.querySelector("[data-pause]"))
          play(cursor);
      }
    };
    document.body.append(dialog);
    dialog.showModal();
  }
  function percent(count, total) {
    if (!total) return "—";
    return (
      ((100 * count) / total).toLocaleString("ru-RU", {
        maximumFractionDigits: 1,
      }) + "%"
    );
  }
  function myPath() {
    return answers.map((a) => a.bit).join("");
  }
  function potBreakdown(h) {
    const { pot, villain, excess, awards } = settlement(h);
    const lines = [];
    if (excess) lines.push(
      "Вложено " + money(pot + excess) + ". Возврат сверх стека героя — " +
      money(excess) + " (игрок «" + names[villain] + "»)."
    );
    lines.push("Банк к розыгрышу — " + money(pot) + ".");
    if (h.commission != null) {
      lines.push("Комиссия — " + money(h.commission) + ".");
      if (h.fee > h.commission) lines.push("Ещё " +
        money(h.fee - h.commission) + " удержано без пояснения в записи.");
    } else if (h.fee) lines.push("Удержано " + money(h.fee) + ".");
    for (const { seat, amount } of awards)
      lines.push(names[seat] + " · выплата из банка " + money(amount) + ".");
    return '<details class="hf-payout"><summary>Как распределился банк</summary><p>' +
      lines.join("</p><p>") + "</p></details>";
  }
  function recap() {
    const h = hands[index];
    const panel = document.createElement("dialog");
    panel.className = "hf-review";
    const mine = myPath(),
      firstPath = guest ? mine : stored(index).map(a => a.bit).join(""),
      total = branch("");
    const reviewHand = recapLesson(h,answers);
    panel.classList.add("hf-recap");
    panel.setAttribute("aria-label", "Разбор раздачи");
    panel.innerHTML = `<header>Разбор раздачи<button data-close aria-label="Закрыть" autofocus>×</button></header>
    <section class="hf-final">
      <strong>№${h.number} · ${h.hole} &nbsp; / &nbsp; ${h.board}</strong>
      <table><thead><tr><th>Улица</th><th>Ты</th><th>Совет</th><th>Хиро</th></tr></thead>
      <tbody>${reviewHand.rows.map(r=>`<tr class="${r.phase===reviewHand.keyPhase?"hf-focus":""}"><td>${streets[r.phase]}</td><td>${r.chosen}</td><td>${r.preferred}</td><td>${r.recorded}</td></tr>`).join("")}</tbody></table>
      <div class="hf-personal"><b>${reviewHand.focus}</b>${reviewHand.personal}</div>
      <strong>${h.enemy ? "Соперник · "+h.enemy : "Соперник скрыл карты"}</strong>
      <p>${h.reason}</p><div class="hf-remember"><b>Главный вывод</b>${reviewHand.summary}</div>
    </section>
    <small ${!total && !guest && !localPreview ? "hidden" : ""}>${
      guest ? "Гостевой режим" : localPreview
        ? "На устройстве"
        : "Завершили · " + total + " · включая тебя"
    }</small>${compareHTML()}
    <div class="hf-match" aria-live="polite"></div>
    <p>При сравнении с другими игроками смотрим только на ход. В рейтинге важен и размер ставки. На флопе сравниваем ответы тех, кто выбрал тот же ход на префлопе. Дальше считаем так же.</p>
    <div class="hf-controls"><span>Выбери ход, чтобы увидеть игроков</span><button data-mine>Мои ответы</button></div>
    <div class="hf-tree"></div>
    ${potBreakdown(h)}
    <details><summary>Размеры ставок и рейзов</summary><div class="hf-medians"></div></details>
    <details><summary>Обсудить с друзьями</summary><strong>${
      (h.story || scripts[index]).discussion
    }</strong><textarea readonly></textarea><button data-copy>Скопировать</button></details><button>Закрыть</button>`;
    panel.querySelector("[data-close]").onclick = () => panel.close();
    const tree = panel.querySelector(".hf-tree");
    const reset = panel.querySelector("[data-mine]");
    reset.onclick = () => show(mine);
    function show(path) {
      shown = path;
      reset.disabled = path === mine;
      const matches = branch(path);
      panel.querySelector(".hf-match").innerHTML = `<b>${percent(
        matches,
        total
      )}</b><div>${matches} из ${total}<br>${
        path === mine ? "сыграли как ты на всех улицах" : "выбрали эти ходы"
      }</div>`;
      if (total < 2) {
        panel.querySelector(".hf-match").hidden = !total;
        panel.querySelector(".hf-match").textContent = shareLabel(path);
        panel.querySelector(".hf-controls").hidden = firstPath === mine;
        panel.querySelector(".hf-match + p").textContent =
          "Твои решения и действия игрока в записи";
      }
      tree.innerHTML = answers
        .map((a, i) => {
          const prefix = path.slice(0, i),
            count = branch(prefix);
          const selected = branch(prefix + path[i]);
          return `<section><div><b>${streets[i]}</b><span>${
            total > 1 ? selected + " из " + count : ""
          }</span></div>
        ${a.options
          .map((o, j) => {
            const share = total < 2 ? "" : percent(branch(prefix + j), count);
            return `<button data-way="${i}" data-bit="${j}" aria-pressed="${
              path[i] === String(j)
            }" class="${
              mine[i] === String(j) ? "mine" : ""
            }">${o}<b>${share}</b></button>`;
          })
          .join("")}
        <div class="hf-record"><strong>Ты · ${a.pick.toLowerCase()}${
            a.size ? " " + money(a.size) : ""
          }</strong><span>${heroMove(a)}</span></div>
          <p class="hf-street-tip"><strong>${coachName}</strong> ${coachAdvice(a)}</p>
          ${selected ? `<button class="hf-who" data-voters="${prefix + path[i]}" aria-expanded="false">Кто выбрал «${a.options[+path[i]]}» · ${selected}</button>
          <div class="hf-voters" hidden aria-live="polite"></div>` : ""}</section>`;
        })
        .join("");
      if (total < 2 && firstPath === mine)
        tree.querySelectorAll("[data-way]").forEach((button) => button.remove());
      panel.querySelector(".hf-medians").innerHTML = answers
        .map((a, i) =>
          total > 1 && typicalSize(a, path.slice(0, i))
            ? `<p>${streets[i]} · медиана ${
                a.raise ? "рейза" : "ставки"
              } <strong>${money(typicalSize(a, path.slice(0, i)))}</strong>${
                a.size ? " · твоя сумма " + money(a.size) : ""
              }</p>`
            : ""
        )
        .join("");
      panel.querySelector(".hf-medians").parentElement.hidden =
        !panel.querySelector(".hf-medians").textContent;
    }
    async function showVoters(button) {
      const box = button.nextElementSibling;
      const path = button.dataset.voters;
      box.hidden = !box.hidden;
      button.setAttribute("aria-expanded", String(!box.hidden));
      if (box.hidden || box.childElementCount) return;
      const more = document.createElement("button");
      box.append(more);
      let offset = 0;
      async function loadPage() {
        more.disabled = true;
        more.textContent = "Загружаем игроков…";
        try {
          const data = localPreview
            ? { voters: firstPath.startsWith(path) ? [{ self: true }] : [], next: null }
            : await request({ action: "voters", id: idOf(index), path, offset });
          if (!box.isConnected) return;
          for (const voter of data.voters) {
            const row = document.createElement("span");
            row.textContent = voter.self ? "Ты" : voter.name || "Игрок без ника";
            if (voter.self) row.className = "hf-self";
            box.insertBefore(row, more);
          }
          if (data.next != null) {
            offset = data.next;
            more.textContent = "Показать ещё";
          } else {
            more.remove();
            if (!box.childElementCount) box.textContent = "Список пока недоступен";
          }
        } catch {
          more.textContent = "Не удалось загрузить. Повторить";
        } finally {
          more.disabled = false;
        }
      }
      more.onclick = loadPage;
      await loadPage();
    }
    tree.onclick = (e) => {
      const who = e.target.closest("[data-voters]");
      if (who) return showVoters(who);
      const b = e.target.closest("[data-way]");
      if (!b) return;
      const i = Number(b.dataset.way);
      show(shown.slice(0, i) + b.dataset.bit + shown.slice(i + 1));
      const section = tree.children[i];
      section.querySelector('[data-way][aria-pressed="true"]')?.focus({ preventScroll: true });
      const voters = section.querySelector("[data-voters]");
      if (voters) showVoters(voters);
    };
    let shown = mine;
    show(mine);
    const field = panel.querySelector("textarea");
    field.value = [
      h.hole + " · " + h.board,
      ...answers.map((a, i) => streets[i] + " — " + a.actual),
      (hands[index].story || scripts[index]).discussion,
    ].join("\n");
    panel.querySelector("[data-copy]").onclick = async (e) => {
      try {
        await navigator.clipboard.writeText(field.value);
        e.target.textContent = "Скопировано";
      } catch {
        field.select();
        e.target.textContent = "Выделено";
      }
    };
    panel.querySelector(":scope > button:last-child").onclick = () =>
      panel.close();
    panel.onclose = () => {
      review = false;
      panel.remove();
    };
    review = true;
    document.body.append(panel);
    panel.showModal();
  }

  function play(at = 0) {
    clearTimeout(timer);
    paused = false;
    cursor = at;
    if (!at) answers = [];

    const h = hands[index],
      positions = layouts[h.stacks.length];
    const choice = at === h.actions.length - 1;
    const state = frame(h, at, money);
    const {
      players,
      bb,
      pot,
      phase,
      actor,
      code,
      amount,
      villain,
      excess,
      points,
      ask,
      facing,
      callPrice,
    } = state;
    const story = h.story || scripts[index];
    pending = state.pending;
    if (ask) {
      pending.excess = excess;
      pending.started = performance.now();
      pending.snapshot = position(idOf(index), phase).snapshot;
      // Only already visible moves on this street, never a future response.
      const prefix = h.actions.slice(0, at + 1);
      const streetMoves = prefix
        .slice(prefix.findLastIndex(([, c]) => c === 94) + 1)
        .reverse();
      const prior =
        streetMoves.find(
          ([i, c]) =>
            i > 0 && (facing ? [3, 5, 20].includes(c) : [2, 17].includes(c))
        ) || streetMoves.find(([i, c]) => i > 0 && [2, 17, 19].includes(c));
      pending.opposingMove = prior
        ? names[prior[0]] + " · " + players[prior[0]].status
        : "Ты ходишь первым";
    }
    const comparison = answers[phase];
    const highlight = points[phase] + 1 === at;
    const actionText = comparison ? compareMove(comparison) : "";
    const turnBet = ask && phase === 2 && facing && code === 20;
    const message =
      actor >= 0
        ? names[actor] + " · " + players[actor].status
        : code === 92
        ? "Анте по " + money(amount / players.length)
        : streets[phase];
    const roles = seatRoles(h);
    const seats = players
      .map((p, i) => {
        const [x, y] = positions[i],
          winner =
            choice &&
            ((h.outcome >= 0 && i === 0) || (h.outcome <= 0 && i === villain));
        return `<div class="hf-player ${ask && i === 0 ? "hf-turn" : ""} ${
          p.fold ? "fold" : ""
        } ${
          winner || (!choice && (ask ? i === 0 : actor === i)) ? "active" : ""
        }" style="left:${x}%;top:${y}%">
 <img src="./assets/avatar-${faces[i]}-display-v1.webp" alt="">
 ${i && !p.fold && !(choice && i === villain) ? "<em></em>" : ""}
 ${
   roles[i].startsWith("BTN")
     ? '<button type="button" class="hf-dealer" aria-label="Баттон. Показать позиции за столом">D</button>'
     : ""
 }
 <div>${names[i]} <abbr title="${seatDefinitions[roles[i]]}">${
          roles[i]
        }</abbr> <strong>${money(p.stack)}</strong></div>
 <span class="${p.status === "Чек" && !winner ? "hf-check" : ""}">${
          winner ? (h.outcome ? "Победа" : "Делёж") : p.status
        }</span>
 ${
   choice && h.enemy && i === villain && y !== 71
     ? `<section class="hf-show ${y === 10 && x !== 50 ? "top-pair" : x === 50 ? "below" : "beside"}">${cards(
         h.enemy
       )}</section>`
     : ""
 }</div>`;
      })
      .join("");
    const collecting = code === 94 || choice;
    // Antes are already in the middle. Uncalled excess is excluded from pot.
    const streetBets = players.reduce((sum, p) => sum + p.paid, 0);
    const collected = choice ? pot : pot + excess - streetBets;
    const chips = players
      .map((p, i) => {
        const paid = code === 94 ? p.previous : p.paid;
        if (!paid) return "";
        const [x, y] = positions[i];
        const bx = y === 10 ? x : x === 50 ? 50 : x < 50 ? 18 : 82;
        const by = y === 10 ? 29 : y < 50 ? 41 : y === 90 ? 62 : 61;
        if (collecting)
          return [0, 1, 2]
            .map(
              (n) =>
                `<i class="hf-chip" style="--x:${bx}%;--y:${by}%;--n:${n}"></i>`
            )
            .join("");
        return `<div class="hf-bet ${
          p.fold ? "dead" : ""
        }" style="left:${bx}%;top:${by}%" aria-label="${names[i]} · ${money(
          paid
        )}"><i class="hf-chip"></i>${money(paid)}</div>`;
      })
      .join("");

    const format =
      h.mode === "cash"
        ? '<span class="hf-cash">Кеш</span>'
        : `<button class="hf-mtt" data-stage>Турнир</button> <strong>${
            /^\d+ стол(?:а|ов)$/.test(h.stage) ? "осталось " : ""
          }${h.stage}</strong>`;
    feed.querySelector(".hf-counter").textContent = (order.indexOf(index) + 1) + " из " + order.length;
    source.querySelector(".hf-street").textContent = streets[phase];
    const formatSlot = source.querySelector(".hf-format");
    if (formatSlot.dataset.hand !== idOf(index)) {
      formatSlot.innerHTML = format;
      formatSlot.dataset.hand = idOf(index);
    }
    article.innerHTML = ` <h2>${
   choice
     ? h.outcome === 0
       ? "Банк поделили"
       : h.outcome > 0
       ? "Победа героя"
       : "Соперник выиграл"
     : ask
     ? ""
     : !phase
     ? story.hook
     : highlight
     ? "Ход в записи"
     : message
 }</h2>
 <div class="hf-stage ${!phase ? "fast" : ""} ${
      code === 94 ? "deal" : ""
    }"><div class="hf-table"></div>
 <div class="hf-board">
 ${choice ? "" : `<div class="hf-collected">Банк <i class="hf-chip" aria-hidden="true"></i>${money(collected)}</div>`}
 <div class="hf-total"><small>${
   choice ? "Банк" : excess ? "Доступно" : "Общий"
 }</small><strong>${money(pot)}</strong></div><div>${h.board
      .split(" ")
      .map((card, i) =>
        phase && i < phase + 2 ? cards(card) : '<b class="hf-slot"></b>'
      )
      .join("")}</div></div>
 ${seats}${
      choice && h.enemy && positions[villain][1] === 71
        ? `<section class="hf-show hf-low-show" style="left:${
            positions[villain][0] === 13 ? 28.5 : 71.5
          }%">${cards(h.enemy)}</section>`
        : ""
    }<div class="hf-hole">${cards(h.hole)}</div>${chips}</div>
 <div class="hf-decision">${
   choice
     ? `<p>${h.reason}<br><span data-result-share>${shareLabel(
         myPath()
       )}</span></p><button data-recap>Разбор раздачи</button><button data-next>Дальше ↑</button>${guest ? "" : `<button data-comments>${commentsLabel()}</button>`}<button data-share-hand><svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.8 3.4c.4.3.4.9.3 1.6l-3 15c-.2 1.1-.9 1.4-1.9.8l-7-5.2c-.7-.5-.6-1 .1-1.7l7-6.5c.4-.4.1-.7-.4-.4l-9.6 6.1c-.6.4-1.1.4-1.8.2l-4-1.3c-1-.4-1-1.1.2-1.6L20 3.3c.8-.3 1.4-.2 1.8.1Z"/></svg>${guest ? "Поделиться в Telegram" : "Поделиться"}</button>`
     : ask
     ? `<p class="hf-question"><small>${
         turnBet
           ? names[actor] + " ставит " + money(amount) + " на тёрне"
           : !phase
           ? guest ? "Гостевой режим · ответы не сохраняются" : ""
           : answers[phase - 1]?.pick === "Пас"
           ? `Твой пас учтён. ${heroMove(answers[phase - 1])}`
           : position(idOf(index),phase).replay.reminder
       }</small><strong>${story.questions[phase]}</strong></p>${pending.options
         .map(o => {
           const label = o === "Колл" ? "Колл " + money(callPrice) : o;
           return `<button data-hf-choice="${o}">${label}</button>`;
         })
         .join("")}`
     : `<p>${!phase ? '<span class="hf-origin">Реальная раздача игроков Poker21</span>' : ""}${
         highlight
           ? actionText
           : !phase || actor > 0
           ? message
           : players.filter((p) => !p.fold).length +
             " в игре · " +
             streets[phase]
       }</p><button data-pause>Ⅱ Пауза</button><button data-river>${
         answers.length === 4 ? "К итогу" : "К решению"
       } »</button>`
 }</div>
 <footer><button data-prev>↑</button><button data-repeat>↻ Повтор</button>Свайп вверх<button data-next>↓</button></footer>`;
    if (choice) {
      const { awards } = settlement(h);
      timer = setTimeout(() => {
        article.querySelectorAll(".hf-stage > .hf-chip").forEach((el) => el.remove());
        for (const { seat: i, amount: payout } of awards) {
          const seat = article.querySelectorAll(".hf-player")[i];
          seat.querySelector("strong").textContent = money(
            players[i].stack + payout
          );
          seat.querySelector("span").textContent = "+" + money(payout);
          for (let n = 0; n < 3; n++) {
            const chip = document.createElement("i");
            chip.className = "hf-chip hf-award";
            chip.style.cssText =
              "--x:" +
              positions[i][0] +
              "%;--y:" +
              positions[i][1] +
              "%;--n:" +
              n;
            article.querySelector(".hf-stage").append(chip);
          }
        }
        article.querySelector(".hf-board small").textContent = h.fee
          ? "До удержаний"
          : "БАНК";
      }, 1050);
    }
    if (!ask && !choice)
      timer = setTimeout(
        () => {
          if (!feed.hidden) play(at + 1);
        },
        !phase
          ? highlight
            ? 740
            : 270
          : highlight
          ? 1450
          : code === 94
          ? 800
          : amount
          ? 760
          : 420
      );
  }
  async function submitAnswer(pick, size = null) {
    const answer = {
      ...pending,
      pick,
      size,
      bit: pending.options.indexOf(pick),
    };
    answer.ms = Math.max(
      0,
      Math.min(86400000, Math.round(performance.now() - answer.started))
    );
    // Replayed streets are practice. Only submit the first unanswered street.
    if (!guest && !reviewing && answer.phase >= stored(index).length) {
      busy = true;
      const decision = article.querySelector(".hf-decision");
      decision.innerHTML = '<p role="status">Сохраняем ответ…</p>';
      try {
        await saveFirst(answer);
      } catch {
        decision.innerHTML =
          '<p role="alert">Ответ не сохранён</p><button data-retry>Повторить</button><button data-cancel>К решению</button>';
        decision.querySelector("[data-retry]").onclick = () =>
          submitAnswer(pick, size);
        decision.querySelector("[data-cancel]").onclick = () => play(cursor);
        return;
      } finally {
        busy = false;
      }
    }
    answers[answer.phase] = answer;
    explain(answer);
  }
  function chooseSize() {
    const { min, max, pot, raise, high, allIn } = pending;
    const values = raise
      ? [min, Math.round(high * 2.5), high * 3, high * 4]
      : [3, 2, 4 / 3, 1].map((d) => Math.round(pot / d));
    const labels = raise
      ? ["Мин.", "2,5×", "3×", "4×"]
      : ["⅓", "½", "¾", "Банк"];
    const sizes = new Map();
    values.forEach((value, i) => {
      if (value >= min && value < max && !sizes.has(value))
        sizes.set(sizeFromBB(idOf(index),pending.phase,bbNumber(value)), labels[i]);
    });
    sizes.set(max, allIn ? "Олл-ин" : "Макс.");
    const compact =
      sizes.size === 5 &&
      [...sizes.keys()].some((n) => bbNumber(n).length >= 6);
    const decision = article.querySelector(".hf-decision");
    pending.original = decision.innerHTML;
    decision.innerHTML = `<div class="hf-size-tools"><button data-cancel-size>‹ Назад</button><strong>${
      raise ? "Рейз до" : "Ставка"
    }${
      compact ? " · ББ" : ""
    }</strong><button data-custom-size>Своя ✎</button></div>
    <div class="hf-quick" style="--count:${sizes.size}">${Array.from(
      sizes,
      ([value, label]) =>
        `<button data-quick="${value}">${label}<strong>${
          compact ? bbNumber(value) : money(value)
        }</strong></button>`
    ).join("")}</div>`;
  }
  function customSize() {
    const { min, max, pot, phase, raise, paid, high } = pending;
    const panel = document.createElement("dialog");
    panel.className = "hf-review hf-sizing";
    panel.innerHTML = `<small>${streets[phase]} · Банк ${money(pot)}</small>
      <h3>${raise ? "Рейз до какой суммы?" : "Сколько поставишь?"}</h3>
      <label>${
        raise
          ? "Всего за улицу в ББ · уже внесено " + money(paid)
          : "Сумма ставки в ББ"
      }
      <input inputmode="decimal" autocomplete="off" maxlength="14" placeholder="Сумма в ББ"></label>
      <input type="range" aria-label="Сумма в ББ" min="${
        min / bigBlind()
      }" max="${max / bigBlind()}" step="any">
      <p>От ${money(min)} до ${money(max)} · с учётом стеков</p>
      <output aria-live="polite"></output>
      <footer><button data-back>Назад</button><button data-submit>Подтвердить</button></footer>`;
    const [field, slider] = panel.querySelectorAll("input");
    const submit = panel.querySelector("[data-submit]");
    function read() {
      const value = sizeFromBB(idOf(index), phase, field.value);
      const valid = value != null;
      submit.disabled = !valid;
      if (valid) slider.value = value / bigBlind();
      panel.querySelector("output").textContent = valid
        ? raise
          ? "Доплатить " +
            money(value - paid) +
            " · повышение на " +
            money(value - high)
          : percent(value, pot) + " банка"
        : "Укажи сумму в допустимом диапазоне";
      return valid ? value : null;
    }
    function set(n) {
      field.value = bbNumber(n);
      read();
    }
    field.oninput = read;
    slider.oninput = () => set(Number(slider.value) * bigBlind());
    panel.querySelector("[data-back]").onclick = () => panel.close();
    submit.onclick = () => {
      const value = read();
      if (value !== null) {
        panel.close();
        submitAnswer(raise ? "Рейз" : "Ставка", value);
      }
    };
    panel.onclose = () => {
      review = false;
      panel.remove();
    };
    set(Math.min(max, Math.max(min, Math.round(raise ? high * 2.5 : pot / 2))));
    document.body.append(panel);
    review = true;
    panel.showModal();
  }
  function heroMove({ actual, amount }) {
    const suffix = amount ? (actual === "Рейз" ? " до " : " ") + money(amount) : "";
    return "Хиро — " + actual.toLowerCase() + suffix;
  }
  function compareMove(answer) {
    const { pick, size } = answer;
    return "Ты — " + pick.toLowerCase() + (size ? " " + money(size) : "") +
      " · " + heroMove(answer);
  }
  const coachAvatar =
    '<img src="./assets/home-news-pokermanki-thumb-v1.webp" alt="">';
  const coachName = "Совет от ПокерМанки";
  function coachAdvice(answer) {
    const rule = evaluate(idOf(index), answer);
    const score = answer.credited ?? savedGrade(answer) ?? rule.points;
    const previous = score !== rule.points ? "При первом ответе " + score + "/100. Сейчас " : "";
    return previous + rule.points + "/100 · " + explainDecision(idOf(index), answer, rule).short;
  }
  function mountDecisionAnalysis(panel, answer, rule, lesson) {
    const details = panel.querySelector(".hf-math");
    details.ontoggle = () => {
      if (!details.open || details.querySelector("section")) return;
      const body = document.createElement("section");
      details.append(body);
      body.textContent = "Считаем варианты…";
      setTimeout(() => {
        if (!panel.isConnected) return;
        try {
          const s = answer.snapshot;
          const engine = window.handFeedAnalysis;
          const model = engine.analyze(s);
          const signed = n => (n > 0 ? "+" : "") + money(n);
          if (s.riverBehind) {
            const {seat,bettor,fold,call} = s.riverBehind;
            body.innerHTML = `<p>EV колла против ставки ${bettor} в ББ. Пас даёт 0 ББ.</p>
              <table><thead><tr><th>${bettor}</th><th>${seat} пас</th><th>${seat} колл</th></tr></thead>
              <tbody>${rule.cases.map(c=>`<tr><td>${c.name}</td><td>${signed(c.foldEV)}</td><td>${signed(c.callEV)}</td></tr>`).join("")}</tbody></table>
              <p>При пасе ${seat} банк после колла ${money(s.pot+s.call)}, при колле — ${money(s.pot+2*s.call)}. Учтены делёжки и занятые карты. Рейзы и комиссия исключены.</p>
              <details class="hf-ranges"><summary>Какие руки учтены?</summary>
              <small>${bettor} · основа и дополнительные руки</small><div>${s.ranges}</div>
              <small>Вес основы при смешивании с полным набором — 80%, 40% и 0%. Это предположения.</small>
              <small>${seat} · пас</small><div>${fold}</div><small>${seat} · колл</small><div>${call}</div></details>`;
            return;
          }
          const initial = engine.compare(s, {...answer, size:rule.size}, model);
          const targets = initial.rows.filter(row => row.target);
          const selected = rule.size ?? rule.target ?? rule.best?.target ?? rule.range?.example ?? (rule.range?.preferredMin
            ? Math.round((rule.range.preferredMin + rule.range.preferredMax) / 2)
            : targets[Math.floor(targets.length / 2)]?.target);
          const pct = n => percent(n, 1);
          const terminal = s.phase === 3 || s.allin;
          const title = s.call ? "Колл" : "Чек";
          const multi = s.active !== 2;
          const equity = rule.cases.map(scenario =>
            `<tr><td>${scenario.name}</td><td>${pct(scenario.equity)}</td>${rule.source === "hybrid" ? `<td>${signed(scenario.chosen.ev)}</td><td>${signed(scenario.recommendedEv)}</td>` : ""}</tr>`
          ).join("");
          for (const target of [selected, rule.target, rule.best?.target]) {
            if (targets.length && target && !targets.some(row => row.target === target))
              targets.push({ target });
          }
          // Do not offer two options with the same displayed BB value.
          const bySize = new Map(targets.map(r=>[bbNumber(r.target),r]));
          if (selected) bySize.set(bbNumber(selected),{target:selected});
          if (targets.length) targets.splice(0,targets.length,...bySize.values());
          targets.sort((a,b) => a.target - b.target);
          body.innerHTML = `
            <p><b>${gradeLabels[rule.points]} · ${rule.points}/100</b></p>
            ${rule.source === "hybrid" ? `<small>EV — средний результат в ББ. Сравнение с ходом «${lesson.preferred}»${rule.target && lesson.preferred.includes("–") ? " при размере "+money(rule.target) : ""}. Без будущих ставок и ответного рейза.</small>`
              : "<small>Тренерская оценка. Доля банка помогает оценить колл, но не учитывает будущие ставки.</small>"}
            <p>Доля банка учитывает делёжки. В основе диапазона ${rule.combos[0]} комбинаций, в расширенном наборе — ${rule.combos[1]}. Это предположения о руках соперника.</p>
            ${s.call ? `<p>Для колла ${money(s.call)} нужно <b>${pct(s.call/(s.pot+s.call))}</b> доли банка.</p>` : ""}
            <table><thead><tr><th>Соперник</th><th>Доля банка</th>${rule.source === "hybrid" ? "<th>Твой EV</th><th>EV совета</th>" : ""}</tr></thead><tbody>${equity}</tbody></table>
            ${rule.source==="hybrid" ? `<small>Стандартный сценарий весит 50%, два других — по 25%. ${rule.usePrizes ? "Для оценки колла сравниваем выплаты по ICM." :
              rule.within ? "Рекомендованный ход даёт 100 баллов." : rule.gap > 0 ? "Среднее отставание — "+money(rule.gap*s.pot)+" ("+pct(rule.gap)+" банка)." : "При близких результатах учитываем выбор тренера."}
              ${rule.delayedCredit ? "За возможность спровоцировать блеф на следующей улице дан частичный зачёт." : rule.supported && rule.points>rule.basePoints ? "За близость к лучшему ходу в сценарии «"+rule.nearest+"» оценка выросла с "+rule.basePoints+" до "+rule.points+"." : ""}
              ${!rule.within && rule.points===95 && rule.basePoints>95 ? "Для другого действия максимум 95 баллов." : ""}</small>` : ""}
            <details class="hf-ranges"><summary>Какие руки учтены?</summary>
              <small>Основные руки</small><div>${model.scenarios[0].text}</div>
              <small>Дополнительные руки</small><div>${model.scenarios[1].text.slice(model.scenarios[0].text.length).trim()}</div>
              <small>В расчёте автоматически исключены занятые карты. ${multi ? "" : "На ставку сверх банка могут пасовать руки из обеих групп. В агрессивном сценарии вес основной группы уменьшен вдвое."}</small>
            </details>
            ${multi ? "<p>Несколько соперников. Для каждого взят один и тот же диапазон. EV ходов не оцениваем.</p>" : ""}
            ${targets.length ? `
              <small>Эксперимент для стандартного соперника. Изменения не влияют на баллы.</small>
              <label>${answer.raise ? "Рейз до" : "Ставка"}
                <select>${targets.map(row => `<option value="${row.target}" ${row.target === selected ? "selected" : ""}>${money(row.target)}${row.target === rule.size ? " · твоя" : ""}</option>`).join("")}</select>
              </label>
              <label>Общая доля пасов <b data-fold></b><input type="range" min="0" max="100" step="1" value="50"></label>
              <div data-result aria-live="polite"></div>
              <small>Ползунок меняет частоту пасов дополнительных рук. Для ставки сверх банка модель отдельно учитывает пасы в обеих группах.</small>` : ""}
            ${model.icm && rule.cases[0].icmDelta != null ? `<p>ICM · колл относительно паса${model.headsUp ? " в процентах от разницы между первым и вторым призом" : " в единицах выплат"}</p>${rule.cases.map(c=>`<small>${c.name} · ${c.icmDelta>0?"+":""}${model.headsUp ? pct(c.icmDelta) : c.icmDelta.toLocaleString("ru-RU",{maximumFractionDigits:2})}</small>`).join("")}` : ""}
            <small>${model.scenarios[0].exact ? "Перебор карт" : "Оценка по выборке"}. ${terminal ? "" : "После решения считаем до вскрытия без новых ставок. "}EV в ББ от текущего хода, до комиссии. ${s.mode === "mtt" ? "Турнирные выплаты в EV не входят." : ""}</small>
          `;
          if (s.mode === "mtt" && !model.headsUp && !model.icm) {
            const note = document.createElement("p");
            note.textContent = "Для ICM нужны оставшиеся выплаты и стеки всех участников. В этом разборе ICM применяется при колле олл-ина один на один.";
            body.append(note);
          }
          if (!targets.length) return;
          const slider = body.querySelector("input");
          const select = body.querySelector("select");
          function render(manual = false) {
            const size = Number(select.value);
            const view = engine.compare(s, { ...answer, size }, model, manual ? Number(slider.value) / 100 : null);
            const row = view.rows.find(r => r.target === size);
            if (!manual) slider.value = Math.round(row.mix * 100);
            body.querySelector("[data-fold]").textContent = pct(view.fold);
            slider.setAttribute("aria-valuetext", pct(view.fold));
            const delta = row.ev - Math.max(0, view.passive[1]);
            const other = view.passive[1] < 0 ? "пас" : title.toLowerCase();
            const threshold = row.minCall != null ? "Для добора нужно не меньше "+pct(row.minCall)+" коллов."
              : row.threshold == null ? "Даже при максимуме пасов этот ход уступает."
              : row.threshold === 0 ? (row.minFold ? "Хватает заложенных моделью пасов." : "Пасы для этого хода не обязательны.")
              : "Чтобы сравняться, нужно " + pct(row.threshold) + " пасов.";
            body.querySelector("[data-result]").innerHTML =
              `<p>EV · ${row.label} ${money(size)} <b>${signed(row.ev)}</b></p>
              <p>${Math.abs(delta) < s.bb * .01 ? "Ходы близки." : (delta > 0 ? "Выгоднее" : "Менее выгодно") + ", чем " + other + ", на " + money(Math.abs(delta)) + "."} ${threshold}</p>`;
          }
          select.onchange = () => render();
          slider.oninput = () => render(true);
          render();
        } catch (error) {
          console.warn("hand-feed analysis", error);
          body.textContent = "Для этой позиции расчёт недоступен.";
        }
      }, 0);
    };
  }
  function explain(answer) {
    clearTimeout(timer);
    pending = null;
    const { phase, pick, actual, amount } = answer;
    const path = myPath();

    article.querySelector("h2").textContent = answer.opposingMove;
    const describe = (action, n) =>
      action.toLowerCase() +
      (n ? (action === "Рейз" ? " до " : " ") + money(n) : "");
    const moves = `<div class="hf-moves"><span>Ты — ${describe(
      pick,
      answer.size || (pick === "Колл" ? answer.snapshot.call : 0)
    )}</span><span>${heroMove(answer)}</span></div>`;
    const prefix = path.slice(0, -1);
    const typical =
      branch("") > 1 &&
      answer.max &&
      (answer.options.length === 2 || pick === "Рейз")
        ? typicalSize(answer, prefix)
        : null;
    const chosen = answer.size ? money(answer.size) : pick;
    const recorded = amount
      ? (answer.raise ? actual + " " : "") + money(amount)
      : actual;
    if (typical !== null)
      article.querySelector(
        "h2"
      ).innerHTML = `<span class="hf-sizing-result"><span>${
        answer.raise ? "Рейз до" : "Ты"
      }<strong>${chosen}</strong></span><span>${
        answer.raise ? "Мед. рейз" : "Медиана"
      }<strong>${money(
        typical
      )}</strong></span><span>Хиро<strong>${recorded}</strong></span></span>`;
    const rule = evaluate(idOf(index), answer);
    const lesson = explainDecision(idOf(index), answer, rule);
    const points = answer.credited ?? rule.points;
    const mark = (answer.credited == null ? "Тренировка · " : "") + rule.points + "/100" +
      (points !== rule.points ? " · в зачёт "+points : "");
    const feedback = lesson.short;
    article.querySelector(
      ".hf-decision"
    ).innerHTML = `<div class="hf-tip" aria-live="polite"><div class="hf-portrait">${coachAvatar}</div><strong>${coachName}<span class="hf-credit" data-grade="${rule.points}" data-level="${gradeLabels[rule.points]}">${mark}</span></strong>${moves}<div class="hf-thought">${feedback}</div></div><button data-why>Почему?</button><button data-continue disabled>${
      phase === 3 ? "Показать вскрытие" : "Дальше →"
    }</button>`;
    // A second tap on the original action must not dismiss the new tip.
    const next = article.querySelector("[data-continue]");
    setTimeout(() => { next.disabled = false; }, 450);
    article.querySelector("[data-why]").onclick = () => {
      const panel = document.createElement("dialog");
      panel.className = "hf-review hf-coach";
      panel.tabIndex = -1;
      panel.setAttribute("aria-label", "Почему такой ход");
      const s = answer.snapshot;
      const cards = value => value.split(" ").map(card =>
        `<b class="hf-coach-card ${/[♥♦]/.test(card) ? "red" : ""}">${card}</b>`).join("");
      panel.innerHTML = `<div class="hf-coach-title"><div class="hf-portrait">${coachAvatar}</div>
        <div><small>${coachName}</small><strong>${streets[phase]} · №${hands[index].number}</strong></div>
        <b class="hf-coach-score" data-grade="${rule.points}" data-level="${gradeLabels[rule.points]}">${rule.points}/100</b></div>
        <div class="hf-coach-cards">${cards(lesson.cards)}${phase ? '<i></i>'+cards(lesson.situation) : ""}</div>
        <div class="hf-coach-context">${lesson.seat} · Банк ${lesson.pot} · Стек ${lesson.stack} · В игре ${lesson.active}</div>
        ${lesson.history ? `<div class="hf-history">${lesson.history}</div>` : ""}
        <div class="hf-compare"><div><small>Твой ход</small><b>${lesson.chosen}</b></div>
        <div><small>Совет</small><b>${lesson.preferred}</b></div>
        <div><small>Хиро</small><b>${lesson.recorded}</b></div></div>
        <div class="hf-coach-basis"><span class="${rule.borderline ? "borderline" : rule.spread ? "varies" : ""}">${lesson.confidence}</span>${lesson.context ? "<small>"+lesson.context+"</small>" : ""}</div>
        ${lesson.warning ? `<p class="hf-stability">${lesson.warning}</p>` : ""}
        <p>${lesson.read}</p>
        <h3>Почему ${rule.points} из 100?</h3>
        <p>${lesson.reason} ${lesson.detail}</p>
        ${lesson.concise ? `<p class="hf-assessment">${lesson.concise}</p>` : ""}
        ${points !== rule.points ? '<small>В зачёте по правилам периода осталось '+points+'/100.</small>' : ""}
        ${lesson.stability ? `<p class="hf-stability">${lesson.stability}</p>` : ""}
        ${lesson.sizingText ? `<h3>Что меняет размер</h3><p>${lesson.sizingText}</p>` : ""}
        <h3>Когда иначе?</h3>
        ${new Set(lesson.profiles.map(p=>p.move)).size>1 ? `<div class="hf-profile-moves">${lesson.profiles.map(p=>`<div><span>${p.name}</span><b>${p.move}</b></div>`).join("")}</div>` : ""}
        <p>${lesson.alternative}</p>
        ${rule.points===100 ? "" : `<div class="hf-remember"><b>Запомни</b>${lesson.takeaway}</div>`}
        <details class="hf-math"><summary>Разбор по цифрам</summary></details>
        <button type="button" class="hf-coach-close">К столу</button>`;
      mountDecisionAnalysis(panel, answer, rule, lesson);
      panel.querySelector("button").onclick = () => panel.close();
      review = true;
      panel.onclose = () => {
        review = false;
        panel.remove();
      };
      document.body.append(panel);
      panel.showModal();
      panel.scrollTop = 0;
    };
  }
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
  let slide, outgoing;
  function resetSlide() {
    start = null;
    slide?.cancel();
    outgoing?.remove();
    article.style.transform = "";
  }
  function move(step) {
    const offset = article.getBoundingClientRect().top - article.parentElement.getBoundingClientRect().top;
    resetSlide();
    if (document.querySelector(".hf-review[open]") || busy || order.length < 2) return;
    const distance = step * (article.offsetHeight + 16);
    const animate = !reduceMotion.matches && article.animate;
    if (animate) {
      outgoing = article.cloneNode(true);
      outgoing.inert = true;
      outgoing.classList.add("hf-outgoing");
      article.after(outgoing);
    }
    enter(order[(order.indexOf(index) + step + order.length) % order.length]);
    if (animate) {
      const timing = { duration: 320, easing: "cubic-bezier(.22,.7,.25,1)" };
      const frameAt = y => ({ transform: "translateY(" + y + "px)" });
      const old = outgoing;
      old.animate([frameAt(offset), frameAt(-distance)], timing).onfinish = () => old.remove();
      slide = article.animate([frameAt(offset + distance), frameAt(0)], timing);
    }
  }
  function close() {
    resetSlide();
    suspended = false;
    generation++;
    clearTimeout(timer);
    feed.hidden = true;
    if (guest) { answers = []; pending = null; article.replaceChildren(); }
    opener?.focus({ preventScroll: true });
  }
  function shareHand() {
    const h = hands[index];
    const token = records[idOf(index)]?.token;
    const route = "hand_" + idOf(index) + (token ? "_" + token : "");
    const link = feedLink(route);
    const table = h.mode === "cash" ? "Кеш" : "Турнир · " + h.stage;
    const text =
      `Раздача №${h.number} из Poker21 · ${h.date}, ${h.time} МСК\n` +
      table +
      " · " +
      h.hole.replace(/T/g, "10") +
      (guest ? "\nПопробуй сыграть эту раздачу 👇" : "\nКак бы ты сыграл эту раздачу? Сравним решения 👇") +
      (token
        ? "\nПосле прохождения мы оба увидим первые ответы друг друга."
        : "");
    const url =
      window.pokerBuildTelegramShareUrlDialog?.(link, text) ||
      "https://t.me/share/url?url=" +
        encodeURIComponent(link) +
        "&text=" +
        encodeURIComponent(text);
    const tg = window.Telegram?.WebApp;
    if (tg?.openTelegramLink) {
      try {
        tg.openTelegramLink(url);
        return;
      } catch {}
    }
    window.open(url, "_blank", "noopener,noreferrer");
  }
  function emptyFeed() {
    source.hidden = true;
    pending = null;
    clearTimeout(timer);
    article.innerHTML = "<h2>Пока нет опубликованных раздач</h2>";
    feed.querySelector("[data-progress]").textContent = "Раздачи ☰";
  }
  let listInFlight;
  async function openHand(position, button, token, viaWins = false) {
    if (busy) return;
    // Start the list alongside the stylesheet and share it across rapid taps.
    if (!localPreview && !listInFlight) {
      listInFlight = request({ action: "list" })
        .then(data => ({data}), error => ({error}))
        .finally(() => { listInFlight = null; });
    }
    const pendingList = listInFlight;
    if (window.pokerEnsureStyleDomains) {
      try { await window.pokerEnsureStyleDomains(["hand-feed"]); }
      catch { window.alert("Не удалось загрузить оформление раздач. Попробуй ещё раз."); return; }
      if (busy) return;
    }
    suspended = false;
    fromWins = viaWins;
    updateWinsDot();
    const stamp = ++generation;
    clearTimeout(timer);
    opener = button;
    feed.hidden = false;
    source.hidden = true;
    order = [];
    guest = false;
    records = {};
    admin = false;
    compared = [];
    votes = {};
    invite = {};
    pending = null;
    feed.querySelector("[data-progress]").textContent = "Раздачи ☰";
    article.innerHTML = '<h2 role="status">Загружаем раздачи…</h2>';
    try {
      if (localPreview) {
        records = JSON.parse(localStorage.getItem(localKey) || "{}");
        for (const [id, record] of Object.entries(records)) {
          if (!byId.has(id)) continue;
          record.answers.forEach((a,phase) => { a.grade = savedGrade(a) ?? grade(id, {...a,phase}); });
        }
        order = catalogOrder;
      } else {
        const {data, error} = await pendingList;
        if (stamp !== generation) return;
        if (error) throw error;
        applyList(data);
      }
    } catch (error) {
      if (stamp !== generation) return;
      article.innerHTML =
        "<h2>Не удалось загрузить раздачи</h2><button data-reload>Повторить</button>";
      if (error.message.startsWith("Войди"))
        article.querySelector("h2").textContent = error.message;
      article.querySelector("[data-reload]").onclick = () =>
        openHand(position, button, token, viaWins);
      return;
    }
    if (!order.length) return emptyFeed();
    if (position != null && !order.includes(position)) {
      article.innerHTML =
        "<h2>Раздача снята с публикации</h2><button data-feed-start>К ленте</button>";
      return;
    }
    const first =
      position ?? order.find((i) => stored(i).length < 4) ?? order[0];
    if (!guest && token && token !== records[idOf(first)]?.token) {
      if (
        confirm(
          "Сравнить первые ответы с другом после прохождения? Вы оба увидите действия и суммы без имён."
        )
      )
        invite[idOf(first)] = token;
    }
    enter(first);
    // Let the first hand paint first. Skip speculative traffic on metered connections.
    if (!guest && !navigator.connection?.saveData) {
      const handGeneration = generation;
      requestAnimationFrame(() => setTimeout(() => {
        if (handGeneration !== generation || feed.hidden || document.hidden || document.getElementById("clubPrizeRanking")) return;
        prepareLeaders(fetchPrizes(), 0, true);
      }, 100));
    }
    feed.tabIndex = -1;
    feed.focus({ preventScroll: true });
  }
  window.pokerOpenHandFeed = (viaWins = false) => {
    if (viaWins && suspended && source.hidden === false) {
      suspended = false;
      fromWins = true;
      updateWinsDot();
      feed.hidden = false;
      feed.focus({ preventScroll: true });
      if (!paused && article.querySelector("[data-pause]")) play(cursor);
      return true;
    }
    openHand(null, viaWins ? clubButton : document.querySelector("[data-hand-feed]"), null, viaWins);
    return true;
  };
  window.pokerOpenSharedHand = (key, token) => {
    const position = byId.get(key);
    if (position == null) return false;
    openHand(position, document.querySelector("[data-hand-feed]"), token);
    return true;
  };
  document.querySelectorAll("[data-hand-feed]").forEach((btn) => {
    btn.onclick = () => openHand(null, btn);
  });
  feed.onclick = (e) => {
    const b = e.target.closest("button");
    if (!b || b.disabled || busy || b.matches("[data-retry],[data-cancel],[data-reload]"))
      return;
    if (b.hasAttribute("data-ranking")) return showDecisionRating();
    if (b.hasAttribute("data-copy-feed")) return copySectionLink();
    if (b.hasAttribute("data-progress")) {
      if (order.length || admin) progressPanel();
      return;
    }
    if (b.hasAttribute("data-feed-start")) return enter(order[0]);
    if (b.hasAttribute("data-comments")) return openComments();
    if (b.hasAttribute("data-share-hand")) return shareHand();
    if (b.hasAttribute("data-stage")) return showPositions(true);
    if (b.classList.contains("hf-dealer")) return showPositions();
    if (b.hasAttribute("data-why")) return;
    if (b.hasAttribute("data-pause")) {
      paused = !paused;
      clearTimeout(timer);
      if (!paused) play(cursor + 1);
      else b.textContent = "▶ Дальше";
    } else if (b.hasAttribute("data-river"))
      play(
        checkpoints(hands[index]).find((i) => i > cursor) ??
          hands[index].actions.length - 1
      );
    else if (b.hasAttribute("data-repeat"))
      enter(index, true);
    else if (b.hasAttribute("data-recap")) {
      const stamp = generation;
      b.disabled = true;
      b.textContent = "Загрузка…";
      loadStats().then(() => {
        if (stamp !== generation) return;
        b.disabled = false;
        b.textContent = stats.error ? "Повторить" : "Как ответили другие";
        if (!stats.error) recap();
      });
    } else if (pending && b.hasAttribute("data-cancel-size"))
      article.querySelector(".hf-decision").innerHTML = pending.original;
    else if (pending && b.hasAttribute("data-custom-size")) customSize();
    else if (pending && b.hasAttribute("data-quick"))
      submitAnswer(pending.raise ? "Рейз" : "Ставка", Number(b.dataset.quick));
    else if (b.hasAttribute("data-hf-choice") && pending) {
      const pick = b.dataset.hfChoice;
      if (["Ставка", "Рейз"].includes(pick)) chooseSize();
      else submitAnswer(pick);
    } else if (b.hasAttribute("data-continue")) {
      if (answers.length === 4) loadStats();
      play(cursor + 1);
    } else if (b.hasAttribute("data-next")) move(1);
    else if (b.hasAttribute("data-prev")) move(-1);
    else if (!b.closest(".club-feed-switch")) close();
  };
  function cancelDrag() {
    if (!start) return;
    start = null;
    if (article.style.transform && article.animate && !reduceMotion.matches)
      slide = article.animate([{ transform: article.style.transform }, { transform: "none" }], 160);
    article.style.transform = "";
  }
  const track = article.parentElement;
  track.onpointerdown = (e) => {
    if (!e.isPrimary) return cancelDrag();
    if (e.pointerType === "mouse" || busy || order.length < 2 ||
        e.target.closest("input,textarea,select")) return;
    resetSlide();
    start = e;
  };
  track.onpointermove = (e) => {
    if (!start || e.pointerId !== start.pointerId) return;
    const dy = e.clientY - start.clientY;
    if (Math.abs(dy) < 6 || Math.abs(dy) <= Math.abs(e.clientX - start.clientX)) {
      article.style.transform = "";
      return;
    }
    track.setPointerCapture(e.pointerId);
    if (!reduceMotion.matches)
      article.style.transform = "translateY(" + dy * 0.65 + "px)";
  };
  track.onpointercancel = cancelDrag;
  track.onpointerup = (e) => {
    if (!start || e.pointerId !== start.pointerId) return;
    const dy = start.clientY - e.clientY;
    if (Math.abs(dy) <= 50 || Math.abs(dy) <= Math.abs(e.clientX - start.clientX))
      return cancelDrag();
    move(Math.sign(dy));
  };
  document.addEventListener("keydown", (e) => {
    if (
      review ||
      busy ||
      feed.hidden ||
      document.body.classList.contains("home-friend-news-modal-open")
    )
      return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowDown") move(1);
    if (e.key === "ArrowUp") move(-1);
  });
  // Never reuse a hidden hand across account changes.
  for (const event of ["poker-auth-changed", "poker-telegram-auth"]) {
    window.addEventListener(event, () => { suspended = false; });
  }
  document.querySelector(".bottom-nav")?.addEventListener("click", (event) => {
    if (event.target.closest("[data-view-target]")) {
      suspended = false;
      if (!feed.hidden) close();
    }
  });
})();
