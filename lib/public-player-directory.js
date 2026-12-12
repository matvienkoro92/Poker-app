"use strict";
const { pipeline: redisPipeline, isConfigured: redisConfigured, hashPairsToObject, hscanall, sscanall } = require("./redis");
const { canonicalAccountId, ACCOUNT_REDIRECTS_KEY } = require("./account-canonical");
const { getPreferredUserIdByDtId } = require("./account-id");
const { pokerProfileStatusFromCachedProfile } = require("./chat-profile-status");
const { safeJson, earliestIso, isoFromMs, unique, nowIso } = require("./player-crm-utils");
const { rateLimit } = require("./api-limits");

const USERNAMES_HASH = "poker_app:visitor_usernames";
const DT_IDS_HASH = "poker_app:visitor_dt_ids";
const ID_TO_USER_HASH = "poker_app:id_to_user";
const DISPLAY_NAMES_HASH = "poker_app:visitor_chat_display_names";
const POKERPLUS_BIND_HASH = "poker_app:pokerplus_user_ids";
const POKERPLUS_BIND_AT_HASH = "poker_app:pokerplus_bound_at";
const POKERPLUS_PROFILE_HASH = "poker_app:pokerplus_profiles";
const POKERPLUS_SYNC_HASH = "poker_app:pokerplus_profiles_synced_at";
const PROFILE_BIRTH_DATE_KEY = "poker_app:profile_birth_dates";
const PROFILE_CITY_KEY = "poker_app:profile_cities";
const AVATAR_PREFIX = "poker_app:avatar:";
const PUBLIC_AVATAR_URL_HASH = "poker_app:avatar_public_urls:v1";
const TELEGRAM_VISIBLE_HASH = "poker_app:telegram_visible";
const CRM_PUBLIC_LEVELS_CACHE_TTL_MS = Math.max(5000, Number(process.env.CRM_PUBLIC_LEVELS_CACHE_TTL_MS) || 15 * 60 * 1000);
const CRM_PUBLIC_LEVELS_REDIS_CACHE_KEY = "poker_app:player_crm:public_levels_cache:v3";
let crmPublicLevelsCache = null;
let crmPublicBirthdaysCache = null;

async function redisCursorReadPipeline(commands, options = {}) {
  const list = Array.isArray(commands) ? commands : [];
  const reads = new Map();
  return Promise.all(list.map(async (command) => {
    const signature = JSON.stringify(command || []);
    if (reads.has(signature)) return await reads.get(signature);
    const read = (async () => {
    const op = String(command && command[0] || "").toUpperCase();
    const key = command && command[1];
    if (op === "HGETALL") {
      const result = await hscanall(key, { count: 400, context: options.context || "crm.cursor-hash" });
      return { result };
    }
    if (op === "SMEMBERS") {
      const result = await sscanall(key, { count: 400, context: options.context || "crm.cursor-set" });
      return { result };
    }
    const rows = await redisPipeline([command], options);
    return rows && rows[0] ? rows[0] : { result: null };
    })();
    reads.set(signature, read);
    return await read;
  }));
}
async function readPublicPokerLevelRowsCache() {
  if (!redisConfigured()) return null;
  try {
    const cached = await redisPipeline([["GET", CRM_PUBLIC_LEVELS_REDIS_CACHE_KEY]], { timeoutMs: 2500 });
    const raw = cached && cached[0] && cached[0].result;
    if (!raw) return null;
    const parsed = typeof raw === "object" ? raw : JSON.parse(String(raw));
    return parsed && Array.isArray(parsed.rows) ? parsed.rows : null;
  } catch (eReadPublicLevelsCache) {
    return null;
  }
}

async function writePublicPokerLevelRowsCache(rows) {
  if (!redisConfigured()) return;
  try {
    await redisPipeline([
      [
        "SET",
        CRM_PUBLIC_LEVELS_REDIS_CACHE_KEY,
        JSON.stringify({ cachedAt: nowIso(), rows: Array.isArray(rows) ? rows : [] }),
        "EX",
        String(Math.max(5, Math.floor(CRM_PUBLIC_LEVELS_CACHE_TTL_MS / 1000))),
      ],
    ], { timeoutMs: 2500 });
  } catch (eWritePublicLevelsCache) {}
}

