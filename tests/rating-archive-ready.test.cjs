const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const source = require('node:fs').readFileSync(require.resolve('../app-rating-view-adapter.js'),'utf8');
test('summer table can be read without portrait downloads and ignores late completion after exit', () => {
  let view = 'summer-rating', hidden = false, loading = true;
  const loader = { setAttribute(){hidden=true;}, removeAttribute(){hidden=false;} };
  const root = {classList:{toggle(name, active){loading=active;}}};
  const ctx = {window:{},document:{body:{getAttribute:()=>view},getElementById:()=>loader},
    Image:class {constructor(){throw Error('No bulk portrait preload');}}};
  vm.runInNewContext(source.slice(source.indexOf('function getSummerRatingInitialLoader('),source.indexOf('function pokerRefreshRatingSeasonAfterDataReady(')),ctx);
  ctx.finishSummerRatingInitialLoadWhenReady(root);
  assert.equal(loading,false);
  assert.equal(hidden,true);
  view='home';
  ctx.setSummerRatingInitialLoading(true,root);
  ctx.finishSummerRatingInitialLoadWhenReady(root);
  assert.equal(loading,true);
  assert.equal(hidden,false);
});
