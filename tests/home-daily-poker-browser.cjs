'use strict';
const {chromium,webkit}=require('playwright');
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const index=fs.readFileSync('index.html','utf8');
const home=index.slice(index.indexOf('<div class="winter-deal"'),index.indexOf('<div class="home-daily-shortcuts--lounge"'));
const table=fs.readFileSync('html-fragments/daily-poker.html','utf8');
const card=(rank,suit)=>({rank,suit});
const {rewardForHandRank}=require('../lib/daily-poker.js');
const wins = [
  ['three_of_a_kind','7h 7s 7c 3c 9d Js Ah',3],
  ['straight','As 5d 4h 2s 3d 9c Qh',5],
  ['flush','Ah Qh 8h 2h 4h 6h Kd',5],
  ['full_house','Kh Ks Kd 7s 7h 7c 4d',5],
  ['four_of_a_kind','Qs Qd Qh 9s Qc 3s 7h',4],
  ['straight_flush','6h 7h 3h 4h 5h 3d Kd',5],
  ['royal_flush','As Ks Qs Js 10s 7h 3d',5]
];
async function check(browser,width,win){
  const boardOnly=win && win[2]===0;
  const cards=win && win[1].split(' ').map(c=>card(c.slice(0,-1),
    {s:'spades',h:'hearts',c:'clubs',d:'diamonds'}[c.slice(-1)]));
  const page=await browser.newPage({hasTouch:true,isMobile:true,viewport:{width,height:800}});
  page.setDefaultTimeout(5000);
  const reduced=width===440;
  await page.emulateMedia({reducedMotion:reduced?'reduce':'no-preference'});
  let plays=0;
  const openDetails=width===390;
  const extra=width===430 || !!win;
  const requests=[];
  let resume;
  let delayed=!win && width===430;
  const gate=new Promise(resolve=>{resume=resolve;});
  await page.clock.install();
  await page.route('http://daily.test/**',async r=>{
    const url=new URL(r.request().url());
    if(url.pathname==='/')return r.fulfill({contentType:'text/html',body:'<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><div id="app"><div class="view view--active" data-view="home">'+home+'</div>'+table+'</div>'});
    if(url.pathname.includes('/daily-poker/')){
      requests.push(url.pathname.split('/').pop());
      if(delayed && requests.length===1)return gate.then(()=>r.fulfill({json:{ok:false,error:'offline'}}));
      if(url.pathname.endsWith('/play')){
        plays++;
        if(!win && width===430 && plays===1)await page.clock.fastForward(1000);
      }
      return r.fulfill({json:{ok:true,success:true,canPlay:extra || !plays || url.pathname.endsWith('/status'),serverTime:new Date().toISOString(),nextFreeAttemptAt:extra || url.pathname.endsWith('/play')?new Date(Date.now()+60000).toISOString():"",attemptsLeft:extra?118-plays:plays && url.pathname.endsWith("/play")?0:1,bonusBalance:420,
        reward:extra?{bonusAmount:300,message:'Вы выиграли 300 бонусов'}:null,
        holeCards:[card('K','clubs'),card('10','diamonds')],handName:'Пара',
        boardCards:['K','2','J','7','5'].map(rank=>card(rank,'hearts')),
        ...(win && {handRank:win[0],holeCards:cards.slice(0,2),boardCards:cards.slice(2),
          handName:['Сет','Стрит','Флеш','Фулл-хаус','Каре','Стрит-флеш','Роял-флеш'][wins.indexOf(win)],
          reward:boardOnly?{boardOnly:true}:rewardForHandRank(win[0],{})})}});
    }
    const file=path.join(process.cwd(),url.pathname);
    return fs.existsSync(file)&&fs.statSync(file).isFile()?r.fulfill({path:file}):r.fulfill({status:404});
  });
  await page.goto('http://daily.test/');
  for(const css of ['styles-home-daily-poker.css','styles-daily-poker.css'])await page.addStyleTag({url:'http://daily.test/'+css});
  await page.evaluate(()=>{
    window.getApiBase=()=>location.origin;
    window.pokerApiHasCredential=()=>true;
    window.getPokerResolvedTelegramUser=()=>({id:123});
  });
  if(delayed){
    await page.evaluate(()=>{
      window.pokerRafflesApiQueryLeading=()=>'?initData=test';
      window.pokerEnsureViewScripts=()=>new Promise(resolve=>{window.finishLoading=resolve;});
    });
    const started=page.waitForRequest(r=>r.url().includes('/daily-poker/status'));
    await page.addScriptTag({path:'app-home-daily-poker.js'});
    await started;
    assert.equal(await page.locator('#homeDealLoading').isVisible(),true);
    await page.addScriptTag({path:'app-daily-poker.js'});
    await page.evaluate(()=>window.finishLoading());
  } else for(const file of ['app-daily-poker.js','app-home-daily-poker.js'])await page.addScriptTag({path:file});
  const loading=page.locator('#homeDealLoading');
  if(delayed){
    await loading.waitFor();
    assert.equal(await page.locator('#dailyPokerPlayBtn').isDisabled(),true);
    assert.equal(await page.locator('#dailyPokerAttemptsLeft').isVisible(),false);
    delayed=false; resume();
    const retry=page.locator('[data-daily-poker-status-retry]');
    await retry.waitFor();
    assert.equal(await loading.isVisible(),false);
    assert.equal(requests.shift(),'status');
    await retry.click();
    await retry.waitFor({state:'hidden'});
  }
  await page.waitForFunction(()=>document.querySelector('#dailyPokerAttemptsLeft').textContent.includes('попыт'));
  assert.equal(await loading.isVisible(),false);
  const hero=page.locator('.home-daily-poker');
  assert.equal(await hero.locator('.deal-meta,.deal-summary').count(),0);
  const board=hero.locator('#dailyPokerBoardCards');
  assert.equal(await board.isVisible(),false);
  const badge=hero.locator("#homeDealStatus");
  assert.match(await badge.innerText(),/^Доступно\s+Баланс 420 бонусов$/);
  if(win){
    const errors=[];
    page.on('pageerror',err=>errors.push(err.message));
    await page.evaluate(()=>{
      const draw=CanvasRenderingContext2D.prototype.fillText;
      window.sceneLabels=[];
      CanvasRenderingContext2D.prototype.fillText=function(value,...args){
        if(this.canvas.classList.contains('deal-victory')) window.sceneLabels.push(value);
        return draw.call(this,value,...args);
      };
    });
    const play=hero.locator('#dailyPokerPlayBtn');
    if(win[0]==='straight') await page.evaluate(()=>{CanvasRenderingContext2D.prototype.roundRect=undefined;});
    await play.tap();
    await hero.locator('#dailyPokerHoleCards .daily-poker-card__rank').first().waitFor();
    await play.tap();
    await page.clock.runFor(360);
    const fire=hero.locator('.deal-fire');
    assert.ok(await fire.evaluate(c=>c.getContext('2d').getImageData(0,0,c.width,c.height).data.some(v=>v)));
    await play.tap();
    await play.tap();
    await page.clock.runFor(950);
    const lit=hero.locator('.deal-lit');
    assert.equal(await lit.count(),win[2],win[0]);
    if(win[0]==='four_of_a_kind'){
      assert.deepEqual(await lit.locator('.daily-poker-card__rank').allTextContents(),['Q','Q','Q','Q']);
      assert.equal(await hero.locator('.deal-scene h2').isVisible(),false);
      assert.equal(await play.isVisible(),true);
    }
    const layer=hero.locator('.deal-victory');
    const animated=!boardOnly;
    assert.equal(await layer.count(),Number(animated));
    if(animated) assert.ok(await layer.evaluate(el=>el.getContext('2d').getImageData(0,0,el.width,el.height).data.some(v=>v)));
    if(process.env.DEAL_PREVIEW && !reduced && !boardOnly) await hero.screenshot({path:'tmp/'+win[0]+'.png'});
    if(animated){
      const position=await play.boundingBox();
      await page.clock.fastForward(2450);
      await page.clock.runFor(3100);
      const labels=await page.evaluate(()=>window.sceneLabels.map(s=>s.replace(/\s/g,'')));
      const reward=rewardForHandRank(win[0],{});
      if(reward.ticketAmount) assert.ok(labels.includes('Билет'+reward.ticketAmount+'₽'),win[0]);
      if(reward.bonusAmount) assert.ok(labels.includes(reward.bonusAmount+'бонусов'));
      assert.equal(labels.includes('+1попытка'),reward.grantsExtraAttempt);
      if(win[0]==='straight') assert.deepEqual(labels.filter(v=>/^[A2-5]$/.test(v)).slice(-5),['A','2','3','4','5']);
      assert.equal(await layer.isVisible(),true);
      assert.deepEqual(await play.boundingBox(),position);
      assert.equal(await play.isEnabled(),true);
    }
    if(!boardOnly){
      await page.clock.fastForward(15000);
      assert.equal(await badge.isVisible(),false);
      assert.equal(await lit.count(),win[2]);
      assert.equal(await layer.isVisible(),animated);
      assert.equal(await play.isEnabled(),true);
      if(process.env.DEAL_PREVIEW && win[0]==='straight') await hero.screenshot({path:'tmp/straight-held.png'});
    }
    await play.click();
    assert.equal(await hero.locator('.deal-lit,.deal-victory').count(),0);
    assert.equal(await hero.locator('.deal-scene h2').isVisible(),true);
    assert.deepEqual(errors,[]);
    await page.close();
    return;
  }
  for(const count of [0,3,4,5]){
    if(count===0 && width!==390 && !reduced){
      const start=await hero.locator('#dailyPokerPlayBtn').evaluate(button=>{
        button.click();
        button.click();
        const hand=document.querySelector('#dailyPokerHoleCards');
        return [hand.classList.contains('is-dealing'),button.disabled,
          getComputedStyle(hand.firstElementChild).animationName];
      });
      assert.deepEqual(start,[true,true,reduced?'none':'deal-warmup']);
    }else{
      await hero.locator('#dailyPokerPlayBtn').tap();
    }
    await hero.locator('#dailyPokerHoleCards .daily-poker-card__rank').first().waitFor();
    if(count===0){
      assert.equal(await board.locator('.daily-poker-card--back').count(),5);
      assert.ok(await board.evaluate(el=>Array.from(el.children).every(c=>getComputedStyle(c).backgroundImage.includes('daily-poker-two-aces.svg'))));
      assert.equal(await hero.locator('#dailyPokerResult').innerText(),'Масть Эмиля в моих руках!');
      const play=hero.locator('#dailyPokerPlayBtn');
      if(!reduced && width===430){
        assert.equal(await play.innerText(),'Раздаём…');
        const outgoing=hero.locator(':scope > .deal-ready');
        assert.equal(await outgoing.innerText(),'Доступно');
        assert.deepEqual(await outgoing.evaluate(el=>{
          const style=getComputedStyle(el);
          return [style.backgroundImage,style.backgroundColor,style.pointerEvents];
        }),['none','rgba(0, 0, 0, 0)','none']);
        const travel=await hero.evaluate(el=>{
          const status=el.querySelector(':scope > .deal-ready');
          const first=el.querySelector('#dailyPokerBoardCards > :first-child');
          return [status,first].map(node=>{
            const animation=node.getAnimations().find(a=>!a.animationName);
            const {delay,duration,easing}=animation.effect.getTiming();
            return [delay,duration,easing];
          });
        });
        assert.deepEqual(travel[0],travel[1]);
        assert.equal(travel[0][0],240, 'slow response preserves a short hand reveal');
        const distances=await board.evaluate(b=>Array.from(b.children,card=>{
          const animation=card.getAnimations().find(a=>!a.animationName);
          const {delay,duration}=animation.effect.getTiming();
          const saved=animation.currentTime;
          animation.currentTime=delay;
          const start=card.getBoundingClientRect().left;
          animation.currentTime=delay+duration;
          const end=card.getBoundingClientRect().left;
          animation.currentTime=saved;
          return start-end;
        }));
        assert.equal(distances.length,5);
        assert.ok(distances.every(d=>d>15),JSON.stringify(distances));
        assert.equal(await board.evaluate(b=>b.getAnimations({subtree:true}).filter(a=>a instanceof Animation && !a.animationName).length),5);
        await page.clock.runFor(1450);
        assert.equal(await play.innerText(),'Раздать флоп');
      }
      const cards=hero.locator('#dailyPokerHoleCards .daily-poker-card');
      const styles=await cards.evaluateAll(nodes=>nodes.map(node=>({
        carrier:getComputedStyle(node).animationName,
        face:getComputedStyle(node.querySelector('.daily-poker-card__rank')).animationName,
        dragon:getComputedStyle(node,'::before').animationName,
        angle:Math.round(Math.atan2(new DOMMatrix(getComputedStyle(node).transform).b,new DOMMatrix(getComputedStyle(node).transform).a)*180/Math.PI)
      })));
      assert.deepEqual(styles.map(s=>s.carrier),['none','none']);
      assert.deepEqual(styles.map(s=>s.angle),[-16,9]);
      assert.ok(styles.every(s=>s.face===(reduced?'deal-ink-in':'ace-appear') && s.dragon===(reduced?'deal-ink-out':'ace-vanish')));
    }
    if(count>0 || reduced)assert.equal(await hero.locator(':scope > .deal-ready').count(),0);
    assert.equal(await badge.isVisible(),false);
    assert.deepEqual(await hero.locator('#dailyPokerHoleCards .daily-poker-card__rank').allTextContents(),['K','10']);
    assert.equal(await hero.locator('.deal-scene').getAttribute('data-reaction'),count===5?(extra?'joy':'anger'):null);
    assert.equal(await board.locator('.daily-poker-card__rank').count(),count);
    assert.equal(await hero.locator('#dailyPokerAttemptsLeft').innerText(),extra?'117 бесплатных попыток':'0 бесплатных попыток');
    if(count===0 && width===390){
      await page.clock.runFor(280);
      const pixels=()=>hero.locator('.deal-fire').evaluate(c=>
        c.getContext('2d').getImageData(0,0,c.width,c.height).data.reduce((sum,v)=>sum+v,0));
      const first=await pixels();
      assert.ok(first>0);
      await page.clock.fastForward(1400);
      assert.notEqual(await pixels(),first);
    }
    if(count>0){
      const names=await board.locator('.daily-poker-card--dealt').evaluateAll(cards=>
        cards.map(c=>getComputedStyle(c).animationName));
      assert.deepEqual(names,Array(count===3?3:1).fill(reduced?'deal-fade-in':'home-deal-face'));
    }
    if(count===3 && openDetails){
      await page.evaluate(()=>{
        document.querySelectorAll('.view').forEach(v=>v.classList.toggle('view--active'));
        initDailyPoker();
      });
      assert.equal(await page.locator('[data-view="daily-poker"] #dailyPokerBoardCards .daily-poker-card__rank').count(),3);
      await page.evaluate(()=>document.querySelectorAll('.view').forEach(v=>v.classList.toggle('view--active')));
    }
  }
  assert.equal(plays,1);
  await page.clock.fastForward(6000);
  assert.equal(await board.isVisible(),false);
  assert.equal(await badge.locator('.deal-ready').isVisible(),extra);
  assert.equal(await badge.locator('.deal-clock').isVisible(),!extra);
  if(!extra)assert.match(await badge.innerText(),/00:00:5/);
  await page.clock.fastForward(15000);
  const expected=openDetails?['status','play','winners','winners']:['status','play'];
  assert.deepEqual(requests,expected);
  await page.clock.fastForward(45000);
  await badge.locator('.deal-ready').waitFor();
  assert.deepEqual(requests,extra?expected:expected.concat('status'));
  assert.match(await hero.locator('#dailyPokerResult').innerText(),/Пара/);
  assert.equal(await hero.evaluate(e=>e.scrollWidth<=e.clientWidth),true);
  const repeat = await hero.evaluate(el=>{
    el.querySelector('#dailyPokerPlayBtn').click();
    return [el.querySelector('#homeDealStatus').hidden, !!el.querySelector(':scope > .deal-ready'),
      getComputedStyle(el.querySelector('#dailyPokerBoardCards')).visibility];
  });
  assert.deepEqual(repeat,[true,false,'hidden']);
  await hero.locator('#dailyPokerHoleCards.from-aces .daily-poker-card--dealt').first().waitFor();
  assert.equal(plays,2);
  assert.equal(await hero.locator('.deal-fire').count(), 1);
  assert.equal(await hero.locator('#dailyPokerHoleCards .daily-poker-card').first().evaluate(
    card=>getComputedStyle(card,'::before').animationName),reduced?'deal-ink-out':'ace-vanish');
  assert.equal(await hero.locator('.deal-scene').getAttribute('data-reaction'),null);
  await page.close();
}
(async()=>{
  for(const engine of [chromium,webkit]){
    const browser=await engine.launch();
    try{
      for(const win of wins)await check(browser,430,win);
      await check(browser,440,wins[6]);
      await check(browser,430,['royal_flush','2d 3h As Ks Qs Js 10s',0]);
      for(const width of [320,390,430,440])await check(browser,width);
    }
    finally{await browser.close();}
    console.log(engine.name(),'PASS');
  }
})().catch(err=>{console.error(err);process.exitCode=1;});
