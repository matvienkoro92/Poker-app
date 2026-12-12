'use strict';
const classifySeatingTable = require('./live-table-classification').createClassifier();
const {normalizeName} = require('./live-table-classification');
// Known ring-game names from the club feed. Unknown NLH/PLO names can be tournaments.
const ringNames = /^(?:classic(?: big)?|crazy pineapple|factory(?: double)?|(?:a )?bonus games?(?: \d+)?|bomb(?: 2 доски| ante straddle)?|double bomb straddl(?:e)?|double vpip 40|every bomb|the average limit|hi lo|видео стол(?: 35vpi)?|рыбак no gps|вход [\d ]+(?: double)?)$/u;
const KEY = 'poker_app:raffle_cash_table_seen:v2';
function cashTable(table) {
  return String(table.leagueId) === '184691' && classifySeatingTable(table).category === 'cash' &&
    !!table.deskId && /^\d+(?:[.,]\d+)?\s*\/\s*\d+(?:[.,]\d+)?$/.test(table.blindAnnotation) &&
    ringNames.test(normalizeName(table.deskName));
}
function seatLabel(table) {
  return table.deskName + ' · ' + table.blindAnnotation + ' · №' + table.deskId;
}
function hasPlayer(table, id) {
  return Object.values(table.pos || {}).some(value => String(value).trim() === String(id));
}
function observations(tables, now = Date.now()) {
  const entries = new Map();
  for (const table of tables || []) {
    if (!cashTable(table)) continue;
    const record = JSON.stringify({at:now, table:seatLabel(table)});
    for (const id of Object.values(table.pos || {})) {
      if (/^[1-9]\d*$/.test(String(id))) entries.set(String(id), record);
    }
  }
  return entries.size ? [['HSET', KEY, ...Array.from(entries).flat()]] : [];
}
function confirmed(winner, raw) {
  let record;
  try { record = JSON.parse(raw); } catch { return false; }
  return winner.winnerStatus === 'ok' && record?.table && record.at >= Date.parse(winner.winnerStatusAt) ? record.table : false;
}
function currentSeat(winner, tables) {
  const table = (tables || []).find(t => cashTable(t) && hasPlayer(t,winner.cashSeatingMonitor?.userId));
  return table ? seatLabel(table) : '';
}
module.exports = {KEY, observations, confirmed, currentSeat};

const PENDING_KEY = 'poker_app:raffle_cash_seating_pending:v1';
const WINDOW_MS = 10 * 60 * 1000;
function decision(winner, tables, now = Date.now()) {
  const monitor = winner.cashSeatingMonitor;
  if (!monitor || monitor.status === 'returned' || monitor.status === 'seated' || winner.winnerStatus !== 'ok') return 'done';
  if (monitor.status === 'returning' && monitor.reconcileAfter) {
    return now >= monitor.reconcileAfter ? 'reconcile' : 'wait';
  }
  if (winner.winnerCashTable || currentSeat(winner,tables)) return 'seated';
  if ((tables || []).some(t => String(t.leagueId) === '184691' && classifySeatingTable(t).category === 'cash' &&
    !cashTable(t) && (hasPlayer(t,monitor.userId) || Object.values(t.pos || {}).filter(Number).length < Number(t.playerCount)))) return 'wait';
  if (monitor.status === 'returning') return 'return';
  // Without complete seat data absence is unknown; never debit on an API outage.
  const cashTables = (Array.isArray(tables) ? tables : []).filter(table =>
    cashTable(table));
  if (!cashTables.length || cashTables.some(table => {
    const occupied = Object.values(table.pos || {}).filter(id => /^\d+$/.test(String(id)) && !/^0+$/.test(String(id)));
    return occupied.length < Number(table.playerCount);
  })) return 'wait';
  return now >= Date.parse(monitor.issuedAt) + WINDOW_MS ? 'return' : 'wait';
}
module.exports = {...module.exports, PENDING_KEY, WINDOW_MS, decision};

function needsFollowup(winner, now = Date.now()) {
  if (['pending','returning'].includes(winner.cashSeatingMonitor?.status)) return true;
  if (winner.cashSeatingMonitor || ['ok','fail'].includes(winner.winnerStatus) || winner.winnerReadyExpired || winner.winnerBurned) return false;
  if (['missed','burned'].includes(winner.winnerReadyState)) return false;
  return winner.winnerReadyState === 'ready' || !!winner.winnerReadyAt || Date.parse(winner.winnerReadyDeadlineAt || '') > now;
}
module.exports.needsFollowup = needsFollowup;
