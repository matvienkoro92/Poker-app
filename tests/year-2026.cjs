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
    const entry = fs
      .readFileSync(base + "index.html", "utf8")
      .match(/<button[^>]*class="yr-entry"[^>]*>.*?<\/button>/s)[0];
    const profileActions = fs
      .readFileSync(base + "html-fragments/profile.html", "utf8")
      .match(/<div id="profileYearActions"[^>]*>.*?<\/div>/s)[0];
    const hallLink = fs
      .readFileSync(base + "html-fragments/hall-of-fame.html", "utf8")
      .match(/<button[^>]*class="yr-link"[^>]*>.*?<\/button>/s)[0];
    const links = profileActions + hallLink;
    let fail = true;
    await page.route("https://year.test/**", async (route) => {
      const name = new URL(route.request().url()).pathname.slice(1);
      if (!name)
        return route.fulfill({
          contentType: "text/html",
          body:
            '<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="styles-year-2026.css">' +
            entry +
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
              journey: { first: Date.UTC(2026, 1, 1), days: 330 },
              friends: 12,
              xp: 145,
              deal: { count: 31, ticket: 150, bonus: 100 },
              raffle: { wins: 3, amount: 3000 },
            };
          if (action === "year-achievements")
            return {
              ...window.yearIdentity,
              items: [{ title: "Чемпион месяца" }],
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
    await page.locator(".yr-entry").click();
    await click("retry");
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
    const icons = await page.evaluate(async () =>
      Promise.all(
        Array.from({ length: 14 }, async (_, i) => {
          const img = new Image();
          img.src = window.pokerYear26Cup(i);
          await img.decode();
          return img.src;
        })
      )
    );
    assert.equal(new Set(icons).size, 14);
    await click("mine");
    await page.waitForSelector("[data-y=next]");
    const totalSlides = await page.locator(".yr-track i").count();
    let visited = 0,
      pairs = 0,
      busy = 0;
    const player = data.players.find((p) => p.id === "покерманки");
    for (
      let i = 0;
      i < 35 && (await page.locator("[data-y=next]").count());
      i++
    ) {
      visited++;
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
    assert.equal(pairs, 1);
    assert.equal(busy, 1);
    assert.equal(visited + 1, totalSlides);
    assert.equal(
      await page.locator(".story footer span").textContent(),
      totalSlides + " / " + totalSlides
    );
    await shot("final");
    await page.getByText("Мои награды").waitFor();
    const download = page.waitForEvent("download");
    await click("share");
    const downloaded = await download;
    assert(downloaded.suggestedFilename().endsWith(".png"));
    if (process.env.YEAR_SHOTS)
      await downloaded.saveAs(process.env.YEAR_SHOTS + "/shared-card.png");
    await click("awards");
    await page
      .locator("section img")
      .first()
      .evaluate((img) => img.decode());
    await shot("awards");
    await page.setViewportSize({ width: 320, height: 680 });
    const plates = page.locator(".yr-plaque");
    assert.equal(await plates.count(), 14);
    await plates.nth(5).scrollIntoViewIfNeeded();
    await plates
      .nth(5)
      .locator("img")
      .evaluate((img) => img.decode());
    await shot("narrow");
    assert(
      await page
        .locator(".yr-winner")
        .evaluateAll((rows) =>
          rows.every((r) => r.scrollWidth <= r.clientWidth + 1)
        )
    );
    await page.setViewportSize({ width: 375, height: 760 });
    assert.equal(
      await page.locator("[data-y=annual],[data-y=ballot]").count(),
      0
    );
    await click("shelf");
    await click("claim");
    await click("frame");
    await shot("collection");
    await click("unframe");
    await page.getByText("Мои сезоны").waitFor();
    await click("awards");
    assert.equal(await page.locator("section").count(), data.awards.length);
    await click("back");
    await click("stats");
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
      story += await page.locator("main").textContent();
      await click("next");
    }
    for (const text of [
      "Чемпион месяца",
      "Раздача дня",
      "Друзья",
      "Розыгрыши",
      "145 XP",
      "330",
    ])
      assert(story.includes(text), text);
    const png = page.waitForEvent("download");
    await click("share");
    await png;
    await click("close");
    await page.locator('[data-year26="awards"]').click();
    await page.waitForSelector(".yr-plaque");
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
      if (placed) await page.locator(".yr-entry").click();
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
