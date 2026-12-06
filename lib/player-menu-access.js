"use strict";
const { getDtIdByUserId } = require("./account-id");
const { getLinkedEmailOriginalByDtId } = require("./email-auth");
const { normalizeCrmEmail, normalizeTgId } = require("./player-crm-utils");
const CRM_ALLOWED_EMAILS = new Set(["matvienkoro92@gmail.com", "matvienko.r2@yandex.ru"]);
const CRM_ALLOWED_MEMBER_IDS = new Set(["tg_388008256", "tg_5053253480"]);
const CRM_ALLOWED_USERNAMES = new Set(["roman1787443", "roman1_matvienko"]);

async function getLinkedCrmEmail(memberId) {
  try {
    const dtId = await getDtIdByUserId(memberId);
    return normalizeCrmEmail(dtId && (await getLinkedEmailOriginalByDtId(dtId)));
  } catch (error) {
    console.warn("[player-menu-access] linked email lookup failed");
    return "";
  }
}

async function isCrmAllowedIdentity(identity, memberId, linkedEmailForRequest) {
  const member = normalizeTgId(memberId);
  if (CRM_ALLOWED_MEMBER_IDS.has(member)) return true;
  const username = String((identity && (identity.telegramUsername || identity.pwaUsername || identity.username)) || "")
    .replace(/^@+/, "")
    .trim()
    .toLowerCase();
  if (CRM_ALLOWED_USERNAMES.has(username)) return true;
  const email = normalizeCrmEmail(identity && identity.email);
  if (CRM_ALLOWED_EMAILS.has(email)) return true;
  return CRM_ALLOWED_EMAILS.has(await linkedEmailForRequest());
}

module.exports = { getLinkedCrmEmail, isCrmAllowedIdentity };
