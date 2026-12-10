"use strict";
// きなこのおへや: ミニミニきなこの台帳を、部屋のキャラの動きで見せる画面。
// データの形(board)は Mac の kinako.py が書き出す要約と同じ。本文は含めない。
// { updated_at, tasks: [{ id, title, assignee, status, deadline, cc_kinako, updated_at, stale, help, chat_url }],
//   chats: [{ member, title, app, url, status, updated_at }] }  ← 作業中チャットへのリンク（台帳と同じく本人だけに届ける）

const MEMBERS = [
  { id: "banto", name: "番頭", look: "mikke", role: "見張り・仕分け" },
  { id: "codex", name: "Codex", look: "daikon", role: "開発" },
  { id: "luna", name: "Luna", look: "bunny", role: "投稿" },
  { id: "claude", name: "Claude", look: "girl", role: "企画・文章" },
  { id: "kinako", name: "きなこ", look: "kinako", role: "スケジュール見張り" },
  { id: "gemini", name: "Gemini", look: "gemini", role: "Antigravity（T3 Code経由）" },
];
// おへやに出す子（端末に保存）。番頭はいつもいる
const SHOWN_KEY = "kinako.room.shown";
const shown = () => { try { const v = JSON.parse(localStorage.getItem(SHOWN_KEY)); if (Array.isArray(v)) return new Set(["banto", ...v]); } catch {} return new Set(MEMBERS.map(m => m.id)); };
const visibleMembers = () => { const s = shown(); return MEMBERS.filter(m => s.has(m.id)); };
const SLOTS = { center: { x: 50, y: 90, h: 25 }, side: [
  { x: 15, y: 68, h: 12 }, { x: 85, y: 68, h: 12 }, { x: 19, y: 95, h: 15 }, { x: 81, y: 95, h: 15 }, { x: 50, y: 64, h: 10 },
] };
const SCALE = { girl: 1.45, bunny: 1.15, kinako: 1.1 };
const ACTIVE = ["助けて", "OK待ち", "送信OK待ち", "確認待ち", "実行中", "待ち", "振り分け済み", "作業中", "依頼中"];
const ASK = { "OK待ち": { action: "ok", label: "OK" }, "送信OK待ち": { action: "go", label: "送ってOK" }, "確認待ち": { action: "done", label: "完了にする" } };
// 本物のデータ（Supabase）。publishable キーは公開してよい鍵。中身は「本人だけ」の関数でしか読めない
const SUPA_URL = "https://gfuzmxkhhouhdrpjwajn.supabase.co";
const SUPA_KEY = "sb_publishable_dj19Fkdm5oHjbWaTPW73_A_DDL3blnd";
const supa = globalThis.supabase?.createClient ? globalThis.supabase.createClient(SUPA_URL, SUPA_KEY) : null;
let live = false;
const $ = id => document.getElementById(id);
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const limitOf = id => { const l = (board.limits || {})[id]; return l && l.same_as ? (board.limits || {})[l.same_as] && { ...(board.limits || {})[l.same_as], shared: l.same_as } : l; };
const timeOf = t => { const d = new Date(t); return isNaN(d) ? String(t) : d.toLocaleTimeString("ja-JP", { hour: "2-digit", minute: "2-digit" }); };
const nameOf = id => MEMBERS.find(m => m.id === id)?.name ?? "だれか";
let board = { tasks: [] };
let selected = null;
let lastCenter = null;
const sentOk = new Set();

