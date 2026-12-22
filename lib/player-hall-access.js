'use strict';

// This pilot access grants no administrator permissions.
function hasPlayerHallPilotAccess(identity) {
  if (!identity || identity.vkId != null) return false;
  const username = String(identity.telegramUsername || identity.pwaUsername || '')
    .replace(/^@+/, '').trim().toLowerCase();
  return ['polyapineapple', 'qweenpoker'].includes(username);
}

function hasCupBonusAccess(identity, member) {
  // The social endpoint has already authenticated and resolved the account.
  return !!identity && !!member && !String(member).startsWith('guest_');
}

module.exports = { hasPlayerHallPilotAccess, hasCupBonusAccess };
