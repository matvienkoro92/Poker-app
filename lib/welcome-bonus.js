'use strict';

const {createHash} = require('node:crypto');
const redis = require('./redis');
const {normalizeRaffleDeviceId} = require('./raffle-core');
const accounts = require('./account-id');
const ledger = require('./bonus-ledger');
const {atomicWrite} = require('./redis-atomic');
const activity = require('./review-activity');
const {FIRST_BIND_PAIR_KEY, BIND_REVERSE_HASH_KEY, BIND_HASH_KEY, BIND_AT_HASH_KEY, UNBIND_AT_HASH_KEY, FIRST_BIND_AT_HASH_KEY} = require('./pokerplus');
const {playersGroup, membership, INVITE} = require('./tracking-link-milestones');
const {requiredChannelHandle, telegramHandleUrl} = require('./telegram-participation-gate');


const previousAmount = 300;
const spinCount = 3;
const active = () => Number.isFinite(launchAt) && Date.now() >= launchAt;
const claims = 'poker_app:welcome_bonus_claims:v1';
const launchAt = Date.parse(process.env.WELCOME_BONUS_START_AT || '2026-11-01T00:00:00+07:00');

async function read(commands) {
  const rows = await redis.pipeline(commands, {throwOnError: true});
  if (!rows || rows.length !== commands.length || rows.some(row => row.error)) throw Error('Welcome bonus storage unavailable');
  return rows.map(row => row.result);
}

