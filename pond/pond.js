'use strict';
(()=>{
const catalog=[{"id":"chibi-fish","name":"ちびざかな","weight":14,"minMm":80,"maxMm":160,"description":"大きな夢は、いつか池を一周すること。","catchBounds":[34,90,316,292],"plushBounds":[32,86,306,295]},{"id":"shiny-koi","name":"ぴかぴかコイ","weight":11,"minMm":180,"maxMm":340,"description":"朝いちばんに、おひさまでうろこをみがく。","catchBounds":[329,64,612,299],"plushBounds":[319,56,604,303]},{"id":"puka-jelly","name":"ぷかぷかクラゲ","weight":9,"minMm":120,"maxMm":240,"description":"おひるね中も、つい体がぷかぷか。","catchBounds":[643,57,905,315],"plushBounds":[643,54,901,317]},{"id":"old-boot","name":"ふるいながぐつ","weight":8,"minMm":220,"maxMm":280,"description":"「ここ、ぼくのおうち！」小さな声がした。","catchBounds":[953,61,1195,313],"plushBounds":[947,54,1196,309]},{"id":"yellow-star","name":"きいろいヒトデ","weight":8,"minMm":140,"maxMm":260,"description":"流れ星のまねっこで、池の底をすべっていく。","catchBounds":[30,351,306,604],"plushBounds":[21,342,285,602]},{"id":"red-crab","name":"あかいカニさん","weight":8,"minMm":150,"maxMm":280,"description":"いつもは横歩き。うれしいときは横とび。","catchBounds":[332,375,612,593],"plushBounds":[315,363,599,597]},{"id":"rainbow-fish","name":"にじいろフィッシュ","weight":3,"minMm":260,"maxMm":480,"description":"雨あがりの空に、しっぽで虹をかける。","catchBounds":[625,349,923,598],"plushBounds":[619,343,916,602]},{"id":"peach-pearl","name":"ももいろパール","weight":5,"minMm":65,"maxMm":125,"description":"はずかしいと、貝の中からほっぺだけのぞく。","catchBounds":[946,354,1226,610],"plushBounds":[941,344,1231,611]},{"id":"mint-puffer","name":"まんまるフグ","weight":8,"minMm":90,"maxMm":220,"description":"ほめると、ぷくっと得意顔。","catchBounds":[23,647,308,888],"plushBounds":[16,635,297,887]},{"id":"wink-octopus","name":"ウインクたこ","weight":7,"minMm":90,"maxMm":260,"description":"目が合ったら、ウインクを返してあげてね。","catchBounds":[333,647,607,891],"plushBounds":[321,638,597,891]},{"id":"little-turtle","name":"みどりのこがめ","weight":7,"minMm":65,"maxMm":180,"description":"すいれんの葉っぱが、お気に入りの船。","catchBounds":[627,666,919,880],"plushBounds":[620,660,913,882]},{"id":"nap-otter","name":"おひるねラッコ","weight":5,"minMm":330,"maxMm":620,"description":"だいじな貝をぎゅっとしたまま、すやすや。","catchBounds":[940,642,1234,889],"plushBounds":[938,635,1237,891]},{"id":"little-king","name":"おうさまタツノコ","weight":3,"minMm":45,"maxMm":98,"description":"王冠の中に、小さな宝物をかくしている。","catchBounds":[60,921,263,1220],"plushBounds":[43,907,265,1224]},{"id":"starry-whale","name":"ほしぞらくじら","weight":1,"minMm":4200,"maxMm":8800,"description":"この池の底は、夜空につながってたみたい。","catchBounds":[310,932,615,1204],"plushBounds":[290,922,594,1203]},{"id":"sakura-axolotl","name":"さくらウーパー","weight":2,"minMm":130,"maxMm":245,"description":"春がくると、ほっぺの横に桜が咲くよ。","catchBounds":[626,959,907,1206],"plushBounds":[604,949,903,1210]},{"id":"moon-betta","name":"つきあかりベタ","weight":1,"minMm":55,"maxMm":105,"description":"三日月をひとつ、ひれにのせて泳ぐ。","catchBounds":[931,926,1236,1215],"plushBounds":[924,918,1236,1217]}];
const $=id=>document.getElementById(id), $$=(selector,root=document)=>Array.from(root.querySelectorAll(selector));
const pen={
water:'<path d="M2 15q2.5 -3 5 0t5 0t5 0t5 0M2 20q2.5 -3 5 0t5 0t5 0t5 0"/><circle cx="12" cy="9" r="4"/><path d="M12 2v3M8 9h8"/>',
book:'<path d="M12 6Q7 3 2 5v14q6-2 10 1 4-3 10-1V5Q17 3 12 6v14M6 9l2 .25m8 0L18 9M6 13l2 .25m8 0L18 13"/>',
room:'<path d="M2 11 12 3 22 11M5 9v11h5v-6h4v6h5V9"/>',
help:'<circle cx="12" cy="12" r="9.5"/><path d="M9 9a3 3 0 1 1 4 2.8c-.9.3-1 1.3-1 2.1m0 3h.01" stroke-width="2.3"/>',
pause:'<path d="M8 5v14M16 5v14" stroke-width="4.5"/>',
close:'<path d="M6 6l12 12M18 6 6 18"/>',
check:'<path stroke-width="3" d="M5 12l5 5L20 7"/>',
down:'<path d="M5 9l7 7 7-7"/>',
next:'<path d="M3 12h18M14 5l7 7-7 7"/>',
up:'<path d="m5 11 7-7 7 7M12 4v16"/>',
heart:'<path d="M12 21C4 15 2 12 2 8a5.4 5.4 0 0 1 10-2.5A5.4 5.4 0 0 1 22 8c0 4-2 7-10 13Z"/>'
};
const icon=k=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9" aria-hidden="true">'+pen[k]+'</svg>';
$$('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
const palette=[['しろ','#fffdf6'],['さくら','#ffc4d5'],['そら','#b7defa'],['よもぎ','#cbe7b0'],['きいろ','#ffe495'],['ふじ','#dacbf1']];
const friends=['ころん','鹿の子'];
const fileKey='usapon-pond-v1';
const q=new URLSearchParams(location.search),app=()=>{try{return parent!==window&&parent.hakoniwaMode||null}catch{return null}};
const tones={white:0,sakura:1,sora:2,yomogi:3,kiiro:4,fuji:5};
const valid=i=>Number.isInteger(i)&&i>=0&&i<catalog.length;
const choice=(i,arr)=>Number.isInteger(i)&&arr[i] ? i : 0;
function empty(){return {color:0,friend:0,rooms:[null,null],shelves:[[],[]],entries:catalog.map(()=>({count:0,max:0,doll:false}))}}
let data=empty(),storage=true;
/* とくべつな子：番号 = もとの子 + 16×種類（1=ビッグ 2=色ちがい 3=両方）。もとの図鑑の記録とは別の場所に残す */
const moreKey=fileKey+'-more',KINDS=['','ビッグ','色ちがい','ビッグ色ちがい'],more={};
try{const got=JSON.parse(localStorage.getItem(moreKey)||'null')?.got||{};
 for(let n=16;n<64;n++){const e=got[n];if(Number.isSafeInteger(e?.count)&&e.count>0&&Number.isSafeInteger(e.max)&&e.max>0)more[n]={count:e.count,max:e.max,doll:e.doll===true}}
}catch{}
const fullName=n=>(n>>4?KINDS[n>>4]+'・':'')+catalog[n&15].name;
const entry=n=>n<16?data.entries[n]:more[n]||{count:0,max:0,doll:false};
const biggest=i=>Math.max(...[0,1,2,3].map(k=>entry(i+k*16).max));
/* どの子がかかるか（pick）とは別に決める。めずらしい子ほど、とくべつな子になりやすい */
const chance=w=>w===1?.3:w<=3?.15:.08;
const special=w=>(Math.random()<chance(w)?1:0)+(Math.random()<chance(w)?2:0);
function volatile(){storage=false;$('saveInfo').textContent='閉じるまで遊べるよ。今は記録が残らないみたい。'}
try{
 const raw=JSON.parse(localStorage.getItem(fileKey)||'null');
 if(raw){
  data.color=choice(raw.color,palette);data.friend=choice(raw.friend,friends);
  if(Array.isArray(raw.entries))raw.entries.slice(0,catalog.length).forEach((e,i)=>{
   const {minMm,maxMm}=catalog[i];
   if(Number.isSafeInteger(e?.count)&&e.count>0&&Number.isInteger(e.max)&&e.max>=minMm&&e.max<=maxMm)
      data.entries[i]={count:e.count,max:e.max,doll:e.doll===true};
  });
  data.rooms=data.rooms.map((_,i)=>valid(raw.rooms?.[i])&&data.entries[raw.rooms[i]].doll ? raw.rooms[i] : null);
  data.shelves=data.shelves.map((_,i)=>Array.isArray(raw.shelves?.[i])?[...new Set(raw.shelves[i].filter(n=>valid(n)&&data.entries[n].doll&&n!==data.rooms[i]))].slice(0,2):[]);
 }
}catch{volatile()}
data.color=choice(tones[q.get('c')],palette);data.friend=q.get('who')==='deer'?1:0;
function save(){if(storage)try{{localStorage.setItem(fileKey,JSON.stringify(data));if(Object.keys(more).length)localStorage.setItem(moreKey,JSON.stringify({v:1,got:more}))}}catch{volatile()}}
const media=matchMedia('(max-width:760px)');
let page='pond',side='book',plushMode=false,trial=null,stage='ready',round=null;
const points=()=>data.entries.filter(r=>r.count>0).length;
const toys=()=>data.entries.map((e,i)=>e.doll?i:null).filter(valid);
const lengthText=mm=>mm>=1000?(mm/1000).toFixed(2)+' m':(mm/10).toFixed(1)+' cm';
function piece(id,stuffed=false){
 const i=id&15,iro=id&32?'2':'';
 const [l,t,r,b]=stuffed?catalog[i].plushBounds:catalog[i].catchBounds;
 const w=r-l+9,h=b-t+9,n=Math.max(w,h),ratio=n=>n*100+'%';
 const style='width:'+ratio(w/n)+';height:'+ratio(h/n)+';background-size:'+ratio(1254/w)+' '+ratio(1254/h)+';background-position:'+ratio((l-4)/(1254-w))+' '+ratio((t-4)/(1254-h));
 return '<span class="piece" aria-hidden="true"><i class="'+(stuffed?'plush':'fish')+iro+'" style="'+style+'"></i></span>';
}
function character(who=data.friend,c=data.color,happy=false,blink=true){
 let a=who?'deer':'koron tone'+c,face=who?'deerOpen':happy?'kHappy':'kOpen';
 return '<span class="char '+a+'" aria-hidden="true"><i class="'+face+(blink&&!happy?' open':'')+'"></i>'+(blink&&!happy?'<i class="shut '+(who?'deerShut':'kShut')+'"></i>':'')+'</span>';
}
$('emblem').innerHTML=piece(13);
function renderFriends(){
 $$('[data-friend]').forEach((e,i)=>{
  e.setAttribute('aria-pressed',String(i===data.friend));
  e.querySelector('.portrait').innerHTML=character(i,data.color,false,false);
 });
 $('colors').hidden=!!data.friend;
 $('chip').style.backgroundColor=palette[data.color][1];$('colorname').textContent=palette[data.color][0];
 $('colors').setAttribute('aria-label','ころんの色をかえる　今は'+palette[data.color][0]);
 $('player').classList.toggle('bambi',!!data.friend);
 $('player').innerHTML=character(data.friend,data.color,stage==='caught');
 $('player').setAttribute('role','img');$('player').setAttribute('aria-label',friends[data.friend]);
}
function nav(){
 document.body.dataset.page=page;document.body.dataset.side=side;
 $('book').hidden=side!=='book';$('room').hidden=side!=='room';
 const target=media.matches?page:side;
 $$('[data-to]').forEach(el=>{if(el.dataset.to===target)el.setAttribute('aria-current','page');else el.removeAttribute('aria-current')});
}
function go(to){
 if(to!=='pond'&&media.matches)pause();
 if(to!=='pond')side=to;
 if(to==='book')trial=null;
 page=to;nav();renderRoom();renderBook();
 if(media.matches)window.scrollTo(0,0);
}
media.addEventListener('change',()=>{if(media.matches&&page!=='pond')pause();nav()});
$$('[data-to]').forEach(el=>el.onclick=()=>go(el.dataset.to));
$$('[data-friend]').forEach((el,i)=>el.onclick=()=>{
 if(i===data.friend)return;
 if(busy())pause();
 data.friend=i;save();renderFriends();renderRoom();
});
function renderBook(){
 const num=plushMode?toys().length:points();
 $('score').textContent=num;$('unit').textContent=plushMode?'ぬいぐるみ':'つれた種類';
 $('collection').setAttribute('aria-pressed',String(plushMode));
 $('collection').innerHTML=plushMode?piece(0)+'ずかんに戻る':piece(11,true)+'ぬいぐるみ';
 $('bookhint').textContent=num===16?(plushMode?'16種類のぬいぐるみがそろったよ！':'全員に会えたね！ 次は「ビッグ」と「色ちがい」！'):'釣れた子は、ぬいぐるみにしておへやに飾れるよ。';
 const found=Object.keys(more).length;if(found)$('bookhint').innerHTML+='<br>とくべつな子　'+found+' / 48';
 $('grid').innerHTML=catalog.map((item,i)=>{
  const got=plushMode?data.entries[i].doll:data.entries[i].count>0;
  const label=item.name+(plushMode?'のぬいぐるみ':'')+(got?'　あつめたよ':'　まだ会えていないよ')+(item.weight<=3?'　レア':'');
  return '<button class="cell'+(item.weight===1?' super':'')+'" data-id="'+i+'" data-got="'+got+'" aria-label="'+label+'" title="'+item.name+'">'+
   '<span class="idx">'+String(i+1).padStart(2,'0')+'</span>'+piece(i,plushMode)+(item.weight<=3?'<span class="star" aria-hidden="true">'+(item.weight===1?'✦':'☆')+'</span>':'')+
   (more[i+16]||more[i+48]?'<span class="sp spBig" aria-label="ビッグ">大</span>':'')+(more[i+32]||more[i+48]?'<span class="sp spIro" aria-label="色ちがい"></span>':'')+
   (got?'<span class="check">'+icon('check')+'</span>':'')+'</button>';
 }).join('');
}
$('collection').onclick=()=>{plushMode=!plushMode;renderBook()};
$('grid').onclick=e=>{const tile=e.target.closest('[data-id]');if(tile)showCatch(+tile.dataset.id)};
function showColor(){
 show('<small>ころんの着せ替え</small><h2 id="popTitle">どの色にする？</h2><div class="swatches">'+
 palette.map(([name],i)=>'<button data-color="'+i+'" aria-pressed="'+(i===data.color)+'">'+character(0,i,i===data.color,false)+name+'</button>').join('')+
 '</div><p class="help">池とおへやの両方で、同じ色になるよ。</p>');
}
$('colors').onclick=showColor;
function putOnFloor(i){
 const k=data.friend;
 data.shelves[k]=[data.rooms[k],...data.shelves[k]].filter(n=>valid(n)&&n!==i).slice(0,2);
 data.rooms[k]=i;
}
function renderRoom(){
 const id=valid(trial)?trial:data.rooms[data.friend],trying=valid(trial),item=catalog[id];
 const others=data.shelves[data.friend].filter(v=>v!==id);
 const title=friends[data.friend]+'のおへや';
 $('resident').classList.toggle('bambi',!!data.friend);
 $('resident').innerHTML='<span class="roomShadow"></span>'+character(data.friend,data.color,!!item);
 $('roomTag').textContent=title+(trying?'　おためし':'');
 $('display').innerHTML=(item?'<div class="displayToy '+(id===13?'big':'')+'" role="img" aria-label="'+item.name+'のぬいぐるみ">'+piece(id,true)+'</div>':'')+
 others.map((v,n)=>'<span class="shelf piece '+(n?'low':'')+'" role="img" aria-label="'+catalog[v].name+'のぬいぐるみ">'+piece(v,true)+'</span>').join('');
 const label=item?item.name+(id===13?'のだきまくら':'のぬいぐるみ'):'どの子といっしょに暮らす？';
 let info=trying?'おためし中。釣れたら、ずっと飾れるよ。':item?(toys().length>1?'ほかの子を選ぶと、今の子は棚に移るよ。':'飾っても、図鑑の記録はそのまま。'):toys().length?'好きなぬいぐるみを選んでね。':'釣れる前でも、ずかんから飾ってみられるよ。';
 let buttons=trying?'<button class="softBtn" data-act="back">おためしを終わる</button><button class="plainBtn" data-act="book">ずかんへ</button>':
 '<button class="softBtn" data-act="book">'+icon('book')+'ずかんへ</button>'+(item?'<button class="plainBtn" data-act="putAway">しまう</button>':'');
 let strip=!trying&&toys().length>0?'<div class="strip" aria-label="持っているぬいぐるみ">'+toys().map(v=>'<button data-toy="'+v+'" aria-pressed="'+(v===id)+'" aria-label="'+catalog[v].name+'を飾る">'+piece(v,true)+'</button>').join('')+'</div>':'';
 $('roomBody').innerHTML='<h2>'+label+'</h2><p class="help">'+info+'</p><div>'+buttons+'</div>'+strip;
}
$('roomBody').onclick=e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.act==='book'){go('book');return}
 const i=+b.dataset.toy;
 if(b.dataset.act==='putAway'){data.rooms[data.friend]=null;save()}
 if(valid(i)&&data.entries[i].doll){putOnFloor(i);save();}
 trial=null;renderRoom();
};
function decorate(i){
 if(!entry(i).count)return;
 entry(i).doll=true;save();renderBook();
 const a=app();if(a){close();a.bringPlush(i)}else{$('hint').textContent='ぬいぐるみができたよ！';close()}
}

function show(html,night=false){
 $('pop').classList.toggle('sky',night);
 pause();$('panel').innerHTML=html;
 if(!$('pop').open)$('pop').showModal();
 $('pop').scrollTop=0;
 const aim=$('panel').querySelector('[aria-pressed=true]')||$('panel').querySelector('button');
 if(aim)aim.focus({preventScroll:true});
}
function close(){
 colorsFromMenu=false;
 if(teaching){teaching=false;try{localStorage.setItem(howKey,'1')}catch{}}
 if($('pop').open)$('pop').close();
 if(stage==='caught')reset();
}
$('close').onclick=close;
$('pop').addEventListener('cancel',e=>{e.preventDefault();close()});
$('pop').addEventListener('click',e=>{
 if(e.target!==$('pop'))return;
 const r=$('pop').getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close();
});
/* あそびかた：はじめて池に来たときに1回だけ、自分から出す。あとは「？」から */
const howKey='usapon-pond-howto-v1',HAND='<svg class="finger" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.6 12.6V4.4a1.7 1.7 0 0 1 3.4 0v5.4l5.6 1.1a2.4 2.4 0 0 1 1.9 2.7l-.7 4.6a3.6 3.6 0 0 1-3.6 3.1h-3.4a4 4 0 0 1-3.2-1.6L4.7 15a1.6 1.6 0 0 1 2.4-2.1Z" fill="#fff" stroke="#5b4636" stroke-width="1.5" stroke-linejoin="round"/></svg>';
let teaching=false;
function howto(first=false){
 show(
 '<small>こもれびの池</small><h2 id="popTitle">'+(first?'つりの やりかた':'あそびかた')+'</h2><div class="learn">'+
 '<section><div class="demo demoBite" aria-hidden="true"><i>ちょん</i><b>いま！</b><span class="tapBtn">ひく</span>'+HAND+'</div><p><strong>1. タイミングよく！</strong>「ちょん」は まだだよ。<br>「<em>いま！</em>」が出たら、すぐ おしてね。</p></section>'+
 '<section><div class="demo demoPull" aria-hidden="true"><span class="bar"><i></i><b></b></span>'+HAND+'<u class="on">おす</u><u class="off">はなす</u></div><p><strong>2. みどりを キープ！</strong>おすと 右へ、はなすと 左へ動くよ。<br>みどりの中に いると、つれるよ！</p></section>'+
 '</div><p class="help">「ぐいっ！」のときは、はなしてね。'+(first?'<br>この説明は、右上の「？」でまた見られるよ。':'<br>つれた子は、ぬいぐるみにして、おへやに飾れるよ。')+'</p>'+(first?'':'<p class="help keys">パソコンは ← で選び、→ で決定。<br>引っぱり合いは → を押したり離したり。</p>')+'<button class="mainBtn" data-act="close">'+(first?'つってみる！':'わかった')+'</button>');
 teaching=first;
}
$('help').onclick=()=>howto();
/* 図鑑の下の段：ビッグ・色ちがい・両方。まだの子は影だけ */
function kinds(n){
 const i=n&15;if(!data.entries[i].count)return '';
 return '<div class="kinds" role="group" aria-label="とくべつな子">'+[0,1,2,3].map(k=>{const m=i+k*16,got=entry(m).count>0;
  return '<button data-kind="'+m+'" data-got="'+got+'" aria-pressed="'+(m===n)+'"'+(got?'':' disabled')+' aria-label="'+(KINDS[k]||'ふつう')+(got?'':'　まだ会えていないよ')+'"><span class="'+(k&1?'isBig':'')+'">'+piece(got?m:i)+'</span>'+(got?KINDS[k]||'ふつう':'？')+'</button>'}).join('')+'</div>';
}
function showCatch(n,result=null){
 const i=n&15,k=n>>4,d=catalog[i],e=entry(n),first=result?.isNew,top=k?e.max:biggest(i);
 const title=result&&k?['','とくだいサイズが つれた！','色ちがいが つれた！','すごい！！ ビッグで 色ちがい！'][k]:result&&i===13?'えっ、池からくじら！？':result?(first?'はじめて つれた！':result.record?'大きさの新記録！':'つれた！'):'ずかん　No. '+String(i+1).padStart(2,'0');
 const rarity=d.weight===1?'とびきりレア':d.weight<=3?'レア':d.weight<=5?'めずらしい':'';
 const tag=(k?'<b class="sp'+k+'">'+KINDS[k]+'</b>':'')+(rarity?'<b class="'+(d.weight===1?'wow':'')+'">✦ '+rarity+'</b>':'');
 const size=result?lengthText(result.mm):k?'とくべつな子':'出会える確率 '+d.weight+'％';
 const own=e.doll?'箱庭のおへやに飾る':'ぬいぐるみにして、おへやに飾る';
 const art=result?'<div class="focus '+(i===13||k&1?'big':'')+(k?' special':'')+'">'+piece(n)+'</div>':
 '<div class="lineup"><div>'+piece(n)+'釣った姿</div>'+icon('next')+'<div>'+piece(n,true)+(i===13?'だきまくら':'ぬいぐるみ')+'</div></div>';
 const record=e.count?((i===13&&result&&!k)?(first?'初めて！　':result.record?'新記録！　':''):'')+'釣った数 '+e.count+' 回　／　最大 '+lengthText(top):'まだ釣っていないよ。会えるといいね。';
 show('<small>'+title+'</small><h2 id="popTitle">'+fullName(n)+'</h2>'+
 '<div class="rarity">'+tag+size+'</div>'+art+
 '<p class="description">'+d.description+'</p><p class="help">'+record+'</p>'+(result?'':kinds(n))+
 (e.count?'<button class="mainBtn" data-decor="'+n+'">'+icon('heart')+own+'</button>':'<button class="mainBtn" data-act="again">'+icon('water')+'つりにいく</button>')+
 (result?'<button class="softBtn" data-act="again">もう一回つる</button>':''),i===13||k>0);
}
$('panel').onclick=e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.hasAttribute('data-color')){
  if(colorsFromMenu)data.friend=0;
  data.color=choice(+b.dataset.color,palette);save();renderFriends();renderRoom();close();return;
 }
 if(b.hasAttribute('data-kind')){showCatch(+b.dataset.kind);return}
 if(b.hasAttribute('data-decor')){decorate(+b.dataset.decor);return}
 close();
 if(b.dataset.act==='again'){go('pond');start()}
};