async function buildCachedPublicPokerLevelRows() {
  const now = Date.now();
  if (crmPublicLevelsCache && now - crmPublicLevelsCache.at <= CRM_PUBLIC_LEVELS_CACHE_TTL_MS) {
    if (crmPublicLevelsCache.promise) return await crmPublicLevelsCache.promise;
    return crmPublicLevelsCache.rows;
  }
  const entry = {
    at: now,
    rows: null,
    promise: null,
  };
  entry.promise = (async () => {
    const cachedRows = await readPublicPokerLevelRowsCache();
    if (cachedRows) return cachedRows;
    const rows = await buildPublicPokerLevelRows();
    await writePublicPokerLevelRowsCache(rows);
    return rows;
  })()
    .then((rows) => {
      entry.at = Date.now();
      entry.rows = Array.isArray(rows) ? rows : [];
      entry.promise = null;
      return entry.rows;
    })
    .catch((error) => {
      if (crmPublicLevelsCache === entry) crmPublicLevelsCache = null;
      throw error;
    });
  crmPublicLevelsCache = entry;
  return await entry.promise;
}

async function legacyPublicPokerLevelRows(rows) {
  const result = (Array.isArray(rows) ? rows : []).map((row) => ({ ...row }));
  for (let offset = 0; offset < result.length; offset += 250) {
    const batch = result.slice(offset, offset + 250);
    const values = await redisPipeline([["MGET", ...batch.map((row) => AVATAR_PREFIX + row.accountId)]], {
      timeoutMs: 6000, context: "player-crm.public-levels.legacy-avatars",
    });
    const avatars = values && values[0] && Array.isArray(values[0].result) ? values[0].result : [];
    batch.forEach((row, index) => { row.avatarUrl = avatars[index] || ""; });
  }
  return result;
}

async function buildPublicBirthdayRows() {
  if (!redisConfigured()) return [];
  const results = await redisCursorReadPipeline([
    ["HGETALL", DT_IDS_HASH],
    ["HGETALL", USERNAMES_HASH],
    ["HGETALL", DISPLAY_NAMES_HASH],
    ["HGETALL", POKERPLUS_BIND_HASH],
    ["HGETALL", POKERPLUS_PROFILE_HASH],
    ["HGETALL", PROFILE_BIRTH_DATE_KEY],
  ], { timeoutMs: 10000 });
  const dtIds = hashPairsToObject(results && results[0] && results[0].result);
  const usernames = hashPairsToObject(results && results[1] && results[1].result);
  const displayNames = hashPairsToObject(results && results[2] && results[2].result);
  const pokerplusBind = hashPairsToObject(results && results[3] && results[3].result);
  const pokerplusProfiles = hashPairsToObject(results && results[4] && results[4].result);
  const profileBirthDates = hashPairsToObject(results && results[5] && results[5].result);

  function canonicalAccountId(rawId) {
    const raw = String(rawId || "").trim();
    if (!raw) return "";
    const telegramId = /^\d+$/.test(raw) ? "tg_" + raw : raw;
    return String(dtIds[raw] || dtIds[telegramId] || raw).trim();
  }

  const pokerLinks = Object.create(null);
  Object.keys(pokerplusBind).forEach((rawId) => {
    const accountId = canonicalAccountId(rawId);
    if (!accountId) return;
    const profile = parseProfile(pokerplusProfiles[rawId] || pokerplusProfiles[accountId]);
    const nickname = String((profile && (profile.nickname || profile.Nike || profile.nick)) || "").trim();
    const p21Id = String(pokerplusBind[rawId] || pokerplusBind[accountId] || "").trim();
    if (p21Id && nickname) pokerLinks[accountId] = { p21Id, nickname };
  });

  const byAccount = new Map();
  Object.keys(profileBirthDates).forEach((rawId) => {
    const profileBirthDate = String(profileBirthDates[rawId] || "").trim();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(profileBirthDate)) return;
    const accountId = canonicalAccountId(rawId);
    if (!accountId) return;
    const pokerLink = pokerLinks[accountId];
    // The public club calendar only contains verified Poker21 players.
    // Never expose an internal app id as a substitute for a player nickname.
    if (!pokerLink) return;
    const raw = String(rawId || "").trim();
    const telegramKey = /^\d+$/.test(raw) ? "tg_" + raw : raw;
    const username = String(usernames[raw] || usernames[telegramKey] || "").replace(/^@+/, "").trim();
    const existing = byAccount.get(accountId);
    if (!existing || raw === accountId) {
      byAccount.set(accountId, {
        accountId,
        p21Id: pokerLink.p21Id,
        pokerPlusNickname: pokerLink.nickname,
        name: pokerLink.nickname,
        telegram: username ? "@" + username : "",
        profileBirthDate,
      });
    }
  });
  return Array.from(byAccount.values());
}

