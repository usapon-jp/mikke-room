"use strict";

const paths = {
  music: '<path d="M9 17V6l10-2v11M9 9l10-2"/><ellipse cx="6" cy="17" rx="3" ry="2"/><ellipse cx="16" cy="15" rx="3" ry="2"/>',
  back: '<path d="m14.5 5.5-6.5 6.5 6.5 6.5"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5Zm9 9-9 5-9-5m18 4-9 5-9-5"/>',
  flip: '<path d="M12 3v18M9 12H3l3-3m-3 3 3 3m9-3h6l-3-3m3 3-3 3"/>',
  chat: '<path d="M20.5 11.5a7.5 7.5 0 0 1-7.5 7.5H9l-5 3 1.2-5.1A7.5 7.5 0 0 1 11 4h2a7.5 7.5 0 0 1 7.5 7.5Z"/><path d="M8 11.5h.1m3.85 0h.1m3.85 0h.1"/>',
  gift: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M3 10V7h18v3M12 7v14M12 7C8 7 6 6 7 4c1-2 5 0 5 3Zm0 0c4 0 6-1 5-3-1-2-5 0-5 3Z"/>',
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
  book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5M9 8h7m-7 4h5"/>',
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
const activityPoints = 1, watchRewardMinimum = 5 * minute;
const loginPoints = activityPoints, loginCardDays = 7;
const byId = id => document.getElementById(id);
const key = "mikke.prototype.v1";
const defaultRoomName = "ミッケのおへや";
const roomTextDuration = 3000;
const characterNames = { mikke: "白いミッケ", bunny: "ピンクのうさぎ", daikon: "大根", girl: "リボンの女の子", deer: "しか", mocchan: "もっちゃん" };
const roomPalettes = { beige: "ベージュ", blue: "ブルー", green: "グリーン" };
const roomThemes = { ...roomPalettes, lavender: "ラベンダー（元の色）" };
const roomAccentChoices = { match: "おへやに合わせる", ...roomPalettes, original: "元の色" };
const roomLayers = [
  { id: "rug", title: "ラグ", asset: "assets/room-rug.png" },
  { id: "table", title: "机", asset: "assets/room-table.png" },
];
const layerDefaults = {
  rug: { x: 50, y: 94 },
  table: { x: 26, y: 87 },
  "star-cushion": { x: 76, y: 90.5 },
};
const initialSettings = () => ({ mascot: "", name: "", room: "", introduced: false, daikonUnlocked: false, deerUnlocked: false, mocchanUnlocked: false, character: "mikke", roomTheme: "", layers: roomLayers.map(layer => layer.id), positions: {}, flipped: {} });
const initialShop = () => ({ owned: [], displayed: [] });
const shopGroups = {
  room: { label: "おへや", categories: [["small", "小物"], ["curtain", "カーテン"], ["furniture", "家具"]] },
  outfit: { label: "着せ替え", categories: [["ribbon", "リボン"], ["hat", "帽子"], ["neck", "首もと"]] },
  hako: { label: "箱庭", categories: [["wa", "和室とお正月"]] },
};
const goods = [
  { id: "trailing-plant", title: "つるの観葉植物", group: "room", category: "small", placement: "shelf", position: { x: 83, y: 26 }, price: 5, asset: "assets/shop-plant.png" },
  { id: "bunny-lamp", title: "うさぎライト", group: "room", category: "small", placement: "shelf", position: { x: 90, y: 34.4 }, price: 5, asset: "assets/shop-lamp.png" },
  { id: "shelf-books", title: "棚に飾る本", group: "room", category: "small", placement: "shelf", position: { x: 79, y: 34.4 }, price: 5, asset: "assets/shop-shelf-books.png" },
  { id: "dome-lamp", title: "ドームランプ", group: "room", category: "small", placement: "dresser-top", surfaceX: .18, position: { x: 65, y: 63 }, price: 10, asset: "assets/shop-dome-lamp.png" },
  { id: "candle", title: "ハートのキャンドル", group: "room", category: "small", placement: "dresser-top", surfaceX: .59, position: { x: 76, y: 63 }, price: 5, asset: "assets/shop-candle.png" },
  { id: "diffuser", title: "アロマディフューザー", group: "room", category: "small", placement: "dresser-top", surfaceX: .88, position: { x: 86, y: 63 }, price: 5, asset: "assets/shop-diffuser.png" },
  { id: "garland", title: "ガーランドライト", group: "room", category: "small", placement: "wall", position: { x: 50, y: 8 }, price: 10, asset: "assets/shop-garland.png" },
  { id: "hanging-vine", title: "壁のつる飾り", group: "room", category: "small", placement: "wall", position: { x: 15, y: 17.5 }, price: 5, asset: "assets/shop-hanging-vine.png" },
  { id: "wall-prints", title: "雲とうさぎのミニ写真", group: "room", category: "small", placement: "wall", position: { x: 87, y: 21 }, price: 5, asset: "assets/shop-wall-prints.png" },
  { id: "gingham-curtain", title: "チェックのカフェカーテン", group: "room", category: "curtain", placement: "window", position: { x: 17.3, y: 42.7 }, price: 10, asset: "assets/shop-cafe-curtain.png" },
  { id: "star-cushion", title: "星のクッション", group: "room", category: "furniture", price: 5, asset: "assets/shop-cushion.png" },
  { id: "rose-dresser", title: "引き出しのチェスト", group: "room", category: "furniture", placement: "floor", position: { x: 76, y: 66 }, price: 15, asset: "assets/shop-dresser.png" },
  { id: "pillow-set", title: "クッションとブランケット", group: "room", category: "furniture", placement: "floor", position: { x: 20, y: 73 }, price: 15, asset: "assets/shop-pillow-set.png" },
  { id: "bow-pillow", title: "リボンのクッション", group: "room", category: "furniture", placement: "floor", position: { x: 85, y: 76 }, price: 10, asset: "assets/shop-bow-pillow.png" },
  { id: "lavender-bow", title: "ラベンダーのリボン", group: "outfit", category: "ribbon", price: 10, asset: "assets/shop-bow.png" },
  { id: "nightcap", title: "ラベンダーのナイトキャップ", group: "outfit", category: "hat", price: 10, asset: "assets/shop-hat.png" },
  { id: "gingham-scarf", title: "いちご色のマフラー", group: "outfit", category: "neck", price: 10, asset: "assets/shop-scarf.png" },
];
// 箱庭の小物。ポイントも持ち物も、おへやの物と同じところで数える
const hakoGoods = [["zabuton", 5], ["andon", 10], ["kakejiku", 10], ["wagashi", 5], ["kagami", 10], ["kadomatsu", 10], ["shimenawa", 5]].map(([part, price], index) => ({ id: "hako-" + part, part, price, index, title: hakoniwaMode.extras[part], group: "hako", category: "wa" }));
const goodById = id => goods.find(item => item.id === id) ?? hakoGoods.find(item => item.id === id);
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
  settings: initialSettings(),
  shop: initialShop(),
  records: [], presetRun: null, stopwatch: null, routineRun: null, shownReward: null, startedDays: {},
  videos: [], stamps: {},
});
function migrateRoutineVideo(routine) {
  if (!routine?.video || !routine.steps.length) return;
  const step = routine.steps.find(item => item.name.includes("ストレッチ") && !item.video)
    ?? routine.steps.find(item => !item.video);
  if (!step) return;
  step.video = routine.video;
  delete routine.video;
}

// 動画ライブラリ: 一度登録した動画（端末の動画・リンク）を名前付きで取っておき、ほかの行動でも選べるようにする
function newLocalId() {
  return globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}
const videoTitleFromFile = name => String(name).replace(/\.[^.]+$/, "") || "動画";
// 削除とは別に、設定を同じIDのまましまえる。古いデータにはこの印がない。
const isArchived = item => item?.archived === true;
const activePresets = () => state.presets.filter(item => !isArchived(item));
const activeRoutines = () => state.routines.filter(item => !isArchived(item));
const selectedRoutine = id => activeRoutines().find(item => item.id === id);
function routinesWithRun(data = state) {
  return [...(data.routines ?? []), data.routineRun?.routine].filter(Boolean);
}
function ensureVideoLibrary(data) {
  data.videos ??= [];
  for (const step of routinesWithRun(data).flatMap(routine => routine.steps)) {
    const video = step.video;
    if (!video) continue;
    if (video.url) {
      let entry = data.videos.find(item => item.url === video.url);
      if (!entry) data.videos.push(entry = { id: video.id ?? newLocalId(), name: video.name, url: video.url, added: Date.now() });
      video.id = entry.id;
    } else if (video.id && !data.videos.some(item => item.id === video.id)) {
      data.videos.push({ id: video.id, name: videoTitleFromFile(video.name), added: Date.now() });
    }
    const entry = data.videos.find(item => item.id === video.id);
    if (entry) video.name = entry.name;
  }
}
// できたスタンプ: 日付ごとに「できたもの」を覚える。r:ルーティンID / s:行動の名前
function ensureStamps(data) {
  if (data.stamps) return;
  data.stamps = {};
  const add = (day, stampKey) => {
    const list = data.stamps[day] ??= [];
    if (!list.includes(stampKey)) list.push(stampKey);
  };
  for (const entry of data.records ?? []) {
    if (entry.type !== "routine") continue;
    const day = dateKey(entry.at);
    const routine = (data.routines ?? []).find(item => item.id === entry.routineId || item.name === entry.name);
    if (routine) add(day, `r:${routine.id}`);
    for (const step of entry.completedSteps ?? []) add(day, `s:${step.name.trim()}`);
  }
}

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (!saved) return initial();
    saved.routines?.forEach(migrateRoutineVideo);
    migrateRoutineVideo(saved.routineRun?.routine);
    ensureVideoLibrary(saved);
    ensureStamps(saved);
    if (!saved.kinds) {
      saved.kinds = {};
      for (const step of routinesWithRun(saved).flatMap(routine => routine.steps)) {
        if (step.kind && step.kind !== "none") saved.kinds[step.name.trim()] ??= step.kind;
      }
    }
    const owned = saved.shop?.owned ?? [];
    const displayed = (saved.shop?.displayed ?? [saved.shop?.furniture, saved.shop?.outfit]).filter(id => owned.includes(id));
    return { ...saved, settings: { ...initialSettings(), ...saved.settings }, shop: { owned, displayed } };
  }
  catch { return initial(); }
}
let state = load();
let syncRevision = state.watch?.stamp;
const ohagiRoom = {
  state:()=>state,
  colors:(root,accent)=>shopColors.apply(root,accent),
  decor(){
    const accent=roomAccent(), theme=roomTheme();
    const table=accent==='original'?undefined:'assets/room-table-'+accent+'.png';
    const layers=roomLayers.filter(x=>state.settings.layers.includes(x.id)).map(x=>
      furnitureLayer(x,'room-layer room-'+x.id,x.id==='table'?table:undefined)).join('')+
      displayedGoods("room").filter(x=>state.shop.owned.includes(x.id)).map(x=>
        furnitureLayer(x,'room-decoration room-good-'+x.id)).join('');
    return {theme,accent,layers};
  },
  position(root){
    const art=root.querySelector('.room-art'),fit=cafeCurtainFit(root);
    art.style.setProperty('--curtain-width',fit.width+'%');
    art.style.setProperty('--curtain-height',fit.height+'%');
    for(const el of root.querySelectorAll('[data-furniture]')){
      const id=el.dataset.furniture;
      if(!el.dataset.placement)continue;
      const point=layerPosition(id,root);
      setLayerPosition(el,boundFurniture(el,point.x,point.y,root));
    }
  },
  update(next) {
    const old=state;
    state={...state,watch:next.watch,records:next.records,stamps:next.stamps};
    state.watch.stamp=crypto.randomUUID();
    if(!save()){state=old;throw Error('記録を保存できません。別のタブを閉じて再読み込みしてください。');}
  },refresh:()=>render()
};
const routineVideoDrafts = new Map();
let timerMode = state.presetRun?.preset.id ?? (state.stopwatch ? "watch" : "five");
let page = state.presetRun || state.stopwatch ? "timer" : state.routineRun ? "routine" : "home";
// きなこのおへやの下のボタンから「?page=timer」などで来たときは、その画面を開く（実行中の計測があればそちらを優先）
const askedPage = new URLSearchParams(location.search).get("page");
if (page === "home" && menus.some(([id]) => id === askedPage)) page = askedPage;
let shopReturn = "home";
let shopGroup = "room";
const shopCategories = { room: "small", outfit: "ribbon", hako: "wa" };
let routineChoice = state.routineRun?.routine.id ?? activeRoutines()[0]?.id;
let cheering = false;
let deerAwakeUntil = 0, deerAwakeTimeout;
const deerAwakeMs = 2000;
// 寝そべりの鹿は、ふだんじっとしていて、ときどきパチクリ・ポリポリ・足をプラプラする。
// コマ番号は assets/deer-gif-lying.png（8列×4段）の並び。0 がじっとしているコマ。
const deerClips = {
  blink: [30, 31, 31, 30],
  scratch: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
  legs: [11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29]
};
const deerTimeline = ["blink", "scratch", "blink", "legs", "blink", "blink", "scratch", "legs"].flatMap(name =>
  [...Array(40 + Math.floor(Math.random() * 50)).fill(0), ...deerClips[name]]);  // 1コマ0.1秒、合間は4〜9秒じっと
const deerStill = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
const deerLyingFrame = () => deerStill ? 0 : deerTimeline[Math.floor(Date.now() / 100) % deerTimeline.length];
const deerLyingPos = (frame = deerLyingFrame()) => `${(frame % 8) / 7 * 100}% ${Math.floor(frame / 8) / 3 * 100}%`;
let deerShownFrame = -1;
setInterval(() => {
  const frame = deerLyingFrame();
  if (frame === deerShownFrame) return;
  deerShownFrame = frame;
  const pos = deerLyingPos(frame);
  document.querySelectorAll(".deer-anim-lying").forEach(el => { el.style.backgroundPosition = pos; });
}, 100);
let cheerTimeout;
let greeting = "";
let storageAvailable = true;
let roomIntroUntil = Date.now() + roomTextDuration;
let roomMessageUntil = roomIntroUntil;
let decorating = false;
let selectedFurniture;
let ignoreGreetUntil = 0;
const roomView = { scale: 1, x: 0, y: 0 };
const roomPointers = new Map();
let roomGesture;
let furnitureDrag;
const mikkePosition = { x: 52.5, y: 85 };
let followTimeout;

function save() {
  try {
    const previous=localStorage.getItem(key);
    if ((syncRevision || previous?.includes('"watch":{')) && JSON.parse(previous)?.watch?.stamp!==syncRevision)
      throw Error("watch state changed");
    localStorage.setItem(key, JSON.stringify(state));
    syncRevision=state.watch?.stamp;
    storageAvailable = true;
    usaponRoom.updateNotifications(activeRoutines());
    return true;
  }
  catch {
    storageAvailable = false;
    byId("announcer").textContent = "端末への保存ができません。この画面を閉じると記録が消えます。";
    const warning = byId("storage-warning");
    if (warning) warning.hidden = false;
    return false;
  }
}
// きなこのおへやの合言葉（公開ページなので鍵ではなく「目隠し」。中身はGoogleログインで守る）
const kinakoCodeHash = "4bda2af9";
const codeHash = text => { let h = 0x811c9dc5; for (const c of text) { h ^= c.codePointAt(0); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(16); };
const isKinakoCode = code => Boolean(code) && codeHash(code) === kinakoCodeHash;
const isJukenCode = code => code === "じゅけん" || code === "ジュケン" || code === "受験";
// 受験生モードは合言葉「じゅけん」を入れた端末だけ選べる（前にオンにしていた端末はそのまま）
const jukenUnlocked = () => Boolean(state.settings.jukenUnlocked || state.settings.jukenMode);
const uid = () => globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
const escape = value => String(value).replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);
const mascotName = () => selectedCharacter() === "mocchan" ? "もっちゃん" : state.settings.mascot || "ミッケ";
const availableCharacters = () => Object.keys(characterNames).filter(id =>
  (id !== "daikon" || state.settings.daikonUnlocked) && (id !== "deer" || state.settings.deerUnlocked) &&
  (id !== "mocchan" || state.settings.mocchanUnlocked));
const selectedCharacter = () => availableCharacters().includes(state.settings.character) ? state.settings.character : "mikke";
const isDaikon = () => selectedCharacter() === "daikon";
const roomTheme = () => Object.hasOwn(roomThemes, state.settings.roomTheme) ? state.settings.roomTheme : isDaikon() ? "green" : "beige";
const roomAccentChoice = () => Object.hasOwn(roomAccentChoices, state.settings.roomAccent) ? state.settings.roomAccent : "match";
const roomAccent = () => {
  const choice = roomAccentChoice();
  if (choice !== "match") return choice;
  const theme = roomTheme();
  return Object.hasOwn(roomPalettes, theme) ? theme : "original";
};
const roomNameFor = mascot => mascot ? `${mascot}のおへや` : defaultRoomName;
const roomName = () => state.settings.room || roomNameFor(state.settings.mascot);
const pointTotal = () => state.records.reduce((sum, record) => sum + (record.points || 0), 0);
const pointBalance = () => pointTotal() - [...goods, ...hakoGoods].reduce((used, item) => used + (state.shop.owned.includes(item.id) ? item.price : 0), 0);
const displayedGoods = group => goods.filter(item => item.group === group && state.shop.displayed.includes(item.id));
const limit = (number, min, max) => Math.max(min, Math.min(number, max));
function layerPosition(id, room) {
  const saved = state.settings.positions[id];
  const item = goodById(id);
  if (room && item?.placement === "window") return cafeCurtainFit(room).anchor;
  if (room && item?.placement === "dresser-top") {
    const surface = dresserSurface(room);
    if (surface) {
      const fraction = saved?.surfaceX ?? item.surfaceX;
      return { x: surface.left + fraction * (surface.right - surface.left), y: surface.y };
    }
  }
  if (saved && "x" in saved) return saved;
  if (room && ["shelf", "wall"].includes(item?.placement)) {
    return roomPicturePoint(room, item.position.x, item.position.y);
  }
  return layerDefaults[id] ?? item.position;
}
function setLayerPosition(element, point) {
  element.style.setProperty("--layer-x", `${point.x}%`);
  element.style.setProperty("--layer-y", `${point.y}%`);
  if (element.dataset.furniture === "star-cushion") {
    const seatedMascot = element.parentElement?.querySelector(".mascot.is-seated");
    if (seatedMascot) setLayerPosition(seatedMascot, point);
  }
}
function furnitureLayer(item, className, asset = item.asset) {
  const position = layerPosition(item.id);
  const selected = decorating && selectedFurniture === item.id;
  return `<img class="${className}${selected ? " selected" : ""}" src="${asset}" alt="${item.title}" data-furniture="${item.id}"${item.group === "room" ? ` data-shop-color="${item.id}"` : ""}${item.placement ? ` data-placement="${item.placement}"` : ""}
    style="--layer-x:${position.x}%;--layer-y:${position.y}%;--layer-flip:${state.settings.flipped[item.id] ? -1 : 1}" draggable="false" ${decorating ? 'tabindex="0"' : ""}>`;
}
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
  `<div class="page-banner"><h1>${title}</h1><p>${label}</p>${mood || selectedCharacter() !== "mikke" || hakoniwaMode.color() !== "white" ? mikkeButton(mood || "ready") : '<img class="banner-art" src="assets/mikke.png" alt="">'}</div>`;
function mikke(alt, resting = false, seated = false) {
  const character = selectedCharacter();
  if (character === "mocchan") {
    return `<span class="mikke-sprite mocchan-sprite"><img class="mikke-body" src="assets/mocchan-room.svg?v=shine-1" alt="${alt}" width="160" height="160"></span>`;
  }
  if (character === "girl") {
    return `<span class="mikke-sprite girl-sprite"><img class="mikke-body" src="assets/girl-${seated ? "seated" : "standing"}.png" alt="${alt}"></span>`;
  }
  const outfit = displayedGoods("outfit").map(item => `<img class="mikke-outfit mikke-outfit-${item.category}" src="${item.asset}" alt="${item.title}">`).join("");
  if (character === "bunny") {
    return `<span class="mikke-sprite bunny-sprite${resting ? " bunny-resting" : ""}">
      <img class="mikke-body" src="assets/bunny-body.png" alt="${alt}" width="442" height="560">
      <span class="bunny-lids" aria-hidden="true"></span>${outfit}
    </span>`;
  }
  if (character === "deer") {
    if (resting) return `<span class="mikke-sprite deer-sprite deer-resting"><img class="mikke-body" src="assets/deer-gif-resting.png" alt="${alt}" width="284" height="240"></span>`;
    // ふだんは寝そべり（GIFのコマを並べた絵を、ときどきだけ動かす）。つつくと立ち姿（deer-awake）に2秒だけ切り替わる
    return `<span class="mikke-sprite deer-sprite">
      <span class="deer-lying"><span class="deer-anim deer-anim-lying" role="img" aria-label="${alt}" style="background-position: ${deerLyingPos()}"></span>${outfit}</span>
      <span class="deer-standing"><span class="deer-anim deer-anim-standing"></span>${outfit}</span>
    </span>`;
  }
  const daikon = character === "daikon";
  const tint = character === "mikke" ? hakoniwaMode.color() : "white";   // 箱庭でえらんだ色と、おそろいにする
  return `<span class="mikke-sprite">
  <img class="mikke-body${daikon ? " daikon-body" : ""}" src="assets/${tint === "white" ? character : `mochi-${tint}`}-body.png" alt="${alt}" width="500" height="${daikon ? 425 : 418}">
  ${daikon ? '<img class="daikon-hand" src="assets/daikon-hand.png" alt="">' : ""}
  <img class="mikke-expression mikke-neutral" src="assets/${character}-${resting ? daikon ? "blink" : "sleepy" : "neutral"}.png" alt="">
  ${resting ? "" : `<img class="mikke-expression mikke-blink" src="assets/${character}-blink.png" alt="">`}
  ${resting && !daikon && tint === "white"
    ? '<img class="mikke-expression mikke-reaction mikke-side-eye" src="assets/mikke-side-eye.png" alt="">'
    : `<img class="mikke-expression mikke-reaction" src="assets/${character}-happy.png" alt="">`}
  ${outfit}
</span>`;
}
const mikkeButton = mood => button("poke-mikke", mikke("", mood === "sleepy"), "mikke-button", "",
  `data-mood="${mood}" aria-label="${mood === "sleepy" ? "眠そうな" : ""}${escape(mascotName())}をつつく"`);
const sessionActive = tab => tab === "timer" ? Boolean(state.presetRun || state.stopwatch) : tab === "routine" && Boolean(state.routineRun);
const dial = (id, valueId, label, companion = "") =>
  `<div class="clock-dial" id="${id}"><div class="clock-inner">${companion}<strong id="${valueId}" role="timer"></strong><span id="${id}-label">${label}</span></div></div>`;
const restLabel = preset => `${preset.work}分${preset.rest ? ` ＋ 休憩 ${preset.rest}分` : ""}`;
const lastFocus = () => state.records.filter(record => record.type === "focus" && !record.manualRecovered).at(-1);
const timerLeft = (run, now) => run?.paused ?? ((run?.end ?? now) - now);
const focusBonus = extra => Math.floor(Math.max(0, extra) / (5 * minute));
let timerTone;
function unlockPomodoroSound() {
  try {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (Audio) {
      timerTone ??= new Audio();
      timerTone.resume().catch(() => {});
    }
  } catch {}
}
function playPomodoroTone(restEnded) {
  if (timerTone?.state !== "running" || document.visibilityState !== "visible") return;
  const start = timerTone.currentTime;
  (restEnded ? [659, 523] : [523, 659, 784]).forEach((frequency, i) => {
    const t = start + i * 0.15;
    const tone = timerTone.createOscillator(), volume = timerTone.createGain();
    tone.frequency.value = frequency;
    volume.gain.setValueAtTime(0.001, t);
    volume.gain.linearRampToValueAtTime(0.12, t + 0.02);
    volume.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
    tone.connect(volume);
    volume.connect(timerTone.destination);
    tone.start(t);
    tone.stop(t + 0.22);
    tone.onended = () => { tone.disconnect(); volume.disconnect(); };
  });
}
function pomodoroAlert(restEnded, late) {
  const message = restEnded ? "休憩おしまい。" : "集中時間になったよ。続けても、休憩に入っても大丈夫。";
  byId("announcer").textContent = message;
  if (late > 15000) return;
  if (usaponRoom.active()) usaponRoom.send("notify", {title:"ポモドーロ", body:message, route:"timer"})
    .catch(() => playPomodoroTone(restEnded));
  else playPomodoroTone(restEnded);
}
function finishFocus(now) {
  const run = state.presetRun;
  if (run?.phase !== "work" || timerLeft(run, now) > 0) return false;
  const extra = Math.max(0, -timerLeft(run, now)), bonus = focusBonus(extra);
  if (run.preset.rest && !run.targetReached) pomodoroAlert(false, extra);
  record({ id: run.id, type:"focus", name:run.preset.name, at:now,
    duration:run.span + extra, points:activityPoints + bonus, bonus });
  if (run.preset.rest) {
    const span = run.preset.rest * minute;
    state.presetRun = { ...run, phase:"rest", end:now + span, span, paused:null };
  } else state.presetRun = null;
  syncSessionBgm();
  return true;
}
const watchTime = (watch, now) => (watch?.elapsed ?? 0) + (watch?.since == null ? 0 : Math.max(0, now - watch.since));

