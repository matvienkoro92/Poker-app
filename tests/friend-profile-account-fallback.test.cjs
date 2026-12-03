const test = require("node:test");
const assert = require("node:assert/strict");
const { createChatProfileLookupHelpers } = require("../lib/chat-profile-lookups");

test("friend profiles match individual lookups for linked and legacy accounts", async () => {
  const rows = new Map([
    ["dt:tg_456", "ID100001"],
    ["bind:ID100001", "42"],
    ["profile:ID100001", JSON.stringify({ nickname: "Linked" })],
    ["bind:tg_123", "21"],
    ["profile:tg_123", JSON.stringify({ nickname: "Legacy" })],
  ]);
  const commands = [];
  const { getPokerProfileStatusMeta } = createChatProfileLookupHelpers({
    DT_IDS_KEY: "dt",
    POKERPLUS_BIND_HASH_KEY: "bind",
    PROFILE_HASH_KEY: "profile",
    normalizePeerChatUserId: id => String(id).trim(),
    pokerProfileFeeFromCachedProfile: () => null,
    pokerProfileStatusFromCachedProfile: () => ({ level: 1 }),
    redisPipeline: async batch => batch.map(command => {
      commands.push(command);
      return { result: command[0] === "HMGET"
        ? command.slice(2).map(key => rows.get(command[1] + ":" + key) ?? null)
        : rows.get(command[1] + ":" + command[2]) ?? null };
    }),
  });
  const ids = ["tg_123", "tg_456"];
  const expected = await getPokerProfileStatusMeta(ids);
  assert.equal(expected.tg_123.pokerPlusNickname, "Legacy");
  assert.equal(expected.tg_456.pokerPlusNickname, "Linked");
  commands.length = 0;
  assert.deepEqual(await getPokerProfileStatusMeta(ids, { tg_123: "tg_123", tg_456: "ID100001" }), expected);
  assert.deepEqual(commands.map(command => command.slice(0, 2)), [["HMGET","bind"],["HMGET","profile"]]);
});

test("avatar lookup keeps canonical priority and reads old keys in the same MGET", async () => {
  const commands = [];
  const values = new Map([
    ["avatar:ID1", "preset:cat"], ["avatar:tg_1", "preset:owl"],
    ["avatar:tg_2", "data:image/png;base64,legacy"],
  ]);
  const { getAvatars } = createChatProfileLookupHelpers({
    AVATAR_PREFIX:"avatar:", PRESET_AVATAR_IDS:["cat"],
    PRESET_AVATAR_SRC_BY_ID:{cat:"cat.jpg",owl:"owl.jpg"},
    redisPipeline:async batch => batch.map(cmd => {
      commands.push(cmd);
      return { result:cmd[0] === "MGET" ? cmd.slice(1).map(key => values.get(key) ?? null) : "OK" };
    }),
  });
  const result = await getAvatars(["ID1","tg_1","tg_2","tg_3"], {tg_1:"ID1",tg_2:"ID2",tg_3:"ID3"});
  assert.deepEqual(result, {ID1:"cat.jpg",tg_1:"cat.jpg",tg_2:"data:image/png;base64,legacy",tg_3:"cat.jpg"});
  assert.deepEqual(commands, [
    ["MGET","avatar:ID1","avatar:tg_1","avatar:ID2","avatar:tg_2","avatar:ID3","avatar:tg_3"],
    ["SET","avatar:ID3","preset:cat"],
  ]);
});
