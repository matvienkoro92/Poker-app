'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const source=fs.readFileSync(require.resolve('../app-player-crm-runtime-core'),'utf8');
const code=source.slice(source.indexOf('  function loadCrmLinkPreview('),source.indexOf('  function crmLinkSummaryHtml('));
test('opening players during summary waits, uses its saved report and does not request another calculation',async()=>{
 let finishSummary;const calls=[],body={innerHTML:''},players={innerHTML:'',replaceChildren(){this.innerHTML='';}};
 const button={};
 const details={dataset:{crmLinkPreview:'campaign-a'},getAttribute:()=> 'campaign-a',querySelector:s=>s.includes('preview-body')?body:s.includes('refresh')?button:players};
 const context={AbortSignal,esc:String,crmLinkAggregateHtml:()=> 'summary',crmLinkPlayersMatrixHtml:()=> 'players',authQuerySafe:()=> '?auth=1',getApiBaseSafe:()=> '',encodeURIComponent,fetch:url=>{
 calls.push(url);
 if(url.includes('summary=1'))return new Promise(resolve=>finishSummary=()=>resolve({ok:true,json:async()=>({ok:true,summary:{},reportToken:'saved-report'})}));
 return Promise.resolve({ok:true,json:async()=>({ok:true,rows:[{actor:'ID1'}],nextOffset:null})});
 }};
 vm.createContext(context);vm.runInContext(code,context);
 context.loadCrmLinkDetailsReport(details);
 const loading=context.loadCrmInlineLinkPlayers(details);
 assert.equal(calls.length,1);assert.match(players.textContent,/Считаем/);
 finishSummary();await loading;
 // The async loader starts the fetch; wait for its response handlers.
 await new Promise(resolve=>setImmediate(resolve));
 assert.equal(calls.length,2);assert.match(calls[1],/reportToken=saved-report/);
 assert.equal(details.dataset.playersComplete,'1');
 context.loadCrmLinkDetailsReport(details);await context.loadCrmInlineLinkPlayers(details);
 assert.equal(calls.length,2);
});
test('a failed save cannot silently trigger a second full calculation',async()=>{
 const players={innerHTML:''};let calls=0;
 const details={dataset:{previewLoaded:'1'},crmDetailsLoaded:true,crmReportToken:'',querySelector:()=>players};
 const context={fetch:()=>calls++};vm.createContext(context);vm.runInContext(code,context);
 await context.loadCrmInlineLinkPlayers(details);
 assert.equal(calls,0);assert.match(players.innerHTML,/Обновить расчёт/);
});

test('a failed refresh does not request players using the previous report token',async()=>{
 const players={};
 const details={dataset:{},crmReportToken:'previous',crmDetailsLoaded:true,querySelector:()=>players};
 const context={};vm.createContext(context);vm.runInContext(code,context);
 context.loadCrmLinkDetailsReport=async()=>false;
 await context.loadCrmInlineLinkPlayers(details,true);
 assert.match(players.textContent,/не обновился/);
});