async function run(accountId, auth, token, claim, rawDeviceId, browserToken) {
  if (!active()) return {available:false};
  const primary = await accounts.getUserIdByDtId(accountId);
  const aliases = await redis.sscanall('poker_app:account_users:' + accountId, {count:100,maxPages:10,context:'welcome-bonus'});
  if (!aliases) throw Error('Welcome bonus identities unavailable');
  const subjects = [...new Set([accountId, auth.memberId, primary, ...aliases].filter(Boolean))];
  const dates = await read(subjects.flatMap(id => [
    ['HGET','poker_app:telegram_login_at',id], ['HGET','poker_app:email_linked_at',id],
  ]));
  const registeredAt = Math.min(...dates.map(Number).filter(value => value > 0));
  if (!Number.isFinite(registeredAt) || registeredAt < launchAt || registeredAt > Date.now()) return {available:false};

  const telegramId = /^tg_([1-9]\d*)$/.exec(String(auth.memberId))?.[1];
  if (!telegramId) return {available:false};
  const values = [
    {key:'poker_app:account_redirects',field:accountId,value:''},
    {key:accounts.DT_IDS_KEY,field:auth.memberId,value:accountId},
  ];
  // Revalidate the exact snapshot inside the same Lua write as the rewards.
  async function snapshot(key, fields) {
    const rows = await read(fields.map(field => ['HGET',key,field]));
    fields.forEach((field,i) => values.push({key,field,value:String(rows[i] ?? '')}));
    return rows;
  }
  const [[binding], [boundAt], unbinds, profile] = await Promise.all([
    snapshot(BIND_HASH_KEY,[accountId]), snapshot(BIND_AT_HASH_KEY,[accountId]),
    snapshot(UNBIND_AT_HASH_KEY,subjects), require('./club-social').memberProfile(accountId),
  ]);
  if (profile.level > 1 || (binding && !(Number(boundAt) >= launchAt)) ||
      unbinds.some(value => value && Number(value) < launchAt)) return {available:false};

  const channel = requiredChannelHandle();
  const pokerId = String(binding || '').trim().toLowerCase();
  const telegramFields = [...new Set(subjects.map(id => /^(?:tg_)?([1-9]\d*)$/.exec(id)?.[1]).filter(Boolean))]
    .map(id => 'telegram:'+id);
  const identities = ['account:'+accountId,...telegramFields];
  const legacy = [accountId,...telegramFields];
  if (pokerId) {
    identities.push('poker21:'+pokerId);
    legacy.push('poker21:'+pokerId);
  }
  const chat = {id:'chat', label:'Вступить в чат', url:INVITE, spins:spinCount, amount:100};
  const poker = {id:'poker', label:'Привязать Poker21', amount:300};
  const channelStep = {id:'channel', label:'Подписаться на канал', url:telegramHandleUrl(channel), spins:spinCount, amount:100};
  const steps = [chat,poker,channelStep];
  const fieldsFor = step => identities.map(id => step.id+':'+id);
  const fields = [...legacy,...steps.flatMap(fieldsFor)];
  const markers = await snapshot(claims,fields);
  const history = new Map(fields.map((field,i) => [field,markers[i]]));
  // A transferred identity cannot start a second offer, even if the first
  // player earned social rewards before linking or never pressed Check.
  const foreign = fields.some(field => !field.includes(':account:') &&
    history.get(field) && history.get(field) !== accountId);
  if (foreign) return {available:false};
  if (pokerId) {
    const [[originalId,originalOwner],[first],[owner]] = await Promise.all([
      snapshot(FIRST_BIND_PAIR_KEY,['account:'+accountId,'poker21:'+pokerId]),
      snapshot(FIRST_BIND_AT_HASH_KEY,[pokerId]), snapshot(BIND_REVERSE_HASH_KEY,[pokerId]),
    ]);
    if (originalId !== pokerId || originalOwner !== accountId || unbinds.some(Boolean) ||
        owner !== accountId || !first || String(first) !== String(boundAt) ||
        Number(first) < registeredAt || Number(first) > Date.now()) return {available:false};
  } else if (unbinds.some(Boolean)) {
    return {available:false};
  }
  for (const step of steps) {
    step.claimed = fieldsFor(step).some(field => history.get(field));
  }
  poker.claimed ||= legacy.some(field => history.get(field));
  // Preserve the original split for previous Poker21 payouts. A legacy
  // identity-only marker cannot prove how much was paid, so fail closed.
  if (poker.claimed) {
    const marker = history.get(fieldsFor(poker)[0]);
    const paid = Number(String(marker).split('|')[1]);
    poker.amount = [300,400,500].includes(paid) ? paid : 500;
    if (poker.amount >= 400) channelStep.amount = 0;
    if (poker.amount === 500) chat.amount = 0;
  }
  if (!poker.claimed) poker.unavailable = unbinds.some(Boolean) || (!!pokerId && profile.level !== 1);
  const pending = steps.filter(step => !step.claimed && !step.unavailable);
  const status = () => ({available:pending.some(step => !step.claimed),steps});
  if (!claim || !pending.length) return status();

  const deviceId = normalizeRaffleDeviceId(rawDeviceId);
  if (!deviceId) return {...status(),message:'Не удалось определить браузер. Откройте приложение заново.'};
  const digest = id => createHash('sha256').update(id).digest('hex');
  const devices = ['browser:'+digest(deviceId)];
  if (browserToken) devices.push('session:'+digest(browserToken));
  const owners = await snapshot(claims,devices);
  if (owners.some(owner => owner && owner !== telegramId)) {
    return {...status(),message:'В этом браузере бонус уже получен на другой аккаунт.'};
  }

  async function verify(step) {
    if (step === poker) return !!pokerId;
    if (!token) return null;
    try {
      const group = step === chat ? await playersGroup() : channel;
      if (!group) return null;
      const response = await fetch('https://api.telegram.org/bot'+token+'/getChatMember',{
        method:'POST', headers:{'Content-Type':'application/json'},
        body:JSON.stringify({chat_id:group,user_id:telegramId}), signal:AbortSignal.timeout(6000),
      });
      const result = await response.json();
      return response.ok && result.ok === true ? membership(result.result) : null;
    } catch { return null; }
  }
  const checks = await Promise.all(pending.map(verify));
  const awards = pending.filter((step,i) => checks[i] === true);
  const messages = [];
  if (checks.includes(null)) messages.push('Не удалось проверить часть условий в Telegram. Повтори проверку.');
  const deviceMarkers = devices.flatMap(field => [field,telegramId]);
  if (!awards.length) return {...status(),message:messages.join(' ') || 'Новых наград пока нет. Выполни условие и нажми «Проверить».'};
  const spins = awards.reduce((n,step) => n+(step.spins || 0),0);
  const amount = awards.reduce((n,step) => n+(step.amount || 0),0);
  const locks = [];
  const commands = [];
  const balances = [];
  let entry;
  try {
    if (spins) {
      const lock = await ledger.acquireRedisLock(activity.lockKey(accountId), 12);
      if (!lock) return {...status(),message:'Попробуйте ещё раз через несколько секунд.'};
      locks.push(lock);
      const state = await activity.readState(accountId);
      state.welcomeSpins += spins;
      commands.push(['SET',activity.stateKey(accountId),JSON.stringify(state)], ...activity.reportCommands(accountId,state));
    }
    if (amount) {
      const lock = await ledger.acquireRedisLock(ledger.BONUS_BALANCE_LOCK_PREFIX + accountId, 10);
      if (!lock) return {...status(),message:'Попробуйте ещё раз через несколько секунд.'};
      locks.push(lock);
      const balanceBefore = await ledger.getBonusBalance(accountId);
      entry = ledger.buildBonusLedgerEntry({userId:accountId,amount,balanceBefore,
        operationType:'promo_reward',source:'welcome_bonus',comment:awards.filter(step => step.amount).map(step => (step === chat ? 'Чат' : step === channelStep ? 'Канал' : 'Привязка Poker21')+' +'+step.amount+' ₽').join(', ')});
      commands.push(...ledger.bonusLedgerWriteCommands(entry));
      balances.push({key:ledger.BONUS_BALANCES_KEY,userId:accountId,value:balanceBefore});
    }
    const awardedAt = new Date().toISOString();
    const markersToWrite = ['HSET',claims,...deviceMarkers];
    for (const step of awards) {
      const marker = awardedAt+'|'+(step.amount || 0);
      fieldsFor(step).forEach((field,i) => markersToWrite.push(field,i ? accountId : marker));
      if (step === poker) legacy.forEach(field => markersToWrite.push(field,accountId));
    }
    commands.push(markersToWrite);
    await atomicWrite(commands,{
      locks, values, balances,
      ...(entry ? {totalKey:ledger.BONUS_TOTAL_BALANCE_KEY,balanceKey:ledger.BONUS_BALANCES_KEY} : {}),
      context:'welcome-bonus.claim',
    });
    awards.forEach(step => { step.claimed = true; });
    const reward = {amount,spins,steps:awards.map(step=>step.id)};
    if (reward.spins) messages.push('Начислено круток: ' + reward.spins + '.');
    if (reward.amount) messages.push(reward.amount + ' ₽ начислены на бонусный баланс.');
    return {...status(),reward,message:messages.join(' '),...(entry ? {bonusBalance:entry.balance_after} : {})};
  } finally {
    for (const lock of locks.reverse()) await ledger.releaseRedisLock(lock);
  }
}

