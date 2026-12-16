const {guardedFetch: telegramPolicyFetch} = require("./telegram-group-policy");
"use strict";

const DEFAULT_BOT_HANDLE = "@Poker_dvatuza_bot";
const DEFAULT_CHANNEL_HANDLE = "@Dva_tuza_club";

function normalizeTelegramHandle(raw, fallback) {
  let value = String(raw || fallback || "").trim();
  if (!value) return "";
  const tmeMatch = value.match(/(?:https?:\/\/)?t\.me\/([^/?#]+)/i);
  if (tmeMatch && tmeMatch[1]) value = tmeMatch[1];
  value = value.replace(/^@+/, "").trim();
  return value ? "@" + value : "";
}

function telegramHandleUrl(handle) {
  const normalized = normalizeTelegramHandle(handle, "");
  return normalized ? "https://t.me/" + normalized.replace(/^@+/, "") : "";
}

function requiredBotHandle() {
  const handle = normalizeTelegramHandle(process.env.TELEGRAM_BOT_USERNAME || process.env.BOT_USERNAME || DEFAULT_BOT_HANDLE, DEFAULT_BOT_HANDLE);
  return handle.toLowerCase() === DEFAULT_BOT_HANDLE.toLowerCase() ? DEFAULT_BOT_HANDLE : handle;
}

function requiredChannelHandle(channel) {
  const handle = normalizeTelegramHandle(channel || process.env.RAFFLE_CHANNEL || DEFAULT_CHANNEL_HANDLE, DEFAULT_CHANNEL_HANDLE);
  return handle.toLowerCase() === DEFAULT_CHANNEL_HANDLE.toLowerCase() ? DEFAULT_CHANNEL_HANDLE : handle;
}

function buildMissingRequirementDetails(missing, options) {
  const opts = options && typeof options === "object" ? options : {};
  const botHandle = requiredBotHandle();
  const channelHandle = requiredChannelHandle(opts.channelHandle);
  const botUrl = telegramHandleUrl(botHandle);
  const channelUrl = telegramHandleUrl(channelHandle);
  const keys = new Set((Array.isArray(missing) ? missing : []).map((item) => String(item || "").trim()));
  if (keys.has("telegram")) {
    keys.add("bot");
    if (opts.requireChannel !== false) keys.add("channel");
  }
  const items = [];
  if (keys.has("bot")) {
    items.push({
      key: "bot",
      type: "bot",
      label: "бот клуба " + botHandle,
      handle: botHandle,
      url: botUrl,
      action: "Открыть бота",
      instruction: "нажмите Start или отправьте /start",
    });
  }
  if (keys.has("channel")) {
    items.push({
      key: "channel",
      type: "channel",
      label: "канал клуба " + channelHandle,
      handle: channelHandle,
      url: channelUrl,
      action: "Подписаться на канал",
      instruction: "нажмите «Подписаться»",
    });
  }
  return items;
}

function numericTelegramId(memberId) {
  const raw = String(memberId || "").trim();
  const id = raw.replace(/^tg_/, "");
  return /^\d+$/.test(id) ? id : "";
}

async function fetchTelegramJson(url) {
  try {
    const res = await telegramPolicyFetch(url);
    const data = await res.json().catch(() => ({}));
    if (data && typeof data === "object") return data;
    return { ok: !!(res && res.ok), result: data };
  } catch (e) {
    return null;
  }
}

function telegramOkResult(data) {
  return !!(data && data.ok === true && data.result);
}

async function canReachTelegramBot(telegramId, botToken) {
  if (!botToken || !telegramId) return false;
  const url = "https://api.telegram.org/bot" + botToken + "/getChat?chat_id=" + encodeURIComponent(String(telegramId));
  const data = await fetchTelegramJson(url);
  return telegramOkResult(data);
}

function isActiveChannelStatus(status) {
  return ["member", "administrator", "creator"].includes(String(status || ""));
}

async function telegramChannelSubscriptionStatus(telegramId, botToken, channelHandle) {
  if (!botToken || !telegramId) return null;
  const channel = requiredChannelHandle(channelHandle);
  if (!channel) return false;
  const url =
    "https://api.telegram.org/bot" +
    botToken +
    "/getChatMember?chat_id=" +
    encodeURIComponent(channel) +
    "&user_id=" +
    encodeURIComponent(String(telegramId));
  const data = await fetchTelegramJson(url);
  if (data && data.ok === true && data.result === true) return true;
  const status = data && data.result && data.result.status;
  if(isActiveChannelStatus(status))return true;
  if(['left','kicked'].includes(status))return false;
  if(status==='restricted'&&typeof data.result.is_member==='boolean')return data.result.is_member;
  return null;
}

async function isTelegramChannelSubscriber(telegramId, botToken, channelHandle){return await telegramChannelSubscriptionStatus(telegramId,botToken,channelHandle)===true;}

function buildParticipationGateError(missing, options) {
  const opts = options && typeof options === "object" ? options : {};
  const botHandle = requiredBotHandle();
  const channelHandle = requiredChannelHandle(opts.channelHandle);
  const botUrl = telegramHandleUrl(botHandle);
  const channelUrl = telegramHandleUrl(channelHandle);
  const actionText = String(opts.actionText || "нажмите кнопку участия снова").trim();
  const featureText = String(opts.featureText || "участия").trim();
  const hasBot = missing.indexOf("bot") !== -1;
  const hasChannel = missing.indexOf("channel") !== -1;
  const missingRequirements = buildMissingRequirementDetails(missing, opts);
  let code = "SUBSCRIPTION_REQUIRED";
  let openUrl = botUrl || channelUrl;
  let error =
    "Для " + featureText + " не хватает подписки: " + missingRequirements.map((item) => item.label).join(" и ") + ".";
  if (hasBot && hasChannel) {
    error +=
      " Откройте " +
      botHandle +
      ", нажмите Start или отправьте /start, затем подпишитесь на " +
      channelHandle +
      ". После этого вернитесь в приложение и " +
      actionText +
      ".";
  } else if (hasBot) {
    code = "BOT_REQUIRED";
    openUrl = botUrl || channelUrl;
    error =
      "Не хватает подписки: бот клуба " +
      botHandle +
      ". Откройте " +
      botHandle +
      ", нажмите Start или отправьте /start. После этого вернитесь в приложение и " +
      actionText +
      ".";
  } else if (hasChannel) {
    code = "CHANNEL_REQUIRED";
    openUrl = channelUrl || botUrl;
    error =
      "Не хватает подписки: канал клуба " +
      channelHandle +
      ". Откройте канал, нажмите «Подписаться», затем вернитесь в приложение и " +
      actionText +
      ".";
  }
  return {
    ok: false,
    status: 403,
    code,
    error,
    botUrl,
    ...(opts.requireChannel !== false ? {channelUrl} : {}),
    openUrl,
    missing,
    missingRequirements,
  };
}

async function checkTelegramParticipationGate(memberId, botToken, options) {
  const telegramId = numericTelegramId(memberId);
  const opts = options && typeof options === "object" ? options : {};
  const accountSubscribed = opts.accountSubscribed === true;
  if (!telegramId) {
    if (accountSubscribed) {
      return {
        ok: true,
        botSubscribed: true,
        channelSubscribed: true,
        accountSubscribed: true,
        subscriptionSource: "account",
      };
    }
    const botHandle = requiredBotHandle();
    const channelHandle = requiredChannelHandle(opts.channelHandle);
    const missing = ["telegram"];
    if (opts.requireChannel === false) {
      const botUrl = telegramHandleUrl(botHandle);
      return {
        ok:false, status:403, code:"TELEGRAM_REQUIRED", missing, botUrl, openUrl:botUrl,
        error:"Войдите через Telegram и запустите бота клуба " + botHandle + " командой /start.",
        missingRequirements:buildMissingRequirementDetails(missing,opts),
      };
    }
    return {
      ok: false,
      status: 403,
      code: "TELEGRAM_REQUIRED",
      error:
        "Не могу проверить подписки без Telegram-входа. Для участия нужны: бот клуба " +
        botHandle +
        " и канал клуба " +
        channelHandle +
        ". Откройте бота, нажмите Start или отправьте /start, затем подпишитесь на канал и попробуйте снова.",
      botUrl: telegramHandleUrl(botHandle),
      channelUrl: telegramHandleUrl(channelHandle),
      openUrl: telegramHandleUrl(botHandle),
      missing,
      missingRequirements: buildMissingRequirementDetails(missing, opts),
    };
  }
  const identity = opts.raffleIdentity;
  let access;
  if (identity) {
    try {
      access = await require("./raffle-bot-access").botAccess(
        telegramId, String(identity.id) === telegramId ? identity.botWriteAccess : null
      );
    } catch {
      return {ok:false,status:503,code:"BOT_ACCESS_UNAVAILABLE",error:"Не удалось проверить доступ бота. Попробуйте ещё раз."};
    }
  }
  const botOk = access ?? await canReachTelegramBot(telegramId, botToken);
  if (opts.requireChannel === false || (opts.botFirst && !botOk)) {
    return botOk ? {ok:true,botSubscribed:true} : buildParticipationGateError(["bot"],opts);
  }
  const channelOk = await isTelegramChannelSubscriber(telegramId, botToken, opts.channelHandle);
  const missing = [];
  if (!botOk) missing.push("bot");
  if (!channelOk) missing.push("channel");
  if (!missing.length) {
    return { ok: true, botSubscribed: true, channelSubscribed: true };
  }
  return buildParticipationGateError(missing, opts);
}

module.exports = {
  telegramChannelSubscriptionStatus,
  canReachTelegramBot,
  checkTelegramParticipationGate,
  isTelegramChannelSubscriber,
  requiredBotHandle,
  requiredChannelHandle,
  buildMissingRequirementDetails,
  telegramHandleUrl,
};
