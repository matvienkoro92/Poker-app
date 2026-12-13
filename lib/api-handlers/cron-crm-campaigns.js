"use strict";
module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "GET") return res.status(405).json({ok:false});
  if (!process.env.CRON_SECRET || req.headers?.authorization !== "Bearer " + process.env.CRON_SECRET) {
    return res.status(403).json({ok:false});
  }
  await require("./player-crm").drainCampaigns();
  return res.status(200).json({ok:true});
};
