'use strict';
const {chromium}=require('playwright'),fs=require('fs'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch();try{for(const entry of ['home','players']){const p=await b.newPage({viewport:{width:390,height:844}}),errors=[];p.on('pageerror',e=>errors.push(e.message));await p.setContent('<section id="homePlayerMonth"></section>');await p.addScriptTag({content:fs.readFileSync('app-home-month.js','utf8')+';'+fs.readFileSync('app-hall-fame.js','utf8')+`
hallFishActiveDayHeroMonth='10.2026';
const originalMonthSpec=hallFishPlayerMonthSpec;
hallFishPlayerMonthSpec=(data,month)=>{
  const spec=originalMonthSpec(data,month);
  if(!data.pendingExtras)spec.rows=[{nick:'Luck_is_Suck',value:3,tie:692473,awardKeys:['dayHero','monthChampion','big100']}];
  return spec;
};
hallFishEnsureAchievementRatingData=()=>Promise.resolve(true);
hallFishAchievementRatingDataReady=()=>true;
hallFishLoadRows=()=>Promise.resolve([]);
hallFishLoadClubChoiceAchievementRows=()=>Promise.resolve([]);
hallFishLoadReferralRows=()=>Promise.resolve([]);
hallFishLoadSngChampionAchievementRows=()=>Promise.resolve([]);
hallFishLoadBilliardsAchievementRows=()=>new Promise(r=>window.finishBilliards=r);
hallFishLoadNardsAchievementRows=()=>new Promise(r=>window.finishNards=r);
`});
p.setDefaultTimeout(4000);
if(entry==='home'){
  await p.evaluate(()=>{
    document.body.dataset.view='home';
    window.pokerEnsureLazyDomains=()=>Promise.resolve();
    window.hallFishCurrentAchievementMonth=()=>'10.2026';
    hallFishActiveDayHeroMonth='all';
    hallFishAchievementDetailsOpen=true;
    document.getElementById('homePlayerMonth').innerHTML='<button data-home-reward-tab="playerMonth"><span class="reward-ace__action">Рейтинг</span></button>';
  });
  await p.locator('.reward-ace__action').click();
  assert.equal(await p.evaluate(()=>hallFishActiveDayHeroMonth),'10.2026');
}
else await p.evaluate(()=>openHallFishAchievementTab());
await p.waitForFunction(()=>!document.getElementById('hallFishRatingModal').hidden);if(entry==='home'){assert.equal(await p.evaluate(()=>hallFishAchievementDetailsOpen),false);assert.equal(await p.locator('[data-hall-fish-achievement-back]').count(),0);}
await p.waitForSelector('.club-award-art img',{state:'attached'});
await p.evaluate(()=>{
  window.initialAwards = [...document.querySelectorAll('#hallFishRatingBody .club-award-art img')];
  document.querySelector('.club-award-tops').open=true;
  hallFishAchievementRowsCache=null;
  finishNards({nardsKing:[]});
});
await p.waitForFunction(()=>hallFishAchievementRowsCache?.pendingCategories.nardsKing===false);
await p.evaluate(()=>finishBilliards({goldenBall:[]}));
await p.waitForFunction(()=>hallFishAchievementRowsCache?.pendingExtras===false);assert.doesNotMatch(await p.locator('#hallFishRatingBody').innerText(),/Считаем итоговые|Загружаем результаты/);assert.equal(await p.evaluate(()=>{
  const body=document.querySelector('#hallFishRatingBody');
  const leader=body.querySelector('.month-podium__portrait');
  hallFishSetAchievementState('',hallFishAchievementRowsCache);
  return initialAwards.length===8 && initialAwards.every(img=>img.isConnected) &&
    leader?.dataset.leaderNick==='Luck_is_Suck' && leader.isConnected && body.querySelector('.club-award-tops').open;
}),true,'independent responses retain trophy nodes, expanded sections and leader');
assert.deepEqual(errors,[]);await p.close();console.log('PASS '+entry+' entry completes after cache invalidation');}}finally{await b.close();}})().catch(e=>{console.error(e);process.exitCode=1;});