function sprite(look, idle) {
  const a = "assets/";
  if (look === "girl") return `<img class="k-base" src="${a}girl-standing.png" alt="">`;
  if (look === "bunny") return `<img class="k-base" src="${a}bunny-body.png" alt="">`;
  if (look === "kinako") return `<img class="k-base" src="${a}kinako-body.png" alt=""><img src="${a}kinako-${idle ? "sleepy" : "neutral"}.png" alt="">` +
    (idle ? "" : `<img class="k-blink" src="${a}kinako-blink.png" alt=""><img class="k-mouth" src="${a}kinako-talk.png" alt="">`);
  const body = look === "daikon" ? "daikon" : "mikke";
  const face = idle ? (body === "daikon" ? "blink" : "sleepy") : "neutral";
  const scarf = look === "gemini" ? `<img class="k-hat" src="${a}shop-scarf.png" alt="" style="left:18%;top:61%;width:62%;height:auto">` +
    `<img class="k-hat" src="${a}shop-bow.png" alt="" style="left:58%;top:-6%;width:34%;height:auto;transform:rotate(14deg)">` : "";
  const hat = look === "kinako" ? `<img class="k-hat" src="${a}shop-hat.png" alt="" style="left:29%;top:-25%;width:51%;height:auto;transform:rotate(7deg)">` : "";
  return `<img class="k-base" src="${a}${body}-body.png" alt=""><img src="${a}${body}-${face}.png" alt="">` +
    (idle ? "" : `<img class="k-blink" src="${a}${body}-blink.png" alt="">`) + hat + scarf;
}

// 台帳から「真ん中で話す子」と「みんなの様子」を決める
function scene(tasks) {
  const active = tasks.filter(t => ACTIVE.includes(t.status));
  const recent = list => [...list].sort((p, q) => String(q.updated_at).localeCompare(String(p.updated_at)))[0];
  const help = recent(active.filter(t => t.status === "助けて"));
  const ask = recent(active.filter(t => ASK[t.status] && !sentOk.has(t.id)));
  const work = recent(active.filter(t => t.status !== "助けて" && !ASK[t.status]));
  let talk;
  if (help) talk = { who: help.assignee || "banto", state: "help", text: `わからない、きなこー！「${help.title}」${help.help ? `<br><small>${esc(help.help.replace(/^わからない、きなこー！\s*/, ""))}</small>` : ""}` };
  else if (ask && ask.status === "確認待ち") talk = { who: ask.assignee || "banto", state: "working", text: `「${ask.title}」、終わったよ！ 確かめてね。`, ask };
  else if (ask && ask.status === "送信OK待ち") talk = { who: "banto", state: "working", text: `「${ask.title}」を${nameOf(ask.assignee)}に送ってもいい？`, ask };
  else if (ask) talk = { who: "banto", state: "working", text: `「${ask.title}」は、フミオさんのOKが要るよ。${ask.deadline ? `締切は ${ask.deadline}。` : ""}`, ask };
  else if (work && work.status === "振り分け済み") talk = { who: "banto", state: "working", text: `「${work.title}」を${nameOf(work.assignee)}に振り分けたよ。${work.deadline ? `締切は ${work.deadline}。` : ""}` };
  else if (work && work.status === "待ち") talk = { who: work.assignee || "banto", state: "working", text: `「${work.title}」、利用上限で休憩中。${work.retry_after ? `${timeOf(work.retry_after)}ごろ再開するね。` : "回復したら続けるね。"}` };
  else if (work) talk = { who: work.assignee || "banto", state: "working", text: `「${work.title}」、${work.status === "依頼中" ? "受け取ったよ。これから始めるね" : "いまやってるよ"}。` };
  else talk = { who: "banto", state: "working", text: "いまは静か。お仕事はぜんぶ片付いてるよ。" };

  const states = {};
  for (const m of MEMBERS) {
    const mine = active.filter(t => t.assignee === m.id || (m.id === "kinako" && t.cc_kinako));
    let state = "idle", tag = "おやすみ";
    if (m.id === "kinako" && mine.length) { state = "waiting"; tag = "いっしょに見張り中"; }
    else if (mine.some(t => t.status === "助けて")) { state = "help"; tag = "たすけて"; }
    else if (mine.some(t => t.status === "実行中" || t.status === "作業中")) { state = "waiting"; tag = "作業中"; }
    else if (mine.some(t => t.status === "確認待ち")) { state = "waiting"; tag = "確認待ち"; }
    else if (mine.some(t => t.status === "待ち")) { state = "idle"; tag = "上限で休憩中"; }
    else if (mine.length) { state = "waiting"; tag = mine.some(t => t.status === "OK待ち" || t.status === "送信OK待ち") ? "OK待ち" : "順番待ち"; }
    if (m.id === "banto" && state === "idle") { state = "waiting"; tag = "見張り中"; }
    const lim = limitOf(m.id);
    if (lim && lim.left === 0) { state = "idle"; tag = `力尽き中${lim.resets_at ? `・${timeOf(lim.resets_at)}回復` : ""}`; }
    states[m.id] = { state, tag, stale: mine.some(t => t.stale), tasks: mine };
  }
  if (!states[talk.who]) talk.who = "banto";
  states[talk.who].state = talk.state;
  return { talk, states };
}

