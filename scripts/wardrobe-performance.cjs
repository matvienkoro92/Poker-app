"use strict";
const { chromium } = require("playwright"),
  fs = require("node:fs"),
  path = require("node:path"),
  assert = require("node:assert/strict");
const out = path.resolve(process.argv[2] || ".") + "/";
const errors = [];
(async () => {
  const browser = await chromium.launch();
  try {
    for (let n = 0; n < Number(process.env.RUNS || 3); n++) {
      const settings = {
        viewport: { width: 390, height: 844 },
        isMobile: true,
        hasTouch: true,
      };
      let context = await browser.newContext(settings);
      let expected;
      for (const mode of [
        "cold",
        "restart",
        "villa",
        "villa-cold",
        "profile",
      ]) {
        if (mode === "villa-cold" || mode === "profile") {
          await context.close();
          context = await browser.newContext(settings);
        }
        const p = await context.newPage();
        p.setDefaultTimeout(7500);
        p.on("pageerror", (e) => errors.push(e.message));
        await p.route("https://test.local/**", (r) => {
          let u = new URL(r.request().url()),
            f = path.join(process.cwd(), u.pathname);
          if (u.pathname === "/")
            return r.fulfill({
              contentType: "text/html",
              body: '<meta name="viewport" content="width=device-width,initial-scale=1"><body style="margin:0"></body>',
            });
          if (!fs.existsSync(f)) {
            if (u.pathname.includes("/atelier/")) errors.push(u.pathname);
            return r.fulfill({ status: 404 });
          }
          return r.fulfill({ path: f });
        });
        await p.route("**/api/users*", (r) =>
          r.fulfill({ json: { ok: true, userId: "test" } })
        );
        await p.goto("https://test.local/");
        for (const file of [
          "styles-base.css",
          "styles.css",
          "styles-player-hall.css",
          "styles-player-lounge.css",
          "styles-garage-technical-menu.css",
          "styles-salon.css",
        ])
          await p.addStyleTag({
            content: fs
              .readFileSync(file, "utf8")
              .replace(/@import[^;]+;/g, ""),
          });
        for (const file of [
          "app-garage-catalog.js",
          "app-garage-workshop.js",
          "app-garage-showcase.js",
        ])
          await p.addScriptTag({ path: out + file });

        await p.evaluate(() => {
          window.__pokerTelegramAuth = { status: "verified" };
          window.garage = {
            accountId: "ID1",
            stats: { level: 100 },
            loadout: {
              ...PokerGarage.defaults,
              body: "bodyNormal",
              ...PokerGarage.outfitSets[11].pieces,
            },
          };
          window.mount = () => {
            document.body.innerHTML =
              '<dialog class="player-hall-dialog player-hall" style="position:fixed;inset:0;width:100vw;height:100dvh;max-height:none;max-width:none;margin:0;padding:0;border:none"><div class="player-hall__section-panel player-hall__garage-panel player-hall__garage-panel--workshop" style="position:absolute;inset:0;max-height:none;padding:0;margin:0"><div class="garage-workshop garage-workshop--wardrobe" data-focus="suit"></div></div></dialog>';
            document.querySelector("dialog").showModal();
            pokerMountGarageWorkshop(
              document.querySelector(".garage-workshop"),
              window.garage,
              true,
              async (v) => ({ loadout: v, stats: { level: 100 } })
            );
          };
        });
        if (mode === "profile")
          await p.evaluate(() =>
            pokerWeeklyPortrait(garage.loadout).then(() => true)
          );
        if (mode.startsWith("villa")) {
          await p.evaluate(() => {
            PokerGarage.canAccessHall = () => true;
            window.pokerEnsureLazyDomains = async () => {};
            window.pokerSocialRequest = async () => ({
              hall: {
                accountId: "ID1",
                name: "Test",
                nick: "Test",
                self: true,
                featured: [],
                items: [],
                themes: [],
                goals: [],
                achievementProgress: [],
                wins: 14,
                theme: "walnut",
                lounge: {
                  available: true,
                  seats: [null, null, null, null, null],
                  friends: [],
                  liveAvailable: false,
                },
                garage: window.garage,
                levelProgress: { xp: 11, target: 100 },
              },
            });
          });
          for (const path of [
            "app-hall-card-pick.js",
            "app-hall-table.js",
            "app-player-lounge.js",
            "app-player-hall.js",
          ])
            await p.addScriptTag({ path });
          console.log(
            mode+"-open",
            await p.evaluate(async () => {
              let t = performance.now();
              await pokerOpenPlayerHall();
              return [
                Math.round(performance.now() - t),
                !!document.querySelector(".player-hall__room"),
                document.body.innerText.slice(0, 40),
              ];
            })
          );
          assert.ok(await p.locator(".player-hall__room").count());
          if (mode === "villa") {
            await p.close();
            continue;
          }
        }
        for (const type of [mode, ...(mode === "cold" ? ["repeat"] : [])]) {
          const result = await p.evaluate(async () => {
            let t = performance.now();
            mount();
            let m = performance.now() - t;
            const c = document.querySelector(".garage-character-photo");
            while (!c.fittingSource && performance.now() - t < 5000)
              await new Promise(requestAnimationFrame);
            const a = c.fittingSource;
            const end = performance.now() - t;
            if (!a) throw Error("Missing canvas");
            const ctx = a.getContext("2d"),
              bytes = ctx.getImageData(0, 0, a.width, a.height).data;
            const hash = Array.from(
              new Uint8Array(await crypto.subtle.digest("SHA-256", bytes))
            )
              .slice(0, 10)
              .join("-");
            return [Math.round(end), Math.round(m), hash];
          });
          expected ??= result[2];
          assert.equal(result[2], expected);
          console.log(type==='villa-cold'?'after-villa':type, result);
          await p.waitForTimeout(800);
          await p.evaluate(() => pokerGaragePreviewCache.flush());
        }
        const cdp = await context.newCDPSession(p);
        await cdp.send("HeapProfiler.collectGarbage");
        console.log(
          "heap",
          Math.round(
            ((await cdp.send("Runtime.getHeapUsage")).usedSize / 1024 / 1024) *
              100
          ) / 100
        );
        await p.close();
      }
      await context.close();
    }
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
})();