async function buildCachedPublicBirthdayRows() {
  const now = Date.now();
  if (crmPublicBirthdaysCache && now - crmPublicBirthdaysCache.at <= CRM_PUBLIC_LEVELS_CACHE_TTL_MS) {
    if (crmPublicBirthdaysCache.promise) return await crmPublicBirthdaysCache.promise;
    return crmPublicBirthdaysCache.rows;
  }
  const entry = { at: now, rows: null, promise: null };
  entry.promise = buildPublicBirthdayRows()
    .then((rows) => {
      entry.at = Date.now();
      entry.rows = Array.isArray(rows) ? rows : [];
      entry.promise = null;
      return entry.rows;
    })
    .catch((error) => {
      if (crmPublicBirthdaysCache === entry) crmPublicBirthdaysCache = null;
      throw error;
    });
  crmPublicBirthdaysCache = entry;
  return await entry.promise;
}

function setShortPublicCacheHeaders(res, seconds) {
  if (!res || typeof res.setHeader !== "function") return;
  const ttl = Math.max(5, Number(seconds) || 30);
  res.setHeader("Cache-Control", "public, max-age=0, s-maxage=" + ttl + ", stale-while-revalidate=" + ttl);
}

function profileTotal(profile) {
  if (!profile || typeof profile !== "object") return {};
  if (profile.totalCounter && typeof profile.totalCounter === "object") return profile.totalCounter;
  if (profile.total_counter && typeof profile.total_counter === "object") return profile.total_counter;
  return {};
}

function parseProfile(raw) {
  const p = safeJson(raw, null);
  return p && typeof p === "object" ? p : null;
}

