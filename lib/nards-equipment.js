'use strict';
const {nardsRail}=require('./nards-rails');
const root='./assets/board-games/nards/';
const ReferenceThemes=require('./nards-reference-themes');
const SPORTS_BOARDS=[
 {id:'sport-zenit',name:'Зенит · Санкт-Петербург',category:'football',level:8,light:'#eee4ce',dark:'#26a7de',frame:'#10274d',note:'Волна',cover:root+'sport-zenit.webp'},
 {id:'sport-krasnodar',name:'Краснодар · Краснодар',category:'football',level:8,light:'#eee4ce',dark:'#54ad70',frame:'#0b241c',note:'Быки',cover:root+'sport-krasnodar.webp'},
 {id:'sport-loko-moscow',name:'Локомотив · Москва',category:'football',level:8,light:'#eee4ce',dark:'#e74b4c',frame:'#12372e',note:'Магистраль',cover:root+'sport-loko-moscow.webp'},
 {id:'sport-spartak',name:'Спартак · Москва',category:'football',level:11,light:'#eee4ce',dark:'#fa4c55',frame:'#510e1e',note:'Красно-белые',cover:root+'sport-spartak.webp'},
 {id:'sport-cska',name:'ЦСКА · Москва',category:'football',level:11,light:'#eee4ce',dark:'#f04458',frame:'#14254e',note:'Армейский сектор',cover:root+'sport-cska.webp'},
 {id:'sport-metallurg',name:'Металлург · Магнитогорск',category:'hockey',level:13,light:'#eee4ce',dark:'#87b2f9',frame:'#15264a',note:'Стальной лёд',cover:root+'sport-metallurg.webp'},
 {id:'sport-avangard',name:'Авангард · Омск',category:'hockey',level:13,light:'#eee4ce',dark:'#f14455',frame:'#35111c',note:'Ястребы',cover:root+'sport-avangard.webp'},
 {id:'sport-loko-yaroslavl',name:'Локомотив · Ярославль',category:'hockey',level:13,light:'#eee4ce',dark:'#ef5262',frame:'#1c294b',note:'Красная линия',cover:root+'sport-loko-yaroslavl.webp'},
 {id:'sport-ak-bars',name:'Ак Барс · Казань',category:'hockey',level:14,light:'#eee4ce',dark:'#66d0a1',frame:'#10362d',note:'Снежный барс',cover:root+'sport-ak-bars.webp'},
 {id:'sport-severstal',name:'Северсталь · Череповец',category:'hockey',level:14,light:'#eee4ce',dark:'#f7c444',frame:'#292723',note:'Жёлтый лёд',cover:root+'sport-severstal.webp'},
 {id:'sport-sibir',name:'Сибирь · Новосибирск',category:'hockey',level:14,light:'#eee4ce',dark:'#81b5df',frame:'#142c4a',note:'Снежинка и зимний Новосибирск',cover:root+'sport-sibir-official-v3.webp',interiorArt:'inside-sport-sibir-official-v3',thumbnail:'./assets/board-games/previews/nards-sport-sibir-official-v3.webp'},
 {id:'sport-ska',name:'СКА · Санкт-Петербург',category:'hockey',level:14,light:'#eee4ce',dark:'#cb333f',frame:'#172740',note:'Красная звезда и разводной мост',cover:root+'sport-ska.webp'},
 {id:'sport-football-arena',name:'Футбольная арена',category:'general',level:1,light:'#eee4ce',dark:'#8edd85',frame:'#12352b',note:'Ночной стадион',cover:root+'sport-football-arena.webp'},
 {id:'sport-hockey-arena',name:'Хоккейная арена',category:'general',level:1,light:'#eee4ce',dark:'#97e3ff',frame:'#122a48',note:'Северный каток',cover:root+'sport-hockey-arena.webp'}
];
const NARDS_BOARDS=[
 {id:'classic',name:'Классический орех',level:1,light:'#ddc49a',dark:'#715039',frame:'#422a1c',note:'Гладкий орех · базовый набор'},
 {id:'cedar',name:'Кедровая резьба',level:5,light:'#e5c396',dark:'#82502e',frame:'#59351e',note:'Растительный орнамент · тёплый кедр'},
 {id:'imperial',name:'Двуглавый орёл',level:15,light:'#dec7a0',dark:'#62402b',frame:'#352316',note:'Геральдический рельеф · орех и бронза'},
 {id:'compass',name:'Роза ветров',level:30,light:'#dfcda4',dark:'#813f2c',frame:'#49291d',note:'Роза ветров · масти · красное дерево'},
 {id:'wolves',name:'Северные волки',level:50,light:'#d8d5c5',dark:'#4d5b5b',frame:'#282b2b',note:'Лесной сюжет · глубокая фигурная резьба'},
 {id:'club-aces',name:'Два Туза · Клубная резьба',level:5,light:'#d3be8f',dark:'#40523c',frame:'#253b29',note:'Клубная эмблема · орех и латунь'},
 {id:'club-night',name:'Два Туза · Ночной клуб',level:30,light:'#b2bec6',dark:'#354a60',frame:'#1c2d3a',note:'Две масти · серебро и тёмный орех'}
].map(b=>({...b,...(b.id==='classic'?{}:{cover:root+b.id+'-cover'+(['imperial','compass','wolves','cedar'].includes(b.id)?'-optimized-v2':'')+'.webp'})})).concat([{id:'santorini',name:'Санторини · Бирюза и золото',level:1,light:'#e5d0a0',dark:'#0d5260',frame:'#103e49',note:'Бирюзовая рама · тонкая золотая кромка'}],SPORTS_BOARDS,ReferenceThemes.boards);
const LUXURY_CHECKERS=[
 {id:'carved',name:'Резные розетки',level:5,white:'#f3d59f',black:'#4e2c1e'},
 {id:'heraldic',name:'Золотые орлы',level:15,white:'#eee0b9',black:'#201b16'},
 {id:'brass',name:'Латунный компас',level:30,white:'#f1e5cc',black:'#542b20'},
 {id:'obsidian',name:'Волчьи медальоны',level:50,white:'#ecece7',black:'#171c22'}
].map(c=>({...c,whiteArt:root+c.id+'-white.webp',blackArt:root+c.id+'-black.webp'}));
const DESIGN_CHECKERS=[
 {id:'burgundy-pearl',name:'Бордо · Сливочный жемчуг',level:1,white:'#f5dba2',black:'#43050e'},
 {id:'santorini',name:'Санторини · Жемчуг и сапфир',level:1,white:'#f6e7c5',black:'#123d4b'},
 {id:'poker21-plus',name:'Poker21 Plus',level:15,white:'#f4f1e9',black:'#151515'},
 {id:'marble',name:'Мрамор и оникс',level:1,white:'#f1f0e8',black:'#252a35'},
 {id:'turquoise',name:'Бирюза и медь',level:5,white:'#c9f1e8',black:'#12565b'},
 {id:'carbon',name:'Карбон и титан',level:5,white:'#c9d1df',black:'#202734'},
 {id:'galaxy',name:'Звёздные медальоны',level:15,white:'#e6d6f5',black:'#30245e'},
 {id:'lava',name:'Лава и песок',level:15,white:'#f1ce99',black:'#812b27'},
 {id:'honeycomb',name:'Золотые соты',level:30,white:'#e9d3a6',black:'#39342a'},
 {id:'waaar',revision:3,name:'Вааар · Резной мастер',level:15,white:'#fff1d5',black:'#101e29'},
 {id:'cooler',revision:3,name:'Кулер · Слёзы чемпиона',level:15,white:'#fff1d5',black:'#101e29'},
 {id:'emil',revision:3,name:'Эмиль · Уважение',level:30,white:'#fff1d5',black:'#101e29'},
 {id:'club-aces',revision:3,name:'Два Туза · Клубные печати',level:5,white:'#fff1d5',black:'#101e29'},
 {id:'dragon',revision:3,name:'Драконовы печати',level:50,white:'#fff1d5',black:'#101e29'},
 {id:'koi',revision:3,name:'Лунные карпы',level:15,white:'#fff1d5',black:'#101e29'}
].map(c=>({...c,whiteArt:root+'designer-'+c.id+'-white'+(c.revision?'-v'+c.revision:'')+'.svg',blackArt:root+'designer-'+c.id+'-black'+(c.revision?'-v'+c.revision:'')+'.svg'})).concat(ReferenceThemes.checkers);
const NARDS_INTERIORS=[
 {id:'manki-villa',name:'ПокерМанки · Вилла',level:1,light:'#b89866',dark:'#244634',frame:'#382618',accent:'#efd09a',motif:'illustration',note:'Клубный рисунок · доступен с первого уровня',art:'manki-villa',splitArt:true,revision:2,bakedPoints:true},
 {id:'club-emerald',name:'Два Туза · Изумрудный клуб',level:1,light:'#b89866',dark:'#244634',frame:'#382618',accent:'#efd09a',motif:'illustration',note:'Клубный рисунок · доступен с первого уровня',art:'club-emerald',splitArt:true,revision:2,bakedPoints:true},
 {id:'club-obsidian',name:'Два Туза · Чёрный дракон',level:1,light:'#b89866',dark:'#244634',frame:'#382618',accent:'#efd09a',motif:'illustration',note:'Клубный рисунок · доступен с первого уровня',art:'club-obsidian',splitArt:true,revision:2,bakedPoints:true},
 {id:'villa-sunset',name:'Два Туза · Вилла на закате',level:1,light:'#b89866',dark:'#244634',frame:'#382618',accent:'#efd09a',motif:'illustration',note:'Клубный рисунок · доступен с первого уровня',art:'villa-sunset',splitArt:true,revision:2,bakedPoints:true},
 {id:'club-journey',name:'Два Туза · Клубная жизнь',level:1,light:'#b89866',dark:'#244634',frame:'#382618',accent:'#efd09a',motif:'illustration',note:'Клубный рисунок · доступен с первого уровня',art:'club-journey',splitArt:true,revision:2,bakedPoints:true},
 {id:'manki-emerald',name:'ПокерМанки · Изумруд',level:1,light:'#b89866',dark:'#244634',frame:'#382618',accent:'#efd09a',motif:'illustration',note:'Клубный рисунок · доступен с первого уровня',art:'manki-emerald',splitArt:true,revision:2,bakedPoints:true},
 {id:'monfokon',name:'Монфокон',level:1,hidePoints:true,light:'#c6a16d',dark:'#244634',frame:'#382618',accent:'#efd09a',motif:'illustration',note:'Весёлая свинка · клубный тост',art:'monfokon'},
 {id:'classic',name:'Ореховая инкрустация',level:1,light:'#c9a878',dark:'#623f2c',frame:'#43291d',accent:'#f4d79b',motif:'marquetry',note:'Тёплое дерево · тонкие ромбы и медные линии'},
 {id:'santorini',name:'Санторини · Лазурный берег',level:1,light:'#f6e7cd',dark:'#064451',frame:'#104653',accent:'#e9c887',motif:'illustration',note:'Лазурное море · жемчуг и тонкое золото',art:'santorini',showPoints:true},
 {id:'mosaic',name:'Самарканд',level:1,light:'#183f51',dark:'#e5b86d',frame:'#122934',accent:'#6dd7dc',motif:'mosaic',note:'Бирюзовая мозаика · восточная восьмиконечная звезда'},
 {id:'jade',name:'Нефритовый сад',surfaceRevision:2,level:1,light:'#254a3c',dark:'#d7c28a',frame:'#142e26',accent:'#b8dcb0',motif:'leaves',note:'Зелёный камень · бамбук и золотая инкрустация'},
 {id:'noir',name:'Солнечный обсидиан',level:1,light:'#252329',dark:'#caa769',frame:'#151419',accent:'#e9c579',motif:'sun',note:'Чёрный мрамор · лучи солнца и ювелирное золото'},
 {id:'frost',name:'Северное сияние',level:1,light:'#b8d7de',dark:'#315779',frame:'#273c56',accent:'#f3fcff',motif:'snow',note:'Ледяное серебро · кристаллы и северные узоры'},
 {id:'waaar-master',name:'Вааар · Мастер нард',level:15,light:'#d2b480',dark:'#53351f',frame:'#352516',accent:'#f3d594',motif:'illustration',note:'Вааар за доской · уверенность чемпиона',art:'mural-waaar-v2',revision:4,quote:'За этой доской решаю я.',signature:'Вааар'},
 {id:'cooler-tears',name:'Кулер · Слёзы на шестёрках',level:15,light:'#b8c7ad',dark:'#294936',frame:'#203329',accent:'#ecdfb0',motif:'illustration',note:'Кулер плачет · дружеский клубный подкол',art:'mural-cooler-v2',revision:4,quote:'Это не слёзы. Это плохие зарики.',signature:'Кулер'},
 {id:'emil-respect',name:'Эмиль · Нарды не потянешь',level:30,light:'#d3b58f',dark:'#57392d',frame:'#39281f',accent:'#f9d19b',motif:'illustration',note:'«Как покериста тебя уважаю ✊🏾 , но нарды не потянешь» (с)',art:'mural-emil-v2',revision:4,quote:'Как покериста тебя уважаю ✊🏾 , но нарды не потянешь',signature:'Эмиль'},
 {id:'club-aces',name:'Два Туза · Золотой клуб',level:5,light:'#cdbb8b',dark:'#3d4a36',frame:'#243326',accent:'#f6dda1',motif:'illustration',note:'Клубная инкрустация · две масти и зарики',art:'club-aces'},
 {id:'club-night',name:'Два Туза · Ночная лига',level:30,light:'#91a4ae',dark:'#253848',frame:'#1b2835',accent:'#eccea0',motif:'illustration',note:'Клубная эмблема · серебро и ночной орех',art:'club-night'},
 {id:'dragon',name:'Дракон удачи',level:50,light:'#d0ac82',dark:'#683328',frame:'#43261f',accent:'#f8d39b',motif:'illustration',note:'Резной дракон · золото и красное дерево',art:'dragon'},
 {id:'koi',name:'Карпы под луной',level:15,light:'#c3d3c9',dark:'#325b60',frame:'#203b40',accent:'#f5e5b8',motif:'illustration',note:'Два карпа · тихая бирюзовая инкрустация',art:'koi'},
 {id:'lion-sun',name:'Лев и солнце',level:15,light:'#d5bc8e',dark:'#65462b',frame:'#432a1c',accent:'#f7dfaf',motif:'illustration',note:'Персидский сюжет · лев, солнце и кипарисы · две зеркальные створки',art:'mural-lion-sun-v2',revision:4},
 {id:'silk-road',name:'Караван Самарканда',level:30,light:'#c8c4a8',dark:'#3f5a5b',frame:'#2c4142',accent:'#f4dfb2',motif:'illustration',note:'Шёлковый путь · караван и восточный город · две зеркальные створки',art:'mural-silk-road-v2',revision:4}
].map(b=>({...b,leftSurface:root+'inside-'+b.id+'-centered-v'+(b.surfaceRevision||1)+'-left'+(b.art?'-optimized-v2.webp':'.svg'),rightSurface:root+'inside-'+b.id+'-centered-v'+(b.surfaceRevision||1)+'-right'+(b.art?'-optimized-v2.webp':'.svg'),surface:root+'inside-'+b.id+(b.revision?'-v'+b.revision:'')+'-surface'+(b.art?'-optimized-v2.webp':'.svg'),preview:root+'inside-'+b.id+(b.revision?'-v'+b.revision:'')+(b.art?'-preview-optimized-v2.webp':'.svg') })).concat(SPORTS_BOARDS.map(board => {
  const path = root+'inside-'+board.id+'-proportional-v3';
  const surface = path+'-surface.webp';
  return {...board, light:'#e5cf9e', dark:board.frame, accent:board.dark,
    surface, preview:surface, leftSurface:path+'-left.webp', rightSurface:path+'-right.webp'};
})).concat(ReferenceThemes.interiors);
const NARDS_DICE=[
 {id:'classic',name:'Слоновая кость',level:1,face:'#fff3d5',edge:'#c4a064',pip:'#372c20'},
 {id:'santorini',name:'Санторини · Морской жемчуг',level:1,face:'#f8edcf',edge:'#c6b58e',pip:'#102b34',surface:'linear-gradient(145deg,#fffbee,#eee0bd)'},
 {id:'amber',name:'Медовый янтарь',level:5,face:'#e9ad4b',edge:'#976021',pip:'#3f2411'},
 {id:'jade',name:'Нефрит и золото',level:15,face:'#286b54',edge:'#caaa66',pip:'#fff0bd'},
 {id:'noir',name:'Чёрное золото',level:30,face:'#292732',edge:'#bba16a',pip:'#f3d28a'},
 {id:'ice',name:'Ледяное серебро',level:50,face:'#c8e8f1',edge:'#6a9bb7',pip:'#22455f'},
 {id:'marble',name:'Лунный мрамор',level:1,face:'#e9edf1',edge:'#8b97a3',pip:'#233649',surface:'repeating-linear-gradient(115deg,transparent 0 14%,#58657724 15% 17%,transparent 18% 29%),linear-gradient(145deg,#ffffff,#cdd8df)'},
 {id:'mint',name:'Мятный лёд',level:1,face:'#a6e7d7',edge:'#579b9a',pip:'#174e53',surface:'linear-gradient(145deg,#d0ffed,#71cbbd 55%,#448d9e)'},
 {id:'sapphire',name:'Гранёный сапфир',level:5,face:'#2262a8',edge:'#8dbfe6',pip:'#f0fbff',surface:'conic-gradient(from 25deg,#0b2c60,#4384be,#152f63,#7db6e6,#0b2c60)'},
 {id:'galaxy',name:'Звёздная пыль',level:15,face:'#35275c',edge:'#ad8fd2',pip:'#fff1cb',surface:'radial-gradient(ellipse at 20% 15%,#d6aaed55,transparent 60%),radial-gradient(ellipse at 70% 75%,#be4de2aa,transparent 65%),linear-gradient(135deg,#0c1740,#443682)'},
 {id:'lava',name:'Лавовый камень',level:15,face:'#ac3c28',edge:'#e9a354',pip:'#fff3c7',surface:'repeating-linear-gradient(140deg,#ed462a 0 12%,#ffb157 14%,#3f1520 18% 32%)'},
 {id:'carbon',name:'Карбон и неон',level:30,face:'#252d37',edge:'#69b6c9',pip:'#a9f5ff',surface:'repeating-linear-gradient(45deg,#ffffff10 0 2px,transparent 2px 5px),repeating-linear-gradient(-45deg,#171b20 0 3px,#303843 3px 6px)'}
].concat(ReferenceThemes.dice);
// The four IDs are independently selectable after the complete set unlocks.
const jade={id:'jade-palace',level:83,name:'Нефритовый дворец',light:'#f3dfa9',dark:'#075146',frame:'#092e2c',accent:'#e3b960'};
NARDS_BOARDS.push({...jade,cover:root+'jade-palace.webp',note:'Нефрит и латунная филигрань'});
NARDS_INTERIORS.push({...jade,name:'Дворцовая мозаика',surface:root+'jade-mosaic.webp',
 leftSurface:root+'jade-panel.webp',rightSurface:root+'jade-panel.webp',preview:root+'jade-mosaic.webp',showPoints:true});
