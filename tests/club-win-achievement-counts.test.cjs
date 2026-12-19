const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const hall = require('../lib/club-honors-poker.json').data;
const history = require('../lib/player-hall-tournament-results.json');
const {key} = require('../lib/club-honors-ranking');
const {nickKey} = require('../lib/profile-appearance');
const friends = require('../lib/friend-news');
const context = {window:{}};
vm.runInNewContext(fs.readFileSync('club-news-recent.js','utf8'),context);

test('Waaar variants share the same results across profiles and the feed',()=>{
  for (const nick of ['Waaar','Waaarr','Waaaar','Waaarrr','Ваар']) {
    assert.equal(key(nick),'Waaar');
    assert.equal(nickKey(nick),'waaar');
    assert.equal(friends.nickKey(nick),'waaar');
  }
  const win=require('../club-win-days/2026-12-18.json').find(r=>r.nick==='Waaarr'&&r.reward===89177);
  assert.equal(win.bigWins50Count,14);
});

test('each archived tournament has running counts and final totals agree with the hall',()=>{
  const counts=new Map();
  const specs=['king','big50','big100'];
  const fields=['firstPlacesCount','bigWins50Count','bigWins100Count'];
  const archive = new Map();
  for(const row of history){
    const player=key(row.nick);
    if(!counts.has(player))counts.set(player,[0,0,0]);
    const n=counts.get(player);
    if(row.place===1)n[0]++;
    if(row.reward>=100000)n[2]++;
    else if(row.reward>=50000)n[1]++;
    assert.deepEqual(fields.map(f=>row[f]),n,player+' '+row.date);
    if(row.reward>0){
      const date=row.date.slice(0,10);
      if(!archive.has(date))archive.set(date,[]);
      archive.get(date).push(row);
    }
  }
  specs.forEach((spec,i)=>{
    const expected=new Map(hall[spec].map(r=>[key(r.nick),r.value]));
    for(const [player,n] of counts)assert.equal(n[i],expected.get(player)||0,player+' '+spec);
  });
  const values=r=>[r.nick,r.tournament,r.reward,r.place,...fields.map(f=>r[f])];
  for (const [date,rows] of archive)assert.deepEqual(require('../club-win-days/'+date+'.json').map(values),rows.map(values),date);
  for(const r of context.window.POKER_CLUB_NEWS_DATA.rows.filter(r=>r.tournamentId)){
    const row=history.find(x=>x.tournamentId===r.tournamentId&&x.nick===r.nick&&x.place===r.place);
    assert.deepEqual(values(r),values(row));
  }
});
