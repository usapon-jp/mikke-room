"use strict";
// 箱庭の「増やすお部屋」と「お部屋ごとの内装」の帳面。画面にも 3D にも触らない（tests/hakoniwa/rooms.test.cjs がそのまま読む）。
// ・交換した記録は、おへやの保存データの交換品（shop.owned）に "hako-room:種類:交換したときの値段:番号" として1行ずつ入れる。番号が同じ行は1つと数える
// ・間取りの追加分と内装は usapon-hakoniwa-rooms-v1 に入れる。はじめの3部屋の間取りと、おへやの中身は、いままでどおり usapon-hakoniwa-v1 のまま
(function (root, make) { const api = make(); if (typeof module === "object" && module.exports) module.exports = api; else root.hakoniwaRooms = api; })(typeof self !== "undefined" ? self : this, () => {
  const KEY = "usapon-hakoniwa-rooms-v1", MAIN = "usapon-hakoniwa-v1", BACKUP = "usapon-hakoniwa-v1-before-rooms", BROKEN = KEY + "-broken";
  const BASE = ["room", "genkan", "kitchen"], HOME = { room: { x: 0, z: 0, r: 0 }, genkan: { x: 0, z: 1, r: 0 }, kitchen: { x: 1, z: 0, r: 0 } }, MAX = 9, SLOTS = ["koron", "deer"];
  const TYPES = { empty: { name: "空き部屋", price: 30, about: "かべとゆかを、すきな柄に" }, bed: { name: "寝室", price: 50, about: "ベッドと、月のランプつき" }, bath: { name: "お風呂", price: 50, about: "あわあわのバスタブつき" }, study: { name: "書斎", price: 50, about: "つくえと、本だなつき" } };
  // 交換で増やす小物。[名前, ポイント, 売り場]。どれも1つずつ
  const GOODS = {
    tart: ["苺タルト", 5, "kitchen"], mug: ["マグカップ", 5, "kitchen"], magnet: ["花のマグネット", 5, "kitchen"], vase: ["デイジーの花瓶", 5, "kitchen"], bread: ["パンかご", 10, "kitchen"],
    wreath: ["花飾り", 5, "genkan"], boots: ["黄色い長靴", 5, "genkan"], fmat: ["花形マット", 10, "genkan"], tulip: ["チューリップ", 5, "genkan"], keydish: ["鍵のお皿", 5, "genkan"],
    starcush: ["星クッション", 5, "bed"], teddy: ["テディベア", 5, "bed"], ehon: ["絵本", 5, "bed"], alarm: ["目覚まし時計", 5, "bed"], night: ["ナイトテーブル", 15, "bed"],
    duck: ["あひる", 5, "bath"], soap: ["石けん", 5, "bath"], bottle: ["ボトル", 5, "bath"], bstool: ["お風呂の丸椅子", 15, "bath"], tbasket: ["タオルかご", 10, "bath"],
    openbook: ["開いた本", 5, "study"], pencil: ["鉛筆立て", 5, "study"], globe: ["地球儀", 5, "study"], clock: ["かべの時計", 5, "study"], potted: ["鉢植え", 5, "study"],
    frame: ["小さな額", 5, "common"], rrug: ["丸ラグ", 10, "common"], basket: ["バスケット", 10, "common"], stool: ["スツール", 15, "common"], flight: ["フロアライト", 10, "common"],
    tulips: ["チューリップ", 5, "soto"], sunflowers: ["ひまわり", 5, "soto"], lavender: ["ラベンダー", 5, "soto"],
  };
  const PLACES = { kitchen: "キッチン", genkan: "玄関", bed: "寝室", bath: "お風呂", study: "書斎", common: "どこでも", soto: "お庭" };
  // お部屋に、はじめからついている物（無料）
  const WITH = {
    kitchen: { k_mat: "キッチンマット", k_fruit: "くだもの", k_bread: "パンとまな板", k_stool1: "丸いす", k_stool2: "丸いす", k_frame: "くだものの絵", k_memo: "れいぞうこのメモ" },
    genkan: { g_rug: "玄関のラグ", g_mat: "ドアマット", g_boots: "長靴", g_slip: "スリッパ", g_vase: "花瓶", g_dish: "小皿", g_photo: "写真立て", g_mirror: "かがみ", g_hooks: "ぼうしかけ", g_umb: "かさ立て" },
    empty: { w_empty: "まど" },
    bed: { bed: "ベッド", moon: "月のランプ", cloud: "雲のラグ", w_bed: "カーテンのまど", s_bed: "かべのたな" },
    bath: { tub: "バスタブ", shower: "シャワー", towels: "タオルのたな", w_bath: "まるいまど" },
    study: { desk: "つくえ", chair: "いす", books: "本だな", lamp: "デスクライト", w_study: "大きなまど" },
  };
  const PAPERS = ["plain", "nuri", "suna", "stripe", "flower", "daisy", "dot", "check", "star"], INKS = ["milk", "white", "cream", "pink", "blue", "green", "lavender", "sand", "brown", "navy"], FLOORS = ["oak", "walnut", "white", "herring", "tatami", "tile", "c_lav", "c_blue", "c_apricot", "c_pink", "c_mint"];
  const PAINTS = { mint: ["ミント", "#b9dcc8"], berry: ["いちごミルク", "#f2b9c4"], sky: ["みずいろ", "#bfd7ea"], lav: ["ふじ", "#d6c6ea"], cream: ["クリーム", "#f6e6c4"], white: ["しろ", "#f6f2ea"], sage: ["セージ", "#a9bfa2"], honey: ["はちみつ", "#e2b878"] };
  // 塗りかえられる面。base は、はじめの見た目のまま（焼いてある絵をそのまま出す）
  const ZONES = { kitchen: { cab: "とだな", fridge: "れいぞうこ" }, genkan: { panel: "こしかべ", door: "ドア" }, bath: { dado: "タイル" } };
  const FLOOR_ZONES = { genkan: { floor: "土間", deck: "木のゆか" } };
  const DECOR = { kitchen: { left: ["base", "milk"], right: ["base", "milk"], floor: "base" }, genkan: { left: ["base", "milk"], right: ["base", "milk"], floor: "base" }, empty: { left: ["plain", "milk"], right: ["plain", "milk"], floor: "oak" }, bed: { left: ["star", "lavender"], right: ["star", "lavender"], floor: "c_lav" }, bath: { left: ["plain", "milk"], right: ["plain", "milk"], floor: "c_blue" }, study: { left: ["plain", "green"], right: ["plain", "green"], floor: "oak" } };

  const obj = v => v && typeof v === "object" && !Array.isArray(v) ? v : {}, has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
  const RE = /^hako-room:(empty|bed|bath|study):(\d{1,4}):([a-z0-9]{6,20})$/, ID = /^(empty|bed|bath|study)-([a-z0-9]{6,20})$/, SAFE = /^[a-z][a-z0-9_]{0,15}$/;
  const typeOf = id => BASE.includes(id) ? id : ID.exec(id ?? "")?.[1] ?? "";
  const line = (type, price, uid) => `hako-room:${type}:${price}:${uid}`, newUid = () => (Date.now().toString(36) + Math.random().toString(36).slice(2, 8)).slice(0, 16);
  /** 交換ずみのお部屋。同じ番号の行がいくつあっても1つ */
  function owned(list) { const seen = new Set(), out = []; for (const s of Array.isArray(list) ? list : []) { const m = RE.exec(s); if (!m || seen.has(m[3])) continue; seen.add(m[3]); out.push({ id: m[1] + "-" + m[3], type: m[1], price: +m[2], uid: m[3] }); } return out; }
  const spent = list => owned(list).reduce((n, r) => n + r.price, 0);

  /* ---------- 帳面の読み書き ---------- */
  const spot = v => { const o = obj(v), c = {}; for (const [id, p] of Object.entries(o).slice(0, 160)) { if (!SAFE.test(id) || !p || typeof p !== "object") continue; const q = {}; for (const k of ["x", "y", "z", "u"]) if (Number.isFinite(p[k])) q[k] = Math.max(-9, Math.min(9, p[k])); if (Number.isFinite(p.r)) q.r = Math.round(p.r) & 7; if (typeof p.on === "string" && /^[a-zA-Z_0-9]{1,16}$/.test(p.on)) q.on = p.on; c[id] = q; } return c; };
  const ids = (v, okay) => Array.isArray(v) ? [...new Set(v.filter(okay))].slice(0, 160) : [];
  function cleanDecor(type, v) {
    const o = obj(v), d = DECOR[type] ?? DECOR.empty, base = d.left[0] === "base", wall = (w, f) => [PAPERS.includes(w?.[0]) || (base && w?.[0] === "base") ? w[0] : f[0], INKS.includes(w?.[1]) ? w[1] : f[1]], floor = (w, f) => FLOORS.includes(w) || (base && w === "base") ? w : f;
    const out = { left: wall(o.left, d.left), right: wall(o.right, d.right), floor: floor(o.floor, d.floor) }; for (const z of Object.keys(ZONES[type] ?? {})) out[z] = has(PAINTS, o[z]) ? o[z] : "base"; if (type === "genkan") out.deck = floor(o.deck, "base"); return out;
  }
  function cleanInside(type, v) { const o = obj(v); return { decor: cleanDecor(type, o.decor), place: spot(o.place), hide: ids(o.hide, x => has(WITH[type] ?? {}, x)), extra: ids(o.extra, x => has(GOODS, x) && (GOODS[x][2] === "soto") === (type === "soto")), plush: ids(o.plush, i => Number.isInteger(i) && i >= 0 && i < 64) }; }
  const cell = c => c && Number.isInteger(c.x) && Number.isInteger(c.z) && Math.abs(c.x) < 40 && Math.abs(c.z) < 40 ? { x: c.x, z: c.z, r: (c.r | 0) & 3 } : null;
  function clean(raw) {
    const o = obj(raw), out = { v: 1, cells: {}, names: {}, inside: { koron: {}, deer: {} } };
    for (const [id, c] of Object.entries(obj(o.cells))) if (ID.test(id) && cell(c)) out.cells[id] = cell(c);
    for (const [id, n] of Object.entries(obj(o.names))) if (ID.test(id) && typeof n === "string" && n.trim()) out.names[id] = nameText(n);
    for (const s of SLOTS) for (const [id, v] of Object.entries(obj(obj(o.inside)[s]))) if (typeOf(id) || id === "soto") out.inside[s][id] = cleanInside(typeOf(id) || id, v);
    return out;
  }
  const nameText = n => [...String(n).replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g, "").trim()].slice(0, 10).join("");
  /** はじめて使うときに、いままでの箱庭の設定を1回だけ写しておく。写せなければ false（そのときは増築を始めない） */
  function backup(store) { try { if (store.getItem(BACKUP) !== null) return true; const now = store.getItem(MAIN); if (now === null) return true; store.setItem(BACKUP, now); return store.getItem(BACKUP) === now; } catch { return false; } }
  function load(store) {
    let raw = null; try { raw = store.getItem(KEY); } catch {}
    if (raw === null) return clean(null);
    try { const v = JSON.parse(raw); if (!v || typeof v !== "object") throw 0; return clean(v); } catch { try { if (store.getItem(BROKEN) === null) store.setItem(BROKEN, raw); } catch {} return clean(null); }      // 読めない帳面は、別の名前でとっておく
  }
  function save(store, data) { try { const s = JSON.stringify({ ...data, v: 1 }); store.setItem(KEY, s); return store.getItem(KEY) === s; } catch { return false; } }
  /** 引っ越し先に同じ帳面があるとき：どちらの間取りと内装も残す（同じお部屋は、来たほう） */
  function merge(mine, theirs) { const a = clean(mine), b = clean(theirs); return { v: 1, cells: { ...a.cells, ...b.cells }, names: { ...a.names, ...b.names }, inside: { koron: { ...a.inside.koron, ...b.inside.koron }, deer: { ...a.inside.deer, ...b.inside.deer } } }; }

  /* ---------- 間取り ---------- */
  const at = c => c.x + "," + c.z, NEXT = [[1, 0], [-1, 0], [0, 1], [0, -1]], near = (a, b) => Math.abs(a.x - b.x) + Math.abs(a.z - b.z) === 1;
  function group(grid, from) { const seen = new Set([from]), q = [from]; while (q.length) { const a = q.pop(); for (const b in grid) if (!seen.has(b) && near(grid[a], grid[b])) { seen.add(b); q.push(b); } } return seen; }
  const joined = grid => { const k = Object.keys(grid); return !k.length || group(grid, k[0]).size === k.length; };
  /** くっつけられる空き（近い順ではなく、まわりを一周） */
  function free(grid) { const used = new Set(Object.values(grid).map(at)), o = new Map(); for (const c of Object.values(grid)) for (const [x, z] of NEXT) { const n = { x: c.x + x, z: c.z + z }; if (!used.has(at(n))) o.set(at(n), n); } return [...o.values()]; }
  const closest = (list, c) => list.reduce((a, b) => Math.hypot(b.x - c.x, b.z - c.z) < Math.hypot(a.x - c.x, a.z - c.z) - 1e-9 ? b : a);
  /** 新しいお部屋の、はじめの置き場所：おうちがなるべく小さくまとまる所 */
  function bestCell(grid) { const v = Object.values(grid), size = c => { const all = [...v, c], f = g => { const n = all.map(g); return Math.max(...n) - Math.min(...n); }; return f(q => q.x - q.z) * 1.1 + f(q => q.x + q.z) + Math.hypot(c.x - v[0].x, c.z - v[0].z) * .01; }; return free(grid).reduce((a, b) => size(b) < size(a) - 1e-9 ? b : a); }
  /** はじめの3部屋を先に確かめ、増やした部屋を足す。おかしい所だけを近い空きへ動かし、ほかは一切動かさない */
  function repair(base, extras) {
    const grid = {}, used = new Set(), late = []; let moved = false;
    const put = (id, c) => { grid[id] = c; used.add(at(c)); };
    for (const id of BASE) { const c = cell(base?.[id]); if (c && !used.has(at(c))) put(id, c); else late.push([id, c ?? { ...HOME[id] }, Boolean(base)]); }
    const seat = ([id, c, tell]) => { if (!Object.keys(grid).length) put(id, c); else { const n = used.has(at(c)) ? closest(free(grid), c) : c; put(id, { ...n, r: c.r }); } moved ||= tell; };
    late.sort((a, b) => (b[0] === "room") - (a[0] === "room")).forEach(seat);
    for (const [id, v] of Object.entries(extras ?? {})) { const c = cell(v); if (c && !used.has(at(c))) put(id, c); else seat([id, c ?? { x: grid.room.x, z: grid.room.z, r: 0 }, true]); }
    for (let i = 0; i < 40 && !joined(grid); i++) { const main = group(grid, "room"), out = Object.keys(grid).filter(k => !main.has(k)), body = Object.fromEntries([...main].map(k => [k, grid[k]])); let best = null; for (const k of out) { const rest = new Set(Object.entries(grid).filter(e => e[0] !== k).map(e => at(e[1]))), list = free(body).filter(c => !rest.has(at(c))); if (!list.length) continue; const c = closest(list, grid[k]), d = Math.hypot(c.x - grid[k].x, c.z - grid[k].z); if (!best || d < best.d) best = { k, c, d }; } if (!best) break; grid[best.k] = { ...best.c, r: grid[best.k].r }; moved = true; }
    return { grid, moved };
  }
  /** そのお部屋をしまっても、おうちが分かれないか */
  const canStore = (grid, id) => { const { [id]: _, ...rest } = grid; return Boolean(typeOf(id)) && !BASE.includes(id) && joined(rest); };
  return { KEY, MAIN, BACKUP, BROKEN, BASE, HOME, MAX, SLOTS, TYPES, GOODS, PLACES, WITH, PAPERS, INKS, FLOORS, PAINTS, ZONES, FLOOR_ZONES, DECOR, typeOf, line, newUid, owned, spent, clean, cleanInside, cleanDecor, nameText, backup, load, save, merge, joined, free, bestCell, repair, canStore };
});
