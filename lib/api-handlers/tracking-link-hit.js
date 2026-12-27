const {hitCommand} = require('../tracking-first-visits');
const { pipeline: redisPipeline, isConfigured: redisConfigured } = require("../redis");
/**
 * POST /api/tracking-link-hit
 * New clients send a per-link visit_id, installation_id and optional auth.
 * Older clients continue to use visitor_id without a visit token.
 */
const {bySlug} = require("../../app-link-routes");
const {resolveTelegramIdentity, memberIdFromIdentity} = require("../resolve-telegram-auth");
const {resolveAnalyticsAccount} = require("../analytics-tracking");
const {rateLimit, rejectIfPayloadTooLarge} = require("../api-limits");
const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || process.env.TELEGRAM_TOKEN || process.env.BOT_TOKEN || "";

const META_HASH = "poker_app:track_links:meta";

// Direct links are a bounded catalog, never user-supplied labels or URLs.
async function readMetadata(slug, direct) {
  const route = direct && bySlug.get(slug);
  if (!route) return redisPipeline([["HGET", META_HASH, slug]]);
  const now = Date.now();
  const meta = {
    label: "Прямая · " + route.label,
    params: {created_from:"direct", category:"Прямые ссылки", target_label:route.label, target_startapp:route.route},
    createdAt: new Date(now).toISOString()
  };
  return redisPipeline([["EVAL", `
    if redis.call('HSETNX',KEYS[1],ARGV[1],ARGV[2])==1 then
      redis.call('ZADD',KEYS[2],ARGV[3],ARGV[1])
    end
    return redis.call('HGET',KEYS[1],ARGV[1])
  `, 2, META_HASH, "poker_app:track_links:z", slug, JSON.stringify(meta), String(now)]]);
}

function normalizeSlug(ref) {
  if (!ref || typeof ref !== "string") return null;
  let s = ref.trim().toLowerCase();
  if (s.startsWith("ref_")) s = s.slice(4);
  if (!/^[a-f0-9]{8}$/.test(s)) return null;
  return s;
}

function safeVisitorId(id) {
  if (!id || typeof id !== "string") return null;
  const safe = id.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 128);
  return safe || null;
}

module.exports = async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ ok: false, error: "POST only" });

  if (rejectIfPayloadTooLarge(req, res, 8192) || rateLimit(req, res, {bucket:"tracking_hit",limit:120,windowMs:60000})) return;
  if (!redisConfigured()) {
    return res.status(200).json({ ok: false, error: "redis_not_configured" });
  }

  let body = {};
  try {
    body = typeof req.body === "string" ? JSON.parse(req.body) : req.body || {};
  } catch (e) {}

  const slug = normalizeSlug(body.ref || body.refId || body.slug);
  let visitorId = safeVisitorId(body.visitor_id || body.visitorId);
  if (!slug || !visitorId) {
    return res.status(400).json({ ok: false, error: "Invalid ref or visitor_id" });
  }

  const visit = /^[a-f0-9]{32}$/.test(body.visit_id || "") && /^(?:ins_|w_)[a-zA-Z0-9_-]{8,120}$/.test(body.installation_id || "")
    ? {token:body.visit_id, installation:body.installation_id, verified:false} : null;
  if (body.visit_id && !visit) return res.status(400).json({ok:false,error:"Invalid visit"});
  const identity = resolveTelegramIdentity(req,body,BOT_TOKEN);
  const username = identity?.telegramUsername || identity?.pwaUsername || "";
  const firstName = identity?.firstName || "";
  const check = await readMetadata(slug,body.direct === true);
  const metaStr = check && Array.isArray(check) && check[0] && check[0].result;
  if (!Array.isArray(check) || !check[0] || check[0].error) return res.status(503).json({ok:false,error:"Storage unavailable"});
  if (!metaStr) {
    return res.status(200).json({ ok: true, recorded: false });
  }
  let meta = {};
  try {
    meta = JSON.parse(metaStr);
  } catch (e) {
    meta = {};
  }

  if (body.direct === true && meta.params?.created_from !== "direct") return res.status(200).json({ok:true,recorded:false});
  if (visit) {
    const member = memberIdFromIdentity(identity);
    const account = member && await resolveAnalyticsAccount(member);
    visit.verified = !!account;
    visit.member = member || "";
    visitorId = account || visit.installation;
  }
  const timestamp = new Date().toISOString();
  const entry = JSON.stringify({
    t: timestamp,
    visitorId,
    username: username || "",
    firstName: firstName || "",
  });

  const saved = await redisPipeline([hitCommand(slug,visitorId,timestamp,entry,visit)]);
  if (!saved || !saved[0] || saved[0].error) return res.status(500).json({ ok: false, error: "Redis error" });
  if (Number(saved[0].result) === -2) return res.status(200).json({ok:true,recorded:false,reason:"identity_changed"});
  if (Number(saved[0].result) !== 1) return res.status(200).json({ ok: true, recorded: false });

  return res.status(200).json({
    ok: true,
    recorded: true,
    link: {
      id: slug,
      label: meta && meta.label ? String(meta.label).slice(0, 200) : "",
      params: meta && meta.params && typeof meta.params === "object" && !Array.isArray(meta.params) ? meta.params : {},
      createdAt: meta && meta.createdAt ? meta.createdAt : null,
    },
  });
};
