"use strict";
// 受験生モード：設定のリボンでオンにすると、下のメニューの「おやすみ」が「受験」に入れ替わる。
// 受験のページは、きょうのセット（けさの40分→ワーク）、1週間の予定、ねる・起きる時間をまとめて見せる。
// 問題とワークの予定は、たびするドリルの kesa-plan.json（同じ usapon-jp.github.io）。宿題範囲の写真から作る。
// できた日は、けさの40分が kesa-log-v1 に書く。記録の月のカレンダーにシールを出す。
(() => {
  const DRILL = "../tabisuru-drill/";
  const LOG = "kesa-log-v1";
  const days = ["日", "月", "火", "水", "木", "金", "土"];
  let plan = null, loading = false, weekOffset = 0;

  const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const pad = n => String(n).padStart(2, "0");
  const key = date => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  const keyOf = day => { const [y, m, d] = String(day).split("-").map(Number); return `${y}-${pad(m)}-${pad(d)}`; };  // 本体の日付キー（ゼロ埋めなし）にも合わせる
  const log = () => { try { return JSON.parse(localStorage.getItem(LOG)) || {}; } catch { return {}; } };
  const kesaUrl = () => new URL(`${DRILL}kesa.html`, location.href).href;
  // 押したら、とちゅうの画面なしで、すぐ始まるリンク
  const goUrl = (go, i) => new URL(`${DRILL}kesa.html?go=${go}${i != null ? `&i=${i}` : ""}`, location.href).href;
  const minutesOf = time => { const [h, m] = String(time || "").split(":").map(Number); return h * 60 + m; };

  function load() {
    if (plan || loading) return;
    loading = true;
    fetch(`${DRILL}kesa-plan.json?t=${Date.now()}`, { cache: "no-store" })
      .then(response => response.ok ? response.json() : null).catch(() => null)
      .then(data => { plan = data?.days ? data : { days: {} }; loading = false; if (page === "juken") render(); });
  }
  const dayPlan = k => plan?.days?.[k] || null;
  const workText = w => `${w.subject || ""} ${w.name || ""} ${w.pages || ""}`.replace(/\s+/g, " ").trim();

  const workRows = (work, done) => work.map(({ w, i }) =>
    `<li class="${done.work?.[i] ? "is-done" : ""}"><a class="juken-step" href="${esc(goUrl("work", i))}"><strong>ワーク</strong><span>${esc(workText(w))}・目標${esc(w.minutes || 20)}分</span>${done.work?.[i] ? '<em>できた ✓・見直す ›</em>' : '<b class="juken-play">タイマー ›</b>'}</a></li>`).join("");

  function todayCard() {
    const k = key(new Date()), p = dayPlan(k), done = log()[k] || {};
    const items = (p?.work || []).map((w, i) => ({ w, i }));
    const work = items.filter(({ w }) => !w.optional), optional = items.filter(({ w }) => w.optional);
    const photo = p?.photo;
    return `<section class="card juken-today">
      <div class="juken-head"><h2>きょうのセット</h2><span>${new Date().getMonth() + 1}月${new Date().getDate()}日（${days[new Date().getDay()]}）</span></div>
      <ol class="juken-steps">
        <li class="${done.kesa ? "is-done" : ""}"><a class="juken-step" href="${esc(goUrl("kesa"))}"><strong>けさの40分</strong><span>漢字・計算・社会・理科 10分ずつ</span>${done.kesa ? `<em>できた ${done.correct ?? 0}/${done.answered ?? 0}問</em>` : '<b class="juken-play">はじめる ›</b>'}</a></li>
        ${globalThis.usaponWeb ? `<li><a class="juken-step" href="${esc(goUrl("car"))}"><strong>🚗 車モード</strong><span>社会・理科・漢字の読みを、書かずに続きから</span><b class="juken-play">ひらく ›</b></a></li>` : ""}
        ${work.length ? workRows(work, done) : '<li class="is-empty"><strong>ワーク</strong><span>予定はまだ入っていません</span></li>'}
      </ol>
      ${optional.length ? `<details class="juken-optional"><summary>余裕があれば（${optional.length}つ）</summary><ol class="juken-steps">${workRows(optional, done)}</ol></details>` : ""}
      ${plan && !photo ? '<p class="juken-photo">📷 宿題範囲の写真がまだの日です。けさの40分は練習問題で進みます。</p>' : ""}
      <a class="primary juken-go" href="${esc(goUrl("kesa"))}">${icon("play")}けさの40分をはじめる</a>
    </section>${playMode.rest()}`;
  }

  function weekCard() {
    const now = new Date();
    const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - ((now.getDay() + 6) % 7) + weekOffset * 7, 12);
    const today = key(now), done = log();
    const rows = Array.from({ length: 7 }, (_, i) => {
      const date = new Date(monday); date.setDate(monday.getDate() + i);
      const k = key(date), p = dayPlan(k), d = done[k] || {};
      const work = (p?.work || []).map((w, j) => ({ w, j })).filter(({ w }) => !w.optional);
      const marks = [!p?.photo ? '<span class="juken-mark photo" title="写真まだ">📷</span>' : "", d.kesa ? '<span class="juken-mark kesa">40分✓</span>' : "",
        work.length && work.every(({ j }) => d.work?.[j]) ? '<span class="juken-mark work">ワーク✓</span>' : ""].join("");
      return `<li class="${k === today ? "is-today" : ""}${k < today ? " is-past" : ""}">
        <span class="juken-date">${date.getMonth() + 1}/${date.getDate()}<small>${days[date.getDay()]}</small></span>
        <span class="juken-work">${work.length ? work.map(({ w }) => `${esc(workText(w))}<small>${esc(w.minutes || 20)}分</small>`).join("<br>") : '<small>予定なし</small>'}</span>
        <span class="juken-marks">${marks}</span></li>`;
    });
    return `<section class="card juken-week">
      <div class="section-head">
        <button type="button" class="icon-button" data-juken="week" data-index="-1" aria-label="前の週">${icon("back")}</button>
        <h2>${weekOffset === 0 ? "今週" : weekOffset === 1 ? "来週" : weekOffset === -1 ? "先週" : `${monday.getMonth() + 1}/${monday.getDate()}の週`}の予定</h2>
        <button type="button" class="icon-button" data-juken="week" data-index="1" aria-label="次の週" style="transform: scaleX(-1)">${icon("back")}</button>
      </div>
      ${plan ? `<ol class="juken-days">${rows.join("")}</ol>` : '<p class="hint">予定をよみこみ中…</p>'}
      <p class="hint">📷 は宿題範囲の写真がまだの日。写真とワークのページが届くと、問題と予定が入ります。</p>
    </section>`;
  }

  function dayCard() {
    const wake = minutesOf(state.sleep.wake), bed = minutesOf(state.sleep.bed);
    const awake = ((bed - wake) + 1440) % 1440;
    return `<section class="card juken-day"><h2>一日の時間</h2>
      <p class="juken-awake">起きている時間 <strong>${Math.floor(awake / 60)}時間${awake % 60 ? `${awake % 60}分` : ""}</strong><small>${esc(state.sleep.wake)} 〜 ${esc(state.sleep.bed)}</small></p>
    </section>${sleepCards()}`;
  }

  function routineCard() {
    return `<section class="card juken-link"><h2>ルーティンから開く</h2>
      <p class="hint">ルーティンの鉛筆 →「行動をカスタマイズ」の動画リンクに、このアドレスを入れると、ルーティンからけさの40分を開けます。</p>
      <p class="juken-url">${esc(kesaUrl())}</p>
      <button type="button" class="secondary" data-juken="copy">アドレスをコピー</button><span class="hint" id="juken-copied" role="status"></span>
    </section>`;
  }

  document.addEventListener("click", event => {
    const target = event.target.closest?.("[data-juken]");
    if (!target) return;
    if (target.dataset.juken === "week") { weekOffset += Number(target.dataset.index); render(); }
    if (target.dataset.juken === "copy") {
      navigator.clipboard?.writeText(kesaUrl()).then(() => { byId("juken-copied").textContent = "コピーしました"; })
        .catch(() => { byId("juken-copied").textContent = "長押しで選んでコピーしてください"; });
    }
  });
  // けさの40分から戻ってきたら、できた印を新しくする
  const refreshJuken = () => { if (!document.hidden && page === "juken") { plan = null; load(); render(); } };
  document.addEventListener("visibilitychange", refreshJuken);
  window.addEventListener("pageshow", event => { if (event.persisted) refreshJuken(); });
  window.addEventListener("storage", event => { if (event.key === LOG && page === "juken") render(); });

  globalThis.jukenMode = {
    render() {
      load();
      return banner("受験", "朝の40分とワークの予定", "ready") + `<div class="stack juken">${todayCard()}${weekCard()}${dayCard()}${routineCard()}</div>`;
    },
    // 記録の月のカレンダー：けさの40分ができた日にシール
    dayMark(day) {
      return log()[keyOf(day)]?.kesa ? '<i class="juken-sticker" title="けさの40分">40</i>' : "";
    },
    dayDetail(day) {
      const d = log()[keyOf(day)];
      if (!d?.kesa) return "";
      return `<h3 class="once-heading"><i class="juken-sticker">40</i> けさの40分</h3><div class="list"><div class="row"><span>${d.correct ?? 0}/${d.answered ?? 0}問せいかい${d.work?.length ? `・ワーク ${d.work.filter(Boolean).length}/${d.work.length}` : ""}</span></div></div>`;
    },
  };
})();
