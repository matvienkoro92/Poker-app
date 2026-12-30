#!/usr/bin/env node
/**
 * Копирует статические файлы в public/ для деплоя на Vercel.
 * API (api/) и lib/ не копируются — это serverless functions.
 */

const fs = require('fs');
const retiredWardrobeAsset = require('./retired-wardrobe-assets');
const path = require('path');

const root = path.join(__dirname, '..');
const publicDir = path.join(root, 'public');
const archiveManifestPath = path.join(root, 'season-archive.json');
const archiveManifest = fs.existsSync(archiveManifestPath) ? JSON.parse(fs.readFileSync(archiveManifestPath, 'utf8')) : null;
// Explicit empty env value restores a fully local build.
const archiveAssetBaseUrl = String(process.env.POKER_ARCHIVE_ASSET_BASE_URL ?? archiveManifest?.baseUrl ?? '').trim().replace(/\/+$/, '');
const verifiedArchiveFiles = new Map((archiveManifest?.files || []).map(entry => [entry.file, entry]));
const summerArchive = archiveManifest?.summer;
const summerArchiveBaseUrl = String(process.env.POKER_SUMMER_ARCHIVE_ASSET_BASE_URL ?? summerArchive?.baseUrl ?? '').trim().replace(/\/+$/, '');
const verifiedSummerFiles = new Map((summerArchive?.files || []).map(entry => [entry.file, entry]));
const directArchiveReferences = new Set();

function stripAssetUrl(raw) {
  return String(raw || '')
    .trim()
    .replace(/^\.\/+/, '')
    .split('#')[0]
    .split('?')[0];
}

