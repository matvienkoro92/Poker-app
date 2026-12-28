"use strict";

const PRODUCTION_URL = "https://two-aces.ru";
const NEWS_PREFIX = "window.POKER_CLUB_NEWS_DATA = ";

async function fetchPublished(path) {
  const response = await fetch(PRODUCTION_URL + path + "?deployCheck=" + Date.now(), {
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error("Published file unavailable: " + path);
  return response;
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ ok: false });
  if (!process.env.CRON_SECRET || req.headers["x-cron-secret"] !== process.env.CRON_SECRET) {
    return res.status(403).json({ ok: false });
  }
  if (process.env.DAY_HERO_PUSH_SKIP === "1") return res.status(200).json({ skipped: "disabled" });

  const commit = process.env.VERCEL_GIT_COMMIT_SHA;
  if (process.env.VERCEL_ENV !== "production" || !commit || req.headers["x-deploy-commit"] !== commit) {
    return res.status(409).json({ skipped: "deployment_mismatch" });
  }

  let hero;
  let correction;
  try {
    const [releaseFile, newsFile] = await Promise.all([
      fetchPublished("/app-release.json"),
      fetchPublished("/club-news-recent.js"),
    ]);
    const release = await releaseFile.json();
    if (release.commit !== commit || !release.releaseId) throw new Error("Release is not live");
    const text = await newsFile.text();
    const prefix = text.indexOf(NEWS_PREFIX);
    if (prefix < 0) throw new Error("Invalid club news");
    const news = JSON.parse(text.slice(prefix + NEWS_PREFIX.length).trim().replace(/;$/, ""));
    if (news.commit !== commit) throw new Error("Ranking snapshot is not live");
    const date = news.latestDate;
    const match = /^(\d{2})\.(\d{2})\.(\d{4})$/.exec(date);
    if (!match) throw new Error("Invalid ranking date");
    const latestHero = news.dayHeroes?.[date];
    if (!latestHero) return res.status(200).json({ skipped: "no_hero" });
    const day = match[3] + "-" + match[2] + "-" + match[1];
    const rows = await (await fetchPublished("/club-win-days/" + day + ".json?v=" + encodeURIComponent(news.archiveVersion))).json();
    if (!Array.isArray(rows) || !rows.some(row => row.nick === latestHero.nick && row.reward > 0)) {
      throw new Error("Hero results are not live");
    }
    const currentRelease = await (await fetchPublished("/app-release.json")).json();
    if (currentRelease.releaseId !== release.releaseId) throw new Error("Release changed during verification");
    hero = { ...latestHero, date };
    correction = date === "13.10.2026" && news.disqualifications?.[date]?.length
      ? { body: "AliPetuhov дисквалифицирован. Звание «Герой дня» передано " + hero.nick + ". Выигрыш 26 035 ₽." }
      : {};
  } catch (error) {
    return res.status(409).json({ skipped: "ranking_not_live", reason: error.message });
  }

  try {
    const { notifyNewDayHero } = require("../lib/day-hero-notifications");
    const result = await notifyNewDayHero(hero, correction);
    return res.status(200).json({
      date: hero.date,
      status: result.status,
      duplicate: result.duplicate,
      skipped: result.skipped,
      acceptedDevices: result.acceptedDevices,
    });
  } catch (error) {
    console.error("[day-hero-after-deploy]", error.message);
    return res.status(500).json({ ok: false, error: "Day hero notification failed" });
  }
};
