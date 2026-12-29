"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const feed = require("../hand-feed-catalog");
const engine = require("../hand-feed-analysis").handFeedAnalysis;
const { validate, createStore } = require("../lib/hand-feed-store");
const { periodStorage, compileHand, pinnedGrade } = require("../lib/hand-feed-period");
const { checkCatalog } = require("../scripts/check-hand-feed.cjs");

const hand = n => feed.hands.find(h=>h.number===n);
const idOf = n => hand(n).profile.toLowerCase();
function result(n,phase,bit,bb) {
  const id = idOf(n);
  const size = bb == null ? null : feed.sizeFromBB(id,phase,bb);
  const a = {phase,bit,size,ms:1500};
  const r = feed.evaluate(id,a);
  assert.equal(validate(id,a).grade,r.points);
  return {...r,ui:feed.explainDecision(id,a,r)};
}

test("Displayed limits, input, server and rating share the same BB precision",()=>{
  for (const [n,j,bit,amount] of [[2,1,1,"2,72"],[2,2,1,"1.79"],[3,3,1,"8,28"],
    [5,3,1,"54.18"],[6,1,2,"18,25"],[6,2,1,"3,80"],[19,1,1,"10,39"]]) {
    const id = idOf(n), r = result(n,j,bit,amount);
    if (!r.revised) assert.equal(r.points,100);
    assert.equal(r.points,feed.grade(id,{phase:j,bit,size:Math.round(Number(amount.replace(",","."))*feed.position(id,j).snapshot.bb)}));
    assert.equal(r.points,pinnedGrade(compileHand(id),j,{bit,size:r.size}));
  }
  const exact = result(6,1,2,"18,25");
  assert.equal(exact.points,100);
  assert.equal(exact.size,1459999);
  assert.equal(exact.ui.preferred,exact.ui.chosen);
  assert.match(exact.ui.takeaway,/AQ и AK/);
  assert.equal(result(6,1,2,"18,24").points,99);
  assert.equal(result(6,1,2,"18,26").points,99);
  for (const [n,j,v] of [[3,2,"7,88"],[6,1,"6.08"]])
    assert.equal(feed.sizeFromBB(idOf(n),j,v),feed.position(idOf(n),j).pending.min);
  for (const str of ["18.251","-2","Infinity","1e1","","0","10000000"])
    assert.equal(feed.sizeFromBB(idOf(6),1,str),null);
});

test("Suit order preserves legal hands and blockers, malformed input fails loudly",()=>{
  const {snapshot:s} = feed.position(idOf(27),3);
  const canonical = s.ranges.replace("5d6h","6h5d").replace("3d8s","8s3d").replace("2d7s","7s2d");
  const stats = ranges=>engine.analyze({...s,ranges}).scenarios.map(x=>[x.combos,x.value]);
  assert.deepEqual(stats(s.ranges),stats(canonical));
  assert.deepEqual(stats(s.ranges),[[5,0],[9,4/9]]);
  assert.deepEqual(stats("2s2c | 2c2s 5d6h 6h5d Jd9h"),stats("2c2s | 6h5d"));
  assert.deepEqual(stats("AA | KTs"),stats("AA | TKs"));
  for (const invalid of ["AK | Xx","AK | 2d2d","AK | KK | QQ","AA | AA","AK | Jd2h"])
    assert.throws(()=>stats(invalid));
  const call = result(27,3,1);
  assert.equal(call.cases[0].best.label,"Колл");
  assert.equal(call.points,100);
  assert.match(result(27,2,0).ui.detail,/5♦/);
});

