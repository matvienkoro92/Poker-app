'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const G = require('../app-garage-catalog');
const garage = require('../lib/player-garage');
const inventory = require('../lib/villa-level-inventory');
const games = require('../lib/level-game-rewards').gameLevelRewards();
const bicycle = require('../app-bicycle-catalog');
const scooter = require('../app-scooter-catalog');

const item = key => G.items.find(i => i.key === key);
const at = level => G.levelSummary(level - 1, level, inventory(level), {catalog:G.catalog({level})});
const names = card => card.parts.flatMap(p => p.names);

test('entry and profile agree on every promotion, including grouped game sets', () => {
  // Level 1 is the starter inventory, not a promotion in the profile.
  for (let level = 2; level <= 100; level++) {
    const added = [['Велосипед', bicycle], ['Самокат', scooter]].map(([title, api]) =>
      ({level, title, names:api.rewards(level).map(i => i.title)}));
    const profile = G.levelSummary(level - 1, level, games.concat(added));
    const entry = at(level);
    assert.deepEqual(profile.cards, entry.cards, 'cards at ' + level);
    assert.deepEqual(names(profile.workshop).sort(), names(entry.workshop).sort(), 'parts at ' + level);
    assert.ok(entry.cards.length || entry.workshop.count, 'empty level ' + level);
    assert.doesNotMatch(G.levelCardsHtml(entry), /data-level-pack="workshop"/);
    if (entry.workshop.count) assert.match(G.levelCardsHtml(profile,true), /откроются автоматически/);
  }
});

test('one 43-piece backgammon set at 15, with the original 14/17/4/8 items intact', () => {
  const reward = at(15);
  const kit = reward.cards.find(c => c.title === 'Нарды');
  const expected = games.filter(g => g.level === 15 && g.category.startsWith('Нарды'));
  assert.equal(kit.count, 43);
  assert.deepEqual(kit.parts.map(p => p.names.length), [14,17,4,8]);
  assert.deepEqual(names(kit).sort(), expected.map(i => i.title).sort());
  const html = G.levelCardsHtml(reward);
  assert.equal(html.match(/data-level-pack="game-Нарды"/g).length, 1);
  assert.equal(html.match(/<li>/g).length, 43);
  assert.match(html, /Покерный турист/);
  assert.match(html, /Мрамор и латунь/);
  assert.match(html, /Спорт/);
  assert.doesNotMatch(html, /<details open|undefined/);
  const malicious = G.levelSummary(16,17,[{level:17,title:'<i>',names:['<img onerror=x>']}]);
  assert.match(G.levelCardsHtml(malicious), /&lt;img onerror=x&gt;/);
  assert.doesNotMatch(G.levelCardsHtml(malicious), /<img onerror/);
});

test('workshop is automatic, big models remain visible and outfits take a single slot', () => {
  const list = G.garageRewards({level:0});
  assert.ok(list.every(i => G.characterFields.includes(i.kind) || ['chassis','vehicle'].includes(i.kind)));
  for (const i of G.items.filter(i => ['wheels','pedals','windshield','suspension','glassTint'].includes(i.kind)
       && i.metric === 'level' && i.target > 0 && G.defaults[i.kind] !== i.id)) {
    assert.ok(names(at(i.target).workshop).includes(i.title), i.key);
    assert.equal(G.catalog({level:i.target}).find(x => x.key === i.key).unlocked, true);
    assert.equal(G.catalog({level:i.target-1}).find(x => x.key === i.key).unlocked, false);
  }
  for (const v of G.levelVehicles) {
    const model = list.find(i => i.key === 'vehicle:' + v.id);
    assert.equal(model.target, v.level);
    assert.equal(at(v.level).cards[0].image, G.levelImage(model));
    assert.equal(G.rewardShelfSlots({stats:{level:v.level-1}})[0].selected.id, v.id);
  }
  for (const look of G.themedOutfits.filter(o => !o.hidden)) {
    assert.equal(list.filter(i => i.outfit === look.id).length, 1, look.id);
    assert.equal(at(look.level).look, look.id);
  }
  const fisher = at(40).cards.find(c => c.id === 'outfits');
  assert.equal(fisher.count, 9);
  assert.equal(fisher.parts[0].label, 'Рыбак · Последний заброс');
  assert.equal(G.rewardShelfSlots({stats:{level:100}}).length, 0);
});

