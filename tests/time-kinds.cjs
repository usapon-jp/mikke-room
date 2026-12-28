// Run with node tests/time-kinds.cjs (playwright-core and Chrome). All requests stay local.
const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),path=require('path'),fs=require('fs');
(async()=>{const b=await chromium.launch({channel:'chrome'});try{
for(const dir of process.argv.length > 2 ? process.argv.slice(2) : [path.resolve(__dirname,"..")]){
const p=await b.newPage({viewport:{width:390,height:844},timezoneId:'Asia/Tokyo',hasTouch:true});const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(4500);
await p.route('**/*',r=>{const u=new URL(r.request().url()),f=path.resolve(dir,'.'+decodeURI(u.pathname));return u.host==='test.invalid'&&f.startsWith(path.resolve(dir)+'/')&&fs.existsSync(f)?r.fulfill({path:f}):r.abort()});await p.goto('https://test.invalid/index.html');
await p.evaluate(()=>{state.settings.introduced=true;state.records=[{id:'login-bonus:'+dateKey(Date.now()),type:'login-bonus',points:1,at:Date.now()},{id:'old',type:'focus',name:'前の記録',duration:30*minute,points:5,at:Date.now()}];state.shownReward='old';save();localStorage.setItem("usapon-room-notice-seen-v1","x")});await p.reload();
const nav=t=>p.click('#nav [data-page="'+t+'"]'),act=t=>p.click('[data-action="'+t+'"]'),snap=t=>process.env.ROOM_TEST_OUT && p.screenshot({path:path.join(process.env.ROOM_TEST_OUT,'activity-'+t+'.png')});
await nav('timer');await snap('timer');

const choose=k=>p.click('.time-picker [data-id="'+k+'"]'),val=f=>p.evaluate(f);
await choose('study');
assert.match(await p.locator('[data-action="pick-timer"][data-id="five"]').innerText(), /2 pt/);
assert.deepEqual(await val(()=>[5,20,40,60].map(m=>focusPoints(m*minute,"study"))),[2,4,6,8]);
assert.deepEqual(await val(()=>["play","game","other",undefined].map(k=>focusPoints(20*minute,k))),[2,2,2,2]);
await snap('pick');await act('start-timer');assert.equal(await val(()=>state.presetRun.timeKind),'study');
await p.reload();await nav('timer');assert.equal(await val(()=>state.presetRun.timeKind),'study');await act('toggle-timer');await act('toggle-timer');
await val(()=>{state.presetRun.end=Date.now()-5*minute;reconcile(Date.now());commitAndRender()});await act('finish-focus');
assert.match(await p.locator('#reward .reward-points').innerText(), /4 pt/);
assert.equal(await val(()=>state.records.at(-1).bonus),2);
await p.click('#reward [data-page="records"]');await nav('timer');
await p.click('[data-action="pick-timer"][data-id="watch"]');await choose('game');await act('start-timer');await val(()=>state.stopwatch.since=Date.now()-20*minute);await act('toggle-timer');await act('finish-watch');
await choose('play');await act('start-timer');await val(()=>state.stopwatch.since=Date.now()-12*minute);await act('finish-watch');
await val(()=>{const d=new Date();d.setDate(d.getDate()-1);state.records.push({type:'watch',at:d.getTime(),duration:7200000,timeKind:'study',id:'y',name:'昨日'});save()});
await nav('records');await snap('chart');
const amounts=()=>p.locator('.time-chart .time-bar b').allTextContents();
assert.deepEqual((await amounts()).map(s=>s.split('分')[0]),['10','12','20','0','30']);
const balance=await val(()=>pointBalance());await p.selectOption('[data-time-entry="old"]','study');assert.equal(await val(()=>pointBalance()),balance);
assert.equal((await amounts()).length,4);assert.ok((await amounts())[0].startsWith('40分'));
await p.click('[data-action="time-day"][data-id="-1"]');assert.equal((await amounts())[0],'2時間');await p.click('[data-action="time-day"][data-id="0"]');
await p.click('.calendar-cell.today');assert.equal(await p.locator('#editor .time-bar').count(),4);await act('close-editor');
await p.reload();await nav('records');assert.equal(await p.locator('[data-time-entry="old"]').inputValue(),'study');
await p.setViewportSize({width:320,height:700});await snap('narrow');assert.ok(await val(()=>document.documentElement.scrollWidth<=320));
await nav('timer');await p.click('[data-action="pick-timer"][data-id="five"]');assert.equal(await p.locator('.time-chip[aria-pressed=true]').textContent(),'勉強');
await p.click('[data-action="pick-timer"][data-id="watch"]');assert.equal(await p.locator('.time-chip[aria-pressed=true]').textContent(),'遊び');
assert.deepEqual(await val(()=>state.records.filter(r=>r.type==="watch" && r.id!=="y").map(r=>r.points)),[1,1]);
await choose("study");
assert.match(await p.locator('[data-action="pick-timer"][data-id="watch"]').innerText(), /2 pt/);
for(const [minutes,expected] of [[4,0],[5,2]]){
  await act("start-timer");
  await p.evaluate(m=>state.stopwatch.since=Date.now()-m*minute,minutes);
  await act("finish-watch");
  assert.equal(await val(()=>state.records.at(-1).points || 0),expected);
}
const split = await val(() => {
  const a = new Date(2026, 11, 31, 23, 59), b = new Date(2027, 0, 1, 0, 1);
  state.records = [
    {type:"watch",at:+a,duration:31000,timeKind:"game"},
    {type:"focus",at:+a,duration:29000,timeKind:"game"},
    {type:"watch",at:+b,duration:5*minute,timeKind:"study"},
    {type:"routine",at:+b,duration:10*minute,timeKind:"study"}
  ];
  return [...timeByDay()];
});
assert.deepEqual(split,[["2026-12-31",{game:60000}],["2027-1-1",{study:300000}]]);
assert.deepEqual(errors,[]);console.log('PASS',dir);

await p.close()
}}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1})
