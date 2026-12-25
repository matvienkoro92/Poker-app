"use strict";
const assert = require("node:assert/strict"),
  fs = require("node:fs"),
  path = require("node:path"),
  { chromium } = require("playwright");
(async () => {
  const b = await chromium.launch({ args: ["--enable-unsafe-swiftshader"] });
  try {
    const p = await b.newPage({
      viewport: { width: 390, height: 844 },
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
      const gl = WebGL2RenderingContext.prototype,
        find = gl.getUniformLocation,
        set = gl.uniform4f,
        map = new Map();
      gl.getUniformLocation = function (program, k) {
        const v = find.call(this, program, k);
        map.set(v, k);
        return v;
      };
      const upload = gl.texSubImage2D;
      gl.texSubImage2D = function (...args) {
        const image = args.at(-1),
          original = document.querySelector(
            ".garage-character-photo"
          )?.fittingSource;
        if (original && image instanceof HTMLCanvasElement) {
          if (image === original) motion.restored = true;
          else if (image.height < original.height)
            motion.armFrames = (motion.armFrames || 0) + 1;
        }
        return upload.apply(this, args);
      };
      gl.uniform4f = function (loc, ...values) {
        if (map.has(loc)) window.motion[map.get(loc)] = values;
        // Hold one actual contact frame so screenshot latency cannot capture the return instead.
        if (
          map.get(loc) === "pose" &&
          values[3] >= 0.85 &&
          motion.armFrames &&
          !motion.held
        ) {
          motion.held = true;
          document.querySelector(".garage-character-photo").motionPaused = true;
        }
        return set.call(this, loc, ...values);
      };
      window.motion = {};
    });
    fs.mkdirSync("output/wardrobe-audit/gestures", { recursive: true });
    for (const body of ["bodySlim", "bodyNormal", "bodyBelly"]) {
      await p.evaluate((body) => {
        const G = PokerGarage,
          old = document.querySelector(".garage-workshop"),
          root = document.createElement("div");
        root.className = "garage-workshop";
        root.dataset.focus = "suit";
        old.replaceWith(root);
        pokerMountGarageWorkshop(
          root,
          {
            stats: { level: 100 },
            loadout: {
              ...G.defaults,
              ...G.outfitSets[11].pieces,
              body,
              atelier: "37,37,37,37",
            },
          },
          true,
          () => {
            throw Error("save");
          }
        );
      }, body);
      const ready = () =>
        p.waitForFunction(
          () => document.querySelector(".garage-character-photo")?.stopFitting,
          null,
          { timeout: 8000 }
        );
      await ready();
      async function select(sel) {
        await p.evaluate((sel) => {
          const el = document.querySelector(sel);
          if (!el) throw Error(sel);
          window.motion = {};
          window.updated = false;
          const root = document.querySelector(".garage-workshop");
          root.addEventListener(
            "portrait-ready",
            () => {
              window.updated = true;
            },
            { capture: true, once: true }
          );
          el.click();
        }, sel);
        await p.waitForFunction(() => window.updated, null, { timeout: 6000 });
        await ready();
      }
      for (const kind of [
        "suit",
        "shoes",
        "glasses",
        "watch",
        "necklace",
        "bracelet",
        "ring",
      ]) {
        if (kind === "glasses")
          await select('[data-wardrobe-family="jewelry"]');
        if (kind !== "suit" && kind !== "glasses")
          await select('.garage-categories [data-kind="' + kind + '"]');
        if (["watch", "shoes"].includes(kind))
          await select("[data-watch-back]");
        const id = await p.evaluate(
          (k) =>
            Array.from(document.querySelectorAll("[data-choice]")).find(
              (el) =>
                el.dataset.choice.startsWith(k + ":") &&
                !el.dataset.choice.endsWith(":none") &&
                el.getAttribute("aria-pressed") !== "true" &&
                !el.disabled
            )?.dataset.choice,
          kind
        );
        await select('[data-choice="' + id + '"]');
        await p.waitForFunction(
          (k) => {
            const { action: a, pose } = motion;
            if (!a || !pose) return false;
            return k === "glasses"
              ? pose[2] < -0.015
              : k === "suit"
              ? a[2] > 0.18
              : k === "shoes" || k === "necklace"
              ? a[0] > 0.18 && a[1] === 0
              : a[0] > 0.18 &&
                Math.abs(a[1]) === 1 &&
                a[3] === Number(k !== "watch");
          },
          kind,
          { timeout: 6000 }
        );
        if (kind === "necklace") {
          await p.waitForFunction(() => motion.pose?.[3] > 2.12, null, { timeout: 6000 });
          assert.equal(await p.evaluate(() => motion.armFrames || 0), 0, body + " raised hands for necklace");
        } else if (["glasses", "suit", "watch"].includes(kind)) {
          await p.waitForFunction(() => motion.pose?.[3] >= 0.85, null, {
            timeout: 6000,
          });
          assert.ok(
            await p.evaluate(() => motion.armFrames > 1),
            body + " " + kind + " did not move"
          );
          await p.screenshot({
            path:
              "output/wardrobe-audit/gestures/" +
              body +
              "-reach-" +
              kind +
              ".png",
          });
          await p.evaluate(() => {
            document.querySelector(
              ".garage-character-photo"
            ).motionPaused = false;
          });
          await p.waitForFunction(() => motion.pose?.[3] > 2.12, null, {
            timeout: 6000,
          });
          assert.ok(
            await p.evaluate(() => motion.restored),
            body + " " + kind + " did not return to rest"
          );
        }
        console.log(
          body,
          id,
          await p.evaluate(() =>
            JSON.stringify([motion.action, motion.pose?.[2], motion.pose?.[3]])
          )
        );
        if (kind === "shoes" || kind === "suit") {
          const clear = await p.evaluate(() => {
            const button = document.querySelector(".wardrobe-set");
            if (!button) return true;
            const room = document
                .querySelector(".ac-room")
                .getBoundingClientRect(),
              r = button.getBoundingClientRect();
            return (
              r.top >= room.bottom &&
              r.bottom <
                document
                  .querySelector(".garage-character-stage")
                  .getBoundingClientRect().bottom -
                  60
            );
          });
          assert.ok(clear, "Outfit button covers room selector or shoes");
        }
        await p.screenshot({
          path: "output/wardrobe-audit/gestures/" + body + "-" + kind + ".png",
        });
      }
      // Reopening the same category must not replay the ring selection.
      await select('.garage-categories [data-kind="bracelet"]');
      await select('.garage-categories [data-kind="ring"]');
      await p.waitForFunction(() => motion.pose?.[3] > 0.35, null, {
        timeout: 5000,
      });
      assert.deepEqual(
        await p.evaluate(() =>
          [motion.action[0], motion.action[2]].map((n) => Math.round(n * 1e6))
        ),
        [0, 0]
      );
      await p.evaluate(() => {
        const keys = [
          ...document.querySelectorAll('[data-choice^="ring:"]'),
        ].map((e) => e.dataset.choice);
        for (const key of keys.slice(0, 3))
          document.querySelector('[data-choice="' + key + '"]').click();
      });
      await ready();
      await p.waitForFunction(() => motion.pose?.[3] > 1.85, null, {
        timeout: 6000,
      });
      assert.deepEqual(
        await p.evaluate(() =>
          [motion.action[0], motion.action[2]].map((n) => Math.round(n * 1e6))
        ),
        [0, 0]
      );
    }
    assert.deepEqual(errors, []);
  } finally {
    await b.close();
  }
})();
