const { pipeline: redisPipeline } = require("./redis");
const { referralIdentityConflict } = require("./multi-account-guard");

const REFERRAL_REFERRER_HASH = "poker_app:referrals:referrer";
const REFERRAL_AT_HASH = "poker_app:referrals:at";
const REFERRAL_SOURCE_HASH = "poker_app:referrals:source";

function normalizeReferralAccountId(raw) {
  const s = String(raw || "").trim();
  return /^ID\d{6}$/.test(s) ? s : "";
}

function splitReferralStartParam(raw) {
  let start = String(raw || "").trim();
  if (!start) return { routeStartParam: "", referrerId: "" };
  try {
    start = decodeURIComponent(start.replace(/\+/g, " "));
  } catch (e) {}
  start = start.trim();
  const wrapped = start.match(/^startapp=([^&]+)$/i);
  if (wrapped && wrapped[1]) {
    try {
      start = decodeURIComponent(String(wrapped[1]).trim());
    } catch (eWrap) {
      start = String(wrapped[1]).trim();
    }
  }
  const match = start.match(/^(.*?)__ref_(ID\d{6})$/);
  if (match) {
    return {
      routeStartParam: String(match[1] || "").trim() || "home",
      referrerId: normalizeReferralAccountId(match[2]),
    };
  }
  const direct = start.match(/^ref_(ID\d{6})$/);
  if (direct) return { routeStartParam: "home", referrerId: normalizeReferralAccountId(direct[1]) };
  return { routeStartParam: start, referrerId: "" };
}

function referralFromBodyOrInitData(body, initData) {
  const srcBody = body && typeof body === "object" ? body : {};
  let referrerId = normalizeReferralAccountId(srcBody.referrerId || srcBody.referrer_id);
  let routeStartParam = "";
  const rawStart =
    srcBody.referralStartParam ||
    srcBody.referral_start_param ||
    srcBody.startParam ||
    srcBody.start_param ||
    "";
  if (rawStart) {
    const parsed = splitReferralStartParam(rawStart);
    if (!referrerId) referrerId = parsed.referrerId;
    routeStartParam = parsed.routeStartParam;
  }
  if (initData) {
    try {
      const sp = new URLSearchParams(String(initData));
      const parsed = splitReferralStartParam(sp.get("start_param") || "");
      // Telegram's validated launch takes precedence over a stale browser referral.
      if (parsed.referrerId) return parsed;
      if (!routeStartParam) routeStartParam = parsed.routeStartParam;
    } catch (eInit) {}
  }
  return { referrerId, routeStartParam };
}

// All three fields belong to the same first registration, even on parallel logins.
const SAVE_INVITE = `
if redis.call("HEXISTS", KEYS[4], ARGV[2]) == 0 or
   redis.call("HEXISTS", KEYS[5], ARGV[2]) == 1 or
   redis.call("HEXISTS", KEYS[1], ARGV[1]) == 1 or
   redis.call("HGET", KEYS[1], ARGV[2]) == ARGV[1] then return 0 end
redis.call("HSET", KEYS[1], ARGV[1], ARGV[2])
redis.call("HSET", KEYS[2], ARGV[1], ARGV[3])
redis.call("HSET", KEYS[3], ARGV[1], ARGV[4])
return 1`;

async function applyReferralForAccount(accountId, body, opts = {}) {
  const referredId = normalizeReferralAccountId(accountId);
  if (!referredId) return null;
  const parsed = referralFromBodyOrInitData(body, opts.initData || "");
  const referrerId = normalizeReferralAccountId(parsed.referrerId);
  if (!referrerId || referrerId === referredId) return null;
  const conflict = await referralIdentityConflict(referrerId, referredId);
  if (conflict) return null;
  const source = String(parsed.routeStartParam || "").trim().slice(0, 160);
  const now = String(Date.now());
  const rows = await redisPipeline([["EVAL", SAVE_INVITE, "5", REFERRAL_REFERRER_HASH,
    REFERRAL_AT_HASH, REFERRAL_SOURCE_HASH, "poker_app:id_to_user", "poker_app:account_redirects",
    referredId, referrerId, now, source]], { throwOnError: true, context: "referrals.save" });
  const applied = rows && rows[0] && (rows[0].result === 1 || rows[0].result === true || String(rows[0].result) === "1");
  if (!applied) return null;
  return { referredId, referrerId, source };
}

module.exports = {
  SAVE_INVITE,
  REFERRAL_REFERRER_HASH,
  REFERRAL_AT_HASH,
  REFERRAL_SOURCE_HASH,
  normalizeReferralAccountId,
  splitReferralStartParam,
  referralFromBodyOrInitData,
  applyReferralForAccount,
};
