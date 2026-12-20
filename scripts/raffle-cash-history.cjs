"use strict";
// Keep only ring game fees (kopecks) from complete weekly Poker21 reports.
const fs=require("node:fs");
const path=require("node:path");
function cashHistory(periods){
  const result=[];
  for(const period of periods){
    const rows=period.directory?.clubs?.find(c=>String(c.id)==="758417")?.playerRows;
    if(!Array.isArray(rows))continue;
    const {startDate,endDate}=period;
    if(![startDate,endDate].every(d=>/^\d{4}-\d{2}-\d{2}$/.test(d)) ||
      Date.parse(endDate)-Date.parse(startDate)!==6*86400000)throw Error("Invalid week");
    const fees={},seen=new Set();
    for(const row of rows){
      const id=String(row.id);
      if(!/^\d+$/.test(id)||seen.has(id)||!Number.isFinite(row.cashRake)||row.cashRake<0)throw Error("Invalid cash row");
      seen.add(id);
      if(row.cashRake)fees[id]=Math.round(row.cashRake*100);
    }
    result.push({startDate,endDate,fees});
  }
  result.sort((a,b)=>a.startDate.localeCompare(b.startDate));
  if(!result.length||result.some((p,i)=>i && p.startDate<=result[i-1].endDate))throw Error("Missing or overlapping weeks");
  return result.slice(-6);
}
function save(periods){
  const data=cashHistory(periods);
  fs.writeFileSync(path.resolve(__dirname,"../lib/raffle-cash-history.json"),JSON.stringify(data)+"\n");
}
if(require.main===module)save(JSON.parse(fs.readFileSync(process.argv[2],"utf8")).periods);
module.exports={save,cashHistory};
