const test=require('node:test');
const assert=require('node:assert/strict');
const G=require('../app-garage-catalog');
const P=require('../lib/player-garage');
const rows=require('../assets/player-hall/atelier/catalog.json');
const stats={level:100};
const looks=[...G.themedOutfits.filter(o=>!o.hidden).sort((a,b)=>b.level-a.level),...Array(10).fill(null),...G.outfitSets];
test('Atelier recipes survive character save and JSON reload on all builds',()=>{
 let count=0;
 for(const [id,o] of looks.entries()){
  if(!o)continue;
  assert.equal(rows[id][0],id<16?o.level:'set'+(id-26));
  for(const body of ['bodySlim','bodyNormal','bodyBelly']){
   const v={...G.defaults,...o.pieces,body,atelier:Array(4).fill(id).join(',')};
   const saved=P.chooseScoped(v,{stats},{},'character');
   const restored=G.savedLoadout(JSON.parse(JSON.stringify(saved)),stats);
   assert.equal(restored.atelier,v.atelier);
   assert.equal(restored.body,body);count++;
  }
 }
 assert.equal(count,231);
});
test('Mixed suit survives, mismatched and preview-only variants cannot be persisted',()=>{
 const mixed={...G.defaults,...looks[0].pieces,pants:looks[1].pieces.pants,atelier:'0,0,1,0'};
 const save=v=>P.chooseScoped(v,{stats},{},'character');
 assert.equal(save(mixed).atelier,mixed.atelier);
 for(const atelier of ['0,1,1,0','0,0,16,0','0,0,24,0','0,0,01,0','0,0,1,123'])assert.ok(!save({...mixed,atelier}).atelier);
 assert.throws(()=>P.chooseScoped(mixed,{stats:{level:1}},{},'character'));
});
test('Eyewear and helmets keep fitted clothing through a save without unlocking items',()=>{
 const save=v=>P.chooseScoped(v,{stats},{},'character');
 for(const [body] of G.bodyTypes){
  const base={...G.defaults,...looks[37].pieces,body,atelier:'37,37,37,37'};
  for(const [kind,id] of [['glasses','aviatorGold'],['helmet','club']]){
   const value=save({...base,[kind]:id});
   const restored=G.savedLoadout(JSON.parse(JSON.stringify(value)),stats);
   assert.equal(restored[kind],id);
   assert.equal(restored.atelier,base.atelier);
   assert.equal(restored.body,body);
  }
  assert.throws(()=>save({...base,glasses:'invalid-frame'}));
  assert.ok(!save({...base,atelier:'14,37,37,37'}).atelier);
 }
});
