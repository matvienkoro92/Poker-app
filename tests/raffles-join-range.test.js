const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const core = require('../lib/raffle-core');
const source = require('node:fs').readFileSync(require.resolve('../lib/api-handlers/raffles'), 'utf8');
const section = (start,end) => source.slice(source.indexOf(start),source.indexOf(end,source.indexOf(start)));
const join = new vm.Script([
  section('function normalizeRaffleAccessLevel(raw)', 'function inferRafflePrizeKind'),
  section('function rafflePointsRequiredForLevel(', 'async function resolveRaffleViewerPokerPlusStatus'),
  '(async () => {',section('    if (action === "join" || action === "check-participation") {','    if (action === "leave") {'), '})()'
].join('\n'));

// Run the join branch through the atomic write with isolated profile, Telegram and Redis fixtures.
async function register(level, raffle, action="join", binding="111111", gate={ok:true},xp=null) {
  let saved;
  const response = await join.runInNewContext({
    ...core, ...require('../lib/raffle-player-level-requirements'),
    normalizeRaffleAccessLevelCore:core.normalizeRaffleAccessLevel,
    action, myId:'tg_123', admin:false, identity:{}, req:{},
    body:{raffleId:'test', deviceId:'device123', pokerPlusStatusLevel:level===20?19:20},
    res:{status:status=>({json:data=>({status,data})})},
    checkAppBlock:()=>false,rejectBlockedParticipation:()=>false, normalizeDailyCashRaffleInPlace:()=>false,
    raffleUsesAdminTicketEntry:()=>false, resolveRaffleAccountId:()=> {assert.equal(gate.ok,true);return "ID111111"},
    isRaffleAccountSubscriber:()=>true, resolveRaffleTelegramGateMemberId:()=> 'tg_123',
    checkTelegramParticipationGate:(_id,_token,opts)=>{assert.equal(opts.botFirst,true);return gate}, BOT_TOKEN:'',RAFFLE_CHANNEL:'',
    resolveRaffleViewerPokerPlusStatus:()=>{assert.ok(binding);return {level,points:0}}, POKER_PROFILE_LEVEL_BANDS:[],
    require:name=>name.endsWith('raffle-activity') ? require('../lib/raffle-activity') : name.endsWith('raffle-prize-totals') ? require('../lib/raffle-prize-totals') : name.endsWith('seating-penalties') ? {...require('../lib/raffle-seating-penalties'),penaltyCount:()=>0} :
      {businessEventWrites:()=>({commands:[],values:[]})},
    participantIdentityConflict:()=>null, raffleParticipantPokerPlusConflict:()=>null,
    hydrateRaffleParticipantNamesFromRedis:raffle=>({raffle}), sanitizeRaffleForViewer:r=>r,
    RAFFLE_PREFIX:'r:',POKERPLUS_BIND_HASH_KEY:'bind',P21_IDS_KEY:'ids',
    RAFFLE_IPS_PREFIX:'ip:',RAFFLE_DEVICES_PREFIX:'devices:',CHAT_DISPLAY_NAMES_KEY:'names',
    USERNAMES_KEY:'users',RAFFLE_ACTIVE_IDS_KEY:'active',RAFFLE_PUBLIC_LIST_CACHE_KEY:'list',
    RAFFLE_SUMMARY_CACHE_KEY:'summary',RAFFLE_ARCHIVE_INDEX_CACHE_KEY:'archive',
    RAFFLE_PARTICIPANTS_DATA_PREFIX:'p:',rawRedisPipeline:async commands=>commands.map(([op,key])=>{
      const prefix=require('../lib/poker21-activity').PREFIX;
      const total=[xp||0,0,0,0,0,0,0];
      const data=key===prefix+'latest' ? {at:Date.now()-(xp==='stale'?86400000*2:60000),total,id:binding} :
        key.startsWith(prefix) && !key.endsWith("error") && xp!=null ? {id:binding,start:total.map(()=>0)} : null;
      return {result:op==='HMGET'?[JSON.stringify(data)]:null};
    }),
    redisPipeline:(commands,opts)=>commands.map(([op,key,value])=>{
      if(op==='HMGET') return {result:['1','2','150000',null,null]};
      if(op==='GET') return {result:JSON.stringify({id:'test',status:'active',participants:[],endDate:'2099-01-01',...raffle})};
      if(op==='SET'){
        assert.equal(opts.atomic,true);
        for(const field of ['ID111111','tg_123']){
          assert.equal(opts.values.find(v=>v.key==='bind' && v.field===field).value,binding || '');
        }
        saved=JSON.parse(value);
      }
      return {result:key==='bind'?binding:null};
    })
  });
  return {...response,saved};
}
for(const grouped of [true,false]){
  for(const [rule,allowed] of [[{accessLevel:10,maxAccessLevel:19},[10,19]],[{accessLevel:20},[20,21]]]){
    test('join '+JSON.stringify(rule)+' '+(grouped?'group':'global'),async()=>{
      for(const level of [9,10,19,20,21]){
        const {status,saved}=await register(level,grouped?{groups:[{count:1,...rule}]}:{...rule,groups:[{count:1}]});
        assert.equal(status,allowed.includes(level)?200:403,'level '+level);
        assert.equal(saved?.participants.length||0,allowed.includes(level)?1:0);
        if(saved) assert.equal(saved.participants[0].pokerPlusStatusLevel,level);
      }
    });
  }
}
test('mixed raffle records only tickets for the matching level group',async()=>{
  for(const level of [19,20]){
    const {saved}=await register(level,{groups:[{count:1,accessLevel:10,maxAccessLevel:19},{count:1,accessLevel:20}]});
    assert.deepEqual(saved.participants[0].ticketGroups.map(g=>g.groupIndex),[level===19?0:1]);
  }
});
test('zero-level raffle admits unlinked members but still requires Telegram checks', async()=>{
  const raffle={accessLevel:0,groups:[{count:1}]};
  const preview=await register(0,raffle,'check-participation',null);
  assert.equal(preview.data.needsBinding,false);
  assert.equal(preview.saved,undefined);
  assert.ok((await register(0,raffle,'join',null)).saved);
  assert.equal((await register(0,raffle,'join',null,{ok:false,status:403})).status,403);
});
test('stale profile cannot unlock higher levels without binding', async()=>{
  const raffle={accessLevel:5,groups:[{count:1}]};
  const preview=await register(8,raffle,'check-participation',null,{ok:false,missing:['channel']});
  assert.equal(preview.data.currentLevel,undefined);
  assert.equal(preview.data.needsBinding,true);
  assert.equal(preview.data.levelOk,undefined);
  assert.equal(preview.data.gate.missing[0],'channel');
  assert.equal((await register(8,raffle,'join',null)).data.code,'P21_REQUIRED');
});
test('personal stats are returned only on acceptance',async()=>{
 const raffle={accessLevel:0,groups:[{count:1}]};
 assert.equal((await register(0,raffle,'check-participation')).data.playerStats,undefined);
 assert.deepEqual((await register(0,raffle)).data.playerStats,{wins:2,amount:1500});
 assert.equal((await register(0,{...raffle,participants:[{userId:'tg_123'}]})).data.playerStats.wins,2);
});