test("Flop equity counts every legal turn and river, with no sample cutoffs",()=>{
  const {snapshot:s} = feed.position(idOf(5),1);
  const {scenarios} = engine.analyze(s);
  assert.deepEqual(scenarios.map(x=>x.total),[29700,95040]);
  for (const x of scenarios) assert.equal(x.total,x.combos*45*44/2);
  assert.ok(result(5,1,2,75).points>65);
  assert.ok(Math.abs(result(5,1,2,78.46).points-result(5,1,2,78.47).points)<=1);
  const {snapshot:flop} = feed.position(idOf(6),1);
  assert.equal(engine.analyze({...flop,ranges:"6d6s | 6h6d"}).scenarios[0].exact,true);
});

test("An identical recommended line is compared in all profiles, including a split opinion",()=>{
  const call = result(23,2,1);
  assert.equal(call.points,100);
  assert.equal(call.ui.preferred,"Колл 4,63 ББ");
  assert.equal(call.spread,true);
  assert.match(call.ui.detail,/две пары/);
  for (const amount of [14,15]) {
    const raise = result(23,2,2,amount);
    assert.ok(raise.points<100);
    assert.ok(raise.cases.every((z,i)=>z.chosen.ev<z.recommendedEv && z.recommendedEv===call.cases[i].chosen.ev));
  }
  const fold = result(22,3,0);
  assert.ok(fold.points>=65);
  assert.match(fold.ui.assessment,/Осторожный/);
  assert.match(fold.ui.detail,/45 из 72/);
  assert.match(result(29,3,1).ui.detail,/AQ, KQ и QJ/);
  const scores = [12,13,15].map(x=>result(6,2,1,x).points);
  assert.deepEqual(scores,[...scores].sort((a,b)=>a-b));
});

test("Adding plausible draws cannot reinstate a bet beaten by checking in all profiles",()=>{
  const id = idOf(19), {snapshot:s,pending:d}=feed.position(id,2);
  const a = {phase:2,bit:1,size:44000};
  const scores = [];
  for (const extra of [""," AhQh QhJh JhTh AhTh"," AhQh QhJh JhTh AhTh Ah8h"]) {
    const r=engine.evaluate({...s,ranges:s.ranges+extra},d,feed.guidance[id][2],a);
    assert.equal(r.recommended,0);
    assert.ok(r.cases.every(c=>c.chosen.ev<c.recommendedEv));
    assert.ok(r.points<65);
    scores.push(r.points);
  }
  assert.ok(Math.abs(scores[2]-scores[1])<10);
});

test("Every decision has its own lesson, relevant condition and explicit tournament basis",()=>{
  for (const h of feed.hands) for(let phase=0;phase<4;phase++) {
    const r=result(h.number,phase,0);
    assert.ok(r.ui.personal);
    if (!phase && [1,9,17,27,28].includes(h.number))
      assert.doesNotMatch(r.ui.alternative,/широкого открытия/);
    if (h.mode==="mtt") assert.match(r.ui.context,/ICM/);
  }
  for (const n of [12,22]) {
    const r=result(n,3,1);
    assert.ok(r.headsUp);
    assert.ok(r.cases.every(c=>Number.isFinite(c.icmDelta) && Math.sign(c.icmDelta)===Math.sign(c.chosen.ev)));
  }
  assert.equal(result(23,3,1).usePrizes,false);
});

