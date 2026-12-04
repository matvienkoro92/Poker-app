'use strict';

async function reply(message,token){
  const chat=message.chat.id;
  if(String(chat)!==String(await require('./tracking-link-milestones').playersGroup()))return false;
  const raffles=await require('./api-handlers/raffles').openGroupRaffles();
  const clock=new Intl.DateTimeFormat('ru-RU',{timeZone:'Europe/Moscow',day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'});
  for(let offset=0;offset<Math.max(1,raffles.length);offset+=10){
    const page=raffles.slice(offset,offset+10);
    const lines=[page.length?'🎟 Актуальные розыгрыши':'Сейчас нет открытых розыгрышей.'];
    const buttons=[];
    for(const [i,raffle] of page.entries()){
      const number=offset+i+1;
      lines.push(number+'. '+String(raffle.title||'Розыгрыш').slice(0,200)+' · до '+clock.format(new Date(raffle.endDate))+' МСК');
      if(raffle.ticketSummary)lines.push(raffle.ticketSummary);
      buttons.push([{text:raffles.length===1?'Участвовать':'Участвовать · №'+number,url:'https://t.me/Poker_dvatuza_bot/DvaTuza?startapp=r_'+encodeURIComponent(raffle.id)}]);
    }
    const payload={chat_id:chat,text:lines.join('\n'),reply_parameters:{message_id:message.message_id}};
    if(message.is_topic_message)payload.message_thread_id=message.message_thread_id;
    if(buttons.length)payload.reply_markup={inline_keyboard:buttons};
    const response=await require('./telegram-group-policy').guardedFetch('https://api.telegram.org/bot'+token+'/sendMessage',{
      method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),signal:AbortSignal.timeout(8000)
    },'raffle-command');
    if(!response.ok||!(await response.json()).ok)throw Error('Raffle reply failed');
  }
  return true;
}
module.exports={reply};
