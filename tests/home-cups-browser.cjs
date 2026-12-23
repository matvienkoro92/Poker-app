const {chromium}=require('playwright'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
(async()=>{const browser=await chromium.launch();try{const page=await browser.newPage({viewport:{width:390,height:500}});await page.route('http://cups.test/**',r=>{const f=path.join(process.cwd(),process.env.CUPS_ROOT||'',new URL(r.request().url()).pathname);return r.fulfill(fs.existsSync(f)&&fs.statSync(f).isFile()?{body:fs.readFileSync(f),contentType:f.endsWith('.webp')?'image/webp':'text/plain'}:{status:404,body:''});});await page.goto('http://cups.test/');await page.setContent('<body style="background:#080d10;padding:10px"><section id="homeMyCups" class="home-my-cups" hidden></section>');await page.addStyleTag({path:'styles-home-cups.css'});await page.addScriptTag({path:'app-hall-trophies.js'});await page.evaluate(()=>{window.auth=true;window.items=Array.from({length:8},(_,i)=>({kind:'cups',history:{tournament:'Турнир Понедельника',date:'2026-10-10T12:00:00',results:[{place:1,reward:150000-i*10000}]}}));window.pokerApiAuthJsonBody=()=>window.auth?{pwaSession:'fixture'}:{};window.pokerSocialRequest=async()=>{if(window.fail)throw Error('offline');return {ok:true,items:window.items,linked:true,collections:{counts:[1,2,1,1,0,0,0,3]},canViewCupBonuses:window.owner};};});await page.addScriptTag({path:'app-home-cups.js'});await page.locator('.home-my-cups__item').first().waitFor();
const bonuses=page.getByRole('button',{name:/Бонусы за кубки/});
assert.equal(await bonuses.count(),0);
await page.evaluate(()=>{window.owner=true;dispatchEvent(new Event('poker-auth-changed'));});
await bonuses.waitFor();
assert.equal(await bonuses.locator('.entry-cups svg').count(),7);
assert.equal(await bonuses.locator('.won').count(),4);
assert.equal(await bonuses.locator('b').textContent(),'4 / 7');
for(const width of [320,375,430]){
 await page.setViewportSize({width,height:500});
 assert.ok(await bonuses.evaluate(el=>el.scrollWidth<=el.clientWidth));
 if(process.env.CUP_PREVIEW)await bonuses.screenshot({path:'/private/tmp/bonus'+width+'.png'});
}
await bonuses.click();
await page.evaluate(()=>{window.owner=false;dispatchEvent(new Event('poker-auth-changed'));});
await page.locator('.home-my-cups__item').first().waitFor();
assert.equal(await bonuses.count(),0);
assert.equal(await page.locator('dialog[open]').count(),0);
assert.equal(await page.locator('.home-my-cups__item').count(),8);assert.equal(await page.locator('.home-my-cups__item img').first().getAttribute('loading'),'eager');assert.match(await page.locator('.home-my-cups__item img').first().getAttribute('src'),/-thumb-v2.webp/);await page.waitForFunction(()=>[...document.querySelectorAll('.home-my-cups__item img')].slice(0,6).every(i=>i.complete&&i.naturalWidth>0));await page.screenshot({path:'/tmp/home-my-cups.png'});await page.locator('.home-my-cups__item').first().click();assert.match(await page.locator('.home-cup-detail').innerText(),/150.000/);await page.keyboard.press('Escape');await page.evaluate(()=>{items=[];dispatchEvent(new Event('poker-auth-changed'));});await page.getByText('Выиграйте первый турнир от 100 ₽, чтобы у вас появился кубок').waitFor();await page.evaluate(()=>{window.fail=true;dispatchEvent(new Event('poker-auth-changed'));});await page.getByText('Не удалось загрузить кубки',{exact:true}).waitFor();await page.evaluate(()=>{window.fail=false;});await page.getByRole('button',{name:'Повторить',exact:true}).click();await page.getByText('Выиграйте первый турнир от 100 ₽, чтобы у вас появился кубок').waitFor();await page.evaluate(()=>{auth=false;dispatchEvent(new Event('poker-auth-changed'));});assert.equal(await page.locator('#homeMyCups').isVisible(),false);console.log('Cups: populated, detail, empty, logout passed');}finally{await browser.close();}})().catch(e=>{console.error(e);process.exitCode=1});
