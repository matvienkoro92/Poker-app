'use strict';
const crypto = require('node:crypto');
module.exports = async function handler(req,res) {
  res.setHeader('Cache-Control','no-store');
  if (req.method !== 'GET' && req.method !== 'POST') return res.status(405).json({ok:false});
  const expected = process.env.CRON_SECRET || '';
  const supplied = String(req.headers?.['x-cron-secret'] || String(req.headers?.authorization || '').replace(/^Bearer\s+/i,''));
  if (!expected || Buffer.byteLength(expected)!==Buffer.byteLength(supplied) || !crypto.timingSafeEqual(Buffer.from(expected),Buffer.from(supplied))) return res.status(403).json({ok:false});
  try {
    const poll = require('../raffle-cash-poll').cashPoll();
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body;
    const token = String(body?.cashPoll || req.query?.cashPoll || '');
    if (token) console.info('cash-poll received',token.slice(0,36),Date.now());
    await poll.consume(token);
    if (token && !await poll.pending()) return res.status(200).json({ok:true,idle:true});
    let result;
    try {
      result = await require('../table-subscription-coordinator').runCoordinator();
    } finally {
      // Continue after API failures too; the ordinary cron also repairs missed timers.
      await poll.schedule();
    }
    return res.status(200).json({ok:true,...(result || {busy:true})});
  }
  catch(error) { console.error('table-subscriptions',error.message); return res.status(503).json({ok:false}); }
};
