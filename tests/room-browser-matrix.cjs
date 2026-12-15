const {chromium,webkit}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const chrome='Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Mobile Safari/537.36',
  ipad='Mozilla/5.0 (iPad; CPU OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Mobile/15E148 Safari/604.1',
  iphone='Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Mobile/15E148 Safari/604.1';
async function verify(browser,name,ua,platform,brands,expected,viewport={width:390,height:844}) {
 const page=await browser.newPage({userAgent:ua,viewport}), errors=[];
 try {
  page.on('pageerror', e=>errors.push(e.message));
  const types={js:'text/javascript',html:'text/html',css:'text/css',json:'application/json'};
  await page.route('**/*',r=>{let u=new URL(r.request().url());if(u.hostname!=='test.invalid')return r.abort();let f=path.join(process.cwd(),u.pathname==='/'?'index.html':u.pathname);if(!fs.existsSync(f))return r.abort();return r.fulfill({path:f,contentType:types[f.split('.').at(-1)]||'application/octet-stream'});});
  if(platform==="legacy")await page.addInitScript(()=>Object.defineProperty(navigator,"userAgentData",{value:undefined}));else if(platform)await page.addInitScript(({platform,brands})=>Object.defineProperty(navigator,'userAgentData',{value:{platform,brands:brands.map(brand=>({brand,version:'130'}))}}),{platform,brands});
  await page.goto('https://test.invalid/');
  const before=await page.evaluate(()=>{
    document.querySelectorAll("dialog[open]").forEach(d=>d.close());
    state.settings.introduced=true;
    save();
    return JSON.stringify({...localStorage});
  });
  await page.evaluate(()=>nameSettings());
  assert.equal(await page.locator('[data-room-migrate]').isVisible(),expected,name);
  if(process.env.PREVIEW_DIR && ['Android Google Chrome','WebKit iPhone Safari viewport','WebKit iPad Safari viewport'].includes(name)) await page.screenshot({path:path.join(process.env.PREVIEW_DIR,name.replaceAll(' ','-')+'.png')});
  await page.evaluate(()=>{document.querySelector("#editor").close();navigate("timer");render();});
  assert(await page.locator('[data-action="pick-timer"]').count()>0);
  await page.evaluate(()=>{navigate("routine");render();});
  assert(await page.locator("#main").innerText());
  await page.evaluate(()=>{navigate("home");render();});
  assert.equal(await page.evaluate(()=>JSON.stringify({...localStorage})),before);
  assert.deepEqual(errors,[],name);
  assert.equal(await page.evaluate(()=>{record({id:'browser-only-sample',type:'focus',name:'試験',at:Date.now()});return Object.hasOwn(state.records.at(-1),'profile');}),false);
  console.log("PASS",name);
 } finally {await page.close();}
}
(async()=>{
 const c=await chromium.launch({executablePath:process.env.CHROME_BIN,headless:true,args:['--no-sandbox','--disable-background-networking']});
 try{
  await verify(c,"Android Google Chrome",chrome,'Android',['Google Chrome'],true);
  await verify(c,"Android Chrome legacy fallback without UA hints",chrome,'legacy',[],true);
  await verify(c,"Desktop Google Chrome",chrome.replace('Linux; Android 14; Pixel 8','Macintosh; Intel Mac OS X 10_15_7').replace(' Mobile',''),'macOS',['Google Chrome'],false);
  await verify(c,"Android Edge",chrome+' EdgA/130.0','Android',['Microsoft Edge'],false);
  await verify(c,"Android Samsung",chrome+' SamsungBrowser/24.0','Android',['Samsung Internet'],false);
  await verify(c,"Android Firefox",chrome.replace('Chrome/130.0.0.0','Firefox/130.0'),'Android',['Firefox'],false);
  await verify(c,"Android Opera",chrome+' OPR/85.0','Android',['Opera'],false);
  await verify(c,"Android WebView",chrome.replace('Pixel 8','Pixel 8; wv').replace('Chrome/','Version/4.0 Chrome/'),'Android',['Android WebView'],false);
  await verify(c,"iOS Chrome",iphone.replace('Version/17.4','CriOS/130.0'),'iOS',['Google Chrome'],false);
  await verify(c,"iPad Safari UA on Chromium",ipad,'iOS',['Safari'],false,{width:820,height:1180});
 } finally {await c.close();}
 if(process.env.WEBKIT_BIN || process.env.TEST_WEBKIT==="1"){
  const w=await webkit.launch({executablePath:process.env.WEBKIT_BIN,headless:true});
  try{
   await verify(w,"WebKit iPhone Safari viewport",iphone,'',[],false);
   await verify(w,"WebKit iPad Safari viewport",ipad,'',[],false,{width:820,height:1180});
  } finally {await w.close();}
 }
})().catch(e=>{console.error(e);process.exitCode=1;});
