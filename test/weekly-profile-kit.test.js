'use strict'
const test=require('node:test')
const assert=require('node:assert/strict')
const fs=require('node:fs')
const path=require('node:path')
const rewards=require('../lib/villa-rewards')
const garage=require('../app-garage-catalog')
const file=name=>path.resolve(__dirname,'../villa-collections',name)
test('weekly sets have seven different frames, ring atlas and all preview sheets',()=>{
 const frames=Array.from({length:7},(_,i)=>garage.weeklyFrame(i))
 assert.equal(new Set(frames).size,7)
 assert.ok(frames.every(src=>src.startsWith('data:image/svg+xml')))
 for(const suffix of ['rings',0,1,2,3,4,5,6]){
  const buf=fs.readFileSync(file('weekly-'+suffix+'.webp'))
  assert.equal(buf.toString('ascii',8,12),'WEBP')
 }
})
test('variant equipment requires its own series and cannot overwrite a different series',()=>{
 for(let i=0;i<7;i++){
  const other=(i+1)%7
  const ent={grants:['vehicle','paint','edition','outfit','platinum'].flatMap(key=>[i+':'+key,other+':'+key])}
  for(const key of ['paint','edition','platinum']){
   const base=key==='platinum'?'outfit':'vehicle'
   const kit={[key]:i,[base]:i}
   assert.deepEqual(rewards.wardrobe(kit,ent),kit)
   assert.throws(()=>rewards.wardrobe({...kit,[base]:other},ent),{status:400})
  }
  assert.throws(()=>rewards.wardrobe({paint:i,edition:i,vehicle:i},ent),{status:400})
 }
})
