"use strict";
const fs = require("node:fs");
const path = require("node:path");
const { createHash } = require("node:crypto");

function writeClubNewsParts(root, data) {
  const { achievementNews, monthlySummaries, ...recent } = data;
  const archive = { achievementNews, monthlySummaries };
  const version = createHash("sha256").update("tournament-counters-v2:").update(JSON.stringify(archive)).digest("hex").slice(0, 16);
  fs.writeFileSync(path.join(root, "club-news-archive.json"), JSON.stringify({ version, ...archive }) + "\n");
  fs.writeFileSync(path.join(root, "club-news-recent.js"), "/* Generated club news snapshot. */\nwindow.POKER_CLUB_NEWS_DATA = " +
    JSON.stringify({ ...recent, archiveVersion: version, commit: process.env.VERCEL_GIT_COMMIT_SHA || undefined }) + ";\n");
}
module.exports = { writeClubNewsParts };
