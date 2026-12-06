const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

test('summary does not request the paused review counter', () => {
  const source = fs.readFileSync(require.resolve('../app-my-summary.js'), 'utf8');
  assert.doesNotMatch(source, /action\s*:\s*['"]unread['"]/);
});
