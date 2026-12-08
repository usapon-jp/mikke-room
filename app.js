"use strict";

const paths = {
  home: '<path d="m3 10 9-7 9 7v9a2 2 0 0 1-2 2h-4v-6H9v6H5a2 2 0 0 1-2-2z"/>',
  timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 1.5M9 2h6m-3 0v3m5.5 1.5L19 5"/>',
  routine: '<rect x="4" y="5" width="16" height="16" rx="3"/><path d="M8 3v4m8-4v4m-8 7 3 3 5-5"/>',
  moon: '<path d="M20.7 14A8.9 8.9 0 0 1 10 3.3 9 9 0 1 0 20.7 14Z"/><path d="M17 3v4m-2-2h4"/>',
  records: '<path d="M3 20h18M5 17v-5m5 5V7m5 10v-7m5 7V4"/>',
  ribbon: '<path d="M11 10C8 4 3 5 3 8c0 2 3 4 8 2Zm2 0c3-6 8-5 8-2 0 2-3 4-8 2Zm-1 1c-1 4-4 7-7 8m7-8c1 4 4 7 7 8"/><circle cx="12" cy="10" r="1.2"/>',
  star: '<path d="m12 3 2.6 5.6 6.1.8-4.5 4.3 1 6-5.2-2.9-5.2 2.9 1-6-4.5-4.3 6.1-.8z"/>',
  play: '<path d="m8 5 11 7-11 7z" fill="currentColor" stroke-linejoin="round"/>',
  pause: '<path d="M9 5v14m6-14v14"/>',
  pencil: '<path d="m5 16-1 4 4-1L20 7l-3-3zM14.5 6.5l3 3"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  up: '<path d="m6 14 6-6 6 6"/>',
  down: '<path d="m6 10 6 6 6-6"/>',
  minus: '<path d="M6 12h12"/>',
};
const icon = name => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`;
const menus = [["home", "おへや", "home"], ["timer", "タイマー", "timer"], ["routine", "ルーティン", "routine"], ["sleep", "おやすみ", "moon"], ["records", "記録", "records"]];
const weekdays = ["月", "火", "水", "木", "金", "土", "日"];
const minute = 60000;
const byId = id => document.getElementById(id);
const key = "mikke.prototype.v1";
const initial = () => ({
  presets: [
    { id: "five", name: "5分だけ", work: 5, rest: 0 },
    { id: "ten", name: "10分作業", work: 10, rest: 0 },
    { id: "focus", name: "25分集中＋5分休憩", work: 25, rest: 5 },
  ],
  routines: [{
    id: "morning", name: "朝のしたく", days: [0, 1, 2, 3, 4], time: "07:30", scheduled: false,
    steps: [{ name: "かおをあらう", minutes: 2, auto: false }, { name: "もちものをそろえる", minutes: 3, auto: true }],
  }],
  sleep: { bed: "22:30", wake: "07:00" },
  records: [], presetRun: null, stopwatch: null, routineRun: null, shownReward: null, startedDays: {},
});
function load() {
  try { return JSON.parse(localStorage.getItem(key)) || initial(); }
  catch { return initial(); }
}
let state = load();
let timerMode = state.presetRun?.preset.id ?? (state.stopwatch ? "watch" : "five");
let page = state.presetRun || state.stopwatch ? "timer" : state.routineRun ? "routine" : "home";
let routineChoice = state.routineRun?.routine.id ?? state.routines[0]?.id;
let cheering = false;
let cheerTimeout;
let greeting = "";
let storageAvailable = true;

function save() {
  try { localStorage.setItem(key, JSON.stringify(state)); }
  catch {
    storageAvailable = false;
    byId("announcer").textContent = "端末への保存ができません。この画面を閉じると記録が消えます。";
    const warning = byId("storage-warning");
    if (warning) warning.hidden = false;
  }
}
const uid = () => globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
const escape = value => String(value).replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);
const pointTotal = () => state.records.reduce((sum, record) => sum + (record.points || 0), 0);
const clock = (ms, up = false) => {
  const seconds = Math.max(0, up ? Math.floor(ms / 1000) : Math.ceil(ms / 1000));
  return [Math.floor(seconds / 60), seconds % 60].map(value => String(value).padStart(2, "0")).join(":");
};
function dateKey(timestamp) {
  const date = new Date(timestamp);
  return [date.getFullYear(), date.getMonth() + 1, date.getDate()].join("-");
}
const dateLabel = timestamp => new Intl.DateTimeFormat("ja-JP", { month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit" }).format(timestamp);
const timeLabel = timestamp => timestamp == null ? "—" : new Intl.DateTimeFormat("ja-JP", { hour: "2-digit", minute: "2-digit" }).format(timestamp);
const tile = (name, style = "") => `<span class="icon-tile ${style}">${icon(name)}</span>`;
const button = (action, text, style = "secondary", symbol = "", args = "") =>
  `<button class="${style}" type="button" data-action="${action}" ${args}>${symbol ? icon(symbol) : ""}${text}</button>`;
const iconButton = (action, label, symbol, args = "") =>
  button(action, "", "icon-button", symbol, `aria-label="${label}" ${args}`);
const banner = (title, label, mood) =>
  `<div class="page-banner"><h1>${title}</h1><p>${label}</p>${mood ? mikkeButton(mood) : '<img class="banner-art" src="assets/mikke.png" alt="">'}</div>`;
const mikke = (alt, resting = false) => `<span class="mikke-sprite">
  <img class="mikke-body" src="assets/mikke-body.png" alt="${alt}" width="500" height="418">
  <img class="mikke-expression mikke-neutral" src="assets/mikke-${resting ? "sleepy" : "neutral"}.png" alt="">
  ${resting ? "" : '<img class="mikke-expression mikke-blink" src="assets/mikke-blink.png" alt="">'}
  ${resting
    ? '<img class="mikke-expression mikke-reaction mikke-side-eye" src="assets/mikke-side-eye.png" alt="">'
    : '<img class="mikke-expression mikke-reaction" src="assets/mikke-happy.png" alt="">'}
