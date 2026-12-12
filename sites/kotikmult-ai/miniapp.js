'use strict';

const {products, botProducts, packageCollections, serviceOffers, documents, checkoutOptions} = window.kotikMultCatalog;
const webApp = window.Telegram?.WebApp;
const bot = 'https://t.me/KotikMultClub_bot';
const price = value => value.toLocaleString('ru-RU') + ' ₽';

function element(tag, text, className) {
  const item = document.createElement(tag);
  if (text) item.textContent = text;
  if (className) item.className = className;
  return item;
}

function card(offer, id, image, label) {
  const article = element('article', '', 'card');
  const body = element('div', '', 'card-body');
  if (image) {
    const picture = element('img');
    picture.src = '/assets/bot/' + image + '.jpg';
    picture.alt = '';
    picture.loading = 'lazy';
    article.append(picture);
  }
  body.append(element('h2', offer.title), element('p', [price(offer.price), offer.term].filter(Boolean).join(' '), 'price'));
  const paragraphs = offer.description.split('\n\n').map(text => text.replace(/<\/?b>/g, ''));
  body.append(element('p', paragraphs[0]));
  const details = element('details', '', 'offer-details');
  details.append(element('summary', offer.term ? 'Как проходит месяц' : 'Что входит и какой результат'));
  for (const paragraph of paragraphs.slice(1)) details.append(element('p', paragraph));
  if (Array.isArray(offer.contents)) {
    const list = element('ul');
    for (const entry of offer.contents) list.append(element('li', entry));
    details.append(list);
  } else if (offer.contents) details.append(element('p', offer.contents));
  if (offer.result) details.append(element('p', 'Результат. ' + offer.result));
  body.append(details);

  const options = checkoutOptions[offer.price];
  if (options) {
    const payments = element('div', '', 'payment-options');
    payments.append(element('p', 'К оплате ' + price(options[0][1]) + '. Выберите платёжный сервис.'));
    for (const [provider, total, url] of options) {
      const payment = element('a', provider + ' · ' + price(total) + ' ↗', 'primary');
      payment.href = url;
      payment.target = '_blank';
      payment.rel = 'noopener';
      payment.dataset.checkout = '';
      payments.append(payment);
    }
    payments.append(element('p', 'После оплаты сообщите в поддержку название предложения и номер платежа.'));
    body.append(payments);
  }

  const link = element('a', label + ' →', 'primary');
  link.href = bot + '?start=' + id;
  body.append(link);
  article.append(body);
  return article;
}

const courses = document.getElementById('course-list');
for (const [command, offer] of Object.entries(serviceOffers)) {
  courses.append(card(offer, command.slice(1), 'buy', 'Условия в боте'));
}
for (const id of [...botProducts].reverse()) {
  courses.append(card(products[id], id, id, 'Открыть курс в боте'));
}

const kits = document.getElementById('kit-list');
for (const [id, collection] of Object.entries(packageCollections)) {
  kits.append(element('h2', collection.title));
  for (const [index, offer] of [...collection.packages.entries()].reverse()) {
    kits.append(card(offer, id + '-' + index, '', 'Открыть набор в боте'));
  }
}

for (const [title, path] of documents) {
  const item = element('li');
  const link = element('a', title + ' ↗');
  link.href = '/' + path.replace(/\.html$/, '');
  link.target = '_blank';
  link.rel = 'noopener';
  item.append(link);
  document.getElementById('document-list').append(item);
}

const screens = [...document.querySelectorAll('.screen')];
const tabs = [...document.querySelectorAll('.tabs a')];
function navigate() {
  const selected = screens.find(screen => '#' + screen.id === location.hash) || screens[0];
  for (const screen of screens) screen.hidden = screen !== selected;
  for (const tab of tabs) {
    if (tab.hash === '#' + selected.id) tab.setAttribute('aria-current', 'page');
    else tab.removeAttribute('aria-current');
  }
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', navigate);
navigate();

if (webApp?.initData) {
  webApp.ready();
  webApp.expand();
  document.addEventListener('click', event => {
    const payment = event.target.closest('a[data-checkout]');
    if (payment && !event.defaultPrevented && typeof webApp.openLink === 'function') {
      event.preventDefault();
      webApp.openLink(payment.href);
      return;
    }
    const link = event.target.closest('a[href^="https://t.me/"]');
    if (!link || event.defaultPrevented || typeof webApp.openTelegramLink !== 'function') return;
    event.preventDefault();
    webApp.openTelegramLink(link.href);
  });
}
