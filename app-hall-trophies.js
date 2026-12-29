(function(root,factory){var api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.PokerHallTrophies=api;})(typeof window==='object'?window:globalThis,function(){
'use strict';
var assets={
 'twenty-one':'./assets/player-hall/trophy-twenty-one-v3.webp',
 'x-poker':'./assets/player-hall/trophy-x-poker-v3.webp',
 'hok-magic':'./assets/player-hall/trophy-hok-magic-v3.webp',
 'sun-clock':'./assets/player-hall/trophy-sun-clock-v3.webp',
 'moon-clock':'./assets/player-hall/trophy-moon-clock-v3.webp',
 'champion':'./assets/player-hall/trophy-champion-v3.webp',
 'clock':'./assets/player-hall/trophy-clock-v3.webp',
 'fast-track':'./assets/player-hall/trophy-fast-track-v3.webp',
 'hok':'./assets/player-hall/trophy-hok-v3.webp',
 'energy':'./assets/player-hall/trophy-energy-v3.webp',
 'turbine-200':'./assets/player-hall/trophy-turbine-200-v3.webp',
 'magic':'./assets/player-hall/trophy-magic-v3.webp',
 'addon':'./assets/player-hall/trophy-addon-v3.webp',
 'plo4':'./assets/player-hall/trophy-plo4-v3.webp',
 'plo6':'./assets/player-hall/trophy-plo6-v3.webp',
 'freeze':'./assets/player-hall/trophy-freeze-v3.webp',
 'deep-freeze':'./assets/player-hall/trophy-deep-freeze-v3.webp',
 'turbine-500':'./assets/player-hall/trophy-turbine-500-v3.webp',
 'big-pko':'./assets/player-hall/trophy-big-pko-v3.webp',
 'battle':'./assets/player-hall/trophy-battle-v3.webp',
 'castle':'./assets/player-hall/trophy-castle-v3.webp',
 'ok':'./assets/player-hall/trophy-ok-v3.webp',
 'satellite':'./assets/player-hall/trophy-satellite-v3.webp',
 'apc':'./assets/player-hall/trophy-apc-v3.webp',
 'fast-deep':'./assets/player-hall/trophy-fast-deep-v3.webp',
 'big-evening':'./assets/player-hall/trophy-big-evening-v3.webp',
 'fast-sat':'./assets/player-hall/trophy-fast-sat-v3.webp',
 'private':'./assets/player-hall/trophy-private-v3.webp',
 'wow':'./assets/player-hall/trophy-wow-v3.webp',
 'jackpot-a':'./assets/player-hall/trophy-jackpot-a-v3.webp',
 'jackpot-b':'./assets/player-hall/trophy-jackpot-b-v3.webp',
 'normal':'./assets/player-hall/trophy-normal-v3.webp',
 'five':'./assets/player-hall/trophy-five-v3.webp',
 mok:'./assets/player-hall/trophy-mok-magic-gauntlet-v1.webp',
 rebuy:'./assets/player-hall/trophy-rebuy-v2.webp',
 monday:'./assets/player-hall/trophy-monday-v1.webp',
 tuesday:'./assets/player-hall/trophy-tuesday-v1.webp',
 wednesday:'./assets/player-hall/trophy-wednesday-v1.webp',
 thursday:'./assets/player-hall/trophy-thursday-v2.webp',
 friday:'./assets/player-hall/trophy-friday-v1.webp',
 saturday:'./assets/player-hall/trophy-saturday-v1.webp',
 sunday:'./assets/player-hall/trophy-sunday-v1.webp',
 month:'./assets/player-hall/trophy-month-v1.webp',
 boss:'./assets/player-hall/trophy-boss-v1.webp',
 fantastic:'./assets/player-hall/trophy-fantastic-v1.webp',
 crazy:'./assets/player-hall/trophy-crazy-v1.webp',
 fivehundred:'./assets/player-hall/trophy-fivehundred-v1.webp',
 classic:'./assets/player-hall/trophy-classic-v1.webp',
 freeroll:'./assets/player-hall/trophy-freeroll-v1.webp'
};
function key(name){return String(name||'').normalize('NFKC').toLowerCase().replace(/ё/g,'е').replace(/[^a-zа-я0-9]+/g,' ').trim();}
function existingFamily(n){if(n==='прогрессив'||n==='нокаут прогрессив')return 'sunday';if(n==='нокаут')return 'friday';if(/аддон|адоник|адонник|addon|add on/.test(n))return 'addon';if(/rebuy|re buy|ребай/.test(n))return 'rebuy';if(/месяц/.test(n))return 'month';if(/fantastic/.test(n))return 'fantastic';if(/big boss/.test(n))return 'boss';if(/пятихат/.test(n))return 'fivehundred';if(/crazy/.test(n))return 'crazy';if(/^(мок|mok)( |$)/.test(n))return 'mok';if(/freeroll|фриролл/.test(n))return 'freeroll';if(/четверг|магия тракториста/.test(n))return 'thursday';if(/понедельник|monday|меджик/.test(n))return 'monday';if(/вторник|трактор/.test(n))return 'tuesday';if(/сред|косарь/.test(n))return 'wednesday';if(/пятниц/.test(n))return 'friday';if(/суббот|saturday/.test(n))return 'saturday';if(/воскрес/.test(n))return 'sunday';if(/классическ|classic/.test(n))return 'classic';return '';}
// Match tournament series independently of prize guarantees and emoji.
var series = [
  ['castle', /^турбина 300/],
  ['battle', /^boom evening( |$)/],
  ['twenty-one', /потяни 21/],
  ['hok-magic', /^(hok|нок) magic/],
  ['sun-clock', /^(0?[6-9]|1[0-6]) [0-9]{2}$/],
  ['moon-clock', /^двоечка и спать$/],
  ['moon-clock', /^(0?[0-5]|2[1-3]) [0-9]{2}$/],
  ['clock', /^[0-9]{1,2} [0-9]{2}$/],
  ['fast-track', /фаст трек/],
  ['hok', /^(нок|hok)( ko| mtt)?$/],
  ['energy', /energetik/],
  ['turbine-200', /турбина (200|300)/],
  ['magic', /^magic$|мэджик/],
  ['plo4', /^(tournament )?plo4( [0-9]|$)/],
  ['plo6', /^tournament plo6$/],
  ['freeze', /фризаут/],
  ['deep-freeze', /deep freeze/],
  ['turbine-500', /турбина 500/],
  ['big-pko', /big pko/],
  ['battle', /battle hr/],
  ['castle', /^mko 7max/],
  ['ok', /^(ok|ок)$/],
  ['satellite', /super sat/],
  ['apc', /apc42/],
  ['fast-deep', /fast deep/],
  ['big-evening', /^(big|boom) evening/],
  ['fast-sat', /сат на пятак/],
  ['private', /private 500/],
  ['wow', /^wow pko/],
  ['jackpot-a', /jackpot a/],
  ['jackpot-b', /jackpot b/],
  ['normal', /норм/],
  ['five', /волшебный пятак/],
];
// Historical imports did not retain the screenshot colour. Prefer the
// explicit source on new results, then recognize the archived blue series.
var blueSeries = [
  /^rematch (pko|ko)( |$)/, /^magic lite( |$)/, /^plo5 bounty( |$)/,
  /^(трын трава|надо федя|винимор|чародеи|джентльмены|афоня|киргуду|ирония судьбы)( |$)/,
  /co ok/,
  /wplo5/,
  /lucky slot/,
  /new hot/,
  /hyper turbo/,
  /bali yana/,
  /night magic/,
  /dv main/,
  /kg plo/,
  /^main [0-9]/,
  /^6 hold|holdem 6/,
  /^(new |mtt )?plo5( [0-9]|$)/,
  /lucky 555/,
  /lucky 777/,
  /main lucky/,
  /mystic bounty/,
  /island bounty/,
  /mini fenix/,
  /^fenix|phoenix/,
  /blackout/,
  /black friday/,
  /black magic/,
  /deep night/,
  /dv turbo/,
  /s big turbo/,
  /fast pko/,
  /^hr/,
  /nlh knockout/,
  /grand knockout/,
  /super ko/,
  /tai 7/,
  /dv bounty/,
  /dv plo/,
  /^bounty 200/,
  /^magic 500/,
  /magic bounty|bounty magic/,
  /^magic mko/,
  /wow mystery/,
  /first blood/,
  /amber rush/,
  /mo ney|^money /,
  /shr magic/,
  /^shr/,
  /prime pko/,
  /micro 200/,
  /triple chance/,
  /h eadshot/,
  /hot bounty/,
  /mini shr/,
  /dream knock/,
  /1 000 000/,
  /nlh bounty/,
  /turbo night/,
  /daily pko/,
  /plo4 pko/,
  /^k nock/,
  /magic hunt/,
  /friday event/,
  /s bounty/,
  /prime magic/,
  /fresh bounty/,
  /c hain/,
  /afterparty/,
  /la b/,
  /re action/,
  /plo4 bounty/,
  /plo5 pko/,
  /plo6 bounty/,
  /casino series/,
  /^monday /, /^super saturday/, /^crazy knock/, /^freeroll |^xxl freeroll/,
  /^plo4 [0-9]/, /^deep freeze/, /^magic$/, /^chain( |$)/, /^cook( |$)/
];
function family(name, blue) {
  var n = key(name);
  if (blue !== false && /(^| )[xх] ?(poker|покер)( |$)/.test(n)) return 'x-poker';
  if (blue === true || (blue == null && blueSeries.some(function(pattern) { return pattern.test(n); }))) return 'x-poker';
  var existing = existingFamily(n);
  if (existing) return existing;
  for (var i = 0; i < series.length; i++) {
    if (series[i][1].test(n)) return series[i][0];
  }
  return '';
}
// Stable generated artwork for new event names until a series is assigned.
var reserve = ['champion','castle','normal','battle'];
function forTournament(name, blue) {
  var id = family(name, blue);
  if (!id) {
    var n = key(name), hash = 0;
    for (var i = 0; i < n.length; i++) hash = (Math.imul(hash, 31) + n.charCodeAt(i)) >>> 0;
    id = reserve[hash % reserve.length];
  }
  return assets[id] + '?v=20261111-cup-recovery-v4';
}
function thumbnailForTournament(name){return forTournament(name).replace(/\.webp\?/, '-thumb-v2.webp?');}
function forItem(item){var result=item&&item.history&&item.history.results&&item.history.results[0];if(!item||item.kind!=='cups'||!result||Number(result.place)!==1)return '';return forTournament(item.history.tournament, item.history.blue);}
function thumbnailForItem(item){return forItem(item).replace(/\.webp\?/, '-thumb-v2.webp?');}
// The first victory has its own profile card. The compact strip starts at the next tier.
function playerTitles(wins,months,years){
 const tier=[250,100,50,15].find(n=>wins>=n);
 const labels=[];
 if(tier)labels.push(tier+' побед');
 if(months>0)labels.push('Игрок месяца'+(months>1?' ×'+months:''));
 if(years>0)labels.push('Чемпион года'+(years>1?' ×'+years:''));
 return labels;
}
return {playerTitles:playerTitles,thumbnailForTournament:thumbnailForTournament,forItem:forItem,thumbnailForItem:thumbnailForItem,family:family,assets:assets};
});
