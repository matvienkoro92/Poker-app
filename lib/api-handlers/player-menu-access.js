"use strict";
const { authRequired, setCors } = require("../api-auth");
const { getLinkedCrmEmail, isCrmAllowedIdentity } = require("../player-menu-access");

module.exports = async function handler(req, res) {
  setCors(res, "GET, OPTIONS");
  res.setHeader("Cache-Control", "private, no-store");
  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "GET") return res.status(405).json({ ok: false });
  const token = process.env.TELEGRAM_BOT_TOKEN || process.env.TELEGRAM_TOKEN || process.env.BOT_TOKEN;
  if (!token) return res.status(500).json({ ok: false });
  const auth = authRequired(req, {}, token);
  if (!auth.ok) return res.status(auth.status).json({ ok: false });
  const allowed = await isCrmAllowedIdentity(auth.identity, auth.memberId, () => getLinkedCrmEmail(auth.memberId));
  return res.status(allowed ? 200 : 403).json({ ok: allowed });
};