function draw() {
  const room = $("k-room");
  const hour = new Date().getHours();
  room.dataset.light = hour >= 19 || hour < 5 ? "night" : "day";
  const { talk, states } = scene(board.tasks || []);
  const vis = visibleMembers();
  if (!vis.some(m => m.id === talk.who)) { talk.who = "banto"; states.banto.state = talk.state; }
  room.querySelectorAll(".k-member").forEach(el => { if (!vis.some(m => m.id === el.dataset.id)) el.remove(); });
  let side = 0;
  for (const m of vis) {
    let el = room.querySelector(`[data-id="${m.id}"]`);
    if (!el) {
      el = document.createElement("button");
      el.type = "button";
      el.className = `k-member k-${m.look}`;
      el.dataset.id = m.id;
      el.addEventListener("click", () => { selected = selected === m.id ? null : m.id; drawPanel(); });
      room.append(el);
    }
    const s = states[m.id];
    const center = talk.who === m.id;
    const slot = center ? SLOTS.center : SLOTS.side[side++];
    const h = slot.h * (SCALE[m.look] || 1);
    const moved = el.style.left && el.style.left !== `${slot.x}%`;
    el.style.left = `${slot.x}%`; el.style.top = `${slot.y}%`; el.style.height = `${h}%`;
    el.style.zIndex = center ? 3 : Math.round(slot.y);
    el.toggleAttribute("data-center", center);
    el.toggleAttribute("data-stale", s.stale);
    el.dataset.state = s.state;
    el.setAttribute("aria-label", `${m.name}（${m.role}）: ${s.tag}`);
    el.innerHTML = `<span class="k-sprite">${sprite(m.look, s.state === "idle")}</span>${s.state === "idle" ? '<span class="k-zzz">z</span>' : ""}<span class="k-tag">${esc(m.name)}・${esc(center ? "おはなし中" : s.tag)}</span>`;
    if (moved) { el.classList.add("is-walking"); setTimeout(() => el.classList.remove("is-walking"), 1600); }
  }
  const bubble = $("k-bubble");
  if (lastCenter !== talk.who + talk.text) {
    lastCenter = talk.who + talk.text;
    bubble.classList.toggle("is-help", talk.state === "help");
    bubble.innerHTML = `<span class="k-who">${esc(nameOf(talk.who))}</span>${talk.text.replace(/「(.*?)」/g, (_, t) => `「${esc(t)}」`)}` +
      (talk.ask ? `<br><button class="k-ok" type="button" data-ok="${esc(talk.ask.id)}" data-act="${ASK[talk.ask.status].action}">${ASK[talk.ask.status].label}</button>` : "");
    bubble.querySelector(".k-ok")?.addEventListener("click", e => sendOk(e.currentTarget.dataset.ok, e.currentTarget.dataset.act));
  }
  $("k-updated").textContent = board.updated_at ? `更新 ${new Date(board.updated_at).toLocaleTimeString("ja-JP", { hour: "2-digit", minute: "2-digit" })}` : "";
  drawPanel(states);
  if ($("k-drawer").classList.contains("is-open")) drawChats();
}

