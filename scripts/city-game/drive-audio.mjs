// The city uses the same combustion pattern as the profile. Crossfade two
// steady RPM bands instead of repeatedly playing a recorded acceleration.
export async function createDriveAudio(ctx,output,look,motors=window.PokerWeeklyMotors){
 const id=motors?.idFor(look?.transport,look?.villaKit?.vehicle)??-1;
 if(id<0){
  const source=ctx.createOscillator(),filter=ctx.createBiquadFilter();
  filter.type='lowpass';filter.frequency.value=420;
  source.type='sawtooth';
  source.frequency.value=48;
  source.connect(filter).connect(output);
  source.start();
  return speed=>{source.frequency.setTargetAtTime(42+speed*4,ctx.currentTime,.08);return .018};
 }
 const m=motors.motors[id];
 const buffers=await Promise.all(['idle','road'].map(mode=>motors.render(ctx,id,mode)));
 if(ctx.state==='closed')return null;
 const [idle,road]=buffers.map(buffer=>{
  const source=ctx.createBufferSource(),gain=ctx.createGain();
  source.buffer=buffer;
  source.loop=true;
  source.loopStart=.25;
  source.loopEnd=buffer.duration;
  gain.gain.value=0;
  source.connect(gain).connect(output);
  source.start();
  return {source,gain};
 });
 const cruise=m.rpm+(m.red-m.rpm)*.42;
 const gears=m.diesel?[.32,.64,1]:[.22,.39,.57,.78,1];
 let gear=0;
 return (speed,limit)=>{
  const v=Math.min(1,speed/limit);
  if(gear<gears.length-1&&v>gears[gear])gear++;
  else if(gear>0&&v<gears[gear-1]*.82)gear--;
  const load=v/gears[gear];
  const rpm=m.rpm+(m.red-m.rpm)*load*.86;
  const blend=Math.min(1,load*4);
  const t=ctx.currentTime;
  idle.source.playbackRate.setTargetAtTime(Math.min(2.1,rpm/m.rpm),t,.085);
  road.source.playbackRate.setTargetAtTime(Math.max(.45,rpm/cruise),t,.085);
  idle.gain.gain.setTargetAtTime(Math.sqrt(1-blend),t,.055);
  road.gain.gain.setTargetAtTime(Math.sqrt(blend),t,.055);
  return .055+.07*load;
 };
}