test("A new mixed-case hand with four inline lessons passes the same gate, including prize information",()=>{
  // Synthetic exercise, no changes to the archive or actual prize data.
  const source=hand(27);
  const synthetic={...source,profile:"FutureExample",number:Math.max(...feed.hands.map(h=>h.number))+1,
    startedAt:"2030-01-01T18:00:00+03:00",hole:"J♦ 6♠",remainingPayouts:[100,80,60,35,25,15,10],
    coaching:["ADE","DAC","AB","DA"].map((tiers,i)=>({
      tiers, sizes:[null,null,[.2,.5],null][i],takeaway:"Вывод "+i,alternative:"Условие "+i
    }))};
  const c=feed.createCatalog([synthetic]);
  const id="futureexample";
  assert.equal(c.hands[c.order[0]],synthetic);
  assert.equal(c.hands.length,feed.hands.length+1);
  const r=c.evaluate(id,{phase:3,bit:1});
  assert.equal(r.usePrizes,true);
  assert.ok(r.cases.every(z=>Number.isFinite(z.icmDelta)));
  assert.match(c.explainDecision(id,{phase:3,bit:1}).context,/ICM по/);
  assert.equal(checkCatalog({...c,hands:[synthetic]}).decisions,4);
  const broken=structuredClone(synthetic);
  broken.coaching[0].takeaway="";
  const invalid=feed.createCatalog([broken]);
  assert.throws(()=>checkCatalog({...invalid,hands:[broken]}),/missing lesson/);
  for (const [changes,message] of [
    [{story:null},/missing story/],
    [{enemy:synthetic.hole},/duplicate card/],
    [{outcome:1},/inconsistent showdown/],
  ]) {
    const bad={...synthetic,...changes};
    assert.throws(()=>checkCatalog({...feed.createCatalog([bad]),hands:[bad]}),message);
  }
});

test("The first period rubric wins across instances, and scores are looked up at BB precision",async()=>{
  const db=new Map();
  const run=async (...cmds)=>cmds.map(([op,key,field,value])=>{
    const f=key+"|"+field;
    if(op==="HGET")return db.get(f)??null;
    if(op==="HSETNX"){if(db.has(f))return 0;db.set(f,value);return 1}
    if(op==="HKEYS")return [];
    throw Error(op);
  });
  const a=periodStorage(run,"test:"),b=periodStorage(run,"test:");
  const id=idOf(6), period={start:5};
  const pinned=compileHand(id);
  pinned[1].bands=[600,22];
  await run(["HSETNX","test:rules:5",id,JSON.stringify(pinned)]);
  await a.start(period,[id]);
  const input={bit:2,size:1460000};
  assert.equal(pinnedGrade(await b.pin(period,id),1,input),22);
  assert.equal(pinnedGrade(await a.pin({start:6},id),1,input),100);
});

test("The answer handler saves the pinned grade regardless of client points or a newer lesson",async t=>{
  const now=Date.parse("2027-01-05T12:00:00+03:00");
  const monday=Date.parse("2027-01-04T00:00:00+03:00");
  t.mock.method(Date,"now",()=>now);
  const id=idOf(6), rubric=compileHand(id);
  rubric[1].bands=[600,61];
  const redis={hashPairsToObject:r=>r,pipeline:async cmds=>cmds.map(([op,k,...args])=>{
    if(op==="HGETALL")return {result:{}};
    if(op==="HGET"){
      assert.equal(k,"poker_app:hands:v1:rules:"+monday);
      assert.equal(args[0],id);
      return {result:JSON.stringify(rubric)};
    }
    if(op==="EVAL"){
      const a=JSON.parse(args.at(-2));
      assert.deepEqual(a,{at:now,bit:2,pick:"Рейз",size:1459999,ms:600,coach:false,grade:61,period:monday});
      return {result:JSON.stringify({answers:[{bit:1,coach:true},a]})};
    }
    throw Error(op);
  })};
  const body={id,action:"answer",phase:1,bit:2,size:feed.sizeFromBB(id,1,"18,25"),ms:600,grade:99};
  assert.equal(feed.grade(id,body),100);
  const response=await createStore(redis)("player",false,body);
  assert.equal(response.record.answers[1].grade,61);
});

test("The weekly job rejects public or wrong-method calls without touching storage",async()=>{
  const handler=require("../lib/api-handlers/cron-hand-feed-period");
  const res={setHeader(){},status(code){this.code=code;return this},json(x){return x}};
  for(const [method,expected] of [["GET",403],["POST",405]]){
    const body=await handler({method,headers:{}},res);
    assert.equal(res.code,expected);
    assert.deepEqual(body,{ok:false});
  }
});

