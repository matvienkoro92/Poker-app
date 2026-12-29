const test = require("node:test");
const assert = require("node:assert/strict");
const {hands, position, evaluate, explainDecision, decisions, gradeLabels} = require("../hand-feed-catalog");

test("Coaching follows the actual choice, public cards and legal sizes on every street", () => {
  for (const hand of hands) {
    const id = hand.profile.toLowerCase();
    for (const [phase, d] of decisions(hand).entries()) {
      const key = hand.number + "/" + phase;
      const {snapshot:s} = position(id, phase);
      const ref = evaluate(id,{phase,bit:0});
      const top = {phase, bit:ref.recommended, size:ref.target};
      assert.equal(evaluate(id,top).points,100,key);
      const messages = new Set();
      for (const [bit, move] of d.options.entries()) {
        const sizes = bit !== ref.sizedBit ? [null] : new Set([d.min,d.max,ref.range?.preferredMin,
          ref.range?.preferredMax,ref.target,ref.upper,Math.round((d.min+d.max)/2)].filter(Number.isInteger));
        for (const size of sizes) {
          const answer = {phase,bit,size};
          const result = evaluate(id,answer);
          const lesson = explainDecision(id,answer,result);
          assert.equal(result.recommended,ref.recommended,key);
          assert.equal(result.target,ref.target,key);
          assert.ok(gradeLabels[result.points],key);
          assert.ok(lesson.chosen.startsWith(move),key);
          assert.ok(lesson.preferred.startsWith(d.options[ref.recommended]),key);
          assert.equal(lesson.situation,phase ? hand.board.split(" ").slice(0,phase+2).join(" ") : "Префлоп");
          assert.equal(lesson.cards,hand.hole);
          for (const field of ["short","gradeReason","reason","detail","alternative","takeaway"]) {
            assert.ok(lesson[field]?.trim(),key+" "+field);
            assert.doesNotMatch(lesson[field],/undefined|NaN|Infinity/,key);
          }
          if (bit === ref.sizedBit) assert.ok(lesson.chosen.includes("ББ"));
          if (result.source === "hybrid") {
            const baseline = evaluate(id,top);
            result.cases.forEach((c,i) => {
              assert.ok(Math.abs(c.recommendedEv-baseline.cases[i].chosen.ev)<1e-6,key);
            });
            if (result.points === 100)
              assert.ok(!result.cases.every(c => c.loss > .10*s.pot),key);
            if (result.points < 65 && result.allowed)
              assert.ok(result.cases.filter(c => c.chosen.ev > c.recommendedEv + .10*s.pot).length < 2,key);
          }
          messages.add(lesson.short);
        }
      }
      assert.ok(messages.size>=d.options.length,key);
    }
  }
});

test("Hand 19 turn compares a 22 BB bet to checking, including the displayed EV difference", () => {
  const id="pick19108", {snapshot:s}=position(id,2);
  const bet={phase:2,bit:1,size:22*s.bb};
  const r=evaluate(id,bet);
  assert.equal(r.points,30);
  assert.equal(evaluate(id,{phase:2,bit:0}).points,100);
  assert.equal(explainDecision(id,bet).preferred,"Чек");
  assert.match(explainDecision(id,bet).assessment,/10,62 ББ/);
  assert.ok(r.cases.every(c=>c.recommendedEv>c.chosen.ev));
});

test("Different turn answers lead to the same recorded river and available pot",()=>{
  const id="pick539";
  for (const [bit,size] of [[0,null],[1,null],[2,position(id,2).pending.amount]]) {
    const lesson=explainDecision(id,{phase:2,bit,size});
    assert.equal(lesson.recorded,"Рейз до 27,75 ББ");
    const river=explainDecision(id,{phase:3,bit:1});
    assert.match(river.history,/27,75 ББ, SB — колл 23,13 ББ.*64,75 ББ.*43,17 ББ/);
    assert.equal(river.pot,"95,06 ББ");
    assert.equal(river.recorded,"Колл 30,31 ББ");
    assert.doesNotMatch(JSON.stringify(river),/J♣ 4♣/);
  }
});

test("River with action behind, deferred value and a value bet crossover",()=>{
  const id="pick2161", call={phase:3,bit:1};
  const r=evaluate(id,call), bb=position(id,3).snapshot.bb;
  assert.equal(r.recommended,0);
  assert.equal(r.points,65);
  assert.equal((r.cases[1].foldEV/bb).toFixed(2),"-0.82");
  assert.equal((r.cases[1].callEV/bb).toFixed(2),"-25.72");
  assert.ok(r.cases[2].foldEV>0 && r.cases[2].callEV<0);
  assert.equal(evaluate("cashbtnmulti",{phase:2,bit:0}).delayedCredit,true);
  assert.equal(evaluate("mtttwotables",{phase:2,bit:0}).points,65);
  const {snapshot:s,pending:d}=position("mttfinalfive",2);
  const e=require("../hand-feed-analysis").handFeedAnalysis;
  const size=13.75*s.bb;
  const row=e.compare(s,{...d,size},e.analyze(s)).rows.find(v=>v.target===size);
  assert.equal((row.minCall*100).toFixed(1),"83.1");
});

test("Personal feedback follows the answer while the replay and showdown stay fixed",()=>{
  const c=require("../hand-feed-catalog"), hand=hands.find(h=>h.number===23);
  const a=[1,1,1,1].map((bit,phase)=>({phase,bit}));
  const call=c.recapLesson(hand,a);
  assert.equal(call.keyPhase,3);
  assert.equal(call.rows[3].points,65);
  assert.match(call.rows[3].read,/колла крупного рейза/);
  assert.match(call.personal,/Первые три/);
  a[2]={bit:2,size:position("pick539",2).pending.amount};
  const raise=c.recapLesson(hand,a);
  assert.equal(raise.keyPhase,2);
  assert.match(raise.personal,/30,31 ББ/);
  assert.equal(raise.rows[3].history,call.rows[3].history);
  assert.equal(raise.summary,call.summary);
  assert.notEqual(raise.personal,call.personal);
  a[2]={bit:1}; a[3]={bit:0};
  assert.equal(c.recapLesson(hand,a).keyPhase,null);
  assert.match(explainDecision("pick24234",{phase:3,bit:1}).warning,/сильно зависит/);
});

test("A covering bet leaves chips behind, even when calling commits Hero's stack",()=>{
  for (const hand of hands) {
    const id=hand.profile.toLowerCase(), {snapshot:s,replay}=position(id,3);
    if (replay.remaining==null) continue;
    assert.equal(s.call,s.stacks[0]);
    assert.match(replay.history,/Колл на весь стек Хиро/);
    if (replay.remaining===0) {
      assert.match(replay.history,/олл-ин/);
      continue;
    }
    const v=explainDecision(id,{phase:3,bit:1});
    for (const part of [v.history,v.read,v.detail,v.alternative,v.takeaway,v.warning,hand.story?.questions[3]])
      assert.doesNotMatch(part||"",/олл-ин|пуш|ва-банк/i,id);
  }
  const v=explainDecision("pick539",{phase:3,bit:1});
  assert.match(v.history,/ставка 43,17 ББ.*У SB осталось 6,52 ББ.*Хиро — 30,31 ББ/);
  assert.equal((v.reason+v.warning).split("24,2%").length,2);
  assert.doesNotMatch(v.concise,/Агрессивный/);
});
