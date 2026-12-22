const test=require('node:test');
const assert=require('node:assert/strict');
const {remember,restore}=require('../lib/weekly-kit');
const grants=require('../lib/villa-rewards').grantsFor(50,Array(8).fill(5));
const original={nick:'test',selectedTransport:'mustang-gt500',villaKit:{outfit:7,cue:7},jewels:{arms:[[],[]],ring:7}};
const ent=s=>({...grants,kit:s.villaKit,equipped:s.jewels});
function apply(saved,i){
 const state={nick:'test',selectedTransport:'kart',villaKit:{vehicle:i,edition:i,outfit:i,platinum:i,cue:i},jewels:{arms:[[1],[]],ring:i,gold:true}};
 remember(saved,ent(saved),state);
 return JSON.parse(JSON.stringify(state));
}
test('weekly series switches preserve the original car, Royal equipment and later bracelet changes',()=>{
 const state=apply(apply(original,0),4);
 assert.deepEqual(restore(state,ent(state)),{selectedTransport:original.selectedTransport,villaKit:original.villaKit,jewels:{arms:[[1],[]],ring:7,gold:true}});
});
test('restore a Royal vehicle variant and keep unrelated manual selections',()=>{
 const state=apply({...original,selectedTransport:'kart',villaKit:{vehicle:7,royalCoupe:7}},0);
 state.villaKit.cue=7;
 assert.deepEqual(restore(state,ent(state)).villaKit,{vehicle:7,royalCoupe:7,cue:7});
});
test('legacy weekly equipment can be removed without inventing a previous car',()=>{
 const state=apply(original,3);
 delete state.beforeWeekly;
 const result=restore(state,ent(state));
 assert.deepEqual(result.villaKit,{});
 assert.equal(result.selectedTransport,undefined);
 assert.equal(result.jewels.ring,null);
});
test('removing the three visible rewards keeps hidden games and frame untouched',()=>{
 const state=apply(original,3);
 Object.assign(state.villaKit,{table:5,frame:1,chess:4,backgammon:2,checkers:6});
 const result=restore(state,ent(state),true);
 assert.deepEqual(result.villaKit,{outfit:7,cue:3,table:5,frame:1,chess:4,backgammon:2,checkers:6});
 assert.equal(result.selectedTransport,original.selectedTransport);
 assert.equal(result.jewels.ring,7);
});
