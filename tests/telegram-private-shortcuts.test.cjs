'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const {createRequire} = require('node:module');
const club = require('../lib/telegram-club-commands');
const shortcuts = require('../lib/telegram-private-shortcuts');
const deposit = require('../lib/telegram-player-deposit');

const message = text => ({message:{message_id:7, text, from:{id:42}, chat:{type:'private', id:42}}});
const routes = {
  pulse:['старт','начать','меню'], download:['скачать','ссылка','установить'],
  'club-id':['id клуба','айди','номер клуба'], 'player-deposit':['деп','пополнить','депозит'],
  'player-withdrawals':['вывод','вывести'], 'player-bonus-balance':['баланс','деньги'],
  'schedule:0':['расписание','турниры'], freeroll:['фриролл','бесплатник'],
  'cash:0':['кеш','кэш'], menu:['столы','игра'], offers:['бонусы','акции'],
  rakeback:['рейкбек'], hands:['раздачи'], manager:['оператор','менеджер'],
  'login-help':['не могу зайти'], 'join-help':['как вступить'], 'next-step':['что делать дальше'],
};
test('plain private shortcuts match the whole message and no extra words', () => {
  for (const [action, aliases] of Object.entries(routes)) {
    for (const text of aliases) {
      assert.equal(club.command(message('  '+text.toUpperCase()+'  ')), action, text);
      for (const phrase of ['подскажите '+text, text+' не работает', text+'?',text+'\nпожалуйста']) {
        assert.equal(club.command(message(phrase)), null, phrase);
        assert.equal(deposit.command(message(phrase)), false, phrase);
      }
      const group = message(text);
      group.message.chat = {type:'supergroup',id:-123};
      assert.equal(shortcuts.command(group.message), null);
    }
  }
  for(const text of ['деп 1000','депозит1000','пополнить 2 000 ₽','/деп 1500'])
    assert.equal(club.command(message(text)), 'player-deposit');
  assert.equal(club.command(message('депозит 1000 не пришёл')), null);
});
test('freeroll from the club schedule rolls to tomorrow at start time in Moscow', () => {
  assert.match(shortcuts.nextFreeroll(new Date('2026-12-31T15:59:59Z')), /31 декабря, 19:00 МСК/);
  assert.match(shortcuts.nextFreeroll(new Date('2026-12-31T16:00:00Z')), /1 января, 19:00 МСК/);
});
test('next step distinguishes new, signed-in, and linked accounts without writing to Redis', async () => {
  const file = require.resolve('../lib/telegram-private-shortcuts');
  const local = createRequire(file);
  for (const state of ['missing','new','unlinked','linked']) {
    const module = {exports:{}};
    const redis = {pipeline: async cmds => cmds.map(([op,key,field]) => {
      assert.ok(['HGET','HMGET'].includes(op));
      if (key.endsWith('visitor_dt_ids')) {
        assert.equal(field,'tg_42');
        return {result:state==='missing'?null:'ID000042'};
      }
      if (key.endsWith('pokerplus_user_ids')) return {result:state==='linked'?'123456':null};
      return {result:[state==='unlinked'?'123':null,null]};
    })};
    vm.runInNewContext(fs.readFileSync(file,'utf8'),{module, __dirname:require('node:path').dirname(file),
      require:id=>id==='./redis'?redis:id==='./account-canonical'?{canonicalAccountId:id=>id}:local(id)});
    const result = await module.exports.reply('next-step',42);
    assert.match(result.text,state==='linked'?/уже привязан/:state==='unlinked'?/привяжите/:/войдите/);
  }
});
test('private replies use the intended club links and buttons', async t => {
  const old = global.fetch, replies=[];
  global.fetch = async (url,opts) => {
    replies.push(JSON.parse(opts.body));
    return {ok:true,json:async()=>({ok:true,result:{message_id:15}})};
  };
  t.after(()=>{global.fetch=old;});
  for (const [text, expected] of [['раздачи','startapp=hands'],['как вступить','758417'],
    ['айди','758417'],['бонусы','startapp=raffles'],['оператор','Написать'],['не могу зайти','восстановление'],
    ['фриролл','startapp=schedule']]) {
    assert.equal(await club.handle(message(text),'test'),true);
    const reply = replies.at(-1);
    assert.equal(reply.chat_id,42);
    assert.ok(JSON.stringify(reply).includes(expected),text);
  }
});
