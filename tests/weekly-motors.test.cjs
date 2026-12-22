const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const window={};
vm.runInNewContext(fs.readFileSync('app-weekly-motors.js','utf8'),{window,setTimeout});
const motors=window.PokerWeeklyMotors;
function audioContext(){
 const sources=[];
 const param=()=>({setTargetAtTime(value){this.value=value}});
 return {currentTime:0,sources,createBuffer(ch,length,sampleRate){
  const samples=new Float32Array(length);
  return {duration:length/sampleRate,sampleRate,getChannelData:()=>samples};
 },createBufferSource(){
  const source={playbackRate:param(),connect:g=>g,start(){sources.push(this)}};
  return source;
 },createGain:()=>({gain:param(),connect(){}})};
}
test('weekly engine selection does not override other transports',()=>{
 for(const model of ['mustang-gt500','bmw-e60','scooter','bicycle'])assert.equal(motors.idFor(model,0),-1);
 for(const id of [null,undefined,-1,7,10,'1'])assert.equal(motors.idFor('kart',id),-1);
});
test('all seven weekly engines have distinct, bounded starts and revs',async()=>{
 const ctx=audioContext();
 for(const mode of ['start','rev']){
  const signatures=new Set();
  for(let id=0;id<7;id++){
   assert.equal(motors.idFor('kart',id),id);
   const b=await motors.render(ctx,id,mode),pcm=b.getChannelData(0);
   assert.equal(b.duration,mode==='start'?7:3.2);
   assert.ok(pcm.every(x=>Number.isFinite(x)&&Math.abs(x)<.92));
   const rms=Math.sqrt(pcm.reduce((s,x)=>s+x*x,0)/pcm.length);
   assert.ok(rms>.09&&rms<.23);
   if(mode==='start')assert.ok(Math.abs(pcm.at(-1)-pcm[4.5*b.sampleRate])<.05);
   else assert.equal(Math.abs(pcm.at(-1)),0);
   signatures.add(pcm.slice(24000,24100).join());
  }
  assert.equal(signatures.size,7);
 }
});
test('city starts two looping RPM bands and changes pitch on acceleration',async()=>{
 const {createDriveAudio}=await import('../scripts/city-game/drive-audio.mjs');
 for(let id=0;id<7;id++){
  const ctx=audioContext();
  const drive=await createDriveAudio(ctx,{}, {villaKit:{vehicle:id}},motors);
  assert.equal(ctx.sources.length,2);
  assert.ok(ctx.sources.every(s=>s.loop&&s.loopStart===.25&&s.loopEnd===2));
  const idle=drive(0,24),initial=ctx.sources[1].playbackRate.value;
  assert.ok(drive(4,24)>idle);
  assert.ok(ctx.sources[1].playbackRate.value>initial);
  for(let speed=0;speed<=24;speed++)drive(speed,24);
  assert.ok(ctx.sources[1].playbackRate.value<2.1);
 }
});
