(() => {
  "use strict";
  const months =
    "Январь Февраль Март Апрель Май Июнь Июль Август Сентябрь Октябрь Ноябрь Декабрь".split(
      " "
    );
  const art = {
    waaar: "./assets/club-news-personal/waaar-news-cutout-v3.webp",
    покерманки: "./assets/player-hall/gala-2026.webp",
    "em13!!": "./assets/club-news-personal/emil-news-cutout-v3.webp",
    hakas: "./assets/club-news-personal/hakas-news-cutout.webp",
    luck_is_suck:
      "./assets/club-news-personal/luck-is-suck-personal-cutout.webp",
    frankl: "./assets/club-news-personal/award-frankl-stage.webp",
  };
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
  const fmt = (n) => n.toLocaleString("ru-RU"),
    money = (n) => fmt(n) + " ₽";
  const button = (act, text, cls = "") =>
    `<button type="button" class="${cls}" data-y="${act}">${esc(
      text
    )}</button>`;
  const line = (a, b) =>
    `<div class="line"><span>${esc(a)}</span><b>${esc(b)}</b></div>`;
  let dialog,
    data,
    players,
    me,
    slides,
    index,
    page,
    version = 0,
    timer,
    month,
    originX,
    opener;
  const stop = () => {
    clearInterval(timer);
    timer = null;
  };
  function render(route, content) {
    stop();
    version++;
    page = route;
    dialog.dataset.yearPage = route;
    dialog.innerHTML =
      "<header>" +
      (route === "club" ? '<strong>Итоги клуба 2026</strong>' :
      '<button data-y="back" aria-label="Назад">' +
      (route === "home" ? "♠" : "←") +
      "</button>" +
      '<b class="yr-logo" aria-label="Два туза"><i aria-hidden="true">A<br>♠</i><i aria-hidden="true">A<br>♠</i></b>') +
      '<button type="button" data-y="close" aria-label="Закрыть">×</button></header><main tabindex="-1">' +
      content +
      "</main>";
    dialog.scrollTop = 0;
    dialog.querySelector("main").focus({ preventScroll: true });
  }
  function clubFeed() {
    const groups = [
      ["Герои года", [
        ["./assets/year26-club/cover-heroes.webp", "Герои года. С 1 января по 27 декабря 2026 года в турнирах выиграно 76 113 512. 1 195 побед, 7 467 призовых мест, 609 игроков в призах."],
        ["./assets/year26-club/annual-champ.webp", "Лидер по победам и призовым. Waaar — 90 побед за год. 7 955 112 призовых за 370 попаданий в деньги. В одном только DV Rebuy — 33 победы."],
        ["./assets/year26-club/luck.webp", "Ворвался в топ-5. Luck_is_Suck — 2 495 211 призовых. С 2 июля — 25 побед, чемпионство в октябре и пятое место по призовым за год."],
        ["./assets/year26-club/annual-dragon.webp", "Год на пьедестале. Ksuha🐉 — 73 попадания в топ-3. Золото — 30, серебро — 21, бронза — 22. За год — 576 206 призовых."],
        ["./assets/year26-club/annual-regulars.webp", "Победы в каждом месяце. 12 из 12. Waaar — 90 побед, 7 955 112 призовых. FrankL — 46 побед, 3 326 395 призовых. Бабник — 27 побед, 1 515 340 призовых."],
        ["./assets/year26-club/annual-omaha.webp", "Три формата омахи. Sarmat1305 — 7 побед в омахе. Единственный, кто выиграл в PLO4, PLO5 и PLO6. Всего за год — 849 971 призовых."],
        ["./assets/year26-club/annual-fish.webp", "Четыре приза от 100 тысяч. FishKopcheny — 1 511 637 призовых за год. 9 побед и 25 попаданий в тройку. Крупнейший приз — 262 250 в «Турнире месяца»."],
        ["./assets/year26-club/millionaires.webp", "Миллионеры клуба. Трое из 13 игроков с призовыми свыше миллиона. Фокс — 7 побед и 1 395 439 призовых. Бардюр — 12 побед и 1 280 346. Рыбнадзор — 9 побед и 1 274 454."],
        ["./assets/year26-club/prize-twins.webp", "Весь год в призах. Prushnik — 504 784 призовых, kriak — 488 849. Оба попадали в призы каждый месяц. У каждого 12 побед в восьми разных месяцах."],
        ["./assets/year26-club/rematch.webp", "Двойной реванш. YuraK700 23 раза попал в призы до первой победы за год. В «Магии Тракториста» и Tournament PLO6 сначала занял вторые места, а в ноябре выиграл оба турнира."],
        ["./assets/year26-club/annual-months-first.webp", "Лидеры по победам. Январь — июнь. Январь — ПокерМанки, 8. Февраль — ПокерМанки и Waaar, 6. Март — Waaar, 14. Апрель — Waaar, 10. Май — Shkarubo, 6. Июнь — ПокерМанки, 13. В марте Waaar выиграл 14 турниров, а в апреле добавил ещё 10 побед."],
        ["./assets/year26-club/annual-months-last.webp", "Лидеры по победам. Июль — декабрь. Июль — ПокерМанки, 14. Август — FrankL, 6. Сентябрь — Ksuha🐉 и Luck_is_Suck, 6. Октябрь — cadillac, 9. Ноябрь — AlenaSt, 16. Декабрь — CD_u_Dymau, 9. В ноябре AlenaSt выиграла 16 турниров. Это рекорд клуба за один месяц."],
      ]],
      ["Рекорды", [
        ["./assets/year26-club/cover-year.webp", "Рекорды 2026. 1 января — 27 декабря. Главные заносы, серии и дуэль года"],
        ["./assets/year26-club/annual-main.webp", "Занос года. Em13!! — 2 300 000 за победу. 11 мая взял мейн APC42 в Калининграде. За год — 33 победы и 6 337 307 призовых."],
        ["./assets/year26-club/hat-tricks.webp", "Хет-трики года. Три победы за день. WiNifly — 11 июня, 39 012. Pentagrammall — 30 сентября, 39 705. Local — 5 ноября, 25 032. AlenaSt — 11 ноября, 68 443."],
        ["./assets/year26-club/whiskey.webp", "Победа в SHR MAGIC 800K. WhiskeyClub — 463 840 за первое место 23 мая. В этом году за победу больше получил только Em13!!"],
        ["./assets/year26-club/annual-streak.webp", "Самая длинная серия в призах. ПокерМанки — 34 дня подряд. С 13 июня по 16 июля — 53 попадания в деньги. За год — 65 побед и 4 182 170 призовых."],
        ["./assets/year26-club/annual-hakas.webp", "Самая длинная серия побед. Hakas — 6 побед за 5 дней. С 21 по 25 декабря побеждал каждый день. За год — 10 побед и 544 392 призовых."],
        ["./assets/year26-club/annual-cooler.webp", "Мастер стабильности. Coo1er91 — 2 050 124 призовых за год. 158 попаданий в деньги и 29 побед. Крупнейший приз — 95 100."],
        ["./assets/year26-club/double-month.webp", "Дважды взяли «Турнир месяца». BOTEZGAMBIT — 547 000 за победы в январе и августе. ПокерМанки — 531 750 за победы в феврале и сентябре."],
        ["./assets/year26-club/rival.webp", "Дуэль года. Waaar 7, ПокерМанки 6. 13 раз делили первое и второе места. Последние семь раз побеждали по очереди."],
        ["./assets/year26-club/day-heroes.webp", "Герои дня. В 103 дня из 360 самый крупный приз в клубе забирал один из четверых. Waaar — 35 раз, Em13!! — 27 раз, FrankL — 21 раз, ПокерМанки — 20 раз."],
      ]],
      ["Призы", [
        ["./assets/year26-club/spins-ever.webp", "Лидер «Крутки дня». n1kk1ex — 12 300 за 239 круток. В «Крутке дня» выиграно 11 500 на билеты и ещё 800 бонусами."],
        ["./assets/year26-club/draws-ever.webp", "Розыгрыши за всё время. Топ-3 по сумме призов. Ron9, 117 побед, 74 320. DemonDen, 142 победы, 68 400. 🦈Shark-Eyed🦈, 110 побед, 67 550"],
      ]],
    ];
    const links = groups.map(([name], i) =>
      `<button type="button" data-part="${i}">${name}</button>`
    );
    const sections = groups.map(([name, cards], section) =>
      `<div class="yr-chapter" role="group" aria-label="${name}">${cards.map(([src, alt], i) =>
        `<img width="800" height="1000" ${!section && !i ? 'fetchpriority="high" src' : 'data-src'}="${src}?v=2" decoding="async" alt="${esc(alt)}">`
      ).join("")}</div>`
    );
    render("club", '<nav aria-label="Разделы итогов">' + links.join("") + "</nav>" + sections.join(""));
    const feed = dialog.querySelector("main");
    const nav = feed.querySelector("nav");
    const chapters = [...feed.querySelectorAll(".yr-chapter")];
    const tabs = [...nav.children];
    // Native lazy loading may fetch several screens ahead in a mobile webview.
    const pending = feed.querySelectorAll("img[data-src]");
    let observer;
    function loadCard(img) {
      if (!img.dataset.src) return;
      observer?.unobserve(img);
      img.src = img.dataset.src;
      delete img.dataset.src;
    }
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(entries => {
        for (const entry of entries) if (entry.isIntersecting) loadCard(entry.target);
      }, { root: feed, rootMargin: "0px 0px 120px" });
      pending.forEach(img => observer.observe(img));
      dialog.addEventListener("close", () => observer.disconnect(), { once: true });
    } else {
      pending.forEach(img => {
        img.loading = "lazy";
        loadCard(img);
      });
    }
    const start = (section) => section.offsetTop - nav.offsetHeight;
    nav.onclick = (event) => {
      const part = event.target.closest("[data-part]")?.dataset.part;
      if (part != null) {
        const cover = chapters[part].firstElementChild;
        cover.fetchPriority = "high";
        loadCard(cover);
        feed.scrollTop = start(chapters[part]);
      }
    };
    let active;
    function highlight() {
      const current = Math.max(0, chapters.filter((section) => start(section) <= feed.scrollTop + 12).length - 1);
      if (active === current) return;
      active = current;
      tabs.forEach((tab, i) => tab.setAttribute("aria-current", String(i === current)));
    }
    feed.onscroll = highlight;
    highlight();
  }
  let personal = {},
    portrait = null;
  function stage() {
    return '<div class="yr-party" aria-hidden="true"><b>2026</b></div>';
  }
  function chart() {
    const max = Math.max(...data.months.map((r) => r[0]), 1);
    return (
      '<section class="yr-chart"><small>Призовые по месяцам · млн ₽</small><p id="yr-value" aria-live="polite"></p><div>' +
      data.months
        .map(
          ([v], i) =>
            '<button data-y="month" data-month="' +
            (i + 1) +
            '" aria-label="' +
            months[i] +
            " · " +
            money(v) +
            '"><i style="height:' +
            (100 * v) / max +
            '%"></i><span>' +
            months[i][0] +
            "</span></button>"
        )
        .join("") +
      "</div></section>"
    );
  }
  function milestones() {
    return data.milestones.filter((m) => m.ids.includes(me?.id));
  }
  function badges() {
    const list = milestones(),
      owned = personal.badges;
    const annual = list.length
      ? '<section><h3>Редкость в 2026 году</h3><p class="note">Сколько игроков из ' +
        data.players.length +
        " получили такое достижение по результатам архива. Декабрь ещё не завершён.</p>" +
        list
          .map((m) =>
            line(m.title, m.ids.length + " из " + data.players.length)
          )
          .join("") +
        "</section>"
      : "";
    const current = owned?.length
      ? "<section><h3>Достижения в профиле · " +
        owned.length +
        "</h3><small>За всё время</small>" +
        owned
          .map(
            (item) =>
              "<details><summary>" +
              esc(item.title) +
              "</summary>" +
              esc(item.origin) +
              "</details>"
          )
          .join("") +
        "</section>"
      : "";
    return annual + current;
  }
  async function loadPersonal(shelf) {
    const [activity, badges, look] = await Promise.allSettled([
      shelf ? null : yearRequest("activity"),
      yearRequest("achievements"),
      shelf
        ? null
        : Promise.resolve().then(() => window.pokerLoadOwnShowcase()),
    ]);
    return {
      activity: activity.value,
      badges: badges.value?.items?.filter(
        (item) => !item.id?.startsWith("year26-") || item.id === "year26-participant"
      ),
      playerKey: badges.value?.playerKey,
      bound: badges.value?.bound,
      showcase: look.value?.showcase,
    };
  }
  const plural = new Intl.PluralRules("ru");
  function counted(n, one, few, many) {
    return fmt(n) + " " + ({ one, few, many }[plural.select(n)] || many);
  }
  function dateInWords(label) {
    const [day, month, year] = label.split(".").map(Number);
    return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString(
      "ru-RU",
      { day: "numeric", month: "long", timeZone: "UTC" }
    );
  }
  function opening(p) {
    if (p.archive)
      return (
        "В архиве клуба за этот год у тебя " +
        counted(p.archive.events, "турнир", "турнира", "турниров") +
        "."
      );
    if (!p.paid) return "Твой 2026 год в клубе «Два туза».";
    if (p.regular === 12)
      return "С января по декабрь — ни одного месяца без победы.";
    if (p.series[0] > 31)
      return (
        counted(p.series[0], "день", "дня", "дней") +
        " подряд в деньгах. Тут даже самого длинного месяца не хватило."
      );
    if (p.series[0] === 14)
      return "Две недели подряд — и каждый день в деньгах.";
    if (p.series[0] > 14)
      return counted(p.series[0], "день", "дня", "дней") + " подряд в деньгах.";
    if (p.run[0] >= 3)
      return "Победы " + counted(p.run[0], "день", "дня", "дней") + " подряд.";
    if (p.paid === 1) {
      const date = dateInWords(p.best[2]);
      if (p.bestPlace === 1)
        return "Одно попадание в деньги за год. Сразу на первое место.";
      const hour = parseInt(p.bestStart, 10);
      if (hour >= 22 || hour < 6)
        return (
          date +
          ", " +
          p.bestStart +
          ". У кого-то отбой, у тебя — старт турнира."
        );
      return (
        date +
        (p.bestStart ? ", старт в " + p.bestStart : "") +
        (p.bestPlace > 0
          ? ". На финише — " + p.bestPlace + "‑е место."
          : ". Финиш в деньгах.")
      );
    }
    if (p.months.every(Boolean))
      return "В каждом из 12 месяцев у тебя были призовые.";
    if (p.prizeDays === 1) return "Все твои призовые за год — за один день.";
    if (p.best[0] > p.total / 2)
      return "Один турнир принёс больше, чем все остальные вместе.";
    if (p.paid > p.prizeDays)
      return (
        counted(p.paid, "попадание", "попадания", "попаданий") +
        " в деньги. Дней с призовыми — " +
        fmt(p.prizeDays) +
        "."
      );
    return (
      "В этом году у тебя " +
      counted(p.prizeDays, "день", "дня", "дней") +
      " с призовыми."
    );
  }
  function podiumCopy(p) {
    const count = p.first + p.second + p.third;
    if (count === 1)
      return p.first
        ? "Первое место"
        : p.second
        ? "Второе место"
        : "Третье место";
    if (p.first === count) return "Каждый выход в тройку заканчивался победой.";
    if (p.first === p.second && p.first)
      return "Первых и вторых мест поровну — по " + p.first + ".";
    if (p.second === p.first + 1 && p.first)
      return "Вторых мест всего на одно больше, чем первых.";
    if (p.first)
      return (
        "Первое место — в " +
        Math.round((100 * p.first) / count) +
        "% попаданий в тройку."
      );
    if (p.second === count) return "Каждый раз в тройке — второе место.";
    if (p.third === count) return "Каждый раз в тройке — третье место.";
    return "Вторых мест — " + p.second + ", третьих — " + p.third + ".";
  }
  // Multi-word nicknames can read as a sentence when embedded in the caption.
  const shortNick = (nick) => /^[\p{L}\p{N}_.-]{1,18}$/u.test(nick);
  function rivalry(p, add) {
    const r = p.rival,
      other = players.get(r?.id);
    if (!other) return;
    const total = r.wins + r.losses;
    const plain = shortNick(other.nick);
    let title = plain ? "Опять ты!" : "Твой соперник";
    let story =
      counted(total, "раз", "раза", "раз") + " вы занимали первые два места.";
    if (r.swapDate) {
      story =
        dateInWords(r.swapDate) +
        " вы дважды забрали золото и серебро. Во второй раз просто поменялись стульями.";
    } else if (r.alternating) {
      title = "У вас там график?";
      story +=
        " А под конец — " +
        counted(r.alternating, "победа", "победы", "побед") +
        " строго по очереди.";
    } else if (r.comeback) {
      title = "Вот это камбэк";
      story =
        "Сначала 0:" +
        r.losses +
        ". А потом " +
        counted(r.wins, "победа", "победы", "побед") +
        " подряд — все твои.";
    } else if (r.wins === r.losses) {
      story += " Победы тоже поделили поровну.";
    } else if (Math.abs(r.wins - r.losses) === 1) {
      story += " Разница — одна победа.";
    }
    add(title, plain ? "Ты и " + other.nick : "«" + other.nick + "»", story, {
      duel: r,
    });
  }
  function busyCopy(p) {
    const [date, count, amount] = p.busiest;
    const label = dateInWords(date) + " · " + money(amount) + " призовых";
    const places = p.busiestPlaces;
    if (!places) return label;
    const wins = places.filter((place) => place === 1).length;
    if (wins && places.includes(2) && places.includes(3)) {
      return (
        label +
        ". Золото, серебро, бронза" +
        (wins === 2
          ? " и ещё одно золото про запас."
          : " — весь пьедестал за день.")
      );
    }
    if (wins >= 2) return label + ". Первых мест — " + wins + ".";
    if (count === 2 && places[0] === places[1])
      return (
        label + ". Два разных турнира. И оба раза " + places[0] + "‑е место."
      );
    if (count === 2 && wins && places.includes(2))
      return label + ". Золото и серебро за один день.";
    return label;
  }
  function favoriteCopy(p) {
    const n = p.favorite[0];
    const [next, third] = p.favoriteRivals || [];
    const wins = counted(n, "победа", "победы", "побед");
    if (third && n > next[1] + third[1])
      return (
        "У тебя " +
        wins +
        ". У двух ближайших соперников вместе — " +
        (next[1] + third[1]) +
        "."
      );
    if (
      next &&
      n === next[1] &&
      third?.[1] !== n &&
      players.has(next[0]) &&
      shortNick(players.get(next[0]).nick)
    )
      return (
        "Вы с " +
        players.get(next[0]).nick +
        " делите первое место — по " +
        wins +
        "."
      );
    if (next && n > next[1])
      return (
        "У тебя " +
        wins +
        " — больше всех в клубе. У ближайшего соперника — " +
        next[1] +
        "."
      );
    if (next && n === next[1])
      return (
        "Делишь первое место с другими игроками. У каждого по " + wins + "."
      );
    if (n === p.first)
      return "Все твои победы за год — здесь. Всего " + n + ".";
    return "Здесь у тебя " + n + " из " + p.first + " побед за год.";
  }
  function highlights(p, add) {
    if (p.daily > 1)
      add(
        "Личный рекорд",
        counted(p.daily, "победа", "победы", "побед"),
        "Столько турниров удалось выиграть за один день."
      );
    else if (p.first && p.night >= 3 && p.night * 2 >= p.first)
      add(
        "Ночные турниры",
        counted(p.night, "победа", "победы", "побед"),
        "Как минимум половина твоих побед — в турнирах со стартом с 22:00 до 06:00."
      );
  }
  function personalSlides(add) {
    const a = personal.activity,
      show = personal.showcase;
    if (me?.firstPrizeDay)
      add(
        "Первый день в призах · 2026",
        dateInWords(me.firstPrizeDay.date),
        "Призовые за день — " + money(me.firstPrizeDay.amount)
      );
    if (show?.garage?.loadout) {
      const name =
        {
          bicycle: "Велосипед",
          scooter: "Самокат",
          hoverboard: "Ховерборд",
          "bmw-e60": "BMW E60",
          "mustang-gt500": "Mustang GT500",
        }[show.selectedTransport] || "Твой транспорт";
      add("Твой гараж", name, "", "vehicle");
    }
    if (a?.deal?.count) {
      const { count, ticket, bonus } = a.deal;
      const spins = counted(count, "крутка", "крутки", "круток");
      const known = [ticket, bonus].every((n) => Number.isFinite(n) && n >= 0);
      if (known && ticket + bonus > 0) {
        const breakdown = ticket && bonus
          ? money(ticket) + " на билеты и " + money(bonus) + " бонусами"
          : ticket ? "На билеты" : "Бонусами";
        add(
          "В «Крутке дня» выиграно",
          money(ticket + bonus),
          breakdown,
          { spins: true, detail: spins + " за всё время" }
        );
      } else {
        add(
          "Крутка дня · за всё время",
          spins,
          known ? "Пока без выигрышей" : "Сумма выигрыша пока недоступна",
          { spins: true }
        );
      }
    }
    if (a?.raffle?.wins)
      add(
        "Розыгрыши · за всё время",
        money(a.raffle.amount),
        counted(a.raffle.wins, "победа", "победы", "побед") + " в розыгрышах"
      );
    if (a?.friends)
      add(
        "Друзья в клубе",
        fmt(a.friends),
        a.friends === 8 ? "Вместе с тобой — полный стол на девятерых." : ""
      );
    const rare = milestones()[0];
    if (rare)
      add(
        "Твоё достижение",
        rare.title,
        "Есть у " +
          rare.ids.length +
          " из " +
          data.players.length +
          " игроков в турнирном архиве."
      );
  }
  async function paintPersonal(vehicle) {
    const host = dialog.querySelector(".yr-story-media"),
      look = personal.showcase;
    if (!host || !look?.garage?.loadout) return;
    const status = host.querySelector("span");
    const canvas = host.querySelector("canvas");
    try {
      await window.pokerEnsureScriptDomains(["garage"]);
      if (!host.isConnected) return;
      if (vehicle) {
        const model = window.PokerGarage?.levelVehicles?.find(
          (v) => v.id === look.garage.loadout.villaKit?.vehicle
        );
        const name = model?.title || window.pokerYearVehicleName?.(look);
        if (name) {
          const heading = dialog.querySelector(".story h2");
          heading.textContent = name;
          heading.classList.toggle("yr-long", name.length > 12);
        }
        await window.pokerYearVehicle(canvas, look);
        for (let i = 0; i < 150 && !canvas.dataset.vehicleRenderer; i++) {
          if (!host.isConnected) return;
          if (canvas.getAttribute("aria-busy") === "false") throw Error();
          await new Promise((resolve) => setTimeout(resolve, 100));
        }
        if (!canvas.dataset.vehicleRenderer) throw Error();
      } else {
        const result =
          portrait ||
          (await (window.pokerYearPortrait || window.pokerWeeklyPortrait)(
            look.garage.loadout
          ));
        if (!host.isConnected) return;
        portrait = result;
        canvas.width = result.width;
        canvas.height = result.height;
        canvas.getContext("2d").drawImage(result, 0, 0);
      }
      status.hidden = true;
      canvas.hidden = false;
    } catch {
      status.innerHTML = button("redraw", "Повторить загрузку");
    }
  }
  function home() {
    render(
      "home",
      stage() +
        '<h2 class="yr-title">Твой год</h2><small>Два туза · Итоги года</small><p>С 01.01 по ' +
        data.through +
        "</p>" +
        button("mine", "Моя история →", "primary") +
        '<div class="pair">' +
        button("shelf", "Моя витрина") +
        button("stats", "Год в цифрах") +
        "</div>"
    );
  }
  async function yearRequest(action, fields) {
    return window.pokerSocialRequest("player-hall", {
      action: "year-" + action,
      ...fields,
    });
  }
  async function extras(action = "gifts") {
    const host = dialog.querySelector("#yr-extras");
    if (!host) return;
    host.innerHTML = '<p role="status">Загружаем коллекцию…</p>';
    try {
      const r = await yearRequest(action);
      if (!host.isConnected) return;
      const items = (r.owned || []).filter((title) => title === "Участник 2026");
      host.innerHTML =
        (items.length || r.available
          ? '<div class="yr-suit"><img alt="Клубный смокинг" src="./assets/player-hall/gala-2026.webp"><div><small>Коллекция · 2026</small><h3>Бордовый<br>бархат</h3><span>Смокинг с золотой пикой</span></div></div>'
          : "") +
        (items.length
          ? '<p class="note">Вилла → Гардероб → Пиджаки. Смокинг надевается вместе с брюками и туфлями.</p>' +
            '<div class="yr-brass yr-earned">' +
            '<div class="yr-winner"><strong>Участник 2026</strong><b>Медаль</b></div>' +
            "</div>" +
            button(
              r.frame ? "unframe" : "frame",
              r.frame ? "Снять рамку 2026" : "Надеть рамку 2026"
            )
          : "") +
        (r.available
          ? "<p>В коллекции участника смокинг, рамка и медаль.</p>" +
            button("claim", "Получить коллекцию", "primary")
          : items.length
          ? ""
          : "<p>Для получения нужен привязанный Poker21 с результатом в архиве турниров за 2026 год.</p>");
      if (action === "frame" || action === "unframe")
        window.pokerRefreshOwnAppearance?.(true);
    } catch (e) {
      host.innerHTML =
        "<p>" + esc(e.message) + "</p>" + button("gifts", "Проверить ещё раз");
    }
  }
  async function games() {
    render(
      "games",
      '<h2>За игровым столом</h2><p>Текущий рейтинг за всё время · топ-3 по режимам</p><div id="yr-games" role="status">Загружаем рейтинги…</div>'
    );
    const token = version;
    const results = await Promise.all(
      ["chess", "short", "long"].flatMap((discipline, i) =>
        ["free", "paid"].map(async (ratingMode) => {
          const title =
            ["Шахматы", "Короткие нарды", "Длинные нарды"][i] +
            " · " +
            (ratingMode === "free" ? "без ставки" : "со ставкой");
          try {
            const response = await fetch(
              (typeof getApiBase === "function"
                ? getApiBase()
                : location.origin) + "/api/board-games",
              {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "omit",
                body: JSON.stringify({
                  action: "public-ranking",
                  discipline,
                  ratingMode,
                }),
                signal: AbortSignal.timeout(12000),
              }
            );
            const result = await response.json();
            if (!result.ok) throw Error();
            return (
              "<section><h3>" +
              title +
              "</h3><small>Место · игрок · победы</small>" +
              (result.ranking
                .slice(0, 3)
                .map((r) => line(r.rank + ". " + r.name, r.wins))
                .join("") || "<p>Пока нет партий</p>") +
              "</section>"
            );
          } catch {
            return "<p>" + title + " · нет связи</p>";
          }
        })
      )
    );
    if (version === token)
      dialog.querySelector("#yr-games").innerHTML =
        results.join("") + button("games", "Обновить");
  }
  function stats() {
    const n = data.players.filter((p) => p.paid).length;
    render(
      "stats",
      "<small>Призовые · по " +
        data.through +
        "</small><h2>" +
        money(data.total) +
        "</h2><p>Сумма призов без вычета бай-инов</p><section>" +
        [
          ["Турниры", data.events],
          ["Победы", data.first],
          ["Попадания в деньги", data.paid],
          ["Игроки с призами", n],
          ["Победители", data.players.filter((p) => p.first).length],
          ["Весь пьедестал наш", data.sweep],
          ["Призы от 100 000 ₽", data.players.reduce((s, p) => s + p.big, 0)],
        ]
          .map(([a, b]) => line(a, fmt(b)))
          .join("") +
        "</section>" +
        chart() +
        "<details><summary>Призовые и победы по месяцам</summary><section>" +
        data.months
          .map(([v, w], i) => line(months[i], money(v) + " · " + w))
          .join("") +
        "</section></details>" +
        '<section><small>Рейтинг по сумме призовых с января</small><h3 id="yr-month"></h3><div id="yr-race"></div><input type="range" min="1" max="12" value="12" aria-label="Месяц">' +
        button("play", "Запустить гонку") +
        "</section>" +
        '<section><h3>Календарь призовых</h3><p class="note">Выбери месяц ползунком и нажми на дату. Чем ярче день, тем больше призовых.</p><div id="yr-grid"></div><p id="yr-date" aria-live="polite"></p></section>' +
        "<details><summary>Чемпионы сезонов</summary><section>" +
        data.players
          .flatMap((p) =>
            p.seasons
              .filter((r) => r[2] === 1)
              .map((r) => line(r[0] + " · Лига " + r[1], p.nick))
          )
          .join("") +
        "</section></details>" +
        button("games", "Настольные игры →") +
        '<p class="note">Источник — турнирный архив клуба за 2026 год по ' +
        data.through +
        ". Известные варианты ников объединены. Даты без данных пропущены.</p>"
    );
    const slider = dialog.querySelector("input");
    slider.oninput = () => {
      stop();
      showMonth(+slider.value);
    };
    showMonth(12);
  }
  function showMonth(n) {
    month = n;
    const [sum, wins] = data.months[n - 1];
    dialog.querySelector("#yr-value").textContent =
      months[n - 1] + " · " + money(sum) + " · Победы " + wins;
    dialog
      .querySelectorAll("[data-month]")
      .forEach((el) =>
        el.setAttribute("aria-pressed", String(+el.dataset.month === n))
      );
    dialog.querySelector("input").value = n;
    dialog.querySelector("[data-y=play]").textContent = timer
      ? "Пауза"
      : "Запустить гонку";
    dialog.querySelector("#yr-month").textContent = months[n - 1] + " · топ-10";
    const rank = data.players
      .map((p) => [p.nick, p.months.slice(0, n).reduce((a, b) => a + b, 0)])
      .filter((r) => r[1])
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10);
    dialog.querySelector("#yr-race").innerHTML = rank
      .map(
        ([name, value], i) =>
          '<div class="line race" style="--pct:' +
          (100 * value) / rank[0][1] +
          '%"><span>' +
          (i + 1) +
          ". " +
          esc(name) +
          "</span><b>" +
          money(value) +
          "</b></div>"
      )
      .join("");
    const days = new Map(
      data.days
        .filter(([date]) => +date.slice(3, 5) === n)
        .map(([date, v]) => [+date.slice(0, 2), v])
    );
    const max = Math.max(1, ...days.values());
    const offset = (new Date(2026, n - 1, 1).getDay() + 6) % 7;
    dialog.querySelector("#yr-grid").innerHTML =
      "<b>" +
      months[n - 1] +
      '</b><div class="calendar">' +
      ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"]
        .map((d) => "<small>" + d + "</small>")
        .join("") +
      "<i></i>".repeat(offset) +
      Array.from({ length: new Date(2026, n, 0).getDate() }, (_, i) =>
        days.has(i + 1)
          ? '<button data-y="day" data-value="' +
            days.get(i + 1) +
            '" style="background:rgba(207,66,74,' +
            (0.18 + 0.82 * Math.sqrt(days.get(i + 1) / max)) +
            ')">' +
            (i + 1) +
            "</button>"
          : "<span>–</span>"
      ).join("") +
      "</div>";
    dialog.querySelector("#yr-date").textContent = "";
  }
  async function mine(shelf = false) {
    render("mine", '<p role="status">Загружаем твои итоги…</p>');
    const token = version;
    const [info, details] = await Promise.all([
      Promise.resolve()
        .then(() => window.loadCurrentProfileUserInfo())
        .catch(() => null),
      loadPersonal(shelf),
    ]);
    if (version !== token || !dialog.open) return;
    if (!info?.ok && !details.badges && !details.showcase && !details.activity)
      return render(
        "mine",
        "<h2>Профиль недоступен</h2><p>Проверь вход в приложение и подключение к сети.</p>" +
          button(shelf ? "shelf" : "mine", "Повторить") +
          button("stats", "Год клуба")
      );
    const profile = info?.ok ? info : {};
    personal = { ...details, profileLoaded: !!info?.ok };
    portrait = null;
    // Prefer the same bound tournament identity that grants the annual rewards.
    // Older servers can still return only the list of achievements.
    const keys =
      details.bound === false
        ? []
        : details.playerKey
        ? [details.playerKey]
        : [
            profile.tournamentRatingNick,
            details.showcase?.nick,
            profile.pokerPlusNickname,
            profile.poker21Nickname,
            profile.ratingNick,
          ]
            .filter(Boolean)
            .map((s) => String(s).trim().toLowerCase());
    me = keys
      .map(
        (id) =>
          players.get(id) || data.players.find((p) => p.aliases.includes(id))
      )
      .find(Boolean);
    if (shelf) {
      render(
        "shelf",
        "<small>Моя витрина · 2026</small><h2>" +
          esc(me?.nick || "Мои награды") +
          "</h2>" +
          button("mine", "Смотреть историю", "primary") +
          '<section id="yr-extras"></section>' +
          badges() +
          (!personal.badges
            ? button("shelf", "Повторить загрузку достижений")
            : "") +
          (me?.seasons.length
            ? "<h3>Мои сезоны</h3>" +
              me.seasons
                .map((r) => line(r[0] + " · Лига " + r[1], r[2] + "-е место"))
                .join("")
            : "") +
          button("stats", "Год в цифрах")
      );
      return extras();
    }
    slides = [];
    index = 0;
    const add = (title, value, text, picture) =>
      slides.push({ title, value, text, picture });
    const displayName =
      me?.nick ||
      (details.bound !== false && profile.pokerPlusNickname) ||
      personal.showcase?.name ||
      "Мой год";
    add(
      "Два туза",
      displayName,
      me
        ? opening(me)
        : keys.length || details.bound
        ? "В архиве за год пока нет результатов с твоим ником."
        : "Привяжи Poker21 в профиле, чтобы увидеть свои турнирные результаты."
    );
    personalSlides(add);
    if (profile.level > 0) add("Твой профиль", "Уровень " + profile.level, "");
    const activity = profile.reviewActivity;
    if (activity?.actions)
      add(
        "Разборы за всё время",
        fmt(activity.actions),
        "Публикации и комментарии · Бонусы — " + fmt(activity.bonusEarned || 0)
      );
    if (me?.paid) {
      const p = me,
        best = Math.max(...p.months),
        count = data.players.filter((q) => q.paid).length;
      if (p.paid > 1)
        add(
          "Твои призовые",
          money(p.total),
          p.paid > 365
            ? counted(p.paid, "раз", "раза", "раз") +
                " в деньгах. А год‑то не високосный."
            : counted(p.paid, "попадание", "попадания", "попаданий") +
                " в деньги"
        );
      if (p.first + p.second + p.third)
        add("Твой пьедестал", fmt(p.first + p.second + p.third), podiumCopy(p));
      rivalry(p, add);
      const share = Math.round((100 * p.best[0]) / p.total);
      add(
        "Главный занос",
        money(p.best[0]),
        [
          p.best[1] && !/^\d+:\d+$/.test(p.best[1]) ? p.best[1] : "",
          dateInWords(p.best[2]),
          p.bestPlace > 0 ? p.bestPlace + "‑е место" : "",
        ]
          .filter(Boolean)
          .join(" · ") +
          (p.bestPlace === 2 && p.bestWin > 0 && p.best[0] > p.bestWin
            ? ". Серебро дороже золота. Лучший приз за победу — " +
              money(p.bestWin) +
              "."
            : p.paid > 1 && share >= 20 && share < 100
            ? ". Это " + share + "% твоих призовых за год."
            : "")
      );
      if (p.busiest) {
        const n = p.busiest[1];
        add(
          "Твой рекорд за день",
          counted(n, "попадание", "попадания", "попаданий") + " в деньги",
          busyCopy(p),
          { busy: n }
        );
      }
      if (p.months.filter(Boolean).length > 1)
        add(
          "Лучший месяц",
          months[p.months.indexOf(best)],
          money(best) + " призовых"
        );
      if (p.series[0] > 1) {
        const [day, month, year] = p.series[1].split(".").map(Number);
        const first = new Date(
          Date.UTC(year, month - 1, day - p.series[0] + 1)
        );
        const shortDate = new Intl.DateTimeFormat("ru-RU", {
          day: "numeric",
          month: "long",
          timeZone: "UTC",
        });
        add(
          "Дней подряд в призах",
          p.series[0],
          shortDate.format(first) +
            " — " +
            shortDate.format(Date.UTC(year, month - 1, day))
        );
      }
      if (p.favorite && p.favorite[0] > 1) {
        add("Твой турнир", p.favorite[1], favoriteCopy(p));
      }
      if (p.heroes || p.big)
        add(
          "Достижения года",
          p.heroes ? "Герой дня × " + p.heroes : "Крупный выигрыш",
          p.big
            ? "Призов от 100 000 ₽ — " + p.big
            : "Лучший результат среди игроков клуба за день"
        );
      const rank = 1 + data.players.filter((q) => q.total > p.total).length;
      const topPercent = Math.ceil((100 * rank) / count);
      add(
        "По сумме призовых",
        "Из " + count + " игроков",
        rank === 1 &&
          data.players[1]?.total > 0 &&
          p.total > data.players[1].total
          ? "Отрыв от второго места — " +
              money(p.total - data.players[1].total) +
              "."
          : rank <= Math.ceil(count / 2)
          ? "Ты в топ-" + topPercent + "% клуба по призовым."
          : "В зачёте только игроки с призовыми.",
        { rank }
      );
      highlights(p, add);
    } else {
      if (me?.archive) {
        const { place, title, date, start } = me.archive;
        add(
          place ? "Твой лучший финиш" : "Турнир из твоего архива",
          place ? place + "‑е место" : title || dateInWords(date),
          [
            place && title,
            (place || title) && dateInWords(date),
            start && "старт в " + start,
          ]
            .filter(Boolean)
            .join(" · "),
          { archive: true }
        );
      }
      add(
        "Твой клуб",
        counted(data.first, "победа", "победы", "побед"),
        "Все призовые клуба за год — " + money(data.total)
      );
      add(
        "Момент года",
        money(Math.max(0, ...data.players.map((p) => p.best?.[0] || 0))),
        "Самый крупный выигрыш в архиве за 2026 год"
      );
    }
    add(
      "Два туза · 2026",
      displayName,
      me?.paid
        ? money(me.total) +
            " · Победы — " +
            me.first +
            " · В призах — " +
            me.paid
        : "До встречи за столом!"
    );
    story();
    displayPending = true;
    confirmDisplay();
  }
  function aces() {
    return '<div class="yr-aces" aria-hidden="true"></div>';
  }
  function bestCalendar() {
    const m = me.months.indexOf(Math.max(...me.months));
    const days = new Map(me.bestDays);
    const peak = Math.max(...days.values());
    const peakDay = me.bestDays.find((d) => d[1] === peak)[0];
    const offset = (new Date(Date.UTC(2026, m, 1)).getUTCDay() + 6) % 7;
    const length = new Date(Date.UTC(2026, m + 1, 0)).getUTCDate();
    const cells = Array.from({ length }, (_, i) => {
      const day = i + 1,
        value = days.get(day);
      const start = i === 0 ? ' style="grid-column:' + (offset + 1) + '"' : "";
      if (value == null) return "<span" + start + ">" + day + "</span>";
      const label =
        String(day).padStart(2, "0") +
        "." +
        String(m + 1).padStart(2, "0") +
        " · " +
        money(value);
      return (
        '<button data-y="personal-day"' +
        start +
        ' title="' +
        label +
        '" aria-label="' +
        label +
        '" aria-pressed="' +
        (day === peakDay) +
        '">' +
        day +
        "</button>"
      );
    });
    return (
      '<div class="yr-month-grid"><div class="yr-week">' +
      ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"]
        .map((d) => "<b>" + d + "</b>")
        .join("") +
      cells.join("") +
      '</div><div class="yr-day-result" aria-live="polite">Лучший день · ' +
      money(peak) +
      "</div></div>"
    );
  }
  function storyGraphic(s) {
    const t = s.title;
    if (s.picture?.duel) {
      const { wins, losses } = s.picture.duel;
      return (
        '<div class="yr-duel"><span>Победы</span><strong>' +
        wins +
        " : " +
        losses +
        "</strong><em>" +
        (wins === losses
          ? "Ничья"
          : wins > losses
          ? "В твою пользу"
          : "В пользу соперника") +
        "</em></div>"
      );
    }
    if (s.picture?.busy) return '<div class="yr-photo winnings"></div>';
    if (t === "Твоё достижение" || t === "Достижения года")
      return '<div class="yr-photo honour"></div>';
    if (t.startsWith("Розыгрыши"))
      return '<div class="yr-photo winnings"></div>';
    if (t === "Твой турнир" || t === "Друзья в клубе" || t === "Твой клуб")
      return '<div class="yr-photo felt"></div>';
    if (t === "Личный рекорд" || t === "Ночные турниры")
      return '<div class="yr-photo honour"></div>';
    if (t === "Твой пьедестал")
      return (
        '<div class="yr-steps">' +
        [me.second, me.first, me.third]
          .map(
            (n, i) =>
              '<strong aria-label="' +
              [2, 1, 3][i] +
              " место · " +
              n +
              '">' +
              n +
              "</strong>"
          )
          .join("") +
        "</div>"
      );
    if (t === "Твои призовые") {
      const max = Math.max(...me.months, 1);
      const top = me.months.indexOf(max);
      return (
        '<div class="yr-chips"></div><div class="yr-bars" role="group" aria-label="Призовые по месяцам">' +
        me.months
          .map((v, i) => {
            const label = months[i] + " · " + money(v);
            return (
              '<button data-y="personal-month" aria-pressed="' +
              (i === top) +
              '" style="--v:' +
              (100 * v) / max +
              '%" title="' +
              label +
              '" aria-label="' +
              label +
              '"><i></i><span>' +
              months[i][0] +
              "</span></button>"
            );
          })
          .join("") +
        '</div><div class="yr-best" aria-live="polite">' +
        months[top] +
        " · " +
        money(max) +
        "</div>"
      );
    }
    if (t === "Лучший месяц" && me.bestDays?.length) return bestCalendar();
    if (t === "Дней подряд в призах")
      return (
        '<div class="yr-days" style="--cols:' +
        Math.min(7, s.value) +
        '">' +
        Array.from(
          { length: s.value },
          (_, i) => "<b>" + (i + 1) + "</b>"
        ).join("") +
        "</div>"
      );
    if (
      s.picture?.archive ||
      t === "Главный занос" ||
      s.picture?.spins
    )
      return aces();
    if (s.picture?.rank) {
      const rank = s.picture.rank;
      return (
        '<div class="yr-place"><span>♠</span><strong>' +
        rank +
        "</strong><em>место</em></div>"
      );
    }
    return "";
  }
  function fitName(heading) {
    if (!heading.isConnected) return;
    heading.style.removeProperty("font-size");
    heading.style.whiteSpace = "nowrap";
    const scale = heading.clientWidth / heading.scrollWidth;
    if (scale < 1) {
      const size = Math.floor(
        parseFloat(getComputedStyle(heading).fontSize) * scale * 0.97
      );
      heading.style.fontSize = Math.max(size, 22) + "px";
      if (size < 22) heading.style.whiteSpace = "normal";
    }
  }
  function story() {
    const s = slides[index],
      last = index === slides.length - 1;
    const vehicle = s.picture === "vehicle";
    const graphic = storyGraphic(s);
    const payout = s.title === "Твои призовые";
    const type = vehicle
      ? "motor"
      : payout
      ? "payout"
      : graphic
      ? "record"
      : "player";
    const title = payout ? "Призовые за год" : s.title;
    const value = s.value;
    const desc = s.text;
    const live = !graphic && personal.showcase?.garage?.loadout;
    const media =
      graphic ||
      (live
        ? '<div class="yr-story-media"><canvas hidden></canvas><span role="status">Загружаем ' +
          (vehicle ? "транспорт" : "персонажа") +
          "…</span></div>"
        : Object.hasOwn(art, me?.id)
        ? '<img alt="" src="' + art[me.id] + '">'
        : aces());
    render(
      "story",
      '<div class="story ' +
        type +
        (!index ? " cover" : "") +
        (last ? " finale" : "") +
        '"><div class="yr-track" aria-hidden="true">' +
        slides
          .map((_, i) => '<i class="' + (i <= index ? "seen" : "") + '"></i>')
          .join("") +
        '</div><div class="yr-poster"><div class="yr-print" aria-hidden="true">' +
        (type === "player" ? "2026" : "") +
        "</div>" +
        media +
        '</div><div class="yr-caption"><small>' +
        esc(title) +
        "</small><h2>" +
        esc(value) +
        "</h2><p>" +
        (last && me?.paid
          ? '<span class="yr-recap-amount">' +
            money(me.total) +
            '</span><span class="yr-recap-details">Побед · ' +
            me.first +
            " &nbsp; / &nbsp; В призах · " +
            me.paid +
            "</span>"
          : esc(desc)) +
        (s.picture?.detail
          ? '<span class="yr-recap-details">' + esc(s.picture.detail) + "</span>"
          : "") +
        (!index &&
        (!personal.profileLoaded ||
          !personal.activity ||
          !personal.badges ||
          !personal.showcase?.garage?.loadout)
          ? '</p><p class="note">Часть данных профиля не загрузилась. ' +
            button("mine", "Повторить")
          : "") +
        "</p></div><footer><span>" +
        String(index + 1).padStart(2, "0") +
        " / " +
        String(slides.length).padStart(2, "0") +
        "</span>" +
        (last
          ? button("share", "Поделиться карточкой", "primary")
          : '<button data-y="next" aria-label="Дальше">→</button>') +
        "</footer></div>" +
        (last
          ? '<div role="status" id="yr-share"></div><p class="note">Турниры по ' +
            data.through +
            (me?.paid ? " · Призовые без вычета бай-инов" : "") +
            '</p><div class="pair">' +
            button("shelf", "Моя витрина") +
            button("stats", "Год в цифрах") +
            "</div>"
          : "")
    );
    if (live) paintPersonal(vehicle);
    const caption = dialog.querySelector(".yr-caption h2");
    const length = String(value).length;
    if ((!index || last) && length > 8) caption.classList.add("yr-medium");
    if (length > 12) caption.classList.add("yr-long");
    if (length > 24) caption.classList.add("yr-longer");
    if (!index || last) {
      fitName(caption);
      document.fonts.ready.then(() => fitName(caption));
    }
    if (
      s.title === "Твои призовые" &&
      !matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      const title = dialog.querySelector(".yr-caption h2"),
        start = performance.now(),
        amount = me.total;
      function frame(now) {
        if (!title.isConnected) return;
        const t = Math.min(1, Math.max(0, (now - start) / 750));
        title.textContent = money(Math.round(amount * (1 - (1 - t) ** 3)));
        if (t < 1) requestAnimationFrame(frame);
      }
      frame(start);
    }
  }
  async function share() {
    const output = dialog.querySelector("#yr-share");
    output.textContent = "Готовим карточку…";
    const c = document.createElement("canvas");
    c.width = 1080;
    c.height = 1350;
    const ctx = c.getContext("2d"),
      bg = ctx.createRadialGradient(540, 370, 60, 540, 370, 960);
    bg.addColorStop(0, "#206451");
    bg.addColorStop(1, "#03130f");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1080, 1350);
    ctx.strokeStyle = "#d5a35b";
    ctx.lineWidth = 3;
    ctx.strokeRect(38, 38, 1004, 1274);
    function label(text, y, size, color = "#ffdfa1") {
      ctx.fillStyle = color;
      ctx.font = "italic 600 " + size + "px YearDisplay, Georgia, serif";
      ctx.textAlign = "center";
      ctx.fillText(text, 540, y, 930);
    }
    label("Д В А   Т У З А", 150, 42);
    label("2026", 488, 399, "#fff1d2");
    const img = new Image();
    img.src = Object.hasOwn(art, me?.id) ? art[me.id] : "./assets/year26-aces.webp";
    try {
      if (!portrait && personal.showcase?.garage?.loadout) {
        await window.pokerEnsureScriptDomains(["garage"]);
        if (!output.isConnected) return;
        const saved = await (
          window.pokerYearPortrait || window.pokerWeeklyPortrait
        )(personal.showcase.garage.loadout);
        if (!output.isConnected) return;
        portrait = saved;
      }
      if (!portrait) await img.decode();
      if (!output.isConnected) return;
      const visual = portrait || img;
      ctx.save();
      ctx.beginPath();
      ctx.rect(40, 170, 1000, 1140);
      ctx.clip();
      const h = portrait ? 2280 : 440,
        w = (h * visual.width) / visual.height;
      ctx.drawImage(visual, 540 - w / 2, portrait ? 195 : 330, w, h);
      const fade = ctx.createLinearGradient(0, 550, 0, 795);
      fade.addColorStop(0, "#03130f00");
      fade.addColorStop(1, "#03130f");
      ctx.fillStyle = fade;
      ctx.fillRect(40, 550, 1000, 760);
    } catch {
      label("♠", 670, 260);
    } finally {
      ctx.restore();
    }
    if (!me?.paid && personal.activity) {
      const a = personal.activity;
      label(
        me?.nick || personal.showcase?.name || "Мой год",
        920,
        75,
        "#fff6dc"
      );
      label(
        "Крутка дня · " + fmt(a.deal.count) + "     Друзей · " + fmt(a.friends),
        1070,
        54,
        "#fff6dc"
      );
      label("В приложении за всё время", 1210, 34);
    } else {
      label(me?.paid ? me.nick : "Итоги клуба", 858, 75, "#fff6dc");
      const r = me?.paid ? me : data;
      label(money(r.total), 1010, 103);
      label(
        "Победы · " + r.first + "     В призах · " + r.paid,
        1110,
        46,
        "#fff6dc"
      );
      label("Турниры с 01.01 по " + data.through, 1240, 34);
    }
    const blob = await new Promise((resolve) => c.toBlob(resolve));
    if (!output.isConnected) return;
    if (!blob) {
      output.textContent = "Не удалось создать карточку. Попробуй ещё раз.";
      return;
    }
    const file = new File([blob], "Два-туза-2026.png", { type: "image/png" });
    output.innerHTML = '<a download="Два-туза-2026.png">Сохранить PNG</a>';
    const link = output.firstChild;
    link.href = URL.createObjectURL(blob);
    setTimeout(() => URL.revokeObjectURL(link.href), 120000);
    if (navigator.canShare?.({ files: [file] })) {
      try {
        await navigator.share({ files: [file] });
      } catch (e) {
        if (e.name !== "AbortError") output.append(" · Скачай по ссылке");
      }
    } else link.click();
  }
  function step(delta) {
    if (page !== "story") return;
    if (index + delta < 0) return home();
    if (index + delta < slides.length) {
      index += delta;
      story();
    }
  }
  function act(action, el) {
    if (action === "close") return dialog.close();
    if (action === "back")
      return page === "story" && index
        ? step(-1)
        : page === "home" || !data
        ? dialog.close()
        : home();
    if (action === "play") {
      if (timer) {
        stop();
        showMonth(month);
        return;
      }
      timer = setInterval(() => {
        if (month === 11) stop();
        showMonth(month + 1);
      }, 1150);
      showMonth(1);
      return;
    }
    if (action === "personal-month" || action === "personal-day") {
      const group = el.parentElement;
      group
        .querySelectorAll("button")
        .forEach((button) =>
          button.setAttribute("aria-pressed", String(button === el))
        );
      group.nextElementSibling.textContent = el.title;
      return;
    }
    if (action === "day") {
      dialog.querySelector("#yr-date").textContent =
        el.textContent +
        "." +
        String(month).padStart(2, "0") +
        " · " +
        money(+el.dataset.value);
      return;
    }
    const actions = {
      month: () => {
        stop();
        showMonth(+el.dataset.month);
      },
      redraw: story,
      gifts: () => extras(),
      claim: () => extras("claim"),
      frame: () => extras("frame"),
      unframe: () => extras("unframe"),
      home,
      mine,
      shelf: () => mine(true),
      stats,
      awards: stats, // Older cached Hall links.
      games,
      share,
      next: () => step(1),
      retry: () => open(opener),
    };
    if (Object.hasOwn(actions, action)) actions[action]();
  }
  let entryAccount, displayPending = false;
  function confirmDisplay() {
    if (!displayPending || !dialog?.open || page !== "story" || document.hidden) return;
    displayPending = false;
    const accountId = entryAccount;
    const session = version;
    yearRequest("seen", { accountId }).catch(() => {
      if (version === session && dialog.open)
        yearRequest("seen", { accountId }).catch(() => {});
    });
  }
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) confirmDisplay();
  });
  window.pokerOpenYear2026 = (accountId) => {
    if (dialog?.open) return;
    entryAccount = accountId;
    open(null);
    return dialog;
  };
  window.addEventListener("poker-auth-changed", () => dialog?.close());
  async function open(entry) {
    opener = entry;
    if (!dialog) {
      dialog = document.createElement("dialog");
      dialog.id = "yr26";
      dialog.setAttribute("aria-label", "Итоги 2026 года");
      document.body.append(dialog);
      dialog.onclick = (e) => {
        const el = e.target.closest("[data-y]");
        if (el) act(el.dataset.y, el);
      };
      dialog.onclose = () => {
        version++;
        entryAccount = undefined;
        displayPending = false;
        stop();
        dialog.replaceChildren();
        personal = {};
        portrait = null;
        slides = null;
        me = null;
        opener?.focus({ preventScroll: true });
      };
      dialog.onkeydown = (e) => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      };
      dialog.ontouchstart = (e) => {
        originX = e.touches[0].clientX;
      };
      dialog.ontouchend = (e) => {
        const dx = originX - e.changedTouches[0].clientX;
        if (Math.abs(dx) > 65) step(Math.sign(dx));
      };
    }
    if (!dialog.open) dialog.showModal();
    if (window.pokerEnsureStyleDomains) {
      const current = ++version;
      try { await window.pokerEnsureStyleDomains(["year-2026"]); }
      catch {
        if (current === version && dialog.open) {
          dialog.close();
          window.alert("Не удалось загрузить оформление итогов года. Попробуй ещё раз.");
        }
        return;
      }
      if (!dialog.open || current !== version) return;
    }
    if (entry?.dataset.year26 === "club") return clubFeed();
    if (!data) {
      render("loading", '<p role="status">Загружаем итоги года…</p>');
      const token = version;
      try {
        const response = await fetch("./year-2026.json", {
          cache: "no-cache",
          signal: AbortSignal.timeout(15000),
        });
        if (!response.ok) throw Error();
        const result = await response.json();
        if (token !== version || !dialog.open) return;
        players = new Map(result.players.map((p) => [p.id, p]));
        data = result;
      } catch {
        if (token === version)
          render(
            "error",
            "<p>Итоги пока недоступны</p>" + button("retry", "Повторить")
          );
        return;
      }
    }
    act(entry?.dataset.year26 || "mine");
  }
  document.addEventListener("click", (e) => {
    const entry = e.target.closest("[data-year26]");
    if (entry) open(entry);
  });
})();
