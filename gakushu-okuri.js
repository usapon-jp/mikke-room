"use strict";
// うさぽん学習アプリへ渡すファイルを作る。iPhone・iPadのホーム画面のアプリは保存場所が1つずつ別なので、ファイルで運ぶ。
// ここの記録は読むだけ。受け取るのは usapon-gakushu の gakushu/hikkoshi.js
window.gakushuOkuri = (() => {
  const STATE = "mikke.prototype.v1";
  const PLAIN = ["mikke-timer-bgm", "kesa-log-v1", "usapon-hakoniwa-v1", "usapon-hakoniwa-rooms-v1", "usapon-pond-v1", "usapon-pond-v1-more", "usapon-pond-howto-v1", "mikke.notice.seen"];
  let ready = null, busy = false;
  async function make() {
    const data = JSON.parse(await (await roomMigration.exportFile()).text()), room = JSON.parse(localStorage.getItem(STATE));
    // 動いている途中の計測と、時計・おはぎとのつながりは渡さない
    delete data.profile;
    for (const k of ["watch", "clockCatalogDirty", "presetRun", "stopwatch", "routineRun"]) delete room[k];
    for (const k of ["watchLink", "kinakoMode", "kinakoUnlocked", "ohagiPhone"]) delete room.settings[k];
    data.gakushu = { [STATE]: JSON.stringify(room) };
    for (const k of PLAIN) { const v = localStorage.getItem(k); if (v !== null) data.gakushu[k] = v; }
    return new File([JSON.stringify(data)], "usapon-gakushu-hikkoshi.txt", { type: "text/plain" });
  }
  const markup = () => window.usaponWeb ? `<details class="routine-option"><summary>学習アプリへ引き継ぐ</summary>
    <p class="hint">記録・コイン・おへやを、ファイルにして渡します。ここの記録は、そのまま残ります。</p>
    <button type="button" class="plain" data-gakushu-okuri>引き継ぎファイルを作る</button><p role="status" class="hint" data-gakushu-okuri-status></p></details>` : "";
  document.addEventListener("click", async event => {
    const b = event.target.closest("[data-gakushu-okuri]"); if (!b) return;
    event.preventDefault(); event.stopPropagation(); if (busy) return; busy = true;
    const status = b.parentElement.querySelector("[data-gakushu-okuri-status]");
    try {
      if (!ready) { status.textContent = "作っているよ…"; ready = await make(); b.textContent = "ファイルを保存する"; status.textContent = "できたよ。もう一度押して、「“ファイル”に保存」をえらんでね。"; return; }
      const file = ready;
      if (navigator.canShare?.({ files: [file] })) await navigator.share({ files: [file] });
      else { const a = document.createElement("a"); a.href = URL.createObjectURL(file); a.download = file.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); }
      ready = null; b.textContent = "引き継ぎファイルを作る"; status.textContent = "保存したら、学習アプリを開いて、そのファイルをえらんでね。";
    } catch (error) { status.textContent = error.name === "AbortError" ? "まだ保存していないよ。もう一度押してね。" : `作れませんでした。${error.message || ""}`; }
    finally { busy = false; }
  }, true);
  return { markup, make };
})();
