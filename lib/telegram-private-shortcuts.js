'use strict';

const fs = require('node:fs');
const path = require('node:path');
const redis = require('./redis');
const {canonicalAccountId} = require('./account-canonical');

const aliases = new Map([
  ['старт', 'pulse'], ['начать', 'pulse'], ['меню', 'pulse'],
  ['id клуба', 'club-id'], ['айди', 'club-id'], ['номер клуба', 'club-id'],
  ['вывести', 'player-withdrawals'], ['турниры', 'schedule:0'],
  ['фриролл', 'freeroll'], ['бесплатник', 'freeroll'],
  ['кеш', 'cash:0'], ['кэш', 'cash:0'], ['игра', 'menu'],
  ['бонусы', 'offers'], ['акции', 'offers'], ['раздачи', 'hands'],
  ['оператор', 'manager'], ['менеджер', 'manager'],
  ['не могу зайти', 'login-help'], ['как вступить', 'join-help'],
  ['что делать дальше', 'next-step'],
]);

function command(message) {
  if (message?.chat?.type !== 'private' || !Number.isSafeInteger(message.from?.id) ||
      message.from.is_bot || String(message.from.id) !== String(message.chat.id)) return null;
  return aliases.get(String(message.text || '').trim().toLowerCase()) || null;
}

function nextFreeroll(now = new Date()) {
  const html = fs.readFileSync(path.join(__dirname, '../html-fragments/schedule.html'), 'utf8');
  const days = ['воскресенье','понедельник','вторник','среда','четверг','пятница','суббота'];
  const local = new Date(now.getTime() + 3 * 3600000);
  let nearest;
  for (const row of html.matchAll(/<tr>([\s\S]*?)<\/tr>/g)) {
    const [day, name, buyIn, , time] = [...row[1].matchAll(/<td>([\s\S]*?)<\/td>/g)]
      .map(m => m[1].replace(/<[^>]*>/g, '').trim());
    if (!name || !/фриролл/i.test(name)) continue;
    const match = /^(\d\d?):(\d\d) МСК$/.exec(time);
    const weekday = days.indexOf(day.toLowerCase()), daily = day.toLowerCase() === 'ежедневно';
    if (!match || (!daily && weekday < 0)) continue;
    let offset = daily ? 0 : (weekday - local.getUTCDay() + 7) % 7;
    const date = new Date(local);
    date.setUTCHours(+match[1], +match[2], 0, 0);
    if (!offset && date <= local) offset = daily ? 1 : 7;
    date.setUTCDate(date.getUTCDate() + offset);
    if (!nearest || date < nearest.date) nearest = {date, name, time, buyIn};
  }
  if (!nearest) return 'В расписании пока нет ближайшего фриролла.';
  const label = nearest.date.toLocaleDateString('ru-RU', {day:'numeric', month:'long', timeZone:'UTC'});
  return 'Ближайший фриролл Poker21\n' + nearest.name + ' · ' + label + ', ' + nearest.time + '\nВход — ' + nearest.buyIn;
}

async function accountState(userId) {
  async function read(key, field) {
    const rows = await redis.pipeline([['HGET', key, field]], {throwOnError:true, context:'telegram.next-step'});
    if (!rows?.[0] || rows[0].error) throw Error('Account lookup unavailable');
    return String(rows[0].result || '').trim();
  }
  const id = await canonicalAccountId(await read('poker_app:visitor_dt_ids', 'tg_' + userId));
  if (!/^ID\d{6}$/.test(id)) return 'new';
  if (await read('poker_app:pokerplus_user_ids', id)) return 'linked';
  const registered = await redis.pipeline([
    ['HMGET', 'poker_app:telegram_login_at', 'tg_' + userId, id],
    ['HMGET', 'poker_app:email_linked_at', 'tg_' + userId, id],
  ], {throwOnError:true, context:'telegram.registration'});
  if (!registered || registered.length !== 2) throw Error('Registration lookup unavailable');
  return registered.some(row => row.result.some(value => Number(value) > 0)) ? 'unlinked' : 'new';
}

const app = (text, route) => [{text, url:'https://t.me/Poker_dvatuza_bot/DvaTuza?startapp=' + route}];
const profile = app('Открыть профиль', 'profile');
const download = app('Скачать Poker21', 'download');
const schedule = app('Расписание турниров', 'schedule');
const hands = app('Открыть раздачи', 'hands');
const join = '1. Установите Poker21 и войдите в свой аккаунт.\n2. В разделе «Клуб» найдите «Два туза» по ID 758417 и подайте заявку.\n3. Напишите сюда, что подали заявку. Менеджер проверит её.';

async function reply(action, userId, manager) {
  switch (action) {
    case 'club-id':
      return {text:'ID клуба «Два туза» в Poker21 — 758417.\nВ разделе «Клуб» найдите нас по этому номеру и подайте заявку.', keyboard:[[{text:'Скопировать ID',copy_text:{text:'758417'}}], download]};
    case 'join-help':
      return {text:join, keyboard:[download]};
    case 'login-help':
      return {text:'В клубное приложение войдите через тот же Telegram или привязанную почту. Для Poker21 используйте восстановление пароля на экране входа.\n\nЕсли не получилось, напишите, где именно возникла ошибка. Пароли и коды никому не отправляйте.', keyboard:[app('Клубное приложение','home'), [{text:'Написать менеджеру',url:'https://t.me/'+manager.username}]]};
    case 'freeroll':
      return {text:nextFreeroll(), keyboard:[schedule]};
    case 'offers':
      return {text:'На главной проверьте «Бонус новичка» и ежедневную раздачу. В разделе «Розыгрыши» — актуальные призы и условия участия.', keyboard:[app('Бонусы клуба','home'),app('Розыгрыши','raffles')]};
    case 'hands':
      return {text:'Реальные раздачи игроков Poker21. Выбирайте ход на каждой улице и сравнивайте решения с другими игроками.', keyboard:[hands]};
    case 'next-step': {
      const state = await accountState(userId);
      if (state === 'new') return {text:'Сначала войдите в клубное приложение через Telegram. Если ещё не вступили в клуб, напишите «Как вступить».',keyboard:[app('Открыть приложение','home')]};
      if (state === 'unlinked') return {text:'Теперь привяжите Poker21. Откройте в профиле «Привязка Poker21» и по подсказке скопируйте ключ из лобби клуба. Вставьте его только в поле приложения.',keyboard:[profile]};
      return {text:'Poker21 уже привязан. Выберите турнир или попробуйте разобрать раздачу вместе с ПокерМанки.',keyboard:[schedule,hands]};
    }
  }
}
module.exports = {command, reply, nextFreeroll};
