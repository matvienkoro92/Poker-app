'use strict';
const fs = require('node:fs');
const path = require('node:path');
const {getPlayingTables} = require('./pokerplus');
const {getNicknames} = require('./live-table-nicknames');
const {createClassifier} = require('./live-table-classification');
const classify = createClassifier();
const PREFIX = 'club:';
const idle = require('./telegram-club-menu-idle');
const shortcuts = require('./telegram-private-shortcuts');
const redis = require('./redis');
function rootMenu(events = {}) {
  const app = section => 'https://t.me/Poker_dvatuza_bot/DvaTuza?startapp=' + section;
  return {text:'<b>Выберите раздел:</b>', parse_mode:'HTML', reply_markup:{inline_keyboard:[
    [{text:'💳 Пополнить счёт',style:'success',url:'https://t.me/Poker_dvatuza_bot?start=deposit'}],
    [{text:'⬇️ Скачать Покер21',style:'success',url:'http://www.poker21.plus/'}],
    [{text:'♠️ Клубное приложение',url:'https://t.me/Poker_dvatuza_bot/DvaTuza'},
      {text:'📋 Ссылка',copy_text:{text:'https://t.me/Poker_dvatuza_bot/DvaTuza'}}],
    ...(events.raffles||events.betId ? [[
      ...(events.raffles ? [{text:'🎟 Розыгрыши',style:'primary',url:app('raffles')}] : []),
      ...(events.betId ? [{text:'♠ Ласт-лонгер',url:app(encodeURIComponent('tournament_bet_'+events.betId))}] : []),
    ]] : []),
    [{text:'🎲 Нарды',url:app('nards')},{text:'♟ Шахматы',url:app('chess')},{text:'🎱 Бильярд',url:app('billiards')}],
    [{text:'🔔 Оповещения об игроках и столах',url:'https://t.me/Poker_dvatuza_bot?start=tablesub'}],
    [{text:'📅 Расписание турниров по покеру',url:'https://t.me/Poker_dvatuza_bot?start=schedule'}],
    [{text:'👥 Позвать друга в чат',style:'success',url:'https://t.me/share/url?url='+encodeURIComponent('https://t.me/+snBngKmXYa1mYjky')}],
  ]}};
}
function parseEvent(raw) { try { return typeof raw === 'string' ? JSON.parse(raw) : raw; } catch (_) { return null; } }
async function activeRootMenu() {
  try {
    const rows = await redis.pipeline([['GET','poker_app:tournament_bet:current'],['SMEMBERS','poker_app:raffle_active_ids'],['GET','poker_app:raffle_active_ids:ready']]);
    if (!rows) return rootMenu();
    const bet = parseEvent(rows[0]?.result);
    let ids = rows[1]?.result || [];
    if (!rows[2]?.result) {
      const all = await redis.pipeline([['LRANGE','poker_app:raffle_ids','0','-1']], {
        allowLargeRedisRead: true,
        context: 'telegram-club-commands.raffle-id-fallback'
      });
      ids = all?.[0]?.result || [];
    }
    const raffles = ids.length ? await redis.pipeline(ids.map(id=>['GET','poker_app:raffle:'+id])) : [];
    const now = Date.now();
    return rootMenu({betId:bet?.status === 'open' ? bet.id : null, raffles:(raffles || []).some(row=>{
      const raffle = parseEvent(row.result);
      return raffle?.status === 'active' && Date.parse(raffle.endDate) > now;
    })});
  } catch (_) { return rootMenu(); }
}
async function restoreRoot(message, token) {
  const response = await fetch('https://api.telegram.org/bot'+token+'/editMessageText', {
    method:'POST',headers:{'Content-Type':'application/json'},signal:AbortSignal.timeout(10000),
    body:JSON.stringify({...await activeRootMenu(),chat_id:message.chat.id,message_id:message.message_id,
      ...(message.business_connection_id ? {business_connection_id:message.business_connection_id} : {})})
  });
  const result = await response.json();
  if (!result.ok && !/message is not modified|message to edit not found/i.test(result.description || '')) throw new Error('Menu restore failed');
}
const escapeHtml = value => String(value ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const bold = value => '<b>' + escapeHtml(value) + '</b>';
function currentManager(now = new Date()) {
  const moscow = new Date(now.getTime()+3*60*60*1000);
  const minutes = moscow.getUTCHours()*60+moscow.getUTCMinutes();
  if (minutes >= 360 && minutes < 1080) return {name:'Аня',username:'qweenpoker',text:'Сейчас на связи менеджер Аня — @qweenpoker.\nСмена: 06:00–18:00 МСК.'};
  if (minutes >= 1080 || minutes < 120) return {name:'Вика',username:'vikipoker',text:'Сейчас на связи менеджер Вика — @vikipoker.\nСмена: 18:00–02:00 МСК.'};
  const remaining = 360-minutes, hours = Math.floor(remaining/60), rest = remaining%60;
  const wait = [hours ? hours+' ч' : '',rest ? rest+' мин' : ''].filter(Boolean).join(' ');
  return {name:'Аня',username:'qweenpoker',text:'Ближайший менеджер — Аня, @qweenpoker.\nБудет на связи через '+wait+', в 06:00 МСК.\nВы можете написать ей сейчас.'};
}
function command(update) {
  const cb = update.callback_query;
  if (cb && String(cb.data || '').startsWith(PREFIX)) return String(cb.data).slice(PREFIX.length);
  const m = update.message || update.business_message;
  const raw = String(m?.text || '').trim().toLowerCase();
  const text = m?.chat?.type === 'private' && !raw.startsWith('/')
    ? raw : raw.replace(/@[a-z0-9_]+(?=\s|$)/i, '').replace(/^\//, '');
  if (m?.chat?.type === 'private') {
    const shortcut = shortcuts.command(update.message);
    if (shortcut) return shortcut;
    if(require('./telegram-rakeback').isCommand(update))return 'rakeback';
    if(require('./telegram-download').isCommand(update))return 'download';
    if(require('./telegram-player-chat').isCommand(update))return 'player-chat';
    if(require('./telegram-player-bonus-balance').isCommand(update))return 'player-bonus-balance';
    if(require('./telegram-player-spin').isCommand(update))return 'player-spin';
    if(require('./telegram-player-statistics').isCommand(update))return 'player-statistics';
    if(require('./telegram-player-deposit').command(update))return 'player-deposit';
    const reply = m.reply_to_message;
    if (m.text && reply?.from?.is_bot && reply.from.username?.toLowerCase() === 'poker_dvatuza_bot' &&
        reply.text?.endsWith('Ответьте на это сообщение одним числом.')) return 'create-game-value';
    const value = String(m.text || '').trim().match(/^\/game_value(?:@Poker_dvatuza_bot)?\s+([a-z0-9_.]{1,48})\s+(\d{1,16}(?:[.,]\d{1,2})?)$/i);
    if (value) return 'create-game:' + value[1] + '.' + value[2].replace(/[.,]/, '_');
  }
  if (m?.chat?.type === 'private' && /^\/create_game(?:@Poker_dvatuza_bot)?$/i.test(String(m.text || '').trim())) return 'create-game';
  if (m?.chat?.type === 'private' && text === 'start schedule') return 'schedule:0';
  if (m?.chat?.type !== 'private' && /^\/?(?:деп|депозит|dep|deposit)(?:@Poker_dvatuza_bot)?\s+/i.test(String(m?.text||'').trim())) return 'deposit:new';
  if (m?.chat?.type === 'private' && /^(?:вывод|\/(?:вывод(?:ы)?|withdrawals)(?:@Poker_dvatuza_bot)?)$/i.test(String(m.text||'').trim())) return 'player-withdrawals';
  if (['выводы','withdrawals'].includes(text)&&!/@(?!Poker_dvatuza_bot(?:\s|$))[a-z0-9_]+/i.test(String(m?.text||''))) return 'withdrawals:0';
  if (/^\/(?:нарды|nards|шахматы|chess|бильярд|billiards)(?:@Poker_dvatuza_bot)?$/i.test(String(m?.text||'').trim())) return 'game:'+({нарды:'nards',nards:'nards',шахматы:'chess',chess:'chess',бильярд:'billiards',billiards:'billiards'})[text];
  if(/^\/(?:rating|рейтинг)(?:@Poker_dvatuza_bot)?$/i.test(String(m?.text||'').trim()))return 'rating-menu';
  const rankingAlias=String(m?.text||'').trim().match(/^\/(rating_chess|rating_billiards|rating_nards_long|rating_nards_short)(?:@Poker_dvatuza_bot)?$/i);
  if(rankingAlias)return {rating_chess:'rating:chess',rating_billiards:'rating:billiards',rating_nards_long:'rating:long',rating_nards_short:'rating:short'}[rankingAlias[1].toLowerCase()];
  const gameRanking=String(m?.text||'').trim().match(/^\/рейтинг(?:@Poker_dvatuza_bot)?\s+(шахматы|бильярд|нарды\s+длинные|нарды\s+короткие)$/i);
  if(gameRanking)return 'rating:'+({'шахматы':'chess','бильярд':'billiards','нарды длинные':'long','нарды короткие':'short'})[gameRanking[1].toLowerCase().replace(/\s+/g,' ')];
  if (/^\/(?:longer|лонгер)(?:@Poker_dvatuza_bot)?$/i.test(String(m?.text || '').trim())) return 'longer';
  if (['пульс', 'pulse'].includes(text)) return 'pulse';
  if (['расписание', 'schedule'].includes(text)) return 'schedule:0';
  if (['столы', 'столы сейчас', 'tables'].includes(text)) return 'menu';
  return null;
}
function paginate(blocks, limit = 3500, separator = '\n\n') {
  const pages = []; let page = '';
  for (const block of blocks) {
    if (page && page.length + block.length + separator.length > limit) { pages.push(page); page = ''; }
    page += (page ? separator : '') + block;
  }
  if (page) pages.push(page);
  return pages.length ? pages : ['Нет данных.'];
}
function schedulePages() {
  const html = fs.readFileSync(path.join(__dirname, '../html-fragments/schedule.html'), 'utf8');
  const clean = s => s.replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').trim();
  const subtitle = html.match(/class="schedule-subtitle">([^<]+)/)?.[1] || 'Время московское';
  const blocks = [bold('📅 РАСПИСАНИЕ ТУРНИРОВ') + '\n<i>' + escapeHtml(clean(subtitle)) + '</i>'];
  for (const section of html.matchAll(/<section\b[^>]*>([\s\S]*?)<\/section>/g)) {
    const title = clean(section[1].match(/<h2[^>]*>([\s\S]*?)<\/h2>/)?.[1] || '');
    let first = true;
    for (const row of section[1].matchAll(/<tr>([\s\S]*?)<\/tr>/g)) {
      const cells = [...row[1].matchAll(/<td>([\s\S]*?)<\/td>/g)].map(m => clean(m[1]));
      if (!cells.length) continue;
      blocks.push((first ? bold(title.toUpperCase()) + '\n\n' : '') + bold(cells[0]) + (cells[4] ? ' · ' + bold(cells[4]) : '') + '\n' + bold(cells[1]) + '\nБай-ин: ' + escapeHtml(cells[2]) + ' · Гарантия / приз: ' + escapeHtml(cells[3])); first = false;
    }
  }
  blocks.push('<i>Точные даты и время турниров месяца объявляются отдельно.</i>');
  return paginate(blocks);
}
const order = ['Холдем','Омаха','Дурак','Двадцать одно','Китайский покер','Сека'];
function limit(t) { const a = String(t.blindAnnotation || '').replace(',', '.').match(/\d+(?:\.\d+)?/g); return a ? Number(a[1] || a[0]) : -1; }
function tablePages(raw, category, nicknames = new Map()) {
  // Same public scope restrictions as the report bot; never expose private unions.
  const rows = raw.filter(t => Number(t.playerCount) > 0 && String(t.leagueId) === '184691')
    .filter(t => category === 'tournaments' ? classify(t).category === 'tournaments' : classify(t).category !== 'tournaments')
    .sort((a,b) => {
      const rank = t => { const i = order.indexOf(classify(t).name); return i < 0 ? order.length : i; };
      return rank(a)-rank(b) || classify(a).name.localeCompare(classify(b).name,'ru') || (classify(a).name === 'Омаха' && classify(b).name === 'Омаха' ? (Number(String(b.playType).match(/PLO\s*([456])/i)?.[1]) || 0) - (Number(String(a.playType).match(/PLO\s*([456])/i)?.[1]) || 0) : 0) || limit(b)-limit(a) || Number(b.playerCount)-Number(a.playerCount);
    });
  const blocks = [bold(category === 'tournaments' ? 'Турниры · МТТ и СНГ · Анти-Рег' : 'Столы · Анти-Рег')];
  let previous = '';
  rows.forEach((t,i) => {
    const baseGame = classify(t).name;
    const game = baseGame === 'Омаха' ? 'Омаха ' + String(t.playType).toUpperCase() : baseGame;
    const heading = ({'Двадцать одно':'21','Китайский покер':'OFC'})[game] || game.toUpperCase();
    const type = String(t.playType || '');
    const number = '✅';
    const seated = [];
    for (let seat = 1; seat <= 9; seat += 1) {
      const value = t.pos && t.pos['pos' + seat];
      const id = value == null ? '' : String(value).trim();
      if (/^\d+$/.test(id) && !/^0+$/.test(id)) seated.push(seat + '. <code>' + escapeHtml(id) + '</code> — ' + escapeHtml(nicknames.get(id) || 'ник неизвестен'));
    }
    const seating = seated.length ? '\nИгроки · место / ID / ник:\n' + seated.join('\n') : '';
    blocks.push((previous !== game ? '\n' + bold(heading) + '\n' : '') + number + ' ' + bold(t.deskName + (t.blindAnnotation ? ' ' + t.blindAnnotation + 'р' : '')) + '\n<b>' + escapeHtml(type) + ' · Игроков: ' + escapeHtml(t.playerCount) + '</b>' + seating);
    previous = game;
  });
  if (!rows.length) blocks.push('Сейчас активных столов не найдено.');
  return paginate(blocks, 3500, '\n');
}
async function handleUnlocked(update, token, action = command(update)) {
  if (!action) return false;
  if(action==='rakeback')return require('./telegram-rakeback').handle(update,token);
  if(action==='download'||action.startsWith('download:'))return require('./telegram-download').handle(update,token);
  if(action==='player-chat')return require('./telegram-player-chat').handle(update,token);
  if(action==='player-bonus-balance')return require('./telegram-player-bonus-balance').handle(update,token);
  if(action==='player-spin')return require('./telegram-player-spin').handle(update,token);
  if(action==='player-statistics')return require('./telegram-player-statistics').handle(update,token);
  if(action==='player-deposit')return require('./telegram-player-deposit').handle(update,token);
  if(action==='player-withdrawals')return require('./telegram-player-withdrawals').handle(update,token);
  if(action.startsWith('deposit:'))return require('./telegram-deposit-income').handle(update,token,action);
  if(action.startsWith('withdrawals:'))return require('./telegram-deposit-withdrawals').handle(update,token,action);
  const cb = update.callback_query;
  const message = cb?.message || update.message || update.business_message;
  if (!message?.chat || !token) return false;
  const call = async (method, payload) => {
    const r = await fetch('https://api.telegram.org/bot' + token + '/' + method, {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),signal:AbortSignal.timeout(10000)});
    const result = await r.json();
    if (!result.ok && !/message is not modified/i.test(result.description || '')) throw new Error('Telegram request failed');
    return result.result;
  };
  if (cb) await call('answerCallbackQuery', {callback_query_id:cb.id});
  const button = (text, data) => ({text,callback_data:PREFIX+data});
  if (action.startsWith('schedule:') && !['schedule:no','schedule:send'].includes(action)) {
    const form = new FormData();
    form.set('chat_id', String(message.chat.id));
    if (message.business_connection_id) form.set('business_connection_id',message.business_connection_id);
    if (!cb) form.set('reply_parameters',JSON.stringify({message_id:message.message_id}));
    const files = [path.join(__dirname,'../assets/schedule-poker-white-v1.jpg'),path.join(__dirname,'../assets/schedule-poker-black-v1.jpg')];
    form.set('media',JSON.stringify(files.map((file,index)=>({type:'photo',media:'attach://schedule'+index,...(index===0?{caption:'Расписание турниров по покеру'}:{})}))));
    files.forEach((file,index)=>form.set('schedule'+index,new Blob([fs.readFileSync(file)],{type:'image/jpeg'}),path.basename(file)));
    const response=await fetch('https://api.telegram.org/bot'+token+'/sendMediaGroup',{method:'POST',body:form,signal:AbortSignal.timeout(30000)});
    const result=await response.json();
    if(!result.ok)throw new Error('Schedule photos delivery failed');
    return true;
  }

  let text, keyboard, numberPrompt;
  try {
    const card = !cb && shortcuts.command(update.message) === action
      ? await shortcuts.reply(action, message.from.id, currentManager())
      : null;
    if (card) {
      text = escapeHtml(card.text);
      keyboard = card.keyboard;
    } else if (action === 'longer') {
      const [row] = await redis.pipeline([['GET','poker_app:tournament_bet:current']], {throwOnError:true});
      const bet = parseEvent(row?.result);
      const open = bet?.status === 'open' && bet.id;
      text = open ? '♠ Ласт-лонгер к турниру вечера. Регистрация открыта до 20:00 МСК.' : 'Сейчас нет открытой регистрации на ласт-лонгер.';
      if (open) {
        const count = Array.isArray(bet.entries) ? bet.entries.length : 0;
        const stake = Number(bet.stakePrice) || 0;
        const bank = (Number(bet.startingBank) || 0) + count * stake;
        text += '\n\nБанк: ' + bank.toLocaleString('ru-RU') + ' ₽\nУчастников: ' + count.toLocaleString('ru-RU') +
          '\nВход: ' + stake.toLocaleString('ru-RU') + ' ₽';
      }
      keyboard = open ? [[{text:'Открыть ласт-лонгер',url:'https://t.me/Poker_dvatuza_bot/DvaTuza?startapp='+encodeURIComponent('tournament_bet_'+bet.id)}]] : [];
    } else if (action.startsWith('game-challenge:')) {
      if (message.chat.type !== 'private' || !cb) return false;
      const result = await require('./telegram-create-game').challenge(action, cb.from, token);
      text = result.text;
      keyboard = result.keyboard;
    } else if (action === 'create-game' || action === 'create-game-value' || action.startsWith('create-game:')) {
      if (message.chat.type !== 'private') return false;
      const gameMenu = require('./telegram-create-game');
      if (action === 'create-game') {
        text = 'Выберите игру, затем настройте матч и ставку.';
        keyboard = Object.entries(gameMenu.games).map(([game, label]) => [
          button(label, 'create-game:' + game),
        ]);
      } else {
        let path = action.slice('create-game:'.length);
        if (action === 'create-game-value') {
          const key = 'poker_app:telegram-game-input:' + message.chat.id + ':' + message.reply_to_message.message_id;
          const [saved] = await redis.pipeline([['GET', key]], {throwOnError: true});
          if (!saved?.result) {
            text = 'Запрос устарел. Начните заново с /create_game.';
            keyboard = [];
          } else {
            const value = message.text.trim().replace(/[.,]/, '_');
            path = saved.result + '.' + (/^\d{1,16}(?:_\d{1,2})?$/.test(value) ? value : 'invalid');
          }
        }
        if (!text) {
          const result = await gameMenu.configure(path, cb?.from || message.from, token, update.update_id, button);
          ({text, keyboard, numberPrompt} = result);
        }
      }
    } else if (['group','supergroup'].includes(message.chat.type) && action.startsWith('schedule:')) {
      if (action === 'schedule:no') {
        const menu = await activeRootMenu();
        text = menu.text;
        keyboard = menu.reply_markup.inline_keyboard;
      } else if (action === 'schedule:send') {
        const recipient = cb?.from?.id;
        if (!recipient || cb.from.is_bot) return false;
        const pages = schedulePages();
        let delivered = 0;
        try {
          for (const page of pages) {
            await call('sendMessage',{chat_id:recipient,text:page,parse_mode:'HTML',reply_markup:{inline_keyboard:[[button('⬅️ Меню клуба','pulse')]]}});
            delivered++;
          }
          text = '✅ Расписание отправлено вам в личные сообщения.';
          keyboard = [[button('⬅️ Назад','pulse')]];
        } catch (_) {
          text = (delivered ? 'Не удалось отправить расписание полностью. ' : '')+'Откройте бота и нажмите «Старт», чтобы получить расписание в личных сообщениях.';
          keyboard = [[{text:'📅 Получить расписание в ЛС',url:'https://t.me/Poker_dvatuza_bot?start=schedule'}],[button('⬅️ Назад','pulse')]];
        }
      } else {
        text = 'Отправить расписание в ЛС?';
        keyboard = [[button('Да','schedule:send'),button('Нет','schedule:no')]];
      }
    } else if (['game:nards','game:chess','game:billiards'].includes(action)) {
      const game=action.split(':')[1],name={nards:'нарды',chess:'шахматы',billiards:'бильярд'}[game];
      text='Чтобы сыграть в '+name+' на фишки или бесплатно с соперником из чата, перейдите в раздел по ссылке, назначьте ставку и бросьте вызов в чат.';
      keyboard=[[{text:{nards:'🎲 Открыть нарды',chess:'♟ Открыть шахматы',billiards:'🎱 Открыть бильярд'}[game],url:'https://t.me/Poker_dvatuza_bot/DvaTuza?startapp='+game}],[button('⬅️ Назад','pulse')]];
    } else if (action === 'rating-menu') {
      text = bold('Рейтинги игр')+'\nВыберите игру:';
      keyboard = [[button('♟ Шахматы','rating:chess'),button('🎱 Бильярд','rating:billiards')],[button('🎲 Длинные нарды','rating:long'),button('🎲 Короткие нарды','rating:short')]];
    } else if (require('./telegram-group-policy').isGameRatingAction(action)) {
      const commands=async rows=>{const result=await redis.pipeline(rows,{throwOnError:true,context:'telegram.game-rating'});if(!result||result.length!==rows.length||result.some(r=>r.error))throw Error('Ranking storage unavailable');return result.map(r=>r.result);};
      const parts=action.split(':'),game=parts[1],mode=parts[2]||'paid';
      text=await require('./telegram-game-rankings').read({commands,game,mode,telegramId:(cb?.from||message.from)?.id});
      keyboard=[[button(mode==='paid'?'Рейтинг бесплатных партий →':'Рейтинг на фишки →','rating:'+game+':'+(mode==='paid'?'free':'paid'))],[button('⬅️ Выбрать игру','rating-menu')]];
    } else if (action === 'pulse') {
      const menu = await activeRootMenu();
      text = menu.text;
      keyboard = menu.reply_markup.inline_keyboard;
    } else if ((action === 'manager' || action === 'withdrawal-manager')) {
      const manager = currentManager();
      text = escapeHtml(manager.text);
      keyboard = [[{text:'✉️ Написать: '+manager.name,url:'https://t.me/'+manager.username}],[button('⬅️ Назад','pulse')]];
    } else if (action === 'menu') {
      text = bold('Столы сейчас');
      keyboard = [[button('🏆 Турниры · МТТ и СНГ','tournaments:0')],[button('♠️ Холдем, Омаха, Дурак, 21, OFC, Сека','cash:0')],[button('🔔 Оповещение об игроке или нужном столе','sub:menu')],[button('⬅️ Назад','pulse')]];
    } else {
      const [kind, pageString] = action.split(':');
      if (!['schedule','cash','tournaments'].includes(kind)) return false;
      let pages;
      if (kind === 'schedule') pages = schedulePages();
      else {
        const [tables, nicknames] = await Promise.all([getPlayingTables(), getNicknames()]);
        pages = tablePages(tables, kind, nicknames);
      }
      const page = Math.max(0, Math.min(pages.length-1, Number.parseInt(pageString,10) || 0));
      text = pages[page] + '\n\nСтраница ' + (page+1) + ' из ' + pages.length;
      const nav = [];
      if (page) nav.push(button('◀️ Назад',kind+':'+(page-1)));
      if (page+1 < pages.length) nav.push(button('Далее ▶️',kind+':'+(page+1)));
      keyboard = [...(nav.length ? [nav] : []),[button('🔄 Обновить',kind+':'+page)],
        ...(kind === 'schedule' ? [[button('⬅️ Назад','pulse')]] : [[button('🔔 Оповещение об игроке или нужном столе','sub:menu')],[button('⬅️ Столы сейчас','menu')]])];
    }
  } catch (_) {
    if (action === 'next-step' || action === 'freeroll') {
      text = 'Не удалось проверить данные. Отправьте команду ещё раз или напишите «Менеджер».';
      keyboard = [[button('Меню','pulse')]];
    } else {
      text = 'Не удалось загрузить данные. Попробуйте обновить.';
      keyboard = [[button('🔄 Повторить',action)]];
    }
  }
  const editReply=cb&&!numberPrompt&&action!=='withdrawal-manager';
  const sent = await call(editReply ? 'editMessageText' : 'sendMessage', {
    chat_id:message.chat.id, text, parse_mode:'HTML', reply_markup:numberPrompt ? {force_reply:true,input_field_placeholder:'Введите число'} : {inline_keyboard:keyboard},
    ...(editReply ? {message_id:message.message_id} : {reply_to_message_id:message.message_id}),
    ...(message.business_connection_id ? {business_connection_id:message.business_connection_id} : {})
  });
  if (numberPrompt && sent?.message_id) {
    const key = 'poker_app:telegram-game-input:' + message.chat.id + ':' + sent.message_id;
    await redis.pipeline([['SET', key, numberPrompt, 'EX', 1800]], {throwOnError: true});
  }
  if (redis.isConfigured() && ['group','supergroup'].includes(message.chat.type)) {
    const messageId = cb ? message.message_id : sent?.message_id;
    if (require('./telegram-group-policy').isGameRatingAction(action)) {
      await idle.arm({chat:message.chat,message_id:messageId},action);
      const commands=async rows=>{const result=await redis.pipeline(rows,{throwOnError:true,context:'telegram.rating-expiry'});if(!result||result.some(row=>row.error))throw Error('Rating expiry storage unavailable');return result.map(row=>row.result);};
      const expiry=require('./game-challenge-expiry');
      for(const id of new Set([messageId,cb?message.reply_to_message?.message_id:message.message_id].filter(Boolean)))await expiry.enqueueRating({commands,chatId:message.chat.id,messageId:id});
    } else if (messageId && action !== 'longer') await idle.arm({chat:message.chat,message_id:messageId,
      ...(message.business_connection_id ? {business_connection_id:message.business_connection_id} : {})}, action);
  }
  return true;
}
async function handle(update, token, action = command(update)) {
  const message = update.callback_query?.message;
  if(action&&(action.startsWith('withdrawals:')||action.startsWith('deposit:')))return handleUnlocked(update,token,action);
  if (redis.isConfigured() && message && ['group','supergroup'].includes(message.chat?.type)) {
    return idle.withLock(idle.idFor(message), () => handleUnlocked(update, token, action));
  }
  return handleUnlocked(update, token, action);
}
module.exports = {command, handle, schedulePages, tablePages, rootMenu, restoreRoot, activeRootMenu,currentManager};