function record(entry) {
  if (state.records.some(item => item.id === entry.id)) return;
  const profile = ["routine", "focus", "watch"].includes(entry.type) ? usaponRoom.profile() : null;
  state.records.push(profile ? { ...entry, profile } : entry);
}
const loginId = at => `login-bonus:${dateKey(at)}`;
const loginClaimed = (at, records = state.records) => records.some(item => item.id === loginId(at));
const agentMenu = () => Boolean(state.settings.kinakoUnlocked && state.settings.kinakoMode);
let loginBonusOffered = false;
function showLoginBonus({ automatic = false, stamped = false } = {}) {
  const dialog = byId("login-bonus");
  const now = Date.now();
  const claimed = loginClaimed(now);
  if (automatic) {
    if (loginBonusOffered || claimed || !state.settings.introduced || !storageAvailable || page !== "home" ||
        document.hidden || document.querySelector("dialog[open], .k-sheet.is-open, #k-chat.is-open, #k-drawer.is-open")) return;
    loginBonusOffered = true;
  }
  const count = state.records.filter(item => item.type === "login-bonus").length;
  const filled = claimed && count ? (count - 1) % loginCardDays + 1 : count % loginCardDays;
  const next = Math.min(loginCardDays, filled + (claimed ? 0 : 1));
  const days = Array.from({ length: loginCardDays }, (_, index) => {
    const day = index + 1;
    return `<li class="${day <= filled ? "is-stamped" : ""}${day === next ? " is-today" : ""}${stamped && day === next ? " stamp-pop" : ""}">
      <small>${day}日め</small><span aria-hidden="true">${day <= filled ? '<img src="assets/mikke-face-icon2-180.png" alt="">' : icon(day === loginCardDays ? "gift" : "star")}</span>
      <span class="sr-only">${day <= filled ? "受け取り済み" : "まだ"}</span><b>＋${loginPoints} pt</b></li>`;
  }).join("");
  dialog.innerHTML = `<h2 id="login-title">ログインボーナス</h2>
    <p>${stamped ? "ぺたっ！ ポイントをもらったよ" : claimed ? "きょうは受け取ったよ" : "きょうも来てくれてありがとう！"}</p>
    <ol class="login-stamps" aria-label="7日分のスタンプ">${days}</ol>
    <p class="login-balance">${icon("star")} 使えるポイント <strong>${pointBalance()} pt</strong></p>
    <div class="actions">${claimed
      ? button("login-close", "とじる", "primary")
      : button("login-claim", `＋${loginPoints} pt うけとる`, "primary", "gift") + button("login-close", "あとで", "plain")}</div>`;
  if (!dialog.open) dialog.showModal();
}
async function claimLoginBonus() {
  const claim = () => {
    const now = Date.now();
    const stored = load();
    if (loginClaimed(now, stored.records) || loginClaimed(now)) {
      if (loginClaimed(now, stored.records)) { state = stored; syncRevision=state.watch?.stamp; }
      render();
      showLoginBonus();
      return;
    }
    // One record stores both the stamp and its points, so neither can be awarded alone.
    state = stored;syncRevision=state.watch?.stamp;
    if (!Array.isArray(state.records)) return;
    const id = loginId(now);
    record({ id, type: "login-bonus", name: "ログインボーナス", at: now, points: loginPoints });
    if (!save()) {
      state.records = state.records.filter(item => item.id !== id);
      byId("login-bonus").querySelector("p").textContent = "端末に保存できません。もう一度お試しください。";
      return;
    }
    render();
    showLoginBonus({ stamped: true });
    byId("login-bonus").querySelector('[data-action="login-close"]')?.focus();
    byId("announcer").textContent = `ログインボーナス、${loginPoints}ポイント！`;
  };
  if (navigator.locks?.request) await navigator.locks.request("mikke-room-login-bonus", claim);
  else claim();
}
const routineStampKey = id => `r:${id}`;
const stepStampKey = name => `s:${String(name).trim()}`;
const hasStamp = (day, stampKey) => Boolean(state.stamps?.[day]?.includes(stampKey));
function addStamp(day, stampKey) {
  state.stamps ??= {};
  const list = state.stamps[day] ??= [];
  if (list.includes(stampKey)) return false;
  list.push(stampKey);
  return true;
}
function removeStamp(day, stampKey) {
  const list = state.stamps?.[day];
  if (!list) return;
  state.stamps[day] = list.filter(item => item !== stampKey);
  if (!state.stamps[day].length) delete state.stamps[day];
}
// きょうを最後にした7日分（古い順）
function recentDays(now = Date.now(), count = 7) {
  const today = new Date(now);
  return Array.from({ length: count }, (_, index) => {
    const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() - (count - 1 - index), 12);
    return { key: dateKey(date), date, offset: count - 1 - index };
  });
}
function stampStreak(stampKey, now = Date.now()) {
  const today = new Date(now);
  let streak = 0;
  for (let back = hasStamp(dateKey(now), stampKey) ? 0 : 1; back < 400; back++) {
    if (!hasStamp(dateKey(new Date(today.getFullYear(), today.getMonth(), today.getDate() - back, 12)), stampKey)) break;
    streak++;
  }
  return streak;
}
// 見出しのスタンプで仕分け: 😊習慣（ハビットトラッカーへ）／✅ToDo・❤️やりたいこと（きょうの記録へ）
const stepKinds = {
  none: { stamp: "◯", label: "なし" },
  habit: { stamp: "😊", label: "習慣" },
  todo: { stamp: "✅", label: "ToDo" },
  wish: { stamp: "❤️", label: "やりたいこと" },
};
const kindStampImage = kind => kind === "none" ? '<span class="kind-stamp-none" aria-hidden="true"></span>' :
  `<img class="kind-stamp-img" src="assets/stamp-${kind}.png" alt="" width="72" height="72" draggable="false">`;
const nextStepKind = { none: "habit", habit: "todo", todo: "wish", wish: "none" };
// 何も付いていない行動は「なし（◯）」。習慣にしたものだけハビットトラッカーに入る
// 仕分けは行動の名前ごとに覚える（ルーティンを消しても、同じ名前で作り直しても引き継がれる）
const stepKindOf = step => {
  const saved = state.kinds?.[step?.name?.trim()];
  if (Object.hasOwn(stepKinds, saved)) return saved;
  return Object.hasOwn(stepKinds, step?.kind) ? step.kind : "none";
};
function rememberKind(name, kind) {
  state.kinds ??= {};
  if (!name) return;
  if (kind === "none" || !kind) delete state.kinds[name];
  else state.kinds[name] = kind;
}
// いまのルーティンにある名前と、最近スタンプが付いた名前（ルーティンを消しても記録は見えるように）
function namesOfKind(kind, dayKeys) {
  const names = new Set(activeRoutines().flatMap(routine => uniqueStepNames(routine, kind)));
  for (const [name, saved] of Object.entries(state.kinds ?? {})) {
    if (saved === kind && dayKeys.some(day => hasStamp(day, stepStampKey(name)))) names.add(name);
  }
  return [...names];
}
// 名前の頭に 😊 ✅ ❤️ を書いたら、それを仕分けのスタンプとして使う
function splitKindStamp(name) {
  const match = String(name).match(/^\s*(😊|☺️?|✅|✔️?|❤️?|♥️?|💗|💕)\s*/u);
  if (!match) return { name: String(name).trim() };
  const stamp = match[1];
  const kind = /✅|✔/u.test(stamp) ? "todo" : /😊|☺/u.test(stamp) ? "habit" : "wish";
  return { name: String(name).slice(match[0].length).trim(), kind };
}
const uniqueStepNames = (routine, kind) => [...new Set(routine.steps
  .filter(step => !kind || stepKindOf(step) === kind)
  .map(step => step.name.trim()).filter(Boolean))];
const kindOfName = name => stepKindOf(routinesWithRun().flatMap(routine => routine.steps).find(step => step.name.trim() === name) ?? { name });
function setStepKind(name, kind) {
  rememberKind(name, kind);
  for (const routine of routinesWithRun()) {
    for (const step of routine.steps) {
      if (step.name.trim() !== name) continue;
      if (kind === "none") delete step.kind;
      else step.kind = kind;
    }
  }
}
function kindStampButton(name, kind = kindOfName(name)) {
  const info = stepKinds[kind];
  const next = stepKinds[nextStepKind[kind]];
  return `<button type="button" class="kind-stamp kind-${kind}" data-action="cycle-step-kind" data-id="${escape(name)}"
    aria-label="${escape(name)}は${info.label}。押すと${next.label}にします" title="${info.label}（押すと${next.label}）">${kindStampImage(kind)}</button>`;
}
// 「このルーティンができた」を手で付ける／外す（実行しなくても記録できる）
function toggleRoutineDone(routine, dayDate) {
  const day = dateKey(dayDate);
  const stampKey = routineStampKey(routine.id);
  if (hasStamp(day, stampKey)) {
    removeStamp(day, stampKey);
    const manual = state.records.find(entry => entry.manual && entry.routineId === routine.id && dateKey(entry.at) === day);
    if (manual) {
      // ほかの「できた」ルーティンにも同じ行動があれば、そのスタンプは残す
      const stillDone = new Set(state.routines.filter(item => item.id !== routine.id && hasStamp(day, routineStampKey(item.id)))
        .flatMap(item => uniqueStepNames(item)));
      for (const entry of state.records) {
        if (entry.type === "routine" && !entry.manual && dateKey(entry.at) === day) entry.completedSteps?.forEach(step => stillDone.add(step.name.trim()));
      }
      for (const name of manual.stamped ?? []) if (!stillDone.has(name)) removeStamp(day, stepStampKey(name));
      state.records = state.records.filter(entry => entry !== manual);
    }
    return false;
  }
  addStamp(day, stampKey);
  const stamped = uniqueStepNames(routine).filter(name => addStamp(day, stepStampKey(name)));
  const isToday = day === dateKey(Date.now());
  record({ id: uid(), type: "routine", manual: true, routineId: routine.id, name: routine.name,
    at: isToday ? Date.now() : dayDate.getTime(), steps: routine.steps.length, stamped });
  return true;
}
function startPreset(preset, now) {
  if (!preset || isArchived(preset) || state.presetRun || state.stopwatch) return;
  const span = preset.work * minute;
  state.presetRun = { id: uid(), preset: { ...preset }, phase: "work", span, end: now + span, paused: null };
  if (preset.rest) unlockPomodoroSound();
  navigate("timer");
}
function startRoutine(routine, now) {
  if (!routine || isArchived(routine) || state.routineRun) return;
  routineChoice = routine.id;
  state.routineRun = { id: uid(), routine, index: 0, started: now, end: now + routine.steps[0].minutes * minute };
  state.startedDays[routine.id] = dateKey(now);
  delete state.routineReminders?.[routine.id];
  syncSessionBgm();
}
function clearRoutineRun() {
  const routine = state.routineRun?.routine;
  state.routineRun = null;
  if (byId("editor").open && byId("routine-cancel-warning")) byId("editor").close();
  syncSessionBgm();
  removeUnusedRoutineVideos(routine);
}

// ライブラリの名前を、その動画を使っているすべての行動へ反映する
function syncVideoNames() {
  for (const step of routinesWithRun().flatMap(routine => routine.steps)) {
    const entry = step.video && state.videos?.find(video => video.id === step.video.id);
    if (entry) step.video.name = entry.name;
  }
}
function deleteLibraryVideo(id) {
  const entry = state.videos?.find(video => video.id === id);
  if (!entry) return;
  state.videos = state.videos.filter(video => video !== entry);
  for (const step of routinesWithRun().flatMap(routine => routine.steps)) {
    if (step.video?.id === id) delete step.video;
  }
  if (!entry.url) routineVideos.remove(id).catch(() => {});
}
function removeUnusedRoutineVideos(routine) {
  const current = [...state.routines, state.routineRun?.routine].filter(Boolean);
  const ids = new Set(current.flatMap(item => item.steps.map(step => step.video?.id)));
  for (const step of routine?.steps ?? []) {
    const id = step.video?.id;
    if (id && !ids.has(id) && !state.videos?.some(video => video.id === id)) routineVideos.remove(id).catch(() => {});
  }
}

const stepAuto = run => run.stepAuto ?? run.routine.steps[run.index].auto;
function nextRoutineStepIndex(run, after = run.index) {
  let index = after + 1;
  while (run.skipped?.includes(index)) index += 1;
  return index;
}

function upcomingRoutineSteps(run) {
  const steps = run.routine.steps;
  const upcoming = [];
  for (let index = nextRoutineStepIndex(run); index < steps.length; index = nextRoutineStepIndex(run, index)) {
    upcoming.push({ step: steps[index], index });
  }
  return upcoming;
}

function advanceStep(now, skip = false) {
  const run = state.routineRun;
  const completed = run.routine.steps[run.index];
  if (skip) {
    (run.skipped ??= []).push(run.index);
  } else {
    if (run.end == null) return;
    const planned = completed.minutes * minute;
    const duration = Math.max(0, now - (run.end - planned));
    (run.completedSteps ??= []).push({ name: completed.name, duration, planned });
    addStamp(dateKey(now), stepStampKey(completed.name));
  }

  run.index = nextRoutineStepIndex(run);
  delete run.stepAuto;
  const step = run.routine.steps[run.index];
  if (step) {
    run.end = step.video ? null : now + step.minutes * minute;
    syncSessionBgm();
    if (skip) byId("announcer").textContent = `${completed.name}を今回だけ飛ばしました。`;
    return;
  }

  const steps = run.routine.steps.length - (run.skipped?.length ?? 0);
  if (steps) {
    const completedSteps = run.completedSteps;
    if (run.completedSteps?.length) addStamp(dateKey(now), routineStampKey(run.routine.id));
    record({
      id: run.id, type: "routine", routineId: run.routine.id, name: run.routine.name, at: now, steps,
      duration: completedSteps?.reduce((sum, step) => sum + step.duration, 0),
      completedSteps,
      ...((run.skipped?.length ?? 0) === 0 && completedSteps?.length === run.routine.steps.length ? { points: activityPoints } : {}),
    });
  }
  clearRoutineRun();
  byId("announcer").textContent = !skip ? "ルーティンを完了しました。" :
    steps ? "最後の行動を飛ばし、ここまでの実績を記録しました。" : "ルーティンのすべての行動を飛ばしました。";
}

function confirmRoutineCancel(run) {
  const editor = byId("editor");
  if (editor.open) return;
  editor.innerHTML = `<h2 id="editor-title">セットを中止しますか？</h2>
    <p id="routine-cancel-warning" class="name-intro">今回ここまでにかかった時間と、完了した行動の実績は記録に残りません。</p>
    <div class="actions routine-cancel-actions">
      ${button("close-editor", "続ける", "primary", "", "autofocus")}
      ${button("confirm-cancel-routine", "記録せず中止", "plain", "", `data-id="${escape(run.id)}"`)}
    </div>`;
  editor.showModal();
}

function routineReminder(now) {
  return activeRoutines().find(routine => routine.steps[0].video &&
    state.routineReminders?.[routine.id] === dateKey(now));
}

function routineVideoUrl(value) {
  try {
    const url = new URL(value);
    if (["https:", "http:"].includes(url.protocol) && !url.username && !url.password) return url;
  } catch {
    // Incomplete links stay in the editor for correction.
  }
  return null;
}

function openRoutineVideoLink(video) {
  const url = routineVideoUrl(video.url);
  if (!url) return false;
  if (usaponRoom.active()) {
    if (url.protocol !== "https:") return false;
    usaponRoom.send("openVideo", {url:url.href}).catch(() => { byId("announcer").textContent = "動画のリンクを開けませんでした。"; });
  } else window.open(url.href, "_blank", "noopener,noreferrer");
  return true;
}

function renderRoutineReminder(now) {
  const routine = routineReminder(now);
  const waiting = Boolean(state.routineRun);
  if (!routine) return "";
  return `<section class="card routine-reminder" aria-label="ルーティンのお知らせ">
    <h2>${escape(routine.name)}の時間です</h2>
    ${waiting ? '<p class="hint">実行中のルーティンが終わると開始できます。</p>' : ""}
    <div class="actions">${button("start-routine", routine.steps[0].video.url ? "動画を開いて始める" : "動画を見て始める", "primary", "play", `data-id="${escape(routine.id)}" ${waiting ? "disabled" : ""}`)}
    ${button("dismiss-routine-reminder", "閉じる", "plain", "", `data-id="${escape(routine.id)}"`)}</div>
  </section>`;
}

// 動画を横向きの全画面で見る。Androidは横向きに固定、iPhoneは本体の全画面プレーヤー（端末を横にすると横向き）
async function routineVideoFullscreen(video) {
  try {
    if (video.requestFullscreen) await video.requestFullscreen({ navigationUI: "hide" });
    else if (video.webkitEnterFullscreen) {
      video.webkitEnterFullscreen();
      return;
    } else return;
    await screen.orientation?.lock?.("landscape");
  } catch {}
}
document.addEventListener("fullscreenchange", () => {
  if (!document.fullscreenElement) {
    try { screen.orientation?.unlock?.(); } catch {}
  }
});
async function playRoutineVideo(step, onPlaying) {
  const dialog = byId("routine-player");
  if (dialog.open) return;
  const video = dialog.querySelector("video");
  const status = byId("routine-player-status");
  byId("routine-player-title").textContent = step.name;
  status.textContent = "動画を読み込んでいます…";
  dialog.showModal();
  syncSessionBgm();
  const attempt = new AbortController();
  let videoURL;
  dialog.addEventListener("close", () => {
    attempt.abort();
    video.pause();
    video.removeAttribute("src");
    video.load();
    video.hidden = true;
    byId("routine-player-fullscreen").hidden = true;
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    if (videoURL) URL.revokeObjectURL(videoURL);
    syncSessionBgm();
    render();
    showReward();
  }, { once: true });

  try {
    const file = await routineVideos.get(step.video.id);
    if (!dialog.open || attempt.signal.aborted) return;
    if (!file) throw new Error("Video missing");
    videoURL = URL.createObjectURL(file);
    video.hidden = false;
    video.src = videoURL;
    const fullscreen = byId("routine-player-fullscreen");
    fullscreen.hidden = !(video.requestFullscreen || video.webkitEnterFullscreen);
    fullscreen.addEventListener("click", () => routineVideoFullscreen(video), { signal: attempt.signal });
    video.addEventListener("error", () => {
      status.textContent = "この動画を再生できません。編集画面から別の動画に入れ替えてください。";
    }, { signal: attempt.signal });
    video.addEventListener("playing", () => {
      status.textContent = "";
      onPlaying?.();
    }, { once: true, signal: attempt.signal });
    await video.play();
  } catch (error) {
    if (!dialog.open || attempt.signal.aborted) return;
    status.textContent = error.name === "NotAllowedError"
      ? "動画の再生ボタンを押してください。"
      : "この動画を再生できません。編集画面から別の動画に入れ替えてください。";
  }
}

async function showRoutineNotification(body, tag) {
  if (usaponRoom.active()) return usaponRoom.send("notify", { title: "うさぽんルーム", body, route: "routine" });
  await navigator.serviceWorker.register("./routine-notifications.js");
  const registration = await navigator.serviceWorker.ready;
  await registration.showNotification("うさぽんルーム", { body, tag });
}

window.usaponRoomSchedule = (force=false) => usaponRoom.updateNotifications(activeRoutines(),force);

function notifyScheduledRoutine(routine, day) {
  if (usaponRoom.nativeSchedules(routine)) return;
  if (!usaponRoom.active() && (globalThis.Notification?.permission !== "granted" || !navigator.serviceWorker)) return;
  showRoutineNotification(`${routine.name}の時間です。`, `routine-${routine.id}-${day}`).catch(() => {});
}

async function testRoutineNotification(status, trigger) {
  if (usaponRoom.active()) {
    try { await showRoutineNotification("ルーティンのテスト通知だよ。","routine-test"); status.textContent = "アプリにテスト通知を出しました。"; usaponRoom.updateNotifications(activeRoutines(),true); }
    catch { status.textContent = "スマホの通知の許可を確認してね。"; }
    return;
  }
  if (!globalThis.Notification || !navigator.serviceWorker) {
    status.textContent = "通知に対応したブラウザで公開版を開いてください。";
    return;
  }
  trigger.disabled = true;
  try {
    const permission = Notification.permission === "granted" ? "granted" : await Notification.requestPermission();
    if (permission !== "granted") {
      status.textContent = "ブラウザのサイト設定で通知を許可してください。";
      return;
    }
    await showRoutineNotification("腕時計への転送を確認するためのテスト通知です。", "routine-test");
    status.textContent = "スマホにテスト通知を送りました。腕時計にも届くか確認してください。";
  } catch {
    status.textContent = "通知を送れませんでした。スマホとブラウザの通知設定を確認してください。";
  } finally {
    trigger.disabled = false;
  }
}

