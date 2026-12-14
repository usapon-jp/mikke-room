import {encode,asRecord} from './watch-adapter.js';
const fail=(b,m='受け取ったデータを確認してください')=>{if(!b)throw Error(m)};
const peerKey=(a)=>a.device+':'+a.profile;
const keyFor=a=>peerKey(a)+':'+a.version;
export const stepAliasKey=(id,i)=>JSON.stringify([id,i]);
export const dateKey=at=>{const d=new Date(at);return [d.getFullYear(),d.getMonth()+1,d.getDate()].join('-')};
const snapshotFor=(state,meta,ids,names={},timers=[],decor=false)=>{
 fail(Array.isArray(ids)&&ids.length&&new Set(ids).size===ids.length,'重複なしでセットを選んでね');
 const sources=ids.map(id=>{const matches=state.routines.filter(r=>r.id===id);fail(matches.length===1,'セットが変更されました。もう一度選んでね');return matches[0]});
 const alias=(id,i,original)=>{const k=stepAliasKey(id,i);return Object.hasOwn(names,k)&&names[k]!==''?names[k]:original};
 const sets=sources.map(set=>({id:set.id,name:set.name,steps:set.steps.map(s=>({name:s.name,minutes:s.minutes,auto:!!s.auto,video:!!s.video}))}));
 const wire=sets.map(set=>({name:alias(set.id,-1,set.name),steps:set.steps.map((s,i)=>({...s,name:alias(set.id,i,s.name)}))}));
 return { ...meta, sets,timers,decor, payload:encode(meta,wire,timers), status:'staged' };
};
export function makeStore({storage,lock,now=Date.now,key,initial}) {
 const read=()=>{const json=storage.getItem(key);if(json===null)return initial(); const s=JSON.parse(json);fail(Array.isArray(s.routines)&&Array.isArray(s.records)&&s.watch?.byKey&&s.watch?.receipts&&s.watch?.active,'試験データを開けません');return s;};
 const write=fn=>{fail(typeof lock==='function','排他保存を使えないため変更しません');return lock(key,()=>{const result=fn(read());if(result.next)storage.setItem(key,JSON.stringify(result.next));return result.value})};
 const stage=(peer,ids,aliases,timers,decor)=>write(s=>{
   const version=s.watch.next, row=snapshotFor(s,{device:peer.device,profile:peer.profile,version},ids,aliases,timers,decor);
   const k=keyFor(row);
   // Stage only after checking the installed version and draining outstanding results.
   const history=Object.fromEntries(Object.entries(s.watch.byKey).filter(([,v])=>v.status==='installed').sort((a,b)=>b[1].version-a[1].version).slice(0,3));
   return {next:{...s,watch:{...s.watch,next:version+1,byKey:{...history,[k]:row}}},value:{version,payload:row.payload}};
 });
 const ackInstall=(peer,version,echo)=>write(s=>{
   const k=keyFor({...peer,version}),row=s.watch.byKey[k], current=s.watch.active[peerKey(peer)]??0;
   fail(row&&row.payload===echo,'時計からの確認が一致しません');
   if(row.status==='installed')return {value:'already'};
   fail(version>current,'古い版は入れ直しません');
   return {next:{...s,watch:{...s.watch,byKey:{...s.watch.byKey,[k]:{...row,status:'installed'}},active:{...s.watch.active,[peerKey(peer)]:version}}},value:'installed'};
 });
 const accept=(peer,r)=>write(s=>{
   fail(r&&peer.device===r.device&&peer.profile===r.profile,'時計または利用者が違います');
   fail(Number.isSafeInteger(r.at)&&r.at>=1577836800000&&r.at<=now()+300000,'終了日時を確認してください');
   fail(!/^0{32}$/.test(r.runId),'実行番号が無効です');
   const k=keyFor(r), row=s.watch.byKey[k];fail(row?.status==='installed','確認済みの版がありません');
   const entry=asRecord(row,r,1);
   const id='watch:'+r.device+':'+r.runId;
   const signature=JSON.stringify([r.profile,r.version,r.which,r.completed,r.at,r.skipped,r.elapsedMs]);
   if(Object.hasOwn(s.watch.receipts,id)){fail(s.watch.receipts[id].signature===signature,'同じ実行番号の内容が一致しません');return {value:'already'};}
   fail(!s.records.some(x=>x.id===id),'既存の記録と重複しています');
   let next={...s,watch:{...s.watch,receipts:{...s.watch.receipts,[id]:{device:r.device,profile:r.profile,version:r.version,runId:r.runId,signature}}}};
   if(entry){
     const day=dateKey(entry.at);
     const stamps=new Set(s.stamps?.[day]??[]);
     stamps.add('r:'+entry.routineId);for(const step of entry.completedSteps)stamps.add('s:'+step.name.trim());
     Object.assign(next,{records:[...s.records,entry],stamps:{...s.stamps,[day]:[...stamps]}});
   }
   return {next,value:entry?'accepted':'no-record'};
 });
 const remove=(peer,id)=>write(s=>{
   fail(typeof id==='string'&&id.startsWith('watch:'+peer.device+':'),'この記録は削除できません');
   const saved=s.watch.receipts[id];
   fail(saved&&saved.profile===peer.profile,'この利用者の記録ではありません');
   // Mikkeの履歴削除と同じ：付けたスタンプは別管理。受領票を残して復活を防ぐ。
   return {next:{...s,records:s.records.filter(x=>x.id!==id)},value:'removed'};
 });
 return {read,stage,ackInstall,accept,remove};
}
