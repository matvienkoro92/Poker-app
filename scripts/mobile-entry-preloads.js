"use strict";

// Discover classic defer scripts early without moving their execution.
// Keep the viewport declaration ahead of the media query.
function mobileEntryPreloads(html) {
  const sources = [...html.matchAll(/<script defer src="(\.\/[^"]+\.js(?:\?[^"]*)?)"><\/script>/g)]
    .map(match => match[1])
    .filter(src => !/^(?:\.\/telegram-web-app\.js|\.\/app-\w+-bundle-)/.test(src));
  const links = [...new Set(sources)].map(src =>
    '<link media="(max-width: 600px)" rel="preload" as="script" fetchpriority="high" href="' + src + '">'
  ).join("");
  const feed = '<template id="clubFeedPreloads">';
  if (!links || !html.includes(feed) || !html.split(feed)[0].includes('name="viewport"')) throw Error("Review mobile startup markup");
  return html.replace(feed, () => links + feed);
}

module.exports = { mobileEntryPreloads };
