const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const html = fs.readFileSync(require.resolve('../index.html'), 'utf8');
test('each lounge image retries its shipped artwork once', () => {
  const handlers = {};
  vm.runInNewContext(html.match(/<script id="home-image-recovery-critical">([\s\S]*?)<\/script>/)[1], {
    window:{}, document:{addEventListener(key, fn){handlers[key]=fn;}}
  });
  const images = [...html.matchAll(/<img class="home-lounge-art"[^>]+data-src="([^"]+)"/g)];
  assert.equal(images.length,3);
  for(const [,src] of images) {
    const medium=src.split('?')[0];
    for(const original of [src, undefined]) {
      const img = {dataset:{src:original}, matches:()=>true, getAttribute:()=>src, removeAttribute(){}};
      handlers.error({target:img});
      assert.equal(img.src,medium+'?retry=1');
      assert.ok(fs.existsSync(require.resolve('../'+medium)));
      img.src='no retry';
      handlers.error({target:img});
      assert.equal(img.src,'no retry');
    }
  }
});

test('lounge artwork stays hidden until a successful load, including during retry', () => {
  const handlers = {};
  vm.runInNewContext(html.match(/<script id="home-image-recovery-critical">([\s\S]*?)<\/script>/)[1], {
    window: {}, document: {addEventListener(key, fn) { handlers[key] = fn; }}
  });
  const img = {dataset: {src: 'art.webp'}, matches: () => true, naturalWidth: 0, removeAttribute() {}};
  handlers.load({target: img});
  assert.equal(img.dataset.artReady, undefined);
  img.naturalWidth = 320;
  handlers.load({target: img});
  assert.equal(img.dataset.artReady, '1');
  handlers.error({target: img});
  assert.equal(img.dataset.artReady, undefined);
  img.naturalWidth = 560;
  handlers.load({target: img});
  assert.equal(img.dataset.artReady, '1');
  handlers.error({target: img});
  assert.equal(img.dataset.artReady, undefined);
});
