const fs=require("fs"),vm=require("vm"),assert=require("assert");
const src=fs.readFileSync(process.argv[2],"utf8");
const logic=src.slice(src.indexOf("  const roomTiming ="),src.indexOf("  const setSource ="));
function session(){
 let auth="local",calls=0,delay=0,paint=0,fail=false,hold,dispatch;
 const s={SUPA_URL:"mock",SUPA_KEY:"mock",loadSupabase:async()=>{},performance:{now:()=>paint},requestAnimationFrame:f=>{paint+=16;f()},
 isOn:()=>true,document:{hidden:false},drawRoom(){},drawAuth(){},clearTimeout(){},setTimeout:(f,d)=>{if(!d)dispatch=f;else delay=d},
 chat:{isOpen:true,refresh(){},clearWatchDraft(){}},setSource(){},live:true,ohagiSignedInUID:"",supa:null,board:{},
 supabase:{createClient:()=>({auth:{onAuthStateChange:f=>s.authChange=f,getSession:async()=>({data:{session:auth?{user:{id:auth}}:null}})},
 rpc:async name=>{assert.equal(name,"kinako_board");const n=++calls;if(hold)await hold;paint+=110;return fail?{error:1}:{data:{chat:[{seq:n}]}}}})}};
 vm.createContext(s);
 vm.runInContext(logic+";this.probe={load,planBoard,roomTiming}",s);
 return {s,calls:()=>calls,delay:()=>delay,hold:p=>hold=p,login:a=>{auth=a;s.authChange(a?"SIGNED_IN":"SIGNED_OUT")},fail:b=>fail=b};
}
(async()=>{
 let a=session(),b=session(),release;
 await a.s.probe.load();assert.equal(a.calls(),1);assert.equal(a.delay(),1800);
 a.hold(new Promise(resolve=>release=resolve));
 const q=a.s.probe.load();await new Promise(setImmediate);
 for(let k=0;k<7;++k)a.s.probe.load();
 assert.equal(a.calls(),2);release();await q;assert.equal(a.calls(),3);assert.equal(a.s.board.chat[0].seq,3);
 a.s.document.hidden=true;a.s.probe.planBoard();assert.equal(a.delay(),30000);
 a.s.document.hidden=false;await a.s.probe.load();assert.equal(a.delay(),1800);
 a.fail(true);await a.s.probe.load();assert.equal(a.delay(),3600);
 await a.s.probe.load();assert.equal(a.delay(),7200);
 a.fail(false);await a.s.probe.load();assert.equal(a.delay(),1800);
 a.hold(new Promise(resolve=>release=resolve));
 const p=a.s.probe.load();await new Promise(setImmediate);a.login("");release();await p;
 assert(!a.s.live&&!a.s.board.chat);await b.s.probe.load();assert.equal(b.calls(),1);
 console.log("PASS production load in two isolated JS contexts: RPC only, 7 duplicates coalesced, hidden/visible, backoff/recovery, late fetch after logout rejected");
})().catch(e=>{console.error(e);process.exitCode=1});
