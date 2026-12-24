const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const G=require('../app-garage-catalog'),Garage=require('../lib/player-garage');
test('all themed and club outfits unlock at their listed levels with wearable pieces',()=>{
 const themed={fisherman:40,bath:45,garden:50,space:55,enduro:60};
 const club={tourist:15,regular:25,gangster:35,golfer:45,skipper:65,western:70,
  riviera:75,agent:80,emir:85,miami:90,don:95,acesLegend:100};
 const expected=Object.entries({...themed,...club}).sort((a,b)=>a[1]-b[1]);
 assert.deepEqual(G.themedOutfits.map(o=>[o.id,o.level]),expected);
 const ids=new Set();
 for(const o of G.themedOutfits){
  const isClub=Object.hasOwn(club,o.id);
  const kinds=['suit','pants','shoes','hat','glasses'];
  if(!isClub)kinds.push('necklace','watch','bracelet','gloves');
  assert.deepEqual(Object.keys(o.pieces).sort(),kinds.sort(),o.id);
  const look=G.outfitLoadout({...G.defaults,body:'bodyBelly',hair:'hairSilver',paint:'ruby',helmet:'club',ring:'goldAces',patch:'name'},o.id);
  assert.equal(look.body,'bodyBelly');assert.equal(look.hair,'hairSilver');assert.equal(look.paint,'ruby');
  assert.equal(look.helmet,'none');assert.equal(look.ring,isClub?'goldAces':'none');assert.equal(look.patch,'none');
  assert.ok(G.outfitSelected(look,o.id));
  // Test the unlock without unrelated level-gated accessories.
  const outfit=G.outfitLoadout(G.defaults,o.id);
  assert.throws(()=>Garage.choose(outfit,{stats:{level:o.level-1}}),/не открыта/);
  const saved=Garage.chooseScoped(outfit,{stats:{level:o.level}},{paint:'ruby'},'character');
  assert.ok(G.outfitSelected(saved,o.id));assert.equal(saved.paint,'ruby');
  for(const [kind,id]of Object.entries(o.pieces)){
   if(id==='none'){assert.equal(look[kind],'none');continue;}
   const item=G.items.find(i=>i.kind===kind&&i.id===id);
   assert.ok(item,id);assert.equal(item.metric,'level');
   if(!isClub||kind==='suit'){
    assert.ok(!ids.has(id),'Reused item '+id);ids.add(id);
    assert.equal(item.target,o.level,id);
   }else assert.ok(item.target<=o.level,id);
   const source=G.wardrobeSourceFor(kind,id);
   const asset=source.startsWith('brand-')?'branded/'+id+'-v1':
    source.startsWith('summer-')?'summer/'+source.slice(7):'items/'+kind+'/'+source.slice(('item-'+kind+'-').length);
   assert.ok(fs.statSync(path.join(__dirname,'../assets/player-hall/wardrobe',asset+'.webp')).size>1000,id);
   const mixed={...saved,[kind]:'none'};assert.equal(G.outfitSelected(mixed,o.id),false);
  }
 }
 // Only the space suit omits glasses. Club outfits each add a unique top.
 assert.equal(ids.size,Object.keys(themed).length*9-1+Object.keys(club).length);
});
test('individual outfit pieces mix independently and vehicle saves retain gloves',()=>{
 const look=G.outfitLoadout(G.defaults,'enduro');look.shoes=G.themedOutfits.find(o=>o.id==='space').pieces.shoes;
 const saved=Garage.choose(look,{stats:{level:60}});assert.equal(saved.shoes,look.shoes);assert.equal(saved.suit,look.suit);
 const vehicle=Garage.chooseScoped(G.defaults,{stats:{level:60}},saved,'vehicle');assert.equal(vehicle.gloves,look.gloves);
 assert.throws(()=>G.outfitLoadout(G.defaults,'missing'),/Неизвестный/);
});

test('formalwear changes cut without replacing level reward IDs',()=>{
 for(const [id,trousers,shoe] of [
  ['acesLegend','charcoalBusinessPants','blackOxford'],
  ['don','navyBusinessPants','blackOxford'],
  ['miami',null,'brownLoafers'],['emir',null,'brownLoafers']
 ]){
  const look=G.outfitLoadout(G.defaults,id);
  assert.equal(look.shoes,'final_'+id+'_shoes');
  assert.equal(look.pants,'final_'+id+'_pants');
  assert.equal(G.wardrobeSourceFor('shoes',look.shoes),G.wardrobeSourceFor('shoes',shoe));
  if(trousers)assert.equal(G.wardrobeSourceFor('pants',look.pants),G.wardrobeSourceFor('pants',trousers));
 }
});
