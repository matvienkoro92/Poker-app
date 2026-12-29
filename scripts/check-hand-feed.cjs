"use strict";
const assert = require("node:assert/strict");
const feed = require("../hand-feed-catalog");
const { analyze, rank } = require("../hand-feed-analysis").handFeedAnalysis;

// Verify the replay separately. The opponent's cards never enter the coach.
function checkReplay(hand) {
  const key = "Hand " + hand.number;
  const cards = (text,n) => {
    const list = text.split(" ");
    assert.equal(list.length,n,key);
    return list.map(card=>{
      assert.match(card,/^[2-9TJQKA][♣♦♥♠]$/,key);
      return "23456789TJQKA".indexOf(card[0]) + 13*"♣♦♥♠".indexOf(card[1]);
    });
  };
  const board = cards(hand.board,5), hero = cards(hand.hole,2);
  const villain = hand.enemy ? cards(hand.enemy,2) : [];
  assert.equal(new Set([...hero,...board,...villain]).size,7+villain.length,key+" duplicate card");
  if (villain.length) assert.equal(Math.sign(rank(hero.concat(board))-rank(villain.concat(board))),
    hand.outcome,key+" inconsistent showdown");
  // Only the four original cash replays use app-hand-feed.js for their questions.
  if (hand.story || !["cashBtnMulti","cashHuLimp","cashHuDeep3Bet","cashBbShort"].includes(hand.profile)) {
    assert.ok(hand.story?.hook?.trim() && hand.story?.discussion?.trim(),key+" missing story");
    assert.equal(hand.story.questions?.length,4,key+" missing questions");
    for (const q of hand.story.questions) assert.ok(q?.trim(),key+" missing question");
  }
  if (hand.coaching) {
    assert.equal(hand.spots?.length,4,key+" missing spots");
    assert.equal(hand.coaching.length,4,key+" missing coaching");
    for (const spot of hand.spots) for (const i of [0,1,2])
      assert.ok(spot?.[i]?.trim(),key+" missing advice, reason or range");
  }
}

