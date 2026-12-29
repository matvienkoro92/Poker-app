const assert = require("node:assert/strict");
const fs = require("node:fs");
const { chromium } = require("playwright");
const data = require("../year-2026.json");
const build = require("../scripts/generate-year-2026.cjs");
assert.deepEqual(
  JSON.parse(
    JSON.stringify(build(require("../lib/player-hall-tournament-results.json")))
  ),
  data
);
assert.equal(
  data.first,
  data.players.reduce((n, p) => n + p.first, 0)
);
assert.equal(data.months.length, 12);
assert(data.players.find((p) => p.id === "покерманки").series[0] >= 34);
assert(data.players.find((p) => p.id === "waaar").aliases.includes("waaarr"));
(async () => {
  const browser = await chromium.launch({ args: ["--no-sandbox"] });
  try {
    const page = await browser.newPage({
      viewport: { width: 375, height: 760 },
    });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    const base = process.env.YEAR_PUBLIC ? "public/" : "";
    const index = fs.readFileSync(base + "index.html", "utf8");
    const clubEntry = index.match(/<button[^>]*data-year26="club"[^>]*>.*?<\/button>/s)[0];
    const profileActions = fs
      .readFileSync(base + "html-fragments/profile.html", "utf8")
      .match(/<div id="profileYearActions"[^>]*>.*?<\/div>/s)[0];
    const hallLink = fs
      .readFileSync(base + "html-fragments/hall-of-fame.html", "utf8")
      .match(/<button[^>]*data-year26="stats"[^>]*>.*?<\/button>/s)[0];
    const links = profileActions + hallLink;
    let fail = true;
    await page.route("https://year.test/**", async (route) => {
      const name = new URL(route.request().url()).pathname.slice(1);
      if (!name)
        return route.fulfill({
          contentType: "text/html",
          body:
            '<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="styles-year-2026.css">' +
            clubEntry +
            links +
            '<script src="app-year-2026.js"></script><script>window.loadCurrentProfileUserInfo=async()=>({ok:true,tournamentRatingNick:window.nick,level:84});window.nick="ПокерМанки"</script>',
        });
      if (name === "year-2026.json" && fail) {
        fail = false;
        return route.fulfill({ status: 503, body: "" });
      }
      if (name === "api/board-games")
        return route.fulfill({
          json: { ok: true, ranking: [{ name: "Гость", wins: 5, rank: 1 }] },
        });
      if (!fs.existsSync(base + name)) return route.abort();
      return route.fulfill({ path: base + name });
    });
    await page.addInitScript(() => {
      window.prepareMock = () => {
        window.pokerEnsureScriptDomains = async () => {};
        window.pokerLoadOwnShowcase = async () => ({
          showcase: {
            name: "Гость",
            garage: {
              loadout: {
                ...window.PokerGarage.defaults,
                suit: "gala26",
                villaKit: { vehicle: 13 },
                roadLevel: 84,
              },
            },
          },
        });
        let claimed = false,
          frame = false;
        window.pokerSocialRequest = async (endpoint, { action }) => {
          if (action === "year-activity")
            return {
              // A cached response from the previous API must not imply club membership.
              journey: { first: Date.UTC(2026, 11, 12), days: 17 },
              friends: 12,
              xp: 3840, // A legacy response must not restore the retired XP slide.
              deal: window.spinStats || { count: 307, ticket: 5200, bonus: 1250 },
              raffle: { wins: 3, amount: 3000 },
            };
          if (action === "year-achievements")
            return {
              ...window.yearIdentity,
              items: [
                { id: "month", title: "Чемпион месяца" },
                { id: "year26-legacy", title: "Терминатор · 2026" },
              ],
            };
          if (endpoint !== "player-hall") throw Error("endpoint");
          if (action === "year-claim") claimed = true;
          if (action === "year-frame") frame = true;
          if (action === "year-unframe") frame = false;
          return {
            available: !claimed,
            owned: claimed ? ["Участник 2026", "Терминатор"] : [],
            frame,
          };
        };
      };
    });
    await page.goto("https://year.test/");
    for (const file of [
      "club-social",
      "bicycle-catalog",
      "scooter-catalog",
      "garage-catalog",
      "garage-showcase",
    ])
      await page.addScriptTag({ url: "/app-" + file + ".js" });
    await page.evaluate(() => window.prepareMock());
    page.setDefaultTimeout(8500);
    const click = (a) => page.locator('[data-y="' + a + '"]').click();
    const shot = async (n) => {
      assert(
        await page
          .locator("#yr26")
          .evaluate((d) => d.scrollWidth <= d.clientWidth)
      );
      if (process.env.YEAR_SHOTS)
        await page.screenshot({
          animations: "disabled",
          path: process.env.YEAR_SHOTS + "/" + n + ".png",
        });
    };
    await page.locator('[data-year26="club"]').click();
    const club = page.locator('#yr26[data-year-page="club"]');
    assert.equal(await club.locator("main img").count(), 24);
    const firstCard = club.locator("main img").first();
    assert.equal(await firstCard.getAttribute("fetchpriority"), "high");
    await firstCard.evaluate(img => img.decode());
    await club.locator("main img[src]").nth(1).waitFor();
    assert((await club.locator("main img[src]").count()) <= 3);
    assert.equal(await club.locator('[aria-label="Призы"] img[src]').count(), 0);
    assert.deepEqual(await club.locator("nav button").allTextContents(), ["Герои года", "Рекорды", "Призы"]);
    const annual = await club.locator('.yr-chapter[aria-label="Герои года"] img')
      .evaluateAll(images => images.map(image => image.alt));
    assert.doesNotMatch(annual.join(" "), /Гонка за декабрь|26 — 27 декабря|В субботу/);
    assert.equal(annual.length, 12);
    assert.match(annual[2], /Luck_is_Suck.*2 495 211/);
    const records = await club.locator('.yr-chapter[aria-label="Рекорды"] img')
      .evaluateAll(images => images.map(image => image.alt));
    assert.equal(records.length, 10);
    assert.match(records[3], /WhiskeyClub.*463 840/);
    assert.match(records[7], /BOTEZGAMBIT.*547 000.*ПокерМанки.*531 750/);
    assert.match(records.at(-1), /Герои дня.*103 дня из 360.*Waaar.*35.*Em13!!.*27.*FrankL.*21.*ПокерМанки.*20/);
    for (const names of [["Фокс", "Бардюр", "Рыбнадзор"], ["Prushnik", "kriak"], ["YuraK700"]])
      assert.equal(annual.filter(text => names.every(nick => text.includes(nick))).length, 1);
    const calendar = annual.filter(text => text.startsWith("Лидеры по победам."));
    assert.equal(calendar.length, 2);
    for (const month of "Январь Февраль Март Апрель Май Июнь Июль Август Сентябрь Октябрь Ноябрь Декабрь".split(" "))
      assert(calendar.some(text => text.includes(month + " — ")), month);
    assert(calendar.some(text => text.includes("Февраль — ПокерМанки и Waaar, 6")));
    assert(calendar.some(text => text.includes("Сентябрь — Ksuha🐉 и Luck_is_Suck, 6")));
    const hatTricks = club.locator('[aria-label="Рекорды"] img[alt^="Хет-трики года"]');
    assert.equal(await hatTricks.count(), 1);
    assert.equal(await club.locator('img[alt^="Занос года. Em13!!"] + img[alt^="Хет-трики года"]').count(), 1);
    for (const nick of ["WiNifly", "Pentagrammall", "Local", "AlenaSt"])
      assert((await hatTricks.getAttribute("alt")).includes(nick));
    for (const part of [2, 1, 0]) {
      const tab = club.locator("nav button").nth(part);
      await tab.click();
      await club.locator('[data-part="' + part + '"][aria-current="true"]').waitFor();
      const cover = club.locator(".yr-chapter").nth(part).locator("img").first();
      await cover.evaluate((img) => img.decode());
      assert(Math.abs((await cover.boundingBox()).y - (await tab.boundingBox()).y - (await tab.boundingBox()).height) < 15);
    }
    assert(fail, "The club feed does not depend on personal year data");
    await click("close");
    const statsEntry = page.locator('[data-year26="stats"]');
    await statsEntry.click();
    await click("retry");
    await page.waitForSelector(".yr-chart");
    await click("back");
    await page.waitForSelector("[data-y=mine]");
    await page.evaluate(async () => {
      await Promise.all(
        ["garage", "chips", "aces", "podium", "honour", "table"].map(
          async (name) => {
            const img = new Image();
            img.src = "/assets/year26-" + name + ".webp";
            await img.decode();
          }
        )
      );
      for (const weight of [400, 600]) {
        const faces = await document.fonts.load(
          "italic " + weight + " 30px YearDisplay",
          "Waaar Тузы"
        );
        if (faces.length < 2) throw Error("Missing recap fonts");
      }
    });
    await shot("home");
    assert.equal(await page.locator("[data-y=awards],[data-year26=awards]").count(), 0);
    assert.deepEqual(data.awards, []);
    await click("mine");
    await page.waitForSelector("[data-y=next]");
    const totalSlides = await page.locator(".yr-track i").count();
    let spinSlides = 0,
      visited = 0,
      pairs = 0,
      busy = 0;
    const player = data.players.find((p) => p.id === "покерманки");
    for (
      let i = 0;
      i < 35 && (await page.locator("[data-y=next]").count());
      i++
    ) {
      visited++;
      const caption = await page.locator(".yr-caption").textContent();
      assert.doesNotMatch(caption, /Премия клуба|Терминатор|Миллионеры|Твоя витрина сегодня|Достижения за всё время/i);
      assert.doesNotMatch(caption, /Другие игры|XP|В клубе с |С первой записи в профиле/i);
      if (caption.includes("В «Крутке дня» выиграно")) {
        spinSlides++;
        const readable = caption.replace(/\s/g, " ");
        assert.equal((await page.locator(".yr-caption h2").textContent()).replace(/\s/g, " "), "6 450 ₽");
        assert.ok(readable.includes("5 200 ₽ на билеты и 1 250 ₽ бонусами"));
        assert.ok(readable.includes("307 круток за всё время"));
        await shot("spins");
      }
      if (i === 1) {
        const {date, amount} = player.firstPrizeDay;
        const [day, month] = date.split(".").map(Number);
        const firstDate = new Date(Date.UTC(2026, month - 1, day)).toLocaleDateString(
          "ru-RU", { day: "numeric", month: "long", timeZone: "UTC" }
        );
        assert.ok(caption.includes("Первый день в призах"));
        assert.equal(await page.locator(".yr-caption h2").textContent(), firstDate);
        assert.ok(caption.includes(amount.toLocaleString("ru-RU") + " ₽"));
        await shot("first-prize");
      }
      assert.notEqual(
        await page.locator(".yr-caption small").textContent(),
        "Лучшее место в сезоне"
      );
      assert.equal(await page.locator(".yr-track .seen").count(), visited);
      if (
        !i ||
        (await page.locator("main").textContent()).includes("Твой гараж")
      ) {
        await page.locator(".yr-story-media canvas:not([hidden])").waitFor();
        await shot(i ? "vehicle" : "personal");
        if (i)
          assert.match(
            await page.locator(".story h2").textContent(),
            /Granato/
          );
        else
          assert(
            await page
              .locator(".yr-story-media canvas")
              .evaluate((c) => c.width >= 600)
          );
      }
      if (await page.locator(".payout").count()) {
        const results = data.players.find((p) => p.id === "покерманки");
        assert.equal(await page.locator(".yr-bars button").count(), 12);
        assert.equal(
          await page
            .locator('.yr-bars [aria-pressed="true"]')
            .first()
            .getAttribute("title"),
          await page.locator(".yr-best").textContent()
        );
        await page
          .getByText(results.total.toLocaleString("ru-RU") + " ₽", {
            exact: true,
          })
          .waitFor();
        await shot("payout");
        await page.locator(".yr-bars button").first().click();
        assert.equal(
          await page.locator(".yr-best").textContent(),
          "Январь · " + results.months[0].toLocaleString("ru-RU") + " ₽"
        );
      }
      if (await page.locator(".yr-week").count()) {
        const buttons = page.locator(".yr-week button");
        assert.equal(
          await buttons.count(),
          data.players.find((p) => p.id === "покерманки").bestDays.length
        );
        await buttons.first().click();
        assert.equal(
          await page.locator(".yr-day-result").textContent(),
          await buttons.first().getAttribute("title")
        );
        await shot("month");
      }
      if (await page.locator(".yr-duel").count()) {
        pairs++;
        const r = player.rival;
        assert.equal(
          await page.locator(".yr-duel strong").textContent(),
          r.wins + " : " + r.losses
        );
        assert.equal(
          await page.locator(".yr-caption h2").textContent(),
          "Ты и " + data.players.find((p) => p.id === r.id).nick
        );
        await shot("duel");
      }
      if (
        (await page.locator(".yr-caption small").textContent()).includes(
          "Твой рекорд за день"
        )
      ) {
        busy++;
        assert.equal(
          parseInt(await page.locator(".yr-caption h2").textContent(), 10),
          player.busiest[1]
        );
        assert(
          (await page.locator(".yr-caption p").textContent()).includes(
            player.busiest[2].toLocaleString("ru-RU") + " ₽"
          )
        );
        await shot("busy");
      }
      if (await page.locator(".yr-steps").count()) await shot("podium");
      if ((await page.locator("main").textContent()).includes("Дней подряд"))
        await shot("streak");
      await click("next");
    }
    assert.equal(spinSlides, 1);
    assert.equal(pairs, 1);
    assert.equal(busy, 1);
    assert.equal(visited + 1, totalSlides);
    assert.equal(
      await page.locator(".story footer span").textContent(),
      totalSlides + " / " + totalSlides
    );
    await shot("final");
    await page.getByText("Моя витрина", { exact: true }).waitFor();
    assert.doesNotMatch(await page.locator("main").textContent(), /Премия клуба|Терминатор|Миллионеры|Все номинации/);
    const download = page.waitForEvent("download");
    await click("share");
    const downloaded = await download;
    assert(downloaded.suggestedFilename().endsWith(".png"));
    if (process.env.YEAR_SHOTS)
      await downloaded.saveAs(process.env.YEAR_SHOTS + "/shared-card.png");
    await click("shelf");
    await page.setViewportSize({ width: 320, height: 680 });
    await click("claim");
    await click("frame");
    await page.getByText("Снять рамку 2026").waitFor();
    assert.doesNotMatch(await page.locator("main").textContent(), /Терминатор|Миллионеры|Премия клуба|Все номинации|Кубок/);
    assert.equal(await page.locator(".yr-earned .yr-winner").count(), 1);
    await shot("collection");
    await click("unframe");
    await page.getByText("Мои сезоны").waitFor();
    await page.setViewportSize({ width: 375, height: 760 });
    await click("stats");
    await page.getByText("Чемпионы сезонов").waitFor();
    await shot("stats");
    await page.locator(".yr-chart").scrollIntoViewIfNeeded();
    await shot("chart");
    await page.locator('[data-month="4"]').click();
    assert.match(await page.locator("#yr-value").textContent(), /Апрель/);
    assert.equal(await page.locator("input").inputValue(), "4");
    await click("play");
    assert.equal(await page.locator("input").inputValue(), "1");
    await click("play");
    await page.locator('[data-y="day"]').first().click();
    assert.match(await page.locator("#yr-date").textContent(), /₽/);
    await click("games");
    await page.waitForSelector("#yr-games section");
    assert.equal(await page.locator("#yr-games section").count(), 6);
    await click("back");
    await page.evaluate(() => (window.nick = "Нет такого ника"));
    await page.setViewportSize({ width: 320, height: 600 });
    await click("mine");
    await page.waitForSelector("[data-y=next]");
    await shot("new");
    assert.match(await page.locator("main").textContent(), /пока нет/);
    let story = "";
    for (
      let i = 0;
      i < 30 && (await page.locator("[data-y=next]").count());
      i++
    ) {
      if ((await page.locator(".yr-caption small").textContent()).includes("Крутке дня"))
        await shot("spins-narrow");
      story += await page.locator("main").textContent();
      await click("next");
    }
    for (const text of [
      "В «Крутке дня» выиграно",
      "Друзья",
      "Розыгрыши",
    ])
      assert(story.includes(text), text);
    assert.doesNotMatch(story, /Твоя витрина сегодня|Чемпион месяца/i);
    assert.doesNotMatch(story, /Другие игры|XP|В клубе с |12\.12\.2026|С первой записи|Первый день в призах/i);
    await page.evaluate(() => {
      const proto = CanvasRenderingContext2D.prototype;
      const draw = proto.fillText;
      window.cardLabels = [];
      proto.fillText = function (text, ...args) {
        if (this.canvas.width === 1080 && this.canvas.height === 1350)
          window.cardLabels.push(text);
        return draw.call(this, text, ...args);
      };
      window.restoreCardLabels = () => { proto.fillText = draw; };
    });
    const png = page.waitForEvent("download");
    await click("share");
    const card = await png;
    const labels = await page.evaluate(() => {
      window.restoreCardLabels();
      return window.cardLabels.join(" ");
    });
    assert.match(labels, /Крутка дня/);
    assert.doesNotMatch(labels, /Другие игры|XP/i);
    if (process.env.YEAR_SHOTS)
      await card.saveAs(process.env.YEAR_SHOTS + "/activity-card.png");
    await click("close");
    await page.locator('[data-year26="stats"]').click();
    await page.waitForSelector(".yr-chart");
    await click("close");
    await page.evaluate(() => {
      window.nick = "Кулер";
      window.yearIdentity = { bound: true, playerKey: "coo1er91" };
    });
    const direct = page.getByRole("button", { name: "Мой 2026", exact: true });
    const row = page.locator("#profileYearActions");
    assert(
      await row.evaluate(
        (el) =>
          el.scrollWidth <= el.clientWidth &&
          el.firstElementChild.offsetTop === el.lastElementChild.offsetTop
      )
    );
    await shot("profile-actions");
    await direct.click();
    await page.waitForSelector(".cover");
    assert.equal(
      await page.locator(".yr-caption h2").textContent(),
      "Coo1er91"
    );
    assert.equal(await page.locator(".yr-track .seen").count(), 1);
    await click("close");
    await page.locator('[data-year26="shelf"]').click();
    await page.waitForSelector('[data-y="mine"]');
    assert.ok((await page.locator("main details summary").allTextContents()).includes("Чемпион месяца"));
    assert.equal(
      await page.locator("main > h2").first().textContent(),
      "Coo1er91"
    );
    await click("mine");
    await page.waitForSelector(".cover");
    assert.equal(
      await page.locator(".yr-caption h2").textContent(),
      "Coo1er91"
    );
    await click("back");
    await page.evaluate(() => {
      window.nick = "Waaar";
      window.yearIdentity = { bound: false, playerKey: null };
    });
    await click("mine");
    await page.waitForSelector(".cover");
    assert.match(
      await page.locator(".yr-caption p").first().textContent(),
      /Привяжи Poker21/
    );
    assert.equal(await page.locator(".yr-caption h2").textContent(), "Гость");
    await click("back");
    for (const [stats, value, detail] of [
      [{ count: 1, ticket: 150, bonus: 0 }, "150 ₽", "На билеты1 крутка за всё время"],
      [{ count: 3, ticket: 0, bonus: 50 }, "50 ₽", "Бонусами3 крутки за всё время"],
      [{ count: 11, ticket: 0, bonus: 0 }, "11 круток", "Пока без выигрышей"],
      [{ count: 21 }, "21 крутка", "Сумма выигрыша пока недоступна"],
      [{ count: 0 }, null, null],
    ]) {
      await page.evaluate((stats) => { window.spinStats = stats; }, stats);
      await click("mine");
      await page.waitForSelector(".cover");
      await click("next"); // Garage
      await click("next");
      if (stats.count) {
        assert.equal(await page.locator(".yr-caption h2").textContent(), value);
        assert.equal(await page.locator(".yr-caption p").textContent(), detail);
      } else {
        assert.match(await page.locator(".yr-caption small").textContent(), /Розыгрыши/);
      }
      await click("back");
      await click("back");
      await click("back");
    }
    await page.evaluate(() => { delete window.spinStats; });
    await page.evaluate(() => {
      window.loadCurrentProfileUserInfo = async () => null;
    });
    for (const placed of [true, false]) {
      const player = data.players.find(
        (p) => p.archive && Boolean(p.archive.place) === placed
      );
      await page.evaluate((id) => {
        window.yearIdentity = { bound: true, playerKey: id };
      }, player.id);
      await click("mine");
      await page.waitForSelector(".cover");
      assert.equal(
        await page.locator(".yr-caption h2").textContent(),
        player.nick
      );
      const n = await page.locator(".yr-track i").count();
      let highlights = 0;
      for (let i = 1; i < n; i++) {
        await click("next");
        const title = await page.locator(".yr-caption small").textContent();
        assert(
          !["Призовые за год", "Главный занос", "По сумме призовых"].includes(
            title
          )
        );
        if (["Твой лучший финиш", "Турнир из твоего архива"].includes(title)) {
          highlights++;
          const caption = await page.locator(".yr-caption").textContent();
          if (placed) assert(caption.includes(player.archive.place + "‑е"));
          else assert(!caption.includes("0‑е"));
          await shot(placed ? "finish" : "participation");
        }
      }
      assert.equal(highlights, 1);
      await click("close");
      if (placed) {
        await statsEntry.click();
        await page.waitForSelector(".yr-chart");
        await click("back");
      }
    }
    assert.deepEqual(errors, []);
    console.log("Year 2026 OK");
  } finally {
    await browser.close();
  }
})().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
