"use strict";
window.roomMigration = (() => {
  const format = "jp.usapon.room.migration";
  const profileKey = "usapon-room-watch-profile-v1";
  const validProfile = s => typeof s === "string" && /^(?!00000000-0000-0000-0000-000000000000$)[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/.test(s);
  const profile = () => {
    let stored=localStorage.getItem(profileKey);
    if(validProfile(stored))return stored;
    try { stored=JSON.parse(localStorage.getItem("mikke.prototype.v1"))?.watch?.profile; } catch {}
    return validProfile(stored)?stored:null;
  };
  const max = 40 * 1024 * 1024;
  const config = {
    videos: { db: "mikke-routine-videos", store: "videos" },
    tracks: { db: "mikke-timer-audio", store: "tracks", keyPath: "id" },
    characters: { db: "mikke-my-characters", store: "assets" },
  };
  const keys = ["mikke.prototype.v1", "mikke-timer-bgm", "kesa-log-v1"];
  const validId = s => typeof s === "string" && /^[a-zA-Z0-9][a-zA-Z0-9_.:-]{0,150}$/.test(s);
  const validCharKey = s => typeof s === "string" && /^my-[a-z0-9]{6,16}\/(?:still|happy|blink|sleep|(?:idle|dance|wave)\/(?:anim|[0-9]{1,2}))$/.test(s);
  const validStoreId = (store, id) => store === "characters" ? validCharKey(id) : validId(id);
  const text = (s, n = 180) => typeof s === "string" ? s.slice(0, n) : "";
  const obj = x => x && typeof x === "object" && !Array.isArray(x);
  const stateKeys = ["presets","routines","sleep","settings","shop","records","presetRun","stopwatch","routineRun","shownReward","startedDays","videos","stamps","kinds","routineReminders"];
  const settingsKeys = ["name","avatar","mascot","room","roomTheme","roomAccent","character","mainCharacter","partner","myCharacters","rooms","layers","positions","mascotPlace","daikonUnlocked","deerUnlocked","mocchanUnlocked","burgerUnlocked","jukenUnlocked","jukenMode","introduced","flipped","hiddenRoutineStamps"];
  const select = (o, fields) => Object.fromEntries(fields.filter(f => Object.hasOwn(o, f)).map(f => [f,o[f]]));
  function sanitize(o) {
    if (Array.isArray(o)) return o.map(sanitize);
    if (!obj(o)) return o;
    return Object.fromEntries(Object.entries(o).filter(([k]) => !/^(?:__proto__|constructor|prototype)$|secret|token|password|credential|location|api.?key|oauth|session/i.test(k)).map(([k,v]) => [k,sanitize(v)]));
  }
  function localValue(key, raw) {
    if (typeof raw !== "string" || raw.length > 5 * 1024 * 1024) throw Error("設定データが大きすぎます");
    const value = JSON.parse(raw);
    if (!obj(value)) throw Error("設定の形式が違います");
    if (key === keys[2]) return JSON.stringify(sanitize(value));
    if (key === keys[1]) return JSON.stringify(sanitize(select(value,["enabled","selected","volume","mode","lists","listId"])));
    if (!Array.isArray(value.routines) || !Array.isArray(value.presets) || !obj(value.settings) ||
        !obj(value.shop) || !Array.isArray(value.records)) throw Error("おへやデータの形式が違います");
    if ([...value.routines, ...value.presets, ...value.records, ...(Array.isArray(value.videos) ? value.videos : [])].some(x=>!obj(x)||!validId(x.id))) throw Error("IDの形式が違います");
    const state = select(value,stateKeys);
    state.settings = select(value.settings,settingsKeys);
    return JSON.stringify(sanitize(state));
  }
  function access(key, write, fn) {
    const c = config[key];
    return new Promise((resolve,reject) => {
      const op = indexedDB.open(c.db,1);
      op.onblocked = () => reject(Error("別の画面でデータを開いています"));
      op.onerror = () => reject(op.error);
      op.onupgradeneeded = () => op.result.createObjectStore(c.store,c.keyPath ? {keyPath:c.keyPath} : undefined);
      op.onsuccess = () => {
        const db = op.result;
        const tx = db.transaction(c.store,write?"readwrite":"readonly");
        let out;
        try { out = fn(tx.objectStore(c.store)); } catch (e) { tx.abort(); reject(e); }
        tx.oncomplete = () => { db.close(); resolve(out()); };
        tx.onabort = () => { db.close(); reject(tx.error || Error("保存できませんでした")); };
      };
    });
  }
  const rows = key => access(key,false,s => { const ids=s.getAllKeys(), vals=s.getAll(); return () => ids.result.map((id,i)=>[id,vals.result[i]]); });
  const write = (key, pairs) => access(key,true,s => { s.clear(); for (const [id,v] of pairs) key==="tracks"?s.put(v):s.put(v,id); return ()=>null; });
  const base64 = file => new Promise((resolve,reject) => {
    const reader=new FileReader(); reader.onerror=()=>reject(reader.error); reader.onload=()=>resolve(String(reader.result).split(",",2)[1]); reader.readAsDataURL(file);
  });
  async function exportFile() {
    const data={format,version:1,local:{},media:[],omitted:[]};
    const exactProfile=profile(); if(exactProfile)data.profile=exactProfile;
    // 箱庭の間取りの追加分と内装。別の欄に入れるので、前の版で読んでも、じゃまをしない
    const rooms=globalThis.hakoniwaRooms; if(rooms&&localStorage.getItem(rooms.KEY)!==null)data.hakoniwaRooms=rooms.load(localStorage);
    let budget=max-1024*1024;
    for (const k of keys) {
      const raw=localStorage.getItem(k);
      if (raw!==null) { data.local[k]=localValue(k,raw); budget-=new TextEncoder().encode(data.local[k]).length*2; }
    }
    for (const store of Object.keys(config)) {
      for (const [id,value] of await rows(store)) {
        const blob=store==="tracks"?value?.blob:value, name=text(value?.name)||text(id);
        if (!validStoreId(store, id) || !(blob instanceof Blob) || !blob.size || blob.size*1.34+1024>budget) {
          data.omitted.push({store,id:text(id),name,reason:"容量または形式のため未移行"}); continue;
        }
        const encoded=await base64(blob); budget-=encoded.length+1024;
        data.media.push({store,id,name,type:blob.type,modified:blob.lastModified||0,meta:store==="tracks"?{kind:value.kind==="video"?"video":"audio",album:text(value.album)}:{},base64:encoded});
      }
    }
    const f=new File([JSON.stringify(data)],"usapon-room-transfer.txt",{type:"text/plain"});
    if(f.size>max) throw Error("設定データが移行上限を超えました");
    return f;
  }
  async function restore(raw) {
    if (typeof raw!=="string" || new TextEncoder().encode(raw).length>max) throw Error("引っ越しデータが大きすぎます");
    const d=JSON.parse(raw);
    if (!obj(d)||d.format!==format||d.version!==1||!obj(d.local)||!Array.isArray(d.media)||!Array.isArray(d.omitted)||
        d.media.length>2000||d.omitted.length>2000) throw Error("うさぽんルームの引っ越しデータを選んでください");
    if(Object.hasOwn(d,"profile")&&!validProfile(d.profile))throw Error("時計の利用者IDが正しくありません");
    if(d.profile&&profile()&&profile()!==d.profile)throw Error("別の利用者の時計データです。今の登録とデータは変更していません。");
    const local=Object.entries(d.local).map(([k,v])=>{if(!keys.includes(k))throw Error("移行対象外のデータです");return [k,localValue(k,v)];});
    const additions={tracks:new Map(),videos:new Map(),characters:new Map()};
    for(const m of d.media) {
      const mimeOk = m.store === "characters"
        ? /^image\/(?:webp|png|gif|jpeg)$/i.test(m.type)
        : (m.type==="" || /^(?:audio|video)\/[a-z0-9.+-]+$/i.test(m.type));
      if(!obj(m)||!Object.hasOwn(additions,m.store)||!validStoreId(m.store,m.id)||additions[m.store].has(m.id)||
         typeof m.base64!=="string"||typeof m.type!=="string"||!mimeOk) throw Error("動画・BGMの形式が違います");
      const binary=atob(m.base64);
      const content=new Uint8Array(binary.length);
      for(let i=0;i<content.length;i++)content[i]=binary.charCodeAt(i);
      const blob=new File([content],text(m.name)||m.id,{type:m.type,lastModified:Number.isFinite(m.modified)?m.modified:0});
      additions[m.store].set(m.id,m.store==="tracks"?{id:m.id,name:blob.name,kind:m.meta?.kind==="video"?"video":"audio",album:text(m.meta?.album),blob}:blob);
    }
    if(Object.hasOwn(d,"hakoniwaRooms")&&!obj(d.hakoniwaRooms))throw Error("箱庭のお部屋の形式が違います");
    const omitted=d.omitted.map(m=>text(m?.name)||"名前不明");
    const prev=Object.fromEntries(await Promise.all(Object.keys(config).map(async k=>[k,await rows(k)])));
    const prior=local.map(([k])=>[k,localStorage.getItem(k)]);
    if(d.profile)prior.push([profileKey,localStorage.getItem(profileKey)]);
    const houses=globalThis.hakoniwaRooms;
    if(houses&&d.hakoniwaRooms)prior.push([houses.KEY,localStorage.getItem(houses.KEY)]);
    const applied=[];
    try{
      for(const k of Object.keys(additions)) {
        if(!additions[k].size)continue;
        await write(k,[...new Map([...prev[k],...additions[k]])]); applied.push(k);
      }
      for(const [k,v] of local) {
        if(k!==keys[0]||!localStorage.getItem(k)){localStorage.setItem(k,v);continue;}
        const priorState=localStorage.getItem(k);
        const unsentCatalog=JSON.parse(priorState)?.clockCatalogDirty===true;
        const target=JSON.parse(localValue(k,priorState)), source=JSON.parse(v);
        for(const field of ["records","routines","presets","videos"]) if(Array.isArray(target[field])&&Array.isArray(source[field])) {
          const retained=new Map(target[field].map(x=>[x.id,x]));
          const holdArchive=field==="routines"||field==="presets";
          for(const row of source[field]){
            const saved=retained.get(row.id);
            // A Chrome transfer has no archive flag; never silently revive one or overwrite its stored settings.
            if(holdArchive&&saved?.archived===true)continue;
            retained.set(row.id,row);
          }
          source[field]=[...retained.values()];
        }
        // 交換した箱庭のお部屋と小物は、どちらの端末の分も残す
        if(houses&&obj(source.shop)&&Array.isArray(target.shop?.owned)) {
          const keep=target.shop.owned.filter(x=>typeof x==="string"&&(houses.owned([x]).length||(x.startsWith("hako-")&&Object.hasOwn(houses.GOODS,x.slice(5)))));
          source.shop.owned=[...new Set([...(Array.isArray(source.shop.owned)?source.shop.owned:[]),...keep])];
        }
        if(unsentCatalog) source.clockCatalogDirty=true;
        localStorage.setItem(k,JSON.stringify({...target,...source}));
      }
      if(houses&&d.hakoniwaRooms&&!houses.save(localStorage,houses.merge(houses.load(localStorage),d.hakoniwaRooms)))throw Error("箱庭のお部屋を保存できませんでした");
      if(d.profile)localStorage.setItem(profileKey,d.profile);
    }catch(e){
      const rolled=await Promise.allSettled(applied.map(k=>write(k,prev[k])));
      try { for(const [k,v] of prior)v===null?localStorage.removeItem(k):localStorage.setItem(k,v); }
      catch { throw Error("元の設定を完全に戻せませんでした。Chromeのデータは変えていません"); }
      if(rolled.some(x=>x.status==="rejected"))throw Error("元の動画を完全に戻せませんでした。Chromeのデータは変えていません");
      throw e;
    }
    return omitted;
  }
  return {exportFile,restore,profile,validProfile};
})();