// Run before shipping a catalog, including hands added after the initial 29.
function checkCatalog(c = feed) {
  const stats = { hands:c.hands.length, decisions:0, headsUp:0, sizes:0, maxStep:0 };
  const ids = new Set(), numbers = new Set();
  for (const hand of c.hands) {
    const id = hand.profile.toLowerCase();
    assert.ok(id.trim() && !ids.has(id), "Duplicate or empty hand " + id);
    assert.ok(Number.isInteger(hand.number) && hand.number>0 && !numbers.has(hand.number), "Invalid or duplicate number " + id);
    assert.ok(Number.isFinite(Date.parse(hand.startedAt)), "Invalid date " + id);
    numbers.add(hand.number);
    ids.add(id);
    checkReplay(hand);
    assert.equal(c.decisions(hand).length,4,id);
    const recorded = c.decisions(hand).map((d,phase)=>({
      phase,bit:d.options.indexOf(d.actual),size:["Рейз","Ставка"].includes(d.actual)?d.amount:null
    }));
    assert.equal(c.recapLesson(hand,recorded.slice(0,3)),null);
    const recap = c.recapLesson(hand,recorded);
    assert.ok(recap.summary.trim() && recap.personal.trim() && recap.focus.trim(),id);
    for (let phase=0; phase<4; phase++) {
      const key = "Hand " + hand.number + " / " + c.streets[phase];
      stats.decisions++;
      const { snapshot:s, pending:d } = c.position(id,phase);
      assert.ok(d.options.includes(d.actual),key+" recorded move unavailable");
      if (d.actual==="Колл") assert.equal(d.amount,s.call,key+" recorded call");
      if (["Рейз","Ставка"].includes(d.actual)) assert.ok(d.amount>=d.min && d.amount<=d.max,key+" recorded wager");
      const model = analyze(s);
      const base = c.evaluate(id,{phase,bit:0});
      const {recommended,target,band,sizedBit} = base;
      const example = {phase,bit:recommended,size:target};
      const lesson = c.explainDecision(id,example);
      assert.ok(lesson.read?.trim(),key+" missing public action context");
      if (base.sizedBit>=0) {
        const sizes=c.explainDecision(id,{phase,bit:base.sizedBit,size:d.max}).sizingText;
        assert.ok(sizes && !/NaN|undefined|Infinity/.test(sizes),key+" invalid sizing explanation");
      }
      assert.equal(lesson.recorded,recap.rows[phase].chosen,key+" recorded move changed");
      if (phase) {
        const boundary=hand.actions.map(a=>a[1]).lastIndexOf(94,c.checkpoints(hand)[phase]);
        assert.equal(lesson.opening,c.frame(hand,boundary).pot,key+" opening pot changed");
        assert.ok(lesson.history.includes(c.streets[phase-1]),key);
      }
      if (s.riverBehind) {
        assert.ok(s.phase===3 && s.active===3 && s.call>0,key);
        assert.ok(base.cases.every(z=>Number.isFinite(z.foldEV)&&Number.isFinite(z.callEV)),key);
        const roles=c.seatRoles(hand), players=c.frame(hand,c.checkpoints(hand)[phase]).players;
        const behind=players[roles.indexOf(s.riverBehind.seat)];
        const bettor=players[roles.indexOf(s.riverBehind.bettor)];
        assert.ok(!behind.fold && !behind.paid && behind.stack>=s.call && !bettor.fold &&
          bettor.paid===s.call && !players[0].paid,key+" expected a checked player facing a full river bet");
      }
      assert.ok(lesson.personal,key + " missing lesson or alternative");
      assert.ok(lesson.detail?.trim() && !lesson.detail.startsWith("По трём сценариям"),key + " missing explanation for changed move");
      assert.equal(c.grade(id,example),100,key);
      assert.deepEqual(s.board,phase ? hand.board.split(" ").slice(0,phase+2) : [],key);
      if (s.mode === "mtt") {
        assert.ok(lesson.context,key);
        if (s.payouts != null) {
          assert.equal(s.payouts.length,hand.dealt,key);
          assert.ok(s.payouts.every((p,i)=>Number.isFinite(p)&&p>=0&&(!i||s.payouts[i-1]>=p)),key);
        }
      }
      if (!phase && !s.opened) assert.doesNotMatch(lesson.alternative,/против широкого открытия/i,key);
      if (phase && s.active===2) {
        stats.headsUp++;
        assert.ok(model.scenarios.every(item=>item.exact),key);
        assert.equal(lesson.profiles.length,3,key+" missing opponent guidance");
        for (const [i,c] of base.cases.entries()) {
          assert.ok(lesson.profiles[i].move.startsWith(c.best.label),key);
          if (c.best.target!=null) assert.ok(c.best.target>=d.min && c.best.target<=d.max,key);
        }
        if (base.sensitive) assert.equal(lesson.confidence,"Пограничная ситуация",key);
      }
      const check = (bit,size) => {
        const r = c.evaluate(id,{phase,bit,size});
        if (!Number.isInteger(r.points) || r.points<0 || r.points>100 ||
            r.recommended!==recommended || r.target!==target) assert.fail(key+" inconsistent score");
        if ((r.points===100)!==r.within)
          assert.fail(key + " full credit outside the recommended move");
        if (r.delayedCredit) assert.ok(phase<3 && !s.call && d.options[bit]==="Чек" && r.points===65 && r.delayedCheck,key);
        if (r.source==="hybrid" && r.cases.every(z=>z.gap>=0) &&
            (r.supported || r.gap>=.25 && r.points>=65 && !r.delayedCredit))
          assert.fail(key+" unjustified alternative credit");
        if (r.source==="hybrid" && r.cases.every(z=>z.gap < -.000001*s.bb))
          assert.fail(key+" another legal move beats the reference in every profile");
        return r.points;
      };
      for (let bit=0;bit<d.options.length;bit++) if (bit!==sizedBit) check(bit,null);
      if (sizedBit<0) continue;
      const display = n=>(n/s.bb).toLocaleString("ru-RU",{useGrouping:false,maximumFractionDigits:2});
      const quick = d.raise ? [d.min,Math.round(d.high*2.5),d.high*3,d.high*4]
        : [3,2,4/3,1].map(f=>Math.round(d.pot/f));
      for (const n of [d.min,d.max,...quick,target,...(band||[])]) {
        if (n==null || n<d.min || n>d.max) continue;
        const typed = c.sizeFromBB(id,phase,display(n));
        assert.ok(typed>=d.min && typed<=d.max,key+" inaccessible "+display(n));
        assert.equal(check(sizedBit,typed),check(sizedBit,n),key+" button vs field");
      }
      if (band) {
        const endpoints = lesson.preferred.match(/\d+(?:,\d+)?/g);
        for (const text of endpoints) assert.equal(check(sizedBit,c.sizeFromBB(id,phase,text)),100,key+" "+text);
      }
      let last;
      for (let tick=Math.round(d.min*100/s.bb);tick<=Math.round(d.max*100/s.bb);tick++) {
        const size = c.sizeFromBB(id,phase,tick/100);
        if (size==null) assert.fail(key+" cannot type "+tick/100);
        const points = check(sizedBit,size);
        if (band && size>=band[0] && size<=band[1] && points!==100) assert.fail(key+" within band");
        if (last!=null) {
          const change = Math.abs(points-last);
          stats.maxStep = Math.max(stats.maxStep,change);
          if (change>5) assert.fail(key+" score cliff at "+tick/100+" BB");
        }
        last = points;
        stats.sizes++;
      }
    }
  }
  return stats;
}
module.exports = {checkCatalog};
if (require.main === module) console.log("Hand feed",checkCatalog());
