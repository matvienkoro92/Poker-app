"use strict";

const redis = require("./redis");
const {
  REFERRAL_REFERRER_HASH,
  REFERRAL_AT_HASH,
  normalizeReferralAccountId: dt,
} = require("./referrals");
const {
  BIND_HASH_KEY,
  BIND_AT_HASH_KEY,
  BIND_REVERSE_HASH_KEY,
  FIRST_BIND_PAIR_KEY,
  FIRST_BIND_AT_HASH_KEY,
} = require("./pokerplus");

const DAY = 86400000;
const MSK = 3 * 3600000;
const levels = [
  [1, "Новичок"],
  [3, "Агент"],
  [5, "Амбассадор"],
  [11, "Партнёр"],
  [21, "Директор"],
  [50, "Легенда клуба"],
];
const rewards = [
  [1, "Золотая карта"],
  [3, "Золотые авиаторы"],
  [5, "Именная цепь"],
  [10, "Костюм амбассадора"],
  [15, "Золотые часы"],
  [25, "Porsche 911"],
  [50, "Rolls-Royce"],
  [100, "Вилла «Два туза»"],
];
const STYLE = "poker_app:referrals:style:v1";
const RECORD = "poker_app:referrals:record:v1";
const options = { throwOnError: true, context: "referrals.team" };
const unique = (values) => [...new Set(values.filter(Boolean))];
const time = (x) => Number(x) || Date.parse(x || "") || 0;

function starts(now) {
  const d = new Date(now + MSK);
  const y = d.getUTCFullYear(),
    m = d.getUTCMonth();
  return {
    week: Date.UTC(y, m, d.getUTCDate() - ((d.getUTCDay() + 6) % 7)) - MSK,
    month: Date.UTC(y, m, 1) - MSK,
    season: Date.UTC(y, m - ((m + 1) % 3), 1) - MSK,
    all: 0,
  };
}

async function fields(db, ids, keys) {
  const result = Object.fromEntries(
    Object.keys(keys).map((k) => [k, Object.create(null)])
  );
  for (let pos = 0; pos < ids.length; pos += 300) {
    const part = ids.slice(pos, pos + 300);
    const commands = Object.entries(keys).map(([field, key]) => [
      field === "blocked" ? "SMISMEMBER" : "HMGET",
      key,
      ...part.map((id) =>
        field === "pair"
          ? "account:" + id
          : field === "owner"
          ? "poker21:" + id
          : id
      ),
    ]);
    const rows = await db.pipeline(commands, options);
    Object.keys(keys).forEach((key, i) => {
      const values = rows?.[i]?.result;
      if (!Array.isArray(values) || values.length !== part.length)
        throw Error("Incomplete team records");
      part.forEach((id, j) => (result[key][id] = values[j]));
    });
  }
  return result;
}

async function snapshot(db, me) {
  const parents = await db.hscanall(REFERRAL_REFERRER_HASH, options);
  if (!parents) throw Error("Invitations unavailable");
  const children = Object.keys(parents).filter(
    (id) => dt(id) && dt(parents[id])
  );
  const ids = unique([me, ...children, ...children.map((id) => parents[id])]);
  const data = await fields(db, ids, {
    user: "poker_app:id_to_user",
    redirect: "poker_app:account_redirects",
    at: REFERRAL_AT_HASH,
    game: BIND_HASH_KEY,
    bound: BIND_AT_HASH_KEY,
    pair: FIRST_BIND_PAIR_KEY,
    seen: "poker_app:referrals:last_active",
    style: STYLE,
    record: RECORD,
  });
  const users = unique([...ids, ...Object.values(data.user)]);
  const gameIds = unique(
    ids.map(
      (id) =>
        (data.game[id] = String(data.game[id] || "")
          .trim()
          .toLowerCase())
    )
  );
  const [accounts, games] = await Promise.all([
    fields(db, users, {
      telegram: "poker_app:telegram_login_at",
      email: "poker_app:email_linked_at",
      chat: "poker_app:chat_last_seen",
      daily: "poker_app:daily_poker_last_game_at",
      name: "poker_app:visitor_chat_display_names",
      blocked: "poker_app:app_blocked_users",
    }),
    fields(db, gameIds, {
      first: FIRST_BIND_AT_HASH_KEY,
      owner: FIRST_BIND_PAIR_KEY,
      reverse: BIND_REVERSE_HASH_KEY,
    }),
  ]);
  return { parents, children, ...data, ...accounts, ...games };
}

