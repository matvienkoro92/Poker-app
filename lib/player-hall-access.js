'use strict';

// This pilot access grants no administrator permissions.
function hasPlayerHallPilotAccess(identity) {
  if (!identity || identity.vkId != null) return false;
  const username = String(identity.telegramUsername || identity.pwaUsername || '')
    .replace(/^@+/, '').trim().toLowerCase();
  return ['polyapineapple', 'qweenpoker'].includes(username);
}

function hasCupBonusAccess(identity, member) {
  if (!require('./api-auth').isAdminIdentity(identity, member)) return false;
  return member === 'tg_5053253480' || // Roman1787443
    member === 'tg_' + require('./chat-core').TELEGRAM_ROMAN_NUMERIC ||
    String(identity.email || '').trim().toLowerCase() === 'matvienkoro92@gmail.com';
}

module.exports = { hasPlayerHallPilotAccess, hasCupBonusAccess };
