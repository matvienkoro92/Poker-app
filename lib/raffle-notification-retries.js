"use strict";

const KEY = "poker_app:raffle_notification_retry_queue";
const INTERVAL_MS = 2 * 60 * 1000;
function createRetryQueue({ pipeline, processRaffle, now = Date.now }) {
  async function enqueue(raffleId, { immediate = false } = {}) {
    if (!raffleId) return;
    await pipeline([["ZADD", KEY, immediate ? "LT" : "NX", immediate ? now() : now() + INTERVAL_MS, String(raffleId)]], { throwOnError: true, context: "raffle-notify.enqueue" });
  }
  async function drain() {
    const rows = await pipeline([["ZRANGEBYSCORE", KEY, "-inf", now(), "LIMIT", 0, 10]], { throwOnError: true, context: "raffle-notify.due" });
    const ids = rows && rows[0] && rows[0].result;
    if (!Array.isArray(ids)) throw new Error("Notification retry queue unavailable");
    const results = await Promise.allSettled(ids.map(async (id) => {
      // Move the job before attempting delivery. A process crash leaves it retryable.
      await pipeline([["ZADD", KEY, now() + INTERVAL_MS, id]], { throwOnError: true, context: "raffle-notify.reserve" });
      const pending = await processRaffle(id);
      if (!pending) await pipeline([["ZREM", KEY, id]], { throwOnError: true, context: "raffle-notify.finish" });
      return pending;
    }));
    const failures = results.flatMap((result, index) => {
      if (result.status !== "rejected") return [];
      const code = String(result.reason?.code || result.reason?.name || "unknown");
      return [{ raffleId: ids[index], code: /^[A-Za-z0-9_]{1,60}$/.test(code) ? code : "unknown" }];
    });
    if (failures.length) console.error("raffle notification jobs failed", failures);
    return { processed: ids.length, failed: failures.length };
  }
  return { enqueue, drain };
}
module.exports = { createRetryQueue, KEY };