function localScriptFilesFromIndex() {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const out = [];
  const re = /<script\b[^>]*\bsrc=["']([^"']+)["'][^>]*>/gi;
  let match;
  while ((match = re.exec(html))) {
    const file = stripAssetUrl(match[1]);
    if (!file || /^(?:https?:)?\/\//i.test(file) || file.startsWith('/')) continue;
    if (file.includes('/') || !file.endsWith('.js')) continue;
    out.push(file);
  }
  return out;
}

function scriptFilesFromJsManifest() {
  const manifestPath = path.join(root, 'js-manifest.json');
  if (!fs.existsSync(manifestPath)) return [];
  const parsed = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  const domains = parsed && parsed.domains && typeof parsed.domains === 'object' ? parsed.domains : {};
  const out = [];
  function addList(list) {
    if (!Array.isArray(list)) return;
    list.forEach((file) => {
      if (typeof file === 'string' && /^[^/]+\.js$/.test(file)) out.push(file);
    });
  }
  Object.keys(domains).forEach((name) => {
    if (name === 'adminModules') return;
    addList(domains[name]);
  });
  const adminModules = domains.adminModules && typeof domains.adminModules === 'object' ? domains.adminModules : {};
  Object.keys(adminModules).forEach((name) => addList(adminModules[name]));
  return out;
}

const baseFiles = [
  'index.html',
  'link-stats.html',
  'app-link-stats.js',
  'app-admin-game-stats.js',
  'styles-link-stats.css',
  'hand-feed.css',
  'daily-poker-invite.html',
  'last-buy-in.html',
  'city-play.html',
  'board-games-play.html',
  'nards-tournaments.html',
  'app-nards-tournaments.js',
  'styles-nards-tournaments.css',
  'app-game-viewport.js',
  'app-board-games.js',
  'app-living-board-preview.js',
  'app-board-games-worker.js',
  'styles-board-games.css',
  'styles-board-lobby.css',
  'styles-game-setup.css',
  'board-games-notices.txt',
  'billiards-play.html',
  'app-billiards.js',
  'app-billiards-replay-worker.js',
  'app-billiards-access.js',
  'app-billiards-overlay.js',
  'app-villa-darts.js',
  'app-game-participation.js',
  'styles-billiards.css',
  'app-city-game.js',
  'app-city-launch.js',
  'app-city-access.js',
  'styles-city-game.css',
  'styles-city-radio.css',
  'cooler-flight-play.html',
  'app-last-buy-in-engine.js',
  'app-last-buy-in-game.js',
  'app-last-buy-in-story.js',
  'app-city-map-routes.js',
  'app-last-buy-in-td-data.js',
  'app-last-buy-in-td-engine.js',
  'app-last-buy-in-td-game.js',
  'styles-last-buy-in-td.css',
  'app-last-buy-in-lunapark.js',
  'app-last-buy-in-park-engine.js',
  'app-last-buy-in-park-game.js',
  'app-last-buy-in-park-art.js',
  'styles-last-buy-in-lunapark.css',
  'app-last-buy-in-victory-scenes.js',
  'app-last-buy-in-chapters.js',
  'app-last-buy-in-poker-engine.js',
  'app-last-buy-in-tanks-engine.js',
  'app-last-buy-in-gucci-engine.js',
  'app-last-buy-in-gucci-game.js',
  'app-last-buy-in-hidden-engine.js',
  'app-last-buy-in-hidden-game.js',
  'app-last-buy-in-campaign-engine.js',
  'app-last-buy-in-campaign-game.js',
  'app-last-buy-in-race-3d.js', 'styles-last-buy-in-race-3d.css',
  'app-last-buy-in-race-engine.js', 'app-last-buy-in-comic-engine.js',
  'app-last-buy-in-comic-game.js',
  'styles-last-buy-in-campaign.css',
  'monkey-race-play.html',
  'app-monkey-race-campaign.js',
  'styles.css',
  'css-manifest.json',
  'js-manifest.json',
  'global-deps-manifest.json',
  'asset-budgets.json',
  'asset-runtime-config.js',
  'preview-iphone.html',
  'manifest.json',
  'news-rating-snapshots.json',
  'club-news-archive.json', 'year-2026.json',
  'club-news-data.js', // Older app versions refresh this full snapshot.
  'club-cash-highlights.json',
  'sw.js',
  'deposit-quick-input.js',
  'app-garage-3d.js',
];
const inactiveStylesheets = new Set(require("../css-manifest.json").inactiveStylesheets);
const cssPartFiles = fs
  .readdirSync(root)
  .filter((name) => /^styles-.+\.css$/.test(name) && !inactiveStylesheets.has(name))
  .sort();
const localModuleFiles = fs
  .readdirSync(root)
  .filter((name) => /^app.*\.mjs$/.test(name))
  .sort();
const toCopy = [...new Set(baseFiles.concat(cssPartFiles, localModuleFiles, localScriptFilesFromIndex(), scriptFilesFromJsManifest()))];
const dirsToCopy = ['club-win-days', 'html-fragments', 'downloads', 'starting-hands'];
const assetDir = path.join(root, 'assets');
const blockedAssetExtensions = new Set(['.mov']);
const blockedAssetNames = new Set(['README.md']);

if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}

require('esbuild').buildSync({entryPoints:[path.join(root,'garage-jewels.mjs')],outfile:path.join(publicDir,'garage-jewels.mjs'),bundle:true,minify:true,format:'esm',target:'es2020'});

// Remove obsolete generated code from earlier builds; assets are managed below.
for (const name of fs.readdirSync(publicDir)) {
  if (/^(?:app.*\.js|styles.*\.css)$/.test(name) && !toCopy.includes(name)) fs.unlinkSync(path.join(publicDir, name));
}

for (const file of toCopy) {
  const src = path.join(root, file);
  if (!fs.existsSync(src)) {
    throw new Error('Missing static file referenced for build: ' + file);
  }
  if(file==='app-villa-darts.js'){require('esbuild').buildSync({entryPoints:[src],outfile:path.join(publicDir,file),bundle:true,platform:'browser',format:'iife',globalName:'PokerDarts',footer:{js:'globalThis.PokerDarts=PokerDarts;'},target:'es2020'});}else fs.copyFileSync(src, path.join(publicDir, file));
  console.log('Copied:', file);
}

