"use strict";
// The tour subscribes only to club announcements and draws. No game or reward operations.
const announcements="poker_app:gazette_subscribers";
const welcomed="poker_app:club_welcome_greeted:v1";
async function update(commands,chatId,unsubscribe,write){
  if(!/^[1-9]\d*$/.test(chatId))throw Error("private_telegram_required");
  await write([...commands,[unsubscribe?"SREM":"SADD",announcements,chatId]],{context:"tour.consent"});
}
// Delivery stays off unless explicitly enabled. Never accept a destination from the request body.
async function greet(chatId,claim,send){
  if(!/^[1-9]\d*$/.test(chatId))return false;
  const result=await claim("SADD",welcomed,chatId);
  if(Number(result?.result)!==1)return false;
  await send({chat_id:chatId,text:"Добро пожаловать в Two Aces! ♠️ Здесь я буду присылать новости клуба, анонсы турниров и розыгрышей. Отключить уведомления можно в профиле, в разделе «Моя клубная карта».\n\nПокерМанки"});
  return true;
}
module.exports={update,greet};