function drawPanel(states = scene(board.tasks || []).states) {
  const panel = $("k-panel");
  if (selected) {
    const m = MEMBERS.find(x => x.id === selected);
    const list = states[selected].tasks;
    $("k-sheet-title").textContent = `${m.name}（${m.role}）の仕事`;
    setSheet(true);
    panel.innerHTML =
      (list.length ? list.map(taskRow).join("") : `<p class="k-empty">いまは持っている仕事はありません。</p>`);
    return;
  }
  const active = (board.tasks || []).filter(t => ACTIVE.includes(t.status));
  $("k-sheet-title").textContent = `動いている仕事（${active.length}）`;
  panel.innerHTML =
    (active.length ? active.map(taskRow).join("") : `<p class="k-empty">ありません。キャラを押すと、その子の仕事が見られます。</p>`);
}
const safeUrl = u => /^https:\/\//.test(String(u || "")) ? String(u) : "";
const taskRow = t => `<div class="k-task"><strong>${esc(t.title)}</strong>${safeUrl(t.chat_url) ? `<a href="${esc(safeUrl(t.chat_url))}" target="_blank" rel="noopener">チャット ↗</a>` : ""}<small>${esc(nameOf(t.assignee))}・${esc(t.status)}${t.deadline ? `・締切 ${esc(t.deadline)}` : ""}${t.stale ? "・⚠️止まってる？" : ""}</small></div>`;

// ---------- 下の段：動いている仕事（下から上へスワイプで出てくる） ----------
function setSheet(open) {
  $("k-sheet").classList.toggle("is-open", open);
  $("k-sheet-handle").setAttribute("aria-expanded", String(open));
  if (!open && selected) { selected = null; drawPanel(); }
}
$("k-sheet-handle").addEventListener("click", () => setSheet(!$("k-sheet").classList.contains("is-open")));

// ---------- 左から引き出す「作業中のチャット」 ----------
function drawChats() {
  const chats = (board.chats || []).filter(c => safeUrl(c.url));
  const rows = MEMBERS.map(m => {
    const mine = chats.filter(c => c.member === m.id);
    const face = `<span class="k-face k-${m.look}"><span class="k-sprite">${sprite(m.look, false)}</span></span>`;
    if (!mine.length) return `<div class="k-chat is-none">${face}<span><strong>${esc(m.name)}</strong><small>いま開いているチャットはありません</small></span></div>`;
    return mine.map(c => `<a class="k-chat" href="${esc(safeUrl(c.url))}" target="_blank" rel="noopener">${face}<span><strong>${esc(m.name)}・${esc(c.title || "チャット")}</strong><small>${esc(c.app || "")}${c.status ? `・${esc(c.status)}` : ""}</small></span><span class="k-go">↗</span></a>`).join("");
  });
  $("k-chats").innerHTML = rows.join("");
}
function setDrawer(open) {
  $("k-drawer").classList.toggle("is-open", open);
  $("k-drawer").setAttribute("aria-hidden", String(!open));
  $("k-shade").hidden = !open;
  $("k-open-chats").setAttribute("aria-expanded", String(open));
  if (open) drawChats();
}
$("k-open-chats").addEventListener("click", () => setDrawer(true));
$("k-close-chats").addEventListener("click", () => setDrawer(false));
$("k-shade").addEventListener("click", () => setDrawer(false));
let swipe;
document.addEventListener("touchstart", e => { const t = e.touches[0]; swipe = { x: t.clientX, y: t.clientY, edge: t.clientX < 32, sheet: Boolean(e.target.closest("#k-sheet")) || t.clientY > innerHeight - 150 }; }, { passive: true });
document.addEventListener("touchend", e => {
  if (!swipe) return;
  const t = e.changedTouches[0], dyRaw = t.clientY - swipe.y;
  if (Math.abs(dyRaw) > 50 && Math.abs(t.clientX - swipe.x) < 60 && swipe.sheet) {   // 下の段：上へ→出す、下へ→しまう
    const body = $("k-sheet").querySelector(".k-sheet-body");
    if (dyRaw < 0) setSheet(true);
    else if (body.scrollTop <= 0) setSheet(false);
    swipe = null; return;
  }
  const open = $("k-drawer").classList.contains("is-open");
  if (!open && swipe.edge && dx > 50 && dy < 60) setDrawer(true);       // 左端から右へ → 開く
  else if (open && dx < -50 && dy < 60) setDrawer(false);                // 左へ戻す → 閉じる
  swipe = null;
}, { passive: true });

