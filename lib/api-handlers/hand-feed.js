"use strict";
const { authRequired, parseBody, setCors } = require("../api-auth");
const { rejectBlockedAppUser } = require("../app-user-blocks");
const { rateLimit } = require("../api-limits");
const { resolveNewsAccountId, publicVoterNames } = require("./friends");
const redis = require("../redis");
const handle = require("../hand-feed-store").createStore(redis, publicVoterNames);
module.exports = async (req, res) => {
  setCors(res, "POST, OPTIONS");
  res.setHeader("Cache-Control", "no-store");
  if (req.method === "OPTIONS") return res.status(200).end();
  const fail = (status) => res.status(status).json({ ok: false });
  if (req.method !== "POST") return fail(405);
  let body;
  try {
    body = parseBody(req);
  } catch {
    return fail(400);
  }
  if (!body || typeof body !== "object") return fail(400);
  if (body.action === "comment" &&
      rateLimit(req, res, { bucket: "hand_comments", limit: 30, windowMs: 60000 })) return;
  const auth = authRequired(
    req,
    body,
    process.env.TELEGRAM_BOT_TOKEN ||
      process.env.TELEGRAM_TOKEN ||
      process.env.BOT_TOKEN
  );
  if (!auth.ok && (auth.status !== 401 || body.action !== "list"))
    return fail(auth.status);
  if (!redis.isConfigured()) return fail(503);
  try {
    if (auth.ok && await rejectBlockedAppUser(req, res, auth.identity, auth.memberId))
      return;
    const uid = auth.ok ? await resolveNewsAccountId(auth.identity, auth.memberId) : null;
    if (!uid || /^guest_/.test(uid)) {
      if (body.action !== "list") return fail(401);
      const list = await handle(null, false, { action: "list" });
      return res.status(200).json({ ok: true, ...list });
    }
    const result = await handle(String(uid), auth.isAdmin, body);
    return result ? res.status(200).json({ ok: true, ...result }) : fail(400);
  } catch {
    return fail(503);
  }
};
