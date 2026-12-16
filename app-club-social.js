(function(){
  'use strict';
  window.pokerSocialEscape=function(value){return String(value==null?'':value).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});};
  window.pokerSocialRequest=function(endpoint,payload){
    var control=new AbortController(),timeout=setTimeout(function(){control.abort();},18000);
    return fetch(getApiBase()+'/api/'+endpoint,{method:'POST',headers:{'Content-Type':'application/json'},cache:'no-store',signal:control.signal,body:JSON.stringify(pokerApiAuthJsonBody(payload||{}))}).then(function(r){if(r.status===401)window.dispatchEvent(new Event("poker-pwa-unauthorized"));return r.json().then(function(d){if(!r.ok||!d.ok)throw new Error(d.error||'Не удалось выполнить запрос');return d;});}).finally(function(){clearTimeout(timeout);});
  };
  // The profile and its lazy wardrobe catalog share the same in-flight Image.
  const portraitLayers = new Map();
  window.pokerProfileLayerImage = function (name) {
    if (portraitLayers.has(name)) return portraitLayers.get(name);
    const img = new Image();
    img.fetchPriority = "high";
    img.addEventListener("error", function () { portraitLayers.delete(name); }, { once: true });
    portraitLayers.set(name, img);
    const path = "./assets/player-hall/wardrobe/summer/portrait/" + name;
    if (name.startsWith("bodyBase")) {
      const picture = document.createElement("picture");
      const source = document.createElement("source");
      source.type = "image/avif";
      source.srcset = path + ".avif";
      const mobile = document.createElement("source");
      mobile.type = source.type;
      mobile.media = "(max-width: 600px)";
      mobile.srcset = path + "-mobile.avif";
      picture.append(mobile, source, img);
    }
    img.src = path + ".webp?v=2";
    return img;
  };
  window.pokerWarmProfileLayers = function (look) {
    if (!look || window.PokerGarage || window.pokerGaragePreviewCache) return;
    const bodies = { bodySlim: "Slim", bodyNormal: "Normal", bodyBelly: "Belly" };
    const body = bodies[look.body || "bodySlim"];
    if (typeof body === "string") window.pokerProfileLayerImage("bodyBase" + body + "-v3");
    if (look.body || look.suit || look.detailHand) window.pokerProfileLayerImage("hand-detail-v3");
  };
  // Share the request started by navigation with the portrait renderer.
  let ownShowcase = null;
  window.pokerLoadOwnShowcase = function () {
    const auth = window.__pokerTelegramAuth;
    if (ownShowcase && ownShowcase.auth === auth && Date.now() - ownShowcase.at < 60000) return ownShowcase.promise;
    const entry = { auth, at: Date.now() };
    entry.promise = window.pokerSocialRequest("player-hall", { action: "showcase" }).catch(function (err) {
      if (ownShowcase === entry) ownShowcase = null;
      throw err;
    });
    ownShowcase = entry;
    return entry.promise;
  };
  ["poker-auth-changed", "poker-telegram-auth", "poker-garage-saved"].forEach(function (event) {
    window.addEventListener(event, function () { ownShowcase = null; });
  });
  window.pokerSocialRequestId=function(){return Array.from(crypto.getRandomValues(new Uint8Array(12))).map(function(v){return v.toString(16).padStart(2,'0');}).join('');};
})();
