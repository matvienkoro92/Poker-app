'use strict'
const test=require('node:test')
const assert=require('node:assert/strict')
const R=require('../lib/villa-rewards')
test('archive corrections preserve eligible bands without trusting stale nested gear',()=>{
 const nick='audit',jewels={arms:[[5,1],[1]],ring:7}
 const award=R.account({bound:true,nick},6,{nick,jewels,villaKit:'invalid'})
 assert.deepEqual(award.equipped,{arms:[[5,1],[]],ring:null})
 assert.throws(()=>R.choose(jewels,award),{status:400})
 assert.throws(()=>R.wardrobe('invalid',award),{status:400})
 const garage={loadout:{hat:'cap',villaKit:{vehicle:7},villaJewels:jewels}}
 const guest=R.account({bound:false},99,{nick,jewels})
 assert.deepEqual(R.decorate(garage,guest).loadout,{hat:'cap'})
 assert.deepEqual(R.decorate(garage,award).loadout.villaJewels,{...award.equipped,gold:false})
 assert.equal(garage.loadout.villaKit.vehicle,7)
})
test('only calendar winners get weekly gear and repeated rows count once',()=>{
 const calendar=[[['date',[[1,'a'],[2,'b']]]]]
 const row={place:1,tournament:'Magic',tournamentId:'date|18:00|Magic',nick:'a'}
 const index=R.indexRows([row,row,{...row,nick:'b'}],calendar,x=>x)
 assert.equal(index.get('a')[0],1)
 assert.equal(index.has('b'),false)
})
