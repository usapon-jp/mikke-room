import {makeStore} from './watch-store.js';
const service='6515c90a-61fe-418a-aee4-d9c3416ba801';
const hex=b=>Array.from(b,v=>v.toString(16).padStart(2,'0')).join('');
const uuid=b=>hex(b).replace(/^(.{8})(.{4})(.{4})(.{4})(.*)$/,'$1-$2-$3-$4-$5');
const raw=s=>Uint8Array.from(s.replaceAll('-','').match(/../g),v=>parseInt(v,16));
const le=n=>[n&255,n>>8&255];
export async function transfer(room,ids,aliases,notice,timers=[],picture=null,phase=()=>{}){
 if(!navigator.bluetooth||!navigator.locks)throw Error('AndroidのChromeでミッケを開いてください。');
 phase('choose');
 const dev=await navigator.bluetooth.requestDevice({filters:[{services:[service]}]});
 phase('connect');
 return navigator.locks.request('mikke-watch-transfer',{ifAvailable:true},async lock=>{
  if(!lock)throw Object.assign(Error('別の画面で同期しています。'),{code:'WATCH_BUSY'});
  const server=dev.gatt;
  try{
   notice('時計とスマホで番号を確認してください。');
   await server.connect();
   const svc=await server.getPrimaryService(service);
   const chr=await svc.getCharacteristic(service.slice(0,-2)+'19');
   const send=(...v)=>chr.writeValueWithResponse(Uint8Array.from(v));
   const read=async()=>{const v=await chr.readValue();if(v.byteLength!==20)throw Error('時計の応答を確認できません。');return v};
   let first;
   for(let i=0;i<50;i++){
    try{first=await read();break}catch(e){if(!server.connected||i===49)throw e;await new Promise(r=>setTimeout(r,350))}
   }
   const device=uuid(new Uint8Array(first.buffer,first.byteOffset,16));
   const state=room.state();
   if(state.watch&&device!==state.watch.device)throw Object.assign(Error('前回と違う時計です。設定は変更していません。'),{code:'WATCH_WRONG_DEVICE'});
   const profile=state.watch?.profile??crypto.randomUUID();
   const peer={device,profile};
   const storage={getItem:()=>JSON.stringify({...room.state(),watch:room.state().watch??{...peer,next:1,byKey:{},active:{},receipts:{}}}),
    setItem:(_,text)=>room.update(JSON.parse(text))};
   const store=makeStore({storage,lock:(_,work)=>work(),key:'watch'});
   await send(1,...raw(profile));
   const tm=new DataView(new ArrayBuffer(8));tm.setBigInt64(0,BigInt(Date.now()),true);
   await send(2,...new Uint8Array(tm.buffer));
   const current=(await read()).getUint32(0,true);
   if(current){
    const row=store.read().watch.byKey[device+':'+profile+':'+current];
    if(!row)throw Error('時計に対応する元のセットがこのブラウザにありません。');
    await store.ackInstall(peer,current,row.payload);
   }
   phase('receive');notice('時計の記録を取り込んでいます…');
   let count=0;
   for(let i=0;i<=16;i++){
    await send(3);const length=(await read()).getUint16(0,true);if(!length)break;
    if(length>1024||i===16)throw Error('記録のサイズを確認してください。');
    let data='';
    for(let pos=0;pos<length;pos+=20){
     await send(4,...le(pos));const v=await read();
     data+=String.fromCharCode(...new Uint8Array(v.buffer,v.byteOffset,Math.min(20,length-pos)));
    }
    const result=JSON.parse(data);
    const ok=await store.accept(peer,result);
    if(ok==='accepted')count++;
    await send(5,...raw(result.runId));
   }
   if(!ids.length&&!timers.length&&!picture)return {count,installed:0};
   const {version,payload}=await store.stage(peer,ids,aliases,timers,!!picture);
   const json=new TextEncoder().encode(payload);
   const bytes=new Uint8Array(json.length+2+(picture?.length||0));
   bytes.set(le(json.length));bytes.set(json,2);if(picture)bytes.set(picture,json.length+2);
   const stride=Math.max(20,Math.min(200,first.getUint8(16)))-3;
   phase('send');await send(6,...le(bytes.length));
   for(let pos=0;pos<bytes.length;pos+=stride){
    await send(7,...le(pos),...bytes.slice(pos,pos+stride));
    notice('時計に送っています　'+Math.min(99,Math.round((pos+stride)*100/bytes.length))+'%');
   }
   phase('commit');await send(8);
   if((await read()).getUint32(0,true)!==version)throw Error('時計の保存を確認できません。もう一度同期してください。');
   await store.ackInstall(peer,version,payload);
   return {count,installed:ids.length};
  }finally{if(server.connected)server.disconnect()}
 });
}
