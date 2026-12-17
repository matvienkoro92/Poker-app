const {createHash} = require('node:crypto')
const fs = require('node:fs')
module.exports = (req,res) => {
  res.setHeader('Cache-Control','private, no-store')
  res.setHeader('Referrer-Policy','no-referrer')
  res.setHeader('Content-Security-Policy',"default-src 'self' blob: data:; script-src 'self' 'unsafe-inline' blob:; style-src 'self' 'unsafe-inline'; connect-src 'self' blob: data:; frame-ancestors 'none'; base-uri 'none'")
  if (process.env.VERCEL_ENV !== 'preview' ||
      process.env.VERCEL_GIT_COMMIT_REF !== 'vilkins/city-preview' ||
      Date.now() >= Date.parse('2026-12-19T11:00:00Z') ||
      req.method !== 'POST' || typeof req.body?.key !== 'string' ||
      createHash('sha256').update(req.body.key.trim()).digest('hex') !== 'edeb565bf2f8f2cd5db8d4b7225dba16fed601c0c659f6987752765b6742ddf9') {
    return res.status(403).end('Preview unavailable')
  }
  const game = fs.readFileSync('app-city-game.js','utf8')
  const template = fs.readFileSync('city-play.html','utf8')
  const html = template.slice(0,template.indexOf('<script src="app-auth.js"')) +
    "<script src=\"/app-garage-catalog.js\"></script><script>window.pokerReadCityGarage = () => ({\n  accountId: 'offline-preview', selectedTransport: 'kart',\n  loadout: {...window.PokerGarage.defaults}, stats: {},\n  hall: {items: [], shelves: [], featured: []}, returnUrl: location.origin + \"/\"\n});</script><script>" +
    game + '\n</script></body></html>'
  res.setHeader('Content-Type','text/html; charset=utf-8')
  res.end(html)
}
