// Rebuild the static previews after replacing a weekly reward. Keep full-size
// art in the fitting room and do not send whole 4x4 sheets for a single icon.
const fs=require('node:fs');
const path=require('node:path');
const sharp=require('sharp');
const dir=path.join(__dirname,'..','villa-collections');
const dest=path.join(dir,'previews');
const source=name=>sharp(path.join(dir,name+'.webp'));
function save(image,name,size){
 return image.resize({width:size,height:size,fit:'inside',withoutEnlargement:true})
  .webp({quality:86}).toFile(path.join(dest,name+'.webp'));
}
async function generate(){
 fs.mkdirSync(dest,{recursive:true});
 for(let i=0;i<7;i++){
  const sheet=source('weekly-'+i);
  const {width,height}=await sheet.metadata();
  const outfit=i===4?source('knockout-500-11'):sheet.extract({left:width*3/4,top:height/2,width:width/4,height:height/4});
  await Promise.all([
   save(source(i?'ring-'+i+'-gold':'mystery-gold-ring'),i+'-9',320),
   save(outfit,i+'-11',320),
   save(source('seriesBand-'+i),i+'-16',420),
   save(source('seriesChain-'+i),i+'-17',320),
   save(source('fleet-'+i+'-0'),i+'-0',360)
  ]);
 }
}
generate().catch(error=>{console.error(error);process.exitCode=1});
