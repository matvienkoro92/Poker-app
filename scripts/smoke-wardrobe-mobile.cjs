"use strict";
const assert = require("node:assert/strict"),
  fs = require("node:fs"),
  path = require("node:path"),
  { chromium } = require("playwright");
(async () => {
  const b = await chromium.launch();
  try {
    const p = await b.newPage({
      viewport: { width: 390, height: 844 },
      isMobile: true,
    });
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    await p.route("https://wardrobe.test/**", (r) => {
      const f = path.join(process.cwd(), new URL(r.request().url()).pathname);
      return fs.existsSync(f) && fs.statSync(f).isFile()
        ? r.fulfill({ path: f })
        : r.fulfill({ contentType: "text/html", body: "<body></body>" });
    });
    await p.goto("https://wardrobe.test/");
    await p.setContent(
      '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{margin:0;background:#10191e;font-family:Arial}dialog.player-hall-dialog{width:100vw;height:100dvh;max-width:none;max-height:none;margin:0;padding:0;border:0;border-radius:0}.player-hall__section-panel{position:absolute!important;inset:0!important;max-height:none!important;margin:0!important;padding:0!important}</style><dialog class="player-hall-dialog"><section class="player-hall__section-panel"><div class="garage-workshop" data-focus="suit"></div></section></dialog>'
    );
    for (const file of [
      "styles-base.css",
      "styles-player-hall.css",
      "styles-player-lounge.css",
      "styles-garage-technical-menu.css",
      "styles-salon.css",
    ])
      await p.addStyleTag({ path: file });
    for (const file of ["app-garage-catalog.js", "app-garage-workshop.js"])
      await p.addScriptTag({ path: file });
    await p.evaluate(() => document.querySelector("dialog").showModal());
    fs.mkdirSync("output/wardrobe-audit/mobile", { recursive: true });
    let checks = 0;
    for (const [width, height] of [
      [320, 568],
      [390, 844],
      [440, 956],
    ]) {
      await p.setViewportSize({ width, height });
      for (const body of ["bodySlim", "bodyNormal", "bodyBelly"]) {
        await p.evaluate(
          ({ body, pants, shoes }) => {
            const old = document.querySelector(".garage-workshop"),
              root = old.cloneNode(false);
            old.replaceWith(root);
            const G = PokerGarage,
              regular = G.themedOutfits.find((o) => o.id === "regular");
            const clothes =
              pants || shoes
                ? {
                    suit: "navyBusiness",
                    pants: pants || "navyBusinessPants",
                    shoes: shoes || "blackOxford",
                  }
                : {
                    ...regular.pieces,
                    pants: "nikeClubJoggers",
                    atelier: "14,14,83,14",
                  };
            if (clothes.atelier && !G.atelierIds(clothes))
              throw Error("Missing mixed Salon outfit");
            pokerMountGarageWorkshop(
              root,
              {
                stats: { level: 100 },
                loadout: {
                  ...PokerGarage.defaults,
                  body,
                  ...clothes,
                  watch: "rolexDayDate",
                  ring: "goldAces",
                  bracelet: "braceletGoldChain",
                },
              },
              true,
              async () => ({})
            );
          },
          {
            body,
            pants: process.env.MOBILE_PANTS,
            shoes: process.env.MOBILE_SHOES,
          }
        );
        await p.waitForFunction(
          () => document.querySelector(".garage-character-photo").height > 1000
        );
        await p.waitForTimeout(150);
        const geometry = await p
          .locator(".garage-workshop")
          .evaluate((root) => {
            const c = root
                .querySelector(".garage-character-photo")
                .getBoundingClientRect(),
              stage = root
                .querySelector(".garage-character-stage")
                .getBoundingClientRect(),
              footer = root
                .querySelector(".garage-workshop__footer")
                .getBoundingClientRect();
            return {
              overflow: root.scrollWidth > root.clientWidth + 1,
              canvas: c.toJSON(),
              stage: stage.toJSON(),
              footer: footer.toJSON(),
            };
          });
        assert.equal(geometry.overflow, false);
        assert.ok(
          geometry.canvas.top >= geometry.stage.top - 1 &&
            geometry.canvas.bottom <= geometry.stage.bottom + 1
        );
        assert.ok(geometry.footer.bottom <= height + 1);
        await p.screenshot({
          path: "output/wardrobe-audit/mobile/" + width + "-" + body + ".png",
        });
        checks++;
        assert.equal(
          await p.locator(".garage-workshop[data-salon]").count(),
          1
        );
        await p.locator('.garage-categories [data-kind="shoes"]').click();
        await p.waitForSelector('.garage-character-stage[data-focus="feet"]');
        await p.waitForTimeout(500);
        assert.ok(await p.evaluate(() => {
          const fold = document.querySelector(".ac-fold").getBoundingClientRect();
          const set = document.querySelector(".wardrobe-set")?.getBoundingClientRect();
          return !set || fold.right + 4 <= set.left;
        }), "Fold button overlaps outfit preview");
        await p.screenshot({
          path:
            "output/wardrobe-audit/mobile/" + width + "-" + body + "-shoes.png",
        });
        checks++;
        {
          await p.locator('[data-wardrobe-family="jewelry"]').click();
          for (const kind of ["watch", "ring", "bracelet"]) {
            await p
              .locator('.garage-categories [data-kind="' + kind + '"]')
              .click();
            await p.waitForFunction(
              () =>
                document.querySelector(".garage-character-photo").width === 660
            );
            assert.ok(
              (
                await p
                  .locator(".garage-character-photo")
                  .getAttribute("aria-label")
              ).includes("крупным планом")
            );
            await p.waitForSelector(
              '.garage-character-stage[data-focus="hand"]'
            );
            await p.waitForTimeout(500);
            await p.screenshot({
              path:
                "output/wardrobe-audit/mobile/" +
                width +
                "-" +
                body +
                "-" +
                kind +
                ".png",
            });
            await p.locator("[data-watch-back]").click();
            await p.waitForFunction(
              () =>
                document.querySelector(".garage-character-photo").width === 1024
            );
            checks++;
          }
        }
      }
    }
    assert.deepEqual(errors, []);
    console.log(
      "PASS " +
        checks +
        " mobile checks: three bodies, three sizes, wrist zoom and return, no clipping or browser errors"
    );
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