function classify(s, now) {
  const tally = (values) => {
    const counts = new Map();
    for (const v of values) if (v) counts.set(v, (counts.get(v) || 0) + 1);
    return counts;
  };
  const users = tally(s.children.map((id) => s.user[id]));
  const games = tally(s.children.map((id) => s.game[id]));
  const invalid = (id) =>
    !s.user[id] ||
    s.redirect[id] ||
    Number(s.blocked[id]) ||
    Number(s.blocked[s.user[id]]);
  return s.children.map((id) => {
    const parent = s.parents[id],
      user = s.user[id],
      game = s.game[id],
      at = time(s.at[id]),
      bound = time(s.bound[id]);
    const registration = [
      s.telegram[id],
      s.email[id],
      s.telegram[user],
      s.email[user],
    ]
      .map(time)
      .filter(Boolean);
    const recent = Math.max(
      bound,
      ...[s.seen[id], s.chat[user], s.chat[id], s.daily[id], s.daily[user]]
        .map(time)
        .filter((t) => t <= now)
    );
    let reason = "";
    if (invalid(id) || invalid(parent))
      reason = "Профиль недоступен или объединён";
    else if (
      id === parent ||
      user === s.user[parent] ||
      s.parents[parent] === id ||
      (game && game === s.game[parent])
    )
      reason = "Совпадение с пригласившим";
    else if (!at || at > now || registration.some((t) => t < at - 60000))
      reason = "Дата регистрации";
    else if (users.get(user) > 1 || games.get(game) > 1)
      reason = "Повторная привязка";
    else if (game) {
      const first = time(s.first[game]);
      if (!bound || bound < at || bound > now || (first > 1 && first < at))
        reason = "Дата привязки Poker21";
      else if (
        (s.pair[id] && s.pair[id] !== game) ||
        (s.owner[game] && s.owner[game] !== id) ||
        (s.reverse[game] && s.reverse[game] !== id)
      )
        reason = "Смена владельца Poker21";
    }
    const state = reason
      ? "review"
      : !game
      ? "registered"
      : recent >= now - 30 * DAY
      ? "active"
      : "inactive";
    return { id, parent, at, state, reason };
  });
}

// A saved design is local to the team card. Never modify garage ownership or the player's loadout.
const SAVE_STYLE = `
local old=tonumber(redis.call('HGET',KEYS[1],ARGV[1]) or '0')
local peak=math.max(old,tonumber(ARGV[2]))
redis.call('HSET',KEYS[1],ARGV[1],tostring(peak))
redis.call('HSET',KEYS[2],ARGV[1],ARGV[3])
return peak`;

async function team(
  me,
  { admin = false, select, now = Date.now(), db = redis } = {}
) {
  const s = await snapshot(db, me);
  const rows = classify(s, now);
  const active = rows.filter((r) => r.state === "active");
  const counts = new Map();
  for (const row of active)
    counts.set(row.parent, (counts.get(row.parent) || 0) + 1);
  const mine = rows.filter((r) => r.parent === me).sort((a, b) => b.at - a.at);
  const eligible = new Set(
    rows
      .filter((r) => r.state === "active" || r.state === "inactive")
      .map((r) => r.id)
  );
  const welcome = rows.find((r) => r.id === me && !r.reason);
  const peak = (id) => Math.max(Number(s.record[id]) || 0, counts.get(id) || 0);
  const canSelect = (id, n) =>
    n === 0 ||
    (n === -1 && eligible.has(id)) ||
    rewards.some(([limit]) => limit === n && peak(id) >= limit);
  if (select !== undefined) {
    if (!Number.isInteger(select) || !canSelect(me, select))
      return { ok: false, error: "Этот образ пока закрыт" };
    const result = await db.pipeline(
      [
        [
          "EVAL",
          SAVE_STYLE,
          "2",
          RECORD,
          STYLE,
          me,
          String(peak(me)),
          String(select),
        ],
      ],
      options
    );
    if (
      !Number.isInteger(Number(result?.[0]?.result)) ||
      result?.[0]?.result == null
    )
      throw Error("Cannot save style");
    s.record[me] = result[0].result;
    s.style[me] = select;
  }
  const person = (id) => {
    const n = Number(s.style[id]) || 0;
    return {
      id,
      name: String(s.name[id] || s.name[s.user[id]] || id)
        .trim()
        .slice(0, 40),
      style: canSelect(id, n) ? n : 0,
    };
  };
  const ranking = {};
  for (const [key, start] of Object.entries(starts(now))) {
    const scores = new Map();
    for (const r of active)
      if (r.at >= start) scores.set(r.parent, (scores.get(r.parent) || 0) + 1);
    const list = [...scores].sort(
      ([a, x], [b, y]) => y - x || a.localeCompare(b)
    );
    ranking[key] = list.flatMap(([id, score], i) =>
      i < 50 || id === me ? [{ ...person(id), score, place: i + 1 }] : []
    );
  }
  const result = {
    ok: true,
    me: person(me),
    active: counts.get(me) || 0,
    peak: peak(me),
    levels,
    rewards,
    ranking,
    invited: mine.map((r) => ({ ...person(r.id), at: r.at, state: r.state })),
    welcome: welcome?.state || null,
  };
  if (admin)
    result.audit = {
      total: rows.length,
      active: active.length,
      teams: new Set(rows.map((r) => r.parent)).size,
      flagged: rows
        .filter((r) => r.reason)
        .map(({ id, parent, reason }) => ({ id, parent, reason })),
    };
  return result;
}
module.exports = { team, starts, SAVE_STYLE };
