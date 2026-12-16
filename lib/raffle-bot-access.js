"use strict";

const {pipeline} = require("./redis");
const key = "poker_app:raffle_bot_access:v1";

// Only called after verification of the Telegram webhook secret. A late
// permission update must not undo a more recent block.
const save = `
local old = redis.call('HGET', KEYS[1], ARGV[1])
if old and old >= ARGV[2] then return 0 end
redis.call('HSET', KEYS[1], ARGV[1], ARGV[2])
return 1`;

async function recordAccess(update, run = pipeline) {
  const change = update.my_chat_member;
  const msg = update.message;
  const event = change || msg;
  const id = event?.chat?.id;
  if (event?.chat?.type !== "private" || !Number.isSafeInteger(id) || id <= 0 ||
      !Number.isSafeInteger(event.date) || !Number.isSafeInteger(update.update_id)) return;
  let state;
  if (change) {
    const status = change.new_chat_member?.status;
    if (status === "member") state = "allowed";
    else if (status === "kicked" || status === "left") state = "blocked";
  } else if (msg.from?.id === id && !msg.from.is_bot &&
      (msg.write_access_allowed || /^\/?start(?:@\w+)?(?:\s|$)/i.test(msg.text || ""))) {
    state = "allowed";
  }
  if (!state) return;
  const value = [event.date, String(update.update_id).padStart(12,"0"), state].join(":");
  await run([["EVAL", save, "1", key, String(id), value]], {throwOnError:true});
}

// signed is derived only from validated initData, never request body flags.
async function botAccess(id, signed, run = pipeline) {
  const [row] = await run([["HGET", key, String(id)]], {throwOnError:true});
  if (!row || row.error) throw Error("bot_access_unavailable");
  const [at,,state] = String(row.result || "").split(":");
  if (state === "blocked" && !(signed?.allowed && signed.at > Number(at))) return false;
  if (state === "allowed" || signed?.allowed) return true;
  // A Mini App with no permission needs a private start or a new grant.
  // Older PWA sessions lack Telegram's signed permission flag.
  return signed ? false : undefined;
}
module.exports = {recordAccess,botAccess};
