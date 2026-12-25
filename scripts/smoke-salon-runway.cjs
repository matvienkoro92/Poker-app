"use strict";
const assert = require("node:assert/strict"),
  fs = require("node:fs"),
  path = require("node:path"),
  { chromium } = require("playwright");
(async () => {
  const b = await chromium.launch();
  try {
    const p = await b.newPage({
      viewport: { width: 320, height: 568 },
      isMobile: true,
    });
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    await p.route("https://wardrobe.test/**", (r) => {
      const f = path.join(
        process.cwd(),
        "public",
        new URL(r.request().url()).pathname
      );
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
      await p.addStyleTag({ path: "public/" + file });
    for (const file of ["app-garage-catalog.js", "app-garage-workshop.js"])
      await p.addScriptTag({ path: "public/" + file });
    await p.evaluate(() => {
      document.querySelector("dialog").showModal();
      const G = PokerGarage;
      pokerMountGarageWorkshop(
        document.querySelector(".garage-workshop"),
        {
          stats: { level: 100 },
          loadout: {
            ...G.defaults,
            ...G.themedOutfits.find((x) => x.id === "regular").pieces,
            pants: "nikeClubJoggers",
            atelier: "14,14,83,14",
            watch: "rolexDayDate",
            body: "bodyNormal",
          },
        },
        true,
        () => {
          throw Error("Unexpected save");
        }
      );
    });
    const output = "output/wardrobe-audit/runway/";
    fs.mkdirSync(output, { recursive: true });
    await p.waitForFunction(
      () => document.querySelector(".garage-character-photo")?.fittingSource
    );
    assert.ok(
      await p.evaluate(() => {
        const show = document.querySelector(".ac-show").getBoundingClientRect();
        return (
          show.bottom <=
          document
            .querySelector(".garage-character-stage")
            .getBoundingClientRect().top +
            1
        );
      })
    );
    await p.screenshot({ path: output + "entry.png" });
    await p.click(".ac-show", { timeout: 4000 });
    await p.waitForSelector(".ac-runway canvas:visible", { timeout: 5000 });
    await p.click(".ac-runway button");
    await p.evaluate(() => {
      window.scene = document.querySelector(".ac-runway");
      window.photo = scene.querySelector("canvas");
      window.caption = scene.querySelector("span");
      window.advance = scene.querySelector('[aria-label="Следующий образ"]');
      window.builds = scene.lastChild.children;
      window.originalPhoto = document.querySelector(
        ".garage-character-photo"
      ).fittingSource;
      window.change = async (button) => {
        const ready = new Promise((resolve) =>
          photo.addEventListener("portrait-ready", resolve, { once: true })
        );
        button.click();
        await Promise.race([
          ready,
          new Promise((_, reject) =>
            setTimeout(() => reject(Error(caption.textContent)), 6000)
          ),
        ]);
      };
    });
    await p.evaluate(() => (photo.getAnimations()[0].currentTime = 3600));
    assert.ok(
      await p.evaluate(() => {
        const f = photo.getBoundingClientRect(),
          box = photo.parentNode.getBoundingClientRect();
        return (
          Math.abs(f.top + f.height * 0.52 - (box.top + box.height / 2)) <
          box.height * 0.15
        );
      })
    );
    await p.screenshot({ path: output + "watch.png" });
    for (let i = 0; i < 3; i++) {
      await p.setViewportSize(
        [
          { width: 320, height: 568 },
          { width: 390, height: 844 },
          { width: 440, height: 956 },
        ][i]
      );
      await p.evaluate(async (i) => {
        await change(builds[i]);
        if (builds[i].getAttribute("aria-pressed") !== "true")
          throw Error("body");
      }, i);
      for (let j = 1; j <= 77; j++) {
        await p.evaluate(async (j) => {
          await change(advance);
          if (!caption.textContent.startsWith(j + " / 77"))
            throw Error(caption.textContent);
          const movie = photo.getAnimations()[0];
          movie.currentTime = 1200;
          const frame = photo.getBoundingClientRect(),
            box = photo.parentElement.getBoundingClientRect();
          if (
            frame.top < box.top - 1 ||
            frame.bottom > box.bottom + 1 ||
            frame.left < box.left - 1 ||
            frame.right > box.right + 1 ||
            scene.scrollHeight > scene.clientHeight + 1
          )
            throw Error("Clipped " + caption.textContent);
          if (photo.width !== 1024 || photo.height !== 1536)
            throw Error("Resolution");
          movie.currentTime = 3700;
          const zoom = photo.getBoundingClientRect();
          if (
            zoom.width < frame.width * 1.4 ||
            Math.abs(zoom.width / frame.width - zoom.height / frame.height) >
              0.001
          )
            throw Error("Distortion");
          const G = PokerGarage;
          const sets = G.themedOutfits.filter(o => !o.hidden)
            .sort((a,b) => b.level-a.level).concat(G.outfitSets);
          const look = {...G.defaults, ...sets[j-1].pieces};
          const watch = look.watch !== "none" && look.gloves === "none";
          const chain = look.necklace !== "none";
          const shoes = !watch && !chain && j % 3 === 2;
          const target = zoom.top + zoom.height *
            (watch ? .518 : chain ? .30 : shoes ? .91 : .16);
          const targetX = zoom.left + zoom.width * (watch ? .81 : .5);
          if (
            target < box.top ||
            target > box.bottom ||
            targetX < box.left || targetX > box.right ||
            (shoes && zoom.bottom > box.bottom + 1)
          )
            throw Error("Zoom target out of frame " + j);
          if (Math.abs(frame.width / frame.height - 2 / 3) > 0.002)
            throw Error(
              "Camera frame aspect ratio " + frame.width + "/" + frame.height
            );
          const pixels = photo.fittingSource
            .getContext("2d")
            .getImageData(0, 1000, 1024, 420).data;
          for (let y = 0; y < 420; y++) {
            for (const start of [0, 512]) {
              let filled = 0;
              for (let x = start; x < start + 512; x++)
                if (pixels[(y * 1024 + x) * 4 + 3] > 160) filled++;
              if (filled < 10)
                throw Error("Broken silhouette " + j + " at " + y);
            }
          }
        }, j);
        if ([1, 15, 28, 77].includes(j))
          await p.screenshot({ path: output + i + "-" + j + ".png" });
      }
      console.log("PASS", i, 77);
      await p.evaluate(() => change(advance));
    }
    await p.evaluate(async () => {
      advance.click();
      advance.click();
      await change(advance);
    });
    assert.match(await p.evaluate(() => caption.textContent), /^3 \/ 77/);
    await p.click(".ac-runway button");
    await p.evaluate(() => photo.getAnimations()[0].finish());
    await p.waitForFunction(
      () => caption.textContent.startsWith("4 / 77"),
      null,
      { timeout: 5000 }
    );
    await p.click(".ac-runway button:nth-child(2)");
    await p.waitForSelector(".ac-runway", { state: "detached" });
    assert.ok(
      await p.evaluate(
        () =>
          document.querySelector(".garage-character-photo").fittingSource ===
          originalPhoto
      )
    );
    assert.deepEqual(errors, []);
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
