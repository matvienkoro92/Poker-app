"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { applyRegistrationDeadline } = require("../lib/api-handlers/tournament-bet");

test("club registration closes exactly at 20 Moscow and stays closed next day", () => {
  const event = { status: "open", createdAt: "2026-09-15T09:00:00Z", entries: [{ stake: 500 }] };
  for (const [now, status] of [["2026-09-15T16:59:59.999Z", "open"], ["2026-09-15T17:00:00Z", "closed"], ["2026-09-16T06:00:00Z", "closed"]]) {
    const result = applyRegistrationDeadline(event, Date.parse(now));
    assert.equal(result.status, status);
    assert.deepEqual(result.entries, event.entries);
    if (status === "closed") assert.equal(result.closedAt, "2026-09-15T17:00:00.000Z");
  }
});

test("deadline uses Moscow creation date and preserves personal and completed events", () => {
  const event = { status: "open", createdAt: "2026-09-14T22:00:00Z" };
  assert.equal(applyRegistrationDeadline(event, Date.parse("2026-09-15T16:00:00Z")).status, "open");
  for (const source of [{ ...event, createdByPlayer: true }, { ...event, status: "settled" }, { ...event, status: "cancelled" }]) {
    assert.equal(applyRegistrationDeadline(source, Date.parse("2026-09-16T00:00:00Z")), source);
  }
});

test('home strip and event share the exact server registration deadline',()=>{
 const {homeState,publicState}=require('../lib/api-handlers/tournament-bet');
 const event={id:'tb_1',status:'open',createdAt:'2026-12-12T22:00:00Z',entries:[]};
 for(const summary of [homeState(event,[]),publicState(event,{},[])])
   assert.equal(summary.registrationEndsAt,Date.parse('2026-12-13T17:00:00Z'));
 assert.equal(homeState({...event,createdByPlayer:true},[]).registrationEndsAt,null);
});

test('home countdown uses elapsed time and removes the strip at zero',()=>{
 const fs=require('node:fs'),vm=require('node:vm');
 let now=0,tick;
 const label={},strip={dataset:{},setAttribute(){},querySelector(s){return s.includes('countdown')?label:s.includes('img')?null:{};}};
 const context={Date:{now:()=>now},document:{readyState:'loading',addEventListener(){},querySelector:s=>s==='[data-last-longer-strip]'?strip:null},
 window:{location:{},addEventListener(){},pokerTournamentBetMatchesHome:d=>d.status==='open',setInterval(fn,ms){if(ms===1000)tick=fn;return 1},clearInterval(){tick=null}}};
 vm.runInNewContext(fs.readFileSync(require.resolve('../app-tournament-bet.js'),'utf8').replace('  window.openTournamentBetModal = open;', 'window.draw=updateHomeButton;'),context);
 context.window.draw({id:'tb_1',status:'open',registrationEndsAt:3661000,bank:8300,stakePrice:100});
 assert.match(label.textContent,/01:01:01/);
 now=3660999;tick();assert.match(label.textContent,/00:00:01/);
 now++;tick();assert.equal(strip.hidden,true);assert.equal(tick,null);
});
