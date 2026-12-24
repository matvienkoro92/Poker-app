'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const archive=require('../lib/level-jewelry');
const {freeze}=require('../scripts/freeze-level-jewelry.cjs');
const G=require('../app-garage-catalog');

test('only stored rights and saved archived items count after the cutoff',()=>{
  const keys=G.legacyJewelry.map(i=>i.key);
  assert.equal(keys.length,6);
  assert.deepEqual(archive.beforeSwitch(17),[]);
  assert.deepEqual(archive.beforeSwitch(18),['ring:goldAces']);
  assert.deepEqual(archive.beforeSwitch(100),keys);
  assert.deepEqual(archive.granted('ring:goldAces,ring:monthChampion,ring:goldAces',{bracelet:'braceletGoldChain'}),
    ['ring:goldAces','bracelet:braceletGoldChain']);
  assert.deepEqual(archive.granted(null,{legacyJewelry:keys,level:100}),[]);
  assert.equal(G.catalog({level:100}).filter(i=>i.legacy&&i.unlocked).length,0);
});

test('saving a fitted jewel replaces only the covered piece of a tournament kit',()=>{
  const equipped={arms:[[3,1],[5]],ring:0,gold:true};
  const state={garage:{ring:'malachiteOval',bracelet:'none'},villaKit:{seriesBand:4,seriesChain:2},jewels:equipped};
  archive.savedSelection(state,{ring:'none',bracelet:'none'});
  assert.deepEqual(state.jewels,{arms:[[3,1],[5]],ring:null});
  assert.equal(state.villaKit.seriesBand,4);
  state.jewels=equipped;
  state.garage.bracelet='braceletCircuit';
  archive.savedSelection(state,{ring:'malachiteOval',bracelet:'none'});
  assert.deepEqual(state.jewels,{arms:[[],[5]],ring:0,gold:true});
  assert.deepEqual(state.villaKit,{seriesChain:2});
  assert.deepEqual(equipped,{arms:[[3,1],[5]],ring:0,gold:true});
});

function fixture(activeKey=archive.key){
  const hashes=['profiles','links','totals'];
  const sources={profiles:['ID1','ID2'],links:['ID1'],totals:['ID3']};
  const levels={ID1:30,ID2:17,ID3:0,ID4:0,tg_5:0};
  const history={
    'poker_app:villa:prizes:v2:ID4':JSON.stringify({snapshot:{level:65}}),
    'poker_app:player_hall:tg_5':JSON.stringify({garage:{ring:'diamondKing'}})
  };
  const writes=[],data=new Map();
  const redis=async commands=>commands.map(([command,key,...args])=>{
    if(command==='EXISTS')return Number(data.has(key));
    if(command==='HKEYS')return sources[key];
    if(command==='GET')return history[key]||null;
    if(command==='SCAN')return ['0',Object.keys(history).filter(k=>k.startsWith(args[1].slice(0,-1)))];
    writes.push(command);
    if(command==='HSET'){
      const hash=data.get(key)||new Map();
      for(let i=0;i<args.length;i+=2)hash.set(args[i],args[i+1]);
      data.set(key,hash);
      return args.length/2;
    }
    if(command==='EXPIRE')return 1;
    if(command==='EVAL'){
      const [count,staging,active,expected]=args;
      assert.equal(count,2);
      assert.equal(active,activeKey);
      assert.match(key,/RENAME/);
      if(data.has(active)||data.get(staging).size!==expected+1)return 0;
      data.set(active,data.get(staging));
      data.delete(staging);
      return 1;
    }
    throw Error('Unexpected Redis command '+command);
  });
  return {redis,memberProfile:async id=>({level:levels[id]}),hashes,levels,history,writes,data};
}

test('snapshot includes unworn, historically unlocked and equipped jewelry, then refuses to grant later levels',async()=>{
  const db=fixture();
  const preview=await freeze(db);
  assert.equal(preview.state,'dry-run');
  assert.equal(preview.accounts,5);
  assert.equal(preview.owners,3);
  assert.deepEqual(db.writes,[]);
  const result=await freeze({...db,apply:true});
  assert.equal(result.state,'frozen');
  assert.deepEqual(result.totals,preview.totals);
  const owners=db.data.get(archive.key);
  assert.equal(owners.get('ID1').split(',').length,3);
  assert.equal(owners.get('ID4').split(',').length,5);
  assert.equal(owners.get('tg_5'),'ring:diamondKing');
  db.levels.ID2=100;
  assert.equal((await freeze({...db,apply:true})).state,'already-frozen');
  assert.ok(!owners.has('ID2'));
  assert.equal(db.writes.filter(command=>command==='EVAL').length,1);
});

test('a failed index, profile or history read cannot publish a partial snapshot',async()=>{
  for(const problem of ['badLevel','missingStatus','emptyHistory','index','cursor','publish']){
    const db=fixture(),read=db.redis;
    if(problem==='badLevel')db.levels.ID4=101;
    if(problem==='missingStatus')db.memberProfile=async()=>({nick:'test',level:0,levelProgress:null});
    if(problem==='emptyHistory')db.history['poker_app:player_hall:tg_5']='{';
    if(problem==='index')db.hashes.push('missing');
    if(problem==='cursor')db.redis=commands=>commands[0][0]==='SCAN'?[['17',[]]]:read(commands);
    if(problem==='publish')db.redis=commands=>commands[0][0]==='EVAL'?[-1]:read(commands);
    await assert.rejects(()=>freeze({...db,apply:true}));
    assert.ok(!db.data.has(archive.key));
  }
});

test('rebalanced items stay available without a second promotion or a grant to new players',async()=>{
 const w=archive.wardrobe,db=fixture(w.key);
 assert.equal((await freeze({...db,wardrobe:true,apply:true})).state,'frozen');
 assert.ok(!db.data.has(archive.key));
 const priorWardrobe=w.granted(db.data.get(w.key).get('ID2'));
 assert.equal(priorWardrobe.length,8);
 assert.deepEqual(w.granted(null,{priorWardrobe,level:100}),[]);
 for(const key of priorWardrobe){
  const item=G.catalog({level:17}).find(i=>i.key===key);
  assert.equal(item.unlocked,false);
  assert.equal(G.catalog({level:17,priorWardrobe}).find(i=>i.key===key).unlocked,true);
  const level=item.target;
  const summary=G.levelSummary(level-1,level,[],{catalog:G.catalog({level,priorWardrobe})});
  assert.ok(!JSON.stringify(summary.cards).includes(item.title));
 }
});
