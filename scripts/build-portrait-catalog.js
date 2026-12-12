'use strict';

const fs = require('node:fs');
const path = require('node:path');
const esbuild = require('esbuild');

const root = path.resolve(__dirname, '..');
const catalog = fs.readFileSync(path.join(root, 'app-garage-catalog.js'), 'utf8');
// Compile the shared declarations at module scope so esbuild can drop functions
// unreachable from portraitApi, including car rendering and workshop previews.
const shared = catalog.split('// BEGIN shared catalog implementation\n')[1];
const end = shared?.indexOf('// END shared catalog implementation');
if (!shared || end < 0 || !shared.slice(0, end).includes('function portraitApi()')) {
  throw new Error('Could not locate shared catalog and portrait API');
}
esbuild.buildSync({
  stdin: { contents: shared.slice(0, end) + '\nglobalThis.PokerPortraitCatalog = portraitApi();' },
  footer: { js: 'if (typeof module === "object" && module.exports) module.exports = globalThis.PokerPortraitCatalog;' },
  outfile: path.join(root, 'app-news-portrait-catalog.js'),
  format: 'iife',
  treeShaking: true,
  define: { POKER_PORTRAIT_ONLY: 'true' },
  minify: true,
  charset: 'utf8',
});
