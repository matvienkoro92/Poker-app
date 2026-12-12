'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const {observations, confirmed} = require('../lib/raffle-cash-seating');
test('only actual cash seats in the club count, never missing positions or tournaments', () => {
  const base = {deskName:'Classic',deskId:'7',blindAnnotation:'20/40',leagueId:'184691', playType:'NLH', pos:{pos1:'123',pos2:'0'}};
  assert.deepEqual(observations([base, {...base,deskName:'Кубок клуба',pos:{pos1:'456'}}, {...base, pos:null}, {...base,playType:'MTT',pos:{pos1:'456'}}, {...base,leagueId:'other',pos:{pos1:'789'}}], 100), [['HSET',require('../lib/raffle-cash-seating').KEY,'123',JSON.stringify({at:100,table:'Classic · 20/40 · №7'})]]);
});
test('seating evidence must follow issuance and survives leaving the table', () => {
  const winner = {winnerStatus:'ok',winnerStatusAt:'2026-10-09T10:00:00Z'};
  const issued = Date.parse(winner.winnerStatusAt);
  assert.equal(confirmed(winner,issued-1),false);
  assert.equal(confirmed(winner,JSON.stringify({at:issued+1,table:'Classic'})),'Classic');
  assert.equal(confirmed(winner,undefined),false);
  assert.equal(confirmed({...winner,winnerStatus:'fail'},issued+1),false);
  assert.equal(confirmed({...winner,winnerStatusAt:''},issued+1),false);
  assert.deepEqual(observations([],issued+100),[]);
});
const {decision, WINDOW_MS} = require('../lib/raffle-cash-seating');
const issuedAt = '2026-10-09T10:00:00Z';
const monitored = () => ({winnerStatus:'ok',cashSeatingMonitor:{status:'pending',issuedAt,userId:'123',amount:300}});
test('ten minute deadline, seat confirmation, incomplete snapshots and returned states', () => {
  const start = Date.parse(issuedAt);
  assert.equal(decision(monitored(),[],start+WINDOW_MS-1),'wait');
  assert.equal(decision(monitored(),[],start+WINDOW_MS),'wait');
  assert.equal(decision(monitored(),[{deskName:'Classic',deskId:'7',blindAnnotation:'20/40',leagueId:'184691',playType:'NLH',playerCount:0,pos:{}}],start+WINDOW_MS),'return');
  assert.equal(decision(monitored(),[{deskName:'Classic',deskId:'7',blindAnnotation:'20/40',leagueId:'184691',playType:'NLH',playerCount:2,pos:null}],start+WINDOW_MS),'wait');
  assert.equal(decision(monitored(),[{deskName:'Classic',deskId:'7',blindAnnotation:'20/40',leagueId:'184691',playType:'NLH',pos:{pos1:'123'}}],start+100),'seated');
  assert.equal(decision({...monitored(),winnerSeatStatus:'seated'},[],start+WINDOW_MS),'wait');
  const returning=monitored();returning.cashSeatingMonitor.status='returning';
  assert.equal(decision(returning,[],start+WINDOW_MS),'return');
  returning.cashSeatingMonitor.status='returned';
  assert.equal(decision(returning,[],start+WINDOW_MS),'done');
  assert.equal(decision({winnerStatus:'ok'},[],start+WINDOW_MS),'done');
});

test('reserved debit waits for its reconciliation window even after a later seating observation', () => {
  const winner = monitored();
  const next = Date.parse(issuedAt) + WINDOW_MS;
  Object.assign(winner.cashSeatingMonitor, {status:'returning', reconcileAfter:next});
  winner.winnerApiSeated = true;
  assert.equal(decision(winner, [], next - 1), 'wait');
  assert.equal(decision(winner, [], next), 'reconcile');
  assert.equal(require('../lib/raffle-cash-seating').needsFollowup(winner), true);
});
