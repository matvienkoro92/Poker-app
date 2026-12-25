(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else if(typeof POKER_PORTRAIT_ONLY!=='undefined'&&POKER_PORTRAIT_ONLY)root.PokerPortraitCatalog=api;else root.PokerGarage=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){'use strict';
// BEGIN shared catalog implementation
const groups={chassis:'Корпус',brakes:'Тормоза',nitrous:'Закись азота',seat:'Спорткресло',pedals:'Педали',vinyl:'Винил',paint:'Окраска',wheels:'Диски',wheelSize:'Диаметр колёс',tyreWidth:'Ширина шин',tyres:'Шины',light:'Подсветка',glasses:'Очки',watch:'Часы',hat:'Шляпы',hair:'Причёски',body:'Телосложение',carry:'В руку',necklace:'На шею',ring:'Перстни',bracelet:'Правая рука',gloves:'Перчатки',belt:'Пояса',helmet:'Шлем',suit:'Верх',shoes:'Обувь',pants:'Низ',trim:'Металл',upholstery:'Обивка',cards:'Карты',chips:'Фишки',patch:'Нашивка',badge:'Значки',steering:'Руль',turbine:'Турбина',exhaust:'Глушитель',mirrors:'Зеркала',frontBumper:'Передний бампер',rearBumper:'Задний бампер',sideSkirts:'Боковые обвесы',suspension:'Пружины',spoiler:'Спойлер',headlights:'Фары',fenders:'Колёсные крылья',glassTint:'Тонировка',windshield:'Ветровое стекло'};
const characterBasePath='./assets/player-hall/wardrobe/summer/bodyBaseSlim-v4.webp';
const wheelDiameters={standard:16,large:18,max:20};
// Explicit unlock levels: free personalisation, frequent early rewards, rare prestige finishes.
const items=[
['chassis','classic','Обычный корпус','#728078',0],['chassis','formula','Formula Monocoque · сужающийся корпус','#a62d3b',50],['chassis','aeroPrototype','Aero Prototype · обтекаемый болид','#242a30',85],
['paint','classic','Клубный зелёный','#186943',0],['paint','ruby','Красный ривер','#a62d3b',0],['paint','midnight','Ночной стол','#42518d',0],['paint','pearl','Жемчужный стол','#dce3e8',10],['paint','champagne','Золотой натс','#c9a551',50],['paint','royal','Королевский фиолетовый','#925bc5',75],['paint','legend','Легенда клуба','#e7c780',100],
['wheels','classic','Золотая пика','#dab56a',0],['wheels','silver','Серебряный круг','#dce5ec',2],['wheels','carbon','Карбон 21','#687887',15],['wheels','onyx','Чёрная пика','#303742',30],
['light','cyan','Лазурь','#39dfed',0],['light','amber','Янтарь','#ffb54f',0],['light','violet','Неоновая ночь','#c087ff',8],['light','ice','Ледяной свет','#b9ecff',40],['light','red','Красный импульс','#ff334b',5],['light','emerald','Изумрудный неон','#35ef8a',12],['light','orange','Огненный оранжевый','#ff702e',18],['light','blue','Электрик','#4083ff',20],['light','pink','Розовый флеш','#ff5cce',30],
['helmet','none','Без шлема','#ac9371',0],['helmet','club','Клубный шлем','#d5ab57',3],['helmet','night','Кибер · Ночной пилот','#62dbe1',25],
['suit','classic','Клубная форма','#227844',0],['suit','ruby','Красная линия','#a52f3f',5],['suit','midnight','Ночная смена','#465493',20],
['shoes','classic','Белая пара','#f1eee6',0],['shoes','ruby','Красные акценты','#d54447',5],['shoes','gold','Золотой шаг','#d9b462',40],
['pants','classic','Клубные полосы','#227844',0],['pants','ruby','Красная линия','#a52f3f',5],['pants','midnight','Ночная смена','#465493',20],['pants','onyx','Чёрный комплект','#353a40',10],
['trim','classic','Полированное золото','#e6b544',0],['trim','chrome','Зеркальный хром','#d5e3ef',12],['trim','copper','Тёплая медь','#ce895e',25],['trim','black','Чёрный титан','#424953',50],
['upholstery','classic','Гладкая кожа','#161a1d',0],['upholstery','burgundy','Бордовая кожа','#672a36',8],['upholstery','diamond','Ромбовая прострочка','#191d23',30],['upholstery','alcantara','Серая алькантара','#4c5157',40],
['cards','classic','Карманные тузы','#f4eee0',80],['cards','kings','Пара королей','#ecd7aa',55],['cards','sevenTwo','Семь — два','#e1e5ec',15],
['chips','classic','Клубная классика','#236c52',0],['chips','ceramic','Керамика','#eeeeea',12],['chips','tournament','Турнирный набор','#713bb0',25],
['pedals','classic','Клубные педали','#363f48',0],['pedals','aluminium','Алюминий · спорт','#b9c5d0',15],['pedals','formula','Formula · педальный узел','#c4ad72',55],
['steering','classic','Клубный руль','#dab56a',0],['steering','sport','Спортивный D-руль','#b5c2cf',15],['steering','formula','Формула 21','#343d47',45],
['turbine','classic','Клубная турбина','#dab56a',0],['turbine','boost','Турбина Boost','#b8c8d9',30],['turbine','twin','Двойной наддув','#dab56a',60],['turbine','twinBig','Две большие турбины','#d5b56e',75],
['exhaust','classic','Клубный выхлоп','#8e9dab',0],['exhaust','dual','Двойной выхлоп','#c8d0d8',20],['exhaust','titanium','Титановый квартет','#627caa',50],
['patch','none','Без нашивки','#3d444b',0],['patch','name','Своё слово','#dbb86a',20],['patch','aces','Карманные тузы','#d6b66a',5],['patch','sevenTwo','Семь — два','#b0c2d4',15]
].map(([kind,id,title,color,target])=>({kind,id,title,color,metric:'level',target,key:kind+':'+id}));
items.push(...[['suit','none','Без верха','#383a3d',0],['pants','boxers','Трусы','#282b30',0],['shoes','none','Босиком','#383a3d',0]].map(([kind,id,title,color,target])=>({kind,id,title,color,target,metric:'level',key:kind+':'+id})));
items.push(...[['wheels', 'bronzeSix', 'Шесть спиц · бронза', '#b28b55', 10], ['wheels', 'deepFive', 'Глубокая полка · пять спиц', '#d9e2e8', 15], ['wheels', 'crossMesh', 'Классическая сетка', '#d9e2e8', 20], ['wheels', 'splitY', 'Раздвоенные Y-лучи', '#c9d3dc', 25], ['wheels', 'concaveTen', 'Вогнутые десять', '#59636e', 30], ['wheels', 'muscleFive', 'Muscle · широкие пять', '#b9c3cb', 35], ['wheels', 'turbofan', 'Турбо-вентилятор', '#d5dce0', 40], ['wheels', 'triBlade', 'Три лопасти', '#d4ac54', 45], ['wheels', 'rallyMulti', 'Ралли · белые лучи', '#e9e7da', 50], ['wheels', 'splitStar', 'Звезда · десять пар', '#c8d1d9', 60], ['brakes', 'stock', 'Штатные тормоза', '#79828b', 0], ['brakes', 'red', 'Красные суппорты', '#ce3540', 10], ['brakes', 'gold', 'Золотые суппорты', '#d9a84c', 25], ['brakes', 'ceramic', 'Карбон-керамика', '#e8c941', 55], ['nitrous', 'none', 'Без баллона', '#59636c', 0], ['nitrous', 'blue', 'Синий баллон', '#257be0', 20], ['nitrous', 'twin', 'Два баллона', '#c54d50', 45], ['nitrous', 'triple', 'Три баллона · N₂O', '#8759cc', 60], ['seat', 'none', 'Без ковша', '#59636c', 0], ['seat', 'red', 'Красное спорткресло', '#a32c39', 15], ['seat', 'carbon', 'Карбоновое спорткресло', '#30363d', 40], ['seat','emerald','Изумрудный GT · с подлокотниками','#146453',25], ['seat','ivory','Айвори GT · длинная подушка','#d8c8a6',55]].map(([kind,id,title,color,target])=>({kind,id,title,color,target,metric:'level',key:kind+':'+id})));
const glassTints={original:{title:'Заводское стекло',color:'#b6dce9',opacity:null,target:0},clear:{title:'Прозрачное',color:'#c9e9f1',opacity:.12,target:0},smoke:{title:'Лёгкий дым',color:'#637b8d',opacity:.35,target:10},dark:{title:'Тёмный графит',color:'#15212b',opacity:.68,target:25},black:{title:'Чёрная тонировка',color:'#080e15',opacity:.88,target:40},bronze:{title:'Бронзовая',color:'#a67b4f',opacity:.48,target:20},blue:{title:'Синяя атермальная',color:'#3989ba',opacity:.43,target:30},violet:{title:'Фиолетовый хамелеон',color:'#7862ac',opacity:.50,target:45}};
items.push(...Object.entries(glassTints).map(([id,d])=>({kind:'glassTint',id,title:d.title,color:d.color,target:d.target,metric:'level',key:'glassTint:'+id})));
const steeringDesigns={drift:{title:'Drift · глубокий вылет',color:'#e5ba58',target:20,shape:'round',spokes:3},carbonD:{title:'Carbon D · алькантара',color:'#424b56',target:30,shape:'flat',spokes:3},woodHeritage:{title:'Heritage · орех и хром',color:'#935b31',target:15,shape:'round',spokes:3},rallySuede:{title:'Rally · замша и красная метка',color:'#c74848',target:25,shape:'round',spokes:4},trackYoke:{title:'Track · открытый штурвал',color:'#70cce4',target:50,shape:'yoke',spokes:2},luxurySport:{title:'Sport Luxury · кожа и металл',color:'#b9c5d0',target:40,shape:'flat',spokes:4}};
items.push(...Object.entries(steeringDesigns).map(([id,d])=>({kind:'steering',id,title:d.title,color:d.color,target:d.target,metric:'level',key:'steering:'+id})));
const streetHeadlights={bavarianTwin:{title:'Bavarian Sport · двойные кольца',color:'#daf2ff',target:25,shape:'sportHousing',signature:'rings',count:2},bavarianLaser:{title:'Bavarian Laser · двойные L',color:'#a6dfff',target:55,shape:'sportHousing',signature:'doubleL',count:2},stuttgartArc:{title:'Stuttgart Sport · световая дуга',color:'#eef8ff',target:35,shape:'sportHousing',signature:'arc',count:2},stuttgartPixel:{title:'Stuttgart Digital · пиксели',color:'#d6eaff',target:60,shape:'sportHousing',signature:'pixels',count:3},doubleU:{title:'Двойные U-скобы',color:'#d4f2ff',target:30,shape:'doubleU',count:2},hexEyes:{title:'Угловатые двойные глазки',color:'#b6e7ff',target:50,shape:'hex',count:2},ledBrow:{title:'LED-бровь · линза',color:'#e4f5ff',target:40,shape:'brow',count:1},triBeam:{title:'Три луча · LED',color:'#c6eeff',target:65,shape:'triBeam',count:1},angel:{title:'Ангельские глазки',color:'#b9e9ff',target:15,shape:'round',count:2,halo:true},doubleLens:{title:'Двойные линзы',color:'#d5edff',target:25,shape:'round',count:2,projector:true},hexLed:{title:'LED-соты',color:'#cbf7ff',target:35,shape:'hex',count:3},amberCross:{title:'Янтарный крест',color:'#ffbf55',target:20,shape:'round',count:1,cross:true},smoked:{title:'Тёмная оптика',color:'#a2c9e5',target:45,shape:'round',count:1,projector:true,smoke:true},laserBar:{title:'Тонкие LED-лезвия',color:'#b9f0ff',target:50,shape:'bar',count:1},rallyQuad:{title:'Раллийный квартет',color:'#ffe1a0',target:55,shape:'round',count:2,guard:true},squareRetro:{title:'Квадратный ретро-спорт',color:'#f3e1bb',target:10,shape:'square',count:1}};
items.push(...Object.entries(streetHeadlights).map(([id,d])=>({kind:'headlights',id,title:d.title,color:d.color,target:d.target,metric:'level',key:'headlights:'+id})));
items.push(...[["trim", "brushedSteel", "Шлифованная сталь", "#9aa5ad", 10], ["trim", "gunmetal", "Матовый ганметал", "#59636c", 20], ["trim", "cobalt", "Анодированный кобальт", "#3876cb", 25], ["trim", "anodizedRed", "Красный анод", "#bf354c", 30], ["trim", "champagne", "Шампань", "#d8c494", 40], ["trim", "titaniumBlue", "Воронёный титан", "#6965ac", 55], ["trim", "satinNickel", "Сатиновый никель", "#c5c7ba", 60], ["trim", "mirrorViolet", "Фиолетовый хром", "#a578c3", 75], ["upholstery", "cognac", "Коньячная кожа", "#9a5935", 10], ["upholstery", "ivory", "Кожа айвори", "#d7cdb4", 15], ["upholstery", "redDiamond", "Красные ромбы", "#862936", 25], ["upholstery", "blueSuede", "Синяя замша", "#244b77", 35], ["upholstery", "greenSuede", "Изумрудная замша", "#235b48", 45], ["upholstery", "carbonWeave", "Карбоновое плетение", "#292f35", 50], ["upholstery", "whiteDiamond", "Светлые ромбы", "#d6d2c5", 60], ["upholstery", "redStitch", "Чёрная кожа · красная строчка", "#171c22", 70]].map(([kind,id,title,color,target])=>({kind,id,title,color,target,metric:'level',key:kind+':'+id})));
for(const kind of ['frontBumper','rearBumper'])for(const [id,name,color,target]of [['streetLow','Street Low','#47778d',20],['driftWide','Drift Wide','#647383',45],['trackGT','Track GT','#303b46',70]])items.push({kind,id,title:(kind==='frontBumper'?'Передний ':'Задний ')+name,color,target,metric:'level',key:kind+':'+id});
const badgeDefinitions=[['tournament-king','Первая победа','♛','#e9b74c','Победить в турнире'],['day-hero','Герой дня','★','#5dc5e9','Стать героем дня'],['millionaire','Миллионер','1M','#e2b65f','Набрать 1 000 000 ₽ опубликованных призовых'],['month-champion','Чемпион месяца','I','#dfbb64','Стать чемпионом месяца'],['rating-top10','Топ-10 рейтинга','10','#b6bcdd','Завершить сезон в топ-10 своей лиги'],['sng-champion','Чемпион СНГ','SNG','#a684d9','Победить в СНГ-баттле']];
items.push({kind:'badge',id:'none',title:'Без значков',color:'#647079',metric:'level',target:0,key:'badge:none'},...badgeDefinitions.map(([id,title,symbol,color,condition])=>({kind:'badge',id,title,color,symbol,condition,metric:'achievement',target:1,achievement:id,key:'badge:'+id})));
// Milestones stay frequent through level 100; achievement badges have independent rules.
for(const [kind,rows] of Object.entries({
 vinyl:[['none','Без винила','#59636c',0],['stripes','Две полосы','#f1e5c5',2],['club','Клубная пика','#dbb864',8],['checker','Клетка на старте','#eee9df',16],['river','Ривер не подвёл','#6bd7e4',24],['fish','Рыба за рулём','#f5b85f',32],['glitch','Неоновый сбой','#bd8bff',44],['sevenTwo','7–2: верю в чудо','#ff8cba',56],['sakura','Ночной цвет','#ffa7bc',68],['topo','Золотой маршрут','#dfbc6b',84],['royal','Королевский флеш','#eee5c8',96],['flames', 'Огненный разгон', '#ff713d', 4],['lightning', 'Разряд', '#8fdcff', 6],['sunset', 'Закат в Майами', '#ff86ad', 10],['carbon', 'Карбоновый след', '#9aaab8', 12],['tiger', 'Тигриный бросок', '#ffa94c', 18],['camo', 'Городской камуфляж', '#a8b68a', 20],['circuit', 'Цифровая трасса', '#62ffd2', 26],['waves', 'Большая волна', '#61caff', 30],['stars', 'Звёздная ночь', '#e0d6ff', 36],['hex', 'Соты', '#e6bf69', 40],['speed', 'На полной скорости', '#f5f0da', 46],['lava', 'Лавовый поток', '#ff573e', 52],['ice', 'Ледяные грани', '#b9efff', 58],['confetti', 'Большая победа', '#ffcc6c', 64],['orbit', 'Орбита', '#c7a3ff', 72],['name', 'Своё слово', '#ffe0a0', 0],['mountainPhoto','На фоне гор','#8bc7e8',0],['monkeyChampion','ПокерМанки Чемпион!','#edc66b',0]],
 paint:[['ocean','Глубокий океан','#126c91',6],['graphite','Мокрый асфальт','#48515c',16],['sunset','Закат на трассе','#c86b36',28],['mint','Мятный флоп','#64bca5',35],['wine','Вишнёвый ривер','#68253d',45],['ice','Ледяной перламутр','#a1cfdb',65],['obsidian','Чёрный бриллиант','#242936',85]],
 wheels:[['copper','Медная сетка','#b87b52',22],['fiveSpoke','Пять лучей','#a8b9c6',35],['splitSix','Шесть сдвоенных','#cbd9e5',55],['forged','Кованый веер','#d5b472',80],['legend','Платиновая звезда','#d9e4ee',100]],
 light:[['lime','Лаймовый неон','#b6f34d',45],['ultraviolet','Ультрафиолет','#8c63ff',65],['gold','Золотая линия','#ffd471',90]],
 helmet:[['ruby','Ралли · Грунтовый король','#c54e64',15],['silver','GT · Эндюранс','#cbd9e4',40],['emerald','Титан · Броня','#54bf97',60],['legend','Королевский туз','#e6e2ed',95]],
 suit:[['onyx','Графитовая куртка','#343a45',12],['ocean','Синяя трасса','#287f9c',30],['violet','Фиолетовый рейс','#7848a6',50],['ivory','Светлая серия','#d1c9b8',70],['legend','Золотая серия','#b89b55',100]],
 pants:[['ocean','Синие брюки','#287f9c',25],['violet','Фиолетовые брюки','#7848a6',45],['ivory','Светлые брюки','#d1c9b8',65],['legend','Золотые брюки','#b89b55',90]],
 shoes:[['ocean','Синий шаг','#428fbd',18],['onyx','Тёмная пара','#4a505b',28],['violet','Фиолетовая пара','#955bc4',55],['ice','Ледяная пара','#98d6de',75],['legend','Платиновая пара','#d9d7e6',95]],
 trim:[['bronze','Сатиновая бронза','#9c7953',35],['rose','Розовое золото','#d69a91',60],['platinum','Платиновый кант','#c8d4e3',90]],
 cards:[['queens','Две дамы','#e0c9e6',35],['jacks','Два валета','#b5d5e5',10],['tens','Пара десяток','#ecd7a7',0]],
 chips:[['ocean','Океанический набор','#327ead',35],['ruby','Рубиновый набор','#a73c59',50],['noir','Чёрное золото','#363a46',75],['legend','Платиновый набор','#d6dce6',100]],
 mirrors:[['none','Без зеркал','#59636c',0],['club','Клубные зеркала','#b9c9d7',4],['sport','Спортивные зеркала','#363f49',22],['round','Круглые ретро','#c6b27d',40],['aero','Аэрозеркала','#596d83',70]],
 frontBumper:[['none','Без бампера','#59636c',0],['club','Клубная дуга','#b9c9d7',6],['sport','Передний спорт','#363f49',28],['rally','Раллийная защита','#a5b6c3',50],['aero','Передний сплиттер','#596d83',85]],
 rearBumper:[['none','Без бампера','#59636c',0],['club','Задняя дуга','#b9c9d7',7],['sport','Задний спорт','#363f49',32],['rally','Задняя защита','#a5b6c3',55],['aero','Задний диффузор','#596d83',90]],
 sideSkirts:[['none','Без обвесов','#59636c',0],['club','Клубные пороги','#b9c9d7',9],['sport','Спортивные пороги','#363f49',35],['rally','Защитные подножки','#a5b6c3',60],['aero','Аэропороги','#596d83',80]],
 suspension:[['standard','Стандартная высота','#b8c7d6',0],['raised','Подъём кузова','#b8c7d6',16],['comfort','Комфортная подвеска','#8ab6d1',30],['high','Высокая подвеска','#d5b472',55],['rally','Раллийные пружины','#df7852',75],['extreme','Максимальный подъём','#bd9ae0',100]],
 windshield:[['none','Без стекла','#59636c',0],['deflector','Низкий дефлектор','#a8d9e5',14],['sport','Спортивное стекло','#9ec4db',34],['touring','Панорамное стекло','#c1e3ed',54],['smoke','Дымчатое стекло','#536b83',74],['iridium','Иридиевое стекло','#8f88be',94],['highClear','Высокое прозрачное','#c5e8ef',25],['highSmoke','Высокое дымчатое','#597187',45],['grandTour','Гранд-туринг XL','#b8e0e9',65],['highIridium','Высокое иридиевое','#9d91ce',80]],
 headlights:[['classic','Клубные световые полосы','#92d7e2',0],['round','Круглые ретрофары','#e1d2a6',11],['projector','Линзованные фары','#afcce2',33],['rally','Раллийные фары с защитой','#e7bc68',58],['matrix','Матричные LED','#cbddeb',88]],
 fenders:[['none','Без колёсных крыльев','#59636c',0],['club','Клубные крылья','#728a99',8],['sport','Спортивные крылья','#303d4a',26],['rally','Раллийные крылья','#637585',52],['chrome','Хромированные крылья','#b5c6d5',82],['aero','Aero · обтекатели колёс','#252d34',85]],
 spoiler:[['none','Без спойлера','#59636c',0],['lip','Задняя кромка','#596d83',24],['sport','Спортивное крыло','#383f4a',48],['gt','Крыло GT','#b5c5d2',75],['double','Двойное крыло','#c8b06f',100]]
}))for(const [id,title,color,target] of rows)items.push({kind,id,title,color,target,metric:'level',key:kind+':'+id});
// Independent fashion layers share one pose and can be mixed without changing the player's face.
items.push(...[['wheelSize','standard','16″ · стандарт','#8796a2',0],['wheelSize','large','18″ · спорт','#c8d3dd',20],['wheelSize','max','20″ · максимум','#d9b765',50],['frontBumper','formula','Formula 21 · двухъярусное крыло','#303c48',55],['frontBumper','formulaPro','Formula Pro · четыре элемента','#cbb474',65]].map(([kind,id,title,color,target])=>({kind,id,title,color,target,metric:'level',key:kind+':'+id})));
items.push(...[['tyreWidth','standard','Штатная ширина','#8796a2',0],['tyreWidth','wide','Ширина +25%','#e1c775',52],['tyreWidth','ultra','Ширина +45% · Formula','#e6b34d',72],['tyres','standard','Дорожные шины','#71808b',0],['tyres','semi','Track · полуслики','#e6e4d6',51],['tyres','soft','Formula Soft · красная маркировка','#e44743',55],['tyres','medium','Formula Medium · жёлтая маркировка','#e4cd51',62],['tyres','hard','Formula Hard · белая маркировка','#e1e5df',68],['tyres','wet','Formula Wet · дождевые','#538be1',76],['turbine','formula','Formula · закрытый силовой блок','#34474f',60],['frontBumper','formulaElite','Formula Elite · гоночный нос','#bd9653',82],['rearBumper','formula','Formula · задний диффузор','#343e46',56],['rearBumper','formulaPro','Formula Pro · гоночный диффузор','#bd9653',78],['sideSkirts','formula','Formula · боковые понтоны','#34474f',58],['sideSkirts','formulaPro','Formula Pro · карбоновые понтоны','#bf9d54',80],['spoiler','formula','Formula · заднее антикрыло','#35444a',60],['spoiler','formulaPro','Formula Pro · высокое антикрыло','#c1a76a',85],['helmet','formulaCrimson','Formula · Crimson Carbon','#c53c40',54],['helmet','formulaGold','Formula · Ivory Gold','#d8b961',74]].map(([kind,id,title,color,target])=>({kind,id,title,color,target,metric:'level',key:kind+':'+id})));
const fashionRows={
 suit:[['leatherBiker','Кожаная косуха','#252526'],['denimTrucker','Синяя джинсовка','#42627d'],['cableKnit','Свитер айвори','#ddd1b9'],['suedeCamel','Замшевая куртка','#aa7544'],['navyBlazer','Синий пиджак','#29394e'],['velvetDinner','Бордовый бархат','#682736'],['utilitySage','Куртка сафари','#727963'],['varsityCream','Клубный бомбер','#dfd6bc'],['charcoalHoodie','Графитовое худи','#47494c'],['sandPuffer','Песочный пуховик','#c7b698'],['corduroyShirt','Вельветовая рубашка','#a5502d'],['emeraldBomber','Изумрудный бомбер','#184e40']],
 pants:[['indigoJeans','Джинсы индиго','#29435d'],['washedJeans','Светлый деним','#819bb1'],['blackDenim','Чёрные джинсы','#292c31'],['sandChinos','Песочные чиносы','#b7a281'],['oliveCargo','Оливковые карго','#637153'],['woolCharcoal','Шерстяные брюки','#484952'],['ivoryLinen','Светлый лён','#ded7c4'],['corduroyBrown','Табачный вельвет','#855535'],['graphiteJoggers','Графитовые джоггеры','#45474c'],['navyPinstripe','Брюки в полоску','#2d3548'],['brownLeather','Кожаные брюки','#503c31'],['grayPlaid','Серая клетка','#77797b']],
 shoes:[['ivoryLow','Кожаные кеды','#e3dece'],['suedeChelsea','Замшевые челси','#ad8054'],['blackOxford','Чёрные оксфорды','#242426'],['retroRunner','Ретро-кроссовки','#52637b'],['brownLoafers','Кожаные лоферы','#76503b'],['combatBlack','Высокие ботинки','#262827'],['greenCourt','Зелёный корт','#557a53'],['burgundyBrogue','Бордовые броги','#6c3440'],['desertSand','Песочные дезерты','#b69e78'],['silverTech','Технологичные кроссовки','#a7adb1'],['canvasHigh','Высокие кеды','#393b3b'],['hikingBrown','Ботинки хайкер','#6b5140']],
 glasses:[['aviatorGold','Золотые авиаторы','#c6a65d'],['wayfarerBlack','Чёрный ацетат','#272929'],['roundGold','Круглая оправа','#d1b77c'],['rimlessSilver','Серебряные без оправы','#c0ccd1'],['tortoise','Черепаховая оправа','#83572e'],['ovalBlack','Узкие овальные','#242528'],['sportMirror','Зеркальные спортивные','#62b8d3'],['browline','Оправа шампань','#c4ad78']],
 watch:[['steelBlue','Сталь · синий циферблат','#627f99'],['roseDress','Розовое золото','#bc9475'],['carbonChrono','Карбоновый хронограф','#30353b'],['goldClassic','Золотая классика','#d0af65'],['squareDress','Прямоугольная классика','#d2d5d1'],['greenDiver','Зелёный дайвер','#477a65'],['smartBlack','Смарт-часы','#262c32'],['bronzePilot','Бронзовый пилот','#a78352']],
 necklace:[['silverChain','Серебряная цепь','#c7d1da'],['goldChain','Золотая цепь','#d8b15c'],['blackBeads','Чёрные бусины','#33363c'],['goldPendant','Золотой кулон','#d8b15c'],['silverTag','Серебряный жетон','#c7d1da'],['pearl','Жемчужное ожерелье','#eee6d5'],['acesPendant','Два туза · золото','#e5bd62'],['spadeDiamond','Бриллиантовая пика','#dce9f0'],['crownPendant','Королевская пика','#e5bd62'],['poker21Pendant','POKER21 · лёд','#dce9f0'],['nicknameBling','Блинг с вашим ником','#e5bd62']]
};
fashionRows.shoes.push(['redMoccasins','Красные мокасины','#c92732']);
fashionRows.belt=[];fashionRows.gloves=[];fashionRows.bracelet=[];fashionRows.hat=[];fashionRows.hair=[];fashionRows.body=[];
const prestigeWatches={rolexSubmariner:['Rolex · Submariner',30,'#aab6be'],rolexGMT:['Rolex · GMT-Master II Pepsi',45,'#3c6092'],rolexDaytona:['Rolex · Daytona Panda',60,'#e1e4e5'],rolexDayDate:['Rolex · Day-Date President',75,'#d6b05a'],royalSkeleton:['Скелетон · Royal Mechanics',81,'#bd8668'],diamondRoyal:['Diamond Royal · Платина',99,'#d8e6ef']};
const ringDesigns={silverSpade:['Перстень · Серебряная пика',5,'#c6d3df','spade'],clubSignet:['Печатка · Poker21',15,'#b4bec6','club'],goldAces:['Перстень · Золотые тузы',30,'#d5ad55','aces'],rubyLion:['Перстень · Рубиновая корона',45,'#d7a95c','ruby'],emeraldCrown:['Перстень · Изумрудная корона',65,'#d8b15c','emerald'],diamondKing:['Перстень · Бриллиантовый король',90,'#e1eaf3','diamond']};
ringDesigns.monthChampion=['Перстень · Игрок месяца',0,'#d6b363','emerald'];
fashionRows.ring=Object.entries(ringDesigns).map(([id,[title,,color]])=>[id,title,color]);
const braceletDesigns={braceletGoldCuff:['Золотой браслет','#d9b460'],braceletSilverCuff:['Серебряный браслет','#cbd5dd'],braceletGoldChain:['Золотая цепочка на руку','#dbb45f'],braceletSilverChain:['Серебряная цепочка на руку','#cbd5dd']};
const summerPieces={
 acesGoldTank:['suit','Майка · Два туза · Золото','#161d21',0],
 acesIvoryTank:['suit','Майка · Два туза · Клубная','#eee8d7',0],
 mankiChampionTank:['suit','Майка · ПокерМанки · Чемпион','#183e32',0],
 poker21BlackTank:['suit','Майка · Poker21 · Black Label','#1b1e25',0],
 poker21RedTank:['suit','Майка · Poker21 · Красная серия','#8a2331',0],
 allInNightTank:['suit','Майка · Олл-ин · Ночная игра','#26314c',0],
 riverClubTank:['suit','Майка · Ривер · На моей стороне','#244e61',0],
 palmTank:['suit','Майка · Пальмовый ривер','#178f91',0],flamingoTank:['suit','Майка · Фламинго','#ef7e83',5],bananaTank:['suit','Майка · Банан на отдыхе','#f2cb39',10],
 sandShorts:['pants','Шорты · Песочный пляж','#c9b38f',0],oceanShorts:['pants','Шорты · Океанический олл-ин','#2699c7',5],flamingoShorts:['pants','Шорты · Розовый фламинго','#ef90b3',10],
 strawSun:['hat','Соломенная шляпа','#c8ac73',0],duckBucket:['hat','Панама · Утка на голове','#eee8db',5],propellerCap:['hat','Кепка · Вертолётный олл-ин','#de604e',10]
};
for(const [id,[title,color]]of Object.entries(braceletDesigns))summerPieces[id]=['bracelet',title,color,0];
for(const [id,[title,target,color]]of Object.entries(prestigeWatches))summerPieces[id]=['watch',title,color,target];
Object.assign(summerPieces,{
 pokerFlatCap:['hat','Poker21 · Прямой козырёк','#252526',0],pokerClassicCap:['hat','Poker21 · Классическая кепка','#283d62',0],
 acesTee:['suit','Футболка · Два туза','#252526',0],allinTee:['suit','Футболка · Олл-ин','#eee4cc',5],bananaBluffTee:['suit','Футболка · Банановый блеф','#1c6346',10],riverTee:['suit','Футболка · Ривер мой','#813346',15]
});
const brandedPieces={
 stussyBasicTee:['suit','Stüssy · Basic Tee','#242426',5,'tees'],
 jordanBrooklyn:['suit','Jordan · Brooklyn Fleece','#aaa9a3',15,'knits'],
 ralphPoloTee:['suit','Ralph Lauren · Iconic Polo','#243749',25,'shirts'],
 stoneOvershirt:['suit','Stone Island · Overshirt','#626e4c',40,'shirts'],
 monclerMaya:['suit','Moncler · Maya','#292c30',65,'jackets'],
 gucciWebCardigan:['suit','Gucci · Web Cardigan','#263343',75,'knits'],
 lvVarsity:['suit','Louis Vuitton · Varsity','#285243',90,'jackets'],
 nikeClubJoggers:['pants','Nike · Club Joggers','#494b4e',10,'sport'],
 stoneCargo:['pants','Stone Island · Cargo','#6c7350',35,'trousers'],
 gucciGGpants:['pants','Gucci · GG Gabardine','#29394a',70,'trousers'],
 jordanBlackToe:['shoes','Jordan 1 · Black Toe','#b44543',30,''],
 lvTrainer:['shoes','Louis Vuitton · LV Trainer','#39825d',87,''],
 nikeAirForceWhite:['shoes','Nike · Air Force 1 White','#f0f0e9',10,''],
 nikeDunkPanda:['shoes','Nike · Dunk Low Panda','#292c30',18,''],
 jordanChicago:['shoes','Jordan 1 · Chicago','#b73936',28,''],
 gucciRomaJacket:['suit','Gucci · Roma Track Jacket','#242725',50,'sport'],
 gucciRomaPants:['pants','Gucci · Roma Track Pants','#242725',48,'sport'],
 gucciAce:['shoes','Gucci · Ace Web','#e8e7dc',46,''],
 balenciagaUrbanHoodie:['suit','Balenciaga · Urban Hoodie','#353638',65,'knits'],
 balenciagaUrbanPants:['pants','Balenciaga · Urban Cargo','#45464a',62,'trousers'],
 balenciagaTrack:['shoes','Balenciaga · Track','#b3b3aa',60,''],
 pradaReNylonJacket:['suit','Prada · Re-Nylon Jacket','#24282d',78,'jackets'],
 pradaReNylonPants:['pants','Prada · Re-Nylon Pants','#262b30',75,'trousers'],
 pradaAmericaCup:['shoes',"Prada · America's Cup",'#d6d8d7',72,'']
};
const expansionPieces={
 italianFedora:['hat','Итальянская федора','#4c382c',18],
 pokerWhiteCap:['hat','Poker21 · White & Green','#e6e6d6',3],
 pokerBurgundyCap:['hat','Poker21 · Burgundy Club','#762b38',8],
 papakha:['hat','Папаха · Кавказ','#e7e1d3',30],
 ushanka:['hat','Ушанка · СССР','#707472',16],
 gopnikFlatCap:['hat','Кепка · Девяностые','#44474a',5],
 furBoyar:['hat','Меховая шапка · Боярская','#4c3527',40],
 sovietShearling:['suit','Дублёнка · СССР','#654634',24],
 valenki:['shoes','Валенки · СССР','#85857c',20],
 navyBusiness:['suit','Костюм · Синий дипломат','#243349',28],
 navyBusinessPants:['pants','Брюки · Синий дипломат','#243349',26],
 charcoalBusiness:['suit','Костюм · Графитовый советник','#42464b',38],
 charcoalBusinessPants:['pants','Брюки · Графитовый советник','#42464b',36]
};
Object.assign(summerPieces,expansionPieces,brandedPieces);
Object.assign(summerPieces,{
 clubStetson:['hat','Стетсон · Коньячная кожа','#904627',70],
 clubGhutra:['hat','Белая гутра с агалем','#e6e5e2',85],
 clubAudio:['hat','Наушники · Studio','#424246',23],
 clubScarf:['necklace','Клубный шарф','#1d4739',43],
 clubCase:['carry','Кожаный дипломат','#603926',64],
 clubQuiff:['hair','Каштановый квифф','#563927',74]
});
items.push({kind:'carry',id:'none',title:'Свободная рука',color:'#606564',target:0,metric:'level',key:'carry:none'});
const hairStyles=[['hairNatural','Небрежная классика'],['hairBuzz','Короткий ёжик'],['hairBald','Бритая голова'],['hairPompadour','Король рок-н-ролла'],['hairCurly','Кудри'],['hairSidePart','Боковой пробор'],['hairMohawk','Ирокез'],['hairSilver','Серебряный зачёс'],['hairRocker','Рокер'],['hairBlond','Платиновый кроп'],['hairDreads','Дреды'],['hairAfro','Рыжее афро'],['hairSlick','Андеркат'],['hairBun','Самурай'],['hairProfessor','Безумный профессор'],['hairCandy','Сахарная вата'],['hairBlue','Синий панк']];
// Width, height and optional distance from the sprite top to the hairline.
const newHairArt=new Set(['hairSlick','hairBun','hairBlond','hairPompadour','hairProfessor','hairCandy']);
const hairOverlayFits={clubQuiff:[252,176,101],hairBuzz:[222,114],hairPompadour:[252,228,108],hairCurly:[282,158],hairSidePart:[260,130],hairMohawk:[222,234],hairSilver:[266,152],hairRocker:[292,182],hairBlond:[256,169,102],hairDreads:[298,190],hairAfro:[318,200],hairSlick:[244,204,110],hairBun:[258,206,108],hairProfessor:[320,178,91],hairCandy:[280,185,133],hairBlue:[282,196]};
const characterFields=['atelier','hair','body','suit','pants','shoes','helmet','visor','patch','patchText','glasses','watch','necklace','ring','bracelet','gloves','belt','hat','carry'];
const bodyTypes=[['bodySlim','Худой'],['bodyNormal','Спортивный'],['bodyBelly','Толстый']];
for(const [id,title]of hairStyles)summerPieces[id]=['hair',title,'#66513f',0];
for(const [id,title]of bodyTypes)summerPieces[id]=['body',title,'#66513f',0];
for(const [id,[kind,title,color,target]]of Object.entries(summerPieces))items.push({kind,id,title,color,target,metric:'level',key:kind+':'+id});
items.push({kind:'hat',id:'none',title:'Без шляпы',color:'#66727c',target:0,metric:'level',key:'hat:none'});
for(const [kind,rows]of Object.entries(fashionRows))rows.forEach(([id,title,color],index)=>items.push({kind,id,title,color,target:kind==='ring'?ringDesigns[id][1]:[0,0,5,8,12,16,20,25,30,35,40,50][index]??100,metric:'level',key:kind+':'+id}));
for(const kind of ['glasses','watch','necklace','ring','bracelet'])items.push({kind,id:'none',title:'Без '+({glasses:'очков',watch:'часов',necklace:'украшения',ring:'перстня',bracelet:'браслета'}[kind]),color:'#66727c',target:0,metric:'level',key:kind+':none'});
// Collections use the existing photographed cloth silhouettes; textile variants are cached canvases.
const seasonalCollections=[
 ['tropical','Тропический ривер','Лето',0,'#177e72','#f2dfab','#f5d58b','palm','Пальмовый бриз'],
 ['flamingo','Фламинго на отдыхе','Пляж',5,'#f38fa9','#4a929e','#ffe3df','flamingo','Розовый закат'],
 ['icecream','Мороженое на ривере','Лето',45,'#ace2cf','#c997a0','#efdd96','icecream','Сахарное конфетти'],
 ['banana','Банановый магнат','Весёлое',55,'#f3cb38','#373e54','#f5d449','banana','Банановый джекпот'],
 ['duck','Утиный олл-ин','Весёлое',25,'#6ac4df','#287ba5','#f4c941','duck','Утиный парад'],
 ['pajama','Сонный чемпион','Весёлое',15,'#7772b6','#62699e','#c9c0ea','moon','Сладкий сон'],
 ['rain','После дождичка','Межсезонье',35,'#efb837','#435d79','#d99c31','rain','Капли удачи'],
 ['snow','Снежный йети','Зима',10,'#d7e8ed','#7696b6','#bfcdd3','snow','Снежный вихрь'],
 ['ski','Чёрная трасса','Зима',65,'#f16b3c','#263a59','#eb6338','chevron','Гоночные искры'],
 ['holiday','Олень пошёл олл-ин','Зима',80,'#ad3447','#285b50','#b23441','knit','Праздничные искры'],
 ['space','Космический банан','Весёлое',90,'#423f77','#303655','#b5becd','star','Орбитальное сияние']
].map(([id,title,season,target,top,pants,shoes,pattern,bonus])=>({id,title,season,target,colors:{suit:top,pants,shoes},pattern,bonus}));
// All seasons are reachable early; later collections give long-term cosmetic goals.
// Each collection takes at most two club levels to finish (shoes → trousers → top).
for(const set of seasonalCollections){set.pieceLevels={shoes:Math.max(0,set.target-2),pants:Math.max(0,set.target-1),suit:set.target};}
// Published old rewards only move earlier, so previously available clothes stay available.
const wardrobeLevelAdjustments={'shoes:redMoccasins':1,'shoes:combatBlack':8,'shoes:desertSand':12,'pants:navyPinstripe':24,'shoes:hikingBrown':30,'pants:grayPlaid':38,'shoes:onyx':14};
for(const i of items)if(Object.hasOwn(wardrobeLevelAdjustments,i.key))i.target=wardrobeLevelAdjustments[i.key];
const seasonalItems=new Map();
for(const set of seasonalCollections)for(const kind of ['suit','pants','shoes']){
 const base={suit:['snow','ski','rain'].includes(set.id)?'sandPuffer':set.id==='holiday'?'cableKnit':['pajama','space','duck'].includes(set.id)?'charcoalHoodie':'corduroyShirt',pants:['snow','ski','rain'].includes(set.id)?'oliveCargo':set.id==='pajama'?'graphiteJoggers':['flamingo','icecream'].includes(set.id)?'washedJeans':'ivoryLinen',shoes:['snow','ski','rain'].includes(set.id)?'hikingBrown':['pajama','duck','flamingo','sailor'].includes(set.id)?'ivoryLow':set.id==='tropical'?'brownLoafers':set.id==='icecream'?'retroRunner':'canvasHigh'}[kind];
 const id='collection_'+set.id, title=({suit:'Верх',pants:'Брюки',shoes:'Обувь'}[kind])+' · '+set.title;
 seasonalItems.set(kind+':'+id,{...set,base,kind});
 items.push({kind,id,title,color:set.colors[kind],target:set.pieceLevels[kind],metric:'level',key:kind+':'+id,collection:set.id});
}
seasonalCollections.sort((a,b)=>a.target-b.target);
const outfitSets=seasonalCollections.map(s=>({...s,pieces:{suit:'collection_'+s.id,pants:'collection_'+s.id,shoes:'collection_'+s.id}}));
const classicSetNames=['Байкер клуба','Деним выходного дня','Тихая роскошь','Пески Вегаса','Деловой ривер','Бархатный вечер','Сафари в городе','Клубная сборная','Выходной в худи','Зимний город','Вельвет и кожа','Изумрудная легенда'];
const studioPairs=[['blackDenim','combatBlack'],['indigoJeans','ivoryLow'],['woolCharcoal','suedeChelsea'],['sandChinos','desertSand'],['navyPinstripe','blackOxford'],['brownLeather','burgundyBrogue'],['oliveCargo','hikingBrown'],['washedJeans','greenCourt'],['graphiteJoggers','silverTech'],['grayPlaid','retroRunner'],['corduroyBrown','canvasHigh'],['ivoryLinen','brownLoafers']];
for(let n=0;n<12;n++)outfitSets.push({id:'studio_'+n,title:classicSetNames[n],season:'Город',pattern:'star',colors:{suit:fashionRows.suit[n][2]},bonus:'Клубное сияние',pieces:{suit:fashionRows.suit[n][0],pants:studioPairs[n][0],shoes:studioPairs[n][1]}});
// Legacy colour editions stay available and receive the same three-piece rules.
for(const top of items.filter(i=>i.kind==='suit'&&!i.collection&&fashionRows.suit.every(r=>r[0]!==i.id))){
 const pants=items.find(i=>i.kind==='pants'&&i.id===top.id),shoes=items.find(i=>i.kind==='shoes'&&i.id===({midnight:'gold',ivory:'ice'}[top.id]||top.id));
 if(pants&&shoes)outfitSets.push({id:'club_'+top.id,title:top.title,season:'Клуб',pattern:'star',colors:{suit:top.color},bonus:'Клубное сияние',pieces:{suit:top.id,pants:pants.id,shoes:shoes.id}});
}
function collectionProgress(set,look,s){const c=catalog(s),pieces=Object.entries(set.pieces);return {...set,worn:pieces.filter(([k,id])=>look?.[k]===id).length,owned:pieces.filter(([k,id])=>c.find(i=>i.kind===k&&i.id===id)?.unlocked).length,target:Math.max(...pieces.map(([k,id])=>items.find(i=>i.kind===k&&i.id===id).target))};}
for(const [id,title,suit,pants,shoes,pattern]of [
 ['beachPalm','Пальмовый пляж','palmTank','sandShorts','classic','palm'],
 ['beachFlamingo','Фламинго у океана','flamingoTank','oceanShorts','ivoryLow','flamingo'],
 ['beachBanana','Банан в отпуске','bananaTank','flamingoShorts','retroRunner','banana']
])outfitSets.push({id,title,season:'Лето',pattern,colors:{suit:summerPieces[suit][2]},bonus:'Летнее настроение',pieces:{suit,pants,shoes}});
for(const id of ['acesGoldTank','acesIvoryTank','mankiChampionTank','poker21BlackTank','poker21RedTank','allInNightTank','riverClubTank'])outfitSets.push({id:'tank_'+id,title:summerPieces[id][1],season:'Клуб',pattern:'star',colors:{suit:summerPieces[id][2]},bonus:'Клубное лето',pieces:{suit:id,pants:'sandShorts',shoes:'classic'}});
for(const [id,title,pants,shoes]of [['acesTee','Два туза на районе','blackDenim','ivoryLow'],['allinTee','Олл-ин на пляже','sandShorts','classic'],['bananaBluffTee','Банановый блеф','oceanShorts','ivoryLow'],['riverTee','Ривер мой','flamingoShorts','retroRunner']])outfitSets.push({id:'tee_'+id,title,season:'Лето',pattern:'star',colors:{suit:summerPieces[id][2]},bonus:'Клубное лето',pieces:{suit:id,pants,shoes}});
for(const [suit,pants,shoes]of [['stussyBasicTee','nikeClubJoggers','ivoryLow'],['jordanBrooklyn','nikeClubJoggers','jordanBlackToe'],['ralphPoloTee','sandChinos','blackOxford'],['stoneOvershirt','stoneCargo','hikingBrown'],['monclerMaya','blackDenim','jordanBlackToe'],['gucciWebCardigan','gucciGGpants','lvTrainer'],['lvVarsity','gucciGGpants','lvTrainer']])outfitSets.push({id:'brand_'+suit,title:brandedPieces[suit][1],season:'Бренды',brand:true,pattern:'star',colors:{suit:brandedPieces[suit][2]},bonus:'Полный образ',pieces:{suit,pants,shoes}});
for(const [id,title,suit,pants,shoes]of [
 ['gucciRoma','Gucci · Roma', 'gucciRomaJacket','gucciRomaPants','gucciAce'],
 ['balenciagaUrban','Balenciaga · Urban','balenciagaUrbanHoodie','balenciagaUrbanPants','balenciagaTrack'],
 ['pradaReNylon','Prada · Re-Nylon','pradaReNylonJacket','pradaReNylonPants','pradaAmericaCup'],
 ['navyBusiness','Синий дипломат','navyBusiness','navyBusinessPants','blackOxford'],
 ['charcoalBusiness','Графитовый советник','charcoalBusiness','charcoalBusinessPants','blackOxford'],
 ['nikeWhite','Белый Nike','stussyBasicTee','nikeClubJoggers','nikeAirForceWhite'],
 ['nikePanda','Nike Panda','jordanBrooklyn','blackDenim','nikeDunkPanda'],
 ['jordanChicago','Jordan Chicago','jordanBrooklyn','nikeClubJoggers','jordanChicago'],
 ['sovietWinter','Советская зима','sovietShearling','woolCharcoal','valenki']
])outfitSets.push({id:'new_'+id,title,season:'Гардероб',brand:true,pattern:'star',colors:{suit:summerPieces[suit][2]},bonus:'Полный образ',pieces:{suit,pants,shoes}});
function activeOutfit(look,s){const set=outfitSets.find(set=>Object.entries(set.pieces).every(([k,id])=>look?.[k]===id));return set&&(!s||collectionProgress(set,look,s).owned===3)?set:null;}
function textileMotif(x,type,px,py,r,color){x.save();x.translate(px,py);x.strokeStyle=color;x.fillStyle=color;x.lineWidth=Math.max(1,r*.12);x.lineCap='round';x.beginPath();
 if(type==='banana'){x.arc(0,-r*.4,r*.8,.1,Math.PI*.9);x.quadraticCurveTo(0,r*.9,r*.8,-r*.3);}
 else if(type==='palm'){x.moveTo(0,r);x.quadraticCurveTo(r*.25,0,0,-r*.5);for(let n=-2;n<=2;n++){x.moveTo(0,-r*.5);x.quadraticCurveTo(n*r*.5,-r*1.3,n*r*.5,-r*.1);}}
 else if(type==='flamingo'){x.ellipse(-r*.2,0,r*.6,r*.36,-.2,0,Math.PI*2);x.moveTo(r*.1,0);x.bezierCurveTo(r,-r*.4,-r*.1,-r,r*.5,-r);x.moveTo(0,r*.3);x.lineTo(0,r);x.lineTo(r*.4,r*.8);}
 else if(type==='duck'){x.ellipse(-r*.15,r*.2,r*.75,r*.46,0,0,Math.PI*2);x.moveTo(r*.85,-r*.45);x.arc(r*.35,-r*.45,r*.43,0,Math.PI*2);x.moveTo(r*.7,-r*.5);x.lineTo(r*1.05,-r*.35);}
 else if(type==='snow'){for(let n=0;n<6;n++){const a=n*Math.PI/3;x.moveTo(0,0);x.lineTo(Math.cos(a)*r,Math.sin(a)*r);}}
 else if(type==='moon'){x.arc(0,0,r,-Math.PI*.5,Math.PI*.5);x.bezierCurveTo(-r*.45,r*.5,-r*.45,-r*.5,0,-r);}
 else if(type==='icecream'){x.moveTo(-r*.5,0);x.lineTo(0,r);x.lineTo(r*.5,0);x.closePath();x.moveTo(r*.65,-r*.2);x.arc(0,-r*.2,r*.65,0,Math.PI*2);}
 else if(type==='rain'){x.moveTo(0,-r);x.bezierCurveTo(-r,r*.1,-r*.5,r,0,r*.65);x.bezierCurveTo(r*.5,r,r,r*.1,0,-r);}
 else if(type==='knit'){x.moveTo(-r*.4,r);x.lineTo(-r*.4,0);x.lineTo(r*.4,0);x.lineTo(r*.4,r);x.moveTo(0,0);x.lineTo(0,-r*.5);x.moveTo(-r*.5,-r);x.lineTo(0,-r*.5);x.lineTo(r*.5,-r);x.moveTo(-r*.5,-r*.5);x.lineTo(-r*.5,-r);x.moveTo(r*.5,-r*.5);x.lineTo(r*.5,-r);}
 else if(type==='chevron'){x.moveTo(-r,-r*.4);x.lineTo(0,r*.4);x.lineTo(r,-r*.4);}
 else{for(let n=0;n<10;n++){const a=n*Math.PI/5-Math.PI/2,rr=n%2?r*.4:r;n?x.lineTo(Math.cos(a)*rr,Math.sin(a)*rr):x.moveTo(Math.cos(a)*rr,Math.sin(a)*rr);}x.closePath();}
 if(['banana','duck','moon','icecream','star'].includes(type))x.fill();else x.stroke();x.restore();}
// Sample ink through the cloth's relief, then light it with the same fabric pixels.
function clothPrintSample(data,w,h,u,v){u=Math.max(0,Math.min(w-1,u));v=Math.max(0,Math.min(h-1,v));const x=Math.floor(u),y=Math.floor(v),fx=u-x,fy=v-y,out=[0,0,0,0];for(let dy=0;dy<2;dy++)for(let dx=0;dx<2;dx++){const weight=(dx?fx:1-fx)*(dy?fy:1-fy),i=(Math.min(h-1,y+dy)*w+Math.min(w-1,x+dx))*4;const alpha=data[i+3]/255;for(let ch=0;ch<3;ch++)out[ch]+=data[i+ch]*alpha*weight;out[3]+=data[i+3]*weight;}if(out[3])for(let ch=0;ch<3;ch++)out[ch]*=255/out[3];return out;}
function seasonalArt(kind,id){const spec=seasonalItems.get(kind+':'+id);if(!spec)return null;const key=kind+':'+id;if(wardrobeCrops.has(key))return wardrobeCrops.get(key);const base=fashionArt(kind,spec.base);if(!base)return null;const c=document.createElement('canvas');c.width=base.width;c.height=base.height;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(base,0,0);const pixels=x.getImageData(0,0,c.width,c.height),d=pixels.data,w=c.width,h=c.height,light=new Float32Array(w*h),rgb=[1,3,5].map(n=>parseInt(spec.colors[kind].slice(n,n+2),16));for(let i=0;i<light.length;i++)light[i]=(d[i*4]*.299+d[i*4+1]*.587+d[i*4+2]*.114)/255;
 const pattern=document.createElement('canvas');pattern.width=w;pattern.height=h;const px=pattern.getContext('2d'),step=w/(kind==='shoes'?8:kind==='pants'?9:7),radius=step*.18;
 for(let row=0,y=step*.5;y<h;y+=step,row++)for(let xx=step*.5+(row%2)*step*.5;xx<w;xx+=step)textileMotif(px,spec.pattern,xx,y,radius,['flamingo','icecream'].includes(spec.pattern)?'#ffefd8':spec.pattern==='duck'||spec.pattern==='banana'?'#ffe66b':'#eef9e8');
 const ink=px.getImageData(0,0,w,h).data,L=(xx,yy)=>light[Math.max(0,Math.min(h-1,yy))*w+Math.max(0,Math.min(w-1,xx))];
 for(let yy=0;yy<h;yy++)for(let xx=0;xx<w;xx++){const n=(yy*w+xx)*4;if(!d[n+3])continue;const l=L(xx,yy),nx=xx/w,ny=yy/h,dx=L(xx+2,yy)-L(xx-2,yy),dy=L(xx,yy+2)-L(xx,yy-2);let printable=1;
  if(kind==='suit'){
   // Keep the inner T-shirt, placket, collar, cuffs and pocket edges free of floating ink.
   const shirt=spec.base==='corduroyShirt',center=shirt?.065:.018;
   if(Math.abs(nx-.5)<center||ny<.15||(ny>.89&&(nx<.25||nx>.75)))printable=0;
   if(shirt&&ny>.27&&ny<.49&&((nx>.27&&nx<.44)||(nx>.56&&nx<.73)))printable*=.2;
  }else if(kind==='pants'){if(ny<.13||(Math.abs(nx-.5)<.035&&ny<.32)||ny>.94)printable=0;if((nx<.18||nx>.82)&&ny<.3)printable*=.2;printable*=.75;}
  else if(kind==='shoes'&&(ny>.83||ny<.58))printable=.12;
  const arm=kind==='suit'?(nx<.27?-1:nx>.73?1:0):0;
  const u=xx+dx*w*.035+Math.sin(ny*18)*w*.005+arm*(ny-.5)*w*.09,v=yy+dy*h*.025+Math.sin(nx*22)*h*.004;
  const sample=clothPrintSample(ink,w,h,u,v),seam=Math.max(.12,1-Math.max(Math.abs(dx),Math.abs(dy))*3),alpha=sample[3]/255*.8*printable*seam;
  const shade=.38+l*.85;for(let ch=0;ch<3;ch++){const cloth=rgb[ch]*(.28+l*.82),pigment=sample[ch]*shade;d[n+ch]=cloth*(1-alpha)+pigment*alpha;}
 }
 x.putImageData(pixels,0,0);wardrobeCrops.set(key,c);return c;}

function seatedTextile(kind,id){const set=seasonalItems.get(kind+':'+id);if(!set)return null;const c=document.createElement('canvas');c.width=c.height=96;const x=c.getContext('2d');if(set.pattern==='stripe'){x.fillStyle='#17395c';x.fillRect(0,38,96,14);}else textileMotif(x,set.pattern,48,48,15,set.pattern==='duck'||set.pattern==='banana'?'#ffe66b':'#eef9e8');return x.getImageData(0,0,96,96).data;}
function paintOutfitBonus(c,look,standing){const set=activeOutfit(look);if(!set||set.brand)return;c.save();c.globalCompositeOperation='destination-over';const w=c.canvas.width,h=c.canvas.height,color=set.colors.suit;const g=c.createRadialGradient(w*.5,h*.68,0,w*.5,h*.68,w*.5);g.addColorStop(0,color+'44');g.addColorStop(1,color+'00');c.fillStyle=g;c.fillRect(0,0,w,h);c.restore();}
const wardrobeImages=new Map(),wardrobeCrops=new Map();
const fittedOutfitWatches=new Set(['outfit_fisherman_watch','outfit_garden_watch','outfit_space_watch','outfit_enduro_watch']);
const wornWatchSource=id=>'summer-worn-watch-'+id+(fittedOutfitWatches.has(id)?'-isolated-v1':'-isolated-v3');
// Old rewards keep saved IDs and unlock levels, but now use distinct garment models.
const rewardFashionModels={
 suit:{classic:'utilitySage',ruby:'varsityCream',midnight:'navyBlazer',onyx:'leatherBiker',ocean:'denimTrucker',violet:'velvetDinner',ivory:'cableKnit',legend:'emeraldBomber'},
 pants:{classic:'graphiteJoggers',ruby:'oliveCargo',midnight:'navyPinstripe',onyx:'blackDenim',ocean:'indigoJeans',violet:'corduroyBrown',ivory:'ivoryLinen',legend:'brownLeather'},
 shoes:{ruby:'greenCourt',gold:'burgundyBrogue',ocean:'retroRunner',onyx:'combatBlack',violet:'canvasHigh',ice:'ivoryLow',legend:'silverTech'}
};
// Every themed outfit has independently selectable, unique wardrobe pieces.
const themedOutfits=[
 {id:'fisherman',title:'Рыбак · Последний заброс',level:40,color:'#6f7954',description:'Панама с приманками, рыбацкий жилет, сапоги и поплавок'},
 {id:'bath',hidden:true,title:'Банный магнат · Пар — мой банк',level:45,color:'#1f6a50',description:'Халат с короной, войлочная шапка, тапочки и кулон-тазик'},
 {id:'garden',title:'Дачный император · Властелин кабачков',level:50,color:'#934145',description:'Жилет с семенами, шляпа с сеткой, заплатки и кабачок'},
 {id:'space',title:'Космонавт · Олл-ин на орбите',level:55,color:'#edede2',description:'Скафандр, открытый шлем, лунные ботинки и спутник'},
 {id:'enduro',title:'Эндуро-райдер · Ривер по бездорожью',level:60,color:'#e4782f',description:'Мотозащита, шлем с козырьком, очки и мотоботы'}
];
const themedKinds=['suit','pants','shoes','hat','glasses','necklace','watch','bracelet','gloves'];
const themedPieceNames={suit:'Верх',pants:'Брюки',shoes:'Обувь',hat:'Головной убор',glasses:'Очки',necklace:'Кулон',watch:'Часы',bracelet:'Браслет',gloves:'Перчатки'};
const themedPieces=new Map();
for(const outfit of themedOutfits){outfit.pieces={};for(const kind of themedKinds){
 if(outfit.id==='space'&&kind==='glasses'){outfit.pieces.glasses='none';continue;}
 const id='outfit_'+outfit.id+'_'+kind;outfit.pieces[kind]=id;themedPieces.set(id,{outfit:outfit.id,kind});
 summerPieces[id]=[kind,themedPieceNames[kind]+' · '+outfit.title.split(' · ')[0],outfit.color,outfit.level];
 items.push({kind,id,title:summerPieces[id][1],color:outfit.color,target:outfit.level,metric:'level',key:kind+':'+id,outfit:outfit.id});
}}
// Club outfits reuse independently wearable trousers, shoes and accessories.
const clubLooks=[
 {
  "id": "tourist",
  "title": "Покерный турист",
  "level": 15,
  "color": "#175e59",
  "description": "Открывается на уровне 15",
  "pieces": {
   "suit": "club_tourist",
   "pants": "sandShorts",
   "shoes": "ivoryLow",
   "hat": "strawSun",
   "glasses": "wayfarerBlack"
  }
 },
 {
  "id": "regular",
  "title": "Клубный рег",
  "level": 25,
  "color": "#44454a",
  "description": "Открывается на уровне 25",
  "pieces": {
   "suit": "club_regular",
   "pants": "graphiteJoggers",
   "shoes": "nikeAirForceWhite",
   "hat": "pokerClassicCap",
   "glasses": "none"
  }
 },
 {
  "id": "gangster",
  "title": "Гангстер",
  "level": 35,
  "color": "#263043",
  "description": "Открывается на уровне 35",
  "pieces": {
   "suit": "club_gangster",
   "pants": "navyPinstripe",
   "shoes": "blackOxford",
   "hat": "italianFedora",
   "glasses": "none"
  }
 },
 {
  "id": "golfer",
  "title": "Гольфист",
  "level": 45,
  "color": "#decfb0",
  "description": "Открывается на уровне 45",
  "pieces": {
   "suit": "club_golfer",
   "pants": "sandChinos",
   "shoes": "ivoryLow",
   "hat": "pokerWhiteCap",
   "glasses": "none"
  }
 },
 {
  "id": "skipper",
  "title": "Капитан яхты",
  "level": 65,
  "color": "#f1e6d3",
  "description": "Открывается на уровне 65",
  "pieces": {
   "suit": "club_skipper",
   "pants": "navyBusinessPants",
   "shoes": "brownLoafers",
   "hat": "none",
   "glasses": "aviatorGold"
  }
 },
 {
  "id": "western",
  "title": "Ковбой",
  "level": 70,
  "color": "#904627",
  "description": "Открывается на уровне 70",
  "pieces": {
   "suit": "club_western",
   "pants": "indigoJeans",
   "shoes": "suedeChelsea",
   "hat": "italianFedora",
   "glasses": "none"
  }
 },
 {
  "id": "riviera",
  "title": "Итальянский миллионер",
  "level": 75,
  "color": "#cdb799",
  "description": "Открывается на уровне 75",
  "pieces": {
   "suit": "club_riviera",
   "pants": "ivoryLinen",
   "shoes": "brownLoafers",
   "hat": "none",
   "glasses": "tortoise"
  }
 },
 {
  "id": "agent",
  "title": "Тайный агент",
  "level": 80,
  "color": "#292932",
  "description": "Открывается на уровне 80",
  "pieces": {
   "suit": "club_agent",
   "pants": "blackDenim",
   "shoes": "combatBlack",
   "hat": "none",
   "glasses": "wayfarerBlack"
  }
 },
 {
  "id": "emir",
  "title": "Шейх",
  "level": 85,
  "color": "#e1bc6c",
  "description": "Открывается на уровне 85",
  "pieces": {
   "suit": "club_emir",
   "pants": "ivoryLinen",
   "shoes": "brownLoafers",
   "hat": "none",
   "glasses": "aviatorGold"
  }
 },
 {
  "id": "miami",
  "title": "Магнат Майами",
  "level": 90,
  "color": "#de7667",
  "description": "Открывается на уровне 90",
  "pieces": {
   "suit": "club_miami",
   "pants": "ivoryLinen",
   "shoes": "redMoccasins",
   "hat": "none",
   "glasses": "rimlessSilver"
  }
 },
 {
  "id": "don",
  "title": "Крёстный отец",
  "level": 95,
  "color": "#302f34",
  "description": "Открывается на уровне 95",
  "pieces": {
   "suit": "club_don",
   "pants": "charcoalBusinessPants",
   "shoes": "blackOxford",
   "hat": "none",
   "glasses": "none"
  }
 },
 {
  "id": "acesLegend",
  "title": "Легенда Two Aces",
  "level": 100,
  "color": "#075545",
  "description": "Открывается на уровне 100",
  "pieces": {
   "suit": "club_acesLegend",
   "pants": "charcoalBusinessPants",
   "shoes": "blackOxford",
   "hat": "none",
   "glasses": "none"
  }
 }
];
const finalePieces={
 emir:{pants:'Шёлк с золотым кантом',shoes:'Золотые бабуши',glasses:'Янтарные авиаторы'},
 miami:{pants:'Коралловый лён',shoes:'Лоферы Палм-Бич',glasses:'Закат Майами'},
 don:{pants:'Серебряная полоска',shoes:'Оксфорды Спектатор',hat:'Федора с розой'},
 acesLegend:{pants:'Изумрудные лампасы',shoes:'Бархатные пики',hat:'Цилиндр Two Aces'}
};
for(const o of clubLooks){
 for(const [kind,title] of Object.entries(finalePieces[o.id]||{})){
  const id='final_'+o.id+'_'+kind;
  o.pieces[kind]=id;
  summerPieces[id]=[kind,title,o.color,o.level];
  items.push({kind,id,title,color:o.color,target:o.level,metric:'level',key:kind+':'+id,outfit:o.id});
 }
 if(o.id==='western')o.pieces.hat='clubStetson';
 if(o.id==='emir'){
  o.pieces.hat='clubGhutra';
  items.find(i=>i.key==='hat:clubGhutra').outfit=o.id;
 }
 const id=o.pieces.suit;
 summerPieces[id]=['suit',o.title,o.color,o.level];
 items.push({kind:'suit',id,title:o.title,color:o.color,target:o.level,metric:'level',key:'suit:'+id,outfit:o.id});
 themedOutfits.push(o);
}
themedOutfits.sort((a,b)=>a.level-b.level);
const beltDesigns={yearChampion:{title:'Пояс · Чемпион года',color:'#153e30',metal:'#d6b363',level:0},leatherBlack:{title:'Чёрная кожа',color:'#242524',metal:'#b8c0c3',level:3},leatherBrown:{title:'Коньячная кожа',color:'#633c23',metal:'#c5a461',level:7},wovenOlive:{title:'Оливковая стропа',color:'#505d40',metal:'#9aa3a4',level:12}};
Object.assign(beltDesigns,{
 deepSea:{title:'Глубокий океан',level:82,color:'#0a3654',metal:'#71ddde'},
 cabernet:{title:'Каберне',level:86,color:'#701d34',metal:'#f4c283'},
 racingGreen:{title:'Изумрудный паддок',level:91,color:'#145042',metal:'#cde8df'},
 pearl:{title:'Жемчужная кожа',level:94,color:'#e9ddc9',metal:'#ac7931'},
 nightGold:{title:'Золото полуночи',level:98,color:'#14101e',metal:'#ffda66'}
});
items.push({kind:'belt',id:'none',title:'Без дополнительного пояса',color:'#66727c',target:0,metric:'level',key:'belt:none'});
for(const [id,b] of Object.entries(beltDesigns))items.push({kind:'belt',id,title:b.title,color:b.color,target:b.level,metric:'level',key:'belt:'+id,outfit:b.theme||undefined});
items.push({kind:'gloves',id:'none',title:'Без перчаток',color:'#66727c',target:0,metric:'level',key:'gloves:none'});
function outfitLoadout(look,id){const outfit=themedOutfits.find(o=>o.id===id);if(!outfit)throw Error('Неизвестный образ');if(clubLooks.includes(outfit))return {...look,helmet:'none',visor:'open',patch:'none',belt:'none',necklace:'none',gloves:'none',...outfit.pieces};return {...look,helmet:'none',visor:'open',hat:'none',glasses:'none',watch:'none',necklace:'none',ring:'none',bracelet:'none',gloves:'none',belt:'none',patch:'none',...outfit.pieces};}
function outfitSelected(look,id){const outfit=themedOutfits.find(o=>o.id===id);return !!outfit&&Object.entries(outfit.pieces).every(([k,v])=>look[k]===v)&&look.helmet==='none'&&(clubLooks.includes(outfit)||look.ring==='none')&&look.patch==='none';}
// Early personalisation arrives in small steps; prestige keeps its late milestones.
const earlyUnlockCurve=[[0,0],[5,2],[10,4],[15,7],[20,10],[25,14],[30,18],[35,23],[40,28],[45,34],[50,40]];
const earlyUnlockMilestones={'helmet:club':1,'wheels:silver':2,'light:red':3,'mirrors:club':4,'frontBumper:club':5,'rearBumper:club':6,'sideSkirts:club':7,'fenders:club':8,'seat:red':9,'suspension:raised':10,'windshield:deflector':11,'steering:sport':12,'tyres:semi':13,'brakes:gold':14,'pedals:aluminium':15};
for(const i of items){
 if(i.metric!=='level'||i.collection||i.outfit||i.target===0||['clubAudio','clubScarf'].includes(i.id))continue;
 const prestige=i.kind==='chassis'||i.kind==='watch'&&prestigeWatches[i.id]||brandedPieces[i.id]&&i.target>=40||/formula/i.test(i.id)||i.target>50;
 if(Object.hasOwn(earlyUnlockMilestones,i.key))i.target=Math.min(i.target,earlyUnlockMilestones[i.key]);
 else if(!prestige){const upper=earlyUnlockCurve.findIndex(([old])=>old>=i.target),[a,b]=earlyUnlockCurve[upper-1],[c,d]=earlyUnlockCurve[upper];i.target=Math.max(1,Math.round(b+(d-b)*(i.target-a)/(c-a)));}
}
for(const i of items)if(i.kind==='ring'&&i.id==='monthChampion'||i.kind==='belt'&&i.id==='yearChampion'){i.metric='honor';i.honor=i.kind==='ring'?'month:':'year:';i.target=1;}
// Gold wrist jewelry unlocks at its final level, after the early progression curve.
for(const i of items)if(i.kind==='bracelet'&&['braceletGoldCuff','braceletGoldChain'].includes(i.id))i.target=30;
// The car is the level-12 milestone. Early upgrades avoid the large game-set milestones.
const CAR_UNLOCK_LEVEL=12;
const carUpgradeLevels=[13,14,16,17,18,19,21,22,23,24,26,27,28,29,31,32,33,34,35,36,37,38,39,41,42,43,44,46,47,48,49];
for(const i of items){
 if(characterFields.includes(i.kind)||i.metric!=='level')continue;
 i.target=i.target===0?CAR_UNLOCK_LEVEL:i.target<50?
  carUpgradeLevels[Math.min(carUpgradeLevels.length-1,Math.round((i.target-1)* (carUpgradeLevels.length-1)/39))]:i.target;
}
function importedCarUpgradeKinds(transport){return transport==='bmw-e60'?['paint','wheels','glassTint','light']:['paint','glassTint','light'];}
function adminTransport(id){return id==='bmw-e60'||id==='mustang-gt500';}
function transportLevel(id,admin=false){return adminTransport(id)?(admin===true?0:Infinity):id==='kart'?CAR_UNLOCK_LEVEL:id==='scooter'?3:id==='hoverboard'?7:id==='bicycle'?1:Infinity;}
function availableTransport(id,level,admin=false){
 const selected=['kart','bmw-e60','mustang-gt500','bicycle','scooter','hoverboard'].includes(id)?id:'kart';
 return Number(level)>=transportLevel(selected,admin)?selected:Number(level)>=CAR_UNLOCK_LEVEL?'kart':'bicycle';
}
// Bring existing unlocks forward only. Keep competitive and honor grants separate.
const clubMilestones={
 'ring:clubSignet':6,'watch:bronzePilot':11,'necklace:poker21Pendant':20,
 'hat:furBoyar':25,'headlights:projector':31,'upholstery:alcantara':36,
 'wheels:turbofan':37,'paint:wine':39,'vinyl:glitch':41,'light:lime':42,
 'vinyl:lava':51,'helmet:formulaCrimson':53,'vinyl:ice':57,'helmet:emerald':59,
 'tyres:medium':61,'suit:balenciagaUrbanHoodie':63,'vinyl:sakura':66,
 'mirrors:aero':68,'tyres:hard':67,'pants:gucciGGpants':69,'vinyl:orbit':71,'helmet:formulaGold':73,
 'suit:pradaReNylonJacket':77,'wheels:forged':79,'fenders:chrome':81,
 'paint:obsidian':83,'rearBumper:aero':86,'trim:platinum':87,'suit:lvVarsity':89,
 'suspension:extreme':91,'helmet:legend':92,'paint:legend':93,
 'spoiler:double':97,'chips:legend':98,'wheels:legend':99
};
for(const item of items)if(item.metric==='level'&&clubMilestones[item.key])item.target=Math.min(item.target,clubMilestones[item.key]);
const handItems=[
 ['whisky','Виски со льдом',33,'#c27f37'],['havana','Сигара «Гавана»',58,'#99532b'],
 ['chipCase','Именной кейс для фишек',83,'#c19c60'],['spadeCane','Трость «Золотая пика»',94,'#e1ba61']
];
for(const [id,title,target,color] of handItems){
 summerPieces[id]=['carry',title,color,target];
 items.push({kind:'carry',id,title,target,color,metric:'level',key:'carry:'+id});
}
// Preserve the previous thresholds for the pre-release ownership snapshot.
const movedWardrobe=[];
for(const [key,target] of Object.entries({
 'watch:squareDress':19,'hat:duckBucket':22,'glasses:roundGold':29,'watch:greenDiver':31,
 'necklace:goldPendant':36,'shoes:retroRunner':41,'hat:gopnikFlatCap':44,'watch:smartBlack':47
})){
 const item=items.find(i=>i.key===key);
 movedWardrobe.push({...item});
 item.target=target;
}
const movedKeys=new Set(movedWardrobe.map(i=>i.key));
// Spread crowded upgrade tiers forward without revoking existing unlocks.
const earlierUpgrades={
 'cards:kings':41,'seat:ivory':42,'rearBumper:rally':44,'suspension:high':46,
 'trim:titaniumBlue':47,'wheels:splitSix':48,'headlights:rallyQuad':51,
 'trim:satinNickel':53,'sideSkirts:rally':54,'trim:rose':57,'wheels:splitStar':59,
 'paint:ice':61,'light:ultraviolet':62,'windshield:grandTour':63,
 'upholstery:redStitch':66,'chips:noir':67,'trim:mirrorViolet':68,'paint:royal':69,
 'suspension:rally':71,'spoiler:gt':73,'cards:classic':76,'windshield:highIridium':78
};
for(const i of items)if(earlierUpgrades[i.key])i.target=Math.min(i.target,earlierUpgrades[i.key]);
// Descriptive data and catalogue cards use the same final thresholds.
for(const [id,d]of Object.entries(ringDesigns))d[1]=items.find(i=>i.kind==='ring'&&i.id===id).target;
// Preserve the original thresholds for the server-side entitlement snapshot.
const studioAccessories=[
 ['ring','goldAces','onyxLine','Оникс · Серебряная линия','#393f4a'],
 ['bracelet','braceletGoldCuff','braceletCircuit','Титан · Кобальт','#779bd2'],
 ['bracelet','braceletGoldChain','braceletMarina','Морской узел · Кожа','#166a76'],
 ['ring','rubyLion','redJasper','Красная яшма','#9c4136'],
 ['ring','emeraldCrown','malachiteOval','Малахит · Овал','#1d8866'],
 ['ring','diamondKing','meteoriteBlue','Синий метеорит','#506789'],
 ['bracelet',null,'braceletLagoon','Лагуна · Медь и кожа','#177975',42],
 ['ring',null,'polaris','Полярис · Лазурит','#274eae',57]
];
const archivedJewelry=new Set();
for(const [kind,old,id,title,color,level] of studioAccessories){
 const previous=items.find(i=>i.kind===kind&&i.id===old);
 if(old){
  archivedJewelry.add(previous.key);
  previous.metric='legacy';
 }
 const target=level??previous.target;
 if(kind==='ring'){
  ringDesigns[id]=[title,target,color,'studio'];
  fashionRows.ring.push([id,title,color]);
 }else summerPieces[id]=[kind,title,color,target];
 items.push({kind,id,title,color,target,metric:'level',key:kind+':'+id});
}
// Earlier variants stay on the main rail until their near match is usable.
// Sets and saved outfits always refer to the original, individually wearable IDs.
const legacyJewelry=items.filter(i=>archivedJewelry.has(i.key));
const wardrobeAlternates=new Map([
 ['suit:acesGoldTank','suit:poker21BlackTank'],
 ['suit:charcoalHoodie','suit:balenciagaUrbanHoodie'],
 ['pants:oliveCargo','pants:stoneCargo'],
 ['pants:woolCharcoal','pants:charcoalBusinessPants'],
 ['pants:graphiteJoggers','pants:nikeClubJoggers']
].map(([key,replacement])=>[key,items.find(i=>i.key===replacement).target]));
function archivedWardrobeItem(i,level){
 if(archivedJewelry.has(i.key))return i.unlocked===true;
 if(i.metric!=='level'||i.target>level)return false;
 const replacementLevel=wardrobeAlternates.get(i.key);
 return replacementLevel!==undefined&&level>=replacementLevel;
}
for(const [kind,table]of [['glassTint',glassTints],['steering',steeringDesigns],['headlights',streetHeadlights]])for(const [id,d]of Object.entries(table))d.target=items.find(i=>i.kind===kind&&i.id===id).target;
for(const [id,piece]of Object.entries(summerPieces))piece[3]=items.find(i=>i.kind===piece[0]&&i.id===id).target;
for(const [kind,models]of Object.entries(rewardFashionModels))for(const [id,base]of Object.entries(models)){const row=fashionRows[kind].find(r=>r[0]===base),reward=items.find(i=>i.kind===kind&&i.id===id);if(reward&&row)reward.title=row[1]+' · '+reward.target+' ур.';}
// Render-only. The watch can only be worn through the monthly champion kit.
summerPieces.royalMonth=['watch','Royal · Турнир месяца','#d1a353',0];
const wardrobeSubcategories={suit:{all:'Всё',tanks:'Майки',tees:'Футболки',knits:'Кофты',shirts:'Рубашки',jackets:'Куртки',blazers:'Пиджаки',sport:'Спортивная форма'},pants:{all:'Всё',shorts:'Шорты',jeans:'Джинсы',trousers:'Брюки',sport:'Спортивные штаны'}};
function wardrobeSubcategory(kind,id){
 if(brandedPieces[id]?.[0]===kind)return brandedPieces[id][4];
 const base=rewardFashionModels[kind]?.[id]||seasonalItems.get(kind+':'+id)?.base||id;
 if(kind==='suit'){
  if(base.startsWith('club_')){
   if(['club_tourist','club_emir'].includes(base))return 'shirts';
   if(['club_regular','club_golfer'].includes(base))return 'knits';
   if(['club_western','club_agent'].includes(base))return 'jackets';
   return 'blazers';
  }
  if(['navyBusiness','charcoalBusiness'].includes(base))return 'blazers';if(base==='sovietShearling')return 'jackets';
  if(base.endsWith('Tank'))return 'tanks';if(base.endsWith('Tee'))return 'tees';
  if(['charcoalHoodie','cableKnit'].includes(base))return 'knits';
  if(base==='corduroyShirt')return 'shirts';
  if(['navyBlazer','velvetDinner'].includes(base))return 'blazers';
  if(['leatherBiker','denimTrucker','suedeCamel','utilitySage','varsityCream','sandPuffer','emeraldBomber'].includes(base))return 'jackets';return 'sport';
 }
 if(kind==='pants'){
  if(['navyBusinessPants','charcoalBusinessPants'].includes(base))return 'trousers';
  if(['sandShorts','oceanShorts','flamingoShorts'].includes(base))return 'shorts';
  if(['indigoJeans','washedJeans','blackDenim'].includes(base))return 'jeans';
  if(['classic','graphiteJoggers'].includes(base))return 'sport';return 'trousers';
 }
 return null;
}
const retiredWardrobeIds=new Set(['classic','bananaTank','flamingoTank','bananaBluffTee','flamingoShorts','velvetDinner','sandPuffer','corduroyBrown','brownLeather','grayPlaid','silverTech','greenCourt','burgundyBrogue','denimTrucker','suedeCamel','utilitySage','corduroyShirt','emeraldBomber']);
function temporarilyHiddenWardrobeItem(i){
 if(i.kind==='hair'&&i.id==='hairBlue')return true;
 const base=rewardFashionModels[i.kind]?.[i.id]||seasonalItems.get(i.kind+':'+i.id)?.base||i.id;
 return i.kind==='suit'&&base.endsWith('Tee');
}
function curatedWardrobeItem(i){
 if(archivedJewelry.has(i.key))return false;
 if(temporarilyHiddenWardrobeItem(i))return false;
 if(i.id.startsWith('outfit_bath_'))return false;
 if(!['suit','pants','shoes'].includes(i.kind))return true;
 if(brandedPieces[i.id])return true;
 return !i.id.startsWith('collection_')&&!rewardFashionModels[i.kind]?.[i.id]&&!retiredWardrobeIds.has(i.id);
}
function fashionIndex(kind,id){if(kind==='shoes'&&id==='classic')id='ivoryLow';if(kind==='belt')return beltDesigns[id]?100:-1;if(rewardFashionModels[kind]?.[id])return 100;return summerPieces[id]?.[0]===kind||seasonalItems.has(kind+':'+id)?100:fashionRows[kind]?.findIndex(row=>row[0]===id)??-1;}
const fittedTankIds=new Set(['acesGoldTank','acesIvoryTank','mankiChampionTank','poker21BlackTank','poker21RedTank','allInNightTank','riverClubTank','palmTank','flamingoTank','bananaTank']);
const refreshedTankPrints=new Set(['acesGoldTank','acesIvoryTank','poker21BlackTank','poker21RedTank']);
function beltArt(id){if(id==='yearChampion'){const art=wardrobeImage('summer-honors-belt-v1');return art?.naturalWidth?art:null;}const b=beltDesigns[id];if(!b||typeof document==='undefined')return null;const key='belt:'+id;if(wardrobeCrops.has(key))return wardrobeCrops.get(key);const c=document.createElement('canvas');c.width=600;c.height=90;const x=c.getContext('2d');const g=x.createLinearGradient(0,0,0,90);g.addColorStop(0,'#111');g.addColorStop(.2,b.color);g.addColorStop(.7,b.color);g.addColorStop(1,'#111');x.fillStyle=g;x.beginPath();x.roundRect(4,15,592,60,12);x.fill();x.strokeStyle='#e4d2ad70';x.lineWidth=1.4;x.setLineDash([3,3]);for(const y of [23,67]){x.beginPath();x.moveTo(16,y);x.lineTo(584,y);x.stroke();}x.setLineDash([]);x.strokeStyle=b.metal;x.lineWidth=9;x.beginPath();x.roundRect(267,8,66,74,9);x.stroke();x.lineWidth=5;x.beginPath();x.moveTo(300,12);x.lineTo(300,69);x.stroke();x.fillStyle='#10120f';for(let a=350;a<470;a+=24){x.beginPath();x.ellipse(a,45,3,4,0,0,Math.PI*2);x.fill();}if(b.theme==='space'||b.theme==='enduro'){x.fillStyle='#22282b';for(const a of [100,452]){x.fillRect(a,12,39,65);x.strokeStyle=b.metal;x.lineWidth=3;x.strokeRect(a+3,15,33,59);}}wardrobeCrops.set(key,c);return c;}
const wardrobeAssetPaths={suit:'./assets/player-hall/wardrobe/suit-v1.webp',pants:'./assets/player-hall/wardrobe/pants-v1.webp',shoes:'./assets/player-hall/wardrobe/shoes-v1.webp',accessories:'./assets/player-hall/wardrobe/accessories-v1.webp'};
// Alternate cuts reuse existing garment textures without changing reward IDs.
const eveningCuts={
 final_acesLegend_pants:'charcoalBusinessPants',final_don_pants:'navyBusinessPants',
 final_acesLegend_shoes:'blackOxford',final_don_shoes:'blackOxford',
 final_miami_shoes:'brownLoafers',final_emir_shoes:'brownLoafers'
};
// Dye only the cloth, preserving the original weave and specular highlights.
const tailoringPalette={
 club_acesLegend:'#11151a',club_don:'#212127',club_miami:'#ebddc8',club_emir:'#e9d8b8',
 club_tourist:'#e0d1b3',club_regular:'#243241',club_gangster:'#1a2636',club_golfer:'#b59e7c',
 club_skipper:'#142538',club_western:'#25354a',club_riviera:'#e4ded2',club_agent:'#16191c',
 outfit_fisherman_suit:'#686144',outfit_bath_suit:'#ded4bd',outfit_garden_suit:'#66523d',
 outfit_space_suit:'#c7ced2',outfit_enduro_suit:'#282b31',
 collection_tropical:'#e7dcc1',collection_flamingo:'#294957',collection_snow:'#29384c',
 collection_pajama:'#323352',collection_duck:'#253c50',collection_rain:'#323c43',
 collection_icecream:'#ece1d2',collection_banana:'#263444',collection_ski:'#20252f',
 collection_holiday:'#233c32',collection_space:'#323449',
 leatherBiker:'#202225',denimTrucker:'#303740',cableKnit:'#574838',suedeCamel:'#373c43',
 navyBlazer:'#76797d',velvetDinner:'#19171b',utilitySage:'#444338',varsityCream:'#334762',
 charcoalHoodie:'#2f3741',sandPuffer:'#54493f',corduroyShirt:'#393a33',emeraldBomber:'#ccc1ae',
 classic:'#454139',ruby:'#293544',midnight:'#253144',onyx:'#222326',ocean:'#363f48',
 violet:'#231f2b',ivory:'#b2a08a',legend:'#1d2428',
 palmTank:'#c6b499',flamingoTank:'#24415b',bananaTank:'#384131',acesGoldTank:'#332f29',
 acesIvoryTank:'#53604c',mankiChampionTank:'#d8c6a9',poker21BlackTank:'#575963',
 poker21RedTank:'#293344',allInNightTank:'#aab1b4',riverClubTank:'#eee4d0',
 acesTee:'#303239',allinTee:'#232933',bananaBluffTee:'#284654',riverTee:'#383444',
 stussyBasicTee:'#41454b',jordanBrooklyn:'#222635',ralphPoloTee:'#c7b69a',
 stoneOvershirt:'#3f4138',monclerMaya:'#24272e',gucciWebCardigan:'#564735',lvVarsity:'#2c3241',
 gucciRomaJacket:'#413c36',balenciagaUrbanHoodie:'#343438',pradaReNylonJacket:'#212630',
 navyBusiness:'#18283e',charcoalBusiness:'#363639',sovietShearling:'#433832'
};
const cutPairs=new Set([...outfitSets,...themedOutfits].map(o=>o.pieces.suit+'/'+o.pieces.pants));
function toneCloth(c,hex,strength){
 if(!hex)return;
 c.save();c.globalCompositeOperation='source-atop';c.fillStyle=hex;c.globalAlpha=strength;c.fillRect(0,0,c.canvas.width,c.canvas.height);c.restore();
}
const castPendants=new Set(['goldPendant','acesPendant','spadeDiamond','crownPendant']);
function wardrobeSourceFor(kind,id){if(kind==='necklace'&&castPendants.has(id))return 'summer-pendant-'+id;id=eveningCuts[id]||id;if(id==='clubQuiff')return 'summer-clubQuiff';if(kind==='shoes'&&id==='classic')id='ivoryLow';if(kind==='suit'&&fittedTankIds.has(id))return 'summer-'+id+'-fitted-v4';if(themedPieces.has(id)&&(kind==='gloves'||['outfit_bath_hat','outfit_garden_hat'].includes(id)))return 'summer-'+id+'-worn-v2';if(kind==='hat'&&id==='strawSun')return 'summer-strawSun-worn-v3';if(kind==='suit'&&refreshedTankPrints.has(id))return 'summer-'+id+'-print-v2';if(kind==='body')return 'summer-bodyBase'+({bodySlim:'Slim',bodyNormal:'Normal',bodyBelly:'Belly'}[id]||'Slim')+'-v4';if(kind==='hair'&&hairOverlayFits[id])return 'summer-'+id+'-hair-only-'+(newHairArt.has(id)?'v3':'v2');if(brandedPieces[id]?.[0]===kind)return 'brand-'+id;if(kind==='hair'&&id==='hairBald')return 'summer-shavedHead-v2';id=rewardFashionModels[kind]?.[id]||id;if(summerPieces[id]?.[0]===kind)return 'summer-'+id;const base=seasonalItems.get(kind+':'+id)?.base||id;if(['suit','pants','shoes','glasses','watch'].includes(kind)&&fashionRows[kind]?.some(row=>row[0]===base))return 'item-'+kind+'-'+base;return ['glasses','watch'].includes(kind)?'accessories':kind;}
// Compact body textures retain the full 1024 x 1536 coordinate system.
const compactHallArt=typeof window!=='undefined'&&window.innerWidth<=600&&(window.navigator?.maxTouchPoints>0||'ontouchstart' in window);
function summerWardrobePath(name){
 const forPortrait=typeof POKER_PORTRAIT_ONLY!=='undefined'&&POKER_PORTRAIT_ONLY;
 const compact=(forPortrait||compactHallArt)&&(name==='summer-hand-detail-v3'||/^summer-bodyBase(Slim|Normal|Belly)-v4$/.test(name));
 return './assets/player-hall/wardrobe/summer/'+(compact?'portrait/':'')+name.slice(7)+'.webp'+(compact?'?v=2':name==='summer-riverTee'?'?collar=82':'');
}
function wardrobeImage(kind,id){const name=wardrobeSourceFor(kind,id);if((!name.startsWith('summer-')&&!name.startsWith('item-')&&!name.startsWith('brand-')&&!['suit','pants','shoes','accessories'].includes(name))||typeof Image==='undefined')return null;const previous=wardrobeImages.get(name);if(!previous||(previous.complete&&!previous.naturalWidth)){if((compactHallArt||typeof POKER_PORTRAIT_ONLY!=='undefined'&&POKER_PORTRAIT_ONLY)&&typeof window.pokerProfileLayerImage==='function'&&(name==='summer-hand-detail-v3'||/^summer-bodyBase(Slim|Normal|Belly)-v4$/.test(name))){
 const shared=window.pokerProfileLayerImage(name.slice(7));wardrobeImages.set(name,shared);return shared;
}const image=new Image();wardrobeImages.set(name,image);image.src=(name.startsWith('brand-')?'./assets/player-hall/wardrobe/branded/'+name.slice(6)+'-v1.webp?fit=66':name.startsWith('summer-')?summerWardrobePath(name):name.startsWith('item-')?'./assets/player-hall/wardrobe/items/'+name.slice(5).replace('-','/').replace('suit/varsityCream','suit/varsityCream-club-v2')+'.webp'+(name==='item-pants-blackDenim'?'?hem=79':''):wardrobeAssetPaths[name])+(previous?(name.startsWith('brand-')||name==='item-pants-blackDenim'||name==='summer-riverTee'?'&':'?')+'retry='+Date.now():'');}return wardrobeImages.get(name);}
const faceSource='summer-monkeyFace-v7';
let insignia
// Tournament pieces have their own slots; they never consume ordinary win bands.
const seriesJewelry=new Map()
function loadSeriesJewelry(kit){
 const tasks=[]
 for(const key of ['seriesBand','seriesChain']){
  const id=kit?.[key]
  if(!Number.isInteger(id)||id<0||id>6)continue
  const name=key+'-'+id
  if(!seriesJewelry.has(name)){
   const image=new Image()
   image.src='./villa-collections/'+name+'.webp'
   seriesJewelry.set(name,image)
  }
  const image=seriesJewelry.get(name)
  tasks.push(image.decode().catch(()=>{if(seriesJewelry.get(name)===image)seriesJewelry.delete(name)}))
 }
 return Promise.all(tasks)
}
function wearSeriesJewelry(c,look,outfit){
 const k=look.villaKit
 if(!k)return
 const band=seriesJewelry.get('seriesBand-'+k.seriesBand)
 const chain=seriesJewelry.get('seriesChain-'+k.seriesChain)
 if(band?.naturalWidth){
  const fit=sleeveFit[outfit]
  const wrist=fit?{x:fit[0],y:fit[2],angle:fit[3],width:fit[4]*98}
   :outfit===7?{x:191,y:736,angle:.242,width:92}:metalAnchor(look,0)
  c.save()
  c.translate(wrist.x,wrist.y);c.rotate(wrist.angle)
  const w=outfit===4?110:wrist.width*(outfit<0?.98:1.07),h=w*.46
  c.translate(0,outfit===4?20:outfit<0?-w*.146:0)
  const {e:x,f:y}=c.getTransform()
  c.canvas.bandCenter={x,y}
  c.shadowColor='#160b04bb';c.shadowBlur=4;c.shadowOffsetY=3
  c.globalCompositeOperation="source-atop"
  c.drawImage(wristSurface(band),-w/2,-h*.58,w,h)
  c.restore()
 }
 if(chain?.naturalWidth){
  c.save()
  const top=[254,264,248,251,253,263,245,245,248][outfit]??(look.atelier?294:247)
  const w=outfit===6?158:look.body==="bodyBelly"?192:174,h=206
  c.translate(512,top)
  const {e:x,f:y}=c.getTransform()
  c.canvas.chainCenter={x,y:y+94*c.getTransform().d}
  c.shadowColor='#1b0c02cc';c.shadowBlur=5;c.shadowOffsetY=4
  // The back row of links passes behind the head.
  c.beginPath();c.moveTo(-w/2,0);c.quadraticCurveTo(0,79,w/2,0)
  c.lineTo(w/2,h);c.lineTo(-w/2,h);c.closePath();c.clip()
  c.drawImage(chain,-w/2,-44,w,h+44)
  c.restore()
 }
}
function prizeAccessories(look){
 const k=look?.villaKit
 if(!k||!(k.shades||k.crown||k.chain||k.watch===8))return Promise.resolve()
 if(!insignia){insignia=new Image();insignia.src='./villa-collections/insignia.webp'}
 return insignia.decode().catch(()=>{})
}
function wearPrizes(c,k,id){
 if(!insignia?.naturalWidth||!k)return
 c.save()
 c.shadowColor='#08050499';c.shadowBlur=4;c.shadowOffsetY=3
 const eyes=[124,121,121,119,124,121,123,128,121][id]??121
 if(k.chain===8&&k.seriesChain==null)c.drawImage(insignia,15,626,594,622,401,239,222,215)
 if(k.shades===8)c.drawImage(insignia,0,165,625,267,416,eyes-31,192,73)
 if(k.crown===8)c.drawImage(insignia,630,58,624,430,393,0,238,93)
 c.restore()
}
// Only the approved VII artwork belongs here. Keep equipment separate from ordinary bands.
const grandArt=Object.freeze({ring:null,bracelet:null})
const grandImages={}
async function loadGrandGear(look){
 for(const slot of ['ring','bracelet'])if(grandArt[slot]&&look?.honorGear?.[slot]&&!grandImages[slot]){
  const img=new Image()
  img.src=grandArt[slot]
  await img.decode()
  grandImages[slot]=img
 }
}
function drawGrandGear(c,look,fit){
 const gear=look.honorGear
 if(!gear)return
 c.save()
 if(gear.bracelet&&grandImages.bracelet){
  const w=fit.width*1.14
  c.save();c.translate(fit.x,fit.y-36);c.rotate(fit.angle)
  c.drawImage(grandImages.bracelet,-w/2,-w*.19,w,w*.38)
  c.restore()
 }
 if(gear.ring&&grandImages.ring){
  c.translate(fit.finger.x-22,fit.finger.y-4);c.rotate(fit.finger.angle)
  wearSignet(c,grandImages.ring,fit.finger.width*.77)
 }
 c.restore()
}
// Local coordinates follow the 354 × 530 palm plate, mirrored about the wrist.
// One shared texture sheet, from shoulder to hem. The original dye and
// embroidery stay in the shirt; only the sleeve receives the new relief.
let sleeveSheet,sleevePixels;
const sleeveCache=new Map();
function prepareSleeves(){
 return Promise.all([loadTailoring(),prepareSleeveSheet()]);
}
function prepareSleeveSheet(){
 if(sleevePixels)return Promise.resolve();
 if(!sleeveSheet){
  sleeveSheet=new Image();
  sleeveSheet.src=window.atelierFiles?.sleeves||'./assets/player-hall/atelier/sleeves.webp';
 }
 return sleeveSheet.decode().catch(()=>{sleeveSheet=null});
}
function sleeveKind(id){
 if([4,6,24,25,37,40,47,52,56,78,86].includes(id))return 0;
 if([38,43,74].includes(id))return 2;
 if([11,14,16,23,29,32,35,39,45,55,72,76,79,84].includes(id)||shortSleeve(id))return 3;
 if([28,36,46,75].includes(id))return 4;
 if([8,9,19,22,30,31,33,34,44,48,49,50,51,53,54,77,80,85].includes(id))return 5;
 return 1;
}
function shortSleeve(id){return [10,12,15,21,26,67,68,69,70,71,73,83].includes(id)}
// The drape atlas stores horizontal and vertical offsets in sixteenths of
// an art pixel and signed light intensity. Each body has two cloth weights.
let tailoringData,tailoringReady;
function loadTailoring(){
 if(!tailoringReady){
  const read=async name=>{
   const img=new Image();img.src=window.atelierFiles?.[name]||'./assets/player-hall/atelier/'+name+'.webp';
   await img.decode();
   const cv=document.createElement('canvas');cv.width=img.width;cv.height=img.height;
   const g=cv.getContext('2d');g.drawImage(img,0,0);
   return g.getImageData(0,0,cv.width,cv.height).data;
  };
  tailoringReady=Promise.all([read('drape'),read('weave')]).then(([fit,grain])=>{
   const weave=new Uint8Array(grain.length/4);
   for(let i=0;i<weave.length;i++)weave[i]=grain[i*4];
   tailoringData={fit,weave};
  }).catch(()=>{tailoringReady=null});
 }
 return tailoringReady;
}
// Shared, deterministic pixel kernel. The worker receives a private copy
// of the material maps once; browser canvas operations stay on the UI thread.
function tailorPixels(im,id,b,legacy,waist,kind,short,sleevePixels,tailoringData){
 const {width:w,height:h,data:d}=im,s=legacy?1:3,tank=id>=57&&id<=66;
function fitFront(im,id,b,legacy,waist){
 if(!tailoringData)return;
 const {fit,weave}=tailoringData,{width:w,height:h,data:d}=im;
 const soft=tank||short||kind===3;
 const fabric=tank||short?5:kind===5?4:kind;
 const swatch=(fabric%3)*320+Math.floor(fabric/3)*480*960;
 const amount=[.123,.059,.127,.121,.078,.073][fabric];
 const scale=legacy?2.83:3,center=w>>1,offset=legacy?1:0;
 const stride=w*4,span=Math.round(106*scale);
 const source=d.slice(),row0=soft?345:0,dx=scale/16;
 const width=[42,54,72][b];
 const bottom=legacy?h/scale-2:Math.min(203,waist-65);
 const tailored=[0,1,2,5,7,13,18,24,27,41,42,81,82].includes(id);
 for(let y= Math.ceil(22*scale);y<h-4;y++){
  const v=y/scale+offset;
  if(v>=bottom)break;
  const start=(Math.floor(1.5*(v-17))+row0)*972+b*324+162;
  const limit=width+(v<77?(77-v)*.39:0)+(b===2?Math.max(0,14-Math.abs(v-154)*.28):0);
  for(let x=-span;x<=span;x++){
   const u=x/scale,abs=Math.abs(u),p=y*stride+4*(center+x);
   if(d[p+3]<80||abs>limit+10)continue;
   if(v<45&&abs<23)continue;
   // Leave the bare neck and exposed upper arms out of the cloth mask.
   const skin=d[p]>d[p+1]+12&&d[p+1]>d[p+2]+4&&d[p]<209;
   if(skin&&((abs<25&&v<72)||(tank&&abs>limit*.64)))continue;
   const inset=tank?Math.max(0,Math.min(1,(limit*(.69+.33*Math.min(1,Math.max(0,(v-67)/49)))-abs)/9)):1;
   if(!inset)continue;
   const q=(start+Math.floor(1.5*u))*4;
   const fade=inset*Math.min(1,Math.max(0,(limit+10-abs)/13),Math.max(0,(v-23)/12),Math.max(0,(bottom-v)/19));
   // Pin the neckline and let tension increase below the collar.
   const pull=fade*Math.min(1,Math.max(0,(v-67)/18,(abs-25)/15));
   const a=(fit[q]-128)*dx*pull,z=(fit[q+1]-128)*dx*pull;
   const ix=Math.floor(a),iy=Math.floor(z),fx=a-ix,fy=z-iy;
   const j=p+ix*4+iy*stride;
   // All four bilinear taps must belong to fabric, including at the hem.
   if(j<2*stride||j+2*stride+3>=source.length||
      Math.min(source[j+3],source[j+7],source[j+stride+3],source[j+stride+7])<110)continue;
   const tx=(Math.floor(x+a)+640+id*7)%638,ty=Math.floor(y+z+id*13)%958;
   const grain=weave[swatch+(tx<320?tx:638-tx)+(ty<480?ty:958-ty)*960]-128;
   // Preserve the photographed knit and print. The drape map supplies shape only.
   const brightness=(d[p]+2*d[p+1]+d[p+2])/1020;
   const clean=legacy?1:Math.max(0,Math.min(1,(v-46)/16));
   const illum=(fit[q+2]-128)*fade*((1-clean)/(tank?330:255)+clean*(1-brightness)*.00057);
   const detail=amount*grain*fade*(1-.905*clean);
   const lapel=tailored&&v<135&&abs<44;
   const seam=(lapel||v<68) ? .64-.26*clean : .23;
   for(let k=0;k<3;k++){
    const o=j+k,n=source[o],m=source[o+stride];
    const value=(n+(source[o+4]-n)*fx)*(1-fy)+(m+(source[o+stride+4]-m)*fx)*fy;
    // Keep fine lines and lapel edges crisp without sharpening the cutout.
    const edge=value-(source[o-8]+source[o+8]+source[o-2*stride]+source[o+2*stride])*.25;
    const lit=value+(value+32)*illum+fade*Math.max(-13,Math.min(13,edge*seam))+detail*(.45+Math.min(.8,value/118));
    d[p+k]=Math.max(value*.78,lit);
   }
  }
 }
}
 // Agent jacket: exclude the studio background between sleeves and torso.
 // Each row gives y and the inner/outer boundaries for both openings.
 if(!legacy&&id===4&&b<2){
  const edges=b===0?
   [[101,124,124,205,205],[120,121,128,202,209],[140,118,130,201,212],[165,115,128,204,215],[190,113,127,207,218],[202,113,126,207,218]]:
   [[107,112,112,221,221],[120,108,116,218,226],[140,103,119,216,231],[165,99,116,220,236],[190,96,114,224,239],[202,96,113,224,239]];
  for(let n=1;n<edges.length;n++){
   const a=edges[n-1],z=edges[n];
   for(let y=a[0]*s;y<z[0]*s;y++){
    const t=(y/s-a[0])/(z[0]-a[0]);
    for(const k of [1,3]){
     const left=(a[k]+t*(z[k]-a[k]))*s,right=(a[k+1]+t*(z[k+1]-a[k+1]))*s;
     for(let x=Math.floor(left);x<right;x++)d[4*(y*w+x)+3]*=Math.max(0,1-Math.min(x+1-left,right-x));
    }
   }
  }
 }
 // Restore keyed-out fabric from the opposite shoulder before processing
 // the weave. Only sample inside the garment; preserve logos and pockets.
 if(!legacy&&[12,43,52,56].includes(id)){
  const axis=[167,170,170][b];
  for(let y=28*s;y<90*s;y++){
   const limit=[57,68,82][b]*Math.min(1,.54+(y/s-28)/39);
   for(let dx=20*s;dx<limit*s;dx++){
    const l=4*(y*w+axis*s-dx),r=4*(y*w+axis*s+dx);
    const dst=d[l+3]<d[r+3]?l:r,src=dst===l?r:l;
    if(d[dst+3]<225&&d[src+3]>245){
     for(let k=0;k<4;k++)d[dst+k]=d[src+k];
    }
   }
  }
 }
 if(!legacy&&([12,43,52,56,86].includes(id)||tank)){
  const bottom=id===86?194:95;
  for(let y=27*s;y<bottom*s;y++)for(const side of [0,1]){
   let last=-1;
   for(let x=30*s;x<160*s;x++){
    const p=(y*w+(side?w-1-x:x))*4;
    if(d[p+3]<205)continue;
    if(last>=0&&x-last<(y<91*s?44:9)*s){
     const prev=p-(side?-4:4)*(x-last);
     for(let q=last+1;q<x;q++){
      const i=prev+(side?-4:4)*(q-last),t=(q-last)/(x-last);
      for(let k=0;k<3;k++)d[i+k]=d[prev+k]*(1-t)+d[p+k]*t;
      d[i+3]=255;
     }
    }
    last=x;
   }
  }
 }
 // The keyed studio wall is a low-contrast, warm grey. Follow only long
 // connected strips in the elbow openings, never isolated fabric highlights.
 if(!legacy&&![3,4,43,86].includes(id)&&(b<2||tank||id===12||id===37)){
  const lo=[109,89,69][b]*s,hi=[137,126,104][b]*s;
  for(const side of [0,1]){
   const at=(x,y)=>(y*w+(side?w-1-x:x))*4;
   const wall=p=>{
    const r=d[p],g=d[p+1],u=d[p+2];
    return r>=77&&r<=139&&r-g>=5&&r-g<=21&&g-u>=0&&g-u<=16;
   };
   const rows=[];
   let span=0;
   for(let y=(tank?87:id===12?153:100)*s;y<199*s;y++){
    let first=-1,end=-1,best=0;
    for(let x=lo;x<hi;){
     if(!wall(at(x,y))){x++;continue}
     const start=x;let smooth=0;
     while(x<hi&&wall(at(x,y))){
      const p=at(x++,y);
      if(Math.abs(d[p]-d[p+4])<4&&Math.abs(d[p]-d[p+w*4])<4)smooth++;
     }
     if(smooth>best){first=start;end=x;best=smooth}
    }
    if(best>=2*s){rows.push([y,first,end]);span+=best}
   }
   if(rows.length<10*s||span<72*s*s)continue;
   for(let n=0;n<rows.length;n++){
    const [y,left,right]=rows[n],prev=rows[n-1];
    if(n&&y-prev[0]>8*s&&(!rows[n+1]||rows[n+1][0]-y>3*s))continue;
    const count=prev&&y-prev[0]<=6*s?y-prev[0]:1;
    for(let j=0;j<count;j++){
     const l=Math.round(left+(count>1?j*(prev[1]-left)/count:0));
     const r=Math.round(right+(count>1?j*(prev[2]-right)/count:0));
     for(let x=l;x<r;x++)d[at(x,y-j)+3]=0;
    }
   }
  }
 }
 // Unmatte remnants of the warm studio backdrop between the elbow and waist.
 if(!legacy&&!tank&&![3,5,7,9,11,16,28,39,44,46,55].includes(id)){
  for(let y=107*s;y<202*s;y++)for(let side=0;side<2;side++){
   for(let x=[110,91,73][b]*s;x<[133,122,108][b]*s;x++){
    const p=4*(y*w+(side?w-1-x:x)),r=d[p],g=d[p+1],blue=d[p+2];
    if(r>=92&&r<=130&&r-g>=7&&r-g<=19&&g-blue>=0&&g-blue<=10){
     const dist=Math.abs(r-g-12)+Math.abs(g-blue-5)+Math.abs(r-111)*.24;
     d[p+3]*=Math.min(1,Math.max(0,(dist-5)*.2));
    }
   }
  }
 }
 // Some neutral knits were keyed out as background. Bridge only enclosed
 // runs within a single sleeve or torso, never across the arm/torso gap.
 if(!legacy&&[23,32,38,39,43,72,74,79,84].includes(id)){
  const limit=[55,66,87][b];
  for(let y=27*s;y<196*s;y++){
   const split=y<94*s?0:limit;
   let left=-1;
   for(let x=28*s;x<314*s;x++){
    if(split&&Math.abs(x-171*s)===split*s)left=-1;
    const p=(y*w+x)*4;
    if(d[p+3]<45)continue;
    if(left>=0&&x-left>1&&x-left<=s*(Math.abs(x-171*s)<limit*s?45:22)){
     const start=(y*w+left)*4;
     for(let q=start+4;q<p;q+=4){
      const t=(q-start)/(p-start);
      for(let k=0;k<3;k++)d[q+k]=d[start+k]*(1-t)+d[p+k]*t;
      d[q+3]=255;
     }
    }
    left=x;
   }
  }
  for(let y=30*s;y<191*s;y++)for(let x=28*s;x<314*s;x++){
   const p=(y*w+x)*4;
   if(d[p+3]>35){d[p+3]=Math.min(255,d[p+3]*4);continue}
   const stride=w*4;
   let start=p-stride,end=p+stride;
   while(p-start<=stride*s*15&&d[start+3]<80)start-=stride;
   while(end-p<=stride*s*15&&d[end+3]<80)end+=stride;
   if(end-start>stride*s*15)continue;
   const t=(p-start)/(end-start);
   for(let k=0;k<3;k++)d[p+k]=d[start+k]*(1-t)+d[end+k]*t;
   d[p+3]=255;
  }
 }
 const start=legacy?61:38*s,end=legacy?(short?246:503):(short?111:195)*s;
 const special=[8,9,10,12,15,18,19,20,21,22,23,26,29,35,50,68,69,85].includes(id);
 const width=(legacy?2.85:s)*[24,32,39][b]*(short?1.13:1);
 const tex=sleevePixels,mean=[38,18,110,56,41,151][kind];
 if(!tank)for(let side=0;side<2;side++){
  const sign=side?-1:1,edge=new Int16Array(h);
  for(let y=start;y<end;y++){
   let x=0,p=(y*w+(side?w-1:0))*4;
   while(x<w*.44&&d[p+3]<45){x++;p+=sign*4}
   edge[y]=x;
  }
  for(let y=start;y<end;y++){
   const t=(y-start)/(end-start),fade=Math.min(1,t*6,(1-t)*(short?6:15));
   let left=0;
   for(let j=-3*s;j<=3*s;j++)left+=edge[Math.max(start,Math.min(end-1,y+j))];
   left=Math.round(left/(6*s+1));
   if(left>w*.39)continue;
   const span=width*(.83+.24*Math.sin(Math.PI*t)+.06*t);
   const v=Math.floor(958*Math.min(.998,(short?.4:1)*(t+(side?.012:-.012)*Math.sin(t*7))));
   const row=4*(960*v+160*kind);
   for(let x=0;x<span;x++){
    const u=x/span,p=(y*w+(side?w-1-left-x:left+x))*4;
    const denim=id===38&&!legacy&&u>.015&&u<.95&&t>.025;
    if(d[p+3]<20&&!denim)continue;
    const a=fade*Math.min(1,(1-u)*5,(u+.02)*19);
    const q=row+4*Math.floor(u*158);
    const lum=(tex[q]+tex[q+1]*2+tex[q+2]+tex[q+4]+tex[q+5]*2+tex[q+6])/8;
    const relief=Math.max(-.82,Math.min(1.65,(lum-mean)/(mean+16)));
    const value=(d[p]+2*d[p+1]+d[p+2])/1020;
    const mix=a*(short?.045:special?.085:legacy?.10:.135)*(1-value*.95);
    const clean=legacy?1:Math.max(0,Math.min(1,(y/s-46)/16));
    const direct=!legacy&&[0,31,37,38,75].includes(id);
    const alpha=d[p+3]/255;
    for(let k=0;k<3;k++){
     const base=d[p+k],sample=(tex[q+k]*2+tex[q+4+k]+tex[q+3840+k])*.25;
     const ink=base+(base+8)*Math.max(-.35,Math.min(.4,relief));
     const original=base+((direct?sample:base+(base+23)*relief)-base)*a*(short?.24:special?.36:.66);
     d[p+k]=denim?base+(sample-base)*Math.max(mix,.88*a):original*(1-clean)+(base+(ink-base)*mix)*clean;
    }
    if(id===38&&!legacy&&u>.015&&u<.95&&t>.025)d[p+3]=Math.max(d[p+3],255*Math.min(1,a*2.7));
   }
  }
 }
 fitFront(im,id,b,legacy,waist);
 // Restore local contrast after scaling the cloth, without sharpening transparent edges.
 if(!legacy){
  const stride=w*4*s,offset=s*4;
  const src=d.slice();
  for(let p=stride+offset;p<d.length-stride-offset;p+=4){
   if(src[p+3]<250||src[p+3-offset]<250||src[p+3+offset]<250||src[p+3-stride]<250||src[p+3+stride]<250)continue;
   const q=p+1;
   const detail=src[q]-(src[q-offset]+src[q+offset]+src[q-stride]+src[q+stride])*.25;
   // Taper negative halos on dark cloth instead of clipping the shadows to black.
   const gain=Math.max(-Math.min(17,src[q]*.21),Math.min(17,detail*.68));
   d[p]+=gain;d[q]+=gain;d[p+2]+=gain;
  }
 }
 // The cropped biker jacket extends past the wrist on the outer edge.
 if(!legacy&&id===37){
  for(const side of [0,1]){
   const axis=(side?[232,249,276]:[105,90,68])[b],radius=[11.3,13.2,15.7][b];
   for(let y=147*s;y<Math.min(h,204*s);y++){
    const t=Math.min(1,(y/s-147)/45),blend=t*t*(3-2*t);
    const edge=radius+(1-blend)*11;
    for(let i=0;i<34*s;i++){
     const x=axis*s+(side?i:-i);
     d[(y*w+x)*4+3]*=Math.max(0,Math.min(1,(edge*s-i)/3));
    }
   }
  }
 }

 return im;
}
function atelierThread(){
 let sheet,materials;
 self.onmessage=({data})=>{
  if(data.sheet){sheet=data.sheet;materials=data.materials;return}
  const im=self.kernel(...data.args,sheet,materials);
  self.postMessage(im,[im.data.buffer]);
 };
}
let tailorWorker,tailorTimer,tailorBusy=false,workerDisabled=false;
function stopTailor(){
 clearTimeout(tailorTimer);tailorWorker?.terminate();tailorWorker=null;
}
function runTailor(args){
 const fallback=()=>tailorPixels(...args,sleevePixels,tailoringData);
 if(tailorBusy||workerDisabled||!tailoringData||typeof Worker==='undefined'||navigator.deviceMemory<=2)return fallback();
 return new Promise(resolve=>{
  function fail(){
   stopTailor();workerDisabled=true;tailorBusy=false;resolve(fallback());
  }
  try{
   if(!tailorWorker){
    const src='self.kernel=('+tailorPixels.toString()+');('+atelierThread.toString()+')();';
    const url=URL.createObjectURL(new Blob([src],{type:'text/javascript'}));
    try{tailorWorker=new Worker(url)}finally{URL.revokeObjectURL(url)}
    tailorWorker.postMessage({sheet:sleevePixels,materials:tailoringData});
   }
   clearTimeout(tailorTimer);tailorBusy=true;
   tailorWorker.onerror=tailorWorker.onmessageerror=fail;
   tailorWorker.onmessage=e=>{
    clearTimeout(tailorTimer);tailorBusy=false;
    tailorWorker.onmessage=tailorWorker.onerror=tailorWorker.onmessageerror=null;
    tailorTimer=setTimeout(stopTailor,4000);
    resolve(e.data);
   };
   tailorTimer=setTimeout(fail,1500);
   tailorWorker.postMessage({args});
  }catch{fail()}
 });
}
function dressSleeves(layer,id,b,legacy=false,waist=268,background=false){
 if(!sleeveSheet?.naturalWidth)return layer;

 if(!sleevePixels){
  const cv=document.createElement('canvas');cv.width=cv.height=960;
  const g=cv.getContext('2d');g.drawImage(sleeveSheet,0,0);
  sleevePixels=g.getImageData(0,0,960,960).data;
 }
 if(!legacy&&sleeveCache.has(layer))return sleeveCache.get(layer);
 let cv=layer;
 const s=legacy?1:3;
 if(!legacy){
  if(!background&&sleeveCache.size>=2){
   const key=sleeveCache.keys().next().value;
   cv=sleeveCache.get(key);sleeveCache.delete(key);
  }else cv=document.createElement('canvas');
  if(cv.width!==342*s)cv.width=342*s;
  if(cv.height!==layer.height*s)cv.height=layer.height*s;
 }
 const c=cv.getContext('2d',{willReadFrequently:true});
 if(!legacy){c.clearRect(0,0,cv.width,cv.height);c.imageSmoothingQuality='high';c.drawImage(layer,0,0,cv.width,cv.height)}
 const w=cv.width,h=Math.min(cv.height,206*s),im=c.getImageData(0,0,w,h),d=im.data;
 const args=[im,id,b,legacy,waist,sleeveKind(id),shortSleeve(id)];
 if(background)return Promise.resolve(runTailor(args)).then(result=>{
  c.putImageData(result,0,0);finishAtelierHem(cv,id,b);
  while(sleeveCache.size>=2)sleeveCache.delete(sleeveCache.keys().next().value);
  sleeveCache.set(layer,cv);
 });
 tailorPixels(...args,sleevePixels,tailoringData);
 c.putImageData(im,0,0);
 if(!legacy){

  finishAtelierHem(cv,id,b);
  sleeveCache.set(layer,cv);
 }
 return cv;
}
function palmFit(b,side,arm,top){
 const sx=[20,23,27][b]/145,sy=[59,63,67][b]/430,dir=side?1:-1;
 const x=Math.max([103,83,60][b],Math.min([111,95,72][b],side?342-arm[0]:arm[0]));
 // The gardener's bare forearms end off-centre relative to the old cuffs.
 const exposed=(top>=57&&top<=71)||[15,73,83].includes(top);
 const center=exposed?arm[0]+(side?1:-1)*[2,3,4][b]:top===14?[[102,232],[84,254],[60,281]][b][side]:top===4&&b===0&&side?228:top===10?[[104,230],[78,252],[61,279]][b][side]:side?342-x:x;
 return {center,sx,sy,dir,wrist:273,ringX:center+dir*21*sx,ringY:273+190*sy};
}
function bareWrist(id){
 return (id>=57&&id<=71)||[10,12,15,21,26,73,83].includes(id);
}
// Original relaxed hand, with its wrist at (550,575) in the source plate.
function relaxedHand(c,img,f){
 c.save();c.translate(f.center,f.wrist);c.scale(f.dir*f.sx*.302,f.sy*.39);
 c.drawImage(img,-550,-575,1007,1562);
 c.restore();
}
// Blend into bare forearms before their source plate ends, including in hand close-ups.
const palmBlends=new WeakMap();
function blendedPalm(img){
 if(palmBlends.has(img))return palmBlends.get(img);
 const cv=document.createElement('canvas');cv.width=1007;cv.height=1562;
 const c=cv.getContext('2d');c.drawImage(img,0,0,1007,1562);
 const fade=c.createLinearGradient(0,128,0,305);
 fade.addColorStop(0,'transparent');fade.addColorStop(1,'black');
 c.globalCompositeOperation='destination-in';c.fillStyle=fade;c.fillRect(0,0,1007,1562);
 // Keep the feathered top inside the narrowest forearm. The original
 // palm includes a wide diagonal strip of forearm above the wrist.
 c.globalCompositeOperation='destination-out';c.fillStyle='black';
 c.beginPath();c.rect(0,0,1007,1562);
 c.moveTo(500,100);c.lineTo(600,100);c.lineTo(702,317);
 c.lineTo(820,556);c.lineTo(1007,650);c.lineTo(1007,1562);
 c.lineTo(0,1562);c.lineTo(0,650);c.lineTo(292,556);
 c.lineTo(390,317);c.closePath();c.fill('evenodd');
 palmBlends.set(img,cv);return cv;
}
function drawPalm(c,img,f,id){
 const bare=bareWrist(id),x=f.center;
 c.save();c.beginPath();
 // The hand starts just inside the original sleeve, following its curved opening.
 const y=id===84||id===43?255:bare||id===5?261:264;
 if(bare){c.moveTo(x-22,244);c.lineTo(x+22,244)}else if(id===14){
  c.moveTo(x-22,257);c.quadraticCurveTo(x,267,x+22,257);
 }else{c.moveTo(x-22,y+3);c.quadraticCurveTo(x,y-4,x+22,y+3)}
 c.lineTo(x+22,338);c.lineTo(x-22,338);c.closePath();c.clip();
 relaxedHand(c,bare?blendedPalm(img):img,f);
 if(!bare){
  c.globalCompositeOperation='source-atop';
  const edge=id===14?261:y;
  const shadow=c.createLinearGradient(0,edge-1,0,edge+4);
  shadow.addColorStop(0,'#1c0c05a0');shadow.addColorStop(1,'#1c0c0500');
  c.fillStyle=shadow;c.fillRect(x-22,edge-1,44,5);
 }
 c.restore();
}
// Map flat artwork to the visible half of the wrist. The dial stays circular.
const wrappedMetal=new WeakMap();
// Coordinates in the original watch plates, before wrapping the bracelet.
function finishDial(c,id){
 const smart=id==='smartBlack',bath=id==='outfit_bath_watch';
 if(!smart&&!bath&&id!=='bronzePilot')return;
 c.save();
 if(smart){
  c.translate(394,152);c.rotate(.115);
  c.textAlign='center';c.textBaseline='middle';
  c.font='bold 77px Arial';c.fillStyle='#f6fbff';c.fillText('10:08',0,-8);
  c.fillStyle='#6be4bd';c.font='bold 26px Arial';c.fillText('POKER 21',0,55);
 }else{
  if(bath){c.translate(115,193);c.scale(.76,.83)}
  else{c.translate(403,165);c.transform(1.02,.17,.08,1.1,0,0)}
  const g=c.createRadialGradient(-39,-58,6,0,0,122);
  g.addColorStop(0,bath?'#fff5dc':'#39342f');g.addColorStop(1,bath?'#ddc9a6':'#171615');
  c.fillStyle=g;c.beginPath();c.arc(0,0,121,0,Math.PI*2);c.fill();
  c.fillStyle=bath?'#342016':'#ffe1b5';c.textAlign='center';c.textBaseline='middle';c.font='bold 24px Arial';
  for(let i=0;i<=(bath?25:59);i++){
   const a=bath?(i/25-.5)*Math.PI*1.25:i*Math.PI/30;
   c.save();c.rotate(a);c.fillRect(-1.5,-117,3,i%5?5:12);c.restore();
   if(!(i%5))c.fillText(bath?i*4:i/5||12,86*Math.sin(a),-86*Math.cos(a));
  }
  if(bath)c.fillText('°C',0,66);
  c.lineCap='round';
  for(const [a,len,width] of bath?[[.8,94,5]]:[[-.96,56,8],[1.05,78,6],[3.62,104,2]]){
   c.strokeStyle=bath?'#bb3020':c.fillStyle;c.lineWidth=width;
   c.beginPath();c.moveTo(0,0);c.lineTo(len*Math.sin(a),-len*Math.cos(a));c.stroke();
  }
  c.beginPath();c.arc(0,0,7,0,Math.PI*2);c.fill();
 }
 c.restore();
}
function wristSurface(art,watch=false,row=-1,offsetDial=false,id){

 let cache=wrappedMetal.get(art);
 if(!cache){cache=new Map();wrappedMetal.set(art,cache)}
 const key=watch+':'+row+':'+offsetDial+':'+id;
 if(cache.has(key))return cache.get(key);
 const cv=document.createElement('canvas'),w=cv.width=watch?art.width:Math.min(768,art.width),h=cv.height=watch?art.height:Math.min(360,row<0?art.height:300);
 const c=cv.getContext('2d'),y=row<0?0:row,ah=row<0?art.height:300,aw=row<0?art.width:1254;
 for(let x=0;x<w;x++){
  // Keep the dial or central ornament on one sampling grid. Only wrap the outer links.
  if(x===Math.ceil(w*.23)){
   const span=w-2*x;
   c.drawImage(art,(x/w+(offsetDial?.085:0))*aw,y,span*aw/w,ah,x,h*(watch?.045:.10),span,h*(watch?.94:.81));
   x+=span-1;continue;
  }
  const u=(x+.5)/w*2-1,t=u*u,edge=Math.max(0,(Math.abs(u)-.54)/.46)**2;
  // The fitted dial is at 63% of the plate. Shift the case intact,
  // absorbing the offset in the links on either side.
  const shift=offsetDial ? .085*Math.min(1,(1-Math.abs(u))/.4):0;
  const sx=((1+u*(1-.12*(1-t)*edge))*.5+shift)*aw;
  c.drawImage(art,Math.max(0,sx-aw/w*.55),y,aw/w*1.12,ah,x,h*(watch?.045:.10)*(1-edge),1.1,h*(watch?.94:.81)*(1-.13*edge));
 }
 c.globalCompositeOperation='source-atop';
 const light=c.createLinearGradient(0,0,w,0);
 ['#160c08e3','#36190c42','#fffce547','#fff7db00','#29140b22','#d5ecff2b','#200d0996','#130906ea'].forEach((v,i)=>light.addColorStop([0,.12,.26,.4,.6,.77,.91,1][i],v));
 c.fillStyle=light;c.fillRect(0,0,w,h);
 {
  if(watch){c.save();c.translate(offsetDial?-.085*w:0,.045*h);c.scale(1,.94);finishDial(c,id);c.restore()}
  const pixels=c.getImageData(0,0,w,h),d=pixels.data,src=d.slice(),stride=w*4;
  for(let y=2;y<h-2;y++)for(let x=Math.floor(w*.14);x<w*.86;x++){
   const i=y*stride+x*4;
   if(d[i+3]<255)continue;
   const v=src[i+1],k=i+1;
   const contrast=v-(src[k-8]+src[k+8]+src[k-2*stride]+src[k+2*stride])*.25;
   const lift=Math.max(-14,Math.min(14,contrast*.52))*Math.min(1,(.36-Math.abs(x/w-.5))*15);
   for(let j=i;j<i+3;j++)d[j]+=lift;
  }
  c.putImageData(pixels,0,0);
 }
 cache.set(key,cv);return cv;
}
// The glove cuff sits above the skin crease. Keep the hand and finger
// anchors intact for rings, carried props and the pose controller.
function cuffFit(f,look,top){
 if(!look.gloves||look.gloves==='none')return f;
 const width=({outfit_bath_gloves:1.32,outfit_space_gloves:1.39,outfit_garden_gloves:1.33,outfit_enduro_gloves:1.3,outfit_fisherman_gloves:1.25})[look.gloves]||1;
 const wrist=266-([10,43,84].includes(top)?2:0);
 return {...f,wrist,sx:f.sx*width,sy:f.sy*width};
}
function metalAnchor(look,side,ring=false){
 const frame=look.atelier&&!hasVillaOutfit(look)&&atelierFrames.get(atelierKey(look));
 let f=frame?.canvas?palmFit(frame.bodyIndex,side,frame.arms[side],frame.top):standingPalm(look.body,side);
 if(frame?.canvas&&!ring)f=cuffFit(f,look,frame.top);
 const x=frame?.canvas?1024/342:1,y=frame?.canvas?1536/522:1;
 return {x:x*(f.center+(ring?f.dir*19*f.sx:0)),y:y*(f.wrist+(ring?187:12)*f.sy),
  width:x*f.sx*(ring?43:151),angle:f.dir*(ring?.17:.115)};
}
function wearMetal(c,look,side,f){
 c.save();c.translate(f.center,f.wrist);c.scale(f.sx,f.sy);
 const scale=Math.hypot(c.getTransform().a,c.getTransform().b);
 const watch=side&&look.watch!=='none'&&look.villaKit?.watch!==8;
 const band=!side&&look.bracelet!=='none'&&!look.villaJewels?.arms?.[0]?.length&&look.villaKit?.seriesBand==null;
 if(watch||band){
  const fitted=watch&&(!themedPieces.has(look.watch)||fittedOutfitWatches.has(look.watch))&&wardrobeImage(wornWatchSource(look.watch));
  const art=fitted?.naturalWidth?fitted:fashionArt(watch?'watch':'bracelet',watch?look.watch:look.bracelet);
  if(art){
   const front=band&&braceletFront(art,look.bracelet);
   const fittedDial=watch&&!!fitted?.naturalWidth&&!themedPieces.has(look.watch);
   c.save();c.translate(0,fittedDial?-9:watch?-2:-3);c.rotate(fittedDial?-.055:.115*f.dir);
   c.shadowColor='#210d05db';c.shadowBlur=6*scale;c.shadowOffsetY=6*scale;
   if(watch){
    const h=Math.min(143,174*art.height/art.width);
    if(look.watch==='outfit_bath_watch'){
     c.save();c.rotate(-Math.PI/2);
     c.beginPath();c.roundRect(-29,-73,58,146,14);c.clip();
     for(const y of [-73,25])c.drawImage(art,100,331,108,76,-29,y,58,48);
     const shade=c.createLinearGradient(0,-73,0,73);
     shade.addColorStop(0,'#2a0f06cd');shade.addColorStop(.5,'#fff0');shade.addColorStop(1,'#2a0f06cd');
     c.shadowColor='transparent';c.fillStyle=shade;c.fillRect(-29,-73,58,146);c.restore();
     c.translate(-48,-81);c.scale(.42,.405);
     c.beginPath();c.ellipse(115,193,111,125,0,0,Math.PI*2);c.clip();
     c.shadowColor='transparent';c.drawImage(art,0,0);finishDial(c,look.watch);
    }else if(fittedDial)c.drawImage(wristSurface(art,true,-1,true,look.watch),-69,-h*.55,146,h);
    else c.drawImage(wristSurface(art,true),-81,-h*.55,162,h);
   }else{
    c.globalCompositeOperation='source-atop';
    const h=Math.min(118,168*art.height/art.width),tex=wristSurface(front||art);
    if(front){
     c.beginPath();c.roundRect(-74,-h*.6,148,h*.96,Math.min(11,h*.16));c.clip();
     c.drawImage(tex,-76,-h*.65,152,h);
    }
    else{
     const start=look.bracelet.startsWith('outfit_')?.43:.47;
     c.beginPath();c.roundRect(-74,-h*.34,148,h*.72,Math.min(13,h*.21));c.clip();
     c.drawImage(tex,0,tex.height*start,tex.width,tex.height*(1-start),-74,-h*.34,148,h*.72);
    }
   }
   c.restore();
  }
 }
 if(look.ring!=='none'&&look.gloves==='none'&&side===(look.ring==='monthChampion'?0:1)&&(look.ring==='monthChampion'||look.villaJewels?.ring==null)){
  const stone=wardrobeImage('summer-ring-photo-'+look.ring+'-v2');
  const ring=stone?.naturalWidth?stone:ringArt(look.ring);
  if(ring){
   const champ=look.ring==='monthChampion';
   c.translate(f.dir*19,187);c.rotate(.17*f.dir);c.scale(.87,.87);
   c.shadowColor='#1c0903ee';c.shadowOffsetX=1.6*scale;c.shadowBlur=4*scale;c.shadowOffsetY=4*scale;
   const gold=/gold|ruby|emerald|month/i.test(look.ring);
   const metal=c.createLinearGradient(-22,0,22,0);
   (gold?['#512d11','#e9ad43','#fff2ab','#b27322','#41240d']:['#292321','#aba39c','#fffefa','#989699','#312720']).forEach((v,i)=>metal.addColorStop(i/4,v));
   c.fillStyle=metal;c.beginPath();c.roundRect(-20,-10,40,20,7);c.fill();
   c.shadowBlur=2*scale;c.shadowOffsetY=2*scale;
   if(champ){
    c.beginPath();c.moveTo(-24,-26);c.lineTo(24,-26);c.lineTo(24,14);
    c.bezierCurveTo(8,19,-9,7,-24,8);c.closePath();c.clip();
    c.drawImage(ring,-30,-24,59,48);
   }else c.drawImage(ring,-26,-23,47,45);
   c.shadowColor='transparent';c.strokeStyle='#fff9e887';c.lineWidth=1.1;
   c.beginPath();c.moveTo(-17,-9);c.quadraticCurveTo(-13,-12,-8,-11);c.stroke();
  }
 }
 c.restore();
}
// Keep the full head from the cream suit concept. Exclude only the lapels.
function drawSeriesHead(c,plate,x,y,w,h){
 if(plate.width===plate.height){
  c.drawImage(plate,x-w*.015,y+h*.01,w*1.03,h*.98);
  return;
 }
 c.save();c.translate(x,y);c.scale(w/74,h/80);c.translate(-132,-19);
 c.beginPath();c.moveTo(131,17);c.lineTo(208,17);c.lineTo(208,67);c.lineTo(192,67);c.quadraticCurveTo(192,72,187,74);
 c.lineTo(188,90);c.quadraticCurveTo(170,105,150,90);
 c.lineTo(151,74);c.quadraticCurveTo(146,72,146,67);c.lineTo(131,67);c.closePath();c.clip();
 c.drawImage(plate,0,0);c.restore();
}
// Tailored lower layers are cropped at x=51, 240 art units wide and sampled at 3x.
// The long robe and bathrobe have no independent trouser plate.
function lowerLayer(id){return id===3||id===16?2:6}
// Coordinates in the same 342 x 522 space as the garment cutouts.
// Keep the transparent silhouette intact and leave the portrait layer untouched.
function atelierLight(c,x,y,rx,ry,rgb,opacity,angle=0){
 c.save();c.translate(x,y);c.rotate(angle);c.scale(rx,ry);
 const g=c.createRadialGradient(0,0,0,0,0,1);
 for(const [p,a] of [[0,1],[.33,.79],[.68,.25],[1,0]])g.addColorStop(p,'rgba('+rgb+','+opacity*a+')');
 c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore();
}
const studioShade='10,8,12';
// Keep light on the fabric continuous. Contact shadows are cast by the
// actual garment edges in composeAtelier, never by dark ellipses on the torso.
function lightAtelierTop(c,b,id){
 const fabric=sleeveKind(id);
 const gloss=[.044,.022,.023,.012,.017,.031][fabric];
 c.save();c.globalCompositeOperation='source-atop';
 const key=c.createLinearGradient(0,108,0,254);
 key.addColorStop(0,'rgba(255,244,227,0)');
 key.addColorStop(.24,'rgba(255,244,227,'+gloss+')');
 key.addColorStop(1,'rgba(255,244,227,0)');
 c.fillStyle=key;c.fillRect(0,108,342,146);
 const sheen=c.createLinearGradient(94,142,250,169);
 sheen.addColorStop(0,'#0000');sheen.addColorStop(.26,'#ffe9c9');sheen.addColorStop(.51,'#0000');
 sheen.addColorStop(.89,'#a4c7ed');sheen.addColorStop(1,'#0000');
 c.globalAlpha=gloss;c.fillStyle=sheen;c.fillRect(0,87,342,164);
 c.restore();
}
function atelierFloor(c,b,legs){
 const span=Math.abs(legs[1][5]-legs[0][5]);
 c.save();c.globalCompositeOperation='destination-over';
 // Measure each contact point on the opaque sole, excluding the existing soft shadow.
 const w=c.canvas.width,h=c.canvas.height,strip=120;
 const pixels=c.getImageData(0,h-strip,w,strip).data;
 for(let side=0;side<2;side++){
  for(let y=strip-1;y>=0;y--){
   let sum=0,count=0;
   for(let x=side*w/2;x<(side+1)*w/2;x++)if(pixels[(y*w+x)*4+3]>192){sum+=x;count++}
   if(count<12)continue;
   const sole=(h-strip+y)*522/h;
   atelierLight(c,sum/count*342/w,sole+.55,Math.max(19,count*210/w),3.7,studioShade,.64);
   break;
  }
 }
 atelierLight(c,179,505,span*.55+51,12+b,studioShade,.29);
 atelierLight(c,196,499,span*.56+62,14+b,studioShade,.16,-.042);
 c.restore();
}

// Some old plates contain fingers from the original pose inside the hem.
// Recover continuous folds from the same material below the former hand.
function finishAtelierHem(cv,id,b){
 if(id===1){
  // The sleeve mask stops above the jacket tails. Keep the dark fabric,
  // feathering the remaining studio pixels only at the two side edges.
  const c=cv.getContext('2d'),w=cv.width,y=184*3;
  const cut=c.getImageData(0,y,w,36*3),d=cut.data;
  for(let i=0;i<d.length;i+=4){
   const x=Math.abs(i/4%w-w/2),row=Math.floor(i/4/w);
   if(x<[34,46,62][b]*3||x>(row<46?[50,64,80]:[62,74,89])[b]*3)continue;
   d[i+3]*=Math.min(1,Math.max(0,(86-d[i+1])/40));
  }
  c.putImageData(cut,0,y);return;
 }
 if(id===14){
  const c=cv.getContext('2d'),s=cv.width/342;
  c.save();c.scale(s,s);
  for(const x of [[102,232],[84,254],[60,281]][b]){
   const r=[12,15,19][b];
   c.beginPath();c.moveTo(x-r,194);c.quadraticCurveTo(x,201,x+r,194);
   c.lineTo(x+r,212);c.lineTo(x-r,212);c.closePath();
   c.globalCompositeOperation='destination-out';c.fill();
  }
  c.restore();return;
 }
 if(id===4&&b===0){
  // The slim right cuff ends in a step. Continue its own leather down to the wrist.
  const c=cv.getContext('2d'),s=cv.width/342;
  c.save();c.scale(s,s);
  c.beginPath();c.moveTo(217,186);c.lineTo(239,186);c.lineTo(239,199);
  c.quadraticCurveTo(228,196,217,199);c.closePath();c.clip();
  c.drawImage(cv,217*s,175*s,22*s,14*s,217,175,22,24);
  c.restore();return;
 }
 const long=[3,16,17,20,23,24].includes(id);
 if(id===10&&b!==0){
  const c=cv.getContext('2d'),s=cv.width/342;
  const x=b===1?193:222,y=b===1?166:167,width=b===1?38:34;
  const axis=b===1?334:342;
  c.save();c.scale(s,s);c.translate(axis,0);c.scale(-1,1);
  const u=axis-x-width;
  c.clearRect(u,y,width,35);
  c.drawImage(cv,u*s,y*s,width*s,35*s,u,y,width,35);c.restore();
  return;
 }
 if(id===55){
  const c=cv.getContext('2d'),s=cv.width/342,half=[44,53,80][b];
  const hem=[188,194,204][b];
  c.save();c.scale(s,s);c.beginPath();
  c.moveTo(171-half,hem-6);c.quadraticCurveTo(171,hem+7,171+half,hem-6);
  c.lineTo(171+half,223);c.lineTo(171-half,223);c.closePath();c.clip();c.clearRect(0,0,342,230);c.restore();
  return;
 }
 if(!long&&![2,5,26,27,86].includes(id))return;
 const c=cv.getContext('2d'),s=cv.width/342;
 c.save();c.scale(s,s);
 const left=[119,111,90][b],right=[224,232,253][b];
 if(id===5){
  // Separate the jacket front from the two sleeve ends on the linen plate.
  for(const [side,x] of [[-1,[107,89,65][b]],[1,[230,249,278][b]]]){
   const half=[14,16,19][b];
   c.save();c.translate(x,199);c.scale(side,1);
   c.beginPath();c.moveTo(-half-2,-38);c.lineTo(-half,0);
   c.quadraticCurveTo(0,-5,half,0);c.lineTo(half+4,-38);
   c.lineTo(44,0);c.lineTo(44,13);c.lineTo(-half-5,13);c.closePath();c.clip();
   c.clearRect(-48,-38,96,55);c.restore();
  }
 }
 if(id===27){
  // Separate denim left on the jacket plate along its pink hem.
  const y0=[163,165,191][b],w=cv.width,h=270-y0;
  const cut=c.getImageData(0,y0*s,w,h*s),px=cut.data;
  for(let col=0;col<w;col++){
   const distance=Math.abs(col/s-171);
   if(distance>[51,62,81][b]){if(distance<90)for(let y=205;y<270;y++)for(let q=0;q<s;q++)px[4*(((y-y0)*s+q)*w+col)+3]=0;continue;}
   for(let row=h*s-1;row>=0;row--){
    const i=4*(row*w+col);
    if(px[i+3]&&px[i]>px[i+2]+9&&row/s+y0<236)break;
    px[i+3]=0;
   }
  }
  c.putImageData(cut,0,y0*s);c.restore();return;
 }
 if(id===17){
  c.clearRect(0,200,342,220);
 }else if(long){
  const lift=id===3?193:199;
  const inset=id===3?[25,18,10][b]:[13,10,6][b];
  const depth=lift===192?85:78;
  for(const [x,w] of [[22,left+inset-22],[right-inset,320-right+inset]]){
   c.save();c.translate(0,277);c.scale(1,-1);
   c.beginPath();c.rect(x,0,w,depth);c.clip();
   if(id!==3){
    const edge=x===22?left:right,dir=x===22?-1:1;
    c.clearRect(x,0,w,depth);
    c.beginPath();c.moveTo(edge+dir*56,0);c.lineTo(edge+dir*11,depth);
    c.lineTo(edge-dir*23,depth);c.lineTo(edge-dir*23,0);c.closePath();c.clip();
   }else c.clearRect(x,0,w,depth);
   c.drawImage(cv,x*s,277*s,w*s,Math.min(46,cv.height/s-277)*s,x,0,w,depth);
   c.restore();
  }
 }else{
  const inset=[12,4,4][b];
  for(const [x,w] of [[22,left+inset-22],[right-inset,320-right+inset]]){
   c.save();c.beginPath();
   const edge=x===22?x+w:x,dir=x===22?-1:1;
   c.moveTo(edge+dir*inset,199);c.quadraticCurveTo(edge-dir*4,224,edge,250);
   c.lineTo(edge+dir*w,250);c.lineTo(edge+dir*w,199);c.closePath();c.clip();c.clearRect(0,199,342,55);c.restore();
  }
 }
 c.restore();
}
function prepareAtelierTop(layer,id,b,rows){
 return dressSleeves(layer,id,b,false,rows[id][2][b][0],true);
}
// Full inventory cutouts share one head anchor, regardless of body width.
const fittedHeadwear={0:[78,43,5],1:[91,44,5],3:[111,112,11],6:[99,46,5],8:[98,105,6],9:[103,106,5],10:[108,102,7],11:[73,45,5],12:[90,45,4],13:[92,43,6],15:[101,43,6]};
const atelierBrims={0:44,1:42,6:43,7:42,8:46,10:43,11:41,12:41,13:43,15:43,16:40,18:43,24:38,86:43};
// The spare glove spans two independent plates. Reuse the clean pocket
// and trouser leg on the opposite side, keeping the fly and centre seam.
function gardenLegs(source){
 const cv=document.createElement('canvas'),w=cv.width=source.width,h=cv.height=source.height;
 const c=cv.getContext('2d');
 c.drawImage(source,0,0);
 const mid=w/2;
 c.beginPath();c.moveTo(mid+55,0);c.lineTo(mid+55,160);
 c.lineTo(mid,225);c.lineTo(mid,h);c.lineTo(w,h);c.lineTo(w,0);c.closePath();c.clip();
 c.clearRect(mid,0,mid,h);
 c.translate(w,0);c.scale(-1,1);
 c.drawImage(source,0,0);
 // Both hems in the source contain cutouts from the previous shoes.
 // Stop above the cutouts and extend the intact fabric over the ankle.
 const out=document.createElement('canvas');out.width=w;out.height=h+32;
 const g=out.getContext('2d');
 g.beginPath();g.moveTo(0,0);g.lineTo(w,0);g.lineTo(w,h+19);
 g.quadraticCurveTo(w*.75,h+39,w*.5,h+19);
 g.quadraticCurveTo(w*.25,h+39,0,h+19);g.closePath();g.clip();
 g.drawImage(cv,0,0,w,h-78,0,0,w,h+32);
 return out;
}
// A few enlarged trouser plates contain horizontal holes where the
// background mask cut through the cloth. Use the original silhouette for
// these parts only. Retain the high-resolution fabric wherever available.
function legRepair(id,b){
 if(id===76&&b===0)return 'slimCardigan';
 if([9,49,73,74,76].includes(id))return 'legs';
 if(b===2&&id===43)return 'knee';
 if([26,57,60,66].includes(id)||b===2&&[5,48].includes(id))return 'inside';
 return '';
}
function fitLegs(hi,original,region,b){
 if(!original||!region)return hi;
 const cv=document.createElement('canvas'),w=cv.width=hi.width,h=cv.height=hi.height;
 const c=cv.getContext('2d');
 c.drawImage(hi,0,0);
 const plate=document.createElement('canvas');
 plate.width=240;plate.height=h/3;
 const g=plate.getContext('2d');
 g.drawImage(original,-51,0);
 const pixels=g.getImageData(0,0,240,plate.height),d=pixels.data;
 // Recover the interior of each leg separately, preserving the space between them.
 for(let y=42;y<plate.height-3;y++){
  for(const start of [0,120]){
   let left=-1;
   for(let x=start;x<start+120;x++){
    const p=(y*240+x)*4;
    if(d[p+3]<25)continue;
    if(left>=0&&x-left<33){
     const prev=(y*240+left)*4;
     for(let q=prev+4;q<p;q+=4){
      const t=(q-prev)/(p-prev);
      for(let k=0;k<3;k++)d[q+k]=d[prev+k]*(1-t)+d[p+k]*t;
      d[q+3]=255;
     }
    }
    d[p+3]=Math.min(255,d[p+3]*6);
    left=x;
   }
  }
 }
 g.putImageData(pixels,0,0);
 c.scale(3,3);
 c.beginPath();
 if(region==='inside')c.rect(87,48,66,139);
 else if(region==='knee')c.rect(160,105,80,85);
 else{
  // Cut away the old hands and follow the flare below the hips.
  const hip=[35,47,69][b];
  if(region==='slimCardigan')c.clearRect(0,42,240,76);
  c.moveTo(120-hip,42);c.lineTo(120+hip,42);
  c.lineTo(121+hip,80);c.lineTo(141+hip,118);c.lineTo(240,150);
  c.lineTo(240,h/3-4);c.lineTo(0,h/3-4);c.lineTo(0,150);
  c.lineTo(99-hip,118);c.lineTo(119-hip,80);c.closePath();
 }
 c.clip();
 c.clearRect(0,0,240,h/3);
 c.drawImage(plate,0,0);
 c.globalCompositeOperation='source-atop';
 c.globalAlpha=.5;
 c.drawImage(hi,0,0,240,h/3);
 return cv;
}
// Small vertical breaks in a single trouser leg or shoe, in plate coordinates.
const repairedPlates=new WeakMap();
function mendPlate(source,x0,x1,y0,y1,gap,model){
 if(repairedPlates.has(source))return repairedPlates.get(source);
 const cv=document.createElement('canvas'),w=cv.width=source.width,h=cv.height=source.height;
 const c=cv.getContext('2d');c.drawImage(source,0,0);
 const im=c.getImageData(0,0,w,h),d=im.data;
 if(y0===0){
  // Scan from the space between the shoes toward each heel. Ignore shadows
  // and stop at the first substantial column of the actual shoe.
  for(const sign of [-1,1]){
   for(let x=w/2;x>0&&x<w;x+=sign){
    let solid=0;
    for(let y=h-162;y<h-47;y++)if(d[(y*w+x)*4+3]>155)solid++;
    if(solid>=25)break;
    for(let y=h-162;y<h-75;y++)d[(y*w+x)*4+3]=0;
   }
  }
 }
 for(let x=x0*3;x<Math.min(w,x1*3);x++){
  let last=-1;
  for(let y=y0*3;y<Math.min(h,y1*3);y++){
   const p=(y*w+x)*4;
   if(d[p+3]<(y0===0?226:150))continue;
   if(last>=0&&y-last<=gap*3){
    const from=(last*w+x)*4;
    for(let j=last+1;j<y;j++){
     const i=(j*w+x)*4,t=(j-last)/(y-last);
     for(let k=0;k<3;k++)d[i+k]=d[from+k]*(1-t)+d[p+k]*t;
     d[i+3]=255;
    }
   }
   last=y;
  }
 }
 c.putImageData(im,0,0);
 // Outline the two welts in the original 1026px sneaker plate.
 if(model===84||model===7){
  c.globalCompositeOperation='destination-in';
  c.fill(new Path2D(model===7?'M253 0H780V73L762 88L764 116H659L623 76H403L350 117H254V98L257 94L254 81L268 62H253Z':'M246 0H422L392 54L363 94L354 117H247ZM645 0H800V116H693L665 90L646 75Z'));
 }
 repairedPlates.set(source,cv);return cv;
}
// Some narrow cuts lose half a trainer. Fit the intact pair of the same
// model to the original ankle centres without changing the saved outfit.
function shoePlateBody(id,b){
 // Only the wide cut has two intact sneaker soles.
 if([7,14,32,83,84].includes(id))return 2;
 return !b&&[27,30,36,45,49,60,63,64,67,71,74].includes(id)?1:b;
}
// The intact trainer plate includes a strip of the donor ankle and floor.
// Trace the welt and tongue in source pixels, then align to the jogger cuffs.
function drawClubTrainers(ctx,shoes,b,foot,centers){
 const radius=[.79,.86,1][b];
 for(const side of [0,1]){
  const center=centers?.[side]??[[132,200],[121,213],[111,228]][b][side];
  atelierLight(ctx,center+(side?5:-5),foot+33,31*radius,5,studioShade,.82);
  ctx.save();
  ctx.translate(center,foot-6);
  ctx.scale((side?-1:1)*radius/3,.36);
  ctx.translate(-326,0);
  ctx.beginPath();
  ctx.moveTo(274,16);ctx.quadraticCurveTo(277,9,292,13);
  ctx.bezierCurveTo(309,5,329,10,342,17);
  ctx.quadraticCurveTo(350,20,363,12);
  ctx.quadraticCurveTo(374,20,375,43);
  ctx.lineTo(376,78);ctx.lineTo(346,92);
  ctx.quadraticCurveTo(346,111,330,111);
  ctx.lineTo(246,108);ctx.quadraticCurveTo(237,107,241,88);
  ctx.quadraticCurveTo(244,75,261,61);
  ctx.quadraticCurveTo(274,43,274,16);ctx.closePath();
  ctx.clip();
  ctx.drawImage(shoes,0,0);
  ctx.restore();
 }
}
// A combined outfit must not carry over the previous jacket, shoe tongue
// or floor. Work on a private plate so returning to the original is lossless.
const mixedHems=new WeakMap();
function mixedLegs(source,id,b,waist,ankle,top,changeTop,changeFeet,highRise){
 const key=4*b+Number(changeTop)+2*Number(changeFeet)+(highRise?12:0);
 const cached=mixedHems.get(source);
 if(cached?.[key])return cached[key];
 const cv=document.createElement('canvas'),w=cv.width=720,h=cv.height=(ankle-top)*3;
 const c=cv.getContext('2d',{willReadFrequently:true});
 const shorts=[15,57,58,59,60,61,62,63,64,65,66,68,69,70].includes(id);
 // Some leg plates include laces, a boot shaft or the original tongue.
 // Crop those only for replacement footwear, before measuring both cuffs.
 const cut=changeFeet?(shorts?18:({
  8:11,9:26,10:11,14:8,28:36,30:7,31:14,34:11,35:14,37:8,43:9,
  44:16,45:9,47:24,51:6,53:8,71:12,72:16,77:7,83:6,84:16
 })[id]||0):0;
 const start=changeTop?Math.min(waist-top+12,id===86?101:63)*3:0;
 if(id===3){
  // The original robe has an empty leg plate. Its separate silk trousers
  // are the same inventory item used in the ordinary wardrobe.
  const width=[153,184,218][b]*3;
  const x=(w-width)/2,y=(waist-top-17)*3;
  if(highRise){
   // Move the seam below the hips while keeping the ankles fixed.
   const split=source.height*.20,front=(h-y)*.34;
   c.drawImage(source,0,0,source.width,split,x,y,width,front+1);
   c.drawImage(source,0,split,source.width,source.height-split,x,y+front,width,h-y-front);
  }else c.drawImage(source,x,y,width,h-y);
 }else{
  c.drawImage(source,0,start,source.width,source.height-start-cut*3,
   0,changeTop?Math.max(0,waist-top-22)*3:0,w,h-(changeTop?Math.max(0,waist-top-22)*3:0));
 }
 if(id!==3){
  // Fill the vertical split that was hidden by the old hem, only above the crotch.
  const y=Math.max(0,waist-top-22)*3;
  // A replacement jacket can end above the original belt. Keep the
  // inseam below the hips even when the new hem sits high.
  const depth=changeTop?222:192;
  const im=c.getImageData(0,y,w,depth),d=im.data;
  if(id===49&&b<2)for(let y=0;y<depth;y++){
   // Exclude the grey matte from the centre seam before bridging the split.
   for(let x=323;x<397;x++){
    const p=(y*w+x)*4;
    if(Math.abs(x-360)<30||d[p]-d[p+2]<20)d[p+3]=0;
   }
  }
  if(changeTop&&id===4)for(let i=0;i<depth*w*4;i+=4){
   if(Math.abs(i/4%w-360)<28&&d[i]>45)d[i]=d[i+1]=d[i+2]=19;
  }
  for(let row=0;row<depth;row++){
   const pixel=x=>(row*w+x)*4;
   // The centre seam can be off-axis. Bridge only gaps between two
   // opaque sections of cloth, never extrapolate from transparent pixels.
   let l=180;
   for(let r=181;r<540;r++){
    if(d[pixel(r)+3]<170)continue;
    if(l>180&&r-l>1&&l<415&&r>305){
     const taper=Math.max(0,1-(depth-row)/54),mid=(l+r)/2;
     for(let x=l+1;x<r;x++){
      if(Math.abs(x-mid)<(r-l)*taper*.5)continue;
      const p=pixel(x),t=(x-l)/(r-l);
      const sample=pixel(x<mid?2*l-x:2*r-x);
      const shade=1-.20*Math.sin(Math.PI*t);
      for(let k=0;k<3;k++){
       const base=d[pixel(l)+k]*(1-t)+d[pixel(r)+k]*t;
       d[p+k]=(d[sample+3]>190 ? .65*d[sample+k]+.35*base : base)*shade;
      }
      d[p+3]=255;
     }
    }
    l=r;
   }
  }
  // Rebuild the dark notch left by the old fly from nearby weave.
  // Fade into the original folds before the legs separate.
  if(changeTop&&([1,4,84].includes(id)||id===49&&b<2)){
   for(let row=0;row<depth;row++)for(let dx=-50;dx<=50;dx++){
    const p=(row*w+360+dx)*4;
    const q=(row*w+360+(dx<0?-1:1)*(76-Math.floor(Math.abs(dx)/2)))*4;
    if(d[q+3]<220||d[p+3]<180)continue;
    const blend=Math.min(1,(50-Math.abs(dx))/20,(depth-row)/45);
    const relief=.97-.21*Math.exp(-Math.abs(dx)/6);
    for(let k=0;k<3;k++)d[p+k]+=(d[q+k]*relief-d[p+k])*blend;
   }
  }
  c.putImageData(im,0,y);

 }
 // Measure the actual cuffs after mirroring, trimming and rescaling.
 const band=c.getImageData(0,h-24,w,18).data;
 const centers=[0,1].map(side=>{
  let sum=0,count=0;
  for(let y=0;y<18;y++)for(let x=side*360;x<(side+1)*360;x++){
   if(band[(y*w+x)*4+3]>165){sum+=x;count++}
  }
  return count?51+sum/count/3:null;
 });
 const entry=cached||{};mixedHems.set(source,entry);
 return entry[key]={cv,centers};
}
const mixedSoles=new WeakMap();
function separateShoes(source){
 if(mixedSoles.has(source))return mixedSoles.get(source);
 const cv=document.createElement('canvas'),w=cv.width=source.width,h=cv.height=source.height;
 const c=cv.getContext('2d');c.drawImage(source,0,0);
 const im=c.getImageData(0,0,w,h),d=im.data;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const p=4*(y*w+x);
  if(d[p+3]<120&&y<h-68)d[p+3]*=d[p+3]/120;
  // The pair is split at the centre for ankle alignment. Fade the baked
  // shadow instead of moving two rectangular halves with the feet.
  if(d[p+3]<185&&y>h-68)d[p+3]*=Math.max(0,(d[p+3]-110)/75);
  d[p+3]*=Math.min(1,Math.abs(x-w/2)/34);
 }
 c.putImageData(im,0,0);mixedSoles.set(source,cv);return cv;
}
// Some tops include the high waist of the original trousers. Coordinates
// are measured on the 342-wide shirt plate, before the 65-unit offset.
const openHems={
 2:[[148,157,191],[14,21,48],[28,38,62],[224,227,243]],
 5:[[143,149,191],[10,14,41],[27,35,55],[218,221,238]],
 26:[[155,161,190],[18,21,43],[23,28,47],[208,215,236]],
 27:[[153,162,200],[3,4,36],[23,22,57],[207,215,235]]
};
const closedHems={
 15:[201,205,214],32:[180,184,199],36:[173,176,197],38:[177,182,199],
 48:[170,180,197],49:[173,177,198],55:[176,181,201],72:[179,187,201],
 73:[190,193,201],83:[182,187,199]
};
function clipNewHem(ctx,id,b){
 const open=openHems[id],low=closedHems[id]?.[b];
 if(!open&&!low)return;
 ctx.beginPath();ctx.rect(0,0,342,522);
 const half=[53,62,82][b];
 if(open){
  const [y,gap,flare,tail]=open.map(row=>row[b]);
  const rise=b===2?6:2;
  ctx.moveTo(171-gap,65+y-rise);
  ctx.quadraticCurveTo(171,65+y+rise,171+gap,65+y-rise);
  ctx.lineTo(171+flare,65+tail);ctx.lineTo(171+half,65+tail);
  ctx.lineTo(171+half,395);ctx.lineTo(171-half,395);
  ctx.lineTo(171-half,65+tail);ctx.lineTo(171-flare,65+tail);
 }else{
  const arch=(id===49?[13,19,16]:[4,6,14])[b];
  ctx.moveTo(171-half,65+low-arch);
  ctx.quadraticCurveTo(171,65+low+arch,171+half,65+low-arch);
  ctx.lineTo(171+half,340);ctx.lineTo(171-half,340);
 }
 ctx.closePath();ctx.clip('evenodd');
}
function composeAtelier(canvas,rows,ids,b,layers){
 const [head,original,lower,footwear,hands,face]=layers;
 let shoes=[0,1,2,6,7,8,9,10,12,13,14,15,27,30,31,32,34,35,36,37,39,41,43,44,45,46,47,49,52,54,55,58,60,61,62,63,64,65,66,67,68,71,74,76,77,78,79,81,83,84].includes(ids[3])
  ?mendPlate(footwear,62,280,0,[8,9].includes(ids[3])?footwear.height/3-9:39,[8,9].includes(ids[3])?29:ids[3]===10?22:[0,1,2,7,12,81,84].includes(ids[3])?0:16,ids[3]):footwear;
 let pants=ids[2]===10?gardenLegs(lower):fitLegs(lower,layers[9],legRepair(ids[2],b),b);
 if([12,43,86].includes(ids[2]))pants=mendPlate(pants,140,225,106,220,22);
 const shirt=dressSleeves(original,ids[1],b,false,rows[ids[1]][2][b][0]);
 const ctx=canvas.getContext('2d');
 ctx.setTransform(canvas.width/342,0,0,canvas.height/522,0,0);ctx.imageSmoothingQuality='high';
 ctx.clearRect(0,0,342,522);
 const [waist]=rows[ids[1]][2][b], [oldWaist,ankle,top]=rows[ids[2]][2][b], [,foot]=rows[ids[3]][2][b];
 if(layers[8])ctx.drawImage(layers[8],0,210,342,287);
 // Each cuff and shoe uses the measured centre of its own silhouette.
 const leg=rows[ids[2]][2][b][3],boot=rows[ids[3]][2][b][3];
 const mixed=ids[2]!==ids[3],covered=ids[1]===3;
 const changeTop=ids[1]!==ids[2]||[1,49].includes(ids[1])||
  (b<2&&(ids[1]===27||ids[1]===10&&!mixed));
 const newHem=openHems[ids[1]]?.[0][b]??closedHems[ids[1]]?.[b];
 const hem=changeTop?(newHem?65+newHem:Math.min(waist-9,279)):waist;
 // Silk has its own complete waistband. Keep the embroidered button
 // at its original aspect ratio instead of stretching it into a stripe.
 const start=changeTop&&ids[2]!==3?Math.max(hem,249+4*b):hem;
 // Narrow centre cutouts also show through when only the hat changes.
 const mendWaist=[6,8,37].includes(ids[2])||(b===0?[55,57,73,84].includes(ids[2]):b===2&&ids[2]===32);
 const fit=!covered&&(mixed||changeTop||mendWaist)?mixedLegs(pants,ids[2],b,oldWaist,ankle,top,changeTop,mixed,ids[2]===3&&hem<230):null;
 if(fit)pants=fit.cv;
 const centers=leg.map((v,j)=>fit?.centers[j]??v[5]);
 const slippers=!covered&&ids[3]===3;
 if(mixed&&!slippers&&ids[3]!==86)shoes=separateShoes(shoes);
 // The golf shoe has a recessed opening on the full figure.
 const trim=mixed?([0,1,2,5,7,13,26,41,48].includes(ids[3])?13:
  [6,10,11,12,27,29,32,33,36,38,39,42,49,52,54,67,73,74,78,79,80,81,82,86].includes(ids[3])?10:0):0;
 const overlap=trim?trim+3:6;
 const end=slippers?foot+9:!mixed&&ids[2]===10&&changeTop?foot+13:ids[2]===32&&ids[3]===32?foot+11:
  mixed?foot+Math.max(overlap,...leg.map((v,j)=>v[7]+boot[j][8]+5)):
  foot+(ids[2]===11&&b===2?2:0);
 const trainers=ids[3]===14&&!covered;
 if(ids[3]===86){
  // Use the intact felt and rubber boots. The coat plate has holes in both toes.
  const w=[33,38,44][b];
  for(let side=0;side<2;side++){
   const h=w*2*shoes.height/shoes.width;
   ctx.drawImage(shoes,side*shoes.width/2,0,shoes.width/2,shoes.height,(covered?boot[side][6]:centers[side])-w/2,504-h,w,h);
  }
 }else if(slippers){
  const w=[33,38,44][b];
  for(let side=0;side<2;side++){
   const x=centers[side];
   ctx.save();ctx.translate(x,foot+11);ctx.rotate(side?-.18:.18);
   ctx.drawImage(shoes,side*shoes.width/2,0,shoes.width/2,shoes.height,-w/2,-13,w,41);
   ctx.restore();
  }
 }else if(!trainers)for(let side=0;side<2;side++){
  const donor=shoePlateBody(ids[3],b);
  const offset=boot[side][6]-rows[ids[3]][2][donor][3][side][6];
  const delta=mixed&&!covered?centers[side]-boot[side][6]:0;
  const scale=shoes.width/342;
  const inset=ids[3]===14?5:ids[3]===3?Math.max(0,foot-460):0;
  const widthRatio=ids[3]===32?[.66,.79,1][b]:[7,14,83,84].includes(ids[3])?[.79,.86,1][b]:1;
  const x=side*171+delta+offset+(boot[side][6]-offset-side*171)*(1-widthRatio);
  // Discard the original trouser stubs above the clogs and pink trainers.
  const crop=mixed&&!covered?trim:ids[3]===10?8:ids[3]===32?9:0;
  ctx.drawImage(shoes,side*171*scale,crop*scale,171*scale,shoes.height-crop*scale,x,foot-inset+crop,171*widthRatio,shoes.height/scale+inset-crop);
 }
 if(covered&&ids[3]===3){
  // Continue the inner robe through the gap between the sandal plates.
  ctx.drawImage(shirt,144*3,367*3,54*3,30*3,144,433,54,37);
 }
 if(!covered){
  if(changeTop&&start-hem>9){
   // Continue the waistband behind an open jacket without pulling the
   // knee and crotch landmarks up with the crop at the front.
   const band=(oldWaist-top)*3;
   const half=[38,48,66][b];
   ctx.save();ctx.beginPath();ctx.rect(171-half,hem-6,half*2,start-hem+9);ctx.clip();
   ctx.drawImage(pants,0,Math.max(0,band-66),720,30,51,hem-6,240,start-hem-5);
   ctx.restore();
  }
  ctx.save();ctx.translate(0,start);ctx.scale(1,(end-start)/(ankle-oldWaist));
  if(changeTop){
   // Hide the square cut of an unrelated waistband above the new hem.
   const half=(ids[1]===49?[36,46,74]:[38,48,62])[b];
   ctx.beginPath();ctx.moveTo(171-half,-15);ctx.lineTo(171+half,-15);
   ctx.lineTo(171+half+13,13);ctx.lineTo(171+half+32,66);ctx.lineTo(310,350);
   ctx.lineTo(32,350);ctx.lineTo(139-half,66);ctx.lineTo(158-half,13);
   ctx.closePath();ctx.clip();
  }
  const y=top-oldWaist;
  if(fit||lowerLayer(ids[2])===6){
   // Some shorts plates include the top of the sneaker. Keep that split invisible.
   const shorts=[15,21,57,58,59,60,61,62,63,64,65,66,68,69,70].includes(ids[2]);
   {
   ctx.save();ctx.beginPath();ctx.rect(51,ankle-oldWaist-18,240,41);ctx.clip();
   ctx.globalCompositeOperation='source-atop';ctx.shadowColor=shorts?'#190e093c':mixed?'#160f0a44':'#160f0a77';
   ctx.shadowBlur=canvas.width/147;ctx.shadowOffsetY=canvas.height/(shorts?240:150);
   ctx.drawImage(pants,51,y,240,pants.height/3);ctx.restore();
   }
   if(ids[1]===4&&ids[2]===4&&b===0){
    // Keep the square upper corner of the trousers under the narrow jacket.
    ctx.beginPath();ctx.moveTo(51,y);ctx.lineTo(206,y);ctx.lineTo(211,14);
    ctx.lineTo(291,24);ctx.lineTo(291,522);ctx.lineTo(51,522);ctx.closePath();ctx.clip();
   }
   ctx.drawImage(pants,51,y,240,pants.height/3);
  }else{

   const hip=[128,115,98][b],thigh=[127,113,95][b];
  ctx.beginPath();ctx.moveTo(hip,y);ctx.lineTo([206,226,249][b],y);ctx.lineTo([208,228,251][b],y+90);
  ctx.lineTo([210,231,259][b],y+111);ctx.lineTo(342,y+126);ctx.lineTo(342,522);ctx.lineTo(0,522);ctx.lineTo(0,y+126);ctx.lineTo([121,106,84][b],y+111);
  ctx.lineTo(thigh,y+92);ctx.closePath();ctx.clip();
   ctx.drawImage(pants,0,y);
  }
  ctx.restore();
 }

 // The embroidered jacket already has a curved edge in finishAtelierHem.
 ctx.save();if(changeTop&&ids[1]!==27)clipNewHem(ctx,ids[1],b);
 ctx.save();ctx.globalCompositeOperation='source-atop';ctx.shadowColor='#301e123f';
 ctx.shadowBlur=canvas.width/102;ctx.shadowOffsetX=canvas.width/510;ctx.shadowOffsetY=canvas.height/246;
 ctx.drawImage(shirt,0,65,342,original.height);ctx.restore();
 ctx.drawImage(shirt,0,65,342,original.height);ctx.restore();

 if(covered&&[10,32].includes(ids[3])){
  // Extend only the last folds over the recessed opening. The upper
  // robe and the natural colour of its original hem stay unchanged.
  ctx.drawImage(shirt,0,350*3,shirt.width,65*3,0,415,342,74);
 }
 if(trainers)drawClubTrainers(ctx,shoes,b,foot,mixed?centers:null);
 lightAtelierTop(ctx,b,ids[1]);
 atelierFloor(ctx,b,leg);
 if(layers[6])for(const side of [0,1])drawPalm(ctx,layers[6],palmFit(b,side,rows[ids[1]][2][b][3][side],ids[1]),ids[1]);
 else if(hands)ctx.drawImage(hands,0,220);
 // The original collar follows the shirt even when the hat changes.
 const collar=layers[7]||head;
 ctx.save();ctx.beginPath();ctx.rect(134,77,74,25);ctx.clip();ctx.drawImage(collar,0,0);ctx.restore();
 // A fixed face under the separately clipped crown and brim.
 const hat=ids[0],brim=atelierBrims[hat];
 ctx.save();
 ctx.shadowColor='#12090696';ctx.shadowBlur=canvas.width/170;ctx.shadowOffsetY=canvas.height/250;
 drawSeriesHead(ctx,face,132,23,78,86);ctx.restore();
 if(!fittedHeadwear[hat]&&brim){
  // Overlay headwear alone. The eyes, ears and jaw all come from one portrait.
  const axis=hat===86?167:[167,169,170][b];
  ctx.save();ctx.translate(171,hat===7?7:4);
  ctx.scale(hat===86?1.16:[1.16,1.13,1.1][b],1);ctx.translate(-axis,0);
  const lip=brim;
  ctx.beginPath();ctx.rect(96,0,150,lip);
  if(hat===86){
   ctx.rect(96,lip,axis-120,87-lip);ctx.rect(axis+24,lip,222-axis,87-lip);
  }else if([6,10,15,16].includes(hat)){
   ctx.rect(96,lip,axis-124,57-lip);ctx.rect(axis+28,lip,218-axis,57-lip);
  }
  ctx.clip();ctx.shadowColor='#180d0699';ctx.shadowBlur=4;ctx.shadowOffsetY=3;ctx.drawImage(head,0,0);ctx.restore();
 }
 return canvas;
}
// The visual variant is retained only when each source matches an authorised
// inventory slot. IDs in the preview-only part of the gallery never persist.
const atelierRecipes=[...themedOutfits.filter(o=>!o.hidden).sort((a,b)=>b.level-a.level),...Array(10).fill(null),...outfitSets];
function atelierIds(v){
 if(typeof v?.atelier!=='string'||!/^\d{1,2}(,\d{1,2}){3}$/.test(v.atelier))return null;
 const ids=v.atelier.split(',').map(Number);
 if(ids.join(',')!==v.atelier)return null;
 return ids.every((id,i)=>{
  const o=atelierRecipes[id],field=['hat','suit','pants','shoes'][i];
  return o&&(o.pieces[field]||'none')===v[field];
 })?ids:null;
}
const atelierFrames=new Map();
// Limit retained full-size frames on phones. Eviction never resamples the art.
function compactWardrobe(){
 return typeof matchMedia==='function'&&matchMedia('(max-width: 760px), (pointer: coarse)').matches;
}
let lastAtelierPortrait;
// A batch may finish decoding more characters than fit in the mobile cache.
// Keep the exact requested frame alive only until its first paint.
const pendingAtelierPaint=new WeakMap();
function trimAtelier(key){
  let complete=0;
  for(const entry of atelierFrames.values())if(entry.canvas)complete++;
  const limit=compactWardrobe()?3:6;
  for(const [k,f] of atelierFrames){
   if(complete<=limit)break;
   if(f.canvas&&k!==key){
    if(lastAtelierPortrait?.base===f.canvas)lastAtelierPortrait=null;
    atelierFrames.delete(k);complete--
   }
  }
}
function requestedFrame(look){
 const key=atelierKey(look),waiting=pendingAtelierPaint.get(look);
 const current=atelierFrames.get(key);
 return current?.canvas?current:(waiting?.key===key?waiting.frame:current);
}
function touchAtelier(key,frame){
 atelierFrames.delete(key);atelierFrames.set(key,frame);
}

let atelierTable;
function atelierKey(v){return v.body+'|'+v.atelier}
let wholeHead;
function loadWholeHead(){
 // The fitted head and the regular face use the same full-resolution image.
 wholeHead=wardrobeImage(faceSource);
 return wholeHead.decode();
}
let palmImage;
function loadPalm(){
 if(!palmImage){palmImage=new Image();palmImage.src='./assets/player-hall/wardrobe/summer/hand-detail-v3.webp'}
 const image=palmImage;
 return image.decode().catch(error=>{if(palmImage===image)palmImage=null;throw error});
}
function loadAtelierPlate(base,id,b,slot=0){
 const img=new Image();img.src=base+id+'-'+b+'-'+slot+'.webp';return img.decode().then(()=>img);
}
function loadAtelier(v){
 if(!v?.atelier||hasVillaOutfit(v))return;
 const ids=atelierIds(v),b=['bodySlim','bodyNormal','bodyBelly'].indexOf(v.body);
 if(!ids||b<0)return;
 const key=atelierKey(v);
 if(atelierFrames.has(key)){
  const hit=atelierFrames.get(key);touchAtelier(key,hit);return hit.ready;
 }
 const base='./assets/player-hall/atelier/';
 const frame={};
 if(!atelierTable)atelierTable=fetch(base+'catalog.json').then(r=>r.json()).catch(e=>{atelierTable=null;throw e});
 const parts=[[ids[0],0],[ids[1],5],[ids[2],lowerLayer(ids[2])],[ids[3],7]].map(([i,s])=>{
  if(s===7&&i===86){
   const boots=wardrobeImage('summer-valenki');
   return boots.decode().then(()=>boots);
  }
  if(s===7&&i===3&&ids[1]!==3){
   const slippers=wardrobeImage('summer-final_emir_shoes');
   return slippers.decode().then(()=>slippers);
  }
  if(s===2&&i===3&&ids[1]!==3){
   const silk=wardrobeImage('pants','final_emir_pants');
   return silk.decode().then(()=>silk);
  }
  const img=new Image();img.src=base+i+'-'+(s===7?shoePlateBody(i,b):s===0&&i===86?0:b)+'-'+s+'.webp';return img.decode().then(()=>img);
 });
 frame.hasHeadwear=ids[0]===3||!!atelierBrims[ids[0]];
 frame.bodyIndex=b;frame.ready=Promise.all([Promise.all([loadPalm(),prepareSleeves()]),atelierTable,...parts,null,loadWholeHead().then(()=>wholeHead),null,
  ids[0]===ids[1]&&ids[0]!==86?parts[0]:loadAtelierPlate(base,ids[1],b),ids[1]===17?loadAtelierPlate(base,17,b,8):null,
  legRepair(ids[2],b)?loadAtelierPlate(base,ids[2],b,2).catch(()=>null):null]).then(([,rows,...layers])=>{
  const cv=document.createElement('canvas');cv.width=1024;cv.height=1536;
  frame.top=ids[1];frame.arms=rows[ids[1]][2][b][3];
  frame.canvas=composeAtelier(cv,rows,ids,b,layers);
  trimAtelier(key);
 }).catch(e=>{atelierFrames.delete(key);throw e});
 atelierFrames.set(key,frame);return frame.ready;
}
// Crop above the ears and eyebrows of the donor portrait. Feather the
// hairline into the atelier head without changing its silhouette.
let shavedCrown;
function atelierScalp(){
 if(shavedCrown)return shavedCrown;
 const source=wardrobeImage('summer-shavedHead-v2');
 if(!source?.naturalWidth)return;
 const w=source.naturalWidth,h=source.naturalHeight;
 const cv=document.createElement('canvas');cv.width=216;cv.height=88;
 const ctx=cv.getContext('2d');
 ctx.drawImage(source,w*.26,h*.08,w*.46,h*.13,0,0,216,88);
 ctx.globalCompositeOperation='destination-in';
 ctx.scale(108,88);
 const fade=ctx.createRadialGradient(1,0,0,1,0,1);
 fade.addColorStop(0,'black');fade.addColorStop(.58,'#000e');fade.addColorStop(1,'transparent');
 ctx.fillStyle=fade;ctx.fillRect(0,0,2,1);
 shavedCrown=cv;
 return cv;
}
function wearAtelier(c,look,frame){
 const arms=frame.arms;
 const scaleX=1024/342,scaleY=1536/522;
 const left=arms[0],right=arms[1];
 const photo=(name)=>wardrobeImage(name);
 c.save();c.scale(scaleX,scaleY);
 if(look.hair&&look.hair!=='hairNatural'&&look.hat==='none'&&!frame.hasHeadwear){
  const hair=fashionArt('hair',look.hair);
  if(hair&&look.hair!=='hairBald'){
   const [w,h,anchor]=hairOverlayFits[look.hair]||[252,164,92];
   const cut=anchor??h*hairlineAnchor(hair);
   const width=w*.24, height=Math.min(56,h*.24);
   c.save();c.shadowColor='#1008038c';c.shadowOffsetY=3;c.shadowBlur=6;c.drawImage(hair,171-width/2,Math.max(1,41-cut*height/h),width,height);c.restore();
  }else if(look.hair==='hairBald'){
   const scalp=atelierScalp();
   if(scalp){
    c.save();c.globalCompositeOperation='source-atop';
    c.drawImage(scalp,144,19,54,22);c.restore();
   }
  }
 }
 // The flat crown cut truncates curved brims. Use the complete inventory
 // cutout at the same head coordinates on all three builds.
 const headId=Number(look.atelier.split(',')[0]);
 const headFit=fittedHeadwear[headId];
 if(headFit){
  const hat=fashionArt('hat',look.hat);
  if(hat){
   const [w,h,y]=headFit;
   c.save();c.shadowColor='#170c0696';c.shadowBlur=7;c.shadowOffsetY=5;
   if(headId===8){
    // The enduro product photo includes a black insert in the visor.
    c.beginPath();c.rect(110,0,124,120);
    c.moveTo(143,50);c.bezierCurveTo(146,41,194,41,200,50);
    c.lineTo(198,69);c.lineTo(188,65);c.lineTo(181,65);
    c.lineTo(166,72);c.lineTo(149,66);c.closePath();c.clip('evenodd');
   }
   if(h<55){
    c.save();c.shadowColor='transparent';c.globalCompositeOperation='source-atop';
    atelierLight(c,171,y+h-1,31,6,studioShade,.21);
    c.restore();
   }
   c.drawImage(hat,171-w/2,y,w,h);c.restore();
  }
 }
 // Use the entire selected frame, including the bridge, instead of donor eye patches.
 if(look.glasses!=='none'&&look.hat!=='outfit_space_hat'&&(look.helmet==='none'||look.visor!=='closed')){
  const glasses=fashionArt('glasses',look.glasses);
  if(glasses){
   const ratio=Math.min(48/glasses.width,18/glasses.height);
   const w=glasses.width*ratio,h=glasses.height*ratio;
   c.save();c.shadowColor='#170c0680';c.shadowBlur=3;c.shadowOffsetY=2;
   spectacle(c,glasses,172-w/2,58-h/2,w,h);c.restore();
  }
 }
 if(look.helmet&&look.helmet!=='none'){
  const shell=helmetArt(true,look,true);
  if(shell?.naturalWidth){
   c.save();c.shadowColor='#10080380';c.shadowBlur=6;c.shadowOffsetY=4;
   c.drawImage(shell,117,look.helmet==='club'?2:6,108,108);c.restore();
  }
 }
 // Paint the grip below the live fingers. A fixed notch leaves a hole
 // whenever palm size or pose changes.
 if(look.carry!=='none'){
  const grip=metalAnchor(look,0,true);
  // The rotated case extends 177 + 4 + 254*sin(.025) pixels left of
  // the grip. Leave room for antialiasing and the contact shadow.
  const reach=look.carry==='chipCase'?194:look.carry==='clubCase'?180:look.carry==='havana'?150:120;
  const scale=Math.min(1,(grip.x-4)/reach);
  c.save();c.scale(1/scaleX,1/scaleY);
  c.translate(grip.x*(1-scale),grip.y*(1-scale));c.scale(scale,scale);
  paintCarry(c,look,1,1,{...grip,underPalm:true});c.restore();
 }
 for(const side of [0,1]){
  const f=palmFit(frame.bodyIndex,side,arms[side],frame.top);
  // Cover small transparent notches between the sleeve and the live wrist.
  // Paint behind the fabric so its cuff edge and highlights stay intact.
  c.save();c.globalCompositeOperation='destination-over';
  c.beginPath();c.rect(f.center-61*f.sx,243,122*f.sx,33);c.clip();
  relaxedHand(c,blendedPalm(palmImage),f);c.restore();
  const glove=look.gloves!=='none'&&fashionArt('gloves',look.gloves);
  if(glove){
   const part=footwearFit(glove)[side],s=460*f.sy/part.height;
   // Overlap the forearm, retaining the original fingertip position.
   const overlap=[10,43,84].includes(frame.top)?9:6;
   c.save();c.shadowColor='#190b0680';c.shadowBlur=4;c.shadowOffsetY=4;c.drawImage(glove,part.left,part.top,part.width,part.height,f.center-(part.ankle-part.left)*s,262-overlap,part.width*s,part.height*s+overlap);c.restore();
  }else drawPalm(c,palmImage,f,frame.top);
  wearMetal(c,look,side,cuffFit(f,look,frame.top));
 }
 c.restore();


}

// Use the original weave at display resolution only in the wrist close-up.
function wristFabric(c,zoom,id){
 if(!tailoringData||bareWrist(id))return;
 const height=Math.min(c.canvas.height,Math.floor(c.canvas.height/2+(263*1536/522-zoom.y)*c.getTransform().d));
 if(height<=0)return;
 const kind=sleeveKind(id),swatch=(kind%3)*320+Math.floor(kind/3)*480*960;
 const cloth=c.getImageData(0,0,c.canvas.width,height),d=cloth.data;
 for(let y=0;y<height;y++){
  const row=swatch+(y<480?y:958-y)*960;
  for(let x=0;x<cloth.width;x++){
   const p=(y*cloth.width+x)*4;
   if(d[p+3]<220)continue;
   const u=x%638;
   const grain=tailoringData.weave[row+(u<320?u:638-u)]-128;
   const delta=grain*Math.min(.21,d[p+1]/290)*Math.min(1,(height-y)/16);
   d[p]+=delta;d[p+1]+=delta;d[p+2]+=delta;
  }
 }
 c.putImageData(cloth,0,0);
}
// Belt centres on garments with built-in buckles, in portrait pixels.
const atelierBelts={
 6:[688,699,769],8:[664,665,726],12:[677,681,704],
 31:[574,577,576],37:[704,706,784],43:[578,579,592],49:[681,693,769]
};
function wearAtelierBelt(c,id,frame){
 const art=beltArt(id);
 if(!art)return;
 const b=frame.bodyIndex,top=frame.top,champion=id==='yearChampion';
 const y=atelierBelts[top]?.[b]??(top===3?650:top===9?716:[726,737,775][b]);
 // Measure the opaque panel at the buckle. Never span the gaps to the arms.
 if(!frame.beltWidth){
  const line=frame.canvas.getContext('2d').getImageData(0,y,1024,1).data;
  let r=[137,171,254][b];
  for(let i=72;i<r;i++){
   if(line[(512-i)*4+3]<120||line[(512+i)*4+3]<120){r=i;break}
  }
  frame.beltWidth=2*r;
 }
 const native=atelierBelts[top];
 const width=native?[253,320,500][b]:frame.beltWidth;
 const dx=top===49?[-10,-4,0][b]:top===37?[-13,-6,9][b]:top===8?[-11,-8,4][b]:0;
 c.save();c.translate(dx,y);
 if(native&&!champion)c.scale(1,Math.max(1,(top===6||top===37?65:53)/(width*.15)));
 fittedBelt(c,art,width,-width*.075-(b===2?9:5),champion,b===2);
 c.restore();
}
function atelierArt(v,zoom){
 if(!v?.atelier||hasVillaOutfit(v)||!atelierIds(v))return;
 const key=atelierKey(v),frame=requestedFrame(v);
 if(!frame?.canvas)return;
 pendingAtelierPaint.delete(v);
 touchAtelier(key,frame);trimAtelier(key);
 const base=frame.canvas;
 const body=wardrobeImage('body',v.body);
 // Only a fully loaded, unzoomed portrait is reusable. The frame identity
 // invalidates a hit after eviction or a change of the underlying artwork.
 const signature=!zoom&&body?.naturalWidth&&JSON.stringify([characterFields.map(k=>v[k]),v.ownerNickname,v.giftKeys,v.villaJewels,v.villaKit,v.honorGear,v.outfitCups]);
 if(signature&&lastAtelierPortrait?.base===base&&lastAtelierPortrait.signature===signature)return lastAtelierPortrait.canvas;
 const cv=document.createElement('canvas');cv.width=zoom?880:1024;cv.height=zoom?1120:1536;
 const c=cv.getContext('2d');
 if(zoom){c.translate(cv.width/2,cv.height/2);c.scale(zoom.factor*cv.width/208,zoom.factor*cv.height/264);c.translate(-zoom.x,-zoom.y)}
 c.imageSmoothingQuality='high';c.drawImage(base,0,0,1024,1536);
 if(zoom)wristFabric(c,zoom,frame.top);
 const look=applyVillaLook({...defaults,...v});
 if(body?.naturalWidth){
  c.save();
  const wide=v.body==='bodyBelly';
  const scale=wide?1.04:v.body==='bodySlim'?.78:.86;
  c.translate(512*(1-scale),66);c.scale(scale,1);
  paintAccessories(c,body,{...look,belt:'none',gloves:'none',watch:'none',bracelet:'none',ring:'none'},true,1);
  c.restore();
  if(look.belt&&look.belt!=='none')wearAtelierBelt(c,look.belt,frame);
  wearAtelier(c,look,atelierFrames.get(atelierKey(v)));
  paintVillaJewels(c,look,true,1536,1024);

  if(look.honorGear)drawGrandGear(c,look,{...metalAnchor(look,0),finger:metalAnchor(look,0,true)});
  if(look.villaKit){
   wearSeriesJewelry(c,look,-1);
   c.save();c.translate(0,37);wearPrizes(c,look.villaKit,-1);c.restore();
   if(look.villaKit.watch===8&&insignia?.naturalWidth){
    const p=metalAnchor(look,1);
    c.save();c.translate(p.x,p.y-p.width*.13);c.rotate(p.angle);
    c.drawImage(insignia,628,726,626,386,-p.width/2,-p.width*.3,p.width,p.width*.6);c.restore();
   }
  }
 }
 if(!zoom){
  const [left,right]=frame.arms.map((arm,i)=>palmFit(frame.bodyIndex,i,arm,frame.top));
  cv.motionHands=[left.center,right.center,left.wrist,right.ringY];
 }
 if(signature)lastAtelierPortrait={signature,base,canvas:cv};
 return cv;
}

// Derive the fitted scene from owned pieces, including pre-Salon saves.
// Never persist render-only layer indices or change the player's inventory.
function fittedCharacter(look){
 if(!look||look.atelier||hasVillaOutfit(look))return look;
 const id=atelierRecipes.findIndex(o=>o&&o.pieces.suit===look.suit);
 if(id<0||id>=16)return look;
 const pieces=atelierRecipes[id].pieces;
 const legacy={acesLegend:['charcoalBusinessPants','blackOxford'],don:['charcoalBusinessPants','blackOxford'],miami:['ivoryLinen','redMoccasins'],emir:['ivoryLinen','brownLoafers']}[atelierRecipes[id].id];
 const old=legacy&&look.pants===legacy[0]&&look.shoes===legacy[1]&&look.hat===(id===3?'clubGhutra':'none');
 const fitted={...look,...(old?{pants:pieces.pants,shoes:pieces.shoes,hat:pieces.hat}:{}),atelier:Array(4).fill(id).join(',')};
 return atelierIds(fitted)?fitted:look;
}
function loadWardrobe(look){
 const consumer=look;
 look=fittedCharacter(look);
 if(look?.villaKit?.watch===7)look={...look,watch:'royalMonth'};
 const atelier=loadAtelier(look);
 if(atelier){
  const key=atelierKey(look);
  pendingAtelierPaint.set(consumer,{key,frame:atelierFrames.get(key)});
 }
 // Villa portraits include their own hands and sleeves. Custom tailoring loads its own materials.
 const separate=!atelier&&!hasVillaOutfit(look);
 const bareHands=!look?.gloves||look.gloves==='none';
 const needsFabric=!look||look.suit!=='none';
 return Promise.all([atelier&&look.helmet&&look.helmet!=='none'?helmetArt(true,look,true).decode():null,atelier?null:loadWholeHead(),separate&&bareHands?loadPalm():null,separate&&needsFabric?prepareSleeves():null,atelier,loadSeriesJewelry(look?.villaKit),loadGrandGear(look),loadWardrobeLayers(look)])
}
function loadWardrobeLayers(look){
 if(hasVillaOutfit(look)){
  const v=applyVillaLook(look)
  return Promise.all([look.carry&&look.carry!=='none'?wardrobeImage('carry',look.carry).decode():null,prizeAccessories(look),loadOutfit(look.villaKit.outfit).ready,loadClubMetal(look),v.ring==='monthChampion'?wardrobeImage('summer-ring-photo-monthChampion-v2')?.decode().catch(()=>{}):null,v.watch&&v.watch!=='none'?wardrobeImage(wornWatchSource(v.watch))?.decode().catch(()=>{}):null])
 }
 const kinds=look?['carry','suit','pants','shoes','glasses','watch','bracelet','gloves','necklace','hat','hair','body'].filter(k=>fashionIndex(k,look[k])>=0&&(k!=='hair'||!look.suit||look.hair!=='hairNatural'&&(!look.hat||look.hat==='none')&&(!look.helmet||look.helmet==='none'))):['suit','pants','shoes','glasses'];const sources=kinds.map(k=>wardrobeSourceFor(k,look&&look[k]));if(look?.detailBody)sources.push(wardrobeSourceFor('body',look.body)+'-detail');if(look?.hair||look?.body)sources.push(faceSource);if(look?.hair==='hairNatural'&&(!look.hat||look.hat==='none')&&(!look.helmet||look.helmet==='none'))sources.push('summer-hairNatural');if(look?.belt==='yearChampion')sources.push('summer-honors-belt-v1');if(look?.hair&&look.hair!=='hairNatural'&&(!look.hat||look.hat==='none')&&(!look.helmet||look.helmet==='none'))sources.push('summer-shavedHead-v2');if(look?.watch&&look.watch!=='none'&&(!themedPieces.has(look.watch)||fittedOutfitWatches.has(look.watch)))sources.push(wornWatchSource(look.watch));if(look&&(look.body||look.suit||look.detailHand))sources.push('summer-hand-detail-v3');if(look?.ring&&look.ring!=='none')sources.push('summer-ring-photo-'+look.ring+'-v2');return Promise.all([compactHallArt&&look?.detailHand?prepareZoomHand():null,prizeAccessories(look),loadClubMetal(look),...[...new Set(sources)].map(kind=>{const im=wardrobeImage(kind);if(!im)return Promise.resolve();if(kind===faceSource||kind==='summer-hairNatural'||kind.endsWith('-v4-detail'))return im.complete?Promise.resolve():new Promise(done=>{im.addEventListener('load',done,{once:true});im.addEventListener('error',done,{once:true});});if(im.complete)return im.naturalWidth?Promise.resolve():Promise.reject(Error('Не удалось загрузить гардероб'));return new Promise((resolve,reject)=>{im.addEventListener('load',resolve,{once:true});im.addEventListener('error',()=>reject(Error('Не удалось загрузить гардероб')),{once:true});});})]);}
function fashionArt(kind,id){id=eveningCuts[id]||id;if(kind==='shoes'&&id==='classic')id='ivoryLow';if(kind==='suit'&&fittedTankIds.has(id)){const im=wardrobeImage(kind,id);return im?.naturalWidth?fittedTankPanel(im,'bodyNormal'):null;}if(kind==='belt')return beltArt(id);if(kind==='body'){const base=wardrobeImage(kind,id);if(!base?.naturalWidth)return null;const key='body-crop-v3:'+id;if(wardrobeCrops.has(key))return wardrobeCrops.get(key);const crop=document.createElement('canvas');crop.width=760;crop.height=540;crop.getContext('2d').drawImage(base,132,220,760,540,0,0,760,540);wardrobeCrops.set(key,crop);return crop;}if(rewardFashionModels[kind]?.[id])return fashionArt(kind,rewardFashionModels[kind][id]);if(summerPieces[id]?.[0]===kind){const im=wardrobeImage(kind,id);return im?.naturalWidth?im:null;}if(seasonalItems.has(kind+':'+id))return seasonalArt(kind,id);let index=fashionIndex(kind,id);if(index<0)return null;if(['suit','pants','shoes','glasses','watch'].includes(kind)){const im=wardrobeImage(kind,id);if(!im?.naturalWidth)return null;const key='item:'+kind+':'+id;if(wardrobeCrops.has(key))return wardrobeCrops.get(key);const art=document.createElement('canvas');art.width=im.naturalWidth;art.height=im.naturalHeight;art.getContext('2d').drawImage(im,0,0);wardrobeCrops.set(key,art);return art;}const image=wardrobeImage(kind);if(!image?.naturalWidth)return null;const key=kind+':'+id;if(wardrobeCrops.has(key))return wardrobeCrops.get(key);if(kind==='watch')index+=8;const accessory=['glasses','watch'].includes(kind),row=Math.floor(index/4),bounds=accessory?[0,.215,.373,.669,1]:[0,1/3,2/3,1],w=image.naturalWidth/4,sy=image.naturalHeight*bounds[row],h=image.naturalHeight*(bounds[row+1]-bounds[row]),c=document.createElement('canvas');c.width=Math.round(w);c.height=Math.round(h);const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(image,index%4*w,sy,w,h,0,0,c.width,c.height);const data=x.getImageData(0,0,c.width,c.height).data,seen=new Uint8Array(c.width*c.height),components=[];for(let pos=0;pos<seen.length;pos++){if(seen[pos]||data[pos*4+3]<=48)continue;const todo=[pos];seen[pos]=1;let left=c.width,top=c.height,right=-1,bottom=-1,count=0;const members=[];while(todo.length){const n=todo.pop(),xx=n%c.width,y=Math.floor(n/c.width);count++;members.push(n);left=Math.min(left,xx);right=Math.max(right,xx);top=Math.min(top,y);bottom=Math.max(bottom,y);for(const next of [xx? n-1:-1,xx<c.width-1?n+1:-1,y?n-c.width:-1,y<c.height-1?n+c.width:-1])if(next>=0&&!seen[next]&&data[next*4+3]>48){seen[next]=1;todo.push(next);}}components.push({left,top,right,bottom,count,members});}components.sort((a,b)=>b.count-a.count);const keep=components.filter(p=>p.count>=(components[0]?.count||0)*(kind==='shoes'?.15:.25));if(keep.length){const retained=new Uint8Array(seen.length);for(const p of keep)for(const n of p.members)retained[n]=1;const clean=x.getImageData(0,0,c.width,c.height);for(let n=0;n<retained.length;n++)if(!retained[n])clean.data[n*4+3]=0;x.putImageData(clean,0,0);const left=Math.min(...keep.map(p=>p.left)),top=Math.min(...keep.map(p=>p.top)),right=Math.max(...keep.map(p=>p.right)),bottom=Math.max(...keep.map(p=>p.bottom)),pixels=x.getImageData(left,top,right-left+1,bottom-top+1);c.width=pixels.width;c.height=pixels.height;c.getContext('2d').putImageData(pixels,0,0);}wardrobeCrops.set(key,c);return c;}
function necklaceArt(id,nickname){if(id==='clubScarf')return fashionArt('necklace',id);if(themedPieces.has(id)){
 const image=fashionArt('necklace',id),theme=themedPieces.get(id).outfit;
 if(!image||!['enduro','garden','fisherman'].includes(theme))return image;
 const key='necklace-neck-fit:'+id;if(wardrobeCrops.has(key))return wardrobeCrops.get(key);
 const canvas=document.createElement('canvas');canvas.width=canvas.height=512;const x=canvas.getContext('2d');
 x.lineCap='round';x.lineJoin='round';x.shadowColor='#120a0880';x.shadowBlur=3;x.shadowOffsetY=2;
 x.beginPath();x.moveTo(75,-45);x.bezierCurveTo(64,110,86,300,256,305);x.bezierCurveTo(426,300,448,110,437,-45);
 x.strokeStyle=theme==='enduro'?'#14181a':'#382313';x.lineWidth=11;x.stroke();x.shadowBlur=0;x.strokeStyle=theme==='enduro'?'#5b6060':'#94704b';x.lineWidth=4;x.stroke();
 x.strokeStyle=theme==='enduro'?'#222728':'#533a24';x.lineWidth=2;x.setLineDash([3,4]);x.stroke();x.setLineDash([]);
 const spec={enduro:{left:.26,top:.70,width:.48,height:.30},garden:{left:.32,top:.52,width:.40,height:.48},fisherman:{left:.34,top:.58,width:.32,height:.42}}[theme];
 const h=theme==='enduro'?135:165,w=h*(image.width*spec.width)/(image.height*spec.height);
 x.drawImage(image,image.width*spec.left,image.height*spec.top,image.width*spec.width,image.height*spec.height,256-w/2,300,w,h);
 wardrobeCrops.set(key,canvas);return canvas;
 }
 const c=document.createElement('canvas');c.width=c.height=512;let x=c.getContext('2d');const col=item('necklace',id).color,large=['acesPendant','spadeDiamond','crownPendant','poker21Pendant','nicknameBling'].includes(id);
 const metal=x.createLinearGradient(0,210,0,460);for(const [t,v] of [[0,'#fff6d2'],[.22,col],[.48,'#735523'],[.62,col],[.8,'#fff7da'],[1,'#8c6a32']])metal.addColorStop(t,v);
 // Continue the side links up behind the neck; keep the chest arc and pendants fixed.
 const beads=id==='blackBeads'||id==='pearl';
 // Equal arc length keeps the links interlocked along the sides and bottom.
 const count=beads?83:large?47:61,arc=[0];
 for(let i=1;i<=180;i++){
  const t=(i-.5)*Math.PI/180;
  arc.push(arc[i-1]+Math.hypot(181*Math.sin(t),350*Math.cos(t)));
 }
 x.lineCap='round';for(let n=0;n<=count;n++){const a=arc.findIndex(v=>v>=arc[180]*(n/count))*Math.PI/180,px=256-Math.cos(a)*181,py=-45+Math.sin(a)*350;x.save();x.translate(px,py);x.rotate(Math.atan2(350*Math.cos(a),181*Math.sin(a)));x.shadowColor='#0009';x.shadowBlur=4;x.shadowOffsetY=3;if(id==='blackBeads'||id==='pearl'){const g=x.createRadialGradient(-3,-4,1,0,0,11);g.addColorStop(0,'#fff');g.addColorStop(.35,col);g.addColorStop(1,id==='pearl'?'#a39881':'#121519');x.fillStyle=g;x.beginPath();x.arc(0,0,10,0,Math.PI*2);x.fill();}else{x.strokeStyle='#453a2c';x.lineWidth=large?11:8;x.beginPath();x.ellipse(0,0,large?13:10,n%2?5:8,0,0,Math.PI*2);x.stroke();x.shadowBlur=0;x.strokeStyle=col;x.lineWidth=large?7:5;x.stroke();const edge=x.createLinearGradient(-7,-6,5,8);
 ['#fff',col,'#351f1555','#fff9'].forEach((v,i)=>edge.addColorStop(i/3,v));
 x.strokeStyle=edge;x.lineWidth=3;x.stroke();}x.restore();}
 if(!['silverChain','goldChain','blackBeads','pearl'].includes(id)){
 c.links=document.createElement('canvas');c.links.width=c.links.height=512;
 c.links.getContext('2d').drawImage(c,0,0);
 c.charm=document.createElement('canvas');c.charm.width=c.charm.height=512;
 x=c.charm.getContext('2d');
 x.shadowColor='#000b';x.shadowBlur=9;x.shadowOffsetY=6;x.strokeStyle=col;x.lineWidth=8;x.beginPath();x.ellipse(256,312,9,15,0,0,Math.PI*2);x.stroke();x.fillStyle=metal;x.strokeStyle='#fff0bf';x.lineWidth=3;
 if(id==='nicknameBling'||id==='poker21Pendant'){x.beginPath();x.roundRect(id==='nicknameBling'?65:115,330,id==='nicknameBling'?382:282,104,20);x.fill();x.stroke();x.shadowBlur=0;x.fillStyle='#242728';x.beginPath();x.roundRect(id==='nicknameBling'?76:126,341,id==='nicknameBling'?360:260,82,13);x.fill();x.textAlign='center';x.textBaseline='middle';x.font='900 53px Arial';x.strokeStyle=col;x.lineWidth=5;x.strokeText(id==='nicknameBling'?(nickname||'ВАШ НИК'):'POKER21',256,385,id==='nicknameBling'?338:238);x.fillStyle='#f4fbff';x.fillText(id==='nicknameBling'?(nickname||'ВАШ НИК'):'POKER21',256,385,id==='nicknameBling'?338:238);
 }else if(id==='silverTag'){x.beginPath();x.roundRect(211,330,90,125,13);x.fill();x.stroke();x.fillStyle='#65727a';x.font='bold 32px Arial';x.textAlign='center';x.fillText('21',256,403);
 }else if(castPendants.has(id)){
  const photo=wardrobeImage('summer-pendant-'+id);
  if(photo?.naturalWidth){
   const h=id==='goldPendant'?144:166,w=h*photo.naturalWidth/photo.naturalHeight;
   x.drawImage(photo,256-w/2,310,w,h);
  }
 }
 c.getContext('2d').drawImage(c.charm,0,0);
 }return c;
}
function ringArt(id){
 const spec=ringDesigns[id];if(!spec)return null;const photo=wardrobeImage('summer-ring-photo-'+id+'-v2');if(photo?.naturalWidth)return photo;const key='ring:v3:'+id;if(wardrobeCrops.has(key))return wardrobeCrops.get(key);
 const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d'),shape=spec[3],silver=['spade','club','diamond','studio'].includes(shape);
 const gradient=(x0,y0,x1,y1,stops)=>{const g=x.createLinearGradient(x0,y0,x1,y1);stops.forEach(([p,col])=>g.addColorStop(p,col));return g;};
 const metal=gradient(53,60,198,191,silver?[[0,'#f5f9fc'],[.17,'#9aa8b2'],[.32,'#edf5fb'],[.48,'#4c5965'],[.66,'#bac6ce'],[.84,'#fff'],[1,'#66727c']]:[[0,'#fff2c2'],[.17,'#c79a45'],[.32,'#ffe6a0'],[.48,'#72501d'],[.66,'#d9ad56'],[.84,'#fff0b1'],[1,'#9f722a']]);
 // Solid shoulders and a shaded interior give the shank real wall thickness.
 x.save();x.shadowColor='#0008';x.shadowBlur=8;x.shadowOffsetY=5;x.fillStyle=metal;x.beginPath();x.ellipse(128,158,67,76,0,0,Math.PI*2);x.ellipse(128,161,43,54,0,0,Math.PI*2,true);x.fill('evenodd');x.restore();
 x.strokeStyle=silver?'#35434c':'#6c491e';x.lineWidth=6;x.beginPath();x.ellipse(128,161,44,55,0,.05,Math.PI-.05);x.stroke();
 x.strokeStyle=silver?'#f4faffb0':'#fff1b4b0';x.lineWidth=2;x.beginPath();x.ellipse(128,158,64,73,0,.18,Math.PI-.18);x.stroke();
 for(const side of [-1,1]){x.save();x.translate(128+side*49,112);x.rotate(side*.19);x.fillStyle=gradient(-21,0,21,0,silver?[[0,'#596974'],[.25,'#d3e0e8'],[.46,'#fafcff'],[.66,'#9baab5'],[1,'#475661']]:[[0,'#77501e'],[.25,'#d9ad57'],[.46,'#fff0b8'],[.66,'#c79740'],[1,'#694619']]);x.beginPath();x.roundRect(-21,-44,42,90,13);x.fill();for(let n=0;n<3;n++){x.strokeStyle=silver?'#47545d99':'#76501d99';x.lineWidth=2;x.beginPath();x.moveTo(-12+n*9,-14);x.lineTo(-12+n*9,31);x.stroke();}x.restore();}
 const gem=['ruby','emerald','diamond'].includes(shape),oval=shape==='spade'||shape==='ruby'||shape==='diamond';
 const bezel=(inset=0)=>{x.beginPath();if(oval)x.ellipse(128,92,60-inset,53-inset,0,0,Math.PI*2);else{x.moveTo(82+inset,39+inset);x.lineTo(174-inset,39+inset);x.lineTo(190-inset,55+inset);x.lineTo(190-inset,128-inset);x.lineTo(174-inset,144-inset);x.lineTo(82+inset,144-inset);x.lineTo(66+inset,128-inset);x.lineTo(66+inset,55+inset);x.closePath();}};
 x.fillStyle=gradient(60,36,170,151,[[0,silver?'#fff':'#fff4c3'],[.36,silver?'#9daab4':'#d2a44b'],[.68,silver?'#485660':'#78511c'],[1,silver?'#e6f1f8':'#f2d38a']]);bezel();x.fill();x.strokeStyle=silver?'#ffffffb0':'#fff0b8b0';x.lineWidth=1.5;x.stroke();
 if(gem){
  const colors=shape==='ruby'?['#210710','#6d1229','#aa2845','#e68b9a','#430b1d']:shape==='emerald'?['#032d25','#08674d','#21b58b','#b5ffe0','#034c3c']:['#536e83','#9ebcd0','#e7f7ff','#fff','#6f94ac'];
  x.save();bezel(9);x.clip();x.fillStyle=colors[0];x.fillRect(60,30,140,130);
  const count=shape==='emerald'?8:16,rx=51,ry=44,inner=shape==='emerald'?.64:.46;
  const point=(i,r)=>[128+Math.cos(i/count*Math.PI*2-Math.PI/2)*rx*r,92+Math.sin(i/count*Math.PI*2-Math.PI/2)*ry*r];
  for(let n=0;n<count;n++){const a=point(n,1.12),b=point(n+1,1.12),d=point(n+1,inner),e=point(n,inner);x.fillStyle=colors[(n*7+2)%colors.length];x.beginPath();x.moveTo(...a);x.lineTo(...b);x.lineTo(...d);x.lineTo(...e);x.closePath();x.fill();x.strokeStyle='#ffffff25';x.lineWidth=.6;x.stroke();}
  x.fillStyle=gradient(104,63,153,115,[[0,colors[3]],[.26,colors[2]],[.75,colors[1]],[1,colors[4]]]);x.beginPath();for(let n=0;n<count;n++){const p=point(n,inner);n?x.lineTo(...p):x.moveTo(...p);}x.closePath();x.fill();x.strokeStyle='#ffffff70';x.lineWidth=1;x.stroke();
  x.fillStyle='#ffffff50';x.beginPath();x.moveTo(93,64);x.lineTo(124,52);x.lineTo(109,76);x.closePath();x.fill();x.restore();
  // Small metal claws hold the stone instead of a printed crown icon.
  for(const a of [-2.35,-.79,.79,2.35]){const px=128+Math.cos(a)*53,py=92+Math.sin(a)*46;x.fillStyle=metal;x.beginPath();x.ellipse(px,py,4,6,a,0,Math.PI*2);x.fill();x.fillStyle='#fff9';x.beginPath();x.arc(px-1,py-2,1.3,0,Math.PI*2);x.fill();}
 }else{
  x.fillStyle=gradient(80,49,174,132,[[0,shape==='aces'?'#353a32':'#222e35'],[.5,'#0d151b'],[1,'#3b4950']]);bezel(9);x.fill();x.strokeStyle=silver?'#cbd8df80':'#e6c77590';x.lineWidth=1;x.stroke();
  x.textAlign='center';x.textBaseline='middle';x.font=shape==='club'?'bold 35px Georgia':shape==='aces'?'32px Georgia':'48px Georgia';const label={spade:'♠',club:'21',aces:'A♠'}[shape];x.fillStyle='#0009';x.fillText(label,129,95,80);x.fillStyle=silver?'#c5d2d8':'#dec17c';x.fillText(label,128,93,80);
  x.strokeStyle=silver?'#e7f5fc80':'#fff0b580';x.lineWidth=1;x.beginPath();x.moveTo(94,119);x.lineTo(162,119);x.stroke();
 }
 wardrobeCrops.set(key,c);return c;
}
let hairPreviewSourcePromise=null;
function loadHairPreviewSource(){
 if(!hairPreviewSourcePromise)hairPreviewSourcePromise=new Promise((resolve,reject)=>{const im=new Image();im.onload=()=>resolve(im);im.onerror=()=>{hairPreviewSourcePromise=null;reject(Error('Не удалось загрузить примерку причёски'));};im.src=characterBasePath;});
 return hairPreviewSourcePromise;
}
function paintHairPreview(canvas,hair,glasses,onError=()=>{}){
 const look={...defaults,hair,glasses:glasses||defaults.glasses};
 Promise.all([loadHairPreviewSource(),loadWardrobe(look)]).then(([source])=>{
  if(!canvas.isConnected)return;
  const art=renderCharacter(source,look),headroom=art.height-source.naturalHeight;
  canvas.width=canvas.height=512;const x=canvas.getContext('2d'),height=301+headroom,width=Math.max(314,(hairOverlayFits[hair]?.[0]||0)+10),scale=Math.min(506/width,506/height);
  // A head portrait fills the thumbnail; keep ears and tall hair inside the frame.
  x.drawImage(art,512-width/2,0,width,height,(512-width*scale)/2,(512-height*scale)/2,width*scale,height*scale);
  // Fade the shoulders out at the portrait edge.
  const mask=x.createRadialGradient(256,210,165,256,210,302);
  mask.addColorStop(0,'black');mask.addColorStop(.78,'black');mask.addColorStop(1,'transparent');
  x.globalCompositeOperation='destination-in';x.fillStyle=mask;x.fillRect(0,0,512,512);
 }).catch(onError);
}
// Catalog thumbnails use a straight men's cut; fitted panels on the hero stay intact.
function tankThumbnailArt(art,id){
 if(!art)return art;const key='tank-thumbnail-straight-v1:'+id;if(wardrobeCrops.has(key))return wardrobeCrops.get(key);
 const w=art.width,h=art.height,pixels=art.getContext('2d').getImageData(0,0,w,h).data;
 const bounds=y=>{let left=w,right=-1;for(let x=0;x<w;x++)if(pixels[(y*w+x)*4+3]>80){left=Math.min(left,x);right=Math.max(right,x);}return {left,right,width:Math.max(0,right-left+1)};};
 const chest=bounds(Math.round(h*.36)).width,out=document.createElement('canvas');out.width=Math.ceil(w*1.14);out.height=h;const ctx=out.getContext('2d');
 for(let y=0;y<h;y++){const row=bounds(y);if(!row.width)continue;const progress=y/h,straight=chest*(1-.04*Math.max(0,(progress-.36)/.64));const scale=progress<.32?1.08:progress<.4?1.08+(straight/row.width-1.08)*(progress-.32)/.08:straight/row.width;const width=w*Math.min(1.3,scale);ctx.drawImage(art,0,y,w,1,(out.width-width)/2,y,width,1);}
 wardrobeCrops.set(key,out);return out;
}
function paintWardrobePreview(canvas,kind,look,onError=()=>{},original=false){
 if(!original&&kind==='suit'&&fittedTankIds.has(look.suit)){
  const preview=new Image();
  preview.onload=()=>{
   canvas.width=canvas.height=256;
   canvas.getContext('2d').drawImage(preview,0,0);
  };
  preview.onerror=()=>paintWardrobePreview(canvas,kind,look,onError,true);
  preview.src='./assets/player-hall/wardrobe/summer/previews/'+look.suit+'-fitted-v4.webp';
  return true;
 }
 if(kind==='hair'){paintHairPreview(canvas,look.hair,look.glasses,onError);return true;}if((!fashionRows[kind]&&kind!=='carry')||fashionIndex(kind,look[kind])<0&&look[kind]!=='none')return false;const paint=()=>{if(!canvas.isConnected)return;canvas.width=canvas.height=512;const x=canvas.getContext('2d');if(look[kind]==='none'){x.fillStyle='#acb8c1';x.textAlign='center';x.font='28px Arial';x.fillText(item(kind,'none').title,256,265);return;}let art=kind==='ring'?ringArt(look[kind]):kind==='necklace'?necklaceArt(look[kind],look.patchText||look.ownerNickname):fashionArt(kind,look[kind]);if(kind==='suit'&&fittedTankIds.has(look[kind]))art=tankThumbnailArt(art,look[kind]);if(!art){onError();return;}const scale=Math.min(450/art.width,450/art.height);x.drawImage(art,(512-art.width*scale)/2,(512-art.height*scale)/2,art.width*scale,art.height*scale);};loadWardrobeLayers({[kind]:look[kind]}).then(paint).catch(onError);return true;}
const footwearFits=new WeakMap();
function footwearFit(art){if(!art.getContext){const cached=wardrobeCrops.get('foot-canvas:'+art.src);if(cached)return footwearFit(cached);const c=document.createElement('canvas');c.width=art.naturalWidth;c.height=art.naturalHeight;c.getContext('2d').drawImage(art,0,0);wardrobeCrops.set('foot-canvas:'+art.src,c);return footwearFit(c);}if(footwearFits.has(art))return footwearFits.get(art);const d=art.getContext('2d').getImageData(0,0,art.width,art.height).data,half=art.width/2,feet=[];for(let foot=0;foot<2;foot++){let left=art.width,right=0,top=art.height,bottom=0;for(let y=0;y<art.height;y++)for(let x=Math.ceil(foot*half);x<Math.floor((foot+1)*half);x++)if(d[(y*art.width+x)*4+3]>40){left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);}let sum=0,count=0;for(let y=top;y<top+(bottom-top)*.18;y++)for(let x=left;x<=right;x++)if(d[(y*art.width+x)*4+3]>80){sum+=x;count++;}feet.push({left,top,width:right-left+1,height:bottom-top+1,ankle:count?sum/count:(left+right)/2});}footwearFits.set(art,feet);return feet;}
// Each tank owns three separately drawn fits; panel artwork is never stretched between physiques.
const fittedTankFrames={bodySlim:{x:334,y:220,width:356,height:534},bodyNormal:{x:312,y:220,width:400,height:542},bodyBelly:{x:274,y:222,width:476,height:596}};
function fittedTankPanel(image,body){
 const key='fitted-tank-panel-v4:'+image.src+':'+body;if(wardrobeCrops.has(key))return wardrobeCrops.get(key);
 // The three silhouettes are not always centered in equal atlas columns.
 const column={bodySlim:0,bodyNormal:1,bodyBelly:2}[body]??1,source=document.createElement('canvas');source.width=image.naturalWidth;source.height=image.naturalHeight;
 const x=source.getContext('2d',{willReadFrequently:true});x.drawImage(image,0,0);
 const w=source.width,data=x.getImageData(0,0,w,source.height).data,seen=new Uint8Array(w*source.height),parts=[];
 for(let pos=0;pos<seen.length;pos++){
  if(seen[pos]||data[pos*4+3]<=80)continue;
  const queue=[pos];seen[pos]=1;let l=w,t=source.height,r=0,b=0,count=0;
  while(queue.length){const n=queue.pop(),xx=n%w,y=Math.floor(n/w);count++;l=Math.min(l,xx);r=Math.max(r,xx);t=Math.min(t,y);b=Math.max(b,y);
   for(const next of [xx?n-1:-1,xx<w-1?n+1:-1,y?n-w:-1,y<source.height-1?n+w:-1])if(next>=0&&!seen[next]&&data[next*4+3]>80){seen[next]=1;queue.push(next);}
  }parts.push({l,t,r,b,count});
 }
 const silhouettes=parts.sort((a,b)=>b.count-a.count).slice(0,3).sort((a,b)=>a.l-b.l),{l,t,r,b}=silhouettes[column];
 const art=document.createElement('canvas');art.width=Math.max(1,r-l+1);art.height=Math.max(1,b-t+1);const c=art.getContext('2d');c.drawImage(source,l,t,art.width,art.height,0,0,art.width,art.height);
 // The far side of the neck opening is behind the actual neck, never painted over it.
 c.save();c.scale(art.width,art.height);c.globalCompositeOperation='destination-out';c.beginPath();c.moveTo(.20,0);c.lineTo(.80,0);c.bezierCurveTo(.75,.11,.70,.23,.50,.23);c.bezierCurveTo(.30,.23,.25,.11,.20,0);c.closePath();c.fill();c.restore();
 wardrobeCrops.set(key,art);return art;
}
// Portrait coordinates are in the 1024 x 1536 body frame. Keep the sleeve
// anchors independent of the chest and waist, even for very broad builds.
function easeFit(t){t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)}
function fabricLight(c,x,y,rx,ry,color){
 c.save();c.globalCompositeOperation='source-atop';c.translate(x,y);c.scale(rx,ry);
 const g=c.createRadialGradient(0,0,0,0,0,1);
 g.addColorStop(0,color);g.addColorStop(1,'transparent');
 c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore();
}
function tailorFront(g,x,look,cuffs,height,tee,tank){
 const belly=look.body==='bodyBelly',slim=look.body==='bodySlim';
 const soft=tee||tank||/Hoodie|Knit|Shirt|tourist|golfer/i.test(look.suit);
 const src=g.getImageData(0,0,760,540).data;
 let hem=539;
 if(belly)for(;hem>300;hem--){
  let n=0;for(let i=240;i<520;i++)if(src[(hem*760+i)*4+3]>80)n++;
  if(n>40)break;
 }
 // Bilinear sampling in premultiplied alpha keeps pale seams free of dark fringes.
 const layer=document.createElement('canvas');layer.width=x.canvas.width;layer.height=height;
 const ctx=layer.getContext('2d'),out=ctx.createImageData(layer.width,height),d=out.data;
 const mid=layer.width/2;
 for(let y=0;y<height;y++){
  const t=y/height,lower=easeFit((t-.29)/.53),bend=easeFit((y-180)/260);
  const chest=Math.sin(Math.PI*easeFit(t/.68)),waist=Math.sin(Math.PI*easeFit((t-.38)/.62));
  const shoulder=tee&&slim?1-easeFit(y/300):0;
  const formal=/club_(don|acesLegend|miami|riviera|gangster|skipper)|Blazer|Business|Dinner/.test(look.suit);
  const skirt=easeFit((t-.69)/.31);
  const scale=slim?.97+.08*shoulder-.102*lower:belly?1.065+.141*lower:1.04-.053*lower;
  const width=201*scale+chest*12+waist*(belly?6:soft?-8:-4)-skirt*(formal?15:7);
  const sy=y-(belly?(height-1-hem)*easeFit((y-180)/(height-180)):0)+(tee?12*(1-easeFit(y/400)):0);
  const sleeveY=tee?sy+24*easeFit(y/150)*(1-easeFit((y-260)/100)):y;
  const inset=tee?(belly?40:64)*easeFit(y/180):10*shoulder;
  for(let side=0;side<2;side++){
   const sign=side?1:-1,shift=sign*(cuffs?.[side]?.shift??(belly&&!tee?sign*20:0))*bend;
   const joint=Math.max(width+30,260+shift),outer=380+shift-inset;
   for(let j=0;j<Math.min(mid,outer);j++){
    const r=j+.5,u=Math.min(1,r/width),edge=easeFit((r-width)/(joint-width));
    // The front projects towards the camera. Curved hems and darts follow it.
    const wrap=u*(1-(belly?.105:.065)*(1-u*u));
    const radius=r<=width?201*wrap:r<joint?201+59*(r-width)/(joint-width):260+120*(r-joint)/(outer-joint);
    // Below the cuffs only the front panel continues over the belly.
    if(y>=540&&radius>=220&&!tee)continue;
    const sx=379.5+sign*radius;
    const drop=(belly?10:soft?9:5)*lower*u*u+chest*(1-u*u)*5
      +sign*u*chest*4+(formal?Math.sin(u*3.14)*4*waist:0);
    const v=sy+(sleeveY-sy)*edge+drop*(1-edge);
    if(v<0||v>=540||sx<0||sx>=759)continue;
    const ix=sx|0,iy=v|0,fx=sx-ix,fy=v-iy,p=(iy*760+ix)*4,q=iy===539?p:p+3040;
    const a=src[p+3]*(1-fx)*(1-fy),b=src[p+7]*fx*(1-fy),h=src[q+3]*(1-fx)*fy,k=src[q+7]*fx*fy;
    const alpha=a+b+h+k;if(alpha<1)continue;
    const idx=4*(y*layer.width+mid+(side?j:-1-j));
    const sleeve=(r-joint)/(outer-joint),roll=1-4*(sleeve-.5)*(sleeve-.5);
    const light=(1-edge)*(1.02+.085*chest+.06*waist-.29*u*u-.10*sign*u-.21*easeFit((t-.83)/.17))
      +edge*(.75+.31*roll-.045*sign);
    d[idx+3]=alpha;
    for(let n=0;n<3;n++)d[idx+n]=(a*src[p+n]+b*src[p+4+n]+h*src[q+n]+k*src[q+4+n])*light/alpha;
   }
  }
 }
 ctx.putImageData(out,0,0);
 x.drawImage(layer,380-mid,0);
}
function shadeTop(c,body){
 const belly=body==='bodyBelly',side=belly?244:body==='bodySlim'?177:205;
 fabricLight(c,380,46,153,100,'#1c0c06ba');
 fabricLight(c,345,133,170,98,'#fff6dc19');
 for(const s of [-1,1]){
  fabricLight(c,380+s*side,208,69,166,'#150c0b80');
  fabricLight(c,380+s*305,310,88,45,'#190f0c4a');
 }
 if(belly)fabricLight(c,353,411,223,135,'#fff2dc1d');
}
function fittedTankTopArt(look){
 const image=wardrobeImage('suit',look.suit),base=wardrobeImage('body',look.body);if(!image?.naturalWidth||!base?.naturalWidth)return null;
 const key='fitted-tank-top-v5:'+Number(!!tailoringData)+look.body+':'+look.suit;if(wardrobeCrops.has(key))return wardrobeCrops.get(key);
 const layer=document.createElement('canvas');layer.width=760;layer.height=look.body==='bodyBelly'?600:540;const c=layer.getContext('2d');
 c.drawImage(base,132,220,760,layer.height,0,0,760,layer.height);
 // Base underwear stays behind the selected trousers, never on top of them.
 const underwearTop=look.body==='bodyBelly'?530:410;
 c.clearRect(look.body==='bodyBelly'?100:180,underwearTop,look.body==='bodyBelly'?560:400,layer.height-underwearTop);
 const baseFit=fittedTankFrames[look.body]||fittedTankFrames.bodyNormal,fit=look.body==='bodyBelly'?{...baseFit,height:baseFit.height-20}:baseFit,art=fittedTankPanel(image,look.body);
 const taper={bodySlim:.20,bodyNormal:.20,bodyBelly:0}[look.body]??.20;
 for(let row=0;row<fit.height;row++){
  // The strap ends follow the actual shoulder silhouette, with no exposed gap or floating fabric.
  c.globalCompositeOperation=row<150?'source-atop':'source-over';
  const t=row/(fit.height-1),u=Math.max(0,Math.min(1,(t-.52)/.48)),hem=Math.max(0,Math.min(1,(t-.72)/.28));
  const width=fit.width*(1-taper*u*u*(3-2*u))*(look.body==='bodyBelly'?1+.12*u-.14*hem*hem*(3-2*hem):1);
  c.drawImage(art,0,row*art.height/fit.height,art.width,art.height/fit.height,fit.x-132+(fit.width-width)/2,fit.y-220+row,width,1.15);
 }
 shadeTop(c,look.body);
 dressSleeves(layer,57,look.body==='bodyBelly'?2:look.body==='bodySlim'?0:1,true);
 wardrobeCrops.set(key,layer);return layer;
}
// Each physique has one continuous base; clothing only covers that same anatomy.
function bodyTopArt(top,look){
 if(fittedTankIds.has(look.suit))return fittedTankTopArt(look);
 if(!top||look.suit==='none')return null;
 const body=fashionArt('body',look.body);if(!body)return null;
 const key='body-top-v11:'+Number(!!tailoringData)+(sleeveSheet?.naturalWidth||0)+':'+look.body+':'+look.suit;if(wardrobeCrops.has(key))return wardrobeCrops.get(key);
 const layer=document.createElement('canvas'),padding=/(Tank|Tee)$/.test(look.suit)?0:48;
 layer.width=760+padding*2;layer.height=look.body==='bodyBelly'?600:540;
 const x=layer.getContext('2d');x.translate(padding,0);
 if(!padding){const base=wardrobeImage('body',look.body);x.drawImage(base,132,220,760,layer.height,0,0,760,layer.height);}
 if(look.body==='bodyBelly'&&look.suit.endsWith('Tee'))x.clearRect(100,530,560,70);
 const cloth=document.createElement('canvas');cloth.width=760;cloth.height=540;const g=cloth.getContext('2d');g.drawImage(top,0,0,760,540);
 const tank=look.suit.endsWith('Tank'),tee=look.suit.endsWith('Tee');
 const cuffs=padding?sleeveOpenings(g,look):null;
 if(cuffs)layer._cuffs=cuffs;
 // Keep exposed arms, but never paste the base boxer waistband over fitted trousers.
 if(tank&&look.body==='bodySlim')x.clearRect(180,460,400,80);
 if(tank||tee){
  // Discard photographed arms and neck from the item; the selected base supplies them.
  g.globalCompositeOperation='destination-in';g.beginPath();
  if(tank){
   g.moveTo(258,0);g.lineTo(502,0);g.bezierCurveTo(505,64,541,112,566,151);
   g.bezierCurveTo(550,210,549,300,555,351);g.quadraticCurveTo(559,455,570,540);
   g.lineTo(190,540);g.quadraticCurveTo(201,455,205,351);
   g.bezierCurveTo(211,300,210,210,194,151);g.bezierCurveTo(219,112,255,64,258,0);
  }else{
   g.moveTo(190,0);g.lineTo(570,0);g.quadraticCurveTo(666,96,745,243);
   g.lineTo(608,286);g.quadraticCurveTo(578,335,585,394);g.lineTo(623,540);
   g.lineTo(137,540);g.lineTo(175,394);g.quadraticCurveTo(182,335,152,286);
   g.lineTo(15,243);g.quadraticCurveTo(94,96,190,0);
  }
  g.closePath();g.fill();
  g.globalCompositeOperation='destination-out';g.beginPath();g.moveTo(275,0);g.lineTo(485,0);
  g.bezierCurveTo(479,tank?62:28,455,tank?100:42,380,tank?100:42);
  g.bezierCurveTo(305,tank?100:42,281,tank?62:28,275,0);g.closePath();g.fill();g.globalCompositeOperation='source-over';
  if(tee){g.clearRect(0,290,130,250);g.clearRect(630,290,130,250);}
 }
 tailorFront(g,x,look,cuffs,look.body==='bodyBelly'&&tee?580:layer.height,tee,tank);
 shadeTop(x,look.body);
 {
  const item=atelierRecipes.findIndex(o=>o?.pieces?.suit===look.suit);
  dressSleeves(layer,tank?57:tee?71:item<0?1:item,look.body==='bodyBelly'?2:look.body==='bodySlim'?0:1,true);
 }
 wardrobeCrops.set(key,layer);return layer;
}
// The small club jackets have a binary cutout. Antialias the outer few pixels
// once per garment layer, leaving the fabric, seams and cuff details sharp.
function smoothSleeveEdges(cloth){
 const patch=cloth.getImageData(0,390,760,150),p=patch.data,source=p.slice();
 const row=760*4;
 for(const start of [3,602])for(let y=3;y<147;y++)for(let x=start;x<start+155;x++){
  const i=y*row+x*4,alpha=source[i+3];
  if((alpha===0||alpha===255)&&source[i+3-3*row]===alpha&&source[i+3+3*row]===alpha&&
     source[i+3-12]===alpha&&source[i+3+12]===alpha)continue;
  let a=0,r=0,g=0,b=0;
  for(let dy=-3;dy<=3;dy++)for(let dx=-3;dx<=3;dx++){
   const j=i+dy*row+dx*4,w=source[j+3];
   a+=w;r+=source[j]*w;g+=source[j+1]*w;b+=source[j+2]*w;
  }
  p[i+3]=(a/49-127.5)*3+127.5;
  if(alpha<128&&p[i+3]){p[i]=r/a;p[i+1]=g/a;p[i+2]=b/a}
 }
 cloth.putImageData(patch,0,390);
}
// Measure just the outer sleeve. A second opaque run can be a pocket or a lapel.
function sleeveOpenings(cloth,look){
 if(look.suit.startsWith('club_'))smoothSleeveEdges(cloth);
 const pixels=cloth.getImageData(0,420,760,120).data;
 return [0,1].map(side=>{
  const solid=(i,y)=>pixels[(y*760+(side?759-i:i))*4+3]>150;
  let bottom=119;
  for(;bottom>=20;bottom--){
   let coverage=0;
   for(let i=0;i<130;i++)if(solid(i,bottom))coverage++;
   if(coverage>=16)break;
  }
  if(bottom<20)return null;
  let left=0,right=0;
  while(right<155){
   while(right<155&&!solid(right,bottom-14))right++;
   left=right;
   while(right<155&&solid(right,bottom-14))right++;
   if(right-left>=32)break;
  }
  if(right-left<32)return null;
  const mid=(left+right)>>1,half=(right-left)/2;
  const edge=i=>{let y=bottom;while(y>bottom-24&&!solid(i,y))y--;return y};
  const tilt=Math.max(-.19,Math.min(.19,(edge(mid+20)-edge(mid-20))/40));
  const hem=640+bottom;
  const depth=look.suit==='sovietShearling'?32:
   ['gucciRomaJacket','balenciagaUrbanHoodie','pradaReNylonJacket'].includes(look.suit)?10:
   look.suit.startsWith('club_')||look.suit.startsWith('outfit_')?26:19;
  // Anchor the cloth to the same wrist used by bracelets, rings and watches.
  const fit=characterHandFit(look.body,0);
  const target=fit.x+fit.width*.45+Math.max(0,741-hem)*.26;
  const shift=Math.round(target-132-mid);
  const center=132+mid+shift;
  return {x:side?1024-center:center,y:hem-depth,half:half*.83,depth,
   tone:Array.from(cloth.getImageData(side?759-mid:mid,420+bottom-18,1,1).data.slice(0,3)),shift:side?-shift:shift,tilt:side?-tilt:tilt};
 });
}
const pantsWaistSpans=new WeakMap();
function pantsWaistSpan(art){
 if(pantsWaistSpans.has(art))return pantsWaistSpans.get(art);
 const canvas=document.createElement('canvas');canvas.width=art.width;canvas.height=art.height;const x=canvas.getContext('2d',{willReadFrequently:true});x.drawImage(art,0,0);const pixels=x.getImageData(0,0,canvas.width,canvas.height).data;let left=canvas.width,right=-1;
 for(let y=0;y<Math.ceil(canvas.height*.12);y++)for(let col=0;col<canvas.width;col++)if(pixels[(y*canvas.width+col)*4+3]>80){left=Math.min(left,col);right=Math.max(right,col);}
 const span=right>=left?(right-left+1)/canvas.width:1;pantsWaistSpans.set(art,span);return span;
}
function trouserLegWidth(look){if(look.pants?.startsWith('final_'))return 486;return ['gucciGGpants','gucciRomaPants'].includes(look.pants)?476:['navyPinstripe','navyBusinessPants','charcoalBusinessPants'].includes(look.pants)?490:536;}
// Summer shorts include the old model's knees. Clip the fabric at its stitched hem.
const shortsFabricCache=new WeakMap();
function shortsFabric(art,id){
 if(shortsFabricCache.has(art))return shortsFabricCache.get(art);
 const fabric=document.createElement('canvas');
 fabric.width=art.naturalWidth||art.width;
 fabric.height=art.naturalHeight||art.height;
 const ctx=fabric.getContext('2d');
 ctx.scale(fabric.width/260,fabric.height/328);
 const hem=id==='oceanShorts'?191:id==='flamingoShorts'?194:193;
 ctx.beginPath();
 ctx.moveTo(0,0);ctx.lineTo(260,0);ctx.lineTo(260,174);
 ctx.quadraticCurveTo(219,hem-1,154,hem);
 ctx.lineTo(100,hem);ctx.quadraticCurveTo(44,hem-2,0,174);
 ctx.closePath();ctx.clip();ctx.drawImage(art,0,0,260,328);
 shortsFabricCache.set(art,fabric);
 return fabric;
}
function paintFittedPants(c,art,look,waistY,height,sourceFraction=1){
 const slim=look.body==='bodySlim',belly=look.body==='bodyBelly',short=sourceFraction<1;
 const formal=/Business|Pinstripe|final_|Linen|wool/.test(look.pants);
 const desired=slim?343:belly?416:380;
 const waistWidth=desired/pantsWaistSpan(art),sourceHeight=art.height*sourceFraction,legWidth=trouserLegWidth(look);
 const thigh=slim?-.055:belly?.048:-.012;
 const denim=/denim|jeans|cargo/i.test(look.pants);
 for(let row=0;row<height;row++){
  const t=row/height,blend=easeFit(row/Math.min(337,height*.78));
  const knee=short?0:easeFit((t-.3)/.32)*(1-easeFit((t-.62)/.35));
  const width=(waistWidth+(legWidth-waistWidth)*blend)*(1+thigh*Math.sin(Math.PI*t)-(formal?.021:.042)*knee);
  // A little fabric gathers just above the shoe. Keep both ankle axes fixed.
  const gather=short?0:Math.sin((t-.8)*36)*easeFit((t-.77)/.12)*(1-easeFit((t-.89)/.11));
  const w=width*(1+.013*gather);
  c.drawImage(art,0,(row+1.6*gather)*sourceHeight/height,art.width,sourceHeight/height,514-w/2,waistY+row,w,1.15);
 }
 if(cutPairs.has(look.suit+'/'+look.pants)){
  const color=tailoringPalette[look.suit];
  const strength=/final_miami|navyPinstripe|brownLeather|Shorts/.test(look.pants)?.53:/outfit_/.test(look.pants)?.16:.32;
  toneCloth(c,color,strength);
 }
 const ankles=short?[376,652]:trouserAnkles(art,look);
 for(const side of [0,1]){
  const dir=side?1:-1,half=desired/4,axis=514+dir*half;
  c.save();c.globalCompositeOperation='source-atop';
  c.beginPath();c.rect(side?514:0,waistY,514,height+1);c.clip();
  c.transform(1,0,(ankles[side]-axis)/height,1,axis,waistY);
  const g=c.createLinearGradient(-half*1.12,0,half*1.12,0);
  for(const [t,col] of [[0,'#100c0b59'],[.22,'#140c0909'],[.38,'#fffae91a'],[.59,'#fffae900'],[1,'#0e080867']])g.addColorStop(t,col);
  c.fillStyle=g;c.fillRect(-350,0,700,height+1);
  if(formal){
   const crease=c.createLinearGradient(-14,0,13,0);
   crease.addColorStop(0,'transparent');crease.addColorStop(.45,'#fff8df18');
   crease.addColorStop(.52,'#100d1022');crease.addColorStop(1,'transparent');
   c.fillStyle=crease;c.fillRect(-14,height*.21,27,height*.77);
  }
  // Curved hems and tension lines are local to each leg, clipped to cloth.
  c.save();c.beginPath();c.rect(-half,0,2*half,height);c.clip();
  const fold=(y,slant,depth,strength)=>{
   const p=new Path2D();p.moveTo(-half*.87,y-slant);p.quadraticCurveTo(-half*.1,y+depth,half*.89,y+slant);
   c.lineCap='round';c.lineWidth=short?2.1:3.1;
   c.strokeStyle='rgba(12,7,3,'+strength+')';c.stroke(p);
   c.save();c.translate(0,-2.3);c.lineWidth=1.2;c.strokeStyle='rgba(255,235,214,'+strength*.8+')';c.stroke(p);c.restore();
  };
  if(short)fold(height-13,dir*2,8,.35);
  else{
   fold(height*.54,dir*7,-9,formal?.08:.17);
   fold(height*.59,-dir*6,7,formal?.06:.12);
   fold(height*.94,dir*4,-5,.18);
  }
  if(denim||short){
   c.strokeStyle='#e2b47b77';c.lineWidth=1;c.setLineDash([3,3]);
   c.beginPath();c.moveTo(dir*half*.73,15);c.quadraticCurveTo(dir*half*.95,height*.3,dir*half*.71,height-8);c.stroke();
  }
  c.restore();
  if(!short){
   fabricLight(c,-14,height*.56,half,65,'#fff6dd19');
   fabricLight(c,10,height*.65,half,43,'#160d0936');
   fabricLight(c,0,height,half*1.5,50,'#110e0e46');
  }
  c.restore();
 }
 fabricLight(c,514,waistY+135,62,149,'#170c0b53');
}
// Cast the actual outline only onto existing fabric or skin. A shadow drawn
// behind an opaque shoe cannot darken its tongue.
function overlapShadow(c,layer,x,y,top,bottom){
 c.save();c.beginPath();c.rect(212,top,600,bottom-top);c.clip();
 c.globalCompositeOperation='source-atop';c.shadowColor='#100909a6';
 c.shadowOffsetY=9;c.shadowBlur=14;c.drawImage(layer,x,y);c.restore();
}
const trouserHemCenters=new WeakMap();
function trouserAnkles(art,look){
 let centers=trouserHemCenters.get(art);if(!centers){const cv=document.createElement('canvas');cv.width=art.width;cv.height=art.height;const x=cv.getContext('2d',{willReadFrequently:true});x.drawImage(art,0,0);const p=x.getImageData(0,0,cv.width,cv.height).data;centers=[0,1].map(side=>{let sum=0,count=0;for(let y=Math.floor(cv.height*.9);y<cv.height;y++)for(let xx=Math.floor(side*cv.width/2);xx<(side+1)*cv.width/2;xx++)if(p[(y*cv.width+xx)*4+3]>80){sum+=xx;count++;}return count?sum/count/cv.width:side?.75:.25;});trouserHemCenters.set(art,centers);}
 const width=trouserLegWidth(look);return centers.map(center=>514+(center-.5)*width);
}
// Inner rim and tongue on the right shoe, normalized to a 180 x 300 sprite.
const shoeOpenings={
 ivoryLow:[14,67,48,21,86,32],greenCourt:[12,67,48,27,90,39],
 blackOxford:[18,65,56,35,108,52],burgundyBrogue:[21,63,56,36,108,52],
 brownLoafers:[20,99,47,39,120,82],redMoccasins:[21,98,51,43,119,84],
 desertSand:[23,26,47,62,101,28],retroRunner:[19,61,65,30,87,36],
 silverTech:[16,60,55,26,94,41],lvTrainer:[28,45,58,14,104,26],
 nikeAirForceWhite:[29,55,67,30,116,42],nikeDunkPanda:[24,64,61,28,122,44],
 gucciAce:[32,63,64,34,120,58],balenciagaTrack:[26,77,64,37,116,70],
 pradaAmericaCup:[23,69,62,29,116,52]
};
function clipShoeFront(c,rim,side,left,top,width,height){
 const [x,y,cx,cy,end,ey]=rim;
 c.save();
 c.translate(left+(side?0:width),top);
 c.scale((side?1:-1)*width/180,height/300);
 c.beginPath();
 c.moveTo(-2,-2);c.lineTo(x+5,-2);c.quadraticCurveTo(x-3,y*.8,x,y);
 c.quadraticCurveTo(cx,cy,end,ey);
 c.lineTo(end-8,-2);c.lineTo(182,-2);c.lineTo(182,302);c.lineTo(-2,302);
 c.closePath();c.restore();c.clip();
}
function garmentWaist(look){
 const belly=look.body==='bodyBelly';
 if(look.suit==='none')return belly?760:640;
 if(belly)return /(Tank|Tee)$/.test(look.suit)?750:780;
 return summerPieces[look.suit]&&look.suit.endsWith('Tank')?720:690;
}
function paintFashion(c,image,look,standing){
 if(!standing)return;
 c.save();c.scale(c.canvas.width/1024,image.naturalHeight/1536);
 const erase=(points)=>{c.save();c.globalCompositeOperation='destination-out';c.beginPath();points.forEach(([x,y],n)=>n?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill();c.restore();};
 const pants=fashionArt('pants',look.pants),top=bodyTopArt(fashionArt('suit',look.suit),look),shoes=fashionArt('shoes',look.shoes),shoeBase=eveningCuts[look.shoes]|| (look.shoes?.startsWith('final_')?'blackOxford':look.shoes==='classic'?'ivoryLow':rewardFashionModels.shoes[look.shoes]||seasonalItems.get('shoes:'+look.shoes)?.base||look.shoes);
 const waistY=garmentWaist(look);
 const highBoot=['combatBlack','hikingBrown','canvasHigh','suedeChelsea','jordanBlackToe','jordanChicago','valenki'].includes(shoeBase),lowShoe=['blackOxford','brownLoafers','redMoccasins','burgundyBrogue','ivoryLow','greenCourt','nikeAirForceWhite','nikeDunkPanda','gucciAce','pradaAmericaCup'].includes(shoeBase);
 const angledSneaker=['nikeAirForceWhite','nikeDunkPanda','jordanChicago','gucciAce','balenciagaTrack','pradaAmericaCup'].includes(shoeBase);
 const dressShoe=['blackOxford','brownLoafers','redMoccasins','burgundyBrogue'].includes(shoeBase);
 const themedShoe=themedPieces.get(look.shoes)?.outfit;
 const shoeHeight=(themedShoe?({fisherman:275,bath:150,garden:180,space:265,enduro:300}[themedShoe]):shoeBase==='valenki'?198:highBoot?238:lowShoe?196:216)*(angledSneaker?1.08:1),jeans=['indigoJeans','washedJeans','blackDenim'].includes(look.pants),bottom=(themedShoe?1511-shoeHeight+45:shoes?(shoeBase==='valenki'?1352:highBoot?1312:lowShoe?1356:1338):1322)+(jeans?(shoes&&highBoot&&shoeBase!=='valenki'?36:12):['navyPinstripe','navyBusinessPants','charcoalBusinessPants'].includes(look.pants)?(shoes&&highBoot&&shoeBase!=='valenki'?42:20):0);
 if(top)c.clearRect(112,/(Tank|Tee)$/.test(look.suit)?220:200,800,/(Tank|Tee)$/.test(look.suit)?540:560);
 const cuffs=top?._cuffs;
 const replace=!!handTexture(1)?.naturalWidth||cuffs||look.gloves&&look.gloves!=='none';
 if(replace){
  const width=look.body==='bodyBelly'?260:292;
  c.clearRect(0,728,width,232);c.clearRect(1024-width,728,width,232);
 }
 if(top&&look.pants==='boxers')c.drawImage(image,300*image.naturalWidth/1024,640*image.naturalHeight/1536,420*image.naturalWidth/1024,215*image.naturalHeight/1536,300,640,420,215);
 // Clear only the waist: the wider rectangle cut through both bare arms.
 if(fittedTankIds.has(look.suit)&&pants&&look.body!=='bodyBelly')c.clearRect(312,630,400,200);
 if(pants&&look.body==='bodyBelly'&&/(Tank|Tee)$/.test(look.suit))c.clearRect(250,774,524,86);
 if(pants){const hem=['sandShorts','oceanShorts','flamingoShorts'].includes(look.pants)?1020:1295;erase([[254,waistY+16],[770,waistY+16],[806,hem],[218,hem]]);}
 const longPants=pants&&!['sandShorts','oceanShorts','flamingoShorts'].includes(look.pants);
 const shoeTop=1511-shoeHeight;
 const ankles=longPants?trouserAnkles(pants,look):[346,678];
 if(shoes)c.clearRect(120,longPants?Math.min(1295,shoeTop):shoeTop-76,784,1536);
 // Keep knees and calves in place. Only the section entering the collar tapers.
 if(shoes){for(const [n,foot]of footwearFit(shoes).entries()){
 const ankle=ankles[n],scale=shoeHeight/foot.height;
 const naturalWidth=foot.width*scale*(angledSneaker?1.10:1)*(shoeBase==='valenki'?1.55:dressShoe?1.25:1);
 const boot=shoeBase==='combatBlack'||shoeBase==='hikingBrown';
 const minWidth=(look.body==='bodyBelly'?146:132)+(boot?18:0);
 const width=Math.max(minWidth,Math.min(190,naturalWidth));
 const rim=shoeOpenings[shoeBase];
 const center=rim?(rim[0]+rim[4])/360:0;
 const axis=rim?(n?center:1-center):(foot.ankle-foot.left)/foot.width;
 const widthScale=width/foot.width,left=ankle-axis*width;
 if(!longPants||rim){
  const start=longPants?shoeTop:shoeTop-76,join=shoeTop+(rim?shoeHeight*.36:Math.min(42,shoeHeight*.20));
  const sx=image.naturalWidth/1024,sy=image.naturalHeight/1536;
  const openingRatio=rim ? (rim[4]-rim[0]+14)/180 : boot ? .48 : .55;
  const collar=Math.min(1,width*openingRatio/(look.body==='bodyBelly'?112:98));
  for(let y=start;y<join;y++){
   const t=Math.min(1,(y-shoeTop+76)/85),factor=1+(collar-1)*t*t*(3-2*t);
   const sourceY=Math.min(y,1364);
   c.drawImage(image,(ankle-136)*sx,sourceY*sy,272*sx,sy,ankle-136*factor,y,272*factor,1);
  }
 }
 c.save();c.globalCompositeOperation='destination-over';
 for(const [offset,spread,depth,opacity] of [[0,.82,21,.36],[0,.54,7,.82],[n?-12:12,.62,14,.32]]){
  c.save();c.translate(left+width*.5+offset,1510);c.scale(width*spread,depth);
  const ground=c.createRadialGradient(0,0,0,0,0,1);
  ground.addColorStop(0,'rgba(18,11,7,'+opacity+')');ground.addColorStop(1,'rgba(18,11,7,0)');
  c.fillStyle=ground;c.fillRect(-1,-1,2,2);c.restore();
 }
 c.restore();c.save();if(angledSneaker){c.translate(ankle,1511-shoeHeight+16);c.rotate((n?-1:1)*Math.PI/18);c.translate(-ankle,-(1511-shoeHeight+16));}if(shoeBase==='valenki'){for(let row=0;row<shoeHeight;row++){const t=row/shoeHeight,source=t<.62?t/.62*.72:.72+(t-.62)/.38*.28,f=Math.max(0,Math.min(1,(t-.55)/.45)),flare=1+.40*f*f*(3-2*f),rowWidth=width*flare,rowLeft=ankle-(foot.ankle-foot.left)*widthScale*flare;c.drawImage(shoes,foot.left,foot.top+source*(foot.height-1),foot.width,1,rowLeft,1511-shoeHeight+row,rowWidth,1.2);}}else {
 if(rim){
  c.save();
  c.globalCompositeOperation='source-atop';
  const shade=c.createLinearGradient(0,shoeTop-10,0,shoeTop+shoeHeight*.20);
  shade.addColorStop(0,'transparent');shade.addColorStop(1,'#13090499');
  c.fillStyle=shade;c.fillRect(ankle-width/2,shoeTop-10,width,shoeHeight*.38);
  c.restore();
  clipShoeFront(c,rim,n,left,shoeTop,width,shoeHeight);
 }
 c.drawImage(shoes,foot.left,foot.top,foot.width,foot.height,left,shoeTop,width,shoeHeight);
 fabricLight(c,left+width*.52,shoeTop+shoeHeight*.22,width*.64,shoeHeight*.30,'#120b095c');
 fabricLight(c,left+width*.43,shoeTop+shoeHeight*.71,width*.44,shoeHeight*.18,'#fffbe72c');
 fabricLight(c,left+width*.5,1510,width*.56,11,'#10080399');
 }c.restore();}}
 if(pants&&['sandShorts','oceanShorts','flamingoShorts'].includes(look.pants)){
  const fitted=document.createElement('canvas');fitted.width=1024;fitted.height=1536;paintFittedPants(fitted.getContext('2d'),shortsFabric(pants,look.pants),look,waistY,1079-waistY,.60);overlapShadow(c,fitted,0,0,975,1125);c.drawImage(fitted,0,0);
 }else if(pants){
  const height=bottom-waistY+(dressShoe?29:lowShoe?12:0);
  // Draw a single fitted silhouette; the old un-fitted shadow pass duplicated the hems.
  const fitted=document.createElement('canvas');fitted.width=1024;fitted.height=1536;
  paintFittedPants(fitted.getContext('2d'),pants,look,waistY,height);
  overlapShadow(c,fitted,0,0,waistY+height-45,waistY+height+56);
  c.drawImage(fitted,0,0);
 }
 // Tank tops sit below the neck and finish at the waistband; sleeves keep their existing registration.
 if(top){
  const paintTop=()=>{
   c.save();
   if(replace&&!cuffs){
    const width=look.body==='bodyBelly'?260:292;
    c.beginPath();c.rect(0,0,1024,728);c.rect(width,728,1024-2*width,140);c.clip();
   }
   c.drawImage(top,512-top.width/2,220,top.width,top.height);
   c.restore();
  };
  if(pants)overlapShadow(c,top,512-top.width/2,220,waistY,890);
  paintTop();c.save();c.beginPath();c.moveTo(375,0);c.lineTo(644,0);c.lineTo(682,222);c.quadraticCurveTo(634,280,568,295);c.lineTo(475,294);c.quadraticCurveTo(390,285,346,223);c.closePath();c.clip();if(look.helmet!=='none'){c.beginPath();c.rect(0,0,1024,220);c.clip();}else{
  // Restore the beard contour, not the old jacket collar underneath it.
  c.beginPath();c.moveTo(375,0);c.lineTo(644,0);c.lineTo(654,180);
  c.quadraticCurveTo(642,224,610,247);c.quadraticCurveTo(585,276,544,296);
  c.quadraticCurveTo(514,310,484,295);c.quadraticCurveTo(443,277,414,248);
  c.quadraticCurveTo(385,220,370,183);c.closePath();c.clip();
 }if(look.helmet!=='none')c.drawImage(image,0,0,1024,1536);else{c.drawImage(image,0,0,image.naturalWidth,image.naturalHeight*224/1536,0,0,1024,224);for(let y=224;y<270;y++){const t=Math.min(1,(y-224)/46);c.globalAlpha=1-t*t*(3-2*t);const half=142-64*t;c.drawImage(image,(512-half)*image.naturalWidth/1024,y*image.naturalHeight/1536,half*2*image.naturalWidth/1024,image.naturalHeight/1536,512-half,y,half*2,1);}}c.restore();}
 // Crew necks sit below the actual neck rather than across the beard.
 if(top&&['gucciWebCardigan','lvVarsity','jordanBrooklyn','balenciagaUrbanHoodie','stussyBasicTee','ralphPoloTee'].includes(look.suit)){c.save();c.beginPath();c.moveTo(423,215);c.lineTo(601,215);c.lineTo(595,268);c.bezierCurveTo(580,302,550,315,512,315);c.bezierCurveTo(474,315,444,302,429,268);c.closePath();c.clip();c.drawImage(image,0,0,1024,1536);c.restore();}
 c.restore();
 return cuffs;
}
// A single high-resolution hand is registered before jewelry at every zoom level.
function characterHandFit(body,side=1){
 const fit={bodySlim:{x:728,y:660,width:180},bodyNormal:{x:721,y:655,width:190},bodyBelly:{x:734,y:646,width:210}}[body]||{x:721,y:655,width:190};
 return {...fit,x:side?fit.x:1024-fit.x-fit.width,height:fit.width*1562/1007,mirrored:!side};
}
// Stage 7 uses the same full-resolution plate for relaxed hands and zoom.
function prepareZoomHand(){return loadPalm()}
function handTexture(scale){
 return scale>1&&palmImage?.naturalWidth?palmImage:wardrobeImages.get('summer-hand-detail-v3');
}
const handContourCache=new WeakMap();
function handContour(hand){
 let cached=handContourCache.get(hand);
 if(cached)return cached;
 const cv=document.createElement('canvas'),w=cv.width=hand.naturalWidth,h=cv.height=hand.naturalHeight;
 const cx=cv.getContext('2d',{willReadFrequently:true});cx.drawImage(hand,0,0);
 const pixels=cx.getImageData(0,0,w,h).data,left=[],right=[];
 let lo=.29,hi=.82;
 for(let y=0;y<h;y++){
  let l=0,r=w-1;
  while(l<w&&pixels[(y*w+l)*4+3]<=180)l++;
  while(r>l&&pixels[(y*w+r)*4+3]<=180)r--;
  if(r<=l)continue;
  if(y===Math.round(h*.37)){lo=l/w;hi=(r+1)/w}
  if(y%2===0){left.push([l/w,y/h]);right.push([(r+1)/w,y/h])}
 }
 cached={lo,hi,outline:left.concat(right.reverse())};
 handContourCache.set(hand,cached);
 return cached;
}
function characterJewelryFit(body,side=1,kind='watch'){
 const fit=characterHandFit(body,side),hand=wardrobeImage('summer-hand-detail-v3');
 if(kind==='ring')return {x:fit.x+fit.width*(side?.46:.54),y:fit.y+fit.height*.68,width:fit.width*.165,angle:side?.20:-.20};
 const {lo,hi}=hand?.naturalWidth?handContour(hand):{lo:.29,hi:.82};
 const center=(lo+hi)/2;
 return {x:fit.x+fit.width*(side?center:1-center)+(kind==='watch'?3:0),y:fit.y+fit.height*.37-(kind==='watch'?7:0),width:fit.width*(hi-lo),angle:side?-.22:.22};
}
function clipJewelryToHand(c,body,side=1){
 const hand=handTexture(c.getTransform().a);if(!hand?.naturalWidth)return;
 const fit=characterHandFit(body,side),{outline}=handContour(hand);
 c.beginPath();
 for(const [x,y]of outline)c.lineTo(fit.x+(fit.mirrored?1-x:x)*fit.width,fit.y+y*fit.height);
 c.closePath();c.clip();
}
// Only the front braid and clasp wrap round the wrist. The return strand
// is visible in the catalogue photograph, but belongs behind the hand.
function braceletFront(art,id){
 if(!['braceletMarina','braceletCircuit','braceletLagoon'].includes(id))return null;
 const key='bracelet-front:'+id;
 if(wardrobeCrops.has(key))return wardrobeCrops.get(key);
 const cv=document.createElement('canvas'),w=cv.width=art.width,h=cv.height=art.height;
 const x=cv.getContext('2d');x.scale(w,h);
 x.beginPath();
 if(id==='braceletLagoon'){
  x.moveTo(0,.35);x.quadraticCurveTo(.12,.48,.29,.47);x.lineTo(.71,.47);x.quadraticCurveTo(.88,.48,1,.35);
 }else if(id==='braceletMarina'){
  x.moveTo(0,.35);x.quadraticCurveTo(.12,.48,.28,.46);
  x.quadraticCurveTo(.5,.385,.72,.46);x.quadraticCurveTo(.88,.48,1,.35);
 }else{
  x.moveTo(0,.29);x.quadraticCurveTo(.5,.48,1,.29);
 }
 x.lineTo(1,1);x.lineTo(0,1);x.closePath();x.clip();
 x.drawImage(art,0,0,1,1);
 x.globalCompositeOperation='source-atop';
 const shade=x.createLinearGradient(0,0,1,0);
 shade.addColorStop(0,'#100d0bbb');shade.addColorStop(.24,'#100d0b00');
 shade.addColorStop(.76,'#100d0b00');shade.addColorStop(1,'#100d0bbb');
 x.fillStyle=shade;x.fillRect(0,0,1,1);
 wardrobeCrops.set(key,cv);
 return cv;
}
function paintBracelet(c,look,art,standing){
 const wrist=standing?characterJewelryFit(look.body,0,'bracelet'):null;
 const front=standing&&braceletFront(art,look.bracelet);
 const width=standing?(wrist.width+3)*1.10:91;
 const h=width*art.height/art.width;
 c.save();
 if(standing){
  clipJewelryToHand(c,look.body,0);
  c.globalCompositeOperation='source-atop';
  c.translate(wrist.x,wrist.y+(front?1:-14));c.rotate(-.12);
 }else{c.translate(320,705);c.rotate(.18)}
 const scale=Math.abs(c.getTransform().a);
 c.shadowColor='#170d09b0';c.shadowBlur=1.6*scale;c.shadowOffsetY=1.6*scale;
 if(front)c.drawImage(front,-width/2,-h*.7,width,h);
 else c.drawImage(art,0,art.height*.42,art.width,art.height*.58,-width/2,-h*.12,width,h*.58);
 c.restore();
}
function paintFittedRing(c,photo,fit,id,width,height){
 const studio=ringDesigns[id]?.[3]==='studio';
 const radius=fit.width*.537;
 // Curve the metal under the finger on both sides. A photograph has only
 // one visible shoulder, so the far edge needs a small section of shank.
 c.beginPath();c.moveTo(-radius*.93,-height*.55);
 c.quadraticCurveTo(-radius*1.10,0,-radius*.90,height*.56);
 c.lineTo(radius*.87,height*.56);c.quadraticCurveTo(radius*1.04,0,radius*.92,-height*.55);
 c.closePath();c.clip();
 if(studio){
  const metal=c.createLinearGradient(0,0,radius,0);
  const dark=id==='redJasper';
  metal.addColorStop(.26,'#1c1d20');metal.addColorStop(.63,dark?'#555456':'#a7a7a6');metal.addColorStop(1,'#111317');
  c.fillStyle=metal;c.beginPath();c.moveTo(0,-height*.38);
  c.lineTo(radius,-height*.30);c.lineTo(radius,height*.29);c.lineTo(0,height*.4);c.fill();
 }
 const scale=Math.abs(c.getTransform().a);
 c.shadowBlur=scale*.9;c.shadowOffsetY=scale*.9;
 c.transform(1,0,.065,.88,0,0);
 c.drawImage(photo,-width*(studio?.705:.70),-height/2,width,height);
}
// Composite the replacement over the finished clothes. Never erase the pants,
// pockets or sleeve to make room for a different hand or a pair of gloves.
function standingPalm(body,side){
 const fit=characterHandFit(body,side),dir=side?1:-1;
 return {center:fit.x+fit.width*(side?.55:.45),wrist:760,sx:fit.width*.00273,sy:(fit.y+fit.height-760)/434,dir};
}
function paintDetailedHands(c,image,look,standing,detailScale,cuffs){
 if(!standing)return;
 const hand=handTexture(detailScale);
 const gloves=look.gloves&&look.gloves!=='none'&&fashionArt('gloves',look.gloves);
 if(!hand?.naturalWidth&&!cuffs&&!gloves)return;
 c.save();c.scale(image.naturalWidth*detailScale/1024,image.naturalHeight*detailScale/1536);
 for(const side of [0,1]){
  const fit=characterHandFit(look.body,side),cuff=cuffs?.[side];
  c.save();
  if(gloves){c.beginPath();c.rect(0,0,1024,756);c.clip()}
  if(cuff){
   const {x,y,half,depth,tilt}=cuff;
   const lip=depth*.36;
   const center=fit.x+(side?.55:.45)*fit.width;
   // The wrist emerges through the opening, in front of its lower rim.
   c.beginPath();
   c.moveTo(x-half,y+lip-half*tilt);
   c.quadraticCurveTo(x,y-lip,x+half,y+lip+half*tilt);
   c.quadraticCurveTo(x+half,y+depth,center+fit.width*.25,764);
   c.lineTo(center+105,827);c.lineTo(center+105,970);
   c.lineTo(center-105,970);c.lineTo(center-105,827);
   c.lineTo(center-fit.width*.25,764);
   c.quadraticCurveTo(x-half,y+depth,x-half,y+lip-half*tilt);
   c.closePath();c.clip();
  }
  if(!gloves&&palmImage?.naturalWidth){
   relaxedHand(c,palmImage,standingPalm(look.body,side));
  }else if(hand?.naturalWidth){
   let texture=hand;
   if(!cuff){
    const key='forearm:'+look.body+':'+hand.naturalWidth;
    texture=wardrobeCrops.get(key);
    if(!texture){
     texture=document.createElement('canvas');texture.width=hand.naturalWidth;texture.height=hand.naturalHeight;
     const x=texture.getContext('2d');x.drawImage(hand,0,0);
     x.globalCompositeOperation='destination-in';
     const fade=x.createLinearGradient(0,(687-fit.y)*texture.height/fit.height,0,(726-fit.y)*texture.height/fit.height);
     fade.addColorStop(0,'transparent');fade.addColorStop(1,'black');x.fillStyle=fade;
     x.fillRect(0,0,texture.width,texture.height);
     wardrobeCrops.set(key,texture);
    }
   }
   c.save();
   if(fit.mirrored){c.translate(fit.x+fit.width,fit.y);c.scale(-1,1)}
   else c.translate(fit.x,fit.y);
   c.drawImage(texture,0,0,fit.width,fit.height);c.restore();
  }else if(cuff)c.drawImage(image,0,0,1024,1536);
  if(cuff){
   c.translate(cuff.x,cuff.y);c.rotate(Math.atan(cuff.tilt));
   const shadow=c.createLinearGradient(0,0,0,cuff.depth+8);
   shadow.addColorStop(0,'#110803a6');shadow.addColorStop(.55,'#1c100841');shadow.addColorStop(1,'#11080300');
   c.globalCompositeOperation='source-atop';c.fillStyle=shadow;c.fillRect(-65,-12,130,cuff.depth+22);
  }
  c.restore();
 }
 c.restore();
}
function spectacle(c,art,x,y,w,h){
 // Preserve the clear lens openings and give only the frame a lower edge.
 c.save();c.globalAlpha=.46;c.filter='brightness(.45)';c.drawImage(art,x,y+h*.035,w,h);c.restore();
 c.drawImage(art,x,y,w,h);
}
function paintCharacterGlasses(c,image,look,standing,detailScale=1){
c.save();c.scale(c.canvas.width/(standing?1024:1179),image.naturalHeight*detailScale/(standing?1536:1334));
const glasses=fashionArt('glasses',look.glasses);if(glasses&&look.hat!=='outfit_space_hat'&&(look.helmet==='none'||look.visor!=='closed')){c.save();const enduroGoggles=standing&&look.hat==='outfit_enduro_hat'&&look.glasses==='outfit_enduro_glasses';c.translate(standing?(enduroGoggles?512:518):399,standing?(enduroGoggles?95:123):127);if(!standing)c.rotate(-.22);const frameWidth={final_miami_glasses:220,final_emir_glasses:222,sportMirror:207,aviatorGold:211,wayfarerBlack:212,roundGold:193,rimlessSilver:207,tortoise:209,ovalBlack:200,browline:211}[look.glasses]||180,scale=enduroGoggles?Math.min(280/glasses.width,145/glasses.height):Math.min(frameWidth/glasses.width,77/glasses.height)*.88,w=glasses.width*scale,h=glasses.height*scale;c.shadowColor='#160b0699';c.shadowBlur=3;c.shadowOffsetY=3;spectacle(c,glasses,-w/2,-h/2,w,h);c.restore();}c.restore();
}
// Wrap the strap around the waist but preserve the front plate and engraving.
function fittedBelt(c,art,width,y,champion,belly){
 const height=width*(champion?.30:.15),curve=belly?27:16;
 const cv=document.createElement('canvas');cv.width=width;cv.height=Math.ceil(height+curve);
 const x=cv.getContext('2d');
 for(let i=0;i<width;i++){
  const u=(i+.5)*2/width-1,t=Math.max(0,(Math.abs(u)-.24)/.76);
  const sx=(1+u*(.93+.07*u*u))*art.width/2;
  x.drawImage(art,Math.max(0,sx-art.width/width*.5),0,art.width/width,art.height,i,curve*(1-t*t),1.1,height*(1-.12*t*t));
 }
 x.globalCompositeOperation='source-atop';
 const shade=x.createLinearGradient(0,0,width,0);
 shade.addColorStop(0,'#100703a0');shade.addColorStop(.33,'transparent');
 shade.addColorStop(.64,'transparent');shade.addColorStop(1,'#100703bd');
 x.fillStyle=shade;x.fillRect(0,0,width,cv.height);
 c.save();c.shadowColor='#09070599';c.shadowBlur=6;c.shadowOffsetY=5;
 c.drawImage(cv,512-width/2,y-curve*.66-(champion?height/4:0));c.restore();
}
function paintAccessories(c,image,look,standing,detailScale=1){c.save();c.scale(image.naturalWidth*detailScale/(standing?1024:1179),image.naturalHeight*detailScale/(standing?1536:1334));if(standing&&look.belt&&look.belt!=='none'){const b=beltArt(look.belt);const width=look.body==='bodyBelly'?430:look.body==='bodyNormal'?366:328;
 const y=themedPieces.get(look.suit)?.outfit==='bath'?515:garmentWaist(look)+26-width*.075;
 if(b)fittedBelt(c,b,width,y,look.belt==='yearChampion',look.body==='bodyBelly');
 }if(standing&&look.gloves&&look.gloves!=='none'){
 const gloves=fashionArt('gloves',look.gloves);
 if(gloves){for(const [side,part]of footwearFit(gloves).entries()){
  const wrist=side?(look.body==='bodyBelly'?846:826):(look.body==='bodyBelly'?180:201),height=204,scale=height/part.height;
  c.save();c.translate(wrist,735);c.shadowColor='#1b090688';c.shadowBlur=5;c.shadowOffsetY=4;c.rotate(side?-.06:.06);c.drawImage(gloves,part.left,part.top,part.width,part.height,-(part.ankle-part.left)*scale,0,part.width*scale,height);c.restore();
 }}
}
if(standing&&!look.atelier&&palmImage?.naturalWidth&&(!look.gloves||look.gloves==='none')){
 for(const side of [0,1])wearMetal(c,look,side,standingPalm(look.body,side));
 look={...look,watch:'none',bracelet:'none',ring:'none'};
}
const watch=fashionArt('watch',look.watch);const wornWatch=standing&&look.watch!=='none'&&(!themedPieces.has(look.watch)||fittedOutfitWatches.has(look.watch))?wardrobeImage(wornWatchSource(look.watch)):null;if(wornWatch?.naturalWidth){c.save();clipJewelryToHand(c,look.body);c.globalCompositeOperation='source-atop';if(look.watch==='carbonChrono'){c.shadowColor='#130c0790';c.shadowBlur=1.1;c.shadowOffsetY=1;}const fit=characterJewelryFit(look.body);const ww=fit.width*1.08,wh=ww*wornWatch.naturalHeight/wornWatch.naturalWidth;c.translate(fit.x,fit.y);// Preserve the worn perspective of the original watch artwork.
c.rotate(.10);c.shadowColor='#160c0880';c.shadowBlur=1.5;c.shadowOffsetY=1.5;c.drawImage(wornWatch,-ww/2,-wh/2,ww,wh);c.restore();}else if(watch){c.save();const wrist=standing?characterJewelryFit(look.body):{x:978,y:434,angle:-.35,width:68};c.translate(wrist.x,wrist.y);c.rotate(wrist.angle);c.transform(1,-.09,.08,.83,0,0);
const leather=['roseDress','bronzePilot','squareDress'].includes(look.watch),gold=['goldClassic','rolexDayDate','royalSkeleton'].includes(look.watch)||themedPieces.get(look.watch)?.outfit==='bath',half=wrist.width/2;
c.save();c.beginPath();c.moveTo(-half,0);c.quadraticCurveTo(0,-15,half,0);c.quadraticCurveTo(half+1,7,half-4,14);c.quadraticCurveTo(0,1,-half+4,14);c.quadraticCurveTo(-half-1,7,-half,0);c.closePath();c.shadowColor='#100803b0';c.shadowBlur=1.8;c.shadowOffsetY=1.5;const bandShade=c.createLinearGradient(-half,0,half,0);for(const [at,col]of leather?[[0,'#160d09'],[.22,'#493025'],[.45,'#735141'],[.7,'#42291e'],[1,'#130b08']]:[[0,gold?'#51401b':'#3d4449'],[.22,gold?'#d3ad61':'#aeb9bf'],[.47,gold?'#f1d693':'#e3e9ed'],[.72,gold?'#ae843b':'#8a969e'],[1,gold?'#493417':'#333b40']])bandShade.addColorStop(at,col);c.fillStyle=bandShade;c.fill();c.shadowBlur=0;c.clip();
const themeWatch=themedPieces.get(look.watch)?.outfit;if(themeWatch&&themeWatch!=='bath'){c.fillStyle={space:'#d7d9d4',enduro:'#22292b',fisherman:'#4d5942',garden:'#75533a'}[themeWatch];c.fill();}
if(leather){c.strokeStyle='#ac806170';c.lineWidth=.45;c.setLineDash([1.6,1.1]);for(const y of [-5,6]){c.beginPath();c.moveTo(-half,y+4);c.quadraticCurveTo(0,y-3,half,y+4);c.stroke();}c.setLineDash([]);}else{for(let x=-half+3;x<half;x+=4.2){c.strokeStyle='#18202b70';c.lineWidth=.65;c.beginPath();c.moveTo(x,-12);c.lineTo(x-1.2,12);c.stroke();c.strokeStyle='#ffffff55';c.lineWidth=.35;c.beginPath();c.moveTo(x+.8,-12);c.lineTo(x-.4,12);c.stroke();}c.strokeStyle='#202a3460';c.lineWidth=.5;for(const y of [-3,3]){c.beginPath();c.moveTo(-half,y+3);c.quadraticCurveTo(0,y-3,half,y+3);c.stroke();}}
c.restore();c.shadowColor='#130b08b0';c.shadowBlur=1.3;c.shadowOffsetY=1;c.drawImage(watch,0,watch.height*.16,watch.width,watch.height*.63,-18,-20,36,40);c.restore();}if(look.bracelet&&look.bracelet!=='none'){
 const art=fashionArt('bracelet',look.bracelet);
 if(art)paintBracelet(c,look,art,standing);
 }if(look.ring&&look.ring!=='none'&&(!look.gloves||look.gloves==='none')){const photo=wardrobeImage('summer-ring-photo-'+look.ring+'-v2');const fit=standing?characterJewelryFit(look.body,1,'ring'):{x:1027,y:474,angle:-.45,width:38};if(standing&&!photo?.naturalWidth){const silver=['spade','club','diamond','studio'].includes(ringDesigns[look.ring]?.[3]);c.save();c.translate(fit.x,fit.y);c.rotate(fit.angle);c.globalCompositeOperation='source-atop';const metal=c.createLinearGradient(-fit.width/2,0,fit.width/2,0);[[0,silver?'#404e58':'#654214'],[.22,silver?'#a7b6c1':'#c89d46'],[.52,silver?'#eef4f8':'#f8dda0'],[.82,silver?'#8a9da9':'#c09137'],[1,silver?'#35454f':'#573813']].forEach(([p,col])=>metal.addColorStop(p,col));c.strokeStyle=metal;c.lineWidth=5;c.beginPath();c.ellipse(0,-1,fit.width/2-3,5,0,0,Math.PI);c.stroke();c.restore();}if(photo?.naturalWidth){c.save();if(standing){clipJewelryToHand(c,look.body);c.globalCompositeOperation='source-atop';}c.translate(fit.x,fit.y);c.rotate(fit.angle);c.shadowColor='#1b0e08a0';c.shadowBlur=.6;c.shadowOffsetY=.5;const width=fit.width*(standing?(ringDesigns[look.ring]?.[3]==='studio'?1.16:1.25):1),height=width*photo.naturalHeight/photo.naturalWidth;if(standing){
paintFittedRing(c,photo,fit,look.ring,width,height);
}else c.drawImage(photo,-width/2,-height/2,width,height);c.restore();}else{const art=ringArt(look.ring);if(art){c.save();if(standing)c.globalCompositeOperation='source-atop';c.translate(fit.x,fit.y);c.rotate(fit.angle);c.transform(1,0,standing?.12:0,standing?.82:1,0,0);const silver=['spade','club','diamond','studio'].includes(ringDesigns[look.ring]?.[3]);const band=c.createLinearGradient(-10,-5,10,7);band.addColorStop(0,silver?'#56636b':'#6d481c');band.addColorStop(.24,silver?'#e0e9ee':'#e8c779');band.addColorStop(.5,silver?'#89969e':'#ae8139');band.addColorStop(.72,silver?'#f4f8fa':'#ffe1a0');band.addColorStop(1,silver?'#3f4b54':'#69451e');
// Only the visible front half of the shank crosses the finger.
c.shadowColor='#160b08a0';c.shadowBlur=1.4;c.shadowOffsetY=1.1;c.strokeStyle=band;c.lineWidth=3;c.beginPath();c.moveTo(-9,-1);c.bezierCurveTo(-11,4,-6,7,0,7);c.bezierCurveTo(6,7,10,4,9,0);c.stroke();c.shadowBlur=.6;c.shadowOffsetY=.6;
// The setting is a foreshortened face, not a miniature catalogue ring.
c.drawImage(art,64,35,130,115,-16,-16,32,28);c.shadowBlur=0;
c.strokeStyle=silver?'#e9f2f780':'#ffe6aa80';c.lineWidth=.45;c.beginPath();c.moveTo(-8,2);c.quadraticCurveTo(-3,7,5,5);c.stroke();c.restore();}}}if(look.necklace!=='none'){const art=necklaceArt(look.necklace,look.patchText||look.ownerNickname);c.save();if(standing){const worn=document.createElement('canvas');worn.width=1024;worn.height=1536;const nx=worn.getContext('2d');const nw=(look.body==='bodySlim'?.94:look.body==='bodyBelly'?1.09:1)*(look.necklace==='clubScarf'?296:themedPieces.has(look.necklace)&&!['enduro','garden','fisherman'].includes(themedPieces.get(look.necklace).outfit)?155:230);nx.shadowColor='#130b08ce';nx.shadowBlur=6;nx.shadowOffsetX=3;nx.shadowOffsetY=7;const swing=art.links&&look.atelier&&c.canvas.width===1024&&!look.villaKit?.chain;nx.drawImage(swing?art.links:art,512-nw/2,look.necklace==='clubScarf'?217:263,nw,look.necklace==='clubScarf'?368:nw);nx.globalCompositeOperation='source-atop';const relief=nx.createLinearGradient(512-nw/2,0,512+nw/2,0);['#1b0807a0','#fff3c822','#fff0de00','#1d0e0877'].forEach((col,i)=>relief.addColorStop(i/3,col));nx.fillStyle=relief;nx.fillRect(0,0,1024,1536);nx.shadowBlur=0;nx.shadowColor='transparent';nx.shadowOffsetX=0;nx.shadowOffsetY=0;nx.globalCompositeOperation='destination-out';nx.beginPath();nx.moveTo(375,0);nx.lineTo(644,0);nx.lineTo(654,180);nx.bezierCurveTo(642,224,610,247,544,296);nx.quadraticCurveTo(514,310,484,295);nx.bezierCurveTo(443,277,385,220,370,183);nx.closePath();nx.fill();nx.globalCompositeOperation='destination-in';const fade=nx.createLinearGradient(0,264,0,300);fade.addColorStop(0,'#0000');fade.addColorStop(1,'#000');nx.fillStyle=fade;nx.fillRect(0,0,1024,1536);c.drawImage(worn,0,0);
 if(swing){
  const m=c.getTransform(),px=m.e+512*m.a,py=m.f+(263+nw*305/512)*m.d;
  const w=nw*m.a,h=nw*m.d;
  const left=Math.floor(px-w*.47),top=Math.floor(py-h*.06);
  const base=document.createElement('canvas');base.width=Math.ceil(w*.94);base.height=Math.ceil(h*.49);
  base.getContext('2d').drawImage(c.canvas,-left,-top);
  const charm=document.createElement('canvas');charm.width=base.width;charm.height=base.height;
  const g=charm.getContext('2d');
  const paint=angle=>{
   g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,base.width,base.height);g.drawImage(base,0,0);
   g.translate(px-left,py-top);g.rotate(angle);g.shadowColor='#160904ab';g.shadowBlur=5;g.shadowOffsetY=5;
   g.drawImage(art.charm,-w/2,-h*305/512,w,h);
   return charm;
  };
  c.save();c.resetTransform();c.drawImage(paint(0),left,top);c.restore();
  c.canvas.pendant={paint,left,top};
 }
 }else{c.translate(490,322);c.rotate(-.18);c.drawImage(art,-87,-35,174,174);}c.restore();}c.restore();}

const defaults={carry:'none',chassis:'classic',wheelColor:'',hair:'hairNatural',body:'bodySlim',hat:'none',glassTint:'original',glasses:'none',watch:'none',ring:'none',bracelet:'none',gloves:'none',belt:'none',necklace:'none',brakes:'stock',nitrous:'none',seat:'none',pedals:'classic',tow:'none',vinyl:'none',vinylText:'',windshield:'none',headlights:'classic',fenders:'none',spoiler:'none',mirrors:'none',frontBumper:'none',rearBumper:'none',sideSkirts:'none',suspension:'standard',steering:'classic',turbine:'classic',exhaust:'classic',badge:'none',badges:[],paint:'classic',wheels:'classic',wheelSize:'standard',tyreWidth:'standard',tyres:'standard',light:'cyan',helmet:'none',visor:'open',suit:'none',pants:'boxers',trim:'classic',upholstery:'classic',cards:'tens',chips:'classic',patch:'none',patchText:'',shoes:'none',number:'А217КМ',region:'54',target:'wheels:silver'};
// The studio is independent from tournament prizes. Stored IDs are validated
// against the same catalogue when reading the hall, choosing and equipping.
const collarReward={level:39,slot:'collar',id:'nameplate',title:'Именной ошейник',caption:'Кличка для каждого питомца',action:'Дать кличку',image:'./assets/player-hall/study-collar.webp'};
function petName(value){
 if(typeof value!=='string')return '';
 const name=value.normalize('NFC').trim().replace(/ +/g,' ');
 return Array.from(name).length<=12&&/^[\p{L}\p{N}]+(?:[ -][\p{L}\p{N}]+)*$/u.test(name)?name:'';
}
// Each milestone grants one design for both rooms. A garage override is optional.
const villaInteriors=[
 {id:'jade',level:10,title:'Зелёный салон',garageImage:'./assets/player-hall/garage-jade.webp',garagePreview:'./assets/player-hall/garage-jade-preview.webp'},
 {id:'sapphire',level:15,title:'Сапфировый кабинет',garageImage:'./assets/player-hall/garage-sapphire.webp',garagePreview:'./assets/player-hall/garage-sapphire-preview.webp'},
 {id:'claret',level:20,title:'Бордовый бархат',garageImage:'./assets/player-hall/garage-claret.webp',garagePreview:'./assets/player-hall/garage-claret-preview.webp'},
 {id:'onyx',level:30,title:'Чёрный мрамор',garageImage:'./assets/player-hall/garage-onyx.webp',garagePreview:'./assets/player-hall/garage-onyx-preview.webp'}
];
const levelStyles=[
 {slot:'pet',id:'kitten',level:10,title:'Рыжий котёнок',image:'./assets/player-hall/study-kitten.webp',poses:'./assets/player-hall/study-kitten-poses.webp'},
 {slot:'pet',id:'shiba',level:21,title:'Щенок сиба-ину',image:'./assets/player-hall/study-shiba.webp',poses:'./assets/player-hall/study-shiba-poses.webp'},
 {slot:'pet',id:'raccoon',level:67,title:'Енот с фишкой',image:'./assets/player-hall/study-raccoon.webp',poses:'./assets/player-hall/study-raccoon-poses.webp'},
 ...villaInteriors.map(s=>({...s,slot:'finish'})),
 ...['Свой в клубе','Знаток клуба','Завсегдатай','Старожил','Легенда клуба'].map((title,i)=>
   ({slot:'title',id:['insider','expert','regular','veteran','legend'][i],title,level:i?25*i:10}))
];
const levelPicks=[
 {level:27,slot:'gift27',keys:['suit:stoneOvershirt','paint:wine','cue:ocean']},
 {level:68,slot:'gift68',keys:['suit:gucciWebCardigan','paint:royal','cue:signature']}
].map(pick=>({...pick,options:pick.keys.map(key=>{
 const part=items.find(i=>i.key===key);
 if(part)return {id:key,title:part.title,target:part.target,kind:part.kind,color:part.color};
 const ocean=key==='cue:ocean';
 return {id:key,title:ocean?'Кий «Океан»':'Именной кий',target:ocean?35:80,kind:'cue',
  image:'./assets/player-hall/billiards-cue-'+key.slice(4)+'-v3.webp'};
})}));
function earnedStyle(value,level){
 const found={};
 if(level>=collarReward.level){
  for(const p of levelStyles.filter(s=>s.slot==='pet'&&s.level<=level)){
   const name=petName(value?.petNames?.[p.id]);
   if(name)(found.petNames||={})[p.id]=name;
  }
 }
 for(const item of levelStyles)if(level>=item.level&&value?.[item.slot]===item.id)found[item.slot]=item.id;
 if(value?.garageFinish==='classic'||villaInteriors.some(s=>s.id===value?.garageFinish&&s.level<=level))
  found.garageFinish=value.garageFinish;
 for(const pick of levelPicks)if(level>=pick.level&&pick.keys.includes(value?.[pick.slot]))found[pick.slot]=value[pick.slot];
 return found;
}
function garageInterior(value,level){
 const style=earnedStyle(value,level);
 return style.garageFinish||style.finish||'';
}
function earlyKeys(value,level){
 const style=earnedStyle(value,level);
 return levelPicks.flatMap(pick=>style[pick.slot]?[style[pick.slot]]:[]);
}
const levelSpecials=[
 collarReward,
 ...levelStyles.filter(s=>s.slot==='pet').map(s=>({...s,action:'Позвать питомца',caption:'Новый питомец'})),
 ...levelPicks.map(p=>({level:p.level,slot:p.slot,title:'Подарок на выбор',caption:'Один из трёх · с твоим ником',action:'Выбрать подарок',options:p.options})),
 {level:97,slot:'cue',title:'Повелитель стола',caption:'Именной кий',action:'Выбрать кий',image:'./assets/player-hall/billiards-cue-sovereign-v3.webp'}
].map(s=>({...s,kind:'special',target:s.level}));

function stats(s){return {ownerNickname:typeof s?.ownerNickname==='string'?Array.from(s.ownerNickname).slice(0,20).join(''):'',levelStyle:earnedStyle(s?.levelStyle,Number(s?.level)||0),priorWardrobe:Array.isArray(s?.priorWardrobe)?s.priorWardrobe.filter(k=>movedKeys.has(k)):[],legacyJewelry:Array.isArray(s?.legacyJewelry)?s.legacyJewelry.filter(k=>archivedJewelry.has(k)):[],...Object.fromEntries(['best','runs','chips','level','prizeTotal'].map(k=>[k,Math.max(0,Math.floor(Number(s&&s[k])||0))])),earnedHonors:Array.isArray(s&&s.earnedHonors)?s.earnedHonors.filter(id=>/^(month:\d{2}\.\d{4}|year:\d{4})$/.test(id)):[],earnedBadges:Array.isArray(s&&s.earnedBadges)?s.earnedBadges.filter(id=>badgeDefinitions.some(b=>b[0]===id)):[]};}
// Display server-saved equipment consistently; unlock checks remain in normalize(..., true) on save.
function savedLoadout(value,s){const out=normalize(value,{...stats(s),level:100,legacyJewelry:legacyJewelry.map(i=>i.key)});out.roadLevel=s?.level??value?.roadLevel??0;if(value?.villaJewels)out.villaJewels=value.villaJewels;
 const owner=stats(s);
 if(owner.ownerNickname)out.ownerNickname=owner.ownerNickname;
 const gifts=earlyKeys(owner.levelStyle,owner.level);
 if(gifts.length)out.giftKeys=gifts;
 if(value?.villaKit)out.villaKit=value.villaKit;
 if(value?.honorGear)out.honorGear={...value.honorGear};
 if(Number.isSafeInteger(value?.outfitCups))out.outfitCups=value.outfitCups;
 return applyVillaLook(out);}
function catalog(s){s=stats(s);const early=earlyKeys(s.levelStyle,s.level);return items.map(i=>
 s.priorWardrobe.includes(i.key)?{...i,target:movedWardrobe.find(old=>old.key===i.key).target,value:s.level,unlocked:true,previouslyOwned:true,condition:'Уже получено'}:
 early.includes(i.key)?{...i,value:s.level,unlocked:true,personalized:true,early:i.target>s.level,condition:'Именной подарок'}:
 archivedJewelry.has(i.key)?
 {...i,unlocked:s.legacyJewelry.includes(i.key),value:s.level,condition:'Архивная награда',legacy:true}:
 i.metric==='honor'?{...i,value:s.earnedHonors.filter(id=>id.startsWith(i.honor)).length,unlocked:s.earnedHonors.some(id=>id.startsWith(i.honor)),condition:i.kind==='ring'?'Награда «Игрок месяца»':'Награда «Чемпион года»'}:i.metric==='achievement'?{...i,value:s.earnedBadges.includes(i.achievement)?1:0,unlocked:s.level>=CAR_UNLOCK_LEVEL&&s.earnedBadges.includes(i.achievement)}:({...i,value:s.level,unlocked:s.level>=i.target,condition:i.target===0?'Бесплатно · доступно сразу':s.level>=i.target?'Открыто на уровне '+i.target:'Откроется на уровне '+i.target}));}
function parsePlate(number,region='54'){const latin={A:'А',B:'В',E:'Е',K:'К',M:'М',H:'Н',O:'О',P:'Р',C:'С',T:'Т',Y:'У',X:'Х'};let n=String(number).toUpperCase().replace(/\s/g,'').replace(/[ABEKMHOPCTYX]/g,c=>latin[c]);if(/^\d{1,3}$/.test(n))n='А'+n.padStart(3,'0')+'КМ';const r=String(region);return /^[АВЕКМНОРСТУХ]\d{3}[АВЕКМНОРСТУХ]{2}$/.test(n)&&n.slice(1,4)!=='000'&&/^\d{2,3}$/.test(r)&&Number(r)>0?{number:n,region:r}:null;}
function plateLevel(number){const p=parsePlate(number);if(!p)return 0;const d=p.number.slice(1,4),letters=p.number[0]+p.number.slice(4);let level=CAR_UNLOCK_LEVEL;if(d[0]===d[2])level=Math.max(level,10);if(d.endsWith('00'))level=Math.max(level,20);if(letters[0]===letters[1]&&letters[1]===letters[2])level=Math.max(level,30);if(/^(\d)\1\1$/.test(d))level=Math.max(level,50);if(['001','007'].includes(d)||['АМР','ЕКХ','СКР'].includes(letters))level=Math.max(level,75);if(d==='777'&&letters[0]===letters[1]&&letters[1]===letters[2])level=100;return level;}
function plateAvailability(number,region,level){
 const currentLevel=stats({level}).level,plate=parsePlate(number,region),requiredLevel=plate?plateLevel(plate.number):null;
 const exampleNumber=['А777АА','А007КМ','А555КМ','А123АА','А200КМ','А121КМ','А217КМ'].find(n=>plateLevel(n)<=currentLevel)||defaults.number;
 const example={number:exampleNumber,region:/^\d{2,3}$/.test(String(region))&&Number(region)>0?String(region):'54'};
 const allowed=!!plate&&requiredLevel<=currentLevel;
 const message=!plate?'Проверьте формат: А123ВС, регион из 2–3 цифр. Номер 000 недопустим.':allowed?'✓ Номер '+plate.number+' доступен сейчас · '+(requiredLevel?'открыт с '+requiredLevel+' уровня':'доступен с первого уровня')+'.':'Номер '+plate.number+' недоступен · нужен '+requiredLevel+' уровень, у вас '+currentLevel+'.';
 return {plate,allowed,requiredLevel,currentLevel,example,message};
}
function plateCanvas(v){const p=parsePlate(v.number,v.region)||defaults,c=document.createElement('canvas');c.width=580;c.height=340;const x=c.getContext('2d');x.fillStyle='#fffefa';x.beginPath();x.roundRect(3,3,574,334,18);x.fill();x.strokeStyle='#111';x.lineWidth=8;x.stroke();x.beginPath();x.moveTo(312,335);x.lineTo(312,212);x.quadraticCurveTo(312,195,332,195);x.lineTo(576,195);x.stroke();x.fillStyle='#111';x.textAlign='center';x.textBaseline='middle';x.font='bold 158px Arial';x.fillText(p.number[0]+' '+p.number.slice(1,4),290,104,520);x.font='bold 145px Arial';x.fillText(p.number.slice(4),155,266,260);x.font='bold 108px Arial';x.fillText(p.region,444,252,230);x.font='bold 35px Arial';x.fillText('RUS',390,310);['#fff','#1548a0','#d4272e'].forEach((color,i)=>{x.fillStyle=color;x.fillRect(442,294+i*11,92,11);});x.strokeStyle='#555';x.lineWidth=1;x.strokeRect(442,294,92,33);return c;}
const formulaCompatibility={frontBumper:['none','formula','formulaPro','formulaElite'],rearBumper:['none','formula','formulaPro'],sideSkirts:['none','formula','formulaPro'],spoiler:['none','formula','formulaPro'],fenders:['none','sport','aero'],windshield:['none','deflector','sport','touring','smoke','iridium','highClear','highSmoke','grandTour','highIridium']};
function compatiblePart(kind,id,look){return !['formula','aeroPrototype'].includes(look?.chassis)||!formulaCompatibility[kind]||formulaCompatibility[kind].includes(id);}
function fitChassisParts(look){const result={...look};if(['formula','aeroPrototype'].includes(result.chassis))for(const [kind,ids]of Object.entries(formulaCompatibility))if(!ids.includes(result[kind]))result[kind]=kind==='turbine'||kind==='steering'?'formula':'none';return result;}
const chassisConfigKeys=Object.keys(groups).filter(kind=>!['hair','body','hat','helmet','suit','pants','shoes','glasses','watch','ring','bracelet','gloves','belt','necklace','carry','patch'].includes(kind)).concat(['wheelColor','vinylText','badges','number','region']);
function switchChassis(look,id,snapshots){
 if(!items.some(i=>i.kind==='chassis'&&i.id===id))throw Error('Неизвестный корпус');
 const copy=source=>Object.fromEntries(chassisConfigKeys.filter(k=>source[k]!==undefined).map(k=>[k,Array.isArray(source[k])?source[k].slice():source[k]]));
 snapshots[look.chassis]=copy(look);
 if(snapshots[id])return fitChassisParts({...look,...copy(snapshots[id]),chassis:id});
 return fitChassisParts({...look,chassis:id});
}
function isBaseCar(kind,id){return !characterFields.includes(kind)&&defaults[kind]===id;}
function normalize(value,s,strict){if(value&&value.chassis==='club')value={...value,chassis:'classic'};if(value&&['bodyAthletic','bodyBeast'].includes(value.body))value={...value,body:'bodyNormal'};const customWheelColor=String(value?.wheelColor||'').trim();if(strict&&customWheelColor&&!/^#[0-9a-f]{6}$/i.test(customWheelColor))throw Error('Цвет дисков: HEX-код вида #AABBCC');const vinylText=String(value&&value.vinylText||'').trim().normalize('NFC');if(strict&&value&&value.vinyl==='name'&&!/^[\p{L}\p{N}]{1,16}$/u.test(vinylText))throw Error('Винил: одно слово от 1 до 16 букв или цифр');const c=catalog(s),v={...defaults,vinylText:Array.from(vinylText.replace(/[^\p{L}\p{N}]/gu,'')).slice(0,16).join('')};v.wheelColor=/^#[0-9a-f]{6}$/i.test(customWheelColor)?customWheelColor.toLowerCase():'';if(stats(s).prizeTotal>0)v.prizeTotal=stats(s).prizeTotal;for(const kind of Object.keys(groups)){const id=value&&(value[kind]||(kind==='pants'&&c.some(i=>i.kind==='pants'&&i.id===value.suit)?value.suit:null))||defaults[kind],item=c.find(i=>i.kind===kind&&i.id===id);if(!item||!item.unlocked){if(strict&&!(isBaseCar(kind,id)))throw Error('Эта вещь ещё не открыта');}else v[kind]=id;}const requested=Array.isArray(value&&value.badges)?value.badges:[];if(strict&&(requested.length>3||new Set(requested).size!==requested.length))throw Error('На машине можно установить до трёх разных значков');v.badges=requested.filter(id=>{const badge=c.find(i=>i.kind==='badge'&&i.id===id&&i.id!=='none');if(strict&&(!badge||!badge.unlocked))throw Error('Значок ещё не заработан: '+(badge?.title||id));return badge&&badge.unlocked;}).slice(0,3);const patchText=String(value&&value.patchText||'').trim().normalize('NFC');if(strict&&(v.patch==='name'||v.necklace==='nicknameBling'&&patchText)&&!/^[\p{L}\p{N}]{1,12}$/u.test(patchText))throw Error('Нашивка: одно слово от 1 до 12 букв или цифр, без пробелов и символов');v.patchText=Array.from(patchText.replace(/[^\p{L}\p{N}]/gu,'')).slice(0,12).join('');v.visor=value&&value.visor==='closed'?'closed':'open';const plate=parsePlate(value&&value.number!==undefined?value.number:defaults.number,value&&value.region!==undefined?value.region:defaults.region);if(!plate){if(strict)throw Error('Номер: буква, 3 цифры, 2 буквы; регион — 2 или 3 цифры');}else if(plateLevel(plate.number)>stats(s).level){if(strict&&plate.number!==defaults.number)throw Error('Это сочетание номера откроется на уровне '+plateLevel(plate.number));}else Object.assign(v,plate);if(value&&value.target){if(!c.some(i=>i.key===value.target)&&!rewardExtras.some(i=>i.key===value.target)&&!levelVehicles.some(v=>'vehicle:'+v.id===value.target)&&!basicVehicles.some(v=>v.key===value.target)){if(strict)throw Error('Неизвестная цель');}else v.target=value.target;}
 const variant=atelierIds({...v,atelier:value?.atelier});
 if(variant&&variant.every(id=>id>=26||atelierRecipes[id].level<=stats(s).level))v.atelier=variant.join(',');
 else if(value?.atelier)v.atelier='';
 return fitChassisParts(v);}
// Display projections only. catalog(), the game catalogues and normalize()
// remain authoritative for previews, ownership and server-side saves.
const residenceRewards=[
 [5,'Табличка с ником'],[10,'Подсветка парадного входа'],[15,'Гостиная «Клуб»'],
 [20,'Отделка домашнего бара'],[25,'Панорамный камин'],[30,'Подсветка бассейна'],
 [35,'Пергола над террасой'],[40,'Рифовый аквариум'],[45,'Киноэкран в гостиной'],
 [50,'Каменные карнизы и латунь'],[60,'Дизайнерский диван'],[70,'Контурный свет в гараже'],
 [80,'Водные панели'],[90,'Парадный фасад'],[100,'Знак резиденции Legend'],
 [20,'Подсветка входной галереи'],[40,'Латунная отделка галереи'],[60,'Золочёные колонны'],
 [80,'Световые акценты фасада'],[100,'Подсветка гаражного портала']
];
const plateRewards=[[20,'Два нуля в конце'],[30,'Три одинаковые буквы'],
 [50,'Три одинаковые цифры'],[75,'Особые серии'],[100,'777 с тремя одинаковыми буквами']];

function shownAtLevel(i,level){
 return i.metric==='level' && i.target>0 && i.id!==defaults[i.kind] &&
  curatedWardrobeItem(i) && !archivedWardrobeItem(i,Math.max(level,i.target));
}
function automaticPart(i){return !characterFields.includes(i.kind)&&i.kind!=='chassis';}
function levelImage(i){
 if(i.kind==='special')return i.image||'';
 if(i.kind==='vehicle'&&typeof i.id==='number')return './villa-collections/level-'+i.id+'.webp';
 if(i.kind==='ring')return './assets/player-hall/wardrobe/summer/ring-photo-'+i.id+'-v2.webp';
 if(i.kind==='bracelet')return './assets/player-hall/wardrobe/summer/'+i.id+'.webp';
 return '';
}
function garageRewards(s){
 const level=stats(s).level, list=levelVehicles.map(v=>({
  ...v,kind:'vehicle',key:'vehicle:'+v.id,metric:'level',target:v.level,unlocked:level>=v.level
 }));
 for(const i of catalog(s)){
  if(!shownAtLevel(i,level)||automaticPart(i))continue;
  if(i.outfit){
   const o=themedOutfits.find(o=>o.id===i.outfit);
   if(!o||o.hidden||i.kind!=='suit')continue;
   list.push({...i,title:o.title});
  }else list.push(i);
 }
 return list.sort((a,b)=>a.target-b.target||Number(b.kind==='vehicle')-Number(a.kind==='vehicle')||
  Number(!!b.outfit)-Number(!!a.outfit));
}
const rewardExtras=[
 ...levelSpecials,
 ...levelStyles.filter(s=>s.slot!=='pet').map(s=>({...s,kind:'special',target:s.level,
  image:s.slot==='finish'?'./assets/player-hall/study-'+s.id+'.webp':undefined,
  caption:s.slot==='finish'?'Интерьер зала и гаража':'Титул',action:s.slot==='finish'?'Выбрать интерьер':'Выбрать в зале'}))
].map(s=>({...s,key:'special:'+s.slot+':'+(s.id||s.level),metric:'level'}));
function allLevelRewards(s){
 const {level,levelStyle}=stats(s);
 const extras=rewardExtras.map(i=>{
  const selected=i.options?.find(o=>o.id===levelStyle[i.slot]);
  return {...i,unlocked:i.target<=level,...(selected?{title:selected.title,caption:'Именной подарок',action:'Выбор подтверждён'}:{})};
 });
 const transport=basicVehicles.map(i=>({...i,unlocked:i.target<=level}));
 const rank=i=>i.kind==='vehicle'?0:i.kind==='special'&&!['title','finish'].includes(i.slot)?1:
   i.kind==='chassis'?2:i.outfit?3:['ring','bracelet','watch'].includes(i.kind)?4:i.kind==='special'?5:6;
 return garageRewards(s).filter(i=>!i.personalized).concat(extras,transport).sort((a,b)=>a.target-b.target||rank(a)-rank(b));
}
function rewardShelfSlots(garage,{displayCompleted=false}={}){
 const s=stats(garage?.stats),rewards=allLevelRewards(s),future=rewards.filter(i=>!i.unlocked);
 // Only the physical display can look back. Progress and workshop goals stay empty at the cap.
 if(displayCompleted&&!future.length){
  const highlights=new Map();
  for(const item of rewards)if(item.unlocked&&!highlights.has(item.target))highlights.set(item.target,item);
  return [...highlights.values()].slice(-3).reverse().map(selected=>({kind:selected.kind,selected}));
 }
 const key=garage?.loadout?.target;
 // A deliberately pinned workshop part is still a valid personal goal.
 const target=key&&key!==defaults.target&&(future.find(i=>i.key===key)||
  catalog(s).find(i=>i.key===key&&!i.unlocked&&shownAtLevel(i,s.level)&&automaticPart(i)));
 const ordered=target?[target,...future.filter(i=>i.key!==key)]:future;
 // Show one highlight per level, keeping the rest in the complete list.
 const seen=new Set();
 return ordered.filter(i=>!seen.has(i.target)&&seen.add(i.target)).slice(0,9).map((selected,n)=>({kind:selected.kind,selected,
  remaining:selected.target-s.level,featured:n===0,isTarget:!!target&&n===0}));
}

// Both live inventories share these presentation groups. The profile returns
// one row per item, whereas the entry receipt carries arrays of names.
const gameSections=new Map([
 ['Нарды · доски',['Нарды','Доски']],['Нарды · поля',['Нарды','Поля']],
 ['Нарды · внутренняя отделка',['Нарды','Поля']],['Нарды · кости',['Нарды','Кости']],
 ['Нарды · кубики',['Нарды','Кости']],['Нарды · шашки',['Нарды','Шашки']],
 ['Шахматные доски',['Шахматы','Доски']],['Шахматы · доски',['Шахматы','Доски']],
 ['Шахматные фигуры',['Шахматы','Фигуры']],['Шахматы · фигуры',['Шахматы','Фигуры']],
 ['Столы',['Бильярд','Столы']],['Бильярд · столы',['Бильярд','Столы']],
 ['Кии',['Бильярд','Кии']],['Бильярд · кии',['Бильярд','Кии']]
]);
function levelSummary(from,to,inventory=[],options={}){
 const crossed=n=>n>from && n<=to;
 const cards=new Map(),automatic=new Map();
 const personal=new Set(earlyKeys(options.levelStyle,to));
 for(const item of options.catalog||[])if(item.personalized||item.previouslyOwned)personal.add(item.key);
 function add(group,label,names){
  if(!names.length)return;
  if(!group.has(label))group.set(label,[]);
  group.get(label).push(...names);
 }
 function card(id,title,part,names,extra={}){
  if(!cards.has(id))cards.set(id,{id,title,parts:new Map(),...extra});
  add(cards.get(id).parts,part,names);
 }
 const vehicles=roadVehicles.filter(v=>v.level&&crossed(v.level));
 const vehicleLabels={scooter:'Самокат · улучшения до 12-го уровня',hoverboard:'Skyboard · летающий скейт',kart:'МанкиCar Two Aces · базовая комплектация'};
 for(const v of vehicles.slice().reverse()){
  const image=typeof v.id==='number'?levelImage({kind:'vehicle',id:v.id}):'';
  card('transport','Транспорт','Модели',[vehicleLabels[v.id]||v.title],{image});
 }
 if(crossed(collarReward.level))card('pet-collar','Для питомца','Ошейник',[collarReward.title],{image:collarReward.image});
 for(const row of levelStyles.filter(s=>crossed(s.level))){
  const title={pet:'Питомцы',finish:'Интерьер зала и гаража',title:'Титул'}[row.slot];
  card('style-'+row.slot,title,title,[row.title],{image:row.image});
 }
 for(const pick of levelPicks)if(crossed(pick.level)&&!pick.keys.some(k=>personal.has(k)))card(pick.slot,'Именной подарок на выбор','Один из трёх',
  [pick.options.map(o=>o.title).join(' / ')]);
 const visible=(options.catalog||items).filter(i=>crossed(i.target)&&!personal.has(i.key)&&shownAtLevel(i,to));
 const looks=themedOutfits.filter(o=>!o.hidden&&crossed(o.level)&&visible.some(i=>i.outfit===o.id));
 for(const look of looks){
  const names=visible.filter(i=>i.outfit===look.id).map(i=>i.title);
  card('outfits',looks.length===1?'Образ':'Образы',look.title,names);
 }
 for(const [n,title] of residenceRewards)if(crossed(n))card('villa','Вилла','Оформление',[title]);
 for(const [n,title] of plateRewards)if(crossed(n))card('plates','Номера','Серии',[title]);
 for(const i of visible){
  if(automaticPart(i)){add(automatic,groups[i.kind],[i.title]);continue;}
  if(looks.some(o=>o.id===i.outfit))continue;
  if(i.kind==='chassis')card('chassis','Кузов','Модель',[i.title]);
  else if(i.kind==='ring'||i.kind==='bracelet'){
   card('studio','Аксессуары',i.kind==='ring'?'Кольца':'Браслеты',[i.title],{focus:i.kind});
   const studio=cards.get('studio');
   (studio.images||=[]).push(levelImage(i));
  }else card('wardrobe','Гардероб',groups[i.kind],[i.title]);
 }
 for(const row of inventory||[]){
  if(!crossed(row.level))continue;
  const section=row.category||row.title,names=row.names||[row.title];
  if(section==='Велосипед'||section==='Самокат'){add(automatic,section,names);continue;}
  const [game,part]=gameSections.get(section)||['Игры',section];
  const filtered=part==='Кии'?names.filter(name=>!(row.level===35&&name==='Океан'&&personal.has('cue:ocean')||row.level===80&&name==='Именной'&&personal.has('cue:signature'))):names;
  if(filtered.length)card('game-'+game,game,part,filtered);
 }
 for(const v of roadVehicles){
  if(v.level==null&&!options.grants?.includes(v.id+':vehicle')&&!(options.admin&&adminTransport(v.id)))continue;
  const step=v.steps.filter(crossed).at(-1);
  if(step)add(automatic,'Динамика',[v.title+' · до '+roadStats(v.id,step).speed+' км/ч']);
 }
 const pack=({parts,...meta})=>({...meta,parts:[...parts].map(([label,names])=>({label,names})),
  count:[...parts.values()].reduce((s,names)=>s+names.length,0)});
 // The two inventories enumerate tables and cues in opposite orders.
 const gameOrder=['Нарды','Шахматы','Бильярд','Игры'];
 const partOrder=['Доски','Поля','Кости','Шашки','Фигуры','Столы','Кии'];
 const rank=c=>c.id.startsWith('game-')?gameOrder.indexOf(c.title):-1;
 const ordered=[...cards.values()].map(pack).sort((a,b)=>rank(a)-rank(b));
 for(const c of ordered)if(rank(c)>=0)c.parts.sort((a,b)=>partOrder.indexOf(a.label)-partOrder.indexOf(b.label));
 return {cards:ordered,giftKeys:[...personal],look:looks.at(-1)?.id,
  workshop:pack({id:'workshop',title:'Мастерская',parts:automatic})};
}

// Pick a focal reward without changing the inventory. Only one item per
// equipment slot can be tried at a time. Multi-level receipts retain every item.
function levelPresentation(from,to,summary){
 const given=summary.giftKeys||[];
 const list=garageRewards({level:to}).filter(i=>!given.includes(i.key));
 const specials=levelSpecials.filter(s=>s.level>from&&s.level<=to&&!s.options?.some(o=>given.includes(o.id)));
 const special=specials.find(s=>s.level===to);
 if(!summary.cards.length&&!special){
  const next=allLevelRewards({level:to}).find(i=>!i.unlocked&&!given.includes(i.key));
  return {variant:'progress',level:to,count:summary.workshop.count,next};
 }
 const unlocked=list.filter(i=>i.target>from&&i.target<=to);
 const milestone=[100,75,50,25].find(n=>n>from&&n<=to);
 const outfit=unlocked.find(i=>i.outfit===summary.look&&i.outfit);
 const jewels=unlocked.filter(i=>i.kind==='ring'||i.kind==='bracelet');
 const latest=jewels.at(-1)?.target;
 const choices=jewels.filter(i=>i.target===latest);
 const model=unlocked.find(i=>i.kind==='vehicle'&&i.target===milestone)||
  unlocked.find(i=>i.kind==='chassis'&&i.target===milestone)||
  unlocked.filter(i=>i.kind==='vehicle').at(-1)||
  (from<12&&to>=12?{id:'classic',kind:'chassis',target:12,title:'МанкиCar Two Aces'}:null);
 const garment=unlocked.filter(i=>characterFields.includes(i.kind)&&!i.outfit&&
   !['ring','bracelet','patch'].includes(i.kind));
 const piece=garment.find(i=>i.kind==='watch'&&i.target===to)||garment.at(-1);
 const wearable=choices[0]||(!outfit?piece:null);
 const focus=wearable?.kind||(outfit?'outfits':'');
 const primary=milestone&&model||special||choices[0]||outfit||piece||model||specials.at(-1);
 return {variant:milestone?'milestone':'prize',level:to,from,milestone,
   primary,model,outfit,choices,wearable,focus,extra:primary?.kind==='special'?primary:null};
}
function previewLevelReward(value,stats,plan){
 const original={...defaults,...value};
 const catalogItems=catalog(stats);
 const outfit=plan.outfit&&themedOutfits.find(o=>o.id===plan.outfit.outfit&&o.level<=stats.level);
 const next=outfit?outfitLoadout(original,outfit.id):original;
 const item=plan.wearable&&catalogItems.find(i=>i.key===plan.wearable.key);
 if(item?.unlocked&&characterFields.includes(item.kind)){
  next[item.kind]=item.id;
  if(item.kind==='helmet')next.hat='none';
  if(['hair','hat','glasses'].includes(item.kind))next.helmet='none';
  if(item.kind==='hair')next.hat='none';
  if(item.kind==='ring')next.gloves='none';
  if(item.kind==='ring'||item.kind==='bracelet'){
   if(next.honorGear?.[item.kind])next.honorGear={...next.honorGear,[item.kind]:false};
   if(next.villaJewels){
    const jewels={...next.villaJewels};
    if(item.kind==='ring')jewels.ring=null;
    else if(jewels.arms)jewels.arms=[[],jewels.arms[1]||[]];
    next.villaJewels=jewels;
   }
  }
 }
 return next;
}

function levelCardsHtml(summary,withWorkshop=false){
 const escape=s=>String(s).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
 function detail(part,only){
  const names=part.names.map(n=>'<li>'+escape(n)+'</li>').join('');
  if(only||part.names.length===1){
   const label=only?'':'<span>'+escape(part.label)+'</span>';
   return '<div class="level-pack__section">'+label+'<ul>'+names+'</ul></div>';
  }
  return '<details class="level-pack__section" data-part="'+escape(part.label)+'"><summary>'+escape(part.label)+' <span>'+part.names.length+
   '</span></summary><ul>'+names+'</ul></details>';
 }
 function render(card){
  const workshop=card.id==='workshop', game=card.id.startsWith('game-');
  const label=escape(card.title),names=card.parts.flatMap(p=>p.names);
  const links=(card.images||[card.image]).filter(Boolean).slice(0,2);
  const art=links.length?'<div class="level-pack__images">'+links.map(src=>'<img alt="" src="'+escape(src)+'">').join('')+'</div>':'';
  const head='<span class="level-pack__label">'+label+'</span>';
  let body=names.slice(0,2).map(escape).join(' · ');
  if(workshop)body='Улучшения откроются автоматически';
  else if(game)body=card.parts.map(p=>escape(p.label)+' · '+(card.count>2?p.names.length:p.names.map(escape).join(', '))).join('　');
  else if(card.id==='outfits')body=card.parts.slice(0,2).map(p=>escape(p.label)).join(' · ');
  else if(card.count>2)body+=' и ещё '+(card.count-2);
  const text='<span class="level-pack__copy">'+head+'<strong>'+body+'</strong></span>';
  const tag=' data-level-pack="'+escape(card.id)+'"';
  if(!workshop&&card.count<=2)
   return '<div class="level-pack"'+tag+'>'+art+text+'</div>';
  return '<details class="level-pack"'+tag+'><summary>'+art+text+'<b>'+card.count+'</b></summary>'+
    card.parts.map(p=>detail(p,card.parts.length===1&&!workshop)).join('')+'</details>';
 }
 let html=summary.cards.map(render).join('');
 if(withWorkshop&&summary.workshop.count)html+=render(summary.workshop);
 return html?'<div class="level-packs">'+html+'</div>':'';
}

// Earned through XP only. Cup ownership continues to come from villa-rewards.
const rankStyles=[
 [5,'Первая раздача','#b78456'],[10,'Два туза','#eac073'],[15,'Путешественник','#69c6ac'],
 [20,'Ледяной бар','#8ed8eb'],[25,'Янтарная коллекция','#ffac49'],[30,'Золотая фишка','#f9d56d'],
 [35,'Чикаго','#c5c6e1'],[40,'Риф','#54d7d4'],[45,'Бархат','#d68ab6'],
 [50,'Чёрный бриллиант','#d2e8ff'],[55,'Орбита','#a4a0ff'],[60,'Белое золото','#f7eed1'],
 [65,'Лазурный берег','#619eff'],[70,'Неоновая ночь','#f181da'],[75,'Итальянская коллекция','#ff7464'],
 [80,'Агент','#68b9e8'],[85,'Оазис','#79e1ad'],[90,'Майами','#ff94a0'],
 [95,'Крёстный отец','#d89769'],[100,'Легенда Two Aces','#ffe581']
].map(([level,title,color])=>({level,title,color}));
const rarityNames=['Обычный','Необычный','Редкий','Эпический','Легендарный','Турнирный эксклюзив'];
const rarityColors=['#d0dbd9','#79e2a2','#81c9ff','#d0a6ff','#ffd26e','#ff817c'];
function rarityFor(level,major=false){
 if(level===100||major&&level%25===0)return 4;
 if(major&&level%10===0||level>=80)return 3;
 if(major||level>=40)return 2;
 return level>=12?1:0;
}
const roadLooks=[
 {level:5,title:'Вечер в клубе',pieces:{suit:'navyBlazer',pants:'sandChinos',shoes:'brownLoafers',glasses:'tortoise'}},
 {level:10,title:'Два туза · Личный стиль',pieces:{suit:'acesGoldTank',pants:'ivoryLinen',shoes:'nikeAirForceWhite',necklace:'acesPendant',watch:'carbonChrono'}},
 {level:20,title:'Ледяной ривер',pieces:{suit:'charcoalHoodie',pants:'graphiteJoggers',shoes:'jordanBlackToe',necklace:'poker21Pendant',glasses:'sportMirror'}},
 {level:30,title:'Золотой бай-ин',pieces:{suit:'charcoalBusiness',pants:'charcoalBusinessPants',shoes:'blackOxford',bracelet:'braceletMarina',watch:'rolexSubmariner'}}
];
function levelRoad(inventory,bands,upgrades){
 let start=0;
 const levels=Array.from({length:100},(_,i)=>{
   const level=i+1,row={level,start,entries:[]};
   if(level<100)start+=bands.find(b=>level<b.until).step;
   return row;
 });
 function add(n,group,title,extra={},major=false){
   const level=Math.max(1,n);
   levels[level-1].entries.push({group,title,rarity:rarityFor(level,major),...extra});
 }
 for(const v of roadVehicles){
   if(!v.level)continue;
   add(v.level,'Транспорт',v.title,{vehicle:v.id},true);
   for(const n of v.steps)if(n>v.level&&n<=100)add(n,'Динамика',v.title+' · до '+roadStats(v.id,n).speed+' км/ч');
 }
 for(const i of rewardExtras)add(i.target,i.caption,i.title,{special:i.slot,preview:i.image},true);
 for(const look of roadLooks)add(look.level,'Комплекты',look.title,{preset:look.level},true);
 for(const style of rankStyles)add(style.level,'Оформление виллы',style.title,{frame:style.level},true);
 for(const o of themedOutfits)if(!o.hidden)add(o.level,'Образы',o.title,{outfit:o.id},true);
 for(const i of items){
   if(!visibleReward(i)||i.outfit&&themedOutfits.some(o=>o.id===i.outfit&&o.level===i.target))continue;
   add(i.target,characterFields.includes(i.kind)?'Гардероб':'Тюнинг',i.title,{key:i.key});
 }
 for(const [n,title] of upgrades)add(n,'Вилла в городе',title,{},true);
 for(const [n,title] of [[20,'Два нуля в конце'],[30,'Три одинаковые буквы'],[50,'Три одинаковые цифры'],[75,'Особые серии'],[100,'777 и три одинаковые буквы']])add(n,'Номер автомобиля',title);
 for(const row of inventory)for(const title of row.names)add(row.level,row.title,title);
 return levels;
}
function visibleReward(i){return i.metric==='level'&&curatedWardrobeItem(i)&&i.id!==defaults[i.kind];}
function shelfSlots(garage){const s=stats(garage&&garage.stats),c=catalog(s),look=normalize(garage&&garage.loadout,s);return ['paint','wheels','light','helmet','suit','shoes'].map(kind=>{const choices=c.filter(i=>i.kind===kind),selected=choices.find(i=>i.id===look[kind]),next=choices.filter(i=>!i.unlocked).sort((a,b)=>a.target-b.target)[0];return {kind,selected,owned:choices.filter(i=>i.unlocked).length,total:choices.length,next:next||null,empty:kind==='helmet'&&selected.id==='none'};});}
function item(kind,id){return items.find(i=>i.kind===kind&&i.id===id)||items.find(i=>i.kind===kind&&i.id===defaults[kind]);}
const hairlineAnchors=new WeakMap();
function hairlineAnchor(art){
 if(hairlineAnchors.has(art))return hairlineAnchors.get(art);
 const c=document.createElement('canvas');c.width=art.width;c.height=art.height;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(art,0,0);const d=x.getImageData(0,0,c.width,c.height).data,bottoms=[];
 for(let xx=Math.floor(c.width*.46);xx<=Math.ceil(c.width*.54);xx++){for(let y=c.height-1;y>=0;y--)if(d[(y*c.width+xx)*4+3]>128){bottoms.push(y);break;}}
 bottoms.sort((a,b)=>a-b);const anchor=bottoms.length?bottoms[Math.floor(bottoms.length/2)]/c.height:.75;hairlineAnchors.set(art,anchor);return anchor;
}
const artCache=new Map();
const helmetFront=typeof Image!=='undefined'?new Image():null;if(helmetFront){helmetFront.onload=()=>{if(typeof dispatchEvent==='function')dispatchEvent(new Event('poker-garage-art-ready'));};}
const helmet=typeof Image!=='undefined'?new Image():null;if(helmet){helmet.onload=()=>{if(typeof dispatchEvent==='function')dispatchEvent(new Event('poker-garage-art-ready'));};}

const helmetClosed=typeof Image!=='undefined'?new Image():null;if(helmetClosed)helmetClosed.onload=()=>{if(typeof dispatchEvent==='function')dispatchEvent(new Event('poker-garage-art-ready'));};
const standingHelmets=typeof Image!=='undefined'?{open:new Image(),closed:new Image()}:null;if(standingHelmets)for(const img of Object.values(standingHelmets))img.onload=()=>{if(typeof dispatchEvent==='function')dispatchEvent(new Event('poker-garage-art-ready'));};
const helmetModels={ruby:'rally',night:'cyber',silver:'gt',emerald:'titan',legend:'royal',formulaCrimson:'formula-crimson',formulaGold:'formula-gold'};
const modelHelmetImages=new Map();
function loadHelmet(front,visor,standing,id='club'){
 const state=visor==='closed'?'closed':'open',model=helmetModels[id];
 if(model){
  const key=model+':'+state,previous=modelHelmetImages.get(key);
  if(!previous||(previous.complete&&!previous.naturalWidth)){
   const img=new Image();modelHelmetImages.set(key,img);
   img.onload=()=>{if(typeof dispatchEvent==='function')dispatchEvent(new Event('poker-garage-art-ready'));};
   img.src='./assets/player-hall/helmets/'+model+'-'+state+'-v1.webp'+(previous?'?retry='+Date.now():'');
  }
  return modelHelmetImages.get(key);
 }
 if(standing&&standingHelmets){const img=standingHelmets[state];if(!img.src)img.src=(state==='closed'?'./assets/player-hall/garage-helmet-frontal-closed-v1.webp':'./assets/player-hall/garage-helmet-frontal-open-v1.webp');return img;}
 const img=front?(visor==='closed'?helmetClosed:helmetFront):helmet;
 if(img&&!img.src)img.src=front?(visor==='closed'?'./assets/player-hall/garage-helmet-closed-v1.webp':'./assets/player-hall/garage-helmet-front-optimized-v2.webp'):'./assets/player-hall/garage-helmet-club-optimized-v2.webp';return img;
}
function helmetArt(front,v,standing){return loadHelmet(front,v.visor,standing,v.helmet);}
function insidePolygon(x,y,points){let inside=false;for(let i=0,j=points.length-1;i<points.length;j=i++){const a=points[i],b=points[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])inside=!inside;}return inside;}
function greenMaterial(x,y,width,height,role){if(role==='vehicle')return 'paint';if(width<1000)return insidePolygon(x/width,y/height,[[.32,.23],[.49,.23],[.7,.39],[.65,.54],[.4,.58],[.31,.46]])?'suit':'paint';return insidePolygon(x,y%550,[[640,125],[790,125],[930,215],[920,285],[850,343],[650,329],[610,260]])?'suit':'paint';}
function renderArt(image,v,role){if(typeof document==='undefined'||!image.naturalWidth)return image;v={...defaults,...v};const key=image.src+JSON.stringify([v.paint,v.suit,v.shoes,v.wheels,v.wheelColor,v.light,v.trim,v.upholstery,v.cards,v.chips,v.badges])+(role||'');if(artCache.has(key))return artCache.get(key);const canvas=document.createElement('canvas');canvas.width=image.naturalWidth;canvas.height=image.naturalHeight;const ctx=canvas.getContext('2d',{willReadFrequently:true});ctx.drawImage(image,0,0);const pixels=ctx.getImageData(0,0,canvas.width,canvas.height),d=pixels.data;
const rgb=color=>[1,3,5].map(n=>parseInt(color.slice(n,n+2),16));const colors={paint:rgb(item('paint',v.paint).color),suit:rgb(item('suit',v.suit).color),light:rgb(item('light',v.light).color),wheels:rgb(wheelPaintColor(v)),shoes:rgb(item('shoes',v.shoes).color)};
for(let y=0;y<canvas.height;y++)for(let x=0;x<canvas.width;x++){const n=(y*canvas.width+x)*4;if(d[n+3]<10)continue;const r=d[n],g=d[n+1],b=d[n+2],localY=y%550;let color=null;if(g>r*1.08&&g>b*1.08&&g>8&&g-Math.min(r,b)>4){const group=greenMaterial(x,y,canvas.width,canvas.height,role);if(v[group]!=='classic')color=colors[group];}else if(b>r*1.45&&g>r*1.4&&g>100&&v.light!=='cyan')color=colors.light;else if((v.wheelColor||v.wheels!=='classic')&&r>b*1.5&&g>b*1.15&&(role==='vehicle'?((x-canvas.width*.08)**2+(y-canvas.height*.44)**2<(canvas.width*.09)**2||(x-canvas.width*.44)**2+(y-canvas.height*.77)**2<(canvas.width*.13)**2):canvas.width<1000?y>canvas.height*.57:((x-455)**2+(localY-440)**2<78**2||(x-1080)**2+(localY-440)**2<78**2)))color=colors.wheels;else if(v.shoes!=='classic'&&localY>285&&localY<352&&x>850&&x<980&&r>120&&Math.max(r,g,b)-Math.min(r,g,b)<50)color=colors.shoes;if(color){const light=Math.max(r,g,b)/(color===colors.wheels?255:Math.max(...color));d[n]=Math.min(255,color[0]*light);d[n+1]=Math.min(255,color[1]*light);d[n+2]=Math.min(255,color[2]*light);}}
ctx.putImageData(pixels,0,0);if(role==='vehicle')decorateVehicle(ctx,v);if(artCache.size>8)artCache.clear();artCache.set(key,canvas);return canvas;}
function draw(ctx,v){v={...defaults,...v};ctx.save();ctx.font='bold 4.5px Arial';ctx.textAlign='center';ctx.fillStyle='#fff0ba';ctx.shadowColor='#000';ctx.shadowBlur=1;ctx.drawImage(plateCanvas(v),-4,21,16,9.38);ctx.shadowBlur=0;const helmetImage=v.helmet!=='none'?loadHelmet(false,v.visor,false,v.helmet):null;if(helmetImage&&helmetImage.naturalWidth){ctx.drawImage(helmetArt(false,v),-12,-20,25,25);ctx.font='bold 2px Arial';ctx.fillStyle='#e1c27a';ctx.fillText('POKER21',-3,-8);} ctx.restore();}
function paintPrizeVest(c,i){
 const colors=[
 ['#301b50','#8143b7','#e3c9ff'],['#1b493b','#368360','#ffd571'],
 ['#172431','#354d69','#9ad5ff'],['#073348','#057f89','#ffe4a0'],
 ['#551624','#cb3039','#fff2c2'],['#242334','#d34e15','#fff1d2'],
 ['#46171d','#af5d27','#ffdc78'],['#161922','#68233e','#fbe5b3']
 ][i]
 if(!colors)return
 c.save()
 const [dark,mid,light]=colors
 function path(d,fill,edge,width=4){const p=new Path2D(d);if(fill){c.fillStyle=fill;c.fill(p)}if(edge){c.strokeStyle=edge;c.lineWidth=width;c.stroke(p)}return p}
 const shade=c.createLinearGradient(330,0,700,25)
 ;[dark,mid,dark,mid,dark].forEach((s,j)=>shade.addColorStop(j/4,s))
 const bib='M334 277L399 248Q510 365 625 248L690 277Q626 396 656 510L662 664Q512 697 362 664L368 510Q398 396 334 277Z'
 c.lineJoin='round'
 c.clip(path(bib,shade,dark,10))
 function pair(fn){for(const k of [-1,1]){c.save();c.translate(512,0);c.scale(k,1);fn();c.restore()}}
 if(i===0||i===3){
 pair(()=>{path('M0 495L182 259H70L0 373Z',dark,light,6);path('M30 501L156 336V359Z',light)})
 path(i===0?'M512 385L575 461 512 541 449 461Z':'M512 379Q522 448 586 462Q521 475 512 551Q502 474 438 462Q504 449 512 379Z',mid,light,7)
 if(!i){c.fillStyle=light;c.font='bold 86px Georgia';c.textAlign='center';c.fillText('?',512,489)}
 }else if(i===1){
 pair(()=>{path('M71 254L83 441H140L117 254Z',dark,light,5);path('M84 361H137V395H84Z',light);path('M99 369H122V387H99Z',dark)})
 path('M365 404H660V674H365Z',dark,light,5);path('M414 446H610V547L512 587L414 547Z',mid,light,4)
 path('M471 497L512 527L553 497M471 473L512 503L553 473',null,light,12)
 }else if(i===2){
 path('M368 334L512 383L656 334V488L512 552L368 488Z',dark,mid,10)
 pair(()=>{path('M12 396L144 353V438L12 490Z',mid);path('M18 500L136 452',null,light,9);path('M11 557L144 527V613L11 635Z',dark,mid,6)})
 }else if(i===5){
 path('M302 323L696 483V613L302 453Z',light)
 path('M302 339L696 499V597L302 437Z',mid)
 c.fillStyle=dark;c.textAlign='center';c.font='italic 1000 130px sans-serif';c.fillText('21',512,520)
 pair(()=>path('M117 249L161 291 115 345 76 331Z',light))
 }else{
 path('M407 258L512 531L617 258Z',i===4?dark:'#ffefdb')
 pair(()=>{path('M0 526L85 252L148 310L88 333L129 355Z',i===6?'#ebd3a9':dark,light,5)
 if(i===7)path('M0 348L63 315V379Z',mid,dark,5)})
 if(i===4){path('M325 547Q512 585 699 547V647Q512 676 325 647Z',dark,light,7);path('M450 557H574L598 608L574 652H450L426 608Z',light);c.fillStyle=dark;c.font='900 57px sans-serif';c.textAlign='center';c.fillText('KO',512,626)}
 else for(let j=0;j<3;j++){c.beginPath();c.arc(512,551+j*44,10,0,Math.PI*2);c.fillStyle=light;c.fill()}
 }
  // Broad satin highlights and recessed seams survive the small profile crop.
 const drape=c.createLinearGradient(352,0,671,0)
 for(const [x,a] of [[0,.5],[.09,.04],[.18,.27],[.26,.04],[.47,.15],[.5,.36],[.54,.12],[.72,0],[.82,.19],[.94,.04],[1,.49]])drape.addColorStop(x,'rgba(8,5,12,'+a+')')
 c.fillStyle=drape;c.fillRect(320,220,400,480)
 const gleam=c.createLinearGradient(335,300,667,607)
 ;['#704320','#fff5c7','#a97036','#fff6cb','#ad763d'].forEach((col,j)=>gleam.addColorStop(j/4,col))
 const edge=i===2||i===0?'#b4cde1':gleam
 c.shadowColor='#080812bb';c.shadowBlur=6;c.shadowOffsetY=4
 pair(()=>{
  path('M82 435Q65 557 105 676',null,'#0b0c1966',5)
  path('M85 435Q68 557 108 676',null,'#ffffff2e',2)
  if([0,2,3,6,7].includes(i)){
   path('M51 554L131 533L133 546L55 567Z',dark,'#0d0e18',2)
   path('M52 554L130 534',null,edge,2)
  }
 })
 if(i===7||i===6){
  const satin=c.createLinearGradient(366,0,656,0)
  ;['#101321','#363843','#171621','#090c16','#303442','#10101b'].forEach((v,j)=>satin.addColorStop(j/5,v))
  pair(()=>{path('M0 526L85 252L148 310L88 333L129 355Z',satin,edge,3)})
  if(i===7){
   pair(()=>{path('M0 335Q35 301 62 317L56 371Q36 380 0 352Z',shade,'#260d1b',3)})
   path('M495 326Q512 320 529 326L527 359Q512 365 497 359Z',dark)
   path('M603 425L638 410L642 428Z','#fffcf0')
   path('M588 430L651 424',null,edge,5)
  }
 }
 if(i!==4&&i!==1){
  for(const y of [551,595,639]){
   const stud=c.createRadialGradient(509,y-3,1,512,y,11)
   stud.addColorStop(0,'#fffada');stud.addColorStop(.52,i===2?'#8b99a5':'#d7ad60');stud.addColorStop(1,'#4d3724')
   c.fillStyle=stud;c.beginPath();c.arc(512,y,9,0,Math.PI*2);c.fill()
  }
 }
 c.shadowBlur=0;c.shadowOffsetY=0
 path(bib,null,edge,5)
 c.setLineDash([6,5]);path('M365 650Q510 684 660 650',null,'#fff6d780',2)

 c.restore()
}
function applyVillaLook(v){
 const kit=v.villaKit
 if(!kit)return v
 const styles=['charcoalHoodie blackDenim combatBlack none','stoneOvershirt indigoJeans hikingBrown pokerClassicCap','leatherBiker stoneCargo combatBlack none','navyBusiness navyBusinessPants blackOxford italianFedora','velvetDinner blackDenim combatBlack none','outfit_enduro_suit outfit_enduro_pants outfit_enduro_shoes outfit_enduro_hat','sovietShearling ivoryLinen brownLoafers furBoyar','charcoalBusiness charcoalBusinessPants blackOxford none']
 const result={...v}
 if(styles[kit.outfit]){
  const [suit,pants,shoes,hat]=styles[kit.outfit].split(' ')
  Object.assign(result,{suit,pants,shoes,hat,helmet:'none'})
 }
 if(kit.shades===8)result.glasses='none'
 if(kit.chain===8||kit.seriesChain!=null)result.necklace='none'
 if(kit.seriesBand!=null)result.bracelet='none'
 if(kit.crown===8)result.hat=result.helmet='none'
 if(kit.watch===8)result.watch='none'
 if(kit.watch===7)result.watch='royalMonth'
 return result
}
// The atlas is shared by the fitting room and portrait renderer.
let weeklyAtlas
const weeklyStones=['#bf75ff','#32e2a0','#529cff','#59e5ff','#ff4953','#ffa939','#ffe058']

function loadWeeklyAtlas(){
 if(!weeklyAtlas){
  weeklyAtlas=new Image()
  weeklyAtlas.src='./villa-collections/weekly-hd-rings.webp'
 }
 return weeklyAtlas.decode()
}
function weeklyRing(id,gold){
 if(!weeklyStones[id]||!weeklyAtlas?.naturalWidth)return null
 const size=weeklyAtlas.naturalWidth/4
 const cv=document.createElement('canvas');cv.width=cv.height=size
 const row=Math.floor(id/4)+(gold?0:2)
 cv.getContext('2d').drawImage(weeklyAtlas,id%4*size,row*size,size,size,0,0,size,size)
 return cv
}
function wearSignet(c,jewel,r){
 c.save()
 c.translate(-.21*r,.25*r)
 const g=jewel.getContext('2d'),w=jewel.width
 const edge=g.createLinearGradient(0,0,w,0)
 edge.addColorStop(0,'#170c09ce');edge.addColorStop(.24,'#170c0900')
 edge.addColorStop(.76,'#170c0900');edge.addColorStop(1,'#170c09ce')
 g.globalCompositeOperation='source-atop';g.fillStyle=edge;g.fillRect(0,0,w,w)
 const scale=Math.hypot(c.getTransform().a,c.getTransform().b)*r
 c.shadowColor='#210a05cb';c.shadowBlur=scale*.14;c.shadowOffsetY=scale*.09
 c.drawImage(jewel,-r,-r,r*2,r*2)
 c.restore()
}
function weeklyFrame(id){
 const color=weeklyStones[id]
 if(!color)return ''
 const crest=[
  'M-20 -6Q-10 -10 0 -3Q10 -10 20 -6L14 5L4 6L0 1L-4 6L-14 5Z M-13 -2L-5 0L-10 2Z M13 -2L5 0L10 2Z',
  'M-3 -12H3L5 -8L10 -9L13 -4L10 0L13 4L10 9L5 8L3 12H-3L-5 8L-10 9L-13 4L-10 0L-13 -4L-10 -9L-5 -8Z M-5 0A5 5 0 1 0 5 0A5 5 0 1 0 -5 0',
  'M0 -12L14 -8L11 4L0 13L-11 4L-14 -8Z M-7 -5L0 6L7 -5L0 0Z',
  'M0 -15L4 -4L15 0L4 4L0 15L-4 4L-15 0L-4 -4Z',
  'M-14 -6L-8 -11H9L14 -5V4L8 10H-8L-14 4Z M-7 0L0 -6L7 0L0 6Z',
  'M-18 -9H-10V-1H-18ZM-10 -1H-2V7H-10ZM-2 -9H6V-1H-2ZM6 -1H14V7H6ZM14 -9H22V-1H14Z',
  'M-18 -8L-7 0L0 -12L7 0L18 -8L13 8H-13ZM-13 11H13V13H-13Z'
 ][id]
 const corners=[0,1,2,3].map(n=>`<g transform="translate(${n%2?398:2} ${n>1?258:2}) scale(${n%2?-1:1} ${n>1?-1:1})"><path d="M0 64V16Q0 0 16 0H82L46 5H17Q6 6 6 18Z" fill="url(#g)"/><path d="M2 32L8 8L32 2L17 16Z" fill="${color}" stroke="#ffe0a2"/><path d="M10 40Q26 12 60 9" fill="none" stroke="${color}"/></g>`).join('')
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 260" preserveAspectRatio="none"><defs><linearGradient id="g"><stop stop-color="#aa732b"/><stop offset=".48" stop-color="#fff5c3"/><stop offset="1" stop-color="#bc8e3b"/></linearGradient></defs><rect x="2" y="2" width="396" height="256" rx="16" stroke="${color}" stroke-width="2" fill="none"/>${corners}<g transform="translate(200 16)"><path d="M-94 -14H94L28 -7L0 16L-28 -7Z" fill="#0c1415" stroke="url(#g)"/><path fill="${color}" stroke="#ffdfa1" stroke-width="1" fill-rule="evenodd" d="${crest}"/></g></svg>`
 return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)
}
let clubMetal
function loadClubMetal(look){
 const j=look?.villaJewels
 if(j?.ring==null&&!j?.arms?.some(a=>a.length))return
 if(!clubMetal){clubMetal=new Image();clubMetal.src='./villa-collections/metal.webp'}
 const img=clubMetal
 return Promise.all([img.decode().catch(()=>{if(clubMetal===img)clubMetal=null}),j.ring!=null&&j.ring<7?loadWeeklyAtlas().catch(()=>{}):null])
}
const metalFinish=value=>({1:'hue-rotate(-19deg) saturate(.66) brightness(.8)',5:'grayscale(1) brightness(.93)',25:'sepia(.4) hue-rotate(155deg)',50:'hue-rotate(235deg)',100:'grayscale(1) brightness(.55)',250:'hue-rotate(-52deg)',500:'hue-rotate(115deg)'})[value]||'none'
function paintVillaJewels(c,look,standing,bodyHeight,bodyWidth=c.canvas.width){
 const set=look.villaJewels;if(!set)return
 const palette={1:'#bc7848',5:'#c8d3df',10:'#f9ba35',25:'#75d8ff',50:'#b472ed',100:'#455064',250:'#f04463',500:'#16e9bc'}
 c.save();c.scale(bodyWidth/(standing?1024:1179),bodyHeight/(standing?1536:1334))
 for(const [side,a] of set.arms.entries()){
  const pos=standing?metalAnchor(look,side):(side?{x:978,y:434,angle:-.35,width:68}:{x:320,y:700,angle:.28,width:68})
  c.save();c.translate(pos.x,pos.y);c.rotate(standing?pos.angle*.63:pos.angle)
  a.forEach((v,i)=>{
   c.save();const w=pos.width*(standing?.986:1.02)
   const hasWatch=side&&(look.villaKit?.watch===8||look.watch&&look.watch!=='none')
   const series=!side&&look.villaKit?.seriesBand!=null
   const budget=(hasWatch||series) ? .39 : .55
   const h=standing?Math.min(pos.width*.247,pos.width*budget/a.length):13
   const lift=pos.width*(a.length>1?.189:.108)
   const offset=hasWatch?-pos.width*.36-i*h:series?pos.width*.22+i*h:((a.length-1)/2-i)*h-lift
   c.translate(0,standing?offset:-i*h-4)
   if(standing&&clubMetal?.naturalWidth){
    c.filter=metalFinish(v)
    c.shadowColor='#1d0d06be';c.shadowBlur=w*.046;c.shadowOffsetY=w*.044
    c.globalCompositeOperation="source-atop"
    c.drawImage(wristSurface(clubMetal,false,v===5||v===25?380:80),-w/2,-h*.69,w,h*1.32)
    c.restore();return
   }
   let g=c.createLinearGradient(-w/2,0,w/2,0);['#281c16',palette[v],'#fff4d4',palette[v],'#34241f'].forEach((col,j)=>g.addColorStop([0,.22,.33,.54,1][j],col))
   c.fillStyle=g;c.strokeStyle='#38291f';c.lineWidth=1.6;c.beginPath();c.roundRect(-w/2,-h/2,w,h,h*.35);c.fill();c.stroke()
   c.fillStyle='#ffedbb';for(let j=-3;j<=3;j++){c.beginPath();c.arc(w*j*.119,0,1.8,0,Math.PI*2);c.fill()}
   c.restore()
  });c.restore()
 }
 if(set.ring!=null&&(!standing||!look.gloves||look.gloves==='none')){
  const pos=standing?metalAnchor(look,look.ring==='monthChampion'?0:1,true):{x:1027,y:474,angle:-.45,width:38}
  c.translate(pos.x,pos.y);c.rotate(pos.angle);let r=pos.width*.54
  if(standing&&clubMetal?.naturalWidth){
   const {e:x,f:y}=c.getTransform()
   c.canvas.ringCenter={x,y}
   const jewel=weeklyRing(set.ring,set.gold)
   if(jewel){wearSignet(c,jewel,r*.76);c.restore();return}
   r*=.69;
   if(!set.gold)c.filter='grayscale(1)'
   c.drawImage(clubMetal,245,700,745,535,-r*1.36,-r,2.72*r,2*r)
   if(set.ring!==7){
    c.filter='none'
    const gem=c.createLinearGradient(-r,-r,r,r)
    gem.addColorStop(0,'white');gem.addColorStop(.4,['#a745db','#12925d','#155fc4','#1bd5ea','#e4273a','#fa8510','#f4bd21'][set.ring]);gem.addColorStop(1,'#090815')
    c.fillStyle=gem;c.beginPath()
    for(let i=0;i<8;i++)c.lineTo(r*.72*Math.cos(i*Math.PI/4),r*.69*Math.sin(i*Math.PI/4))
    c.closePath();c.fill()
   }
   c.restore();return
  }
  const band=c.createLinearGradient(-r,0,r,0)
  ;(set.gold?['#593719','#ffdb83','#fff8dc','#b57d37','#f5c46b']:['#4a505b','#cadbea','#fff','#737e91','#dce9ef']).forEach((col,i)=>band.addColorStop(i/4,col))
  c.shadowColor='#210e07a0';c.shadowBlur=3;c.shadowOffsetY=3;c.fillStyle=band;c.fillRect(-r*1.08,-r*.51,2.16*r,1.02*r);c.shadowOffsetY=0;c.shadowBlur=0
  c.fillStyle=band;c.strokeStyle='#3d2818';c.lineWidth=2;c.beginPath();c.ellipse(0,0,r,r*.89,0,0,Math.PI*2);c.fill();c.stroke()
  c.fillStyle=['#a745db','#12925d','#155fc4','#1bd5ea','#e4273a','#fa8510','#f4bd21','#171e29'][set.ring];c.beginPath()
  for(let i=0;i<8;i++)c.lineTo(r*.72*Math.cos(i*Math.PI/4),r*.69*Math.sin(i*Math.PI/4));c.closePath();c.fill()
  if(set.ring===7){
   c.fillStyle='#414659';c.beginPath();c.moveTo(-r*.65,0);c.lineTo(-r*.25,-r*.62);c.lineTo(r*.34,-r*.56);c.lineTo(r*.55,-r*.17);c.closePath();c.fill()
   c.fillStyle=band;c.textAlign='center';c.font='bold '+r+'px serif';c.fillText('♠',0,r*.31)
  }
  c.fillStyle='#fffa';c.beginPath();c.arc(-r*.24,-r*.31,r*.15,0,Math.PI*2);c.fill()
 }
 c.restore()
}

const outfitLayers=new Map()
function hasVillaOutfit(v){
 const id=v?.villaKit?.outfit
 return Number.isInteger(id)&&id>=0&&id<=8
}
// Wrist centres in 1024 x 1536 art, sleeve angle and width correction.
const sleeveFit=[
 [189,828,756,.18,.89],[193,825,748,.19,.91],[194,830,753,.145,.84],
 [193,826,746,.21,.94],[185,834,755,.18,1],[214,805,755,.14,.88],[192,824,765,.11,1],null,[194,830,753,.145,.84]
]
function loadOutfit(id){
 if(outfitLayers.has(id))return outfitLayers.get(id)
 const paths=[id===7?'./villa-collections/royal.webp':'./villa-collections/look-'+id+'.webp',id===7?'./assets/player-hall/wardrobe/summer/monkeyFace-v7.webp':null,'./villa-collections/hands.webp','./villa-collections/metal.webp']
 if(id===4){
  paths[0]='./villa-collections/knockout-500.webp'
  paths.push('./villa-collections/knockout-glove.webp')
 }
 const layers=paths.map(src=>{if(!src)return null;const im=new Image();im.src=src;return im})
 const entry={layers,loaded:false}
 entry.ready=Promise.all(layers.map(im=>im?.decode())).then(()=>{entry.loaded=true}).catch(()=>{outfitLayers.delete(id)})
 outfitLayers.set(id,entry);return entry
}
// Lower silhouette of each head, sampled on the 300 x 450 outfit grid.
// Each point is [distance from center, height from top]. Blend across fur.
const collarProfiles=[
 [[0,84],[12,77],[29,65],[34,55],[46,48]],
 [[0,93],[15,82],[29,69],[35,52],[46,47]],
 [[0,82],[15,78],[27,69],[34,58],[46,50]],
 [[0,83],[13,78],[27,68],[34,51],[46,46]],
 [[0,86],[15,80],[28,69],[36,61],[46,49]],
 [[0,86],[20,82],[29,76],[40,71],[44,56]],
 [[0,79],[10,75],[22,66],[32,57],[38,44],[45,40]]
]
function collarBoundary(id,width){
 const points=collarProfiles[id]
 return Float32Array.from({length:width},(_,col)=>{
  const x=Math.abs((col+.5)*300/width-150)
  for(let i=1;i<points.length;i++){
   const [right,y]=points[i]
   if(x<=right){
    const [left,start]=points[i-1]
    return start+(y-start)*(x-left)/(right-left)
   }
  }
  return points.at(-1)[1]
 })
}
// Material pass on the transparent garment or vehicle, before hands and jewels.
function championFinish(cv,id,cloth=false){
 const c=cv.getContext('2d'),w=cv.width,h=cv.height
 const frame=c.getImageData(0,0,w,h),p=frame.data
 const collar=cloth&&collarBoundary(id,w)
 const [r,g,b]=[[165,86,255],[32,207,139],[45,128,255],[68,226,255],[250,49,67],[255,109,20],[255,191,65],[185,27,65]][id]
 for(let j=0;j<p.length;j+=4){
  if(!p[j+3])continue
  const x=j/4%w/w,y=Math.floor(j/4/w)/h
  let mix=1
  if(cloth&&y<.24){
   const distance=y*450-collar[j/4%w]
   if(distance<=-3)continue
   const t=Math.min(1,(distance+3)/6)
   mix=t*t*(3-2*t)
  }
  const l=(p[j]*.28+p[j+1]*.57+p[j+2]*.15)/255
  const sat=Math.max(p[j],p[j+1],p[j+2])-Math.min(p[j],p[j+1],p[j+2])
  const t=x+.16*y
  const stripe=!cloth&&y<.56&&((t>.68&&t<.733)||(t>.742&&t<.752))
  const belt=y>.37&&y<.46&&sat>38&&p[j+1]>p[j+2]*1.3
  const accent=cloth?(id===4?belt:id!==6&&sat>38&&x>.39&&x<.61):stripe||sat>65&&l<.6
  if(!cloth&&l<.065&&!stripe)continue
  const v=cloth?Math.pow(l,id===6?.42:.51)*285:Math.pow(l,.73)*266
  const a=accent?Math.min(1,l*1.35+(stripe?.24:.18)):0
  const light=accent?Math.max(0,l-.58)*400:v
  p[j]+=(light*.94+a*r-p[j])*mix
  p[j+1]+=(light*.98+a*g-p[j+1])*mix
  p[j+2]+=(light*1.04+a*b-p[j+2])*mix
 }
 c.putImageData(frame,0,0)
 if(cloth){
  c.save();c.setTransform(w/1024,0,0,h/1536,0,0)
  c.globalCompositeOperation='source-atop'
  const foil=c.createLinearGradient(0,0,1024,680)
  ;['#25384b00','#fbffff44','#52689c25','#fff9ec55','#30395511'].forEach((v,n)=>foil.addColorStop(n/4,v))
  c.fillStyle=foil
  for(let y=276;y<340;y+=2){
   c.globalAlpha=(y-276)/64
   c.fillRect(0,y,1024,2)
  }
  c.globalAlpha=1;c.fillRect(0,340,1024,1196)
  c.restore()
 }
 return cv
}
function drawVictoryStars(c,id,cups){
  if(!Number.isSafeInteger(cups)||cups<1)return
  c.save()
  c.translate(613,327);c.rotate(-.09)
  c.beginPath();c.moveTo(-54,-21);c.lineTo(54,-21);c.lineTo(45,15);c.lineTo(0,30);c.lineTo(-45,15);c.closePath()
  c.fillStyle='#19242f';c.fill();c.strokeStyle=weeklyStones[id]||'#fff';c.lineWidth=5;c.stroke()
  const count=cups
  const rows=Math.max(1,Math.ceil(Math.sqrt(count/3)))
  const cols=Math.ceil(count/rows)
  const radius=Math.min(16,45/Math.max(1,cols),17/rows)
  c.lineWidth=radius*.13;c.strokeStyle='#4a3010';c.fillStyle='#fff5cb'
  for(let n=0;n<count;n++){
   const row=Math.floor(n/cols),length=Math.min(cols,count-row*cols)
   const x=(n%cols-(length-1)/2)*radius*2.08
   const y=(row-(rows-1)/2)*radius*2
   c.beginPath()
   for(let j=0;j<10;j++){
    const a=j*Math.PI/5,d=j%2?radius*.45:radius
    c.lineTo(x+Math.sin(a)*d,y-Math.cos(a)*d)
   }
   c.closePath();c.stroke();c.fill()
  }
  c.restore()
}
async function repeatArt(i,target,outfitCups){
 if(i===7&&target===5){
  const cv=document.createElement('canvas');cv.width=1254;cv.height=510
  cv.getContext('2d').drawImage(await prizeImage('fleet'),0,-744)
  return championFinish(cv,7)
 }
 if(target===5||i===7)return prizeCar(i,0,true)
 const look={outfitCups,villaKit:{outfit:i,platinum:i},watch:'none'}
 await loadOutfit(i).ready
 return royalPortrait(look)
}
// Collection suits arrive as single painted outfits. Fit the centre panel
// before adding hands, watches and rings. Leave the head, cuffs and feet fixed.
const villaFits=new WeakMap();
function villaFabric(sprite,body){
 if(!body)return sprite;
 let cache=villaFits.get(sprite);
 if(!cache){cache=new Map();villaFits.set(sprite,cache)}
 if(cache.has(body))return cache.get(body);
 const cv=document.createElement('canvas');
 cv.width=sprite.naturalWidth;cv.height=sprite.naturalHeight;
 const x=cv.getContext('2d'),scale=cv.width/1024;
 const amount=body==='bodyBelly'?39:body==='bodySlim'?-21:1;
 for(let row=0;row<cv.height;row++){
  const y=row*1536/cv.height;
  const torso=easeFit((y-280)/375)*(1-easeFit((y-735)/335));
  const thigh=easeFit((y-775)/230)*(1-easeFit((y-1020)/315));
  const chest=Math.sin(Math.PI*easeFit((y-280)/300));
  const shift=(amount*(torso+.32*thigh)+chest*13-8*easeFit((y-580)/150)*(1-easeFit((y-730)/160)))*scale;
  if(!shift){x.drawImage(sprite,0,row,cv.width,1,0,row,cv.width,1);continue}
  const a=178*scale,b=280*scale,mid=cv.width/2;
  const src=[0,mid-b,mid-a,mid+a,mid+b,cv.width];
  const dest=[0,mid-b,mid-a-shift,mid+a+shift,mid+b,cv.width];
  for(let i=0;i<5;i++)x.drawImage(sprite,src[i],row,src[i+1]-src[i],1,dest[i],row,dest[i+1]-dest[i]+.35,1);
 }
 x.scale(scale,cv.height/1536);
 fabricLight(x,512,311,154,87,'#150b0866');
 fabricLight(x,466,404,186,127,'#fff4d81a');
 for(const s of [-1,1]){
  fabricLight(x,512+s*(173+amount),582,86,277,'#130a075e');
  fabricLight(x,512+s*137,1030,90,189,'#fff4e012');
 }
 const design=sprite.src.split('/').pop().split('.')[0];
 const trims={'look-0':'#59224b','look-1':'#183b31','look-2':'#143a58','look-3':'#0a515b','knockout-500':'#7b151a','look-5':'#913819','look-6':'#754e2c',royal:'#2c1729','look-8':'#233b44'};
 x.save();x.beginPath();x.rect(258,320,508,455);x.clip();
 fabricLight(x,512,526,284,360,(trims[design]||'#28232a')+'55');x.restore();
 fabricLight(x,513,797,230,78,'#0c090852');
 if(body==='bodyBelly')fabricLight(x,475,629,211,167,'#fff4d820');
 if(cache.size>=2)cache.delete(cache.keys().next().value);
 cache.set(body,cv);return cv;
}
function royalPortrait(look,scale=1,ringDetail=false){
 const id=hasVillaOutfit(look)?look.villaKit.outfit:7
 const assets=loadOutfit(id);if(!assets.loaded)return null
 const [sprite,head]=assets.layers
 const canvas=document.createElement('canvas')
 canvas.width=1024*scale;canvas.height=1536*scale
 const c=canvas.getContext('2d');c.imageSmoothingQuality='high'
 c.save();c.scale(scale,scale)
 c.drawImage(villaFabric(sprite,look.body),0,0,1024,1536)
 if(id===7){
 // Keep the jacket and cuffs. Compose the same face and hand layers as the wardrobe.
 c.clearRect(325,0,380,234)
 // Cut the original cuffs above the white fabric.
 for(const x of [190,834])c.clearRect(x-95,716,190,258)
 if(wholeHead?.naturalWidth)drawSeriesHead(c,wholeHead,374,4,276,302);else c.drawImage(head,358,-5,308,308)
 c.save();c.clip(new Path2D('M425 0H599V27L613 27L603 77Q512 40 419 77L411 27H425Z'));c.drawImage(sprite,0,0,1024,1536);c.restore()
 }
 if(id<7){
  if(look.villaKit.platinum===id)championFinish(canvas,id,true)
  drawVictoryStars(c,id,look.outfitCups)
 }
 wearPrizes(c,look.villaKit,id)
 const [, ,hands,metal]=assets.layers
 const set=look.villaJewels||{}
 for(const side of [0,1]){
  const stack=set.arms?.[side]||[]
  const watch=side&&look.watch&&look.watch!=='none'&&wardrobeImage(wornWatchSource(look.watch))
  c.save()
  if(!side){c.translate(1024,0);c.scale(-1,1)}
  // Sleeve, wrist and accessories share a local axis. The cuff overlaps the wrist.
  if(id!==7){
   const [left,right,y,angle,width]=sleeveFit[id]
   c.translate(side?right:1024-left,y);c.rotate(-angle);c.scale(width,.96)
   // Keep the hand visible only for the separate ring close-up.
   if(id===4&&!ringDetail){
    // Keep the cuff centered on the wrist as the padded fist widens.
    c.drawImage(assets.layers[4],-108,-21,210,246)
    c.restore()
    continue
   }
   c.save()
   c.beginPath();c.moveTo(-44,7);c.quadraticCurveTo(0,-22,44,7);c.lineTo(95,26);c.lineTo(95,220);c.lineTo(-95,220);c.lineTo(-95,26);c.closePath();c.clip()
   c.drawImage(hands,630,0,624,1254,-80,-15,156,214)
   c.globalCompositeOperation='source-atop'
   const shade=c.createLinearGradient(0,-7,0,17)
   shade.addColorStop(0,'#130903ea');shade.addColorStop(1,'#13090300')
   c.fillStyle=shade;c.fillRect(-39,-9,78,26);c.restore()
  }else{
  c.translate(side?825:833,736);c.rotate(-.242)
  c.drawImage(hands,630,0,624,1254,-80,-15,156,214)
  c.save()
  c.globalCompositeOperation='source-atop'
  const shade=c.createLinearGradient(0,-5,0,14)
  shade.addColorStop(0,'#100806ed');shade.addColorStop(1,'#10080600')
  c.fillStyle=shade;c.fillRect(-41,-5,82,19);c.restore()
  const fabric=(colors)=>{
   const g=c.createLinearGradient(-42,0,42,0)
   colors.forEach(([stop,color])=>g.addColorStop(stop,color))
   return g
  }
  c.fillStyle=fabric([[0,'#322c2c'],[.08,'#a8a2a3'],[.22,'#eee9e6'],[.56,'#fffdfa'],[.87,'#d7d3d5'],[1,'#443e41']])
  c.fill(new Path2D('M-39 -25H39V1Q0 8 -39 1Z'))
  const fold=c.createLinearGradient(0,-10,0,1)
  fold.addColorStop(0,'#1b1215aa');fold.addColorStop(.55,'#1b121514');fold.addColorStop(1,'#1b121500')
  c.fillStyle=fold;c.fillRect(-39,-17,78,18);c.save()
  // Reuse the original jacket texture down to its curved hem.
  c.beginPath();c.moveTo(-70,-92);c.lineTo(70,-92);c.lineTo(70,-13)
  c.quadraticCurveTo(0,-2,-70,-13);c.closePath();c.clip()
  c.rotate(.242);c.translate(side?-825:-833,-736)
  if(!side){c.translate(1024,0);c.scale(-1,1)}
  const sx=side?740:100
  c.drawImage(sprite,sx,634,186,124,sx,634,186,124);c.restore()
  }
  c.shadowColor='#170c09ce';c.shadowBlur=3*scale;c.shadowOffsetY=2*scale
  const customWatch=side&&look.villaKit?.watch===8&&insignia?.naturalWidth
  const gap=Math.min(17,(watch?.naturalWidth||customWatch?31:62)/Math.max(stack.length,1))
  stack.forEach((value,i)=>{
   const y=9+(stack.length-i-.5)*gap
   const w=77+Math.max(0,y-35)*.38
   c.save()
   c.filter=metalFinish(value)
   c.translate(-.5,y);c.drawImage(wristSurface(metal,false,value===5||value===25?380:80),-w/2,-gap*.68,w,gap*1.3)
   c.restore()
  })
  if(customWatch){
   c.drawImage(insignia,628,726,626,386,-39,8+gap*stack.length,78,48)
  }else if(watch?.naturalWidth){
   const y=33+gap*stack.length+(stack.length?6:0),w=76+Math.max(0,y-37)*.42,h=w*watch.naturalHeight/watch.naturalWidth
   c.save();c.globalCompositeOperation='source-atop';c.translate(0,y);c.drawImage(wristSurface(watch,true,-1,false,look.watch),-w/2,-h/2,w,h);c.restore()
  }
  // The monthly signet keeps its own hand, including with a collection outfit.
  if(!side)drawGrandGear(c,look,{x:0,y:34,angle:0,width:78,finger:{x:-26,y:126,width:28,angle:.19}})
  if(side&&look.ring==='monthChampion'){
   const art=ringArt('monthChampion')
   c.translate(-26,126);c.rotate(.19)
   c.drawImage(art,-18,-16,36,32)
  }else if(side===(look.ring==='monthChampion'?0:1)&&set.ring!=null){
   c.translate(-23,125);c.rotate(.30)
   const {e:x,f:y}=c.getTransform()
   c.canvas.ringCenter={x,y}
   const jewel=weeklyRing(set.ring,set.gold)
   if(jewel){wearSignet(c,jewel,14);c.restore();continue}
   r*=.69;
   if(!set.gold)c.filter='grayscale(1)'
   c.drawImage(metal,245,700,745,535,-18,-13,36,26)
   if(set.ring!==7){
    const gem=c.createLinearGradient(-7,-10,5,8)
    gem.addColorStop(0,'#fff');gem.addColorStop(.24,['#bc72ff','#25db91','#509cff','#75faff','#ff4862','#ffad25','#ffeb5d'][set.ring]);gem.addColorStop(1,['#390356','#023d25','#06125c','#044865','#66031f','#8b3306','#ad6406'][set.ring])
    c.filter='none';c.shadowColor='transparent';c.fillStyle=gem
    c.fill(new Path2D('M-6 -10H6L10 -6V5L6 9H-6L-10 5V-6Z'))
    c.fillStyle='#fff7';c.fill(new Path2D('M-9 -6L-6 -9H6L-4 -5L-9 4Z'))
    c.fillStyle='#12072b55';c.fill(new Path2D('M9 -5V5L6 8H-5L5 4Z'))
   }
  }
  c.restore()
 }
 wearSeriesJewelry(c,look,id)
 if(look.carry&&look.carry!=='none'){
  const fit=sleeveFit[id]
  paintCarry(c,look,1,1,{x:fit?fit[0]:190,y:fit?fit[2]+130:875})
 }
 c.restore()
 return canvas
}
function paintCarry(c,v,sx,sy,anchor){
 if(handItems.some(([id])=>id===v.carry)){
  const art=fashionArt('carry',v.carry);
  if(!art)return;
  const hand=anchor||metalAnchor(v,0,true);
  c.save();c.scale(sx,sy);c.translate(hand.x,hand.y);
  // Keep the curled fingers above the grip. Coordinates are relative to the ring joint.
  c.beginPath();c.rect(-500,-400,1000,1300);
  c.moveTo(-57,-30);c.bezierCurveTo(-71,2,-49,55,18,55);
  c.lineTo(26,42);c.quadraticCurveTo(8,27,10,-29);c.closePath();if(!hand.underPalm)c.clip('evenodd');
  c.shadowColor='#130803aa';c.shadowBlur=6;c.shadowOffsetY=5;
  if(v.carry==='spadeCane'){
   const h=1502-hand.y;
   const gold=c.createLinearGradient(-12,0,12,0);
   ['#6b4010','#ffda7c','#fff0ad','#a96b17','#462105'].forEach((col,i)=>gold.addColorStop(i/4,col));
   c.rotate(.064);c.fillStyle='#140f0b';c.fillRect(-11,36,22,h-36);
   c.shadowColor='transparent';c.fillStyle='#664630';c.fillRect(-6,45,4,h-53);
   c.fillStyle=gold;c.fillRect(-12,35,24,44);c.fillRect(-11,h-40,22,32);
   if(hand.underPalm){
    // Hook the handle around the outside of the palm, behind the knuckles.
    c.fillRect(-10,-5,20,46);
    c.beginPath();c.roundRect(-68,-11,94,20,9);c.fill();
    c.drawImage(art,-106,-102,74,104);
   }else{c.fillRect(-10,-50,20,90);c.drawImage(art,-44,-143,88,124)}
  }else if(v.carry==='whisky'){
   c.translate(hand.underPalm?-43:-81,18);c.rotate(-.05);c.drawImage(art,-64,-49,128,120);
  }else if(v.carry==='havana'){
   c.translate(hand.underPalm?1:-35,14);c.rotate(-.38);c.drawImage(art,-150,-16,176,32);
  }else{
   c.translate(-4,17);c.rotate(.025);
   c.drawImage(art,-177,0,354,254);
   c.shadowColor='transparent';c.fillStyle='#d5ac65';c.beginPath();c.roundRect(-89,204,178,31,5);c.fill();
   c.textAlign='center';c.textBaseline='middle';c.font='bold 22px Arial';c.fillStyle='#211706';
   c.fillText(v.ownerNickname||'Two Aces',0,220,165);
  }
  c.restore();return;
 }
 if(v.carry==='clubCase'){
  const bag=fashionArt('carry',v.carry)
  if(bag){
   c.save();c.scale(sx,sy)
   const grip=anchor||characterJewelryFit(v.body,0,'ring')
   c.translate(grip.x+12,grip.y+31)
   c.rotate(.042);c.shadowColor='#12090460';c.shadowBlur=6;c.shadowOffsetY=6
   c.drawImage(bag,0,bag.height*.14,bag.width,bag.height*.86,-171,14,342,229)
   c.shadowColor='transparent'
   c.beginPath();c.rect(-180,-80,133,105);c.rect(41,-80,145,105);c.rect(-180,8,360,20);if(!grip.underPalm)c.clip()
   c.drawImage(bag,-171,-23,342,265);c.restore()
  }
 }
}
// Draw the selected arm in its own viewport. A trouser leg may touch the thumb,
// so extracting a connected component from the finished portrait is ambiguous.
// A trouser or shoe change cannot affect the isolated wrist. Retain one
// finished crop per renderer, including every accessory and award in its key.
let previousHandPreview;
function paintHandPreview(canvas,look,slot){
 if(look.atelier||hasVillaOutfit(look))return drawHandPreview(canvas,look,slot);
 const {pants,shoes,...upper}=look;
 const key=JSON.stringify([slot,upper]);
 if(previousHandPreview?.key!==key){
  const art=document.createElement('canvas');
  drawHandPreview(art,look,slot);
  previousHandPreview={key,art};
 }
 const {art}=previousHandPreview;
 canvas.width=art.width;canvas.height=art.height;
 canvas.getContext('2d').drawImage(art,0,0);
}
function drawHandPreview(canvas,look,slot){
 const frame=look.atelier&&requestedFrame(look);
 if(frame?.canvas&&!hasVillaOutfit(look)){
  const side=slot==='bracelet'||(slot==='ring'&&look.ring==='monthChampion'&&look.villaJewels?.ring==null)?0:1;
  const f=cuffFit(palmFit(frame.bodyIndex,side,frame.arms[side],frame.top),look,frame.top);
  const full=atelierArt(look,{factor:slot==='ring'?1.85:slot==='bracelet'?1.32:1,x:(slot==='ring'?f.ringX:f.center)*1024/342,y:(slot==='ring'?f.ringY:slot==='bracelet'?f.wrist+6:f.wrist+13)*1536/522});
  if(full){canvas.width=full.width;canvas.height=full.height;canvas.getContext('2d').drawImage(full,0,0);return}
 }
 const bracelet=slot==='bracelet',ring=slot==='ring',side=bracelet||(ring&&look.ring==='monthChampion'&&look.villaJewels?.ring==null)?0:1,scale=3;
 const v=characterLook({...look,belt:'none',necklace:'none'});
 const image=wardrobeImage('body',v.body),hand=characterHandFit(v.body,side);
 const anchor=metalAnchor(v,side,ring);
 const width=bracelet?240:220,height=bracelet?320:ring?250:330;
 const x=Math.round(hand.x+hand.width/2-width/2),y=Math.round(anchor.y-(ring?117:110));
 canvas.width=width*scale;canvas.height=height*scale;
 const c=canvas.getContext('2d');c.imageSmoothingQuality='high';
 c.translate(-x*scale,-y*scale);
 const top=bodyTopArt(fashionArt('suit',v.suit),v);
 const cuffs=top?._cuffs,cuff=cuffs?.[side];
 c.save();c.scale(scale,scale);
 // Keep only the sleeve leading to this cuff. The torso may be wider than
 // the arm opening on a padded jacket, especially on the largest body.
 const center=cuff?.x??anchor.x,dir=side?-1:1;
 c.beginPath();c.moveTo(center-dir*128,610);c.lineTo(center+dir*94,610);
 c.lineTo(center+dir*64,cuff?740:716);c.lineTo(center+dir*64,cuff?760:728);
 c.lineTo(center-dir*128,cuff?760:728);c.closePath();c.clip();
 if(cuff)c.drawImage(top,512-top.width/2,220,top.width,top.height);
 else c.drawImage(image,0,0,1024,1536);
 c.restore();
 paintDetailedHands(c,image,v,true,scale,cuffs);
 paintAccessories(c,image,v,true,scale);
 paintVillaJewels(c,v,true,1536*scale,1024*scale);
 if(v.honorGear){
  c.save();c.scale(scale,scale);
  drawGrandGear(c,v,{...characterJewelryFit(v.body,0,'bracelet'),finger:characterJewelryFit(v.body,0,'ring')});
  c.restore();
 }
}
function characterLook(value){
 const v=applyVillaLook({...defaults,...value});
 if(v.villaJewels?.ring!=null&&v.ring!=='monthChampion')v.ring='none';
 if(v.villaJewels?.arms?.[0]?.length)v.bracelet='none';
 return v;
}
function renderCharacter(image,v,detailScale=1,ringDetail=false){
 const fitted=fittedCharacter(v);
 if(fitted!==v&&pendingAtelierPaint.has(v)){
  pendingAtelierPaint.set(fitted,pendingAtelierPaint.get(v));
  pendingAtelierPaint.delete(v);
 }
 const dressed=atelierArt(fitted);if(dressed)return dressed;
 if(typeof document!=='undefined'&&hasVillaOutfit(v)){
  const portrait=royalPortrait(applyVillaLook({...defaults,...v}),detailScale,ringDetail)
  if(portrait)return portrait
 }

 if(typeof document==='undefined'||!image.naturalWidth)return image;
 v=characterLook(v);const selectedBody=wardrobeImage('body',v.body);if((image.src.includes('standing-monkey')||image.src.includes('bodyBaseSlim-v4.webp'))&&selectedBody?.naturalWidth)image=selectedBody;const standing=image.src.includes('standing-monkey')||image.src.includes('bodyBase');const helmetImage=v.helmet!=='none'?loadHelmet(true,v.visor,true,v.helmet):null;
 const face=standing&&wardrobeImages.get(faceSource);
 const torso=standing&&detailScale===2&&v.suit==='none'&&wardrobeImages.get(wardrobeSourceFor('body',v.body)+'-detail');
 const key='character:'+JSON.stringify([v.villaJewels,v.villaKit,v.honorGear])+(torso?.naturalWidth||0)+':'+(wardrobeImages.get('summer-hairNatural')?.naturalWidth||0)+':'+(face?.naturalWidth||0)+':'+detailScale+':'+(handTexture(detailScale)?.naturalWidth||0)+':'+image.src+JSON.stringify([v.suit,v.pants,v.patch,v.patchText,v.ownerNickname,v.giftKeys,v.shoes,v.helmet,v.visor,v.glasses,v.watch,v.necklace,v.carry,v.ring,v.bracelet,v.gloves,v.belt,v.hat,v.hair,v.body,wardrobeImages.get('summer-shavedHead-v2')?.naturalWidth||0,wardrobeImages.get('summer-'+v.body.replace('body','legs'))?.naturalWidth||0,wardrobeImages.get('summer-belly'+v.suit[0].toUpperCase()+v.suit.slice(1))?.naturalWidth||0,...['suit','pants','shoes','glasses','watch','bracelet','gloves','necklace','hat','hair','body'].map(k=>wardrobeImages.get(wardrobeSourceFor(k,v[k]))?.naturalWidth||0)])+(helmetImage&&helmetImage.naturalWidth||0);
 if(artCache.has(key))return artCache.get(key);
 let canvas=document.createElement('canvas');canvas.width=image.naturalWidth;canvas.height=image.naturalHeight;
 let c=canvas.getContext('2d',{willReadFrequently:true});
 c.drawImage(image,0,0);
 // The standing body already has final colors: avoid reading and scanning 1.5M unchanged pixels.
 if(!(standing&&(image.src.includes('standing-monkey-underwear')||image.src.includes('bodyBase')))){
 const pixels=c.getImageData(0,0,canvas.width,canvas.height),d=pixels.data;
 const seatedPatterns=standing?{}:Object.fromEntries(['suit','pants','shoes'].map(k=>[k,seatedTextile(k,v[k])]));
 const colors=Object.fromEntries(['suit','pants','shoes'].map(kind=>[kind,[1,3,5].map(n=>parseInt(item(kind,v[kind]).color.slice(n,n+2),16))]));
 for(let y=0;y<canvas.height;y++)for(let x=0;x<canvas.width;x++){
  const n=(y*canvas.width+x)*4,r=d[n],g=d[n+1],b=d[n+2];
  if(standing&&(image.src.includes('standing-monkey-underwear')||image.src.includes('bodyBase')))continue;
  if(!d[n+3]||r<g*1.45||r<b*1.3||r<55)continue;
  const nx=x/canvas.width,ny=y/canvas.height;
  const shoe=standing?ny>.815:(nx>.55&&ny>.77)||(nx>.69&&ny>.51);
  // Keep the face and both hands completely outside the fabric mask.
  if(standing){if(ny<.145||(ny<.21&&nx>.42&&nx<.58)||(!shoe&&ny>.47&&ny<.61&&(nx<.28||nx>.72)))continue;}
  else if(!shoe&&(ny<.15||(nx>.15&&nx<.42&&ny<.25)||(nx>.73&&ny>.30&&ny<.515)))continue;
  const pants=standing?insidePolygon(nx,ny,[[.28,.45],[.72,.45],[.76,.83],[.24,.83]]):insidePolygon(nx,ny,[[.31,.50],[.50,.45],[.70,.48],[.85,.52],[.87,.72],[.56,.84],[.42,.71],[.30,.58]]);
  const rgb=colors[shoe?'shoes':pants?'pants':'suit'],light=r/255;
  d[n]=rgb[0]*light;d[n+1]=rgb[1]*light;d[n+2]=rgb[2]*light;
  const pattern=seatedPatterns[shoe?'shoes':pants?'pants':'suit'];if(pattern){const dx=n+4<d.length?(d[n+4]-r)/255:0,dy=n+canvas.width*4<d.length?(d[n+canvas.width*4]-r)/255:0,u=((x+dx*18+Math.sin(y*.035)*3)%96+96)%96,vv=((y+dy*14+Math.sin(x*.03)*2)%96+96)%96,sample=clothPrintSample(pattern,96,96,u,vv),alpha=sample[3]/255*.5*Math.max(.15,1-Math.max(Math.abs(dx),Math.abs(dy))*3);for(let channel=0;channel<3;channel++)d[n+channel]=d[n+channel]*(1-alpha)+sample[channel]*(.22+light*.9)*alpha;}
 }
 c.putImageData(pixels,0,0);
 }
 const cuffs=paintFashion(c,image,v,standing);
 if(detailScale===1)paintOutfitBonus(c,v,standing);
 if(v.patch!=='none')drawClothPatch(c,image,v,standing);
 drawGiftPatch(c,v,standing);
 if(v.helmet!=='none'&&helmetImage&&helmetImage.naturalWidth){
  // Reserve real headroom so a correctly proportioned shell can sit above the brow.
  const body=c.getImageData(0,0,canvas.width,canvas.height);
  // Preserve the body pixels explicitly when adding headroom (including in WebKit).
  canvas.height+=80;c=canvas.getContext('2d',{willReadFrequently:true});
  c.putImageData(body,0,80);c.translate(0,80);
  if(standing){
   c.save();c.scale(canvas.width/1024,image.naturalHeight/1536);
   // Bare ears must stay inside the helmet shell rather than protrude beside it.
   c.save();c.globalCompositeOperation='destination-out';c.beginPath();
   c.ellipse(366,111,38,59,0,0,Math.PI*2);c.ellipse(658,111,38,59,0,0,Math.PI*2);c.fill();c.restore();
   // A frontal shell has a real transparent face opening; no polygon cuts through its rim.
   c.shadowColor='#10080399';c.shadowBlur=7;c.shadowOffsetY=5;c.drawImage(helmetArt(true,v,true),340,-55,350,350);c.restore();
  }else{
  c.save();c.scale(canvas.width/1179,image.naturalHeight/1334);
  // Hide the exposed outer ear beneath the shell without touching the face or hand.
  c.save();c.globalCompositeOperation='destination-out';c.beginPath();c.ellipse(216,151,33,63,0,0,Math.PI*2);c.fill();c.restore();
  // Match the seated head tilt with the frontal shell instead of cutting a side-view helmet.
  c.translate(390,145);c.rotate(-.18);
  // Both visor states share a frontal shell and the same head registration.
  c.shadowColor='#10080399';c.shadowBlur=7;c.shadowOffsetY=5;c.drawImage(helmetArt(true,v,true),-190,-185,380,350);c.restore();
  // Restore only the collar below the padded ear cup, following its curved seam.
  // A broad diagonal patch here used to flatten the helmet's lower right edge.
  c.save();c.scale(canvas.width/1179,image.naturalHeight/1334);c.beginPath();
  c.moveTo(443,206);c.lineTo(474,190);c.bezierCurveTo(472,222,465,247,448,268);c.lineTo(434,258);c.closePath();
  c.moveTo(548,251);c.bezierCurveTo(548,278,531,299,508,310);
  c.bezierCurveTo(494,318,481,330,475,350);
  c.lineTo(580,350);c.lineTo(600,285);c.closePath();c.clip();
  const collar=document.createElement('canvas');collar.width=image.naturalWidth;collar.height=image.naturalHeight;
  collar.getContext('2d').putImageData(body,0,0);
  c.drawImage(collar,0,0,1179,1334);c.restore();
  // The hand rests in front of the helmet, just as it rests in front of the chin.
  c.save();c.scale(canvas.width/1179,image.naturalHeight/1334);c.beginPath();
  c.moveTo(191,249);c.bezierCurveTo(198,194,275,204,324,231);
  c.bezierCurveTo(349,247,396,277,383,310);c.lineTo(350,340);
  c.lineTo(278,328);c.lineTo(201,289);c.closePath();c.clip();
  c.drawImage(image,0,0,1179,1334);c.restore();
  }
 }
 if(detailScale>1){const headroom=canvas.height-image.naturalHeight,enlarged=document.createElement('canvas');enlarged.width=canvas.width*detailScale;enlarged.height=canvas.height*detailScale;const enlargedContext=enlarged.getContext('2d');enlargedContext.imageSmoothingQuality='high';enlargedContext.drawImage(canvas,0,0,enlarged.width,enlarged.height);canvas=enlarged;c=enlargedContext;if(headroom)c.translate(0,headroom*detailScale);}
 // Keep the original silhouette and draw close-up fur before the head and jewellery.
 if(torso?.naturalWidth){
  c.save();
  c.globalCompositeOperation='source-atop';
  c.scale(detailScale,detailScale);
  c.drawImage(torso,112,196,800,torso.naturalHeight*800/torso.naturalWidth);
  c.restore();
 }
 const bodyHeight=canvas.height;
 // A loaded helmet already contains the face opening and the chin guard.
 if(face?.naturalWidth&&!helmetImage?.naturalWidth){
  c.save();
  c.scale(canvas.width/1024,bodyHeight/1536);
  c.imageSmoothingQuality='high';
  c.clearRect(320,0,384,247);
  if(v.suit==='emeraldBomber'){
   // Expose the player's neck inside the bomber collar.
   c.save();c.beginPath();c.moveTo(468,266);c.lineTo(556,266);
   c.lineTo(521,313);c.lineTo(503,313);c.closePath();c.clip();
   c.drawImage(image,0,0,1024,1536);c.restore();
  }
  if(wholeHead?.naturalWidth)drawSeriesHead(c,wholeHead,374,4,276,302);
  else c.drawImage(face,365,0,294,294);
  c.restore();
 }
 if(v.hair!=='hairNatural'&&v.hat==='none'&&v.helmet==='none'){
  const hair=fashionArt('hair',v.hair);
  const base=wardrobeImage('summer-shavedHead-v2');
  if(hair&&base?.naturalWidth&&standing&&face?.naturalWidth&&(v.hair==='hairBald'||v.hair==='hairProfessor')){
   // Blend only the scalp, keeping the new brows and ears.
   const scalp=document.createElement('canvas');scalp.width=440;scalp.height=176;
   const sc=scalp.getContext('2d');sc.scale(2,2);
   sc.drawImage(base,-82,-36,384,440);
   sc.globalCompositeOperation='destination-in';
   const fade=sc.createLinearGradient(0,49,0,88);
   fade.addColorStop(0,'black');fade.addColorStop(1,'transparent');
   sc.fillStyle=fade;sc.fillRect(0,0,220,88);
   c.save();c.scale(canvas.width/1024,bodyHeight/1536);
   c.globalCompositeOperation='source-atop';c.drawImage(scalp,402,0,220,88);c.restore();
  }
  if(hair&&base?.naturalWidth&&standing&&!face?.naturalWidth){
   c.save();c.scale(canvas.width/1024,bodyHeight/1536);c.beginPath();c.rect(320,0,384,230);c.clip();c.clearRect(320,0,384,230);c.drawImage(base,320,0,384,320);
   // Keep the player's original eyes, nose, mouth and beard pixels.
   c.save();c.beginPath();c.moveTo(423,92);c.quadraticCurveTo(512,72,600,97);c.lineTo(624,170);c.lineTo(637,258);c.lineTo(588,306);c.lineTo(434,306);c.lineTo(383,248);c.lineTo(402,161);c.closePath();c.clip();c.drawImage(image,0,0,1024,1536);c.restore();c.restore();
  }
  if(hair&&v.hair!=='hairBald'){
   const fit=hairOverlayFits[v.hair]||[264,150,114],w=fit[0],h=fit[1],baseline=(standing?90:95)+h-(fit[2]??h*hairlineAnchor(hair));
   const headroom=Math.ceil(Math.max(0,h-baseline+8)*canvas.width/(standing?1024:1179));
   const body=c.getImageData(0,0,canvas.width,canvas.height);canvas.height+=headroom;c=canvas.getContext('2d',{willReadFrequently:true});c.putImageData(body,0,headroom);c.translate(0,headroom);
   c.save();c.scale(canvas.width/(standing?1024:1179),bodyHeight/(standing?1536:1334));c.translate(standing?512:383,baseline);if(!standing)c.rotate(-.22);
   const forehead=(standing?90:95)-baseline;if(!newHairArt.has(v.hair)){c.beginPath();c.moveTo(-w/2,-h-1);c.lineTo(w/2,-h-1);c.lineTo(w/2,20);c.bezierCurveTo(w*.3,15,w*.28,forehead,0,forehead);c.bezierCurveTo(-w*.28,forehead,-w*.3,15,-w/2,20);c.closePath();c.clip();}c.shadowColor='#12080488';c.shadowBlur=6;c.shadowOffsetY=4;c.drawImage(hair,-w/2,-h,w,h);c.restore();
  }
  if(hair&&standing&&!face?.naturalWidth){c.save();c.scale(canvas.width/1024,bodyHeight/1536);c.beginPath();c.rect(320,0,384,230);c.clip();c.beginPath();c.moveTo(423,92);c.quadraticCurveTo(512,72,600,97);c.lineTo(624,170);c.lineTo(637,258);c.lineTo(588,306);c.lineTo(434,306);c.lineTo(383,248);c.lineTo(402,161);c.closePath();c.clip();c.drawImage(image,0,0,1024,1536);c.restore();}
 }
 if(standing&&v.villaKit?.outfit!=null){
  c.save();c.translate(0,canvas.height-bodyHeight);c.scale(canvas.width/1024,bodyHeight/1536)
  paintPrizeVest(c,v.villaKit.outfit);c.restore()
 }
 // Ordinary eyewear sits beneath hat brims; motocross goggles sit over the helmet opening.
 if(v.hat!=='outfit_enduro_hat')paintCharacterGlasses(c,image,v,standing,detailScale);
 if(v.hat!=='none'&&v.helmet==='none'){
  let hat=fashionArt('hat',v.hat);
  if(hat){
   const themedHat=themedPieces.get(v.hat)?.outfit;
   if(themedHat==='fisherman'){
    const key='fisherman-hat-open-crown',cached=wardrobeCrops.get(key);
    if(cached)hat=cached;else{const fitted=document.createElement('canvas');fitted.width=hat.width;fitted.height=Math.round(hat.height*.82);const hx=fitted.getContext('2d');hx.drawImage(hat,0,0,hat.width,hat.height*.72,0,0,hat.width,hat.height*.72);hx.drawImage(hat,0,hat.height*.72,hat.width,hat.height*.28,0,hat.height*.72,hat.width,hat.height*.10);wardrobeCrops.set(key,fitted);hat=fitted;}
   }
   const themedHatFits={fisherman:{width:330,height:.88,bottom:101},bath:{width:270,height:.82,bottom:92},garden:{width:350,height:.90,bottom:277},space:{width:400,height:1,bottom:315},enduro:{width:390,height:1,bottom:305}};
   const fit=themedHatFits[themedHat]||{final_don_hat:{width:317,height:.91,bottom:95},final_acesLegend_hat:{width:305,height:.88,bottom:96},clubStetson:{width:392,height:.75,bottom:105},clubGhutra:{width:434,height:.82,bottom:334,offsetX:0},clubAudio:{width:340,height:.6,bottom:195},strawSun:{width:360,height:.90,bottom:98,offsetX:0,angle:0},italianFedora:{width:292,height:.86,bottom:102},pokerWhiteCap:{width:250,height:.82,bottom:106},pokerBurgundyCap:{width:250,height:.82,bottom:106},papakha:{width:256,height:.94,bottom:93},ushanka:{width:270,height:.88,bottom:108},gopnikFlatCap:{width:264,height:.80,bottom:106},furBoyar:{width:272,height:.92,bottom:99},duckBucket:{width:242,height:.72,bottom:88},propellerCap:{width:236,height:.70,bottom:87},pokerFlatCap:{width:244,height:.73,bottom:106},pokerClassicCap:{width:246,height:.75,bottom:108}}[v.hat]||{width:302,height:.82,bottom:108};
   const w=fit.width,h=w*hat.height/hat.width*fit.height,baseline=fit.bottom;
   const headroom=Math.ceil(Math.max(0,h-baseline+10)*canvas.width/(standing?1024:1179));
   const body=c.getImageData(0,0,canvas.width,canvas.height);canvas.height+=headroom;c=canvas.getContext('2d',{willReadFrequently:true});c.putImageData(body,0,headroom);c.translate(0,headroom);
   c.save();c.scale(canvas.width/(standing?1024:1179),bodyHeight/(standing?1536:1334));
   c.translate((standing?512:383)+(fit.offsetX||0),baseline);if(!standing)c.rotate(-.22);else if(fit.angle)c.rotate(fit.angle);c.save();c.globalCompositeOperation='source-atop';c.scale(1,.16);const contact=c.createRadialGradient(0,12,10,0,12,w*.40);contact.addColorStop(0,'#160d0880');contact.addColorStop(.65,'#160d0840');contact.addColorStop(1,'#160d0800');c.fillStyle=contact;c.fillRect(-w*.5,-w*.5,w,w);c.restore();c.shadowColor='#100b0850';c.shadowBlur=2;c.shadowOffsetY=2;if(v.hat==='clubAudio'){
    // Keep the band continuous and fit the pads outside the temples.
    const sw=hat.width,sh=hat.height
    c.drawImage(hat,0,0,sw,sh*.45,-w/2,-h,w,h*.45)
    for(const side of [0,1]){
     c.save();if(side)c.scale(-1,1)
     c.drawImage(hat,0,sh*.445,sw*.43,sh*.555,-w*.49,-h*.555,w*.237,h*.555)
     c.restore()
    }
   }else {c.shadowColor='#10070588';c.shadowBlur=5;c.shadowOffsetY=4;c.drawImage(hat,-w/2,-h,w,h)}
   c.restore();
   if(standing&&(v.hat==='strawSun'||themedHat==='fisherman')){
    // The underside sits against the forehead; temples overlap its rear edge.
    c.save();c.scale(canvas.width/1024,bodyHeight/1536);c.globalCompositeOperation='source-atop';
    const shade=c.createLinearGradient(0,fit.bottom-2,0,fit.bottom+25);shade.addColorStop(0,'#180e0b99');shade.addColorStop(1,'#180e0b00');c.fillStyle=shade;
    c.beginPath();c.moveTo(418,fit.bottom-2);c.quadraticCurveTo(512,fit.bottom+8,606,fit.bottom-2);c.lineTo(595,fit.bottom+25);c.quadraticCurveTo(512,fit.bottom+17,429,fit.bottom+25);c.closePath();c.fill();
    c.restore();
   }
  }
 }

 // The same registered source is sampled directly at the requested resolution.
 paintDetailedHands(c,image,v,standing,detailScale,cuffs);
 if(v.hat==='outfit_enduro_hat')paintCharacterGlasses(c,image,v,standing,detailScale);
 if(standing)paintCarry(c,v,canvas.width/1024,bodyHeight/1536)
 paintAccessories(c,image,v,standing,detailScale);paintVillaJewels(c,v,standing,bodyHeight);
 if(standing&&v.honorGear){
  c.save();c.scale(canvas.width/1024,bodyHeight/1536)
  drawGrandGear(c,v,{...characterJewelryFit(v.body,0,'bracelet'),finger:characterJewelryFit(v.body,0,'ring')})
  c.restore()
 }
 if(standing&&v.villaKit&&insignia?.naturalWidth){
  c.save();c.scale(canvas.width/1024,canvas.height/1536)
  wearPrizes(c,v.villaKit,-1)
  if(v.villaKit.watch===8){
   const p=metalAnchor(v,1)
   c.translate(p.x,p.y);c.rotate(p.angle);c.drawImage(insignia,628,726,626,386,-p.width/2,-p.width*.3,p.width,p.width*.6)
  }
  c.restore()
 }
 if(standing&&v.villaKit){
  c.save();c.scale(canvas.width/1024,bodyHeight/1536)
  wearSeriesJewelry(c,v,-1)
  c.restore()
 }
 // Keep supersampled previews out of the portrait cache.
 if(detailScale>2)return canvas;
 while(artCache.size>=(compactHallArt?4:12))artCache.delete(artCache.keys().next().value);
 artCache.set(key,canvas);return canvas;
}



function drawCardQuad(ctx,image,points){const w=image.width,h=image.height;for(const ids of [[0,1,2],[0,2,3]]){const uv=[[0,0],[w,0],[w,h],[0,h]],a=uv[ids[0]],b=uv[ids[1]],c=uv[ids[2]],p=points[ids[0]],q=points[ids[1]],r=points[ids[2]],det=(b[0]-a[0])*(c[1]-a[1])-(c[0]-a[0])*(b[1]-a[1]);const A=((q[0]-p[0])*(c[1]-a[1])-(r[0]-p[0])*(b[1]-a[1]))/det,B=((q[1]-p[1])*(c[1]-a[1])-(r[1]-p[1])*(b[1]-a[1]))/det,C=((r[0]-p[0])*(b[0]-a[0])-(q[0]-p[0])*(c[0]-a[0]))/det,D=((r[1]-p[1])*(b[0]-a[0])-(q[1]-p[1])*(c[0]-a[0]))/det;ctx.save();ctx.beginPath();ctx.moveTo(...p);ctx.lineTo(...q);ctx.lineTo(...r);ctx.closePath();ctx.clip();ctx.transform(A,B,C,D,p[0]-A*a[0]-C*a[1],p[1]-B*a[0]-D*a[1]);ctx.drawImage(image,0,0);ctx.restore();}}
function decorateVehicle(ctx,v){const width=ctx.canvas.width,height=ctx.canvas.height;if(width!==1536||height!==1024)return;const pixels=ctx.getImageData(0,0,width,height),d=pixels.data,rgb=hex=>[1,3,5].map(n=>parseInt(hex.slice(n,n+2),16)),trim=rgb(item('trim',v.trim).color),leather=rgb(item('upholstery',v.upholstery).color),palette=chipPalette(v.chips).map(rgb);
 const rail=[[225,300],[1020,555],[1338,542],[1418,567],[1408,616],[1340,647],[1010,652],[235,375]],chipAreas=[[350,300,0,40,45],[405,330,2,40,45],[530,400,1,35,35],[625,449,0,38,35],[830,496,1,36,35],[977,531,1,42,40],[1240,438,2,45,45],[1320,495,0,44,35]];
 for(let y=0;y<height;y++)for(let x=0;x<width;x++){const n=(y*width+x)*4;if(d[n+3]<20)continue;const r=d[n],g=d[n+1],b=d[n+2],brightness=Math.max(r,g,b),wheel=((x-94)/60)**2+((y-453)/120)**2<1||((x-603)/90)**2+((y-755)/150)**2<1;
  if(v.trim!=='classic'&&!wheel&&r>b*1.5&&g>b*1.15){const l=brightness/255;d[n]=trim[0]*l;d[n+1]=trim[1]*l;d[n+2]=trim[2]*l;}
  if(v.upholstery!=='classic'&&!wheel&&brightness<85&&Math.max(r,g,b)-Math.min(r,g,b)<24&&(insidePolygon(x,y,rail)||insidePolygon(x,y,[[530,252],[650,245],[845,285],[1020,322],[1258,391],[1310,426],[1295,457],[1240,420],[1000,350],[810,308],[650,275],[535,286]]))){const l=.42+brightness/90;for(let k=0;k<3;k++)d[n+k]=leather[k]*l;if(v.upholstery==='diamond'&&(Math.abs((x+y*2)%64-32)<1.5||Math.abs((x-y*2)%64-32)<1.5)){d[n]=125;d[n+1]=116;d[n+2]=98;}}
  if(v.chips!=='classic'){const area=chipAreas.find(a=>((x-a[0])/a[3])**2+((y-a[1])/a[4])**2<1);if(area&&brightness>25&&Math.max(r,g,b)-Math.min(r,g,b)>35){const col=palette[area[2]],l=brightness/255;for(let k=0;k<3;k++)d[n+k]=col[k]*l;}}
 }
 // Fit the disk faces to the source artwork, not the centers of the wider tires.
 ctx.putImageData(pixels,0,0);const face=wheelFaceCanvas(v.wheels,v.wheelColor);for(const wheel of [[603,755,77,142],[94,453,49,112]]){ctx.save();ctx.translate(wheel[0],wheel[1]);ctx.rotate(-.095);ctx.drawImage(face,-wheel[2],-wheel[3],wheel[2]*2,wheel[3]*2);ctx.restore();}if(v.badges?.length){const quad=[[382,474],[563,549],[544,680],[380,598]];const panel=ctx.createLinearGradient(0,474,0,680),sample=(550*width+375)*4;panel.addColorStop(0,'rgb('+[0,1,2].map(k=>Math.round(d[sample+k]*1.05)).join(',')+')');panel.addColorStop(1,'rgb('+[0,1,2].map(k=>Math.round(d[sample+k]*.65)).join(',')+')');ctx.fillStyle=panel;ctx.beginPath();quad.forEach(([x,y],n)=>n?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fill();drawCardQuad(ctx,badgePlaqueCanvas(v.badges),quad);}if(v.cards!=='classic'){drawCardQuad(ctx,cardCanvas(v.cards,0),[[1016,500],[1084,481],[1181,542],[1112,562]]);drawCardQuad(ctx,cardCanvas(v.cards,1),[[1093,477],[1164,459],[1266,520],[1194,540]]);}
}


function badgeCanvas(id,look={}){const def=badgeDefinitions.find(b=>b[0]===id),c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');if(!def)return c;const [,title,baseSymbol,color]=def;const symbol=id==='millionaire'?(look.prizeTotal>=1000000?Math.floor(look.prizeTotal/1000000)+'М':'1М'):baseSymbol;const grad=x.createLinearGradient(80,40,440,480);grad.addColorStop(0,'#fff4c7');grad.addColorStop(.25,color);grad.addColorStop(.55,'#544833');grad.addColorStop(.8,color);grad.addColorStop(1,'#fff3c5');x.shadowColor='#0009';x.shadowBlur=18;x.shadowOffsetY=12;x.beginPath();if(id==='millionaire'||id==='day-hero')x.arc(256,256,204,0,Math.PI*2);else if(id==='rating-top10'){for(let n=0;n<6;n++){const a=n*Math.PI/3-Math.PI/2;x.lineTo(256+Math.cos(a)*215,256+Math.sin(a)*215);}x.closePath();}else{x.moveTo(80,88);x.quadraticCurveTo(256,0,432,88);x.lineTo(420,296);x.quadraticCurveTo(390,400,256,465);x.quadraticCurveTo(122,400,92,296);x.closePath();}x.fillStyle=grad;x.fill();x.shadowBlur=0;x.shadowOffsetY=0;const face=x.createLinearGradient(80,40,430,470);face.addColorStop(0,'#fff2ca');face.addColorStop(.3,color);face.addColorStop(.55,color);face.addColorStop(.78,color);face.addColorStop(1,'#f7e4b3');x.fillStyle=face;x.fill();x.strokeStyle=grad;x.lineWidth=20;x.stroke();// Large, simple marks remain readable on the parked car at mobile size.
x.save();x.clip();const enamel=x.createLinearGradient(0,80,0,460);enamel.addColorStop(0,id==='day-hero'?'#16647b':id==='millionaire'?'#174c39':'#172831');enamel.addColorStop(1,'#080e14');x.fillStyle=enamel;x.fillRect(0,0,512,512);x.strokeStyle=grad;x.lineWidth=32;x.stroke();x.strokeStyle='#f4ddb080';x.lineWidth=3;x.stroke();x.restore();
 x.fillStyle='#fff1c9';x.textAlign='center';x.textBaseline='middle';x.shadowColor='#0009';x.shadowBlur=3;x.shadowOffsetY=3;
if(id==='tournament-king'){x.beginPath();x.moveTo(143,322);x.lineTo(121,189);x.lineTo(199,238);x.lineTo(256,153);x.lineTo(313,238);x.lineTo(391,189);x.lineTo(369,322);x.closePath();x.fill();x.fillRect(147,337,218,22);}
else if(id==='day-hero'||id==='rating-top10'){x.font='900 112px Arial';x.fillText(id==='day-hero'?'ГЕРОЙ':'ТОП',256,205,320);x.font='900 126px Arial';x.fillText(id==='day-hero'?'ДНЯ':'10',256,315,320);}
else{x.font='bold '+(symbol.length>2?132:204)+'px Arial';x.fillText(symbol,256,270,306);}
x.shadowBlur=0;x.shadowOffsetY=0;return c;}

function patchCanvas(v){const c=document.createElement('canvas');c.width=512;c.height=192;const x=c.getContext('2d');x.fillStyle='#202529';x.beginPath();x.roundRect(8,8,496,176,16);x.fill();x.save();x.clip();for(let y=10;y<186;y+=4){x.strokeStyle=y%8?'#ffffff09':'#00000020';x.lineWidth=1;x.beginPath();x.moveTo(8,y);x.lineTo(504,y);x.stroke();}for(let xx=10;xx<504;xx+=5){x.fillStyle='#ffffff09';x.fillRect(xx,8,1,176);}const g=x.createLinearGradient(0,0,0,192);g.addColorStop(0,'#ffffff16');g.addColorStop(.3,'#ffffff00');g.addColorStop(1,'#00000030');x.fillStyle=g;x.fillRect(0,0,512,192);x.restore();x.strokeStyle='#090d10';x.lineWidth=7;x.stroke();x.beginPath();x.roundRect(18,18,476,156,10);x.strokeStyle='#b4a17a';x.lineWidth=3;x.setLineDash([7,6]);x.stroke();x.setLineDash([]);x.fillStyle='#fff0c4';x.font='bold 88px Arial';x.textAlign='center';x.textBaseline='middle';x.fillText(v.patch==='name'?(v.patchText||v.ownerNickname||'ВАШ НИК'):v.patch==='sevenTwo'?'7♠ 2♥':'A♠ A♥',256,99,450);return c;}
function giftLabel(look,kind){
 if(!look?.giftKeys?.includes(kind+':'+look[kind]))return '';
 return Array.from(String(look.ownerNickname||'').trim()).slice(0,20).join('');
}
function drawGiftPatch(c,look,standing){
 const nick=giftLabel(look,'suit');
 if(!nick||look.villaKit?.outfit!=null)return;
 c.save();
 c.scale(c.canvas.width/(standing?1024:1179),c.canvas.height/(standing?1536:1334));
 const shirt=look.suit==='stoneOvershirt';
 c.translate(...(standing?(shirt?[631,351]:[644,448]):[659,452]));
 c.rotate(standing?(shirt?.018:.064):.14);c.scale(.88,.88);
 c.fillStyle='#141514ef';c.strokeStyle='#d5b571';c.lineWidth=2;
 c.beginPath();c.roundRect(-81,-18,162,36,6);c.fill();c.setLineDash([3,2]);c.stroke();
 c.fillStyle='#ffe39c';c.font='bold 22px Arial';c.textAlign='center';c.textBaseline='middle';
 c.fillText('♠ '+nick,0,1,150);c.restore();
}
function drawClothPatch(ctx,image,v,standing){const ref=standing?[1024,1536]:[1179,1334],sx=ctx.canvas.width/ref[0],sy=ctx.canvas.height/ref[1],quad=(standing?[[345,421],[480,410],[486,460],[350,471]]:[[307,464],[447,430],[462,477],[322,512]]).map(([x,y])=>[x*sx,y*sy]);const left=Math.floor(Math.min(...quad.map(p=>p[0])))-2,top=Math.floor(Math.min(...quad.map(p=>p[1])))-2,width=Math.ceil(Math.max(...quad.map(p=>p[0])))-left+2,height=Math.ceil(Math.max(...quad.map(p=>p[1])))-top+2;const layer=document.createElement('canvas');layer.width=width;layer.height=height;const l=layer.getContext('2d',{willReadFrequently:true});drawCardQuad(l,patchCanvas(v),quad.map(([x,y])=>[x-left,y-top]));const patch=l.getImageData(0,0,width,height);l.clearRect(0,0,width,height);l.drawImage(image,left,top,width,height,0,0,width,height);const cloth=l.getImageData(0,0,width,height).data;for(let n=0;n<patch.data.length;n+=4){const light=Math.max(cloth[n],cloth[n+1],cloth[n+2])/180,shade=Math.min(1.08,Math.max(.42,.45+light*.55));for(let k=0;k<3;k++)patch.data[n+k]*=shade;patch.data[n+3]*=cloth[n+3]/255;}l.putImageData(patch,0,0);ctx.save();ctx.shadowColor='#0007';ctx.shadowBlur=1.4*sx;ctx.shadowOffsetY=1.3*sy;ctx.drawImage(layer,left,top);ctx.restore();}

// One spoke profile for the model, option cards and parked car.
function wheelDesign(id){const street={bronzeSix:[6,0,.025],deepFive:[5,0,.04],crossMesh:[12,.19,.008],splitY:[5,.14,.018],concaveTen:[10,0,.016],muscleFive:[5,0,.05],turbofan:[18,0,.028],triBlade:[3,0,.07],rallyMulti:[16,0,.012],splitStar:[10,.06,.012]}[id];if(street){const [count,split]=street,paths=[];for(let n=0;n<count;n++)for(const branch of split?[-1,1]:[0])paths.push(Array.from({length:21},(_,j)=>{const t=j/20,r=.12+.385*t,a=n*Math.PI*2/count+branch*split*t+(id==='turbofan'?.38*t:id==='triBlade'?.15*t:id==='muscleFive'?.055*t:0);return [Math.sin(a)*r,Math.cos(a)*r];}));return paths;}const curves=[];if(['fiveSpoke','splitSix','forged','legend'].includes(id)){const count=id==='fiveSpoke'?5:id==='splitSix'?6:id==='forged'?12:8;for(let n=0;n<count;n++)for(const branch of (id==='splitSix'?[-1,1]:[0])){const a=n*Math.PI*2/count;curves.push(Array.from({length:17},(_,j)=>{const t=j/16,r=.13+.375*t,angle=a+branch*.085*t+(id==='forged'?.22*t:0);return [Math.sin(angle)*r,Math.cos(angle)*r];}));}return curves;}for(let n=0;n<10;n++){const a=n*Math.PI/5;for(const branch of [-1,1]){const points=[];for(let j=0;j<=16;j++){const t=j/16,r=.13+.375*t,angle=a+branch*.115*t*t+.055*Math.sin(t*Math.PI);points.push([Math.sin(angle)*r,Math.cos(angle)*r]);}curves.push(points);}}return curves;}
function wheelPaintColor(look){return /^#[0-9a-f]{6}$/i.test(look?.wheelColor||'')?look.wheelColor:item('wheels',look?.wheels||defaults.wheels).color;}
function wheelFaceCanvas(id,color){const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d'),col=/^#[0-9a-f]{6}$/i.test(color||'')?color:item('wheels',id).color;x.translate(256,256);x.scale(430,-430);x.fillStyle='#070c11';x.beginPath();x.arc(0,0,.566,0,Math.PI*2);x.fill();x.strokeStyle=col;for(const [r,w]of [[.548,.026],[.505,.012]]){x.lineWidth=w;x.beginPath();x.arc(0,0,r,0,Math.PI*2);x.stroke();}x.lineWidth=({bronzeSix:.035,deepFive:.055,muscleFive:.065,triBlade:.09,turbofan:.03}[id]||.014);x.lineCap='round';for(const points of wheelDesign(id)){x.beginPath();points.forEach(([xx,yy],n)=>n?x.lineTo(xx,yy):x.moveTo(xx,yy));x.stroke();}for(let n=0;n<20;n++){const a=n*Math.PI/10;x.fillStyle=col;x.beginPath();x.arc(Math.sin(a)*.526,Math.cos(a)*.526,.006,0,Math.PI*2);x.fill();}x.fillStyle='#11171c';x.beginPath();x.arc(0,0,.14,0,Math.PI*2);x.fill();x.lineWidth=.012;x.stroke();x.save();x.scale(1,-1);x.fillStyle=col;x.textAlign='center';x.textBaseline='middle';x.font='.19px Georgia';x.fillText('♠',0,.006);x.restore();return c;}
function drawWheelPreview(canvas,id,color){if(!color||color.toLowerCase()===item('wheels',id).color.toLowerCase()){canvas.width=canvas.height=512;const im=new Image();im.onload=()=>{const x=canvas.getContext('2d');x.clearRect(0,0,512,512);x.drawImage(im,16,16,480,480);};im.src='./assets/player-hall/garage-icons/wheels/wheels-'+id+'-v1.webp';return;}canvas.width=canvas.height=512;const c=canvas.getContext('2d');c.shadowColor='#000a';c.shadowBlur=22;c.shadowOffsetY=18;const tire=c.createRadialGradient(185,150,80,256,256,228);tire.addColorStop(0,'#3b4045');tire.addColorStop(.55,'#24292e');tire.addColorStop(.8,'#10161b');tire.addColorStop(.93,'#353a40');tire.addColorStop(1,'#101419');c.fillStyle=tire;c.beginPath();c.arc(256,256,226,0,Math.PI*2);c.fill();c.shadowBlur=0;c.shadowOffsetY=0;for(let n=0;n<36;n++){c.save();c.translate(256,256);c.rotate(n*Math.PI/18);c.strokeStyle='#080c11';c.lineWidth=3;c.beginPath();c.moveTo(-10,-224);c.lineTo(4,-205);c.lineTo(8,-192);c.stroke();c.restore();}c.drawImage(wheelFaceCanvas(id,color),76,76,360,360);}
function badgePlaqueCanvas(badges){const c=document.createElement('canvas');c.width=768;c.height=300;const x=c.getContext('2d'),ids=(badges||[]).slice(0,3),step=250,start=(768-ids.length*step)/2;ids.forEach((id,n)=>{x.save();x.shadowColor='#000b';x.shadowBlur=10;x.shadowOffsetY=7;x.drawImage(badgeCanvas(id),start+n*step,0,250,290);x.restore();});return c;}
function cardCanvas(id,n){
 const rank=(id==='kings'?['K','K']:id==='sevenTwo'?['7','2']:id==='queens'?['Q','Q']:id==='jacks'?['J','J']:id==='tens'?['10','10']:['A','A'])[n],c=document.createElement('canvas');c.width=512;c.height=720;
 const x=c.getContext('2d');x.scale(2,2);const ink=n?'#bd1530':'#101820';
 const paper=x.createLinearGradient(0,0,256,360);paper.addColorStop(0,'#fffefa');paper.addColorStop(1,'#e8e5dd');
 x.fillStyle=paper;x.beginPath();x.roundRect(3,3,250,354,13);x.fill();x.strokeStyle='#a8aaab';x.lineWidth=1.5;x.stroke();
 x.strokeStyle='#d6d3ca';x.lineWidth=.7;x.beginPath();x.roundRect(12,12,232,336,8);x.stroke();
 // Draw the suits as paths: their silhouette stays crisp without relying on a symbol font.
 function pip(cx,cy,size,flip=false){x.save();x.translate(cx,cy);x.scale(size,size*(flip?-1:1));x.fillStyle=ink;x.beginPath();
  if(n){x.moveTo(0,.42);x.bezierCurveTo(-.12,.24,-.53,-.02,-.42,-.29);x.bezierCurveTo(-.33,-.53,-.08,-.48,0,-.28);x.bezierCurveTo(.08,-.48,.33,-.53,.42,-.29);x.bezierCurveTo(.53,-.02,.12,.24,0,.42);}
  else{x.moveTo(0,-.48);x.bezierCurveTo(-.12,-.29,-.51,-.04,-.40,.20);x.bezierCurveTo(-.30,.42,-.09,.29,0,.15);x.bezierCurveTo(.09,.29,.30,.42,.40,.20);x.bezierCurveTo(.51,-.04,.12,-.29,0,-.48);x.closePath();x.moveTo(-.13,.46);x.quadraticCurveTo(0,.26,0,.12);x.quadraticCurveTo(0,.26,.13,.46);}
  x.closePath();x.fill();x.restore();}
 for(const flip of [false,true]){x.save();if(flip){x.translate(256,360);x.rotate(Math.PI);}x.fillStyle=ink;x.textAlign='center';x.textBaseline='alphabetic';x.font='bold 56px Arial';x.fillText(rank,40,64);pip(40,88,31);x.restore();}
 if(rank==='A')pip(128,180,118);
 else if(rank==='2'){pip(128,85,48);pip(128,275,48,true);}
 else if(rank==='7'){for(const [xx,yy]of [[84,85],[172,85],[128,130],[84,180],[172,180],[84,275],[172,275]])pip(xx,yy,38,yy>180);}
 else if(rank==='10'){for(const y of [77,128,180,232,283])for(const xx of [84,172])pip(xx,y,38,y>180);}
 else{x.strokeStyle='#bda267';x.lineWidth=3;x.strokeRect(70,88,116,184);for(const flip of [false,true]){x.save();x.translate(128,180);if(flip)x.rotate(Math.PI);x.fillStyle=ink;x.beginPath();x.moveTo(-40,-28);x.lineTo(-42,-65);x.lineTo(-20,-48);x.lineTo(0,-78);x.lineTo(20,-48);x.lineTo(42,-65);x.lineTo(40,-28);x.closePath();x.fill();x.fillStyle='#bda267';x.fillRect(-38,-28,76,6);x.restore();}x.fillStyle=ink;x.textAlign='center';x.textBaseline='middle';x.font='bold 68px Georgia';x.fillText(rank,128,184);pip(128,235,26);}

 return c;
}

function chipPalette(id){const palettes={classic:['#155b3c','#24734d','#0e4634'],ceramic:['#f2f1e9','#e8edf0','#f8f7ee'],tournament:['#272332','#252b38','#2b2734'],ocean:['#168ca2','#45b7c1','#176780'],ruby:['#9f2442','#c33a50','#6d1c33'],noir:['#171c23','#252a32','#111820'],legend:['#cbd2d8','#e4e9ed','#aab5bf']};return palettes[id]||palettes.classic;}
function chipEdgeColor(id){return id==='ceramic'?'#205ba5':id==='ocean'?'#c9f0ed':id==='legend'?'#f8fcff':'#d9b75f';}
// Shared poker-chip face used by both the upgrade preview and the 3D table.
function chipCanvas(id,n){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d'),col=chipPalette(id)[n],ceramic=id==='ceramic',ink=ceramic?'#205ba5':'#f0dba0',edge=chipEdgeColor(id);x.fillStyle=col;x.beginPath();x.arc(128,128,124,0,Math.PI*2);x.fill();const g=x.createRadialGradient(85,65,15,128,128,128);g.addColorStop(0,'#ffffff28');g.addColorStop(.55,'#ffffff00');g.addColorStop(1,'#00000055');x.fillStyle=g;x.fill();for(let k=0;k<(ceramic?12:8);k++){const a=k*Math.PI*2/(ceramic?12:8);x.save();x.translate(128,128);x.rotate(a);x.fillStyle=id==='tournament'?['#c6414f','#e1bc3e','#5b9c69','#4c73c5'][k%4]:edge;x.fillRect(-8,-123,16,25);if(!ceramic){x.fillStyle=col;x.fillRect(-2,-123,4,25);}x.restore();}for(const [r,w]of [[119,2],[94,3],[86,1]]){x.strokeStyle=ink;x.globalAlpha=r===86?.45:.8;x.lineWidth=w;x.beginPath();x.arc(128,128,r,0,Math.PI*2);x.stroke();}x.globalAlpha=1;x.fillStyle=ink;x.textAlign='center';x.textBaseline='middle';x.font='bold 17px Arial';x.fillText(ceramic?'TWO ACES':'POKER21',128,72);x.font='bold '+(id==='tournament'?55:66)+'px Georgia';x.fillText((id==='tournament'?['100','500','1K']:ceramic?['25','100','500']:['5','25','100'])[n],128,131);x.font='22px Georgia';x.fillText(id==='classic'?'♛':id==='ruby'?'♥':'♠',128,184);return c;}
function drawChipStack(c,id,n,cx,base,count){const col=chipPalette(id)[n],r=67,ry=25,step=10;const shadow=c.createRadialGradient(cx,base+15,3,cx,base+15,85);shadow.addColorStop(0,'#000b');shadow.addColorStop(1,'#0000');c.fillStyle=shadow;c.beginPath();c.ellipse(cx,base+15,85,30,0,0,Math.PI*2);c.fill();for(let j=0;j<count;j++){const y=base-j*step;c.save();c.beginPath();c.ellipse(cx,y+step,r,ry,0,0,Math.PI*2);c.rect(cx-r,y,2*r,step);c.ellipse(cx,y,r,ry,0,0,Math.PI*2);c.clip();c.fillStyle=col;c.fillRect(cx-r,y-ry,2*r,2*ry+step);for(let k=0;k<7;k++){const a=(k+.5)*Math.PI/7,xx=cx+Math.cos(a)*r,yy=y+Math.sin(a)*ry;c.fillStyle=id==='ceramic'?'#d3af67':'#f1e8d1';c.fillRect(xx-4,yy-2,8,step+3);}const g=c.createLinearGradient(cx-r,y,cx+r,y);g.addColorStop(0,'#0007');g.addColorStop(.3,'#ffffff22');g.addColorStop(.65,'#0001');g.addColorStop(1,'#0008');c.fillStyle=g;c.fillRect(cx-r,y-ry,2*r,2*ry+step);c.restore();c.fillStyle=col;c.beginPath();c.ellipse(cx,y,r,ry,0,0,Math.PI*2);c.fill();c.strokeStyle='#ffffff35';c.lineWidth=1;c.stroke();if(j===count-1)c.drawImage(chipCanvas(id,n),cx-r,y-ry,2*r,2*ry);c.strokeStyle='#0009';c.lineWidth=1.8;c.beginPath();c.ellipse(cx,y+step-1,r,ry,0,0,Math.PI);c.stroke();c.strokeStyle='#ffffff35';c.lineWidth=.7;c.beginPath();c.ellipse(cx,y+step-2,r,ry,0,0,Math.PI);c.stroke();}}
function upholsteryCanvas(id){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle=item('upholstery',id).color;x.fillRect(0,0,256,256);let seed=31;for(let n=0;n<14000;n++){seed=(seed*1664525+1013904223)>>>0;x.fillStyle='rgba(255,255,255,'+(['alcantara','blueSuede','greenSuede'].includes(id)?.10:.035)+')';x.fillRect(seed%256,(seed>>>8)%256,1,1);}if(['diamond','redDiamond','whiteDiamond','redStitch'].includes(id)){x.strokeStyle=id==='redStitch'?'#d64a53':id==='whiteDiamond'?'#8a8070':'#d5b899';x.lineWidth=1.6;x.setLineDash([3,3]);for(let i=-256;i<512;i+=64){x.beginPath();x.moveTo(i,0);x.lineTo(i+256,256);x.stroke();x.beginPath();x.moveTo(i,0);x.lineTo(i-256,256);x.stroke();}}if(id==='carbonWeave'){for(let y=0;y<256;y+=16)for(let xx=0;xx<256;xx+=16){x.fillStyle=(xx/16+y/16)%2?'#454d55':'#20272d';x.fillRect(xx,y,14,14);x.fillStyle='#ffffff16';x.fillRect(xx,y,14,3);}}return c;}
function drawHardwarePreview(c,kind,v){c.shadowBlur=0;c.shadowOffsetY=0;const metal=c.createLinearGradient(70,70,440,430);metal.addColorStop(0,'#fff2bd');metal.addColorStop(.25,'#c7d4df');metal.addColorStop(.5,'#46515d');metal.addColorStop(.78,'#d6b269');metal.addColorStop(1,'#eff5f8');if(kind==='chassis'){c.fillStyle=item('paint',v.paint).color;c.beginPath();c.moveTo(100,390);c.bezierCurveTo(45,250,105,120,180,110);c.lineTo(332,110);c.bezierCurveTo(407,120,467,250,412,390);if(v.chassis==='formula'){c.lineTo(285,430);c.lineTo(270,190);c.lineTo(242,190);c.lineTo(227,430);}c.closePath();c.fill();c.fillStyle='#11191d';c.fillRect(215,200,82,140);return;}if(kind==='turbine'&&v.turbine==='formula'){c.fillStyle=v.paint?item('paint',v.paint).color:'#8f2638';c.beginPath();c.moveTo(60,330);c.lineTo(120,220);c.quadraticCurveTo(220,120,350,180);c.lineTo(440,330);c.closePath();c.fill();c.fillStyle='#13191e';for(let n=0;n<5;n++)c.fillRect(170+n*36,230+n*5,15,55);c.fillRect(65,330,370,18);return;}if(kind==='turbine'){const twin=['twin','twinBig'].includes(v.turbine),boost=v.turbine==='boost',r=twin?(v.turbine==='twinBig'?116:94):158;for(const cx of twin?[145,367]:[250]){c.save();c.translate(cx,250);c.shadowColor='#000b';c.shadowBlur=20;c.shadowOffsetY=15;
if(kind==='glassTint'){const d=glassTints[look.glassTint]||glassTints.original;c.shadowBlur=0;for(let y=140;y<380;y+=24)for(let x=90;x<430;x+=24){c.fillStyle=((x-90)/24+(y-140)/24)%2?'#52616c':'#35434f';c.fillRect(x,y,24,24);}c.save();c.beginPath();c.moveTo(105,370);c.lineTo(136,154);c.quadraticCurveTo(256,101,376,154);c.lineTo(407,370);c.closePath();c.fillStyle=d.color;c.globalAlpha=d.opacity??.20;c.fill();c.globalAlpha=1;c.strokeStyle='#a8bac6';c.lineWidth=6;c.stroke();c.strokeStyle='#ffffff77';c.lineWidth=5;c.beginPath();c.moveTo(165,183);c.lineTo(143,330);c.stroke();c.restore();return;}
 const shell=c.createLinearGradient(-r,-r,r,r);shell.addColorStop(0,'#d7e1e9');shell.addColorStop(.22,boost?'#455563':'#c8a44f');shell.addColorStop(.55,'#18232d');shell.addColorStop(.82,boost?'#889eac':'#b9903f');shell.addColorStop(1,'#111922');
 c.fillStyle=shell;c.beginPath();c.ellipse(15,-12,r+13,r+12,0,0,Math.PI*2);c.fill();c.shadowBlur=0;c.shadowOffsetY=0;
 if(boost)for(let j=0;j<4;j++){c.strokeStyle=j%2?'#a7b7c4':'#24323d';c.lineWidth=5;c.beginPath();c.ellipse(20-j*5,-14+j*3,r+10,r+9,0,0,Math.PI*2);c.stroke();}
 c.fillStyle='#091219';c.beginPath();c.arc(0,0,r,0,Math.PI*2);c.fill();c.strokeStyle=shell;c.lineWidth=12;c.stroke();
 const glow=item('light',v.light||'cyan').color;c.strokeStyle=glow;c.lineWidth=2;c.beginPath();c.arc(0,0,r-9,0,Math.PI*2);c.stroke();
 for(let n=0;n<14;n++){const a=n*Math.PI/7;c.save();c.rotate(a);const blade=c.createLinearGradient(0,-r,r*.5,0);blade.addColorStop(0,'#d9e5ec');blade.addColorStop(.4,boost?'#617889':'#a88f52');blade.addColorStop(1,'#263b48');c.fillStyle=blade;c.beginPath();c.moveTo(-r*.08,-r*.22);c.bezierCurveTo(-r*.16,-r*.52,-r*.24,-r*.78,-r*.08,-r*.91);c.lineTo(r*.15,-r*.89);c.bezierCurveTo(-r*.03,-r*.65,r*.12,-r*.40,r*.08,-r*.23);c.closePath();c.fill();c.strokeStyle=glow;c.lineWidth=1.5;c.stroke();c.restore();}
 c.fillStyle=shell;c.beginPath();c.arc(0,0,r*.25,0,Math.PI*2);c.fill();c.fillStyle='#101b23';c.beginPath();c.arc(0,0,r*.20,0,Math.PI*2);c.fill();for(let n=0;n<8;n++){const a=n*Math.PI/4;c.fillStyle='#d1dce2';c.beginPath();c.arc(Math.cos(a)*(r-1),Math.sin(a)*(r-1),2.5,0,Math.PI*2);c.fill();}c.restore();}}
 else if(kind==='steering'&&steeringDesigns[v.steering]){const d=steeringDesigns[v.steering];c.save();c.translate(256,256);c.lineCap='round';c.lineJoin='round';c.strokeStyle=d.color;c.lineWidth=29;c.beginPath();if(d.shape==='round')c.arc(0,0,165,0,Math.PI*2);else if(d.shape==='flat'){c.moveTo(-110,140);c.lineTo(110,140);c.bezierCurveTo(225,25,155,-165,0,-165);c.bezierCurveTo(-155,-165,-225,25,-110,140);}else{c.moveTo(-150,-90);c.lineTo(-170,80);c.quadraticCurveTo(0,180,170,80);c.lineTo(150,-90);}c.stroke();c.strokeStyle='#bec9d3';c.lineWidth=20;for(let n=0;n<d.spokes;n++){const a=n*Math.PI*2/d.spokes;c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(a)*145,Math.sin(a)*145);c.stroke();}c.fillStyle='#111b23';c.beginPath();c.arc(0,0,48,0,Math.PI*2);c.fill();c.fillStyle='#f1d39a';c.font='bold 32px Arial';c.textAlign='center';c.textBaseline='middle';c.fillText('21',0,0);c.fillStyle='#ef5950';c.fillRect(-8,-181,16,32);c.restore();}
 else if(kind==='steering'){c.save();c.translate(256,256);c.scale(300,300);const rimShade=c.createLinearGradient(-.5,-.6,.5,.6);rimShade.addColorStop(0,'#77818b');rimShade.addColorStop(.2,'#202930');rimShade.addColorStop(.55,'#080d11');rimShade.addColorStop(.85,'#353f48');rimShade.addColorStop(1,'#11181e');c.lineJoin='round';c.lineCap='round';c.lineWidth=.12;c.strokeStyle='#080c11';c.beginPath();if(v.steering==='classic')c.arc(0,0,.53,0,Math.PI*2);else{const points=v.steering==='sport'?[[-.31,.4],[.31,.4],[.50,.18],[.52,-.13],[.32,-.44],[0,-.52],[-.32,-.44],[-.52,-.13],[-.50,.18]]:[[-.48,.26],[-.54,-.17],[-.40,-.27],[-.27,-.14],[.27,-.14],[.40,-.27],[.54,-.17],[.48,.26],[.32,.28],[.24,.12],[-.24,.12],[-.32,.28]];const mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];c.moveTo(...mid(points[points.length-1],points[0]));points.forEach((p,n)=>c.quadraticCurveTo(...p,...mid(p,points[(n+1)%points.length])));c.closePath();}c.strokeStyle='#06090c';c.lineWidth=.16;c.stroke();c.strokeStyle=rimShade;c.lineWidth=.13;c.stroke();c.lineWidth=.009;c.strokeStyle='#56616b';c.stroke();c.strokeStyle='#cdb16f';c.lineWidth=.07;c.beginPath();c.moveTo(-.47,0);c.lineTo(.47,0);if(v.steering!=='formula'){c.moveTo(0,0);c.lineTo(0,.43);}c.stroke();c.fillStyle='#111b23';c.beginPath();c.arc(0,0,.16,0,Math.PI*2);c.fill();c.strokeStyle='#cdb16f';c.lineWidth=.015;c.stroke();c.fillStyle='#d3b775';c.textAlign='center';c.textBaseline='middle';c.font='.22px Georgia';c.fillText('♠',0,0);
 c.fillStyle=metal;for(let n=0;n<6;n++){const a=n*Math.PI/3;c.beginPath();c.arc(Math.cos(a)*.13,Math.sin(a)*.13,.012,0,Math.PI*2);c.fill();}
 for(const sign of [-1,1]){for(let j=0;j<9;j++){const a=(sign<0?Math.PI:0)-.28+j*.07,r=v.steering==='formula'?.425:.48;c.fillStyle='#b9ab8a';c.beginPath();c.arc(Math.cos(a)*r,Math.sin(a)*r,.006,0,Math.PI*2);c.fill();}}
 c.fillStyle=v.steering==='classic'?'#d5b76a':item('light',v.light||'cyan').color;c.fillRect(-.032,v.steering==='formula'?-.21:-.56,.064,.10);
 if(v.steering==='formula'){for(const sign of [-1,1]){c.fillStyle='#5cdeed';c.beginPath();c.arc(sign*.25,-.055,.035,0,Math.PI*2);c.fill();}}c.restore(); }else{const count=v.exhaust==='titanium'?4:v.exhaust==='dual'?2:1,step=count===4?100:150,start=256-(count-1)*step/2;
 const steel=c.createLinearGradient(0,160,0,340);steel.addColorStop(0,'#c2ced6');steel.addColorStop(.22,'#52616e');steel.addColorStop(.45,'#dde6eb');steel.addColorStop(.65,'#74818b');steel.addColorStop(1,'#222d36');
 c.shadowColor='#000b';c.shadowBlur=18;c.shadowOffsetY=12;c.fillStyle=steel;c.beginPath();c.roundRect(start-48,154,(count-1)*step+96,134,36);c.fill();c.shadowBlur=0;c.shadowOffsetY=0;
 for(const yy of [178,259]){c.fillStyle='#202b33';c.fillRect(start-45,yy,(count-1)*step+90,11);c.fillStyle='#98a8b3';c.fillRect(start-45,yy,7,11);}
 for(let n=0;n<count;n++){const xx=start+n*step,g=c.createLinearGradient(xx-36,0,xx+36,0);g.addColorStop(0,'#263541');g.addColorStop(.2,v.exhaust==='titanium'?'#718fc3':'#9aadb9');g.addColorStop(.4,'#e1ebf1');g.addColorStop(.65,v.exhaust==='titanium'?'#7c80a8':'#778994');g.addColorStop(1,'#273640');c.fillStyle=g;c.beginPath();c.roundRect(xx-34,235,68,112,12);c.fill();
 if(v.exhaust==='titanium')for(const [yy,col]of [[291,'#b8a17a'],[299,'#a47c97'],[307,'#657ec2']]){c.strokeStyle=col;c.lineWidth=4;c.beginPath();c.ellipse(xx,yy,34,15,0,0,Math.PI);c.stroke();}
 c.fillStyle='#0a1016';c.beginPath();c.ellipse(xx,340,34,22,0,0,Math.PI*2);c.fill();c.strokeStyle=g;c.lineWidth=6;c.stroke();c.strokeStyle='#455663';c.lineWidth=2;c.beginPath();c.ellipse(xx,340,26,15,0,0,Math.PI*2);c.stroke();c.fillStyle='#020608';c.beginPath();c.ellipse(xx,335,22,11,0,0,Math.PI*2);c.fill();}
 }}
function drawStreetHeadlightPreview(c,id){const d=streetHeadlights[id];if(d.shape==='sportHousing'){for(const sign of [-1,1]){c.save();c.translate(sign<0?130:382,250);c.scale(sign,1);c.fillStyle='#111a23';c.strokeStyle='#73818e';c.lineWidth=4;c.beginPath();c.moveTo(-108,-63);c.lineTo(80,-48);c.quadraticCurveTo(112,-25,98,49);c.lineTo(-90,55);c.closePath();c.fill();c.stroke();c.strokeStyle=d.color;c.shadowColor=d.color;c.shadowBlur=7;c.lineWidth=7;for(let n=0;n<2;n++){const x=-48+n*85;c.fillStyle='#386079';c.beginPath();c.arc(x,0,24,0,Math.PI*2);c.fill();c.beginPath();if(d.signature==='rings')c.arc(x,0,31,0,Math.PI*2);else if(d.signature==='doubleL'){c.moveTo(x-30,-30);c.lineTo(x-30,28);c.lineTo(x+25,28);}else if(d.signature==='pixels'){for(let k=0;k<3;k++)c.strokeRect(x-24+k*18,-36,10,10);}c.stroke();}if(d.signature==='arc'){c.beginPath();c.moveTo(-92,30);c.lineTo(-92,-44);c.quadraticCurveTo(0,-53,88,-26);c.stroke();}c.restore();}return;}c.shadowBlur=0;for(const center of [136,376]){c.fillStyle=d.smoke?'#121c26':'#28333d';c.beginPath();c.roundRect(center-102,177,204,142,24);c.fill();c.strokeStyle='#667783';c.lineWidth=4;c.stroke();for(let n=0;n<d.count;n++){const x=center+(n-(d.count-1)/2)*(d.count===3?59:87),r=d.count===3?25:d.count===2?35:53;c.fillStyle=d.color;c.strokeStyle=d.color;c.lineWidth=6;if(['doubleU','brow','triBeam'].includes(d.shape)){c.lineWidth=8;c.strokeStyle=d.color;c.shadowColor=d.color;c.shadowBlur=8;if(d.shape==='doubleU'){c.beginPath();c.moveTo(x-r,218);c.lineTo(x-r,265);c.lineTo(x-r*.5,282);c.lineTo(x+r*.5,282);c.lineTo(x+r,265);c.lineTo(x+r,218);c.stroke();}else if(d.shape==='brow'){c.beginPath();c.moveTo(x-70,226);c.lineTo(x-46,207);c.lineTo(x+64,207);c.stroke();c.beginPath();c.arc(x,256,28,0,Math.PI*2);c.stroke();}else{for(let k=0;k<3;k++){const a=k*Math.PI*2/3-Math.PI/2;c.beginPath();c.moveTo(x+Math.cos(a)*12,248+Math.sin(a)*12);c.lineTo(x+Math.cos(a)*54,248+Math.sin(a)*54);c.stroke();}}}else if(d.shape==='bar'){c.shadowColor=d.color;c.shadowBlur=15;c.fillRect(center-83,225,166,14);c.fillRect(center-70,258,140,6);}else if(d.shape==='square'){c.fillRect(x-59,202,118,90);c.strokeStyle='#869bad';c.lineWidth=2;for(let k=0;k<6;k++){c.beginPath();c.moveTo(x-51+k*20,206);c.lineTo(x-51+k*20,288);c.stroke();}}else{c.beginPath();if(d.shape==='hex'){for(let k=0;k<6;k++){const a=k*Math.PI/3;c.lineTo(x+Math.cos(a)*r,248+Math.sin(a)*r);}c.closePath();}else c.arc(x,248,r,0,Math.PI*2);c.fill();c.fillStyle='#23394c';c.beginPath();c.arc(x,248,r*.66,0,Math.PI*2);c.fill();if(d.projector){c.fillStyle=d.smoke?'#6b9cbe':'#eafaff';c.beginPath();c.arc(x-4,243,r*.35,0,Math.PI*2);c.fill();}if(d.cross||d.guard){c.strokeStyle='#1a242c';c.lineWidth=8;c.beginPath();c.moveTo(x-r*.7,248-r*.7);c.lineTo(x+r*.7,248+r*.7);c.moveTo(x-r*.7,248+r*.7);c.lineTo(x+r*.7,248-r*.7);c.stroke();}}c.shadowBlur=0;}for(const x of [center-86,center+86]){c.fillStyle='#b4bec7';c.beginPath();c.arc(x,300,4,0,Math.PI*2);c.fill();}}}
function drawKitPreview(c,kind,look){
 if(kind==='frontBumper'&&['formula','formulaPro','formulaElite'].includes(look.frontBumper)){c.fillStyle='#253039';c.strokeStyle='#b7c4ce';c.lineWidth=3;const layers=look.frontBumper==='formulaPro'?4:2;for(let n=0;n<layers;n++){c.beginPath();c.moveTo(44,270-n*32);c.quadraticCurveTo(256,310-n*32,468,270-n*32);c.lineTo(462,286-n*32);c.quadraticCurveTo(256,326-n*32,50,286-n*32);c.closePath();c.fill();c.stroke();}for(const x of [32,457]){c.fillStyle='#ba9b59';c.fillRect(x,140,22,190);}c.fillStyle='#75838d';c.fillRect(203,145,16,100);c.fillRect(293,145,16,100);c.fillStyle='#64747b';c.strokeStyle='#d2bb7a';c.lineWidth=3;c.beginPath();c.moveTo(212,100);c.lineTo(300,100);c.lineTo(278,262);c.quadraticCurveTo(256,290,234,262);c.closePath();c.fill();c.stroke();return;}
 if(['frontBumper','rearBumper'].includes(kind)&&['streetLow','driftWide','trackGT'].includes(look[kind])){const rear=kind==='rearBumper',id=look[kind];c.shadowBlur=8;const g=c.createLinearGradient(0,205,0,310);g.addColorStop(0,'#8da5b1');g.addColorStop(.45,'#496779');g.addColorStop(1,'#243c4d');c.fillStyle=g;c.beginPath();c.moveTo(45,224);c.quadraticCurveTo(256,182,467,224);c.lineTo(455,300);c.quadraticCurveTo(256,327,57,300);c.closePath();c.fill();c.fillStyle='#08121a';for(const [x,w]of [[76,65],[164,184],[371,65]]){c.beginPath();c.roundRect(x,246,w,34,12);c.fill();c.strokeStyle='#394b55';c.lineWidth=2;for(const y of [255,265,275]){c.beginPath();c.moveTo(x+8,y);c.lineTo(x+w-8,y);c.stroke();}}c.strokeStyle='#101a22';c.lineWidth=id==='trackGT'?13:8;c.beginPath();c.moveTo(40,303);c.quadraticCurveTo(256,343,472,303);c.stroke();if(rear)for(const x of [181,231,281,331]){c.fillStyle='#17232c';c.fillRect(x,310,7,24);}return;}
 if(kind==='headlights'&&streetHeadlights[look.headlights]){drawStreetHeadlightPreview(c,look.headlights);return;}
 const id=look[kind],dark=['sport','aero','double'].includes(id),metal=c.createLinearGradient(0,120,0,360);metal.addColorStop(0,dark?'#586775':'#d2dce4');metal.addColorStop(.30,dark?'#29343d':'#8e9eab');metal.addColorStop(.56,dark?'#1c252d':'#bac8d3');metal.addColorStop(1,'#283640');
 c.shadowColor='#000b';c.shadowBlur=16;c.shadowOffsetY=12;
 function plate(x,y,w,h,r,fill=metal){c.fillStyle=fill;c.beginPath();c.roundRect(x,y,w,h,r);c.fill();c.strokeStyle='#dce6ed55';c.lineWidth=2;c.stroke();}
 function line(points,width,ink=metal){c.strokeStyle=ink;c.lineWidth=width;c.lineCap='round';c.lineJoin='round';c.beginPath();points.forEach(([x,y],n)=>n?c.lineTo(x,y):c.moveTo(x,y));c.stroke();}
 function bolt(x,y){c.save();c.shadowBlur=0;c.fillStyle='#d4dde4';c.beginPath();c.arc(x,y,5,0,Math.PI*2);c.fill();line([[x-2,y],[x+2,y]],1,'#35414b');c.restore();}
 if(id==='none'){c.shadowBlur=0;c.fillStyle='#aebbc5';c.font='30px Arial';c.textAlign='center';c.fillText('Без детали',256,265);return;}
 if(kind==='windshield'){
  const h={deflector:85,sport:145,touring:205,smoke:165,iridium:190,highClear:235,highSmoke:245,grandTour:270,highIridium:260}[id]||145,bottom=350,top=bottom-h;
  const glass=c.createLinearGradient(90,top,410,bottom);glass.addColorStop(0,['smoke','highSmoke'].includes(id)?'#59728bc0':['iridium','highIridium'].includes(id)?'#a29bd1c0':'#c3e9f0c0');glass.addColorStop(.42,['iridium','highIridium'].includes(id)?'#6a9dbe65':'#6395b565');glass.addColorStop(1,'#29475b9c');
  c.fillStyle=glass;c.beginPath();c.moveTo(73,bottom);c.bezierCurveTo(90,top+25,135,top,256,top);c.bezierCurveTo(377,top,422,top+25,439,bottom);c.quadraticCurveTo(256,bottom-32,73,bottom);c.closePath();c.fill();c.strokeStyle='#c5d8e5';c.lineWidth=5;c.stroke();
  c.save();c.clip();c.shadowBlur=0;c.strokeStyle='#e0f9ff77';c.lineWidth=12;c.beginPath();c.moveTo(135,bottom);c.quadraticCurveTo(142,top+45,190,top+8);c.stroke();c.lineWidth=3;c.beginPath();c.moveTo(157,bottom);c.quadraticCurveTo(167,top+40,210,top+5);c.stroke();c.restore();
  for(const x of [101,411]){plate(x-15,bottom-12,30,35,7,'#293642');bolt(x,bottom+3);}
 }else if(kind==='headlights'){
  for(const x of [140,372]){if(id==='classic'||id==='matrix'){plate(x-78,193,156,87,21,'#222e37');const count=id==='matrix'?4:2;for(let n=0;n<count;n++)plate(x-65+n*130/count,209,130/count-8,54,8,'#b9e7f4');}else{c.fillStyle=metal;c.beginPath();c.arc(x,240,79,0,Math.PI*2);c.fill();const lens=c.createRadialGradient(x-20,220,5,x,240,65);lens.addColorStop(0,'#f1fcff');lens.addColorStop(.4,id==='rally'?'#f4d692':'#adcedd');lens.addColorStop(1,'#344d63');c.fillStyle=lens;c.beginPath();c.arc(x,240,65,0,Math.PI*2);c.fill();if(id==='projector'){c.strokeStyle='#dbf4fc';c.lineWidth=6;c.beginPath();c.arc(x,240,51,0,Math.PI*2);c.stroke();}if(id==='rally')for(const dx of [-35,0,35])line([[x+dx,185],[x+dx,295]],6,'#52616b');}}
 }else if(kind==='fenders'){
  for(const cy of [215,330]){c.lineWidth=id==='rally'?34:24;c.strokeStyle=metal;c.beginPath();c.ellipse(256,cy,155,57,0,Math.PI,Math.PI*2);c.stroke();c.lineWidth=3;c.strokeStyle='#d3dce2';c.stroke();for(const x of [112,400])bolt(x,cy-20);if(id==='rally')plate(390,cy-4,23,45,5,'#202a32');}
 }else if(kind==='mirrors')for(const x of [133,379]){
  plate(x-28,330,56,20,7,'#202a32');line([[x,330],[x-10,270],[x,235]],12);
  if(id==='round'){c.fillStyle=metal;c.beginPath();c.arc(x,193,62,0,Math.PI*2);c.fill();c.fillStyle='#90aab9';c.beginPath();c.arc(x,193,51,0,Math.PI*2);c.fill();}
  else{const h=id==='aero'?68:95;plate(x-79,150,158,h,24);const glass=c.createLinearGradient(x-65,157,x+55,230);glass.addColorStop(0,'#c7e3ee');glass.addColorStop(.4,'#839daa');glass.addColorStop(.45,'#d1e5ed');glass.addColorStop(1,'#465e70');plate(x-68,158,136,h-18,18,glass);}
 }else if(kind==='suspension'){
  const turns={standard:4,comfort:5,raised:6,high:7,rally:8,extreme:9}[id]||4,top=105,bottom=385;
  plate(238,top,36,bottom-top,12,'#536575');plate(226,275,60,100,16,metal);
  for(let n=0;n<turns;n++){c.strokeStyle=look.suspension==='rally'?'#cf7553':look.suspension==='extreme'?'#b697d2':metal;c.lineWidth=12;c.beginPath();c.ellipse(256,top+20+n*(bottom-top-45)/(turns-1),64,17,-.08,0,Math.PI*2);c.stroke();}
  plate(178,top-8,156,20,8);plate(178,bottom-5,156,20,8);
 }else if(kind==='spoiler'){
  const high=id==='lip'?290:id==='sport'?225:190;
  for(const x of [150,362]){plate(x-25,355,50,18,6,'#24313c');plate(x-7,high+18,14,355-high,5,'#35444f');bolt(x,362);}
  c.fillStyle=metal;c.beginPath();c.moveTo(58,high+18);c.bezierCurveTo(100,high-20,350,high-18,454,high+8);c.lineTo(450,high+32);c.lineTo(62,high+36);c.closePath();c.fill();
  if(id!=='lip')for(const x of [53,441]){plate(x,high-14,18,74,7);bolt(x+9,high+40);}
  if(id==='double'){plate(72,high-65,368,25,10);for(const x of [82,421])plate(x,high-50,10,65,4,'#34434e');}
 }else if(kind==='sideSkirts'){
  for(const y of [195,295]){plate(53,y,406,id==='aero'?48:38,15);for(const x of [105,405])bolt(x,y+18);if(id==='rally')for(let x=98;x<440;x+=48)plate(x,y-3,15,42,4,'#28343d');else line([[80,y+32],[430,y+32]],3,item('light',look.light||'cyan').color);}
 }else{
  line([[75,260],[100,300],[410,300],[437,260]],23);
  for(const x of [128,384]){plate(x-22,267,44,65,12,'#28343d');bolt(x,285);}
  if(id==='rally')for(const x of [130,382])line([[x-43,292],[x-43,208],[x,189],[x+43,208],[x+43,292]],15);
  if(id==='aero'){plate(65,327,382,22,10,'#222e38');for(const x of [105,200,300,395])plate(x,307,10,35,3,'#53626d');}
 }
}
let vinylPhoto;function loadVinylPhoto(){if(!vinylPhoto){vinylPhoto=new Image();vinylPhoto.src='./assets/player-hall/vinyl-mountain-photo-v1.webp';}return vinylPhoto;}
// Preserve the regular vinyl, including asynchronously loaded photos.
function sideVinylCanvas(look){
 const art=vinylCanvas(look.vinyl,true,look.vinylText);
 const nick=giftLabel(look,'paint');
 if(!nick)return art;
 const sign=()=>{
  const c=art.getContext('2d');c.save();c.globalAlpha=1;
  c.fillStyle=look.paint==='wine'?'#310d19':'#230e38';
  const top=!look.vinyl||look.vinyl==='none'?16:296;
  c.fillRect(0,top,1024,506-top);
  c.fillStyle='#eed087';c.fillRect(0,top-9,1024,9);c.fillRect(0,505,1024,6);
  c.textAlign='center';c.textBaseline='middle';c.font='bold '+(top<100?328:189)+'px Arial';
  c.fillText('♠  '+nick+'  ♠',512,(top+516)/2,950);c.restore();
 };
 sign();art.addEventListener('vinyl-ready',sign,{once:true});return art;
}
function vinylCanvas(id,side=false,word=''){const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=512;const c=canvas.getContext('2d');if(!id||id==='none')return canvas;const color=item('vinyl',id).color;c.fillStyle=color;c.strokeStyle=color;c.lineWidth=7;c.lineJoin='round';c.lineCap='round';
 const text=(value,x,y,size=62)=>{c.font='900 '+size+'px Arial';c.textAlign='center';c.textBaseline='middle';c.fillText(value,x,y);};
 if(id==='stripes'){c.fillRect(0,193,1024,30);c.fillRect(0,289,1024,30);}
 else if(id==='club'){c.globalAlpha=.7;c.lineWidth=3;c.strokeRect(36,40,952,432);c.globalAlpha=1;text('♠',512,240,270);text('TWO ACES',512,414,42);}
 else if(id==='checker'){for(let x=0;x<1024;x+=48)for(let y=0;y<512;y+=48)if((x/48+y/48)%2===0){c.globalAlpha=x<360?.8:.18;c.fillRect(x,y,48,48);}c.globalAlpha=1;text('21',700,270,220);}
 else if(id==='river'){for(let j=0;j<5;j++){c.globalAlpha=.25+j*.14;c.beginPath();for(let x=0;x<=1024;x+=8){const y=180+j*38+Math.sin(x/105+j*.7)*48;x?c.lineTo(x,y):c.moveTo(x,y);}c.stroke();}c.globalAlpha=1;text('RIVER CLUB',720,100,48);}
 else if(id==='fish'){c.save();c.translate(420,255);c.beginPath();c.ellipse(0,0,145,90,0,0,Math.PI*2);c.fill();c.beginPath();c.moveTo(-115,0);c.lineTo(-230,-95);c.lineTo(-230,95);c.closePath();c.fill();c.fillStyle='#182931';c.beginPath();c.arc(75,-20,14,0,Math.PI*2);c.fill();c.restore();text('РЫБА',770,225,60);text('ЗА РУЛЁМ',770,300,42);}
 else if(id==='glitch'){for(let j=0;j<28;j++){c.fillStyle=j%2?'#68eff0':color;const x=(j*179)%920,y=(j*83)%480;c.globalAlpha=.3+(j%4)*.18;c.fillRect(x,y,60+(j%5)*33,8+(j%3)*6);}c.globalAlpha=1;c.save();c.translate(512,256);c.rotate(-.12);c.fillStyle='#6ceef2';text('♠',-12,0,310);c.fillStyle=color;text('♠',12,8,310);c.restore();}
 else if(id==='sevenTwo'){for(let j=0;j<2;j++){c.save();c.translate(360+j*220,250);c.rotate(j?.14:-.14);c.fillStyle=j?'#ff9fc2':'#ece8dc';c.beginPath();c.roundRect(-90,-140,180,280,18);c.fill();c.fillStyle='#18252e';text(j?'2':'7',0,-25,130);text(j?'♥':'♠',0,80,75);c.restore();}text('ВЕРЮ В ЧУДО',512,450,36);}
 else if(id==='sakura'){c.strokeStyle='#e5c4ac';c.lineWidth=9;c.beginPath();c.moveTo(80,450);c.bezierCurveTo(300,330,480,50,940,90);c.stroke();for(let j=0;j<17;j++){const x=140+(j*137)%760,y=75+(j*91)%350;c.save();c.translate(x,y);c.rotate(j*.47);for(let k=0;k<5;k++){c.rotate(Math.PI*2/5);c.fillStyle=j%2?'#ffa7bc':'#f2d6e1';c.beginPath();c.ellipse(0,-19,10,23,0,0,Math.PI*2);c.fill();}c.fillStyle='#f8da99';c.beginPath();c.arc(0,0,5,0,Math.PI*2);c.fill();c.restore();}}
 else if(id==='topo'){c.lineWidth=2;for(let j=0;j<19;j++){c.globalAlpha=.25+(j%4)*.17;c.beginPath();for(let k=0;k<=150;k++){const a=k*Math.PI*2/150,r=40+j*19+Math.sin(a*3+j*.25)*18;c.lineTo(490+Math.cos(a)*r*1.7,250+Math.sin(a)*r*.7);}c.closePath();c.stroke();}c.globalAlpha=1;text('21° / ACES',785,433,30);}
 else if(id==='royal'){const g=c.createLinearGradient(0,0,1024,512);g.addColorStop(0,'#fff8df');g.addColorStop(.45,'#c39a47');g.addColorStop(1,'#ede4d5');c.fillStyle=g;c.strokeStyle=g;c.lineWidth=4;c.strokeRect(24,24,976,464);for(let j=0;j<5;j++){c.save();c.translate(210+j*150,250);c.rotate((j-2)*.10);c.beginPath();c.roundRect(-61,-115,122,230,12);c.fill();c.fillStyle='#1c2630';text(['10','J','Q','K','A'][j],0,-30,56);text('♠',0,60,60);c.restore();c.fillStyle=g;}text('ROYAL FLUSH',512,434,35);}

 else if(id==='monkeyChampion'){const gold=c.createLinearGradient(0,40,0,470);gold.addColorStop(0,'#fff3be');gold.addColorStop(.45,'#ebc568');gold.addColorStop(1,'#b67b27');c.fillStyle=gold;c.strokeStyle=gold;c.lineWidth=4;c.beginPath();c.roundRect(34,46,956,420,36);c.stroke();c.save();c.translate(512,112);c.beginPath();c.moveTo(-84,30);c.lineTo(-100,-34);c.lineTo(-42,-5);c.lineTo(0,-60);c.lineTo(42,-5);c.lineTo(100,-34);c.lineTo(84,30);c.closePath();c.fill();c.fillRect(-82,40,164,10);c.restore();c.shadowColor='#071019';c.shadowBlur=5;c.shadowOffsetY=3;text('ПокерМанки',512,254,118);text('ЧЕМПИОН!',512,370,108);c.shadowBlur=0;c.shadowOffsetY=0;}
 else if(id==='mountainPhoto'){const im=loadVinylPhoto();const paint=()=>{if(!im.naturalWidth)return;c.clearRect(0,0,1024,512);c.save();c.beginPath();c.roundRect(28,side?104:24,968,side?304:464,28);c.clip();c.fillStyle='#376b89';c.fillRect(0,0,1024,512);const h=side?304:464,w=h*im.naturalWidth/im.naturalHeight,y=side?104:24;c.drawImage(im,512-w/2,y,w,h);c.restore();canvas.dispatchEvent(new Event('vinyl-ready'));};if(im.naturalWidth)paint();else im.addEventListener('load',paint,{once:true});}
 else if(id==='name'){c.save();c.translate(512,256);c.rotate(-.06);c.strokeStyle='#08131b';c.lineWidth=14;c.font='900 150px Arial';c.textAlign='center';c.textBaseline='middle';c.strokeText(word||'ТВОЁСЛОВО',0,0,900);c.fillText(word||'ТВОЁСЛОВО',0,0,900);c.restore();}
 else if(id==='flames'){for(let n=0;n<9;n++){c.beginPath();c.moveTo(0,80+n*44);c.bezierCurveTo(380,30+n*44,220,270+n*20,850-n*55,75+n*40);c.bezierCurveTo(420,230+n*25,310,125+n*40,0,130+n*44);c.fillStyle=n%2?'#ffc64c':color;c.fill();}}
 else if(id==='lightning'){for(let n=0;n<3;n++){c.beginPath();c.moveTo(110+n*290,70);c.lineTo(330+n*270,190);c.lineTo(240+n*270,230);c.lineTo(460+n*245,440);c.lineTo(140+n*270,285);c.lineTo(230+n*270,235);c.closePath();c.fill();}}
 else if(id==='sunset'){const g=c.createLinearGradient(0,50,0,450);g.addColorStop(0,'#ffdb88');g.addColorStop(.5,'#ff767d');g.addColorStop(1,'#9864ff');c.fillStyle=g;for(let n=0;n<9;n++){c.beginPath();c.ellipse(512,256,215,215,0,0,Math.PI*2);c.save();c.clip();c.fillRect(180,60+n*45,670,34);c.restore();}text('MIAMI',512,440,50);}
 else if(id==='carbon'){c.save();c.rotate(-.2);for(let y=0;y<650;y+=28)for(let x=-150;x<1200;x+=56){c.globalAlpha=(x/56+y/28)%2?.55:.2;c.fillRect(x,y,48,20);}c.restore();}
 else if(id==='tiger'){for(let n=0;n<13;n++){c.beginPath();c.moveTo(n*85,0);c.quadraticCurveTo(n*85+150,140,n*85+35,430);c.quadraticCurveTo(n*85+70,200,n*85-45,0);c.fill();}}
 else if(id==='camo'){for(let n=0;n<45;n++){c.fillStyle=['#889775','#394c43','#c1b58e'][n%3];c.beginPath();c.ellipse((n*193)%1024,(n*127)%512,100,45,n*.7,0,Math.PI*2);c.fill();}}
 else if(id==='circuit'){c.lineWidth=5;for(let n=0;n<13;n++){const x=n*85;c.beginPath();c.moveTo(x,0);c.lineTo(x,100+n%3*45);c.lineTo(x+65,180+n%3*45);c.lineTo(x+65,430);c.stroke();c.beginPath();c.arc(x+65,430,10,0,Math.PI*2);c.stroke();}}
 else if(id==='waves'){for(let n=0;n<8;n++){c.globalAlpha=.3+n*.09;c.lineWidth=12;c.beginPath();for(let x=0;x<=1024;x+=8)c.lineTo(x,90+n*48+Math.sin(x/85+n*.3)*35);c.stroke();}}
 else if(id==='stars'){for(let n=0;n<42;n++){const x=n*173%1024,y=n*97%512,r=5+n%4*5;c.beginPath();for(let k=0;k<10;k++){const a=k*Math.PI/5,rr=k%2?r*.38:r;c.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr);}c.closePath();c.fill();}}
 else if(id==='hex'){c.lineWidth=3;for(let y=0;y<600;y+=65)for(let x=0;x<1100;x+=75){c.beginPath();for(let n=0;n<6;n++){const a=n*Math.PI/3;c.lineTo(x+(y/65%2)*37+Math.cos(a)*40,y+Math.sin(a)*40);}c.closePath();c.stroke();}}
 else if(id==='speed'){for(let n=0;n<12;n++){c.globalAlpha=.2+n*.06;c.fillRect(n*45,75+n*29,700-n*30,8+n%3*5);}c.globalAlpha=1;text('FULL SPEED',650,390,65);}
 else if(id==='lava'){for(let n=0;n<14;n++){c.strokeStyle=n%2?'#ffb43c':color;c.lineWidth=6+n%3*5;c.beginPath();c.moveTo(n*82,0);for(let y=0;y<600;y+=65)c.lineTo(n*82+Math.sin(n*2+y)*55,y);c.stroke();}}
 else if(id==='ice'){for(let n=0;n<24;n++){const x=n*137%1024,y=n*79%512;c.globalAlpha=.2+n%4*.17;c.beginPath();c.moveTo(x,y);c.lineTo(x+150,y-100);c.lineTo(x+210,y+130);c.closePath();c.fill();}}
 else if(id==='confetti'){for(let n=0;n<100;n++){c.save();c.translate(n*139%1024,n*83%512);c.rotate(n*.7);c.fillStyle=['#ffd66e','#ff6d9e','#79ddff','#bc8cff'][n%4];c.fillRect(-8,-4,22,9);c.restore();}}
 else if(id==='orbit'){for(let n=0;n<6;n++){c.lineWidth=4;c.beginPath();c.ellipse(512,256,140+n*55,50+n*20,-.35+n*.14,0,Math.PI*2);c.stroke();}c.beginPath();c.arc(512,256,42,0,Math.PI*2);c.fill();}
 if(side){c.globalCompositeOperation='destination-in';c.fillStyle='#fff';c.fillRect(0,100,1024,312);}return canvas;}
function drawUpgradePreview(canvas,kind,look){if(['headlights','chips','cards','badge'].includes(kind)&&look[kind]!=='none'){canvas.width=canvas.height=512;const im=new Image();im.onload=()=>{const x=canvas.getContext('2d');x.clearRect(0,0,512,512);x.drawImage(im,16,16,480,480);};im.src='./assets/player-hall/garage-icons/decor/'+kind+'-'+look[kind]+(kind==='cards'?'-v2.webp':'-v1.webp');return;}if(['seat','steering','pedals'].includes(kind)&&look[kind]!=='none'){canvas.width=canvas.height=512;const im=new Image();im.onload=()=>{const x=canvas.getContext('2d');x.clearRect(0,0,512,512);x.drawImage(im,16,16,480,480);};im.src='./assets/player-hall/garage-icons/interior/'+kind+'-'+look[kind]+'-v1.webp';return;}if(['brakes','suspension','turbine','exhaust'].includes(kind)){canvas.width=canvas.height=512;const im=new Image();im.onload=()=>{const x=canvas.getContext('2d');x.clearRect(0,0,512,512);x.drawImage(im,16,16,480,480);};im.src='./assets/player-hall/garage-icons/tech/'+kind+'-'+look[kind]+'-v1.webp';return;}if(['wheelSize','tyreWidth','tyres'].includes(kind)){canvas.width=canvas.height=512;const im=new Image();im.onload=()=>{const x=canvas.getContext('2d');x.clearRect(0,0,512,512);const size=kind==='wheelSize'?({standard:380,large:430,max:480}[look[kind]]||480):480;x.drawImage(im,(512-size)/2,(512-size)/2,size,size);};im.src='./assets/player-hall/garage-icons/wheels/'+kind+'-'+look[kind]+'-v1.webp';return;}if(['spoiler','sideSkirts'].includes(kind)&&look[kind]!=='none'){canvas.width=canvas.height=512;const im=new Image();im.onload=()=>{const x=canvas.getContext('2d');x.clearRect(0,0,512,512);x.drawImage(im,8,49,496,414);};im.src='./assets/player-hall/garage-icons/aero/'+kind+'-'+look[kind]+'-v1.webp';return;}if(['windshield','glassTint'].includes(kind)&&look[kind]!=='none'){canvas.width=canvas.height=512;const im=new Image();im.onload=()=>{const x=canvas.getContext('2d');x.clearRect(0,0,512,512);x.drawImage(im,16,16,480,480);};im.src='./assets/player-hall/garage-icons/glass/'+kind+'-'+look[kind]+'-v1.webp';return;}if(kind==='mirrors'&&look.mirrors!=='none'){canvas.width=canvas.height=512;const im=new Image();im.onload=()=>{const x=canvas.getContext('2d');x.clearRect(0,0,512,512);x.drawImage(im,8,49,496,414);};im.src='./assets/player-hall/garage-icons/mirrors/'+look.mirrors+'-v1.webp';return;}if(kind==='fenders'&&look.fenders!=='none'){canvas.width=canvas.height=512;const x=canvas.getContext('2d'),id=look.fenders,span=id==='sport'?.65:id==='chrome'?1.05:1.4;for(const cy of [190,360]){x.save();x.translate(256,cy);x.scale(1,.60);const g=x.createLinearGradient(0,-160,0,50);g.addColorStop(0,id==='chrome'?'#f4fbff':id==='club'?'#418668':'#77818a');g.addColorStop(.4,id==='chrome'?'#889ba6':id==='club'?'#18573f':'#27323b');g.addColorStop(1,'#11191e');x.strokeStyle=g;x.lineWidth=id==='aero'?74:id==='rally'?55:id==='chrome'?20:34;x.beginPath();x.arc(0,0,145,-Math.PI/2-span,-Math.PI/2+span);x.stroke();if(id==='rally'){x.fillStyle='#172126';x.fillRect(-151,0,30,70);}if(id==='aero'){x.strokeStyle='#c7aa65';x.lineWidth=4;x.stroke();x.strokeStyle='#080d11';x.lineWidth=9;for(let n=0;n<4;n++){x.beginPath();x.moveTo(-50+n*32,-173);x.lineTo(-50+n*32,-140);x.stroke();}}x.restore();}return;}if(['frontBumper','rearBumper'].includes(kind)){canvas.width=canvas.height=512;const x=canvas.getContext('2d');if(look[kind]==='none'){x.strokeStyle='#8c9b9380';x.lineWidth=9;x.setLineDash([12,10]);x.beginPath();x.roundRect(105,160,302,180,45);x.stroke();x.setLineDash([]);x.beginPath();x.moveTo(155,300);x.lineTo(357,200);x.stroke();return;}const im=new Image();im.onload=()=>{x.clearRect(0,0,512,512);x.drawImage(im,8,62,496,386);};im.src='./assets/player-hall/garage-icons/bumpers/'+kind+'-'+look[kind]+'-v1.webp';return;}if(kind==='trim'){canvas.width=canvas.height=512;const im=new Image();im.onload=()=>{const x=canvas.getContext('2d');x.clearRect(0,0,512,512);x.drawImage(im,16,61,480,390);};im.src='./assets/player-hall/garage-icons/metals/'+look.trim+'-v1.webp';return;}if(kind==='chassis'){canvas.width=canvas.height=512;const im=new Image();im.onload=()=>{const x=canvas.getContext('2d');x.clearRect(0,0,512,512);x.drawImage(im,8,8,496,496);};im.src='./assets/player-hall/garage-icons/chassis/'+look.chassis+'-v2.webp';return;}canvas.width=canvas.height=512;const c=canvas.getContext('2d');c.clearRect(0,0,512,512);c.shadowColor='#0009';c.shadowBlur=22;c.shadowOffsetY=15;
 if(kind==='pedals'){c.fillStyle='#151e26';c.beginPath();c.roundRect(90,355,340,36,10);c.fill();for(const [x,w,h]of [[132,100,155],[292,64,190]]){c.fillStyle=look.pedals==='classic'?'#333e49':look.pedals==='formula'?'#c4ad72':'#bbc8d2';c.beginPath();c.roundRect(x,355-h,w,h,16);c.fill();for(let y=355-h+30;y<340;y+=35){c.fillStyle='#17212a';if(look.pedals==='classic')c.fillRect(x+12,y,w-24,7);else for(let xx=x+24;xx<x+w-12;xx+=32){c.beginPath();c.arc(xx,y,7,0,Math.PI*2);c.fill();}}}}
 else if(kind==='vinyl'){c.shadowBlur=0;c.fillStyle='#25313c';c.beginPath();c.roundRect(16,114,480,284,54);c.fill();const art=vinylCanvas(look.vinyl,false,look.vinylText);c.drawImage(art,16,136,480,240);art.addEventListener('vinyl-ready',()=>{if(canvas.isConnected)drawUpgradePreview(canvas,kind,look);},{once:true});}
 else if(['tyres','tyreWidth'].includes(kind)){const wide=kind==='tyreWidth'?(look.tyreWidth==='ultra'?1.45:look.tyreWidth==='wide'?1.25:1):1,w=130*wide;c.fillStyle='#10171b';c.beginPath();c.roundRect(256-w/2,95,w,310,32);c.fill();c.strokeStyle=item(kind,look[kind]).color;c.lineWidth=8;c.stroke();if(kind==='tyres'&&['standard','semi','wet'].includes(look.tyres)){c.strokeStyle='#46515a';c.lineWidth=look.tyres==='wet'?7:4;for(let y=120;y<390;y+=look.tyres==='wet'?21:38){c.beginPath();c.moveTo(256-w*.4,y);c.lineTo(256,y+12);c.lineTo(256+w*.4,y);c.stroke();}}c.fillStyle='#eed599';c.font='bold 25px Arial';c.textAlign='center';c.fillText(kind==='tyreWidth'?'Ширина '+(wide===1?'штатная':'+'+Math.round((wide-1)*100)+'%'):'FORMULA',256,448);}else if(kind==='wheelSize'){const diameter=wheelDiameters[look.wheelSize]||16,factor=diameter/16;c.strokeStyle='#81909c';c.lineWidth=5;c.setLineDash([10,10]);c.beginPath();c.arc(256,245,120,0,Math.PI*2);c.stroke();c.setLineDash([]);c.fillStyle='#1b252c';c.beginPath();c.arc(256,245,120*factor,0,Math.PI*2);c.fill();c.strokeStyle='#d1b978';c.lineWidth=10;c.stroke();c.strokeStyle='#a3b4c0';c.lineWidth=5;for(let i=0;i<10;i++){const a=i*Math.PI/5;c.beginPath();c.moveTo(256,245);c.lineTo(256+Math.cos(a)*95*factor,245+Math.sin(a)*95*factor);c.stroke();}c.fillStyle='#eed599';c.font='bold 30px Arial';c.textAlign='center';c.fillText('Ø '+diameter+'″',256,445);}else if(['mirrors','frontBumper','rearBumper','sideSkirts','suspension','spoiler','headlights','fenders','windshield'].includes(kind))drawKitPreview(c,kind,look);
 else if(['chassis','steering','turbine','exhaust'].includes(kind))drawHardwarePreview(c,kind,look);
 else if(['brakes','nitrous','seat','tow'].includes(kind)){const col=item(kind,look[kind]).color;c.shadowBlur=0;c.fillStyle=col;c.strokeStyle=col;c.lineWidth=18;if(look[kind]==='none'){c.font='bold 30px Arial';c.textAlign='center';if(kind==='seat'){c.strokeStyle='#71808b';c.lineWidth=10;c.beginPath();c.roundRect(190,85,132,205,28);c.roundRect(159,280,194,75,22);c.stroke();c.beginPath();c.moveTo(140,110);c.lineTo(371,357);c.stroke();c.font='bold 38px Arial';c.fillStyle='#aab7c1';c.fillText('Без спорткресла',256,426);}else c.fillText('Без детали',256,260);}else if(kind==='brakes'){c.fillStyle='#90969a';c.beginPath();c.arc(256,256,145,0,Math.PI*2);c.fill();c.fillStyle='#26313a';c.beginPath();c.arc(256,256,65,0,Math.PI*2);c.fill();c.fillStyle=col;c.fillRect(346,165,55,175);}else if(kind==='nitrous'){const count=look.nitrous==='triple'?3:look.nitrous==='twin'?2:1,w=count===3?105:125,gap=22,start=256-(count*w+(count-1)*gap)/2;
 for(let n=0;n<count;n++){const x=start+n*(w+gap),cx=x+w/2;
 c.fillStyle='#121c24';c.beginPath();c.roundRect(x-8,380,w+16,28,9);c.fill();
 const metal=c.createLinearGradient(x,0,x+w,0);metal.addColorStop(0,'#152335');metal.addColorStop(.18,col);metal.addColorStop(.35,'#ffffffb0');metal.addColorStop(.48,col);metal.addColorStop(1,'#13202c');c.fillStyle=metal;c.beginPath();c.roundRect(x,135,w,260,w*.43);c.fill();
 for(const y of [190,337]){const steel=c.createLinearGradient(x,0,x+w,0);steel.addColorStop(0,'#4d5963');steel.addColorStop(.45,'#e0e6eb');steel.addColorStop(1,'#586670');c.fillStyle=steel;c.fillRect(x-3,y,w+6,15);c.fillStyle='#25333e';c.fillRect(cx-8,y-3,16,21);c.fillStyle='#d7e1e8';c.fillRect(cx-3,y+4,6,6);}
 c.fillStyle='#b8c7d2';c.fillRect(cx-13,105,26,40);c.fillStyle='#e3b25c';c.fillRect(cx-20,103,40,12);c.fillStyle='#ca4047';c.fillRect(cx-25,94,50,8);
 c.strokeStyle='#91a9b9';c.lineWidth=7;c.beginPath();c.moveTo(cx+10,120);c.lineTo(cx+w*.34,112);c.stroke();c.fillStyle='#e9edf0';c.beginPath();c.arc(cx+w*.34,110,16,0,Math.PI*2);c.fill();c.strokeStyle='#384650';c.lineWidth=3;c.stroke();c.beginPath();c.moveTo(cx+w*.34,110);c.lineTo(cx+w*.34+7,101);c.stroke();
 c.fillStyle='#0e1723';c.beginPath();c.roundRect(x+10,230,w-20,77,6);c.fill();c.fillStyle='#f1f5f7';c.font='italic bold '+(count===3?23:30)+'px Arial';c.textAlign='center';c.fillText('N₂O',cx,262);c.font='bold 9px Arial';c.fillStyle='#d8bd7d';c.fillText('RACING SYSTEM',cx,284);c.fillStyle='#d7e0e6';for(let k=0;k<8;k++)c.fillRect(cx-22+k*6,291,2,7);
 }}else if(kind==='seat'){c.save();const shade=c.createLinearGradient(135,0,380,0);shade.addColorStop(0,'#111820');shade.addColorStop(.25,col);shade.addColorStop(.5,col);shade.addColorStop(1,'#111820');c.fillStyle=shade;c.strokeStyle='#65727c';c.lineWidth=4;c.beginPath();c.moveTo(177,368);c.lineTo(135,248);c.lineTo(158,195);c.lineTo(185,175);c.lineTo(190,108);c.quadraticCurveTo(256,65,322,108);c.lineTo(327,175);c.lineTo(354,195);c.lineTo(377,248);c.lineTo(335,368);c.closePath();c.fill();c.stroke();
 c.fillStyle='#080e15';for(const x of [212,278]){c.beginPath();c.roundRect(x-20,137,40,25,7);c.fill();c.strokeStyle='#a3abb2';c.lineWidth=3;c.stroke();}
 c.fillStyle='#161d25';c.beginPath();c.roundRect(202,187,108,155,22);c.fill();c.strokeStyle=look.seat==='red'?'#b94b52':'#687781';c.lineWidth=2;for(let y=214;y<330;y+=28){c.beginPath();c.moveTo(213,y);c.lineTo(299,y);c.stroke();}
 c.fillStyle=shade;c.beginPath();c.moveTo(177,337);c.lineTo(335,337);c.lineTo(377,416);c.quadraticCurveTo(256,454,135,416);c.closePath();c.fill();c.strokeStyle='#89949c';c.lineWidth=3;c.stroke();c.fillStyle='#17212a';c.beginPath();c.roundRect(193,350,126,63,13);c.fill();
 c.strokeStyle='#c7aa67';c.lineWidth=12;for(const x of [220,292]){c.beginPath();c.moveTo(x,165);c.lineTo(x,340);c.stroke();}c.fillStyle='#b9c4cc';c.fillRect(241,309,30,27);c.fillStyle='#313b44';c.fillRect(247,315,18,15);
 c.fillStyle='#b7c2cb';for(const x of [160,329]){c.fillRect(x,420,24,21);c.fillStyle='#111820';c.fillRect(x+8,426,8,7);c.fillStyle='#b7c2cb';}c.restore();}else{c.beginPath();c.ellipse(256,270,115,100,0,0,Math.PI*2);c.stroke();c.fillRect(224,100,64,80);}}
 else if(kind==='badge'){if(look.badge==='none'){c.fillStyle='#aab6bd';c.font='bold 34px Arial';c.textAlign='center';c.fillText('Без значков',256,265);}else c.drawImage(badgeCanvas(look.badge,look),20,20,472,472);}
 else if(kind==='cards'){for(let n=0;n<2;n++){c.save();c.translate(100+n*172,65+n*24);c.rotate(n?.10:-.10);c.drawImage(cardCanvas(look.cards,n),0,0,200,280);c.restore();}}
 else if(kind==='patch'){if(look.patch==='none'){c.strokeStyle='#6b7379';c.setLineDash([10,8]);c.lineWidth=4;c.strokeRect(50,170,412,150);c.fillStyle='#bfc8cb';c.font='bold 36px Arial';c.textAlign='center';c.fillText('Без нашивки',256,255);}else c.drawImage(patchCanvas(look),30,150,452,170);}
 else if(kind==='upholstery'){c.save();c.beginPath();c.roundRect(40,125,432,255,65);c.clip();c.drawImage(upholsteryCanvas(look.upholstery),40,125,432,255);const g=c.createLinearGradient(0,125,0,380);g.addColorStop(0,'#ffffff30');g.addColorStop(.45,'#ffffff00');g.addColorStop(1,'#0009');c.fillStyle=g;c.fillRect(40,125,432,255);c.restore();}
 else if(kind==='trim'){const g=c.createLinearGradient(40,100,440,400),col=item('trim',look.trim).color;g.addColorStop(0,col);g.addColorStop(.25,'#fff');g.addColorStop(.38,col);g.addColorStop(.65,'#171c24');g.addColorStop(.8,col);g.addColorStop(1,'#fff');c.strokeStyle=g;c.lineWidth=42;c.beginPath();c.roundRect(80,120,350,260,90);c.stroke();}
 else if(kind==='chips'){c.shadowBlur=0;c.shadowOffsetY=0;for(let n=0;n<3;n++)drawChipStack(c,look.chips,n,109+n*147,326,[7,10,8][n]);c.save();c.translate(256,365);c.rotate(-.18);c.shadowColor='#0009';c.shadowBlur=12;c.shadowOffsetY=8;c.drawImage(chipCanvas(look.chips,1),-72,-40,144,80);c.restore();}
}

function canEnterVilla(auth){
 return !!auth&&(['verified','dev_skip','guest','no_telegram','no_init_data','invalid'].includes(auth.status)||auth.adminAccess===true);
}
function canAccessHall(auth){return auth?.adminAccess===true||auth?.status==='verified';}
// Display bounds in the transparent 1536 x 1024 vehicle artwork.
const prizeBounds=[[283,776],[14,1003],[209,868],[221,734],[167,922],[215,847],[263,786],[237,836]]
async function prizeImage(name){
 const img=new Image()
 img.src='./villa-collections/'+name+'.webp'
 await img.decode()
 return img
}
const levelVehicles=[
 {id:12,level:25,title:'Мотороллер Menta',detail:'Мятная эмаль, хром и седло из рыжей кожи',width:620},
 {id:13,level:40,title:'Круизер Granato',detail:'Вишнёвый лак, V-образный мотор и двойной выхлоп',width:830},
 {id:14,level:65,title:'Супербайк Veloce',detail:'Оранжевый обтекатель, графит и спортивная посадка',width:745},
 {id:15,level:75,title:'Кабриолет Avorio',detail:'Кузов цвета слоновой кости и бордовый салон',width:1170},
 {id:16,level:100,title:'Formula Legend',detail:'Изумрудный болид с золотой пикой и номером 100',width:1210}
]
// km/h, initial acceleration (m/s²), handling and brakes (points), fully upgraded km/h
const cupSteps=[20,40,60,80,100]
const roadVehicles=/* @__PURE__ */ ( ()=>[
 ['bicycle','Велосипед',1,[3,4,5,6,12],18,3.8,80,64,32],
 ['scooter','Самокат',3,[5,6,7,9,12],22,4,77,65,40],
 ['hoverboard','Skyboard',7,[10,14,18,22,25],36,5,81,69,55],
 ['kart','МанкиCar',12,[15,20,30,45,60],87,10,68,70,113],
 ...levelVehicles.map((v,i)=>[v.id,v.title,v.level,...[
 [[28,32,35,38,40],58,6,78,67,82],
 [[43,47,51,55,60],94,10,66,72,123],
 [[68,72,78,84,90],130,15,86,80,162],
 [[78,82,86,90,95],112,12,69,74,142],
 [[],190,20,88,98,190]][i]]),
 ...[
 ['Mystery',121,13,74,75,151],['Тракторист',102,12,65,83,132],
 ['Боевой Касарь',127,14,73,78,157],['Magic',126,13,79,76,156],
 ['Нокаут',110,13,62,86,140],['Фаст-трек',142,16,76,78,172],
 ['Боевой Пятак',147,17,75,81,177],['Royal',155,17,81,88,185],
 ['Rosso',119,13,75,76,149],['Cobalt',138,15,78,79,168],
 ['Black Diamond',150,16,77,84,180],['Ivory',98,10,60,81,128]
 ].map(([name,...spec],i)=>[i,name,null,cupSteps,...spec]),
 ['bmw-e60','BMW M5 E60',null,cupSteps,126,14,76,78,156],
 ['mustang-gt500','Shelby GT500',null,cupSteps,135,15,71,79,165]
].map(([id,title,level,steps,speed,accel,turn,brake,top])=>({id,title,level,steps,speed,accel,turn,brake,top})))()
const basicVehicles=roadVehicles.filter(v=>typeof v.id==='string'&&v.level>1).map(v=>({
 ...v,kind:'vehicle',key:'vehicle:'+v.id,metric:'level',target:v.level,
 title:v.id==='kart'?'МанкиCar Two Aces':v.title,
 detail:{kart:'Базовая комплектация машины.',hoverboard:'Летающий скейт.',scooter:'Самокат с улучшениями до 12-го уровня.'}[v.id]
}));
function roadStats(id,level){
 const v=roadVehicles.find(x=>x.id===id)
 if(!v)return null
 const stage=v.steps.filter(n=>n<=level).length
 const speed=v.speed+Math.round((v.top-v.speed)*stage/5)
 const accel=v.accel+stage*.6
 const turn=v.turn+stage*2,brake=v.brake+stage*2
 return {id,title:v.title,stage,next:v.steps[stage],speed,accel,turn,brake,
  limit:speed/3.6,steering:turn/75,braking:brake/70}
}
function roadSetup(look,level){
 const id=look.transport&&look.transport!=='kart'?look.transport:look.villaKit?.vehicle??'kart'
 const v=roadVehicles.find(x=>x.id===id)
 return v&&(!v.level||level>=v.level)?roadStats(id,level):null
}
// Projected hub centres and radii on the trimmed artwork, normalized to 300 px width.
const hubLayout=[
 [[23,60,13,22],[160,67,18,26]],[[34,130,19,34],[151,155,15,23]],
 [[24,83,10,20],[142,94,17,28]],[[28,62,11,16],[162,71,13,19]],
 [[20,104,10,16],[49,106,11,18],[175,112,17,23]],[[12,64,7,17],[121,87,10,22]],
 [[19,59,11,24],[142,70,19,27]],[[30,76,11,21],[172,86,17,26]],
 [[51,67,13,16],[194,70,16,19]],[[49,49,14,16],[206,53,17,18]],
 [[32,50,16,19],[174,55,18,20]],[[36,49,10,12],[237,51,13,14]],
 [[258,157,22,22]],[[255,111,24,24]],[[47,112,30,30],[247,112,32,32]],
 [[47,65,13,16],[191,69,15,18]]
]
function finishPrize(cv,id,level){
 const stage=roadStats(id,level)?.stage
 if(!stage||!hubLayout[id])return cv
 const c=cv.getContext('2d'),scale=cv.width/300
 for(const [x,y,a,b] of hubLayout[id]){
  c.save();c.scale(scale,scale);c.translate(x,y);c.scale(a,b)
  const metal=c.createLinearGradient(-.6,-1,.45,1)
  const tones=stage===5?['#875121','#fff3b7','#c18a41','#69401f','#ffdb87']:['#536170','#f4f9ff','#a2acb6','#343942','#e1e6e9']
  tones.forEach((v,i)=>metal.addColorStop(i/4,v))
  function rim(r,w,color){c.beginPath();c.arc(0,0,r,0,Math.PI*2);c.strokeStyle=color;c.lineWidth=w;c.stroke()}
  if(stage>=2){
   c.fillStyle='#11151be8';c.beginPath();c.arc(0,0,.94,0,Math.PI*2);c.fill()
   rim(.62,.27,'#464a4d')
   c.fillStyle='#ba3221';c.fillRect(.39,-.31,.27,.54)
   c.fillStyle=metal
   const spokes=[7,6,5,9,6,8,7,14,12,5,7,16,8,12,5,14][id]
   for(let j=0;j<spokes;j++){c.rotate(2*Math.PI/spokes);c.beginPath();c.moveTo(-.06,.12);c.lineTo(.015,.94);c.lineTo(.12,.94);c.lineTo(.045,.15);c.fill()}
  }
  rim(.94,.105,metal)
  if(stage>=3){rim(.2,.14,metal);rim(.12,.1,'#192024')}
  if(stage>=4){c.shadowColor=stage===5?'#ffbf57':'#5fdafa';c.shadowBlur=scale*1.35;rim(1.055,.043,stage===5?'#ffe593':'#96eaff')}
  c.restore()
 }
 return cv
}
async function prizeCar(id,level=0,edition=false,gold=false){
 if(levelVehicles.some(v=>v.id===id)){
  const img=await prizeImage('level-'+id),cv=document.createElement('canvas')
  cv.width=img.naturalWidth;cv.height=img.naturalHeight
  cv.getContext('2d').drawImage(img,0,0)
  return finishPrize(cv,id,level)
 }
 if(Number.isInteger(id)&&id>=8&&id<=11){
  const img=await prizeImage('motors')
  const [x,y,w,h]=[[134,8,990,330],[71,344,1112,301],[112,653,1048,301],[8,967,1224,287]][id-8]
  const cv=document.createElement('canvas');cv.width=w;cv.height=h
  cv.getContext('2d').drawImage(img,x,y,w,h,0,0,w,h)
  return finishPrize(cv,id,level)
 }
 if(!Number.isInteger(id)||!prizeBounds[id])throw Error('Unknown vehicle')
 if(id<7){
  const img=await prizeImage('fleet-'+id+'-'+(edition?12:gold?10:0))
  const cv=document.createElement('canvas')
  cv.width=img.naturalWidth;cv.height=img.naturalHeight
  cv.getContext('2d').drawImage(img,0,0)
  return cv
 }
 const img=await prizeImage('car-'+id)
 const [top,bottom]=prizeBounds[id],pad=12
 const cv=document.createElement('canvas')
 cv.width=1536;cv.height=bottom-top+2*pad
 cv.getContext('2d').drawImage(img,0,pad-top)
 if(edition)championFinish(cv,id)
 return finishPrize(cv,id,level)
}
async function prizeGarage(id,character,sunset=false,level=0,kit={}){
 const [room,car]=await Promise.all([prizeImage(sunset?'sunset':'garage'),prizeCar(id,level,kit.edition===id||kit.royalCoupe===id,kit.paint===id)])
 const cv=document.createElement('canvas')
 cv.width=1600;cv.height=900
 const c=cv.getContext('2d')
 c.imageSmoothingQuality='high'
 c.drawImage(room,0,0,1600,900)
 const w=[1150,848,1120,1130,1120,1140,1080,1230,1130,1220,1220,1300][id]??levelVehicles.find(v=>v.id===id).width
 const h=car.height*w/car.width,x=(id<7?965:id===16?966:id===15?941:900)-w/2,y=783
 function glow(cx,cy,rx,ry,color,angle=0){
  c.save();c.translate(cx,cy);c.rotate(angle);c.scale(rx,ry)
  const g=c.createRadialGradient(0,0,0,0,0,1)
  g.addColorStop(0,color);g.addColorStop(.45,color);g.addColorStop(1,'transparent')
  c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()
 }
 function floor(img,left,bottom,width,height,opacity){
  c.save();c.translate(left,bottom);c.scale(1,-.55);c.globalAlpha=opacity;c.filter='blur(8px)'
  c.drawImage(img,0,-height,width,height);c.restore()
 }
 floor(car,x,y-11,w,h,.14)
 glow(x+w*.51,731,w*.59,105,'#080506b0',.045)
 {
  glow(x+w*.51,728,w*.52,65,'#040304ce',.05)
  const contacts=[[[.11,64],[.58,0]],[[.19,40],[.61,0]],[[.12,59],[.62,0]],[[.11,58],[.59,0]],[[.13,61],[.64,0]],[[.12,63],[.61,0]],[[.16,67],[.65,0]],[[.09,58],[.59,0]]]
  for(const [u,dy] of contacts[id]||({12:[[.19,10],[.86,0]],13:[[.2,0],[.83,0]],14:[[.16,0],[.84,0]],15:[[.15,32],[.64,6]],16:[[.07,52],[.58,5]]})[id]||[[.2,0],[.8,0]])glow(x+w*u,y-dy-12,106,18,'#030202e8')
 }
 c.drawImage(car,x,y-h,w,h)
 if(character){
  const ph=[665,566,659,665,610,632,671,678,665,665,665,665][id]??665,pw=ph*2/3,cx=id===1?284:234
  floor(character,cx-pw/2,834,pw,ph,.17)
  glow(cx,827,191,27,'#0c0608aa')
  for(const f of [-1,1])glow(cx+f*pw*.19,830,62,12,'#090407eb')
  c.drawImage(character,cx-pw/2,840-ph,pw,ph)
 }
 return cv
}
function portraitApi(){
 return {grandArt,weeklyFrame,weeklyRing,loadWeeklyAtlas,repeatArt,levelVehicles,prizeCar,prizeGarage,activeOutfit,adminTransport,badgeCanvas,badgeDefinitions,canAccessHall,characterBasePath,characterFields,defaults,item,loadHelmet,loadWardrobe,portraitBodyImage:look=>wardrobeImage('body',look.body||defaults.body),renderCharacter};
}
// END shared catalog implementation
if(typeof POKER_PORTRAIT_ONLY!=='undefined'&&POKER_PORTRAIT_ONLY)return portraitApi();
return {roadLooks,rankStyles,rarityFor,rarityNames,rarityColors,levelRoad,visibleReward,garageRewards,allLevelRewards,levelImage,collarReward,petName,villaInteriors,garageInterior,levelStyles,levelPicks,earnedStyle,earlyKeys,levelSummary,levelPresentation,previewLevelReward,levelCardsHtml,lowerLayer,prepareSleeves,prepareAtelierTop,composeAtelier,atelierIds,giftLabel,sideVinylCanvas,grandArt,weeklyFrame,weeklyRing,loadWeeklyAtlas,repeatArt,roadVehicles,roadStats,roadSetup,levelVehicles,prizeCar,prizeGarage,royalPortrait,paintPrizeVest,CAR_UNLOCK_LEVEL,importedCarUpgradeKinds,adminTransport,transportLevel,availableTransport,savedLoadout,temporarilyHiddenWardrobeItem,themedOutfits,outfitLoadout,outfitSelected,characterFields,switchChassis,characterBasePath,chipEdgeColor,compatiblePart,fitChassisParts,wheelDiameters,plateAvailability,wheelPaintColor,hairOverlayFits,wardrobeSourceFor,brandedPieces,curatedWardrobeItem,wardrobeSubcategories,wardrobeSubcategory,rewardFashionModels,prestigeWatches,ringDesigns,ringArt,helmetModels,canAccessHall,canEnterVilla,hairStyles,bodyTypes,outfitSets,seasonalCollections,collectionProgress,activeOutfit,glassTints,steeringDesigns,fashionRows,fashionIndex,fashionArt,loadWardrobe,compactHallArt,wardrobeImage,paintWardrobePreview,streetHeadlights,vinylCanvas,rewardShelfSlots,wheelDesign,wheelFaceCanvas,drawWheelPreview,badgePlaqueCanvas,chipCanvas,badgeCanvas,badgeDefinitions,cardCanvas,chipPalette,upholsteryCanvas,patchCanvas,drawUpgradePreview,parsePlate,plateLevel,plateCanvas,characterHandFit,characterJewelryFit,paintHandPreview,groups,items,defaults,stats,catalog,normalize,legacyJewelry,archivedWardrobeItem,movedWardrobe,shelfSlots,greenMaterial,item,draw,renderArt,renderCharacter,helmet,helmetFront,loadHelmet,helmetArt};});
