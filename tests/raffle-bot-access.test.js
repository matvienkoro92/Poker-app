const test = require("node:test");
const assert = require("node:assert/strict");
const {recordAccess,botAccess} = require("../lib/raffle-bot-access");
const redis = require("../lib/redis");
const policy = require("../lib/telegram-group-policy");
const store = new Map();
async function run([[op,...args]]) {
  if(op==="EVAL"){
    const [,,key,id,value]=args;
    if((store.get(key+id)||"")<value)store.set(key+id,value);
    return [{result:1}];
  }
  assert.equal(op,"HGET");
  return [{result:store.get(args.join(""))||null}];
}
const calls=[];
redis.pipeline = run;
policy.guardedFetch = async url => {
  calls.push(url);
  assert.match(url,/getChatMember\?/);
  return {json:async()=>({ok:true,result:{status:"left"}})};
};
delete require.cache[require.resolve("../lib/raffle-bot-access")];
const {checkTelegramParticipationGate:check} = require("../lib/telegram-participation-gate");
const chat={id:123,type:"private"};
const message={chat,from:{id:123},date:1700000000};
test("private permission survives reopening; block overrides old grants and reordered events",async()=>{
  await recordAccess({update_id:1,message:{...message,write_access_allowed:{from_request:true}}},run);
  assert.equal(await botAccess(123,{allowed:false},run),true);
  assert.equal(await botAccess(456,{allowed:false},run),false);
  await recordAccess({update_id:3,my_chat_member:{chat,date:message.date+1,new_chat_member:{status:"kicked"}}},run);
  await recordAccess({update_id:2,message:{...message,text:"/start"}},run);
  assert.equal(await botAccess(123,{allowed:true,at:message.date},run),false);
  await recordAccess({update_id:4,message:{...message,date:message.date+2,text:"/start referral"}},run);
  assert.equal(await botAccess(123,null,run),true);
});
test("groups and other senders never grant access",async()=>{
  const fail=()=>assert.fail("unexpected write");
  await recordAccess({update_id:1,message:{...message,chat:{...chat,type:"group"},text:"/start"}},fail);
  await recordAccess({update_id:2,message:{...message,from:{id:456},text:"/start"}},fail);
});
test("verified permission satisfies only bot; refusal and different IDs do not",async()=>{
  for(const [id,allowed,missing] of [[456,true,["channel"]],[456,false,["bot","channel"]]]){
    const result=await check("tg_456","test",{raffleIdentity:{id,botWriteAccess:{allowed,at:message.date}}});
    assert.deepEqual(result.missing,missing);
  }
  assert.equal(calls.length,2);
});
test("only signed Telegram init data supplies a permission flag",()=>{
  const crypto=require("node:crypto");
  const {resolveTelegramIdentity}=require("../lib/resolve-telegram-auth");
  const params=new URLSearchParams({auth_date:String(Math.floor(Date.now()/1000)),user:JSON.stringify({id:456,allows_write_to_pm:true})});
  const secret=crypto.createHmac("sha256","WebAppData").update("test").digest();
  const digest=crypto.createHmac("sha256",secret).update([...params].map(pair=>pair.join("=")).join("\n")).digest("hex");
  params.set("hash",digest);
  const resolve=()=>resolveTelegramIdentity({query:{}},{initData:params.toString()},"test");
  assert.equal(resolve().botWriteAccess.allowed,true);
  params.set("user",JSON.stringify({id:789,allows_write_to_pm:true}));
  assert.equal(resolve(),null);
});
test("raffle waits for permission before querying channel", async()=>{
  calls.length=0;
  const identity={id:987,botWriteAccess:{allowed:false,at:123}};
  const opts={raffleIdentity:identity,botFirst:true,channelHandle:"@example"};
  assert.deepEqual((await check("tg_987","test",opts)).missing,["bot"]);
  assert.equal(calls.length,0);
  identity.botWriteAccess.allowed=true;
  assert.deepEqual((await check("tg_987","test",opts)).missing,["channel"]);
  assert.equal(calls.length,1);
});
