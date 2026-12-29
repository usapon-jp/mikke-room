// Run with node tests/item-grip.cjs (playwright-core and Chrome). All requests stay local.
const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),path=require('path'),fs=require('fs');
(async()=>{const b=await chromium.launch({channel:'chrome',args:['--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist']});try{
for(const dir of process.argv.length > 2 ? process.argv.slice(2) : [path.resolve(__dirname,"..")]){
const p=await b.newPage({viewport:{width:360,reducedMotion:'reduce',height:844},timezoneId:'Asia/Tokyo',hasTouch:true});const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(4500);
await p.route('**/*',r=>{const u=new URL(r.request().url()),f=path.resolve(dir,'.'+decodeURI(u.pathname));return u.host==='test.invalid'&&f.startsWith(path.resolve(dir)+'/')&&fs.existsSync(f)?r.fulfill({path:f}):r.abort()});await p.goto('https://test.invalid/index.html');
await p.evaluate(()=>{state.settings.introduced=true;state.shop={owned:["trailing-plant","hako-potted"],displayed:["trailing-plant"]};activeRoom().displayed=["trailing-plant"];state.records=[{id:'login-bonus:'+dateKey(Date.now()),type:'login-bonus',points:1,at:Date.now()},{id:'old',type:'focus',name:'前の記録',duration:30*minute,points:5,at:Date.now()}];state.shownReward='old';save();localStorage.setItem("usapon-room-notice-seen-v1","x")});await p.reload();
p.on("pageerror",e=>console.log(String(e)));
const wait=ms=>p.waitForTimeout(ms), ev=f=>p.evaluate(f), click=s=>p.click(s);
async function drag(dx,dy) {
 const b=await p.locator(".item-dial").boundingBox();const x=b.x+b.width/2,y=b.y+b.height/2;
 assert.equal(await p.evaluate(([x,y])=>document.elementFromPoint(x,y)?.className,[x,y]),'item-dial');
 await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(x+dx,y+dy,{steps:7});await p.mouse.up();await wait(350);

}
await ev(()=>playMode.goDecor());await wait(400);
const rug=await p.locator(".room-rug").boundingBox();
await p.touchscreen.tap(rug.x+rug.width*.55,rug.y+12);await wait(150);
await drag(-56,-10);await click('.item-dial');await p.fill('.item-fine input[min="-45"]','20');await click('.item-fine .secondary');await wait(100);
assert.equal(await ev(()=>itemGrip.read("flat","rug").angle),0);
await click('[data-action=finish-decor]');await p.reload();
assert.ok(await ev(()=>activeRoom().itemLooks["flat/rug"].size<1));
await click('.hk-switch [data-hk=hako]');await p.waitForFunction(()=>hakoniwaMode.phase()==='in',null,{timeout:15000});
await ev(()=>playMode.goDecor());await wait(1200);
const pick=async id=>{const q=await p.evaluate(i=>{const r=document.querySelector("#room").getBoundingClientRect(),e=hakoniwaMode.engine(),v=e.screenOf(i);return [r.left+v.x,r.top+v.y]},id);await p.touchscreen.tap(...q);await wait(800);assert.equal(await ev(()=>hakoniwaMode.engine().picked),id);};
await pick("rug");await drag(-30,0);
await pick("plant");await drag(18,4);
assert.ok(await ev(()=>itemGrip.read("room","plant").size>1 && itemGrip.read("room","plant").angle!==0));
await click(".item-reset");await wait(200);
assert.deepEqual(await ev(()=>itemGrip.read("room","plant")),{size:1,angle:0});
await ev(()=>hakoniwaMode.putGood("potted"));await wait(900);
await pick("h_potted");await drag(18,6);
assert.ok(await ev(()=>itemGrip.read("room","h_potted").size>1));
await ev(()=>{hakoniwaMode.closeSheet();return hakoniwaMode.travel("genkan")});
await ev(()=>hakoniwaMode.openSheet("goods"));await wait(700);
await ev(()=>hakoniwaMode.engine().select("g_rug"));await wait(400);await drag(-17,-10);
assert.ok(await ev(()=>itemGrip.read("genkan","g_rug").size<1));
await p.reload();await p.waitForFunction(()=>hakoniwaMode.phase()==="in",null,{timeout:15000});
assert.ok(await ev(()=>itemGrip.read("genkan","g_rug").size<1 && itemGrip.read("room","rug").angle!==0));
assert.deepEqual(errors,[]);console.log('PASS',dir);await p.close();
}}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