let frame=0,last=0,holding=false,heldAt=0,skipClick=false,tug=null,losses=0,biteAt=0;
const wires=$$('.pole path').slice(-2);
const busy=()=>['wait','nibble','bite','fight'].includes(stage);
let timer=0,until=0,remaining=0,pending=null,previous=null;
function status(next){
 stage=next;$('scene').dataset.stage=stage;
 const [words,key,message,mark]=({
  ready:['つりをはじめる','water','「いま！」が出たら、ボタンを押してね。',''],
  wait:['まってね…','water','ウキがしずむまで、のんびり待とう。',''],
  nibble:['まってね…','water','まだだよ。もう少し待ってね。','ちょん…'],
  bite:['ひく！','up','ウキがしずんだ！　ボタンを押して！','いま！'],
  fight:['おして ひっぱる','up','おすと ひっぱる、はなすと ゆるむ。\nみどりの中を たもってね。',''],
  caught:['つれた！','heart','ずかんに記録したよ。','つれた！'],
  pause:['ひとやすみ中','pause','時間を止めているよ。',''],
  missed:['もう一回つる','water','おさかなは、そっと帰っていったよ。','またね！']
 })[stage];
 $('cast').innerHTML=icon(key)+words;
 $('hint').textContent=message;
 $('cast').disabled=['pause','caught'].includes(stage);
 $('cast').className='mainBtn'+(stage==='bite'?' urgent':stage==='fight'?' tugging':['wait','nibble','pause'].includes(stage)?' waiting':'');
 $('prompt').textContent=mark;$('tug').hidden=!(stage==='fight'||stage==='pause'&&previous==='fight');
 if(!round)line(0,.4);
 $('pausePanel').hidden=stage!=='pause';document.querySelector('.pause').hidden=!busy();
 if(stage==='ready'||stage==='caught')renderFriends();
}
function after(delay,next){
 clearTimeout(timer);pending=next;until=performance.now()+delay;
 timer=setTimeout(()=>{pending=null;next()},delay)
}
function reset(){
 clearTimeout(timer);cancelAnimationFrame(frame);holding=false;pending=null;round=null;previous=null;status('ready');
}
function pause(){
 if(!busy())return;
 clearTimeout(timer);cancelAnimationFrame(frame);holding=false;previous=stage;remaining=Math.max(0,until-performance.now());
 status('pause')
}
function resume(){
 if(stage!=='pause'||!(pending||previous==='fight'))return;
 status(previous);
 if(previous==='fight'){tug.calm=.8;last=0;frame=requestAnimationFrame(pullTick);$('cast').focus({preventScroll:true});return}
 after(Math.max(remaining,previous==='bite'?1400:350),pending);
 $('cast').focus({preventScroll:true});
}
document.querySelector('.pause').onclick=pause;
$('resume').onclick=resume;$('stop').onclick=reset;
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
window.addEventListener('pagehide',pause);
function pick(){
 let n=Math.random()*100;
 for(let i=0;i<catalog.length;i++){n-=catalog[i].weight;if(n<0)return i}
 return catalog.length-1;
}
function start(){
 if(busy()||stage==='pause'||$('pop').open)return;
 page='pond';nav();
 round={first:points()===0,early:0,extra:points()>0&&Math.random()<.36};
 status('wait');
 after(850+Math.random()*1050,nibble);
}
function nibble(){
 status('nibble');
 after(610,()=>{
  status('wait');
  if(round.extra){round.extra=false;after(550+Math.random()*500,nibble)}
  else after(350+Math.random()*750,bite);
 });
}
/* かかった！ → 引っぱり合い
   level は糸の張り（0〜1）。押すと上がり、離すと下がる。みどりの中にいるあいだだけ、たぐりよせられる。 */
