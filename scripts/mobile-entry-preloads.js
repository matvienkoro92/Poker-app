"use strict";

// Discover classic defer scripts early without moving their execution.
// Keep the viewport declaration ahead of the media query.
function mobileEntryPreloads(html) {
  const sources = [...html.matchAll(/<script defer src="(\.\/[^"]+\.js(?:\?[^"]*)?)"><\/script>/g)]
    .map(match => match[1])
    .filter(src => !/^(?:\.\/telegram-web-app\.js|\.\/app-\w+-bundle-)/.test(src));
  // Scripts after the auth bundle can download while the browser lays out
  // the home page. Let blocking styles and the initial scripts finish first.
  const auth = html.search(/<script defer src="\.\/app-auth-bundle-/);
  // Keep the remaining classic defer scripts in order, but let the parser
  // discover tracking/admin scripts instead of preloading them before the UI.
  const play = sources.findIndex(src => /^\.\/app-play-flow\.js(?:\?|$)/.test(src));
  if (play >= 0) sources.length = play + 1;
  const links = [...new Set(sources)].map(src => {
    const late = auth >= 0 && html.indexOf('<script defer src="' + src + '"') > auth;
    return '<link media="(max-width: 600px)" rel="preload" as="script" fetchpriority="' +
      (late ? "low" : "high") + '" href="' + src + '">';
  }).join("");
  const feed = '<template id="clubFeedPreloads">';
  if (!links || !html.includes(feed) || !html.split(feed)[0].includes('name="viewport"')) throw Error("Review mobile startup markup");
  return html.replace(feed, () => links + feed);
}

// The primary sheet is named "styles.css" with no suffix. Its template copy
// for the news deep link is inert and cannot start a normal home download.
function prioritizeEntryStyles(html, imports) {
  const sheets = new Set(Array.from(
    html.matchAll(/<link rel="stylesheet" href="(\.\/styles[^" ?]*\.css(?:\?[^" ]+)?)"/g),
    match => match[1]
  ));
  const main = [...sheets].find(href => /^\.\/styles\.css(?:\?|$)/.test(href));
  const charset = '<meta charset="UTF-8" />';
  if (!main || !html.includes(charset)) throw Error("Missing startup stylesheet or charset");
  const hints = [...new Set([main, ...sheets, ...imports])].map(href =>
    '<link rel="preload" as="style"' + (href === main ? ' fetchpriority="high"' : '') + ' href="' + href + '">'
  ).join("");
  return html.replace(charset, () => charset + hints);
}

function inlineBootScripts(html, read) {
  return html.replace(/<script src="(?:\.\/)?(app-game-touch-guard\.js|asset-runtime-config\.js)(?:\?[^"]*)?"><\/script>/g,
    (_, file) => {
      const code = read(file);
      if (/<\/script/i.test(code)) throw Error("Unsafe inline script: " + file);
      return "<script>" + code + "</script>";
    });
}

module.exports = { mobileEntryPreloads, prioritizeEntryStyles, inlineBootScripts };
