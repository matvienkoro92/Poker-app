const test = require("node:test");
const assert = require("node:assert/strict");
const vm = require("node:vm");
const fs = require("node:fs");
const refresh = require("../lib/api-handlers/auth-pwa-refresh");
const {signPwaSession, verifyPwaSessionToken} = require("../lib/poker-pwa-session");
const secret = "local-test-only";
process.env.TELEGRAM_BOT_TOKEN = secret;
const user = {id:123,sessionVersion:"7",sessionAccount:"ID123456",first_name:"Alex"};
async function send(token) {
  const res = {setHeader(){},status(s){this.statusCode=s;return this},json(d){this.data=d}};
  await refresh({method:"POST",body:{pwaSession:token}},res);
  return res;
}
test("renew only valid older credentials and retain account and version",async()=>{
  const old = signPwaSession(user,secret,600);
  const renewed = (await send(old)).data.token;
  assert.notEqual(renewed,old);
  assert.deepEqual(verifyPwaSessionToken(renewed,secret),verifyPwaSessionToken(old,secret));
  assert.equal((await send(renewed)).data.token,undefined);
  assert.equal((await send(old+"x")).statusCode,401);
  assert.equal((await send(signPwaSession(user,secret,-10))).statusCode,401);
});
function client(reply) {
  const calls = [], dialogs = [];
  const page = {
    token:"old", location:{origin:"https://club.test",href:"https://club.test/"},
    setTimeout,clearTimeout,AbortController,DOMException,URL,URLSearchParams,
    setInterval(){}, addEventListener(){},getElementById(){return null},
    body:{append(){}}, createElement(){
      return { setAttribute(){},querySelector(){return {after(){}}},querySelectorAll(){return [{},{}]},
        showModal(){this.open=true;dialogs.push(this)},close(){this.open=false} };
    },
    pokerApiAuthJsonBody:()=>({pwaSession:page.token}),
    pokerReadPwaTgSessionRecord:()=>({token:page.token,user}),
    pokerClearPwaAuthSessions(){page.token=""},
    pokerSavePwaTgSession(t){page.token=t},
    async fetch(input){
      calls.push(input);
      return reply(input);
    }
  };
  page.window=page.document=page;
  vm.runInNewContext(fs.readFileSync("app-network.js","utf8")+";this.gate=pokerPwaGate",page);
  return {page,calls,dialogs,request:(path="users")=>page.fetch("/api/"+path,{body:JSON.stringify({pwaSession:page.token})})};
}
const ok={status:200,ok:true,json:async()=>({ok:true})};
test("hold parallel profile, villa and deal requests behind one check",async()=>{
  let finish;
  const {request,calls,page}=client(url=>url.endsWith("refresh")?new Promise(r=>finish=r):ok);
  const batch=[request(),request("player-hall"),page.fetch("/api/promo/daily-poker/status?pwaSession=old")];
  assert.equal(calls.length,1);
  await page.fetch("/api/public");
  assert.equal(calls.length,2);
  finish({...ok,json:async()=>({ok:true,token:"renewed"})});
  await Promise.all(batch);
  await request("avatar");
  assert.equal(page.token,"renewed");
  assert.equal(calls.length,6);
});
for (const mode of ["session_invalid","session_revoked","offline","503","switched"]) {
  test("block private requests on "+mode,async()=>{
    const {page,request,calls,dialogs}=client(()=>{
      if(mode==="offline")throw Error("offline");
      if(mode==="503")return {status:503,json:async()=>({})};
      if(mode==="switched")page.token="another";
      return {status:401,json:async()=>({code:mode==="switched"?"session_invalid":mode})};
    });
    await assert.rejects(request("promo/daily-poker/play"),{name:"AbortError"});
    assert.equal(calls.length,1);
    assert.equal(page.token,mode==="switched"?"another":mode.startsWith("session_")?"":"old");
    assert.equal(dialogs.length,mode==="switched"?0:1);
  });
}
test("a later 401 rechecks once without replaying the action",async()=>{
  const {request,calls,dialogs,page}=client(url=>url.endsWith("refresh")?ok:{status:401});
  await request("raffles");
  assert.equal(calls.length,3);
  assert.equal(dialogs.length,1);
  assert.equal(page.token,"old");
});
