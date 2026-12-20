const test=require('node:test')
const assert=require('node:assert/strict')
const fs=require('node:fs')
test('entry only offers unseen awards, rejects outdated receipts and isolates accounts',async()=>{
 const src=fs.readFileSync(require.resolve('../lib/player-hall'),'utf8')
 const db=new Map()
 let wins=0
 const service=new Function('memberProfile','Rewards','nickKey','redis','require','fail','parse',
   src.slice(src.indexOf('function receiptKey('),src.indexOf('async function load(accountId)'))+
   ';return {entryPrizes,acknowledge,prizeStatus}')(
    async id=>({bound:!!id,nick:id}),{account:()=>({wins,counts:[wins,0,0,0,0,0,0,0],milestones:[],absolute:false})},
    x=>x,async ([[cmd,key,value]])=>[cmd==='GET'?db.get(key):db.set(key,value)],
    id=>id==='node:util'?require(id):{entitlements:async()=>[]},
    (message,status)=>{throw Object.assign(Error(message),{status})},raw=>JSON.parse(raw||'{}'))
 const pending=async(id='A')=>(await service.entryPrizes(id)).pending
 assert.equal(await pending(),false)
 for(wins=1;wins<=5;wins++){
   assert.equal(await pending(),true)
   const {snapshot}=await service.prizeStatus('A')
   await assert.rejects(service.acknowledge('A',{...snapshot,wins:wins-1}),{status:409})
   await service.acknowledge('A',snapshot)
   assert.equal(await pending(),false)
   assert.equal(await pending('B'),true)
   assert.equal(await pending(''),false)
 }
})
