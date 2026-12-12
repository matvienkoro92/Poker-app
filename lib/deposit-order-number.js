'use strict';
const {createHmac} = require('node:crypto');

// A redelivered event must submit the same external order number.
function depositOrderNumber(token, eventKey) {
  const digest = createHmac('sha256', token).update(eventKey).digest('hex');
  return BigInt('0x' + digest.slice(0, 32)).toString().padStart(39, '0');
}

module.exports = {depositOrderNumber};
