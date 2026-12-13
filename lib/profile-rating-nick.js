'use strict';
const names = require('../rating-player-id-map.json');
const {nickKey} = require('./friend-news');
let published;

// Use the same ID directory as the tournament importer after a nickname change.
// Keep an existing tournament identity and never infer a link from Telegram.
module.exports = function profileRatingNick(id, current) {
  const key = String(id || '').trim();
  if (!/^\d+$/.test(key) || !names[key] || nickKey(current) === nickKey(names[key])) return current;
  if (!published) published = new Set(require('./player-hall-tournament-results.json').map(row => nickKey(row.nick)));
  return !published.has(nickKey(current)) && published.has(nickKey(names[key])) ? names[key] : current;
};