function reconcile(now) {
  let changed = false;
  const run = state.presetRun;
  if (run && run.paused == null && now >= run.end) {
    if (run.phase === "work" && !run.targetReached) {
      run.targetReached = true;
      if (run.preset.rest) pomodoroAlert(false, now - run.end);
      changed = true;
    } else if (run.phase === "rest") {
      state.presetRun = null;
      pomodoroAlert(true, now - run.end);
      changed = true;
    }
  }
  while (state.routineRun?.end != null && now >= state.routineRun.end && stepAuto(state.routineRun)) {
    advanceStep(state.routineRun.end);
    changed = true;
  }
  const today = new Date(now);
  const weekday = (today.getDay() + 6) % 7;
  const time = localClockTime(today);
  const day = dateKey(now);
  for (const [id, reminderDay] of Object.entries(state.routineReminders ?? {})) {
    if (reminderDay === day) continue;
    delete state.routineReminders[id];
    changed = true;
  }
  if (document.visibilityState === "visible") {
    const scheduled = activeRoutines().filter(routine => routine.scheduled && routine.time === time &&
      routine.days.includes(weekday) && state.startedDays[routine.id] !== day);
    const videoRoutines = scheduled.filter(routine => routine.steps[0].video);
    if (videoRoutines.length) {
      state.routineReminders ??= {};
      for (const routine of videoRoutines) {
        state.routineReminders[routine.id] = day;
        state.startedDays[routine.id] = day;
      }
      if (usaponRoom.active()) usaponRoom.send("vibrate", {pattern:[250,120,250]}).catch(() => {});
      else navigator.vibrate?.([250, 120, 250]);
      byId("announcer").textContent = `${videoRoutines[0].name}の時間です。`;
      for (const routine of videoRoutines) notifyScheduledRoutine(routine, day);
      changed = true;
    }
    const plain = scheduled.find(routine => !routine.steps[0].video);
    if (plain && !state.routineRun && !byId("routine-player").open) {
      startRoutine(plain, now);
      if (!sessionActive(page) && !byId("editor").open && !byId("reward").open && !byId("routine-player").open) navigate("routine");
      byId("announcer").textContent = `${plain.name}を開始しました。`;
      notifyScheduledRoutine(plain, day);
      changed = true;
    }
  }
  if (changed) {
    syncSessionBgm();
    save();
  }
  return changed;
}
function navigate(destination) {
  if (destination === "home" && page !== "home") revealRoomIntro();
  if (destination === "shop" && page !== "shop") shopReturn = page;
  if (destination !== "home") decorating = false;
  roomPointers.clear();
  roomGesture = undefined;
  furnitureDrag = undefined;
  page = destination;
  window.scrollTo(0, 0);
}
window.usaponRoomBackAvailable = () => page !== "home" || decorating || hakoniwaMode.canBack();
window.usaponRoomBack = () => { if (page === "home" && !decorating && hakoniwaMode.canBack()) { hakoniwaMode.back(); return; } if (decorating) { decorating = false; render(); } else if (page !== "home") { navigate(page === "shop" ? shopReturn : "home"); render(); } };
window.usaponRoomRefresh = () => render();
window.usaponRoomRoute = route => { if (route === "routine") { navigate("routine");render(); } };
function revealRoomIntro() {
  roomIntroUntil = Date.now() + roomTextDuration;
  roomMessageUntil = roomIntroUntil;
}
function roomLight(now) {
  const hour = new Date(now).getHours();
  if (hour < 4 || hour >= 19) return "night";
  if (hour < 6) return "dawn";
  if (hour < 10) return "morning";
  if (hour < 16) return "day";
  return "evening";
}
function updateRoom(now) {
  const room = byId("room");
  if (!room) return;
  const light = roomLight(now);
  if (room.dataset.light !== light) room.dataset.light = light;
  hakoniwaMode.light();
  room.querySelector(".scene-title").classList.toggle("tucked", now >= roomIntroUntil);
  room.querySelector(".bubble").classList.toggle("tucked", now >= roomMessageUntil);
}
// 吹き出しは、キャラの頭の上に出す（キャラの大きさや置き場所が変わっても顔にかぶらない）
function placeBubble() {
  const bubble = byId("greeting"), mascot = document.querySelector("#room .mascot");
  const box = bubble?.offsetParent;
  if (!bubble || !mascot || !box) return;
  const shown = mascot.classList.contains("deer-awake") ? mascot.querySelector(".deer-standing") : null;
  const area = box.getBoundingClientRect(), head = (shown || mascot).getBoundingClientRect();
  if (!area.height || (!head.height && !hakoniwaMode.active())) return;
  const tiny = hakoniwaMode.head();   // 箱庭では、3Dのころんの頭の上
  const half = bubble.offsetWidth / 2, x = (tiny ? tiny.left : head.left + head.width / 2) - area.left;
  bubble.style.left = `${Math.max(half + 6, Math.min(area.width - half - 6, x))}px`;
  bubble.style.top = `${Math.max(6, (tiny ? tiny.top : head.top) - area.top - bubble.offsetHeight - 10)}px`;
  bubble.style.bottom = "auto";
}
addEventListener("resize", () => requestAnimationFrame(placeBubble));
addEventListener("load", placeBubble, true);   // キャラの画像が読み込めたら位置を合わせ直す
function applyRoomView() {
  const room = byId("room");
  if (!room) return;
  roomView.x = limit(roomView.x, room.clientWidth * (1 - roomView.scale), 0);
  roomView.y = limit(roomView.y, room.clientHeight * (1 - roomView.scale), 0);
  const art = room.querySelector(".room-art");
  art.style.transform = `translate3d(${roomView.x}px, ${roomView.y}px, 0) scale(${roomView.scale})`;
  const curtain = room.querySelector(".room-good-gingham-curtain");
  if (curtain) {
    const fit = cafeCurtainFit(room);
    art.style.setProperty("--curtain-left", `${fit.left}%`);
    art.style.setProperty("--curtain-top", `${fit.top}%`);
    art.style.setProperty("--curtain-width", `${fit.width}%`);
    art.style.setProperty("--curtain-height", `${fit.height}%`);
  }
  const mascot = room.querySelector(".mascot");
  if (mascot.classList.contains("is-seated")) {
    const cushion = room.querySelector(".room-good-star-cushion");
    setLayerPosition(mascot, {
      x: parseFloat(cushion.style.getPropertyValue("--layer-x")),
      y: parseFloat(cushion.style.getPropertyValue("--layer-y")),
    });
  } else {
    setLayerPosition(mascot, mascotPlace() || mikkePosition);
  }
  // 指で決めた大きさ（座っているときは元の大きさ）
  mascot.style.width = mascotPlace()?.s && !mascot.classList.contains("is-seated") ? `${31 * mascotPlace().s}%` : "";
  const table = room.querySelector(".room-table");
  if (table) table.style.setProperty("--table-wall-limit", `${tableWallLimit(table)}%`);
  for (const element of room.querySelectorAll("[data-furniture].room-decoration")) {
    const id = element.dataset.furniture;
    const item = goodById(id);
    if (!["shelf", "window", "wall", "dresser-top"].includes(item.placement)) continue;
    const { x, y } = layerPosition(id, room);
    setLayerPosition(element, boundFurniture(element, x, y));
  }
}
function followRoomView(room) {
  const mascot = room.querySelector(".mascot");
  if (mascot.classList.contains("is-seated") || mascotPlace()) return;   // 指で置いた場所からは動かない
  const x = (room.clientWidth * .52 - roomView.x) / (room.clientWidth * roomView.scale) * 100;
  const y = (room.clientHeight * .73 - roomView.y) / (room.clientHeight * roomView.scale) * 100;
  const next = { x: limit(x, 24, 77), y: limit(y, 68, 90) };
  if (Math.hypot(next.x - mikkePosition.x, next.y - mikkePosition.y) < 2) return;
  clearTimeout(followTimeout);
  mascot.classList.add("following");
  Object.assign(mikkePosition, next);
  setLayerPosition(mascot, mikkePosition);
  followTimeout = setTimeout(() => { mascot.classList.remove("following"); roomDepth(); placeBubble(); }, 950);
}
function pairGeometry(room) {
  const [first, second] = [...roomPointers.values()].slice(0, 2);
  const { left, top } = room.getBoundingClientRect();
  return {
    x: (first.x + second.x) / 2 - left,
    y: (first.y + second.y) / 2 - top,
    distance: Math.max(1, Math.hypot(second.x - first.x, second.y - first.y)),
  };
}
function roomPicturePoint(room, x, y) {
  const { clientWidth, clientHeight } = room;
  // All room backgrounds are 960 × 1440, centered and cropped with cover.
  const artHeight = Math.max(clientHeight, clientWidth * 1.5);
  const artWidth = artHeight / 1.5;
  return {
    x: ((clientWidth - artWidth) / 2 + artWidth * x / 100) / clientWidth * 100,
    y: ((clientHeight - artHeight) / 2 + artHeight * y / 100) / clientHeight * 100,
  };
}
function cafeCurtainFit(room) {
  const topLeft = roomPicturePoint(room, 5.8, 31.55);
  const bottomRight = roomPicturePoint(room, 28.85, 42.7);
  return {
    anchor: { x: (topLeft.x + bottomRight.x) / 2, y: bottomRight.y },
    left: topLeft.x, top: topLeft.y,
    width: bottomRight.x - topLeft.x, height: bottomRight.y - topLeft.y,
  };
}
function tableWallLimit(table) {
  const room = table.closest("#room");
  const floorLine = roomPicturePoint(room, 0, 839 / 1536 * 100).y;
  // The center rear leg ends 67 px above the bottom of the 401 px table sprite.
  const paddingBelowRearLeg = table.offsetHeight * (67 / 401);
  return floorLine + (paddingBelowRearLeg + 1) / room.clientHeight * 100;
}
function dresserSurface(room) {
  const dresser = room.querySelector(".room-good-rose-dresser");
  if (!dresser) return null;
  const center = parseFloat(dresser.style.getPropertyValue("--layer-x"));
  const bottom = parseFloat(dresser.style.getPropertyValue("--layer-y"));
  const half = dresser.offsetWidth / room.clientWidth * 42;
  const y = bottom - dresser.offsetHeight / room.clientHeight * 85;
  return { left: center - half, right: center + half, y };
}
function moveDresserContents(room) {
  for (const element of room.querySelectorAll('[data-placement="dresser-top"]')) {
    setLayerPosition(element, layerPosition(element.dataset.furniture, room));
  }
}
function rememberLayerPosition(element, position) {
  const id = element.dataset.furniture;
  const surface = element.dataset.placement === "dresser-top" ? dresserSurface(element.closest("#room")) : null;
  state.settings.positions[id] = surface
    ? { surfaceX: limit((position.x - surface.left) / (surface.right - surface.left), 0, 1) }
    : position;
  save();
}
function boundFurniture(element, x, y, room=element.closest("#room")) {
  const id = element.dataset.furniture;
  const item = goodById(id);
  if (item?.placement === "shelf") {
    const upper = roomPicturePoint(room, 77, 26);
    const lower = roomPicturePoint(room, 93, 34.4);
    return { x: limit(x, upper.x, Math.min(lower.x, 94)), y: y < (upper.y + lower.y) / 2 ? upper.y : lower.y };
  }
  if (item?.placement === "window") return cafeCurtainFit(room).anchor;
  if (item?.placement === "wall") return { x: limit(x, 12, 88), y: limit(y, 8, 52) };
  if (item?.placement === "dresser-top") {
    const surface = dresserSurface(room);
    if (surface) return { x: limit(x, surface.left, surface.right), y: surface.y };
    return { x: limit(x, 15, 89), y: limit(y, 56, 94) };
  }
  const wall = id === "table" ? tableWallLimit(element) : 65;
  return {
    x: limit(x, 15, 85),
    y: limit(y, wall, 94),
  };
}
function selectFurniture(element) {
  selectedFurniture = element.dataset.furniture;
  for (const layer of byId("room").querySelectorAll("[data-furniture]")) {
    layer.classList.toggle("selected", layer === element);
  }
  const flip = byId("flip-furniture");
  flip.hidden = false;
  flip.setAttribute("aria-label", `${element.alt}を左右反転`);
}
document.addEventListener("focusin", event => {
  if (decorating && event.target.matches("#room [data-furniture]")) selectFurniture(event.target);
});
document.addEventListener("keydown", event => {
  const tab = event.target.closest(".shop-tabs [role=tab]");
  if (tab && ["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) {
    const tabs = [...tab.parentElement.querySelectorAll("[role=tab]")];
    const index = tabs.indexOf(tab);
    const next = event.key === "Home" ? 0 : event.key === "End" ? tabs.length - 1 :
      (index + (event.key === "ArrowLeft" ? -1 : 1) + tabs.length) % tabs.length;
    event.preventDefault();
    tabs[next].click();
    return;
  }
  const moves = { ArrowLeft: [-2, 0], ArrowRight: [2, 0], ArrowUp: [0, -2], ArrowDown: [0, 2] };
  const element = event.target;
  if (!decorating || !element.matches("#room [data-furniture]") || !moves[event.key]) return;
  event.preventDefault();
  const id = element.dataset.furniture;
  const position = layerPosition(id, element.closest("#room"));
  const [dx, dy] = moves[event.key];
  const placement = goodById(id)?.placement;
  const next = boundFurniture(element, position.x + dx, position.y + dy * (placement === "shelf" ? 3 : 1));
  setLayerPosition(element, next);
  if (id === "rose-dresser") moveDresserContents(element.closest("#room"));
  rememberLayerPosition(element, next);
});
document.addEventListener("pointerdown", event => {
  const room = event.target.closest("#room");
  if (!room || hakoniwaMode.active()) return;
  if (event.pointerType !== "mouse") roomPointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
  if (roomPointers.size === 2 && !roomGesture) {
    if (furnitureDrag) {
      setLayerPosition(furnitureDrag.element, furnitureDrag.start);
      if (furnitureDrag.id === "rose-dresser") moveDresserContents(room);
    }
    furnitureDrag = undefined;
    const anchor = pairGeometry(room);
    roomGesture = {
      distance: anchor.distance, origin: { ...roomView }, changed: false,
      worldX: (anchor.x - roomView.x) / roomView.scale,
      worldY: (anchor.y - roomView.y) / roomView.scale,
    };
    for (const pointer of roomPointers.keys()) room.setPointerCapture(pointer);
    return;
  }
  const element = event.target.closest("[data-furniture]");
  if (!decorating || !element || roomGesture) return;
  selectFurniture(element);
  const id = element.dataset.furniture;
  const position = layerPosition(id, room);
  const start = boundFurniture(element, position.x, position.y);
  furnitureDrag = { id, element, start, pointer: event.pointerId, x: event.clientX, y: event.clientY };
  room.setPointerCapture(event.pointerId);
});
document.addEventListener("pointermove", event => {
  const room = byId("room");
  if (!room) return;
  if (roomPointers.has(event.pointerId)) roomPointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
  if (roomGesture && roomPointers.size >= 2) {
    const anchor = pairGeometry(room);
    const { distance, origin, worldX, worldY } = roomGesture;
    roomView.scale = limit(origin.scale * anchor.distance / distance, 1, 2.25);
    roomView.x = anchor.x - worldX * roomView.scale;
    roomView.y = anchor.y - worldY * roomView.scale;
    applyRoomView();
    roomGesture.changed ||= Math.abs(roomView.x - origin.x) + Math.abs(roomView.y - origin.y) > 4 || Math.abs(roomView.scale - origin.scale) > .025;
  } else if (furnitureDrag?.pointer === event.pointerId) {
    const drag = furnitureDrag;
    const next = boundFurniture(drag.element,
      drag.start.x + (event.clientX - drag.x) / (room.clientWidth * roomView.scale) * 100,
      drag.start.y + (event.clientY - drag.y) / (room.clientHeight * roomView.scale) * 100);
    setLayerPosition(drag.element, next);
    if (drag.id === "rose-dresser") moveDresserContents(room);
    roomDepth();
  }
});
function endRoomPointer(event) {
  const wasInRoom = roomPointers.delete(event.pointerId);
  if (roomGesture && wasInRoom && roomPointers.size < 2) {
    const room = byId("room");
    ignoreGreetUntil = Date.now() + 350;
    if (room && roomGesture.changed && !decorating) followRoomView(room);
    roomGesture = undefined;
  }
  if (furnitureDrag?.pointer !== event.pointerId) return;
  const { id, element, start } = furnitureDrag;
  if (event.type === "pointercancel") {
    setLayerPosition(element, start);
    if (id === "rose-dresser") moveDresserContents(element.closest("#room"));
  }
  else {
    const x = parseFloat(element.style.getPropertyValue("--layer-x"));
    const y = parseFloat(element.style.getPropertyValue("--layer-y"));
    rememberLayerPosition(element, { x, y });
  }
  furnitureDrag = undefined;
}
document.addEventListener("pointerup", endRoomPointer);
// 部屋の子を指で動かす・2本指で大きさを変える。
// 1本指で押さえて動かし、押さえたまま2本目の指（部屋のどこでも）を広げる・つまむと大きさが変わる。
// 部屋全体の2本指ズームより先に受け取るため capture で拾う。模様替え中と座っているときは動かさない
let mascotDrag = null;
// おはぎモードでの、おはぎの最初の場所と大きさ（🎀の「もとに戻す」でここへ）
const ohagiPlace = { x: 51.6, y: 80.8, s: 1.55 };
const mascotPlace = () => state.settings.mascotPlace || (state.settings.kinakoMode ? ohagiPlace : null);
// 奥行き：足元が下（手前）にあるものほど前に描く。机・いつもの子・おはぎ達で比べる
function roomDepth() {
  const art = document.querySelector("#room .room-art");
  if (!art) return;
  const box = art.getBoundingClientRect();
  for (const el of art.querySelectorAll(".room-table, .mascot, .k-member")) {
    const foot = el.matches(".k-member") ? el.querySelector(".k-sprite") : el.matches(".mascot") ? el.querySelector(".mikke-body") : null;
    const bottom = (foot || el).getBoundingClientRect().bottom;
    el.style.zIndex = 10 + Math.round((bottom - box.top) / (box.height || 1) * 1000);
  }
}
globalThis.roomDepth = roomDepth;
// リボンのボタンを下にスライド → ふつうのおへや ⇄ おはぎモード（合言葉を入れた端末だけ）
let ribbonSwipe = null, ignoreRibbonClickUntil = 0;
document.addEventListener("pointerdown", event => {
  if (!event.target.closest?.(".brand-medallion") || !state.settings.kinakoUnlocked) return;
  ribbonSwipe = { id: event.pointerId, x: event.clientX, y: event.clientY };
}, true);
document.addEventListener("pointerup", event => {
  const swipe = ribbonSwipe;
  if (!swipe || swipe.id !== event.pointerId) return;
  ribbonSwipe = null;
  const dx = event.clientX - swipe.x, dy = event.clientY - swipe.y;
  if (dy < 30 || Math.abs(dx) > 45) return;
  ignoreRibbonClickUntil = Date.now() + 500;
  state.settings.kinakoMode = !state.settings.kinakoMode;
  greeting = state.settings.kinakoMode ? "おはぎモードにしたよ。" : "いつものおへやに戻ったよ。";
  roomMessageUntil = Date.now() + roomTextDuration;
  commitAndRender();
}, true);
document.addEventListener("pointercancel", () => { ribbonSwipe = null; }, true);
document.addEventListener("pointerdown", event => {
  const mascot = event.target.closest?.("#room .mascot");
  if (!mascotDrag) {
    if (!mascot || decorating || hakoniwaMode.active() || mascot.classList.contains("is-seated") || document.querySelector(".k-member.is-dragging")) return;
    const place = mascotPlace() || mikkePosition;
    mascotDrag = { el: mascot, pts: new Map(), moved: false, rect: mascot.parentElement.getBoundingClientRect(), x: place.x, y: place.y, s: place.s || 1 };
  } else if (mascotDrag.pts.size >= 2) return;
  mascotDrag.pts.set(event.pointerId, { x: event.clientX, y: event.clientY });
  if (mascotDrag.pts.size === 1) mascotDrag.p0 = { x: event.clientX, y: event.clientY };
  else { mascotDrag.d0 = pointerSpread(); mascotDrag.s0 = mascotDrag.s; mascotDrag.moved = true; }
  event.stopPropagation();
}, true);
function pointerSpread() {
  const [a, b] = [...mascotDrag.pts.values()];
  return Math.hypot(a.x - b.x, a.y - b.y) || 1;
}
document.addEventListener("pointermove", event => {
  const drag = mascotDrag;
  if (!drag?.pts.has(event.pointerId)) return;
  drag.pts.set(event.pointerId, { x: event.clientX, y: event.clientY });
  event.stopPropagation();
  if (drag.pts.size >= 2) {
    drag.s = limit(drag.s0 * pointerSpread() / drag.d0, .4, 2.5);
    drag.el.style.width = `${31 * drag.s}%`;
    roomDepth();
    placeBubble();
    return;
  }
  const dx = event.clientX - drag.p0.x, dy = event.clientY - drag.p0.y;
  if (!drag.moved && Math.hypot(dx, dy) < 8) return;
  drag.moved = true;
  drag.nx = limit(drag.x + dx / drag.rect.width * 100, 5, 95);
  drag.ny = limit(drag.y + dy / drag.rect.height * 100, 25, 100);
  setLayerPosition(drag.el, { x: drag.nx, y: drag.ny });
  roomDepth();
  placeBubble();
}, true);
function endMascotPointer(event) {
  const drag = mascotDrag;
  if (!drag?.pts.has(event.pointerId)) return;
  drag.pts.delete(event.pointerId);
  event.stopPropagation();
  if (drag.pts.size === 1) {   // 2本目を離したら、残った指でまた動かせる
    const [p] = drag.pts.values();
    drag.p0 = p; drag.x = drag.nx ?? drag.x; drag.y = drag.ny ?? drag.y;
    return;
  }
  mascotDrag = null;
  if (!drag.moved) return;
  ignoreGreetUntil = Date.now() + 400;
  state.settings.mascotPlace = { x: drag.nx ?? drag.x, y: drag.ny ?? drag.y, s: drag.s };
  Object.assign(mikkePosition, { x: state.settings.mascotPlace.x, y: state.settings.mascotPlace.y });
  save();
  placeBubble();
}
document.addEventListener("pointerup", endMascotPointer, true);
document.addEventListener("pointercancel", endMascotPointer, true);
document.addEventListener("pointercancel", endRoomPointer);
// しかはつつくとシャキッと立ち、2秒でまたゴロッと寝そべる
function wakeDeer() {
  if (selectedCharacter() !== "deer") return;
  deerAwakeUntil = Date.now() + deerAwakeMs;
  byId("main").querySelector(".mascot")?.classList.add("deer-awake");
  clearTimeout(deerAwakeTimeout);
  deerAwakeTimeout = setTimeout(() => {
    deerAwakeUntil = 0;
    byId("main").querySelector(".mascot")?.classList.remove("deer-awake");
    placeBubble();
  }, deerAwakeMs);
}
function cheer() {
  wakeDeer();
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
  const deer = Boolean(button.querySelector(".deer-standing"));
  if (deer) button.classList.add("deer-awake");
  pokeTimers.set(button, setTimeout(() => {
    button.classList.remove("celebrate", "deer-awake");
    pokeTimers.delete(button);
  }, deer ? deerAwakeMs : 1300));
}
function render() {
  const inSession = sessionActive(page);
  const app = document.querySelector(".app");
  app.classList.toggle("is-session", inSession);
  app.classList.toggle("is-home", page === "home");
  byId("header").hidden = inSession || page === "shop";
  byId("header").innerHTML = page === "shop" ? "" : decorating ? decorToolbar() : `<div class="brand">${button("open-settings", mikkeProfileAvatar.image(state.settings.avatar), `brand-medallion${state.settings.kinakoUnlocked ? " can-swipe" : ""}`, mikkeProfileAvatar.valid(state.settings.avatar) ? "" : "ribbon", `aria-label="お名前とおへやの設定${state.settings.kinakoUnlocked ? "（下にスライドで、おはぎモードの切り替え）" : ""}"`)}${page === "home" ? "" : escape(roomName())}</div>
    ${button("login-open", "", "login-trigger", "gift", 'aria-label="ログインボーナス" title="ログインボーナス"')}${button("navigate", `<strong id="total">${pointBalance()}</strong> pt`, "points", "star", 'data-page="shop" aria-label="ポイント交換所を開く"')}`;
  const nav = byId("nav");
  document.documentElement.dataset.theme = roomTheme();
  // 受験生モードの間は、下のメニューの「おやすみ」を「受験」に入れ替える（ねる・起きる時間は受験のページに入る）
  const juken = Boolean(state.settings.jukenMode && globalThis.jukenMode);
  if (juken && page === "sleep") page = "juken";
  if (!juken && page === "juken") page = "sleep";
  const tabs = agentMenu() ? [menus[0], menus[1], ["chat", "チャット", "chat"], menus[2], menus[4]]
    : menus.map(item => juken && item[0] === "sleep" ? ["juken", "受験", "book"] : item);
  nav.innerHTML = tabs.map(([id, label, symbol]) => {
    if (id === "chat") return `<button type="button" class="agent-chat-tab" data-k="talk" aria-haspopup="dialog">${icon(symbol)}<span>${label}</span></button>`;
    const current = id === page ? ' aria-current="page"' : "";
    const active = sessionActive(id) ? ' data-in-progress aria-description="実行中"' : "";
    return button("navigate", `<span>${label}</span>`, "", symbol, `data-page="${id}"${current}${active}`);
  }).join("");
  byId("main").innerHTML = `<p id="storage-warning" role="status" class="hint" ${storageAvailable ? "hidden" : ""}>端末に保存できません。この画面を閉じると記録が消えます。</p>` +
    renderRoutineReminder(Date.now()) + ({ home: renderHome, timer: renderTimer, routine: renderRoutine, sleep: renderSleep, juken: () => globalThis.jukenMode.render(), records: renderRecords, shop: renderShop })[page]();
  if (page === "home" || page === "shop") shopColors.apply(byId("main"), roomAccent());
  updateClocks(Date.now());
  updateRoom(Date.now());
  applyRoomView();
  positionGuide();
  globalThis.kinakoMode?.afterRender(page);
  requestAnimationFrame(placeBubble);
  roomDepth();
  hakoniwaMode.sync();
}
function renderHome() {
  const active = state.presetRun || state.stopwatch;
  const furniture = displayedGoods("room");
  const seated = !hakoniwaMode.active() && selectedCharacter() === "girl" && furniture.some(item => item.id === "star-cushion");
  const message = greeting || (active ? "いっしょに、もうひとがんばり。" :
    lastFocus() ? "おかえり。今日のがんばり、見てたよ！" :
      state.settings.name ? `${escape(state.settings.name)}さん、いっしょにやってみる？` : "いっしょに、ちょっとだけやってみる？");
  const theme = roomTheme();
  const accent = roomAccent();
  const tableAsset = accent === "original" ? undefined : "assets/room-table-" + accent + ".png";
  return `<section class="room" id="room" data-theme="${theme}" data-accent="${accent}" data-light="${roomLight(Date.now())}">
    <div class="scene-title">${icon("ribbon")}<h1>${escape(roomName())}</h1><p>きょうも、いっしょに。</p></div>
    <div class="bubble" id="greeting">${message}</div>
    <div class="room-art ${decorating ? "is-decorating" : ""}">
      ${roomLayers.filter(layer => state.settings.layers.includes(layer.id)).map(layer =>
        furnitureLayer(layer, `room-layer room-${layer.id}`, layer.id === "table" ? tableAsset : undefined)).join("")}
      <button type="button" class="mascot${cheering ? " celebrate" : ""}${Date.now() < deerAwakeUntil ? " deer-awake" : ""}${seated ? " is-seated" : ""}" data-action="greet" aria-label="${escape(mascotName())}に話しかける">${mikke(characterNames[selectedCharacter()], false, seated)}</button>
      ${furniture.map(item => furnitureLayer(item, `room-decoration room-good-${item.id}`)).join("")}
    </div>
    ${decorating ? iconButton("flip-furniture", "左右反転", "flip", `id="flip-furniture" title="左右反転"${selectedFurniture ? "" : " hidden"}`) : ""}
    </section>`;
}
function decorToolbar() {
  const owned = goods.filter(item => item.group === "room" && state.shop.owned.includes(item.id));
  return `<details class="decor-options">
    <summary class="icon-button" aria-label="家具の表示" title="家具の表示">${icon("layers")}</summary>
    <div class="card decor-items">
      <div class="actions">${[...roomLayers, ...owned].map(item => {
        const visible = item.group ? state.shop.displayed.includes(item.id) : state.settings.layers.includes(item.id);
        return button("decor-item", item.title, "plain", "", `aria-pressed="${visible}" data-id="${item.id}"`);
      }).join("")}</div>
    </div></details>
    ${iconButton("finish-decor", "模様替えを終了", "close", 'title="模様替えを終了"')}`;
}
function renderTimer() {
  const run = state.presetRun;
  const watch = state.stopwatch;
  if (run || watch) {
    const running = run ? run.paused == null : watch.since != null;
    const resting = run?.phase === "rest";
    const title = watch ? "ストップウォッチ" : escape(run.preset.name);
    const reached = run?.phase === "work" && Boolean(run.targetReached || timerLeft(run, Date.now()) <= 0);
    const status = !running ? "一時停止中" : watch ? "ストップウォッチ計測中" : resting ? "休憩中" : reached ? "集中を続けています" : "タイマー実行中";
    const label = watch ? "経過時間" : resting ? "休憩の残り時間" : reached ? "延長した時間" : "集中の残り時間";
    const controls = button("toggle-timer", running ? "一時停止" : "再開", "primary", running ? "pause" : "play") +
      (watch ? button("finish-watch", "終えて記録") : reached ? button("finish-focus", run.preset.rest ? "記録して休憩へ" : "終えて記録", "primary") : button("cancel-timer", resting ? "休憩を終える" : "中止"));
    const next = run?.preset.rest && !resting
      ? `<div class="session-next">${icon("moon")}<span>このあと休憩</span><small>${run.preset.rest}分</small></div>`
      : "";
    return `<section class="card session-view" aria-labelledby="session-title">
      <header class="session-heading"><p class="session-status">${icon(resting ? "moon" : "timer")}${status}</p><h1 id="session-title">${title}</h1></header>
      <div class="session-clock">${dial("dial", "timer-value", label)}</div>
      <div class="session-footer"><div class="actions">${controls}</div>${reached ? '<small id="focus-bonus" class="hint"></small>' : ""}${next}${resting ? "" : timerBgmStrip()}</div>
    </section>`;
  }
  const active = activePresets();
  const selected = active.find(item => item.id === timerMode) ?? (timerMode === "watch" ? null : active[0]);
  timerMode = selected?.id ?? "watch";
  const isWatch = timerMode === "watch";
  const title = isWatch ? "ストップウォッチ" : escape(selected.name);
  const picks = active.map(preset =>
    `<div class="row"><button type="button" class="picker item-main" data-action="pick-timer" data-id="${escape(preset.id)}" aria-pressed="${preset.id === timerMode}">${tile(preset.rest ? "moon" : "timer", preset.id === "five" ? "gold" : "")}<span><strong>${escape(preset.name)}</strong><small>${restLabel(preset)}</small></span></button>
    ${iconButton("edit-preset", `${escape(preset.name)}を編集`, "pencil", `data-id="${escape(preset.id)}"`)}</div>`
  ).join("");
  return banner("タイマー", "集中した時間を記録しよう") + `<div class="stack">
    ${watchEntry()}
    <section class="card clock-card"><h2>${title}</h2>${dial("dial", "timer-value", isWatch ? "計測" : "集中")}
    <div class="actions">${button("start-timer", "スタート", "primary", "play", `data-id="${escape(timerMode)}"`)}</div>${timerBgmStrip()}</section>
    <section class="card"><div class="section-head"><h2>タイマーを選ぶ</h2></div><div class="list">${picks}
    <div class="row"><button type="button" class="picker item-main" data-action="pick-timer" data-id="watch" aria-pressed="${isWatch}">${tile("timer", "green")}<span><strong>ストップウォッチ</strong><small>5分以上の計測で＋${activityPoints} pt</small></span></button></div>
    </div><div class="timer-add-row">${iconButton("add-preset", "タイマーを追加", "plus", 'title="タイマーを追加"')}</div>${catalogBar("preset")}</section></div>`;
}
function timerBgmRunning() {
  const run = state.presetRun;
  return (run?.phase === "work" && run.paused == null) || state.stopwatch?.since != null;
}
const defaultRoutineBgm = { enabled: false, mode: "one", selected: null, listId: null };
let bgmRoutineId = "";
let bgmStepId = "";

const routineStepId = (step, index) => step.id ?? String(index);
const findBgmStep = routine => routine?.steps.find((step, index) => routineStepId(step, index) === bgmStepId);

function routineBgmChoice(routine, step) {
  return { ...defaultRoutineBgm, ...(step?.bgm ?? routine?.bgm) };
}

function bgmRoutine() {
  return state.routines.find(item => item.id === bgmRoutineId);
}

function bgmChoice() {
  const routine = bgmRoutine();
  return routine ? routineBgmChoice(routine, findBgmStep(routine)) : timerBgm.prefs();
}

function setBgmChoice(changes) {
  if (!bgmRoutineId) {
    timerBgm.set(changes);
    return;
  }
  const routine = bgmRoutine();
  const target = bgmStepId ? findBgmStep(routine) : routine;
  if (!target) return;
  const choice = changes && { ...bgmChoice(), ...changes };
  const active = state.routineRun?.routine;
  const activeTarget = active?.id === routine.id ? (bgmStepId ? findBgmStep(active) : active) : null;
  for (const item of [target, activeTarget]) {
    if (!item) continue;
    if (choice) item.bgm = choice;
    else delete item.bgm;
  }
  save();
}

function syncSessionBgm({ retry = false } = {}) {
  const playback = timerBgm.playback();
  if (playback?.kind === "preview") return;
  const run = state.routineRun;
  const routineChoice = routineBgmChoice(run?.routine, run?.routine.steps[run.index]);
  const timerChoice = timerBgm.prefs();
  const kind = byId("routine-player").open ? "" : run?.end != null && routineChoice.enabled ? "routine" :
    timerChoice.enabled && timerBgmRunning() ? "timer" : "";
  if (!kind) {
    if (playback?.kind === "timer" && timerChoice.enabled &&
        !byId("routine-player").open && (state.presetRun?.phase === "work" || state.stopwatch)) {
      timerBgm.pause();
    } else if (playback) timerBgm.stop();
    return;
  }
  const choice = kind === "routine" ? routineChoice : timerChoice;
  const tracks = timerBgm.currentTracks(choice);
  if (!tracks.length) {
    if (playback) timerBgm.stop();
    return;
  }
  const unchanged = playback?.kind === kind && playback.mode === choice.mode &&
    playback.tracks.length === tracks.length && tracks.every((track, index) => track.id === playback.tracks[index].id);
  if (!unchanged) timerBgm.play(kind, undefined, choice);
  else if (retry && timerBgm.paused()) timerBgm.resume();
}

function timerBgmStrip() {
  const choice = timerBgm.prefs();
  const { enabled, mode } = choice;
  const summary = mode === "one" ? timerBgm.selected(choice).name :
    timerBgm.activeList(choice)?.name || (choice.listId ? "リストを選び直す" : "ぜんぶの曲");
  const needsPlay = enabled && timerBgmRunning() && timerBgm.paused() && timerBgm.currentTracks(choice).length;
  return `<div class="bgm-strip">
    <div class="item-main">${icon("music")}<div><strong>BGM</strong><small>${escape(summary)}</small></div></div>
    ${needsPlay ? iconButton("bgm-start", "BGMを再生", "play") : ""}
    ${button("bgm-toggle", enabled ? "オン" : "オフ", "plain", "", `aria-label="タイマーのBGM" aria-pressed="${enabled}"`)}
    ${button("bgm-open", "選ぶ", "secondary", "music", 'aria-label="BGMを選ぶ"')}
  </div>`;
}

function routineMusicButton(routine, step, index) {
  const choice = routineBgmChoice(routine, step);
  const enabled = choice.enabled && timerBgm.currentTracks(choice).length > 0;
  const label = `${step?.name ?? routine.name}のBGM（${enabled ? "オン" : "オフ"}）`;
  return button("bgm-open", icon("music"), "icon-button routine-music", "",
    `data-id="${escape(routine.id)}" ${step ? `data-index="${escape(routineStepId(step, index))}"` : ""}
     data-bgm-enabled="${enabled}" title="${escape(label)}" aria-label="${escape(label)}" aria-haspopup="dialog"`);
}

const bgmModes = [["one", ["1曲", "くり返し"]], ["all", ["順番"]], ["shuffle", ["シャッフル"]]];
const bgmLabel = (...parts) => `<span class="bgm-label">${parts.map(part => `<span>${escape(part)}</span>`).join("<wbr>")}</span>`;
let bgmListEdit = "";
let bgmDeleteList = false;
let bgmNotice = "";
function bgmListRows(tracks, list) {
  const prefs = bgmChoice();
  const single = prefs.mode === "one";
  return tracks.map(track => {
    const selected = single ? timerBgm.selected(prefs).id === track.id : list?.ids.includes(track.id);
    const previewing = timerBgm.playback()?.kind === "preview" && timerBgm.playback()?.track === track.id;
    return `<div class="bgm-track">
      ${iconButton("bgm-preview", `${escape(track.name)}を${previewing ? "停止" : "試聴"}`, previewing ? "pause" : "play", `data-id="${escape(track.id)}"`)}
      ${button("bgm-track", `<span class="bgm-track-check" aria-hidden="true">${selected ? icon("check") : ""}</span><span>${escape(track.name)}</span>`, "plain bgm-track-name", "",
        `aria-pressed="${Boolean(selected)}" data-id="${escape(track.id)}" ${!single && !list ? "disabled" : ""}`)}
      ${track.previous ? '<small>前のタイマー</small>' : track.blob ? iconButton("bgm-remove", `${escape(track.name)}を削除`, "minus", `data-id="${escape(track.id)}"`) : ""}
    </div>`;
  }).join("");
}
const normalizedBgmListName = name => name.normalize("NFKC").trim().replace(/\s+/g, " ").toLowerCase();
function bgmListOptionLabel(list, lists, trackIds) {
  const matches = lists.filter(item => normalizedBgmListName(item.name) === normalizedBgmListName(list.name));
  const number = matches.length > 1 ? ` #${matches.indexOf(list) + 1}` : "";
  const count = list.ids.filter(id => trackIds.has(id)).length;
  return `${list.name}${number}（${count}曲）`;
}
function renderBgmPicker() {
  const editor = byId("editor");
  const { lists, volume } = timerBgm.prefs();
  const choice = bgmChoice();
  const routine = bgmRoutine();
  const step = findBgmStep(routine);
  const { mode } = choice;
  const active = timerBgm.activeList(choice);
  const trackIds = new Set(timerBgm.tracks().map(track => track.id));
  const openAlbums = new Set([...editor.querySelectorAll("[data-bgm-album][open]")].map(group => group.dataset.bgmAlbum));
  const selected = timerBgm.currentTracks(choice);
  const importOpen = editor.querySelector(".bgm-import")?.open;
  const orderOpen = editor.querySelector(".bgm-order-details")?.open;
  const scroll = editor.scrollTop;
  editor.dataset.intro = "false";
  editor.innerHTML = `<div class="bgm-picker">
    <div class="spread"><h2 id="editor-title">${icon("music")} ${routine ? escape(step?.name ?? routine.name) + "のBGM" : "BGMを選ぶ"}</h2>${button("close-editor", "完了", "secondary", "", 'aria-label="BGM設定を完了して閉じる"')}</div>
    ${routine ? `<div class="actions bgm-status-actions">
      ${button("bgm-picker-toggle", choice.enabled ? "BGMオン" : "BGMオフ", "plain", "", `aria-pressed="${choice.enabled}"`)}
      ${step ? button("bgm-inherit", "セットと同じ", "plain", "", `aria-pressed="${!step.bgm}"`) : ""}
      ${state.routineRun?.routine.id === routine.id && choice.enabled && timerBgm.paused()
        ? button("bgm-start", "再生", "secondary", "play") : ""}
    </div>` : ""}
    <div class="bgm-modes" role="group" aria-label="流し方">${bgmModes.map(([id, parts]) =>
      button("bgm-mode", bgmLabel(...parts), "plain", "", `data-id="${id}" aria-pressed="${mode === id}"`)).join("")}</div>
    <fieldset><legend>プレイリスト</legend>
      ${bgmListEdit ? `<form data-form="bgm-list"><label>${bgmListEdit === "new" ? "新しいプレイリストの名前" : "変更後の名前"}
        <input name="list-name" maxlength="16" required value="${bgmListEdit === "rename" ? escape(active?.name ?? "") : ""}"></label>
        <p class="hint" id="bgm-name-error" role="alert" hidden></p>
        <div class="actions bgm-list-actions">${button("bgm-list-edit", "キャンセル", "plain", "", 'data-id=""')}
        <button type="submit" class="primary">${bgmListEdit === "new" ? "作成" : "名前を保存"}</button></div></form>` : `
      ${mode !== "one" && lists.length ? `<label>再生・編集するリスト<select data-bgm-list>
        <option value="" ${active ? "" : "selected"}>ぜんぶの曲</option>${lists.map(list =>
          `<option value="${escape(list.id)}" ${active?.id === list.id ? "selected" : ""}>${escape(bgmListOptionLabel(list, lists, trackIds))}</option>`).join("")}</select></label>` : ""}
      <div class="actions bgm-list-actions">
        ${button("bgm-list-edit", "新しいリストを作る", "plain", "plus", `data-id="new" ${lists.length >= 12 ? "disabled" : ""}`)}
        ${mode === "one" && lists.length ? button("bgm-mode", "リストを使う", "plain", "", 'data-id="all"') : ""}
        ${mode !== "one" && active ? button("bgm-list-edit", "名前を変更", "plain", "", 'data-id="rename"') : ""}
        ${mode !== "one" && active && lists.length > 1 ? button("bgm-list-delete", bgmDeleteList ? "削除を確定" : "削除", "plain") : ""}
      </div>`}
    </fieldset>
    <details class="bgm-import" ${importOpen ? "open" : ""}><summary>曲を追加する</summary>
      <div class="actions bgm-list-actions">${button("bgm-import", "曲や動画を選ぶ", "plain", "plus", 'data-id="file"')}
      ${button("bgm-import", "ZIPをそのまま選ぶ", "plain", "", 'data-id="zip"')}
      ${button("bgm-import", bgmLabel("前のタイマーの", "書き出し"), "plain", "", 'data-id="library"')}</div>
      <input type="file" id="bgm-zip" accept=".zip,application/zip" hidden>
      <input type="file" id="bgm-file" multiple accept="audio/*,video/*,.m4a,.mp3,.aac,.wav,.ogg,.mp4,.mov" hidden>
      <input type="file" id="bgm-library" accept=".json,application/json" hidden>
    </details>
    <section class="bgm-albums" aria-labelledby="bgm-albums-title" ${bgmListEdit ? "hidden" : ""}>
      <div class="spread bgm-albums-heading"><h3 id="bgm-albums-title">曲のアルバム</h3>
      ${active && mode !== "one" ? `<small>${selected.length}曲入り</small>` : ""}</div>
      <p class="hint">${mode === "one" ? "アルバムを開いて、流したい曲を選びます。"
        : active ? "曲名をタップしてリストに追加・解除できます。変更は自動で保存されます。"
        : "曲を選んでまとめるには、新しいリストを作ります。"}</p>
      ${timerBgm.albums().map(album => `<details class="bgm-album" data-bgm-album="${escape(album.id)}" ${openAlbums.has(album.id) ? "open" : ""}>
        <summary><span>${escape(album.name)}</span><small>
        ${active && mode !== "one" ? `${album.tracks.filter(track => active.ids.includes(track.id)).length} / ` : ""}${album.tracks.length}曲</small></summary>
        <div class="bgm-tracks">${bgmListRows(album.tracks, active)}</div>
      </details>`).join("")}
    </section>
    ${mode === "all" && active && selected.length > 1 ? `<details class="bgm-order-details" ${orderOpen ? "open" : ""}><summary>再生順を並べ替える</summary>
      ${button("bgm-order-name", "名前順に並べる", "plain")}
      <ol class="bgm-order">${selected.map((track, index) => `<li><span>${escape(track.name)}</span>
      ${iconButton("bgm-order", "上へ", "up", `data-id="${escape(track.id)}" data-index="-1" ${index === 0 ? "disabled" : ""}`)}
      ${iconButton("bgm-order", "下へ", "down", `data-id="${escape(track.id)}" data-index="1" ${index === selected.length - 1 ? "disabled" : ""}`)}</li>`).join("")}</ol></details>` : ""}
    <label class="bgm-volume">音量<input type="range" data-bgm-volume min="0" max="1" step=".05" value="${volume}"></label>
    <p class="hint" id="bgm-notice" role="status" ${bgmNotice ? "" : "hidden"}>${escape(bgmNotice)}</p>
  </div>`;
  if (!editor.open) editor.showModal();
  editor.scrollTop = scroll;
}
function bgmMessage(message) {
  bgmNotice = message;
  byId("announcer").textContent = message;
  const notice = byId("bgm-notice");
  if (notice) { notice.textContent = message; notice.hidden = !message; }
}
function changeBgmList(list) {
  timerBgm.set({ lists: timerBgm.prefs().lists.map(existing => existing.id === list.id ? list : existing) });
}
function applyBgmChoice() {
  if (timerBgm.playback()?.kind === "preview") timerBgm.stop();
  syncSessionBgm({ retry: true });
  render();
  renderBgmPicker();
}
function chooseBgm(action, id, direction) {
  const prefs = bgmChoice();
  const { lists } = timerBgm.prefs();
  const list = timerBgm.activeList(prefs);
  bgmMessage("");
  if (action === "bgm-mode") {
    if (id !== "one" && !list && !prefs.listId && !lists.length) {
      const all = { id: timerBgm.idFor(), name: "ぜんぶの曲", ids: timerBgm.tracks().map(track => track.id) };
      timerBgm.set({ lists: [all] });
      setBgmChoice({ listId: all.id });
    }
    bgmListEdit = "";
    bgmDeleteList = false;
    setBgmChoice({ mode: id });
  } else if (action === "bgm-track") {
    if (prefs.mode === "one") setBgmChoice({ selected: id, ...(bgmRoutineId ? { enabled: true } : {}) });
    else if (list) changeBgmList({ ...list, ids: list.ids.includes(id) ? list.ids.filter(track => track !== id) : [...list.ids, id] });
  } else if (action === "bgm-order-name") {
    if (!list) return;
    changeBgmList({ ...list, ids: timerBgm.idsByName(list.ids) });
    bgmMessage("再生順を名前順に並べました。");
  } else if (action === "bgm-order") {
    const ids = [...list.ids];
    const from = ids.indexOf(id);
    const to = from + direction;
    if (from >= 0 && to >= 0 && to < ids.length) [ids[from], ids[to]] = [ids[to], ids[from]];
    changeBgmList({ ...list, ids });
  } else if (action === "bgm-list-edit") {
    bgmListEdit = id;
    bgmDeleteList = false;
    renderBgmPicker();
    byId("editor").querySelector('[name="list-name"]')?.focus();
    return;
  } else if (action === "bgm-list-delete") {
    if (!bgmDeleteList) { bgmDeleteList = true; renderBgmPicker(); return; }
    timerBgm.set({ lists: lists.filter(item => item.id !== list.id) });
    setBgmChoice({ listId: lists.find(item => item.id !== list.id)?.id ?? null });
    bgmDeleteList = false;
  }
  applyBgmChoice();
}
function editorBgmTarget(routineId, stepId) {
  return byId("editor").open && Boolean(byId("editor").querySelector(".bgm-picker")) &&
    bgmRoutineId === routineId && bgmStepId === stepId;
}

async function updateBgmLibrary(operation) {
  const editor = byId("editor");
  editor.dataset.bgmBusy = "true";
  bgmMessage("読み込み中…");
  try {
    const message = await operation();
    bgmMessage(message);
  } catch {
    bgmMessage("読み込めませんでした。ファイルや空き容量を確認してください。");
  } finally {
    delete editor.dataset.bgmBusy;
    if (editor.open && editor.querySelector(".bgm-picker")) renderBgmPicker();
    render();
  }
}
function handleBgmAction(action, id, index) {
  const editor = byId("editor");
  switch (action) {
    case "bgm-open":
      bgmRoutineId = id ?? "";
      bgmStepId = index ?? "";
      bgmNotice = "";
      bgmListEdit = "";
      bgmDeleteList = false;
      renderBgmPicker();
      break;
    case "bgm-toggle": {
      bgmRoutineId = id ?? "";
      bgmStepId = "";
      setBgmChoice({ enabled: !bgmChoice().enabled });
      syncSessionBgm({ retry: true });
      render();
      break;
    }
    case "bgm-picker-toggle":
      setBgmChoice({ enabled: !bgmChoice().enabled });
      applyBgmChoice();
      break;
    case "bgm-inherit":
      setBgmChoice(null);
      applyBgmChoice();
      break;
    case "bgm-start":
      syncSessionBgm({ retry: true });
      render();
      if (editor.open && editor.querySelector(".bgm-picker")) renderBgmPicker();
      break;
    case "bgm-preview":
      bgmMessage("");
      if (timerBgm.playback()?.kind === "preview" && timerBgm.playback()?.track === id) timerBgm.stop();
      else timerBgm.play("preview", id);
      renderBgmPicker();
      break;
    case "bgm-import":
      if (!editor.dataset.bgmBusy) byId(`bgm-${id}`).click();
      break;
    case "bgm-remove":
      if (editor.dataset.bgmBusy) break;
      if (timerBgm.playback()?.tracks.some(track => track.id === id)) timerBgm.stop();
      updateBgmLibrary(async () => {
        await timerBgm.remove(id);
        syncSessionBgm();
        return "曲を削除しました。";
      });
      break;
    default: chooseBgm(action, id, Number(index));
  }
}
function localClockTime(date) {
  return scheduleTime(date.getHours() * 60 + date.getMinutes());
}

function routineSchedule(start, steps) {
  if (!/^\d{2}:\d{2}$/.test(start)) return [];
  const [hours, minutes] = start.split(":").map(Number);
  let cursor = hours * 60 + minutes;
  return steps.map(step => {
    const from = cursor;
    cursor += Math.max(0, Math.trunc(Number(step.minutes) || 0));
    return { from: scheduleTime(from), to: scheduleTime(cursor) };
  });
}

function scheduleTime(minutes) {
  const day = Math.floor(minutes / 1440);
  const hh = String(Math.floor(minutes / 60) % 24).padStart(2, "0");
  const mm = String(minutes % 60).padStart(2, "0");
  return `${day === 0 ? "" : day === 1 ? "翌日 " : `${day}日後 `}${hh}:${mm}`;
}

function routineEndEstimates(run, now) {
  const { steps } = run.routine;
  const step = steps[run.index];
  const stepEnd = run.end ?? now + step.minutes * minute;
  const laterMinutes = upcomingRoutineSteps(run).reduce((sum, { step }) => sum + step.minutes, 0);
  const routineEnd = Math.max(now, stepEnd) + laterMinutes * minute;
  const dayNumber = date => Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  const today = dayNumber(new Date(now));
  const format = value => {
    const date = new Date(value);
    const daysAhead = Math.round((dayNumber(date) - today) / (1440 * minute));
    return scheduleTime(daysAhead * 1440 + date.getHours() * 60 + date.getMinutes());
  };
  return {
    step: stepEnd <= now ? "この行動は完了待ち" : `この行動 ${format(stepEnd)}まで`,
    routine: `セット終了予定 ${format(routineEnd)}`,
  };
}

let openRoutineAgenda = "";

function renderRoutineAgenda(run, upcoming) {
  const next = upcoming[0]?.step;
  const undoIndex = run.skipped?.findLast(index => index > run.index);
  if (!next && undoIndex == null) {
    return `<div class="session-next">${icon("check")}<span>最後の行動</span></div>`;
  }
  return `<details class="routine-agenda" data-run-id="${escape(run.id)}" ${openRoutineAgenda === run.id ? "open" : ""}>
    <summary class="session-next">${icon("routine")}
      <span>${next ? `次は ${escape(next.name)}` : "このあとの予定"}${next ? ` <small>${next.minutes}分</small>` : ""}</span>
      ${icon("up")}
    </summary>
    <div class="routine-agenda-body">
      ${upcoming.length ? `<ul class="routine-agenda-list">${upcoming.map(({ step, index }) =>
        `<li data-agenda-step="${index}"><span>${escape(step.name)}</span><small>${step.minutes}分</small>
          ${button("routine-skip-step", "飛ばす", "plain", "", `data-id="${escape(run.id)}" data-index="${index}" aria-label="${escape(step.name)}を今回だけ飛ばす"`)}</li>`).join("")}</ul>` : '<p class="hint">このあとの予定はありません。</p>'}
      ${undoIndex == null ? "" : button("routine-undo-skip", "元に戻す", "plain", "", `data-id="${escape(run.id)}" data-index="${undoIndex}" aria-label="${escape(run.routine.steps[undoIndex].name)}を予定に戻す"`)}
    </div>
  </details>`;
}

function watchEntry(){return !usaponRoom.active() && globalThis.isSecureContext && navigator.bluetooth?.requestDevice && navigator.locks?.request && crypto.randomUUID
      ? '<button id="watch-open" type="button" class="secondary">おはぎ時計に入れる</button>' : "";}
function renderRoutine() {
  const run = state.routineRun;
  if (run) {
    const { routine, index } = run;
    const step = routine.steps[index];
    const upcoming = upcomingRoutineSteps(run);
    const position = index + 1 - (run.skipped?.filter(skipped => skipped < index).length ?? 0);
    const total = position + upcoming.length;
    const finish = upcoming.length ? "完了・次へ" : "完了";
    const auto = stepAuto(run);
    return `<section class="card session-view" aria-labelledby="session-title">
      <header class="session-heading">
        <p class="session-status">${icon("routine")}ルーティン実行中</p>
        <p class="session-context">${escape(routine.name)} <span>·</span> ${position} / ${total}</p>
        <h1 id="session-title">${escape(step.name)}</h1>
        <div class="routine-session-estimates">
          <small id="routine-step-end"></small>
          <small id="routine-set-end"></small>
        </div>
      </header>
      <div class="session-clock routine-session-clock">
        ${dial("routine-dial", "routine-value", run.end == null ? "開始待ち" : auto ? "時間になると自動で進みます" : "手動で完了", mikkeButton("ready"))}
        <div class="routine-advance-mode" role="group" aria-label="この行動の進め方">
          ${button("routine-step-mode", "手動", "plain", "", `data-id="manual" data-index="${index}" aria-pressed="${!auto}"`)}
          ${button("routine-step-mode", "自動", "plain", "", `data-id="auto" data-index="${index}" aria-pressed="${auto}"`)}
        </div>
      </div>
      <div class="session-footer">
        <div class="actions routine-session-actions">
          ${auto || run.end == null ? "" : button("complete-step", finish, "primary", "check")}
          ${button("routine-skip-current", "スキップ", "secondary", "", `data-id="${escape(run.id)}" data-index="${index}" aria-label="${escape(step.name)}を今回だけスキップ"`)}
          ${button("cancel-routine", "中止", "plain", "", `data-id="${escape(run.id)}" aria-label="ルーティンセットを中止"`)}
          ${routineMusicButton(routine, step, index)}
        </div>
        ${step.video ? `<div class="actions">${button("replay-routine-video", run.end == null ? "動画を開いて始める" : step.video.url ? "動画リンクを開く" : "動画を再生", "secondary", "play")}
          ${run.end == null ? button("start-step-without-video", "動画なしで始める", "plain") : ""}</div>` : ""}
        ${renderRoutineAgenda(run, upcoming)}
      </div>
    </section>`;
  }
  const active = activeRoutines();
  const routine = active.find(item => item.id === routineChoice) ?? active[0];
  if (!routine) {
    return banner("ルーティン", "行動を順番に進めよう", "ready") + `<div class="stack"><section class="card">
      ${watchEntry()}<p class="empty">ルーティンがありません。＋から作れます。</p>
      <div class="actions">${button("add-routine", "つくる", "primary", "plus", 'aria-label="ルーティンを追加"')}${state.videos?.length ? button("open-video-library", "動画ライブラリ", "plain", "play") : ""}</div>
    ${catalogBar("routine")}</section></div>`;
  }
  const weekCount = recentDays().filter(({ key: day }) => hasStamp(day, routineStampKey(routine.id))).length;
  const days = routine.days.map(day => weekdays[day]).join("・") || "曜日未設定";
  const schedule = routineSchedule(routine.time, routine.steps);
  const firstVideo = routine.steps[0].video;
  return banner("ルーティン", "行動を順番に進めよう", "ready") + `<div class="stack">
    ${watchEntry()}
    <div class="routine-selector">
      <label><span class="sr-only">ルーティンを選ぶ</span><select id="routine-select">
        ${active.map(item => `<option value="${escape(item.id)}" ${item.id === routine.id ? "selected" : ""}>${escape(item.name)}</option>`).join("")}
      </select></label>
      ${iconButton("add-routine", "ルーティンを追加", "plus", 'title="ルーティンを追加"')}
    </div>
    <section class="card"><div class="section-head"><h2>${escape(routine.name)}</h2>
    <div class="section-head-buttons">${button("icon-help", "?", "icon-button help-button", "", 'aria-label="印の意味" title="印の意味"')}${iconButton("edit-routine", "ルーティンを編集", "pencil", `data-id="${escape(routine.id)}"`)}</div></div>
    <div class="tags"><span class="tag">${days}</span><span class="tag">${escape(routine.time)}</span><span class="tag">${routine.scheduled ? (firstVideo ? "時刻にお知らせ" : "時刻に自動開始") : "手動で開始"}</span>${schedule.length ? `<span class="tag">終了予定 ${schedule.at(-1).to}</span>` : ""}<span class="tag">${icon("star")} この1週間 ${weekCount}回</span></div>
    <div class="list">${routine.steps.map((step, index) =>
      `<div class="row"><div class="item-main">${kindStampButton(step.name.trim(), stepKindOf(step))}
        <div><strong>${index + 1}. ${escape(step.name)}</strong><small>${schedule[index] ? `${schedule[index].from} → ${schedule[index].to} · ` : ""}${step.minutes}分${step.video ? ` · 動画「${escape(step.video.name)}」` : ""}</small></div></div>${routineMusicButton(routine, step, index)}</div>`
    ).join("")}</div>
    ${state.videos?.length ? `<div class="actions">${button("open-video-library", "動画ライブラリ", "plain", "play")}</div>` : ""}
    <div class="actions routine-actions routine-start-row">${button("start-routine", firstVideo?.url ? "動画を開いて始める" : firstVideo ? "動画を見て始める" : "今すぐ始める", "primary", "play", `data-id="${escape(routine.id)}"`)}${routineMusicButton(routine)}</div></section>
    ${catalogBar("routine")}</div>`;
}
function renderSleep() {
  const bed = state.records.filter(entry => entry.type === "bed").at(-1);
  const wake = state.records.filter(entry => entry.type === "wake").at(-1);
  return banner("おやすみ", "ねる時間と起きる時間", "sleepy") + `<div class="stack">${sleepCards()}</div>`;
}
function sleepCards() {
  const bed = state.records.filter(entry => entry.type === "bed").at(-1);
  const wake = state.records.filter(entry => entry.type === "wake").at(-1);
  return `
    <section class="card"><h2>目標時刻</h2><form class="goal-form" data-form="sleep">
    <div class="numbers"><label>ねる時間<input type="time" name="bed" value="${escape(state.sleep.bed)}" required></label>
    <label>起きる時間<input type="time" name="wake" value="${escape(state.sleep.wake)}" required></label></div>
    <button type="submit" class="secondary">目標を保存</button></form></section>
    <section class="card"><h2>手動で記録</h2><div class="numbers sleep-numbers">
    <div><small>最後のおやすみ</small><strong>${timeLabel(bed?.at)}</strong>${bed ? `<small>${dateLabel(bed.at).split(" ")[0]}</small>` : ""}</div>
    <div><small>最後のおはよう</small><strong>${timeLabel(wake?.at)}</strong>${wake ? `<small>${dateLabel(wake.at).split(" ")[0]}</small>` : ""}</div></div>
    <div class="actions">${button("sleep-log", "おやすみ", "primary", "moon", 'data-id="bed"')}${button("sleep-log", "おはよう", "secondary", "sun", 'data-id="wake"')}</div></section>`;
}
const types = {
  focus: { icon: "timer", style: "gold", label: "集中" },
  watch: { icon: "timer", style: "", label: "計測" },
  routine: { icon: "routine", style: "green", label: "ルーティン" },
  bed: { icon: "moon", style: "", label: "就寝" },
  wake: { icon: "sun", style: "gold", label: "起床" },
  "login-bonus": { icon: "gift", style: "gold", label: "ログインボーナス" },
};
function routineDurationLabel(duration) {
  const seconds = Math.floor(duration / 1000);
  if (seconds < 60) return `${seconds}秒`;
  return `${Math.floor(seconds / 60)}分${seconds % 60 ? `${seconds % 60}秒` : ""}`;
}

function routineRecordDetails(entry) {
  if (!entry.completedSteps?.length) return "";
  return `<details class="routine-record-steps">
    <summary>行動ごとの記録</summary>
    <ul>${entry.completedSteps.map(step => {
      const over = step.duration - step.planned;
      return `<li><span>${escape(step.name)}</span>
        <small>${routineDurationLabel(step.duration)}${over >= 1000 ? `（${routineDurationLabel(over)}超過）` : ""}</small></li>`;
    }).join("")}</ul>
  </details>`;
}

function stampCells(stampKey, days, label, routineId = "") {
  return `<div class="stamp-week">${days.map(({ key: day, date, offset }) => {
    const done = hasStamp(day, stampKey);
    const dayName = weekdays[(date.getDay() + 6) % 7];
    return `<button type="button" class="stamp-cell${done ? " done" : ""}${offset === 0 ? " today" : ""}" data-action="toggle-stamp"
      data-id="${escape(routineId || stampKey)}" data-index="${offset}" data-kind="${routineId ? "routine" : "step"}" aria-pressed="${done}"
      aria-label="${date.getMonth() + 1}月${date.getDate()}日（${dayName}）${escape(label)}${done ? " できた" : ""}">
      <small>${offset === 0 ? "きょう" : dayName}</small><span aria-hidden="true">${done ? icon("star") : ""}</span></button>`;
  }).join("")}</div>`;
}
function renderStamps() {
  const days = recentDays();
  const today = days.at(-1).key;
  const habits = namesOfKind("habit", days.map(({ key: day }) => day));
  const routines = activeRoutines();
  if (!routines.length && !habits.length) return renderOnceTasks(days);
  const countOf = stampKey => days.filter(({ key: day }) => hasStamp(day, stampKey)).length;
  const streakLabel = stampKey => {
    const streak = stampStreak(stampKey);
    return streak >= 2 ? `<span class="stamp-streak">${streak}日つづいてる</span>` : "";
  };
  return `<section class="card stamp-card" aria-labelledby="stamp-title">
    <div class="section-head"><h2 id="stamp-title">${icon("star")} できたスタンプ</h2><div class="section-head-buttons"><small>この1週間</small>${button("icon-help", "?", "icon-button help-button", "", 'aria-label="印の意味" title="印の意味"')}</div></div>
    <p class="hint">「習慣」にした行動だけ、ここでスタンプがたまります。ルーティンを消しても、スタンプは残ります。</p>
    ${routines.filter(routine => !state.settings.hiddenRoutineStamps?.includes(routine.id)).map(routine => {
      const routineKey = routineStampKey(routine.id);
      const doneToday = hasStamp(today, routineKey);
      return `<div class="stamp-group">
        <div class="stamp-row stamp-routine">
          <div class="stamp-name"><strong>${escape(routine.name)}</strong><small>${countOf(routineKey)}回 / 7日 ${streakLabel(routineKey)}</small>
            ${button("hide-routine-stamps", "ここから外す", "plain stamp-kind-button", "", `data-id="${escape(routine.id)}" aria-label="${escape(routine.name)}をできたスタンプから外す"`)}</div>
          ${button("routine-done-today", doneToday ? "きょうできた！" : "きょうできた", doneToday ? "primary stamp-done-button" : "secondary stamp-done-button", doneToday ? "check" : "",
            `data-id="${escape(routine.id)}" aria-pressed="${doneToday}" aria-label="${escape(routine.name)}がきょうできた"`)}
        </div>
        ${stampCells(routineKey, days, routine.name, routine.id)}
      </div>`;
    }).join("")}
    ${habits.length ? `<div class="stamp-group"><h3 class="once-heading">${kindStampImage("habit")} 習慣</h3>
      <div class="stamp-steps">${habits.map(name => {
        const stepKey = stepStampKey(name);
        return `<div class="stamp-row"><div class="stamp-name">${kindStampButton(name, "habit")}<span>${escape(name)}</span><small>${countOf(stepKey)}回 ${streakLabel(stepKey)}</small></div>
          ${stampCells(stepKey, days, name)}</div>`;
      }).join("")}</div></div>` : ""}
  </section>
  ${renderOnceTasks(days)}`;
}
function renderOnceTasks(days) {
  const today = days.at(-1).key;
  const groups = ["todo", "wish"].map(kind => [kind, namesOfKind(kind, [today])])
    .filter(([, names]) => names.length);
  return `<section class="card stamp-card" aria-labelledby="once-title">
    <div class="section-head"><h2 id="once-title">${icon("check")} きょうの記録</h2><small>一回できたらおしまい</small></div>
    <form class="done-add" data-form="add-done">
      <label class="done-add-name"><span class="sr-only">きょうできたこと</span><input name="done-name" maxlength="35" required placeholder="きょうできたことを書き足す"></label>
      <div class="done-add-row" role="radiogroup" aria-label="仕分け">${["todo", "wish", "habit"].map((kind, index) =>
        `<label class="done-add-kind"><input type="radio" name="done-kind" value="${kind}" ${index === 0 ? "checked" : ""}>${kindStampImage(kind)}<span>${stepKinds[kind].label}</span></label>`).join("")}
      <button type="submit" class="primary">${icon("plus")}追加</button></div>
    </form>
    ${groups.map(([kind, names]) => `<h3 class="once-heading">${kindStampImage(kind)} ${stepKinds[kind].label}</h3>
    <div class="list">${names.map(name => {
      const stepKey = stepStampKey(name);
      const done = hasStamp(today, stepKey);
      const before = days.slice(0, -1).filter(({ key: day }) => hasStamp(day, stepKey)).at(-1);
      return `<div class="row once-row"><div class="stamp-name">${kindStampButton(name, kind)}<span>${escape(name)}</span>
        <small>${done ? "きょうできた！" : before ? `${before.date.getMonth() + 1}/${before.date.getDate()}にできた` : ""}</small></div>
        ${button("toggle-stamp", done ? "できた" : "できた？", done ? "primary stamp-done-button" : "secondary stamp-done-button", done ? "check" : "",
          `data-id="${escape(stepKey)}" data-index="0" data-kind="step" aria-pressed="${done}" aria-label="${escape(name)}がきょうできた"`)}</div>`;
    }).join("")}</div>`).join("")}
  </section>`;
}
// 月のカレンダー: 日ごとに、できた習慣・ToDo・やりたいことのスタンプを並べる
let calendarOffset = 0;
function dayItems(day) {
  const items = { habit: [], todo: [], wish: [], routine: [] };
  for (const stampKey of state.stamps?.[day] ?? []) {
    if (stampKey.startsWith("r:")) {
      const routine = state.routines.find(item => item.id === stampKey.slice(2));
      const done = state.records.find(entry => entry.type === "routine" && entry.routineId === stampKey.slice(2) && dateKey(entry.at) === day);
      items.routine.push(routine?.name ?? done?.name ?? "ルーティン");
      continue;
    }
    const name = stampKey.slice(2);
    const kind = kindOfName(name);
    if (items[kind]) items[kind].push(name);
  }
  return items;
}
function renderCalendar() {
  const now = new Date();
  const first = new Date(now.getFullYear(), now.getMonth() + calendarOffset, 1, 12);
  const year = first.getFullYear();
  const month = first.getMonth();
  const lead = (first.getDay() + 6) % 7;
  const length = new Date(year, month + 1, 0).getDate();
  const today = dateKey(Date.now());
  const cells = [];
  for (let index = 0; index < lead; index++) cells.push('<span class="calendar-cell empty"></span>');
  for (let date = 1; date <= length; date++) {
    const day = dateKey(new Date(year, month, date, 12));
    const items = dayItems(day);
    const marks = ["habit", "todo", "wish"].flatMap(kind => items[kind].map(() => kind));
    const shown = marks.slice(0, 6);
    const kesa = globalThis.jukenMode?.dayMark(day) ?? "";
    const total = marks.length + items.routine.length + (kesa ? 1 : 0);
    cells.push(`<button type="button" class="calendar-cell${day === today ? " today" : ""}${total ? " has-stamps" : ""}" data-action="calendar-day" data-id="${day}"
      aria-label="${month + 1}月${date}日 ${total ? `できたこと${marks.length}つ${kesa ? "、けさの40分" : ""}` : "記録なし"}">
      <span class="calendar-date">${date}</span>
      <span class="calendar-stamps" aria-hidden="true">${kesa}${shown.map(kind => `<img src="assets/stamp-${kind}.png" alt="">`).join("")}${marks.length > shown.length ? `<small>+${marks.length - shown.length}</small>` : ""}</span>
    </button>`);
  }
  return `<section class="card calendar-card" aria-labelledby="calendar-title">
    <div class="section-head">
      ${iconButton("calendar-move", "前の月", "back", 'data-index="-1"')}
      <h2 id="calendar-title">${year}年${month + 1}月</h2>
      ${iconButton("calendar-move", "次の月", "back", `data-index="1" ${calendarOffset >= 0 ? "disabled" : ""} style="transform: scaleX(-1)"`)}
    </div>
    <div class="calendar-grid">${weekdays.map(day => `<span class="calendar-weekday">${day}</span>`).join("")}${cells.join("")}</div>
    <p class="hint">日付を押すと、その日にできたことが見られます。</p>
  </section>`;
}
function calendarDayDetail(day) {
  const [year, month, date] = day.split("-").map(Number);
  const items = dayItems(day);
  const editor = byId("editor");
  const groups = [["habit", "習慣"], ["todo", "ToDo"], ["wish", "やりたいこと"]].filter(([kind]) => items[kind].length);
  editor.innerHTML = `<h2 id="editor-title">${month}月${date}日（${weekdays[(new Date(year, month - 1, date).getDay() + 6) % 7]}）にできたこと</h2>
    ${globalThis.jukenMode?.dayDetail(day) ?? ""}
    ${groups.length || items.routine.length ? `${groups.map(([kind, label]) => `<h3 class="once-heading">${kindStampImage(kind)} ${label}</h3>
      <div class="list">${items[kind].map(name => `<div class="row"><span>${escape(name)}</span>
        ${button("remove-day-stamp", "外す", "plain stamp-kind-button", "", `data-id="${escape(stepStampKey(name))}" data-index="${day}" aria-label="${escape(name)}のスタンプを外す"`)}</div>`).join("")}</div>`).join("")}
      ${items.routine.length ? `<h3 class="once-heading">${icon("routine")} ルーティン</h3><div class="list">${items.routine.map(name => `<div class="row"><span>${escape(name)}</span></div>`).join("")}</div>` : ""}`
      : globalThis.jukenMode?.dayDetail(day) ? "" : '<p class="empty">この日の記録はありません。</p>'}
    <div class="actions">${button("close-editor", "閉じる", "primary")}</div>`;
  if (!editor.open) editor.showModal();
}
function manualRecordEditor() {
  if (!usaponRoom.active() || page !== "records") return;
  const today=dateKey(Date.now()), editor=byId("editor");
  editor.innerHTML=`<h2 id="editor-title">記録を追加</h2>
    <form data-form="manual-record">
      <label>日付<input name="record-day" type="date" required max="${today}" value="${today}"></label>
      <label>時間（分）<input name="record-minutes" type="number" inputmode="numeric" min="1" max="1440" step="1" required placeholder="例：20"></label>
      <label>種類<select name="record-kind"><option value="focus">集中（タイマー）</option><option value="watch">計測（ストップウォッチ）</option></select></label>
      <label>名前（任意）<input name="record-name" maxlength="60" placeholder="例：算数、朝のルーティン"></label>
      <p class="hint">手入力は時間の記録だけ。ポイントは付きません。</p>
      <p class="hint" data-manual-error role="alert" hidden></p>
      <div class="actions">${button("close-editor", "やめる", "plain")}<button type="submit" class="primary">記録する</button></div>
    </form>`;
  if (!editor.open) editor.showModal();
}
function saveManualRecord(form, data) {
  if (!usaponRoom.active() || page !== "records" || !form.isConnected || !byId("editor").open) return;
  const error = message => { const field=form.querySelector("[data-manual-error]"); field.textContent=message; field.hidden=false; };
  const day=String(data.get("record-day")||""), raw=String(data.get("record-minutes")||"");
  const kind=String(data.get("record-kind")||""), today=dateKey(Date.now());
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day)||day<"2000-01-01"||day>today) return error("今日までの日付を選んでね。");
  const at=new Date(day+"T12:00:00").getTime();
  if(!Number.isFinite(at)||dateKey(at)!==day) return error("日付を確認してね。");
  const minutes=Number(raw);
  if(!/^[0-9]{1,4}$/.test(raw)||!Number.isInteger(minutes)||minutes<1||minutes>1440) return error("1分から1,440分まで、分だけ入れてね。");
  if(!["focus","watch"].includes(kind))return error("記録の種類を選び直してね。");
  const name=String(data.get("record-name")||"").trim().slice(0,60)||(kind==="focus"?"集中":"計測");
  const previous=state.records, entryId=uid();
  state.records=previous.slice();
  record({id:entryId,type:kind,name,at:day===today?Date.now():at,duration:minutes*minute,manualRecovered:true,points:0});
  if(!save()){state.records=previous;return error("まだ保存できていません。端末の空き容量や、別タブで開いていないか確かめてね。");}
  byId("editor").close();
  render();
  byId("announcer").textContent="手入力の記録を追加しました。";
}
function removeManualRecord(id) {
  if(!usaponRoom.active()||page!=="records"||!state.records.some(row=>row.id===id&&row.manualRecovered===true))return;
  if(!confirm("この手入力の記録だけ削除する？"))return;
  const before=state.records;
  state.records=before.filter(row=>row.id!==id||row.manualRecovered!==true);
  if(!save()){state.records=before;return;}
  render();
  byId("announcer").textContent="手入力の記録を削除しました。";
}
function renderRecords() {
  const focus = state.records.filter(item => item.type === "focus");
  const totalMinutes = Math.floor(focus.reduce((sum, item) => sum + item.duration, 0) / minute);
  const date = dateKey(Date.now());
  const todayMinutes = Math.floor(focus.filter(item => dateKey(item.at) === date).reduce((sum, item) => sum + item.duration, 0) / minute);
  const entries = state.records.slice().sort((a, b) => b.at - a.at);
  return banner("記録", "ミッケと過ごした時間") + `<div class="stack">
    ${agentMenu() ? `<section class="card records-extra"><div class="actions">${state.settings.jukenMode && globalThis.jukenMode
      ? button("navigate", "受験", "secondary", "book", 'data-page="juken"')
      : button("navigate", "寝る時間", "secondary", "moon", 'data-page="sleep"')}</div></section>` : ""}
    <section class="card numbers">
      <div><small>集めたポイント</small><strong>${pointTotal()} <small>pt</small></strong></div>
      <div><small>今日の集中</small><strong>${todayMinutes} <small>分</small></strong></div>
      <div><small>集中の合計</small><strong>${totalMinutes} <small>分</small></strong></div>
      <div><small>ルーティン完了</small><strong>${entries.filter(item => item.type === "routine").length} <small>回</small></strong></div>
    </section>
    ${usaponRoom.active() ? `<div class="actions manual-record-actions">${button("manual-record-open","＋ 手動で記録を追加","secondary")}</div>` : ""}
    ${renderStamps()}
    ${renderCalendar()}
    <section class="card"><div class="section-head"><h2>これまでの記録</h2></div>
      ${entries.length ? `<div class="list">${entries.map(entry => {
        const type = types[entry.type];
        const detail = entry.type === "routine" && entry.duration != null
          ? ` · ${entry.completedSteps?.length < entry.steps ? "計測分" : "合計"} ${routineDurationLabel(entry.duration)}`
          : entry.duration != null ? (entry.type === "focus" && entry.duration % minute === 0 ? ` · ${entry.duration / minute}分` : ` · ${clock(entry.duration, true)}`)
          : entry.manual ? " · できたをチェック" : entry.steps ? ` · ${entry.steps}ステップ完了` : "";
        return `<div class="row"><div class="item-main">${tile(type.icon, type.style)}
        <div><strong>${escape(entry.name)}</strong><small>${dateLabel(entry.at)} · ${type.label}${detail}${entry.manualRecovered ? " · 手入力" : ""}</small>${routineRecordDetails(entry)}</div></div>
        ${entry.manualRecovered && usaponRoom.active() ? button("manual-record-remove","削除","plain","",`data-id="${escape(entry.id)}" aria-label="${escape(entry.name)}の手入力を削除"`) : entry.points ? `<span class="reward-points">${icon("star")} ＋${entry.points} pt</span>` : ""}</div>`;
      }).join("")}</div>` : '<p class="empty">まだ記録はありません。タイマーやおやすみを使うと、ここに残ります。</p>'}
    </section>
  </div>`;
}
function shopTab(type, id, label, selected, panel, symbol = "") {
  return button(`shop-${type}`, label, "shop-tab", symbol,
    `role="tab" id="shop-${type}-${id}" aria-selected="${selected}" aria-controls="${panel}" tabindex="${selected ? 0 : -1}" data-id="${id}"`);
}
function renderShop() {
  const balance = pointBalance();
  const group = shopGroups[shopGroup];
  const category = shopCategories[shopGroup];
  return `<div class="shop-page">
    <header class="shop-heading">
      ${button("navigate", "", "shop-back", "back", `data-page="${shopReturn}" aria-label="戻る"`)}
      <h1>ポイント交換所</h1>
      <p class="shop-balance reward-points"><span class="sr-only">使えるポイント</span>${icon("star")} <strong id="total">${balance}</strong> pt</p>
    </header>
    <div class="shop-tabs shop-mode-tabs" role="tablist" aria-label="交換の種類">
      ${Object.entries(shopGroups).map(([id, item]) =>
        shopTab("group", id, item.label, shopGroup === id, "shop-mode-panel", id === "outfit" ? "ribbon" : "home")).join("")}
    </div>
    <section id="shop-mode-panel" class="shop-mode-panel" role="tabpanel" aria-labelledby="shop-group-${shopGroup}">
    <div class="shop-tabs shop-category-tabs" role="tablist" aria-label="${group.label}の分類">
      ${group.categories.map(([id, label]) =>
        shopTab("category", id, label, category === id, "shop-category-panel")).join("")}
    </div>
    <section class="shop-grid" id="shop-category-panel" role="tabpanel" aria-labelledby="shop-category-${category}">
      ${[...goods, ...hakoGoods].filter(item => item.group === shopGroup && item.category === category).map(item => {
        const hako = item.group === "hako", owned = hako ? hakoniwaMode.has(item.part) : state.shop.owned.includes(item.id);
        const equipped = hako ? hakoniwaMode.shows(item.part) : state.shop.displayed.includes(item.id);
        const control = owned ? button("toggle-good", item.group !== "outfit" ? (equipped ? "しまう" : "飾る") : (equipped ? "はずす" : "つける"), "secondary", "", `data-id="${item.id}"`) :
          button("redeem-good", balance >= item.price ? "交換する" : `あと ${item.price - balance} pt`, "primary shop-buy", "",
            `data-id="${item.id}" aria-label="${item.title}を交換する" ${balance < item.price ? "disabled" : ""}`);
        return `<article class="card shop-good">
          <div class="shop-art">${hako ? `<i class="shop-hako" style="background-position:${-item.index * 88}px 0"></i>` : `<img src="${item.asset}" alt=""${item.group === "room" ? ` data-shop-color="${item.id}"` : ""}>`}</div>
          <h2>${item.title}</h2>
          ${owned ? `<p class="shop-owned">${equipped ? (item.group !== "outfit" ? "飾っています" : "着用中") : "交換済み"}</p>` :
            `<p class="reward-points">${icon("star")} ${item.price} pt</p>`}
          ${control}
        </article>`;
      }).join("")}
    </section>
    </section>
    <div class="shop-actions">
      ${button("start-decor", "模様替えモード", "plain", "pencil")}
      ${button("navigate", "お部屋に戻る", "shop-room-link", "home", 'data-page="home"')}
    </div>
  </div>`;
}
function changeGood(id, redeem) {
  if (storageAvailable) {state = load();syncRevision=state.watch?.stamp;}
  const item = goodById(id);
  if (!item) return;
  const owned = state.shop.owned.includes(id);
  if (redeem) {
    if (owned || pointBalance() < item.price) return;
    state.shop.owned.push(id);
    byId("announcer").textContent = `${item.title}と交換しました。`;
  } else if (!owned && item.group !== "hako") return;
  if (item.group === "hako") { hakoniwaMode.toggleExtra(item.part, redeem || undefined); return; }
  if (!redeem && state.shop.displayed.includes(id)) {
    state.shop.displayed = state.shop.displayed.filter(displayed => displayed !== id);
  } else {
    if (item.group === "outfit") {
      state.shop.displayed = state.shop.displayed.filter(displayed => goodById(displayed)?.category !== item.category);
    }
    state.shop.displayed.push(id);
  }
}

