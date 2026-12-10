"use strict";
// きなこモード：いつものミッケのおへやの中で、ミニミニきなこ達の仕事の様子を見せる。
// 部屋・着せ替え・下のメニューは本体（app.js）のものをそのまま使い、ここでは上に重ねるだけ。
// 本体からは render() の最後に kinakoMode.afterRender(page) が呼ばれる。
// データ（board）は Mac の bridge.py が Supabase に送る要約。本文は含まない。
//   { updated_at, tasks: [{ id, title, assignee, status, deadline, cc_kinako, updated_at, stale, help, chat_url, retry_after }],
//     chats: [{ member, title, app, url, status }], limits: { member: { left, text, label, resets_at, note, checked_at, same_as } } }
(() => {
  const MEMBERS = [
    { id: "banto", name: "番頭", look: "mikke", role: "見張り・仕分け" },
    { id: "codex", name: "Codex", look: "daikon", role: "開発" },
    { id: "luna", name: "Luna", look: "bunny", role: "投稿" },
    { id: "claude", name: "Claude", look: "girl", role: "企画・文章" },
    { id: "kinako", name: "きなこ", look: "kinako", role: "スケジュール見張り" },
    { id: "gemini", name: "Gemini", look: "gemini", role: "Antigravity（T3 Code経由）" },
  ];
  // 番頭はいつもの部屋のキャラ（着せ替えもそのまま）。ほかの子はまわりに座り、話す子は前に出てくる
  const FRONT = { x: 76, y: 96, h: 21 };
  const SIDE = [{ x: 13, y: 63, h: 11 }, { x: 87, y: 63, h: 11 }, { x: 16, y: 96, h: 14 }, { x: 84, y: 96, h: 14 }, { x: 37, y: 60, h: 9 }];
  const SCALE = { girl: 1.45, bunny: 1.15, kinako: 1.1 };
  const ACTIVE = ["助けて", "OK待ち", "送信OK待ち", "確認待ち", "実行中", "待ち", "振り分け済み", "作業中", "依頼中"];
  const ASK = { "OK待ち": { action: "ok", label: "OK" }, "送信OK待ち": { action: "go", label: "送ってOK" }, "確認待ち": { action: "done", label: "完了にする" } };
  const SUPA_URL = "https://gfuzmxkhhouhdrpjwajn.supabase.co";
  const SUPA_KEY = "sb_publishable_dj19Fkdm5oHjbWaTPW73_A_DDL3blnd";   // 公開してよい鍵。中身は本人だけの関数でしか読めない
  const SHOWN_KEY = "kinako.room.shown";
  const A = "assets/";

  const $ = id => document.getElementById(id);
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const nameOf = id => MEMBERS.find(m => m.id === id)?.name ?? "だれか";
  const timeOf = t => { const d = new Date(t); return isNaN(d) ? String(t ?? "") : d.toLocaleTimeString("ja-JP", { hour: "2-digit", minute: "2-digit" }); };
  const safeUrl = u => /^https:\/\//.test(String(u || "")) ? String(u) : "";
  const shown = () => { try { const v = JSON.parse(localStorage.getItem(SHOWN_KEY)); if (Array.isArray(v)) return new Set(["banto", ...v]); } catch {} return new Set(MEMBERS.map(m => m.id)); };

  let board = { tasks: [] };
  let live = false;
  let supa = null;
  let selected = null;
  let lastTalk = "";
  let demoTimer = null;
  let built = false;
  const sentOk = new Set();

  const isOn = () => typeof state !== "undefined" && Boolean(state.settings?.kinakoUnlocked && state.settings.kinakoMode);
  const limitOf = id => { const all = board.limits || {}; const l = all[id]; return l?.same_as ? (all[l.same_as] && { ...all[l.same_as], shared: l.same_as }) : l; };

  function sprite(look, idle) {
    if (look === "girl") return `<img class="k-base" src="${A}girl-standing.png" alt="">`;
    if (look === "bunny") return `<img class="k-base" src="${A}bunny-body.png" alt="">`;
    if (look === "kinako") return `<img class="k-base" src="${A}kinako-body.png" alt=""><img src="${A}kinako-${idle ? "sleepy" : "neutral"}.png" alt="">` +
      (idle ? "" : `<img class="k-blink" src="${A}kinako-blink.png" alt=""><img class="k-mouth" src="${A}kinako-talk.png" alt="">`);
    const body = look === "daikon" ? "daikon" : "mikke";
    const face = idle ? (body === "daikon" ? "blink" : "sleepy") : "neutral";
    const extra = look === "gemini" ? `<img class="k-hat" src="${A}shop-scarf.png" alt="" style="left:18%;top:61%;width:62%">` +
      `<img class="k-hat" src="${A}shop-bow.png" alt="" style="left:58%;top:-6%;width:34%;transform:rotate(14deg)">` : "";
    return `<img class="k-base" src="${A}${body}-body.png" alt=""><img src="${A}${body}-${face}.png" alt="">` +
      (idle ? "" : `<img class="k-blink" src="${A}${body}-blink.png" alt="">`) + extra;
  }

  // 台帳から「話す子」と「みんなの様子」を決める
  function scene() {
    const active = (board.tasks || []).filter(t => ACTIVE.includes(t.status));
    const recent = list => [...list].sort((p, q) => String(q.updated_at).localeCompare(String(p.updated_at)))[0];
    const help = recent(active.filter(t => t.status === "助けて"));
    const ask = recent(active.filter(t => ASK[t.status] && !sentOk.has(t.id)));
    const work = recent(active.filter(t => t.status !== "助けて" && !ASK[t.status]));
    const dl = t => t.deadline ? `締切は ${esc(t.deadline)}。` : "";
    let talk;
    if (help) talk = { who: help.assignee || "banto", state: "help", text: `わからない、きなこー！「${esc(help.title)}」${help.help ? `<br><small>${esc(String(help.help).replace(/^わからない、きなこー！\s*/, ""))}</small>` : ""}` };
    else if (ask?.status === "確認待ち") talk = { who: ask.assignee || "banto", state: "working", text: `「${esc(ask.title)}」、終わったよ！ 確かめてね。`, ask };
    else if (ask?.status === "送信OK待ち") talk = { who: "banto", state: "working", text: `「${esc(ask.title)}」を${nameOf(ask.assignee)}に送ってもいい？`, ask };
    else if (ask) talk = { who: "banto", state: "working", text: `「${esc(ask.title)}」は、OKが要るよ。${dl(ask)}`, ask };
    else if (work?.status === "振り分け済み") talk = { who: "banto", state: "working", text: `「${esc(work.title)}」を${nameOf(work.assignee)}に振り分けたよ。${dl(work)}` };
    else if (work?.status === "待ち") talk = { who: work.assignee || "banto", state: "working", text: `「${esc(work.title)}」、利用上限で休憩中。${work.retry_after ? `${timeOf(work.retry_after)}ごろ再開するね。` : ""}` };
    else if (work) talk = { who: work.assignee || "banto", state: "working", text: `「${esc(work.title)}」、いまやってるよ。` };
    else talk = { who: "banto", state: "working", text: "いまは静か。お仕事はぜんぶ片付いてるよ。" };
    const vis = shown();
    if (!vis.has(talk.who) || !MEMBERS.some(m => m.id === talk.who)) talk.who = "banto";

    const states = {};
    for (const m of MEMBERS) {
      const mine = active.filter(t => t.assignee === m.id || (m.id === "kinako" && t.cc_kinako));
      let st = "idle", tag = "おやすみ";
      if (m.id === "kinako" && mine.length) { st = "waiting"; tag = "いっしょに見張り中"; }
      else if (mine.some(t => t.status === "助けて")) { st = "help"; tag = "たすけて"; }
      else if (mine.some(t => t.status === "実行中" || t.status === "作業中")) { st = "waiting"; tag = "作業中"; }
      else if (mine.some(t => t.status === "確認待ち")) { st = "waiting"; tag = "確認待ち"; }
      else if (mine.some(t => t.status === "待ち")) { st = "idle"; tag = "上限で休憩中"; }
      else if (mine.length) { st = "waiting"; tag = mine.some(t => t.status === "OK待ち" || t.status === "送信OK待ち") ? "OK待ち" : "順番待ち"; }
      if (m.id === "banto" && st === "idle") { st = "waiting"; tag = "見張り中"; }
      const lim = limitOf(m.id);
      if (lim && lim.left === 0) { st = "idle"; tag = `力尽き中${lim.resets_at ? `・${timeOf(lim.resets_at)}回復` : ""}`; }
      states[m.id] = { state: st, tag, stale: mine.some(t => t.stale), tasks: mine };
    }
    states[talk.who].state = talk.state;
    return { talk, states, active };
  }

  // ---------- 部屋に重ねる ----------
  function drawRoom() {
    const art = document.querySelector("#room .room-art");
    if (!art) return;
    const { talk, states } = scene();
    const vis = shown();
    let layer = art.querySelector(".k-layer");
    if (!layer) { layer = document.createElement("div"); layer.className = "k-layer"; art.append(layer); }
    let side = 0;
    for (const m of MEMBERS) {
      let el = layer.querySelector(`[data-id="${m.id}"]`);
      if (m.id === "banto" || !vis.has(m.id)) { el?.remove(); continue; }
      if (!el) {
        el = document.createElement("button");
        el.type = "button";
        el.className = `k-member k-${m.look}`;
        el.dataset.id = m.id;
        el.addEventListener("click", () => { selected = m.id; drawPanel(); setSheet(true); });
        layer.append(el);
      }
      const s = states[m.id];
      const front = talk.who === m.id;
      const slot = front ? FRONT : SIDE[side++] || SIDE[0];
      const moved = el.style.left && el.style.left !== `${slot.x}%`;
      el.style.left = `${slot.x}%`; el.style.top = `${slot.y}%`; el.style.height = `${slot.h * (SCALE[m.look] || 1)}%`;
      el.style.zIndex = front ? 3 : slot.y > 90 ? 2 : 0;
      el.toggleAttribute("data-center", front);
      el.toggleAttribute("data-stale", s.stale);
      el.dataset.state = s.state;
      el.setAttribute("aria-label", `${m.name}（${m.role}）: ${s.tag}`);
      const html = `<span class="k-sprite">${sprite(m.look, s.state === "idle")}</span>${s.state === "idle" ? '<span class="k-zzz">z</span>' : ""}<span class="k-tag">${esc(m.name)}・${esc(front ? "おはなし中" : s.tag)}</span>`;
      if (el.dataset.html !== html) { el.innerHTML = html; el.dataset.html = html; }
      if (moved) { el.classList.add("is-walking"); setTimeout(() => el.classList.remove("is-walking"), 1600); }
    }
    // 番頭（いつものキャラ）の名札
    const mascot = document.querySelector("#room .mascot");
    if (mascot && !mascot.querySelector(".k-tag")) mascot.insertAdjacentHTML("beforeend", `<span class="k-tag k-banto-tag"></span>`);
    const bantoTag = mascot?.querySelector(".k-tag");
    if (bantoTag) bantoTag.textContent = `番頭・${talk.who === "banto" ? "おはなし中" : states.banto.tag}`;

    // 吹き出し：いつもの吹き出しを、きなこモードの報告に使う
    const bubble = $("greeting");
    if (bubble) {
      const key = talk.who + talk.text + (talk.ask?.id || "");
      if (bubble.dataset.kinako !== key) {
        bubble.dataset.kinako = key;
        bubble.classList.toggle("k-help", talk.state === "help");
        bubble.innerHTML = `<span class="k-who">${esc(nameOf(talk.who))}</span>${talk.text}` +
          (talk.ask ? `<br><button class="k-ok" type="button" data-ok="${esc(talk.ask.id)}" data-act="${ASK[talk.ask.status].action}">${ASK[talk.ask.status].label}</button>` : "");
        bubble.querySelector(".k-ok")?.addEventListener("click", e => sendOk(e.currentTarget.dataset.ok, e.currentTarget.dataset.act));
      }
    }
    drawPanel();
  }

  // ---------- 下の段：動いている仕事 ----------
  const taskRow = t => `<div class="k-task"><strong>${esc(t.title)}</strong>${safeUrl(t.chat_url) ? `<a href="${esc(safeUrl(t.chat_url))}" target="_blank" rel="noopener">チャット ↗</a>` : ""}<small>${esc(nameOf(t.assignee))}・${esc(t.status)}${t.deadline ? `・締切 ${esc(t.deadline)}` : ""}${t.stale ? "・⚠️止まってる？" : ""}</small></div>`;
  function drawPanel() {
    if (!built) return;
    const { states, active } = scene();
    if (selected) {
      const m = MEMBERS.find(x => x.id === selected);
      $("k-sheet-title").textContent = `${m.name}（${m.role}）の仕事`;
      const list = states[selected].tasks;
      $("k-panel").innerHTML = list.length ? list.map(taskRow).join("") : `<p class="k-empty">いまは持っている仕事はありません。</p>`;
      return;
    }
    $("k-sheet-title").textContent = `動いている仕事（${active.length}）`;
    $("k-panel").innerHTML = active.length ? active.map(taskRow).join("") : `<p class="k-empty">ありません。キャラを押すと、その子の仕事が見られます。</p>`;
  }
  function setSheet(open) {
    $("k-sheet").classList.toggle("is-open", open);
    $("k-sheet-handle").setAttribute("aria-expanded", String(open));
    if (!open && selected) { selected = null; drawPanel(); }
  }

  // ---------- 左から：作業中のチャット ----------
  function drawChats() {
    const chats = (board.chats || []).filter(c => safeUrl(c.url));
    $("k-chats").innerHTML = MEMBERS.map(m => {
      const face = `<span class="k-face k-${m.look}"><span class="k-sprite">${sprite(m.look, false)}</span></span>`;
      const mine = chats.filter(c => c.member === m.id);
      if (!mine.length) return `<div class="k-chat is-none">${face}<span><strong>${esc(m.name)}</strong><small>いま開いているチャットはありません</small></span></div>`;
      return mine.map(c => `<a class="k-chat" href="${esc(safeUrl(c.url))}" target="_blank" rel="noopener">${face}<span><strong>${esc(m.name)}・${esc(c.title || "チャット")}</strong><small>${esc(c.app || "")}${c.status ? `・${esc(c.status)}` : ""}</small></span><span class="k-go">↗</span></a>`).join("");
    }).join("");
  }
  function setDrawer(open) {
    $("k-drawer").classList.toggle("is-open", open);
    $("k-drawer").setAttribute("aria-hidden", String(!open));
    $("k-shade").hidden = !open;
    if (open) drawChats();
  }

  // ---------- 🔋 残りレート ----------
  function batteryRow(m) {
    const l = limitOf(m.id);
    const left = l && typeof l.left === "number" ? Math.max(0, Math.min(100, l.left)) : null;
    const level = left == null ? "unknown" : left === 0 ? "empty" : left < 20 ? "low" : left < 50 ? "mid" : "high";
    const text = l?.text ?? (left == null ? "？" : `${left}%`);
    const sub = [l?.label, l?.shared ? `${nameOf(l.shared)}と同じ枠` : "", left === 0 && l?.resets_at ? `${timeOf(l.resets_at)}に回復` : l?.resets_at ? `${timeOf(l.resets_at)}にリセット` : "",
      l?.note, l?.checked_at ? `${timeOf(l.checked_at)}に確認` : "", !l ? "まだ測れていません" : ""].filter(Boolean).join("・");
    return `<div class="k-batt-row"><span class="k-face k-${m.look}"><span class="k-sprite">${sprite(m.look, left === 0)}</span></span>
      <span class="k-batt-info"><strong>${esc(m.name)}</strong><small>${esc(sub)}</small></span>
      <span class="k-batt k-batt-${level}" aria-label="${esc(m.name)}の残り ${esc(text)}"><span style="width:${left ?? 100}%"></span><em>${esc(text)}</em></span></div>`;
  }

  // ---------- 送る（OK・話しかける） ----------
  async function sendOk(id, action = "ok") {
    const btn = $("greeting")?.querySelector(".k-ok");
    if (btn) btn.disabled = true;
    if (live) {
      const { error } = await supa.rpc("kinako_reply", { p_task_id: id, p_action: action });
      if (error) { if (btn) { btn.disabled = false; btn.textContent = "送れなかった…もう一度"; } return; }
    }
    sentOk.add(id);
    if (btn) btn.textContent = live ? "Macに伝えたよ（1分ほどで反映）" : "送ったよ（お試し）";
    setTimeout(drawRoom, 2500);
  }
  async function say(kind, text) {
    if (live) {
      const { error } = await supa.rpc("kinako_say", { p_kind: kind, p_body: text });
      if (error) return "うまく受け取れなかった…もう一度送ってね。";
    }
    return `${kind === "メモ" ? "思いつき、メモしておいたよ！" : "受け取ったよ！ 仕分けして担当に渡すね。"}<br><small>「${esc(text.slice(0, 40))}${text.length > 40 ? "…" : ""}」${live ? "（1分ほどでMacの台帳に入ります）" : "（お試し：ログインするとMacに届きます）"}</small>`;
  }

  // ---------- データ ----------
  function loadSupabase() {
    if (globalThis.supabase?.createClient || document.querySelector("script[data-kinako-supabase]")) return Promise.resolve();
    return new Promise(res => {
      const s = document.createElement("script");
      s.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.js";
      s.dataset.kinakoSupabase = "1";
      s.onload = s.onerror = () => res();
      document.head.append(s);
    });
  }
  function drawAuth(user, note = "") {
    const box = $("k-auth");
    if (!box) return;
    if (!supa) { box.innerHTML = `<span class="k-source">ログインの部品が読めませんでした</span>`; return; }
    box.innerHTML = user
      ? `<span class="k-source">${esc(note || "ログイン中")}</span> <button type="button" data-k="logout">ログアウト</button>`
      : `<button type="button" data-k="login" class="k-login">Googleでログインして本物を見る</button>`;
  }
  async function load() {
    if (demoTimer) return;
    await loadSupabase();
    if (!supa && globalThis.supabase?.createClient) {
      supa = globalThis.supabase.createClient(SUPA_URL, SUPA_KEY);
      supa.auth.onAuthStateChange(ev => { if (ev === "SIGNED_IN" || ev === "SIGNED_OUT") load(); });
    }
    if (supa) {
      const { data: { session } } = await supa.auth.getSession();
      if (session) {
        const { data, error } = await supa.rpc("kinako_board");
        if (!error) {
          board = data || { tasks: [] };
          live = true;
          const late = board.synced_at && Date.now() - new Date(board.synced_at) > 10 * 60000;
          setSource(board.synced_at ? `Macの台帳（${timeOf(board.synced_at)}に同期${late ? "・Macがお休み中かも" : ""}）` : "Macの台帳（まだ同期されていません）");
          drawAuth(session.user, "本物を表示中");
          return isOn() && drawRoom();
        }
        drawAuth(session.user, "このアカウントでは見られません");
      } else drawAuth(null);
    } else drawAuth(null);
    live = false;
    try { board = await (await fetch("kinako/demo.json", { cache: "no-store" })).json(); setSource("お試しデータ"); } catch { board = { tasks: [] }; }
    if (isOn()) drawRoom();
  }
  const setSource = t => { const el = $("k-source"); if (el) el.textContent = `表示中: ${t}`; };

  // ---------- 部品を一度だけ作る ----------
  function build() {
    if (built) return;
    built = true;
    document.body.insertAdjacentHTML("beforeend", `
      <section id="k-sheet" class="k-sheet-panel" aria-label="動いている仕事">
        <button id="k-sheet-handle" class="k-handle" type="button" aria-expanded="false"><span class="k-grip" aria-hidden="true"></span><span id="k-sheet-title">動いている仕事</span></button>
        <div class="k-sheet-body"><div id="k-panel" class="k-panel"></div>
          <div class="k-foot"><button type="button" data-k="demo" id="k-demo">▶ 動きを見る（お試し）</button><span id="k-source" class="k-source"></span><span id="k-auth" class="k-auth"></span></div></div>
      </section>
      <div id="k-shade" class="k-shade" hidden></div>
      <aside id="k-drawer" class="k-drawer" aria-label="作業中のチャット" aria-hidden="true">
        <header><h2>作業中のチャット</h2><button type="button" data-k="close-chats" aria-label="閉じる">×</button></header>
        <div id="k-chats"></div><p class="k-hint">押すと、そのアプリのチャットが開きます。</p>
      </aside>
      <dialog id="k-talk-sheet" class="k-dialog" aria-labelledby="k-talk-title">
        <form id="k-talk-form" method="dialog">
          <h2 id="k-talk-title">ミニミニきなこに話しかける</h2>
          <div class="k-kind"><label><input type="radio" name="kind" value="依頼" checked>お願い</label><label><input type="radio" name="kind" value="メモ">思いつきメモ</label></div>
          <textarea name="text" rows="4" maxlength="2000" required placeholder="例：うさぽん村のバグを直して。12月15日までに"></textarea>
          <p class="k-hint">番頭が受け取って、担当に振り分けます。公開・送信・支払いなどは、必ずフミオさんのOKを取ってから進めます。</p>
          <div class="k-dialog-actions"><button type="button" data-k="close-dialog">やめる</button><button type="submit" class="k-send">渡す</button></div>
        </form>
      </dialog>
      <dialog id="k-members-sheet" class="k-dialog" aria-labelledby="k-members-title"><h2 id="k-members-title">おへやに出す子</h2><div id="k-members-list" class="k-list"></div>
        <div class="k-dialog-actions"><button type="button" data-k="close-dialog">とじる</button></div></dialog>
      <dialog id="k-battery-sheet" class="k-dialog" aria-labelledby="k-battery-title"><h2 id="k-battery-title">みんなの残りレート</h2><div id="k-battery-list" class="k-list"></div>
        <p class="k-hint">Macの見回りが測った値です。測れない子は「？」になり、力尽きた時刻と回復予定を台帳から出します。</p>
        <div class="k-dialog-actions"><button type="button" data-k="close-dialog">とじる</button></div></dialog>`);

    document.addEventListener("click", async e => {
      const b = e.target.closest("[data-k]");
      if (!b) return;
      const k = b.dataset.k;
      if (k === "talk") { $("k-talk-sheet").showModal(); $("k-talk-form").text.focus(); }
      else if (k === "chats") setDrawer(true);
      else if (k === "close-chats") setDrawer(false);
      else if (k === "close-dialog") b.closest("dialog").close();
      else if (k === "battery") { $("k-battery-list").innerHTML = MEMBERS.map(batteryRow).join(""); $("k-battery-sheet").showModal(); }
      else if (k === "members") {
        const s = shown();
        $("k-members-list").innerHTML = MEMBERS.map(m => `<label class="k-check"><input type="checkbox" value="${m.id}" ${s.has(m.id) ? "checked" : ""} ${m.id === "banto" ? "disabled" : ""}>
          <span class="k-face k-${m.look}"><span class="k-sprite">${sprite(m.look, false)}</span></span><span><strong>${esc(m.name)}</strong><small>${esc(m.role)}${m.id === "banto" ? "・いつもの部屋の子がつとめます" : ""}</small></span></label>`).join("");
        $("k-members-sheet").showModal();
      }
      else if (k === "login") supa?.auth.signInWithOAuth({ provider: "google", options: { redirectTo: location.origin + location.pathname } });
      else if (k === "logout") { await supa?.auth.signOut(); live = false; load(); }
      else if (k === "demo") toggleDemo();
    });
    $("k-shade").addEventListener("click", () => setDrawer(false));
    $("k-sheet-handle").addEventListener("click", () => setSheet(!$("k-sheet").classList.contains("is-open")));
    $("k-members-list").addEventListener("change", () => {
      localStorage.setItem(SHOWN_KEY, JSON.stringify([...$("k-members-list").querySelectorAll("input:checked")].map(i => i.value).filter(id => id !== "banto")));
      drawRoom();
    });
    $("k-talk-form").addEventListener("submit", async e => {
      const form = e.currentTarget, text = form.text.value.trim(), kind = form.kind.value;
      if (!text) { e.preventDefault(); return; }
      form.reset();
      const reply = await say(kind, text);
      const bubble = $("greeting");
      if (bubble) { bubble.dataset.kinako = ""; bubble.innerHTML = `<span class="k-who">番頭</span>${reply}`; }
      setTimeout(() => { if ($("greeting")) $("greeting").dataset.kinako = ""; drawRoom(); }, 6000);
    });
    // スワイプ：左端から右へ→チャット一覧、下の段を上へ→仕事一覧
    let sw = null;
    document.addEventListener("touchstart", e => {
      if (!isOn()) return;
      const t = e.touches[0];
      sw = { x: t.clientX, y: t.clientY, edge: t.clientX < 28, sheet: Boolean(e.target.closest("#k-sheet")) };
    }, { passive: true });
    document.addEventListener("touchend", e => {
      if (!sw) return;
      const t = e.changedTouches[0], dx = t.clientX - sw.x, dy = t.clientY - sw.y;
      const drawer = $("k-drawer").classList.contains("is-open");
      if (sw.sheet && Math.abs(dy) > 40 && Math.abs(dx) < 60) {
        if (dy < 0) setSheet(true);
        else if ($("k-sheet").querySelector(".k-sheet-body").scrollTop <= 0) setSheet(false);
      } else if (!drawer && sw.edge && dx > 50 && Math.abs(dy) < 60) setDrawer(true);
      else if (drawer && dx < -50 && Math.abs(dy) < 60) setDrawer(false);
      sw = null;
    }, { passive: true });
    load();
    setInterval(() => { if (isOn()) load(); }, 30000);
  }

  async function toggleDemo() {
    if (demoTimer) { clearInterval(demoTimer); demoTimer = null; $("k-demo").textContent = "▶ 動きを見る（お試し）"; return load(); }
    const demo = await (await fetch("kinako/demo.json", { cache: "no-store" })).json();
    let i = 0;
    const step = () => { board = { ...demo.scenes[i % demo.scenes.length], chats: demo.chats, limits: demo.limits }; setSource(`お試し ${i % demo.scenes.length + 1}/${demo.scenes.length}`); i++; drawRoom(); };
    step(); demoTimer = setInterval(step, 6000);
    $("k-demo").textContent = "■ お試しを止める";
  }

  // ---------- 本体の描画のあとに呼ばれる ----------
  function afterRender(page) {
    const on = isOn();
    document.querySelector(".app")?.classList.toggle("kinako-on", on);
    document.body.classList.toggle("kinako-home", on && page === "home");
    if (!on) return;
    build();
    // 下のメニュー：いつもの5つの真ん中（タイマーとルーティンの間）に＋
    const nav = $("nav");
    if (nav && !nav.querySelector(".kinako-plus")) {
      const items = nav.querySelectorAll("button");
      items[1]?.insertAdjacentHTML("afterend", `<button type="button" class="kinako-plus" data-k="talk" aria-label="ミニミニきなこに話しかける">＋</button>`);
    }
    // 上のボタン：🔋・👥・💬（おへやの画面だけ）
    const head = $("header");
    if (page === "home" && head && !head.querySelector(".k-tools")) {
      head.querySelector(".points")?.insertAdjacentHTML("beforebegin", `<span class="k-tools"><button type="button" data-k="battery" aria-label="みんなの残りレート">🔋</button><button type="button" data-k="members" aria-label="おへやに出す子を選ぶ">👥</button><button type="button" data-k="chats" aria-label="作業中のチャット">💬</button></span>`);
    }
    if (page === "home") { const g = $("greeting"); if (g) g.dataset.kinako = ""; drawRoom(); }
  }

  globalThis.kinakoMode = { afterRender, isOn };
})();
// 本体の最初の描画は、このファイルより先に終わっているので、ここで一度重ねる
if (typeof page !== "undefined") globalThis.kinakoMode.afterRender(page);
