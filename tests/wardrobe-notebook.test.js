'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {sync,validate}=require('../lib/wardrobe-notebook');
const G=require('../app-garage-catalog');
const stats={level:100};
const book={room:2,stars:['suit:navyBusiness'],looks:[{name:'Вечер',pieces:{...G.outfitSets[11].pieces,body:'bodyBelly',atelier:'37,37,37,37'}}]};
function storage(){
 const rows=new Map();
 return async ([[op,key,_,id,prev,next]])=>{
  if(op==='GET')return [rows.get(key)||null];
  assert.equal(op,'EVAL');
  if((rows.get(id)||'')!==prev)return [0];
  rows.set(id,next);return [1];
 };
}
test('notebook persists separately per authenticated player and rejects stale device writes',async()=>{
 const redis=storage(),send=(owner,body)=>sync(owner,{owner,...body},redis,async()=>stats);
 const initial={version:0,notebook:book};
 const replies=await Promise.all([send('ID1',initial),send('ID1',initial)]);
 assert.equal(replies.filter(x=>x.conflict).length,1);
 const result=(await send('ID1')).notebook;
 assert.equal(result.looks[0].pieces.atelier,'37,37,37,37');
 assert.equal(result.looks[0].pieces.body,'bodyBelly');
 assert.deepEqual(result.stars,book.stars);
 assert.equal(result.room,2);
 assert.equal((await send('ID2')).notebook,null);
 await assert.rejects(send('ID2',{owner:'ID1'}),{status:400});
 const removed=await send('ID1',{version:1,notebook:{room:0,looks:[],stars:[]}});
 assert.equal(removed.notebook.version,2);
 assert.deepEqual((await send('ID1')).notebook.looks,[]);
});
test('locked favorites are bookmarks only and never grant equipment',()=>{
 const locked={...book,stars:['watch:diamondRoyal'],looks:[]};
 assert.deepEqual(validate(locked,{level:1}),locked);
 for(const pieces of [{watch:'diamondRoyal'},{ring:'monthChampion'},{paint:'ruby'},{atelier:'16,16,16,16'}])
  assert.throws(()=>validate({...book,looks:[{name:'X',pieces}]},{level:1}),{status:400});
 for(const change of [{room:3},{stars:['bad']},{looks:[...book.looks,...book.looks]}])
  assert.throws(()=>validate({...book,...change},stats),{status:400});
});

test('named looks retain earned tournament outfits and reject unearned replacements',()=>{
 const next=prize=>({...book,looks:[{...book.looks[0],prize}]});
 const owner={...stats,grants:['0:outfit']};
 const saved=validate(next(0),owner);
 assert.equal(saved.looks[0].prize,0);
 assert.throws(()=>validate(next(7),owner,saved));
 assert.throws(()=>validate(next('0'),owner));
});
