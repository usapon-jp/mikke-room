"use strict";
window.usaponRoom = (() => {
  const pending=new Map();
  let targetSchedule=null,acceptedSchedule=null,scheduling=false;
  const routineShape = r => ({id:r.id,name:r.name,time:r.time,days:[...new Set(r.days)].sort(),scheduled:true});
  const validRoutine = r => r?.scheduled===true && typeof r.id==="string" && typeof r.name==="string" && /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(r.time) && Array.isArray(r.days) && r.days.length>0 && r.days.every(d=>Number.isInteger(d)&&d>=0&&d<=6);
  function updateNotifications(routines,force=false){
    if(!active())return;
    const items=routines.filter(validRoutine).map(routineShape);
    const key=JSON.stringify(items);
    if(!force && targetSchedule?.key===key)return;
    targetSchedule={key,items};
    replenish();
  }
  async function replenish(){
    if(scheduling||!targetSchedule)return;
    scheduling=true;
    const snapshot=targetSchedule;
    try {
      const result=await send("updateRoutineNotifications",{items:snapshot.items});
      if(result?.scheduled===true) acceptedSchedule=new Map(snapshot.items.map(x=>[x.id,JSON.stringify(x)]));
      else acceptedSchedule=null;
    }catch { acceptedSchedule=null; }
    finally { scheduling=false; if(targetSchedule!==snapshot)replenish(); }
  }
  function nativeSchedules(routine){return !!(active()&&validRoutine(routine)&&acceptedSchedule?.get(routine.id)===JSON.stringify(routineShape(routine)));}
  let seq=0,phase="",prepared,transfer,offered=false,initialized=false,registered=null,confirmedProfile=null;
  const active=()=>typeof window.UsaponRoom?.postMessage==="function";
  function send(method,params={}){
    return new Promise((ok,no)=>{
      if(!active()){no(Error("アプリで開いてね"));return;}
      const id=String(++seq),timer=setTimeout(()=>{pending.delete(id);no(Error("アプリの応答待ちです"));},12000);
      pending.set(id,{ok,no,timer});
      try{window.UsaponRoom.postMessage(JSON.stringify({id,method,params}));}
      catch(e){clearTimeout(timer);pending.delete(id);no(e);}
    });
  }
  function show(s,id="room-native-notice"){
    let el=document.getElementById(id);
    if(!el){el=document.createElement("p");el.id=id;el.className="hint";el.setAttribute("role","status");document.querySelector(".app")?.prepend(el);}
    if(el.textContent!==s)el.textContent=s;
  }
  function status(v){
    if(!v||typeof v!=="object")return;
    if(typeof v.registered==="boolean"){registered=v.registered; refreshSettings();}
    if(registered===false)confirmedProfile=null;
    else if(roomMigration.validProfile(v.profile))confirmedProfile=v.profile;
    const t=v.phase||v.state||v.status;
    if(t==="error") {
      const reason=typeof v.status==="string"&&v.status!=="error"?v.status.replace(/[\u0000-\u001f\u007f]/g," ").trim().slice(0,180):"";
      phase=reason?"時計の設定は未変更："+reason:"時計の設定は変更されませんでした。";
    } else if(v.applied===true||["applied","反映済み"].includes(t))phase="反映済み";
    else if(v.pending===true||["pending","sending","queued","反映待ち"].includes(t))phase="反映待ち";
    if(phase)show(phase,"room-sync-status");
    if(v.registered===false&&!offered&&!localStorage.getItem("usapon-room-registration-offered")){
      offered=true;
      const d=document.querySelector("dialog[open]");
      if(d)d.addEventListener("close",offer,{once:true});else offer();
    }
  }
  function offer(){
    const d=document.createElement("dialog");
    d.innerHTML='<h2>時計を登録</h2><p>最初の1回だけ。時計とスマホに同じ番号が出たら登録してね。</p><div class="actions"><button type="button" data-first-register>時計を登録</button><button type="button" data-later>あとで</button></div>';
    d.addEventListener("close",()=>d.remove(),{once:true});
    document.body.append(d);
    function close(){localStorage.setItem("usapon-room-registration-offered","1");d.close();}
    d.querySelector("[data-later]").onclick=close;
    d.querySelector("[data-first-register]").onclick=()=>{close();send("registerWatch").then(status).catch(e=>show(e.message));};
    d.showModal();
  }
  function refreshSettings(){
    document.querySelectorAll("[data-room-controls]").forEach(el=>{
      if(el.dataset.roomApp===String(active()) && el.dataset.registered===String(registered))return;
      const open=el.querySelector("details")?.open;
      el.outerHTML=settingsMarkup();
      if(open)document.querySelector("[data-room-controls] details")?.setAttribute("open","");
    });
  }
  function settingsMarkup(){
    return `<section data-room-controls data-room-app="${String(active())}" data-registered="${String(registered)}">${settingsInner()}</section>`;
  }
  function androidChrome(){
    if(active())return false;
    const ua=navigator.userAgent || "", hints=navigator.userAgentData;
    if(!/\bAndroid\b/.test(ua)||!/(?:^| )Chrome\/[0-9.]+/.test(ua)||/;\s*wv\)|\b(?:CriOS|FxiOS|EdgA|Edg|OPR|SamsungBrowser|YaBrowser|DuckDuckGo|UCBrowser|HuaweiBrowser|Vivaldi|MiuiBrowser|Silk)\//i.test(ua)||/\bVersion\/[0-9.]+/.test(ua))return false;
    if(hints&&(hints.platform!=="Android"||!hints.brands?.some(x=>x.brand==="Google Chrome")))return false;
    return true;
  }
  function settingsInner(){
    return active()?`<details class="routine-option"><summary>時計の設定</summary>${registered===true?'<button type="button" data-room-forget>時計の登録を解除</button>':'<button type="button" data-room-register>時計を登録</button>'}</details>`:
      (androidChrome()?'<button type="button" class="plain" data-room-migrate>アプリに引っ越す</button><p role="status" data-migration-status></p>':'');
  }
  async function share(b){
    if(!prepared&&!confirm("記録や写真が入ることがあります。共有先は「うさぽんルーム」だけを選んでね。"))return;
    if(!androidChrome())return;
    const el=b.parentElement.querySelector("[data-migration-status]");
    b.disabled=true;
    try{
      const version=localStorage.getItem("mikke.prototype.v1")+"|"+localStorage.getItem("mikke-timer-bgm")+"|"+localStorage.getItem("kesa-log-v1");
      if(!prepared||prepared.version!==version)prepared={version,file:await roomMigration.exportFile()};
      if(!navigator.canShare?.({files:[prepared.file]}))throw Error("ファイル共有に対応したAndroid版Chromeで開いてね。");
      if(navigator.userActivation&&!navigator.userActivation.isActive){el.textContent="準備できたよ。もう一度押すと共有画面が開きます。";return;}
      await navigator.share({files:[prepared.file]});prepared=null;
      el.textContent="Chromeのデータはそのままだよ。";
    }catch(e){el.textContent=e.name==="AbortError"?"引っ越しを取り消したよ。":e.message;}
    finally{b.disabled=false;}
  }
  document.addEventListener("click",e=>{
    const b=e.target.closest("[data-room-migrate],[data-room-register],[data-room-forget]");
    if(!b)return;
    if(b.hasAttribute("data-room-migrate")){share(b);return;}
    if(b.hasAttribute("data-room-forget")&&!confirm("時計の登録を解除する？ ルーティンや記録は残ります。"))return;
    send(b.hasAttribute("data-room-register")?"registerWatch":"forgetWatch").then(status).catch(e=>show(e.message));
  });
  async function receive(v){
    if(!v||!Number.isInteger(v.index)||!Number.isInteger(v.total)||v.total<1||v.total>4096||typeof v.text!=="string"||v.text.length>256*1024)return;
    if(v.index===0)transfer={chunks:[],total:v.total,size:0};
    if(!transfer||v.total!==transfer.total||v.index!==transfer.chunks.length||v.index>=v.total)return;
    transfer.size+=v.text.length;
    if(transfer.size>40*1024*1024){transfer=null;return;}
    transfer.chunks.push(v.text);
    if(v.index!==v.total-1)return;
    const raw=transfer.chunks.join("");transfer=null;
    if(!confirm("うさぽんルームの同じ設定をChromeからのデータで置き換える？ Chromeのデータは残ります。"))return;
    try{const omitted=await roomMigration.restore(raw);sessionStorage.setItem("usapon-room-migration-result",JSON.stringify(omitted));location.reload();}
    catch(e){show(e.message || "引っ越しできませんでした。");}
  }
  window.addEventListener("usaponroommessage",e=>{
    const m=e.detail;
    if(!m||typeof m!=="object")return;
    if(m.id){const p=pending.get(m.id); if(!p)return;pending.delete(m.id);clearTimeout(p.timer);
      m.ok?p.ok(m.result):p.no(Error(typeof m.error==="string"?m.error:"操作できませんでした"));return;}
    if(m.event==="ready"){boot();refreshSettings();window.usaponRoomRefresh?.();window.usaponRoomSchedule?.();send("status").then(status).catch(()=>{});}
    else if(m.event==="status")status(m.data);
    else if(m.event==="migrationChunk")receive(m.data);
    else if(m.event==="noticePermission"){ if(m.data?.granted===true)window.usaponRoomSchedule?.(true);else acceptedSchedule=null; }
    else if(m.event==="route")window.usaponRoomRoute?.(typeof m.data==="string"?m.data:m.data?.route);
    else if(m.event==="back"){
      const d=[...document.querySelectorAll("dialog[open]")].at(-1);
      if(d&&!d.dataset.routineBusy)d.close();else if(!d)window.usaponRoomBack?.();
    }
  });
  function boot(){
    if(!active()||!document.body||initialized)return;
    initialized=true;refreshSettings();window.usaponRoomSchedule?.();
    let last;
    new MutationObserver(()=>{const open=!!document.querySelector("dialog[open]")||!!window.usaponRoomBackAvailable?.();if(open!==last){last=open;send("setOverlay",{open}).catch(()=>{});}}).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:["open"]});
    send("status").then(status).catch(()=>{});
    const saved=sessionStorage.getItem("usapon-room-migration-result");
    if(saved!==null){sessionStorage.removeItem("usapon-room-migration-result");const missing=JSON.parse(saved);show(missing.length?"引っ越したよ。移せなかった動画・BGM："+missing.join("、")+"。あとで選び直せます。":"引っ越したよ。Chromeのデータはそのままだよ。");}
  }
  document.addEventListener("DOMContentLoaded",boot);
  function profile(){return active()?(roomMigration.profile()||confirmedProfile):null;}
  function save(data){
    if(!active())return;
    show("反映待ち","room-sync-status");
    const owner=profile();
    send("saveRoutine",owner?{...data,profile:owner}:data).then(status).catch(e=>show(e.message,"room-sync-status"));
  }
  return {active,settingsMarkup,save,send,updateNotifications,nativeSchedules,profile};
})();
