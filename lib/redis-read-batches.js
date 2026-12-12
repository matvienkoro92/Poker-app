"use strict";

// Only compact read-only pipelines. Replies keep the original command positions.
function planReadBatches(commands, limit) {
  if (commands.length < 2 || !commands.every(c => Array.isArray(c) &&
      ((c[0] === "GET" && c.length === 2) || (c[0] === "HGET" && c.length === 3) ||
       (c[0] === "MGET" && c.length >= 2) || (c[0] === "HMGET" && c.length >= 3)) &&
      c.slice(1).every(v => typeof v === "string" || Number.isFinite(v)))) return null;

  const groups = new Map();
  const batches = [];
  for (const [index, [op, key, field]] of commands.entries()) {
    if (op === "MGET" || op === "HMGET") {
      batches.push({command: commands[index], part: [{index}], multi: false});
      continue;
    }
    const groupKey = op === "GET" ? null : String(key);
    if (!groups.has(groupKey)) groups.set(groupKey, []);
    groups.get(groupKey).push({index, arg: op === "GET" ? key : field});
  }
  for (const [hash, entries] of groups) {
    for (let i = 0; i < entries.length; i += limit) {
      const part = entries.slice(i, i + limit);
      const multi = part.length > 1;
      const command = multi ? [...(hash === null ? ["MGET"] : ["HMGET", hash]), ...part.map(e => e.arg)] : commands[part[0].index];
      batches.push({command, part, multi});
    }
  }
  return batches.length < commands.length ? batches : null;
}

async function unpackReadBatches(batches, rows, readMissing, limit) {
  const values = [];
  const missing = [];
  for (const [i, batch] of batches.entries()) {
    const result = batch.multi ? rows[i].result : [rows[i].result];
    if (!Array.isArray(result) || result.length !== batch.part.length) throw Error("Incomplete Redis multi-read");
    for (const [j, entry] of batch.part.entries()) {
      values[entry.index] = {result: result[j]};
      // MGET returns null for a wrong-type key, while GET reports an error.
      if (batch.multi && batch.command[0] === "MGET" && result[j] === null) missing.push(entry);
    }
  }
  if (missing.length) {
    // Sparse optional keys (avatars, blocks) can all be absent. Prove that with
    // one bounded EXISTS per chunk before resorting to individual GETs.
    if (missing.length > 2) {
      const probes = [];
      for (let i = 0; i < missing.length; i += limit) {
        probes.push(["EXISTS", ...missing.slice(i, i + limit).map(entry => entry.arg)]);
      }
      const counts = await readMissing(probes);
      if (counts.length !== probes.length || counts.some(row => !Number.isInteger(row.result))) throw Error("Incomplete Redis existence check");
      const ambiguous = missing.filter((_, i) => counts[Math.floor(i / limit)].result > 0);
      if (!ambiguous.length) return values;
      missing.length = 0;
      for (const entry of ambiguous) missing.push(entry);
    }
    const checked = await readMissing(missing.map(e => ["GET", e.arg]));
    if (!checked || checked.length !== missing.length) throw Error("Incomplete Redis GET verification");
    missing.forEach((entry, i) => { values[entry.index] = checked[i]; });
  }
  return values;
}

module.exports = {planReadBatches, unpackReadBatches};
