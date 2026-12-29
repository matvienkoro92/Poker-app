const { chromium, webkit } = require("playwright");
const assert = require("node:assert/strict");
const entry = require("../lib/year-entry-2026");

async function check(engine) {
  const browser = await engine.launch();
  try {
    const errors = [],
      events = [],
      records = new Map();
    const run = async ([[op, key, value, mode]]) => {
      if (op === "GET") return [records.get(key) ?? null];
      if (mode === "NX" && records.has(key)) return [null];
      records.set(key, value);
      return ["OK"];
    };
    async function device(account, view = "home", fail = false) {
      const page = await browser.newPage({
        viewport: { width: 375, height: 760 },
      });
      page.setDefaultTimeout(7500);
      page.on("pageerror", (e) => errors.push(e.message));
      await page.exposeFunction("request", async (accountId, body) => {
        events.push([accountId, body.action]);
        if (body.action === "prizes-entry")
          return {
            accountId,
            yearPending: await entry.pending(accountId, run),
          };
        if (["year-start", "year-seen"].includes(body.action))
          return entry.receipt({ accountId, body }, run);
        if (body.action === "year-activity")
          return { deal: { count: 0 }, friends: 0 };
        if (body.action === "year-achievements")
          return { bound: false, items: [] };
        throw Error(body.action);
      });
      await page.route("**/*", (route) => {
        const file = new URL(route.request().url()).pathname.slice(1);
        if (!file)
          return route.fulfill({
            contentType: "text/html; charset=utf-8",
            body:
              '<!doctype html><meta charset="utf-8"><body data-view="' +
              view +
              '"><button data-year26="mine">Мой 2026</button></body>',
          });
        if (file === "year-2026.json" && fail) {
          fail = false;
          return route.fulfill({ status: 503, body: "error" });
        }
        if (
          ["year-2026.json", "app-villa-entry.js", "app-year-2026.js"].includes(
            file
          )
        )
          return route.fulfill({
            path: file,
            contentType: file.endsWith(".js")
              ? "text/javascript; charset=utf-8"
              : "application/json; charset=utf-8",
          });
        return route.abort();
      });
      await page.goto("https://recap.test/");
      await page.evaluate((id) => {
        window.login = id;
        window.pokerApiAuthJsonBody = () => ({ pwaSession: window.login });
        window.pokerSocialRequest = async (_, body) => {
          const result = await window.request(window.login, body);
          if (body.action === "year-seen") window.confirmed = window.login;
          if (body.action === "prizes-entry") window.checked = window.login;
          return result;
        };
        window.loadCurrentProfileUserInfo = async () => ({ ok: true });
        window.pokerLoadOwnShowcase = async () => ({
          showcase: { name: window.login },
        });
      }, account);
      for (const path of ["app-year-2026.js", "app-villa-entry.js"])
        await page.addScriptTag({ url: "/" + path });
      return page;
    }
    const p = await device("ID1", "profile");
    const cover = "#yr26[open] .cover";
    await p.waitForTimeout(300);
    assert.equal(events.length, 0);
    await p.evaluate(() => {
      const modal = document.createElement("dialog");
      modal.id = "another";
      document.body.append(modal);
      modal.showModal();
      document.body.dataset.view = "home";
    });
    await p.waitForTimeout(300);
    assert.equal(events.length, 0);
    await p.evaluate(() => document.querySelector("#another").close());
    await p.waitForSelector(cover).catch(async (err) => {
      console.error(
        errors,
        events,
        await p.evaluate(() => [
          document.hidden,
          document.body.innerText.slice(0, 200),
          typeof window.pokerOpenYear2026,
          typeof window.pokerReplayHonor,
        ])
      );
      throw err;
    });
    await p.waitForFunction(() => window.confirmed === "ID1");
    assert.equal(await p.locator(".yr-caption h2").textContent(), "ID1");
    await p.locator('[data-y="close"]').click();
    await p.evaluate(() => window.dispatchEvent(new Event("pageshow")));
    const other = await device("ID1");
    await other.waitForFunction(() => window.checked === "ID1");
    assert.equal(await other.locator(cover).count(), 0);
    await other.locator("[data-year26=mine]").click();
    await other.waitForSelector(cover);
    await other.evaluate(() => {
      window.login = "ID2";
      window.dispatchEvent(new Event("poker-auth-changed"));
    });
    await other.waitForFunction(() => window.confirmed === "ID2");
    assert.equal(await other.locator(".yr-caption h2").textContent(), "ID2");
    assert.equal(await p.locator(cover).count(), 0);
    assert.equal(
      events.filter(([id, a]) => id === "ID1" && a === "year-start").length,
      1
    );
    const failed = await device("ID3", "home", true);
    await failed.waitForSelector("[data-y=retry]");
    assert(!events.some(([id, a]) => id === "ID3" && a === "year-seen"));
    await failed.locator("[data-y=retry]").click();
    await failed.waitForFunction(() => window.confirmed === "ID3");
    const guest = await device("");
    await guest.waitForTimeout(300);
    assert(!events.some(([id]) => !id));
    assert.deepEqual(errors, []);
    console.log(engine.name(), "recap entry OK");
  } finally {
    await browser.close();
  }
}
(async () => {
  for (const engine of [chromium, webkit]) await check(engine);
})().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
