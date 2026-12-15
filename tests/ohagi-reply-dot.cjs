const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_BIN,headless:true});
 try{
  const p=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
  p.setDefaultTimeout(5000);
  const report=p.locator('#greeting'), dot=p.locator('.k-reply-dot'), errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.route('**/*',r=>{
   const u=new URL(r.request().url());
   if(u.hostname!=='test.invalid')return r.abort();
   const f=path.join(process.cwd(),u.pathname==='/'?'index.html':u.pathname);
   if(!fs.existsSync(f))return r.abort();
   if(u.pathname==='/app.js'){
    const source=fs.readFileSync(f,'utf8');
    assert(source.includes('let state = load();'));
    return r.fulfill({contentType:'application/javascript',body:source.replace('let state = load();','let state = load(); Object.assign(state.settings,{introduced:true,kinakoUnlocked:true,kinakoMode:true,mascot:"おはぎ"});')});
   }
   return r.fulfill({path:f});
  });
  await p.addInitScript(()=>{
   const data={tasks:[{id:'r1',title:'台帳の引用表示の方針メモ',status:'振り分け済み',assignee:'banto',memo_only:true,ok:'不要'},{id:'r2',title:'普通の進行中の仕事',status:'実行中',assignee:'codex'}],chat:[]};
   window.reportData=data;
   window.requests=[];
   window.supabase={createClient:()=>({auth:{onAuthStateChange(){},getSession:async()=>({data:{session:{user:{id:'fixture'}}}})},rpc:async name=>{requests.push(name);return {data};}})};
  });
  await p.goto('https://test.invalid/');
  await p.waitForFunction(()=>requests.includes('kinako_board'));
  await p.evaluate(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()));
  await report.waitFor({state:'hidden'});
  assert.equal(await dot.count(),0);
  assert.equal(await p.locator('#k-sheet-title').innerText(),'仕事（1）');
  await p.locator('#k-sheet-handle').tap();
  await p.locator('.k-saved-notices summary').tap();
  assert(await p.locator('.k-saved-notices').getByText('台帳の引用表示の方針メモ').isVisible());
  assert(await p.locator('#k-panel').getByText('普通の進行中の仕事').isVisible());
  await p.locator('#k-sheet-handle').tap();
  const status=(value)=>p.evaluate(value=>{reportData.tasks[0].status=value;document.dispatchEvent(new Event('visibilitychange'));},value);
  await status('確認待ち');
  await dot.waitFor();
  assert.equal(await dot.getAttribute('data-urgent'),null);
  await dot.tap();
  await p.waitForFunction(()=>document.querySelector('#k-chat-title')?.textContent==='台帳の引用表示の方針メモ');
  assert(await p.locator('#k-chat').getByRole('button',{name:'完了にする'}).isVisible());
  assert((await p.evaluate(()=>requests)).every(x=>x==='kinako_board'));
  await p.evaluate(()=>{document.querySelector('[data-k=close-talk]')?.click();});
  await status('助けて');
  await p.waitForFunction(()=>document.querySelector('.k-reply-dot')?.hasAttribute('data-urgent'));
  await status('完了');
  await dot.waitFor({state:'detached'});
  assert.deepEqual(errors,[]);
  console.log('PASS quiet room, no dot for memo/work, memo saved, work retained, yellow routes to exact confirmation, red help, completed dot gone');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
