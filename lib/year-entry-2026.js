"use strict";

// Keep the entry check independent of the full tournament archive.
const key = (accountId) => "poker_app:year:2026:entry:" + accountId;

async function pending(accountId, run = require("./club-social").redis) {
  const [status] = await run([["GET", key(accountId)]]);
  return status == null;
}

async function receipt(
  { accountId, body },
  run = require("./club-social").redis
) {
  if (body.accountId != null && body.accountId !== accountId)
    return { ok: true, granted: false };
  if (body.action === "year-start") {
    // Reserve the display on one device. An interrupted load may be retried.
    const [result] = await run([
      ["SET", key(accountId), "loading", "NX", "EX", 90],
    ]);
    return { ok: true, granted: result === "OK" };
  }
  if (body.action !== "year-seen") throw Error("Unknown recap action");
  // SET without an expiry also removes the temporary reservation's TTL.
  await run([["SET", key(accountId), "seen"]]);
  return { ok: true };
}

module.exports = { pending, receipt };
