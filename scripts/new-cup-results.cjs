'use strict'
const fs = require('node:fs')
function newCupIds(before,after) {
  const wins = rows => new Set(rows.filter(row=>row.place===1 && row.reward>0 && row.nick && row.tournamentId).map(row=>row.tournamentId))
  const previous = wins(before)
  return [...wins(after)].filter(id=>!previous.has(id))
}
if (require.main===module) {
  const before=JSON.parse(fs.readFileSync(process.argv[2],'utf8'))
  const after=require('../lib/player-hall-tournament-results.json')
  console.log(JSON.stringify({commit:process.env.GITHUB_SHA,cupTournamentIds:newCupIds(before,after)}))
}
module.exports={newCupIds}
