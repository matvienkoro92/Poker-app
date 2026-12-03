"use strict";

const {
  pokerProfileStatusFromCachedProfile: defaultPokerProfileStatusFromCachedProfile,
} = require("./chat-profile-status");

function createChatProfileLookupHelpers(deps) {
  const {
    AVATAR_PREFIX,
    DT_IDS_KEY,
    POKERPLUS_BIND_HASH_KEY,
    PRESET_AVATAR_IDS,
    PRESET_AVATAR_SRC_BY_ID,
    PROFILE_HASH_KEY,
    RESPECT_SCORE_KEY,
    normalizePeerChatUserId,
    pokerProfileFeeFromCachedProfile,
    pokerProfileStatusFromCachedProfile,
    pokerProfileStatusFromRakeServer,
    redisPipeline,
  } = deps;

  async function getDtIds(userIds, context = "chat-profiles") {
    if (!userIds || userIds.length === 0) return {};
    const cmds = userIds.map((id) => ["HGET", DT_IDS_KEY, id]);
    const res = await redisPipeline(cmds, { context: context + ".account-ids" });
    const out = {};
    if (res && Array.isArray(res)) {
      userIds.forEach((id, i) => {
        const v = res[i] && res[i].result ? String(res[i].result).trim() : null;
        if (v) out[id] = v;
      });
    }
    return out;
  }

  function sanitizeAvatarAccountId(id) {
    return String(id || "").replace(/[^a-zA-Z0-9_-]/g, "_");
  }

  function resolveChatAvatarValue(value) {
    const data = value && typeof value === "string" ? value.trim() : "";
    if (!data) return "";
    if (data.startsWith("data:")) return data;
    if (data.startsWith("preset:")) {
      return PRESET_AVATAR_SRC_BY_ID[data.slice("preset:".length)] || "";
    }
    return "";
  }

  function presetAvatarIdForAccountId(accountId) {
    const s = String(accountId || "");
    let hash = 0;
    for (let i = 0; i < s.length; i += 1) {
      hash = (hash * 31 + s.charCodeAt(i)) >>> 0;
    }
    return PRESET_AVATAR_IDS[hash % PRESET_AVATAR_IDS.length] || PRESET_AVATAR_IDS[0];
  }

  // Keep large rosters within the Redis multi-read limit. Missing values retain their slot.
  async function readColumns(keys, prefixes, context) {
    const commands = [];
    const columns = prefixes.map(() => new Map());
    for (let offset = 0; offset < keys.length; offset += 500) {
      const batch = keys.slice(offset, offset + 500);
      for (const prefix of prefixes) commands.push([...prefix, ...batch]);
    }
    if (!commands.length) return columns;
    const rows = await redisPipeline(commands, {context});
    if (!rows || rows.length !== commands.length) return [];
    for (let i = 0; i < commands.length; i++) {
      const column = i % prefixes.length;
      const start = prefixes[column].length;
      const values = rows[i]?.result;
      if (!Array.isArray(values) || values.length !== commands[i].length - start) return [];
      values.forEach((value, j) => columns[column].set(commands[i][start+j], value));
    }
    return columns;
  }

  async function getAvatars(userIds, knownDtIds, context = "chat-profiles") {
    if (!userIds || userIds.length === 0) return {};
    const dtIds = knownDtIds || await getDtIds(userIds, context);
    const lookups = userIds.map(id => {
      const accountId = dtIds[id] || id;
      const accountKey = AVATAR_PREFIX + sanitizeAvatarAccountId(accountId);
      const legacyKey = AVATAR_PREFIX + sanitizeAvatarAccountId(id);
      return { id, accountId, accountKey, legacyKey };
    });
    const keys = [...new Set(lookups.flatMap(({accountKey, legacyKey}) => [accountKey, legacyKey]))];
    const [values] = await readColumns(keys, [["MGET"]], context + ".avatars");
    const out = {};
    const missingPresetWrites = [];
    if (values) {
      lookups.forEach((lookup) => {
        const avatar = resolveChatAvatarValue(values.get(lookup.accountKey)) ||
          resolveChatAvatarValue(values.get(lookup.legacyKey));
        if (avatar) {
          out[lookup.id] = avatar;
          return;
        }
        const presetId = presetAvatarIdForAccountId(lookup.accountId);
        const presetSrc = PRESET_AVATAR_SRC_BY_ID[presetId];
        if (!presetSrc) return;
        out[lookup.id] = presetSrc;
        missingPresetWrites.push(["SET", lookup.accountKey, "preset:" + presetId]);
      });
    }
    if (missingPresetWrites.length) {
      await redisPipeline(missingPresetWrites, { context: context + ".avatar-presets" });
    }
    return out;
  }

  async function getP21Ids(userIds) {
    if (!userIds || userIds.length === 0) return {};
    const dtIds = await getDtIds(userIds);
    const cmds = userIds.map((id) => ["HGET", POKERPLUS_BIND_HASH_KEY, dtIds[id] || id]);
    const res = await redisPipeline(cmds);
    const out = {};
    if (res && Array.isArray(res)) {
      userIds.forEach((id, i) => {
        const v = res[i] && res[i].result ? String(res[i].result).trim() : null;
        if (v) out[id] = v;
      });
    }
    return out;
  }

  async function getPokerPlusVerifiedIds(userIds) {
    if (!userIds || userIds.length === 0) return {};
    const dtIds = await getDtIds(userIds);
    const cmds = userIds.map((id) => ["HGET", POKERPLUS_BIND_HASH_KEY, dtIds[id] || id]);
    const res = await redisPipeline(cmds);
    const out = {};
    if (res && Array.isArray(res)) {
      userIds.forEach((id, i) => {
        const raw = res[i] ? res[i].result : null;
        const v = raw != null && raw !== false ? String(raw).trim() : "";
        if (v) out[id] = true;
      });
    }
    return out;
  }

  async function getPokerProfileStatusMeta(userIds, dtIdsKnown, context = "chat-profiles") {
    if (!userIds || userIds.length === 0) return {};
    const ids = [...new Set(userIds.filter(Boolean))];
    const canonicalIds = ids.map((id) => normalizePeerChatUserId(id));
    const lookupIds = [...new Set(ids.concat(canonicalIds).filter(Boolean))];
    const knownDtIds = dtIdsKnown && typeof dtIdsKnown === "object" ? dtIdsKnown : {};
    const missingDtLookupIds = lookupIds.filter((id) => !knownDtIds[id]);
    const fetchedDtIds = missingDtLookupIds.length ? await getDtIds(missingDtLookupIds, context) : {};
    const dtIds = Object.assign({}, fetchedDtIds, knownDtIds);
    const lookupGroups = ids.map((id, idx) => {
      const canonicalId = canonicalIds[idx];
      const accountIds = [dtIds[id], dtIds[canonicalId]].filter(Boolean);
      return accountIds.length
        ? [...new Set(accountIds)]
        : [...new Set([id, canonicalId].filter(Boolean))];
    });
    const fields = [...new Set(lookupGroups.flat())];
    const [bindings, profiles] = await readColumns(fields, [
      ["HMGET", POKERPLUS_BIND_HASH_KEY], ["HMGET", PROFILE_HASH_KEY],
    ], context + ".profile-status");
    const out = {};
    if (bindings && profiles) {
      ids.forEach((id, i) => {
        let raw = "";
        for (const key of lookupGroups[i]) {
          const bound = bindings.get(key);
          const profile = profiles.get(key);
          if (!raw && bound != null && String(bound).trim() !== "" && profile != null) raw = String(profile);
        }
        if (!raw) return;
        let profile = null;
        try {
          profile = JSON.parse(raw);
        } catch (eParseProfile) {
          profile = null;
        }
        const fee = pokerProfileFeeFromCachedProfile(profile);
        if (fee == null && !profile) return;
        const statusFromProfile = typeof pokerProfileStatusFromCachedProfile === "function"
          ? pokerProfileStatusFromCachedProfile
          : defaultPokerProfileStatusFromCachedProfile;
        const meta = typeof statusFromProfile === "function"
          ? statusFromProfile(profile, { pokerPlusLinked: true })
          : pokerProfileStatusFromRakeServer(fee);
        const nickname = pokerPlusNicknameFromProfile(profile);
        if (nickname) meta.pokerPlusNickname = nickname;
        out[id] = meta;
      });
    }
    return out;
  }

  async function getRespectScores(userIds) {
    if (!userIds || userIds.length === 0) return {};
    const dtIds = await getDtIds(userIds);
    const cmds = userIds.map((id) => ["HGET", RESPECT_SCORE_KEY, dtIds[id] || id]);
    const res = await redisPipeline(cmds);
    const out = {};
    if (res && Array.isArray(res)) {
      userIds.forEach((id, i) => {
        const v = res[i] && res[i].result != null ? res[i].result : null;
        const num = v !== null && v !== undefined ? parseInt(String(v), 10) : 0;
        out[id] = Number.isNaN(num) ? 0 : num;
      });
    }
    return out;
  }

  return {
    getAvatars,
    getDtIds,
    getP21Ids,
    getPokerPlusVerifiedIds,
    getPokerProfileStatusMeta,
    getRespectScores,
    presetAvatarIdForAccountId,
    resolveChatAvatarValue,
    sanitizeAvatarAccountId,
  };
}

function pokerPlusNicknameFromProfile(profile) {
  const p = profile && typeof profile === "object" ? profile : {};
  return String(p.nickname || p.Nike || p.nick || p.name || p.displayName || p.display_name || "").trim();
}

module.exports = {
  createChatProfileLookupHelpers,
};
