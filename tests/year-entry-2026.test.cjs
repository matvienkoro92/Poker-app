const test = require("node:test");
const assert = require("node:assert/strict");
const { pending, receipt } = require("../lib/year-entry-2026");

test("One recap per account across devices, with a temporary lock until the cover is displayed", async () => {
  const values = new Map();
  let time = 0;
  const redis = async ([[op, key, value, ...args]]) => {
    const row = values.get(key);
    if (row && time >= row.until) values.delete(key);
    if (op === "GET") return [values.get(key)?.value ?? null];
    assert.equal(op, "SET");
    if (value === "loading") {
      assert.deepEqual(args, ["NX", "EX", 90]);
      if (values.has(key)) return [null];
    } else {
      assert.equal(value, "seen");
      assert.deepEqual(args, []);
    }
    values.set(key, { value, until: args.length ? time + args[2] : Infinity });
    return ["OK"];
  };
  const submit = (action, accountId, target = accountId) =>
    receipt({ accountId, body: { action, accountId: target } }, redis);
  assert.equal(await pending("ID1", redis), true);
  const attempts = await Promise.all([
    submit("year-start", "ID1"),
    submit("year-start", "ID1"),
  ]);
  assert.equal(attempts.filter((r) => r.granted).length, 1);
  assert.equal(await pending("ID1", redis), false);
  assert.equal(await pending("ID2", redis), true);
  time += 91;
  assert.equal(await pending("ID1", redis), true);
  assert.equal((await submit("year-start", "ID1")).granted, true);
  await submit("year-seen", "ID1");
  time += 86400 * 365;
  assert.equal(await pending("ID1", redis), false);
  assert.equal((await submit("year-start", "ID1")).granted, false);
  await submit("year-seen", "ID1", "ID2");
  assert.equal(await pending("ID2", redis), true);
  await receipt({ accountId: "ID2", body: { action: "year-seen" } }, redis);
  assert.equal(await pending("ID2", redis), false);
});
