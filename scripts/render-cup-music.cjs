// Offline only. Run with node scripts/render-cup-music.cjs and ffmpeg on PATH.
const {execFileSync}=require('node:child_process')
const {assets}=require('../app-hall-trophies')
const groups={
 sprint:['turbine-200','turbine-500','fast-track','fast-deep','fast-sat','saturday','energy'],
 mist:['monday','magic','hok-magic','mok','satellite','moon-clock','freeze','deep-freeze','thursday','private'],
 fight:['friday','battle','big-pko','boss','wednesday','sunday','hok','tuesday'],
 gold:['fivehundred','five','jackpot-a','jackpot-b','wow','crazy','fantastic','freeroll','rebuy','addon'],
 royal:['month','castle','champion','classic','big-evening','apc','normal'],
 time:['clock','sun-clock','twenty-one','x-poker','plo4','plo6','ok']
}
const scores={
 // chord roots in semitones, lead notes, subdivision count
 sprint:[[0,-4,-2,3],[7,12,15,19,17,19,22,24],7],
 mist:[[0,-5,-4,3],[19,15,14,12,7,10,14,15],4],
 fight:[[0,0,-2,3],[0,7,12,12,10,14,17,15],3],
 gold:[[0,3,-2,3],[12,15,19,22,24,19,17,15],5],
 royal:[[0,-4,-2,3],[7,12,15,19,15,14,17,15],3],
 time:[[0,-5,-2,3],[12,19,15,12,14,10,7,15],4]
}
const sr=44100,pi=2*Math.PI
function render(group,index){
 const [roots,line,steps]=scores[group],base=48+[2,5,0,4,7,1,3,6,8,9][index]
 const data=new Float32Array(sr*7)
 const pulse=1.02+(.025*(index%4))
 function note(midi,at,length,volume,voice){
  const hz=440*2**((midi-69)/12),w=pi*hz
  const pad=voice==='pad',bell=voice==='bell',drum=voice==='drum'
  const attack=pad?.21:drum?.005:bell?.009:.038
  for(let i=0,j=Math.round(at*sr);i<length*sr&&j<data.length;i++,j++){
   const t=i/sr,p=w*t
   const env=Math.min(t/attack,1)*Math.exp(-(pad?4:6)*t/length)*Math.min(1,(length-t)*45)
   let wave
   if(drum)wave=Math.sin(p*.72+9*(1-Math.exp(-34*t)))
   else if(pad)wave=.52*Math.sin(p*.998)+.48*Math.sin(p*1.002)+.14*Math.sin(2*p)
   else if(bell)wave=Math.sin(p)+.31*Math.sin(p*2.01)*Math.exp(-4*t)+.13*Math.sin(p*3.97)
   else wave=Math.sin(p)+.38*Math.sin(2*p)+.19*Math.sin(3*p)+.085*Math.sin(4*p)
   data[j]+=volume*env*wave
  }
 }
 for(let k=0;k<4;k++){
  const at=.04+k*pulse,root=base+roots[k],last=k===3
  const chord=[0,k===0||roots[k]===0||roots[k]===-5?3:4,7,12,19]
  chord.forEach((v,i)=>note(root+v,at+i*.013,last?3.4:2.1,i===0?.32:.17,'pad'))
  note(root-12,at,last?2.8:1.55,.37,'pad')
  note(35,at,.94,group==='fight'?.83:.44,'drum')
  if(group==='fight'&&!last)for(const beat of [.54,.79])note(41,at+beat*pulse,.45,.5,'drum')
  const count=group==='sprint'?steps+k:steps
  for(let i=0;i<count;i++){
   const slot=(i*(index%2+1)+index+k)%5
   note(root+chord[slot]+12,at+i*pulse/count,group==='mist'?1.9:.87,.104,group==='fight'?'horn':'bell')
  }
  for(let i=0;i<2;i++){
   const pos=k*2+i,degree=i===1&&!last?chord[(index+k)%4]+roots[k]+12:line[pos]
   note(base+degree,at+i*pulse*(.44+.05*(index%3)),last?2.7:1.48,.24,group==='mist'||group==='time'?'bell':'horn')
  }
 }
 for(let i=0;i<9;i++)note(base+15+[0,4,7,12,16][i%5],3.2+i*.096,1.8,.075,'bell')
 for(const [delay,gain] of [[.171,.23],[.263,.17],[.373,.12]]){
  const d=Math.round(delay*sr)
  for(let i=d;i<data.length;i++)data[i]+=gain*data[i-d]
 }
 for(let i=0;i<data.length;i++)data[i]=Math.tanh(data[i]) * Math.min(1,(data.length-i)/sr)
 return Buffer.from(data.buffer)
}
for(const key of Object.keys(assets)){
 const group=Object.keys(groups).find(g=>groups[g].includes(key))
 if(!group)throw Error('Missing score for '+key)
 execFileSync(process.env.FFMPEG||'ffmpeg',['-loglevel','error','-y','-f','f32le','-ar',String(sr),'-ac','1','-i','pipe:0','-af','loudnorm=I=-16:TP=-1.5:LRA=7','-ar','44100','-b:a','96k','assets/player-hall/cup-music/'+key+'.mp3'],{input:render(group,groups[group].indexOf(key))})
}
