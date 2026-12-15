const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_BIN,headless:true});
 try{
  const p=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
  p.setDefaultTimeout(5000);
  const report=p.locator('#greeting'), errors=[];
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
   const data={tasks:[{id:'r1',title:'台帳の引用表示の方針メモ',status:'振り分け済み',assignee:'banto'}],chat:[]};
   window.reportData=data;
   window.requests=[];
   window.supabase={createClient:()=>({auth:{onAuthStateChange(){},getSession:async()=>({data:{session:{user:{id:'fixture'}}}})},rpc:async name=>{requests.push(name);return {data};}})};
  });
  await p.goto('https://test.invalid/');
  await report.getByText('台帳の引用表示の方針メモ',{exact:false}).waitFor();
  await p.evaluate(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()));
  await report.getByRole('button',{name:'読んだので閉じる'}).tap();
  await report.waitFor({state:'hidden'});
  assert(await p.locator('#k-sheet-handle').isVisible());
  assert((await p.evaluate(()=>requests)).every(x=>x==='kinako_board'));
  await p.reload();
  await p.waitForFunction(()=>requests.includes('kinako_board'));
  await report.waitFor({state:'hidden'});
  const status=(value)=>p.evaluate(value=>{reportData.tasks[0].status=value;document.dispatchEvent(new Event('visibilitychange'));},value);
  await status('確認待ち');
  await report.locator('.k-ok').waitFor();
  await p.evaluate(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()));
  await report.getByText('つづきを見る').tap();
  await p.waitForFunction(()=>document.querySelector('#k-chat-title')?.textContent==='台帳の引用表示の方針メモ');
  assert(await p.locator('#k-chat .k-chat-action, #k-chat [data-action], #k-chat button').count()>0);
  assert((await p.evaluate(()=>requests)).every(x=>x==='kinako_board'));
  await p.evaluate(()=>{document.querySelector('[data-k=close-talk]')?.click();navigate('home');});
  await report.waitFor({state:'hidden'});
  await status('返事待ち');
  await report.getByText('聞きたいことがあるよ',{exact:false}).waitFor();
  await p.clock.install();
  await status('実行中');
  await report.getByText('をやってるよ',{exact:false}).waitFor();
  await p.clock.fastForward(11100);
  await report.waitFor({state:'hidden'});
  assert.deepEqual(errors,[]);
  console.log('PASS dismiss, reload, new approval visible, report opens exact chat without approving, new help visible');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
