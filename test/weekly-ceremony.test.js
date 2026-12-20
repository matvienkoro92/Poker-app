'use strict'
const test=require('node:test')
const assert=require('node:assert/strict')
const {indexRows}=require('../lib/villa-rewards')
test('weekly ceremony uses the newest eligible win per series regardless of archive order',()=>{
 const calendar=Array.from({length:7},()=>[])
 calendar[2]=['02','09','16'].map(d=>[d,[[1,'Nick']]])
 const row=(day,reward,place=1)=>({nick:'Nick',date:'2026-12-'+day+'T18:00:00',tournamentId:day+'|18:00',place,reward,tournament:'Series'})
 const rows=[row('09',4500),row('02',500),row('16',200,2),row('09',4500)]
 for(const list of [rows,rows.slice().reverse()]){
  const latest=new Map()
  const counts=indexRows(list,calendar,n=>n.toLowerCase(),latest)
  assert.equal(counts.get('nick')[2],2)
  assert.equal(latest.get('nick')[2].reward,4500)
  assert.equal(latest.get('nick')[0],null)
 }
})
