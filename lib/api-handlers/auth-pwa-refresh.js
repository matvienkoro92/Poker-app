"use strict";
const tg = require("../poker-pwa-session");
const vk = require("../poker-pwa-vk-session");

// The shared router checks revocation and account blocks before dispatch.
// Keep the original account/version even if a revocation races this request.
module.exports = async function refresh(req, res) {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method !== "POST") return res.status(405).end();
  const body = req.body || {};
  const isVk = !!body.pwaVkSession;
  const token = isVk ? body.pwaVkSession : body.pwaSession;
  if (typeof token !== "string" || (isVk && body.pwaSession)) return res.status(400).end();
  const secret = isVk ? vk.vkSigningSecret() :
    process.env.TELEGRAM_BOT_TOKEN || process.env.TELEGRAM_TOKEN || process.env.BOT_TOKEN;
  if (!secret) return res.status(503).end();
  const user = isVk ? vk.verifyPwaVkSessionToken(token) : tg.verifyPwaSessionToken(token, secret);
  if (!user) return res.status(401).json({ok:false, code:"session_invalid"});
  const exp = JSON.parse(token.slice(0, token.lastIndexOf("."))).exp;
  // Do not roll privileged sessions indefinitely without fresh authentication.
  if (user.adminAccess || user.adminReportAccess || exp > Date.now()/1000 + 150*86400)
    return res.status(200).json({ok:true});
  const claims = {...user, first_name:user.firstName, last_name:user.lastName};
  const renewed = isVk ? vk.signPwaVkSession(claims) : tg.signPwaSession(claims, secret);
  return res.status(200).json({ok:true, token:renewed});
};
