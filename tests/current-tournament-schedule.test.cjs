'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const source=fs.readFileSync('app-tournament-day.js','utf8'),start=source.indexOf('var POKER_FULL_TOURNAMENT_SCHEDULE = '),end=source.indexOf('\n];',start)+3,c={};vm.createContext(c);vm.runInContext(source.slice(start,end),c);const rows=c.POKER_FULL_TOURNAMENT_SCHEDULE;
test('weekly schedule preserves tournament slots and uses the current names',()=>{const mains=rows.filter(r=>r.repeat==='weekly'&&r.name!=='21 (Очко)');assert.equal(mains.length,7);const expected=[[1,'Меджик','500₽','220 000₽'],[2,'Ребайник','300₽','170 000₽'],[3,'Прогрессив','1 000₽','275 000₽'],[4,'Меджик','300₽','130 000₽'],[5,'Нокаут','500₽','220 000₽'],[6,'Нокаут','1 000₽','175 000₽'],[0,'Прогрессив','5 000₽','500 000₽']];for(const [dow,name,buyin,guarantee]of expected){const row=mains.find(r=>r.dow===dow);assert.equal(row.name,name);assert.equal(row.buyin,buyin);assert.equal(row.guarantee,guarantee);assert.equal(row.hour,18);}assert.equal(rows.filter(r=>r.name==='21 (Очко)').length,2);});
test('all fourteen daily entries are present with no obsolete satellite or rebuy variants',()=>{const daily=rows.filter(r=>r.repeat==='daily');assert.equal(daily.length,14);assert.equal(daily.find(r=>r.hour===21).levels,'8/8/8');for(const [hour,name,buyin,guarantee]of [[8,'Нокаут','200₽','15 000₽'],[10,'Нокаут','200₽','20 000₽'],[17,'Меджик','300₽','35 000₽'],[21,'Ребайник','100₽','15 000₽'],[19,'Фриролл-Ребайник','0₽','5 000₽'],[20,'Супер-пятихатка','500₽','60 000₽'],[22,'Нокаут Турбина500','500₽','40 000₽']])assert.ok(daily.some(r=>r.hour===hour&&r.name===name&&r.buyin===buyin&&r.guarantee===guarantee));assert.equal(daily.filter(r=>r.hour===15).length,2);assert.ok(!daily.some(r=>r.hour===9||r.hour===22&&r.name==='Ребайник'));});
test('bonus debit uses the shared schedule without the old extra tournaments',()=>{const bonus=fs.readFileSync('app-admin-bonuses.js','utf8'),a=bonus.indexOf('  function scheduleTournamentId('),b=bonus.indexOf('\n  function ',bonus.indexOf('  function currentScheduleTournamentOptions(')+12);const context={POKER_FULL_TOURNAMENT_SCHEDULE:rows,Date};vm.createContext(context);vm.runInContext(bonus.slice(a,b),context);const options=context.currentScheduleTournamentOptions();for(const row of rows.filter(r=>r.repeat==='daily'))assert.ok(options.some(o=>o.title===row.name&&o.time.startsWith(String(row.hour).padStart(2,'0'))&&o.buyin===row.buyin));assert.ok(!options.some(o=>o.title==='Аддонник'||o.title==='ПЯТИХАТКА'||o.title==='Турбина500'));});

test('Wednesday and Sunday cups use the schedule name and retain their history keys',()=>{
 const context={};
 const end=source.indexOf('var HOME_TOURNAMENT_DATE_OVERRIDES');
 vm.runInNewContext(source.slice(0,end),context);
 for(const [day,key] of [[3,'3'],[0,'sundayMagic5000']]){
  const cup=context.TOURNAMENT_OF_DAY_BY_WEEKDAY[day];
  const row=rows.find(r=>r.dow===day&&r.name==='Прогрессив');
  assert.equal(cup.name,row.name);
  assert.equal(cup.buyin,row.buyin);
  assert.equal(cup.historyKey||String(day),key);
 }
});