fs.writeFileSync(
  path.join(publicDir, 'asset-runtime-config.js'),
  `window.POKER_ARCHIVE_ASSET_BASE_URL = ${JSON.stringify(archiveAssetBaseUrl)};\nwindow.POKER_SUMMER_ARCHIVE_ASSET_BASE_URL = ${JSON.stringify(summerArchiveBaseUrl)};\n`
);

function copyDirRecursive(src, dest) {
  if (!fs.existsSync(dest)) fs.mkdirSync(dest, { recursive: true });
  for (const name of fs.readdirSync(src)) {
    const s = path.join(src, name);
    const d = path.join(dest, name);
    if (fs.statSync(s).isDirectory()) {
      copyDirRecursive(s, d);
    } else {
      if (blockedAssetNames.has(name)) continue;
      if (blockedAssetExtensions.has(path.extname(name).toLowerCase())) continue;
      fs.copyFileSync(s, d);
    }
  }
}

function collectAssetReferencesFromText(text) {
  const refs = new Set();
  const patterns = [
    /(?:\.\/|\.\.\/|\/)?assets\/([^"'`)\s?#<>]+)/g,
    /["'`]([^"'`]*\.(?:png|jpe?g|webp|avif|gif|svg|pdf|ico))["'`]/gi,
  ];
  for (const re of patterns) {
    let match;
    while ((match = re.exec(text))) {
      const raw = re === patterns[0] ? match[1] : match[1];
      const normalized = String(raw || '')
        .replace(/^\.\/+/, '')
        .replace(/^assets\//, '')
        .split('#')[0]
        .split('?')[0];
      if (!normalized || normalized.includes('://') || normalized.startsWith('/')) continue;
      if (normalized.includes('..')) continue;
      refs.add(normalized);
    }
  }
  return refs;
}

function collectReferencedAssets(requiredImages) {
  const refs = new Set();
  const scanFiles = new Set(toCopy);
  function addDirFiles(dir) {
    if (!fs.existsSync(dir)) return;
    for (const name of fs.readdirSync(dir)) {
      const p = path.join(dir, name);
      const st = fs.statSync(p);
      if (st.isDirectory()) addDirFiles(p);
      else if (/\.(?:html|css|js|mjs|json|webmanifest)$/i.test(name)) scanFiles.add(path.relative(root, p));
    }
  }
  addDirFiles(path.join(root, 'html-fragments'));
  addDirFiles(path.join(root, 'starting-hands'));
  addDirFiles(path.join(root, 'api'));
  addDirFiles(path.join(root, 'lib', 'api-handlers'));
  for (const rel of scanFiles) {
    const p = path.join(root, rel);
    if (!fs.existsSync(p) || fs.statSync(p).isDirectory()) continue;
    const text = fs.readFileSync(p, 'utf8');
    collectAssetReferencesFromText(text).forEach((asset) => refs.add(asset));
    // Literal URLs (e.g. newspaper photos) do not pass through getAssetUrl().
    for (const match of text.matchAll(/assets\/([^"'`)\s?#<>]+)/g)) {
      // Only complete literal image paths are mandatory. Templates and bare
      // filenames in the broader candidate list can be partial or optional.
      if (/^[\w@+./-]+\.(?:png|jpe?g|gif|webp|avif|svg|ico)$/i.test(match[1]) && !match[1].includes('..')) {
        requiredImages.set(match[1], rel);
      }
      if (/(?:^|\/)rating-\d{2}-0[1-8]-2026/i.test(match[1])) directArchiveReferences.add(match[1]);
    }
  }
  return refs;
}

function copyReferencedAssets() {
  const destRoot = path.join(publicDir, 'assets');
  fs.rmSync(destRoot, { recursive: true, force: true });
  fs.mkdirSync(destRoot, { recursive: true });
  const requiredImages = new Map();
  const refs = collectReferencedAssets(requiredImages);
  for(let id=0;id<7;id++){
    const model = 'garage/models/weekly-' + id + '.glb';
    if (!fs.existsSync(path.join(assetDir, model))) throw Error('Missing weekly vehicle ' + id);
    refs.add(model);
  }
  refs.add('garage/models/weekly-credits.txt');
  // Play and raffle artwork paths are assembled from weekdays and themes at runtime.
  const dynamicCardAssets = [
    ...Array.from({ length: 7 }, (_, day) => `play-card/evening-${day}.webp`),
    'draw-emerald.webp',
    'draw-violet.webp',
    'draw-sapphire.webp',
  ];
  for (const rel of dynamicCardAssets) {
    if (!fs.existsSync(path.join(assetDir, rel))) throw new Error('Missing card artwork: ' + rel);
    refs.add(rel);
  }
  // Appearance URLs are assembled from validated wardrobe IDs at runtime.
  function addWardrobeAssets(rel) {
    const folder = path.join(assetDir, rel);
    if (!fs.existsSync(folder)) return;
    for (const entry of fs.readdirSync(folder, { withFileTypes: true })) {
      const child = path.posix.join(rel, entry.name);
      if (entry.isDirectory()) addWardrobeAssets(child);
      else if (retiredWardrobeAsset(child)) continue;
      else if (entry.name.endsWith('.webp') || (rel === 'player-hall/wardrobe/summer/portrait' && entry.name.endsWith('.avif')) || (child.startsWith('board-games/nards/') && entry.name.endsWith('.svg'))) refs.add(child);
    }
  }
  // glTF models refer to their buffers and PBR maps with relative URIs.
  function addInteriorAssets(rel) {
    for (const entry of fs.readdirSync(path.join(assetDir, rel), { withFileTypes: true })) {
      const child = path.posix.join(rel, entry.name);
      if (entry.isDirectory()) addInteriorAssets(child);
      else if (/\.(?:gltf|bin|jpg|webp|json)$/i.test(entry.name)) refs.add(child);
    }
  }
  if (fs.existsSync(path.join(assetDir, 'city-interior'))) addInteriorAssets('city-interior');
  addInteriorAssets('player-hall/atelier');
  addInteriorAssets('gift-scenes');
  addWardrobeAssets('player-hall/wardrobe/vehicles');
  refs.add('gift-stage.svg');
  refs.add('fonts/playfair-OFL.txt');
  for(const lang of ['latin','cyrillic']) for(const weight of [400,600]) refs.add(`fonts/playfair-display-${lang}-${weight}-italic.woff2`);
  refs.add('player-hall/profile-laurel.svg');
  // Level gifts resolve these vehicle images dynamically.
  for (const name of ['garage-kart-two-aces-v2','wardrobe/vehicles/hoverboard','bicycle-basic-v2','scooter-basic-v1']) refs.add('player-hall/' + name + '.webp');
  addWardrobeAssets('player-hall/wardrobe/summer');
  addWardrobeAssets('player-hall/wardrobe/branded');
  addWardrobeAssets('player-hall/wardrobe/items');
  addWardrobeAssets('player-hall/wardrobe/icons');
  addWardrobeAssets('player-hall/garage-icons');
  addWardrobeAssets('player-hall/helmets');
  // Named honor rings are selected by winner/month at runtime.
  addWardrobeAssets('player-hall/honors');
  for (const id of Object.keys(require('../app-hall-trophies').assets)) {
    refs.add('player-hall/cup-music/' + id + '.mp3');
  }
  // Trophy thumbnail URLs are derived at runtime, so the literal-URL scanner
  // cannot discover them in app-hall-trophies.js.
  for (const image of Object.values(require('../app-hall-trophies').assets)) {
    if (!image.endsWith('.webp')) continue;
    const thumb = image.replace(/^\.\/assets\//, '').replace(/\.webp$/, '-thumb-v2.webp');
    if (fs.existsSync(path.join(__dirname, '..', 'assets', thumb))) refs.add(thumb);
  }
  // Carved boards and checker URLs are built from validated catalogue IDs.
  const nards = require('../lib/nards-equipment');
  const { NARDS_RAILS } = require('../lib/nards-rails');
  const assetPrefix = './assets/board-games/nards/';
  for (const item of [...nards.NARDS_BOARDS, ...nards.NARDS_INTERIORS, ...nards.LUXURY_CHECKERS, ...nards.DESIGN_CHECKERS, ...nards.NARDS_DICE, ...NARDS_RAILS]) {
    for (const value of Object.values(item)) {
      if (typeof value === 'string' && value.startsWith(assetPrefix)) refs.add(value.slice('./assets/'.length));
    }
  }
  addWardrobeAssets('board-games/previews');
  addWardrobeAssets('board-games/chess/sculpted-v2');
  const chessEquipment = require('../lib/chess-equipment');
  for (const board of chessEquipment.BOARDS) if (board.image) refs.add(board.image.replace(/^\.\/assets\//, ''));
  for (const item of chessEquipment.PIECES.filter(item => item.level > 1)) for (const type of ['king-white','knight-black']) refs.add('board-games/chess/' + item.id + '-' + type + '.svg');
  // Sculpted wardrobe geometry and albedo URLs are assembled at runtime.
  addWardrobeAssets('player-hall/character-3d/sculpt');
  for (const name of ['head', 'face-v2', 'hand-left', 'hand-right', 'shirt-tee', 'shirt-jacket', 'shirt-tank', 'shorts', 'pants', 'helmet-shell']) {
    refs.add('player-hall/character-3d/sculpt/' + name + '.bin');
  }
  // Rating preview URLs are assembled at runtime, so static scanning misses them.
  for (const rel of Array.from(refs)) {
    if (!/(?:^|\/)rating-\d{2}-\d{2}-\d{4}[^/]*\.(?:png|jpe?g|webp|avif)$/i.test(rel)) continue;
    if (rel.startsWith('rating-thumbnails/')) continue;
    const parsed = path.parse(rel);
    const thumbnail = path.posix.join('rating-thumbnails', parsed.dir, parsed.name + '.avif');
    if (fs.existsSync(path.join(assetDir, thumbnail))) refs.add(thumbnail);
  }
  let copied = 0;
  for (const rel of Array.from(refs).sort()) {
    const archiveMatch = String(rel).match(/(?:^|\/)rating-\d{2}-(\d{2})-2026/i);
    const month = archiveMatch ? Number(archiveMatch[1]) : 0;
    const isSummer = month >= 6 && month <= 8;
    const selectedBase = isSummer ? summerArchiveBaseUrl : archiveAssetBaseUrl;
    const selectedManifest = isSummer ? summerArchive : archiveManifest;
    const selectedFiles = isSummer ? verifiedSummerFiles : verifiedArchiveFiles;
    if (selectedBase && month >= 1 && month <= 8 && !directArchiveReferences.has(rel)) {
      // Never drop changed/new assets against a previously published manifest.
      if (selectedManifest && selectedBase === selectedManifest.baseUrl) {
        const entry = selectedFiles.get(rel);
        const source = path.join(assetDir, rel);
        if (!entry || !fs.existsSync(source) || require('crypto').createHash('sha256').update(fs.readFileSync(source)).digest('hex') !== entry.sha256) {
          throw new Error('Archive asset is not verified; republish archive or build with POKER_ARCHIVE_ASSET_BASE_URL="": ' + rel);
        }
      }
      continue;
    }
    const src = path.join(assetDir, rel);
    if (!src.startsWith(assetDir + path.sep)) continue;
    if (!fs.existsSync(src) || fs.statSync(src).isDirectory()) continue;
    const name = path.basename(src);
    if (blockedAssetNames.has(name)) continue;
    if (blockedAssetExtensions.has(path.extname(name).toLowerCase())) continue;
    const dest = path.join(destRoot, rel);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(src, dest);
    copied += 1;
  }
  const missing = [];
  for (const [image, source] of requiredImages) {
    const file = path.join(destRoot, image);
    if (!fs.statSync(file, { throwIfNoEntry: false })?.size) {
      missing.push(source + ': assets/' + image);
    }
  }
  if (missing.length) throw new Error('Missing published images:\n' + missing.join('\n'));
  console.log('Copied referenced assets:', copied);
}

for (const dir of dirsToCopy) {
  const src = path.join(root, dir);
  if (fs.existsSync(src)) {
    const dest = path.join(publicDir, dir);
    fs.rmSync(dest, { recursive: true, force: true });
    copyDirRecursive(src, dest);
    console.log('Copied dir:', dir);
  }
}

if (fs.existsSync(assetDir)) {
  copyReferencedAssets();
}

console.log('Build output is in public/');

// Every published build gets an identity, even when the display version is unchanged.
const releaseId = require('crypto').randomBytes(16).toString('hex');
let releaseWhatsNew = '';
try {
  const releaseNotes = JSON.parse(fs.readFileSync(path.join(root, 'app-release-notes.json'), 'utf8'));
  releaseWhatsNew = String(releaseNotes.whatsNew || '').trim().slice(0, 180);
} catch (_) {}
const releaseHtml = path.join(publicDir, 'index.html');
// Keep the hands screen independent of the lazy club news bundle.
const winsSnapshot = JSON.parse(fs.readFileSync(path.join(root, 'club-news-recent.js'), 'utf8')
  .split('window.POKER_CLUB_NEWS_DATA = ')[1].trim().replace(/;$/, ''));
const { buildPrizeRanking } = require('../lib/club-prize-ranking');
const prizeRanking = buildPrizeRanking(winsSnapshot.winDays.flatMap(date => {
  const rows = JSON.parse(fs.readFileSync(path.join(root, 'club-win-days', date + '.json'), 'utf8'));
  return rows.map(row => ({ ...row, date }));
}));
fs.writeFileSync(path.join(publicDir, 'club-prize-ranking.json'), JSON.stringify(prizeRanking));
const winsStamp = winsSnapshot.latestDate + ':' + winsSnapshot.rows.filter(row => row.dateLabel === winsSnapshot.latestDate && row.reward > 0).length;
fs.writeFileSync(releaseHtml, fs.readFileSync(releaseHtml, 'utf8').replace(' data-feed-open ', ' data-feed-open data-wins-stamp="' + winsStamp + '" ').replace('<html ', '<html data-release-id="' + releaseId + '" '));
// Stamp standalone game pages and every entry stylesheet/script with this exact release.
for (const gamePage of ['board-games-play.html', 'billiards-play.html', 'nards-tournaments.html']) {
  const file = path.join(publicDir, gamePage);
  let html = fs.readFileSync(file, 'utf8').replace('<html ', '<html data-release-id="' + releaseId + '" ');
  html = html.replace(/((?:src|href)=["'])([^"']+\.(?:js|css))(?:\?[^"']*)?(["'])/g, (all, prefix, asset, quote) =>
    /^(?:https?:)?\/\//.test(asset) ? all : prefix + asset + '?release=' + releaseId + quote);
  fs.writeFileSync(file, html);
}
fs.writeFileSync(path.join(publicDir, 'app-release.json'), JSON.stringify({ releaseId, whatsNew: releaseWhatsNew, commit: process.env.VERCEL_GIT_COMMIT_SHA || undefined }));
const releaseWorker = path.join(publicDir, 'sw.js');
fs.appendFileSync(releaseWorker, '\n// Release: ' + releaseId + '\n');
fs.cpSync(path.join(root,'villa-collections'),path.join(publicDir,'villa-collections'),{recursive:true});