const buzz=ms=>{try{navigator.vibrate?.(ms)}catch{}};
function line(p,level){
 const x=355-p*88,y=335-p*22;
 wires.forEach(w=>w.setAttribute('d','M337 177 Q'+(350-p*46-level*8)+' '+(262-level*34)+' '+x+' '+y));
 $('bobber').style.translate=(-p*391)+'% '+(-p*85)+'%';
 document.querySelector('.ripples').style.translate=(-p*93)+'% '+(-p*100)+'%';
 $('shadow').style.translate=(-p*98)+'% '+(-p*24)+'%';
}
function bite(){
 status('bite');biteAt=performance.now();buzz(40);
 after(round.first?4400:losses>1?2600:1500,()=>gone('late'));
}
function gone(why){
 clearTimeout(timer);cancelAnimationFrame(frame);pending=null;holding=false;tug=null;round=null;losses++;
 status('missed');
 $('hint').textContent={late:'おそかったかな。「いま！」で、すぐ押してね。',early:'びっくりして、にげちゃった。「いま！」まで待ってね。',snap:'糸がぷちん！　赤くなる前に、はなしてね。',slip:'糸がゆるんで、にげちゃった。もう少し引っぱってね。'}[why];
 $('prompt').textContent={late:'またね！',early:'あっ…',snap:'ぷちん！',slip:'するっ…'}[why];
}
function hook(){
 if(stage!=='bite'||document.hidden||$('pop').open)return;
 clearTimeout(timer);pending=null;
 const id=pick(),w=catalog[id].weight,easy=round.first||losses>2,hard=easy?0:w===1?3:w<=3?2:w<=5?1:0,quick=performance.now()-biteAt<480;
 const kind=round.first?0:special(w);
 tug={id,kind,easy,hard,quick,level:.42,speed:0,mid:.56,half:Math.max(.13,[.23,.205,.185,.175][hard]+Math.min(losses,3)*.015),got:quick?.2:0,need:easy?1.9:[2.5,3.2,3.9,4.6][hard],strain:0,slack:0,calm:.9,surge:0,next:1.7+Math.random(),time:0,say:''};
 $('shadow').innerHTML=piece(id);$('shadow').dataset.big=kind&1;$('shadow').dataset.iro=kind>>1;$('shadow').dataset.rare=hard;$('zone').style.cssText='left:'+(tug.mid-tug.half)*100+'%;width:'+tug.half*200+'%';
 status('fight');draw();$('prompt').textContent=kind===3?'なにこれ！！！':kind===1?'でっかい！！':kind===2?'きらっ！？':quick?'ばっちり！':hard===3?'すごい引き！':hard===2?'大物かも！？':'かかった！';
 last=0;frame=requestAnimationFrame(pullTick);
}
function draw(){
 $('needle').style.left=Math.max(0,Math.min(1,tug.level))*100+'%';$('reel').style.width=Math.min(1,tug.got)*100+'%';
 const zone=Math.abs(tug.level-tug.mid)<=tug.half?'good':tug.level>tug.mid?'high':'low';$('tug').dataset.zone=zone;$('scene').classList.toggle('surge',tug.surge>0);
 line(tug.got,tug.level);return zone;
}
function pullTick(now){
 if(stage!=='fight'||!tug)return;
 const dt=last?Math.min(.05,(now-last)/1000):0,t=tug;last=now;t.time+=dt;
 if(t.calm>0)t.calm-=dt;
 // ときどき、ぐいっと暴れる（そのあいだは離す）
 if(t.surge>0){t.surge-=dt;if(t.surge<=0)t.next=1.5+Math.random()*(2.2-t.hard*.3)}
 else if(!t.easy&&(t.next-=dt)<=0){t.surge=.55+t.hard*.05;buzz(30)}
 const pullNow=holding||now-heldAt<130;
 t.speed+=((pullNow?1.75:-1.35)+(t.surge>0?1.15+t.hard*.05:0)-t.speed*2.6)*dt;
 t.level+=t.speed*dt;if(t.level<0){t.level=0;t.speed=0}if(t.level>1){t.level=1;t.speed=0}
 if(t.hard>1){t.mid=.56+Math.sin(t.time*1.1)*.07;$('zone').style.left=(t.mid-t.half)*100+'%'}
 const zone=draw();
 if(zone==='good')t.got+=dt/t.need;else if(t.calm<=0)t.got=Math.max(0,t.got-dt*.12);
 t.strain=t.level>.95&&t.calm<=0&&!t.easy?t.strain+dt:Math.max(0,t.strain-dt*2);
 t.slack=t.level<.05&&t.calm<=0&&!t.easy?t.slack+dt:Math.max(0,t.slack-dt*2);
 $('tug').classList.toggle('danger',t.strain>.05||t.slack>.3);
 const say=t.surge>0?'ぐいっ！':t.time<1?t.say:zone==='high'?'はなして！':zone==='low'?'ひっぱって！':t.got>.7?'もうすこし！':'そのまま！';
 if(t.time>=1&&say!==t.say||t.surge>0&&t.say!==say){t.say=say;$('prompt').textContent=say}
 if(t.got>=1){land();return}
 if(t.strain>.65){gone('snap');return}
 if(t.slack>1.5){gone('slip');return}
 frame=requestAnimationFrame(pullTick);
}
function land(){
 cancelAnimationFrame(frame);holding=false;losses=0;buzz(60);
 const id=tug.id,kind=tug.kind,n=id+kind*16,item=catalog[id],e=data.entries[id];tug=null;round=null;
 const usual=item.minMm+Math.floor(Math.random()*(item.maxMm-item.minMm+1));
 const mm=kind&1?Math.round(item.maxMm*(1.5+Math.random())):usual,before=kind?entry(n):{count:e.count,max:biggest(id)};
 const result={mm,isNew:before.count===0,record:before.count>0&&mm>before.max};
 e.count++;e.max=Math.max(e.max,usual);
 if(kind)more[n]={count:before.count+1,max:Math.max(before.max,mm),doll:before.doll===true};
 if(trial===id)trial=null;
 save();status('caught');renderBook();renderRoom();
 showCatch(n,result);
}
function action(){
 if(stage==='bite')hook();
 else if(stage==='nibble'){
  if(!round.first&&round.early++){gone('early');return}
  $('hint').textContent='まだだよ。もう一度さわると、にげちゃうかも。';
 }
 else if(stage==='wait'){$('hint').textContent='まだだよ。「いま！」まで待ってね。'}
 else if(stage==='ready'||stage==='missed')start();
}
/* 押したしゅんかんに反応する。そのまま押し続けると、引っぱり合いに入る */
const press=()=>{heldAt=performance.now();holding=true};
const release=()=>{holding=false};
$('cast').addEventListener('pointerdown',e=>{
 skipClick=false;if(e.button)return;
 if(stage==='bite'){skipClick=true;hook();press()}
 else if(stage==='fight'){skipClick=true;press()}
});
for(const type of ['pointerup','pointercancel','blur'])window.addEventListener(type,release);
$('cast').addEventListener('contextmenu',e=>e.preventDefault());
document.addEventListener('keyup',release);
document.addEventListener('keydown',e=>{
 if(stage!=='fight'||$('pop').open||!['Enter',' ','ArrowRight'].includes(e.key))return;
 e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)press();
});
$('cast').onclick=()=>{if(skipClick){skipClick=false;return}if(stage!=='fight')action()};
document.addEventListener('keydown',e=>{
 if(e.defaultPrevented||e.ctrlKey||e.metaKey||e.altKey)return;
 if(e.repeat&&['Enter',' ','ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();return}
 if(e.key==='Escape'&&!$('pop').open){if(busy())pause();else if(stage==='pause')resume();return}
 if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
 e.preventDefault();
 if(busy()&&!$('pop').open){
  if(e.key==='ArrowLeft'){pause();$('resume').focus()}else action();
  return;
 }
 const buttons=$$('button:enabled',$('pop').open?$('pop'):stage==='pause'&&$('pausePanel').getClientRects().length?$('pausePanel'):document)
  .filter(b=>b.getClientRects().length&&b.id!=='close');
 if($('pop').open)buttons.push($('close'));
 else if(stage!=='pause'&&buttons.includes($('cast'))){
  const first=[$('cast'),...$$('[data-to]')].filter(b=>buttons.includes(b));
  buttons.splice(0,buttons.length,...first,...buttons.filter(b=>!first.includes(b)));
 }
 if(!buttons.length)return;
 const idx=buttons.indexOf(document.activeElement);
 if(e.key==='ArrowLeft')buttons[(idx+1)%buttons.length].focus();
 else if(idx!==-1)buttons[idx].click();
 else buttons[0].click();
});
nav();renderFriends();renderBook();renderRoom();status('ready');
let colorsFromMenu=false;
try{if(!localStorage.getItem(howKey))howto(true)}catch{howto(true)}
$('leave').onclick=()=>{pause();const a=app();if(a)a.closePond();else history.back()};
})();

