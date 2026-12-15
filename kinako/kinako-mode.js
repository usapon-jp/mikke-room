"use strict";
// きなこモード：いつものミッケのおへやの中で、ミニミニきなこ達の仕事の様子を見せる。
// 部屋・着せ替え・下のメニューは本体（app.js）のものをそのまま使い、ここでは上に重ねるだけ。
// 本体からは render() の最後に kinakoMode.afterRender(page) が呼ばれる。
// データ（board）は Mac の bridge.py が Supabase に送る要約。本文は含まない。
//   { updated_at, tasks: [{ id, title, assignee, status, deadline, cc_kinako, updated_at, stale, help, chat_url, retry_after }],
//     chats: [{ member, title, app, url, status }], limits: { member: { left, text, label, resets_at, note, checked_at, same_as } } }
(() => {
  // A one-time key only. Drop the fragment before auth processes the URL.
  let watchSecret = null;
  if (location.hash.startsWith("#m5local=")) {
    const token = location.hash.slice(9);
    history.replaceState(history.state, "", location.pathname + location.search);
    if (location.origin === "https://usapon-jp.github.io" && location.pathname === "/mikke-room/" &&
        location.search === "?ohagi=1" && /^[a-f0-9]{64}$/.test(token)) {
      watchSecret = Uint8Array.from(token.match(/../g), x => parseInt(x, 16));
    }
  }
  async function watchPermission() {
    try { return (await navigator.permissions.query({name:"loopback-network"})).state; }
    catch { return "prompt"; }
  }
  async function readNearbyWatch(secret, signal) {
    const path = "/mikke-room/ohagi-draft-v1";
    const proof = new Uint8Array(await crypto.subtle.digest("SHA-256", secret));
    const key = await crypto.subtle.importKey("raw", secret, "AES-GCM", false, ["decrypt"]);
    secret.fill(0);
    const response = await fetch("http://127.0.0.1:49371" + path, {
      headers: {"X-Ohagi-Proof": Array.from(proof, b => b.toString(16).padStart(2, "0")).join("")},
      credentials: "omit", cache: "no-store", redirect: "error", referrerPolicy: "no-referrer", signal
    });
    const size = Number(response.headers.get("content-length"));
    if (!response.ok || !Number.isInteger(size) || size < 29 || size > 12028) throw Error("Invalid watch response");
    const bytes = new Uint8Array(await response.arrayBuffer());
    if (bytes.length !== size) throw Error("Invalid watch length");
    const plain = await crypto.subtle.decrypt({name:"AES-GCM", iv:bytes.slice(0,12),
      additionalData:new TextEncoder().encode(path)}, key, bytes.slice(12));
    const text = new TextDecoder("utf-8", {fatal:true}).decode(plain);
    if (!text.trim() || text.length > 4000) throw Error("Bad draft");
    return text;
  }
  const MEMBERS = [
    { id: "banto", name: "おはぎ", look: "mochi", role: "見張り・仕分け", mochi: { color: "ohagi", costume: "", badge: ["番", "#9a5a46"] } },
    { id: "codex", name: "Codex", look: "mochi", role: "開発", mochi: { color: "white", costume: "witch", badge: ["Cx", "#3c8c6e"] } },
    { id: "luna", name: "Luna", look: "mochi", role: "投稿", mochi: { color: "white", costume: "bunny", badge: ["L", "#c86ea0"] } },
    { id: "claude", name: "Claude", look: "mochi", role: "企画・文章", mochi: { color: "white", costume: "cat", badge: ["Cl", "#d67850"] } },
    { id: "kinako", name: "きなこ", look: "kinako", role: "画像の受け取り・見張り", mochi: { color: "kiiro", costume: "", badge: ["き", "#c08a3e"] } },
    { id: "gemini", name: "Gemini", look: "mochi", role: "Antigravity（T3 Code経由）", mochi: { color: "white", costume: "angel", badge: ["G", "#5a82d2"] } },
  ];
  // すがた・衣装・おもちの色は、担当ごとに「おへやに出す子」の✏️から変えられる（端末に保存）
  // バッジは各社のロゴではなく、色＋頭文字のオリジナル
  const MOCHI_COLORS = [["white", "しろ", "mikke"], ["sakura", "さくら", "mochi-sakura"], ["yomogi", "よもぎ", "mochi-yomogi"], ["kiiro", "たまご", "mochi-kiiro"],
    ["sora", "そら", "mochi-sora"], ["fuji", "ふじ", "mochi-fuji"], ["ohagi", "あんこ", "ohagi"]];
  const COSTUMES = [["", "なし"], ["witch", "まじょ"], ["cat", "ねこずきん"], ["angel", "てんし"], ["bunny", "うさぎずきん"], ["bear", "くまずきん"], ["santa", "サンタ"],
    ["reindeer", "トナカイ"], ["strawberry", "いちご"], ["crown", "おうかん"], ["beret", "ベレーとマフラー"], ["tophat", "シルクハットとマフラー"]];
  const SHAPES = [["mochi", "おもち"], ["kinako", "きなこ"], ["daikon", "だいこん"], ["bunny", "うさぎ"], ["girl", "女の子"], ["deer", "しか"]];
  const LOOKS_KEY = "kinako.room.looks";
  const PLACE_KEY = "kinako.room.place2";   // 指で動かした場所と大きさ { id: { x, y, h } }（%）
  // 最初の場所。おはぎ以外はみんな同じ大きさ（HELPER_H × 姿ごとの倍率）
  const HELPER_H = 6.6;
  const DEFAULT_PLACE = { codex: { x: 21.8, y: 59.6 }, gemini: { x: 52.7, y: 56.6 }, luna: { x: 83.1, y: 57.7 }, claude: { x: 24.7, y: 90.8 }, kinako: { x: 80.5, y: 90.8 } };
  // 番頭はいつもの部屋のキャラ（着せ替えもそのまま）。ほかの子はまわりに座り、話す子は前に出てくる
  const FRONT = { x: 76, y: 96, h: 21 };
  const SIDE = [{ x: 13, y: 63, h: 11 }, { x: 87, y: 63, h: 11 }, { x: 16, y: 96, h: 14 }, { x: 84, y: 96, h: 14 }, { x: 37, y: 60, h: 9 }];
  const SCALE = { girl: 1.45, bunny: 1.15, deer: 1.3, kinako: 1.1, mochi: 1.675 };  // おもちは正方形キャンバス（体は下の 418/700）
  const ACTIVE = ["助けて", "返事待ち", "OK待ち", "送信OK待ち", "確認待ち", "実行中", "待ち", "振り分け済み", "作業中", "依頼中"];
  const ASK = { "OK待ち": { action: "ok", label: "OK" }, "送信OK待ち": { action: "go", label: "送ってOK" }, "確認待ち": { action: "done", label: "完了にする" } };
  const SUPA_URL = "https://gfuzmxkhhouhdrpjwajn.supabase.co";
  const SUPA_KEY = "sb_publishable_dj19Fkdm5oHjbWaTPW73_A_DDL3blnd";   // 公開してよい鍵。中身は本人だけの関数でしか読めない
  const SHOWN_KEY = "kinako.room.shown";
  const PENDING_KEY = "kinako.chat.pending";
  const BUCKET = "kinako-files";
  const A = "assets/";

  const $ = id => document.getElementById(id);
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const nameOf = id => MEMBERS.find(m => m.id === id)?.name ?? "だれか";
  const timeOf = t => { const d = new Date(t); return isNaN(d) ? String(t ?? "") : d.toLocaleTimeString("ja-JP", { hour: "2-digit", minute: "2-digit" }); };
  const safeUrl = u => /^https:\/\//.test(String(u || "")) ? String(u) : "";
  const savedLooks = () => { try { return JSON.parse(localStorage.getItem(LOOKS_KEY)) || {}; } catch { return {}; } };
  const mochiOf = m => ({ ...m.mochi, ...(savedLooks()[m.id] || {}) });
  const lookOf = m => m.id === "banto" ? "mochi" : savedLooks()[m.id]?.look || m.look;  // おはぎは部屋のいつもの子なので、すがたは変えない
  const bodyOf = m => (MOCHI_COLORS.find(c => c[0] === mochiOf(m).color) || MOCHI_COLORS[0])[2];
  const places = () => { try { return JSON.parse(localStorage.getItem(PLACE_KEY)) || {}; } catch { return {}; } };
  const savePlace = (id, v) => { const all = places(); if (v) all[id] = v; else delete all[id]; localStorage.setItem(PLACE_KEY, JSON.stringify(all)); };
  let drag = null;   // 指でつかんでいる子
  const shown = () => { try { const v = JSON.parse(localStorage.getItem(SHOWN_KEY)); if (Array.isArray(v)) return new Set(["banto", ...v]); } catch {} return new Set(MEMBERS.map(m => m.id)); };

  let board = { tasks: [] };
  let live = false;
  let supa = null, ohagiSignedInUID = "";
  let selected = null;
  let lastTalk = "";
  let built = false;
  const sentOk = new Set();
  const isOn = () => typeof state !== "undefined" && Boolean(state.settings?.kinakoUnlocked && state.settings.kinakoMode);
  const limitOf = id => { const all = board.limits || {}; const l = all[id]; return l?.same_as ? (all[l.same_as] && { ...all[l.same_as], shared: l.same_as }) : l; };

  function badgeSvg([text, color]) {
    return `<svg class="k-badge" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" fill="${color}" stroke="white" stroke-width="4"/>` +
      `<text x="20" y="21" text-anchor="middle" dominant-baseline="middle" fill="white" font-size="${text.length > 1 ? 14 : 18}" font-weight="700">${esc(text)}</text></svg>`;
  }
  function sprite(m, idle) {
    const look = lookOf(m);
    if (look === "girl") return `<img class="k-base" src="${A}girl-standing.png" alt="">`;
    if (look === "bunny") return `<img class="k-base" src="${A}bunny-body.png" alt="">`;
    if (look === "kinako") return `<img class="k-base" src="${A}kinako-body.png" alt=""><img src="${A}kinako-${idle ? "sleepy" : "neutral"}.png" alt="">` +
      (idle ? "" : `<img class="k-blink" src="${A}kinako-blink.png" alt=""><img class="k-mouth" src="${A}kinako-talk.png" alt="">`);
    if (look === "deer") return `<img class="k-base" src="${A}deer-gif-stand${idle ? "-blink" : ""}.png" alt="">` +
      (idle ? "" : `<img class="k-blink" src="${A}deer-gif-stand-blink.png" alt="">`);
    if (look === "daikon") return `<img class="k-base" src="${A}daikon-body.png" alt=""><img src="${A}daikon-${idle ? "blink" : "neutral"}.png" alt="">` +
      (idle ? "" : `<img class="k-blink" src="${A}daikon-blink.png" alt="">`);
    // おもち（ミッケと同じ形）：顔はミッケの顔を共用し、体の色・衣装・バッジを担当ごとに替える
    const o = mochiOf(m);
    // 体・顔・まばたき・衣装は、すべて同じ正方形のキャンバス（560角）に描いてあるので、重ねるだけでずれない
    const sq = n => `<img class="k-sq${n.c ? ` ${n.c}` : ""}" src="${A}${n.src}.png" alt="">`;
    const color = (MOCHI_COLORS.find(c => c[0] === o.color) || MOCHI_COLORS[0])[0];
    return sq({ c: "k-base", src: color === "ohagi" ? "sq-ohagi" : `sq-mochi-${color}` }) + sq({ src: `sq-mochi-face-${idle ? "sleepy" : "neutral"}` }) +
      (idle ? "" : sq({ c: "k-blink", src: "sq-mochi-face-blink" })) +
      (COSTUMES.some(c => c[0] && c[0] === o.costume) ? sq({ src: `costume-${o.costume}` }) : "") + (o.badge ? badgeSvg(o.badge) : "");
  }


  const needsUs = t => Boolean(t && (t.status === "助けて" || t.status === "返事待ち" || (ASK[t.status] && !sentOk.has(t.id))));
  const savedNotice = t => t.memo_only === true && t.status === "振り分け済み" && t.ok === "不要";
  // お部屋ではいま返事・確認が必要なことだけ知らせる。
  function scene() {
    const tasks = board.tasks || [];
    const active = tasks.filter(t => ACTIVE.includes(t.status) && !savedNotice(t));
    const todo = active.filter(needsUs);
    const urgent = t => t.status === "助けて";
    const attention = todo.sort((a,b) => Number(urgent(b)) - Number(urgent(a)) ||
      String(b.updated_at || "").localeCompare(String(a.updated_at || "")))[0] || null;
    const talk = { focus: shown().has(attention?.assignee) && attention.assignee !== "banto" ? attention.assignee : null,
                   state: attention && urgent(attention) ? "help" : "idle" };
    const states = {};
    for (const m of MEMBERS) {
      const mine = active.filter(t => t.assignee === m.id || (m.id === "kinako" && t.cc_kinako));
      let st = "idle", tag = "おやすみ";
      if (m.id === "kinako" && mine.length && !mine.some(t => t.assignee === "kinako")) { st = "waiting"; tag = "いっしょに見張り中"; }
      else if (mine.some(t => t.status === "助けて")) { st = "help"; tag = "たすけて"; }
      else if (mine.some(t => t.status === "返事待ち")) { st = "help"; tag = "返事待ち"; }
      else if (mine.some(t => t.status === "実行中" || t.status === "作業中")) { st = "waiting"; tag = "作業中"; }
      else if (mine.some(t => t.status === "確認待ち")) { st = "waiting"; tag = "確認待ち"; }
      else if (mine.some(t => t.status === "待ち")) { st = "idle"; tag = "上限で休憩中"; }
      else if (mine.length) { st = "waiting"; tag = mine.some(t => t.status === "OK待ち" || t.status === "送信OK待ち") ? "OK待ち" : "順番待ち"; }
      if (m.id === "banto" && st === "idle") { st = "waiting"; tag = "見張り中"; }
      const lim = limitOf(m.id);
      if (lim && lim.left === 0) { st = "idle"; tag = `力尽き中${lim.resets_at ? `・${timeOf(lim.resets_at)}回復` : ""}`; }
      states[m.id] = { state: st, tag, stale: mine.some(t => t.stale), tasks: mine };
    }
    if (talk.state === "help") states.banto.state = "help";
    return { talk, states, active, attention, notices: tasks.filter(savedNotice) };
  }

  // ---------- 部屋に重ねる ----------
  // ---------- 指で動かす・2本指で大きさを変える ----------
  // 1本指でつかんで動かす。つかんだまま2本目の指（部屋のどこでも）を置いて広げる・つまむと大きさが変わる。
  // 部屋全体の2本指ズームより先に受け取るため、document の capture で拾う
  function bindPlaceGestures() {
    const dist = () => { const [a, b] = [...drag.pts.values()]; return Math.hypot(a.x - b.x, a.y - b.y) || 1; };
    document.addEventListener("pointerdown", e => {
      if (!isOn()) return;
      const el = e.target.closest?.(".k-layer .k-member");
      if (!drag) {
        if (!el || (typeof mascotDrag !== "undefined" && mascotDrag)) return;
        drag = { el, id: el.dataset.id, pts: new Map(), moved: false, rect: el.parentElement.getBoundingClientRect(),
          x: parseFloat(el.style.left), y: parseFloat(el.style.top), h: parseFloat(el.style.height) };
      } else if (drag.pts.size >= 2) return;
      drag.pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (drag.pts.size === 1) drag.p0 = { x: e.clientX, y: e.clientY };
      else { drag.d0 = dist(); drag.h0 = parseFloat(drag.el.style.height); drag.moved = true; }
      drag.el.classList.add("is-dragging");
      e.stopPropagation();
    }, true);
    document.addEventListener("pointermove", e => {
      if (!drag?.pts.has(e.pointerId)) return;
      drag.pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      e.stopPropagation();
      if (drag.pts.size >= 2) {
        drag.el.style.height = `${Math.max(4, Math.min(60, drag.h0 * dist() / drag.d0))}%`;
        globalThis.roomDepth?.();
        return;
      }
      const dx = e.clientX - drag.p0.x, dy = e.clientY - drag.p0.y;
      if (!drag.moved && Math.hypot(dx, dy) < 8) return;
      drag.moved = true;
      drag.el.style.left = `${Math.max(3, Math.min(97, drag.x + dx / drag.rect.width * 100))}%`;
      drag.el.style.top = `${Math.max(20, Math.min(100, drag.y + dy / drag.rect.height * 100))}%`;
      globalThis.roomDepth?.();
    }, true);
    const up = e => {
      if (!drag?.pts.has(e.pointerId)) return;
      drag.pts.delete(e.pointerId);
      e.stopPropagation();
      if (drag.pts.size === 1) {   // 2本目を離したら、残った指でまた動かせるように
        const [p] = drag.pts.values(); drag.p0 = p; drag.x = parseFloat(drag.el.style.left); drag.y = parseFloat(drag.el.style.top); return;
      }
      const { el, id, moved } = drag;
      drag = null;
      el.classList.remove("is-dragging");
      if (!moved) return;
      el.dataset.dragEnd = Date.now();
      savePlace(id, { x: parseFloat(el.style.left), y: parseFloat(el.style.top), h: parseFloat(el.style.height) });
    };
    document.addEventListener("pointerup", up, true);
    document.addEventListener("pointercancel", up, true);
  }

  // ✏️で開く着せ替え欄（おはぎは部屋のいつもの子なので、おもちの色だけ。衣装は「ポイント交換所」の着せ替え）
  function dressHtml(m) {
    const o = mochiOf(m), mochi = lookOf(m) === "mochi", opt = (list, v) => list.map(([k, t]) => `<option value="${k}" ${v === k ? "selected" : ""}>${t}</option>`).join("");
    return `<div class="k-dress" data-id="${m.id}" hidden>` +
      (m.id === "banto" ? "" : `<label>🧸 すがた<select data-look="look">${opt(SHAPES, lookOf(m))}</select></label><label>👕 衣装<select data-look="costume" ${mochi ? "" : "disabled"}>${opt(COSTUMES, o.costume)}</select></label>`) +
      `<label>🎨 おもちの色<select data-look="color" ${mochi ? "" : "disabled"}>${opt(MOCHI_COLORS, o.color)}</select></label>` +
      (m.id === "banto" ? "" : `<button type="button" class="k-reset" data-reset="${m.id}">📍 場所と大きさをもとに戻す</button>`) + `</div>`;
  }

  function drawRoom() {
    const art = document.querySelector("#room .room-art");
    if (!art) return;
    const { talk, states, attention } = scene();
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
        el.dataset.id = m.id;
        el.addEventListener("click", () => { if (Date.now() - (+el.dataset.dragEnd || 0) < 400) return; selected = m.id; drawPanel(); setSheet(true); });
        layer.append(el);
      }
      const s = states[m.id];
      const front = talk.focus === m.id;
      const def = DEFAULT_PLACE[m.id];
      const base = front ? FRONT : def ? { ...def, h: HELPER_H } : SIDE[side++] || SIDE[0];
      // 指で動かした子は、その場所と大きさで（前に出てきて話す間だけは前へ）
      const place = !front && places()[m.id];
      const slot = place ? { x: place.x, y: place.y, h: place.h / (SCALE[lookOf(m)] || 1) } : base;
      if (drag?.el === el) continue;
      const moved = el.style.left && el.style.left !== `${slot.x}%`;
      // 前に出てきた子と重なる場所（右下）の子は、名札を隠して後ろに下がる
      el.toggleAttribute("data-behind", false);
      el.style.left = `${slot.x}%`; el.style.top = `${slot.y}%`; el.style.height = `${slot.h * (SCALE[lookOf(m)] || 1)}%`;
      el.className = `k-member k-${lookOf(m)}${el.classList.contains("is-walking") ? " is-walking" : ""}`;
      el.toggleAttribute("data-center", front);
      el.toggleAttribute("data-stale", s.stale);
      el.dataset.state = s.state;
      el.setAttribute("aria-label", `${m.name}（${m.role}）: ${s.tag}`);
      const html = `<span class="k-sprite">${sprite(m, s.state === "idle")}</span>${s.state === "idle" ? '<span class="k-zzz">z</span>' : ""}<span class="k-tag">${esc(m.name)}・${esc(s.tag)}</span>`;
      if (el.dataset.html !== html) { el.innerHTML = html; el.dataset.html = html; }
      if (moved) { el.classList.add("is-walking"); setTimeout(() => { el.classList.remove("is-walking"); globalThis.roomDepth?.(); }, 1600); }
    }
    // 番頭（いつものキャラ）の名札
    const mascot = document.querySelector("#room .mascot");
    // おはぎ＝いつものミッケを、選んだおもちの色に（ミッケの姿のときだけ）＋「番」バッジ
    const mBody = mascot?.querySelector('img.mikke-body[src*="mikke-body"], img.mikke-body[data-k-body]');
    if (mBody) { mBody.dataset.kBody = "1"; const want = `${A}${bodyOf(MEMBERS[0])}-body.png`; if (!mBody.getAttribute("src").endsWith(want)) mBody.setAttribute("src", want); }
    if (mascot && mBody && !mascot.querySelector(".k-badge")) mBody.parentElement.insertAdjacentHTML("beforeend", badgeSvg(mochiOf(MEMBERS[0]).badge));
    globalThis.roomDepth?.();
    const bubble = $("greeting");
    if (bubble) bubble.hidden = true;
    let dot = mascot?.querySelector(".k-reply-dot");
    if (mascot && attention && !dot) {
      dot = document.createElement("button");
      dot.className = "k-reply-dot";
      dot.type = "button";
      dot.addEventListener("pointerup", e => e.stopPropagation());
      dot.addEventListener("click", e => {
        e.stopPropagation();
        const task = scene().attention;
        if (task && task.id === dot.dataset.task) chat.open(task.id);
      });
      mascot.append(dot);
    }
    if (dot && !attention) dot.remove();
    if (dot && attention) {
      dot.dataset.task = attention.id;
      dot.toggleAttribute("data-urgent", attention.status === "助けて");
      dot.setAttribute("aria-label", attention.status === "助けて" ? "助けが必要な仕事を開く" : "返事や確認が必要な仕事を開く");
    }
    drawPanel();
  }

  // ---------- 下の段：動いている仕事 ----------
  const taskRow = (t, {notice = false} = {}) => `<div class="k-task" data-task="${esc(t.id)}" role="button" tabindex="0"><strong>${esc(t.title)}</strong>${safeUrl(t.chat_url) ? `<a href="${esc(safeUrl(t.chat_url))}" target="_blank" rel="noopener">チャット ↗</a>` : ""}<small>${notice ? "済み" : `${esc(nameOf(t.assignee))}・${esc(t.status)}`}${t.deadline ? `・締切 ${esc(t.deadline)}` : ""}${t.stale ? "・⚠️止まってる？" : ""}</small></div>`;
  function drawPanel() {
    if (!built) return;
    const { states, active, notices } = scene();
    if (selected) {
      const m = MEMBERS.find(x => x.id === selected);
      $("k-sheet-title").textContent = `${m.name}（${m.role}）の仕事`;
      const list = states[selected].tasks;
      $("k-panel").innerHTML = list.length ? list.map(t => taskRow(t)).join("") : `<p class="k-empty">いまは持っている仕事はありません。</p>`;
      return;
    }
    $("k-sheet-title").textContent = active.length ? `仕事（${active.length}）` : "仕事";
    const panel = $("k-panel"), shownNotices = panel.querySelector(".k-saved-notices")?.open;
    panel.innerHTML = (active.length ? active.map(t => taskRow(t)).join("") : '<p class="k-empty">進行中の仕事はありません。</p>') +
      (notices.length ? `<details class="k-saved-notices"${shownNotices ? " open" : ""}><summary>済み</summary>${notices.map(t => taskRow(t, {notice:true})).join("")}</details>` : "");
  }
  function setSheet(open) {
    $("k-sheet").classList.toggle("is-open", open);
    $("k-sheet-handle").setAttribute("aria-expanded", String(open));
    if (!open && selected) { selected = null; drawPanel(); }
  }

  // ---------- 左から：作業中のチャット ----------
  function drawChats() {
    const chats = (board.chats || []).filter(c => safeUrl(c.url));
    $("k-chats").innerHTML = (chats.length ? "" : `<p class="k-empty">いま開いているチャットはありません。</p>`) + MEMBERS.map(m => {
      const face = `<span class="k-face k-${lookOf(m)}"><span class="k-sprite">${sprite(m, false)}</span></span>`;
      const mine = chats.filter(c => c.member === m.id);
      if (!mine.length) return "";
      return mine.map(c => `<a class="k-chat" href="${esc(safeUrl(c.url))}" target="_blank" rel="noopener">${face}<span><strong>${esc(m.name)}・${esc(c.title || "チャット")}</strong><small>${esc(c.app || "")}${c.status ? `・${esc(c.status)}` : ""}</small></span><span class="k-go">↗</span></a>`).join("");
    }).join("");
  }
  let drawerTrigger;
  function setDrawer(open) {
    const drawer = $("k-drawer");
    if (open) {
      drawerTrigger = document.activeElement;
      $("k-find").value = "";
      drawChats(); chat.drawDrawer();
      drawer.scrollTop = 0;
    }
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    drawer.inert = !open;
    $("k-shade").hidden = !open;
    document.querySelectorAll('[data-k="chats"]').forEach(b => b.setAttribute("aria-expanded", String(open)));
    for (const pane of [document.querySelector(".app"), $("k-chat"), $("k-sheet")]) if (pane) pane.inert = open;
    if (open) drawer.querySelector('[data-k="close-chats"]').focus({ preventScroll: true });
    else if (drawerTrigger?.isConnected && !drawerTrigger.matches("input,textarea")) drawerTrigger.focus({ preventScroll: true });
  }

  // ---------- 🔋 残りレート ----------
  function batteryRow(m) {
    const l = limitOf(m.id);
    const left = l && typeof l.left === "number" ? Math.max(0, Math.min(100, l.left)) : null;
    const level = left == null ? "unknown" : left === 0 ? "empty" : left < 20 ? "low" : left < 50 ? "mid" : "high";
    const text = l?.text ?? (left == null ? "？" : `${left}%`);
    const sub = [l?.label, l?.shared ? `${nameOf(l.shared)}と同じ枠` : "", left === 0 && l?.resets_at ? `${timeOf(l.resets_at)}に回復` : l?.resets_at ? `${timeOf(l.resets_at)}にリセット` : "",
      l?.note, l?.checked_at ? `${timeOf(l.checked_at)}に確認` : "", !l ? "まだ測れていません" : ""].filter(Boolean).join("・");
    return `<div class="k-batt-row"><span class="k-face k-${lookOf(m)}"><span class="k-sprite">${sprite(m, left === 0)}</span></span>
      <span class="k-batt-info"><strong>${esc(m.name)}</strong><small>${esc(sub)}</small></span>
      <span class="k-batt k-batt-${level}" aria-label="${esc(m.name)}の残り ${esc(text)}"><span style="width:${left ?? 100}%"></span><em>${esc(text)}</em></span></div>`;
  }

  // ---------- 送る（OK・話しかける） ----------
  async function sendOk(id, action = "ok", btn = $("greeting")?.querySelector(".k-ok")) {
    if (btn) btn.disabled = true;
    if (live) {
      const { error } = await supa.rpc("kinako_reply", { p_task_id: id, p_action: action });
      if (error) { if (btn) { btn.disabled = false; btn.textContent = "送れなかった…もう一度"; } return; }
    }
    sentOk.add(id);
    if (btn) btn.textContent = "Macに伝えたよ（1分ほどで反映）";
    setTimeout(() => { drawRoom(); chat.refresh(); }, 2500);
  }
  // ---------- おはぎとのチャット（メイン＋仕事ごとのサブチャット） ----------
  // board.chat: [{ id, at, from: "user"|"ohagi", text, task_id?, in_reply_to?, buttons?: [{ type, task_id, label }], files?: [{ path, type, name }] }]
  // board.library: [{ path, type, name, at, from }]
  const chat = (() => {
    let view = null;        // null = メイン、文字列 = 仕事IDまたは端末内サブチャットID
    const subPrefix = "cloud-sub:";
    const isSub = id => typeof id === "string" && id.startsWith(subPrefix);
    const isCloudView = id => !id || isSub(id);
    const subKey = () => ohagiSignedInUID ? "ohagi.cloud.subs.v1." + ohagiSignedInUID : "";
    const subs = () => {
      const key = subKey();
      if (!key) return [];
      try {
        const rows = JSON.parse(localStorage.getItem(key) || "[]");
        return Array.isArray(rows) ? rows.filter(x => isSub(x?.id) && typeof x.title === "string") : [];
      } catch { return []; }
    };
    const subOf = id => subs().find(x => x.id === id);
    const draftSlots = new Map();
    const draftKey = id => JSON.stringify([ohagiSignedInUID, id]);
    let composeKey = draftKey(null);
    let isOpen = false;
    const route = globalThis.ohagiRoute;
    const routesOn = !!route && document.documentElement.dataset.ohagiRouting === "on";
    let mode = "gemini", isPrivate = false, editing = false, quickBusy = false;
    const outgoing = new Map(); // owner + thread -> locally displayed send state
    const outgoingHere = () => live ? outgoing.get(draftKey(view)) : undefined;
    try { isPrivate = routesOn && sessionStorage.getItem("ohagi.private") === "1"; } catch {}
    const groundedTurns = [];
    const wantSearch = (text, attach) => !/(検索|調査|調べる|調べなく)[^。]{0,8}(なし|不要|しない|せず|ていい|後回し)|調べない/i.test(text) && (/調べて|調べてきて|検索(?:して|をして)|出典(?:を|も|付き)|出どころ|最新.{0,18}(教えて|知りたい)|参考サイト|公式サイト/iu.test(text) || (attach && /やりたい/iu.test(text)) || (/https:\/\/x\.com\//i.test(text) && /読んで|元の投稿|元投稿|読める/.test(text)));
    function secureHttps(value) {
      try { const u=new URL(value); return u.protocol==="https:" && !u.username && !u.password ? u : null; } catch { return null; }
    }
    function verifiedWidget(html) {
      if (typeof html!=="string" || !html || html.length>65000) return null;
      const temp=document.createElement("template"); temp.innerHTML=html;
      const tags=new Set("a div span p b strong em small ul ol li style svg g path circle rect line polygon polyline title br".split(" "));
      const allowed=new Set("class id role rel target href viewbox width height fill fill-rule stroke stroke-width d cx cy r x y x1 y1 x2 y2 points rx ry style xmlns tabindex title".split(" "));
      const unsafeCSS= /@import|url\s*\(|expression\s*\(|\\|behavior\s*:|-moz-binding/i;
      let links=0;
      for (const el of temp.content.querySelectorAll("*")) {
        const tag=el.localName.toLowerCase();
        if (!tags.has(tag) || (tag==="style" && unsafeCSS.test(el.textContent))) return null;
        for(const a of el.attributes) {
          const n=a.name.toLowerCase();
          if ((!allowed.has(n) && !n.startsWith("aria-") && !n.startsWith("data-")) ||
              (n==="style" && unsafeCSS.test(a.value))) return null;
          if (n==="href") {
            const u=secureHttps(a.value);
            if(tag!=="a" || !u || !/(^|\.)google\.(com|co\.jp)$/i.test(u.hostname)) return null;
            links++;
          }
        }
      }
      return links ? temp.content : null;
    }
    function renderGrounding(root) {
      for(const slot of root.querySelectorAll("[data-grounding]")) {
        const item=groundedTurns.find(x=>x.id===slot.dataset.grounding && x.uid===ohagiSignedInUID);
        if(!item || slot.childElementCount) continue;
        const widget=verifiedWidget(item.grounding.suggestions);
        if(!widget) continue;
        const ul=document.createElement("ul");
        for(const src of item.grounding.sources) {
          const href=secureHttps(src.url);
          if(!href) continue;
          const li=document.createElement("li"),a=document.createElement("a");
          a.textContent=src.title; a.href=href.href; a.target="_blank"; a.rel="noopener noreferrer";
          li.append(a); ul.append(li);
        }
        const ribbon=document.createElement("div");
        ribbon.attachShadow({mode:"closed"}).append(widget);
        slot.append(ul,ribbon);
      }
    }
    const quickNotesKey = (id = null) => ohagiSignedInUID ? "ohagi.cloud.notes.v1." + ohagiSignedInUID + (isSub(id) ? "." + id : "") : "";
    const quickTurns = (id = null) => {
      const key = quickNotesKey(id);
      if (!key) return [];
      try {
        const rows = JSON.parse(localStorage.getItem(key) || "[]");
        return Array.isArray(rows) ? rows : [];
      } catch { return []; }
    };
    function drawRoute() {
      const chip = $("k-route-chip");
      chip.hidden = !(routesOn && isOpen && isCloudView(view) && editing);
      const cloud = isSub(view) || mode === "gemini";
      const handoff=routesOn && !isPrivate ? route.handoff($("k-chat-text").value) : null;
      chip.textContent = handoff ? (handoff.target === "dot" ? "もっちゃんへ" : "きなこは未接続") : isPrivate ? "🔒 内緒" : cloud ? "☁️ Gemini" : "🏠 Mac";
      const send = $("k-chat-form").querySelector("[type=submit]");
      const label=handoff ? (handoff.target === "dot" ? "もっちゃんに頼む" : "きなこの接続状況を確認") : isPrivate ? "送信しない" : isCloudView(view) && cloud ? (files.length ? "添付をGeminiに送る" : "Geminiに送る") : "Macに送る";
      send.title=routesOn ? label : "送る";
      send.disabled = routesOn && quickBusy;
      send.classList.toggle("is-sending", send.disabled);
      send.setAttribute("aria-busy", String(send.disabled));
      send.setAttribute("aria-label", editing && routesOn ? label : "送る");
      $("k-cloud-hint").hidden=!(routesOn && isOpen && isCloudView(view) && editing && !isPrivate && !handoff && cloud && (files.length || wantSearch($("k-chat-text").value,false) || quickTurns(view).length));
      $("k-cloud-hint").textContent=files.length ? (wantSearch($("k-chat-text").value,true) ? "☁️ 添付を読み取り、公開の題材で検索。検索文と回答はGoogleに30日保管。" : "☁️ 添付と直近3往復までをGeminiへ。内緒の画像・動画は送らないでね。") : wantSearch($("k-chat-text").value,false) ? "公開情報を検索。検索時の文と回答はGoogleに30日保管されます。" : "このチャットの直近3往復までをGeminiに送ります。";
      chip.title = handoff ? label : isPrivate ? "スマホからは送信しません" : cloud ? "同じチャットの直近3往復までをGeminiへ。検索時は今回の内容だけ" : "既存の中継を経由してMacへ";
    }
    let quote = "";
    let files = [];         // 送る前の添付 { file, url, type, name }
    const urls = new Map(); // path → { url, until }
    const BTN = { ok_button: "ok", go_button: "go", done_button: "done" };
    const uid = () => (crypto.randomUUID?.() || `${Date.now()}-${Math.random().toString(16).slice(2)}`).replace(/[^A-Za-z0-9-]/g, "");
    // リアクション：自分の分は送るまで端末に覚えておく（Macから戻ってきたら消す）
    const REACT_KEY = "kinako.chat.react", EMOJIS = ["👍", "❤️", "😂", "😮", "🙏", "🎉"];
    const myReacts = () => { try { return JSON.parse(localStorage.getItem(REACT_KEY)) || {}; } catch { return {}; } };
    const transientReacts = new Map();
    const cloudReactionKey = () => ohagiSignedInUID ? "ohagi.cloud.reactions.v1."+ohagiSignedInUID : "";
    const cloudReacts = () => {
      try { return JSON.parse(localStorage.getItem(cloudReactionKey()) || "{}") || {}; } catch { return {}; }
    };
    const visibleMessages = () => isSub(view) ? subTurns(view) : all().filter(m => (m.task_id || null) === view);
    const cloudReaction = m => m.transient || m.grounding ? transientReacts.get(cloudReactionKey()+":"+m.id) || "" : cloudReacts()[m.id] || "";
    function reactCloud(id, emoji) {
      const key = cloudReactionKey(), row = visibleMessages().find(m => m.cloud && m.id === id);
      hidePicker();
      if (!key || !row || (emoji && !EMOJIS.includes(emoji))) return;
      if (row.grounding || row.transient) transientReacts.set(key+":"+id,emoji);
      else {
        try {
          const mine=cloudReacts();
          if (emoji) mine[id]=emoji; else delete mine[id];
          localStorage.setItem(key,JSON.stringify(mine));
        } catch { $("k-chat-sub").textContent="リアクションを端末に保存できなかったよ。"; return; }
      }
      draw(false);
    }
    const reactsOf = m => {
      const got = m.reactions || {}, mine = myReacts();
      return { fumio: m.id in mine ? mine[m.id] : got.fumio || "", ohagi: got.ohagi || "" };
    };
    function settleReacts() {
      const mine = myReacts(), byId = new Map((board.chat || []).map(m => [m.id, m]));
      let changed = false;
      for (const [id, e] of Object.entries(mine)) if ((byId.get(id)?.reactions?.fumio || "") === e) { delete mine[id]; changed = true; }
      if (changed) localStorage.setItem(REACT_KEY, JSON.stringify(mine));
    }
    async function react(id, emoji) {
      const mine = myReacts(), had = id in mine, before = mine[id];
      mine[id] = emoji; localStorage.setItem(REACT_KEY, JSON.stringify(mine));
      hidePicker(); draw(false);
      const { error } = live ? await supa.rpc("kinako_react", { p_message_id: id, p_emoji: emoji }) : { error: true };
      if (!error) return;
      // 届かなかったら元に戻して知らせる（届いていないリアクションを出しっぱなしにしない）
      const now = myReacts();
      if (had) now[id] = before; else delete now[id];
      localStorage.setItem(REACT_KEY, JSON.stringify(now));
      $("k-chat-sub").textContent = live ? "リアクションを送れませんでした。もう一度試してね" : "ログインするとリアクションできます";
      draw(false);
    }
    function showPicker(msg) {
      const pick = $("k-react-pick"), id = msg.dataset.mid || msg.dataset.cloudMid;
      const row = visibleMessages().find(m=>m.id===id);
      if (!row) return;
      const now = row.cloud ? cloudReaction(row) : reactsOf(row).fumio;
      pick.dataset.cloud = row.cloud ? "yes" : "";
      pick.innerHTML = EMOJIS.map(e => `<button type="button" data-react="${e}" class="${e === now ? "is-on" : ""}">${e}</button>`).join("");
      pick.dataset.mid = id;
      const r = msg.getBoundingClientRect(), box = $("k-chat").getBoundingClientRect();
      pick.hidden = false;
      pick.style.top = `${Math.max(56, r.top - box.top - pick.offsetHeight - 6)}px`;
      pick.style.left = msg.classList.contains("is-me") ? "auto" : "48px";
      pick.style.right = msg.classList.contains("is-me") ? "14px" : "auto";
      navigator.vibrate?.(10);
    }
    function hidePicker() { const p = $("k-react-pick"); if (p) p.hidden = true; }
    const pending = () => { try { return JSON.parse(localStorage.getItem(PENDING_KEY)) || []; } catch { return []; } };
    const setPending = list => localStorage.setItem(PENDING_KEY, JSON.stringify(list.slice(-30)));
    const norm = m => ({ ...m, from: m.from === "ohagi" ? "ohagi" : "user", text: m.text ?? m.body ?? "", buttons: m.buttons || m.actions || [] });
    const taskOf = id => (board.tasks || []).find(t => t.id === id);
    const all = () => {
      if (!live) return [];
      const got = (board.chat || []).map(norm);
      const ids = new Set(got.map(m => m.id));
      const still = pending().filter(m => !ids.has(m.id));
      if (still.length !== pending().length) setPending(still);
      return [...got, ...quickTurns().map(m => norm({...m,cloud:true})), ...groundedTurns.filter(m=>!m.sub && m.uid===ohagiSignedInUID).map(norm), ...still.map(m => ({ ...norm(m), pending: true }))].sort((p, q) => Date.parse(p.at) - Date.parse(q.at));
    };
    const fmt = t => esc(t).replace(/https:\/\/[^\s<]+/g, u => `<a href="${u}" target="_blank" rel="noopener">${u}</a>`).replace(/\n/g, "<br>");
    const day = t => { const d = new Date(t); return isNaN(d) ? "" : d.toLocaleDateString("ja-JP", { month: "numeric", day: "numeric" }); };

    async function signed(paths) {
      const need = paths.filter(p => !(urls.get(p)?.until > Date.now()));
      if (need.length && live && supa) {
        const { data } = await supa.storage.from(BUCKET).createSignedUrls(need, 3600);
        for (const f of data || []) if (f.signedUrl) urls.set(f.path, { url: f.signedUrl, until: Date.now() + 3500e3 });
      }
      return p => urls.get(p)?.url || "";
    }
    async function fillMedia(root) {
      const els = [...root.querySelectorAll("[data-path]")];
      if (!els.length) return;
      const get = await signed([...new Set(els.map(e => e.dataset.path))]);
      for (const el of els) {
        const u = get(el.dataset.path);
        if (!u) { el.classList.add("is-gone"); continue; }
        if (el.tagName === "A") el.href = u; else if (!el.src) el.src = u;
      }
    }
    const media = f => {
      if (!f?.path) return `<span class="k-file is-gone">📎 ${esc(f?.name || "添付")}</span>`;
      const video = String(f.type || "").startsWith("video");
      if (String(f.type || "").startsWith("audio")) return `<span class="k-file k-audio">🎵 ${esc(f.name || "音声")}<audio data-path="${esc(f.path)}" controls preload="none"></audio></span>`;
      return `<a class="k-file" data-path="${esc(f.path)}" target="_blank" rel="noopener">${video ? `<video data-path="${esc(f.path)}" muted playsinline preload="metadata"></video><span class="k-play">▶</span>` : `<img data-path="${esc(f.path)}" alt="${esc(f.name || "画像")}">`}</a>`;
    };
    function bubble(m) {
      const r = m.id && !m.pending ? m.cloud ? {fumio:cloudReaction(m)} : reactsOf(m) : {};
      const chips = [r.fumio && `<button type="button" class="k-react is-mine" ${m.cloud ? "data-cloud-react-off" : "data-react-off"}="${esc(m.id)}" aria-label="リアクションを外す">${esc(r.fumio)}</button>`,
        r.ohagi && `<span class="k-react" title="おはぎ">${esc(r.ohagi)}</span>`].filter(Boolean).join("");
      const reacts = chips ? `<div class="k-reacts">${chips}</div>` : "";
      if (m.grounding) return `<div class="k-msg is-ohagi" data-cloud-mid="${esc(m.id)}"><div><div class="k-text">${esc(m.text).replace(/\n/g,"<br>")}</div><div class="k-grounding" data-grounding="${esc(m.id)}"></div>${reacts}</div></div>`;
      const mid = m.id && !m.pending ? ` ${m.cloud ? "data-cloud-mid" : "data-mid"}="${esc(m.id)}"` : "";
      const fileHtml = (m.files || []).map(f => f.local_url ? (String(f.type).startsWith("image") ? `<span class="k-file"><img src="${f.local_url}" alt=""></span>` : `<span class="k-file k-audio">${String(f.type).startsWith("audio") ? "🎵" : "🎬"} ${esc(f.name)}</span>`) : media(f)).join("");
      const btns = m.buttons.map(b => {
        const act = BTN[b.type] || "ok", t = taskOf(b.task_id);
        const done = sentOk.has(b.task_id) || (t && !ASK[t.status]);
        return `<button type="button" class="k-ok" data-ok="${esc(b.task_id)}" data-act="${act}" ${done ? "disabled" : ""}>${done ? "伝えたよ" : esc(b.label || ASK[t?.status]?.label || "OK")}</button>`;
      }).join("");
      if (m.from === "ohagi") return `<div class="k-msg is-ohagi"${mid}><span class="k-face k-mochi"><span class="k-sprite">${sprite(MEMBERS[0], false)}</span></span><div><div class="k-text">${fmt(m.text)}</div>${fileHtml ? `<div>${fileHtml}</div>` : ""}${btns ? `<div>${btns}</div>` : ""}${reacts}</div></div>`;
      return `<div class="k-msg is-me${m.pending ? " is-pending" : ""}"${mid}>${fileHtml}${m.text ? `<div class="k-text">${fmt(m.text)}</div>` : ""}${m.pending ? `<small>${m.failed ? "送れなかった…もう一度送ってね" : "Macに届くのを待っています"}</small>` : ""}${reacts}</div>`;
    }
    // メインでは、仕事の話は1行のカードにまとめる（押すとサブチャット）
    function threadCard(id, msgs) {
      const t = taskOf(id), last = msgs[msgs.length - 1];
      const ask = t && ASK[t.status] && !sentOk.has(t.id);
      const mark = t?.status === "助けて" || t?.status === "返事待ち" ? "❗" : ask ? "🟠" : t?.status === "完了" ? "✅" : "💬";
      return `<button type="button" class="k-thread" data-open="${esc(id)}"><span class="k-mark">${mark}</span><span><strong>${esc(t?.title || last?.text?.slice(0, 30) || "お仕事")}</strong>
        <small>${esc(t ? `${nameOf(t.assignee)}・${t.status}` : "")}${last ? `・${esc(String(last.text).slice(0, 40))}` : ""}</small></span><span class="k-go">›</span></button>`;
    }
    function subTurns(id) {
      return [...quickTurns(id).map(m=>({...m,cloud:true})), ...groundedTurns.filter(m=>m.sub===id && m.uid===ohagiSignedInUID)].map(norm)
        .sort((a,b) => Date.parse(a.at)-Date.parse(b.at));
    }
    function syncComposer() {
      const key = draftKey(view);
      if (key === composeKey) return;
      const box = $("k-chat-text");
      if (box.value || files.length || quote) draftSlots.set(composeKey, {text:box.value,files,quote});
      else draftSlots.delete(composeKey);
      const saved = draftSlots.get(key);
      composeKey = key;
      box.value = saved?.text || "";
      box.style.height = "";
      files = saved?.files || [];
      quote = saved?.quote || "";
      drawQuote(); hidePicker();
      editing = false;
      drawPicked();
    }
    function createSub(title) {
      if (!routesOn || !live || !subKey()) return false;
      const sub = {id:subPrefix+uid(),title:title.trim() || "新しいサブチャット"};
      try { localStorage.setItem(subKey(), JSON.stringify([...subs(),sub])); }
      catch { return false; }
      setDrawer(false);
      open(sub.id);
      return true;
    }
    function draw(stick = true) {
      if (!isOpen) return;
      const list = all(), box = $("k-chat-log");
      const near = box.scrollHeight - box.scrollTop - box.clientHeight < 80;
      let html = "";
      if (isSub(view)) {
        const sub = subOf(view);
        $("k-chat-title").textContent = sub?.title || "サブチャット";
        $("k-chat-sub").textContent = "";
        if (sub) html = subTurns(view).map(bubble).join("") || '<p class="k-empty">このサブチャットでおはぎに話しかけてね ☁️</p>';
      } else if (view) {
        const t = taskOf(view);
        $("k-chat-title").textContent = t?.title || "お仕事のチャット";
        $("k-chat-sub").textContent = t ? (savedNotice(t) ? "済み" : `${nameOf(t.assignee)}・${t.status}${t.deadline ? `・締切 ${t.deadline}` : ""}`) : "";
        const mine = list.filter(m => m.task_id === view);
        if (t?.help) html += `<div class="k-msg is-ohagi"><span class="k-face k-mochi"><span class="k-sprite">${sprite(MEMBERS[0], false)}</span></span><div><div class="k-text">${fmt(t.help)}</div></div></div>`;
        if (t && ASK[t.status] && !mine.some(m => m.buttons.some(b => b.task_id === t.id)))
          html += bubble({ from: "ohagi", text: `「${t.title}」は、${ASK[t.status].label}を待ってるよ。`, buttons: [{ type: `${ASK[t.status].action}_button`, task_id: t.id }] });
        html += mine.map(bubble).join("") || (t?.help ? "" : `<p class="k-empty">この仕事の会話はまだありません。ここで話すと、おはぎがこの仕事のこととして受け取ります。</p>`);
      } else {
        $("k-chat-title").textContent = "おはぎ";
        $("k-chat-sub").textContent = "";
        const groups = new Map();
        for (const m of list) if (m.task_id) groups.set(m.task_id, [...(groups.get(m.task_id) || []), m]);
        // 返事が要る仕事は、会話がなくてもカードで出す
        for (const t of (board.tasks || [])) if ((ASK[t.status] || t.status === "助けて" || t.status === "返事待ち") && !groups.has(t.id)) groups.set(t.id, []);
        let lastDay = "", placed = new Set();
        for (const m of list) {
          const d = day(m.at);
          if (d && d !== lastDay) { html += `<p class="k-day">${d}</p>`; lastDay = d; }
          if (!m.task_id) { html += bubble(m); continue; }
          const g = groups.get(m.task_id);
          if (g[g.length - 1] === m) { html += threadCard(m.task_id, g); placed.add(m.task_id); }
        }
        const rest = [...groups].filter(([id]) => !placed.has(id));
        if (rest.length) html += rest.map(([id, g]) => threadCard(id, g)).join("");
        if (!html) html = `<p class="k-empty">おはぎに、なんでも話しかけてね。お願い・思いつき・写真もOK。</p>`;
      }
      if (!live) html += `<div class="k-relogin"><p>Googleのログインが切れています。もう一度ログインすると、おはぎと話せます。</p><button type="button" data-k="login" class="k-login">Googleでログイン</button></div>`;
      const currentSend = outgoingHere();
      if (currentSend) {
        html += `<div class="k-msg is-me is-pending" data-cloud-outgoing><div class="k-text">${esc(currentSend.display).replace(/\n/g,"<br>")}</div>
          <small role="status">${esc(currentSend.status)}</small>${currentSend.failed ? '<button type="button" class="k-retry-draft">入力欄に戻す</button>' : ""}</div>`;
      }
      const waiting = (currentSend && !currentSend.failed) || list.some(m => m.pending && !m.failed && (view ? m.task_id === view : true));
      if (waiting) html += `<div class="k-msg is-ohagi is-typing"><span class="k-face k-mochi"><span class="k-sprite">${sprite(MEMBERS[0], false)}</span></span><div class="k-text"><i></i><i></i><i></i></div></div>`;
      if (box.dataset.html !== html) { box.innerHTML = html; box.dataset.html = html; fillMedia(box); renderGrounding(box); if (stick || near) box.scrollTop = box.scrollHeight; }
      $("k-chat-back").hidden = !view; drawRoute();
      $("k-chat-text").placeholder = isSub(view) ? "この話題について話す" : view ? "この仕事について話す" : "おはぎに話しかける";
    }
    function open(task) {
      if (isSub(task) && !subOf(task)) return;
      if (task) clearWatchDraft();
      view = task || null; isOpen = true;
      syncComposer();
      $("k-chat").classList.add("is-open"); $("k-chat").setAttribute("aria-hidden", "false");
      document.body.classList.add("k-chat-open");
      $("k-chat-log").dataset.html = "";
      draw(true);
      if (!task && !routesOn) setTimeout(() => { if (isOpen && !view && $("k-shade").hidden) $("k-chat-text").focus({ preventScroll: true }); }, 250);
      load();
    }
    function close() { clearWatchDraft(); hidePicker(); isOpen = false; editing = false; drawRoute(); $("k-chat").classList.remove("is-open"); $("k-chat").setAttribute("aria-hidden", "true"); document.body.classList.remove("k-chat-open"); planBoard(); }
    function refresh() { syncComposer(); settleReacts(); draw(false); if ($("k-drawer")?.classList.contains("is-open")) { drawChats(); drawDrawer(); } }

    // 画像は小さくしてから送る（無料枠を守る）。動画・音楽はそのまま（Macで見られる20MBまで）
    const guessType = name => ({ mp3: "audio/mpeg", m4a: "audio/mp4", aac: "audio/aac", wav: "audio/wav", ogg: "audio/ogg", flac: "audio/flac", mov: "video/quicktime", mp4: "video/mp4", heic: "image/heic" })[String(name).split(".").pop().toLowerCase()] || "";
    async function shrink(file) {
      if (!file.type.startsWith("image/") || file.type === "image/gif") return file;
      try {
        const img = await createImageBitmap(file);
        const k = Math.min(1, 1600 / Math.max(img.width, img.height));
        const c = document.createElement("canvas"); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        return await new Promise(res => c.toBlob(b => res(b || file), "image/jpeg", 0.82));
      } catch { return file; }
    }
    function drawQuote() {
      $("k-chat-quote").hidden = !quote;
      $("k-quote-text").textContent = quote;
    }
    function drawPicked() {
      $("k-chat-picked").innerHTML = files.map((f, i) => `<span class="k-pick">${f.type.startsWith("video") ? `<span class="k-vid">🎬</span>` : f.type.startsWith("audio") ? `<span class="k-vid">🎵</span>` : `<img src="${f.url}" alt="">`}<button type="button" data-unpick="${i}" aria-label="はずす">×</button></span>`).join("");
      $("k-chat-picked").hidden = !files.length;
    }
    async function packCloudMedia(item) {
      const file=item.file;
      let blob;
      if (item.type.startsWith("image/")) {
        const bm=await createImageBitmap(file);
        try {
          const scale=Math.min(1,1900/Math.max(bm.width,bm.height));
          const canvas=document.createElement("canvas");
          canvas.width=Math.max(1,Math.round(bm.width*scale)); canvas.height=Math.max(1,Math.round(bm.height*scale));
          const c=canvas.getContext("2d");
          c.fillStyle="#fff"; c.fillRect(0,0,canvas.width,canvas.height); c.drawImage(bm,0,0,canvas.width,canvas.height);
          blob=await new Promise(r=>canvas.toBlob(r,"image/jpeg",0.88));
        } finally { bm.close(); }
        if(!blob || blob.size>2*1024*1024) throw Error("画像をもう少し小さくしてね。");
      } else if (item.type==="video/mp4" && file.size<=4*1024*1024 && file.size>0) {
        blob=file;
      } else throw Error("☁️で送れるのは画像1枚か、4MBまでのMP4動画1本だよ。");
      const encoded=await new Promise((ok,no)=>{
        const reader=new FileReader(); reader.onerror=no;
        reader.onload=()=>ok(String(reader.result).split(",")[1]); reader.readAsDataURL(blob);
      });
      return {mime:item.type.startsWith("image/")?"image/jpeg":"video/mp4",data:encoded};
    }
    // Only an explicit deictic referral may reuse one recent user text in this chat.
    function handoffContext(thread) {
      const recent=all().filter(m => m.from==="user" && !m.pending && !m.failed && (m.task_id||null)===(thread||null));
      const m=recent.at(-1);
      const content=String(m?.text||"").trim(), at=Date.parse(m?.at||"");
      if (!Number.isFinite(at) || Date.now()-at > 15*60000 || (m.files||[]).length ||
        !content || content.length>1000 || route.check(content) || route.handoff(content) ||
        /引用[:：]|^［(?:画像|動画)］|内緒の話/u.test(content)) return "";
      return content;
    }
    async function send() {
      syncComposer();
      const box = $("k-chat-text"), text = box.value.trim(), thread = view, originKey = composeKey;
      if (!text && !files.length && !quote) return;
      let wireText = quote ? (text ? text+"\n\n" : "")+"引用：\n"+quote : text;
      if (wireText.length > 4000) {
        $("k-chat-sub").textContent = "引用込みで4,000文字を超えたよ。少し短くしてね。"; return;
      }
      if (routesOn) {
        const kind = route.decide({ text, mode: isSub(thread) ? "gemini" : mode, isPrivate, hasFiles: files.length > 0, task: !isCloudView(thread) });
        const same = () => view === thread && originKey === composeKey;
        const note = message => { if (same()) $("k-chat-sub").textContent = message; };
        if (kind === "lock" || kind === "unlock") {
          isPrivate = kind === "lock";
          try { sessionStorage.setItem("ohagi.private", isPrivate ? "1" : "0"); } catch {}
          if (!files.length && (!isPrivate || /^ここから内緒の話(?:です|だよ)?[。！!]*$/.test(text))) box.value = "";
          drawRoute(); note(isPrivate ? "内緒の内容は送らないよ。Macのおはぎで直接話してね。" : "内緒モードを閉じたよ。"); return;
        }
        if (kind === "private" || kind === "secret" || (quote && route.check(wireText) === "secret")) {
          note("この内容は送っていないよ。Macのおはぎで直接話してね。"); return;
        }
        if (kind === "handoff") {
          const h = route.handoff(text);
          if (files.length || quote) { note("引き継ぎは添付や引用を外して、頼みたいことだけ書いてね。まだ送ってないよ。"); return; }
          const q=h.message || handoffContext(thread);
          if (!q || q.length>1200 || route.check(q)==="secret") { note("何を頼むか一言書いてね。まだ送ってないよ。"); return; }
          if (h.target==="kinako") {
            note("きなこにはまだ直通で送れないよ。");
            const copy=document.createElement("button");
            copy.type="button"; copy.className="plain"; copy.textContent="質問をコピー";
            copy.addEventListener("click", async () => {
              if (!same() || isPrivate) return;
              try { await navigator.clipboard.writeText(q); note("コピーしたよ。いつものきなこのチャットに貼ってね。"); }
              catch { box.value=q; box.focus(); box.select(); note("質問だけ選んだよ。コピーしてMuseに貼ってね。"); }
            });
            $("k-chat-sub").append(copy);
            return;
          }
          if (!live) { note("おはぎにログインしてから送ってね。まだ渡してないよ。"); return; }
          wireText="【もっちゃんへの依頼】\n"+q;
        }
        if (kind !== "mac" && kind !== "handoff" && (route.check(wireText) || (kind === "empty" && !quote))) {
          note("個人情報らしい部分があるのでGeminiに送っていないよ。書き直すか、Macで直接話してね。"); return;
        }
        if (quickBusy) return;
        if (kind === "gemini" || kind === "attachment" || (kind === "empty" && quote)) {
          if (!live) { note("ログインするとGeminiを使えるよ。まだ送っていないよ。"); return; }
          const attachment=kind==="attachment" ? files[0] : null;
          if(attachment && files.length!==1) { note("☁️に送る添付は、1回に画像1枚か動画1本だよ。"); return; }
          const query=route.publicText(wireText) || (attachment ? "添付を読み取って、できそうなことを短く教えて。" : "");
          const search=wantSearch(route.publicText(text),!!attachment);
          const noteKey = quickNotesKey(thread);
          if (!noteKey) { note("本人のログインを確認してね。まだ送っていないよ。"); return; }
          if (outgoing.get(originKey)?.failed) {
            note("先に前のメッセージを入力欄に戻してね。"); return;
          }
          const at = new Date().toISOString(), id = uid();
          const display = attachment ? (attachment.type.startsWith("image/")?"［画像］":"［動画］") + (wireText ? " " + wireText : "") : wireText;
          const turn = { display, text:box.value, files, quote, status:attachment ? "添付を準備中…" : "送信中…" };
          quickBusy = true;
          outgoing.set(originKey,turn);
          box.value = ""; box.style.height = ""; files = []; quote = ""; drawQuote(); drawPicked(); draw(true);
          const progress = value => {
            turn.status = value;
            if (same()) draw(false);
          };
          try {
            const media=attachment ? await packCloudMedia(attachment) : undefined;
            if(isPrivate || noteKey!==quickNotesKey(thread)) throw Error("送信は取りやめたよ。");
            progress(search ? "検索して回答を待っています…" : "☁️ Geminiの返事を待っています…");
            const prompt = route.withContext(query, quickTurns(thread), search);
            const { data, error } = await supa.functions.invoke("ohagi-quick", { body: { text:prompt, ...(media?{media}:{}), ...(search?{search:true}:{}) } });
            if (error || typeof data?.reply !== "string" || !data.reply.trim()) throw Error();
            if (isPrivate || noteKey !== quickNotesKey(thread)) throw Error("返信は表示していないよ。");
            const userTurn={id,at,from:"user",text:display};
            const replyTurn={id:"quick-"+id,at,from:"ohagi",text:data.reply};
            let noteAfter="☁️ Gemini";
            if(data.grounding) {
              if(!verifiedWidget(data.grounding.suggestions) || !Array.isArray(data.grounding.sources) || !data.grounding.sources.length)
                throw Error("検索結果の出典を表示できなかったよ。");
              groundedTurns.push({...userTurn,uid:ohagiSignedInUID,sub:thread,cloud:true,transient:true},{...replyTurn,uid:ohagiSignedInUID,sub:thread,cloud:true,grounding:data.grounding});
              noteAfter="Google検索・この画面だけ";
            } else {
              try { localStorage.setItem(noteKey,JSON.stringify([...quickTurns(thread),userTurn,replyTurn])); }
              catch {
                groundedTurns.push({...userTurn,uid:ohagiSignedInUID,sub:thread,cloud:true,transient:true},{...replyTurn,uid:ohagiSignedInUID,sub:thread,cloud:true,transient:true});
                noteAfter="返事はこの画面に表示したよ。端末には保存できなかったよ。";
              }
            }
            for (const f of turn.files) URL.revokeObjectURL(f.url);
            outgoing.delete(originKey);
            if (same()) {
              draw(true); note(noteAfter);
              const u = data.usage;
              if (u && Number.isSafeInteger(u.total_input_tokens) && Number.isSafeInteger(u.total_output_tokens))
                $("k-chat-sub").title = `今回: 入力 ${u.total_input_tokens} / 出力 ${u.total_output_tokens} トークン`;
            }
          } catch (err) {
            turn.failed = true;
            progress(/(?:だよ|してね|なかったよ|めたよ)。$/.test(err?.message || "") ? err.message : "Geminiから返事が来なかったよ。");
          } finally { quickBusy = false; drawRoute(); }
          return;
        }
      }
      if (!live) { draw(true); return; }
      const id = uid(), at = new Date().toISOString(), picked = files;
      const msg = { id, at, from: "user", text:wireText.startsWith("【もっちゃんへの依頼】\n") ? "もっちゃんに頼んで："+wireText.split("\n").slice(1).join("\n") : wireText, task_id: view || undefined, files: picked.map(f => ({ name: f.name, type: f.type, local_url: f.url })) };
      setPending([...pending(), msg]);
      box.value = ""; box.style.height = ""; files = []; quote = ""; drawQuote(); drawPicked(); draw(true);
      const sent = [];
      const day = at.slice(0, 10);
      for (const f of picked) {
        const blob = await shrink(f.file);
        const ext = blob.type === "image/jpeg" ? "jpg" : (f.name.split(".").pop() || "bin").replace(/[^A-Za-z0-9]/g, "").slice(0, 5) || "bin";
        const path = `sent/${day}/${id}-${sent.length}.${ext}`;
        const { error } = await supa.storage.from(BUCKET).upload(path, blob, { contentType: f.type.startsWith("image") ? (blob.type || f.type) : f.type, upsert: false });
        if (!error) sent.push({ path, type: f.type.startsWith("image") ? (blob.type || f.type) : f.type, name: f.name, size: blob.size });
      }
      const { error } = await supa.rpc("kinako_chat", { p_id: id, p_body: wireText, p_task_id: thread || null, p_files: sent });
      const list = pending(), me = list.find(m => m.id === id);
      if (me) { me.failed = Boolean(error) || sent.length < picked.length; me.files = sent.length ? sent : me.files.map(f => ({ name: f.name, type: f.type })); setPending(list); }
      draw(true);
    }

    // 左の引き出し：ライブラリ（送った・できた画像）とチャット一覧
    function drawDrawer() {
      const lib = [...(board.library || [])].filter(f => /^(image|video)/.test(f.type || "image")).sort((p, q) => String(q.at).localeCompare(String(p.at))).slice(0, 30);
      $("k-library").innerHTML = lib.length ? lib.map(f => `<span class="k-lib-item">${media(f)}<em>${f.from === "made" ? "できた" : "送った"}</em></span>`).join("")
        : `<p class="k-empty">まだ画像はありません。おはぎとのチャットで送った画像や、みんなが作った画像がここに並びます。</p>`;
      fillMedia($("k-library"));
      const subSection = $("k-subchats");
      subSection.hidden = !(routesOn && live && subKey());
      $("k-subchat-list").innerHTML = subs().slice().reverse().map(sub => `
        <button type="button" class="k-thread${view===sub.id ? " is-current" : ""}" data-open="${esc(sub.id)}"><span class="k-mark">☁️</span><span><strong>${esc(sub.title)}</strong></span><span class="k-go">›</span></button>`).join("");
      const list = all(), seen = new Map();
      for (const m of list) if (m.task_id) seen.set(m.task_id, m);
      const rows = [...seen].sort((p, q) => Date.parse(q[1].at) - Date.parse(p[1].at));
      const main = list.filter(m => !m.task_id).pop();
      $("k-threads").innerHTML = `<button type="button" class="k-thread" data-open=""><span class="k-face k-mochi"><span class="k-sprite">${sprite(MEMBERS[0], false)}</span></span><span><strong>おはぎ（メイン）</strong><small>${esc(main ? String(main.text).slice(0, 40) : "話しかける")}</small></span><span class="k-go">›</span></button>` +
        rows.map(([id]) => threadCard(id, list.filter(m => m.task_id === id))).join("");
      $("k-sections").querySelector("[data-open]").classList.toggle("is-current",isOpen && !view);
      for (const b of $("k-threads").querySelectorAll("[data-open]")) b.classList.toggle("is-current",isOpen && b.dataset.open === (view || ""));
      searchHistory();
    }
    function searchHistory() {
      const q = $("k-find").value.trim().toLowerCase(), box = $("k-results");
      box.hidden = !q;
      $("k-sections").hidden = Boolean(q);
      box.replaceChildren();
      if (!q) return;
      const found = new Set();
      const topics = subs();
      for (const sub of topics.filter(x => x.title.toLowerCase().includes(q))) {
        const b = document.createElement("button");
        b.type="button"; b.className="k-hit"; b.dataset.open=sub.id; b.textContent=sub.title;
        box.append(b);
      }
      const matches = topics.flatMap(sub=>subTurns(sub.id).map(m=>({...m,task_id:sub.id})));
      for (const m of [...all(),...matches].reverse()) {
        const name = subOf(m.task_id)?.title || taskOf(m.task_id)?.title || (m.task_id ? "お仕事" : "メインチャット");
        const titleMatch = name.toLowerCase().includes(q) && !found.has(name);
        if (!titleMatch && !m.text.toLowerCase().includes(q)) continue;
        found.add(name);
        const b = document.createElement("button");
        b.type = "button"; b.className = "k-hit"; b.dataset.open = m.task_id || "";
        if (m.id && !m.pending) b.dataset.jump = m.id;
        const title = document.createElement("strong"), preview = document.createElement("small");
        title.textContent = name;
        preview.textContent = m.text.slice(Math.max(0,m.text.toLowerCase().indexOf(q)-10));
        b.append(title, preview); box.append(b);
      }
      if (!box.childElementCount) box.textContent = "最近の履歴には見つからなかったよ。";
    }

    function bind() {
      $("k-find").addEventListener("input", searchHistory);
      $("k-new-subchat").addEventListener("click", () => {
        const form = $("k-subchat-form");
        form.hidden = !form.hidden;
        if (!form.hidden) $("k-subchat-title").focus();
      });
      $("k-subchat-form").addEventListener("submit", e => {
        e.preventDefault();
        const input = $("k-subchat-title");
        if (createSub(input.value)) { input.value = ""; e.currentTarget.hidden = true; }
        else $("k-subchat-error").textContent = "保存できなかったよ。ログインと端末の保存容量を確認してね。";
      });
      document.addEventListener("keydown", e => {
        if (e.key === "Escape" && $("k-drawer").classList.contains("is-open")) setDrawer(false);
      });
      $("k-drawer").addEventListener("click", e => {
        const ask = e.target.closest("[data-question]");
        if (!ask) return;
        const box = $("k-chat-text");
        if (files.length || quote || box.value.trim() || (view && (draftSlots.get(draftKey(null))?.text || draftSlots.get(draftKey(null))?.quote || draftSlots.get(draftKey(null))?.files.length))) {
          alert("書きかけの内容があるよ。先にチャットで確認してね。");
          return;
        }
        setDrawer(false);
        open(null);
        box.value = ask.dataset.question;
        box.dispatchEvent(new Event("input"));
      });
      // 長押しでリアクション、メッセージ上の右スワイプで引用。
      let gesture = null, ignoreClickUntil = 0;
      const log = $("k-chat-log");
      const msgSelector = ".k-msg[data-mid], .k-msg[data-cloud-mid]";
      const cancel = () => { if (gesture) { clearTimeout(gesture.timer); gesture = null; } };
      log.addEventListener("pointerdown", e => {
        const msg = e.target.closest(msgSelector);
        if (!msg || e.button !== 0 || e.target.closest("button, a, audio, video") || e.clientX < 29) return;
        cancel();
        const g = {x:e.clientX,y:e.clientY,id:e.pointerId,msg,held:false};
        g.timer=setTimeout(() => { g.held=true; ignoreClickUntil=Date.now()+800; showPicker(msg); },450);
        gesture=g;
      });
      log.addEventListener("pointermove", e => {
        if (gesture?.id===e.pointerId && Math.hypot(e.clientX-gesture.x,e.clientY-gesture.y)>10)
          clearTimeout(gesture.timer);
      });
      log.addEventListener("pointerup", e => {
        const g=gesture;
        if (!g || g.id!==e.pointerId) return;
        cancel();
        const dx=e.clientX-g.x, dy=Math.abs(e.clientY-g.y);
        if (g.held || dx<54 || dy>=dx/2 || !g.msg.isConnected) return;
        const id=g.msg.dataset.mid || g.msg.dataset.cloudMid;
        const row=visibleMessages().find(m=>m.id===id);
        if (!row?.text.trim() || row.grounding) return;
        ignoreClickUntil=Date.now()+650;
        quote=Array.from(row.text.trim()).slice(0,600).join("");
        if (quote.length<row.text.trim().length) quote+="…";
        drawQuote(); hidePicker();
        $("k-chat-text").focus({preventScroll:true});
      });
      log.addEventListener("pointercancel", cancel);
      log.addEventListener("scroll", () => { cancel(); hidePicker(); }, { passive: true });
      log.addEventListener("contextmenu", e => { if (e.target.closest(msgSelector) && !e.target.closest("a,button,audio,video")) e.preventDefault(); });
      $("k-quote-clear").addEventListener("click", () => { quote=""; drawQuote(); $("k-chat-text").focus({preventScroll:true}); });
      $("k-react-pick").addEventListener("click", e => {
        const p=$("k-react-pick"), b=e.target.closest("[data-react]");
        if (!b || p.hidden) return;
        const emoji=b.classList.contains("is-on") ? "" : b.dataset.react;
        if (p.dataset.cloud==="yes") reactCloud(p.dataset.mid,emoji);
        else react(p.dataset.mid,emoji);
      });
      log.addEventListener("click", e => {
        if (e.target.closest(".k-retry-draft")) {
          const turn = outgoingHere();
          if (!turn?.failed) return;
          const box = $("k-chat-text");
          if (box.value || files.length || quote) {
            $("k-chat-sub").textContent = "入力欄の書きかけを片づけてから戻してね。"; return;
          }
          outgoing.delete(draftKey(view));
          box.value = turn.text; files = turn.files; quote = turn.quote;
          drawQuote(); drawPicked(); draw(false);
          box.focus({preventScroll:true}); box.dispatchEvent(new Event("input"));
          return;
        }
        const cloudOff=e.target.closest("[data-cloud-react-off]");
        if (cloudOff) { reactCloud(cloudOff.dataset.cloudReactOff,""); return; }
        const off = e.target.closest("[data-react-off]");
        if (off) { react(off.dataset.reactOff, ""); return; }
        if (Date.now() < ignoreClickUntil) return;
        if (!e.target.closest("#k-react-pick")) hidePicker();
      });
      const form = $("k-chat-form"), box = $("k-chat-text"), chip = $("k-route-chip");
      const copy = $("k-copy-cloud-notes");
      copy.hidden = !routesOn;
      copy.addEventListener("click", async () => {
        const turns = quickTurns(isSub(view) ? view : null);
        if (!turns.length) { alert("この端末に☁️のやりとりはまだありません。"); return; }
        const today = new Date().toLocaleDateString("sv-SE", {timeZone:"Asia/Tokyo"});
        const recent = turns.filter(t => t.at && new Date(t.at).toLocaleDateString("sv-SE",{timeZone:"Asia/Tokyo"}) === today);
        const rows = recent.length ? recent : turns;
        const note = rows.map(m => (m.from === "ohagi" ? "おはぎ: " : "わたし: ") + m.text).join("\n\n");
        try { await navigator.clipboard.writeText(note); copy.textContent = "☁️ コピーしたよ"; }
        catch { alert("コピーできなかったよ。送りたい部分だけチャットから選んでね。"); }
      });
      if (routesOn) {
        const show = () => { editing = true; drawRoute(); };
        box.addEventListener("focus", show);
        box.addEventListener("input", show);
        form.addEventListener("focusout", e => { if (e.relatedTarget && !form.contains(e.relatedTarget)) { editing = false; drawRoute(); } });
        document.addEventListener("pointerdown", e => { if (editing && !form.contains(e.target)) { editing = false; drawRoute(); } });
        box.addEventListener("keydown", e => { if (e.key === "Escape") { editing = false; drawRoute(); box.blur(); } });
        chip.addEventListener("pointerdown", e => { if (document.activeElement === box) e.preventDefault(); });
        chip.addEventListener("click", () => {
          if (isPrivate) { $("k-chat-sub").textContent = "内緒の話おしまい、と入力すると解除できるよ。"; return; }
          if (isSub(view)) { $("k-chat-sub").textContent = "このサブチャットは☁️ Gemini。🏠はメインチャットで選べるよ。"; return; }
          mode = mode === "gemini" ? "mac" : "gemini"; drawRoute(); box.focus({ preventScroll: true });
        });
      }
      form.addEventListener("submit", e => { e.preventDefault(); send(); });
      $("k-chat-text").addEventListener("input", e => { const t = e.currentTarget; t.style.height = ""; t.style.height = `${Math.min(t.scrollHeight, 140)}px`; });
      $("k-chat-text").addEventListener("keydown", e => { if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) { e.preventDefault(); send(); } });
      $("k-chat-file").addEventListener("change", e => {
        for (const f of [...e.currentTarget.files].slice(0, 6 - files.length)) {
          const type = f.type || guessType(f.name);
          if (!/^(image|video|audio)\//.test(type)) { $("k-chat-sub").textContent = "送れるのは画像・動画・音楽です"; continue; }
          if (!type.startsWith("image") && f.size > 20 * 1024 * 1024) { $("k-chat-sub").textContent = `「${f.name}」は${Math.round(f.size / 1048576)}MBあって大きすぎます。動画・音楽は20MBまでにしてね`; continue; }
          files.push({ file: f, url: URL.createObjectURL(f), type, name: f.name });
          if(routesOn && isCloudView(view)) { editing=true; drawRoute(); }
        }
        e.currentTarget.value = ""; drawPicked();
      });
      $("k-chat-picked").addEventListener("click", e => { const b = e.target.closest("[data-unpick]"); if (b) { files.splice(Number(b.dataset.unpick), 1); drawPicked(); drawRoute(); } });
      $("k-chat-back").addEventListener("click", () => open(null));
      $("k-chat-close").addEventListener("click", close);
      document.addEventListener("click", e => {
        const o = e.target.closest("[data-open]");
        if (o) {
          if (o.closest("#k-drawer")) setDrawer(false);
          open(o.dataset.open || null);
          if (o.dataset.jump) {
            const msg = [...$("k-chat-log").querySelectorAll("[data-mid],[data-cloud-mid]")].find(m => (m.dataset.mid || m.dataset.cloudMid) === o.dataset.jump);
            if (msg) { msg.scrollIntoView({block:"center"}); msg.classList.add("k-match"); setTimeout(()=>msg.classList.remove("k-match"),2000); }
          }
          return; }
        const ok = e.target.closest("#k-chat .k-ok");
        if (ok) sendOk(ok.dataset.ok, ok.dataset.act, ok);
      });
    }
    let pendingWatch = null;
    async function receiveNearby(secret, owner) {
      if (!live || !owner || owner !== ohagiSignedInUID || !isOpen || view || document.hidden) {
        secret.fill(0);
        return;
      }
      const controller = new AbortController();
      pendingWatch = controller;
      const active = () => pendingWatch === controller && live && owner === ohagiSignedInUID && isOpen && !view && !document.hidden;
      const panel = $("k-watch-progress"), note = $("k-watch-help"), button = $("k-watch-fetch");
      const show = (message, label = "") => {
        note.textContent = message;
        button.hidden = !label; button.textContent = label;
        panel.hidden = false;
      };
      const blocked = "Chromeで接続がブロックされています。アドレス左の設定 → 権限で、このサイトの端末内接続を許可し、時計アプリから開き直してね。未送信です。";
      const timer = setTimeout(() => {
        if (active()) show("受け取り時間が過ぎました。未送信です。時計アプリの「おはぎのお部屋で開く」をもう一度押してね。");
        controller.abort();
      }, 55000);
      controller.signal.addEventListener("abort", () => {
        clearTimeout(timer); secret.fill(0); button.onclick = null;
        if (pendingWatch === controller) pendingWatch = null;
      }, {once:true});
      let busy = false;
      const receive = async () => {
        if (!active() || busy) return;
        busy = true;
        show("時計の下書きを受け取っています…");
        try {
          const text = await readNearbyWatch(secret.slice(), controller.signal);
          if (!active()) return;
          panel.hidden = true;
          controller.abort();
          showWatchDraft(text, owner);
        } catch (error) {
          const permission = await watchPermission();
          if (!active()) return;
          if (permission === "denied") {
            show(blocked); controller.abort();
          } else if (error instanceof TypeError) {
            show(permission === "granted"
              ? "接続は許可済みですが、時計アプリに届きませんでした。未送信です。"
              : "未送信です。接続の確認が出たら「許可」を選んでね。", "もう一度受け取る");
          } else {
            show("下書きを確認できませんでした。未送信です。時計アプリから開き直してね。");
            controller.abort();
          }
        } finally { busy = false; }
      };
      const permission = await watchPermission();
      if (!active()) return;
      if (permission === "denied") { show(blocked); controller.abort(); return; }
      button.onclick = receive;
      if (permission === "granted") return receive();
      show("このスマホの音声アプリと接続します。Chromeの確認が出たら「許可」を選んでね。", "時計の下書きを受け取る");
    }
    function clearWatchDraft() {
      pendingWatch?.abort(); pendingWatch = null;
      $("k-watch-progress").hidden = true;
      $("k-watch-draft").hidden = true; $("k-watch-text").textContent = "";
      $("k-watch-use").onclick = null; $("k-watch-discard").onclick = null;
    }
    function showWatchDraft(text, owner) {
      if (!live || !owner || owner !== ohagiSignedInUID || !isOpen || view || typeof text !== "string" || !text.trim() || text.length > 4000) return;
      const panel = $("k-watch-draft"), label = $("k-watch-text");
      label.textContent = text;
      panel.hidden = false;
      const clear = clearWatchDraft;
      $("k-watch-discard").onclick = clear;
      $("k-watch-use").onpointerdown = event => { if (document.activeElement === $("k-chat-text")) event.preventDefault(); };
      $("k-watch-use").onclick = () => {
        syncComposer();
        if (!live || ohagiSignedInUID !== owner || !isOpen || view || document.hidden) { clear(); return; }
        const box = $("k-chat-text");
        if (box.value || files.length || quote || outgoingHere()) {
          $("k-chat-sub").textContent = "書きかけを残してあるよ。入力欄を空けてから時計の文を使ってね。"; return;
        }
        box.value = text; clear(); box.dispatchEvent(new Event("input")); box.focus({preventScroll:true});
      };
    }
    return { open, close, refresh, drawDrawer, bind, receiveNearby, clearWatchDraft, showWatchDraft, get isOpen() { return isOpen; } };
  })();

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
    // ログイン中は何も出さない（ログアウトはリボンの設定から）
    box.innerHTML = user ? (note ? `<span class="k-source">${esc(note)}</span>` : "")
      : `<button type="button" data-k="login" class="k-login">Googleでログインして本物を見る</button>`;
  }
  // Keep private reads scoped to the existing RPC; never add a public stream.
  const roomTiming = {start:0,fetched:0,rendered:0,notices:0};
  let boardEpoch=0, loading=null, again=false, failures=0, timer, boardModeWasOn=false;
  function planBoard() {
    clearTimeout(timer);
    if (!isOn()) return;
    const fast=chat.isOpen && !document.hidden;
    timer=setTimeout(()=>{if(isOn()) load();},Math.min(60000,(fast ? 1800 : 30000)*2**Math.min(5,failures)));
  }
  function load(){
    roomTiming.notices++;
    if (loading) { again=true; return loading; }
    const epoch=boardEpoch;
    loading=fetchBoard(epoch).catch(()=>{failures++;}).finally(()=>{
      loading=null;
      if (again) { again=false; return load(); }
      planBoard();
    });
    return loading;
  }
  async function fetchBoard(epoch) {
    await loadSupabase();
    if (!supa && globalThis.supabase?.createClient) {
      supa = globalThis.supabase.createClient(SUPA_URL, SUPA_KEY);
      supa.auth.onAuthStateChange(ev => { if (ev === "SIGNED_IN" || ev === "SIGNED_OUT") {
        ++boardEpoch; live=false; board={tasks:[]}; ohagiSignedInUID="";
        chat.clearWatchDraft(); chat.refresh(); if(isOn())drawRoom();
        setTimeout(load,0);
      } });
    }
    if (supa) {
      const { data: { session } } = await supa.auth.getSession();
      if(epoch!==boardEpoch)return;
      if (session?.user?.id) {
        roomTiming.start=performance.now();
        const { data, error } = await supa.rpc("kinako_board");
        roomTiming.fetched=performance.now();
        if(epoch!==boardEpoch || (await supa.auth.getSession()).data?.session?.user?.id!==session.user.id || epoch!==boardEpoch)return;
        if(error) failures++;
        else failures=0;
        if (!error) {
          board = data || { tasks: [] };
          live = true;
          if (ohagiSignedInUID !== String(session.user?.id || "")) chat.clearWatchDraft();
          ohagiSignedInUID = String(session.user?.id || "");
          const late = board.synced_at && Date.now() - new Date(board.synced_at) > 10 * 60000;
          setSource(late ? "Macがお休み中かも（しばらく同期がありません）" : "");
          drawAuth(session.user);
          chat.refresh();
          const latest=(board.chat||[]).filter(row=>row.from!=="ohagi"&&!row.task_id&&String(row.id).startsWith("watch-")).at(-1);
          if(latest&&chat.isOpen&&!document.hidden){
            requestAnimationFrame(()=>{
              if(epoch===boardEpoch&&chat.isOpen&&!document.hidden&&
                [...($("k-chat-log")?.querySelectorAll("[data-mid]")||[])].some(el=>el.dataset.mid===latest.id))
                roomTiming.rendered=performance.now();
            });
          }
          return isOn() && drawRoom();
        }
        drawAuth(session.user, "このアカウントでは見られません");
      } else drawAuth(null);
    } else drawAuth(null);
    live = false;
    ohagiSignedInUID = "";
    chat.clearWatchDraft();
    board = { tasks: [] };   // ログインしていない時は、何も見せない
    setSource("");
    chat.refresh();
    if (isOn()) drawRoom();
  }
  const setSource = t => { const el = $("k-source"); if (el) el.textContent = t; };

  // ---------- 部品を一度だけ作る ----------
  function build() {
    if (built) return;
    built = true;
    document.body.insertAdjacentHTML("beforeend", `
      <section id="k-sheet" class="k-sheet-panel" aria-label="動いている仕事">
        <button id="k-sheet-handle" class="k-handle" type="button" aria-expanded="false"><span class="k-grip" aria-hidden="true"></span><span id="k-sheet-title">動いている仕事</span></button>
        <div class="k-sheet-body"><div id="k-panel" class="k-panel"></div>
          <div class="k-foot"><span id="k-source" class="k-source"></span><span id="k-auth" class="k-auth"></span></div></div>
      </section>
      <div id="k-shade" class="k-shade" hidden></div>
      <aside id="k-drawer" class="k-drawer" role="dialog" aria-modal="true" aria-label="おはぎのメニュー" aria-hidden="true" inert>
        <header><h2>おはぎ</h2><button type="button" data-k="close-chats" aria-label="メニューを閉じる">×</button></header>
        <label class="k-search"><span aria-hidden="true">⌕</span><input type="search" id="k-find" placeholder="チャット履歴を検索" aria-label="チャット履歴を検索"></label>
        <div id="k-results" hidden></div>
        <div id="k-sections">
          <button class="k-place" data-open=""><span>💬</span>メインチャット</button>
          <button class="k-place" data-k="room"><span>🏠</span>おはぎのおへや</button>
          <h2 class="k-sub">スペース</h2>
          <details><summary class="k-place"><span>🖼️</span>ライブラリ</summary><div id="k-library" class="k-library"></div></details>
          <details><summary class="k-place"><span>📒</span>メモ帳</summary>
            <div class="k-asks"><button data-question="買い物メモを見せて">買い物</button><button data-question="後でやることを見せて">後でやる</button><button data-question="アイデアを見せて">アイデア</button></div>
          </details>
          <details><summary class="k-place"><span>🗓️</span>予定</summary>
            <div class="k-asks"><button data-question="今日の予定は？">今日</button><button data-question="明日の予定は？">明日</button><button data-question="今月の予定は？">今月</button></div>
          </details>
          <button class="k-place" data-question="今日の仕事"><span>📝</span>今日の仕事<small>聞く</small></button>
          <button class="k-place" data-k="work"><span>📨</span>動いている仕事</button>
          <div id="k-subchats" hidden>
            <h2 class="k-sub">サブチャット</h2>
            <button class="k-place" id="k-new-subchat" type="button"><span>＋</span>新しいサブチャット</button>
            <form id="k-subchat-form" hidden>
              <input id="k-subchat-title" placeholder="話題の名前（任意）" aria-label="サブチャットの名前" maxlength="48">
              <button type="submit">作る</button><small id="k-subchat-error" role="status"></small>
            </form>
            <div id="k-subchat-list"></div>
          </div>
          <h2 class="k-sub">チャット履歴</h2><div id="k-threads"></div>
          <button class="k-place" type="button" id="k-copy-cloud-notes" hidden>☁️ 試した会話をコピー</button>
          <details><summary class="k-place"><span>🔗</span>作業中のチャット</summary><div id="k-chats"></div></details>
          <h2 class="k-sub">おへやの設定</h2>
          <button class="k-place" data-k="members"><span>👥</span>おへやに出す子</button>
          <button class="k-place" data-k="battery"><span>🔋</span>みんなの残りレート</button>
        </div>
      </aside>
      <section id="k-chat" class="k-chat-sheet" aria-hidden="true" aria-labelledby="k-chat-title">
        <header><button type="button" class="k-icon k-menu" data-k="chats" aria-controls="k-drawer" aria-expanded="false" aria-label="チャット履歴とスペース">☰</button><button id="k-chat-back" type="button" class="k-icon" aria-label="おはぎのメインチャットへ" hidden>‹</button>
          <span class="k-chat-head"><strong id="k-chat-title">おはぎ</strong><small id="k-chat-sub"></small></span>
          <button id="k-chat-close" type="button" class="k-icon" aria-label="閉じる">×</button></header>
        <div id="k-chat-log" class="k-chat-log" aria-live="polite"></div>
        <div id="k-react-pick" class="k-react-pick" role="menu" aria-label="リアクション" hidden></div>
        <form id="k-chat-form" class="k-chat-form">
        <section id="k-watch-progress" class="k-watch-draft" hidden>
          <p id="k-watch-help" role="status"></p>
          <button type="button" id="k-watch-fetch" class="k-login" hidden></button>
        </section>
        <section id="k-watch-draft" class="k-watch-draft" hidden aria-label="時計からの下書き">
          <strong>時計からの下書き</strong><p id="k-watch-text"></p>
          <button type="button" id="k-watch-use">入力欄に入れる</button>
          <button type="button" id="k-watch-discard">消す</button>
        </section>
          <div id="k-chat-quote" class="k-chat-quote" hidden><div><small>引用</small><span id="k-quote-text"></span></div><button type="button" id="k-quote-clear" aria-label="引用を外す">×</button></div>
          <div id="k-chat-picked" class="k-chat-picked" hidden></div>
          <small id="k-cloud-hint" class="k-cloud-hint" hidden></small>
          <div class="k-chat-row"><label class="k-icon k-attach" aria-label="画像・動画・音楽をつける">＋<input id="k-chat-file" type="file" accept="image/*,video/*,audio/*,.mp3,.m4a,.wav,.aac" multiple hidden></label>
            <button type="button" id="k-route-chip" class="k-route-chip" hidden aria-label="返事をする場所を切り替え"></button>
            <textarea id="k-chat-text" rows="1" maxlength="4000" placeholder="おはぎに話しかける"></textarea>
            <button type="submit" class="k-send-btn" aria-label="送る" title="送る">
              <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" focusable="false">
                <path d="M5 9l5-5 5 5M10 4v12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button></div>
        </form>
      </section>
      <dialog id="k-members-sheet" class="k-dialog" aria-labelledby="k-members-title"><h2 id="k-members-title">おへやに出す子</h2><div id="k-members-list" class="k-list"></div>
        <div class="k-dialog-actions"><button type="button" data-k="close-dialog">とじる</button></div></dialog>
      <dialog id="k-battery-sheet" class="k-dialog" aria-labelledby="k-battery-title"><h2 id="k-battery-title">みんなの残りレート</h2><div id="k-battery-list" class="k-list"></div>
        <p class="k-hint">Macの見回りが測った値です。測れない子は「？」になり、力尽きた時刻と回復予定を台帳から出します。</p>
        <div class="k-dialog-actions"><button type="button" data-k="close-dialog">とじる</button></div></dialog>`);

    document.addEventListener("click", async e => {
      const b = e.target.closest("[data-k]");
      if (!b) return;
      const k = b.dataset.k;
      if (b.closest("#k-drawer") && k !== "close-chats") setDrawer(false);
      if (k === "room" || k === "work") {
        if (chat.isOpen) chat.close();
        setSheet(k === "work");
      }
      else if (k === "talk") chat.open(null);
      else if (k === "chats") setDrawer(true);
      else if (k === "close-chats") setDrawer(false);
      else if (k === "close-dialog") b.closest("dialog").close();
      else if (k === "battery") { $("k-battery-list").innerHTML = MEMBERS.map(batteryRow).join(""); $("k-battery-sheet").showModal(); }
      else if (k === "members") {
        const s = shown();
        $("k-members-list").innerHTML = MEMBERS.map(m => `<div class="k-row"><label class="k-check"><input type="checkbox" value="${m.id}" ${s.has(m.id) ? "checked" : ""} ${m.id === "banto" ? "disabled" : ""}>
          <span class="k-face k-${lookOf(m)}"><span class="k-sprite">${sprite(m, false)}</span></span><span><strong>${esc(m.name)}</strong><small>${esc(m.role)}${m.id === "banto" ? "・いつもの部屋の子がおはぎ役です" : ""}</small></span></label>` +
          `<button type="button" class="k-edit" data-id="${m.id}" aria-label="${esc(m.name)}のすがたと衣装を変える" aria-expanded="false">✏️</button></div>` + dressHtml(m)).join("");
        $("k-members-sheet").showModal();
      }
      else if (k === "login") supa?.auth.signInWithOAuth({ provider: "google", options: { redirectTo: location.origin + location.pathname } });
      else if (k === "logout") {
        // うっかり防止：1回目は「ログアウトする？」に変わり、5秒以内にもう一度押した時だけログアウト
        if (!b.dataset.sure) {
          b.dataset.sure = "1"; b.dataset.label = b.textContent;
          b.textContent = "ログアウトする？（もう一度押すとログアウト）"; b.classList.add("k-sure");
          clearTimeout(b._sureTimer);
          b._sureTimer = setTimeout(() => { delete b.dataset.sure; b.textContent = b.dataset.label; b.classList.remove("k-sure"); }, 5000);
          return;
        }
        clearTimeout(b._sureTimer);
        b.closest("dialog")?.close();
        await supa?.auth.signOut({ scope: "local" });   // この端末のミッケのおへやだけログアウト（ほかのアプリは巻き込まない）
        live = false; load();
      }
    });
    $("k-shade").addEventListener("click", () => setDrawer(false));
    bindPlaceGestures();
    chat.bind();
    // 仕事を押すと、その仕事のつづきのチャット
    document.addEventListener("click", e => {
      if (!isOn() || e.target.closest(".k-ok, a")) return;
      const t = e.target.closest("#k-panel .k-task");
      if (t) chat.open(t.dataset.task);
    });
    // おはぎ（いつもの部屋の子）をダブルタップ → チャット
    let lastTap = 0;
    document.addEventListener("pointerup", e => {
      if (!isOn() || e.target.closest(".k-reply-dot") || !e.target.closest("#room .mascot")) return;
      const now = Date.now();
      if (now - lastTap < 380) { lastTap = 0; chat.open(null); } else lastTap = now;
    });
    $("k-sheet-handle").addEventListener("click", () => setSheet(!$("k-sheet").classList.contains("is-open")));
    $("k-members-list").addEventListener("click", e => {
      const r = e.target.closest(".k-reset");
      if (r) { savePlace(r.dataset.reset, null); drawRoom(); r.textContent = "📍 もとに戻しました"; return; }
      const b = e.target.closest(".k-edit");
      if (!b) return;
      const panel = $("k-members-list").querySelector(`.k-dress[data-id="${b.dataset.id}"]`);
      panel.hidden = !panel.hidden;
      b.setAttribute("aria-expanded", String(!panel.hidden));
    });
    $("k-members-list").addEventListener("change", e => {
      const sel = e.target.closest("select[data-look]");
      if (sel) {
        const dress = sel.closest(".k-dress"), id = dress.dataset.id, looks = savedLooks();
        looks[id] = { ...(looks[id] || {}), [sel.dataset.look]: sel.value };
        localStorage.setItem(LOOKS_KEY, JSON.stringify(looks));
        const m = MEMBERS.find(x => x.id === id), face = dress.previousElementSibling.querySelector(".k-face");
        face.className = `k-face k-${lookOf(m)}`; face.querySelector(".k-sprite").innerHTML = sprite(m, false);
        dress.querySelectorAll('select:not([data-look="look"])').forEach(x => { x.disabled = lookOf(m) !== "mochi"; });
        drawRoom();
        return;
      }
      localStorage.setItem(SHOWN_KEY, JSON.stringify([...$("k-members-list").querySelectorAll("input:checked")].map(i => i.value).filter(id => id !== "banto")));
      drawRoom();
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
    // 通知から開いた時：?ohagi=1（&task=仕事ID）ならおはぎのチャットを開く
    const q = new URLSearchParams(location.search);
    const nonce = q.get("m5draft");
    const localSecret = watchSecret;
    watchSecret = null;
    if (nonce) {
      q.delete("m5draft");
      history.replaceState(null, "", location.pathname + (q.size ? `?${q}` : "") + location.hash);
    }
    if (/Android/i.test(navigator.userAgent)) navigator.serviceWorker?.register("./routine-notifications.js").catch(() => {});
    load().then(() => {
      if (!q.get("ohagi")) return;
      chat.open(nonce ? null : q.get("task") || null);
      q.delete("ohagi"); q.delete("task");
      history.replaceState(null, "", location.pathname + (q.size ? `?${q}` : "") + location.hash);
      const owner = ohagiSignedInUID;
      if (localSecret) {
        return chat.receiveNearby(localSecret, owner);
      }
      const sw = navigator.serviceWorker?.controller;
      if (!live || !owner || !sw || !/^[0-9a-f-]{36}$/.test(nonce || "")) return;
      const channel = new MessageChannel();
      const timer = setTimeout(() => channel.port1.close(), 2000);
      channel.port1.onmessage = ({data}) => {
        clearTimeout(timer); channel.port1.close();
        if (!document.hidden && data?.text) chat.showWatchDraft(data.text, owner);
        else if ($("k-chat-sub")) $("k-chat-sub").textContent = "時計の下書きは受け取れなかったよ。もう一度試してね。";
      };
      sw.postMessage({type:"consume-watch-draft", nonce}, [channel.port2]);
    });
    document.addEventListener("visibilitychange", () => { if (document.hidden) chat.clearWatchDraft(); });
    planBoard();
    document.addEventListener("visibilitychange", () => { if (!document.hidden && isOn()) load(); });   // アプリに戻った時に、すぐ読み直す（ログインも更新される）
    document.addEventListener("visibilitychange", planBoard);
    window.addEventListener("online", () => { if (isOn() && !document.hidden) load(); });
  }

  // ---------- 本体の描画のあとに呼ばれる ----------
  function afterRender(page) {
    const on = isOn();
    document.querySelector(".app")?.classList.toggle("kinako-on", on);
    document.body.classList.toggle("kinako-home", on && page === "home");
    const wasOn=boardModeWasOn;
    boardModeWasOn=on;
    if (!on) {
      if(wasOn) clearTimeout(timer);
      return;
    }
    const wasBuilt=built;
    build();
    if (!wasOn && wasBuilt) load();
    // 下のチャットタブは本体から既存 data-k="talk" の操作につながる。
    // おへや上部にはチャット履歴とスペースの入口を残す。
    const head = $("header");
    if (page === "home" && head && !head.querySelector(".k-menu")) {
      head.insertAdjacentHTML("afterbegin", '<button class="k-icon k-menu" type="button" data-k="chats" aria-expanded="false" aria-label="チャット履歴とスペース" aria-controls="k-drawer">☰</button>');
    }
    if (page === "home") drawRoom();
  }

  globalThis.kinakoMode = { afterRender, isOn };
  if (watchSecret && !isOn()) {
    watchSecret.fill(0); watchSecret = null;
    const notice = document.createElement("p");
    notice.setAttribute("role","status");
    notice.style.cssText = "position:fixed;z-index:1000;top:8vh;left:5%;width:90%;padding:14px;background:#fff7ed;color:#563b2d;border-radius:16px";
    notice.textContent = "このブラウザでおはぎのお部屋を有効にしてから、もう一度開いてね。下書きは未送信です。";
    document.body.appendChild(notice);
    setTimeout(() => notice.remove(), 9000);
  }
})();
// 本体の最初の描画は、このファイルより先に終わっているので、ここで一度重ねる
if (typeof page !== "undefined") globalThis.kinakoMode.afterRender(page);
