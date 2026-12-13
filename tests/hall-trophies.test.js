'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const trophies=require('../app-hall-trophies');
const item=(tournament,place=1)=>({kind:'cups',history:{tournament,results:[{place}]}});
test('winner trophies recognize club event names and emoji aliases',()=>{
 assert.equal(trophies.thumbnailForTournament('Прогрессив').split('?')[0], './assets/player-hall/trophy-sunday-v1-thumb-v2.webp');
 assert.equal(trophies.thumbnailForTournament('Нокаут').split('?')[0], './assets/player-hall/trophy-friday-v1-thumb-v2.webp');
 const cases=[['МОК🎰','mok'],['A Аддоник А','addon'],['DV Rebuy','rebuy'],['Турнир Понедельника MKO 7MAX','monday'],['Турнир Вторника','tuesday'],['Счастливый Косарь','wednesday'],['Турнир Четверга 🏆🚀','thursday'],['Пятница Прогрессив','friday'],['Субботний Прогрессив','saturday'],['Воскресний турнир 🏆','sunday'],['Турнир Месяца🏆','month'],['💥Big Boss💥','boss'],['💸Fantastic Boss💸','fantastic'],['CRAZY MAIN EVENT','crazy'],['ПЯТИХАТКА МОК','fivehundred'],['Субботний Фриролл','freeroll']];
 for(const [name,id] of cases)assert.equal(trophies.forItem(item(name)),trophies.assets[id]+'?v=20261111-cup-recovery-v4',name);
 assert.equal(trophies.family('Магия Тракториста🚜'), 'thursday');
 assert.equal(new Set(cases.map(([n])=>trophies.forItem(item(n)))).size,cases.length);
});
test('all nonwinner rewards keep their existing art',()=>{
 for(const place of [2,3,4,7,10])assert.equal(trophies.forItem(item('Big Boss',place)),'');
 assert.equal(trophies.forItem({kind:'achievements',id:'millionaire'}),'');
});
test('historic external tournaments receive stable individual generated awards',()=>{
 const a=trophies.forItem(item('Historical Omaha')),b=trophies.forItem(item('Tournament PLO6'));
 assert.ok(a.includes('.webp?'));assert.notEqual(a,b);assert.equal(a,trophies.forItem(item('Historical Omaha')));
 assert.ok(!decodeURIComponent(trophies.forItem(item('<script> & unusual'))).includes('<script>')); 
});

test('historical and current tournament names have explicit artwork and working thumbnails',()=>{
 const fs=require('node:fs'),path=require('node:path'),root=path.resolve(__dirname,'..');
 for(const file of fs.readdirSync(root).filter(f=>/^(spring|summer|winter)-rating-data.*\.js$/.test(f))){
  const source=fs.readFileSync(path.join(root,file),'utf8');
  for(const [,name] of source.matchAll(/\bname"?\s*:\s*"([^"]+)"/g)) assert.ok(trophies.family(name),name);
 }
 for(const asset of Object.values(trophies.assets)){
  assert.match(asset,/\.webp$/);
  for(const f of [asset,asset.replace('.webp','-thumb-v2.webp')])assert.ok(fs.existsSync(path.join(root,f)),f);
 }
 assert.equal(trophies.family('20:00'),'clock');
 assert.equal(trophies.family('Фаст-Трек'),'fast-track');
 assert.equal(trophies.family('DV 🏃 Bounty 🥊 100k'),trophies.family('DV Bounty 150k PKO'));
 assert.equal(new Set(['Tournament PLO4','PLO5 300','Tournament PLO6','Фаст-Трек','20:00'].map(name=>trophies.family(name))).size,5);
});

test('blue Magic events share the X while HOK Magic keeps its glove',()=>{
 assert.equal(trophies.family('HOK Magic MKO 7MAX'),'hok-magic');
 assert.equal(trophies.family('Prime Magic 500K'),'x-poker');
 assert.equal(trophies.family('Magic 🎯500🎯120K'),'x-poker');
});

test('all X-Poker formats use the blue X in both sizes',()=>{
 for(const name of ['X-Poker NLH','X-Poker PLO4','X-Poker PLO5','X-Poker PLO6','XPoker Classic','Х-Покер','[C]hain 500K','Chain','DV Turbo','DV Bounty 150k','Monday 200K','Bali Yana 20K','First Blood 15K']){
  assert.equal(trophies.family(name),'x-poker');
  assert.match(trophies.thumbnailForTournament(name),/trophy-x-poker-v3-thumb-v2.webp/);
 }
 assert.equal(trophies.family('Tournament PLO6'),'plo6');
});

test('source colour overrides historical guesses and preserves red tournaments',()=>{
 for(const name of ['DV Rebuy','Турбина 200с ПКО 2/3','Потяни 21','Фаст-Трек','Tournament PLO4','Субботний Фриролл']){
  assert.notEqual(trophies.family(name),'x-poker',name);
 }
 const blue=item('Previously unknown series');
 blue.history.blue=true;
 assert.match(trophies.forItem(blue),/trophy-x-poker/);
 assert.match(trophies.thumbnailForItem(blue),/trophy-x-poker/);
 const red=item('DV Turbo');
 red.history.blue=false;
 assert.doesNotMatch(trophies.forItem(red),/trophy-x-poker/);
});
