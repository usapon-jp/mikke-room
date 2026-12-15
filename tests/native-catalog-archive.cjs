
"use strict";
const {chromium,webkit}=require(process.env.PLAYWRIGHT_MODULE||"playwright");
const fs=require("node:fs"),path=require("node:path"),assert=require("node:assert/strict");
const ua="Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Mobile Safari/537.36";
const ios=kind=>`Mozilla/5.0 (${kind}; CPU ${kind==="iPhone"?"iPhone ":""}OS 17_4 like Mac OS X) AppleWebKit/605.1.15 Version/17.4 Mobile/15E148 Safari/604.1`;
const profile="aa11bb22-cc33-4dd4-8ee8-f11122334455";
const legacy={registered:true,phase:"connected",pending:false,status:"接続済み",catalogVerified:true};
const app={...legacy,managedCatalogAppVersion:1};
const ready={...app,managedCatalog:true,managedCatalogVersion:1,managedCatalogState:"ready",managedCatalogPhase:"idle"};
const fixture={
 presets:[{id:"five",name:"短いタイマー",work:5,rest:0},{id:"timer-two",name:"長いタイマー",work:16,rest:2}],
 routines:[{id:"morning",name:"朝のしたく",days:[0,1,2,3,4,5,6],time:"02:31",scheduled:true,
    steps:[{id:"step-one",name:"手を洗う",minutes:5,auto:false,kind:"habit",bgm:{enabled:false},video:{id:"archive-video",name:"動きの見本"}}]},
   {id:"evening",name:"夜のしたく",days:[],time:"21:00",scheduled:false,steps:[{id:"step-two",name:"片付け",minutes:9,auto:true}]}],
 sleep:{bed:"22:30",wake:"07:00"},settings:{introduced:true},shop:{owned:[],displayed:[]},
 records:[{id:"record-one",type:"routine",routineId:"morning",name:"朝のしたく",at:Date.now()-86400000,profile,points:3}],
 videos:[{id:"archive-video",name:"動きの見本"}], startedDays:{},stamps:{"2026-11-30":["r:morning","s:手を洗う"]},
 presetRun:null,routineRun:null,
};
async function mount(engine,{native=true,site=process.cwd(),userAgent=ua,w=320,h=650,offered=ready,delay=false}={}){
 const page=await engine.newPage({viewport:{width:w,height:h},userAgent});
 const faults=[];
 page.on("pageerror",error=>faults.push(error.message));
 page.setDefaultTimeout(6000);
 await page.route("**"+"/"+"*",r=>{
   const u=new URL(r.request().url());
   if(u.hostname!=="archive.test")return r.abort();
   const f=path.join(site,u.pathname==="/"?"index.html":u.pathname), ext=f.split(".").at(-1);
   return fs.existsSync(f)?r.fulfill({path:f,contentType:({js:"text/javascript",html:"text/html",css:"text/css",json:"application/json"})[ext]||"application/octet-stream"}):r.abort();
 });
 await page.addInitScript(({native,offered,fixture,profile,delay})=>{
   const key="mikke.prototype.v1";
   if(!localStorage.getItem(key))localStorage.setItem(key,JSON.stringify(fixture));
   localStorage.setItem("usapon-room-watch-profile-v1",profile);
   localStorage.setItem("usapon-room-registration-offered","1");
   if(!native)return;
   window.ops=[];
   window.offered=offered;
   window.holdStatus=delay;
   window.savedStatus=[];
   window.ack=data=>dispatchEvent(new CustomEvent("usaponroommessage",{detail:{event:"status",data}}));
   window.UsaponRoom={postMessage(raw){
     const msg=JSON.parse(raw); ops.push(msg);
     let result={};
     if(msg.method==="status")result={...window.offered};
     if(msg.method==="saveRoutine")result={pending:true,phase:"pending"};
     if(msg.method==="updateRoutineNotifications")result={scheduled:true};
     if(msg.method==="saveManagedCatalog")result={...window.offered,pending:true,phase:"pending",managedCatalogPhase:"pending",managedCatalogSaveId:`save-${ops.filter(x=>x.method==="saveManagedCatalog").length}`};
     const reply=()=>{
       if(window.earlyAck&&msg.method==="saveManagedCatalog")ack({managedCatalogPhase:"applied",managedCatalogSaveId:result.managedCatalogSaveId});
       dispatchEvent(new CustomEvent("usaponroommessage",{detail:{id:msg.id,ok:true,result}}));
     };
     if(msg.method==="status"&&window.holdStatus)window.savedStatus.push(reply);
     else queueMicrotask(reply);
   }};
 },{native,offered,fixture,profile,delay});
 await page.goto("https://archive.test/");
 await page.evaluate(()=>document.querySelectorAll("dialog[open]").forEach(d=>d.close()));
 return {page,faults};
}
const op=(p,name,id)=>p.locator(`#editor [data-action="catalog-${name}"]${id ? `[data-id="${id}"]` : ""}`);
const nav=(p,name)=>p.locator(`#nav [data-page="${name}"]`).click();
const editTimer=(p,id)=>p.locator(`[data-action="edit-preset"][data-id="${id}"]`).click();
const editRoutine=p=>p.locator('[data-action="edit-routine"]').click();
const archive=p=>p.getByRole("button",{name:"アーカイブ",exact:true}).click();
const publish=p=>p.getByRole("button",{name:"時計に保存",exact:true}).click();
const close=p=>p.locator('#editor [data-action="close-editor"]').click();
const matching=(p,count)=>p.waitForFunction(n=>ops.filter(o=>o.method==="saveManagedCatalog").length===n,count);
const writes=p=>p.evaluate(()=>ops.filter(o=>o.method==="saveManagedCatalog"||o.method==="saveRoutine"));
const snapshot=p=>p.evaluate(()=>JSON.parse(localStorage.getItem("mikke.prototype.v1")));
async function shot(p,name){
 if(process.env.PREVIEW_DIR)await p.screenshot({path:path.join(process.env.PREVIEW_DIR,name+".png")});
}
async function nativeFlow(browser){
 const {page:p,faults}=await mount(browser);
 await p.evaluate(async()=>{await routineVideos.putFiles([{id:"archive-video",file:new File(["original video"],"動きの見本.mp4",{type:"video/mp4"})}]);});
 await nav(p,"timer"); await editTimer(p,"five"); await op(p,"archive","five").click();
 assert.equal(await p.locator('[data-action="pick-timer"][data-id="five"]').count(),0);
 assert.equal((await snapshot(p)).presets[0].archived,true);
 assert.equal((await writes(p)).length,0);
 await p.reload(); await p.evaluate(()=>document.querySelectorAll("dialog[open]").forEach(d=>d.close())); await nav(p,"timer");
 await archive(p);await shot(p,"タイマー・アーカイブ");await op(p,"restore","five").click();
 await p.getByText("しまったものはありません。").waitFor();
 await close(p);assert.deepEqual((await snapshot(p)).presets,fixture.presets);
 await editTimer(p,"five");await op(p,"ask-delete","five").click();await op(p,"cancel-delete").click();
 assert.deepEqual((await snapshot(p)).presets,fixture.presets);await op(p,"archive","five").click();
 await nav(p,"routine");await editRoutine(p);await op(p,"archive","morning").click();
 assert.equal(await p.locator('#routine-select option[value="morning"]').count(),0);
 await p.waitForFunction(()=>ops.filter(o=>o.method==="updateRoutineNotifications").at(-1)?.params.items.length===0);
 const before=await snapshot(p);
 assert.deepEqual(before.records,fixture.records);assert.deepEqual(before.stamps,fixture.stamps);
 assert.deepEqual(before.routines[0],{...fixture.routines[0],archived:true});
 assert.equal(await p.evaluate(async()=>(await routineVideos.get("archive-video")).text()),"original video");
 assert.deepEqual(await p.evaluate(()=>dayItems("2026-11-30").routine),["朝のしたく"]);
 await p.evaluate(()=>{const when=new Date();when.setHours(2,31,3,0);reconcile(when.getTime());});
 assert.equal(await p.evaluate(()=>state.routineRun),null);
 assert.equal((await writes(p)).length,0);
 await publish(p);await matching(p,1);
 const sent=(await writes(p))[0].params;
 assert.equal(sent.profile,profile);assert.deepEqual(sent.timers,[fixture.presets[1]]);
 assert.deepEqual(sent.routines.map(x=>x.id),["evening"]);
 const phase=p.locator("#room-sync-status");
 await p.waitForFunction(()=>document.querySelector("#room-sync-status")?.textContent==="反映待ち");
 await p.evaluate(()=>{ack({phase:"applied",applied:true});ack({managedCatalogPhase:"applied",managedCatalogSaveId:"stale-999"});});
 assert.equal(await phase.textContent(),"反映待ち");
 await p.evaluate(()=>ack({managedCatalogPhase:"applied",managedCatalogSaveId:"save-1"}));
 assert.equal(await phase.textContent(),"反映済み");
 await archive(p);await shot(p,"ルーティン・アーカイブ");await op(p,"restore","morning").click();await close(p);
 assert.deepEqual((await snapshot(p)).routines,fixture.routines);
 assert.equal((await writes(p)).length,1);
 await p.waitForFunction(()=>ops.filter(o=>o.method==="updateRoutineNotifications").at(-1)?.params.items.some(x=>x.id==="morning"));
 await publish(p);await matching(p,2);
 assert.deepEqual((await writes(p))[1].params.routines.map(x=>x.id),["morning","evening"]);
 await p.evaluate(()=>ack({managedCatalogPhase:"error",managedCatalogSaveId:"save-2",managedCatalogMessage:"時計だけの項目は残しました。"}));
 assert.equal(await phase.textContent(),"時計だけの項目は残しました。");
 await p.locator('#routine-select').selectOption("evening");await editRoutine(p);
 await op(p,"ask-delete","evening").click();await op(p,"delete","evening").click();
 assert.deepEqual((await snapshot(p)).routines.map(x=>x.id),["morning"]);
 await nav(p,"timer");await archive(p);await op(p,"ask-delete","five").click();await op(p,"delete","five").click();await close(p);
 assert.deepEqual((await snapshot(p)).presets.map(x=>x.id),["timer-two"]);assert.equal((await writes(p)).length,2);
 await editTimer(p,"timer-two");
 await p.evaluate(()=>{window.realSet=Storage.prototype.setItem;Storage.prototype.setItem=function(){throw new DOMException("synthetic","QuotaExceededError");};});
 await op(p,"archive","timer-two").click();
 assert.match(await p.locator(".catalog-error").textContent(),/保存できなかった/);
 assert.deepEqual((await snapshot(p)).presets,[fixture.presets[1]]);
 assert.equal(await p.evaluate(()=>state.presets[0].archived),undefined);
 await p.evaluate(()=>{Storage.prototype.setItem=window.realSet;state.presetRun={id:"paused",preset:{...state.presets[0]},phase:"work",span:60000,end:Date.now()+60000,paused:60000};});
 await op(p,"archive","timer-two").click();
 assert.match(await p.locator(".catalog-error").textContent(),/使っている間/);
 await p.evaluate(()=>{state.presetRun=null;});
 await op(p,"archive","timer-two").click();
 assert.equal(await p.getByRole("heading",{name:"ストップウォッチ"}).count(),1);
 assert.deepEqual(await p.locator('[data-action="pick-timer"]').evaluateAll(x=>x.map(y=>y.dataset.id)),["watch"]);
 await nav(p,"routine");await editRoutine(p);
 await p.evaluate(()=>{state.routineRun={id:"active",routine:state.routines[0],index:0,started:Date.now(),end:Date.now()+60000};});
 await op(p,"ask-delete","morning").click();assert.match(await p.locator(".catalog-error").textContent(),/使っている間/);
 assert.equal(await p.evaluate(()=>state.routineRun.id),"active");
 await p.evaluate(()=>{state.routineRun=null;});
 await op(p,"archive","morning").click();assert.equal(await p.locator("#routine-select").count(),0);
 await publish(p);await matching(p,3);assert.deepEqual((await writes(p)).at(-1).params,{routines:[],timers:[],profile});
 const migration=await p.evaluate(async()=>{
   const file=await roomMigration.exportFile(), transfer=JSON.parse(await file.text());
   const k="mikke.prototype.v1", incoming=JSON.parse(transfer.local[k]);
   for(const item of [...incoming.routines,...incoming.presets]){delete item.archived;item.name="older Chrome copy";}
   incoming.presets.push({id:"from-chrome",name:"Chrome timer",work:8,rest:0});
   transfer.local[k]=JSON.stringify(incoming);
   await roomMigration.restore(JSON.stringify(transfer));
   return {...JSON.parse(localStorage.getItem(k)),profile:roomMigration.profile()};
 });
 assert.equal(migration.routines[0].archived,true);assert.equal(migration.routines[0].name,fixture.routines[0].name);
 assert.equal(migration.presets[0].archived,true);assert.equal(migration.presets[0].name,fixture.presets[1].name);
 assert.equal(migration.presets[1].id,"from-chrome");assert.deepEqual(migration.records,fixture.records);assert.equal(migration.profile,profile);
 assert.deepEqual(faults,[]);await p.close();
 console.log("PASS timer/routine restore with original IDs/order; reload; reminders; video; records/stamps; visible/empty only after explicit Save; stale ACK; confirm/cancel; running/paused; quota rollback; Chrome migration preserves archived content");
}
async function editSave(browser){
 const {page:p,faults}=await mount(browser);
 await nav(p,"timer");await editTimer(p,"five");await op(p,"archive","five").click();
 await p.evaluate(()=>{window.earlyAck=true;});
 await editTimer(p,"timer-two");await p.locator('#editor input[name="work"]').fill('17');
 await p.locator('form[data-form="preset"] button[type="submit"]').click();
 await matching(p,1);await p.waitForFunction(()=>document.querySelector("#room-sync-status")?.textContent==="反映済み");
 assert.deepEqual((await writes(p))[0].params.timers,[{...fixture.presets[1],work:17}]);
 assert.equal((await snapshot(p)).presets[1].work,17);
 assert.deepEqual(faults,[]);await p.close();
 console.log("PASS existing editor Save sends the visible catalog; early managed ACK cannot regress to pending");
}
async function rolloutCompatibility(browser){
 // Old installed app has no app marker and must look/work precisely like the existing v3.
 const old=await mount(browser,{offered:legacy});
 const prior=await mount(browser,{offered:legacy,site:process.env.BASELINE_DIR||"/tmp/mikke-manual-record-1215"});
 async function unchanged(p){
   await nav(p,"timer");const timer=await p.locator("#main").innerHTML();
   await editTimer(p,"five");const timerEditor=await p.locator("#editor").innerHTML();await close(p);
   await nav(p,"routine");const routine=await p.locator("#main").innerHTML();
   await editRoutine(p);const routineEditor=await p.locator("#editor").innerHTML();await close(p);
   return {timer,timerEditor,routine,routineEditor};
 }
 assert.deepEqual(await unchanged(old.page),await unchanged(prior.page));
 const p=old.page;
 await nav(p,"timer");await editTimer(p,"five");await p.locator('form[data-form="preset"] button[type="submit"]').click();
 await p.waitForFunction(()=>ops.some(q=>q.method==="saveRoutine"));
 assert.deepEqual((await writes(p)).map(q=>q.method),["saveRoutine"]);
 const legacySaved=(await writes(p))[0].params;
 assert.equal(legacySaved.profile,profile);assert.deepEqual(legacySaved.timers,fixture.presets);
 assert.equal(await p.evaluate(()=>ops.some(x=>x.method==="status"&&x.params.managedCatalogAppVersion===1)),true);
 await p.evaluate(()=>ack({registered:true,phase:"applied",pending:false}));
 await p.getByText("反映済み",{exact:true}).waitFor();
 await nav(p,"routine");await editRoutine(p);
 await p.locator('#editor [data-action="ask-delete-routine"]').click();
 await p.locator('#editor [data-action="keep-routine"]').click();
 assert.deepEqual((await snapshot(p)).routines,fixture.routines);
 assert.deepEqual(old.faults,[]);await p.close();await prior.page.close();

 // The "status" of a newly launched v4 is delayed. Editing and saving before knowing the version never falls back.
 const next=await mount(browser,{offered:ready,delay:true});const a=next.page;
 await nav(a,"timer");await editTimer(a,"five");
 await a.locator("#editor input[name=work]").fill("9");
 assert.equal(await a.locator('#editor [data-action^="catalog-"]').count(),0);
 await a.locator('form[data-form="preset"] button[type="submit"]').click();
 await a.waitForFunction(()=>ops.filter(x=>x.method==="status").length>=2);
 assert.equal((await writes(a)).length,0);
 await a.evaluate(()=>{holdStatus=false;savedStatus.splice(0).forEach(fn=>fn());});
 await matching(a,1);
 assert.deepEqual((await writes(a)).map(x=>x.method),["saveManagedCatalog"]);
 assert.equal((await writes(a))[0].params.timers[0].work,9);
 // A malformed/older response after learning v4 never downgrades this page.
 await a.evaluate(legacyBits=>{window.offered=legacyBits;},legacy);
 await publish(a);await a.getByText("アプリで接続を確認",{exact:false}).waitFor();
 assert.equal((await writes(a)).length,1);
 assert.equal(await a.locator('[data-action="catalog-publish"]').count(),1);
 assert.deepEqual(next.faults,[]);await a.close();

 // Detecting v4 midway through a form leaves all work and cursor state in-place.
 const switching=await mount(browser,{offered:ready,delay:true});const x=switching.page;
 await nav(x,"routine");await editRoutine(x);
 await x.locator("#editor input[name=name]").fill("保存前の入力");
 await x.evaluate(()=>{holdStatus=false;savedStatus.splice(0).forEach(fn=>fn());});
 await op(x,"archive","morning").waitFor();
 assert.equal(await x.locator("#editor input[name=name]").inputValue(),"保存前の入力");
 assert.equal(await x.locator('#editor [data-action="ask-delete-routine"]').count(),0);
 assert.equal((await writes(x)).length,0);
 assert.deepEqual(switching.faults,[]);await x.close();
 console.log("PASS rollout: v3 identical DOM and legacy Save, v4 after delayed first handshake, no downgrade, in-progress editor input untouched");
}
async function oldWatch(browser,offered,expected){
 const {page:p,faults}=await mount(browser,{offered});await nav(p,"timer");
 await editTimer(p,"five");await op(p,"archive","five").click();await publish(p);
 await p.getByText(expected,{exact:false}).waitFor();
 assert.equal((await writes(p)).length,0);assert.equal((await snapshot(p)).clockCatalogDirty,true);
 assert.deepEqual(faults,[]);await p.close();
}
async function parity(engine,userAgent,label,w,h){
 const original=await mount(engine,{native:false,site:process.env.BASELINE_DIR||"/tmp/mikke-manual-record-1215",userAgent,w,h});
 const candidate=await mount(engine,{native:false,userAgent,w,h});
 async function sample(p){
   await nav(p,"timer");const preset=await p.locator("#main").innerHTML();
   await editTimer(p,"five");const timer=await p.locator("#editor").innerHTML();await close(p);
   await nav(p,"routine");const routine=await p.locator("#main").innerHTML();
   await editRoutine(p);const edit=await p.locator("#editor").innerHTML();
   assert.equal(await p.locator('[data-action^="catalog-"]').count(),0);
   return [preset,timer,routine,edit,await snapshot(p)];
 }
 const [a,b]=await Promise.all([sample(original.page),sample(candidate.page)]);
 assert.deepEqual(a,b,label);assert.deepEqual(original.faults,[]);assert.deepEqual(candidate.faults,[]);
 await original.page.close();await candidate.page.close();console.log(`PASS unmodified DOM/storage on ${label}`);
}
(async()=>{
 const c=await chromium.launch({executablePath:process.env.CHROME_BIN||"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",headless:true,args:["--disable-background-networking"]});let w;
 try {
  await rolloutCompatibility(c);await nativeFlow(c);await editSave(c);
  await oldWatch(c,{...app},"対応したアプリと時計");
  await oldWatch(c,{...app,managedCatalog:false,managedCatalogState:"checking"},"時計を近くに");
  await oldWatch(c,{...app,managedCatalog:false,managedCatalogState:"unsupported"},"いまの時計には一覧を保存できません");
  await oldWatch(c,{...app,registered:false,phase:"unregistered"},"先に時計を登録");
  console.log("PASS capability gates; no legacy fallback; changes remain local until successful stage");
  await parity(c,ua,"Android Chrome",390,844);
  w=await webkit.launch({executablePath:process.env.WEBKIT_BIN,headless:true});
  await parity(w,ios("iPhone"),"iPhone WebKit",390,844);
  await parity(w,ios("iPad"),"iPad WebKit",820,1180);
 } finally {await c.close();await w?.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
