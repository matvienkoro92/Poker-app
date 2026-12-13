'use strict';
const {chromium,webkit}=require('playwright'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),output=path.join(root,process.env.TG_WEBKIT?'output/telegram-layout-webkit':'output/telegram-layout');fs.mkdirSync(output,{recursive:true});
(async()=>{const browser=process.env.TG_WEBKIT?await webkit.launch():await chromium.launch({args:['--enable-unsafe-swiftshader']});try{
 for(const platform of (process.env.TG_PLATFORM?[process.env.TG_PLATFORM]:['android','ios','macos'])){
 const context=await browser.newContext({viewport:platform==='macos'?{width:1000,height:800}:{width:390,height:844},isMobile:platform!=='macos',hasTouch:platform!=='macos',serviceWorkers:'block'});const page=await context.newPage(),failures=[],errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.route('**/*',async route=>{const url=new URL(route.request().url());if(url.hostname!=='tg-layout.test')return route.abort();
 if(url.pathname.startsWith('/api/'))return route.fulfill({json:{ok:true,allowed:true,status:'guest',raffles:[],activeRaffles:[],tournaments:[],rows:[],messages:[],items:[],posts:[],players:[],news:[]}});
 const file=path.join(root,decodeURIComponent(url.pathname==='/'?'/index.html':url.pathname));if(!file.startsWith(root+path.sep))return route.abort();if(!fs.existsSync(file)||!fs.statSync(file).isFile())return route.fulfill({status:404});
 if(/home-lounge-(chat-brass|players-brass|raffles-brass)/.test(file)&&!url.searchParams.has('retry')){failures.push(url.pathname);return route.abort();}
 return route.fulfill({path:file});});
 await page.goto('http://tg-layout.test/#tgWebAppPlatform='+platform+'&tgWebAppVersion=8.0',{waitUntil:'domcontentloaded'});await page.waitForFunction(()=>typeof setView==='function'&&typeof pokerApplyAppTopPadding==='function');
 const device=platform==='macos'?0:platform==='ios'?62:24,toolbar=platform==='macos'?0:platform==='ios'?52:48;
 await page.evaluate(({device,toolbar})=>{Telegram.WebView.receiveEvent('safe_area_changed',{top:device,bottom:0,left:0,right:0});Telegram.WebView.receiveEvent('content_safe_area_changed',{top:toolbar,bottom:0,left:0,right:0});pokerApplyAppTopPadding();pokerApplyTelegramTopClearance();},{device,toolbar});
 await page.waitForFunction(()=>Array.from(document.querySelectorAll('img.home-lounge-art')).every(img=>img.complete&&img.naturalWidth>0));
 assert.equal(failures.length,3,'all three failed lounge images must recover once');
 const boundary=device+toolbar;
 async function checkTop(selector) {
   const node=page.locator(selector).first();
   await node.waitFor({state:'visible',timeout:6000});
   const box=await node.boundingBox();
   assert(box.y>=boundary-1,JSON.stringify({platform,selector,box,boundary}));
 }
 await page.locator('#headerMoreMenuBtn').click({timeout:6000});
 await checkTop('#headerMoreMenu');
 await page.locator('#headerMoreMenuBtn').click();
 await page.locator('.home-lounge-link--levels').click({timeout:6000});
 const panel='#hallFishRatingModal ';
 for(const tab of ['levels','achievements','levels']){
   const button=panel+'[data-hall-fish-tab="'+tab+'"]';
   await page.locator(button).click({timeout:6000});
   await checkTop(panel+'.hall-fish-modal__close');
   await checkTop(button);
   if(tab==='levels'){
     await checkTop(panel+'.club-roster-head strong');
     await checkTop(panel+'[data-roster-find]');
   }
   await page.locator('#hallFishRatingBody').evaluate(el=>el.scrollTop=el.scrollHeight);
   await checkTop(button);
 }
 await page.locator(panel+'.hall-fish-modal__close').click();
 const views=process.env.TG_QUICK?['home','download']:await page.locator('.view[data-view]').evaluateAll(nodes=>nodes.map(n=>n.dataset.view));const report=[];
 for(const view of views){await page.evaluate(view=>{if(view==='chat')window.pokerPlayerChatEnabled=true;if(view==='player-crm')window.pokerHasAdminMenuAccess=()=>true;return setView(view)},view);await page.waitForFunction(()=>!window.pokerPendingViewNavigation);await page.locator('#pokerSectionLoadingOverlay').waitFor({state:'hidden',timeout:15000});await page.evaluate(()=>{pokerApplyAppTopPadding();pokerApplyTelegramTopClearance();});
 const result=await page.evaluate(()=>{const active=document.querySelector('.view--active'),header=document.getElementById('headerClubWelcomeBtn')?.closest('.card__header'),rect=header?.getBoundingClientRect();return{view:document.body.dataset.view,active:active?.dataset.view,headerTop:rect&&rect.height>0?rect.top:null,padding:parseFloat(getComputedStyle(document.getElementById('app')).paddingTop),safe:parseFloat(document.documentElement.style.getPropertyValue('--app-top-from-tg')),classes:document.documentElement.className,inline:document.getElementById('app').style.cssText,clearance:getComputedStyle(document.documentElement).getPropertyValue('--tg-ui-top-clearance'),appClearance:getComputedStyle(document.getElementById('app')).getPropertyValue('--tg-ui-top-clearance'),supports:CSS.supports('padding-top',getComputedStyle(document.documentElement).getPropertyValue('--tg-ui-top-clearance')),tag:document.getElementById('app').outerHTML.slice(0,120)};});
 const overlaps=await page.evaluate(boundary=>Array.from(document.querySelectorAll('.view--active button,.view--active a,.view--active input,.view--active select,.card__header button')).filter(el=>{const r=el.getBoundingClientRect(),style=getComputedStyle(el);if(!r.width||!r.height||style.visibility==='hidden'||r.top>=boundary||r.bottom<=0)return false;const x=Math.min(innerWidth-1,Math.max(1,r.left+r.width/2)),y=Math.min(boundary-1,Math.max(1,r.top+r.height/2));const hit=document.elementFromPoint(x,y);return hit&&(el===hit||el.contains(hit));}).map(el=>({tag:el.tagName,text:(el.getAttribute('aria-label')||el.textContent).trim().slice(0,50),top:el.getBoundingClientRect().top})),device+toolbar);assert.deepEqual(overlaps,[],JSON.stringify({platform,requested:view,overlaps}));
 if(result.padding<device+toolbar){const rules=await page.evaluate(()=>{const el=document.getElementById('app'),out=[];function walk(rules){for(const r of rules){if(r.selectorText&&r.style&&(r.style.padding||r.style.paddingTop)){try{if(el.matches(r.selectorText))out.push([r.selectorText,r.style.cssText]);}catch{}}if(r.cssRules)walk(r.cssRules);}}for(const s of document.styleSheets){try{walk(s.cssRules);}catch{}}return out;});console.log(JSON.stringify(rules));}assert(result.padding>=device+toolbar,JSON.stringify({platform,requested:view,...result}));if(result.headerTop!==null)assert(result.headerTop>=device+toolbar-1,JSON.stringify({platform,requested:view,...result}));assert.equal(result.active,view);report.push({requested:view,...result});}
 await page.evaluate(()=>setView('home'));await page.waitForFunction(()=>!window.pokerPendingViewNavigation);await page.locator('#pokerSectionLoadingOverlay').waitFor({state:'hidden',timeout:15000});await page.screenshot({path:path.join(output,platform+'-home.png'),fullPage:false});
 fs.writeFileSync(path.join(output,platform+'.json'),JSON.stringify({platform,device,toolbar,sections:report,errors},null,2));console.log(platform+': '+report.length+' section routes checked; image retry passed; runtime errors: '+errors.length);await context.close();
 }
 }finally{await browser.close();}})().catch(e=>{console.error(e);process.exitCode=1;});