</span>`;
const mikkeButton = mood => button("poke-mikke", mikke("", mood === "sleepy"), "mikke-button", "",
  `data-mood="${mood}" aria-label="${mood === "sleepy" ? "眠そうなミッケをつつく" : "ミッケをつつく"}"`);
const sessionActive = tab => tab === "timer" ? Boolean(state.presetRun || state.stopwatch) : tab === "routine" && Boolean(state.routineRun);
const dial = (id, valueId, label, companion = "") =>
  `<div class="clock-dial" id="${id}"><div class="clock-inner">${companion}<strong id="${valueId}" role="timer"></strong><span id="${id}-label">${label}</span></div></div>`;
const restLabel = preset => `${preset.work}分${preset.rest ? ` ＋ 休憩 ${preset.rest}分` : ""}`;
const lastFocus = () => state.records.filter(record => record.type === "focus").at(-1);
const timerLeft = (run, now) => run?.paused ?? Math.max(0, (run?.end ?? now) - now);
const watchTime = (watch, now) => (watch?.elapsed ?? 0) + (watch?.since == null ? 0 : Math.max(0, now - watch.since));

function record(entry) {
  if (!state.records.some(item => item.id === entry.id)) state.records.push(entry);
}
function startPreset(preset, now) {
  if (state.presetRun || state.stopwatch) return;
  const span = preset.work * minute;
  state.presetRun = { id: uid(), preset: { ...preset }, phase: "work", span, end: now + span, paused: null };
  navigate("timer");
}
function startRoutine(routine, now) {
  if (state.routineRun) return;
  routineChoice = routine.id;
  state.routineRun = { id: uid(), routine, index: 0, started: now, end: now + routine.steps[0].minutes * minute };
  state.startedDays[routine.id] = dateKey(now);
}
function advanceStep(now) {
  const run = state.routineRun;
  run.index += 1;
  const step = run.routine.steps[run.index];
  if (step) run.end = now + step.minutes * minute;
  else {
    record({ id: run.id, type: "routine", name: run.routine.name, at: now, steps: run.index });
    state.routineRun = null;
    byId("announcer").textContent = "ルーティンを完了しました。";
  }
}
function reconcile(now) {
  let changed = false;
  const run = state.presetRun;
  if (run && run.paused == null && now >= run.end) {
    if (run.phase === "work") {
      record({ id: run.id, type: "focus", name: run.preset.name, at: run.end, duration: run.span, points: 5 });
      if (run.preset.rest) {
        run.phase = "rest";
        run.span = run.preset.rest * minute;
        run.end += run.span;
      } else state.presetRun = null;
    }
    if (run.phase === "rest" && now >= run.end) state.presetRun = null;
    changed = true;
  }
  while (state.routineRun && now >= state.routineRun.end && state.routineRun.routine.steps[state.routineRun.index].auto) {
    advanceStep(state.routineRun.end);
    changed = true;
  }
  const today = new Date(now);
  const weekday = (today.getDay() + 6) % 7;
  const time = `${String(today.getHours()).padStart(2, "0")}:${String(today.getMinutes()).padStart(2, "0")}`;
  if (!state.routineRun && document.visibilityState === "visible") {
    const scheduled = state.routines.find(routine => routine.scheduled && routine.time === time && routine.days.includes(weekday) && state.startedDays[routine.id] !== dateKey(now));
    if (scheduled) {
      startRoutine(scheduled, now);
      if (!sessionActive(page) && !byId("editor").open && !byId("reward").open) navigate("routine");
      byId("announcer").textContent = `${scheduled.name}を開始しました。`;
      changed = true;
    }
  }
  if (changed) save();
  return changed;
}
function navigate(destination) {
  page = destination;
  window.scrollTo(0, 0);
}
function cheer() {
  cheering = true;
  clearTimeout(cheerTimeout);
  cheerTimeout = setTimeout(() => {
    cheering = false;
    byId("main").querySelector(".mascot")?.classList.remove("celebrate");
  }, 1450);
}
const pokeTimers = new WeakMap();
function pokeMikke(button) {
  clearTimeout(pokeTimers.get(button));
  if (button.classList.contains("celebrate")) {
    button.classList.remove("celebrate");
    // Apply the resting style before restarting the animation on a rapid tap.
    void button.offsetWidth;
  }
  button.classList.add("celebrate");
  pokeTimers.set(button, setTimeout(() => {
    button.classList.remove("celebrate");
    pokeTimers.delete(button);
  }, 1300));
}
function render() {
  const inSession = sessionActive(page);
  document.querySelector(".app").classList.toggle("is-session", inSession);
  byId("header").hidden = inSession;
  byId("header").innerHTML = `<div class="brand"><span class="brand-medallion">${icon("ribbon")}</span>ミッケのおへや</div>
    ${button("navigate", `<strong id="total">${pointTotal()}</strong> pt`, "points", "star", 'data-page="records" aria-label="ポイントの記録を開く"')}`;
  byId("nav").innerHTML = menus.map(([id, label, symbol]) => {
    const current = id === page ? ' aria-current="page"' : "";
    const active = sessionActive(id) ? ' data-in-progress aria-description="実行中"' : "";
    return button("navigate", `<span>${label}</span>`, "", symbol, `data-page="${id}"${current}${active}`);
  }).join("");
  byId("main").innerHTML = `<p id="storage-warning" role="status" class="hint" ${storageAvailable ? "hidden" : ""}>端末に保存できません。この画面を閉じると記録が消えます。</p>` +
    ({ home: renderHome, timer: renderTimer, routine: renderRoutine, sleep: renderSleep, records: renderRecords })[page]();
  updateClocks(Date.now());
}
function renderHome() {
  const preset = state.presets[0];
  const active = state.presetRun || state.stopwatch;
  const message = greeting || (active ? "いっしょに、もうひとがんばり。" :
    lastFocus() ? "おかえり。今日のがんばり、見てたよ！" : "いっしょに、ちょっとだけやってみる？");
  const action = active
    ? button("navigate", "タイマーへ", "primary", "timer", 'data-page="timer"')
    : button("quick-start", `${escape(preset.name)}始める`, "primary", "play");
  return `<section class="room">
    <div class="scene-title">${icon("ribbon")}<h1>ミッケのおへや</h1><p>きょうも、いっしょに。</p></div>
    <div class="bubble" id="greeting">${message}</div>
    <button type="button" class="mascot ${cheering ? "celebrate" : ""}" data-action="greet" aria-label="ミッケに話しかける">${mikke("白くて丸い、大福みたいなミッケ")}</button>
    </section>
    <section class="card home-action">
      <div class="action-title">${tile("timer", "gold")}<div><h2>${active ? "タイマーを確認" : escape(preset.name)}</h2>
      <p>${active ? "おへやからタイマーに戻れます。" : `${restLabel(preset)} · 集中を終えると ＋5 pt`}</p></div></div>
      ${action}
    </section>`;
}
function renderTimer() {
  const run = state.presetRun;
  const watch = state.stopwatch;
  if (run || watch) {
    const running = run ? run.paused == null : watch.since != null;
    const resting = run?.phase === "rest";
    const title = watch ? "ストップウォッチ" : escape(run.preset.name);
    const status = !running ? "一時停止中" : watch ? "ストップウォッチ計測中" : resting ? "休憩中" : "タイマー実行中";
    const label = watch ? "経過時間" : resting ? "休憩の残り時間" : "集中の残り時間";
    const controls = button("toggle-timer", running ? "一時停止" : "再開", "primary", running ? "pause" : "play") +
      (watch ? button("finish-watch", "終えて記録") : button("cancel-timer", resting ? "休憩を終える" : "中止"));
    const next = run?.preset.rest && !resting
      ? `<div class="session-next">${icon("moon")}<span>このあと休憩</span><small>${run.preset.rest}分</small></div>`
      : "";
    return `<section class="card session-view" aria-labelledby="session-title">
      <header class="session-heading"><p class="session-status">${icon(resting ? "moon" : "timer")}${status}</p><h1 id="session-title">${title}</h1></header>
      <div class="session-clock">${dial("dial", "timer-value", label)}</div>
      <div class="session-footer"><div class="actions">${controls}</div>${next}</div>
    </section>`;
  }
  const isWatch = timerMode === "watch";
  const selected = state.presets.find(item => item.id === timerMode);
  const title = isWatch ? "ストップウォッチ" : escape(selected.name);
  const picks = state.presets.map(preset =>
    `<div class="row"><button type="button" class="picker item-main" data-action="pick-timer" data-id="${preset.id}" aria-pressed="${preset.id === timerMode}">${tile(preset.rest ? "moon" : "timer", preset.id === "five" ? "gold" : "")}<span><strong>${escape(preset.name)}</strong><small>${restLabel(preset)}</small></span></button>
    ${iconButton("edit-preset", `${escape(preset.name)}を編集`, "pencil", `data-id="${preset.id}"`)}</div>`
  ).join("");
  return banner("タイマー", "集中した時間を記録しよう") + `<div class="stack">
    <section class="card clock-card"><h2>${title}</h2>${dial("dial", "timer-value", isWatch ? "計測" : "集中")}
    <div class="actions">${button("start-timer", "スタート", "primary", "play", `data-id="${timerMode}"`)}</div></section>
    <section class="card"><div class="section-head"><h2>タイマーを選ぶ</h2></div><div class="list">${picks}
    <div class="row"><button type="button" class="picker item-main" data-action="pick-timer" data-id="watch" aria-pressed="${isWatch}">${tile("timer", "green")}<span><strong>ストップウォッチ</strong><small>かかった時間をはかる</small></span></button></div>
    </div></section></div>`;
}
function renderRoutine() {
  const run = state.routineRun;
  if (run) {
    const { routine, index } = run;
    const step = routine.steps[index];
    const next = routine.steps[index + 1];
    const finish = next ? "完了・次へ" : "完了";
    return `<section class="card session-view" aria-labelledby="session-title">
      <header class="session-heading">
        <p class="session-status">${icon("routine")}ルーティン実行中</p>
        <p class="session-context">${escape(routine.name)} <span>·</span> ${index + 1} / ${routine.steps.length}</p>
        <h1 id="session-title">${escape(step.name)}</h1>
      </header>
      <div class="session-clock">${dial("routine-dial", "routine-value", step.auto ? "時間になると自動で進みます" : "手動で完了", mikkeButton("ready"))}</div>
      <div class="session-footer">
        <div class="actions">${step.auto ? "" : button("complete-step", finish, "primary", "check")}${button("cancel-routine", "中止")}</div>
        <div class="session-next">${icon(next ? "routine" : "check")}
          <span>${next ? `次は ${escape(next.name)}` : "最後のステップ"}</span>${next ? `<small>${next.minutes}分</small>` : ""}
        </div>
      </div>
    </section>`;
  }
  const routine = state.routines.find(item => item.id === routineChoice) ?? state.routines[0];
  const days = routine.days.map(day => weekdays[day]).join("・") || "曜日未設定";
  return banner("ルーティン", "行動を順番に進めよう", "ready") + `<div class="stack">
    <section class="card"><div class="section-head"><h2>${escape(routine.name)}</h2>
    ${iconButton("edit-routine", "ルーティンを編集", "pencil", `data-id="${escape(routine.id)}"`)}</div>
    <div class="tags"><span class="tag">${days}</span><span class="tag">${escape(routine.time)}</span><span class="tag">${routine.scheduled ? "時刻に自動開始" : "手動で開始"}</span></div>
    <div class="list">${routine.steps.map((step, index) =>
      `<div class="row"><div class="item-main">${tile("routine")}
        <div><strong>${index + 1}. ${escape(step.name)}</strong><small>${step.minutes}分 · ${step.auto ? "自動進行" : "手動完了"}</small></div></div></div>`
    ).join("")}</div>
    <div class="actions routine-actions">${button("start-routine", "今すぐ始める", "primary", "play", `data-id="${escape(routine.id)}"`)}</div></section>
    <section class="card"><div class="section-head"><h2>ルーティン一覧</h2>${iconButton("add-routine", "ルーティンを追加", "plus")}</div>
      <div class="list">${state.routines.map(item => `<div class="row">${button("pick-routine", escape(item.name), "plain", "routine", `data-id="${escape(item.id)}" aria-pressed="${item.id === routine.id}"`)}<small>${escape(item.time)} · ${item.steps.length}ステップ</small></div>`).join("")}</div></section>
    </div>`;
}
function renderSleep() {
  const bed = state.records.filter(entry => entry.type === "bed").at(-1);
  const wake = state.records.filter(entry => entry.type === "wake").at(-1);
  return banner("おやすみ", "ねる時間と起きる時間", "sleepy") + `<div class="stack">
    <section class="card"><h2>目標時刻</h2><form class="goal-form" data-form="sleep">
    <div class="numbers"><label>ねる時間<input type="time" name="bed" value="${escape(state.sleep.bed)}" required></label>
    <label>起きる時間<input type="time" name="wake" value="${escape(state.sleep.wake)}" required></label></div>
    <button type="submit" class="secondary">目標を保存</button></form></section>
    <section class="card"><h2>手動で記録</h2><div class="numbers sleep-numbers">
    <div><small>最後のおやすみ</small><strong>${timeLabel(bed?.at)}</strong>${bed ? `<small>${dateLabel(bed.at).split(" ")[0]}</small>` : ""}</div>
    <div><small>最後のおはよう</small><strong>${timeLabel(wake?.at)}</strong>${wake ? `<small>${dateLabel(wake.at).split(" ")[0]}</small>` : ""}</div></div>
    <div class="actions">${button("sleep-log", "おやすみ", "primary", "moon", 'data-id="bed"')}${button("sleep-log", "おはよう", "secondary", "sun", 'data-id="wake"')}</div></section>
  </div>`;
}
const types = {
  focus: { icon: "timer", style: "gold", label: "集中" },
  watch: { icon: "timer", style: "", label: "計測" },
  routine: { icon: "routine", style: "green", label: "ルーティン" },
  bed: { icon: "moon", style: "", label: "就寝" },
  wake: { icon: "sun", style: "gold", label: "起床" },
};
function renderRecords() {
  const focus = state.records.filter(item => item.type === "focus");
  const totalMinutes = Math.floor(focus.reduce((sum, item) => sum + item.duration, 0) / minute);
  const date = dateKey(Date.now());
  const todayMinutes = Math.floor(focus.filter(item => dateKey(item.at) === date).reduce((sum, item) => sum + item.duration, 0) / minute);
  const entries = state.records.slice().sort((a, b) => b.at - a.at);
  return banner("記録", "ミッケと過ごした時間") + `<div class="stack">
    <section class="card numbers">
      <div><small>集めたポイント</small><strong>${pointTotal()} <small>pt</small></strong></div>
      <div><small>今日の集中</small><strong>${todayMinutes} <small>分</small></strong></div>
      <div><small>集中の合計</small><strong>${totalMinutes} <small>分</small></strong></div>
      <div><small>ルーティン完了</small><strong>${entries.filter(item => item.type === "routine").length} <small>回</small></strong></div>
    </section>
    <section class="card"><div class="section-head"><h2>これまでの記録</h2></div>
      ${entries.length ? `<div class="list">${entries.map(entry => {
        const type = types[entry.type];
        const detail = entry.duration != null ? (entry.type === "focus" ? ` · ${entry.duration / minute}分` : ` · ${clock(entry.duration, true)}`)
          : entry.steps ? ` · ${entry.steps}ステップ完了` : "";
        return `<div class="row"><div class="item-main">${tile(type.icon, type.style)}
        <div><strong>${escape(entry.name)}</strong><small>${dateLabel(entry.at)} · ${type.label}${detail}</small></div></div>
        ${entry.points ? `<span class="reward-points">${icon("star")} ＋${entry.points} pt</span>` : ""}</div>`;
      }).join("")}</div>` : '<p class="empty">まだ記録はありません。タイマーやおやすみを使うと、ここに残ります。</p>'}
    </section>
  </div>`;
}

function updateClocks(now) {
  const timer = byId("timer-value");
  if (timer) {
    const run = state.presetRun;
    const watch = state.stopwatch;
    const selected = state.presets.find(item => item.id === timerMode);
    const remaining = run ? timerLeft(run, now) : (selected?.work ?? 0) * minute;
    const up = !run && (Boolean(watch) || timerMode === "watch");
    const value = clock(up ? watchTime(watch, now) : remaining, up);
    if (timer.textContent !== value) timer.textContent = value;
    byId("dial").style.setProperty("--progress", run ? `${100 * (1 - remaining / run.span)}%` : "0%");
  }
  const routine = byId("routine-value");
  if (routine && state.routineRun) {
    const run = state.routineRun;
    const step = run.routine.steps[run.index];
    const remaining = Math.max(0, run.end - now);
    const value = clock(remaining);
    if (routine.textContent !== value) routine.textContent = value;
    const label = byId("routine-dial-label");
    if (!remaining && label.textContent !== "完了待ち") label.textContent = "完了待ち";
    byId("routine-dial").style.setProperty("--progress", `${100 * (1 - remaining / (step.minutes * minute))}%`);
  }
}
function showReward() {
  const latest = lastFocus();
  const reward = byId("reward");
  if (!latest || state.shownReward === latest.id || document.visibilityState !== "visible" || byId("editor").open || reward.open) return;
  reward.dataset.record = latest.id;
  reward.innerHTML = `<div class="reward-points">${icon("star")} ＋${latest.points} pt</div>
    <div class="reward-mascot">${mikke("にっこりして跳ねるミッケ")}</div>
    <h2 id="reward-title">やったね！</h2><p>${escape(latest.name)}、おつかれさま！</p>
    <div class="actions">${button("reward-nav", "おへやへ", "primary", "home", 'data-page="home"')}
    ${button("reward-nav", "記録を見る", "secondary", "records", 'data-page="records"')}</div>
    ${state.presetRun?.phase === "rest" ? button("reward-nav", "休憩タイマーへ", "plain reward-return", "timer", 'data-page="timer"') : ""}`;
  reward.showModal();
}
function acknowledgeReward() {
  state.shownReward = byId("reward").dataset.record;
  cheer();
  greeting = "やったね！いっしょにできたね。";
  save();
}
function presetEditor(preset) {
  const editor = byId("editor");
  editor.innerHTML = `<h2 id="editor-title">タイマーを編集</h2>
    <form data-form="preset" data-id="${preset.id}">
    <label>名前<input name="name" value="${escape(preset.name)}" required maxlength="28"></label>
    <label>集中（分）<input name="work" type="number" min="1" max="180" value="${preset.work}" required></label>
    <label>休憩（分）<input name="rest" type="number" min="0" max="60" value="${preset.rest}" required></label>
    <p class="hint">休憩を入れないときは 0 分にします。</p>
    <div class="actions">${button("close-editor", "戻る")}<button type="submit" class="primary">保存</button></div></form>`;
  editor.showModal();
}
function readDraft() {
  const form = byId("editor").querySelector("form");
  const data = new FormData(form);
  return {
    id: form.dataset.id, name: data.get("name"), time: data.get("time"),
    days: data.getAll("day").map(Number), scheduled: data.has("scheduled"),
    steps: data.getAll("step-name").map((name, index) => ({
      name, minutes: data.getAll("step-minutes")[index], auto: data.getAll("step-mode")[index] === "auto",
    })),
  };
}
function routineEditor(routine, focusIndex) {
  const editor = byId("editor");
  editor.innerHTML = `<h2 id="editor-title">ルーティンを${state.routines.some(item => item.id === routine.id) ? "編集" : "追加"}</h2>
    <form data-form="routine" data-id="${escape(routine.id)}">
    <label>名前<input name="name" required maxlength="28" value="${escape(routine.name)}"></label>
    <fieldset><legend>曜日</legend><div class="day-pills">${weekdays.map((day, index) =>
      `<label>${day}<input type="checkbox" name="day" value="${index}" ${routine.days.includes(index) ? "checked" : ""}></label>`).join("")}</div></fieldset>
    <label>開始時刻<input type="time" name="time" required value="${escape(routine.time)}"></label>
    <label class="inline-check"><input type="checkbox" name="scheduled" ${routine.scheduled ? "checked" : ""}>画面を開いているとき、設定時刻に自動開始</label>
    <fieldset><legend>行動の順番</legend>${routine.steps.map((step, index) => `
      <div class="step-fields"><div class="spread"><strong>ステップ ${index + 1}</strong><div class="step-buttons">
      ${iconButton("move-step-up", `ステップ ${index + 1} を上へ`, "up", `data-index="${index}" ${index === 0 ? "disabled" : ""}`)}
      ${iconButton("move-step-down", `ステップ ${index + 1} を下へ`, "down", `data-index="${index}" ${index === routine.steps.length - 1 ? "disabled" : ""}`)}
      ${iconButton("remove-step", `ステップ ${index + 1} を削除`, "minus", `data-index="${index}" ${routine.steps.length === 1 ? "disabled" : ""}`)}</div></div>
      <label>行動<input name="step-name" maxlength="35" required value="${escape(step.name)}"></label>
      <div class="field-pair"><label>分数<input name="step-minutes" type="number" min="1" max="180" required value="${escape(step.minutes)}"></label>
      <label>進め方<select name="step-mode"><option value="manual" ${step.auto ? "" : "selected"}>手動完了</option>
      <option value="auto" ${step.auto ? "selected" : ""}>自動進行</option></select></label></div></div>`).join("")}</fieldset>
    ${button("add-step", "行動を追加", "plain", "plus", routine.steps.length >= 20 ? "disabled" : "")}
    <div class="actions">${button("close-editor", "戻る")}<button type="submit" class="primary">保存</button></div></form>`;
  if (!editor.open) editor.showModal();
  if (focusIndex != null) editor.querySelectorAll('input[name="step-name"]')[focusIndex]?.focus();
}
function changeSteps(action, index) {
  const draft = readDraft();
  const steps = draft.steps;
  if (action === "add-step") {
    steps.push({ name: "", minutes: 1, auto: false });
    routineEditor(draft, steps.length - 1);
    return;
  }
  if (action === "remove-step") {
    steps.splice(index, 1);
    routineEditor(draft, Math.min(index, steps.length - 1));
    return;
  }
  const target = index + (action === "move-step-up" ? -1 : 1);
  [steps[index], steps[target]] = [steps[target], steps[index]];
  routineEditor(draft, target);
}
function tick() {
  const now = Date.now();
  if (reconcile(now)) render();
  updateClocks(now);
  showReward();
}
function toggleTimer(now) {
  const run = state.presetRun;
  const watch = state.stopwatch;
  if (run) {
    if (run.paused == null) run.paused = timerLeft(run, now);
    else {
      run.end = now + run.paused;
      run.paused = null;
    }
  } else if (watch) {
    if (watch.since != null) {
      watch.elapsed = watchTime(watch, now);
      watch.since = null;
    } else watch.since = now;
  }
}
function editAction(action, id, index) {
  switch (action) {
    case "edit-preset": presetEditor(state.presets.find(item => item.id === id)); break;
    case "add-routine": routineEditor({ id: uid(), name: "", time: "07:00", days: [], scheduled: false, steps: [{ name: "", minutes: 1, auto: false }] }); break;
    case "edit-routine": routineEditor(state.routines.find(item => item.id === id)); break;
    case "close-editor": byId("editor").close(); break;
    default: changeSteps(action, index);
  }
}
const editActions = new Set(["edit-preset", "add-routine", "edit-routine", "close-editor", "add-step", "remove-step", "move-step-up", "move-step-down"]);
function commitAndRender() {
  save();
  render();
  showReward();
}
document.addEventListener("click", event => {
  const target = event.target.closest("button[data-action]");
  if (!target) return;
  const { action, id, index, page: destination } = target.dataset;
  if (action === "poke-mikke") {
    pokeMikke(target);
    return;
  }
  if (editActions.has(action)) {
    editAction(action, id, Number(index));
    return;
  }
  const now = Date.now();
  reconcile(now);
  switch (action) {
    case "navigate": navigate(destination); break;
    case "greet":
      cheer();
      greeting = greeting === "きてくれて、うれしいな！" ? "きょうは、なにから始めよう？" : "きてくれて、うれしいな！";
      break;
    case "quick-start":
      greeting = "";
      timerMode = state.presets[0].id;
      startPreset(state.presets[0], now);
      break;
    case "pick-timer": timerMode = id; break;
    case "start-timer":
      if (id === "watch" && !state.presetRun && !state.stopwatch) state.stopwatch = { id: uid(), since: now, elapsed: 0 };
      else if (id !== "watch") startPreset(state.presets.find(preset => preset.id === id), now);
      break;
    case "toggle-timer": toggleTimer(now); break;
    case "cancel-timer": state.presetRun = null; break;
    case "finish-watch": {
      const watch = state.stopwatch;
      if (!watch) break;
      const duration = watchTime(watch, now);
      if (duration >= 1000) record({ id: watch.id, type: "watch", name: "ストップウォッチ", at: now, duration });
      state.stopwatch = null;
      byId("announcer").textContent = duration >= 1000 ? "計測を記録しました。" : "計測は1秒未満でした。";
      break;
    }
    case "pick-routine": routineChoice = id; break;
    case "start-routine": startRoutine(state.routines.find(item => item.id === id), now); break;
    case "complete-step": {
      const run = state.routineRun;
      if (run && !run.routine.steps[run.index].auto) advanceStep(now);
      break;
    }
    case "cancel-routine": state.routineRun = null; break;
    case "sleep-log": {
      const name = id === "bed" ? "おやすみ" : "おはよう";
      if (!state.records.some(item => item.type === id && now - item.at < 1000)) record({ id: uid(), type: id, name, at: now });
      byId("announcer").textContent = `${name}を記録しました。`;
      break;
    }
    case "reward-nav":
      acknowledgeReward();
      byId("reward").close();
      navigate(destination);
      break;
    default: return;
  }
  commitAndRender();
});
document.addEventListener("submit", event => {
  const form = event.target;
  const kind = form.dataset.form;
  if (!kind) return;
  event.preventDefault();
  const data = new FormData(form);
  if (kind === "sleep") {
    state.sleep = { bed: data.get("bed"), wake: data.get("wake") };
    save();
    const confirmation = document.createElement("p");
    confirmation.className = "hint";
    confirmation.setAttribute("role", "status");
    confirmation.textContent = "目標を保存しました。";
    form.querySelector('[role="status"]')?.remove();
    form.append(confirmation);
    return;
  }
  for (const input of form.querySelectorAll('input[name="name"], input[name="step-name"]')) {
    if (input.value.trim()) continue;
    input.setCustomValidity("名前を入力してください。");
    input.reportValidity();
    return;
  }
  if (kind === "preset") {
    const preset = state.presets.find(item => item.id === form.dataset.id);
    Object.assign(preset, { name: data.get("name").trim(), work: Number(data.get("work")), rest: Number(data.get("rest")) });
  }
  if (kind === "routine") {
    const draft = readDraft();
    if (draft.scheduled && !draft.days.length) {
      const day = form.querySelector('input[name="day"]');
      day.setCustomValidity("自動開始する曜日を選んでください。");
      day.reportValidity();
      return;
    }
    draft.name = draft.name.trim();
    draft.steps = draft.steps.map(step => ({ ...step, name: step.name.trim(), minutes: Number(step.minutes) }));
    const existing = state.routines.findIndex(item => item.id === draft.id);
    if (existing === -1) state.routines.push(draft);
    else state.routines[existing] = draft;
    routineChoice = draft.id;
  }
  byId("editor").close();
  commitAndRender();
});
document.addEventListener("input", event => {
  if (event.target.name === "day" || event.target.name === "scheduled") {
    byId("editor").querySelector('input[name="day"]')?.setCustomValidity("");
  } else event.target.setCustomValidity?.("");
});
byId("reward").addEventListener("cancel", () => {
  acknowledgeReward();
  render();
});
byId("editor").addEventListener("close", showReward);
window.addEventListener("storage", event => {
  if (event.key !== key && event.key != null) return;
  state = load();
  if (byId("reward").open && byId("reward").dataset.record === state.shownReward) byId("reward").close();
  tick();
  render();
});
document.addEventListener("visibilitychange", tick);
window.addEventListener("pageshow", tick);

reconcile(Date.now());
render();
showReward();
setInterval(tick, 250);
