'use strict';

const {BIND_HASH_KEY, BIND_REVERSE_HASH_KEY, FIRST_BIND_PAIR_KEY} = require('./pokerplus');

// Never mutate the stored activity state when filtering playable attempts.
function playable(state, access) {
  return access.allowed ? state : {...state, welcomeSpins:0};
}

async function check(accountId, pokerId, state, pipeline) {
  const id = String(pokerId || '').trim().toLowerCase();
  const denied = {allowed:false, guards:[]};
  if (!state.welcomeSpins || !id || !accountId) return denied;
  const fields = [
    [FIRST_BIND_PAIR_KEY, 'poker21:'+id, accountId],
    [FIRST_BIND_PAIR_KEY, 'account:'+accountId, id],
    [BIND_REVERSE_HASH_KEY, id, accountId],
    [BIND_HASH_KEY, accountId, id],
  ];
  try {
    const rows = await pipeline(fields.map(([key,field])=>['HGET',key,field]),
      {throwOnError:true,context:'daily-poker.welcome-owner'});
    if (rows?.length !== fields.length || rows.some(row=>!row || row.error || row.result === undefined)) {
      return {...denied, unavailable:true};
    }
    const guards = [];
    for (const [i,[key,field,expected]] of fields.entries()) {
      const value = String(rows[i].result ?? '');
      if ((key === BIND_HASH_KEY ? value.trim().toLowerCase() : value) !== expected) return denied;
      // Compare the exact stored value again in the same transaction as the prize.
      guards.push({key,field,value});
    }
    return {allowed:true,guards};
  } catch {
    return {...denied, unavailable:true};
  }
}

module.exports = {check,playable};
