// Run with node tests/garden.cjs (playwright-core and Chrome). All requests stay local.
const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),path=require('path'),fs=require('fs');
(async()=>{const b=await chromium.launch({channel:'chrome',args:['--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist']});try{
for(const dir of process.argv.length > 2 ? process.argv.slice(2) : [path.resolve(__dirname,"..")]){
const p=await b.newPage({viewport:{width:360,reducedMotion:'reduce',height:844},timezoneId:'Asia/Tokyo',hasTouch:true});const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(15000);
await p.route('**/*',r=>{const u=new URL(r.request().url()),f=path.resolve(dir,'.'+decodeURI(u.pathname));return u.host==='test.invalid'&&f.startsWith(path.resolve(dir)+'/')&&fs.existsSync(f)?r.fulfill({path:f}):r.abort()});await p.goto('https://test.invalid/index.html');
await p.evaluate(()=>{state.settings.introduced=true;state.shop={owned:["trailing-plant","hako-potted"],displayed:["trailing-plant"]};activeRoom().displayed=["trailing-plant"];state.records=[{id:'login-bonus:'+dateKey(Date.now()),type:'login-bonus',points:1,at:Date.now()},{id:'old',type:'focus',name:'前の記録',duration:30*minute,points:25,at:Date.now()}];state.shownReward='old';save();localStorage.setItem("usapon-room-notice-seen-v1","x")});await p.reload();
p.on("pageerror",e=>console.log(String(e)));

const wait=ms=>p.waitForTimeout(ms), ev=f=>p.evaluate(f), click=s=>p.click(s);
await click('.hk-switch [data-hk=hako]');
await p.waitForFunction(()=>hakoniwaMode.phase()==='in',null,{timeout:15000});
await ev(()=>hakoniwaMode.travel("soto"));
await click('.hk-bar [data-hk=decor]');
const balance=await ev(()=>pointBalance());
for(const id of ["tulips","sunflowers","lavender"]){
 await click('[data-hk-koma='+id+']');
 await click('[data-hk=buy]');
}
await wait(900);
await p.screenshot({path:'/private/tmp/garden-test.png'});
assert.equal(await ev(()=>pointBalance()),balance-15);
const xy=()=>ev(()=>{const r=document.querySelector("#room").getBoundingClientRect(),v=hakoniwaMode.engine().screenOf("tulips");return [r.left+v.x,r.top+v.y]});
const [x,y]=await xy();
await p.touchscreen.tap(x,y);await wait(400);
assert.equal(await ev(()=>hakoniwaMode.engine().picked),"tulips");
await click('.item-dial');await p.fill('.item-fine input[min="50"]',"110");await p.fill('.item-fine input[min="-45"]','20');await click('.item-fine .primary');
await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(x+24,y+6,{steps:7});await p.mouse.up();await wait(400);
const moved=await xy();
assert.ok(moved[0]>x+10);
await p.reload();await p.waitForFunction(()=>hakoniwaMode.phase()==="in"&&hakoniwaMode.engine().at==="soto",null,{timeout:15000});
await click('.hk-bar [data-hk=decor]');await wait(900);
assert.equal(await ev(()=>itemGrip.read("soto","tulips").angle),20);
const after=await xy();assert.ok(Math.hypot(after[0]-moved[0],after[1]-moved[1])<3);
assert.equal(await ev(()=>itemGrip.read("soto","tulips").size),1.1);
for(const on of [false,true]){
 await click('[data-hk-koma=tulips]');
 assert.equal(await ev(()=>hakoniwaMode.shows("tulips")),on);
 assert.equal(await ev(()=>pointBalance()),balance-15);
}
await click('.hk-bar [data-hk=decor]');
await ev(()=>hakoniwaMode.travel("genkan"));
await click('.hk-bar [data-hk=decor]');
assert.equal(await p.locator("[data-hk-koma=tulips]").count(),0);
assert.deepEqual(errors,[]);console.log("Garden OK");await p.close();
}
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
