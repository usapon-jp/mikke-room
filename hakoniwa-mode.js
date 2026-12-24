"use strict";
// 「今のお部屋／箱庭」の切り替え。ここは軽いつなぎ役だけで、3D（hakoniwa.mjs と素材）は初めて切り替えたときに読み込む。
// 覚えることは専用の項目 usapon-hakoniwa-v1 だけに書き、おへやの保存データ（mikke.prototype.v1）には触らない。
window.hakoniwaMode = (() => {
  const KEY = "usapon-hakoniwa-v1";
  const TIMES = { auto: "自動", morning: "朝", day: "昼", evening: "夕", night: "夜" };
  const COLORS = { white: ["しろ", "#fbf7f8"], sakura: ["さくら", "#ffd3d9"], sora: ["そら", "#cfe2f6"], yomogi: ["よもぎ", "#cfe3b8"], kiiro: ["きいろ", "#ffe6ab"], fuji: ["ふじ", "#dccdf0"] };
  // 壁紙・色・床。並び順は thumbs.webp の升目と同じ（src/patterns.py と wallcolors.json）
  const PAPERS = { plain: "むじ", nuri: "ぬりかべ", suna: "すなかべ", stripe: "ストライプ", flower: "こばな", dot: "みずたま", check: "チェック", star: "ほし" };
  const WALL_COLORS = {"white": "しろ", "cream": "クリーム", "pink": "ピンク", "blue": "みずいろ", "green": "みどり", "lavender": "ふじ", "sand": "すな", "brown": "ちゃ", "navy": "よぞら"};
  const FLOORS = { oak: "木", walnut: "こげ茶", white: "白い木", herring: "ヘリンボーン", tatami: "たたみ", tile: "タイル" };
  // 箱庭だけの小物。はじめはしまってあり、「こもの」から出す
  const EXTRAS = { zabuton: "ざぶとん", andon: "あんどん", kakejiku: "かけじく", wagashi: "お茶と和菓子", kagami: "かがみもち", kadomatsu: "かどまつ", shimenawa: "しめかざり" };
  // 釣ったぬいぐるみ（名前と、pond/plush.webp の中の場所）
  const PLUSH = [["ちびざかな",32,86,306,295],["ぴかぴかコイ",319,56,604,303],["ぷかぷかクラゲ",643,54,901,317],["ふるいながぐつ",947,54,1196,309],["きいろいヒトデ",21,342,285,602],["あかいカニさん",315,363,599,597],["にじいろフィッシュ",619,343,916,602],["ももいろパール",941,344,1231,611],["まんまるフグ",16,635,297,887],["ウインクたこ",321,638,597,891],["みどりのこがめ",620,660,913,882],["おひるねラッコ",938,635,1237,891],["おうさまタツノコ",43,907,265,1224],["ほしぞらくじら",290,922,594,1203],["さくらウーパー",604,949,903,1210],["つきあかりベタ",924,918,1236,1217]], POND_KEY = "usapon-pond-v1";
  // 16〜31 は「ビッグ」、32〜47 は「色ちがい」、48〜63 は「ビッグで色ちがい」（番号 = もとの子 + 16×種類）。釣った記録は POND_KEY + "-more"
  for (let n = 16; n < 64; n++) { const [name, ...at] = PLUSH[n & 15]; PLUSH.push([["", "ビッグ", "色ちがい", "ビッグ色ちがい"][n >> 4] + "・" + name, ...at]); }
  const THEME_COLOR = { green: "green", beige: "cream", blue: "blue", lavender: "lavender" };
  // mikke-body.png（500×418）の中で、輪郭が占める範囲
  const BODY = { bottom: .9904, w: .98 };
  const KEEP_MS = 20000, LOAD_MS = 20000;
  const icons = {
    auto: '<circle cx="12" cy="12" r="8"/><path d="M12 7.5V12l3 2"/>',
    morning: '<path d="M4 17h16M7 17a5 5 0 0 1 10 0M12 5v3M5.5 9l1.6 1.6M18.5 9l-1.6 1.6"/>',
    day: '<circle cx="12" cy="12" r="4"/><path d="M12 3.5v2M12 18.5v2M3.5 12h2M18.5 12h2M6 6l1.4 1.4M16.6 16.6 18 18M18 6l-1.4 1.4M7.4 16.6 6 18"/>',
    evening: '<path d="M4 16h16M8 16a4 4 0 0 1 8 0M7 19.5h10M12 8V5m0 3-1.6-1.5M12 8l1.6-1.5"/>',
    night: '<path d="M19 14.5A7.5 7.5 0 1 1 10 5a6 6 0 0 0 9 9.5Z"/>',
  };
  const svg = id => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[id]}</svg>`;
  const el = (tag, cls, html = "") => { const n = document.createElement(tag); n.className = cls; n.innerHTML = html; return n; };

  let host = null, prefs = read(), phase = "flat", engine = null, making = null, ticket = 0, room = null, last = null, keepTimer = 0, toastTimer = 0, panel = "", tab = "goods", ask = "", side = "both", inks = false, picked = "", folded = false, wasDecor = false, ro = null, crashed = false, lostWhileHidden = false;
  const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

  function read() {
    let raw = null; try { raw = JSON.parse(localStorage.getItem(KEY)); } catch {}
    const o = raw && typeof raw === "object" ? raw : {};
    return { mode: o.mode === "hako" ? "hako" : "flat", seen: o.seen === true, time: Object.hasOwn(TIMES, o.time) ? o.time : "auto", color: Object.hasOwn(COLORS, o.color) ? o.color : "", decor: Object.fromEntries(["koron", "deer"].map(k => [k, cleanDecor(o.decor?.[k])])), place: pair(k => { const v = o.place?.[k]; return v && typeof v === "object" && !Array.isArray(v) ? v : {}; }), hide: pair(k => Array.isArray(o.hide?.[k]) ? o.hide[k].filter(x => typeof x === "string").slice(0, 60) : []), extra: pair(k => Array.isArray(o.extra?.[k]) ? o.extra[k].filter(x => Object.hasOwn(EXTRAS, x)) : []), gift: (Array.isArray(o.gift) ? o.gift : ["koron", "deer"].flatMap(k => Array.isArray(o.extra?.[k]) ? o.extra[k] : [])).filter((x, i, a) => Object.hasOwn(EXTRAS, x) && a.indexOf(x) === i), plush: pair(k => Array.isArray(o.plush?.[k]) ? [...new Set(o.plush[k].filter(i => Number.isInteger(i) && PLUSH[i]))] : []), door: ["wa", "yo", "none"].includes(o.door) ? o.door : "auto", grid: o.grid && typeof o.grid === "object" ? o.grid : null, puzzled: o.puzzled === true, at: ["kitchen", "genkan", "soto"].includes(o.at) ? o.at : o.out === true && o.at === undefined ? "soto" : "room", went: o.went === true, moved: o.moved === true, trying: o.trying === true };
  }
  function pair(f) { return { koron: f("koron"), deer: f("deer") }; }
  function cleanDecor(d) {                                                       // 知らない柄や色は、はじめの部屋に戻す
    const w = v => [Object.hasOwn(PAPERS, v?.[0]) ? v[0] : "plain", v?.[1] === "auto" || Object.hasOwn(WALL_COLORS, v?.[1]) ? v[1] : "auto"];
    return { floor: Object.hasOwn(FLOORS, d?.floor) ? d.floor : "oak", left: w(d?.left), right: w(d?.right) };
  }
  function write(change) { Object.assign(prefs, change); try { localStorage.setItem(KEY, JSON.stringify(prefs)); } catch {} }
  // 前回、箱庭を開く途中でアプリごと落ちていたら、今のお部屋から始める
  if (prefs.trying) { crashed = true; write({ trying: false, mode: "flat" }); }

  const bg = el("div", "hk-bg"), canvasBox = el("div", "hk-view"), ui = el("div", "hk-ui"), toast = el("div", "hk-toast"); toast.setAttribute("role", "status");
  let canvas = null, front = null;                                                // front: 絵の子より手前の物を写す1枚
  const active = () => phase !== "flat" && phase !== "loading";
  const config = () => { const c = host?.config() ?? { home: false }; if (!c.koron && engine?.guest && window.hakoniwaGuest?.is(c.who)) c.guest = true; c.solid = c.koron || c.guest; return c; };      // guest: このアプリだけに足した、ころん以外の3Dの子
  const actorOf = c => c.koron ? "koron" : c.guest ? "guest" : "picture";
  const color = () => prefs.color || config().color || "white";

  const slot = () => config().slot === "deer" ? "deer" : "koron", decor = () => prefs.decor[slot()], place = () => prefs.place[slot()], hidden = () => prefs.hide[slot()], extra = () => prefs.extra[slot()].filter(has), toys = () => prefs.plush[slot()];
  // 小物はポイントで交換する。交換が始まる前から飾っていた物（gift）は、そのまま使える
  const has = id => !host?.shop || prefs.gift.includes(id) || host.shop.owned(id);
  const owned = () => { const get = k => { try { return JSON.parse(localStorage.getItem(k)) ?? {}; } catch { return {}; } }, e = { ...get(POND_KEY).entries, ...Object.fromEntries(Object.entries(get(POND_KEY + "-more").got ?? {}).filter(([n]) => n > 15)) }; return PLUSH.map((_, n) => (n >> 2) + (n & 3) * 16).filter(i => e[i]?.doll === true && e[i].count > 0); };
  const wallColor = id => id === "auto" ? THEME_COLOR[config().wall] ?? "cream" : id;
  const decorNow = () => { const d = decor(); return { floor: d.floor, left: [d.left[0], wallColor(d.left[1])], right: [d.right[0], wallColor(d.right[1])] }; };
  // 玄関：おまかせなら、たたみか砂壁の部屋は引き戸にする
  const ARROW = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
  const ROW = ["kitchen", "room", "genkan", "soto"], beside = d => ROW[ROW.indexOf(prefs.at) + d];
  const doorNow = () => { const d = decor(); return prefs.door !== "auto" ? prefs.door : d.floor === "tatami" || d.left[0] === "suna" || d.right[0] === "suna" ? "wa" : "yo"; };
  let decorSent = "";
  function sendDecor() {
    if (!engine) return; engine.setDoor(doorNow()); const d = decorNow(), key = JSON.stringify(d); if (key === decorSent) return; decorSent = key;
    engine.setDecor(d).catch(err => { decorSent = ""; if (engine) { console.warn("箱庭:", err?.message || err); say("柄を読み込めなかったよ。もう一度えらんでみてね。"); } });
  }
  const sendItems = () => engine?.setItems([...(config().items ?? []).filter(id => !hidden().includes(id)), ...extra(), "door", ...toys().filter(i => owned().includes(i)).map(i => "p" + i)], place());
  function redecorate(change) { const all = { ...prefs.decor, [slot()]: { ...decor(), ...change } }; write({ decor: all }); sendDecor(); }
  function say(text, ms = 4200) { clearTimeout(toastTimer); toast.style.bottom = panel === "decor" ? `${ui.offsetHeight + 22}px` : ""; toast.textContent = text; toast.classList.remove("is-top"); toast.classList.toggle("is-high", Boolean(room?.querySelector(".hk-ways"))); toast.classList.add("is-on"); toastTimer = setTimeout(() => toast.classList.remove("is-on"), ms); }
  /** 「もようがえ」のスイッチ。今のお部屋の模様替え（play-mode.js）も、同じ物を使う */
  const decorSwitch = (on, attr = 'data-hk="decor"') => `<button type="button" class="hk-round hk-decor" role="switch" aria-checked="${on}" ${attr}>もようがえ<i class="hk-knob" aria-hidden="true"></i></button>`;
  const foldButton = (shut, attr) => `<button type="button" class="hk-round hk-fold" ${attr} aria-expanded="${!shut}">${shut ? "ひらく ▲" : "たたむ ▼"}</button>`;
  const decorating = () => panel === "decor", arranging = () => decorating() && phase === "in" && prefs.at === "room" && !house && tab !== "koron";
  const nameOf = id => id === "door" ? "お部屋の戸" : EXTRAS[id] ?? (/^p\d+$/.test(id) ? PLUSH[+id.slice(1)]?.[0] : config().goods?.find(g => g.key === id)?.title) ?? "";
  function putAway(id) {
    if (id === "door") { write({ door: "none" }); sendDecor(); } else if (Object.hasOwn(EXTRAS, id)) toggleExtra(id, false); else if (/^p\d+$/.test(id)) { write({ plush: { ...prefs.plush, [slot()]: toys().filter(i => i !== +id.slice(1)) } }); sendItems(); } else { write({ hide: { ...prefs.hide, [slot()]: [...new Set([...hidden(), id])] } }); sendItems(); }
  }
  function redraw() { const rows = [...ui.querySelectorAll(".hk-row")].map(r => r.scrollLeft); drawUi(); ui.querySelectorAll(".hk-row").forEach((r, i) => { r.scrollLeft = rows[i] ?? 0; }); }
  function drawUi() {
    const c = config(), on = phase !== "flat", inside = active();
    if (!inside) panel = ""; if (!arranging()) picked = ""; engine?.decorate?.(arranging(), 206);
    if (decorating() !== wasDecor) { wasDecor = decorating(); queueMicrotask(() => host.rerender?.()); }      // 上の「もようがえ中・できた」も入れかえる
    const pick = panel === "decor" ? sheet(c) : panel === "time" ? Object.entries(TIMES).map(([id, label]) => `<button type="button" data-hk-time="${id}" aria-pressed="${prefs.time === id}">${svg(id)}<span>${label}</span></button>`).join("") : "";
    ui.innerHTML = `${pick ? `<div class="hk-pick${panel === "decor" ? " hk-sheet" : ""}${panel === "decor" && folded ? " is-folded" : ""}" role="group" aria-label="${panel === "time" ? "箱庭の時間" : "箱庭のもようがえ"}">${pick}</div>` : ""}
      ${inside && !pick ? `<div class="hk-ways">${house ? `<i></i><button type="button" data-hk="unhouse">もどる</button><span class="hk-end"></span>` : `${beside(-1) ? `<button type="button" data-hk-way="${beside(-1)}">${ARROW("M15 5l-7 7 7 7")}${NAMES[beside(-1)]}</button>` : "<i></i>"}<button type="button" data-hk="house">おうち</button><span class="hk-end">${beside(1) ? `<button type="button" data-hk-way="${beside(1)}">${NAMES[beside(1)]}${ARROW("M9 5l7 7-7 7")}</button>` : ""}</span>`}</div>` : ""}
      <div class="hk-bar">${!house && phase !== "loading" ? decorSwitch(decorating()) : ""}
      ${decorating() ? `${foldButton(folded, 'data-hk="fold"')}</div>` : `<div class="hk-switch" role="group" aria-label="おへやの見え方"><button type="button" data-hk="flat" aria-pressed="${!on}">今のお部屋</button><button type="button" data-hk="hako" aria-pressed="${on}"${phase === "loading" ? ' aria-busy="true"' : ""}>${phase === "loading" ? "じゅんび中" : "箱庭"}</button></div>
      ${inside ? `<button type="button" class="hk-round" data-hk="time" aria-label="箱庭の時間（いまは${TIMES[prefs.time]}）" aria-expanded="${panel === "time"}">${svg(prefs.time)}</button>` : ""}</div>`}`;
    ui.querySelector(".hk-end")?.append(helpBtn); // 「？」は、時計のボタンの真上
  }
  /** さわりかたは、スイッチを入れたときに、上のほうへ少しだけ出す（今のお部屋の模様替えと同じ言葉） */
  function tellHow() {
    toast.classList.remove("is-on"); if (!decorating() || prefs.at !== "room") return;
    say("お部屋の物は、指で動かせるよ。\n下の絵を押すと、出したり、しまったりできるよ。", 5000); toast.style.bottom = ""; toast.classList.add("is-top");
  }
  /** 小物の交換：いまのポイントと、「交換する？」 */
  function buying() {
    if (!host.shop || (!ask && Object.keys(EXTRAS).every(has))) return "";
    const n = host.shop.balance(), p = ask ? host.shop.price(ask) : 0;
    if (!ask) return `<span class="hk-hint">つかえるポイント <b>${n} pt</b></span>`;
    return `<div class="hk-buy" role="group" aria-label="交換の確認"><p>${n >= p ? `${EXTRAS[ask]}を、${p} pt で交換する？（いま ${n} pt）` : `${EXTRAS[ask]}は ${p} pt。あと ${p - n} pt だよ。`}</p><div class="hk-side">${n >= p ? '<button type="button" class="hk-yes" data-hk="buy">交換する</button>' : ""}<button type="button" data-hk="nobuy">${n >= p ? "やめる" : "とじる"}</button></div></div>`;
  }
  function toggleExtra(id, on) {
    if (!Object.hasOwn(EXTRAS, id) || !has(id)) return; const h = prefs.extra[slot()], next = on ?? !h.includes(id); write({ extra: { ...prefs.extra, [slot()]: next ? [...new Set([...h, id])] : h.filter(x => x !== id) } }); sendItems();
  }
  /** 色・壁・床をえらぶ紙 */
  function sheet(c) {
    const tabs = [["goods", "こもの"], ["toy", "ぬいぐるみ"], ["wall", "かべ"], ["floor", "ゆか"], ...(c.koron ? [["koron", "ころん"]] : [])].filter(t => prefs.at === "room" || t[0] === "koron"); tabs.push(["go", "おでかけ"]); if (!tabs.some(t => t[0] === tab)) tab = tabs[0][0];
    const P = Object.keys(PAPERS), C = Object.keys(WALL_COLORS), F = Object.keys(FLOORS), thumb = (x, y) => `<i class="hk-thumb" style="background-position:${-x * 40}px ${-y * 40}px"></i>`, d = decor(), w = side === "right" ? d.right : d.left;
    const b = (attr, id, on, pic, label) => `<button type="button" data-hk-${attr}="${id}" aria-pressed="${on}">${pic}<span>${label}</span></button>`, same = i => side !== "both" || d.left[i] === d.right[i];
    const goods = c.goods ?? [];
    const dolls = owned(), toy = i => { const [, l, t, r, bt] = PLUSH[i], n = Math.max(r - l, bt - t) + 9, k = 40 / n; return `<i class="hk-toy${i > 31 ? " is-iro" : ""}${i & 16 ? " is-big" : ""}" style="width:${(r - l + 9) * k}px;height:${(bt - t + 9) * k}px;background-size:${1254 * k}px;background-position:${-(l - 4) * k}px ${-(t - 4) * k}px"></i>`; };
    const body = tab === "go" ? `<p class="hk-hint">${prefs.at === "soto" ? "おうちをポンと押すと玄関へ、釣り竿をポンと押すと釣りへ行けるよ。" : prefs.at === "genkan" ? "みどりのドアをポンと押すとおそとへ、手前の木の床をポンと押すとお部屋へ行けるよ。" : prefs.at === "kitchen" ? "手前の床をポンと押すと、お部屋へ行けるよ。" : "指で横にシュッとなぞると、となりへ行けるよ。戸をポンと押しても、玄関へ行けるよ。"}</p><div class="hk-side">${[["room", "おへや"], ["kitchen", "キッチン"], ["genkan", "玄関"], ["soto", "おそと"]].filter(w => w[0] !== prefs.at).map(([id, label]) => `<button type="button" data-hk-way="${id}">${label}へ</button>`).join("")}<button type="button" data-hk="pond">つりをする</button></div>${prefs.at !== "room" ? "" : `<p class="hk-hint">お部屋の戸</p><div class="hk-side">${[["auto", "おまかせ"], ["wa", "引き戸"], ["yo", "みどりのドア"], ["none", "なし"]].map(([id, label]) => `<button type="button" data-hk-door="${id}" aria-pressed="${prefs.door === id}">${label}</button>`).join("")}</div>`}`
      : tab === "goods" ? `${ask ? buying() : ""}<div class="hk-row">${goods.map(g => b("good", g.key, !g.stored && !hidden().includes(g.key), `<i class="hk-pic" style="background-image:url('${g.asset}')"></i>`, g.stored || hidden().includes(g.key) ? "しまってる" : g.short ?? g.title)).join("")}${Object.entries(EXTRAS).map(([id, label], i) => b("extra", id, extra().includes(id), `<i class="hk-pic hk-washitsu" style="background-position:${-i * 44}px 0"></i>`, has(id) ? label : `${label}<b class="hk-price">${host.shop.price(id)} pt</b>`)).join("")}</div>${ask ? "" : `<div class="hk-side">${buying()}<button type="button" data-hk="reset">はじめの場所にもどす</button></div>`}`
      : tab === "toy" ? `${dolls.length ? "" : '<p class="hk-hint">釣った子を「ぬいぐるみ」にすると、ここに入るよ。</p>'}${dolls.length ? `<div class="hk-row">${dolls.map(i => b("toy", i, toys().includes(i), toy(i), PLUSH[i][0].split("・")[0])).join("")}</div>` : ""}<div class="hk-side"><button type="button" data-hk="pond">つりにいく</button></div>`
      : tab === "koron" ? `<div class="hk-row">${Object.entries(COLORS).map(([id, [label, hex]]) => b("color", id, color() === id, `<i class="hk-dot" style="background:${hex}"></i>`, label)).join("")}</div>`
      : tab === "floor" ? `<div class="hk-row">${F.map((id, i) => b("floor", id, d.floor === id, thumb(i, C.length), FLOORS[id])).join("")}</div>`
      : `<div class="hk-side">${[["both", "両方"], ["left", "左のかべ"], ["right", "右のかべ"]].map(([id, label]) => `<button type="button" data-hk-side="${id}" aria-pressed="${side === id}">${label}</button>`).join("")}<span class="hk-swap"><button type="button" data-hk="paper" aria-pressed="${!inks}">がら</button><button type="button" data-hk="inks" aria-pressed="${inks}">いろ</button></span></div>
        <div class="hk-row">${!inks ? P.map((id, i) => b("paper", id, same(0) && w[0] === id, thumb(i, C.indexOf(wallColor(w[1]))), PAPERS[id])).join("") : ["auto", ...C].map(id => b("ink", id, same(1) && w[1] === id, thumb(P.indexOf(w[0]), C.indexOf(wallColor(id))), id === "auto" ? "おへや" : WALL_COLORS[id])).join("")}</div>`;
    // 物をえらんでいる間は、上の列が「向きをかえる・しまう」に入れかわる（今のお部屋と同じ）
    if (picked) return `<div class="hk-tabs play-pick"><b>${nameOf(picked)}</b>${engine?.canTurn(picked) ? '<button type="button" data-hk="turn">向きをかえる</button>' : ""}<button type="button" data-hk="away">しまう</button><button type="button" class="play-back" data-hk="unpick">もどる</button></div><div class="hk-body">${body}</div>`;
    return `<div class="hk-tabs">${tabs.map(([id, label]) => `<button type="button" data-hk-tab="${id}" aria-pressed="${tab === id}">${label}</button>`).join("")}</div><div class="hk-body">${body}</div>`;
  }
  ui.addEventListener("click", event => {
    const b = event.target.closest("button"); if (!b) return; event.stopPropagation();
    if (b.dataset.hk === "decor" && !active()) { if (phase === "flat") host.decor?.(); return; }
    const { hk, hkTime, hkColor, hkTab, hkSide, hkPaper, hkInk, hkFloor, hkGood, hkExtra, hkToy, hkDoor, hkWay } = b.dataset, rows = [...ui.querySelectorAll(".hk-row")].map(r => r.scrollLeft);
    const walls = i => v => { const d = decor(), put = o => { const n = [...o]; n[i] = v; return n; }; redecorate({ ...(side !== "right" ? { left: put(d.left) } : {}), ...(side !== "left" ? { right: put(d.right) } : {}) }); };
    if (hkTime) { write({ time: hkTime }); engine?.setTime(light()); panel = ""; }
    else if (hkColor) { write({ color: hkColor }); engine?.setColor(hkColor); if (phase === "in") engine?.pokeTop(.7); host.recolor?.(); }
    else if (hkTab) { tab = hkTab; folded = false; }
    else if (hkSide) side = hkSide;
    else if (hkPaper) walls(0)(hkPaper);
    else if (hkInk) walls(1)(hkInk);
    else if (hkFloor) redecorate({ floor: hkFloor });
    else if (hkGood && config().goods?.find(g => g.key === hkGood)?.stored) { host.shop.show(hkGood); write({ hide: { ...prefs.hide, [slot()]: hidden().filter(x => x !== hkGood) } }); sendItems(); }
    else if (hkGood) { const h = hidden(); write({ hide: { ...prefs.hide, [slot()]: h.includes(hkGood) ? h.filter(x => x !== hkGood) : [...h, hkGood] } }); sendItems(); }
    else if (hkExtra) { if (has(hkExtra)) toggleExtra(hkExtra); else ask = hkExtra; }
    else if (hk === "buy") { const id = ask; ask = ""; if (host.shop.buy(id)) { toggleExtra(id, true); say(`${EXTRAS[id]}と交換したよ。お部屋に飾ったよ。`); } }
    else if (hk === "nobuy") ask = "";
    else if (hk === "paper" || hk === "inks") inks = hk === "inks";
    else if (hkToy) { const i = +hkToy, h = toys(); write({ plush: { ...prefs.plush, [slot()]: h.includes(i) ? h.filter(x => x !== i) : [...h, i] } }); sendItems(); }
    else if (hkDoor) { write({ door: hkDoor }); sendDecor(); if (hkDoor !== "none" && engine && !engine.doorShown) say("かべがいっぱいなので、戸はしまっておくね。指で横になぞると行けるよ。"); }
    else if (hk === "house" || hk === "unhouse") { setHouse(hk === "house"); return; }
    else if (hkWay) { panel = ""; travel(hkWay); }
    else if (hk === "pond") { panel = ""; openPond(); }
    else if (hk === "reset") { write({ place: { ...prefs.place, [slot()]: {} } }); sendItems(); }
    else if (hk === "decor") { toggleDecor(); return; }
    else if (hk === "fold") folded = !folded;
    else if (hk === "turn") { engine?.turn(picked); return; }
    else if (hk === "away") { const id = picked; engine?.select(""); putAway(id); }
    else if (hk === "unpick") engine?.select("");
    else if (hk === "time") { panel = panel === hk ? "" : hk; if (panel) toast.classList.remove("is-on"); }
    else if (hk === "hako") { toHako(); return; }
    else if (hk === "flat") { toFlat(); return; }
    if (hkTab) ask = "";
    drawUi(); if (!hkTab) ui.querySelectorAll(".hk-row").forEach((r, i) => { r.scrollLeft = rows[i] ?? 0; });
  });
  for (const type of ["pointerdown", "pointermove", "pointerup", "pointercancel"]) ui.addEventListener(type, e => e.stopPropagation());
  const light = () => prefs.time === "auto" ? (config().light || "day") : prefs.time;

  /* ---------- 3D の用意と後片付け ---------- */
  function newCanvas() {
    canvas = el("canvas", "hk-canvas"); canvas.setAttribute("aria-label", "箱庭のお部屋。ころんをつつく、つまんでのばす、まわりをなぞって回す、二本の指で寄る・引く"); canvas.setAttribute("role", "img");
    const xy = e => { const r = canvas.getBoundingClientRect(); return [e.pointerId, e.clientX - r.left, e.clientY - r.top]; };
    canvas.addEventListener("pointerdown", e => { e.stopPropagation(); if (panel === "time") { panel = ""; drawUi(); } try { canvas.setPointerCapture(e.pointerId); } catch {} engine?.down(...xy(e)); });
    canvas.addEventListener("pointermove", e => { e.stopPropagation(); if (e.buttons || e.pointerType !== "mouse") engine?.drag(...xy(e)); });
    canvas.addEventListener("pointerup", e => { e.stopPropagation(); engine?.release(e.pointerId); });
    canvas.addEventListener("pointercancel", e => { e.stopPropagation(); engine?.release(e.pointerId, true); });
    canvasBox.replaceChildren(canvas); front?.remove(); front = el("canvas", "hk-front"); front.setAttribute("aria-hidden", "true");
  }
  function ensure() {
    if (engine) return Promise.resolve(engine);
    if (making) return making;
    write({ trying: true }); newCanvas(); const mine = canvas;
    const base = new URL("hakoniwa/", document.baseURI);
    const load = host.load ?? (async name => { const r = await fetch(new URL(name, base)); if (!r.ok) throw Error(name); return r.blob(); });
    const work = (host.engine ? host.engine() : import(new URL("hakoniwa.mjs?v=19", base).href)).then(m => m.createEngine({ canvas: mine, front, load, reduced: reduced(), skin: window.hakoniwaGuest?.load ?? null, onFrame: apply, onLost: lost, onPoke: () => host.poke?.(), onTap: id => { if (phase !== "in") return; if (id === "door" || id === "home") travel("genkan"); else if (id === "exit") travel("soto"); else if (id === "in") travel("room"); else if (id.startsWith("enter:")) { write({ at: id.slice(6) }); house = false; drawUi(); } else if (id === "rod") openPond(); }, onPick: id => { if (id === picked) return; picked = id; redraw(); }, onLift: id => { if (arranging() && picked !== id) { picked = id; redraw(); } if (!prefs.moved) write({ moved: true }); toast.classList.remove("is-on"); navigator.vibrate?.(12); }, onSwipe: d => { if (decorating()) return; const to = beside(d); if (to) travel(to); else engine?.nudge(-d); }, onWide: () => { if (!decorating()) setHouse(true); }, onHouse: g => { write({ grid: g, puzzled: true }); }, onPlace: spots => { write({ place: { ...prefs.place, [slot()]: spots } }); } }));
    let timer; const late = new Promise((_, no) => { timer = setTimeout(() => no(Error("時間切れ")), LOAD_MS); });
    making = Promise.race([work, late]).then(async e => { decorSent = JSON.stringify(decorNow()); await e.setDecor(decorNow()); e.setGrid(prefs.grid); if (prefs.at !== "room") try { await e.travel(prefs.at, true); } catch { write({ at: "room" }); } return e; }).then(e => { clearTimeout(timer); making = null; engine = e; feed(); e.ready(); write({ trying: false }); return e; },
      err => { clearTimeout(timer); making = null; write({ trying: false }); work.then(e => e.dispose(), () => {}); throw err; });
    return making;
  }
  function drop() { house = false; tags.remove(); clearTimeout(keepTimer); keepTimer = 0; engine?.dispose(); engine = null; last = null; decorSent = ""; canvasBox.replaceChildren(); canvas = null; front?.remove(); front = null; }
  function lost() {
    if (document.hidden || !room) { lostWhileHidden = true; drop(); return; }      // 裏にいるあいだに消えた分は、戻ったときに作り直す
    fail("箱庭が止まったので、今のお部屋に戻ったよ。");
  }
  function fail(text, err) {
    if (err) console.warn("箱庭:", err?.message || err);
    ticket++; drop(); phase = "flat"; write({ mode: "flat", trying: false }); clean(); host.rerender?.(); say(text);
  }
  function feed() {
    if (!engine) return; const c = config();
    if (room) { const w = room.clientWidth, h = room.clientHeight; if (w && h) engine.resize(w, h, c.insets ?? { top: 70, bottom: 74 }); }
    sendItems(); sendDecor(); engine.setColor(color()); engine.setTime(light(), !active()); engine.setActor(actorOf(c), from(), picW());
  }

  /* ---------- 画面とのつなぎ ---------- */
  const mascot = () => room?.querySelector(".mascot");
  const gap = m => {                                                             // 絵の下のすき間（影から浮かないように引く）
    const pic = m.querySelector(".mikke-body"), box = pic?.closest(".mikke-sprite");
    return pic?.offsetHeight && box ? Math.max(0, m.offsetHeight - box.offsetTop - pic.offsetTop - pic.offsetHeight) : 0;
  };
  function from() {                                                              // 今のお部屋で立っている場所と大きさ
    const m = mascot(); if (!m) return null; const w = m.offsetWidth, h = m.offsetHeight, k = config().koron;
    const pic = m.querySelector(".mikke-body"), box = pic?.closest(".mikke-sprite");              // 絵の下のすき間を除いて、輪郭の底に合わせる
    if (k && pic?.offsetHeight && box) return { x: m.offsetLeft, y: m.offsetTop - h + box.offsetTop + pic.offsetTop + BODY.bottom * pic.offsetHeight, w: BODY.w * pic.offsetWidth };
    return { x: m.offsetLeft, y: m.offsetTop - gap(m), w: k ? BODY.w * w : w };
  }
  const picW = () => { const m = mascot(); return m ? 2.48 * Math.min(1.2, m.offsetWidth / (room.clientWidth * .31)) : 2.48; };
  function mount() {
    const art = room.querySelector(".room-art"), m = mascot();
    room.classList.toggle("hk-on", active());
    if (ui.parentElement !== room) room.append(ui); if (toast.parentElement !== room) room.append(toast);
    if (!active()) { bg.remove(); canvasBox.remove(); clean(); return; }
    if (bg.parentElement !== room) room.prepend(bg);
    if (canvasBox.parentElement !== room) art.after(canvasBox);
    if (m && m.parentElement !== room) canvasBox.after(m);
    if (front && front.parentElement !== room) (m ?? canvasBox).after(front);
    if (last) apply(last); engine?.wake();
  }
  function clean() {
    if (!room) return; room.classList.remove("hk-on"); const art = room.querySelector(".room-art"), m = mascot();
    if (art) for (const p of ["opacity", "scale", "translate", "visibility", "clipPath"]) art.style[p] = "";
    if (m) { for (const p of ["translate", "scale", "rotate", "visibility", "filter", "pointerEvents", "transformOrigin"]) m.style[p] = ""; if (art && m.parentElement !== art) { const t = art.querySelector(".room-decoration"); t ? t.before(m) : art.append(m); } }
    bg.remove(); canvasBox.remove(); front?.remove(); helpBtn.remove(); mark.remove();
  }
  const mark = el("div", "hk-mark", "<i></i>");
  function apply(o) {
    last = o; if (!room || !active()) return;
    if (o.house && house) { if (tags.parentElement !== room) room.append(tags); for (const h of o.house) { const n = tags.querySelector(`[data-k="${h.id}"]`); n.style.transform = `translate(${h.x}px, ${h.y}px)`; } } else if (tags.parentElement) tags.remove();
    const art = room.querySelector(".room-art"), m = mascot(), W = room.clientWidth, H = room.clientHeight;
    bg.style.opacity = o.bg; const paint = `radial-gradient(ellipse 88% 58% at 50% 46%, ${o.bgB}, ${o.bgA})`; if (bg.dataset.p !== paint) { bg.dataset.p = paint; bg.style.background = paint; }
    if (art) {
      const s = o.flatScale; art.style.visibility = o.flat <= .002 ? "hidden" : ""; art.style.opacity = o.flat >= 1 ? "" : o.flat;
      art.style.scale = s === 1 ? "" : s; art.style.translate = s === 1 ? "" : `${(1 - s) * W / 2}px ${(1 - s) * H * .5}px`; art.style.clipPath = s === 1 ? "" : "inset(0 round 24px)";
    }
    ui.classList.toggle("is-carrying", Boolean(arranging() && engine?.carrying));
    if (o.pick) { if (mark.parentElement !== room) room.append(mark); mark.style.transform = `translate(${o.pick.x}px, ${o.pick.y}px)`; } else if (mark.parentElement) mark.remove();
    if (!m) return;
    m.style.visibility = o.actor === "gl" ? "hidden" : ""; m.style.pointerEvents = o.done && !arranging() ? "" : "none"; m.style.transformOrigin = "0 0";
    m.style.filter = o.white > .01 ? `brightness(${1 + o.white * .9}) saturate(${1 - o.white * .6})` : "";
    if (o.actor === "pic" && o.pic) { m.style.translate = `${o.pic.x - m.offsetLeft}px ${o.pic.y - m.offsetTop + gap(m) * o.pic.s * o.pic.sy}px`; m.style.scale = `${o.pic.s * o.pic.sx} ${o.pic.s * o.pic.sy}`; m.style.rotate = `${o.pic.r}deg`; }
    else { m.style.translate = `${o.shakeX}px ${-o.hop}px`; m.style.scale = ""; m.style.rotate = o.shakeR ? `${o.shakeR}deg` : ""; }
    host.moved?.();
  }
  async function toHako() {
    if (phase === "entering") { engine?.skip(); return; }
    if (phase === "leaving") engine?.skip();
    if (phase !== "flat") return;
    const my = ++ticket; phase = "loading"; drawUi();
    try { await ensure(); } catch (err) { if (my === ticket) fail("箱庭を開けなかったので、今のお部屋のままにしたよ。", err); return; }
    if (my !== ticket || phase !== "loading") return;
    if (!room) { phase = "flat"; return; }
    clearTimeout(keepTimer); engine.pause(document.hidden); phase = "entering"; write({ mode: "hako" }); host.beforeEnter?.(); host.rerender?.(); feed(); mount(); drawUi();
    if (reduced()) fade(); else await engine.enter({ short: prefs.seen });
    if (my !== ticket || phase !== "entering") return;
    phase = "in"; write({ seen: true }); mount(); drawUi(); host.entered?.(); notes();
  }
  async function toFlat() {
    if (phase === "loading") { ticket++; phase = "flat"; write({ mode: "flat" }); drawUi(); return; }
    if (phase === "leaving") { engine?.skip(); return; }
    if (phase === "entering") engine?.skip();
    if (phase === "flat") return;
    const my = ++ticket; phase = "leaving"; panel = ""; house = false; tags.remove(); toast.classList.remove("is-on"); write({ mode: "flat" }); drawUi(); engine?.setActor(actorOf(config()), from(), picW());
    if (engine) { if (reduced()) { const a = room?.querySelector(".room-art"); if (a) { a.style.visibility = ""; a.style.opacity = ""; } await fadeOut(); engine.jump(false); } else await engine.leave(); }
    if (my !== ticket) return;
    phase = "flat"; engine?.pause(true); clean(); host.rerender?.(); drawUi(); scheduleDrop();
  }
  function fade() {                                                               // 動きを減らす設定と、開きなおしたとき：ふわっと切り替えるだけ
    engine.jump(true); mount(); for (const n of [bg, canvasBox, front]) n?.animate?.([{ opacity: 0 }, { opacity: 1 }], { duration: 260, easing: "ease" });
  }
  const fadeOut = () => Promise.all([bg, canvasBox, front].map(n => n?.animate?.([{ opacity: 1 }, { opacity: 0 }], { duration: 220, easing: "ease", fill: "forwards" }).finished.then(a => a.cancel(), () => {})));
  function notes() {
    const c = config(), t = [];
    if (c.dressed) t.push("おしゃれ中は絵のまま。着せ替えをはずすと、ぷるぷるに変身するよ。");
    if (c.missing?.length) t.push(c.missing.length > 2 ? `${c.missing[0]}など${c.missing.length}つは、箱庭ではまだ出ないよ。` : `${c.missing.join("と")}は、箱庭ではまだ出ないよ。`);
    if (!prefs.went && !t.length && prefs.at === "room") t.push(`${doorNow() === "wa" ? "引き戸" : "ドア"}をポンと押すと、玄関とおそとへ行けるよ。`);
    else if (!prefs.moved && !t.length) t.push("小物もころんも、長押しで持ち上げて動かせるよ。");
    if (t.length) say(t.join("\n"), 3400 + t.length * 1800);
  }
  /* ---------- おそとと、釣り ---------- */
  async function travel(to) {
    if (house) await setHouse(false);
    if (phase !== "in" || !engine || engine.traveling || to === engine.at) return;
    toast.classList.remove("is-on"); const slow = setTimeout(() => say("おでかけの、したくをしているよ…"), 350);
    try { const go = engine.travel(to); go.then(() => {}, () => {}); await go; } catch (err) { clearTimeout(slow); console.warn("おそと:", err?.message || err); if (engine) say("おでかけできなかったよ。もう一度ためしてみてね。"); return; }
    clearTimeout(slow); if (!engine || engine.at !== to) return; write({ at: to, ...(to === "soto" ? { went: true } : {}) }); drawUi(); if (to === "soto") say("釣り竿をポンと押すと、釣りができるよ。おうちを押すと帰れるよ。"); else if (to === "genkan" && !prefs.went) say("みどりのドアをポンと押すと、おそとへ行けるよ。"); else toast.classList.remove("is-on");
  }
  /* おうちのパズル */
  let house = false; const NAMES = { room: "おへや", genkan: "玄関", kitchen: "キッチン", soto: "おそと" };
  const tags = el("div", "hk-tags"); tags.innerHTML = ["room", "genkan", "kitchen"].map(k => `<div class="hk-tag" data-k="${k}"><button type="button" data-hk-turn="${k}" aria-label="${NAMES[k]}の向きを変える"><b>${NAMES[k]}</b><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12a7 7 0 1 1-2.2-5.1M19 4v4h-4"/></svg></button></div>`).join("");
  tags.addEventListener("click", e => { const b = e.target.closest("[data-hk-turn]"); if (!b) return; e.stopPropagation(); engine?.turnBlock(b.dataset.hkTurn); }); for (const type of ["pointerdown", "pointerup"]) tags.addEventListener(type, e => e.stopPropagation());
  async function setHouse(on) {
    if (phase !== "in" || !engine || engine.traveling || on === house) return; panel = ""; house = on; toast.classList.remove("is-on"); drawUi(); const slow = setTimeout(() => say("おうちを、くみたてているよ…"), 350);
    try { await engine.house(on); if (on && engine && engine.at !== prefs.at) write({ at: engine.at }); } catch (err) { console.warn("おうち:", err?.message || err); house = false; if (engine) say("おうちを開けなかったよ。もう一度ためしてみてね。"); } clearTimeout(slow); drawUi(); if (house && on && engine?.inHouse) say(prefs.puzzled ? "お部屋を押すと、中へ入れるよ。" : "お部屋を指で動かして、くっつけられるよ。名前を押すと向きが変わって、お部屋を押すと中へ入れるよ。", 5200);
  }
  /* ---------- あそびかた ---------- */
  // 絵は本物の箱庭から撮ったもの（tools/shot-guide.cjs）。指の動きは hakoniwa.css の hk-f-…
  const GUIDE = [
    ["room", "tap", "さわってみよう", "キャラを <b>ポン</b> とおすと、よろこぶよ。<br>ころんは、ひっぱると <b>びよーん</b> とのびるよ。"],
    ["room", "turn", "ぐるっと見よう", "なにもないところを <b>ゆっくり</b> なぞると、<br>おへやが回って見えるよ。"],
    ["room", "zoom", "近くで見よう", "<b>二本のゆび</b> をひろげると、近くで見えるよ。<br>とじると、もとの大きさになるよ。<br>もっと <b>ぎゅっ</b> ととじると、おうちぜんぶ！"],
    ["room", "hold", "ものをうごかそう", "<b>ながーくおす</b> と、ふわっと もちあがるよ。<br>すきな場所で、ゆびをはなしてね。<br><b>ポン</b> とおすと、むきが変わるよ。"],
    ["soto", "swipe", "おでかけしよう", "よこに <b>シュッ</b> で、となりへ行けるよ。<br>下の ＜ ＞ のボタンでも行けるよ。"],
    ["soto", "rod", "つりをしよう", "おそとの <b>つりざお</b> をポンとおしてね。<br>つった子は、<b>ぬいぐるみ</b> にして かざれるよ。"],
    ["house", "drag", "おうちをくみたてよう", "<b>「おうち」</b> をおすと、パズルになるよ。<br>ゆびで動かして、くっつけてね。<br>名前をおすと、むきが変わるよ。"],
    ["", "", "もようがえをしよう", "<b>もようがえ</b> のスイッチを入れると、<br>おへやの物が、ゆびで動かせるよ。<br><b>こもの</b> は、ポイントでこうかんしてね。"],
  ];
  const helpBtn = el("button", "hk-help", "？"); helpBtn.type = "button"; helpBtn.setAttribute("aria-label", "箱庭のあそびかた");
  const HAND = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.6 12.6V4.4a1.7 1.7 0 0 1 3.4 0v5.4l5.6 1.1a2.4 2.4 0 0 1 1.9 2.7l-.7 4.6a3.6 3.6 0 0 1-3.6 3.1h-3.4a4 4 0 0 1-3.2-1.6L4.7 15a1.6 1.6 0 0 1 2.4-2.1Z" fill="#fff" stroke="#5b4636" stroke-width="1.5" stroke-linejoin="round"/></svg>';
  let guide = null, leaf = 0;
  function openGuide() {
    if (guide || !room) return; leaf = 0; panel = ""; toast.classList.remove("is-on"); drawUi();
    guide = el("dialog", "hk-guide"); guide.setAttribute("aria-label", "箱庭のあそびかた"); document.body.append(guide);
    guide.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) { if (e.target === guide) closeGuide(); return; } if (b.dataset.g === "close" || (b.dataset.g === "next" && leaf === GUIDE.length - 1)) { closeGuide(); return; } leaf += b.dataset.g === "next" ? 1 : -1; drawGuide(); });
    let x = null; guide.addEventListener("pointerdown", e => { x = e.clientX; }); guide.addEventListener("pointerup", e => { const d = x === null ? 0 : e.clientX - x, to = leaf + (d < 0 ? 1 : -1); x = null; if (Math.abs(d) > 50 && GUIDE[to]) { leaf = to; drawGuide(); } });
    guide.addEventListener("close", closeGuide);
    engine?.pause(true); drawGuide(); guide.showModal(); guide.querySelector(".hk-next").focus({ preventScroll: true });
  }
  function closeGuide() { if (!guide) return; const g = guide; guide = null; g.remove(); if (active() && !document.hidden && !pond) engine?.pause(false); }
  function drawGuide() {
    const [pic, move, title, text] = GUIDE[leaf], focus = guide.contains(document.activeElement);
    guide.innerHTML = `<div class="hk-leaf"><button type="button" class="hk-guide-x" data-g="close" aria-label="とじる">×</button><h2>${title}</h2>
      <div class="hk-guide-pic">${pic ? `<div class="hk-guide-in" style="background-image:url('hakoniwa/guide-${pic}.webp')">${move === "zoom" ? '<i class="hk-z"></i><i class="hk-z hk-z2"></i>' : `<i class="hk-f hk-f-${move}">${HAND}</i>`}</div>` : `<div class="hk-guide-decor"><span class="hk-round hk-decor" role="switch" aria-checked="true">もようがえ<i class="hk-knob"></i></span><div>${Object.keys(EXTRAS).slice(0, 6).map((_, i) => `<i style="background-position:${-i * 66}px 0"></i>`).join("")}</div></div>`}</div>
      <p aria-live="polite">${text}</p><div class="hk-dots" aria-label="${GUIDE.length}まいのうち ${leaf + 1}まいめ" role="img">${GUIDE.map((_, i) => `<i${i === leaf ? ' class="on"' : ""}></i>`).join("")}</div>
      <div class="hk-guide-go"><button type="button" data-g="prev"${leaf ? "" : ' style="visibility:hidden"'}>もどる</button><button type="button" class="hk-next" data-g="next">${leaf === GUIDE.length - 1 ? "あそぶ" : "つぎへ"}</button></div></div>`;
    if (focus) guide.querySelector(".hk-next").focus({ preventScroll: true });
  }
  helpBtn.addEventListener("click", e => { e.stopPropagation(); openGuide(); }); for (const type of ["pointerdown", "pointerup"]) helpBtn.addEventListener(type, e => e.stopPropagation());
  let pond = null, pondPage = "";      // つりは、おへやの外（あそぶ・受験）からも開ける
  function openPond() {
    if (pond || !host) return; toast.classList.remove("is-on"); panel = ""; if (room) drawUi(); engine?.pause(true); const c = config(); pondPage = c.page; pond = el("div", "hk-pond"); const f = document.createElement("iframe"); f.title = "こもれびの池 つりあそび"; f.src = `pond/index.html?v=4&c=${color()}&who=${c.who === "deer" ? "deer" : "koron"}`; pond.append(f); document.body.append(pond); f.focus();
  }
  function closePond() { if (!pond) return false; pond.remove(); pond = null; if (room) { if (active() && !document.hidden) engine?.pause(false); sendItems(); drawUi(); } return true; }
  async function toRoom() { if (house) await setHouse(false); if (prefs.at !== "room") await travel("room"); }
  function openSheet(t = tab) { if (phase !== "in") return; tab = t; ask = ""; folded = false; panel = "decor"; drawUi(); tellHow(); }
  function closeSheet() { if (!decorating()) return false; panel = ""; ask = ""; toast.classList.remove("is-on"); drawUi(); return true; }
  /** スイッチ：入れるとお部屋へ行って、ころんがよける。切ると、いつものお部屋 */
  async function toggleDecor() { if (closeSheet() || phase !== "in" || engine?.traveling) return; await toRoom(); if (prefs.at === "room") openSheet(); }
  async function bringPlush(i) {
    if (!PLUSH[i] || !owned().includes(i)) { closePond(); return; } if (!toys().includes(i)) write({ plush: { ...prefs.plush, [slot()]: [...toys(), i] } }); closePond(); if (phase !== "in") { host.bring?.(i); return; } await toRoom(); openSheet("toy");
  }
  function scheduleDrop() { clearTimeout(keepTimer); keepTimer = setTimeout(() => { if (phase === "flat" || !room) drop(); }, KEEP_MS); }

  // 絵の子は DOM の上にいるので、長押しだけエンジンへ渡す
  let hold = null;
  document.addEventListener("pointerdown", e => {
    const m = phase === "in" && !config().solid && e.target.closest?.(".room.hk-on > .mascot"); if (!m || hold) return;
    const at = ev => { const r = room.getBoundingClientRect(); return [ev.clientX - r.left - room.clientLeft, ev.clientY - r.top - room.clientTop]; };
    hold = { id: e.pointerId, x: e.clientX, y: e.clientY, live: false, at, timer: setTimeout(() => { if (!hold) return; hold.live = true; try { m.setPointerCapture(hold.id); } catch {} engine?.carryActor("start", ...at(e)); }, 420) };
  }, true);
  document.addEventListener("pointermove", e => { if (!hold || e.pointerId !== hold.id) return; if (hold.live) { e.preventDefault(); engine?.carryActor("move", ...hold.at(e)); } else if (Math.hypot(e.clientX - hold.x, e.clientY - hold.y) > 9) { clearTimeout(hold.timer); hold = null; } }, true);
  for (const type of ["pointerup", "pointercancel"]) document.addEventListener(type, e => { if (!hold || e.pointerId !== hold.id) return; clearTimeout(hold.timer); if (hold.live) { engine?.carryActor(type === "pointerup" ? "end" : "cancel"); quiet = Date.now() + 350; } hold = null; }, true);
  for (const type of ["dragstart", "contextmenu"]) document.addEventListener(type, e => { if (active() && e.target.closest?.(".room.hk-on > .mascot, .hk-canvas")) e.preventDefault(); }, true);      // 画像の保存やドラッグに横取りされないように
  let quiet = 0; document.addEventListener("click", e => { if (Date.now() < quiet && e.target.closest?.(".mascot, .hk-tag")) { e.stopPropagation(); e.preventDefault(); } }, true);

  // 二本の指で寄る・引く。絵の子や名前札の上から始めても効くように、ここでまとめて見る
  const fingers = new Map(); let two = false, wheelTimer = 0, wheelD = 0;
  const spread = () => { const [a, b] = [...fingers.values()], r = room.getBoundingClientRect(); return [(a.x + b.x) / 2 - r.left - room.clientLeft, (a.y + b.y) / 2 - r.top - room.clientTop, Math.hypot(a.x - b.x, a.y - b.y)]; };
  document.addEventListener("pointerdown", e => {
    if (phase !== "in" || !engine || !room || e.pointerType === "mouse" || !e.target.closest?.(".hk-canvas, .room.hk-on > .mascot, .hk-tag")) return; if (e.isPrimary) fingers.clear(); fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (fingers.size !== 2 || hold?.live) return; if (hold) { clearTimeout(hold.timer); hold = null; } two = engine.pinch?.("start", ...spread()); if (two) { toast.classList.remove("is-on"); quiet = Date.now() + 1e5; }
  }, true);
  document.addEventListener("pointermove", e => { const f = fingers.get(e.pointerId); if (!f) return; f.x = e.clientX; f.y = e.clientY; if (two && fingers.size === 2) { e.preventDefault(); engine?.pinch("move", ...spread()); } }, true);
  for (const type of ["pointerup", "pointercancel"]) document.addEventListener(type, e => { if (!fingers.delete(e.pointerId)) return; if (two) { two = false; engine?.pinch(type === "pointerup" ? "end" : "cancel"); } if (quiet > Date.now() + 1000) quiet = Date.now() + 350; }, true);
  document.addEventListener("wheel", e => {                                      // パソコン：トラックパッドの二本指、または Ctrl を押しながらホイール
    if (!e.ctrlKey || phase !== "in" || !engine || !room || !e.target.closest?.(".hk-canvas, .room.hk-on > .mascot, .hk-tag")) return; e.preventDefault(); const r = room.getBoundingClientRect(), x = e.clientX - r.left - room.clientLeft, y = e.clientY - r.top - room.clientTop;
    if (!wheelTimer) { wheelD = 200; if (!engine.pinch?.("start", x, y, wheelD)) return; } clearTimeout(wheelTimer); wheelD *= Math.exp(-Math.max(-40, Math.min(40, e.deltaY)) * .01); engine.pinch("move", x, y, wheelD); wheelTimer = setTimeout(() => { wheelTimer = 0; engine?.pinch("end"); }, 220);
  }, { capture: true, passive: false });

  /** render() のたびに呼ぶ。おへや画面でなければ描画を止め、しばらくして後片付けする */
  function sync() {
    if (!host) return; const c = config(), next = c.home ? document.getElementById("room") : null;
    if (!next) {
      if (pond && c.page !== pondPage) { pond.remove(); pond = null; } closeGuide();
      if (panel) { panel = picked = ""; wasDecor = false; engine?.decorate?.(false); }
      if (room) { ro?.disconnect(); clearTimeout(toastTimer); toast.classList.remove("is-on"); if (phase === "loading") { ticket++; } if (active() || phase === "loading") { ticket++; phase = "flat"; } room = null; engine?.pause(true); scheduleDrop(); }
      return;
    }
    if (room !== next) { ro?.disconnect(); room = next; ro = new ResizeObserver(() => { if (active()) feed(); }); ro.observe(room); }
    if (crashed) { crashed = false; setTimeout(() => say("前に箱庭がうまく開けなかったので、今のお部屋から始めるね。"), 600); }
    if (phase === "flat" && prefs.mode === "hako") { restore(); }
    if (active()) { clearTimeout(keepTimer); feed(); } house = Boolean(house && engine?.inHouse);
    mount(); drawUi();
  }
  async function restore() {                                                     // 前に選んだ箱庭を、変身なしでそのまま開く
    const my = ++ticket; phase = "loading";
    try { await ensure(); } catch (err) { if (my === ticket) fail("箱庭を開けなかったので、今のお部屋に戻ったよ。", err); return; }
    if (my !== ticket || !room) return;
    clearTimeout(keepTimer); phase = "in"; host.beforeEnter?.(); host.rerender?.(); feed(); if (!document.hidden && !pond) engine.pause(false); fade(); drawUi(); host.entered?.();
  }
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) { engine?.pause(true); if (prefs.trying) write({ trying: false }); return; }
    if (lostWhileHidden) { lostWhileHidden = false; if (active()) { phase = "flat"; clean(); } sync(); return; }
    if (active() && !pond && !guide) engine?.pause(false);
  });
  window.addEventListener("pagehide", () => { ticket++; drop(); if (phase !== "flat") phase = "flat"; });
  window.addEventListener("pageshow", e => { if (e.persisted) sync(); });

  return {
    init(h) { host = h; }, sync, active,
    light() { if (active()) engine?.setTime(light()); },
    dance() { if (phase === "in") engine?.dance(); },
    poked() { if (phase === "in") engine?.pokeTop(); },
    head() { if (!active() || !engine?.head || !room) return null; const r = room.getBoundingClientRect(), c = config(), m = mascot(); if (!c.solid && m) return null; return { left: r.left + engine.head.x, top: r.top + engine.head.y }; },
    decorSwitch, foldButton, decorating, closeSheet, plush: PLUSH, owned, toys: () => toys().filter(i => owned().includes(i)), toRoom, openSheet, pondOpen: () => Boolean(pond),
    setToys(list) { write({ plush: { ...prefs.plush, [slot()]: [...new Set(list)].filter(i => PLUSH[i]) } }); sendItems(); },
    has, toggleExtra, shows: id => extra().includes(id), extras: EXTRAS,
    travel, setHouse, openPond, closePond, bringPlush, openGuide, canBack: () => Boolean(pond || guide) || (phase === "in" && (decorating() || house || prefs.at !== "room")), back() { if (guide) { closeGuide(); return; } if (closePond() || closeSheet()) return; if (house) setHouse(false); else if (prefs.at !== "room") travel(prefs.at === "soto" ? "genkan" : "room"); },
    color, toHako, toFlat, prefs: () => ({ ...prefs }), phase: () => phase, engine: () => engine, KEY,
  };
})();
