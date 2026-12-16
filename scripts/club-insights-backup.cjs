'use strict';
// Local rehearsal only. Restore into an unused generation. Activation is separate.
const fs = require('node:fs');
const crypto = require('node:crypto');
const { namespace } = require('../lib/club-insights');
const { isDeepStrictEqual } = require('node:util');
const redis = require('../lib/redis');
function seal(data, key) {
  if (!/^[a-f0-9]{64}$/i.test(key)) throw Error('expected 32-byte hex key');
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', Buffer.from(key, 'hex'), iv);
  const body = Buffer.concat([cipher.update(JSON.stringify(data)), cipher.final()]);
  return Buffer.concat([iv, cipher.getAuthTag(), body]);
}
function open(bytes, key) {
  const cipher = crypto.createDecipheriv('aes-256-gcm', Buffer.from(key, 'hex'), bytes.subarray(0, 12));
  cipher.setAuthTag(bytes.subarray(12, 28));
  return JSON.parse(Buffer.concat([cipher.update(bytes.subarray(28)), cipher.final()]).toString());
}
async function command(db, ...args) {
  const rows = await db.pipeline([args], { throwOnError: true });
  if (!rows?.[0] || rows[0].error) throw Error('backup_command_failed');
  return rows[0].result;
}
function names(days) {
  if (!days || Object.keys(days).some((d) => !/^\d{4}-\d{2}-\d{2}$/.test(d))) throw Error('invalid_manifest');
  return [
    'days',
    'once',
    'registry',
    ...Object.keys(days)
      .sort()
      .map((d) => 'day:' + d),
  ];
}
async function snapshot(db, generation) {
  const p = namespace(generation);
  const read = async (name) => {
    const h = await db.hscanall(p + name, { count: 1000, throwOnError: true });
    if (!h || Object.keys(h).length !== Number(await command(db, 'HLEN', p + name)))
      throw Error('incomplete_snapshot');
    return h;
  };
  const hashes = { days: await read('days') };
  for (const k of names(hashes.days).slice(1)) hashes[k] = await read(k);
  return { version: 1, generation, hashes };
}
async function backup(db, generation, key) {
  const p = namespace(generation),
    lock = crypto.randomUUID();
  if ((await command(db, 'SET', p + 'frozen', lock, 'NX', 'EX', 300)) !== 'OK') throw Error('locked');
  try {
    const bytes = seal(await snapshot(db, generation), key);
    if ((await command(db, 'GET', p + 'frozen')) !== lock) throw Error('snapshot_expired');
    return bytes;
  } finally {
    await release(db, p, lock);
  }
}
async function release(db, p, lock) {
  await command(
    db,
    'EVAL',
    "if redis.call('GET',KEYS[1])==ARGV[1] then return redis.call('DEL',KEYS[1]) end return 0",
    '1',
    p + 'frozen',
    lock
  );
}
async function restore(db, generation, key, bytes) {
  const p = namespace(generation),
    lock = crypto.randomUUID();
  const data = open(bytes, key);
  if (data.version !== 1 || data.generation === generation || p === namespace()) throw Error('unsafe_target');
  const expected = names(data.hashes.days);
  if (!isDeepStrictEqual(Object.keys(data.hashes).sort(), expected.slice().sort()))
    throw Error('invalid_snapshot');
  if ((await command(db, 'SET', p + 'frozen', lock, 'NX')) !== 'OK') throw Error('locked');
  if (await command(db, 'EXISTS', ...expected.map((k) => p + k))) {
    await release(db, p, lock);
    throw Error('occupied_target');
  }
  // A failed partial restore remains isolated and frozen. Never delete a generation.
  for (const name of expected) {
    const entries = Object.entries(data.hashes[name]);
    for (let i = 0; i < entries.length; i += 100)
      await command(db, 'HSET', p + name, ...entries.slice(i, i + 100).flat());
  }
  for (const name of expected.filter((k) => k.startsWith('day:'))) {
    const expiry = Math.floor(Date.parse(name.slice(4) + 'T03:00:00Z') / 1000) + 91 * 86400;
    if (expiry <= Date.now() / 1000 && Object.keys(data.hashes[name]).length) throw Error('expired_day');
    if (Object.keys(data.hashes[name]).length) await command(db, 'EXPIREAT', p + name, expiry);
  }
  if (!isDeepStrictEqual((await snapshot(db, generation)).hashes, data.hashes))
    throw Error('restore_verification_failed');
  await release(db, p, lock);
}
module.exports = { backup, restore, open, seal, snapshot };
if (require.main === module)
  (async () => {
    const [action, generation, file] = process.argv.slice(2);
    const key = process.env.CLUB_INSIGHTS_BACKUP_KEY;
    const url = new URL(redis.getConfig().url);
    if (
      !['127.0.0.1', 'localhost', '[::1]'].includes(url.hostname) ||
      process.env.VERCEL ||
      !generation ||
      !file
    )
      throw Error('local_only');
    if (action === 'backup')
      fs.writeFileSync(file, await backup(redis, generation, key), { flag: 'wx', mode: 0o600 });
    else if (action === 'restore') await restore(redis, generation, key, fs.readFileSync(file));
    else throw Error('expected backup or restore');
    console.log(action + ' verified');
  })().catch((e) => {
    console.error(e.message);
    process.exitCode = 1;
  });
