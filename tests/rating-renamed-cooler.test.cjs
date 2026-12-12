'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
function context(){const c=vm.createContext({console,setTimeout(){},document:{body:{addEventListener(){},getAttribute(){return 'home';}},getElementById(){return null;},querySelectorAll(){return [];},addEventListener(){}},window:{addEventListener(){}}});const html=fs.readFileSync('index.html','utf8');for(const file of [...html.matchAll(/<script[^>]*data-poker-lazy-domain="rating-(?:common|winter|spring|summer|current)(?: [^"]*)?"[^>]*src="\.\/([^?" ]+)/g)].map(m=>m[1]))vm.runInContext(fs.readFileSync(file,'utf8'),c,{filename:file});return c;}
test('MrRebuy retains Cooler tournament history, podiums and prize totals across all nicknames',()=>{
 const c=context(),aliases=['MrRebuy','Coo1er91','NeCoo1er91','Кулер'];const base=c.getWinterRatingPlayerSummary('Coo1er91',{season:'summer'});assert.ok(base.length>100);const summarize=rows=>JSON.stringify({count:rows.length,total:rows.reduce((n,r)=>n+Number(r.reward||0),0),best:Math.max(...rows.map(r=>Number(r.reward||0))),podium:[1,2,3].map(place=>rows.filter(r=>Number(r.place)===place).length)});for(const name of aliases){assert.equal(c.normalizeWinterNick(name),'Coo1er91');assert.equal(summarize(c.getWinterRatingPlayerSummary(name,{season:'summer'})),summarize(base));assert.ok(c.winterRatingSamePlayer(name,'Coo1er91'));}assert.ok(base.some(r=>Number(r.place)===1));console.log('Cooler history:',summarize(base));
 vm.runInContext(fs.readFileSync('rating-player-totals.js','utf8'),c);const total=c.window.pokerGetRatingPlayerTotalRewardFast('MrRebuy');const monthly=Object.keys(c).filter(key=>/^(SPRING|SUMMER)_RATING_TOURNAMENTS_[A-Z]+_BY_DATE$/.test(key));
 const winter=c.WINTER_RATING_TOURNAMENTS_BY_DATE||{};
 const rows=[winter,...monthly.map(key=>c[key])].flatMap(map=>Object.values(map).flat().flatMap(t=>t.players||[]));
 for(const [date,players] of Object.entries(c.WINTER_RATING_BY_DATE||{}))if(!winter[date]?.length)rows.push(...players);
 const prizeMinor=rows.filter(r=>aliases.includes(r.nick)).reduce((sum,r)=>sum+Math.round(Number(r.reward||0)*100),0);
 assert.equal(total,prizeMinor/100);for(const name of aliases)assert.equal(c.window.pokerGetRatingPlayerTotalRewardFast(name),total);assert.notEqual(c.normalizeWinterNick('AnotherMrRebuy'),'Coo1er91');
});
test('villa and appearance use the same confirmed Cooler identity',()=>{const {nickKey}=require('../lib/profile-appearance');for(const n of ['MrRebuy','Coo1er91','NeCoo1er91','Кулер'])assert.equal(nickKey(n),'coo1er91');assert.equal(nickKey('AnotherMrRebuy'),'anothermrrebuy');});

test('home rewards load nickname normalization without the rating archive', () => {
  const html = fs.readFileSync('index.html', 'utf8');
  const scripts = [...html.matchAll(/<script[^>]*data-poker-lazy-domain="([^"]*)"[^>]*src="\.\/([^?" ]+)/g)]
    .filter(m => m[1].split(' ').includes('hall')).map(m => m[2]);
  assert.ok(scripts.includes('app-rating-core.js'));
  assert.ok(!scripts.includes('winter-rating-data.js'));
});