function buildRegisteredAccounts(ctx) {
  const dtIds = ctx && ctx.dtIds ? ctx.dtIds : {};
  const usernames = ctx && ctx.usernames ? ctx.usernames : {};
  const displayNames = ctx && ctx.displayNames ? ctx.displayNames : {};
  const emailLinks = ctx && ctx.emailLinks ? ctx.emailLinks : {};
  const emailOriginals = ctx && ctx.emailOriginals ? ctx.emailOriginals : {};
  const emailLinkedAt = ctx && ctx.emailLinkedAt ? ctx.emailLinkedAt : {};
  const telegramLoginAt = ctx && ctx.telegramLoginAt ? ctx.telegramLoginAt : {};
  const referralReferrers = ctx && ctx.referralReferrers ? ctx.referralReferrers : {};
  const referralAt = ctx && ctx.referralAt ? ctx.referralAt : {};
  const referralSources = ctx && ctx.referralSources ? ctx.referralSources : {};
  const map = new Map();

  function ensure(accountId) {
    const id = String(accountId || "").trim();
    if (!id) return null;
    if (!map.has(id)) {
      map.set(id, {
        accountId: id,
        dtId: /^ID\d{6}$/.test(id) ? id : "",
        methods: [],
        email: "",
        emailLinkedAt: "",
        telegramIds: [],
        telegramUsername: "",
        telegramLinkedAt: "",
        linkedAt: "",
        name: displayNames[id] ? String(displayNames[id]).trim() : "",
        invitedBy: "",
        invitedByName: "",
        invitedAt: "",
        inviteSource: "",
      });
    }
    return map.get(id);
  }

  Object.keys(emailLinks).forEach((email) => {
    const accountId = String(emailLinks[email] || "").trim();
    const row = ensure(accountId);
    if (!row) return;
    row.email = String(emailOriginals[accountId] || email).trim();
    row.emailLinkedAt = isoFromMs(emailLinkedAt[accountId]) || row.emailLinkedAt || "";
    if (!row.methods.includes("email")) row.methods.push("email");
  });

  Object.keys(dtIds).forEach((runtimeId) => {
    if (!String(runtimeId).startsWith("tg_")) return;
    const accountId = String(dtIds[runtimeId] || "").trim();
    const row = ensure(accountId);
    if (!row) return;
    row.telegramIds.push(String(runtimeId));
    if (!row.methods.includes("telegram")) row.methods.push("telegram");
    row.telegramLinkedAt = isoFromMs(telegramLoginAt[accountId]) || isoFromMs(telegramLoginAt[runtimeId]) || row.telegramLinkedAt || "";
    const username = usernames[runtimeId] ? String(usernames[runtimeId]).replace(/^@+/, "").trim() : "";
    if (username && !row.telegramUsername) row.telegramUsername = "@" + username;
    if (!row.name && displayNames[runtimeId]) row.name = String(displayNames[runtimeId]).trim();
  });

  Object.keys(referralReferrers).forEach((accountId) => {
    const row = ensure(accountId);
    if (!row) return;
    const invitedBy = String(referralReferrers[accountId] || "").trim();
    if (!/^ID\d{6}$/.test(invitedBy)) return;
    row.invitedBy = invitedBy;
    row.invitedByName = String(displayNames[invitedBy] || invitedBy).trim();
    row.invitedAt = isoFromMs(referralAt[accountId]) || "";
    row.inviteSource = String(referralSources[accountId] || "").trim();
  });

  return [...map.values()]
    .map((row) => ({
      ...row,
      telegramIds: unique(row.telegramIds).slice(0, 4),
      methods: unique(row.methods),
      linkedAt: earliestIso([row.emailLinkedAt, row.telegramLinkedAt]),
      name: row.name || row.telegramUsername || row.email || row.accountId,
    }))
    .filter((row) => row.methods.length)
    .sort((a, b) => {
      const av = String(a.name || a.email || a.accountId).toLowerCase();
      const bv = String(b.name || b.email || b.accountId).toLowerCase();
      return av.localeCompare(bv, "ru");
    });
}

function buildPokerPlusAccounts(ctx) {
  const bind = ctx && ctx.pokerplusBind ? ctx.pokerplusBind : {};
  const profiles = ctx && ctx.pokerplusProfiles ? ctx.pokerplusProfiles : {};
  const boundAt = ctx && ctx.pokerplusBoundAt ? ctx.pokerplusBoundAt : {};
  const syncedAt = ctx && ctx.pokerplusSyncedAt ? ctx.pokerplusSyncedAt : {};
  const displayNames = ctx && ctx.displayNames ? ctx.displayNames : {};
  return Object.keys(bind)
    .map((accountId) => {
      const profile = parseProfile(profiles[accountId]);
      const total = profileTotal(profile);
      const fee = Number(total.fee);
      const status = pokerProfileStatusFromCachedProfile(profile, { pokerPlusLinked: true });
      const level = status && Number.isFinite(Number(status.level)) ? Math.trunc(Number(status.level)) : 0;
      const linkedAt = isoFromMs(boundAt[accountId]);
      return {
        accountId,
        pokerPlusUserId: String(bind[accountId] || "").trim(),
        nickname: String((profile && profile.nickname) || displayNames[accountId] || accountId).trim(),
        email: String((profile && profile.email) || "").trim(),
        level,
        statusPoints: status && Number.isFinite(Number(status.points)) ? Number(status.points) : 0,
        levelXp: status ? Math.max(0, Math.floor(status.points - status.levelStart)) : null,
        levelXpTarget: status ? Math.max(0, Math.floor(status.nextStart - status.levelStart)) : null,
        fee: Number.isFinite(fee) ? fee : 0,
        hands: Number(total.hands) || 0,
        lastLoginDate: String((profile && profile.lastLoginDate) || "").trim(),
        linkedAt,
        syncedAt: isoFromMs(syncedAt[accountId]),
        linkedAtSource: boundAt[accountId] ? "bind" : "",
      };
    })
    .filter((row) => row.pokerPlusUserId)
    .sort((a, b) => b.level - a.level || b.statusPoints - a.statusPoints || b.fee - a.fee || String(a.nickname).localeCompare(String(b.nickname), "ru"));
}

