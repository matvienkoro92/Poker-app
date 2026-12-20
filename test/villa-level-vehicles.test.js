const test=require('node:test')
const assert=require('node:assert/strict')
const rewards=require('../lib/villa-rewards')
const {levelVehicles}=require('../app-garage-catalog')
test('Level vehicles unlock individually and cannot borrow tournament paint',()=>{
 assert.deepEqual(levelVehicles.map(v=>v.level),[25,40,65,75,100])
 for(const {id,level} of levelVehicles){
  const kit={vehicle:id}
  const account=(level,bound=true)=>rewards.account({level,bound,nick:'test_motors'},0,{nick:'test_motors',villaKit:kit})
  for(const x of [account(level-1),account(100,false)]){
   assert.throws(()=>rewards.wardrobe(kit,x))
   assert.deepEqual(x.kit,{})
  }
  const r=account(level)
  assert.deepEqual(rewards.wardrobe(kit,r),kit)
  assert.deepEqual(r.kit,kit)
  assert.throws(()=>rewards.wardrobe({...kit,paint:id},r))
 }
})
