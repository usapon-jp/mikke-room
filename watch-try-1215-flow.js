
export function connectionHint(stage,error={}) {
 const name=error?.name, msg=error?.message;
 if(error?.code==='WATCH_WRONG_DEVICE') return {title:'前回と違う時計です',next:'登録や記録は変更していません。前回使った時計を近くに置いてください。',retry:false};
 if(error?.code==='WATCH_BUSY') return {title:'別の画面で同期中です',next:'そちらが終わってから、ここで時計を探し直せます。',retry:true};
 if(stage==='choose'&&name==='NotFoundError') return {title:'まだ時計を選んでいません',next:'一覧が空なら、先に時計で「ルーティン」→「スマホを接続」。時計の画面を開いたまま、下のボタンへ。選んだルーティンはそのままです。',retry:true};
 if(name==='NotAllowedError'||name==='SecurityError') return {title:'Bluetoothの許可を確認してください',next:'AndroidのChromeでミッケを開き、Bluetoothを許可してから探し直せます。選んだ内容はそのままです。',retry:true};
 if(stage==='choose'||stage==='connect') return {title:'時計とまだつながっていません',next:'時計に「音声を終了してね」と出たら、先に音声を終了してください。そのあと時計を接続待ちにして、もう一度探せます。',retry:true};
 if(stage==='commit') return {title:'保存を確認できませんでした',next:'すでに時計に入っている場合があります。先に時計の「ルーティン」一覧を確認してください。自動では送り直しません。',retry:false};
 if(stage==='receive'||stage==='send') return {title:'途中で同期を確認できなくなりました',next:'時計の表示を確認してから、必要な場合だけ続けてください。自動ではやり直しません。',retry:false};
 return {title:'同期できませんでした',next:typeof msg==='string'?msg:'時計とスマホの表示を確認してください。',retry:false};
}