function betterPublicPokerLevelRow(a, b) {
  if (!a) return b;
  if (!b) return a;
  const aSynced = Date.parse(String(a.syncedAt || "")) || 0;
  const bSynced = Date.parse(String(b.syncedAt || "")) || 0;
  const aLinked = Date.parse(String(a.linkedAt || "")) || 0;
  const bLinked = Date.parse(String(b.linkedAt || "")) || 0;
  if (Number(b.level) !== Number(a.level)) return Number(b.level) > Number(a.level) ? b : a;
  if (Number(b.statusPoints) !== Number(a.statusPoints)) return Number(b.statusPoints) > Number(a.statusPoints) ? b : a;
  if (bSynced !== aSynced) return bSynced > aSynced ? b : a;
  if (Number(b.fee) !== Number(a.fee)) return Number(b.fee) > Number(a.fee) ? b : a;
  if (bLinked !== aLinked) return bLinked > aLinked ? b : a;
  return String(b.accountId || "").localeCompare(String(a.accountId || ""), "ru") < 0 ? b : a;
}

function uniquePublicPokerLevelAccounts(rows) {
  const byPokerPlusId = new Map();
  (Array.isArray(rows) ? rows : []).forEach((row) => {
    const pokerPlusUserId = String(row && row.pokerPlusUserId || "").trim();
    if (!pokerPlusUserId) return;
    byPokerPlusId.set(pokerPlusUserId, betterPublicPokerLevelRow(byPokerPlusId.get(pokerPlusUserId), row));
  });
  return Array.from(byPokerPlusId.values());
}

function publicLevelLooksLikeTelegramName(raw, telegramUsername) {
  const text = String(raw || "").trim();
  if (!text) return false;
  const user = String(telegramUsername || "").trim().replace(/^@+/, "").toLowerCase();
  if (text.charAt(0) === "@") return true;
  return !!(user && text.replace(/^@+/, "").toLowerCase() === user);
}

async function readDirectoryFields(keys, ids) {
  const hashes = keys.map(() => Object.create(null));
  for (let offset = 0; offset < ids.length; offset += 200) {
    const batch = ids.slice(offset, offset + 200);
    const rows = await redisPipeline(keys.map(key => ["HMGET", key, ...batch]), {
      timeoutMs: 10000, context: "public-player-directory.fields",
    });
    keys.forEach((key, index) => {
      const values = rows && rows[index] && rows[index].result;
      if (!Array.isArray(values) || values.length !== batch.length) throw Error("Incomplete directory read: " + key);
      batch.forEach((id, field) => {
        if (values[field] != null) hashes[index][id] = values[field];
      });
    });
  }
  return hashes;
}

