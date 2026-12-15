import {connectionHint} from './watch-try-1215-flow.js';
import {makeBackdrop} from './watch-room.js';
import {transfer} from './watch-try-1215-ble.js';
import {stepAliasKey} from './watch-store.js';
const dialog=document.createElement('dialog');
dialog.id='mkw';dialog.setAttribute('aria-labelledby','mkw-title');document.body.append(dialog);
const $=s=>dialog.querySelector(s);
let busy=false;
dialog.oncancel=e=>{if(busy)e.preventDefault()};
const clean=s=>s.replace(/[\x00-\x1f\x7f-\x9f\u00ad\u061c\u200b-\u200f\u2028-\u202e\u2060-\u206f\ud800-\uf8ff\ufeff\ufff0-\uffff]/g,'').trim();
export function openSync(room){
 const {routines,watch,presets}=room.state();
 const k=watch&&watch.device+':'+watch.profile;
 const saved=watch?.byKey[k+':'+watch.active[k]];
 const picked=saved?.sets.map(s=>s.id)??[];
 dialog.innerHTML=`<header><span class="ohagi"><img src="assets/sq-ohagi.png" alt=""></span><div><small>おはぎ時計</small><h2 id="mkw-title">時計に入れる</h2></div><button aria-label="閉じる">×</button></header>
 <section><nav><button data-panel="r">ルーティン</button><button data-panel="t">タイマー</button><button data-panel="d">おへや</button></nav>
 <div class="panel r"><div class="summary"><strong>ルーティンを選ぶ</strong><output></output></div>
 <div class="sets"></div>
 <p class="note">1セット16項目まで。動画はスマホで再生します。</p></div>
 <div class="panel t" hidden><div class="summary"><strong>タイマーを選ぶ</strong><span id="mkw-count"></span></div><div class="sets timers"></div><p class="note">集中は180分、休憩は60分まで。タイマーの記録は時計に残ります。</p></div>
 <div class="panel d" hidden><label><input id="mkw-decor" type="checkbox">今のおへやを時計に入れる</label><div class="picture"></div><p class="note">壁や家具を昼の背景として送ります。おはぎは時計で動きます。チェックを外して送ると、元の時計の部屋に戻ります。</p></div>
 <p class="note">3つのタブで選んだ内容に入れ替えます。ミッケの元データは残ります。</p>
 <div class="guide" id="mkw-connect-guide" style="display:grid;gap:.35rem">
   <b>時計の「ルーティン」で「スマホを接続」</b>
   <span>時計に「スマホから接続してね」が出たら、画面を開いたまま下のボタンへ。</span>
   <small>QRは使いません。番号が出たときは、時計とスマホで同じ番号か確認してください。</small>
 </div></section>
 <footer><div role="status" aria-live="polite"></div>
 <div id="mkw-recovery" hidden style="padding:.6rem 0"><strong></strong><p style="margin:.25rem 0 .55rem"></p><button type="button" class="retry" hidden>もう一度、時計を探す</button><button type="button" class="back-choices" style="margin-left:.35rem">操作に戻る</button></div>
 <button class="push">選んだ内容を時計に送る</button><button class="pull">ルーティンの記録だけ取り込む</button></footer>`;
 const push=$('.push'),pull=$('.pull'),close=$('header button'),status=$('[role=status]');
 const recovery=$('#mkw-recovery'),retry=$('.retry');
 let retrySend=true;
 function showRecovery(h,send){
  retrySend=send;recovery.hidden=false;recovery.querySelector('strong').textContent=h.title;
  recovery.querySelector('p').textContent=h.next;retry.hidden=!h.retry;
  retry.disabled=send?push.disabled:pull.disabled;
  push.hidden=pull.hidden=true;
 }
 function resetRecovery(){recovery.hidden=true;push.hidden=pull.hidden=false;}
 const rows=routines.map(r=>{
  const row=document.createElement('div');
  row.innerHTML='<label><input type="checkbox"><span><b></b><small></small></span><strong></strong></label>';
  const check=row.querySelector('input');check.checked=picked.includes(r.id);
  row.querySelector('b').textContent=r.name;
  row.querySelector('small').textContent=r.steps.length+'項目'+(r.steps.some(s=>s.video)?' ・ 動画はスマホで':'');
  row.querySelector('strong').textContent=r.steps.reduce((a,s)=>a+Number(s.minutes),0)+'分';
  const fields=[];
  [r,...r.steps].forEach(({name},i)=>{
   const max=i?35:28;
   if(clean(name)===name&&name.length<=max&&name)return;
   const l=document.createElement('label'),input=document.createElement('input');
   l.className='alias';l.textContent=i?i+'番目の時計用の名前':'時計用の名前';
   input.maxLength=max;input.value=clean(name).slice(0,max).trim();l.append(input);row.append(l);
   fields.push({key:stepAliasKey(r.id,i-1),input});
  });
  $('.sets').append(row);return {r,check,row,fields};
 });
 const timers=presets.map(t=>{
   const div=document.createElement('div');
   div.innerHTML='<label><input type="checkbox"><span><b></b><small></small></span></label>';
   div.querySelector('b').textContent=t.name;
   div.querySelector('small').textContent=t.work+'分'+(t.rest?' ＋ 休憩'+t.rest+'分':'');
   const check=div.querySelector('input');check.checked=saved?.timers?.some(x=>x.id===t.id)??false;
   const short=clean(t.name).slice(0,28).trim();
   let rename;
   if(short!==t.name){
     const l=document.createElement('label');l.className='alias';l.textContent='時計用の名前';
     rename=document.createElement('input');rename.maxLength=28;rename.value=short;l.append(rename);div.append(l);
   }
   $('.timers').append(div);return {t,div,check,rename};
 });
 const chosenTimers=()=>timers.filter(x=>x.check.checked).map(({t,rename})=>({id:t.id,name:rename?rename.value.trim():t.name,work:t.work,rest:t.rest||0}));
 const decor=$('#mkw-decor');decor.checked=!!saved?.decor;
 let image=null,starting=false;
 const preview=$('.picture');
 function showTab(tab){
   for(const el of dialog.querySelectorAll('.panel'))el.hidden=!el.classList.contains(tab);
   for(const b of dialog.querySelectorAll('nav button'))b.setAttribute('aria-pressed',String(b.dataset.panel===tab));
   $('section').scrollTop=0;
   if(tab==='d')prepareImage();
 }
 async function prepareImage(){
   if(image||starting)return;
   starting=true;preview.textContent='おへやを準備中…';
   try{image=await makeBackdrop(room);preview.replaceChildren(image.canvas)}
   catch{preview.textContent='背景を読み込めません。もう一度開いてください。'}
   finally{starting=false;if(preview.isConnected)update()}
 }
 for(const b of dialog.querySelectorAll('nav button'))b.onclick=()=>showTab(b.dataset.panel);
 const selected=()=>rows.filter(x=>x.check.checked);
 function update(){
  const list=selected(),n=list.reduce((a,x)=>a+x.r.steps.length,0);
  $('output').textContent=list.length+' / 4 セット　'+n+' / 24 項目';
  for(const x of rows){x.row.classList.toggle('picked',x.check.checked);x.check.disabled=busy;for(const f of x.fields)f.input.disabled=busy;}
  const timerCount=chosenTimers().length;
  for(const x of timers){x.div.classList.toggle('picked',x.check.checked);x.check.disabled=busy;}
  for(const x of timers)if(x.input)x.input.disabled=busy;
  decor.disabled=busy;
  $('#mkw-count').textContent=timerCount+' / 8 件';
  const bad=timerCount>8||list.length>4||n>24||list.some(x=>x.r.steps.length>16||!x.r.steps.length);
  push.disabled=busy||(!list.length&&!timerCount&&!decor.checked)||(decor.checked&&!image)||bad;pull.disabled=close.disabled=busy;
  retry.disabled=retrySend?push.disabled:pull.disabled;
  if(!busy)status.textContent=bad?'セット数または項目数を減らしてください。':'ルーティン '+list.length+'件 ・ タイマー '+timerCount+'件 ・ 部屋 '+(decor.checked?'あり':'なし')+'';
 }
 async function sync(send){
  if(busy||(send?push.disabled:pull.disabled))return;
  resetRecovery();
  const list=send?selected():[],aliases={};
  for(const x of list)for(const f of x.fields){
   const value=f.input.value.trim();
   if(!value||value!==clean(value)){f.input.focus();status.textContent='時計用の名前を絵文字なしで入力してください。';return}
   aliases[f.key]=value;
  }
  busy=true;update();
  let stage='choose', outcome, hint;
  status.textContent='近くの時計を探しています。';
  try {
   const res=await transfer(room,list.map(x=>x.r.id),aliases,t=>status.textContent=t,send?chosenTimers():[],
     send&&decor.checked?image.bytes:null,s=>{stage=s});
   outcome=(send?res.installed+'セット・タイマー'+chosenTimers().length+'件を保存しました。':'')+'記録を'+res.count+'件取り込みました。';
  } catch(e){
   hint=connectionHint(stage,e);
  } finally {
   busy=false;update();status.textContent=outcome||'';
   if(hint)showRecovery(hint,send);
   room.refresh();
  }
 }
 dialog.onchange=update;close.onclick=()=>dialog.close();push.onclick=()=>sync(true);pull.onclick=()=>sync(false);
 retry.onclick=()=>sync(retrySend);
 $('.back-choices').onclick=()=>{resetRecovery();update()};
 update();dialog.showModal();dialog.scrollTop=0;
 showTab(document.querySelector('#timer-value')?'t':'r');
 if(decor.checked)prepareImage();
}
