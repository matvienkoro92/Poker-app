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