async function buildPublicPokerLevelRows() {
  if (!redisConfigured()) return [];
  const pokerplusBind = await hscanall(POKERPLUS_BIND_HASH, { count: 400 });
  if (!pokerplusBind) throw Error("Public directory bindings unavailable");
  const ids = Object.keys(pokerplusBind);
  if (!ids.length) return [];
  const bound = new Set(ids);
  const allDtIds = await hscanall(DT_IDS_HASH, { count: 400 });
  if (!allDtIds) throw Error("Public directory accounts unavailable");
  const dtIds = Object.fromEntries(Object.entries(allDtIds).filter(([id, account]) => id.startsWith("tg_") && bound.has(account)));
  const telegramIds = Object.keys(dtIds);
  const [
    [pokerplusProfiles, pokerplusBoundAt, pokerplusSyncedAt, telegramVisible, profileBirthDates, profileCities],
    [displayNames], [usernames],
  ] = await Promise.all([
    readDirectoryFields([POKERPLUS_PROFILE_HASH, POKERPLUS_BIND_AT_HASH, POKERPLUS_SYNC_HASH, TELEGRAM_VISIBLE_HASH, PROFILE_BIRTH_DATE_KEY, PROFILE_CITY_KEY], ids),
    readDirectoryFields([DISPLAY_NAMES_HASH], [...new Set(ids.concat(telegramIds))]),
    readDirectoryFields([USERNAMES_HASH], telegramIds),
  ]);
  const registrations = buildRegisteredAccounts({ dtIds, usernames, displayNames });
  const registeredByAccount = new Map(registrations.map((row) => [String(row.accountId || "").trim(), row]));
  const rows = uniquePublicPokerLevelAccounts(buildPokerPlusAccounts({ pokerplusBind, pokerplusProfiles, pokerplusSyncedAt, pokerplusBoundAt, displayNames }))
    .filter((row) => Number(row.level) > 0)
    .map((row) => {
      const accountId = String(row.accountId || "").trim();
      const reg = registeredByAccount.get(accountId) || null;
      const tgVisible = telegramVisible[accountId] === "1";
      const tg = reg && reg.telegramUsername ? String(reg.telegramUsername).replace(/^@?/, "@") : "";
      const regName = String((reg && reg.name) || "").trim();
      const publicName = !tgVisible && publicLevelLooksLikeTelegramName(regName, tg)
        ? String(row.nickname || accountId || "").trim()
        : regName;
      return {
        accountId,
        p21Id: String(row.pokerPlusUserId || "").trim(),
        pokerPlusNickname: String(row.nickname || "").trim(),
        name: String(row.nickname || publicName || accountId || "").trim(),
        telegram: tgVisible ? tg : "",
        profileBirthDate: /^\d{4}-\d{2}-\d{2}$/.test(String(profileBirthDates[accountId] || "")) ? String(profileBirthDates[accountId]) : "",
        profileCity: String(profileCities[accountId] || "").replace(/[\u0000-\u001f\u007f]/g, "").replace(/\s+/g, " ").trim().slice(0, 80),
        level: Number(row.level) || 0,
        levelXp: Number.isFinite(row.levelXp) ? row.levelXp : null,
        levelXpTarget: Number.isFinite(row.levelXpTarget) ? row.levelXpTarget : null,
      };
    })
    .sort((a, b) => b.level - a.level || String(a.name).localeCompare(String(b.name), "ru"));
  const avatarIds = unique(rows.map((row) => String(row.accountId || "").trim()).filter(Boolean));
  if (avatarIds.length) {
    try {
      const avatarResults = await redisPipeline([
        ["HMGET", PUBLIC_AVATAR_URL_HASH, ...avatarIds],
      ], {
        timeoutMs: 6000,
        context: "player-crm.public-levels.avatar-urls",
        maxRedisMultiReadFields: Math.max(500, avatarIds.length),
      });
      const avatarValues = avatarResults && avatarResults[0] && Array.isArray(avatarResults[0].result)
        ? avatarResults[0].result
        : [];
      const avatars = {};
      const missingIds = [];
      avatarIds.forEach((id, idx) => {
        const raw = avatarValues[idx];
        const avatar = raw != null ? String(raw).trim() : "";
        if (avatar) avatars[id] = avatar;
        else missingIds.push(id);
      });
      // Existing avatars are migrated lazily. Subsequent cache refreshes read
      // only short URLs, never the base64 image payloads.
      for (let offset = 0; offset < missingIds.length; offset += 250) {
        const batch = missingIds.slice(offset, offset + 250);
        const legacyRows = await redisPipeline([["MGET", ...batch.map((id) => AVATAR_PREFIX + id)]], {
          timeoutMs: 6000, context: "player-crm.public-levels.avatar-migration",
        });
        const values = legacyRows && legacyRows[0] && Array.isArray(legacyRows[0].result) ? legacyRows[0].result : [];
        const writes = [];
        batch.forEach((id, index) => {
          const raw = values[index] != null ? String(values[index]).trim() : "";
          if (!raw) return;
          const url = raw.startsWith("data:image/")
            ? require("./public-avatar").publicAvatarUrl(raw, id)
            : "/api/avatar?userId=" + encodeURIComponent(id) + "&format=image";
          avatars[id] = url;
          writes.push(["HSET", PUBLIC_AVATAR_URL_HASH, id, url]);
        });
        if (writes.length) await redisPipeline(writes, { timeoutMs: 6000, context: "player-crm.public-levels.avatar-migration-write" });
      }
      rows.forEach((row) => {
        row.avatarUrl = avatars[row.accountId] || "";
      });
    } catch (ePublicLevelAvatars) {}
  }
  const preferredProfileIds = [];
  for (let offset = 0; offset < rows.length; offset += 250) {
    const batch = rows.slice(offset, offset + 250);
    const ids = batch.map((row) => String(row && row.accountId || "").trim());
    let redirects = [];
    try {
      const result = await redisPipeline([["HMGET", ACCOUNT_REDIRECTS_KEY, ...ids]], {
        context: "player-crm.public-levels.redirects",
      });
      redirects = result && result[0] && Array.isArray(result[0].result) ? result[0].result : [];
    } catch (_) {}
    if (redirects.length !== ids.length) {
      preferredProfileIds.push(...await Promise.all(ids.map(async (id) => {
        try { return await getPreferredUserIdByDtId(id); } catch (_) { return ""; }
      })));
      continue;
    }
    const canonicalIds = await Promise.all(ids.map(async (id, index) => {
      if (!redirects[index]) return id;
      try { return await canonicalAccountId(id); } catch (_) { return id; }
    }));
    let direct = [];
    try {
      const result = await redisPipeline([["HMGET", ID_TO_USER_HASH, ...canonicalIds]], {
        context: "player-crm.public-levels.profile-ids",
      });
      direct = result && result[0] && Array.isArray(result[0].result) ? result[0].result : [];
    } catch (_) {}
    if (direct.length !== ids.length) {
      preferredProfileIds.push(...await Promise.all(ids.map(async (id) => {
        try { return await getPreferredUserIdByDtId(id); } catch (_) { return ""; }
      })));
      continue;
    }
    const resolved = await Promise.all(ids.map(async (id, index) => {
      const value = direct[index] != null ? String(direct[index]).trim() : "";
      if (value && !/^mail_(?:pending_)?/.test(value)) return value;
      try { return await getPreferredUserIdByDtId(id); } catch (_) { return ""; }
    }));
    preferredProfileIds.push(...resolved);
  }
  rows.forEach((row, index) => {
    row.profileId = String(preferredProfileIds[index] || row.accountId || "").trim();
  });
  return rows;
}

