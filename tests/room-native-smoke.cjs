const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
(async()=>{
const browser=await chromium.launch({executablePath:process.env.CHROME_BIN,headless:true,args:['--no-sandbox','--no-first-run','--disable-background-networking']});
try{
const androidUA='Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Mobile Safari/537.36';
const page=await browser.newPage({viewport:{width:390,height:844},userAgent:androidUA});
await page.addInitScript(()=>Object.defineProperty(navigator,'userAgentData',{value:{platform:'Android',brands:[{brand:'Google Chrome',version:'130'}]}}));
const types={js:'text/javascript',html:'text/html',css:'text/css',json:'application/json'};
await page.route('**/*',r=>{let u=new URL(r.request().url());if(u.hostname!=='test.invalid')return r.abort();let f=path.join(process.cwd(),u.pathname==='/'?'index.html':u.pathname);if(!fs.existsSync(f))return r.abort();return r.fulfill({path:f,contentType:types[f.split('.').at(-1)]||'application/octet-stream'});});
await page.goto("https://test.invalid/");
await page.evaluate(()=>{document.querySelectorAll('dialog[open]').forEach(x=>x.close());nameSettings();});
assert(await page.locator('[data-room-migrate]').isVisible());
await page.evaluate(()=>{
  window.sharedFiles=[];
  window.confirm=()=>true;
  Object.defineProperty(navigator,"canShare",{value:({files})=>files.length===1&&files[0].type==="text/plain"&&files[0].name==="usapon-room-transfer.txt"});
  Object.defineProperty(navigator,"share",{value:async ({files})=>{window.sharedFiles.push({mime:files[0].type,name:files[0].name,format:JSON.parse(await files[0].text()).format});}});
});
await page.locator('[data-room-migrate]').click();
await page.waitForFunction(()=>window.sharedFiles.length||document.querySelector('[data-migration-status]').textContent.includes('もう一度'));
if(!(await page.evaluate(()=>window.sharedFiles.length)))await page.locator('[data-room-migrate]').click();
await page.waitForFunction(()=>window.sharedFiles.length);
assert.deepEqual(await page.evaluate(()=>window.sharedFiles),[{mime:"text/plain",name:"usapon-room-transfer.txt",format:"jp.usapon.room.migration"}]);
await page.evaluate(()=>{
 window.asks=[]; window.acceptSchedule=false;
 localStorage.setItem("usapon-room-watch-profile-v1","aa11bb22-cc33-4dd4-8ee8-f11122334455");
 window.UsaponRoom={postMessage(raw){const q=JSON.parse(raw);asks.push(q); queueMicrotask(()=>dispatchEvent(new CustomEvent('usaponroommessage',{detail:{id:String(q.id),ok:true,result:q.method==='updateRoutineNotifications'?{scheduled:window.acceptSchedule}:q.method==='saveManagedCatalog'?{phase:'pending',pending:true,registered:true,managedCatalogPhase:'pending',managedCatalogSaveId:'test-first-save'}:{registered:true,phase:'connected',pending:false,managedCatalogAppVersion:1,managedCatalog:true,managedCatalogVersion:1,managedCatalogState:'ready',managedCatalogPhase:'idle'}}})));}};
  dispatchEvent(new CustomEvent("usaponroommessage",{detail:{event:"ready"}}));
});
await page.waitForFunction(()=>asks.some(x=>x.method==="status"));
await page.evaluate(()=>{document.querySelectorAll("dialog[open]").forEach(x=>x.close());state.settings.introduced=true;save();nameSettings();});
assert.equal(await page.locator('[data-room-migrate]').count(),0);
await page.locator('#editor summary').filter({hasText:'時計の設定'}).click();
assert(await page.locator('[data-room-forget]').isVisible());
await page.evaluate(()=>{dispatchEvent(new CustomEvent("usaponroommessage",{detail:{event:"back"}}));navigate("timer");render();});
await page.locator('[data-action="edit-preset"]').first().click();
await page.locator('input[name="work"]').fill('6');
await page.locator('form[data-form="preset"] button[type="submit"]').click();
await page.waitForFunction(()=>asks.some(x=>x.method==="saveManagedCatalog"));
assert(await page.evaluate(()=>asks.find(x=>x.method==="saveManagedCatalog").params.timers.some(x=>x.work===6)));
assert.equal(await page.evaluate(()=>asks.find(x=>x.method==='saveManagedCatalog').params.profile),'aa11bb22-cc33-4dd4-8ee8-f11122334455');
assert.equal(await page.locator('#room-sync-status').textContent(),'反映待ち');
await page.evaluate(()=>dispatchEvent(new CustomEvent("usaponroommessage",{detail:{event:"status",data:{registered:true,managedCatalogPhase:"applied",managedCatalogSaveId:"test-first-save"}}})));
assert.equal(await page.locator('#room-sync-status').textContent(),'反映済み');
await page.evaluate(()=>dispatchEvent(new CustomEvent("usaponroommessage",{detail:{event:"status",data:{registered:true,managedCatalogPhase:"error",managedCatalogSaveId:"test-first-save",managedCatalogMessage:"別の利用者の時計です"}}})));
assert.equal(await page.locator('#room-sync-status').textContent(),'別の利用者の時計です');
const profiles=await page.evaluate(()=>{
  const sample=id=>({id,type:"focus",name:"試験",at:Date.now()});
  state.records.push(sample("old-no-profile"));
  dispatchEvent(new CustomEvent("usaponroommessage",{detail:{event:"status",data:{registered:true,profile:"11111111-1111-4111-8111-111111111111"}}}));
  record(sample("has-migrated"));
  localStorage.removeItem("usapon-room-watch-profile-v1");
  record(sample("has-verified"));
  dispatchEvent(new CustomEvent("usaponroommessage",{detail:{event:"status",data:{registered:true,profile:null}}}));
  record(sample("still-verified"));
  return ["old-no-profile","has-migrated","has-verified","still-verified"].map(id=>state.records.find(r=>r.id===id).profile);
});
assert.deepEqual(profiles,[undefined,"aa11bb22-cc33-4dd4-8ee8-f11122334455","11111111-1111-4111-8111-111111111111","11111111-1111-4111-8111-111111111111"]);

await page.evaluate(()=>dispatchEvent(new CustomEvent('usaponroommessage',{detail:{event:'route',data:{route:'routine'}}})));
assert.equal(await page.evaluate(()=>page),'routine');
const spec={id:'morning',name:'朝のしたく',days:[0,4],time:'07:30',scheduled:true};
await page.evaluate(r=>{state.routines=[{...state.routines[0],...r}];save();},spec);
await page.waitForFunction(()=>asks.filter(q=>q.method==='updateRoutineNotifications').at(-1).params.items.length===1);
assert.deepEqual(await page.evaluate(()=>asks.filter(q=>q.method==='updateRoutineNotifications').at(-1).params.items),[spec]);
await page.evaluate(()=>notifyScheduledRoutine(state.routines[0],"today"));
await page.waitForFunction(()=>asks.filter(q=>q.method==='notify').length===1);
await page.evaluate(()=>{window.acceptSchedule=true;dispatchEvent(new CustomEvent('usaponroommessage',{detail:{event:'noticePermission',data:{granted:true}}}));});
await page.waitForFunction(()=>usaponRoom.nativeSchedules(state.routines[0]));
await page.evaluate(()=>notifyScheduledRoutine(state.routines[0],"today"));
assert.equal(await page.evaluate(()=>asks.filter(q=>q.method==='notify').length),1);
await page.evaluate(()=>{state.routines[0].time="08:00";save();});
await page.waitForFunction(()=>asks.filter(q=>q.method==='updateRoutineNotifications').at(-1).params.items[0]?.time==="08:00");

const migration=await page.evaluate(async()=>{
  await routineVideos.putFiles([{id:'video-1',file:new File(['abcd'],'v.mp4',{type:'video/mp4'})}]);
  const track = (action) => new Promise((resolve,reject)=>{
    const o=indexedDB.open('mikke-timer-audio',1);
    o.onupgradeneeded=()=>o.result.createObjectStore('tracks',{keyPath:'id'});
    o.onerror=()=>reject(o.error);
    o.onsuccess=()=>{const db=o.result,tx=db.transaction('tracks','readwrite');
      const request=action(tx.objectStore('tracks')); tx.oncomplete=()=>{db.close();resolve(request.result);};tx.onabort=()=>reject(tx.error);};
  });
  await track(s=>s.put({id:'bgm-1',name:'test.mp3',kind:'audio',blob:new Blob(['sound'],{type:'audio/mpeg'})}));
  localStorage.setItem("outside-key","DO NOT MIGRATE");
  localStorage.removeItem("usapon-room-watch-profile-v1");
  const st=JSON.parse(localStorage.getItem("mikke.prototype.v1"));
  st.watch={profile:"aa11bb22-cc33-4dd4-8ee8-f11122334455",device:"private-device",receipts:{}};
  localStorage.setItem("mikke.prototype.v1",JSON.stringify(st));
  const file=await roomMigration.exportFile(),raw=await file.text();
  await routineVideos.remove("video-1"); await track(s=>s.delete("bgm-1"));localStorage.removeItem("mikke.prototype.v1");
  await roomMigration.restore(raw);
  const o=JSON.parse(raw);
  let rejected=false;try{await roomMigration.restore(JSON.stringify({...o,local:{'outside-key':'{}'}}));}catch{rejected=true;}
  let rejectedProfile=false;try{await roomMigration.restore(JSON.stringify({...o,profile:"bad-id"}));}catch{rejectedProfile=true;}
  return {rejectedProfile,profile:roomMigration.profile(),device:raw.includes("private-device"),secret:raw.includes("DO NOT MIGRATE"), restored:await (await routineVideos.get("video-1")).text(),bgm:await (await track(s=>s.get('bgm-1'))).blob.text(),presets:JSON.parse(localStorage.getItem("mikke.prototype.v1")).presets.length,rejected};
});
assert.deepEqual(migration,{rejectedProfile:true,profile:'aa11bb22-cc33-4dd4-8ee8-f11122334455',device:false,secret:false,restored:'abcd',bgm:'sound',presets:3,rejected:true});
console.log('PASS mock bridge, native overlay Back, actual timer save, pending/applied and error takes priority, exact app profile for new records only, native schedule permission/ACK/no duplicate, Chrome share MIME+name, IndexedDB video/BGM migration, allowlist and rejection');
}finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
