// Exclude superseded layers only from directory discovery. Explicit references
// still win, and a catalog rollback automatically restores selected originals.
const garage = require('../app-garage-catalog');
const prefix = 'player-hall/wardrobe/summer/';
const retired = new Set();
const active = new Set();
for (const {kind, id} of garage.items) {
  const name = garage.wardrobeSourceFor(kind, id);
  if (!name.startsWith('summer-')) continue;
  const layer = name.slice(7);
  active.add(layer);
  if (layer === id + '-fitted-v4') {
    retired.add(id);
    retired.add(id + '-print-v2');
    retired.add('belly' + id[0].toUpperCase() + id.slice(1));
  }
  if ([id + '-hair-only-v2', id + '-hair-only-v3', id + '-worn-v2', id + '-worn-v3'].includes(layer)) retired.add(id);
  if (layer === id + '-hair-only-v3') retired.add(id + '-hair-only-v2');
}
for (const shape of ['Slim', 'Normal', 'Belly', 'Athletic', 'Beast']) {
  retired.add('body' + shape);
  retired.add('legs' + shape);
  if (active.has('bodyBase' + shape + '-v4')) {
    retired.add('bodyBase' + shape + '-v3');
    retired.add('portrait/bodyBase' + shape + '-v3');
    retired.add('portrait/bodyBase' + shape + '-v3-mobile');
  }
}
for (const old of ['bodyNormal-real-v2', 'hand-detail-v2', 'wornRingRuby', 'wornWatchGmt', 'wornWatchGmtV2']) retired.add(old);

module.exports = function retiredWardrobeAsset(path) {
  if (!path.startsWith(prefix)) return false;
  const name = path.slice(prefix.length).replace(/\.(webp|avif)$/, '');
  if (active.has(name)) return false;
  return retired.has(name) || /^worn-(watch|ring)-\w+-v[12]$/.test(name);
};
