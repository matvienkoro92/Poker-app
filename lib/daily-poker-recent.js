"use strict";

const key = "poker_app:daily_poker:recent_wins:v1";
const limit = 100;

function indexCommands(games) {
  const wins = games.filter(g => g.id && Number.isFinite(Date.parse(g.created_at)))
    .sort((a,b) => Date.parse(b.created_at) - Date.parse(a.created_at)).slice(0, limit);
  if (!wins.length) return [];
  return [
    ["ZADD", key, ...wins.flatMap(g => [String(Date.parse(g.created_at)), g.id])],
    ["ZREMRANGEBYRANK", key, "0", String(-limit - 1)]
  ];
}

async function latest({ pipeline, readGames, profilesFor, prizeFor, count }) {
  const [row] = await pipeline([["ZREVRANGE", key, "0", String(limit - 1)]],
    { context:"daily-poker.recent", throwOnError:true });
  if (!Array.isArray(row.result)) throw Error("Recent wins unavailable");
  const rows = await readGames(row.result, {context:"daily-poker.recent.games", throwOnError:true});
  const games = rows.map(r => JSON.parse(r.result || "null")).filter(Boolean);
  const profiles = await profilesFor(games.map(g => g.user_id));
  return games.filter(g => profiles[g.user_id] && !profiles[g.user_id].isAdmin)
    .slice(0,count).map(g => {
      const p = profiles[g.user_id];
      return {displayName:p.pokerPlusNickname || p.displayName || p.pokerPlusName || "Игрок",
        handName:g.hand_name, prize:prizeFor(g), wonAt:g.created_at};
    });
}

module.exports = {indexCommands, latest};

// One-time migration. Game IDs contain the millisecond timestamp; read newest
// batches only until the index is full, without decoding the entire archive.
async function bootstrap({pipeline, readGames, usersKey, listPrefix, hasPrize}) {
  const options = {context:"daily-poker.recent.bootstrap", throwOnError:true, allowLargeRedisRead:true};
  const ready = key + ":ready";
  const [marker] = await pipeline([["GET",ready]], options);
  if (marker.result) return;
  const [users] = await pipeline([["SMEMBERS",usersKey]],options);
  const commands = users.result.map(id=>["LRANGE",listPrefix+id,"0","499"]);
  const lists = commands.length ? await pipeline(commands,{...options,maxRedisReadCommands:commands.length+1}) : [];
  const ids = [...new Set(lists.flatMap(row=>row.result))].filter(id=>/^dpg_\d+_/.test(id)).sort().reverse();
  const wins = [];
  for(let i=0;i<ids.length && wins.length<limit;i+=250){
    const rows = await readGames(ids.slice(i,i+250),options);
    for(const row of rows){
      const game = JSON.parse(row.result || "null");
      if(game && hasPrize(game)) wins.push(game);
    }
  }
  const writes = indexCommands(wins);
  if(writes.length) await pipeline(writes,options);
  await pipeline([["SET",ready,"1"]],options);
}
module.exports.bootstrap = bootstrap;
