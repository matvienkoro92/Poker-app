const fs = require('node:fs')
if (process.env.VERCEL_ENV !== 'preview' || process.env.VERCEL_GIT_COMMIT_REF !== 'vilkins/city-preview') throw Error('Preview branch only')
const out = 'city-dist/'
fs.mkdirSync(out, {recursive:true})
for (const name of ["app-garage-radio.js","app-hall-trophies.js","app-garage-catalog.js","styles-city-game.css","styles-city-radio.css"]) fs.copyFileSync(name,out+name)
for (const dir of ['city-animals','city-landscape','city-vehicles','city-interior','city-guests','player-hall/character-3d','garage','cooler-flight','last-buy-in']) {
  const name = 'assets/'+dir
  if (fs.existsSync(name)) fs.cpSync(name,out+name,{recursive:true,filter:p=>fs.statSync(p).isDirectory() || /\.(webp|png|jpg|jpeg|bin|glb|gltf|svg|mp3|ogg|ktx2)$/i.test(p)})
}
fs.writeFileSync(out+'index.html', `<!doctype html><meta charset=utf-8><meta name="viewport" content="width=device-width,initial-scale=1"><title>Two Aces · Тест города</title>
<body style="background:#05231d;color:#ffe1a0;font:18px system-ui;text-align:center;padding:12vh 1rem">
<h2>Two Aces · Тест города</h2><p>Тестовый карт · Без клубного аккаунта</p>
<form action="/play" method="post"><input style="padding:12px" name="key" type="password" placeholder="Ключ доступа" required autocomplete="off"><button style="padding:12px">Войти</button></form></body>`)