// OKボタン: Supabase の「お返事箱」に入れ、Mac の橋が台帳に記録する（1分ほどで反映）
async function sendOk(id, action = "ok") {
  const btn = $("k-bubble").querySelector(".k-ok");
  if (btn) btn.disabled = true;
  if (live) {
    const { error } = await supa.rpc("kinako_reply", { p_task_id: id, p_action: action });
    if (error) { if (btn) { btn.disabled = false; btn.textContent = "送れなかった…もう一度"; } return; }
  }
  sentOk.add(id);
  if (btn) btn.textContent = live ? "Macに伝えたよ（1分ほどで反映）" : "送ったよ（お試し）";
  setTimeout(draw, 2500);
}

// ---------- ログイン（Googleで、本人だけ） ----------
function drawAuth(user, note = "") {
  const box = $("k-auth");
  if (!supa) { box.innerHTML = `<span class="k-source">ログインの部品が読めませんでした</span>`; return; }
  box.innerHTML = user
    ? `<span class="k-source">${esc(note || "ログイン中")}</span> <button type="button" id="k-logout">ログアウト</button>`
    : `<button type="button" id="k-login" class="k-login">Googleでログインして本物を見る</button>${note ? `<span class="k-source">${esc(note)}</span>` : ""}`;
  $("k-login")?.addEventListener("click", () => supa.auth.signInWithOAuth({ provider: "google", options: { redirectTo: location.origin + location.pathname } }));
  $("k-logout")?.addEventListener("click", async () => { await supa.auth.signOut(); live = false; load(); });
}
async function loadLive() {
  if (!supa) return false;
  const { data: { session } } = await supa.auth.getSession();
  if (!session) { drawAuth(null); return false; }
  const { data, error } = await supa.rpc("kinako_board");
  if (error) { live = false; drawAuth(session.user, "このアカウントでは見られません"); return false; }
  board = data || { tasks: [] };
  live = true;
  const synced = board.synced_at ? new Date(board.synced_at) : null;
  const late = synced && Date.now() - synced > 10 * 60000;
  $("k-source").textContent = synced ? `表示中: Macの台帳（${timeOf(board.synced_at)}に同期${late ? "・Macがお休み中かも" : ""}）` : "表示中: Macの台帳（まだ同期されていません）";
  drawAuth(session.user, "本物を表示中");
  draw();
  return true;
}

async function load() {
  if (await loadLive()) return;
  for (const [src, label] of [["kinako/demo.json", "お試しデータ"]]) {
    try {
      const r = await fetch(`${src}?t=${Date.now()}`, { cache: "no-store" });
      if (!r.ok) continue;
      board = await r.json();
      $("k-source").textContent = `表示中: ${label}`;
      return draw();
    } catch { /* 次を試す */ }
  }
  $("k-source").textContent = "データが読めませんでした";
  draw();
}

// お試し: 場面を順番に切り替えて、キャラが入れ替わる様子を見せる
let demoTimer;
$("k-demo").addEventListener("click", async () => {
  if (demoTimer) { clearInterval(demoTimer); demoTimer = null; $("k-demo").textContent = "▶ 動きを見る（お試し）"; return load(); }
  const demo = await (await fetch("kinako/demo.json", { cache: "no-store" })).json();
  let i = 0;
  const step = () => { board = { ...demo.scenes[i++ % demo.scenes.length], chats: demo.chats, limits: demo.limits }; $("k-source").textContent = `お試し ${((i - 1) % demo.scenes.length) + 1}/${demo.scenes.length}`; draw(); };
  step(); demoTimer = setInterval(step, 6000);
  $("k-demo").textContent = "■ お試しを止める";
});

// ---------- おへやに出す子を選ぶ ----------
$("k-open-members").addEventListener("click", () => {
  const s = shown();
  $("k-members-list").innerHTML = MEMBERS.map(m => `<label class="k-check"><input type="checkbox" value="${m.id}" ${s.has(m.id) ? "checked" : ""} ${m.id === "banto" ? "disabled" : ""}>
    <span class="k-face k-${m.look}"><span class="k-sprite">${sprite(m.look, false)}</span></span><span><strong>${esc(m.name)}</strong><small>${esc(m.role)}${m.id === "banto" ? "・いつもいます" : ""}</small></span></label>`).join("");
  $("k-members-sheet").showModal();
});
$("k-members-list").addEventListener("change", () => {
  const ids = [...$("k-members-list").querySelectorAll("input:checked")].map(i => i.value).filter(id => id !== "banto");
  localStorage.setItem(SHOWN_KEY, JSON.stringify(ids));
  lastCenter = null; draw();
});
$("k-members-close").addEventListener("click", () => $("k-members-sheet").close());

