'use strict';

const {createHash} = require('node:crypto');
const ledgerKey = 'poker21:admin-deposits:v1';
const versionKey = ledgerKey + ':version';

// Include this write only after the caller's compare-and-set has succeeded.
const writeLedger = "redis.call('MSET',KEYS[1],ARGV[2],KEYS[1]..':version',redis.sha1hex(ARGV[2]))";
const compareAndSave = `if (redis.call('GET',KEYS[1]) or '')~=ARGV[1] then return 0 end; ${writeLedger}; return 1`;

// Initialize older ledgers on first use. Both values belong to the same snapshot.
const poll = `
local version = redis.call('GET', KEYS[2])
if version and version == ARGV[1] then return {version} end
local raw = redis.call('GET', KEYS[1]) or ''
if not version then
  version = redis.sha1hex(raw)
  redis.call('SET', KEYS[2], version)
  if version == ARGV[1] then return {version} end
end
return {version, raw}`;

function versionOf(raw) {
  return createHash('sha1').update(raw).digest('hex');
}
module.exports = {ledgerKey, versionKey, writeLedger, compareAndSave, poll, versionOf};
