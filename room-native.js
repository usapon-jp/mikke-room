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
  let managedFlow=false, managedSaveId=null, catalogApp="unknown";
  const managedProgress=new Map();
  let diagnosticSupported=false,finderSupported=false,finderOptIn=false,finderBackground=false,finderPhase="",watchFinding=false,phoneRinging=false;
  let roomBackdropSupported=false,roomBackdropState="checking",roomBackdropPhase="idle",roomBackdropRoom=-1,roomBackdropDone=0,roomBackdropTotal=3,roomBackdropMessage="",roomBackdropSaveId="";
  let roomLocalNote="";
  let toastTimer=null,toastHideTimer=null,toastOwner="";
  let lastBackdropToastKey="",hadPendingBackdrop=false,lastSyncToastPhase="",hadPendingSync=false;
  const SEEN_BACKDROP_KEY="usapon-room-seen-backdrop-key";
  function readSeenBackdropKey(){
    try{return localStorage.getItem(SEEN_BACKDROP_KEY)||"";}catch{return "";}
  }
  function writeSeenBackdropKey(k){
    try{localStorage.setItem(SEEN_BACKDROP_KEY,k);}catch{}
  }
  const FIND_NOTES={ready:"時計とつながっています",connecting:"時計を接続中…",paused:"待ち受けは停止中です",silent:"合図は届きました（マナー・消音中）",ringing:"スマホを鳴らしているよ（開くと止まります）","audio-error":"合図は届きましたが音を鳴らせませんでした","needs-notifications":"通知を許可すると待ち受けできます。"};
  function finderStateText(){
    return FIND_NOTES[finderPhase]||(finderBackground?"スマホ探しの待ち受け中":(finderOptIn?"待ち受けを準備中…":"いまはオフです"));
  }
  function roomBackdropText(){
    if(roomLocalNote)return roomLocalNote;
    if(registered===false)return "先に時計を登録すると送れます";
    if(roomBackdropPhase==="pending"){
      const who=roomBackdropRoom===1?"しか":"ころん";
      return `${who}のおへやを送信中 (${roomBackdropDone}/${roomBackdropTotal})…`;
    }
    if(roomBackdropPhase==="applied")return roomBackdropMessage||"時計に反映しました";
    if(roomBackdropPhase==="error")return roomBackdropMessage||"時計に送れませんでした";
    if(roomBackdropState==="unsupported")return "この時計はおへや転送にまだ未対応です";
    return roomBackdropMessage||"";
  }
  function refreshRoomBackdropUi(){
    const text=roomBackdropText();
    document.querySelectorAll("[data-room-backdrop-state]").forEach(el=>{
      el.textContent=text;
    });
    if(roomLocalNote){
      const key="local:"+roomLocalNote;
      if(key!==lastBackdropToastKey){
        lastBackdropToastKey=key;
        const persist=roomLocalNote.includes("作っています")||roomLocalNote.includes("送信中");
        show(roomLocalNote,"room-backdrop-status",{persist,duration:3000});
      }
      return;
    }
    if(roomBackdropPhase==="pending"){
      hadPendingBackdrop=true;
      const key=`pending:${roomBackdropSaveId}:${roomBackdropDone}`;
      if(key!==lastBackdropToastKey){
        lastBackdropToastKey=key;
        show(text,"room-backdrop-status",{persist:true});
      }
      return;
    }
    if(roomBackdropPhase==="applied"||roomBackdropPhase==="error"){
      if(roomBackdropSaveId){
        const key=`${roomBackdropPhase}:${roomBackdropSaveId}`;
        if(readSeenBackdropKey()===key){
          lastBackdropToastKey=key;
          hadPendingBackdrop=false;
        }else if(key!==lastBackdropToastKey){
          lastBackdropToastKey=key;
          hadPendingBackdrop=false;
          writeSeenBackdropKey(key);
          show(text,"room-backdrop-status",{duration:3000});
        }
      }else{
        const key=`${roomBackdropPhase}:${text}`;
        const shouldShow=hadPendingBackdrop||(lastBackdropToastKey!==""&&lastBackdropToastKey!==key);
        lastBackdropToastKey=key;
        hadPendingBackdrop=false;
        if(shouldShow)show(text,"room-backdrop-status",{duration:3000});
      }
      return;
    }
    if(lastBackdropToastKey&&toastOwner==="room-backdrop-status")dismissToast("room-backdrop-status");
    lastBackdropToastKey="";
  }
  function noteRoomBackdrop(text){
    roomLocalNote=text||"";
    refreshRoomBackdropUi();
  }
  function watchFindingBarEl(){
    let el=document.getElementById("room-watch-finding-bar");
    if(!el&&document.body){
      el=document.createElement("div");
      el.id="room-watch-finding-bar";
      el.className="room-watch-finding-bar";
      el.setAttribute("role","status");
      el.hidden=true;
      el.innerHTML='<span>時計を鳴らし中…</span><button type="button" class="primary" data-room-stop-watch>止める</button>';
      document.body.append(el);
    }
    return el;
  }
  function phoneRingingBarEl(){
    let el=document.getElementById("room-phone-ringing-bar");
    if(!el&&document.body){
      el=document.createElement("div");
      el.id="room-phone-ringing-bar";
      el.className="room-watch-finding-bar room-phone-ringing-bar";
      el.setAttribute("role","status");
      el.hidden=true;
      el.innerHTML='<span>スマホを鳴らし中…</span><button type="button" class="primary" data-room-stop-phone>止める</button>';
      document.body.append(el);
    }
    return el;
  }
  function refreshFinder(){
    document.querySelectorAll("[data-room-finder-panel]").forEach(el=>{
      const btn=el.querySelector("[data-room-finder-setting]");
      if(btn){
        btn.setAttribute("aria-pressed",String(finderOptIn));
        btn.setAttribute("aria-checked",String(finderOptIn));
        const lbl=btn.querySelector(".watch-switch-label");
        if(lbl)lbl.textContent=finderOptIn?"ON":"OFF";
      }
      const st=el.querySelector("[data-room-finder-state]");
      if(st)st.textContent=finderStateText();
      const fw=el.querySelector("[data-room-find-watch]");
      if(fw){
        fw.textContent=watchFinding?"時計を止める（鳴らし中…）":"時計をさがす";
        fw.classList.toggle("primary",watchFinding);
        fw.classList.toggle("plain",!watchFinding);
      }
    });
    const showWatchBar=active()&&registered===true&&watchFinding;
    const bar=watchFindingBarEl();
    if(bar)bar.hidden=!showWatchBar;
    const pbar=phoneRingingBarEl();
    if(pbar){
      pbar.hidden=!(active()&&phoneRinging);
      pbar.classList.toggle("is-stacked",showWatchBar);
    }
  }
  const active=()=>typeof window.UsaponRoom?.postMessage==="function";
  const archiveAvailable=()=>active()&&catalogApp==="managed";
  function appContract(v){
    if(!v||typeof v.registered!=="boolean"||typeof v.phase!=="string"||typeof v.pending!=="boolean")return "unknown";
    if(Object.hasOwn(v,"managedCatalogAppVersion"))return v.managedCatalogAppVersion===1?"managed":"unknown";
    // A reply with a managed-watch field but no native App contract isn't a proven legacy reply.
    if(Object.keys(v).some(k=>k.startsWith("managedCatalog")))return "unknown";
    return "legacy";
  }
  async function readStatus(){
    const v=await send("status",{managedCatalogAppVersion:1});
    const observed=appContract(v);
    // Never downgrade a page once the installed app has negotiated the new contract.
    if(observed==="managed"&&catalogApp!==observed){
      catalogApp=observed;
      window.usaponRoomCatalogChanged?.();
    }else if(observed==="legacy"&&catalogApp==="unknown")catalogApp=observed;
    status(v);
    return {raw:v,observed};
  }
  function send(method,params={}){
    return new Promise((ok,no)=>{
      if(!active()){no(Error("アプリで開いてね"));return;}
      const id=String(++seq),timer=setTimeout(()=>{pending.delete(id);no(Error("アプリの応答待ちです"));},12000);
      pending.set(id,{ok,no,timer});
      try{window.UsaponRoom.postMessage(JSON.stringify({id,method,params}));}
      catch(e){clearTimeout(timer);pending.delete(id);no(e);}
    });
  }
  function toastEl(){
    let el=document.getElementById("room-native-toast");
    if(!el&&document.body){
      el=document.createElement("p");
      el.id="room-native-toast";
      el.className="room-native-toast";
      el.setAttribute("role","status");
      el.setAttribute("aria-live","polite");
      el.hidden=true;
      document.body.append(el);
    }
    return el;
  }
  function dismissToast(id){
    if(id&&toastOwner&&toastOwner!==id)return;
    clearTimeout(toastTimer);toastTimer=null;
    clearTimeout(toastHideTimer);toastHideTimer=null;
    toastOwner="";
    const el=document.getElementById("room-native-toast");
    if(!el||el.hidden)return;
    el.classList.remove("is-visible");
    toastHideTimer=setTimeout(()=>{el.hidden=true;el.textContent="";},260);
  }
  function show(s,id="room-native-notice",{persist=false,duration=3000}={}){
    const text=String(s||"").trim();
    if(!text){dismissToast(id);return;}
    const el=toastEl();
    if(!el)return;
    clearTimeout(toastTimer);toastTimer=null;
    clearTimeout(toastHideTimer);toastHideTimer=null;
    toastOwner=id;
    if(el.textContent!==text)el.textContent=text;
    el.hidden=false;
    requestAnimationFrame(()=>el.classList.add("is-visible"));
    toastTimer=setTimeout(()=>dismissToast(id),persist?15000:duration);
  }
  function status(v){
    if(!v||typeof v!=="object")return;
    if(typeof v.micDiagnosticSupported==="boolean")diagnosticSupported=v.micDiagnosticSupported;
    if(typeof v.finderSupported==="boolean")finderSupported=v.finderSupported;
    if(typeof v.finderOptIn==="boolean")finderOptIn=v.finderOptIn;
    if(typeof v.finderBackground==="boolean")finderBackground=v.finderBackground;
    if(typeof v.finderPhase==="string")finderPhase=v.finderPhase;
    if(typeof v.watchFinding==="boolean")watchFinding=v.watchFinding;
    if(typeof v.phoneRinging==="boolean")phoneRinging=v.phoneRinging;
    if(typeof v.lastNoticeId==="string"&&v.lastNoticeId){
      window.usaponRoomNativeNotice?.({id:v.lastNoticeId,title:v.lastNoticeTitle||"",body:v.lastNoticeBody||"",at:Number(v.lastNoticeAt||0)});
    }
    if(typeof v.roomBackdropSupported==="boolean")roomBackdropSupported=v.roomBackdropSupported;
    if(typeof v.roomBackdropState==="string")roomBackdropState=v.roomBackdropState;
    if(typeof v.roomBackdropPhase==="string"){
      roomBackdropPhase=v.roomBackdropPhase;
      if(roomBackdropPhase==="pending"||roomBackdropPhase==="applied"||roomBackdropPhase==="error")roomLocalNote="";
    }
    if(Number.isInteger(v.roomBackdropRoom))roomBackdropRoom=v.roomBackdropRoom;
    if(Number.isInteger(v.roomBackdropDone))roomBackdropDone=v.roomBackdropDone;
    if(Number.isInteger(v.roomBackdropTotal))roomBackdropTotal=v.roomBackdropTotal;
    if(typeof v.roomBackdropSaveId==="string")roomBackdropSaveId=v.roomBackdropSaveId;
    else if(v.roomBackdropSaveId===null)roomBackdropSaveId="";
    if(typeof v.roomBackdropMessage==="string")roomBackdropMessage=v.roomBackdropMessage.replace(/[\u0000-\u001f\u007f]/g," ").trim().slice(0,180);
    else if(v.roomBackdropMessage===null)roomBackdropMessage="";
    if(typeof v.registered==="boolean"){registered=v.registered;refreshSettings();}
    refreshFinder();
    refreshRoomBackdropUi();
    if(registered===false)confirmedProfile=null;
    else if(roomMigration.validProfile(v.profile))confirmedProfile=v.profile;
    const t=v.phase||v.state||v.status;
    const managed=v.managedCatalogPhase;
    if(managedFlow||catalogApp==="managed"||v.managedCatalogVersion===1||["pending","applied","error"].includes(managed)){
      const id=v.managedCatalogSaveId;
      if(v.registered===false){
        managedSaveId=null;
        managedProgress.clear();
        phase="";
        lastSyncToastPhase="";
        hadPendingSync=false;
        dismissToast("room-sync-status");
      }
      if(registered!==false&&typeof id==="string"&&id.length>0&&id.length<=80&&["pending","applied","error"].includes(managed)){
        const terminal=managedProgress.get(id);
        if(!terminal||terminal.phase==="pending"||managed!=="pending"){
          const reason=typeof v.managedCatalogMessage==="string"?v.managedCatalogMessage.replace(/[\u0000-\u001f\u007f]/g," ").trim().slice(0,180):"";
          managedProgress.set(id,{phase:managed,reason});
          if(managedProgress.size>8)managedProgress.delete(managedProgress.keys().next().value);
        }
        if(!managedSaveId)managedSaveId=id;
        if(managedSaveId===id){
          const saved=managedProgress.get(id);
          if(saved?.phase==="pending")phase="反映待ち";
          else if(saved?.phase==="applied")phase="反映済み";
          else if(saved?.phase==="error")phase=saved.reason||"時計の一覧に反映できませんでした。";
        }
      }
    } else if(t==="error") {
      const reason=typeof v.status==="string"&&v.status!=="error"?v.status.replace(/[\u0000-\u001f\u007f]/g," ").trim().slice(0,180):"";
      phase=reason?"時計の設定は未変更："+reason:"時計の設定は変更されませんでした。";
    } else if(v.applied===true||["applied","反映済み"].includes(t))phase="反映済み";
    else if(v.pending===true||["pending","sending","queued","反映待ち"].includes(t))phase="反映待ち";
    if(phase){
      if(phase==="反映待ち"){
        hadPendingSync=true;
        if(lastSyncToastPhase!==phase){lastSyncToastPhase=phase;show(phase,"room-sync-status",{persist:true});}
      }else if(phase!==lastSyncToastPhase){
        const skipInitialApplied=(phase==="反映済み"&&lastSyncToastPhase===""&&!managedFlow&&!hadPendingSync);
        lastSyncToastPhase=phase;
        hadPendingSync=false;
        if(!skipInitialApplied)show(phase,"room-sync-status",{duration:3000});
      }
    }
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
      if(el.dataset.roomApp===String(active()) && el.dataset.registered===String(registered) && el.dataset.finder===String(finderSupported) && el.dataset.diagnostic===String(diagnosticSupported) && el.dataset.roomBackdrop===String(roomBackdropSupported))return;
      const open=el.querySelector("details")?.open;
      el.outerHTML=settingsMarkup();
      if(open)document.querySelector("[data-room-controls] details")?.setAttribute("open","");
    });
  }
  function settingsMarkup(){
    return `<section data-room-controls data-room-app="${String(active())}" data-registered="${String(registered)}" data-finder="${String(finderSupported)}" data-diagnostic="${String(diagnosticSupported)}" data-room-backdrop="${String(roomBackdropSupported)}">${settingsInner()}</section>`;
  }
  function androidChrome(){
    if(active())return false;
    const ua=navigator.userAgent || "", hints=navigator.userAgentData;
    if(!/\bAndroid\b/.test(ua)||!/(?:^| )Chrome\/[0-9.]+/.test(ua)||/;\s*wv\)|\b(?:CriOS|FxiOS|EdgA|Edg|OPR|SamsungBrowser|YaBrowser|DuckDuckGo|UCBrowser|HuaweiBrowser|Vivaldi|MiuiBrowser|Silk)\//i.test(ua)||/\bVersion\/[0-9.]+/.test(ua))return false;
    if(hints&&(hints.platform!=="Android"||!hints.brands?.some(x=>x.brand==="Google Chrome")))return false;
    return true;
  }
  function finderMarkup(){
    if(!finderSupported)return "";
    return '<section class="watch-settings-panel" data-room-finder-panel>'
      +'<button type="button" class="watch-switch-row" data-room-finder-setting role="switch" aria-checked="'+finderOptIn+'" aria-pressed="'+finderOptIn+'">'
        +'<span class="watch-switch-copy"><span class="watch-switch-title">スマホ探しの待ち受け</span><span class="watch-switch-sub">アプリを閉じても時計から鳴らせます</span></span>'
        +'<span class="watch-switch-pill" aria-hidden="true"><span class="watch-switch-label">'+(finderOptIn?"ON":"OFF")+'</span><span class="watch-switch-track"><span class="watch-switch-thumb"></span></span></span>'
      +'</button>'
      +'<p role="status" class="hint watch-status" data-room-finder-state>'+finderStateText()+'</p>'
      +'<button type="button" class="'+(watchFinding?"primary":"plain")+' watch-action-btn" data-room-find-watch>'+(watchFinding?"時計を止める（鳴らし中…）":"時計をさがす")+'</button>'
      +'<p role="status" class="hint watch-status" data-room-find-result></p>'
      +'</section>';
  }
  async function findWatch(button){
    const status=button.parentElement?.querySelector("[data-room-find-result]");
    if(button.disabled)return;
    button.disabled=true;
    const stopping=watchFinding;
    if(status)status.textContent=stopping?"時計を止めています…":"時計に送っています…";
    try{
      const r=await send(stopping?"finderWatchStop":"finderWatch");
      if(stopping){
        if(r?.accepted){watchFinding=false;refreshFinder();if(status)status.textContent="時計を止めました。";}
        else if(status)status.textContent="時計に停止を送れませんでした。";
      }else{
        if(r?.accepted){
          watchFinding=true;refreshFinder();
          if(status)status.textContent="時計を鳴らしています（最大3分）。見つかったら時計をタップするか、上のボタンで止めてね。";
        }else if(status)status.textContent="時計が受け取ったことを確認できませんでした。近くで電源と音量を確認してね。";
      }
    }catch{if(status)status.textContent="時計の応答を確認できませんでした。";}
    finally{button.disabled=false;}
  }
  async function stopWatchFromBar(button){
    if(button.disabled)return;
    button.disabled=true;
    try{
      const r=await send("finderWatchStop");
      if(r?.accepted){watchFinding=false;refreshFinder();show("時計を止めました。","room-native-notice",{duration:3000});}
      else show("時計に停止を送れませんでした。","room-native-notice",{duration:3000});
    }catch{show("時計の応答を確認できませんでした。","room-native-notice",{duration:3000});}
    finally{button.disabled=false;}
  }
  async function stopPhoneFromBar(button){
    if(button.disabled)return;
    button.disabled=true;
    try{
      await send("stopPhoneRing");
      phoneRinging=false;
      refreshFinder();
      show("スマホの音を止めました。","room-native-notice",{duration:3000});
    }catch{show("音を止められませんでした。","room-native-notice",{duration:3000});}
    finally{button.disabled=false;}
  }
  function roomBackdropMarkup(){
    if(!roomBackdropSupported||registered!==true)return "";
    const text=roomBackdropText();
    return '<section class="watch-settings-panel" data-room-backdrop-panel>'
      +'<button type="button" class="plain watch-action-btn" data-room-send-backdrop>今のおへやを時計に送る</button>'
      +'<p role="status" class="hint watch-status" data-room-backdrop-state>'+text+'</p>'
      +'</section>';
  }
  function settingsInner(){
    return active()?`<details class="routine-option"><summary>時計の設定</summary>${registered===true?finderMarkup()+roomBackdropMarkup()+'<button type="button" class="plain watch-action-btn watch-danger-btn" data-room-forget>時計の登録を解除</button>':'<button type="button" class="plain watch-action-btn" data-room-register>時計を登録</button>'}</details>${diagnosticSupported?'<button type="button" class="plain watch-action-btn" data-room-mic-test>聞き取りのテスト</button>':''}`:
      (androidChrome()?'<button type="button" class="plain" data-room-migrate>アプリに引っ越す</button><p role="status" data-migration-status></p>':'')+(window.gakushuOkuri?.markup()??"");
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
    const b=e.target.closest("[data-room-migrate],[data-room-register],[data-room-forget],[data-room-find-watch],[data-room-stop-watch],[data-room-stop-phone],[data-room-finder-setting],[data-room-mic-test],[data-room-send-backdrop]");
    if(!b)return;
    if(b.hasAttribute("data-room-stop-phone")){
      if(e.isTrusted&&active())stopPhoneFromBar(b);
      return;
    }
    if(b.hasAttribute("data-room-stop-watch")){
      if(e.isTrusted&&active()&&registered===true)stopWatchFromBar(b);
      return;
    }
    if(b.hasAttribute("data-room-send-backdrop")){
      if(e.isTrusted&&active()&&registered===true)window.usaponRoomSendToWatch?.();
      return;
    }
    if(b.hasAttribute("data-room-mic-test")){
      if(e.isTrusted&&active())send("showMicDiagnostic").catch(err=>show(err.message));
      return;
    }
    if(b.hasAttribute("data-room-find-watch")||b.hasAttribute("data-room-finder-setting")){
      if(!e.isTrusted||!active()||registered!==true)return;
      if(b.hasAttribute("data-room-find-watch"))findWatch(b);
      else send("finderBackground",{enable:!finderOptIn}).catch(err=>{
        const st=b.closest("[data-room-finder-panel]")?.querySelector("[data-room-finder-state]");
        if(st)st.textContent=err.message||"設定を変更できませんでした。";
        else show(err.message);
      });
      return;
    }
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
  let lastTimerNoticeKey=null;
  function syncTimerNotice(activeTimer,label,endMs){
    if(!active())return;
    const payload={active:!!activeTimer,label:String(label||"").slice(0,40),endMs:Number.isFinite(endMs)?Math.round(endMs):0};
    const key=JSON.stringify(payload);
    if(key===lastTimerNoticeKey)return;
    lastTimerNoticeKey=key;
    send("syncTimerNotice",payload).catch(()=>{});
  }
  window.addEventListener("usaponroommessage",e=>{
    const m=e.detail;
    if(!m||typeof m!=="object")return;
    if(m.id){const p=pending.get(m.id); if(!p)return;pending.delete(m.id);clearTimeout(p.timer);
      m.ok?p.ok(m.result):p.no(Error(typeof m.error==="string"?m.error:"操作できませんでした"));return;}
    if(m.event==="ready"){lastTimerNoticeKey=null;boot();refreshSettings();window.usaponRoomRefresh?.();window.usaponRoomSchedule?.();readStatus().catch(()=>{});}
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
    readStatus().catch(()=>{});
    const saved=sessionStorage.getItem("usapon-room-migration-result");
    if(saved!==null){sessionStorage.removeItem("usapon-room-migration-result");const missing=JSON.parse(saved);show(missing.length?"引っ越したよ。移せなかった動画・BGM："+missing.join("、")+"。あとで選び直せます。":"引っ越したよ。Chromeのデータはそのままだよ。");}
  }
  document.addEventListener("DOMContentLoaded",boot);
  function profile(){return active()?(roomMigration.profile()||confirmedProfile):null;}
  async function saveCatalog(data,{allowLegacy=false}={}){
    if(!active())return null;
    const showSave=s=>{phase=s;if(s==="反映待ち"){hadPendingSync=true;lastSyncToastPhase=s;show(s,"room-sync-status",{persist:true});}else{lastSyncToastPhase=s;hadPendingSync=false;show(s,"room-sync-status",{duration:3000});}};
    try {
      // Await a fresh native status before routing even the very first editor save.
      const {raw:current,observed}=await readStatus();
      const owner=profile();
      const payload=owner?{...data,profile:owner}:data;
      if(observed==="legacy"&&catalogApp==="legacy"&&allowLegacy){
        showSave("反映待ち");
        status(await send("saveRoutine",payload));
        return "legacy";
      }
      if(observed!=="managed"||!archiveAvailable()){
        showSave("時計への保存は、アプリで接続を確認してからもう一度試してね。");
        return null;
      }
      managedFlow=true;
      if(registered===false){
        showSave("時計に保存するときは、先に時計を登録してね。");
        return null;
      }
      if(current?.managedCatalog!==true||current?.managedCatalogVersion!==1){
        showSave(current?.managedCatalogState==="checking"?"時計を近くに置くと、保存に対応しているか確認できます。":
          current?.managedCatalogState==="unsupported"?"いまの時計には一覧を保存できません。時計は変更していません。":
          "時計への保存には、対応したアプリと時計が必要です。");
        return null;
      }
      const result=await send("saveManagedCatalog",payload);
      if(result?.pending!==true||result?.managedCatalogPhase!=="pending"||typeof result?.managedCatalogSaveId!=="string"||
        !result.managedCatalogSaveId||result.managedCatalogSaveId.length>80)
        throw Error("時計への順番待ちを確認できませんでした。");
      managedSaveId=result.managedCatalogSaveId;
      status(result);
      return "managed";
    } catch(e) {
      showSave(e.message||"時計に送れませんでした。");
      return null;
    }
  }
  async function sendRoomBackdrop(roomSlot, frames){
    if(!active())throw Error("アプリで開いてね");
    if(registered===false)throw Error("先に時計を登録してね");
    if(!Number.isInteger(roomSlot)||roomSlot<0||roomSlot>1)throw Error("おへやの指定が不正です");
    const list=[frames?.day?.base64, frames?.evening?.base64, frames?.night?.base64];
    if(list.some(s=>typeof s!=="string"||s.length<100))throw Error("おへや画像が準備できませんでした");
    const chunkSize=6000;
    const begin=await send("roomBackdropBegin",{room:roomSlot,sizes:list.map(s=>s.length)});
    const uploadId=begin?.uploadId;
    if(typeof uploadId!=="string"||!uploadId)throw Error("送信を開始できませんでした");
    for(let band=0;band<3;band++){
      const b64=list[band];
      const total=Math.ceil(b64.length/chunkSize);
      for(let index=0;index<total;index++){
        const chunk=b64.slice(index*chunkSize,(index+1)*chunkSize);
        await send("roomBackdropChunk",{uploadId,band,index,total,data:chunk});
      }
    }
    const result=await send("roomBackdropCommit",{uploadId});
    roomLocalNote="";
    status(result);
    return result;
  }
  return {active,archiveAvailable,settingsMarkup,saveCatalog,send,updateNotifications,nativeSchedules,profile,sendRoomBackdrop,noteRoomBackdrop,syncTimerNotice};
})();
