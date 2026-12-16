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
test("only explicit credential rejection opens login",async()=>{
  const listeners = {};
  let token="original", prompts=0, response;
  const window={addEventListener(k,f){listeners[k]=f},setInterval(){},alert(){prompts++},__pokerShowLoggedOutState(){}};
  const source=fs.readFileSync("app-pwa-auth-restore.js","utf8");
  vm.runInNewContext(source,{window,document:window,getApiBase:()=>"",
    pokerApiAuthJsonBody:()=>({pwaSession:token}),pokerReadPwaTgSessionRecord:()=>({token,user}),
    pokerClearPwaAuthSessions(){token=""},pokerSavePwaTgSession(t){token=t},
    pokerFetchWithTimeout:async()=>response()});
  const check=listeners["poker-pwa-unauthorized"];
  response=()=>{throw Error("offline")};
  await check();
  assert.equal(token,"original");
  response=()=>({status:503,json:()=>({code:"session_invalid"})});
  await check();
  assert.equal(token,"original");
  response=()=>({status:200,ok:true,json:()=>({ok:true,token:"new"})});
  await check();
  assert.equal(token,"new");
  response=()=>({status:401,json:()=>({code:"session_revoked"})});
  const pending=check();
  token="another";
  await pending;
  assert.equal(token,"another");
  await check();
  assert.equal(token,"");
  assert.equal(prompts,1);
});
