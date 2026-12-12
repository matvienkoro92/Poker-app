const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const html = fs.readFileSync('index.html', 'utf8');
const read = file => fs.readFileSync(file, 'utf8');

test('home keeps secondary tools outside the initial script list', () => {
  const tags = html.match(/<script [^>]+>/g);
  for (const [file, domain] of Object.entries({
    'app-visitors-dialogs': 'visitor-dialogs', 'app-tournament-bet': 'tournament-bet',
    'app-tournament-share': 'tournament-share', 'app-home-tasks': 'club-tasks',
    'poker-tasks-data': 'club-tasks', 'app-home-gazette-comments': 'home-dialogs',
    'app-home-club-info-modals': 'home-dialogs', 'app-home-vpn-proxy-modal': 'home-dialogs'
  })) {
    const entries = tags.filter(tag => tag.includes('src="./' + file + '.js'));
    assert.equal(entries.length, 1, file);
    assert.ok(entries[0].includes('type="application/poker-lazy"'), file);
    assert.ok(entries[0].includes('data-poker-lazy-domain="' + domain + '"'), file);
  }
  assert.match(html, /<script defer src="\.\/app-visitors-admin\.js/);
  assert.ok(html.indexOf('poker-tasks-data.js') < html.indexOf('app-home-tasks.js'));
});

test('visitor access stays in the shell and sending controls require the dialogs', () => {
  const shell = read('app-visitors-admin.js');
  assert.match(shell, /function ensureVisitorsAdminAccess/);
  assert.doesNotMatch(shell, /function sendAdminPush/);
  assert.match(read('app-visitors-dialogs.js'), /function sendAdminPush/);
});

test('chat access and feed effects do not block the first screen', () => {
  assert.doesNotMatch(read('styles-layout.css'), /\.chat-club-access-modal\s*\{/);
  assert.match(read('styles-chat-access.css'), /\.chat-club-access-modal\s*\{/);
  assert.match(read('styles-home-feed-details.css'), /@keyframes home-friend-news-skeleton/);
  for (const file of ['styles-chat-access.css','styles-home-feed-details.css']) {
    assert.ok(html.split('\n').some(line=>line.includes(file) && line.includes('application/poker-lazy-style')));
  }
});
