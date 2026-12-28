// Run with node tests/decor-avatar.cjs (playwright-core and Chrome). All requests stay local.
const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),path=require('path'),fs=require('fs');
(async()=>{const b=await chromium.launch({channel:'chrome',args:['--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist']});try{
for(const dir of process.argv.length > 2 ? process.argv.slice(2) : [path.resolve(__dirname,"..")]){
const p=await b.newPage({viewport:{width:360,reducedMotion:'reduce',height:844},timezoneId:'Asia/Tokyo',hasTouch:true});const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(4500);
await p.route('**/*',r=>{const u=new URL(r.request().url()),f=path.resolve(dir,'.'+decodeURI(u.pathname));return u.host==='test.invalid'&&f.startsWith(path.resolve(dir)+'/')&&fs.existsSync(f)?r.fulfill({path:f}):r.abort()});await p.goto('https://test.invalid/index.html');
await p.evaluate(()=>{state.settings.introduced=true;state.records=[{id:'login-bonus:'+dateKey(Date.now()),type:'login-bonus',points:1,at:Date.now()},{id:'old',type:'focus',name:'前の記録',duration:30*minute,points:5,at:Date.now()}];state.shownReward='old';save();localStorage.setItem("usapon-room-notice-seen-v1","x")});await p.reload();
const click=s=>p.click(s),val=f=>p.evaluate(f);
await click('#header [data-action=open-settings]');
const picture=await val(()=>{const c=document.createElement('canvas');c.width=300;c.height=100;const g=c.getContext('2d');g.fillStyle='red';g.fillRect(0,0,100,100);g.fillStyle='blue';g.fillRect(100,0,200,100);return c.toDataURL().split(',')[1]});
const pick=()=>p.setInputFiles('[data-avatar-file]',{name:'test.png',mimeType:'image/png',buffer:Buffer.from(picture,'base64')});
await pick();
const canvas=p.locator('.avatar-crop canvas');await canvas.waitFor();
const r=await canvas.boundingBox();
await p.mouse.move(r.x+10,r.y+r.height/2);await p.mouse.down();await p.mouse.move(r.x+r.width-10,r.y+r.height/2,{steps:8});await p.mouse.up();
await p.fill('.avatar-crop input','200');await click('.avatar-crop .primary');
await p.waitForSelector('[data-avatar-preview] img');
const first=await val(()=>avatarChoice.value);
assert.equal(await val(async()=>{const i=document.querySelector('[data-avatar-preview] img');await i.decode();const g=document.createElement('canvas').getContext('2d');g.drawImage(i,0,0);return g.getImageData(32,32,1,1).data[0]}),255);
await pick();await click('.avatar-crop .secondary');await p.waitForFunction(()=>!avatarChoice.busy);
assert.equal(await val(()=>avatarChoice.value),first);
await click('#editor [type=submit]');await p.reload();assert.equal(await val(()=>state.settings.avatar),first);
await val(()=>playMode.goDecor());await click('[data-play-tab=size]');
const size=async(mode,n)=>{const s='[data-decor-size='+mode+']';const box=await p.locator(s).boundingBox();
assert.ok(box.width>80);
await p.touchscreen.tap(box.x+box.width*.8,box.y+box.height/2);
assert.notEqual(await p.inputValue(s),'100');
await p.fill(s,String(n));assert.equal(await p.textContent('.decor-size output'),n+'%')};
await size('flat',120);await click('[data-action=finish-decor]');await p.reload();
assert.equal(await val(()=>activeRoom().flatSize),1.2);
await click('.hk-switch [data-hk=hako]');await p.waitForFunction(()=>hakoniwaMode.phase()==='in',null,{timeout:15000});
await val(()=>playMode.goDecor());await click('[data-hk-tab=koron]');
await p.waitForTimeout(600);
const width=()=>val(()=>hakoniwaMode.engine().koronWidth),before=await width();
await size('hako',130);await p.waitForTimeout(350);assert.ok(Math.abs(await width()/before-1.3)<.03);
await click('[data-size-reset]');assert.equal(await val(()=>activeRoom().hakoSize),1);
assert.equal(await val(()=>activeRoom().flatSize),1.2);
assert.deepEqual(errors,[]);console.log('PASS',dir);await p.close();
}}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
