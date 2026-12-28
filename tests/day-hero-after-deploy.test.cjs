"use strict";

const assert = require("node:assert/strict");
const test = require("node:test");
const handler = require("../api/day-hero-after-deploy");

test("day hero notification waits for the production commit and its daily results", async (t) => {
  const keys = ["CRON_SECRET", "VERCEL_GIT_COMMIT_SHA", "VERCEL_ENV", "DAY_HERO_PUSH_SKIP"];
  const previous = keys.map(key => process.env[key]);
  t.after(() => keys.forEach((key, index) => {
    if (previous[index] === undefined) delete process.env[key];
    else process.env[key] = previous[index];
  }));
  Object.assign(process.env, { CRON_SECRET: "test-secret", VERCEL_GIT_COMMIT_SHA: "new", VERCEL_ENV: "production" });
  delete process.env.DAY_HERO_PUSH_SKIP;

  const notifications = require("../lib/day-hero-notifications");
  const notify = t.mock.method(notifications, "notifyNewDayHero", async () => ({ status: "completed" }));
  let liveCommit = "old";
  let rankingCommit = "old";
  let rows = [];
  t.mock.method(globalThis, "fetch", async (url) => {
    const { origin, pathname } = new URL(url);
    assert.equal(origin, "https://two-aces.ru");
    if (pathname === "/app-release.json") return Response.json({ releaseId: "release", commit: liveCommit });
    if (pathname === "/club-news-recent.js") {
      const news = { commit: rankingCommit, latestDate: "27.12.2026", archiveVersion: "v1", dayHeroes: { "27.12.2026": { nick: "Winner", reward: 123 } } };
      return new Response("window.POKER_CLUB_NEWS_DATA = " + JSON.stringify(news) + ";");
    }
    assert.equal(pathname, "/club-win-days/2026-12-27.json");
    return Response.json(rows);
  });

  async function invoke() {
    const res = { status(code) { this.code = code; return this; }, json(body) { this.body = body; } };
    await handler({ method: "POST", headers: { "x-cron-secret": "test-secret", "x-deploy-commit": "new" } }, res);
    return res;
  }

  assert.equal((await invoke()).code, 409);
  liveCommit = "new";
  assert.equal((await invoke()).code, 409);
  rankingCommit = "new";
  assert.equal((await invoke()).code, 409);
  assert.equal(notify.mock.callCount(), 0);

  rows = [{ nick: "Winner", reward: 123 }];
  assert.equal((await invoke()).code, 200);
  assert.equal(notify.mock.callCount(), 1);
  assert.deepEqual(notify.mock.calls[0].arguments[0], { nick: "Winner", reward: 123, date: "27.12.2026" });
});
