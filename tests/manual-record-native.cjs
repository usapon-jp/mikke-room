const {chromium,webkit}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const fs=require('node:fs'),p=require('node:path'),a=require('node:assert/strict');
async function open(engine,native,ua) {
 const page=await engine.newPage({viewport:{width:390,height:844},userAgent:ua});
 page.setDefaultTimeout(6000);
 await page.route('**/*',r=>{const u=new URL(r.request().url());if(u.hostname!=='test.invalid')return r.abort();
 const f=p.join(process.cwd(),u.pathname==='/'?'index.html':u.pathname);
 return fs.existsSync(f)?r.fulfill({path:f}):r.abort();});
 if(native)await page.addInitScript(()=>{window.bridgeWrites=[];window.UsaponRoom={postMessage(raw){const m=JSON.parse(raw);bridgeWrites.push(m.method);
  queueMicrotask(()=>dispatchEvent(new CustomEvent('usaponroommessage',{detail:{id:m.id,ok:true,result:{registered:true,scheduled:true}}})));}};});
 await page.goto('https://test.invalid/');
 await page.evaluate(()=>{
  document.querySelectorAll('dialog[open]').forEach(d=>d.close());
  state.settings.introduced=true;
  const rec={id:'existing-test',type:'focus',at:Date.now()-100000,name:'最初の記録',duration:60000,points:2};
  state.records=[rec]; state.shownReward=rec.id; save();
  navigate('records');render();document.querySelectorAll('dialog[open]').forEach(d=>d.close());
 });
 return page;
}
(async()=>{
 const c=await chromium.launch({executablePath:process.env.CHROME_BIN,headless:true});let w;
 try {
 const page=await open(c,true,'Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/130.0.0.0 Mobile Safari/537.36');
 const add=page.getByRole('button',{name:'＋ 手動で記録を追加'});
 await add.click(); const form=page.locator('form[data-form=manual-record]');
 await form.getByLabel('時間（分）').fill('19'); await form.getByLabel('名前（任意）').fill('復元した分');
 await form.getByLabel('日付').fill('2025-11-24');
 await form.getByRole('button',{name:'記録する'}).click();
 await page.getByText('復元した分').waitFor();
 let recs=await page.evaluate(()=>state.records);
 a.equal(recs.length,2);a.equal(recs[0].id,'existing-test');a.equal(recs[1].duration,1140000);a.equal(recs[1].points,0);
 a.equal(await page.evaluate(()=>dateKey(state.records[1].at)),'2025-11-24');
 a.equal(await page.evaluate(()=>lastFocus().id),'existing-test');
 a(await page.evaluate(()=>!bridgeWrites.includes('saveRoutine')));
 await page.reload(); await page.evaluate(()=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());navigate('records');render();document.querySelectorAll('dialog[open]').forEach(d=>d.close());});
 await page.getByText('復元した分').waitFor();
 page.once('dialog',d=>d.accept());
 await page.getByRole('button',{name:'復元した分の手入力を削除'}).click();
 a.equal(await page.getByText('復元した分').count(),0);
 a.deepEqual(await page.evaluate(()=>state.records.map(r=>[r.id,r.points])),[['existing-test',2]]);
 await add.click();await form.getByLabel('時間（分）').fill('12');
 await page.evaluate(()=>{Storage.prototype.setItem=function(){throw new DOMException('test','QuotaExceededError')}});
 await form.getByRole('button',{name:'記録する'}).click();
 await form.getByText('まだ保存できていません。',{exact:false}).waitFor();
 a.equal(await form.getByLabel('時間（分）').inputValue(),'12');a.equal(await page.evaluate(()=>state.records.length),1);
 await page.close();
 const android=await open(c,false,'Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/130.0.0.0 Mobile Safari/537.36');
 a.equal(await android.locator('[data-action=manual-record-open]').count(),0);
 a.deepEqual(await android.evaluate(()=>state.records.map(r=>r.id)),['existing-test']);
 await android.close();
 w=await webkit.launch({executablePath:process.env.WEBKIT_BIN,headless:true});
 const safari=await open(w,false,'Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 Version/17.4 Mobile/15E148 Safari/604.1');
 a.equal(await safari.locator('[data-action=manual-record-open]').count(),0);
 a.equal(await safari.getByText('最初の記録').count(),1);
 console.log('PASS native add past 19 min, reload, manual-only removal, no points/reward/watch transmission, quota rollback and form retention, Android Chrome and iPhone WebKit unchanged');
 } finally {await c.close();await w?.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
