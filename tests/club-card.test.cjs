const test = require("node:test");
const assert = require("node:assert/strict");
const vm = require("node:vm");
const fs = require("node:fs");
const {createRequire} = require("node:module");

function load(file,mocks) {
  const path = require.resolve(file);
  const local = createRequire(path);
  const module = {exports:{}};
  vm.runInNewContext(fs.readFileSync(path,"utf8"),{module,require:id=>mocks[id]||local(id),console,process});
  return module.exports;
}

test("card reads are scoped to the member, and editing preserves the issue date",async()=>{
  const db = new Map(), numbers = new Map();
  let level = 0;
  const {card,validLook} = load("../lib/club-card",{
    "./redis":{pipeline:async commands=>commands.map(([op,key,id,hash,account])=>{
      if (op!=="EVAL") return {result:db.get(key+id)};
      assert.match(key,/club-card-serial-v1/);
      if (!numbers.has(account)) numbers.set(account,numbers.size+1);
      return {result:numbers.get(account)};
    })},
    "./redis-atomic":{atomicWrite:async commands=>{
      for (const [op,key,id,value] of commands) {
        if (op==="HSETNX" && db.has(key+id)) continue;
        db.set(key+id,value);
      }
    }},
    "./club-social":{memberProfile:async id=>({name:db.get("names"+id),level})}
  });
  const look={character:"waaar",outfit:"quiet-grinder"};
  const names=[["HSET","names","ID123456","Алекс"]];
  assert.equal(validLook({...look,outfit:"../bad"}),false);
  await assert.rejects(card("ID123456",{...look,character:"unknown"},names));
  assert.equal(db.size,0);
  const first=await card("ID123456",look,names);
  assert.equal(first.name,"Алекс");
  assert.equal(await card("ID000001"),null);
  level=8;
  const next=await card("ID123456",{...look,outfit:"old-school"},names);
  assert.equal(first.joined,next.joined);
  assert.equal(next.level,8);
  assert.equal(next.outfit,"old-school");
  assert.equal(next.number,"000001");
  assert.equal(next.number,first.number);
  assert.equal((await card("ID000001",look,[["HSET","names","ID000001","Катя"]])).number,"000002");
  assert.equal((await card("ID123456")).number,first.number);
  const updated=await card("ID123456",{version:2},names);
  assert.equal(updated.number,first.number);
  assert.equal(updated.joined,first.joined);
  assert.equal(updated.outfit,next.outfit);
  const fresh=await card("ID000002",{version:2},[["HSET","names","ID000002","Лена"]]);
  assert.equal(fresh.name,"Лена");
  assert.equal(fresh.number,"000003");
  assert.equal(fresh.outfit,undefined);
});

test("first Telegram registration records eligibility in the password transaction only once",async()=>{
  let writes;
  const {consumePasswordCode}=load("../lib/password-code",{
    "./redis":{pipeline:async()=>[{result:JSON.stringify({code:"123456",userId:"tg_9"})},{},{}]},
    "./redis-atomic":{atomicWrite:async commands=>{writes=commands}},
    "./account-password":{validatePassword:password=>({ok:true,password}),ACCOUNT_PASSWORDS_KEY:"passwords",SESSION_VERSIONS_KEY:"sessions"}
  });
  for(const firstTelegramLogin of [false,true]){
    await consumePasswordCode({codeKey:"code",code:"123456",userId:"tg_9",accountId:"ID123456",firstTelegramLogin,password:"example-test"});
    assert.equal(writes.some(([op,key,id])=>op==="HSETNX"&&key==="poker_app:telegram_login_at"&&id==="ID123456"),firstTelegramLogin);
  }
});

test("card action uses only the authenticated account and never accepts a guest",async()=>{
  let signedIn = true;
  const handle=load("../lib/api-handlers/users",{
    "../resolve-telegram-auth":{resolveTelegramIdentity:()=>signedIn?{id:9}:null,memberIdFromIdentity:()=>"tg_9"},
    "../guest-member-id":{guestMemberIdFromDeviceId:()=>"guest_device"},
    "../api-auth":{isAdminIdentity:()=>false},
    "../redis":{isConfigured:()=>true},
    "../account-id":{ensureDtIdForUserId:async id=>id==="tg_9"?"ID123456":null},
    "../club-card":{card:async number=>({number})}
  });
  const req={method:"POST",query:{},body:{action:"club-card",accountId:"ID111111"}};
  const res={setHeader(){},status(code){this.code=code;return this},json(data){this.data=data}};
  await handle(req,res);
  assert.equal(res.data.card.number,"ID123456");
  signedIn=false;
  await handle(req,res);
  assert.equal(res.code,401);
});
