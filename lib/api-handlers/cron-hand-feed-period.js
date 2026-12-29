"use strict";
const redis = require("../redis");
const store = require("../hand-feed-store").createStore(redis);

module.exports = async function (req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "GET") return res.status(405).json({ ok:false });
  if (!process.env.CRON_SECRET || req.headers?.authorization !== "Bearer " + process.env.CRON_SECRET)
    return res.status(403).json({ ok:false });
  try {
    const closedAt = await store.rollover();
    return res.status(200).json({ ok:true, closedAt });
  } catch {
    return res.status(503).json({ ok:false });
  }
};
