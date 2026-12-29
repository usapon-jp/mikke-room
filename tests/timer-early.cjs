// Run with node tests/timer-early.cjs (playwright-core and Chrome). All requests stay local.
const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),path=require('path'),fs=require('fs');
(async()=>{const b=await chromium.launch({channel:'chrome'}),dir=path.resolve(__dirname,'..');try{
const p=await b.newPage({viewport:{width:390,height:844},timezoneId:'Asia/Tokyo'}),errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(4500);
await p.route('**/*',r=>{const u=new URL(r.request().url()),f=path.resolve(dir,'.'+decodeURI(u.pathname));return u.host==='test.invalid'&&f.startsWith(dir+'/')&&fs.existsSync(f)?r.fulfill({path:f}):r.abort()});
await p.goto('https://test.invalid/index.html');
await p.evaluate(()=>{state.settings.introduced=true;state.records=[{id:'login-bonus:'+dateKey(Date.now()),type:'login-bonus',points:1,at:Date.now()}];save();localStorage.setItem('usapon-room-notice-seen-v1','x')});await p.reload();
const act=t=>p.click(`[data-action="${t}"]`),val=(f,a)=>p.evaluate(f,a),labels=()=>p.locator('.session-footer .actions button').allInnerTexts().then(a=>a.map(s=>s.trim()).filter(Boolean));
const begin=(work,rest,kind,done)=>val(([work,rest,kind,done])=>{state.records=state.records.filter(r=>r.type==='login-bonus');state.settings.focusKind=kind;startPreset({id:'t',name:'テスト',work,rest},Date.now());state.presetRun.end-=done*minute;page='timer';commitAndRender()},[work,rest,kind,done]);
const last=()=>val(()=>state.records.filter(r=>r.type==='focus').at(-1));
const near=(a,m)=>assert.ok(Math.abs(a-m*60000)<3000,`${a} ${m}`);
// 40分のうち25分で完了：25分・設定40分・勉強は (1+1)×2
await begin(40,0,'study',25);assert.deepEqual(await labels(),['一時停止','やめる']);
await act('toggle-timer');assert.deepEqual(await labels(),['続ける','やめる','完了']);
if(process.env.ROOM_TEST_OUT)await p.screenshot({path:path.join(process.env.ROOM_TEST_OUT,'early-390.png')});
await p.setViewportSize({width:320,height:640});
const tops=await p.locator('.session-footer .actions button').evaluateAll(a=>a.filter(x=>x.innerText.trim()).map(x=>Math.round(x.getBoundingClientRect().top)));assert.equal(new Set(tops).size,1);
assert.ok(await val(()=>document.documentElement.scrollWidth<=320));
if(process.env.ROOM_TEST_OUT)await p.screenshot({path:path.join(process.env.ROOM_TEST_OUT,'early-320.png')});await p.setViewportSize({width:390,height:844});
await p.reload();await p.click('#nav [data-page="timer"]');assert.deepEqual(await labels(),['続ける','やめる','完了']);
await act('toggle-timer');await act('toggle-timer');await act('finish-early');
let r=await last();near(r.duration,25);assert.equal(r.planned,40*60000);assert.equal(r.points,4);assert.equal(r.timeKind,'study');assert.equal(await val(()=>state.presetRun),null);
assert.match(await p.locator('#reward .reward-points').innerText(),/4 pt/);await p.click('#reward [data-page="records"]');
assert.equal((await p.locator('main').innerText()).includes('超過'),false);
// 5分未満は記録だけ
await begin(40,0,'play',3);await act('toggle-timer');await act('finish-early');r=await last();near(r.duration,3);assert.equal(r.points,0);
assert.equal(await p.locator('#reward .reward-points').count(),0);assert.ok(!(await p.locator('#reward').innerText()).includes('undefined'));await p.click('#reward [data-page="home"]');
// くり返しタイマー：休憩へ進まず終わる。休憩中は「完了」なし
await begin(25,5,'play',10);await act('toggle-timer');await act('finish-early');assert.equal((await last()).points,1);assert.equal(await val(()=>state.presetRun),null);await p.click('#reward [data-page="home"]');
await val(()=>{state.presetRun={id:'z',preset:{id:'t',name:'テスト',work:25,rest:5},phase:'rest',span:5*minute,end:Date.now()+3*minute,paused:null,timeKind:'play'};page='timer';commitAndRender()});
await act('toggle-timer');assert.deepEqual(await labels(),['続ける','やめる']);await act('cancel-timer');
// やめるは記録なし。時間を過ぎたあとは今まで通り
await begin(40,0,'play',25);await act('toggle-timer');await act('cancel-timer');assert.equal(await last(),undefined);
await begin(20,0,'play',26);await val(()=>{reconcile(Date.now());commitAndRender()});await act('toggle-timer');assert.deepEqual(await labels(),['続ける','終えて記録']);await act('finish-focus');r=await last();near(r.duration,26);assert.equal(r.points,3);
assert.deepEqual(errors,[]);console.log('PASS timer-early');
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1})
