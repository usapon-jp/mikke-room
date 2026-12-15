const t=require('node:assert/strict');
require('../kinako/ohagi-route.js'); const r=globalThis.ohagiRoute;
for(const [text,target,message] of [
 ['天気を調べるのをもっちゃんに頼んで','dot','天気を調べるの'],
 ['これもっちゃんに','dot',''],
 ['もっちゃんに頼んで：明日の天気を調べて','dot','明日の天気を調べて'],
 ['この件をきなこに聞いてきて','kinako',''],
 ['次の予定をきなこに聞いてきて','kinako','次の予定']
])t.deepEqual(r.handoff(text),{target,message},text);
for(const v of ['もっちゃんって頼れるね','「これもっちゃんに頼んで」','これもっちゃんに頼んでって言った','もっちゃんに頼んで？','これはもっちゃんに送らない'])t.equal(r.handoff(v),null,v);
t.equal(r.decide({text:'これもっちゃんに',mode:'gemini',isPrivate:true}),'private');
t.equal(r.decide({text:'もっちゃんに頼んで：画面を直して',mode:'gemini',isPrivate:false}),'handoff');
console.log('PASS explicit referent, two destinations, quote/negative/questions ignored, private remains closed');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const fs=require('node:fs'),path=require('node:path');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME_BIN,headless:true});
 try {
 const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true});p.setDefaultTimeout(5000);
 await p.route('**/*',r=>{const u=new URL(r.request().url());if(u.hostname!=='test.invalid')return r.abort();
 const f=path.join(process.cwd(),u.pathname==='/'?'index.html':u.pathname);
 if(!fs.existsSync(f))return r.abort();
 if(u.pathname==='/app.js')return r.fulfill({contentType:'application/javascript',body:fs.readFileSync(f,'utf8').replace('let state = load();','let state = load(); Object.assign(state.settings,{introduced:true,kinakoUnlocked:true,kinakoMode:true,mascot:"おはぎ"});')});
 return r.fulfill({path:f});});
 await p.addInitScript(()=>{
  const fixture={tasks:[],chat:[{id:'prior',from:'fumio',text:'ミッケのおへやの吹き出しが大きすぎる',at:new Date().toISOString()}]};
  window.sentMock=[];window.cloudMock=[];window.boardReady=false;
  window.supabase={createClient:()=>({auth:{onAuthStateChange(){},getSession:async()=>({data:{session:{user:{id:'fixture'}}}})},rpc:async(name,args)=>{if(name==='kinako_board'){window.boardReady=true;return {data:fixture};}window.sentMock.push({name,args});return {};},functions:{invoke:async(name,args)=>{cloudMock.push({name,args});return {data:{reply:'mock'}};}}})};
 });
 await p.goto('https://test.invalid/');await p.waitForFunction(()=>boardReady);
 await p.evaluate(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()));
 await p.locator('.agent-chat-tab').tap();
 const input=p.locator('#k-chat-text'), button=p.locator('#k-chat-form [type=submit]');
 const enter=async text=>{await input.fill(text);await button.tap();};
 await enter('これ、もっちゃんに');
 await p.waitForFunction(()=>window.sentMock.length===1);
 const first=await p.evaluate(()=>sentMock[0]);
 t.equal(first.name,'kinako_chat');
 t.equal(first.args.p_body,'【もっちゃんへの依頼】\nミッケのおへやの吹き出しが大きすぎる');
 t.deepEqual(first.args.p_files,[]);
 await enter('次の予定をきなこに聞いてきて');
 await p.getByText('きなこにはまだ直通で送れないよ。',{exact:false}).waitFor();
 await enter('ここから内緒の話');
 await enter('画面を直すのをもっちゃんに頼んで');
 t.equal(await p.evaluate(()=>sentMock.length),1);
 t.equal(await p.evaluate(()=>cloudMock.length),0);
 console.log('PASS mobile entry, recent stated context only, same authenticated RPC, no files/no Gemini, Kinako not falsely sent, locked input inert');
 } finally {await b.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
