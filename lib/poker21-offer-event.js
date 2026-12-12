'use strict';
const {summary,availablePoker21Offer}=require('./admin-deposits');

function publication(before, after, operation) {
  const id=operation.action==='create'?operation.requestId:operation.entryId;
  if(!id)return null;
  const row=after.entries.find(e=>e.id===id);
  const previous=before.entries.find(e=>e.id===id);
  const offer=row && availablePoker21Offer(summary(row));
  if(!offer || previous && availablePoker21Offer(summary(previous))?.id===offer.id)return null;
  return {action:'published-offer',id:'published-offer:'+offer.id,
    offer:{id:offer.id,amountCents:offer.amount,bank:String(row.bank||'')}};
}
async function send(event) {
  const key=process.env.POKER21_WITHDRAWALS_SYNC_KEY;
  if(!key)throw Error('Missing Poker21 sync key');
  const response=await fetch('https://poker21-app.vercel.app/api/financial-notifications?action=published-offer',{
    method:'POST',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},
    body:JSON.stringify(event.offer),redirect:'error',signal:AbortSignal.timeout(25000)
  });
  if(!response.ok)throw Error('Poker21 offer delivery: '+response.status);
}
module.exports={publication,send};
