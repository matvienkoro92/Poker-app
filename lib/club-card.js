"use strict";

const { pipeline } = require("./redis");
const { atomicWrite } = require("./redis-atomic");
const looks = "poker_app:club_card_looks:v1";
const issued = "poker_app:club_card_issued:v1";
const characters = ["pokermanki", "waaar", "cooler"];
const outfits = ["club-classic", "quiet-grinder", "old-school", "final-table", "evening-poker21"];

// One immutable number per account, even with concurrent opens on two devices.
// Previously issued cards receive a serial on their first read after this upgrade.
const serials = "poker_app:club_card_serials:v1";
const assignSerial = `-- club-card-serial-v1
local number = redis.call('HGET',KEYS[1],ARGV[1])
if number then return number end
local nextNumber = redis.call('HINCRBY',KEYS[1],'_counter',1)
redis.call('HSET',KEYS[1],ARGV[1],nextNumber)
return nextNumber`;

function validLook(look) {
  return !!look && (look.version === 2 || (characters.includes(look.character) && outfits.includes(look.outfit)));
}

async function card(accountId, look, nameCommands) {
  if (look) {
    if (!validLook(look) || !nameCommands.length) throw new Error("Invalid card");
    const value = JSON.stringify(look.version === 2 ? {version:2} : {character:look.character, outfit:look.outfit});
    await atomicWrite([
      ...nameCommands, [look.version === 2 ? "HSETNX" : "HSET", looks, accountId, value],
      ["HSETNX", issued, accountId, String(Date.now())]
    ], {context:"club-card.issue"});
  }
  const rows = await pipeline([["HGET",looks,accountId],["HGET",issued,accountId],
    ["HGET","poker_app:telegram_login_at",accountId],["HGET","poker_app:email_linked_at",accountId]],
    {throwOnError:true,context:"club-card.read"});
  if (!rows[0].result) return null;
  const saved = JSON.parse(rows[0].result);
  if (!validLook(saved)) throw new Error("Invalid stored card");
  const joined = Math.min(...rows.slice(1).map(row=>Number(row.result)).filter(n=>n>0));
  const [numbers, profile] = await Promise.all([
    pipeline([["EVAL",assignSerial,"1",serials,accountId]], {throwOnError:true,context:"club-card.serial"}),
    require("./club-social").memberProfile(accountId)
  ]);
  const serial = Number(numbers[0].result);
  if (!Number.isSafeInteger(serial) || serial < 1) throw new Error("Invalid club card number");
  return {number:String(serial).padStart(6,"0"),joined,name:profile.name,level:profile.level,...saved};
}
module.exports = { card, validLook };