test('both generations of accessories save at the original thresholds, honors stay protected', () => {
  for (const [kind,old,id,level] of [
    ['ring','goldAces','onyxLine',18], ['bracelet','braceletGoldCuff','braceletCircuit',30],
    ['bracelet','braceletGoldChain','braceletMarina',30], ['ring','rubyLion','redJasper',34],
    ['ring','emeraldCrown','malachiteOval',65], ['ring','diamondKing','meteoriteBlue',90]
  ]) {
    const original = item(kind+':'+old), design = item(kind+':'+id);
    assert.equal(design.target, level);
    assert.equal(original.target, level);
    assert.equal(G.archivedWardrobeItem(original,level-1), false);
    assert.equal(G.archivedWardrobeItem(original,level), true);
    assert.equal(G.archivedWardrobeItem(design,100), false);
    assert.equal(G.curatedWardrobeItem(original), false);
    const card = at(level).cards.find(c => c.id === 'studio');
    assert.equal(card.focus,kind);
    assert.ok(names(card).includes(design.title));
    assert.ok(!names(card).includes(original.title));
    const image = fs.readFileSync(path.resolve(__dirname,'..',G.levelImage(design)));
    assert.equal(image.toString('ascii',8,12),'WEBP');
    for (const value of [old,id]) {
      const choice = {[kind]:value};
      assert.throws(() => garage.chooseScoped(choice,{stats:{level:level-1}},{},'character'));
      const saved = garage.chooseScoped(choice,{stats:{level}},{paint:'ruby'},'character');
      assert.equal(saved.paint,'ruby');
      assert.equal(G.savedLoadout(saved,{level})[kind],value);
    }
  }
  assert.throws(() => garage.choose({ring:'monthChampion'},{stats:{level:100}}));
  assert.ok(!G.garageRewards({level:100}).some(i => i.metric !== 'level'));
  assert.ok(!G.levelCardsHtml(G.levelSummary(1,100,inventory(100))).includes('Игрок месяца'));
});

test('near duplicates enter the archive only once both choices are usable', () => {
  for (const [key,other] of [
    ['suit:acesGoldTank','suit:poker21BlackTank'], ['suit:charcoalHoodie','suit:balenciagaUrbanHoodie'],
    ['pants:oliveCargo','pants:stoneCargo'], ['pants:woolCharcoal','pants:charcoalBusinessPants'],
    ['pants:graphiteJoggers','pants:nikeClubJoggers']
  ]) {
    const i = item(key), replacement = item(other), level = Math.max(i.target,replacement.target);
    assert.equal(G.archivedWardrobeItem(i,level-1),false);
    assert.equal(G.archivedWardrobeItem(i,level),true);
    assert.equal(G.archivedWardrobeItem(replacement,level),false);
    assert.equal(G.garageRewards({level}).some(x => x.key === key),false);
    const saved = garage.chooseScoped({[i.kind]:i.id},{stats:{level}},{},'character');
    assert.equal(G.savedLoadout(saved,{level})[i.kind],i.id);
  }
});

// Run the public entry hook, not a copy of the receipt logic. Stub only the
// DOM shell, sound/art loading, account storage and the network boundary.
function fixture() {
  const calls = [], storage = new Map(), dialogs = [];
  const node = () => ({style:{},remove(){},append(){},after(){},focus(){},addEventListener(){}});
  function createElement(tag) {
    if (tag !== 'dialog') return node();
    const button = node(), paragraph = node();
    const article = {...node(), lastElementChild:node(),
      querySelector:s => s === 'button' ? button : s === 'p' ? paragraph : node()};
    paragraph.insertAdjacentHTML = (_,html) => {article.packs = html;};
    const dialog = {...node(), querySelector:() => article, showModal(){dialogs.push(article);this.open=true;},
      close(){this.open=false;this.onclose();}};
    return dialog;
  }
  const scope = {
    addEventListener(){}, setTimeout(){}, Image:class {}, MutationObserver:class {observe(){}},
    document:{body:node(),createElement,getElementById:()=>null,querySelector:()=>null,
      querySelectorAll:()=>[],addEventListener(){}},
    PokerGarage:{...G, loadWardrobe:async()=>null,prizeCar:async()=>null,royalPortrait:()=>null},
    PokerBicycle:bicycle, PokerScooter:scooter,
    localStorage:{getItem:key=>storage.get(key), setItem:(key,v)=>storage.set(key,v)},
    pokerSocialRequest:async (endpoint,value) => {calls.push({endpoint,...value});}
  };
  scope.window=scope;
  vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../app-player-hall.js'),'utf8'),scope);
  return {scope,calls,dialogs};
}
function hall(from,level) {
  function snapshot(n) {
    return {milestones:[],wins:0,counts:Array(8).fill(0),absolute:false,months:[],level:n};
  }
  return {accountId:'test',self:true,linked:true,nick:'Player',
    garage:{stats:{level},catalog:G.catalog({level}),loadout:G.defaults},
    collections:{...snapshot(level),levelInventory:inventory(level),grants:[],seen:snapshot(from)}};
}

test('a workshop-only promotion acknowledges once, without a modal, including after reload', () => {
  const {scope,calls,dialogs}=fixture(), source=hall(16,17);
  assert.equal(at(17).workshop.count,6);
  assert.equal(scope.pokerPresentNewPrizes(source),false);
  assert.equal(dialogs.length,0);
  assert.equal(calls.length,1);
  assert.equal(calls[0].action,'prizes-seen');
  assert.equal(calls[0].snapshot.level,17);
  assert.equal(scope.pokerPresentNewPrizes(source),false);
  assert.equal(calls.length,1);
  assert.equal(scope.pokerPresentNewPrizes(hall(16,17)),false);
  assert.equal(dialogs.length,0);
});

