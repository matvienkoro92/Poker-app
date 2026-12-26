const test = require("node:test");
const assert = require("node:assert/strict");
const { createStore } = require("../lib/hand-feed-store");
const { SAVE } = require("../lib/profile-comment-store");

function fixture() {
  const thread = [];
  const requests = new Set();
  function execute([command, key, ...args]) {
    if (command === "HGETALL") return {};
    if (command === "HGET")
      return key.endsWith(":unfinished") ? null : '{"token":"complete"}';
    if (command === "LRANGE") {
      assert.ok(key.endsWith(":comments:pick2906"));
      return [...thread];
    }
    if (command === "EVAL") {
      assert.equal(key, SAVE);
      const [, , requestKey, value] = args;
      if (requests.has(requestKey)) return 0;
      requests.add(requestKey);
      thread.unshift(value);
      return 1;
    }
    if (command === "LREM") {
      thread.splice(thread.indexOf(args[1]), 1);
      return 1;
    }
    assert.fail(command);
  }
  const store = createStore({
    hashPairsToObject: value => value,
    pipeline: async commands => commands.map(cmd => ({result: execute(cmd)})),
  }, async ids => ids.map(() => "Клубный ник"));
  return (uid, data = {}, admin = false) => store(uid, admin, {
    id: "pick2906", action: "comments", ...data,
  });
}

const post = { action: "comment", text: "  Почему колл? ", requestId: "request-1234567" };

test("Only authenticated finishers can discuss a published hand", async () => {
  const run = fixture();
  for (const uid of [null, "guest_12", "unfinished"]) {
    assert.equal(await run(uid), null);
    assert.equal(await run(uid, post), null);
  }
  for (const fields of [{text:"  "}, {text:"x".repeat(501)}, {replyTo:"gone"},
    {id:"unknown"}, {requestId:""}]) {
    assert.equal(await run("player", {...post, ...fields}), null);
  }
});

test("Hand comments expose public names, support replies and restrict deletion", async () => {
  const run = fixture();
  const first = (await run("private-id", post)).comments[0];
  assert.ok(first.canDelete && first.self);
  assert.equal(first.text, "Почему колл?");
  assert.equal((await run("private-id", post)).comments.length, 1);
  const other = (await run("other")).comments[0];
  assert.equal(other.name, "Клубный ник");
  assert.ok(!other.canDelete && !other.self);
  assert.ok(!JSON.stringify(other).includes("private-id"));
  const remove = {action:"delete-comment", commentId:first.id};
  assert.equal(await run("other", remove), null);
  const reply = (await run("other", {...post, text:"По шансам банка", replyTo:first.id})).comments[0];
  assert.equal(reply.replyTo, first.id);
  const remaining = await run("private-id", remove);
  assert.deepEqual(remaining.comments.map(row => row.id), [reply.id]);
  assert.ok(!JSON.stringify(remaining).includes(first.text));
  assert.deepEqual((await run("mod", {...remove, commentId:reply.id}, true)).comments, []);
});
