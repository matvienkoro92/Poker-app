import {create,step,interact,prompt} from './engine.mjs'
import assert from 'node:assert/strict'
const s=create()
const ticks=(n,a)=>{for(let i=0;i<n;i++)step(s,a,1/60)}
assert.equal(s.driving,false)
console.log('villa',s.player)
ticks(114,{z:1})
console.log('walk',s.player,prompt(s))
interact(s)
assert(s.driving)
ticks(217,{forward:1})
ticks(65,{brake:true})
console.log('road',s.car.x,s.car.z,s.car.speed,s.health)
assert(s.car.x<53&&s.health===100)
interact(s)
assert(!s.driving)
const x=s.player.x
ticks(32,{x:-1})
assert(s.player.x<x-1)
console.log('walk again',s.player)
ticks(32,{x:1})
interact(s)
assert(s.driving)
console.log('back in vehicle')