test('a simultaneous Royal win still gets its own ceremony and acknowledgment', () => {
  const {scope,calls,dialogs}=fixture(), source=hall(16,17);
  source.collections.counts[7]=1;
  assert.equal(scope.pokerPresentNewPrizes(source),true);
  assert.equal(dialogs.length,1);
  assert.match(dialogs[0].innerHTML,/<h2>Royal<\/h2>/);
  assert.match(dialogs[0].innerHTML,/1 из 1/);
  assert.equal(calls.length,0);
  dialogs[0].lastElementChild.onclick();
  assert.equal(calls[0].snapshot.level,17);
  assert.equal(calls[0].snapshot.counts[7],1);
  assert.equal(scope.pokerPresentNewPrizes(source),false);
});

test('multi-level jumps present one combined receipt and never acknowledge a missing catalogue', () => {
  const {scope,calls,dialogs}=fixture(), source=hall(14,30);
  const catalog=scope.PokerGarage;
  scope.PokerGarage=undefined;
  assert.equal(scope.pokerPresentNewPrizes(source),false);
  assert.equal(calls.length,0);
  scope.PokerGarage=catalog;
  assert.equal(scope.pokerPresentNewPrizes(source),true);
  assert.match(dialogs[0].innerHTML,/1 из 1/);
  assert.match(dialogs[0].innerHTML,/В гардероб/);
  assert.match(dialogs[0].packs,/Титан · Кобальт/);
  assert.match(dialogs[0].packs,/Мотороллер Menta/);
  assert.equal(dialogs[0].packs.match(/data-level-pack="game-Нарды"/g).length,1);
  assert.doesNotMatch(dialogs[0].packs,/Мастерская|Золотые тузы|Изумрудный неон/);
  dialogs[0].lastElementChild.onclick();
  assert.equal(calls.length,1);
  assert.equal(calls[0].snapshot.level,30);
  assert.equal(scope.pokerPresentNewPrizes(source),false);
});

test('profile uses the shared kits, keeps level 10 access, and only previews automatic parts at 17', () => {
  const {scope}=fixture();
  vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../app-profile.js'),'utf8'),scope);
  const block={querySelector:()=>null};
  scope.document.getElementById=id=>id==='profileLevelRewards'?block:id==='profileActivity'?{}:null;
  scope.profileLevelRewardsGameItems=games;
  scope.profileLevelRewardsRaffles=[];
  scope.profileEscapeHtml=String;
  scope.profileRenderLevelRewards({level:9});
  assert.match(block.innerHTML,/Переводы между игроками/);
  scope.profileRenderLevelRewards({level:14});
  assert.ok(block.innerHTML.includes(G.levelCardsHtml(at(15),true)));
  scope.profileRenderLevelRewards({level:16});
  assert.match(block.innerHTML,/data-level-pack="workshop"/);
  assert.match(block.innerHTML,/Изумрудный неон/);
  assert.equal(block.innerHTML.match(/data-level-pack=/g).length,1);
  scope.profileRenderLevelRewards({level:100});
  assert.match(block.innerHTML,/Максимальный уровень/);
});

test('first login does not replay old unlocks, weekly wins keep their independent receipt', () => {
  const {scope,calls,dialogs}=fixture(), source=hall(0,90);
  source.collections.seen=null;
  assert.equal(scope.pokerPresentNewPrizes(source),false);
  assert.equal(calls[0].snapshot.level,90);
  const next=hall(90,91);
  next.collections.counts[0]=1;
  assert.equal(scope.pokerPresentNewPrizes(next),false);
  assert.equal(calls[1].snapshot.counts[0],1);
  assert.equal(dialogs.length,0);
});

test('garage shelf highlights real models and does not advertise archived or automatic items', () => {
  const {scope}=fixture();
  vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../app-garage-workshop.js'),'utf8'),scope);
  const shelf=scope.pokerGarageShelf({stats:{level:24},loadout:G.defaults},71);
  assert.match(shelf,/data-shelf-key="vehicle:12"/);
  assert.match(shelf,/Мотороллер Menta/);
  assert.match(shelf,/71%/);
  for(let level=0;level<100;level++){
    const slots=G.rewardShelfSlots({stats:{level},loadout:G.defaults});
    assert.ok(slots.length>0);
    for(const slot of slots){
      assert.ok(slot.remaining>0);
      assert.ok(!G.archivedWardrobeItem(slot.selected,slot.selected.target));
      assert.ok(G.characterFields.includes(slot.kind)||['vehicle','chassis'].includes(slot.kind));
    }
  }
});
