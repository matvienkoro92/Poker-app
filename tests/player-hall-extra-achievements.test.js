'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const {liveStats}=require('../lib/player-hall-extra-achievements');
const {achievementProgress,catalog}=require('../lib/player-hall');
test('all thirteen achievement types are available, with earned-only shelf items',()=>{
 assert.equal(achievementProgress({}).length,13);
 const items=catalog({bound:true,nick:'Test',accountId:'ID1'},[],[],{monthChampion:1,viceChampion:1,clubChoice:1,sngChampion:1},[]);
 assert.deepEqual(items.map(i=>i.id),['month-champion','vice-champion','club-choice','sng-champion']);
});
test('live awards deduplicate saved history, include team winners and exclude test tournaments',()=>{
 const profile={accountId:'ID1',nick:'Test'};
 const state={id:'a',status:'completed',completedAt:'2026-10-01',winnerId:'team',tournamentType:'team',teams:[{id:'team',memberIds:['entry']}],entries:[{id:'entry',accountId:'ID1'}],history:[{completedAt:'2026-10-01',winners:[{place:1,accountId:'ID1'}]}]};
 assert.deepEqual(liveStats(profile,{clubChoiceMonths:['2026-07']},{history:[{month:'2026-07',winners:[{nick:'Test'}]},{month:'2026-08',winners:[{accountId:'ID1'}]}]},{tournaments:[state,{...state,id:'test',isTest:true}]}),{clubChoice:2,sngChampion:1});
 assert.equal(liveStats(profile,{}, {},{history:[{completedAt:'x',winners:[{place:2,accountId:'ID1'},{place:1,accountId:'ID2',nick:'Test'}]}]}).sngChampion,0);
});
test('missing profile awards use confirmed results and do not unlock for strangers',()=>{
 const {profileAwards}=require('../lib/player-hall-extra-achievements');
 const rows=Array.from({length:16},(_,n)=>({nick:n===12?'ПокерМанки':'Other',reward:300000-n*1000,dateLabel:'01.01.2026'}));
 const seasons=[{place:10,title:'Лето 2026',league:1},{place:11,title:'Весна 2026',league:1}];
 const earned=profileAwards({nick:'ПокерМанки'},rows,seasons);
 assert.deepEqual(earned.map(a=>a.id),['top-win-2026','rating-top10','offline-win','poker21-leaderboard']);
 assert.match(earned[0].origin,/13 место/);assert.match(earned[2].origin,/6 место/);
 assert.deepEqual(profileAwards({nick:'Nobody'},rows,[]),[]);
 assert.equal(profileAwards({nick:'Em13!!'},[],[])[0].id,'offline-win');
 assert.equal(profileAwards({nick:'NeCoo1er91'},[],[])[0].id,'poker21-leaderboard');
});

test('top 15 counts only 2026 prizes before the cutoff and keeps multiple wins per player',()=>{
 const {profileAwards}=require('../lib/player-hall-extra-achievements');
 const rows=[
  {nick:'Бабник',reward:269872,dateLabel:'17.12.2025'},
  {nick:'Next',reward:999999,date:'2027-01-01T12:00:00',dateLabel:'01.01.2027'},
  ...Array.from({length:14},(_,n)=>({nick:'Repeat',reward:300000-n*1000,dateLabel:'01.01.2026'})),
  {nick:'FishKopcheny',reward:262250,date:'2026-12-31T23:59:59',dateLabel:'31.12.2026'},
  {nick:'Below',reward:262249,dateLabel:'31.12.2026'}
 ];
 const award=nick=>profileAwards({nick},rows,[]).find(a=>a.id==='top-win-2026');
 for (const nick of ['Бабник','Next','Below']) assert.equal(award(nick),undefined);
 assert.match(award('FishKopcheny').origin,/^15 место/);
 assert.equal(award('Repeat').origin.match(/ место/g).length,14);
});

test('year recap, profile top prizes and initial Hall rows match the tournament archive',async()=>{
 const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
 const read=file=>fs.readFileSync(path.join(__dirname,'..',file),'utf8');
 const {nickKey}=require('../lib/profile-appearance');
 const top=require('../lib/top-wins-2026')(require('../lib/player-hall-tournament-results.json'));
 const expected=top.map(r=>[nickKey(r.nick),r.reward]);
 const context=vm.createContext({window:{},document:{getElementById:()=>null},
  getRatingTournamentsByDate:()=>context.WINTER_RATING_TOURNAMENTS_BY_DATE});
 for(const file of ['app-rating-core.js','app-rating-week-tops.js','winter-rating-data.js','achievement-history.js',
  ...'june july august september october november december'.split(' ').map(m=>'summer-rating-data-'+m+'.js'),'summer-rating-data.js']){
  vm.runInContext(read(file),context,{filename:file});
 }
 const profile=await context.window.pokerGetSingleTopWinsReady(15);
 assert.deepEqual(Array.from(profile,r=>[nickKey(r.nick),r.reward]),expected);
 const hall=read('html-fragments/hall-of-fame.html');
 const fast=Array.from(hall.matchAll(/data-hall-top2026-fast-row="1".*?single-top-nick">([^<]+).*?single-top-amount">([\d\s]+) ₽/g),
  ([,nick,amount])=>[nickKey(nick),Number(amount.replace(/\s/g,''))]);
 assert.deepEqual(fast,expected.map(([id,value])=>[id,Math.round(value)]));
 const recap=require('../year-2026.json').milestones.find(m=>m.title==='Топ-15 заносов');
 assert.deepEqual(new Set(recap.ids),new Set(expected.map(r=>r[0])));
});
