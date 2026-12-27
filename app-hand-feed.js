(() => {
  const {
    hands,
    order: catalogOrder,
    labels,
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
    '<header><button aria-label="Закрыть"><svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4l-6 6 6 6"/></svg></button><button data-progress aria-label="Мои раздачи и статистика">Раздачи ☰</button></header><div class="hf-source" hidden><time></time><button data-ranking class="hf-rank-link" aria-label="Рейтинг и призы">Рейтинг и призы</button><button data-copy-feed aria-label="Скопировать ссылку на раздел Раздачи" aria-live="polite">Скопировать ссылку</button></div><div class="hf-track"><article></article></div>';
  const clubButton = document.querySelector(".bottom-nav [data-feed-open]");
  let suspended = false, fromWins = false;
  function tabs(active) {
    const group = document.createElement("div");
    group.className = "club-feed-switch";
    group.setAttribute("role", "group");
    group.setAttribute("aria-label", "Лента");
    group.innerHTML = ["Раздачи", "Победы"].map((name, i) =>
      `<button type="button" aria-pressed="${i === active}">${name}</button>`
    ).join("");
    return group;
  }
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
    link.textContent = "Ссылка";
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
    group.lastElementChild.onclick = async () => {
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
    feed.querySelector("[data-progress]").before(group);
    feed.querySelector("header").classList.add("club-feed-bar");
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
      <p>Одновременно играли за ${
        h.tables === 1
          ? "одним столом"
          : h.tables === 2
          ? "двумя столами"
          : h.tables === 5
          ? "пятью столами"
          : "тремя столами"
      }. Участников в раздачах — ${h.dealt}, за этим столом — ${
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
  const copyButton = source.querySelector("[data-copy-feed]");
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
    const time = source.querySelector("time");
    time.dateTime = h.startedAt;
    time.textContent = `№${h.number} · ${h.date}, ${h.time} МСК`;
    if (guest) {
      feed.querySelector("[data-progress]").textContent = "Гость ☰";
      return;
    }
    feed.querySelector("[data-progress]").innerHTML = `<strong>${
      reviewing ? "Повтор" : status(index)
    }${
      controversial(index) ? " 🔥" : ""
    }</strong><span>Сегодня <em>${completedToday()}</em></span><i aria-hidden="true"></i>`;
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
          coach:
            window.handFeedCatalog.coach[id]?.[answer.phase]?.includes(
              String(answer.bit)
            ) ?? null,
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
      <p class="hf-prize-conditions">Для участия в призовом рейтинге нужны <strong>привязка Poker21</strong> и <strong>уровень 3 или выше</strong>.</p>
      <section data-rules hidden>
        <b>Билеты на Турнир недели</b>
        <p>1-е место — билет на 1 000 ₽<br>2–4-е места — каждому билет на 500 ₽</p>
        <p>67% рейтинга — количество решений относительно самого активного игрока. 33% — точность, то есть доля совпадений с ПокерМанки.</p>
        <p>Учитываем первые ответы в раздачах, завершённых за указанный период по Москве. Повторы и размер ставки не влияют.</p>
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
    function header(data) {
      const me = data.mine;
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
      el("[data-place]").textContent = me ? me.rank + " место" : locked ? "Вне зачёта" : "Нет места";
      el("[data-score]").innerHTML = me ? "<b>" + score(me.points) + "</b> из 100 баллов" :
        previous ? "Вне зачёта" : locked ? reason[data.access] : "Заверши первую раздачу";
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
      item.querySelector("small").textContent = row.total + " " + plural(row.total, "решение", "решения", "решений") + " · " + percent(row.hits, row.total) + " точности";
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
      let agree = 0,
        measured = 0,
        majority = 0,
        eligible = 0,
        attacks = 0;
      for (const i of complete)
        stored(i).forEach((a, p) => {
          if (a.coach != null) {
            measured++;
            agree += Number(a.coach);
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
      <p>Совпадение с ПокерМанки · ${
        measured ? percent(agree, measured) : "—"
      }<br>С большинством · ${
        eligible ? percent(majority, eligible) : "нет данных"
      }<br>Ставки и рейзы · ${
        complete.length ? percent(attacks, complete.length * 4) : "—"
      }</p>
      ${
        percentile == null
          ? ""
          : `<p>Ты чаще ставишь и повышаешь, чем ${percentile}% других игроков.</p>`
      }
      <p>Учитываем завершённые раздачи. Для большинства нужно больше половины голосов других игроков на улице. Если совет допускает два хода, подходит любой.</p></details>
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
      lines.push("Комиссия — " + money(h.commission) + ". Ещё " +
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
    panel.classList.add("hf-recap");
    panel.setAttribute("aria-label", "Советы и ответы");
    panel.innerHTML = `<header>Советы и ответы<button data-close aria-label="Закрыть" autofocus>×</button></header>
    <small>${
      guest ? "Гостевой режим" : localPreview
        ? "На устройстве"
        : "Завершили · " + total + " · включая тебя"
    }</small>${compareHTML()}
    <div class="hf-match" aria-live="polite"></div>
    <p>Суммы ставок не учитываем. На флопе сравниваем ответы тех, кто выбрал тот же ход на префлопе. Дальше считаем так же.</p>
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
      pending.snapshot = snapshot(h, players, at, phase, pot, bb);
      pending.snapshot.ranges = h.spots?.[phase][2];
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
     ? `<section class="hf-show ${x === 50 ? "below" : "beside"}">${cards(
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
    article.innerHTML = `<aside>${ask ? "" : format}
    <span class="hf-street">${streets[phase]}</span><span class="hf-counter">${order.indexOf(index) + 1} из ${order.length}</span></aside>
 <h2>${
   choice
     ? h.outcome === 0
       ? "Банк поделили"
       : h.outcome > 0
       ? "Победа героя"
       : "Соперник выиграл"
     : ask
     ? `<span class="hf-format">${format}</span>`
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
       )}</span></p><button data-recap>Советы и ответы</button><button data-next>Дальше ↑</button>${guest ? "" : `<button data-comments>${commentsLabel()}</button>`}<button data-share-hand><svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.8 3.4c.4.3.4.9.3 1.6l-3 15c-.2 1.1-.9 1.4-1.9.8l-7-5.2c-.7-.5-.6-1 .1-1.7l7-6.5c.4-.4.1-.7-.4-.4l-9.6 6.1c-.6.4-1.1.4-1.8.2l-4-1.3c-1-.4-1-1.1.2-1.6L20 3.3c.8-.3 1.4-.2 1.8.1Z"/></svg>${guest ? "Поделиться в Telegram" : "Поделиться"}</button>`
     : ask
     ? `<p class="hf-question"><small>${
         turnBet
           ? names[actor] + " ставит " + money(amount) + " на тёрне"
           : !phase
           ? guest ? "Гостевой режим · ответы не сохраняются" : "После финала игроки увидят твой ник и ходы."
           : answers[phase - 1]?.pick === "Пас"
           ? `Твой пас учтён. ${heroMove(answers[phase - 1])}`
           : "Продолжаем реальную раздачу"
       }</small><strong>${story.questions[phase]}${
         facing && !turnBet ? " · Колл " + money(callPrice) : ""
       }</strong></p>${pending.options
         .map((o) => "<button data-hf-choice>" + o + "</button>")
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
        sizes.set(value, labels[i]);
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
      const raw = field.value.trim().replace(",", ".");
      const value = /^\d+(?:\.\d{1,2})?$/.test(raw)
        ? Number(raw) === Number(bbNumber(max).replace(",", "."))
          ? max
          : Math.round(Number(raw) * bigBlind())
        : NaN;
      const valid = value >= min && value <= max;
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
  // Illustrative targets in hundredths, specific to these recorded spots.
  // They are independent of the showdown and the club votes.
  const raiseTargets = [
    [
      [
        36000,
        45000,
        "Колл 3 ББ",
        "Рейз и колл уже в банке. С 10♥9♦ в позиции я бы посмотрел флоп. Если цель — выбить лишних игроков, ориентир 4–5 размеров первого рейза учитывает ещё одного коллера.",
      ],
    ],
    [
      [
        1800,
        2200,
        "Пас",
        "С 10♠2♠ я бы не раздувал банк. Если большой блайнд часто атакует лимп и сдаётся на ререйз, в позиции достаточно примерно 2,5 его рейза.",
      ],
      null,
      [
        4000,
        4800,
        "Скорее пас",
        "С десяткой и слабым кикером я бы не повышал. Рейз часто выбьет блефы и оставит стриты. Если всё же блефовать, 2,5–3 ставки создают давление без риска всем стеком.",
      ],
    ],
    [
      [
        40000,
        45000,
        "Колл против широкого 3-бета или пас против узкого",
        "С 10♣6♣ у тебя нет туза или короля, которые уменьшили бы число сильных рук у соперника. Для ререйза в позиции с подходящей рукой я бы выбрал примерно 2,2–2,5 от 9 ББ.",
      ],
      [
        90000,
        108000,
        "Скорее колл",
        "Пара и флеш-дро позволяют просто уравнять. Если хочешь сыграть полублефом, 2,5–3 ставки дают шанс выбить руки без пары и оставляют фишки на тёрн.",
      ],
      [
        108000,
        126000,
        "Скорее колл",
        "Ставка 18 ББ в банк 54 ББ даёт хорошую цену на колл. При рейзе на спаренной доске рискуешь попасть под олл-ин. Для полублефа я бы выбрал 3–3,5 ставки из-за уже крупного банка.",
      ],
    ],
    [
      [
        9000,
        9000,
        "Чек",
        "У малого блайнда всего 1,25 ББ за спиной. С В♠2♣ я бы смотрел флоп бесплатно. Если повышать, то до 2,25 ББ, чтобы поставить соперника перед решением на весь стек.",
      ],
    ],
  ];
  // Conditional alternatives for the current decision. Sizes are raise-to amounts in BB.
  const callOrRaise = {
    pick2906: {
      1: [
        15,
        "Колл, если соперник редко сдаётся. Если часто блефует и пасует на рейз — до 15 ББ.",
        "За 5 ББ смотрим тёрн в позиции. Четыре восьмёрки и четыре короля дают нам стрит. Если соперник редко выбрасывает пару, я предпочту колл.",
        "15 ББ — втрое больше ставки. Если он сдаётся легко, хватит 12 ББ. Если выбрасывает только на крупный рейз — 17 ББ.",
      ],
    },
    mttThreeTables: {
      0: [
        11,
        "Колл против редких рейзов. Рейз до 11 ББ для добора с тузов слабее.",
        "Мы доплачиваем 3 ББ и после флопа действуем последними. Против редкого рейза с большого блайнда не хочу строить крупный банк с AJ против AQ и AK.",
        "11 ББ оставляют место для игры после флопа. Хватит 10 ББ против частых пасов, до 13 ББ — если платят с AT.",
      ],
      1: [
        9,
        "Колл против частых блефов. Рейз до 9 ББ, если младший туз готов платить.",
        "С трипсом на A♥ 6♣ A♠ почти не от чего защищаться. Если соперник ставит со слабой парой или без пары и продолжает на тёрне, оставлю ему эту возможность.",
        "9 ББ, чтобы добрать с младшего туза. С осторожного игрока — 7 ББ, с любителя коллов — 11 ББ.",
      ],
    },
    mttFinalFive: {
      1: [
        18,
        "Колл, если он продолжит блеф. Рейз до 18 ББ, если с одним тузом он заплатит.",
        "С двумя младшими парами в позиции я чаще уравняю. Так у соперника останутся блефы, а мы увидим тёрн без риска сразу получить пуш от сета или стрита.",
        "18 ББ берут плату за дро. Если туз легко сдаётся — 15 ББ, если платит и больше — 20 ББ.",
      ],
    },
    cashHuDeep3Bet: {
      1: [
        48,
        "Колл, если он часто ставит снова. Рейз до 48 ББ, если выбрасывает пары на давление.",
        "В хедз-апе пара десяток уже бьёт часть блефов. В позиции можно оставить их в игре. Трефа даст флеш, но у соперника возможен флеш старше.",
        "48 ББ давят на JJ и QQ. Если их выбросят и за 40 ББ, сэкономлю. Если нужен крупный рейз — 54 ББ.",
      ],
    },
    pick7569: {
      2: [
        11,
        "Колл, если он продолжит блеф. Рейз до 11 ББ, если с валетом он оплатит повышение.",
        "С трипсом можно оставить в игре блефы. У нас слабый кикер, а после колла за 4 ББ остаётся 16,8 ББ на ривер.",
        "11 ББ для добора с валета. С осторожного игрока — 9 ББ, с того, кто не бросит дро, — 13 ББ.",
      ],
      3: [
        "max",
        "Колл, если он ставит только с сильной рукой. Рейз олл-ин, если доплатит с валетом.",
        "Против очень узкой ставки я просто уравняю. С большинством девяток мы делим, а J9, JJ и 55 бьют наш фулл-хаус. Блефы доплачивать не будут.",
        "После колла останется 9,8 ББ. Если валет заплатит только минимум, рейз до 14 ББ. Больше 16,8 ББ поставить нельзя.",
      ],
    },
    pick5423: {
      0: [
        2.5,
        "Колл против частых пушей. Рейз до 2,5 ББ, чтобы забрать анте, если ББ часто пасует.",
        "С A♥3♠ доплата всего полблайнда. Если большой блайнд часто отвечает на рейз олл-ином, я бы посмотрел флоп дешевле. Без позиции слабый кикер может дорого обойтись.",
        "2,5 ББ дают шанс забрать анте сразу. Если ББ часто пасует, хватит 2 ББ. Если платит с руками хуже — 3 ББ.",
      ],
    },
  };
  function alternativeLines(answer) {
    if (!answer.options.includes("Колл") || !answer.options.includes("Рейз"))
      return null;
    const line = callOrRaise[hands[index].profile]?.[answer.phase];
    if (!line) return null;
    const [bb, advice, call, raise] = line;
    const target =
      bb === "max" ? answer.max : Math.round(bb * bigBlind());
    if (target < answer.min || target > answer.max) return null;
    if (!answer.snapshot) return { advice };
    return {
      advice,
      target,
      detail: `<p><strong>Колл ${money(
        answer.snapshot.call
      )}</strong><br>${call}</p><p><strong>Рейз до ${money(target)}${
        bb === "max" ? " · олл-ин" : ""
      }</strong><br>${raise}</p>`,
    };
  }
  function raiseAnalysis(a, alternative) {
    const spot = hands[index].spots?.[a.phase];
    const [targetLow, targetHigh, preferred, why] = alternative
      ? [alternative.target, alternative.target, "колл или рейз", ""]
      : spot
      ? [Math.round(a.high * 2.5), a.high * 3, "смотри совет выше", spot[1]]
      : (hands[index].targets || raiseTargets[index])[a.phase];
    const low = Math.min(a.max, Math.max(a.min, targetLow)),
      high = Math.min(a.max, Math.max(a.min, targetHigh));
    const suggested =
      low === high ? money(low) : bbNumber(low) + "–" + money(high);
    const extra = a.size - a.paid;
    // Assume all but the original aggressor fold. Return unmatched chips.
    function priceAt(total) {
      const call = Math.min(total - a.high, a.opponentStack);
      const finalPot = a.pot + a.high - a.paid + 2 * call;
      return { call, finalPot, price: percent(call, finalPot) };
    }
    const now = priceAt(a.size);
    const small = a.size < low,
      large = a.size > high;
    const target = small ? low : high;
    const other = priceAt(target);
    const summary = alternative
      ? small
        ? `Твой рейз меньше ориентира на ${money(
            low - a.size
          )}. Сопернику дешевле продолжать.`
        : large
        ? `Ты вложил на ${money(
            a.size - high
          )} больше ориентира. Если соперник сбросит на меньший рейз, эти фишки можно сберечь.`
        : "Твой рейз совпадает с ориентиром для этой ситуации."
      : spot
      ? "Твой рейз до " +
        money(a.size) +
        ". Если ответит только игрок с максимальной ставкой, ему нужно добавить " +
        money(now.call) +
        "."
      : small
      ? `Маловато. Сопернику доплатить всего ${money(
          now.call
        )}. Я бы повысил до ${suggested}, если выбирать рейз.`
      : large
      ? `Я бы ограничился ${suggested}. Ты рискуешь ещё ${money(
          a.size - high
        )} сверх верхней границы.`
      : `Размер в пределах моего ориентира до ${suggested}. Основной выбор — ${preferred.toLowerCase()}.`;
    const compare =
      (!spot || alternative) && (small || large)
        ? `При рейзе до ${money(target)} ему пришлось бы добавить ${money(
            other.call
          )}. Порог — ${other.price}.`
        : "";
    const detail = `${
      why && !(a.snapshot.profile === "pick6115" && a.phase === 0)
        ? why + "</p><p>"
        : ""
    }<strong>Твой рейз до ${money(
      a.size
    )}</strong><br>Уже внесено на этой улице — ${money(
      a.paid
    )}. Добавляешь ${money(extra)}. Повышение сверх текущей ставки — ${money(
      a.size - a.high
    )}.</p><p>${
      index === 0
        ? "Если ответит только Бульдог, остальные сбросят, а лишние фишки вернутся, ему"
        : "Сопернику"
    } нужно добавить ${money(now.call)} в итоговый банк ${money(
      now.finalPot
    )}. Цена колла до комиссии — ${
      now.price
    }. ${compare}</p><p>Это ориентир для сравнения размеров, а не расчёт оптимального рейза.`;
    return { summary, detail };
  }
  function heroMove({ pick, size, actual, amount }) {
    if (pick === actual && (size == null || size === amount))
      return "Хиро сыграл так же";
    const suffix = amount ? (actual === "Рейз" ? " до " : " ") + money(amount) : "";
    return "Хиро сыграл " + actual + suffix;
  }
  function compareMove(answer) {
    const { pick, size } = answer;
    return "Ты — " + pick.toLowerCase() + (size ? " " + money(size) : "") +
      " · " + heroMove(answer);
  }
  // Pass only the visible prefix to the scenario engine. Never include the runout,
  // opponent cards, final fees or a decision that has not yet been made.
  function snapshot(h, players, at, phase, pot, bb) {
    const roles = seatRoles(h);
    const live = players.map((p, i) => (p.fold ? -1 : i)).filter((i) => i >= 0);
    const history = [],
      paid = players.map(() => 0);
    let opponent = live.find((i) => i !== 0),
      street = 0;
    for (const [seat, code, amount] of h.actions.slice(0, at + 1)) {
      if (code === 94) {
        street++;
        paid.fill(0);
        continue;
      }
      if (code === 92) continue;
      paid[seat] += amount;
      if ([18, 19].includes(code)) continue;
      if ([3, 5, 20].includes(code) && seat !== 0 && live.includes(seat)) {
        opponent = seat;
      }
      history.push({
        street,
        text:
          roles[seat] +
          " " +
          labels[code].toLowerCase() +
          (amount ? " " + money(code === 3 ? paid[seat] : amount) : ""),
      });
    }
    const call = Math.min(players[0].stack, Math.max(...paid) - paid[0]);
    const stacks = players.map((p) => p.stack);
    const effective = (i) => Math.min(h.stacks[0], h.stacks[i]);
    return {
      hero: h.hole,
      profile: h.profile,
      board: phase ? h.board.split(" ").slice(0, phase + 2) : [],
      mode: h.mode,
      stage: h.stage,
      phase,
      pot,
      call,
      active: live.length,
      roles,
      live,
      history,
      stacks,
      opponent,
      bb,
      start: live.slice(1).map(effective),
      behind: Math.min(stacks[0] - call, stacks[opponent]),
      allin: call > 0 && (stacks[opponent] === 0 || call === stacks[0]),
      complete:
        h.mode === "mtt" && h.tables === 1 && h.dealt === players.length,
      payouts: h.remainingPayouts,
    };
  }
  function contextView(c, model) {
    const hu = c.roles.length === 2,
      duel = c.active === 2;
    const table = c.mode === "cash" ? "Кеш" : "Турнир · " + c.stage;
    const rangeText = duel
      ? hu
        ? "Хедз-ап"
        : "Двое в раздаче"
      : "В игре " + c.active;
    const stacks = duel
      ? money(c.start[0])
      : money(Math.min(...c.start)) + " – " + money(Math.max(...c.start));
    const prices = c.call ? percent(c.call, c.pot + c.call) : null;
    const scenarios = model.scenarios;
    const full = scenarios.every((s) => s.exact);
    const icm = model.icm;
    const payout =
      c.mode !== "mtt"
        ? "Рейк не вычтен."
        : hu
        ? "В хедз-апе с фиксированными призами ICM не добавляет премию за риск."
        : icm
        ? "ICM по оставшимся выплатам. Разница между коллом и пасом в единицах выплат для двух сценариев: " +
          scenarios
            .map((x) =>
              (
                x.wins * icm.win +
                x.ties * icm.tie +
                (1 - x.wins - x.ties) * icm.lose -
                icm.fold
              ).toFixed(2)
            )
            .join(" / ")
        : "Оценка по фишкам. ICM не рассчитан" +
          (!c.payouts ? " — нет таблицы выплат" : "") +
          (!c.complete ? " и стеков других столов" : "") +
          ".";
    const line = streets
      .slice(0, c.phase + 1)
      .map(
        (st, i) =>
          `<p><b>${st}</b> · ${
            c.history
              .filter((x) => x.street === i)
              .map((x) => x.text)
              .join(" → ") || "Без ставок"
          }</p>`
      )
      .join("");
    return `<section class="hf-eval"><small>${table} · ${
      c.roles.length
    } за столом · ${rangeText}</small>
    <p>${c.roles[0]} против ${c.live
      .slice(1)
      .map((i) => c.roles[i])
      .join(", ")}<br>Эффективный стек в начале · ${stacks}
    ${
      duel && c.call && !c.allin
        ? "<br>Эффективный стек после колла · " + money(c.behind)
        : ""
    }</p>
    <strong>Доля банка при вскрытии</strong>
    ${scenarios
      .map(
        (x, i) =>
          `<div class="hf-scenario"><span>${i ? "Широкий" : "Узкий"} · ${
            x.combos
          } комб.</span><strong>${percent(x.value, 1)}</strong></div>`
      )
      .join("")}
    <p>${
      prices ? "Цена колла · " + prices : "Можно сыграть чек бесплатно."
    } ${payout}</p>
    <details><summary>Как считали и какие руки взяли</summary>
    <p>${
      full
        ? "Полный перебор внутри сценариев."
        : "Около 10 000 случайных раздач на сценарий."
    } Все доступные комбинации равновероятны. Делёж учтён. ${
      duel
        ? ""
        : "Всем оставшимся игрокам задан один диапазон, без последующих пасов. "
    }Будущие ставки не моделируются. Это доля банка, а не прибыльность решения.</p>
    <p>Узкий диапазон · ${
      scenarios[0].text
    }</p><p>В широком дополнительно · ${scenarios[1].text.slice(
      scenarios[0].text.length
    )}</p>
    <p>s — одной масти, o — разных. Без суффикса — все масти. c, d, h, s после каждой карты — ♣, ♦, ♥, ♠.</p></details>
    <details><summary>Предыдущие действия</summary>${line}</details></section>`;
  }
  // Short, street-specific advice. Keep the numbers and alternatives in the full breakdown.
  const tableAdvice = {
    mttThreeTables: [
      "Я бы доплатил 3 ББ. Рейзом мы можем выбить слабых тузов, а с них хочется добрать на флопе.",
      "Я бы уравнял. Рейзом мы спугнём блефы, а после колла соперник может поставить ещё раз.",
      "⅓ банка для добора с десяток. Если карманки часто пасуют — ¼, если платят — ½.",
      "Я бы сбросил. За такой олл-ин я хочу чаще видеть блефы, а тут нас бьют даже АД и АК.",
    ],
    mttTwoTables: [
      "Я бы сбросил. Даже если поймаем девятку, двойка редко поможет выиграть у другой девятки.",
      "Я бы уравнял. У нас старшая пара, а соперник может так ставить с двумя картами старше девятки.",
      "Я бы сбросил. За флеш просят целый банк, а даже с червой мы можем проиграть старшему флешу.",
      "Я бы сбросил. Наша пара не усилилась, а две червы у нас оставляют сопернику меньше блефов.",
    ],
    mttFinalFive: [
      "Я бы доплатил 4 ББ. После флопа ходим последними и сможем посмотреть, сколько он поставит.",
      "Я бы уравнял. Обычный туз может поставить ещё раз, а рейзом мы рискуем его выбить.",
      "⅓ банка с одного туза. Если он легко сдаётся — ¼, если часто тянет флеш — ½.",
      "Я бы доплатил. Цена низкая, а ни бубны, ни пики не закрылись. Иногда поймаем блеф.",
    ],
    mttHu3Bet: [
      "Я бы уравнял. Вдвоём соперник чаще повышает без сильной руки, а мы можем собрать старший флеш.",
      "Я бы сбросил. Колл дорогой, а семёрка может дать сопернику стрит старше.",
      "Я бы доплатил 1 ББ. Банк уже большой, а дама даст нам стрит до туза.",
      "Я бы уравнял. Банк большой, мы бьём младшие стриты, а с другим тузом часто поделим.",
    ],
    cashBtnMulti: [
      "На баттоне я бы уравнял, если блайнды редко повышают. После флопа мы ходим последними.",
      "5 ББ, чтобы платили восьмёрки. Если пары часто пасуют — 4 ББ, если тянут дро — 7 ББ.",
      "15 ББ для добора с пар. С осторожных — 12 ББ, с тех, кто не бросит семёрку, — 25 ББ.",
      "Я бы уравнял. Даже с семёркой соперник может пойти ва-банк, а его фулл-хаус будет младше.",
    ],
    cashHuLimp: [
      "Я бы сбросил. Даже если десятка станет старшей парой, двойка почти всегда плохой кикер.",
      "3 ББ с семёрки. Если соперник часто пасует — 2 ББ, если любит тянуть дро — 4 ББ.",
      "Я бы сбросил. Восьмёрка закрыла сразу несколько стритов, а за ривер просят целый банк.",
      "Я бы сбросил. Король усилил часть блефов соперника, а у нас осталась пара десяток.",
    ],
    cashHuDeep3Bet: [
      "Против частых 3-бетов я бы уравнял в позиции. Если соперник повышает редко, я за пас.",
      "Я бы уравнял. Наша пара уже бьёт блефы, а трефа может дать нам флеш.",
      "Я бы доплатил 18 ББ. Даже без трефы мы иногда выиграем у несобранного стрита.",
      "Я бы сбросил. Флеш не пришёл, а две трефы у нас уменьшают число возможных блефов.",
    ],
    cashBbShort: [
      "Я бы чекнул. Флоп бесплатный, а у соперника так мало фишек, что рейз его вряд ли выбьет.",
      "Я бы чекнул. Десятка даст нам стрит, и следующую карту можно увидеть бесплатно.",
      "Я бы снова чекнул. Четвёрка нам не помогла, а короткий стек вряд ли выбросит пару.",
      "Я бы доплатил 1,25 ББ. Нам редко нужно выигрывать, а с другим валетом можно поделить банк.",
    ],
  };
  const coachAvatar =
    '<img src="./assets/home-news-pokermanki-thumb-v1.webp" alt="">';
  const coachName = "Совет от ПокерМанки";
  function coachAdvice(answer, alternative = alternativeLines(answer)) {
    const hand = hands[index];
    return alternative?.advice || hand.spots?.[answer.phase]?.[0] ||
      tableAdvice[hand.profile][answer.phase];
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
    const spot = hands[index].spots?.[phase];
    let [lean, left, right, detail] = spot
      ? ["", "", "", spot[1]]
      : (hands[index].story || scripts[index]).analysis[phase];
    let note = answer.bit === 0 ? left : right;
    if (answer.size) {
      const sizeText = percent(answer.size, answer.pot);
      if (index === 0 && phase === 1) {
        note =
          sizeText +
          " банка. " +
          (answer.size <= answer.pot / 2
            ? "Такую ставку могут оплатить восьмёрки и стрит-дро. Против семёрки ты рискуешь меньше."
            : "Я бы ставил около 5 ББ. Крупнее — и слабые пары чаще уйдут, а семёрка останется.");
      } else if (index === 0 && phase === 2) {
        note =
          sizeText +
          " банка. " +
          (answer.size <= answer.pot / 2
            ? "Можно добрать с семёрки и оставить в игре дро."
            : "Семёрка может заплатить, но дро чаще уйдут. Я бы начал примерно с 15 ББ.");
      } else if (index === 1 && phase === 1) {
        note =
          sizeText +
          " банка. " +
          (answer.size <= answer.pot / 2
            ? "Семёрка и карманные восьмёрки могут заплатить."
            : "С двойкой в качестве кикера я бы ограничился ставкой 2,5–3 ББ в банк 8 ББ.");
      }
    }
    const c = answer.snapshot;
    const model = window.handFeedAnalysis.analyze(c);
    const [tight, wide] = model.scenarios.map((x) => x.value);
    const threshold = c.call / (c.pot + c.call);
    if (c.active === 2 && c.call && pick !== "Рейз") {
      const crosses =
        Math.min(tight, wide) < threshold && Math.max(tight, wide) > threshold;
      if (crosses) {
        lean = "Решает диапазон соперника";
        if (!phase && c.roles.length === 2)
          note = `Хедз-ап · ${money(
            c.start[0]
          )}. Против узкого диапазона ${percent(
            tight,
            1
          )}, против широкого ${percent(wide, 1)}. Цена колла ${percent(
            threshold,
            1
          )}.`;
        if (phase === 3)
          note = `Колл по фишкам ${
            tight > threshold
              ? "проходит только в узком сценарии"
              : "проходит только в широком сценарии"
          }. Цена ${percent(threshold, 1)}, доля банка ${percent(
            tight,
            1
          )} и ${percent(wide, 1)}.`;
      }
      if (phase === 3 && !crosses) {
        lean =
          tight > threshold
            ? "Оба сценария за колл по фишкам"
            : "Оба сценария за пас по фишкам";
        note =
          lean +
          ". Доля банка " +
          percent(tight, 1) +
          " и " +
          percent(wide, 1) +
          " при цене " +
          percent(threshold, 1) +
          ".";
      }
    }
    if (model.icm && phase === 3) {
      const { win, lose, tie, fold } = model.icm;
      const edges = model.scenarios.map(
        (x) => x.wins * win + x.ties * tie + (1 - x.wins - x.ties) * lose - fold
      );
      lean = edges.every((v) => v > 0)
        ? "ICM за колл"
        : edges.every((v) => v < 0)
        ? "ICM за пас"
        : "ICM зависит от диапазона";
      note =
        lean +
        ". Разница с пасом по выплатам — " +
        edges.map((x) => x.toFixed(2)).join(" / ") +
        ".";
    }
    const alternative = alternativeLines(answer);
    if (alternative) note = "";
    const sizing = pick === "Рейз" ? raiseAnalysis(answer, alternative) : null;
    if (sizing) note = sizing.summary;
    const openingAQ = c.profile === "pick6115" && !phase;
    if (openingAQ && sizing) {
      note =
        answer.size > 2.5 * c.bb
          ? "Крупнее 2,5 ББ рискуем выбить тузов слабее."
          : answer.size > 2.3 * c.bb
          ? "Так добираем, если стол часто коллирует."
          : "Небольшой рейз оставляет больше фишек на случай пуша.";
    }
    const advice = coachAdvice(answer, alternative);
    if (spot && !note && answer.size)
      note = "Твоя ставка — " + percent(answer.size, answer.pot) + " банка.";
    const price =
      c.call && (!sizing || alternative)
        ? `${answer.excess ? `<p>При колле сопернику вернут ${money(answer.excess)} сверх твоего стека. В банк эта часть ставки не входит.</p>` : ""}<p>В банке ${money(answer.pot)}. Колл ${money(
            c.call
          )}.</p><strong>${money(c.call)} / ${money(
            answer.pot + c.call
          )} = ${percent(c.call, answer.pot + c.call)}</strong>
    <p>${
      phase === 3
        ? "Столько банка нужно получать в среднем до комиссии. Делёж тоже учитывается."
        : "Это цена колла до комиссии. Впереди ещё могут быть ставки, поэтому одного этого числа для решения мало."
    }</p>`
        : "";
    article.querySelector(
      ".hf-decision"
    ).innerHTML = `<div class="hf-tip" aria-live="polite"><div class="hf-portrait">${coachAvatar}</div><strong>${coachName}${
      typical !== null ? `<span>${answer.opposingMove}</span>` : ""
    }</strong>${moves}<div class="hf-thought">${advice}</div></div><button data-why>Почему?</button><button data-continue disabled>${
      phase === 3 ? "Показать вскрытие" : "Дальше →"
    }</button>`;
    // A second tap on the original action must not dismiss the new tip.
    const next = article.querySelector("[data-continue]");
    setTimeout(() => { next.disabled = false; }, 450);
    article.querySelector("[data-why]").onclick = () => {
      const panel = document.createElement("dialog");
      panel.className = "hf-review hf-coach";
      panel.tabIndex = -1;
      panel.innerHTML = `<div class="hf-coach-title"><div class="hf-portrait">${coachAvatar}</div><strong>${coachName}</strong></div><small>${
        streets[phase]
      } · ${hands[index].hole}</small><p>${
        answer.opposingMove
      }</p>${moves}<p class="hf-verdict">${advice}</p>${
        alternative?.detail || ""
      }${note ? `<p>${note}</p>` : ""}${
        openingAQ ? `<p>${detail}</p>` : ""
      }${contextView(c, model)}${
        sizing
          ? `<details><summary>Расчёт рейза</summary><p>${sizing.detail}</p></details>`
          : !alternative && !openingAQ
          ? `<p>${detail}</p>`
          : ""
      }${
        typical === null
          ? ""
          : `<p>Медиана — ${money(typical)}. В расчёте ${branch(
              prefix + (answer.options.length - 1)
            )} ${
              answer.raise ? "рейзов" : "ставок"
            } в твоей ветке на этой улице. Чеки исключены. Твой ответ не меняет выборку.</p>`
      }${price}<hr><small>${
        hands[index].mode === "mtt" ? "Оценка по фишкам без учёта выплат. " : ""
      }Без солвера. Диапазоны заданы для сравнения, реальные карты соперника и будущие улицы скрыты от расчёта.</small><p>${
        branch("") > 1 && branch(prefix)
          ? percent(branch(path), branch(prefix)) +
            " выбрали тот же ход среди прошедших этот путь."
          : ""
      }</p><button>К столу</button>`;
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
  async function openHand(position, button, token, viaWins = false) {
    if (busy) return;
    suspended = false;
    fromWins = viaWins;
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
        order = catalogOrder;
      } else {
        const data = await request({ action: "list" });
        if (stamp !== generation) return;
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
    feed.tabIndex = -1;
    feed.focus({ preventScroll: true });
  }
  window.pokerOpenHandFeed = (viaWins = false) => {
    if (viaWins && suspended && source.hidden === false) {
      suspended = false;
      fromWins = true;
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
      if (["Ставка", "Рейз"].includes(b.textContent)) chooseSize();
      else submitAnswer(b.textContent);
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