DESIGN_CHECKERS.push({...jade,name:'Белый и зелёный нефрит',white:'#ffefbc',black:'#064338',
 whiteArt:root+'jade-white.svg',blackArt:root+'jade-black.svg'});
NARDS_DICE.push({id:jade.id,name:'Малахит и золото',level:jade.level,face:'#125748',edge:'#e5b969',pip:'#fff3c8',
 surface:'linear-gradient(135deg,#33927a,#063a34 45%,#11705e 53%,#061f1d)'});
function availableLevel(value){return Number.isFinite(Number(value))?Math.max(1,Math.floor(Number(value))):1;}
const NARDS_HOMES = {none:"Убрать дом",round:"Круглые лунки",octagon:"Гранёные гнёзда",square:"Квадратные лунки",tray:"Сплошной лоток"};
function nardsShowPoints(inside,requested,selectedFor){if(inside.referenceTheme&&requested===false&&selectedFor!==inside.id)return true;return !inside.bakedPoints&&(requested ?? (inside.showPoints||!(inside.hidePoints||inside.revision>=2)));}
function cleanNards(value,level=1){const v=value||{},n=availableLevel(level),board=NARDS_BOARDS.find(b=>b.id===v.nardsBoard&&b.level<=n)||NARDS_BOARDS[0],luxury=[...LUXURY_CHECKERS,...DESIGN_CHECKERS].find(c=>c.id===v.checkers&&c.level<=n);const interior=NARDS_INTERIORS.find(b=>b.id===v.nardsInterior&&b.level<=n)||NARDS_INTERIORS[0],dice=NARDS_DICE.find(b=>b.id===v.nardsDice&&b.level<=n)||NARDS_DICE[0];return {nardsPointsFor:v.nardsPointsFor===interior.id?interior.id:'',nardsRailsHidden:v.nardsRailsHidden===true,nardsBoard:board.id,nardsInterior:interior.id,nardsWells:false,nardsHomeFull:v.nardsHomeFull===true||v.nardsHome==="full",nardsHome:Object.hasOwn(NARDS_HOMES,v.nardsHome)?v.nardsHome:"round",nardsRailTop:nardsRail(v.nardsRailTop).id,nardsRailBottom:nardsRail(v.nardsRailBottom).id,nardsPoints:interior.bakedPoints?false:typeof v.nardsPoints==='boolean'?v.nardsPoints:null,nardsDice:dice.id,nardsDiceSize:v.nardsDiceSize==='small'?'small':'standard',checkers:luxury?.id||(['classic','pearl','jade','ruby'].includes(v.checkers)?v.checkers:'classic')};}
module.exports={nardsShowPoints,NARDS_HOMES,NARDS_BOARDS,NARDS_INTERIORS,NARDS_DICE,LUXURY_CHECKERS,DESIGN_CHECKERS,availableLevel,cleanNards};
