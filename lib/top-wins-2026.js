'use strict';

// A place is one tournament result. A player can hold multiple places.
module.exports = function topWins2026(rows) {
  return rows.filter(row => Number(row.reward) > 0 && (row.date
    ? /^2026-\d{2}-\d{2}(?:T|$)/.test(row.date)
    : /^\d{2}\.\d{2}\.2026$/.test(row.dateLabel)))
    .sort((a, b) => b.reward - a.reward || String(a.date || a.dateLabel).localeCompare(String(b.date || b.dateLabel)))
    .slice(0, 15);
};
