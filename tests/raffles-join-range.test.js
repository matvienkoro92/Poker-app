const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const core = require('../lib/raffle-core');
const source = require('node:fs').readFileSync(require.resolve('../lib/api-handlers/raffles'), 'utf8');
const section = (start,end) => source.slice(source.indexOf(start),source.indexOf(end,source.indexOf(start)));
const join = new vm.Script([
  section('function normalizeRaffleAccessLevel(raw)', 'function inferRafflePrizeKind'),
  section('function rafflePointsRequiredForLevel(', 'async function resolveRaffleViewerPokerPlusStatus'),
  '(async () => {',section('    if (action === "join") {','    if (action === "leave") {'), '})()'
].join('\n'));

// Run the join branch through the atomic write with isolated profile, Telegram and Redis fixtures.
async function register(level, raffle) {
  let saved;
  const response = await join.runInNewContext({
    ...core, ...require('../lib/raffle-player-level-requirements'),
    normalizeRaffleAccessLevelCore:core.normalizeRaffleAccessLevel,
    action:'join', myId:'tg_123', admin:false, identity:{}, req:{},
    body:{raffleId:'test', deviceId:'device123', pokerPlusStatusLevel:level===20?19:20},
    res:{status:status=>({json:data=>({status,data})})},
    rejectBlockedParticipation:()=>false, normalizeDailyCashRaffleInPlace:()=>false,
    raffleUsesAdminTicketEntry:()=>false, resolveRaffleAccountId:()=> 'ID111111',
    isRaffleAccountSubscriber:()=>true, resolveRaffleTelegramGateMemberId:()=> 'tg_123',
    checkTelegramParticipationGate:()=>({ok:true}), BOT_TOKEN:'',RAFFLE_CHANNEL:'',
    resolveRaffleViewerPokerPlusStatus:()=>({level,points:0}), POKER_PROFILE_LEVEL_BANDS:[],
    require:name=>name.endsWith('seating-penalties') ? {...require('../lib/raffle-seating-penalties'),penaltyCount:()=>0} :
      {businessEventWrites:()=>({commands:[],values:[]})},
    participantIdentityConflict:()=>null, raffleParticipantPokerPlusConflict:()=>null,
    hydrateRaffleParticipantNamesFromRedis:raffle=>({raffle}), sanitizeRaffleForViewer:r=>r,
    RAFFLE_PREFIX:'r:',POKERPLUS_BIND_HASH_KEY:'bind',P21_IDS_KEY:'ids',
    RAFFLE_IPS_PREFIX:'ip:',RAFFLE_DEVICES_PREFIX:'devices:',CHAT_DISPLAY_NAMES_KEY:'names',
    USERNAMES_KEY:'users',RAFFLE_ACTIVE_IDS_KEY:'active',RAFFLE_PUBLIC_LIST_CACHE_KEY:'list',
    RAFFLE_SUMMARY_CACHE_KEY:'summary',RAFFLE_ARCHIVE_INDEX_CACHE_KEY:'archive',
    RAFFLE_PARTICIPANTS_DATA_PREFIX:'p:',rawRedisPipeline:null,
    redisPipeline:(commands,opts)=>commands.map(([op,key,value])=>{
      if(op==='GET') return {result:JSON.stringify({id:'test',status:'active',participants:[],endDate:'2099-01-01',...raffle})};
      if(op==='SET'){assert.equal(opts.atomic,true);saved=JSON.parse(value)}
      return {result:key==='bind'?'111111':null};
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
