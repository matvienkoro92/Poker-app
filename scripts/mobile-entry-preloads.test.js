"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { mobileEntryPreloads } = require("./mobile-entry-preloads");

test("mobile hints reuse deferred URLs without fetching optional scripts or duplicating bundles", () => {
  const head = '<meta name="viewport"><template id="clubFeedPreloads"></template>';
  const scripts = [
    '<script defer src="./telegram-web-app.js?v=1"></script>',
    '<script defer src="./app-home-bundle-b001.js"></script>',
    '<script type="application/poker-lazy" src="./news.js"></script>',
    '<script defer src="./app-view-router.js?v=2"></script>',
    '<script defer src="./app-view-router.js?v=2"></script>'
  ].join("");
  const html = mobileEntryPreloads(head + scripts);
  assert.ok(html.endsWith(scripts));
  assert.match(html, /^<meta name="viewport"><link media="\(max-width: 600px\)"/);
  assert.deepEqual([...html.matchAll(/<link [^>]+href="([^"]+)"/g)].map(m => m[1]), ["./app-view-router.js?v=2"]);
});

test("reject a build without a viewport before the hints", () => {
  assert.throws(() => mobileEntryPreloads('<template id="clubFeedPreloads"></template><script defer src="./a.js"></script>'), /startup markup/);
});

const { prioritizeEntryStyles, inlineBootScripts } = require("./mobile-entry-preloads");

test("main stylesheet is discovered ahead of JS, with no lazy styles or duplicate hints", () => {
  const name = "./styles.css?v=42";
  const html = '<meta charset="UTF-8" /><link rel="preload" as="script" href="./app.js">' +
    '<link rel="stylesheet" href="./styles-home.css">' +
    '<link type="application/poker-lazy-style" href="./styles-profile.css">' +
    '<link rel="stylesheet" href="' + name + '">';
  const result = prioritizeEntryStyles(html, [name, "./styles-nested.css"]);
  assert.deepEqual([...result.matchAll(/rel="preload"[^>]*href="([^"]+)"/g)].map(m => m[1]),
    [name, "./styles-home.css", "./styles-nested.css", "./app.js"]);
  assert.throws(() => prioritizeEntryStyles(html.replace(name, "./styles-more.css"), []), /startup stylesheet/);
});

test("only the two parser-blocking helpers are inlined at their original positions", () => {
  const source = '<script src="app-game-touch-guard.js?v=2"></script><script defer src="./auth.js"></script>' +
    '<script src="./asset-runtime-config.js?v=1"></script>';
  const result = inlineBootScripts(source, file => 'run("' + file + '")');
  assert.equal(result, '<script>run("app-game-touch-guard.js")</script><script defer src="./auth.js"></script>' +
    '<script>run("asset-runtime-config.js")</script>');
  assert.throws(() => inlineBootScripts(source, () => '"</ScRiPt>"'), /Unsafe/);
});

test("mobile startup keeps late deferred scripts behind styles and auth", () => {
  const html = mobileEntryPreloads('<meta name="viewport"><template id="clubFeedPreloads"></template>' +
    '<script defer src="./app-auth.js"></script><script defer src="./app-auth-bundle-123.js"></script>' +
    '<script defer src="./app-push.js"></script>');
  assert.match(html, /fetchpriority="high" href=".\/app-auth.js"/);
  assert.match(html, /fetchpriority="low" href=".\/app-push.js"/);
});

test("preload through play flow, leaving trailing deferred scripts in the document", () => {
  const scripts = ["app-view-router", "app-play-flow", "app-visitors-admin", "app-analytics"]
    .map(name => '<script defer src="./' + name + '.js?v=1"></script>').join("");
  const html = mobileEntryPreloads('<meta name="viewport"><template id="clubFeedPreloads"></template>' + scripts);
  assert.ok(html.endsWith(scripts));
  assert.deepEqual([...html.matchAll(/<link [^>]+href="([^"]+)"/g)].map(m => m[1]),
    ["./app-view-router.js?v=1", "./app-play-flow.js?v=1"]);
});
