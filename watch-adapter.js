// Pure conversion only. The authenticated transport supplies device and owner.
function check(ok, msg='データを確認してください') { if(!ok) throw Error(msg); }
export function encode({device,profile,version}, sets,timers=[]) {
  const uuid=/^(?!00000000-0000-0000-0000-000000000000$)[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/;
  check(uuid.test(device)&&uuid.test(profile)&&Number.isInteger(version)&&version>=1&&version<=0xffffffff);
  check(Array.isArray(sets)&&sets.length<=4&&timers.length<=8,'ルーティンは4セット、タイマーは8件までです');
  const bytes=[7,version&255,version>>>8&255,version>>>16&255,version>>>24,timers.length,sets.length];
  function label(name,max) {
    check(typeof name==='string'&&name.length&&name.length<=max&&name.trim()===name&&
      !/[\x00-\x1f\x7f-\x9f\u00ad\u061c\u200b-\u200f\u2028-\u202e\u2060-\u206f\ud800-\uf8ff\ufeff\ufff0-\uffff]/.test(name),
      '時計で使える名前にしてください（最大'+max+'文字、絵文字なし）');
    bytes.push(name.length);
    for(const c of name)bytes.push(c.charCodeAt(0)&255,c.charCodeAt(0)>>>8);
  }
  timers.forEach(({name,work,rest=0},i)=>{
    check(Number.isInteger(work)&&work>=1&&work<=180&&Number.isInteger(rest)&&rest>=0&&rest<=60,'集中は1〜180分、休憩は0〜60分です');
    bytes.push(i+1,0,work,rest);label(name,28);
  });
  let count=0;
  for(const set of sets){
    label(set.name,28);
    check(Array.isArray(set.steps)&&set.steps.length>0&&set.steps.length<=16&&(count+=set.steps.length)<=24,'各16項目、合計24項目までです');
    bytes.push(set.steps.length);
    for(const step of set.steps){
      check(Number.isInteger(step.minutes)&&step.minutes>=1&&step.minutes<=180,'1〜180分で設定してください');
      bytes.push(step.minutes,(step.auto?1:0)|(step.video?2:0));
      label(step.name,35);
    }
  }
  return JSON.stringify({v:1,device,profile,data:bytes.map(b=>b.toString(16).padStart(2,'0')).join('')});
}
export function asRecord(snapshot,r,points){
  check(['device','profile','version'].every(k=>snapshot[k]===r[k]));
  check(Number.isInteger(r.which)&&r.which>=0&&r.which<snapshot.sets.length);
  const set=snapshot.sets[r.which];
  check(/^[a-f0-9]{32}$/.test(r.runId)&&Number.isSafeInteger(r.at)&&r.at>0);
  check(Number.isInteger(r.skipped)&&r.skipped>=0&&r.skipped<2**set.steps.length);
  check(Array.isArray(r.elapsedMs)&&r.elapsedMs.length===set.steps.length);
  const completedSteps=[];
  set.steps.forEach(({name,minutes},i)=>{
    const duration=r.elapsedMs[i];
    check(Number.isInteger(duration)&&duration>=0&&duration<=0xffffffff);
    if(r.skipped&(1<<i))check(duration===0);
    else completedSteps.push({name,duration,planned:minutes*60000});
  });
  check(completedSteps.length===r.completed);
  if(!r.completed)return null;
  return {id:'watch:'+r.device+':'+r.runId,type:'routine',routineId:set.id,name:set.name,at:r.at,
    steps:r.completed,duration:completedSteps.reduce((a,b)=>a+b.duration,0),completedSteps,
    ...(r.skipped?{}:{points})};
}