function updateClocks(now) {
  const timer = byId("timer-value");
  if (timer) {
    const run = state.presetRun;
    const watch = state.stopwatch;
    const selected = activePresets().find(item => item.id === timerMode);
    const remaining = run ? timerLeft(run, now) : (selected?.work ?? 0) * minute;
    const up = !run && (Boolean(watch) || timerMode === "watch");
    const overtime = run?.phase === "work" && (remaining < 0 || run.targetReached);
    const value = overtime ? `+${clock(-remaining, true)}` : clock(up ? watchTime(watch, now) : remaining, up);
    const bonus = byId("focus-bonus");
    if (bonus) {
      const points = focusBonus(-remaining);
      const message = points ? `延長ボーナス ＋${points} pt` : "延長5分ごとに ＋1 pt";
      if (bonus.textContent !== message) bonus.textContent = message;
    }
    if (timer.textContent !== value) timer.textContent = value;
    byId("dial").style.setProperty("--progress", run ? `${100 * Math.max(0, Math.min(1, 1 - remaining / run.span))}%` : "0%");
  }
  const routine = byId("routine-value");
  if (routine && state.routineRun) {
    const run = state.routineRun;
    const step = run.routine.steps[run.index];
    const remaining = run.end == null ? step.minutes * minute : run.end - now;
    const overtime = remaining < 0;
    const value = overtime ? `+${clock(-remaining, true)}` : clock(remaining);
    if (routine.textContent !== value) routine.textContent = value;
    const label = byId("routine-dial-label");
    const caption = run.end == null ? "開始待ち" : overtime ? "時間超過 · 手動で完了" : !remaining ? "完了待ち" : stepAuto(run) ? "時間になると自動で進みます" : "手動で完了";
    if (label.textContent !== caption) label.textContent = caption;
    const estimates = routineEndEstimates(run, now);
    const stepEnd = byId("routine-step-end");
    const setEnd = byId("routine-set-end");
    if (stepEnd.textContent !== estimates.step) stepEnd.textContent = estimates.step;
    if (setEnd.textContent !== estimates.routine) setEnd.textContent = estimates.routine;
    byId("routine-dial").style.setProperty("--progress", `${100 * (1 - Math.max(0, remaining) / (step.minutes * minute))}%`);
  }
}
function showReward() {
  const latest = lastFocus();
  const reward = byId("reward");
  if (!latest || state.shownReward === latest.id || document.visibilityState !== "visible" || byId("editor").open || reward.open || byId("routine-player").open) return;
  reward.dataset.record = latest.id;
  reward.innerHTML = `<div class="reward-points">${icon("star")} ＋${latest.points} pt</div>
    <div class="reward-mascot">${mikke(`にっこりして跳ねる${escape(mascotName())}`)}</div>
    <h2 id="reward-title">やったね！</h2><p>${escape(latest.name)}、おつかれさま！</p>${latest.bonus ? `<p class="hint">延長ボーナス ＋${latest.bonus} pt を含みます</p>` : ""}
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
const catalogType = kind => {
  if (kind === "preset") return {field:"presets", label:"タイマー", running:state.presetRun?.preset.id};
  if (kind === "routine") return {field:"routines", label:"ルーティン", running:state.routineRun?.routine.id};
  return null;
};

function clockCatalog() {
  return {
    routines: activeRoutines().map(r => ({id:r.id,name:r.name,steps:r.steps.map(step => ({
      name:step.name,minutes:step.minutes,auto:!!step.auto,video:!!step.video
    }))})),
    timers: activePresets().map(t => ({id:t.id,name:t.name,work:t.work,rest:t.rest})),
  };
}

let catalogPublishing = false;
async function publishClockCatalog(allowLegacy=false) {
  if (!usaponRoom.active() || catalogPublishing) return;
  const data=clockCatalog(), snapshot=JSON.stringify(data);
  catalogPublishing=true;
  document.querySelectorAll('[data-action="catalog-publish"]').forEach(btn=>{btn.disabled=true;});
  try {
    const accepted=await usaponRoom.saveCatalog(data,{allowLegacy});
    if (usaponRoom.archiveAvailable()&&JSON.stringify(clockCatalog())===snapshot) {
      const before=state.clockCatalogDirty===true;
      const dirty=accepted!=="managed"&&(before||allowLegacy);
      if (dirty!==before) {
        if (dirty) state.clockCatalogDirty=true;
        else delete state.clockCatalogDirty;
        if (!save()) {
          if (before) state.clockCatalogDirty=true;
          else delete state.clockCatalogDirty;
        }
      }
    }
  } finally {
    catalogPublishing=false;
    document.querySelectorAll('[data-action="catalog-publish"]').forEach(btn=>{btn.disabled=false;});
    document.querySelectorAll(".catalog-local-status").forEach(el=>{el.hidden=!state.clockCatalogDirty;});
  }
}
function catalogBar(kind) {
  if (!usaponRoom.archiveAvailable()) return "";
  const info=catalogType(kind);
  const archived=state[info.field].some(isArchived);
  return `<div class="catalog-bar">
    <p class="hint catalog-local-status" ${state.clockCatalogDirty ? "" : "hidden"}>まだ時計に送っていない変更があります。</p>
    <div class="actions">${archived ? button("catalog-archive-open","アーカイブ","plain","",`data-kind="${kind}"`) : ""}
    ${button("catalog-publish","時計に保存","secondary","",catalogPublishing ? "disabled" : "")}</div></div>`;
}
function catalogActions(kind,item,archived=false) {
  const info=catalogType(kind);
  if (info.running===item.id) return '<p class="hint">実行・一時停止中はしまう／削除できません。</p>';
  const ident=`data-kind="${kind}" data-id="${escape(item.id)}"`;
  const named=escape(item.name);
  return `<section class="catalog-actions">
    <div class="actions catalog-choices">
      ${archived ? button("catalog-restore","元に戻す","secondary","",`${ident} aria-label="${named}を元に戻す"`) :
        button("catalog-archive","しまう","secondary","",`${ident} aria-label="${named}をしまう"`)}
      ${button("catalog-ask-delete","削除","plain danger","",`${ident} aria-label="${named}を削除"`)}
    </div>
    <div class="catalog-confirm" hidden>
      <p class="hint">「${named}」を削除する？元には戻せません。記録は残ります。</p>
      <div class="actions">${button("catalog-cancel-delete","やめる","secondary","",ident)}
        ${button("catalog-delete","削除する","plain danger","",ident)}</div>
    </div>
    <p class="hint catalog-error" role="status" hidden></p>
  </section>`;
}
function archiveEditor(kind,focus=false) {
  const info=catalogType(kind);
  if (!usaponRoom.archiveAvailable()||!info) return;
  const editor=byId("editor");
  const items=state[info.field].filter(isArchived);
  editor.innerHTML=`<div data-catalog-list="${kind}">
    <h2 id="editor-title">${info.label}のアーカイブ</h2>
    <p class="hint catalog-help">元に戻すと一覧に出ます。時計へは一覧の「時計に保存」で送れます。</p>
    ${items.length ? `<ul class="list catalog-list">${items.map(item=>`<li>
      <strong>${escape(item.name)}</strong><small>${kind==="preset" ? restLabel(item) : `${item.steps.length}つの行動`}</small>
      ${catalogActions(kind,item,true)}</li>`).join("")}</ul>` : '<p class="empty">しまったものはありません。</p>'}
    <div class="actions">${button("close-editor","閉じる","secondary")}</div></div>`;
  if (!editor.open) editor.showModal();
  if (focus) editor.querySelector('[data-action="close-editor"]').focus();
}
// Native capabilities arrive asynchronously. Keep any open form's input/scroll position;
// only swap its inventory commands, never reconstruct the form itself.
window.usaponRoomCatalogChanged=()=>{
  render();
  if (!usaponRoom.archiveAvailable()) return;
  const form=byId("editor").querySelector('form[data-form="preset"],form[data-form="routine"]');
  if (!form||!byId("editor").open||!form.dataset.id||form.querySelector(".catalog-actions")||byId("editor").dataset.routineBusy) return;
  const kind=form.dataset.form;
  const item=kind==="preset" ? activePresets().find(x=>x.id===form.dataset.id) : selectedRoutine(form.dataset.id);
  if (!item) return;
  const old=form.querySelector(".routine-delete");
  const html=catalogActions(kind,item);
  if (old) old.outerHTML=html;
  else form.insertAdjacentHTML("beforeend",html);
};
function catalogError(box,message) {
  const error=box.querySelector(".catalog-error");
  error.hidden=false;
  error.textContent=message;
}
function catalogAction(action,buttonEl) {
  if (!usaponRoom.archiveAvailable()) return;
  const {id,kind}=buttonEl.dataset;
  if (action==="catalog-archive-open") {
    if (page===(kind==="preset" ? "timer" : "routine")) archiveEditor(kind);
    return;
  }
  if (action==="catalog-publish") {
    if (["timer","routine"].includes(page)&&!sessionActive(page)) void publishClockCatalog();
    return;
  }

  const editor=byId("editor");
  const box=buttonEl.closest(".catalog-actions");
  if (!editor.open||!box||!editor.contains(box)) return;
  const {field,running}=catalogType(kind)??{};
  const matches=state[field]?.filter(item=>item.id===id)??[];
  if (matches.length!==1) return catalogError(box,"一覧を開き直してね。");
  if (running===id) return catalogError(box,"使っている間はしまう／削除できません。");
  const [item]=matches;
  const inArchive=Boolean(box.closest("[data-catalog-list]"));
  if (inArchive!==isArchived(item)) return catalogError(box,"一覧を開き直してね。");
  const choices=box.querySelector(".catalog-choices");
  const confirmDelete=box.querySelector(".catalog-confirm");
  if (action==="catalog-ask-delete"||action==="catalog-cancel-delete") {
    const asking=action==="catalog-ask-delete";
    choices.hidden=asking;
    confirmDelete.hidden=!asking;
    (asking ? confirmDelete.querySelector('[data-action="catalog-cancel-delete"]') :
      choices.querySelector('[data-action="catalog-ask-delete"]')).focus();
    return;
  }
  if (action==="catalog-delete"&&confirmDelete.hidden) return;
  if (![inArchive ? "catalog-restore" : "catalog-archive","catalog-delete"].includes(action)) return;
  const remove=action==="catalog-delete";
  const updated={...item};
  if (action==="catalog-archive") updated.archived=true;
  else delete updated.archived;
  const previous=state;
  state={...state,clockCatalogDirty:true,[field]:remove ? state[field].filter(x=>x!==item)
    : state[field].map(x=>x===item ? updated : x)};
  if (kind==="routine") {
    // Cancel the old pending reminder, not the schedule nor past run/record.
    if (state.routineReminders?.[id]) {
      state.routineReminders={...state.routineReminders};
      delete state.routineReminders[id];
    }
    if (remove&&state.settings.hiddenRoutineStamps?.includes(id)) state.settings={...state.settings,
      hiddenRoutineStamps:state.settings.hiddenRoutineStamps.filter(saved=>saved!==id)};
  }
  if (!save()) {
    state=previous;
    return catalogError(box,"端末に保存できなかったよ。もう一度試してね。");
  }
  if (remove&&kind==="routine") removeUnusedRoutineVideos(item);
  render();
  byId("announcer").textContent=`${item.name}を${remove ? "削除しました" : inArchive ? "元に戻しました" : "しまいました"}。時計にはまだ送っていません。`;
  if (inArchive) archiveEditor(kind,true);
  else {
    editor.close();
    byId("main").querySelector('[data-action="catalog-archive-open"],[data-action="catalog-publish"]')?.focus();
    showReward();
  }
}

function presetEditor(preset) {
  const editor = byId("editor");
  const pomodoro = Boolean(preset?.rest);
  editor.innerHTML = `<h2 id="editor-title">タイマーを${preset ? "編集" : "追加"}</h2>
    <form data-form="preset" data-id="${escape(preset?.id ?? "")}">
    <label>種類<select name="preset-type">
      <option value="timer">普通のタイマー</option>
      <option value="pomodoro" ${pomodoro ? "selected" : ""}>ポモドーロ</option>
    </select></label>
    <label>名前${preset ? "" : "（任意）"}<input name="name" value="${escape(preset?.name ?? "")}" ${preset ? "required" : ""} maxlength="28"></label>
    <label><span data-preset-work-label>${pomodoro ? "集中（分）" : "時間（分）"}</span><input name="work" type="number" min="1" max="180" value="${preset?.work ?? 5}" required></label>
    <div data-preset-rest ${pomodoro ? "" : "hidden"}><label>休憩（分）<input name="rest" type="number" min="1" max="60" value="${preset?.rest || 5}" required ${pomodoro ? "" : "disabled"}></label></div>
    <div class="actions">${button("close-editor", "戻る")}<button type="submit" class="primary">保存</button></div>${preset && usaponRoom.archiveAvailable() ? catalogActions("preset", preset) : ""}</form>`;
  editor.showModal();
}

function readDraft() {
  const form = byId("editor").querySelector("form");
  const data = new FormData(form);
  return {
    id: form.dataset.id, name: data.get("name"), time: data.get("time"),
    days: data.getAll("day").map(Number), scheduled: data.has("scheduled"),
    steps: [...form.querySelectorAll(".step-fields")].map((fields, index) => ({
      id: fields.dataset.stepId,
      bgm: fields.dataset.stepBgm ? JSON.parse(fields.dataset.stepBgm) : undefined,
      video: fields.dataset.stepVideo ? JSON.parse(fields.dataset.stepVideo) : undefined,
      videoUrl: fields.querySelector('[name="routine-video-url"]').value.trim(),
      videoTitle: fields.querySelector('[name="routine-video-title"]').value.trim(),
      videoPick: routineVideoDrafts.get(fields.dataset.stepId)?.pick,
      videoOpen: fields.querySelector(".routine-video-options").open,
      videoHelpOpen: fields.querySelector(".routine-video-help").open,
      name: data.getAll("step-name")[index],
      minutes: data.getAll("step-minutes")[index],
      auto: data.getAll("step-mode")[index] === "auto",
      kind: (value => value === "none" ? undefined : value)(fields.querySelector('input[name^="step-kind"]:checked')?.value),
      kindTouched: fields.querySelector('input[name^="step-kind"]:checked')?.value !== fields.dataset.kindInitial,
    })),
  };
}
function routineEditor(routine, focusIndex) {
  const editor = byId("editor");
  const savedRoutine = selectedRoutine(routine.id);
  const existing = Boolean(savedRoutine);
  const stepsOpen = focusIndex != null || (editor.open && editor.querySelector(".routine-step-options")?.open);
  editor.innerHTML = `<h2 id="editor-title">ルーティンを${existing ? "編集" : "追加"}</h2>
    <form data-form="routine" data-id="${escape(routine.id)}">
    <label>名前<input name="name" required maxlength="28" value="${escape(routine.name)}"></label>
    <fieldset><legend>曜日</legend><div class="day-pills">${weekdays.map((day, index) =>
      `<label>${day}<input type="checkbox" name="day" value="${index}" ${routine.days.includes(index) ? "checked" : ""}></label>`).join("")}</div></fieldset>
    <div class="routine-time-field">
      <label for="routine-start-time">開始時刻</label><small id="routine-end-preview"></small>
      <input id="routine-start-time" type="time" name="time" required value="${escape(routine.time)}">
      ${button("routine-use-now", "現在時刻", "plain")}
    </div>
    <label class="inline-check"><input type="checkbox" name="scheduled" ${routine.scheduled ? "checked" : ""}>画面を開いているとき、設定時刻にお知らせ・開始</label>
    <label class="inline-check"><input type="checkbox" name="show-stamps" ${state.settings.hiddenRoutineStamps?.includes(routine.id) ? "" : "checked"}>記録の「できたスタンプ」に出す</label>
    <details class="routine-option routine-notification-options">
      <summary>スマホ・腕時計の通知</summary>
      <p class="hint">アプリを表示中に開始時刻を迎えると、スマホに通知します。Garminへの転送はGarmin Connectで設定します。</p>
      ${button("routine-test-notification", "通知を許可・テスト", "plain")}
      <p class="hint" role="status" id="routine-notification-status"></p>
    </details>
    <details class="routine-option routine-step-options" ${stepsOpen ? "open" : ""}>
    <summary>行動をカスタマイズ</summary>
    <div class="routine-step-options-content">${routine.steps.map((step, index) => `
      <div class="step-fields" data-kind-initial="${step.kindTouched ? "" : stepKindOf(step)}" data-step-id="${escape(routineStepId(step, index))}" data-step-bgm="${step.bgm ? escape(JSON.stringify(step.bgm)) : ""}" data-step-video="${step.video ? escape(JSON.stringify(step.video)) : ""}"><div class="spread"><strong>ステップ ${index + 1}</strong><div class="step-buttons">
      ${iconButton("move-step-up", `ステップ ${index + 1} を上へ`, "up", `data-index="${index}" ${index === 0 ? "disabled" : ""}`)}
      ${iconButton("move-step-down", `ステップ ${index + 1} を下へ`, "down", `data-index="${index}" ${index === routine.steps.length - 1 ? "disabled" : ""}`)}
      </div></div>
      <label>行動<input name="step-name" maxlength="35" required value="${escape(step.name)}"></label>
      <div class="field-pair"><label>分数<input name="step-minutes" type="number" min="1" max="180" required value="${escape(step.minutes)}"></label>
      <label>進め方<select name="step-mode"><option value="manual" ${step.auto ? "" : "selected"}>手動完了</option>
      <option value="auto" ${step.auto ? "selected" : ""}>自動進行</option></select></label></div>
      <fieldset class="kind-pick"><legend>スタンプで仕分け</legend><div>${Object.entries(stepKinds).map(([kind, info]) =>
        `<label><input type="radio" name="step-kind-${index}" value="${kind}" ${(step.kindTouched ? step.kind ?? "none" : stepKindOf(step)) === kind ? "checked" : ""}>${kindStampImage(kind)}${info.label}</label>`).join("")}</div></fieldset>
      <small class="step-time-preview"></small>
      ${stepVideoFields(step)}
      ${button("remove-step", "この行動を消す", "plain danger step-remove", "minus", `data-index="${index}" aria-label="ステップ ${index + 1}（${escape(step.name || "名前なし")}）を消す" ${existing && routine.steps.length === 1 ? 'disabled title="最後の1つは消せません。ルーティンごと消すときは下の「このルーティンを消す」へ"' : ""}`)}
      </div>`).join("")}
    ${button("add-step", "行動を追加", "plain", "plus", routine.steps.length >= 20 ? "disabled" : "")}
    </div>
    </details>
    <p id="routine-save-error" class="hint" role="status" hidden></p>
    <div class="actions">${button("close-editor", "戻る")}<button type="submit" class="primary">保存</button></div>
    ${existing ? usaponRoom.archiveAvailable() ? catalogActions("routine", savedRoutine) : `<div class="routine-delete">
      ${button("ask-delete-routine", "このルーティンを消す", "plain danger", "minus")}
      <div class="routine-delete-confirm" hidden>
        <p class="hint">「${escape(routine.name)}」を消しますか？これまでの記録とスタンプは残ります。</p>
        <div class="actions">${button("keep-routine", "やめる")}${button("delete-routine", "消す", "primary danger", "", `data-id="${escape(routine.id)}"`)}</div>
      </div>
    </div>` : ""}</form>`;
  editor.querySelectorAll(".step-fields").forEach(updateRoutineVideoDraft);
  updateRoutineSchedulePreview();
  if (!editor.open) editor.showModal();
  if (focusIndex != null) editor.querySelectorAll('input[name="step-name"]')[focusIndex]?.focus();
}
// ルーティンと記録で使う印の意味（？から開く）
function iconHelp() {
  const editor = byId("editor");
  const row = (mark, title, text) => `<div class="icon-help-row"><span class="icon-help-mark">${mark}</span><div><strong>${title}</strong><small>${text}</small></div></div>`;
  editor.innerHTML = `<h2 id="editor-title">印の意味</h2>
    <h3 class="icon-help-heading">行動の見出し（押すたびに切り替わります）</h3>
    ${row(kindStampImage("none"), "なし", "仕分けなし。はじめはこれです。")}
    ${row(kindStampImage("habit"), "習慣", "毎日続けたいこと。記録の「できたスタンプ」で1週間の回数と、続いている日数が見られます。")}
    ${row(kindStampImage("todo"), "ToDo", "きょうやること。一回できたらおしまい。記録の「きょうの記録」に並びます。")}
    ${row(kindStampImage("wish"), "やりたいこと", "できたらうれしいこと。記録の「きょうの記録」に並びます。")}
    <p class="hint">行動の名前の頭に 😊 ✅ ❤️ を書いて保存しても仕分けられます。</p>
    <h3 class="icon-help-heading">そのほか</h3>
    ${row(`<span class="stamp-cell done icon-help-stamp"><span>${icon("star")}</span></span>`, "スタンプ", "できた日の印。マスを押すと付けたり外したりできます。")}
    ${row(icon("music"), "BGM", "ルーティンや行動ごとに流す音楽を選べます。")}
    ${row(icon("pencil"), "編集", "名前・曜日・時刻・行動・動画を変えたり、ルーティンを消したりできます。")}
    ${row(icon("play"), "動画ライブラリ", "一度追加した動画の一覧。名前を直したり消したりできます。")}
    <div class="actions">${button("close-editor", "閉じる", "primary")}</div>`;
  if (!editor.open) editor.showModal();
}
function videoLibraryEditor() {
  const editor = byId("editor");
  const used = id => routinesWithRun().filter(routine => routine.steps.some(step => step.video?.id === id));
  editor.innerHTML = `<h2 id="editor-title">${icon("play")} 動画ライブラリ</h2>
    <p class="hint">一度追加した動画はここに残ります。ルーティンの行動の「＋ 動画」から、何度でも選べます。名前はここで直せます。</p>
    ${state.videos?.length ? `<div class="list video-library">${state.videos.map(video => {
      const routines = used(video.id);
      return `<div class="video-library-row">
        <label><span class="sr-only">動画の名前</span><input name="library-video-name" data-id="${escape(video.id)}" maxlength="30" value="${escape(video.name)}"></label>
        <small>${video.url ? "リンク" : "端末の動画"}${routines.length ? ` · 使っているルーティン: ${routines.map(routine => escape(routine.name)).join("、")}` : " · いまは使っていません"}</small>
        ${button("ask-delete-video", "消す", "plain danger", "minus", `aria-label="${escape(video.name)}を消す"`)}
        <div class="video-delete-confirm" hidden>
          <p class="hint">${routines.length ? "使っている行動からも外れます。" : ""}この動画を消しますか？</p>
          <div class="actions">${button("keep-video", "やめる")}${button("delete-video", "消す", "primary danger", "", `data-id="${escape(video.id)}"`)}</div>
        </div>
      </div>`;
    }).join("")}</div>` : '<p class="empty">まだ動画はありません。ルーティンの行動に動画を追加すると、ここに並びます。</p>'}
    <div class="actions">${button("close-editor", "閉じる", "primary")}</div>`;
  if (!editor.open) editor.showModal();
}
function stepVideoFields(step) {
  return `<details class="routine-option routine-video-options" ${step.videoOpen ? "open" : ""}>
    <summary><span aria-hidden="true">${icon("plus")}</span> 動画<span class="routine-video-indicator" hidden>添付あり</span></summary>
    <div class="routine-video-fields">
      <details class="routine-video-help" ${step.videoHelpOpen ? "open" : ""}>
        <summary aria-label="動画の添付方法" title="動画の添付方法">?</summary>
        <p class="hint">行動ごとに動画を1本登録できます。一度追加した動画は「動画ライブラリ」に残るので、ほかの行動でも選べます。ファイルはアプリ内で再生し、リンクは動画ページを開きます。</p>
      </details>
      ${state.videos?.length ? `<label>前に使った動画から選ぶ<select name="routine-video-pick">
        <option value="">（ここから選ぶ）</option>
        ${state.videos.map(video => `<option value="${escape(video.id)}" ${(step.videoPick ?? (step.videoUrl ? "" : step.video?.id)) === video.id ? "selected" : ""}>${escape(video.name)}${video.url ? "（リンク）" : ""}</option>`).join("")}
      </select></label>` : ""}
      <label>新しく動画を追加<input type="file" name="routine-video" accept="video/*,.mp4,.mov,.m4v,.webm"></label>
      <label>動画リンク<input type="url" name="routine-video-url" value="${escape(step.videoUrl ?? step.video?.url ?? "")}" placeholder="https://…" inputmode="url" autocapitalize="off" spellcheck="false"></label>
      <label>動画の名前<input name="routine-video-title" maxlength="30" value="${escape(step.videoTitle ?? step.video?.name ?? "")}" placeholder="例: 朝のストレッチ"></label>
      <p class="hint routine-video-name" hidden></p>
      ${button("remove-routine-video", "動画を外す", "plain", "minus", "hidden")}
      <p class="hint routine-video-error" role="status"></p>
    </div>
  </details>`;
}

function updateRoutineVideoDraft(fields) {
  const link = fields.querySelector('[name="routine-video-url"]').value.trim();
  const draft = routineVideoDrafts.get(fields.dataset.stepId);
  const saved = fields.dataset.stepVideo ? JSON.parse(fields.dataset.stepVideo) : undefined;
  const picked = draft?.pick ? state.videos?.find(video => video.id === draft.pick) : undefined;
  const name = link ? "動画リンク" : draft === null ? "" : picked ? picked.name : draft?.name ?? (saved?.id && !saved.url ? saved.name : "");
  fields.querySelector(".routine-video-indicator").hidden = !name;
  const status = fields.querySelector(".routine-video-name");
  status.textContent = name;
  status.hidden = !name;
  fields.querySelector('[data-action="remove-routine-video"]').hidden = !name;
}

function updateRoutineSchedulePreview() {
  const draft = readDraft();
  const schedule = routineSchedule(draft.time, draft.steps.length ? draft.steps : [{ minutes: 1 }]);
  byId("routine-end-preview").textContent = schedule.length ? `終了予定 ${schedule.at(-1).to}` : "";
  byId("editor").querySelectorAll(".step-time-preview").forEach((label, index) => {
    const slot = schedule[index];
    label.textContent = slot ? `${slot.from} → ${slot.to}（${draft.steps[index].minutes || "–"}分）` : "";
  });
}

function changeSteps(action, index) {
  const draft = readDraft();
  const steps = draft.steps;
  if (action === "add-step") {
    steps.push({ id: uid(), name: "", minutes: 1, auto: false });
    routineEditor(draft, steps.length - 1);
    return;
  }
  if (action === "remove-step") {
    routineVideoDrafts.delete(steps[index].id);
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
  updateRoom(now);
  showReward();
  showLoginBonus({ automatic: true });
}
function toggleTimer(now) {
  const run = state.presetRun;
  const watch = state.stopwatch;
  if (run) {
    if (run.paused == null) run.paused = timerLeft(run, now);
    else {
      if (run.preset.rest) unlockPomodoroSound();
      run.end = now + run.paused;
      run.paused = null;
    }
  } else if (watch) {
    if (watch.since != null) {
      watch.elapsed = watchTime(watch, now);
      watch.since = null;
    } else watch.since = now;
  }
  syncSessionBgm({ retry: true });
}
const guideSteps = [
  ["home", "おへや", '#nav [data-page="home"]', "つつくと、にっこり跳ねます。部屋は時間帯で明るさが変わります。"],
  ["timer", "タイマー", '#nav [data-page="timer"]', `「5分だけ」を選んでスタート。集中が終わると${activityPoints}ポイント。長さの変更やストップウォッチも使えます。`],
  ["routine", "ルーティン", '#nav [data-page="routine"]', "行動を順番に登録できます。動画を1本登録すると、設定時刻のお知らせから動画を見て始められます。"],
  ["moon", "おやすみ", '#nav [data-page="sleep"]', "寝る時間と起きる時間の目標を決め、「おやすみ」「おはよう」で実際の時刻を記録できます。"],
  ["records", "記録", '#nav [data-page="records"]', "集中・ルーティン・おやすみの記録を見返せます。"],
  ["star", "ポイント交換所", "#header .points", "ためたポイントで、部屋に飾る家具や着せ替えと交換できます。"],
];
let avatarChoice;
function avatarEditor() {
  avatarChoice = { value: mikkeProfileAvatar.valid(state.settings.avatar) ? state.settings.avatar : "", busy: false, version: 0 };
  return `<fieldset class="mikke-avatar-field"><legend>あなたのアイコン</legend>
    <div class="mikke-avatar-row"><span data-avatar-preview>${mikkeProfileAvatar.image(avatarChoice.value) || icon("ribbon")}</span>
    <label class="mikke-avatar-pick">写真・イラストを選ぶ<input type="file" data-avatar-file accept="image/*"></label>
    <button class="plain" type="button" data-avatar-remove ${avatarChoice.value ? "" : "hidden"}>外す</button></div>
    <p data-avatar-note class="hint" role="status" hidden></p></fieldset>`;
}
function setAvatarPreview(editor, draft) {
  editor.querySelector("[data-avatar-preview]").innerHTML = mikkeProfileAvatar.image(draft.value) || icon("ribbon");
  editor.querySelector("[data-avatar-remove]").hidden = !draft.value;
}
document.addEventListener("change", async event => {
  if (!event.target.matches("[data-avatar-file]")) return;
  const file = event.target.files[0], draft = avatarChoice;
  if (!file || !draft) return;
  const form = event.target.closest("form"), note = form.querySelector("[data-avatar-note]");
  const version = ++draft.version;
  draft.busy = true;
  note.hidden = true;
  form.querySelector('[type="submit"]').disabled = true;
  try {
    const result = await mikkeProfileAvatar.square(file);
    if (!form.isConnected || draft !== avatarChoice || version !== draft.version) return;
    draft.value = result;
    setAvatarPreview(form, draft);
  } catch (error) {
    if (!form.isConnected || draft !== avatarChoice || version !== draft.version) return;
    note.textContent = error.message?.includes("16MB") ? error.message : "画像を開けなかったよ。別の写真やイラストを選んでね。";
    note.hidden = false;
  } finally {
    if (form.isConnected && draft === avatarChoice && version === draft.version) {
      draft.busy = false;
      form.querySelector('[type="submit"]').disabled = false;
      event.target.value = "";
    }
  }
});
document.addEventListener("click", event => {
  const action = event.target.closest("[data-avatar-remove]");
  if (!action || !avatarChoice) return;
  const form = action.closest("form");
  avatarChoice.version++;
  avatarChoice.busy = false;
  avatarChoice.value = "";
  form.querySelector('[type="submit"]').disabled = false;
  form.querySelector("[data-avatar-file]").value = "";
  form.querySelector("[data-avatar-note]").hidden = true;
  setAvatarPreview(form, avatarChoice);
});
function nameSettings(step = "settings") {
  const editor = byId("editor");
  editor.classList.remove("walkthrough");
  editor.dataset.intro = String(step !== "settings");
  const mascotInput = `<label>わたしの名前<input name="mascot-name" maxlength="14" value="${escape(state.settings.mascot)}" placeholder="ミッケ"></label>`;
  const ownerInput = `<label>あなたのお名前<input name="profile-name" maxlength="14" autocomplete="nickname" value="${escape(state.settings.name)}"></label>`;
  if (step === "mascot") {
    editor.innerHTML = `<h2 id="editor-title">はじめまして</h2>
      <p class="name-intro">私に名前をつけてね。</p>
      <form data-form="names" data-step="mascot">${mascotInput}
      <button type="submit" class="primary">次へ</button></form>`;
  } else if (step === "owner") {
    editor.innerHTML = `<h2 id="editor-title">あなたのお名前を教えてね</h2>
      <form data-form="names" data-step="owner">${ownerInput}
      <p class="hint">名前はあとから左上のリボンで変えられます。</p>
      <div class="actions">${button("guide-step", "あとで決める", "secondary", "", 'data-index="0" data-id="intro"')}
      <button type="submit" class="primary">使い方を見る</button></div></form>`;
  } else {
    editor.innerHTML = `${usaponRoom.active() ? `<header class="spread room-settings-head"><h2 id="editor-title">お名前とおへやの設定</h2>${button("close-editor", "×", "secondary room-settings-close", "", 'aria-label="おへやの設定を閉じる" title="閉じる"')}</header>` : '<h2 id="editor-title">お名前とおへやの設定</h2>'}
      <form data-form="names" data-step="settings">${mascotInput}${ownerInput}${avatarEditor()}
      <label>おへやの名前<input name="room-name" maxlength="24" value="${escape(state.settings.room)}" placeholder="${escape(roomNameFor(state.settings.mascot))}"></label>
      <label>おへやの色<select name="room-theme">${Object.entries(roomThemes).map(([id, label]) =>
        `<option value="${id}" ${roomTheme() === id ? "selected" : ""}>${label}</option>`).join("")}</select></label>
      <label>小物の色<select name="room-accent">${Object.entries(roomAccentChoices).map(([id, label]) =>
        `<option value="${id}" ${roomAccentChoice() === id ? "selected" : ""}>${label}</option>`).join("")}</select></label>
      <label>キャラクター<select name="character">${availableCharacters().map(id =>
        `<option value="${id}" ${selectedCharacter() === id ? "selected" : ""}>${characterNames[id]}</option>`).join("")}</select></label>
      ${state.settings.daikonUnlocked && state.settings.deerUnlocked && state.settings.mocchanUnlocked && state.settings.kinakoUnlocked && jukenUnlocked() ? "" : '<details class="routine-option"><summary>ひみつの合言葉</summary><label>合言葉<input name="character-code" maxlength="24" autocomplete="off" spellcheck="false"></label></details>'}
      ${state.settings.kinakoUnlocked ? `<label class="inline-check"><input type="checkbox" name="kinako-mode" ${state.settings.kinakoMode ? "checked" : ""}>おはぎモード（おはぎ達の仕事を見る）</label>${state.settings.kinakoMode ? '<button type="button" class="plain" data-k="logout">おはぎモードのログアウト</button>' : ""}` : ""}
      ${jukenUnlocked() ? `<label class="inline-check"><input type="checkbox" name="juken-mode" ${state.settings.jukenMode ? "checked" : ""}>受験生モード（朝の40分とワークの予定）</label>` : ""}
      ${state.settings.mascotPlace ? button("reset-mascot-place", `${escape(mascotName())}の場所と大きさをもとに戻す`, "plain") : ""}
      <fieldset><legend>おへやに置くもの</legend>${roomLayers.map(layer =>
        `<label class="inline-check"><input type="checkbox" name="room-layer" value="${layer.id}" ${state.settings.layers.includes(layer.id) ? "checked" : ""}>${layer.title}</label>`).join("")}</fieldset>
      <div class="actions">${button("close-editor", "戻る")}<button type="submit" class="primary">保存</button></div>
      ${button("guide-step", "使い方を見直す", "plain", "", 'data-index="0"')}${usaponRoom.settingsMarkup()}</form>`;
  }
  if (!editor.open) editor.showModal();
}
function showGuide(index, firstTime) {
  const editor = byId("editor");
  const [symbol, title, target, description] = guideSteps[index];
  const source = firstTime ? 'data-id="intro"' : "";
  const last = index === guideSteps.length - 1;
  if (index === 0 && page !== "home") {
    navigate("home");
    render();
  }
  editor.dataset.intro = String(firstTime);
  editor.classList.add("walkthrough");
  editor.innerHTML = `<div id="guide-spotlight" aria-hidden="true"></div>
    <div class="card guide" id="guide-popup">
    <header class="spread"><span class="tag">使い方 · ${index + 1} / ${guideSteps.length}</span>
      ${button("finish-guide", last ? "とじる" : "説明を閉じる", "guide-close", "", source)}</header>
    ${tile(symbol)}<h2 id="editor-title" tabindex="-1">${title}</h2>
    <p>${description}</p>
    <div class="actions">
      ${index ? button("guide-step", "戻る", "secondary", "", `data-index="${index - 1}" ${source}`) : ""}
      ${last ? button("finish-guide", firstTime ? "はじめる" : "使い方を閉じる", "primary", "check", source) :
        button("guide-step", "次へ", "primary", "", `data-index="${index + 1}" ${source}`)}
    </div></div>`;
  byId("guide-spotlight").dataset.target = target;
  if (!editor.open) editor.showModal();
  positionGuide();
  byId("editor-title").focus({ preventScroll: true });
}
function positionGuide() {
  const spotlight = byId("guide-spotlight");
  if (!spotlight || !byId("editor").open) return;
  const anchor = document.querySelector(spotlight.dataset.target);
  if (!anchor) return;
  const target = anchor.getBoundingClientRect();
  const popup = byId("guide-popup");
  Object.assign(spotlight.style, {
    left: `${target.left - 3}px`, top: `${target.top - 3}px`,
    width: `${target.width + 6}px`, height: `${target.height + 6}px`,
  });
  const preferredTop = target.top > window.innerHeight / 2 ? target.top - popup.offsetHeight - 15 : target.bottom + 15;
  popup.style.top = `${Math.max(10, Math.min(preferredTop, window.innerHeight - popup.offsetHeight - 10))}px`;
}
function finishGuide(firstTime) {
  if (firstTime) {
    state.settings.introduced = true;
    revealRoomIntro();
    save();
    render();
  }
  byId("editor").close();
}
function editAction(action, id, index) {
  switch (action) {
    case "manual-record-open": manualRecordEditor(); break;
    case "manual-record-remove": removeManualRecord(id); break;
    case "open-settings": nameSettings(); break;
    case "guide-step": showGuide(index, id === "intro"); break;
    case "finish-guide": finishGuide(id === "intro"); break;
    case "add-preset": presetEditor(); break;
    case "edit-preset": { const preset=activePresets().find(item=>item.id===id); if (preset) presetEditor(preset); break; }
    case "add-routine": routineEditor({ id: uid(), name: "", time: "07:00", days: [], scheduled: false, steps: [] }); break;
    case "edit-routine": { const routine=selectedRoutine(id); if (routine) routineEditor(routine); break; }
    case "close-editor": byId("editor").close(); break;
    default: changeSteps(action, index);
  }
}
const editActions = new Set(["manual-record-open","manual-record-remove","open-settings", "guide-step", "finish-guide", "add-preset", "edit-preset", "add-routine", "edit-routine", "close-editor", "add-step", "remove-step", "move-step-up", "move-step-down"]);
function commitAndRender() {
  const saved = save();
  render();
  showReward();
  return saved;
}
document.addEventListener("toggle", event => {
  const agenda = event.target;
  if (!agenda.isConnected || !agenda.matches("details.routine-agenda")) return;
  openRoutineAgenda = agenda.open ? agenda.dataset.runId : "";
}, true);

let agendaTouch;
document.addEventListener("touchstart", event => {
  const target = event.target.closest(".routine-agenda > summary, [data-agenda-step]");
  agendaTouch = target && event.touches.length === 1
    ? { target, x: event.touches[0].clientX, y: event.touches[0].clientY }
    : null;
}, { passive: true });
document.addEventListener("touchcancel", () => { agendaTouch = null; }, { passive: true });
document.addEventListener("touchend", event => {
  const gesture = agendaTouch;
  agendaTouch = null;
  if (!gesture?.target.isConnected || event.touches.length) return;
  const touch = event.changedTouches[0];
  const dx = touch.clientX - gesture.x;
  const dy = touch.clientY - gesture.y;
  if (gesture.target.matches("summary") && dy < -30 && Math.abs(dx) < -dy) {
    event.preventDefault();
    gesture.target.parentElement.open = true;
    openRoutineAgenda = gesture.target.parentElement.dataset.runId;
  } else if (gesture.target.matches("[data-agenda-step]") && dx < -45 && Math.abs(dy) < -dx) {
    event.preventDefault();
    gesture.target.querySelector('[data-action="routine-skip-step"]').click();
  }
}, { passive: false });

document.addEventListener("click", event => {
  const target = event.target.closest("button[data-action]");
  if (!target) return;
  const { action, id, index, page: destination } = target.dataset;
  if (byId("editor").dataset.routineBusy) return;
  if (action.startsWith("catalog-")) { catalogAction(action, target); return; }
  if (action === "login-open") { loginBonusOffered = true; showLoginBonus(); return; }
  if (action === "login-close") { byId("login-bonus").close(); return; }
  if (action === "login-claim") {
    target.disabled = true;
    claimLoginBonus().catch(() => {
      byId("login-bonus").querySelector("p").textContent = "保存できませんでした。もう一度お試しください。";
    }).finally(() => { target.disabled = false; });
    return;
  }
  if (action === "routine-test-notification") {
    testRoutineNotification(byId("routine-notification-status"), target);
    return;
  }
  if (action === "routine-use-now") {
    byId("routine-start-time").value = localClockTime(new Date());
    updateRoutineSchedulePreview();
    return;
  }
  if (action === "remove-routine-video") {
    const fields = target.closest(".step-fields");
    routineVideoDrafts.set(fields.dataset.stepId, null);
    fields.querySelector('[name="routine-video"]').value = "";
    const urlInput = fields.querySelector('[name="routine-video-url"]');
    urlInput.value = "";
    urlInput.setCustomValidity("");
    const pick = fields.querySelector('[name="routine-video-pick"]');
    if (pick) pick.value = "";
    fields.querySelector('[name="routine-video-title"]').value = "";
    fields.querySelector(".routine-video-error").textContent = "";
    updateRoutineVideoDraft(fields);
    return;
  }
  if (action === "ask-delete-routine" || action === "keep-routine") {
    const box = target.closest(".routine-delete");
    box.querySelector(".routine-delete-confirm").hidden = action === "keep-routine";
    box.querySelector('[data-action="ask-delete-routine"]').hidden = action === "ask-delete-routine";
    box.querySelector(action === "ask-delete-routine" ? '[data-action="keep-routine"]' : '[data-action="ask-delete-routine"]').focus();
    return;
  }
  if (action === "delete-routine") {
    if (usaponRoom.archiveAvailable()) return;
    const routine = selectedRoutine(id);
    if (!routine) return;
    state.routines = state.routines.filter(item => item !== routine);
    delete state.routineReminders?.[id];
    state.settings.hiddenRoutineStamps = state.settings.hiddenRoutineStamps?.filter(item => item !== id);
    if (routineChoice === id) routineChoice = state.routines[0]?.id;
    removeUnusedRoutineVideos(routine);
    byId("editor").close();
    byId("announcer").textContent = `${routine.name}を消しました。`;
    commitAndRender();
    return;
  }
  if (action === "hide-routine-stamps") {
    state.settings.hiddenRoutineStamps = [...new Set([...(state.settings.hiddenRoutineStamps ?? []), id])];
    byId("announcer").textContent = "できたスタンプから外しました。ルーティンの編集画面で戻せます。";
    commitAndRender();
    return;
  }
  if (action === "calendar-day") {
    calendarDayDetail(id);
    return;
  }
  if (action === "remove-day-stamp") {
    removeStamp(index, id);
    save();
    calendarDayDetail(index);
    render();
    return;
  }
  if (action === "calendar-move") {
    calendarOffset = Math.min(0, calendarOffset + Number(index));
    render();
    byId("main").querySelector(`[data-action="calendar-move"][data-index="${index}"]`)?.focus({ preventScroll: true });
    return;
  }
  if (action === "icon-help") {
    iconHelp();
    return;
  }
  if (action === "open-video-library") {
    videoLibraryEditor();
    return;
  }
  if (action === "ask-delete-video" || action === "keep-video") {
    const row = target.closest(".video-library-row");
    row.querySelector(".video-delete-confirm").hidden = action === "keep-video";
    row.querySelector('[data-action="ask-delete-video"]').hidden = action === "ask-delete-video";
    return;
  }
  if (action === "delete-video") {
    deleteLibraryVideo(id);
    save();
    videoLibraryEditor();
    render();
    return;
  }
  if (action.startsWith("bgm-")) {
    reconcile(Date.now());
    handleBgmAction(action, id, index);
    return;
  }
  if (action === "open-settings" && Date.now() < ignoreRibbonClickUntil) return;
  if (action === "reset-mascot-place") {
    delete state.settings.mascotPlace;
    byId("editor").close();
    commitAndRender();
    return;
  }
  if (action === "poke-mikke") {
    pokeMikke(target);
    return;
  }
  if (action === "shop-group" || action === "shop-category") {
    if (action === "shop-group") shopGroup = id;
    else shopCategories[shopGroup] = id;
    render();
    byId("main").querySelector(`[data-action="${action}"][data-id="${id}"]`)?.focus({ preventScroll: true });
    return;
  }
  if (editActions.has(action)) {
    if (action === "add-routine" || action === "edit-routine") routineVideoDrafts.clear();
    editAction(action, id, Number(index));
    return;
  }
  const now = Date.now();
  reconcile(now);
  switch (action) {
    case "navigate": navigate(destination); break;
    case "redeem-good": changeGood(id, true); break;
    case "toggle-good": changeGood(id, false); break;
    case "start-decor":
      navigate("home");
      decorating = true;
      selectedFurniture = undefined;
      roomIntroUntil = roomMessageUntil = 0;
      break;
    case "finish-decor": decorating = false; break;
    case "decor-item":
      if (selectedFurniture === id) selectedFurniture = undefined;
      if (roomLayers.some(layer => layer.id === id)) {
        if (state.settings.layers.includes(id)) state.settings.layers = state.settings.layers.filter(layer => layer !== id);
        else state.settings.layers.push(id);
      } else changeGood(id, false);
      break;
    case "flip-furniture":
      if (selectedFurniture) state.settings.flipped[selectedFurniture] = !state.settings.flipped[selectedFurniture];
      break;
    case "greet":
      if (decorating || now < ignoreGreetUntil) return;
      cheer();
      hakoniwaMode.poked();
      greeting = greeting === "きてくれて、うれしいな！" ? "きょうは、なにから始めよう？" : "きてくれて、うれしいな！";
      roomMessageUntil = now + roomTextDuration;
      break;
    case "pick-timer": if (id === "watch" || activePresets().some(p => p.id === id)) timerMode = id; break;
    case "start-timer":
      if (id === "watch" && !state.presetRun && !state.stopwatch) state.stopwatch = { id: uid(), since: now, elapsed: 0 };
      else if (id !== "watch") startPreset(activePresets().find(preset => preset.id === id), now);
      syncSessionBgm({ retry: true });
      break;
    case "toggle-timer": toggleTimer(now); break;
    case "finish-focus": finishFocus(now); break;
    case "cancel-timer":
      if (!finishFocus(now)) { state.presetRun = null; syncSessionBgm(); }
      break;
    case "finish-watch": {
      const watch = state.stopwatch;
      if (!watch) break;
      const duration = watchTime(watch, now);
      if (duration >= 1000) record({
        id: watch.id, type: "watch", name: "ストップウォッチ", at: now, duration,
        ...(duration >= watchRewardMinimum ? { points: activityPoints } : {}),
      });
      state.stopwatch = null;
      syncSessionBgm();
      byId("announcer").textContent = duration >= watchRewardMinimum ? `計測を記録しました。＋${activityPoints}ポイント！` : duration >= 1000 ? "計測を記録しました。" : "計測は1秒未満でした。";
      break;
    }
    case "start-routine": {
      if (state.routineRun) break;
      const routine = selectedRoutine(id);
      if (!routine) return;
      const step = routine.steps[0];
      const begin = () => {
        if (state.routineRun || selectedRoutine(id) !== routine) return;
        startRoutine(routine, Date.now());
        navigate("routine");
        commitAndRender();
      };
      if (step.video?.url) {
        if (openRoutineVideoLink(step.video)) begin();
      } else if (step.video) playRoutineVideo(step, begin);
      else startRoutine(routine, now);
      break;
    }
    case "replay-routine-video": {
      const run = state.routineRun;
      const step = run.routine.steps[run.index];
      const begin = () => {
        if (state.routineRun?.id !== run.id || run.end != null) return;
        run.end = Date.now() + step.minutes * minute;
        syncSessionBgm();
        commitAndRender();
      };
      if (step.video.url) {
        if (openRoutineVideoLink(step.video)) begin();
      } else playRoutineVideo(step, begin);
      break;
    }
    case "start-step-without-video": {
      const run = state.routineRun;
      if (run?.end === null) {
        run.end = now + run.routine.steps[run.index].minutes * minute;
        syncSessionBgm();
      }
      break;
    }
    case "dismiss-routine-reminder": delete state.routineReminders?.[id]; break;
    case "routine-skip-step":
    case "routine-undo-skip": {
      const run = state.routineRun;
      const targetIndex = Number(index);
      if (run?.id !== id || targetIndex <= run.index || !run.routine.steps[targetIndex]) return;
      const skipped = run.skipped ??= [];
      if (action === "routine-skip-step" && !skipped.includes(targetIndex)) skipped.push(targetIndex);
      if (action === "routine-undo-skip") run.skipped = skipped.filter(item => item !== targetIndex);
      openRoutineAgenda = run.id;
      const stepName = run.routine.steps[targetIndex].name;
      byId("announcer").textContent = action === "routine-skip-step" ? `${stepName}を今回だけ飛ばします。` : `${stepName}を予定に戻しました。`;
      commitAndRender();
      document.querySelector(".routine-agenda > summary")?.focus({ preventScroll: true });
      return;
    }
    case "routine-step-mode": {
      const run = state.routineRun;
      if (!run || run.index !== Number(index)) break;
      run.stepAuto = id === "auto";
      if (run.stepAuto && run.end != null && now >= run.end) advanceStep(now);
      break;
    }
    case "complete-step": {
      const run = state.routineRun;
      if (run?.end != null && !stepAuto(run)) advanceStep(now);
      break;
    }
    case "routine-skip-current": {
      const run = state.routineRun;
      if (run?.id === id && run.index === Number(index)) advanceStep(now, true);
      break;
    }
    case "cancel-routine":
      if (state.routineRun?.id === id) confirmRoutineCancel(state.routineRun);
      return;
    case "cycle-step-kind": {
      const kind = nextStepKind[kindOfName(id)];
      setStepKind(id, kind);
      byId("announcer").textContent = kind === "none" ? `${id}の仕分けを外しました。` : `${id}を「${stepKinds[kind].label}」にしました。`;
      commitAndRender();
      byId("main").querySelector(`[data-action="cycle-step-kind"][data-id="${CSS.escape(id)}"]`)?.focus({ preventScroll: true });
      return;
    }
    case "routine-done-today":
    case "toggle-stamp": {
      const offset = action === "toggle-stamp" ? Number(index) : 0;
      const date = new Date(now);
      const dayDate = offset ? new Date(date.getFullYear(), date.getMonth(), date.getDate() - offset, 12) : date;
      const routine = selectedRoutine(id);
      let done;
      let label;
      if (action === "routine-done-today" || target.dataset.kind === "routine") {
        if (!routine) return;
        done = toggleRoutineDone(routine, dayDate);
        label = routine.name;
      } else {
        const day = dateKey(dayDate);
        done = !hasStamp(day, id);
        if (done) addStamp(day, id);
        else removeStamp(day, id);
        label = id.slice(2);
      }
      byId("announcer").textContent = done ? `${label}にスタンプを付けました。` : `${label}のスタンプを外しました。`;
      if (done) cheer();
      commitAndRender();
      byId("main").querySelector(`[data-action="${action}"][data-id="${CSS.escape(id)}"]${action === "toggle-stamp" ? `[data-index="${offset}"]` : ""}`)?.focus({ preventScroll: true });
      return;
    }
    case "confirm-cancel-routine":
      if (state.routineRun?.id !== id) return;
      clearRoutineRun();
      break;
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
document.addEventListener("submit", async event => {
  const form = event.target;
  const kind = form.dataset.form;
  if (!kind) return;
  event.preventDefault();
  const data = new FormData(form);
  if (kind === "manual-record") { saveManualRecord(form, data); return; }
  if (kind === "bgm-list") {
    const name = data.get("list-name").trim();
    if (!name) return;
    const { lists } = timerBgm.prefs();
    const editingId = bgmListEdit === "rename" ? timerBgm.activeList(bgmChoice())?.id : null;
    if (lists.some(list => list.id !== editingId && normalizedBgmListName(list.name) === normalizedBgmListName(name))) {
      const error = byId("bgm-name-error");
      error.textContent = "同じ名前のリストがあります。別の名前にしてください。";
      error.hidden = false;
      form.elements["list-name"].focus();
      return;
    }
    if (bgmListEdit === "new" && lists.length < 12) {
      const list = { id: timerBgm.idFor(), name, ids: [] };
      timerBgm.set({ lists: [...lists, list] });
      setBgmChoice({ listId: list.id, mode: bgmChoice().mode === "one" ? "all" : bgmChoice().mode });
    } else if (bgmListEdit === "rename" && timerBgm.activeList(bgmChoice())) {
      changeBgmList({ ...timerBgm.activeList(bgmChoice()), name });
    }
    bgmListEdit = "";
    applyBgmChoice();
    return;
  }
  if (kind === "names") {
    const step = form.dataset.step;
    const profileBefore = step === "settings" ? { ...state.settings } : null;
    if (step === "settings" && avatarChoice?.busy) return;
    const code = data.get("character-code")?.normalize("NFKC").replace(/\s/g, "");
    const kinakoCode = isKinakoCode(code);
    const deerCode = code === "しかせんべい" || code === "シカセンベイ";
    const mocchanCode = code === "もっちゃん";
    // 合言葉「じゅけん」は、受験生モードを選ぶチェックを出すだけ（オンにするかは本人が選ぶ）
    const jukenNew = step === "settings" && isJukenCode(code) && !jukenUnlocked();
    if (code && !kinakoCode && !deerCode && !mocchanCode && !isJukenCode(code) && code !== "ぽりぽり" && code !== "ポリポリ") {
      const field = form.elements["character-code"];
      field.setCustomValidity("合言葉がちがうみたい。");
      field.reportValidity();
      return;
    }
    if (data.has("mascot-name")) state.settings.mascot = data.get("mascot-name").trim();
    if (data.has("profile-name")) state.settings.name = data.get("profile-name").trim();
    if (step !== "settings") {
      save();
      render();
      if (step === "mascot") nameSettings("owner");
      else showGuide(0, true);
    } else {
      state.settings.room = data.get("room-name").trim();
      state.settings.layers = data.getAll("room-layer");
      const theme = form.elements["room-theme"];
      if (theme.dataset.explicit && Object.hasOwn(roomThemes, theme.value)) state.settings.roomTheme = theme.value;
      const accent = data.get("room-accent");
      if (Object.hasOwn(roomAccentChoices, accent)) state.settings.roomAccent = accent;
      if (state.settings.kinakoUnlocked) state.settings.kinakoMode = data.has("kinako-mode");
      if (jukenUnlocked()) state.settings.jukenMode = data.has("juken-mode");
      if (kinakoCode) {
        state.settings.kinakoUnlocked = true;
        state.settings.kinakoMode = true;
        const character = data.get("character");
        if (availableCharacters().includes(character)) state.settings.character = character;
      } else if (deerCode) {
        state.settings.deerUnlocked = true;
        state.settings.character = "deer";
      } else if (mocchanCode) {
        state.settings.mocchanUnlocked = true;
        state.settings.character = "mocchan";
      } else if (code && !isJukenCode(code)) {
        state.settings.daikonUnlocked = true;
        state.settings.character = "daikon";
      } else {
        const character = data.get("character");
        if (availableCharacters().includes(character)) state.settings.character = character;
      }
      if (jukenNew) state.settings.jukenUnlocked = true;
      if (avatarChoice?.value) state.settings.avatar = avatarChoice.value;
      else delete state.settings.avatar;
      if (!save()) {
        state.settings = profileBefore;
        const note = form.querySelector("[data-avatar-note]");
        note.textContent = "端末に保存できなかったよ。空き容量を確認してもう一度試してね。";
        note.hidden = false;
        return;
      }
      revealRoomIntro();
      byId("editor").close();
      render();
      showReward();
      if (deerCode) byId("announcer").textContent = "しかが遊びにきました。";
      if (mocchanCode) byId("announcer").textContent = "もっちゃんが遊びにきました。";
      if (jukenNew) {
        nameSettings("settings");
        byId("editor").querySelector('[name="juken-mode"]')?.focus();
        byId("announcer").textContent = "受験生モードを選べるようになりました。";
      }
    }
    return;
  }
  if (kind === "add-done") {
    const name = splitKindStamp(data.get("done-name")).name;
    if (!name) return;
    const doneKind = splitKindStamp(data.get("done-name")).kind ?? data.get("done-kind") ?? "todo";
    rememberKind(name, doneKind);
    addStamp(dateKey(Date.now()), stepStampKey(name));
    byId("announcer").textContent = `${name}を、きょうの記録に書き足しました。`;
    cheer();
    commitAndRender();
    return;
  }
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
  for (const input of form.querySelectorAll('input[name="name"][required], input[name="step-name"]')) {
    if (input.value.trim()) continue;
    input.setCustomValidity("名前を入力してください。");
    input.reportValidity();
    return;
  }
  if (kind === "preset") {
    const preset = activePresets().find(item => item.id === form.dataset.id);
    if (form.dataset.id && !preset) return;
    const work = Number(data.get("work"));
    const pomodoro = data.get("preset-type") === "pomodoro";
    const rest = pomodoro ? Number(data.get("rest")) : 0;
    const name = data.get("name").trim() || (pomodoro ? `ポモドーロ ${work}分` : `${work}分タイマー`);
    const values = { name, work, rest };
    if (preset) Object.assign(preset, values);
    else {
      timerMode = uid();
      state.presets.push({ id: timerMode, ...values });
    }
  }
  if (kind === "routine") {
    const draft = readDraft();
    if (state.routines.some(item=>item.id===draft.id&&isArchived(item))) return;
    if (draft.scheduled && !draft.days.length) {
      const day = form.querySelector('input[name="day"]');
      day.setCustomValidity("自動開始する曜日を選んでください。");
      day.reportValidity();
      return;
    }
    draft.name = draft.name.trim();
    draft.steps = draft.steps.map(({ kindTouched, ...step }) => {
      const parsed = splitKindStamp(step.name);
      const name = parsed.name || step.name.trim();
      // スタンプを触っていなければ、その名前で覚えている仕分けを使う
      const kind = parsed.kind ?? (kindTouched ? step.kind : stepKindOf({ name }));
      return { ...step, name: parsed.name || step.name.trim(), minutes: Number(step.minutes), kind: kind === "none" ? undefined : kind };
    });
    for (const step of draft.steps) rememberKind(step.name, step.kind ?? "none");
    const hidden = new Set(state.settings.hiddenRoutineStamps ?? []);
    if (form.querySelector('[name="show-stamps"]')?.checked) hidden.delete(draft.id);
    else hidden.add(draft.id);
    state.settings.hiddenRoutineStamps = [...hidden];
    if (!draft.steps.length) draft.steps.push({ id: uid(), name: draft.name, minutes: 1, auto: false });
    const editor = byId("editor");
    if (editor.dataset.routineBusy) return;
    const files = [];
    const previousVideos = state.videos ?? [];
    const videos = previousVideos.map(video => ({ ...video }));
    const fields = [...form.querySelectorAll(".step-fields")];
    for (const [index, step] of draft.steps.entries()) {
      const { videoUrl, videoOpen, videoHelpOpen, videoTitle, videoPick, ...savedStep } = step;
      draft.steps[index] = savedStep;
      const url = routineVideoUrl(videoUrl);
      if (videoUrl && !url) {
        const input = fields[index].querySelector('[name="routine-video-url"]');
        input.setCustomValidity("http:// または https:// で始まる動画リンクを入力してください。");
        input.reportValidity();
        return;
      }
      const file = routineVideoDrafts.get(step.id);
      if (url) {
        let entry = videos.find(video => video.url === url.href);
        if (!entry) videos.push(entry = { id: uid(), name: videoTitle || url.hostname, url: url.href, added: Date.now() });
        else if (videoTitle) entry.name = videoTitle;
        savedStep.video = { id: entry.id, url: entry.url, name: entry.name };
      } else if (file?.pick) {
        const entry = videos.find(video => video.id === file.pick);
        if (entry) {
          if (videoTitle) entry.name = videoTitle;
          savedStep.video = { id: entry.id, name: entry.name, ...(entry.url ? { url: entry.url } : {}) };
        } else delete savedStep.video;
      } else if (file) {
        const entry = { id: uid(), name: videoTitle || videoTitleFromFile(file.name), added: Date.now() };
        videos.push(entry);
        savedStep.video = { id: entry.id, name: entry.name };
        files.push({ id: entry.id, file });
      } else if (file === null || savedStep.video?.url) delete savedStep.video;
      else if (savedStep.video && videoTitle) {
        const entry = videos.find(video => video.id === savedStep.video.id);
        if (entry) entry.name = videoTitle;
      }
    }
    const error = byId("routine-save-error");
    if (files.length) {
      editor.dataset.routineBusy = "true";
      const controls = [...form.elements].filter(control => !control.disabled);
      controls.forEach(control => { control.disabled = true; });
      error.hidden = false;
      error.textContent = "動画を保存しています…";
      try {
        await routineVideos.putFiles(files);
      } catch {
        error.textContent = "動画を保存できませんでした。端末の空き容量を確認するか、短い動画を選んでください。";
        return;
      } finally {
        delete editor.dataset.routineBusy;
        controls.forEach(control => { control.disabled = false; });
      }
    }
    const previousRoutines = state.routines;
    const existing = previousRoutines.find(item => item.id === draft.id);
    if (existing?.bgm) draft.bgm = existing.bgm;
    state.routines = existing ? previousRoutines.map(item => item.id === draft.id ? draft : item) : [...previousRoutines, draft];
    state.videos = videos;
    syncVideoNames();
    if (!save()) {
      state.routines = previousRoutines;
      state.videos = previousVideos;
      for (const { id } of files) routineVideos.remove(id).catch(() => {});
      error.textContent = "ルーティンを保存できませんでした。";
      error.hidden = false;
      return;
    }
    removeUnusedRoutineVideos(existing);
    if (!draft.steps[0].video || !draft.scheduled || draft.time !== existing?.time ||
        !draft.days.includes((new Date().getDay() + 6) % 7)) {
      delete state.routineReminders?.[draft.id];
    }
    routineChoice = draft.id;
  }
  const publish=usaponRoom.active()&&(kind==="preset"||kind==="routine");
  if (publish&&usaponRoom.archiveAvailable()) state.clockCatalogDirty=true;
  byId("editor").close();
  const saved=commitAndRender();
  if (saved&&publish) void publishClockCatalog(true);
});
document.addEventListener("invalid", event => {
  const field = event.target;
  if (field.form?.dataset.form !== "routine") return;
  for (let node = field.parentElement; node && node !== field.form; node = node.parentElement) {
    if (node.matches("details.routine-option")) node.open = true;
  }
}, true);
document.addEventListener("input", event => {
  if (event.target.name === "routine-video-url") {
    const fields = event.target.closest(".step-fields");
    const pick = fields.querySelector('[name="routine-video-pick"]');
    if (pick && event.target.value.trim()) {
      pick.value = "";
      if (routineVideoDrafts.get(fields.dataset.stepId)?.pick) routineVideoDrafts.delete(fields.dataset.stepId);
    }
    updateRoutineVideoDraft(fields);
  }
  if (event.target.form?.dataset.form === "routine" && ["time", "step-minutes"].includes(event.target.name)) updateRoutineSchedulePreview();
  if (event.target.matches("[data-bgm-volume]")) timerBgm.set({ volume: Number(event.target.value) });
  if (event.target.name === "day" || event.target.name === "scheduled") {
    byId("editor").querySelector('input[name="day"]')?.setCustomValidity("");
  } else event.target.setCustomValidity?.("");
});
document.addEventListener("change", event => {
  const field = event.target;
  if (field.name === "room-theme") {
    field.dataset.explicit = "true";
    return;
  }
  if (field.name === "preset-type") {
    const pomodoro = field.value === "pomodoro";
    field.form.querySelector("[data-preset-rest]").hidden = !pomodoro;
    field.form.elements.rest.disabled = !pomodoro;
    field.form.querySelector("[data-preset-work-label]").textContent = pomodoro ? "集中（分）" : "時間（分）";
    return;
  }
  if (field.id === "routine-select") {
    routineChoice = field.value;
    render();
    byId("routine-select")?.focus({ preventScroll: true });
    return;
  }
  if (field.name === "library-video-name") {
    const entry = state.videos?.find(video => video.id === field.dataset.id);
    const name = field.value.trim();
    if (!entry || !name) {
      if (entry) field.value = entry.name;
      return;
    }
    entry.name = name;
    syncVideoNames();
    save();
    byId("announcer").textContent = `動画の名前を「${name}」にしました。`;
    return;
  }
  if (field.name === "routine-video-pick") {
    const fields = field.closest(".step-fields");
    const video = state.videos?.find(item => item.id === field.value);
    routineVideoDrafts.set(fields.dataset.stepId, video ? { pick: video.id } : null);
    const urlInput = fields.querySelector('[name="routine-video-url"]');
    urlInput.value = "";
    urlInput.setCustomValidity("");
    fields.querySelector('[name="routine-video-title"]').value = video?.name ?? "";
    fields.querySelector(".routine-video-error").textContent = "";
    updateRoutineVideoDraft(fields);
    return;
  }
  if (field.name === "routine-video") {
    const file = field.files[0];
    if (!file) return;
    const fields = field.closest(".step-fields");
    const accepted = routineVideos.accepts(file);
    if (accepted) {
      routineVideoDrafts.set(fields.dataset.stepId, file);
      const urlInput = fields.querySelector('[name="routine-video-url"]');
      urlInput.value = "";
      urlInput.setCustomValidity("");
      const pick = fields.querySelector('[name="routine-video-pick"]');
      if (pick) pick.value = "";
      fields.querySelector('[name="routine-video-title"]').value = videoTitleFromFile(file.name);
    }
    field.value = "";
    fields.querySelector(".routine-video-error").textContent = accepted ? "" : "再生できる動画ファイルを選んでください。";
    updateRoutineVideoDraft(fields);
    return;
  }
  if (field.matches("[data-bgm-list]")) {
    setBgmChoice({ listId: field.value || null, ...(bgmRoutineId ? { enabled: true } : {}) });
    bgmListEdit = "";
    bgmDeleteList = false;
    applyBgmChoice();
    return;
  }
  if (!["bgm-file", "bgm-zip", "bgm-library"].includes(field.id)) return;
  const files = [...field.files];
  if (!files.length || byId("editor").dataset.bgmBusy) return;
  const routineId = bgmRoutineId;
  const stepId = bgmStepId;
  updateBgmLibrary(async () => {
    if (field.id === "bgm-library") {
      const count = await timerBgm.importLibrary(files[0]);
      return count ? `${count}曲を取り込みました。` : "取り込める曲がありませんでした。";
    }
    let sources = files;
    if (field.id === "bgm-zip") {
      try { sources = await timerBgm.filesFromZip(files[0]); }
      catch { return "ZIPを開けませんでした。「おへやのBGM18曲.zip」を選んでください。"; }
      if (!sources.length) return "ZIPの中にMP3が見つかりませんでした。";
    }
    const albumName = field.id === "bgm-zip" ? files[0].name.replace(/\.zip$/i, "")
      : sources.length > 1 ? `取り込んだ${sources.length}曲` : "";
    const tracks = await timerBgm.importFiles(sources, albumName);
    if (tracks.length === 1) {
      if (editorBgmTarget(routineId, stepId)) {
        const choice = bgmChoice();
        const list = timerBgm.activeList(choice);
        if (!routineId) timerBgm.set({ selected: tracks[0].id });
        if (choice.mode === "one" && routineId) setBgmChoice({ selected: tracks[0].id });
        else if (choice.mode !== "one" && list) changeBgmList({ ...list, ids: [...list.ids, tracks[0].id] });
        syncSessionBgm({ retry: true });
      }
      return `「${tracks[0].name}」を取り込みました。`;
    }
    return `「${albumName}」アルバムに${tracks.length}曲を追加しました。`;
  });
});
byId("reward").addEventListener("cancel", () => {
  acknowledgeReward();
  render();
});
byId("editor").addEventListener("close", () => {
  if (byId("editor").querySelector(".bgm-picker")) {
    if (timerBgm.playback()?.kind === "preview") {
      timerBgm.stop();
      syncSessionBgm({ retry: true });
    }
    render();
  }
  byId("editor").classList.remove("walkthrough");
  showReward();
});
byId("editor").addEventListener("cancel", event => {
  if (byId("editor").dataset.routineBusy) {
    event.preventDefault();
    return;
  }
  if (byId("editor").dataset.intro !== "true" || state.settings.introduced) return;
  event.preventDefault();
  const step = byId("editor").querySelector('[data-form="names"]')?.dataset.step;
  if (step === "mascot") nameSettings("owner");
  else if (step === "owner") showGuide(0, true);
  else finishGuide(true);
});
window.addEventListener("storage", event => {
  if (event.key === "mikke-timer-bgm") {
    timerBgm.refresh();
    syncSessionBgm();
    render();
    return;
  }
  if (event.key !== key && event.key != null) return;
  state = load();syncRevision=state.watch?.stamp;
  syncSessionBgm();
  if (byId("reward").open && byId("reward").dataset.record === state.shownReward) byId("reward").close();
  tick();
  render();
});
document.addEventListener("visibilitychange", tick);
window.addEventListener("pageshow", tick);
window.addEventListener("resize", () => { positionGuide(); applyRoomView(); });

// 箱庭：今のお部屋で「持っていて、飾っている物」だけを、同じように箱庭へ出す
const hakoniwaGoods = { "bunny-lamp": "bunny", "dome-lamp": "dome", "rose-dresser": "dresser", "shelf-books": "shelf_books", "trailing-plant": "plant", "star-cushion": "star", "wall-prints": "prints", candle: "candle", diffuser: "diffuser", garland: "garland", "hanging-vine": "vine", "gingham-curtain": "curtain", "pillow-set": "pillows", "bow-pillow": "bow" };
hakoniwaMode.init({
  shop: {
    price: part => goodById("hako-" + part)?.price ?? 0,
    owned: part => state.shop.owned.includes("hako-" + part),
    balance: () => pointBalance(),
    buy(part) { changeGood("hako-" + part, true); save(); render(); return state.shop.owned.includes("hako-" + part); },
    show(key) { const id = Object.keys(hakoniwaGoods).find(id => hakoniwaGoods[id] === key); if (!id) return; changeGood(id, false); save(); render(); },
  },
  config() {
    const shown = displayedGoods("room").filter(item => state.shop.owned.includes(item.id));
    const items = [...state.settings.layers, ...shown.map(item => hakoniwaGoods[item.id]).filter(Boolean)];
    const mochi = selectedCharacter() === "mikke", dressed = mochi && displayedGoods("outfit").length > 0;
    const stored = goods.filter(item => item.group === "room" && hakoniwaGoods[item.id] && state.shop.owned.includes(item.id) && !shown.includes(item));
    return {
      home: page === "home" && !decorating && !agentMenu(), slot: "koron", who: selectedCharacter(), koron: mochi && !dressed, dressed, color: "white",
      wall: roomTheme(), light: roomLight(Date.now()), items, insets: { top: 84, bottom: 76 },
      missing: shown.filter(item => !hakoniwaGoods[item.id]).map(item => item.title),
      goods: [...roomLayers.filter(layer => state.settings.layers.includes(layer.id)), ...shown].map(item => ({ key: hakoniwaGoods[item.id] ?? item.id, title: item.title, asset: item.asset })).concat(stored.map(item => ({ key: hakoniwaGoods[item.id], title: item.title, asset: item.asset, stored: true }))),
    };
  },
  beforeEnter() {
    Object.assign(roomView, { scale: 1, x: 0, y: 0 });
    roomPointers.clear(); roomGesture = undefined; mascotDrag = null;
    clearTimeout(followTimeout);
  },
  rerender: () => { if (page === "home") render(); },
  recolor: () => { if (page === "home") render(); },
  moved: () => { if (Date.now() < roomMessageUntil) placeBubble(); },
  poke() {
    cheer();
    greeting = greeting === "きてくれて、うれしいな！" ? "きょうは、なにから始めよう？" : "きてくれて、うれしいな！";
    roomMessageUntil = Date.now() + roomTextDuration;
    const bubble = byId("greeting"); if (bubble) bubble.textContent = greeting;
    updateRoom(Date.now()); placeBubble();
  },
});

reconcile(Date.now());
timerBgm.onError(message => {
  bgmMessage(message);
  render();
});
render();
if (!state.settings.introduced) nameSettings(state.settings.mascot ? "owner" : "mascot");
showReward();
timerBgm.ready().then(() => {
  syncSessionBgm();
  if (page === "timer" || page === "routine") render();
  if (byId("editor").open && byId("editor").querySelector(".bgm-picker")) renderBgmPicker();
});
setInterval(tick, 250);

document.addEventListener("click", async event => {
  if (!event.target.closest("#watch-open")) return;
  try {
    const module = await import("./watch-sync.js");
    module.openSync(ohagiRoom);
  } catch {
    alert("時計の画面を開けませんでした。ミッケを再読み込みしてみてください。");
  }
});
