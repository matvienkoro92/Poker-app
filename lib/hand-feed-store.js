"use strict";
const { randomBytes } = require("node:crypto");
const { saveProfileComment } = require("./profile-comment-store");
const { hands, order, decisions, coach, grade, savedGrade } = require("../hand-feed-catalog");
const { BIND_HASH_KEY, BIND_AT_HASH_KEY, PROFILE_HASH_KEY } = require("./pokerplus");
const { ID_TO_USER_KEY } = require("./account-id");
const { pokerProfileStatusFromCachedProfile } = require("./chat-profile-status");
const { periodStorage, pinnedGrade } = require("./hand-feed-period");
const minPrizeLevel = 3;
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
  const points = grade(id, a);
  return {
    bit: a.bit,
    pick,
    size: a.size ?? null,
    ms: a.ms,
    grade: points,
    coach: points >= 65,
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
const dayMs = 86400000;
const minimumHands = 5;
const weeklyTickets = [1000, 500, 500, 500];
// Keep the launch standings through the second Sunday, including all of Jan 3 MSK.
const launchStart = Date.parse("2026-12-21T00:00:00+03:00");
const launchEnd = Date.parse("2027-01-04T00:00:00+03:00");
function decisionWeek(now) {
  if (now >= launchStart && now < launchEnd) return { start: launchStart, end: launchEnd };
  const local = new Date(now + 3 * 3600000);
  const monday = Math.floor(local.getTime() / dayMs) - (local.getUTCDay() + 6) % 7;
  const start = monday * dayMs - 3 * 3600000;
  return { start, end: start + 7 * dayMs };
}

// The first recorded grade is immutable. Fill in missing display information
// for very old records only. A replay uses the current coach separately.
function scoredRecord(id, record) {
  if (!catalog.has(id) || !Array.isArray(record.answers)) return record;
  return { ...record, answers: record.answers.map((a,phase) => {
    if (!Number.isInteger(a.bit) || savedGrade(a) != null) return a;
    const value = grade(id, {phase, bit:a.bit, size:a.size});
    return {...a, grade:value, coach:value >= 65};
  }) };
}
function scoreWeek(records, week) {
  let sum = 0, total = 0, reachedAt = 0;
  for (const [id, raw] of Object.entries(records)) {
    const record = JSON.parse(raw);
    const at = record.answers?.[3]?.at;
    if (record.answers?.length !== 4 || !(at >= week.start && at < week.end)) continue;
    const grades = record.answers.map(savedGrade);
    if (grades.includes(null)) continue;
    reachedAt = Math.max(reachedAt, at);
    total += 4;
    sum += grades.reduce((a,b) => a+b, 0);
  }
  return { hits:sum/100, total, reachedAt };
}

function createStore(redis, publicNames = async () => []) {
  const run = async (...commands) =>
    (await redis.pipeline(commands, { throwOnError: true })).map(
      (row) => row.result
    );
  const hash = (x) => redis.hashPairsToObject(x || []);
  const periods = periodStorage(run, prefix);
  // The aggression index already contains every account that finished a hand.
  // Read only on opening the leaderboard, and cache totals, never answer payloads.
  const cache = new Map();
  async function weeklyScores(week) {
    const [players] = await run(["ZRANGE", prefix + "aggression", 0, -1]);
    const rows = [];
    for (let from = 0; from < players.length; from += 25) {
      const ids = players.slice(from, from + 25);
      const records = await run(...ids.map(id => ["HGETALL", prefix + "user:" + id]));
      ids.forEach((id, i) => {
        if (/^guest_/.test(id)) return;
        const score = scoreWeek(hash(records[i]), week);
        if (score.total) rows.push({ id, ...score });
      });
    }
    return rows;
  }
  // Recheck bindings and levels even when first-answer totals are cached.
  async function prizeStandings(scores, uid, week) {
    const ids = [...new Set([uid, ...scores.map(r => r.id)].filter(Boolean))];
    const eligible = new Set();
    let access = "unlinked";
    for (let from = 0; from < ids.length; from += 100) {
      const batch = ids.slice(from, from + 100);
      const [bindings, profiles, owners, boundAt] = await run(
        ...[BIND_HASH_KEY, PROFILE_HASH_KEY, ID_TO_USER_KEY, BIND_AT_HASH_KEY]
          .map(key => ["HMGET", key, ...batch])
      );
      batch.forEach((id, i) => {
        const binding = String(bindings[i] || "").trim();
        if (!binding || Number(boundAt[i]) >= week.end) return;
        let profile;
        try { profile = JSON.parse(profiles[i]); } catch { profile = null; }
        if (!profile || profile.linked === false) {
          if (id === uid) access = "unverified";
          return;
        }
        const { level } = pokerProfileStatusFromCachedProfile(profile, {
          pokerPlusLinked: true, accountId: id, accountIds: [owners[i]],
        });
        if (id === uid) access = level >= minPrizeLevel ? "eligible" : "level";
        if (level >= minPrizeLevel) eligible.add(id);
      });
    }
    const legacy = week.start < launchStart;
    const minimum = legacy ? 1 : minimumHands;
    const completed = (scores.find(row => row.id === uid)?.total || 0) / 4;
    const rows = scores.filter(row => eligible.has(row.id) && row.total >= minimum * 4)
      .map(row => ({ ...row }));
    const maxTotal = rows.reduce((max, row) => Math.max(max, row.total), 0);
    for (const row of rows) {
      const volume = (legacy ? 67 : 30) * row.total / maxTotal;
      const accuracy = (legacy ? 33 : 70) * Math.round(row.hits*100) / (100*row.total);
      row.points = Math.round((volume + accuracy) * 100) / 100;
    }
    rows.sort((a, b) =>
      b.points - a.points ||
      Math.round(b.hits*100) * a.total - Math.round(a.hits*100) * b.total ||
      a.reachedAt - b.reachedAt ||
      a.id.localeCompare(b.id)
    );
    rows.forEach((row, i) => {
      row.rank = i + 1;
      row.ticket = weeklyTickets[i] || 0;
    });
    return { rows, maxTotal, access, minimum, completed, tickets:weeklyTickets };
  }
  async function closeWeek(week) {
    return periods.final(week, async () => {
      const scores = await weeklyScores(week);
      const {rows,maxTotal,minimum,tickets} = await prizeStandings(scores,null,week);
      return { rows, maxTotal, minimum, tickets,
        completedById:Object.fromEntries(scores.map(s=>[s.id,s.total/4])) };
    });
  }
  async function leaderboard(uid, offset = 0, previous = false) {
    if (!Number.isSafeInteger(offset) || offset < 0 || typeof previous !== "boolean") return null;
    const now = Date.now(), current = decisionWeek(now);
    const week = previous ? decisionWeek(current.start - 1) : current;
    let entry = cache.get(previous);
    if (!entry || entry.start !== week.start || entry.until <= now) {
      entry = { start: week.start, until: previous ? Infinity : now + 30000,
        rows: previous ? closeWeek(week) : weeklyScores(week) };
      cache.set(previous, entry);
      entry.rows.catch(() => { if (cache.get(previous) === entry) cache.delete(previous); });
    }
    const results = previous ? await entry.rows : await prizeStandings(await entry.rows, uid, week);
    const { rows, maxTotal, minimum, tickets } = results;
    const completed = previous ? results.completedById[uid] || 0 : results.completed;
    const page = rows.slice(offset, offset + 20);
    const names = page.length ? await publicNames(page.map(r => r.id)) : [];
    const mine = rows.find(row => row.id === uid);
    const access = previous ? (mine ? "eligible" : "closed") : results.access;
    const summary = ({ rank, hits, total, points, ticket }) => ({ rank, hits, total, points, ticket });
    return {
      week, maxTotal, access, minimum, completed, count: rows.length, final: previous, tickets,
      mine: mine ? {
        ...summary(mine),
        gap: mine.rank > tickets.length ? Math.round((rows[tickets.length - 1].points - mine.points) * 100) / 100 : 0,
      } : null,
      rows: page.map((row, i) => ({
        ...summary(row), self: row.id === uid, name: names[i] || "Игрок без ника",
      })),
      next: offset + page.length < rows.length ? offset + page.length : null,
    };
  }
  async function handle(uid, admin, body) {
    const { id, action } = body;
    const guest = !uid || /^guest_/.test(uid);
    if (guest && action !== "list") return null;
    if (action === "leaderboard") return leaderboard(uid, body.offset, body.previous);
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
            .map((k) => [k, scoredRecord(k, JSON.parse(saved[k]))])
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
    const thread = prefix + "comments:" + id;
    if (["comments", "comment", "delete-comment"].includes(action)) {
      const [mine] = await run(["HGET", user, id]);
      if (!JSON.parse(mine || "null")?.token) return null;
      const limit = 80;
      const read = async () => (await run(["LRANGE", thread, 0, limit - 1]))[0];
      let raw = await read();
      if (action === "comment") {
        const { requestId, replyTo } = body;
        const text = typeof body.text === "string"
          ? body.text.replace(/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/g, "").trim() : "";
        if (!text || text.length > 500 || typeof requestId !== "string" ||
            !/^[a-zA-Z0-9-]{12,64}$/.test(requestId)) return null;
        const row = { id: token(), memberId: uid, at: Date.now(), text };
        if (replyTo) {
          if (!raw.some(value => JSON.parse(value).id === replyTo)) return null;
          row.replyTo = { id: replyTo };
        }
        const saved = await saveProfileComment(thread, thread + ":" + uid + ":" + requestId,
          row, limit, redis.pipeline);
        if (saved == null || !Number.isFinite(saved)) throw Error("Comment write failed");
        if (saved < 0) return null;
        raw = await read();
      }
      if (action === "delete-comment") {
        const found = raw.find(value => {
          const row = JSON.parse(value);
          return row.id === body.commentId && (admin || row.memberId === uid);
        });
        if (!found) return null;
        await run(["LREM", thread, 1, found]);
        raw = await read();
      }
      const rows = raw.map(value => JSON.parse(value));
      const ids = [...new Set(rows.map(row => row.memberId))];
      const names = ids.length ? await publicNames(ids) : [];
      return { comments: rows.map(row => ({
        id: row.id, at: row.at, text: row.text, replyTo: row.replyTo?.id,
        name: names[ids.indexOf(row.memberId)] || "Игрок",
        self: row.memberId === uid, canDelete: Boolean(admin || row.memberId === uid),
      })) };
    }
    if (action === "answer") {
      const answer = validate(id, body);
      if (!answer) return null;
      const week = decisionWeek(answer.at);
      const pinned = await periods.pin(week,id);
      const points = pinnedGrade(pinned,body.phase,answer);
      if (!Number.isInteger(points) || points<0 || points>100) throw Error("Invalid period score");
      answer.grade = points;
      answer.coach = points >= 65;
      answer.period = week.start;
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
      if (body.phase === 3) cache.delete(false);
      return { record: scoredRecord(id, JSON.parse(raw)) };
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
    const [mine, counts, medians, prior, commentCount] = await run(
      ["HGET", user, id],
      ["HGETALL", paths],
      ["EVAL", MEDIANS, 1, paths],
      ["HGET", pending, id],
      ["LLEN", thread]
    );
    const code = body.invite || prior;
    const record = JSON.parse(mine || "null");
    const result = {
      commentCount: record?.token ? Number(commentCount) : 0,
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
  }
  // Called internally only. User-supplied request bodies cannot close a period.
  handle.rollover = async () => {
    const current = decisionWeek(Date.now());
    const previous = decisionWeek(current.start-1);
    await closeWeek(previous);
    await periods.start(current,[...catalog.keys()]);
    return previous.end;
  };
  return handle;
}
module.exports = { createStore, validate, catalog, coach };
