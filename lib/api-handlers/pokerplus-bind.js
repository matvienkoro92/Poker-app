const { resolveTelegramIdentity, memberIdFromIdentity } = require("../resolve-telegram-auth");
const { ensureDtIdForUserId } = require("../account-id");
const { getLinkedEmailOriginalByDtId } = require("../email-auth");
const { bindMiniAppPlayer, hasPokerPlusConfig, pokerPlusSafeKeyMeta } = require("../pokerplus");
const { pokerPlusTelegramIdCandidates } = require("../pokerplus-identity");

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || process.env.TELEGRAM_TOKEN || process.env.BOT_TOKEN || "";

function jsonBody(req) {
  if (!req || req.body == null) return {};
  if (typeof req.body === "string") {
    try {
      return JSON.parse(req.body);
    } catch (e) {
      return null;
    }
  }
  return req.body || {};
}

function pokerPlusBindErrorMessage(error) {
  const raw = error && error.message ? String(error.message) : String(error || "Poker21 bind failed");
  const attempts = error && Array.isArray(error.pokerPlusBindAttempts) ? error.pokerPlusBindAttempts : [];
  const hadBindingFailed = attempts.some(function (attempt) {
    return /binding failed|bind failed/i.test(String((attempt && attempt.error) || ""));
  });
  if (/timeout|timed out|abort/i.test(raw)) {
    return "Не успели получить ответ от Poker21 за 15 секунд. Попробуйте еще раз.";
  }
  if (/binding failed|bind failed/i.test(raw) || hadBindingFailed) {
    return "Poker21 не принял ключ. Проверьте, что ключ скопирован без изменений из вашего аккаунта Poker21.";
  }
  if (/parameter error|param(?:eter)? invalid|invalid param/i.test(raw)) {
    return "Poker21 не принял параметры привязки. Проверьте ключ из Poker21 и попробуйте ещё раз.";
  }
  return raw.replace(/PokerPlus/g, "Poker21");
}

module.exports = async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ ok: false, error: "Method not allowed" });
  if (!hasPokerPlusConfig()) return res.status(500).json({ ok: false, error: "Poker21 server config missing" });

  const body = jsonBody(req);
  if (body == null) return res.status(400).json({ ok: false, error: "Invalid JSON" });

  const identity = resolveTelegramIdentity(req, body, BOT_TOKEN);
  const memberId = identity ? memberIdFromIdentity(identity) : null;
  if (!memberId || /^guest_/.test(memberId)) {
    return res.status(401).json({ ok: false, error: "Войдите в аккаунт Telegram или PWA, чтобы привязать Poker21." });
  }

  const accountId = await ensureDtIdForUserId(memberId);
  if (!accountId) return res.status(500).json({ ok: false, error: "Не удалось подготовить ID аккаунта." });

  const ciphertext = String(body.ciphertext || "").trim();
  if (!ciphertext) return res.status(400).json({ ok: false, error: "Вставьте ключ из Poker21." });
  const email = (await getLinkedEmailOriginalByDtId(accountId)) || "";
  const telegramIdCandidates = await pokerPlusTelegramIdCandidates(accountId, identity);

  try {
    const profile = await bindMiniAppPlayer(accountId, telegramIdCandidates, ciphertext, email, { fast: true, syncRequestId: body.syncRequestId });
    return res.status(200).json({
      ok: true,
      accountId,
      pokerPlusUserId: profile && profile.pokerPlusUserId ? profile.pokerPlusUserId : null,
      profile,
    });
  } catch (e) {
    if (e && e.code === "POKER21_ALREADY_BOUND" && e.pokerPlusBindingConflict) {
      const authMethod = identity.rawInitData ? "telegram-mini-app"
        : identity.vkId != null ? "vk-session"
        : /^mail_/.test(memberId) || identity.email ? "email-session"
        : "telegram-session";
      console.warn("Poker21 binding conflict", {
        accountId,
        authMethod,
        ownerAccountId: e.pokerPlusBindingConflict.ownerAccountId,
        pokerPlusUserId: e.pokerPlusBindingConflict.pokerPlusUserId,
      });
    }
    if (e && Array.isArray(e.pokerPlusBindAttempts) && e.pokerPlusBindAttempts.length) {
      try {
        console.warn("Poker21 bind attempts failed", {
          accountId,
          keyMeta: pokerPlusSafeKeyMeta(ciphertext),
          attemptsTotal: e.pokerPlusBindAttemptsTotal || e.pokerPlusBindAttempts.length,
          attempts: e.pokerPlusBindAttempts,
        });
      } catch (logErr) {}
    }
    const msg = pokerPlusBindErrorMessage(e);
    return res.status(e && e.statusCode ? e.statusCode : 502).json({ ok: false, error: msg });
  }
};
