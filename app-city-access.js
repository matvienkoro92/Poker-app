/* Keep the prototype closed until the server confirms the current administrator. */
(async function(){'use strict';const loading=document.getElementById('cityLoading'),start=document.getElementById('cityStart');loading.textContent='Проверяем доступ администратора…';
if(!await window.pokerCheckCityAccess?.()){loading.textContent='Город пока доступен только администратору. Войдите в основной мини-апп под аккаунтом администратора.';start.textContent='На главную';start.disabled=false;start.onclick=()=>location.assign('./');return;}
// Opt in only after opening the private test drive in this tab.
try {
 const token=sessionStorage.getItem('monkey-coast-preview')||'';
 if(/^[A-Za-z0-9_-]{43}$/.test(token)&&!new URLSearchParams(location.search).has('classic')&&window.pokerReadCityGarage?.()){
   loading.textContent='Выезжаем из гаража…';
   await new Promise((resolve,reject)=>{
     const bundle=document.createElement('script');
     bundle.onload=resolve;bundle.onerror=reject;bundle.src='./coast-v14.js';
     document.body.append(bundle);
   });
   if(await window.CoastEntry.beginCoast(token))return;
 }
}catch{loading.textContent='Открываем город…';}
const script=document.createElement('script');script.src='app-city-game.js?v=20261128-city-compact-hud';script.onerror=()=>{loading.textContent='Не удалось загрузить игру. Повторите загрузку.';start.textContent='Повторить';start.disabled=false;start.onclick=()=>location.reload();};document.body.append(script);
})();
