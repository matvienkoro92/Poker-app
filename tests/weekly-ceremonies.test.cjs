const test=require('node:test');
const assert=require('node:assert/strict');
const {grantsFor,wardrobe,decorate}=require('../lib/villa-rewards');
const {pending,key,receipt}=require('../lib/weekly-ceremonies');
test('every evening series unlocks its own band on win two and chain on win three',()=>{
 for(let i=0;i<7;i++)for(let n=0;n<5;n++){
  const counts=Array(8).fill(0);counts[i]=n;
  const r=grantsFor(n,counts);
  for(const [slot,min] of [['seriesBand',2],['seriesChain',3]]){
   const item={[slot]:i};
   if(n<min)assert.throws(()=>wardrobe(item,r),{status:400});
   else assert.deepEqual(wardrobe(item,r),item);
   assert.throws(()=>wardrobe({[slot]:(i+1)%7},r),{status:400});
   assert.deepEqual(wardrobe(item,r,false),n>=min?item:{});
  }
 }
 const r=grantsFor(3,[0,0,0,0,0,0,0,3]);
 assert.throws(()=>wardrobe({seriesBand:7},r),{status:400});
 const loadout=decorate({loadout:{}},{...r,kit:{seriesBand:1,seriesChain:2},equipped:{arms:[[],[]],ring:null}}).loadout;
 assert.equal(loadout.villaKit.seriesBand,1);
});
test('historical tiers are queued independently and replay does not unlock items',()=>{
 assert.deepEqual(pending([3,1,0,0,0,0,0,3],[]),[{series:0,tier:1},{series:0,tier:2},{series:0,tier:3},{series:1,tier:1}]);
 assert.deepEqual(pending([4,1],['0:1','1:1','0:3']),[{series:0,tier:2}]);
 assert.deepEqual(pending([1,0],['0:1']),[]);
 assert.notEqual(key('A','nick'),key('B','nick'));
});
test('cannot acknowledge another player or a locked tier',async()=>{
 await assert.rejects(receipt('a',{accountId:'b',tier:2,series:0}),{status:400});
 const social=require('../lib/club-social'),old=social.memberProfile;
 social.memberProfile=async()=>({bound:false});
 try{await assert.rejects(receipt('a',{accountId:'a',tier:2,series:0}),{status:403})}
 finally{social.memberProfile=old}
});
