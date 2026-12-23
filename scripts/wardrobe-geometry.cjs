const sharp=require('sharp'),d='assets/player-hall/atelier/',rows=require(process.cwd()+'/'+d+'catalog.json')
;(async()=>{for(let b=0;b<3;b++){
const masks=[]
for(let i=0;i<87;i++){
 let parts=[]
 for(let s of [5,2,3]){
 const layer=s===3?7:s===2&&i!==3&&i!==16?6:s
 const {data,info}=await sharp(d+i+'-'+b+'-'+layer+'.webp').extractChannel('alpha').raw().toBuffer({resolveWithObject:true})
 const r=info.width===342?1:3,l=info.width===720?51:0
 parts.push((x,y)=>x>=l&&x<l+info.width/r&&data[Math.floor(y*r)*info.width+Math.floor((x-l)*r)]>110)}
 masks.push(parts)
}
let checks=0,invalid=0,waist=0,gaps=[],seen=new Set(),hips=[]
for(let p=0;p<87;p++){
 if(p===3)continue;
 const [w,a,t,leg]=rows[p][2][b]
 for(let j=0;j<87;j++){
 const [,f,,shoe]=rows[j][2][b]
 const mixed=p!==j
 let end=mixed?f+Math.max(6,...leg.map((v,l)=>v[7]+shoe[l][8]+5)):f;
 if(!mixed&&p===11&&b===2)end+=2
 for(let l=0;l<2;l++){
 const dx=mixed?Math.max(-24,Math.min(24,leg[l][5]-shoe[l][6])):0
 let m=0
 for(let x=leg[l][5]-30;x<=leg[l][5]+30;x++)for(let y=f;y<=end;y++)
 if(masks[p][1](x,w-t+(y-.5-w)*(a-w)/(end-w))&&masks[j][2](x-dx,y-f+.5)){m++;break}
 if(m<4){gaps.push([p,j,l,m]);invalid++}
 }
 for(let u=0;u<87;u++){
 if(u===3||p===16&&u!==16)continue;
 checks++
 const key=u*1e6+p*10000+end;if(seen.has(key))continue;seen.add(key)
 const v=rows[u][2][b][0],start=u===p?v:Math.min(v-9,279)
 let n=0
 for(let x=149;x<194;x+=2)for(let y=v-32;y<=v+15;y++){
 if(masks[u][0](x,y-65)&&masks[p][1](x,w-t+(y-start)*(a-w)/(end-start))){n++;break}}
 if(n<5){waist++;hips.push([u,p,j,n])}
 }
 }
}
console.log(b,{checks,invalid,waist,distinct:seen.size},JSON.stringify(gaps.slice(0,20)),JSON.stringify(hips.slice(0,10)))
}})()
