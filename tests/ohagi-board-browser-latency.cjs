const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME_BIN,headless:true});
 try {
 const p=await b.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});p.setDefaultTimeout(6000);
 await p.route('**/*',r=>{
  const u=new URL(r.request().url());if(u.hostname!=='test.invalid')return r.abort();
  const f=path.join(process.cwd(),u.pathname==='/'?'index.html':u.pathname);
  if(!fs.existsSync(f))return r.abort();
  if(u.pathname==='/app.js')return r.fulfill({contentType:'application/javascript',body:fs.readFileSync(f,'utf8').replace('let state = load();','let state = load(); Object.assign(state.settings,{introduced:true,kinakoUnlocked:true,kinakoMode:true,mascot:"おはぎ"});')});
  return r.fulfill({path:f});
 });
 await p.addInitScript(()=>{
  window.fixture={tasks:[],chat:[]};window.boardTimes=[];
  window.supabase={createClient:()=>({auth:{onAuthStateChange(){},getSession:async()=>({data:{session:{user:{id:'fixture'}}}})},rpc:async(name)=>{if(name!=='kinako_board')throw Error('unexpected network');const data=structuredClone(fixture);boardTimes.push(performance.now());return {data};}})};
 });
 await p.goto('https://test.invalid/');
 await p.waitForFunction(()=>boardTimes.length>=1);
 await p.evaluate(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()));
 await p.locator('.agent-chat-tab').tap();
 await p.waitForFunction(()=>boardTimes.length>=2);
 await p.evaluate(()=>{
  const at=new Date().toISOString();window.releaseAt=performance.now();
  fixture.chat.push({id:'watch-test-fixture',from:'user',text:'試験用の時計発話',at});
 });
 await p.locator('#k-chat-log').getByText('試験用の時計発話').waitFor();
 const ms=await p.evaluate(()=>Math.round(performance.now()-releaseAt));
 assert(ms<3600,'fixture announcement should be visible after brief RPC polling');
 console.log('PASS gated watch text rendered in mobile chat, mocked board-to-DOM '+ms+' ms (not hardware or network)');
 }finally{await b.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