function clearPublicLevelCache() {
  crmPublicLevelsCache = null;
  if (redisConfigured()) {
    redisPipeline([["DEL", CRM_PUBLIC_LEVELS_REDIS_CACHE_KEY]], { timeoutMs: 2500 }).catch(() => {});
  }
}

function isPublicDirectoryRequest(req, query) {
  return req.method === "GET" && [query.publicLevels || query.levels, query.publicBirthdays || query.birthdays].some(value => String(value || "").trim() === "1");
}

async function respond(req, res, queryPre) {
  if (req.method === "GET" && String(queryPre.publicLevels || queryPre.levels || "").trim() === "1") {
    if (rateLimit(req, res, { bucket: "player_crm_public_levels", limit: 120, windowMs: 60_000 })) return;
    setShortPublicCacheHeaders(res, Math.floor(CRM_PUBLIC_LEVELS_CACHE_TTL_MS / 1000));
    const rows = await buildCachedPublicPokerLevelRows();
    if (queryPre.countOnly === "1") {
      const count = rows.reduce((total, row) => total + (Number(row && row.level) > 0 ? 1 : 0), 0);
      return res.status(200).json({ ok: true, count });
    }
    const levelRows = queryPre.avatarFormat === "url"
      ? require("./public-avatar").publicLevelRows(rows)
      : await legacyPublicPokerLevelRows(rows);
    return res.status(200).json({ ok: true, updatedAt: nowIso(), levelRows });
  }

  if (req.method === "GET" && String(queryPre.publicBirthdays || queryPre.birthdays || "").trim() === "1") {
    if (rateLimit(req, res, { bucket: "player_crm_public_birthdays", limit: 120, windowMs: 60_000 })) return;
    setShortPublicCacheHeaders(res, Math.floor(CRM_PUBLIC_LEVELS_CACHE_TTL_MS / 1000));
    const rows = await buildCachedPublicBirthdayRows();
    return res.status(200).json({ ok: true, updatedAt: nowIso(), birthdayRows: rows });
  }

}

module.exports = { redisCursorReadPipeline, buildRegisteredAccounts, buildPokerPlusAccounts, uniquePublicPokerLevelAccounts, profileTotal, parseProfile, clearPublicLevelCache, isPublicDirectoryRequest, respond };
