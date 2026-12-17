/* Keep the prototype closed until the server confirms the current administrator. */
(async function(){'use strict';const loading=document.getElementById('cityLoading'),start=document.getElementById('cityStart');loading.textContent='Проверяем доступ администратора…';
if(!await window.pokerCheckCityAccess?.()){loading.textContent='Город пока доступен только администратору. Войдите в основной мини-апп под аккаунтом администратора.';start.textContent='На главную';start.disabled=false;start.onclick=()=>location.assign('./');return;}
let token=location.hash.slice(1)
try{token=token||sessionStorage.getItem('monkey-coast-preview')||''}catch{}
if(!/^[A-Za-z0-9_-]{43}$/.test(token)){
 loading.textContent='Для первого запуска нужна полная ссылка V18. Открой её в этой вкладке.'
 start.hidden=true
 return
}
loading.textContent='Загружаем виллу…'
try{
 await new Promise((ok,fail)=>{
   const bundle=document.createElement('script')
   bundle.onload=ok;bundle.onerror=fail;bundle.src='./coast-v18.js'
   document.body.append(bundle)
 })
 if(await window.CoastEntry.beginCoast(token))return
}catch{loading.textContent='Гараж недоступен. Запускаем клубный карт…'}
location.replace('./downloads/monkey-lab/index.html#'+token)
})();