test('One XP threshold applies to one prize, including tickets and non-breaking spaces',()=>{
  const {requirement}=require('../lib/raffle-activity');
  for(const [text,xp] of [['200 ₽',0],['499р',0],['Билет 500 руб.',5000],['1 000 ₽ на кеш 20/40',5000],['2 999 ₽',5000],['3 000 ₽',5000],['5000 ₽',5000],['10 000 ₽',5000],['Билет 18:00',0]]) assert.equal(requirement(text),xp,text);
});
test('join and preview enforce server activity and preserve levels, grace and stale checks',async()=>{
  const raffle={accessLevel:10,groups:[{count:7,prize:"1000 ₽"}]};
  const run=(xp,action="join",lvl=10)=>register(lvl,raffle,action,"111111",{ok:true},xp);
  assert.equal((await run(4999,"check-participation")).data.activity.ok,false);
  for(const xp of [0,4999,"stale"]){
    const res=await run(xp);
    assert.equal(res.data.code,"RAFFLE_ACTIVITY_REQUIRED");
    assert.equal(res.saved,undefined);
  }
  assert.ok((await run(5000)).saved);
  assert.ok((await run(null)).saved);
  assert.equal((await run(50000,"join",9)).status,403);
});
test('XP-restricted ticket groups cannot win by reroll',async()=>{
  const raffle={groups:[{accessLevel:1,count:1,prize:"200 ₽"},{accessLevel:10,count:1,prize:"5000 ₽"}]};
  const {saved,data}=await register(15,raffle,"join","111111",{ok:true},3200); assert.ok(saved,JSON.stringify(data));
  assert.deepEqual(saved.participants[0].ticketGroups.map(t=>t.groupIndex),[0]);
  assert.equal(core.raffleParticipantEligibleForGroupDraw(saved,saved.participants[0],1),false);
});
test('admin can require activity for small prizes or waive only XP for expensive prizes',async()=>{
  const run=(mode,prize,level=10)=>register(level,{activityMode:mode,accessLevel:10,groups:[{count:1,prize}]},"join","111111",{ok:true},4150);
  assert.equal((await run("required","200 ₽")).data.code,"RAFFLE_ACTIVITY_REQUIRED");
  assert.ok((await run("auto","200 ₽")).saved);
  assert.ok((await run("off","10 000 ₽")).saved);
  assert.equal((await run("off","10 000 ₽",9)).status,403);
});
test('active-only checkbox gates every prize type on preview and join without price exceptions',async()=>{
 for(const prizeKind of ['cash','tournament_ticket','prizes']){
  const raffle={prizeKind,accessLevel:0,activityMode:'required',groups:[{count:1,prize:'200 ₽'}]};
  const run=(xp,action='join')=>register(10,raffle,action,'111111',{ok:true},xp);
  assert.equal((await run(null,'check-participation')).data.activity.ok,false);
  assert.equal((await run(null)).data.code,'RAFFLE_ACTIVITY_REQUIRED');
  assert.equal((await run(4999)).data.code,'RAFFLE_ACTIVITY_REQUIRED');
  assert.ok((await run(5000)).saved);
  raffle.activityMode='off';
  assert.ok((await run(null)).saved);
 }
});
