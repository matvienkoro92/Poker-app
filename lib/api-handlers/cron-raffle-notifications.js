"use strict";
module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "GET" && req.method !== "POST") return res.status(405).json({ ok: false });
  const secret = process.env.CRON_SECRET;
  const auth = req.headers && (req.headers["x-cron-secret"] || String(req.headers.authorization || "").replace(/^Bearer\s+/i, ""));
  if (!secret || auth !== secret) return res.status(403).json({ ok: false });
  require("./raffle-manual-subscribers").startWorker();
  let stage = "retry-queue";
  try {
    const raffles = require("./raffles");
    const [result, deadlinesOk] = await Promise.all([
      raffles.retryNotifications(),
      raffles.runReadyDeadlines().then(() => true, () => false)
    ]);
    if (result.failed) console.error("raffle notification retry failures", { processed: result.processed, failed: result.failed });
    stage = "group-timers";
    await require("../raffle-group-notifications").refreshGroupTimers();
    return res.status(result.failed || !deadlinesOk ? 503 : 200).json({ ok: result.failed === 0 && deadlinesOk, deadlinesOk, ...result });
  } catch (error) {
    console.error("raffle notification cron failed", { stage, code: error?.code || error?.error || "operation_failed", raffleId: error?.raffleId });
    return res.status(503).json({ ok: false, error: "Notification retry unavailable" });
  }
};