test("A closed table survives a cold start, changed profiles, scores and prize eligibility",async t=>{
  const now=Date.parse("2027-01-05T12:00:00+03:00"),at=now-4*86400000;
  t.mock.method(Date,"now",()=>now);
  let live=true, reads=0;
  const db=new Map(), participants=["a","b","c","d","e"];
  const redis={hashPairsToObject:r=>r,pipeline:async cmds=>cmds.map(([op,k,...args])=>{
    if(op==="GET")return {result:db.get(k)??null};
    if(op==="SET"){assert.equal(args[1],"NX");if(db.has(k))return {result:null};db.set(k,args[0]);return {result:"OK"}}
    if(op==="ZRANGE"){reads++;return {result:participants}}
    if(op==="HMGET")return {result:args.map(()=> k.endsWith("profiles")?JSON.stringify({gameExperience:live?5500:0}):k.endsWith("bound_at")?1:"123456")};
    if(op==="HGETALL"){
      const i=participants.indexOf(k.split(":").at(-1));
      return {result:Object.fromEntries([16,17,18,19,20].map(n=>[idOf(n),JSON.stringify({answers:Array.from({length:4},()=>({at,bit:0,grade:live?100-i:0}))})]))};
    }
    throw Error(op);
  })};
  const read=()=>createStore(redis,async ids=>ids)("d",false,{action:"leaderboard",previous:true});
  const first=await read();
  assert.equal(first.mine.rank,4);
  assert.equal(first.mine.ticket,500);
  live=false;
  assert.deepEqual(await read(),first);
  assert.equal(reads,1);
  assert.equal(db.size,1);
  assert.ok(![...db.values()][0].includes("answers"));
});

test("Overbets price out weaker calls instead of triggering a score ceiling",()=>{
  for (const [n,phase,bit,x] of [[4,2,1,96.7],[6,1,2,35]]) {
    const large=result(n,phase,bit,x);
    const ref=feed.evaluate(idOf(n),{phase,bit,size:large.target});
    assert.ok(large.points>0 && large.points<65);
    assert.ok(large.cases.every((c,i)=>c.chosen.fold>ref.cases[i].chosen.fold && c.gap>0));
    assert.match(large.ui.risk,/чаще пасуют/);
  }
  const big=result(13,1,2,102.55);
  assert.ok(big.target>big.upper);
  assert.equal(big.points,100);
  assert.equal(result(3,3,1,3.3).points,99);
});

test("A move losing against every profile receives no opponent bonus",()=>{
  for(const [n,phase,bit,x,points] of [[11,3,0,null,38],[23,2,2,15,42],[24,2,2,6.3,30]]){
    const r=result(n,phase,bit,x);
    assert.ok(r.cases.every(c=>c.gap>0));
    assert.equal(r.points,r.basePoints);
    assert.equal(r.points,points);
  }
  const read=result(22,3,0);
  assert.ok(read.supported && read.cases.some(c=>c.name===read.nearest && c.gap<0));
});

test("Profile guidance and stability reflect the current decision",()=>{
  const call=result(23,2,1);
  assert.deepEqual(call.ui.profiles.map(p=>p.move),["Пас","Колл 4,63 ББ","Рейз до 9,25 ББ"]);
  assert.equal(call.ui.confidence,"Зависит от соперника");
  assert.equal(result(6,1,2,18.25).ui.confidence,"Уверенное решение");
  const river=result(27,3,1);
  assert.ok(river.sensitive);
  assert.equal(river.ui.confidence,"Пограничная ситуация");
  const {snapshot:s,pending:d}=feed.position(idOf(27),3);
  const extra=engine.evaluate({...s,ranges:s.ranges.replace("|","AdTs |")},d,feed.guidance[idOf(27)][3],{phase:3,bit:1});
  assert.ok(river.cases[0].chosen.ev>0 && extra.cases[0].chosen.ev<0);
  assert.equal(extra.cases[0].best.label,"Пас");
});
