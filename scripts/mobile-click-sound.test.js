"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const vm = require("node:vm");
const fs = require("node:fs");

test("scrolling and muted taps do not fetch audio, and overlapping clicks reuse at most four players", () => {
  const handlers = {}, players = [], window = {};
  class Audio {
    constructor(src) { this.src = src; this.paused = true; players.push(this); }
    pause() { this.paused = true; }
    play() { this.paused = false; }
    load() {}
  }
  const document = { addEventListener(type, fn) { handlers[type] = fn; } };
  vm.runInNewContext(fs.readFileSync(require.resolve("../app-click-sound.js"), "utf8"), { window, document, Audio });
  const point = y => ({ clientX: 20, clientY: y });
  handlers.pointerover?.({});
  handlers.touchstart({ touches: [point(0)] });
  handlers.touchend({ changedTouches: [point(120)] });
  window.playPokerClickSound();
  assert.equal(players.length, 0);
  window.pokerSetClickSoundMuted(false);
  handlers.touchstart({ touches: [point(0)] });
  handlers.touchend({ changedTouches: [point(120)] });
  assert.equal(players.length, 0);
  assert.equal(window.playPokerClickSound(), true);
  assert.equal(players.length, 1);
  players[0].pause();
  window.playPokerClickSound();
  assert.equal(players.length, 1);
  for (let i = 0; i < 6; i++) window.playPokerClickSound();
  assert.equal(players.length, 4);
  assert.ok(players.every(player => player.src.includes("gta-sa-menu.mp3")));
  window.playPokerSubscribeSound();
  assert.match(players[4].src, /subscribe-bell/);
});
