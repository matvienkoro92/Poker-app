const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

function fixture(botOk) {
  const calls = [];
  const mod = {exports:{}};
  const guardedFetch = async url => {
    const method = new URL(url).pathname.split('/').pop();
    calls.push(method);
    return {json:async()=>method === 'getChat' ? {ok:botOk,result:{id:123}} : {ok:true,result:{status:'left'}}};
  };
  vm.runInNewContext(fs.readFileSync(require.resolve('../lib/telegram-participation-gate'),'utf8'),{
    require:()=>({guardedFetch}),module:mod,process:{env:{}}
  });
  return {gate:mod.exports.checkTelegramParticipationGate,calls};
}

test('daily poker accepts non-subscribers without a Telegram channel lookup',async()=>{
  const {gate,calls}=fixture(true);
  const res=await gate('tg_123','test',{requireChannel:false});
  assert.equal(res.ok,true);
  assert.deepEqual(calls,['getChat']);
});

test('daily poker still requires Telegram and the bot without directing users to a channel',async()=>{
  const {gate,calls}=fixture(false);
  for(const [id,code] of [['mail_ID123456','TELEGRAM_REQUIRED'],['tg_123','BOT_REQUIRED']]){
    const res=await gate(id,'test',{requireChannel:false});
    assert.equal(res.code,code);
    assert.equal(res.channelUrl,undefined);
    assert.doesNotMatch(res.error,/канал/i);
    assert.equal(res.missingRequirements.length,1);
    assert.equal(res.missingRequirements[0].key,'bot');
  }
  assert.deepEqual(calls,['getChat']);
});

test('default raffle gate still checks channel membership',async()=>{
  const {gate,calls}=fixture(true);
  const res=await gate('tg_123','test',{channelHandle:'@club'});
  assert.equal(res.code,'CHANNEL_REQUIRED');
  assert.deepEqual(calls,['getChat','getChatMember']);
});
