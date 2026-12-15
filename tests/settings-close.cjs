const {chromium,webkit}=require(process.env.PLAYWRIGHT_MODULE);
const a=require('node:assert/strict'), fs=require('node:fs'), p=require('node:path');
async function test(browser,native){
 const page=await browser.newPage({viewport:{width:320,height:590}});
 page.setDefaultTimeout(4500);
 await page.route('**/*',r=>{const u=new URL(r.request().url());if(u.hostname!=='test.invalid')return r.abort();const f=p.join(process.cwd(),u.pathname==='/'?'index.html':u.pathname);return fs.existsSync(f)?r.fulfill({path:f}):r.abort();});
 if(native) await page.addInitScript(()=>{window.UsaponRoom={postMessage(raw){const m=JSON.parse(raw);queueMicrotask(()=>dispatchEvent(new CustomEvent('usaponroommessage',{detail:{id:m.id,ok:true,result:{registered:true,scheduled:true}}})));}};});
 await page.goto('https://test.invalid/');
 await page.evaluate(()=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());state.settings.introduced=true;loginBonusOffered=true;navigate('home');render();document.querySelectorAll('dialog[open]').forEach(d=>d.close());});
 await page.locator('header [data-action="open-settings"], #header [data-action="open-settings"]').first().click();
 const d=page.locator('#editor'); const close=d.getByRole('button',{name:'おへやの設定を閉じる'});
 a.equal(await close.count(),native?1:0);
 const field=d.locator('input[name="room-name"]');
 const prior=await field.inputValue();
 await field.fill('保存せず閉じる試験');
 if(native) {
  await page.locator('input[name="room-name"]').blur();
  const b=await close.boundingBox();a(b&&b.width>=44&&b.height>=44&&b.x+b.width<320);
  await d.evaluate(el=>el.scrollTop=el.scrollHeight);
  const sticky=await close.boundingBox();a(sticky&&sticky.y>=0&&sticky.y+sticky.height<300);
  await page.screenshot({path:process.env.PREVIEW_DIR ? p.join(process.env.PREVIEW_DIR,'設定・閉じるボタン.png') : 'native-320.png'});
  await close.click();
 } else await d.getByRole('button',{name:'戻る'}).click();
 await d.waitFor({state:'hidden'});
 await page.locator('#header [data-action="open-settings"]').first().click();
 a.equal(await field.inputValue(),prior);
 await page.close();
}
(async()=>{const c=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true});let w;try{await test(c,true);await test(c,false);w=await webkit.launch({headless:true,executablePath:process.env.WEBKIT_BIN});await test(w,false);console.log('PASS app close at 320px and after scroll, unsaved data unchanged, Chrome/WebKit original Back unchanged');}finally{await c.close();await w?.close();}})().catch(e=>{console.error(e);process.exitCode=1});
