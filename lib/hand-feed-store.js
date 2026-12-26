"use strict";
const { randomBytes } = require("node:crypto");
const { hands, order, decisions, coach } = require("../hand-feed-catalog");
const prefix = "poker_app:hands:v1:";
const pub = prefix + "publication";
const key = (h) => h.profile.toLowerCase();
const catalog = new Map(order.map((i) => [key(hands[i]), decisions(hands[i])]));
const published = (id, list) =>
  list[id] !== undefined ? Number(list[id]) > 0 : Object.hasOwn(coach, id);
const token = () => randomBytes(16).toString("hex");
function validate(id, a) {
  const d = catalog.get(id)?.[a?.phase];
  if (
    !d ||
    !Number.isInteger(a.phase) ||
    !Number.isInteger(a.bit) ||
    !d.options[a.bit] ||
    !Number.isSafeInteger(a.ms) ||
    a.ms < 0 ||
    a.ms > 86400000
  )
    return null;
  const pick = d.options[a.bit];
  if (["Ставка", "Рейз"].includes(pick)) {
    if (!Number.isSafeInteger(a.size) || a.size < d.min || a.size > d.max)
      return null;
  } else if (a.size != null) return null;
  return {
    bit: a.bit,
    pick,
    size: a.size ?? null,
    ms: a.ms,
    coach: coach[id]?.[a.phase]?.includes(String(a.bit)) ?? null,
    at: Date.now(),
  };
}
// Every accepted street is immutable. Derive a complete path only once, on the river.
const SAVE = `
local id,uid,phase=ARGV[1],ARGV[2],tonumber(ARGV[3])
local old=redis.call('HGET',KEYS[1],id)
local record=old and cjson.decode(old) or {answers={}}
if #record.answers~=phase then return old or '' end
if redis.call('HGET',KEYS[2],id)=='0' then return '' end
local answer=cjson.decode(ARGV[4])
table.insert(record.answers,answer)
redis.call('HINCRBY',KEYS[3],id..':'..phase..':'..answer.bit,1)
if phase==3 then
 record.token=ARGV[5]
 redis.call('HSET',KEYS[4],record.token,uid)
 local path=''
 local aggressive=0
 for i,a in ipairs(record.answers) do
  path=path..a.bit
  redis.call('RPUSH',KEYS[6]..':voters:'..path,uid)
  if a.size~=cjson.null then
   aggressive=aggressive+1
   redis.call('ZADD',KEYS[6]..':'..path,a.size,uid)
  end
 end
 redis.call('HINCRBY',KEYS[6],path,1)
 local n=redis.call('HINCRBY',KEYS[5],'moves',4)
 local raised=redis.call('HINCRBY',KEYS[5],'aggressive',aggressive)
 redis.call('ZADD',KEYS[7],raised/n,uid)
end
local json=cjson.encode(record)
redis.call('HSET',KEYS[1],id,json)
return json`;
const MEDIANS = `
local result={}
for _,path in ipairs(redis.call('HKEYS',KEYS[1])) do
 for i=1,#path do
  local p=string.sub(path,1,i)
  if result[p]==nil then
   local k=KEYS[1]..':'..p
   local n=redis.call('ZCARD',k)
   if n>0 then
    local vals=redis.call('ZRANGE',k,math.floor((n-1)/2),math.floor(n/2),'WITHSCORES')
    result[p]=(tonumber(vals[2])+tonumber(vals[#vals]))/2
   else result[p]=false end
  end
 end
end
return cjson.encode(result)`;
function createStore(redis, publicNames = async () => []) {
  const run = async (...commands) =>
    (await redis.pipeline(commands, { throwOnError: true })).map(
      (row) => row.result
    );
  const hash = (x) => redis.hashPairsToObject(x || []);
  return async function handle(uid, admin, body) {
    const { id, action } = body;
    const guest = !uid || /^guest_/.test(uid);
    if (guest && action !== "list") return null;
    if (action !== "list" && (typeof id !== "string" || !catalog.has(id)))
      return null;
    const user = prefix + "user:" + uid,
      publications = hash((await run(["HGETALL", pub]))[0]);
    const visible = [...catalog.keys()]
      .filter((k) => published(k, publications));
    if (guest) return { guest: true, visible };
    const votes = prefix + "votes",
      pop = prefix + "aggression",
      paths = prefix + "paths:" + id,
      refs = prefix + "invites:" + id,
      peers = prefix + "peers:" + id + ":";
    if (action === "list") {
      const [records, totals, score, n, compared] = await run(
        ["HGETALL", user],
        ["HGETALL", votes],
        ["ZSCORE", pop, uid],
        ["ZCARD", pop],
        ["HKEYS", prefix + "compared:" + uid]
      );
      const saved = hash(records);
      const lower =
        score != null && n > 1
          ? (await run(["ZCOUNT", pop, "-inf", "(" + score]))[0]
          : null;
      return {
        visible,
        admin,
        records: Object.fromEntries(
          (admin ? [...catalog.keys()] : visible)
            .filter((k) => saved[k])
            .map((k) => [k, JSON.parse(saved[k])])
        ),
        votes: hash(totals),
        compared,
        percentile: lower == null ? null : Math.round((100 * lower) / (n - 1)),
      };
    }
    if (!catalog.has(id)) return null;
    if (action === "publish" && admin && typeof body.enabled === "boolean") {
      await run(["HSET", pub, id, body.enabled ? String(Date.now()) : "0"]);
      return {};
    }
    if (!visible.includes(id)) return null;
    if (action === "answer") {
      const answer = validate(id, body);
      if (!answer) return null;
      const [raw] = await run([
        "EVAL",
        SAVE,
        7,
        user,
        pub,
        votes,
        refs,
        prefix + "rates:" + uid,
        paths,
        pop,
        id,
        uid,
        body.phase,
        JSON.stringify(answer),
        token(),
      ]);
      if (!raw) return null;
      return { record: JSON.parse(raw) };
    }
    if (action === "voters") {
      const { path, offset = 0 } = body;
      if (typeof path !== "string" || !/^[0-2]{1,4}$/.test(path) ||
          [...path].some((bit, i) => !catalog.get(id)[i].options[+bit]) ||
          !Number.isSafeInteger(offset) || offset < 0 || offset > 1e9) return null;
      const [mine] = await run(["HGET", user, id]);
      if (!JSON.parse(mine || "null")?.token) return null;
      const limit = 20;
      const [rows] = await run(["LRANGE", paths + ":voters:" + path, offset, offset + limit]);
      const ids = rows.slice(0, limit);
      const names = ids.length ? await publicNames(ids) : [];
      return {
        voters: ids.map((account, i) => ({
          self: account === uid,
          name: names[i] || "",
        })),
        next: rows.length > limit ? offset + limit : null,
      };
    }
    if (action !== "stats") return null;
    const pending = prefix + "pending:" + uid;
    const [mine, counts, medians, prior] = await run(
      ["HGET", user, id],
      ["HGETALL", paths],
      ["EVAL", MEDIANS, 1, paths],
      ["HGET", pending, id]
    );
    const code = body.invite || prior;
    const record = JSON.parse(mine || "null");
    const result = {
      counts: hash(counts),
      medians: JSON.parse(medians),
      peers: [],
    };
    if (!record?.token) {
      if (
        typeof body.invite === "string" &&
        /^[a-f0-9]{32}$/.test(body.invite)
      ) {
        const [owner] = await run(["HGET", refs, body.invite]);
        if (owner && owner !== uid)
          await run(["HSET", pending, id, body.invite]);
      }
      return result;
    }
    const compact = (r) =>
      JSON.stringify(r.answers.map(({ bit, size }) => [bit, size]));
    if (typeof code === "string" && /^[a-f0-9]{32}$/.test(code)) {
      const [other] = await run(["HGET", refs, code]);
      if (other && other !== uid) {
        const [raw] = await run(["HGET", prefix + "user:" + other, id]);
        const friend = JSON.parse(raw || "null");
        if (friend?.token === code) {
          await run(
            ["HDEL", pending, id],
            ["HSET", peers + uid, other, compact(friend)],
            ["HSET", peers + other, uid, compact(record)],
            ["HSET", prefix + "compared:" + uid, id, "1"],
            ["HSET", prefix + "compared:" + other, id, "1"]
          );
        }
      }
    }
    const [rows] = await run(["HVALS", peers + uid]);
    result.peers = (rows || []).map((x) => JSON.parse(x));
    return result;
  };
}
module.exports = { createStore, validate, catalog, coach };
