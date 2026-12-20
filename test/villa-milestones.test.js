'use strict'
const test=require('node:test')
const assert=require('node:assert/strict')
const prizes=require('../villa-collections/milestones')
const {wardrobe,account}=require('../lib/villa-rewards')
const counts=n=>Array.from({length:8},(_,i)=>i<n?1:0)
test('every milestone opens at its threshold, never before',()=>{
 for(const item of prizes(500,counts(8))){
  for(const delta of [-1,0,1]){
   const value=item.target+delta
   const x=prizes(item.metric==='wins'?value:500,counts(item.metric==='sets'?value:8)).find(t=>t.art===item.art)
   assert.equal(x.open,delta>=0,item.art)
  }
 }
 assert.equal(prizes(500,[500,0,0,0,0,0,0,0]).filter(t=>t.metric==='sets'&&t.open).length,0)
 assert(prizes(7,[1,1,1,1,1,1,0,1]).find(x=>x.art==='crown').open)
})
test('unbound players cannot claim prizes, mismatched paint is rejected',()=>{
 const empty=account({bound:false},500,{})
 for(const x of prizes(500,counts(8)).filter(t=>t.slot)){
  const kit={[x.slot]:x.id}
  assert.throws(()=>wardrobe(kit,empty),{status:400})
  assert.deepEqual(wardrobe(kit,empty,false),{})
  assert.deepEqual(wardrobe(kit,{grants:[x.id+':'+x.slot]}),kit)
 }
 assert.throws(()=>wardrobe({vehicle:11,paint:0},{grants:['11:vehicle','0:paint']}),{status:400})
})