function parseAwardMarker(value, step) {
  const [date, rubles] = typeof value === 'string' ? value.split('|', 2) : [];
  return {at: date?.includes('T') ? Date.parse(date) : NaN, rubles: rubles == null && step === 'poker' ? previousAmount : Number(rubles) || 0};
}

async function adminReport({start=0,end=Infinity} = {}) {
  const records = await redis.hscanall(claims, {count:500, maxPages:100, context:'welcome-bonus.report'});
  if (records == null) return {available:false};
  const counts = {register:0, chat:0, channel:0, bot:0, poker:0};
  let undated = 0;
  let bonusRubles = 0;
  for (const [field,value] of Object.entries(records)) {
    // Each award has an account marker and a Telegram marker. Count it once.
    const match = /^(register|chat|channel|bot|poker):account:/.exec(field);
    if (!match) continue;
    const {at, rubles} = parseAwardMarker(value,match[1]);
    const dated = Number.isFinite(at);
    if (!dated) undated++;
    if (dated ? at >= start && at <= end : start === 0) {
      counts[match[1]]++;
      if (['poker','chat','channel'].includes(match[1])) bonusRubles += rubles;
    }
  }
  return {available:true, counts, undated,
    spinBonuses:counts.register + counts.chat + counts.channel + counts.bot,
    bonusRubles};
}

async function trackingClaimsByAccount(rows, ref, from = 0, excludedAccount) {
  const firstVisits = new Map();
  for (const row of rows) {
    if (!row.accountId || row.accountId === excludedAccount || row.context?.first?.ref !== ref) continue;
    const firstAt = Number(row.context.first.at);
    if (!Number.isFinite(firstAt) || firstAt <= 0) continue;
    firstVisits.set(row.accountId, Math.min(firstVisits.get(row.accountId) ?? Infinity, firstAt));
  }
  const accounts = [...firstVisits.keys()];
  const counts = {register:0, chat:0, channel:0, bot:0, poker:0};
  const steps = Object.keys(counts);
  const byAccount = new Map(accounts.map(id => [id, {steps: [], undated: 0}]));
  let undated = 0;
  let bonusRubles = 0;
  for (let offset = 0; offset < accounts.length; offset += 50) {
    const batch = accounts.slice(offset,offset+50);
    const [records] = await read([['HMGET',claims,...batch.flatMap(id => steps.map(step => step+':account:'+id))]]);
    if (!Array.isArray(records) || records.length !== batch.length * steps.length) throw Error('Incomplete welcome bonus history');
    records.forEach((value,index) => {
      if (!value) return;
      const id = batch[Math.floor(index / steps.length)];
      const step = steps[index % steps.length];
      const {at, rubles} = parseAwardMarker(value,step);
      const player = byAccount.get(id);
      if (!Number.isFinite(at)) { undated++; player.undated++; return; }
      if (at < Math.max(from,firstVisits.get(id))) return;
      counts[step]++;
      if (['poker','chat','channel'].includes(step)) bonusRubles += rubles;
      player.steps.push(step);
    });
  }
  return {byAccount, counts, undated, bonusRubles};
}

async function trackingReport(rows, ref, from, excludedAccount, includePlayers = false) {
  const {byAccount, counts, undated, bonusRubles} = await trackingClaimsByAccount(rows, ref, from, excludedAccount);
  const recipients = [...byAccount.values()].filter(player => player.steps.length).length;
  return {...(includePlayers ? {playerBonuses:Object.fromEntries(byAccount)} : {}), counts, recipients, undated,
    spinBonuses:counts.register+counts.chat+counts.channel+counts.bot,
    bonusRubles};
}

module.exports = {run, active, adminReport, trackingReport, trackingClaimsByAccount};