// ---------- 電池ボタン：みんなの残りレート ----------
// board.limits[member] = { left: 0〜100 か null, label: "5時間枠" など, resets_at, note, checked_at, same_as: 同じ枠を使う子 }
function batteryRow(m) {
  const l = limitOf(m.id);
  const left = l && typeof l.left === "number" ? Math.max(0, Math.min(100, l.left)) : null;
  const level = left == null ? "unknown" : left === 0 ? "empty" : left < 20 ? "low" : left < 50 ? "mid" : "high";
  const text = l?.text ?? (left == null ? "？" : `${left}%`);
  const sub = [l?.label, l?.shared ? `${nameOf(l.shared)}と同じ枠` : "", left === 0 && l?.resets_at ? `${timeOf(l.resets_at)}に回復` : l?.resets_at ? `${timeOf(l.resets_at)}にリセット` : "", l?.note,
    l?.checked_at ? `${timeOf(l.checked_at)}に確認` : "", !l ? "まだ測れていません" : ""].filter(Boolean).join("・");
  return `<div class="k-batt-row"><span class="k-face k-${m.look}"><span class="k-sprite">${sprite(m.look, left === 0)}</span></span>
    <span class="k-batt-info"><strong>${esc(m.name)}</strong><small>${esc(sub)}</small></span>
    <span class="k-batt k-batt-${level}" aria-label="${esc(m.name)}の残り ${esc(text)}"><span style="width:${left ?? 100}%"></span><em>${esc(text)}</em></span></div>`;
}
$("k-open-battery").addEventListener("click", () => {
  $("k-battery-list").innerHTML = MEMBERS.map(batteryRow).join("");
  $("k-battery-sheet").showModal();
});
$("k-battery-close").addEventListener("click", () => $("k-battery-sheet").close());

// ---------- 真ん中の＋：ミニミニきなこに話しかける ----------
// 本番では Supabase の受け箱に入れ、Mac の見回りが inbox/ に .txt として取り込む（取り込んだら橋からは消す）。
let heard = null;
$("k-talk").addEventListener("click", () => { $("k-talk-sheet").showModal(); $("k-talk-form").text.focus(); });
$("k-talk-cancel").addEventListener("click", () => $("k-talk-sheet").close());
$("k-talk-form").addEventListener("submit", async e => {
  const form = e.currentTarget, text = form.text.value.trim(), kind = form.kind.value;
  if (!text) { e.preventDefault(); return; }
  if (live) {
    const { error } = await supa.rpc("kinako_say", { p_kind: kind, p_body: text });
    if (error) { $("k-bubble").innerHTML = `<span class="k-who">番頭</span>うまく受け取れなかった…もう一度送ってね。`; lastCenter = null; return; }
  }
  heard = { kind, text };
  form.reset();
  const bubble = $("k-bubble");
  bubble.classList.remove("is-help");
  bubble.innerHTML = `<span class="k-who">番頭</span>${kind === "メモ" ? "思いつき、メモしておいたよ！" : "受け取ったよ！ 仕分けして担当に渡すね。"}<br><small>「${esc(text.slice(0, 40))}${text.length > 40 ? "…" : ""}」${live ? "（Macに届けたよ。1分ほどで台帳に入ります）" : "（お試し：ログインするとMacに届きます）"}</small>`;
  lastCenter = null;
  const banto = $("k-room").querySelector('[data-id="banto"] .k-sprite');
  banto?.animate([{ transform: "translateY(0)" }, { transform: "translateY(-12%)" }, { transform: "translateY(0)" }], { duration: 600 });
  setTimeout(() => { if (!demoTimer) draw(); }, 6000);
});

supa?.auth.onAuthStateChange((event) => { if (event === "SIGNED_IN" || event === "SIGNED_OUT") load(); });
load();
setInterval(() => { if (!demoTimer) load(); }, 30000);
