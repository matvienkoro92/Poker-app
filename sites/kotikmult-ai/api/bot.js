'use strict';

const {readFileSync} = require('node:fs');
const {join} = require('node:path');
const {createHash, timingSafeEqual} = require('node:crypto');
const {products, site, botProducts, paymentLinks, documents, packageCollections, serviceOffers, checkoutOptions} = require('../catalog.js');

function documentPages(path) {
  const html = readFileSync(join(__dirname, '..', path), 'utf8');
  const content = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)[1];
  const paragraphs = content.replace(/<br\s*\/?\s*>/gi, '\n')
    .replace(/<\/(?:h[1-6]|p|ul|ol)>/gi, '\n\n')
    .replace(/<\/li>/gi, '\n').replace(/<li\b[^>]*>/gi, '• ')
    .replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&')
    .trim().split(/\n{2,}/);
  const pages = [''];
  for (const paragraph of paragraphs) {
    const last = pages.length - 1;
    if (pages[last].length + paragraph.length + 2 > 990) pages.push(paragraph);
    else pages[last] = [pages[last], paragraph].filter(Boolean).join('\n\n');
  }
  return pages;
}

const artwork = name => site + '/assets/bot/' + name + '.jpg';
const amount = product => product.price.toLocaleString('ru-RU') + ' ₽';

function paymentButton(product, updateId, directUrl) {
  const options = checkoutOptions[product.price];
  if (directUrl) return {text: '💳 Оплатить ' + amount(product), style: 'success', url: directUrl};
  if (!options) return null;

  // Keep the provider stable when Telegram retries the same delivery.
  const index = createHash('sha256').update(String(updateId)).digest().readUInt32BE(0) % options.length;
  const [, price, url] = options[index];
  return {text: '💳 Оплатить ' + amount({price}), style: 'success', url};
}

function packageButtons(collectionId) {
  return packageCollections[collectionId].packages.map((item, index) => [{
    text: item.title + ' · ' + amount(item),
    ...(checkoutOptions[item.price] && {style: 'success'}),
    callback_data: '/packages ' + collectionId + ' ' + index
  }]).reverse();
}

function getReply(command, updateId) {
  const offer = serviceOffers[command];
  if (offer) return {
    photo: artwork('buy'),
    text: [
      offer.parseMode ? (command === '/full-service' ? '🎥' : '🎓') + ' <b>' + offer.title + '</b>' : offer.title,
      offer.parseMode ? '💳 <b>' + amount(offer) + ' ' + offer.term + '</b>' : amount(offer) + ' ' + offer.term,
      offer.description
    ].join('\n\n'),
    parseMode: offer.parseMode,
    buttons: [[{text: command === '/full-service' ? 'Связаться по оплате' : 'Написать в поддержку', callback_data: '/support'}]],
    back: '/buy'
  };

  const selection = /^\/packages (starter|business)(?: ([0-2]))?$/.exec(command);
  if (selection) {
    const [, collectionId, packageIndex] = selection;
    const collection = packageCollections[collectionId];
    const selected = collection.packages[packageIndex];
    if (selected) {
      const checkout = paymentButton(selected, updateId);
      const buttons = [[{text: 'Написать в поддержку', callback_data: '/support'}]];
      if (checkout) buttons.unshift([checkout], [{text: 'Оферта и условия', callback_data: '/docs'}]);
      return {
        photo: artwork('buy'),
        text: [
          selected.icon + ' <b>' + selected.title + '</b>',
          '💳 <b>' + amount(selected) + '</b>',
          selected.description,
          '📦 <b>Что внутри</b>\n' + selected.contents,
          '✨ <b>Что получится</b>\n' + selected.result,
          checkout ? 'После оплаты сообщите в поддержку название пакета и номер платежа.' : 'По вопросам оплаты напишите в поддержку.'
        ].join('\n\n'),
        parseMode: 'HTML',
        buttons,
        back: '/buy'
      };
    }
    return {
      photo: artwork('buy'),
      text: '📦 <b>' + collection.title + '</b>\n\n' + collection.description,
      parseMode: 'HTML',
      buttons: packageButtons(collectionId),
      back: '/buy'
    };
  }
  const productId = command.startsWith('/start ') ? command.slice(7).trim() : '';
  if (botProducts.includes(productId)) {
    const product = products[productId];
    const paymentLink = paymentLinks[productId];
    const buttons = [[{text: 'Оферта и условия', callback_data: '/docs'}]];
    const checkout = paymentButton(product, updateId, paymentLink);
    if (checkout) buttons.unshift([checkout]);
    if (productId === 'characters' || (!paymentLink && checkout)) {
      buttons.push([{text: 'Написать в поддержку', callback_data: '/support'}]);
    }
    return {
      text: [
        '🎬 <b>' + product.title + '</b>',
        '💳 <b>' + amount(product) + '</b> · разовая оплата. Доступ на один месяц.',
        '',
        product.description,
        '',
        '🛠 <b>Что разберём</b>',
        ...product.contents.map(item => '• ' + item),
        '',
        '✨ <b>Что получится</b>',
        product.result,
        ...(productId === 'characters' ? [
          '',
          '💬 <b>Поддержка в течение месяца</b>',
          'Занимайтесь в своём темпе. Если застрянете на уроке или возникнет вопрос с доступом, напишите нам.'
        ] : [])
      ].join('\n'),
      parseMode: 'HTML',
      photo: artwork(productId),
      buttons
    };
  }
  if (command === '/docs') {
    return {
      text: 'Документы KotikMult AI',
      photo: artwork('docs'),
      buttons: documents.map(([text], index) => [{text, callback_data: '/doc ' + index + ' 0'}])
    };
  }
  const document = /^\/doc ([0-4]) (\d+)$/.exec(command);
  if (document) {
    const [, index, pageNumber] = document;
    const pages = documentPages(documents[index][1]);
    const page = Math.min(Number(pageNumber), pages.length - 1);
    const navigation = [];
    if (page > 0) navigation.push({text: '← Предыдущая', callback_data: '/doc ' + index + ' ' + (page - 1)});
    if (page + 1 < pages.length) navigation.push({text: 'Следующая →', callback_data: '/doc ' + index + ' ' + (page + 1)});
    return {
      photo: artwork('docs'),
      text: pages[page] + (pages.length > 1 ? '\n\nСтраница ' + (page + 1) + ' из ' + pages.length : ''),
      buttons: navigation.length ? [navigation] : [],
      back: '/docs'
    };
  }
  if (command === '/course') return {
    photo: artwork('course'),
    text: [
      '<b>🎬 О курсе</b>',
      'Обучение созданию AI-мультиков от идеи до готового ролика.',
      '<b>📱 Можно проходить с телефона или ноутбука</b>\nЧитать материалы, создавать персонажей, оживлять кадры и монтировать свои мультики можно с телефона. Если удобнее работать на ноутбуке или компьютере, тоже подходит.',
      '<b>📚 Вводная памятка + 5 основных блоков</b>\nСначала разберём нейросети и приложения для работы. Затем пройдём весь процесс: сюжет, персонажи, кадры, оживление и монтаж. На протяжении обучения мы шаг за шагом создадим пример мини-серии мультфильма для Reels.',
      '<b>🎥 Теория, видеоинструкции и промпты-помощники</b>\nМатериалы помогают разобраться в каждом этапе и повторять действия на практике.',
      '<b>🤍 На основе моего личного опыта</b>\nВ обучении я делюсь процессом, которым пользуюсь сам при создании своих мультиков и сериалов.'
    ].join('\n\n'),
    parseMode: 'HTML',
    buttons: [
      [{text: '📚 Программа обучения', callback_data: '/program'}],
      [{text: '👥 Кому подходит', callback_data: '/audience'}],
      [{text: '💰 Сопутствующие расходы', callback_data: '/budget'}],
      [{text: '🛒 Купить курс или чек-лист', callback_data: '/buy', style: 'success'}],
      [{text: '🏠 Главное меню', callback_data: '/menu'}]
    ],
    back: null
  };
  if (command === '/program') return {
    photo: artwork('program'),
    text: [
      '<b>📚 Программа обучения</b>',
      '<b>Вводная памятка.</b> Какие нейросети и приложения пригодятся и как подготовиться к работе.',
      '<b>1. Сюжет.</b> Придумываем идею и пишем сценарий короткой истории.',
      '<b>2. Персонажи.</b> Выбираем стиль, составляем промпты и создаём узнаваемого героя.',
      '<b>3. Кадры.</b> Делаем раскадровку и готовим изображения для сцен.',
      '<b>4. Оживление.</b> Добавляем движения героя и камеры, готовим реплики и озвучку.',
      '<b>5. Монтаж.</b> Соединяем кадры и звук, экспортируем мини-серию для Reels.'
    ].join('\n\n'),
    parseMode: 'HTML',
    buttons: [[{text: '🛒 Купить курс или чек-лист', callback_data: '/buy', style: 'success'}]],
    back: '/course'
  };
  if (command === '/audience') return {
    photo: artwork('audience'),
    text: [
      '<b>👥 Кому подходит</b>',
      '• Новичкам, которые хотят сделать свой первый AI-мультфильм.',
      '• Авторам коротких видео, которые хотят добавить в ролики персонажей и анимированные сцены.',
      '• Тем, кто уже делает картинки в нейросетях и хочет оживить кадры, озвучить их и собрать историю.',
      'Можно заниматься с телефона, ноутбука или компьютера.'
    ].join('\n\n'),
    parseMode: 'HTML',
    buttons: [[{text: '📚 Программа обучения', callback_data: '/program'}]],
    back: '/course'
  };
  if (command === '/examples') return {
    text: '✨ Примеры результатов\n\nПосмотрите, как персонажи, цвет и детали кадра помогают рассказать историю. Ниже можно открыть примеры работ KotikMult AI.',
    photo: artwork('examples'),
    buttons: [[{text: 'Посмотреть кадры работ', callback_data: '/example-frames'}]]
  };
  if (command === '/example-frames') return {
    back: '/examples',
    text: '✨ Примеры результатов\n\nТрогательные истории, фантастические персонажи и кадры из мультфильмов KotikMult AI.\n\nhttps://www.instagram.com/kotikvpn/',
    photo: artwork('instagram-profile-cropped'),
    buttons: []
  };
  if (command === '/budget') return {
    photo: artwork('budget'),
    text: [
      '<b>Сопутствующие расходы</b>',
      'У каждого автора роликов расходы индивидуальны. Но для старта и создания первого мультика вполне подойдут базовые тарифы в агрегаторах — сервисах, где собраны разные нейросети.',
      'Например, тарифы в агрегаторе <b>SYNTX начинаются от 1650 ₽ в месяц.</b>',
      'Стоимость подписки на агрегатор не входит в стоимость обучения.'
    ].join('\n\n'),
    parseMode: 'HTML',
    buttons: [
      [{text: 'SYNTX', url: 'https://t.me/syntxaibot'}],
      [{text: '🛒 Купить курс или чек-лист', callback_data: '/buy', style: 'success'}],
      [{text: '🏠 Главное меню', callback_data: '/menu'}]
    ],
    back: null
  };
  if (command === '/support') return {
    photo: artwork('support'),
    text: '💬 Написать в поддержку\n\n' + documentPages('contacts.html')[0],
    buttons: [[{text: 'Написать в Instagram', url: 'https://www.instagram.com/kotikvpn/'}]]
  };
  if (command === '/buy') return {
    photo: artwork('buy'),
    text: [
      '🛒 <b>Выберите, что хотите сделать</b>',
      '🎥 <b>Полное ведение</b> — делегируйте производство ИИ-видео.',
      '🎓 <b>Обучение</b> — соберите свой первый ролик за четыре недели.',
      '🎬 <b>Самостоятельные курсы</b> — освойте нужный навык. Доступ на месяц.',
      '📦 <b>Готовые наборы</b> — начните с шаблонов для мультика, блога или рекламы.'
    ].join('\n\n'),
    parseMode: 'HTML',
    buttons: [
      ...Object.entries(serviceOffers).map(([callback_data, offer]) => [{
        text: [offer.title + ' · ' + amount(offer), offer.term].filter(Boolean).join(' '),
        callback_data
      }]),
      ...botProducts.toReversed().map(id => {
        const product = products[id];
        return [{text: product.title + ' · ' + amount(product),
          ...(checkoutOptions[product.price] && {style: 'success'}), callback_data: '/start ' + id}];
      }),
      ...packageButtons('starter'),
      ...packageButtons('business'),
      [{text: 'Оферта и условия', callback_data: '/docs'}]
    ]
  };
  return {
    text: [
      'Приветствую! Я Роман — автор вирусных мультиков и сериалов в Instagram.\nhttps://www.instagram.com/kotikvpn/',
      'В KotikMult AI я показываю, как создаю мультяшные истории с помощью нейросетей: от идеи и персонажей до оживления сцен и монтажа готового ролика.',
      'Здесь собран процесс, которым я пользуюсь сам: пошаговые материалы, промпты и примеры работы.',
      'Посмотрите программу и мои работы, выберите подходящий курс и начните создавать свою историю 👇'
    ].join('\n\n'),
    photo: site + '/assets/kotikmult-welcome.jpg',
    buttons: [
      [{text: '✨ Открыть мини-приложение', web_app: {url: site + '/miniapp'}}],
      [{text: '🎬 О курсе', callback_data: '/course'}],
      [{text: '✨ Примеры результатов', callback_data: '/examples'}],
      [{text: '🛒 Купить курс или чек-лист', callback_data: '/buy', style: 'success'}],
      [{text: '💬 Написать в поддержку', callback_data: '/support'}],
      [{text: 'Оферта и условия', callback_data: '/docs'}]
    ]
  };
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const {KOTIKMULT_BOT_TOKEN: token, KOTIKMULT_WEBHOOK_SECRET: secret} = process.env;
  if (!token || !secret) return res.status(503).end();
  const expected = Buffer.from(secret);
  const supplied = Buffer.from(String(req.headers['x-telegram-bot-api-secret-token'] || ''));
  if (supplied.length !== expected.length || !timingSafeEqual(supplied, expected)) {
    return res.status(403).end();
  }
  const callback = req.body?.callback_query;
  const message = callback?.message || req.body?.message;
  if (message?.chat?.type !== 'private') return res.status(204).end();
  let command = callback?.data || message.text?.trim();
  const deepLink = /^\/start (full-service|training|support|(?:starter|business)-[0-2])$/.exec(command || '');
  if (deepLink) {
    const [id, index] = deepLink[1].split(/-(?=[0-2]$)/);
    command = index === undefined ? '/' + id : '/packages ' + id + ' ' + index;
  }
  if (!callback && !deepLink && !/^\/(?:start|docs|menu|course|program|audience|budget)(?:\s|$)/.test(command || '')) return res.status(204).end();
  try {
    const send = (method, body) => fetch('https://api.telegram.org/bot' + token + '/' + method, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(5000)
    });
    if (callback) await send('answerCallbackQuery', {callback_query_id: callback.id}).catch(() => {});
    const {text, buttons, photo, parseMode, back = '/menu'} = getReply(command || '', req.body?.update_id ?? callback?.id ?? message.message_id);
    const reply = {
      chat_id: message.chat.id,
      reply_markup: {
        inline_keyboard: back && callback && command !== '/menu'
          ? [...buttons, [{text: 'Назад', callback_data: command.startsWith('/start ') ? '/buy' : back}]]
          : buttons
      }
    };
    if (callback) {
      const result = await send('editMessageMedia', {
        ...reply,
        message_id: message.message_id,
        media: {type: 'photo', media: photo, caption: text, parse_mode: parseMode}
      });
      if (result.ok) return res.status(204).end();
      const error = await result.json().catch(() => null);
      if (error?.description?.includes('message is not modified')) return res.status(204).end();
      return res.status(502).end();
    }
    const result = await send('sendPhoto', {...reply, photo, caption: text, parse_mode: parseMode});
    return res.status(result.ok ? 204 : 502).end();
  } catch {
    return res.status(502).end();
  }
};
