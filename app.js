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
  bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
};
const icon = name => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`;
const menus = [["home", "おへや", "home"], ["timer", "タイマー", "timer"], ["routine", "ルーティン", "routine"], ["play", "あそぶ", "play"], ["records", "記録", "records"]];
const weekdays = ["月", "火", "水", "木", "金", "土", "日"];
const minute = 60000;
const activityPoints = 1, watchRewardMinimum = 5 * minute;
const loginPoints = activityPoints, loginCardDays = 7, loginWeekPoints = 3;
const loginPointsForDay = day => day === loginCardDays ? loginWeekPoints : loginPoints;
const NOTICE_SEEN_KEY = "mikke.notice.seen";
const ROOM_NOTICES = [
  {
    id: "2026-12-24-my-character",
    only: "web",
    date: "12/24",
    title: "マイキャラが作れるよ 🎀",
    body: "左上のリボン →「キャラクター」から、好きな絵で自分だけの子を作れます。ふたり目の子をえらぶと、お部屋もふたつになって、リボンを下にスライドすると行き来できるよ。今までのお部屋とポイントは、そのまま残っています。",
  },
  {
    id: "2026-12-24-decor-switch",
    date: "12/24",
    title: "もようがえが、スイッチになったよ 🪄",
    body: "「もようがえ」のスイッチを入れると、箱庭でも、お部屋の物を指ですぐ動かせます。そのあいだ、ころんたちは壁の上で待っていてくれるよ。おわったら、スイッチを切るか「できた」を押してね。ぬいぐるみは、ちゃんとお部屋の子の後ろにも置けるようになりました。iPadやiPhoneで、マイキャラの大きさを変えると絵が消えることがあったのも直しました。",
  },
  {
    id: "2026-12-24-pond-tug",
    date: "12/24",
    title: "池の釣りが、ひっぱり合いに 🎣",
    body: "「いま！」ですぐ押すと、おさかなが かかります。押すと引っぱって、はなすとゆるむよ。ゲージのみどりの中をたもつと、釣れます。「ぐいっ！」とあばれたら、はなしてね。",
  },
  {
    id: "2026-12-23-asobu",
    date: "12/23",
    title: "「あそぶ」ができたよ 🧸",
    body: "下の「あそぶ」から、もようがえ・おかいもの・ミニゲームへ行けます。釣った子のぬいぐるみは、いつものお部屋にも並べられるよ。寝る・起きるの記録は、「記録」の一番上にお引っ越ししました。今までの記録は、そのまま残っています。",
  },
  {
    id: "2026-12-23-hakoniwa-zoom",
    date: "12/23",
    title: "二本の指で、近くで見られるよ 🔍",
    body: "箱庭で二本の指をひろげると、お部屋を近くで見られます。とじると元の大きさに戻って、もっととじると、おうち全体が見えるよ。",
  },
  {
    id: "2026-12-23-hakoniwa-guide",
    date: "12/23",
    title: "箱庭の「あそびかた」ができたよ 🔰",
    body: "箱庭の下の「？」をおすと、さわりかたや、おでかけ、つりのしかたを、絵で見られるよ。",
  },
  {
    id: "2026-12-23-hakoniwa-point",
    date: "12/23",
    title: "箱庭の小物も、ポイントで交換できるよ ⭐",
    body: "ざぶとんや、あんどん、かがみもちなど、箱庭の小物はポイントで少しずつ増やせるようになりました。ポイントと持ち物は、いつものお部屋といっしょです。もう飾っている物は、そのまま使えるよ。",
  },
  {
    id: "2026-12-23-hakoniwa-swipe",
    date: "12/23",
    title: "指でシュッと、となりのお部屋へ 👉",
    body: "箱庭を横にシュッとなぞると、キッチン・おへや・玄関・おそとを行き来できます。下の矢印でも行けるよ。お部屋の戸は、掛け軸や引き出しと重ならないようによけます。戸を「なし」にすることもできます。",
  },
  {
    id: "2026-12-23-hakoniwa-ouchi",
    date: "12/23",
    title: "おうちを、パズルみたいに並べられるよ 🧩🍳",
    body: "箱庭の「おうち」を押すと、おうち全体が見えます。お部屋を指で動かすと、好きな場所にくっつくよ。名前を押すと向きが変わって、お部屋を押すと中へ入れます。あたらしく、キッチンもできました。",
  },
  {
    id: "2026-12-23-hakoniwa-genkan",
    date: "12/23",
    title: "箱庭に、玄関ができたよ 🚪",
    body: "お部屋の戸をポンと押すと、となりの玄関へ。みどりのドアを押すと、おそとへ出られます。和室の戸は、シュッと開く引き戸になりました。戸の種類は、ローラーのボタン →「おでかけ」でえらべるよ。",
  },
  {
    id: "2026-12-23-hakoniwa-osoto",
    date: "12/23",
    title: "箱庭から、おそとへ行けるよ 🌸🎣",
    body: "箱庭のドアをポンと押すと、桜と池のおそとへお出かけできます。釣り竿を押すと、つりあそび。釣れた子は、ぬいぐるみにしておへやに飾れるよ。おうちを押すと、お部屋に帰れます。",
  },
  {
    id: "2026-12-23-hakoniwa-washitsu",
    date: "12/23",
    title: "箱庭に、和室とお正月の小物がきたよ 🎍",
    body: "箱庭の左下のローラーのボタン →「こもの」から、ざぶとん・あんどん・かけじく・お茶と和菓子・かがみもち・かどまつ・しめかざりを出せます。夜にすると、あんどんが灯るよ。",
  },
  {
    id: "2026-12-23-hakoniwa-move",
    date: "12/23",
    title: "箱庭の小物を、動かせるよ 🪴",
    body: "箱庭で小物を長押しすると、ふわっと持ち上がって好きな場所に置けます。ポンと押すと向きが変わるよ。ころんも長押しで動かせます。キャンドルやカーテンなど、7つの小物も箱庭に出るようになりました。",
  },
  {
    id: "2026-12-23-hakoniwa-decor",
    date: "12/23",
    title: "箱庭の壁紙と床を、張り替えられるよ 🎨",
    body: "箱庭の左下のローラーのボタンから、壁紙と床をえらべます。左のかべと右のかべを、ちがう柄や色にもできるよ。えらんだ色は「今のお部屋」でもおそろいになります。",
  },
  {
    id: "2026-12-23-hakoniwa",
    date: "12/23",
    title: "お部屋が、箱庭になるよ 🏡",
    body: "おへやの下の「箱庭」を押すと、白いミッケがピカーンと光って、ぷるぷるになって飛び込みます。つついたり、つまんでのばしたりしてみてね。「今のお部屋」を押すと、いつでも元に戻れます。",
  },
  {
    id: "2026-12-21-notices-and-bonus",
    date: "12/21",
    title: "おしらせ＆7日めごほうびができたよ 🎁",
    body: "右上のベルからいつでもおしらせを読み返せるようになったよ！ログインボーナスは「★ pt」交換所にお引っ越しして、7日めは＋3 ptのごほうびになりました✨",
    action: { label: "ポイント交換所を見る", page: "shop" },
  },
  {
    id: "2026-12-21-cute-notify",
    only: "app",
    date: "12/21",
    title: "スマホの通知がかわいくなったよ 🔔",
    body: "時計の待ち受け中は丸いバッジが付かないように整理したよ。時計がスマホを呼んだとき・タイマー・ルーティン・新しいおしらせのときだけバッジが付きます。",
  },
];
let nativeNotice = null;
function noticeTimeText(at) {
  if (!at || !Number.isFinite(at)) return "";
  const d = new Date(at);
  return `${dateLabel(at)} ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}
function noticeItems() {
  const list = ROOM_NOTICES.filter(item => !item.only || item.only === (globalThis.usaponWeb ? "web" : "app"));
  if (nativeNotice?.id && (nativeNotice.title || nativeNotice.body)) {
    list.unshift({
      id: nativeNotice.id,
      date: noticeTimeText(nativeNotice.at),
      title: nativeNotice.title || "おしらせ",
      body: nativeNotice.body || "",
    });
  }
  return list;
}
function latestNoticeKey() {
  return noticeItems()[0]?.id || "";
}
function hasUnreadNotice() {
  const latest = latestNoticeKey();
  if (!latest) return false;
  try { return localStorage.getItem(NOTICE_SEEN_KEY) !== latest; }
  catch { return false; }
}
window.usaponRoomNativeNotice = info => {
  if (!info || typeof info.id !== "string" || !info.id) return;
  if (nativeNotice?.id === info.id && nativeNotice?.at === info.at) return;
  nativeNotice = {
    id: info.id,
    title: String(info.title || ""),
    body: String(info.body || ""),
    at: Number(info.at || 0),
  };
  if (byId("header")) {
    const trigger = byId("header").querySelector(".notice-trigger");
    if (trigger) {
      const existing = trigger.querySelector(".notice-dot");
      if (hasUnreadNotice() && !existing) trigger.insertAdjacentHTML("beforeend", '<i class="notice-dot" aria-hidden="true"></i>');
      else if (!hasUnreadNotice() && existing) existing.remove();
    }
  }
};
function showNoticeBox() {
  const dialog = byId("notice-box");
  if (!dialog) return;
  const latest = latestNoticeKey();
  if (latest) {
    try { localStorage.setItem(NOTICE_SEEN_KEY, latest); } catch {}
  }
  byId("header")?.querySelector(".notice-trigger .notice-dot")?.remove();
  const itemsHtml = noticeItems().map(item => `<article class="notice-item">
      <div class="notice-meta"><strong>${escape(item.title)}</strong>${item.date ? `<small>${escape(item.date)}</small>` : ""}</div>
      <p class="notice-body">${escape(item.body)}</p>
      ${item.action ? button("notice-goto", item.action.label, "plain", "", `data-page="${item.action.page}"`) : ""}
    </article>`).join("");
  dialog.innerHTML = `<h2 id="notice-title">おしらせ</h2>
    <div class="notice-list">${itemsHtml || '<p class="hint">いまおしらせはないよ。</p>'}</div>
    <div class="actions">${button("notice-close", "とじる", "primary")}</div>`;
  if (!dialog.open) dialog.showModal();
}
const byId = id => document.getElementById(id);
const key = "mikke.prototype.v1";
const defaultRoomName = "ミッケのおへや";
const roomTextDuration = 3000;
const characterNames = { mikke: "白いミッケ", bunny: "ピンクのうさぎ", daikon: "大根", girl: "リボンの女の子", deer: "しか", deer3d: "しか（3D）", mocchan: "もっちゃん", burger: "ハンバーガーうさぎ" };
const myCharacters = () => state.settings.myCharacters;
const myCharacterById = id => myCharacters().find(item => item.id === id);
const characterName = id => myCharacterById(id)?.name ?? characterNames[id] ?? characterNames.mikke;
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
const defaultRoomData = () => ({
  room: "",
  roomTheme: "",
  roomAccent: "match",
  layers: roomLayers.map(layer => layer.id),
  displayed: [],
  positions: {},
  flipped: {},
  mascotPlace: null,
});
function roomSize(value, hako = false) {
  if (!Number.isFinite(value) || value <= 0) return 1;
  return Math.max(hako ? .6 : .4, Math.min(hako ? 1.6 : 2.5, value));
}
function normalizeRoomData(raw) {
  const base = defaultRoomData();
  if (!raw || typeof raw !== "object") return base;
  return {
    room: typeof raw.room === "string" ? raw.room : "",
    roomTheme: Object.hasOwn(roomThemes, raw.roomTheme) ? raw.roomTheme : "",
    roomAccent: Object.hasOwn(roomAccentChoices, raw.roomAccent) ? raw.roomAccent : "match",
    layers: Array.isArray(raw.layers) ? raw.layers.filter(id => roomLayers.some(layer => layer.id === id)) : base.layers,
    displayed: Array.isArray(raw.displayed) ? raw.displayed.filter(id => goodById(id)?.group === "room") : [],
    positions: raw.positions && typeof raw.positions === "object" ? { ...raw.positions } : {},
    flipped: raw.flipped && typeof raw.flipped === "object" ? { ...raw.flipped } : {},
    itemLooks: raw.itemLooks && typeof raw.itemLooks === "object" ? { ...raw.itemLooks } : {},
    flatSize: roomSize(raw.flatSize ?? raw.mascotPlace?.s),
    hakoSize: roomSize(raw.hakoSize, true),
    mascotPlace: raw.mascotPlace && typeof raw.mascotPlace === "object" ? { ...raw.mascotPlace } : null,
  };
}
const initialSettings = () => ({ mascot: "", name: "", room: "", introduced: false, daikonUnlocked: false, deerUnlocked: false, mocchanUnlocked: false, burgerUnlocked: false, ohagiPhone: false, valentineUnlocked: false, easterUnlocked: false, character: "mikke", mainCharacter: "mikke", myCharacters: [], roomTheme: "", roomAccent: "match", layers: roomLayers.map(layer => layer.id), positions: {}, flipped: {}, rooms: { koron: defaultRoomData(), deer: defaultRoomData() } });
// ふたり目のキャラクター。まだ選んでいない端末では、これまでどおり しか をふたり目にする
const partnerOf = settings => settings.partner ?? (settings.deerUnlocked || settings.character === "deer" ? "deer" : "");
const slotOf = settings => settings.character && settings.character === partnerOf(settings) ? "deer" : "koron";
const initialShop = () => ({ owned: [], displayed: [] });
const shopGroups = {
  room: { label: "おへや", categories: [["small", "小物"], ["curtain", "カーテン"], ["furniture", "家具"]] },
  outfit: { label: "着せ替え", categories: [["ribbon", "リボン"], ["hat", "帽子"], ["neck", "首もと"]] },
  hako: { label: "箱庭", categories: [["wa", "和室とお正月"], ...Object.entries(hakoniwaRooms.PLACES)] },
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
// 増やした小物 30種。売り場は、似合うお部屋ごと。お部屋そのものは、箱庭の「おうち」で置き場所を見ながら交換する
hakoGoods.push(...Object.entries(hakoniwaRooms.GOODS).map(([part, [title, price, category]]) => ({ id: "hako-" + part, part, price, title, group: "hako", category, koma: true })));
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

function ensureRooms(data) {
  const hadRooms = data.settings?.rooms && typeof data.settings.rooms === "object" && (data.settings.rooms.koron || data.settings.rooms.deer);
  data.settings = { ...initialSettings(), ...data.settings };
  data.settings.myCharacters = myCharacter.normalize(data.settings.myCharacters);
  const known = id => Object.hasOwn(characterNames, id) || data.settings.myCharacters.some(item => item.id === id);
  if (data.settings.partner && !known(data.settings.partner)) data.settings.partner = "";
  const owned = Array.isArray(data.shop?.owned) ? data.shop.owned : [];
  const rawDisplayed = Array.isArray(data.shop?.displayed) ? data.shop.displayed.filter(id => owned.includes(id)) : [];
  const roomDisplayed = rawDisplayed.filter(id => goodById(id)?.group === "room");
  const outfitDisplayed = rawDisplayed.filter(id => goodById(id)?.group === "outfit");
  if (!hadRooms) {
    // 公開版では、部屋がひとつだったころの子と部屋を、そのまま「ひとり目の部屋」にする（箱庭の飾りも、そのまま）
    if (globalThis.usaponWeb && data.settings.partner === undefined) Object.assign(data.settings, { partner: "", mainCharacter: data.settings.character });
    const initialSlot = slotOf(data.settings);
    const migrated = normalizeRoomData({
      room: data.settings.room,
      roomTheme: data.settings.roomTheme,
      roomAccent: data.settings.roomAccent,
      layers: data.settings.layers,
      displayed: roomDisplayed,
      positions: data.settings.positions,
      flipped: data.settings.flipped,
      mascotPlace: data.settings.mascotPlace,
    });
    data.settings.rooms = {
      koron: initialSlot === "koron" ? migrated : defaultRoomData(),
      deer: initialSlot === "deer" ? migrated : defaultRoomData(),
    };
  } else {
    data.settings.rooms = {
      koron: normalizeRoomData(data.settings.rooms.koron),
      deer: normalizeRoomData(data.settings.rooms.deer),
    };
  }
  data.settings.rooms.koron.displayed = data.settings.rooms.koron.displayed.filter(id => owned.includes(id));
  data.settings.rooms.deer.displayed = data.settings.rooms.deer.displayed.filter(id => owned.includes(id));
  const partnerId = partnerOf(data.settings);
  if (!data.settings.mainCharacter || !known(data.settings.mainCharacter) || data.settings.mainCharacter === partnerId) {
    const fallback = partnerId === "mikke" ? "bunny" : "mikke";
    const candidate = data.settings.character && slotOf(data.settings) !== "deer" && known(data.settings.character) && data.settings.character !== partnerId
      ? data.settings.character
      : fallback;
    data.settings.mainCharacter = candidate === partnerId ? fallback : candidate;
  }
  if (!data.settings.character || !known(data.settings.character)) {
    data.settings.character = data.settings.mainCharacter;
  }
  const slot = slotOf(data.settings);
  const cur = data.settings.rooms[slot];
  data.settings.room = cur.room;
  data.settings.roomTheme = cur.roomTheme;
  data.settings.roomAccent = cur.roomAccent;
  data.settings.layers = [...cur.layers];
  data.settings.positions = { ...cur.positions };
  data.settings.flipped = { ...cur.flipped };
  if (cur.mascotPlace) data.settings.mascotPlace = { ...cur.mascotPlace };
  else delete data.settings.mascotPlace;
  data.shop = { owned, displayed: [...outfitDisplayed, ...cur.displayed] };
  return data;
}
function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (!saved) return ensureRooms(initial());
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
    const mergedSettings = { ...initialSettings(), ...saved.settings };
    if (!saved.settings?.rooms) delete mergedSettings.rooms;
    return ensureRooms({ ...saved, settings: mergedSettings, shop: { owned, displayed } });
  }
  catch { return ensureRooms(initial()); }
}
let state = load();
let syncRevision = state.watch?.stamp;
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

let roomSendPrompt = null;
let roomSending = false;
let ribbonDrag = null;
let ignoreRibbonClickUntil = 0;

function mirrorActiveRoom() {
  const slot = activeRoomSlot();
  const cur = activeRoom(slot);
  state.settings.room = cur.room;
  state.settings.roomTheme = cur.roomTheme;
  state.settings.roomAccent = cur.roomAccent;
  state.settings.layers = [...cur.layers];
  state.settings.positions = { ...cur.positions };
  state.settings.flipped = { ...cur.flipped };
  if (cur.mascotPlace) state.settings.mascotPlace = { ...cur.mascotPlace };
  else delete state.settings.mascotPlace;
  const outfitDisplayed = (state.shop?.displayed ?? []).filter(id => goodById(id)?.group === "outfit" && state.shop.owned.includes(id));
  const roomDisplayed = cur.displayed.filter(id => goodById(id)?.group === "room" && state.shop.owned.includes(id));
  state.shop.displayed = [...outfitDisplayed, ...roomDisplayed];
}
function save() {
  try {
    mirrorActiveRoom();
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
// この本体は、公開版（ブラウザ）とアプリ版で同じ物。ブラウザだけの動きは usaponWeb、アプリだけの物は usaponOwn で分ける
const onWeb = Boolean(globalThis.usaponWeb);
const isOwnCode = code => Boolean(code && globalThis.usaponOwn?.isPhoneCode(code));
let ohagiUnread = 0;
const ohagiBadge = () => ohagiUnread ? `<b class="ohagi-count" aria-label="まだ聞いていないお知らせ${ohagiUnread}件">${ohagiUnread > 9 ? "9+" : ohagiUnread}</b>` : "";
const phoneShown = () => Boolean(state.settings.ohagiPhone && window.usaponRoom?.active());
// 合言葉「ピヨピヨバレンタイン」「ピヨピヨイースター」は、「あそぶ」に季節のミニゲームを出すだけ（公開前の目隠し）
const seasonOf = code => /^(ピヨピヨ|ぴよぴよ)(バレンタイン|ばれんたいん)$/.test(code ?? "") ? "valentineUnlocked" : /^(ピヨピヨ|ぴよぴよ)(イースター|いーすたー)$/.test(code ?? "") ? "easterUnlocked" : "";
const isJukenCode = code => code === "じゅけん" || code === "ジュケン" || code === "受験";
// 合言葉「ウサバーガーください」。ひらがな・カタカナ・漢字のどれで入れてもよい
const isBurgerCode = code => /^ウサバーガー(クダサイ|下サイ)[!。]?$/.test((code ?? "").replace(/[ぁ-ゖ]/g, c => String.fromCharCode(c.charCodeAt(0) + 96)));
// 受験生モードは合言葉「じゅけん」を入れた端末だけ選べる（前にオンにしていた端末はそのまま）
const jukenUnlocked = () => Boolean(state.settings.jukenUnlocked || state.settings.jukenMode);
const uid = () => globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
const escape = value => String(value).replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);
const mascotName = () => selectedCharacter() === "mocchan" ? "もっちゃん" : selectedCharacter() === "burger" ? characterNames.burger : myCharacterById(selectedCharacter())?.name || state.settings.mascot || "ミッケ";
const availableCharacters = () => [...Object.keys(characterNames), ...myCharacters().map(item => item.id)].filter(id =>
  (id !== "daikon" || state.settings.daikonUnlocked) && (!["deer", "deer3d"].includes(id) || state.settings.deerUnlocked) &&
  (id !== "mocchan" || state.settings.mocchanUnlocked) && (id !== "burger" || state.settings.burgerUnlocked));
let earActor = null;
// ブラウザ版だけ：Bluetooth の使えるブラウザなら、時計にルーティンとお部屋を入れられる（watch-sync.js）
// 時計のメニューは、使う人だけ設定のスイッチで出す（前に時計とつないだことのある端末は、はじめから出す）
const watchLinked = () => onWeb && !usaponRoom.active() && (state.settings.watchLink ?? Boolean(state.watch));
const watchCapable = () => Boolean(onWeb && !usaponRoom.active() && globalThis.isSecureContext && navigator.bluetooth?.requestDevice && navigator.locks?.request && crypto.randomUUID);
const watchReady = () => watchLinked() && watchCapable();
const watchEntry = () => watchReady()
  ? '<button id="watch-open" type="button" class="secondary">時計に入れる</button>' : "";
const watchRoomApi = {
  state: () => state,
  colors: (root, accent) => shopColors.apply(root, accent),
  decor() {
    const theme = roomTheme(), accent = roomAccent(), table = accent === "original" ? undefined : `assets/room-table-${accent}.png`;
    const layers = roomLayers.filter(item => activeRoom().layers.includes(item.id)).map(item => furnitureLayer(item, `room-layer room-${item.id}`, item.id === "table" ? table : undefined)).join("") +
      displayedGoods("room").filter(item => state.shop.owned.includes(item.id)).map(item => furnitureLayer(item, `room-decoration room-good-${item.id}`)).join("");
    return { theme, accent, layers };
  },
  position(root) {
    const art = root.querySelector(".room-art"), fit = cafeCurtainFit(root);
    art.style.setProperty("--curtain-width", `${fit.width}%`);
    art.style.setProperty("--curtain-height", `${fit.height}%`);
    for (const el of root.querySelectorAll("[data-furniture]")) {
      if (!el.dataset.placement) continue;
      const point = layerPosition(el.dataset.furniture, root);
      setLayerPosition(el, boundFurniture(el, point.x, point.y, root));
    }
  },
  update(next) {
    const old = state;
    state = { ...state, watch: next.watch, records: next.records, stamps: next.stamps };
    state.watch.stamp = crypto.randomUUID();
    if (!save()) { state = old; throw Error("記録を保存できません。別のタブを閉じて再読み込みしてください。"); }
  },
  refresh: () => render(),
};
const baseCharacter = () => availableCharacters().includes(state.settings.character) ? state.settings.character : "mikke";
const selectedCharacter = () => earActor ?? baseCharacter();
const partnerCharacter = () => availableCharacters().includes(partnerOf(state.settings)) ? partnerOf(state.settings) : "";
// 部屋の保存先は「ひとり目＝koron・ふたり目＝deer」。ふたり目が しか 以外でも名前はそのまま使う
const activeRoomSlot = () => baseCharacter() === partnerCharacter() ? "deer" : "koron";
const activeRoomIndex = (slot = activeRoomSlot()) => slot === "deer" ? 1 : 0;
const activeRoom = (slot = activeRoomSlot()) => {
  state.settings.rooms ??= { koron: defaultRoomData(), deer: defaultRoomData() };
  return (state.settings.rooms[slot] ??= defaultRoomData());
};
const canSwitchRoom = () => Boolean(partnerCharacter());
const isDaikon = () => selectedCharacter() === "daikon";
const roomTheme = (slot = activeRoomSlot()) => {
  const cur = activeRoom(slot);
  return Object.hasOwn(roomThemes, cur.roomTheme) ? cur.roomTheme : (slot === "koron" && isDaikon()) ? "green" : "beige";
};
const roomAccentChoice = (slot = activeRoomSlot()) => {
  const cur = activeRoom(slot);
  return Object.hasOwn(roomAccentChoices, cur.roomAccent) ? cur.roomAccent : "match";
};
const roomAccent = (slot = activeRoomSlot()) => {
  const choice = roomAccentChoice(slot);
  if (choice !== "match") return choice;
  const theme = roomTheme(slot);
  return Object.hasOwn(roomPalettes, theme) ? theme : "original";
};
const roomNameFor = mascot => mascot ? `${mascot}のおへや` : defaultRoomName;
const defaultRoomNameFor = slot => {
  if (slot === "deer") return roomNameFor(characterName(partnerCharacter() || "deer"));
  const main = slot === activeRoomSlot() ? baseCharacter() : state.settings.mainCharacter;
  return roomNameFor(myCharacterById(main)?.name || state.settings.mascot);
};
const roomName = (slot = activeRoomSlot()) => activeRoom(slot).room || defaultRoomNameFor(slot);
const pointTotal = () => state.records.reduce((sum, record) => sum + (record.points || 0), 0);
const pointBalance = () => pointTotal() - [...goods, ...hakoGoods].reduce((used, item) => used + (state.shop.owned.includes(item.id) ? item.price : 0), 0) - hakoniwaRooms.spent(state.shop.owned);
const displayedGoods = (group, slot = activeRoomSlot()) => goods.filter(item =>
  item.group === group && (group === "room" ? activeRoom(slot).displayed.includes(item.id) : state.shop.displayed.includes(item.id)));
const limit = (number, min, max) => Math.max(min, Math.min(number, max));
function layerPosition(id, room) {
  const saved = activeRoom().positions[id];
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
  return layerDefaults[id] ?? item?.position ?? playMode.spot(id);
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
    style="${itemGrip.css(item.id)};--layer-x:${position.x}%;--layer-y:${position.y}%;--layer-flip:${activeRoom().flipped[item.id] ? -1 : 1}" draggable="false" ${decorating ? 'tabindex="0"' : ""}>`;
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
function mikke(alt, resting = false, seated = false, motion = "") {
  const character = selectedCharacter();
  const mine = myCharacterById(character);
  if (mine) {
    const activeMotion = !resting && myMotion && myMotion.id === mine.id && Date.now() < myMotion.until ? myMotion.slot : "";
    return myCharacter.sprite(mine, alt, { resting, motion: activeMotion });
  }
  if (character === "mocchan") {
    return `<span class="mikke-sprite mocchan-sprite"><img class="mikke-body" src="assets/mocchan-room.svg?v=shine-1" alt="${alt}" width="160" height="160"></span>`;
  }
  if (character === "deer3d") return deer3dSprite(alt, resting ? "goro" : motion || "idle");
  if (character === "burger") {
    // 体の絵の上に、同じ形から始まる動く絵を重ねる。読みこむまでと「動きを減らす」の端末では、体の絵だけ見える
    loadBurgerPyon();
    return `<span class="mikke-sprite burger-sprite"><img class="mikke-body" src="assets/burger/${resting ? "neru" : "body"}.png?v=1" alt="${alt}" width="401" height="372">${burgerMotionMarkup(resting ? "neru" : motion || "idle")}</span>`;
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
      <span class="deer-standing"><span class="deer-anim deer-anim-standing"></span>${outfit}</span>${motion?deerMotionMarkup(motion):""}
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
// 集中の設定時間で計算。延長は別に数え、過去の記録は再計算しない。
// 開始時に選んだ種類で確定する。記録画面で分類を修正しても獲得済みのポイントは変えない。
const timeMultiplier = kind => kind === "study" ? 2 : 1;
const focusPoints = (span, kind) => (activityPoints + Math.floor(span / (20 * minute))) * timeMultiplier(kind);
const watchPoints = kind => activityPoints * timeMultiplier(kind);
const focusBonus = (extra, kind) => Math.floor(Math.max(0, extra) / (5 * minute)) * timeMultiplier(kind);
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
  const title = restEnded ? "休憩おしまい ⏱️" : "タイマーおつかれさま ⏱️";
  const message = restEnded ? "次の集中がはじまるよ！おわる時は「やめる」を押してね。" : "集中時間になったよ！続けても、休憩に入っても大丈夫。";
  byId("announcer").textContent = message;
  if (late > 15000) return;
  if (usaponRoom.active()) usaponRoom.send("notify", {title, body:message, route:"timer"})
    .catch(() => playPomodoroTone(restEnded));
  else playPomodoroTone(restEnded);
}
function syncNativeTimerNotice() {
  if (!usaponRoom.active() || typeof usaponRoom.syncTimerNotice !== "function") return;
  const run = state.presetRun;
  if (run && run.paused == null) {
    usaponRoom.syncTimerNotice(true, run.phase === "rest" ? "休憩" : run.preset.name, run.end);
    return;
  }
  const watch = state.stopwatch;
  if (watch && watch.since != null) {
    usaponRoom.syncTimerNotice(true, "ストップウォッチ", 0);
    return;
  }
  usaponRoom.syncTimerNotice(false, "", 0);
}
function finishFocus(now) {
  const run = state.presetRun;
  if (run?.phase !== "work" || timerLeft(run, now) > 0) return false;
  const extra = Math.max(0, -timerLeft(run, now)), bonus = focusBonus(extra, run.timeKind);
  if (run.preset.rest && !run.targetReached) pomodoroAlert(false, extra);
  record({ id: run.id, type:"focus", timeKind:timeKind(run.timeKind), name:run.preset.name, at:now,
    duration:run.span + extra, planned:run.span, points:focusPoints(run.span, run.timeKind) + bonus, bonus });
  if (run.preset.rest) {
    const span = run.preset.rest * minute;
    state.presetRun = { ...run, phase:"rest", end:now + span, span, paused:null };
  } else state.presetRun = null;
  syncSessionBgm();
  return true;
}
// 一時停止中の「完了」。計った時間だけを記録し、休憩やくり返しには進まない。
// ポイントも計った時間で数え、5分未満はストップウォッチと同じで記録だけ。
function finishEarly(now) {
  const run = state.presetRun;
  if (run?.phase !== "work" || run.paused == null || run.targetReached || timerLeft(run, now) <= 0) return false;
  const duration = run.span - timerLeft(run, now);
  if (duration >= 1000) record({ id:run.id, type:"focus", timeKind:timeKind(run.timeKind), name:run.preset.name, at:now,
    duration, planned:run.span, points:duration >= watchRewardMinimum ? focusPoints(duration, run.timeKind) : 0, bonus:0 });
  state.presetRun = null;
  syncSessionBgm();
  byId("announcer").textContent = duration >= 1000 ? "タイマーを記録しました。" : "計測は1秒未満でした。";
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
  const nextPts = loginPointsForDay(next);
  const days = Array.from({ length: loginCardDays }, (_, index) => {
    const day = index + 1;
    const isBonus = day === loginCardDays;
    const pts = loginPointsForDay(day);
    return `<li class="${day <= filled ? "is-stamped" : ""}${day === next ? " is-today" : ""}${isBonus ? " is-bonus" : ""}${stamped && day === next ? " stamp-pop" : ""}">
      <small>${isBonus ? "7日め ごほうび" : `${day}日め`}</small><span aria-hidden="true">${day <= filled ? '<img src="assets/mikke-face-icon2-180.png" alt="">' : icon(isBonus ? "gift" : "star")}</span>
      <span class="sr-only">${day <= filled ? "受け取り済み" : "まだ"}</span><b>＋${pts} pt</b></li>`;
  }).join("");
  const message = stamped
    ? (filled === loginCardDays ? `ぺたっ！ 7日めごほうび ＋${loginWeekPoints} pt もらったよ！` : `ぺたっ！ ＋${loginPoints} pt もらったよ`)
    : claimed ? "きょうは受け取ったよ" : "きょうも来てくれてありがとう！";
  dialog.innerHTML = `<h2 id="login-title">ログインボーナス</h2>
    <p>${message}</p>
    <ol class="login-stamps" aria-label="7日分のスタンプ">${days}</ol>
    <p class="login-balance">${icon("star")} 使えるポイント <strong>${pointBalance()} pt</strong></p>
    <div class="actions">${claimed
      ? button("login-close", "とじる", "primary")
      : button("login-claim", `＋${nextPts} pt うけとる`, "primary", "gift") + button("login-close", "あとで", "plain")}</div>`;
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
    const count = state.records.filter(item => item.type === "login-bonus").length;
    const day = (count % loginCardDays) + 1;
    const pts = loginPointsForDay(day);
    const id = loginId(now);
    record({
      id,
      type: "login-bonus",
      name: day === loginCardDays ? "ログインボーナス（7日めごほうび）" : "ログインボーナス",
      at: now,
      points: pts,
    });
    if (!save()) {
      state.records = state.records.filter(item => item.id !== id);
      const p = byId("login-bonus")?.querySelector("p");
      if (p) p.textContent = "端末に保存できません。もう一度お試しください。";
      return;
    }
    render();
    showLoginBonus({ stamped: true });
    byId("login-bonus").querySelector('[data-action="login-close"]')?.focus();
    byId("announcer").textContent = `ログインボーナス、${pts}ポイント！`;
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
  state.presetRun = { id: uid(), timeKind: pickedKind(false), preset: { ...preset }, phase: "work", span, end: now + span, paused: null };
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
  if (usaponRoom.active()) return usaponRoom.send("notify", { title: "ミッケのおへや", body, route: "routine" });
  if (!onWeb) throw new Error("ルームとの接続を確認してください");
  await navigator.serviceWorker.register("./routine-notifications.js");
  const registration = await navigator.serviceWorker.ready;
  await registration.showNotification("うさぽんルーム", { body, tag });
}

window.usaponRoomSchedule = (force=false) => usaponRoom.updateNotifications(activeRoutines(),force);

function notifyScheduledRoutine(routine, day) {
  if (usaponRoom.nativeSchedules(routine)) return;
  if (!usaponRoom.active() && !(onWeb && globalThis.Notification?.permission === "granted" && navigator.serviceWorker)) return;
  showRoutineNotification(`${routine.name}の時間です。`, `routine-${routine.id}-${day}`).catch(() => {});
}

async function testRoutineNotification(status) {
  if (onWeb && !usaponRoom.active()) {
    if (!globalThis.Notification || !navigator.serviceWorker) { status.textContent = "通知に対応したブラウザで開いてください。"; return; }
    try {
      if (Notification.permission !== "granted" && await Notification.requestPermission() !== "granted") { status.textContent = "ブラウザのサイト設定で通知を許可してください。"; return; }
      await showRoutineNotification("腕時計への転送を確認するためのテスト通知です。", "routine-test");
      status.textContent = "スマホにテスト通知を送りました。腕時計にも届くか確認してください。";
    } catch { status.textContent = "通知を送れませんでした。スマホとブラウザの通知設定を確認してください。"; }
    return;
  }
  try {
    await showRoutineNotification("ルーティンのテスト通知だよ。");
    status.textContent = "アプリにテスト通知を出しました。";
    usaponRoom.updateNotifications(activeRoutines(),true);
  } catch {
    status.textContent = "スマホの通知の許可を確認してね。";
  }
}

function reconcile(now) {
  let changed = false;
  const run = state.presetRun;
  if (run && run.paused == null && now >= run.end) {
    if (run.phase === "work" && !run.targetReached) {
      run.targetReached = true;
      if (run.preset.rest) pomodoroAlert(false, now - run.end);
      else if (now - run.end <= 15000 && usaponRoom.active()) {
        usaponRoom.send("notify", {title:"タイマーが終わったよ ⏱️", body:`「${run.preset.name}」おつかれさま！`, route:"timer"}).catch(() => {});
      }
      changed = true;
    } else if (run.phase === "rest") {
      // Loop into the next focus; if a whole focus has gone by unseen, stop.
      const late = now - run.end, span = run.preset.work * minute;
      state.presetRun = late < span ? { id:uid(), timeKind:run.timeKind, preset:run.preset, phase:"work", span, end:run.end + span, paused:null } : null;
      pomodoroAlert(true, late);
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
  if (destination === "records" && page !== "records") chartDay = null;
  if (destination === "home" && page !== "home") revealRoomIntro();
  if (destination === "shop" && page !== "shop") shopReturn = page;
  if (destination !== "home") { decorating = false; roomSendPrompt = null; }
  roomPointers.clear();
  roomGesture = undefined;
  furnitureDrag = undefined;
  page = destination;
  window.scrollTo(0, 0);
}
window.usaponRoomBackAvailable = () => page !== "home" || decorating || hakoniwaMode.canBack();
window.usaponRoomBack = () => { if (hakoniwaMode.closePond()) return; if (page === "home" && !decorating && hakoniwaMode.canBack()) { hakoniwaMode.back(); return; } if (decorating) { decorating = false; render(); } else if (page !== "home") { navigate(page === "shop" ? shopReturn : "home"); render(); } };
window.usaponRoomRefresh = () => render();
window.usaponRoomRoute = route => {
  if (route === "notices") { navigate("home"); render(); showNoticeBox(); return; }
  const dest = route === "room" ? "home" : ["routine", "timer", "shop", "records"].includes(route) ? route : "";
  if (dest) { navigate(dest); render(); }
};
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
  const size = roomSize(activeRoom().flatSize ?? mascotPlace()?.s);
  mascot.style.width = size === 1 ? "" : `${31 * size}%`;
  const table = room.querySelector(".room-table");
  if (table) table.style.setProperty("--table-wall-limit", `${tableWallLimit(table)}%`);
  for (const element of room.querySelectorAll("[data-furniture].room-decoration")) {
    const id = element.dataset.furniture;
    const item = goodById(id);
    if (!["shelf", "window", "wall", "dresser-top"].includes(item?.placement)) continue;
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
  activeRoom().positions[id] = surface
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
  if (id.startsWith("plush-")) return { x: limit(x, 5, 95), y: limit(y, 20, 97) };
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
  playMode.picked();
  itemGrip.flat();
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
    itemGrip.flat();
    roomGesture.changed ||= Math.abs(roomView.x - origin.x) + Math.abs(roomView.y - origin.y) > 4 || Math.abs(roomView.scale - origin.scale) > .025;
  } else if (furnitureDrag?.pointer === event.pointerId) {
    const drag = furnitureDrag;
    const next = boundFurniture(drag.element,
      drag.start.x + (event.clientX - drag.x) / (room.clientWidth * roomView.scale) * 100,
      drag.start.y + (event.clientY - drag.y) / (room.clientHeight * roomView.scale) * 100);
    setLayerPosition(drag.element, next);
    itemGrip.flat();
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
  itemGrip.flat();
}
document.addEventListener("pointerup", endRoomPointer);
// 部屋の子を指で動かす・2本指で大きさを変える。
// 1本指で押さえて動かし、押さえたまま2本目の指（部屋のどこでも）を広げる・つまむと大きさが変わる。
// 部屋全体の2本指ズームより先に受け取るため capture で拾う。模様替え中と座っているときは動かさない
let mascotDrag = null;
// おはぎモードでの、おはぎの最初の場所と大きさ（🎀の「もとに戻す」でここへ）
const mascotPlace = () => activeRoom().mascotPlace;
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
  // ぬいぐるみも足元で比べる。机の上なら机の前、おなかから下で体にすっかりかくれるなら前（だっこ）。上のほうでかくれた子は後ろのまま、模様替え中だけ体をすかす
  const table = art.querySelector(".room-table"), bodies = [...art.querySelectorAll(".mascot, .k-member")].map(el => [el, el.querySelector(".k-sprite, .mikke-body") || el]), behind = new Set();
  for (const toy of art.querySelectorAll(".nui")) {
    const r = toy.getBoundingClientRect(), x = (r.left + r.right) / 2;
    let z = 10 + Math.round((r.bottom - box.top) / (box.height || 1) * 1000);
    if (table) { const t = table.getBoundingClientRect(); if (x > t.left && x < t.right && r.bottom > t.top + t.height * .25) z = Math.max(z, +table.style.zIndex + 1); }
    for (const [el, body] of bodies) {
      if (z > +el.style.zIndex || !hiddenBy(body, r)) continue;
      const b = body.getBoundingClientRect();
      if (r.bottom > b.top + b.height * .6) z = +el.style.zIndex + 1; else behind.add(el);
    }
    toy.style.zIndex = z;
  }
  for (const [el] of bodies) el.classList.toggle("has-behind", behind.has(el));
}
/** ぬいぐるみ（だ円とみなす）の9割より多くが、絵の体にかくれるか */
const bodyMasks = new Map();
function bodyMask(img) {
  if (img.tagName !== "IMG" || !img.complete || !img.naturalWidth) return null;
  const key = img.currentSrc || img.src;
  if (!bodyMasks.has(key)) {
    let mask = null;
    try {
      const c = document.createElement("canvas"); c.width = c.height = 48;
      const g = c.getContext("2d", { willReadFrequently: true }); g.drawImage(img, 0, 0, 48, 48);
      mask = g.getImageData(0, 0, 48, 48).data.filter((_, i) => i % 4 === 3);
    } catch {}
    if (bodyMasks.size > 24) bodyMasks.clear();
    bodyMasks.set(key, mask);
  }
  return bodyMasks.get(key);
}
function hiddenBy(body, r) {
  const b = body.getBoundingClientRect();
  if (!r.height || !b.height || r.right < b.left || r.left > b.right || r.bottom < b.top || r.top > b.bottom) return false;
  const mask = bodyMask(body); let all = 0, covered = 0;
  for (let i = 0; i < 9; i++) for (let j = 0; j < 9; j++) {
    const u = (i - 4) / 4.5, v = (j - 4) / 4.5; if (u * u + v * v > 1) continue;
    all++;
    const x = (r.left + r.width * (u + 1) / 2 - b.left) / b.width, y = (r.top + r.height * (v + 1) / 2 - b.top) / b.height;
    if (x < 0 || x >= 1 || y < 0 || y >= 1) continue;
    if (mask ? mask[Math.floor(y * 48) * 48 + Math.floor(x * 48)] > 100 : (x * 2 - 1) ** 2 + (y * 2 - 1) ** 2 < 1) covered++;
  }
  return covered > all * .9;
}
// 絵は後から届くことがあるので、届いたら並べ直す
document.addEventListener("load", event => { if (event.target.matches?.("#room .nui, #room .mikke-body, #room .k-sprite")) roomDepth(); }, true);
globalThis.roomDepth = roomDepth;
document.addEventListener("pointerdown", event => {
  const mascot = event.target.closest?.("#room .mascot");
  if (!mascotDrag) {
    if (!mascot || decorating || hakoniwaMode.active() || mascot.classList.contains("is-seated") || document.querySelector(".k-member.is-dragging")) return;
    const place = mascotPlace() || mikkePosition;
    mascotDrag = { el: mascot, pts: new Map(), moved: false, rect: mascot.parentElement.getBoundingClientRect(), x: place.x, y: place.y, s: roomSize(activeRoom().flatSize ?? place.s) };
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
  const placed = { x: drag.nx ?? drag.x, y: drag.ny ?? drag.y, s: drag.s };
  activeRoom().mascotPlace = placed;
  activeRoom().flatSize = placed.s;
  Object.assign(mikkePosition, { x: placed.x, y: placed.y });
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
  burgerPyon();
  deer3dKuru();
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
// ハンバーガーうさぎ：ふだんは息とまばたき、時間を計っている間は考える、つつくと具材がのびてピョーン
const burgerPyonMs=2800;
let burgerPyonBlob=null,burgerPyonLoading=false,burgerPyonUrl="",burgerPyonUntil=0,burgerTimer=0;
function loadBurgerPyon(){
  if(burgerPyonBlob||burgerPyonLoading)return;
  burgerPyonLoading=true;
  fetch("assets/burger/pyon.webp?v=1").then(r=>r.ok?r.blob():Promise.reject()).then(blob=>{burgerPyonBlob=blob;}).catch(()=>{burgerPyonLoading=false;});
}
function burgerMotionMarkup(mode,extra=""){
  const src=mode==="pyon"?burgerPyonUrl:"assets/burger/"+mode+".webp?v=1";
  return '<img class="burger-motion'+extra+'" src="'+src+'" decoding="async" alt="" aria-hidden="true" data-motion="'+mode+'">';
}
const burgerMotion=counting=>Date.now()<burgerPyonUntil?"pyon":counting?"kangae":"idle";
function burgerPyon(){
  // とんでいる途中のタップでは、始めからやり直さない
  if(selectedCharacter()!=="burger"||!burgerPyonBlob||deerStill||Date.now()<burgerPyonUntil)return;
  if(burgerPyonUrl)URL.revokeObjectURL(burgerPyonUrl);
  burgerPyonUrl=URL.createObjectURL(burgerPyonBlob);  // 毎回あたらしい住所にして、始めのコマから動かす
  burgerPyonUntil=Date.now()+burgerPyonMs;
  // のびた顔がふきだしにかくれないように、とんでいる間だけ、ふきだしを上へよける
  const box=byId("main").querySelector(".mascot")?.getBoundingClientRect();
  if(box)byId("main").style.setProperty("--burger-up",-Math.round(Math.max(0,Math.min(box.height*.76,box.top-120)))+"px");
  const node=byId("main").querySelector(".mascot .burger-motion");
  if(node)node.outerHTML=burgerMotionMarkup("pyon");
  clearTimeout(burgerTimer);
  burgerTimer=setTimeout(()=>{
    burgerPyonUntil=0;
    const old=byId("main").querySelector('.mascot .burger-motion[data-motion="pyon"]');
    const counting=state.presetRun?state.presetRun.paused==null:state.stopwatch?.since!=null;
    if(old)old.outerHTML=burgerMotionMarkup(burgerMotion(counting));
  },burgerPyonMs);
}
// しか（3D）：ふだんは立ってゆっくり左右を向き、時間を計っている間は足を組んで寝そべり、つつくとくるっと1回転する
const deer3dKuruMs=1500;
let deer3dKuruBlob=null,deer3dKuruLoading=false,deer3dKuruUrl="",deer3dKuruUntil=0,deer3dTimer=0;
function loadDeer3dKuru(){
  if(deer3dKuruBlob||deer3dKuruLoading)return;
  deer3dKuruLoading=true;
  fetch("assets/deer3d/kuru.webp?v=1").then(r=>r.ok?r.blob():Promise.reject()).then(blob=>{deer3dKuruBlob=blob;}).catch(()=>{deer3dKuruLoading=false;});
}
function deer3dMotionMarkup(mode,extra=""){
  const src=mode==="kuru"?deer3dKuruUrl:"assets/deer3d/"+mode+".webp?v=1";
  return '<img class="deer3d-motion'+extra+'" src="'+src+'" decoding="async" alt="" aria-hidden="true" data-motion="'+mode+'">';
}
// 体の絵の上に、同じ形から始まる動く絵を重ねる。読みこむまでと「動きを減らす」の端末では、体の絵だけ見える
function deer3dSprite(alt,mode){
  loadDeer3dKuru();
  const goro=mode==="goro";
  return `<span class="mikke-sprite deer3d-sprite${goro?" deer3d-goro":""}"><img class="mikke-body" src="assets/deer3d/${goro?"goro":"tatsu"}.png?v=1" alt="${alt}" width="${goro?413:285}" height="${goro?355:417}">${deer3dMotionMarkup(mode)}</span>`;
}
const deer3dMotion=counting=>Date.now()<deer3dKuruUntil?"kuru":counting?"goro":"idle";
function deer3dKuru(){
  // 回っている途中のタップでは、始めからやり直さない
  if(selectedCharacter()!=="deer3d"||!deer3dKuruBlob||deerStill||Date.now()<deer3dKuruUntil)return;
  if(deer3dKuruUrl)URL.revokeObjectURL(deer3dKuruUrl);
  deer3dKuruUrl=URL.createObjectURL(deer3dKuruBlob);  // 毎回あたらしい住所にして、始めのコマから動かす
  deer3dKuruUntil=Date.now()+deer3dKuruMs;
  const show=mode=>{const node=byId("main").querySelector(".mascot .deer3d-sprite");if(node){node.outerHTML=deer3dSprite(node.querySelector(".mikke-body").alt,mode);placeBubble();}};
  show("kuru");
  clearTimeout(deer3dTimer);
  deer3dTimer=setTimeout(()=>{
    deer3dKuruUntil=0;
    const counting=state.presetRun?state.presetRun.paused==null:state.stopwatch?.since!=null;
    if(byId("main").querySelector('.mascot .deer3d-motion[data-motion="kuru"]'))show(deer3dMotion(counting));
  },deer3dKuruMs);
}
const deerMotionDurations=Object.freeze({"idle":3000,"roll":10000,"dance":10000,"wave":10000});
let deerMotion="",deerMotionTimer=0,deerMotionRevision=0;
function deerMotionMarkup(mode,alt="",inTimer=false){
  if(!deerMotionDurations[mode])return "";
  const stamp=(mode==="dance"||mode==="wave")?"?r="+deerMotionRevision:"";
  return '<img class="deer-motion-frame'+(inTimer?' deer-timer-motion':'')+'" src="assets/deer-motion/'+mode+'.webp'+stamp+'" width="240" height="240" decoding="async" alt="'+escape(alt)+'" data-motion="'+mode+'">';
}
function startDeerMotion(mode){
  clearTimeout(deerMotionTimer);clearTimeout(deerAwakeTimeout);
  deerMotion=mode;deerMotionRevision++;deerAwakeUntil=0;earBubble="";
  const revision=deerMotionRevision;
  render();
  deerMotionTimer=setTimeout(()=>{
    if(revision!==deerMotionRevision)return;
    deerMotion="";
    if(page==="home")render();
  },deerMotionDurations[mode]);
}
let earOn=false,earListening=false,earRoomShown=null,earAnimation=null,earTimer=0,earBubble="";
let earMeter=0,earPreview="",earPreviewTimer;
let watchPttOn=false,watchPttPhase="off",watchPttMeter=0,watchPttPreview="",watchPttPreviewTimer;
function earShowFeedback(){
  const box=document.querySelector(".ear-feedback");
  if(!box)return;
  const watchBubble=watchPttOn&&(watchPttPreview||watchPttPhase==="listening");
  const preview=watchBubble?watchPttPreview:earPreview;
  box.hidden=!(watchBubble||earListening);
  box.dataset.level=String(watchBubble?watchPttMeter:earMeter);
  box.querySelector(".ear-preview-text").textContent=preview;
  box.querySelector(".ear-wave").hidden=Boolean(preview);
}
function earPageState(){
  if(!window.usaponRoom?.active())return;
  const room=page==="home"&&!decorating;
  if(earRoomShown===room)return;
  earRoomShown=room;
  if(!room){
    earMeter=0;earPreview="";clearTimeout(earPreviewTimer);clearTimeout(deerMotionTimer);deerMotion="";clearMyMotion(false);
    watchPttOn=false;watchPttPhase="off";watchPttMeter=0;watchPttPreview="";clearTimeout(watchPttPreviewTimer);
  }
  window.usaponRoom.send("earPage",{room}).catch(()=>{if(earRoomShown===room)earRoomShown=null;});
}
function earMarkup(){
  if(page!=="home"||!window.usaponRoom?.active()||decorating)return "";
  const title=earListening?"マイクを切る":earOn?"マイクを準備中（押すと停止）":"マイクを入れる";
  const mic='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 10v1a7 7 0 0 0 14 0v-1M12 18v3m-3 0h6"/></svg>';
  return '<button type="button" data-action="ear-toggle" class="usapon-ear" aria-pressed="'+earOn+
      '" aria-label="'+title+'" title="'+title+'">'+mic+
      (earListening?'<i aria-hidden="true"></i><span aria-hidden="true">きいてるよ</span>':earOn?'<span aria-hidden="true">じゅんび中</span>':"")+'</button>';
}
window.addEventListener("usaponroommessage",({detail})=>{
  if(!detail||!window.usaponRoom?.active())return;
  if(detail.event==="ready"){earRoomShown=null;if(page==="home")render();else earPageState();return;}
  if(detail.event==="ohagiInbox"){
    const n=detail.data?.unread; if(!Number.isInteger(n)||n<0||n===ohagiUnread)return;
    ohagiUnread=n; const phone=document.querySelector('[data-action="ohagi-phone"]');
    if(phone){phone.querySelector(".ohagi-count")?.remove(); phone.insertAdjacentHTML("beforeend",ohagiBadge());}
    return;
  }
  if(detail.event==="watchPttState"){
    watchPttOn=detail.data?.enabled===true;watchPttPhase=String(detail.data?.phase||"off");
    if(!watchPttOn||watchPttPhase==="listening"){
      watchPttMeter=0;watchPttPreview="";clearTimeout(watchPttPreviewTimer);
    }
earShowFeedback();return;
  }
  if(watchPttOn&&page==="home"&&!decorating){
    if(detail.event==="watchPttMeter"&&watchPttPhase==="listening"){
      const level=detail.data?.level;
      if(Number.isInteger(level)&&level>=0&&level<=3)watchPttMeter=level;
      earShowFeedback();return;
    }
    if(detail.event==="watchPttTranscript"&&(typeof detail.data?.text==="string"||typeof detail.data?.kana==="string")){
      const rawText=typeof detail.data?.text==="string"?detail.data.text:"";
      const rawKana=typeof detail.data?.kana==="string"?detail.data.kana:"";
      watchPttPreview=rawText.slice(0,96);
      clearTimeout(watchPttPreviewTimer);
      watchPttPreviewTimer=setTimeout(()=>{watchPttPreview="";earShowFeedback();},3000);
      earShowFeedback();hearMyCharacter(watchPttPreview,rawKana);return;
    }
    if(detail.event==="watchPttCommand"&&Date.now()>=myCallUntil&&watchPttPhase==="heard"&&!document.querySelector("dialog[open]")){
      const code=detail.data?.code;
      if(code===2||code===3)runEarReaction(code,0);
      return;
    }
  }
  if((detail.event==="earMeter"||detail.event==="earTranscript")&&earListening&&page==="home"&&!decorating){
    let rawKana="";
    if(detail.event==="earMeter"){
      const level=detail.data?.level;
      if(Number.isInteger(level)&&level>=0&&level<=3)earMeter=level;
    }else if(typeof detail.data?.text==="string"||typeof detail.data?.kana==="string"){
      const rawText=typeof detail.data?.text==="string"?detail.data.text:"";
      rawKana=typeof detail.data?.kana==="string"?detail.data.kana:"";
      earPreview=rawText.slice(0,96);
      clearTimeout(earPreviewTimer);
      if(earPreview)earPreviewTimer=setTimeout(()=>{earPreview="";earShowFeedback();},3500);
    }
    earShowFeedback();
    if(detail.event==="earTranscript")hearMyCharacter(earPreview,rawKana);
    return;
  }
  if(detail.event==="earState"){
    earOn=detail.data?.enabled===true;earListening=detail.data?.listening===true;
    if(!earListening){earMeter=0;earPreview="";clearTimeout(earPreviewTimer);}
    if(page==="home"){
      const ear=document.querySelector(".usapon-ear");
      if(ear)ear.outerHTML=earMarkup();
      earShowFeedback();
    }
    if(detail.data?.state==="unavailable"&&byId("announcer"))byId("announcer").textContent="マイクを使えなかったよ。";
    return;
  }
  if(detail.event!=="earCommand"||!earListening||page!=="home"||decorating||document.querySelector("dialog[open]")||Date.now()<myCallUntil)return;
  const code=detail.data?.code,actor=detail.data?.actor;
  if(code===4){
    if(actor===2)earActor="deer";
    if(actor!==1&&selectedCharacter()==="deer")startDeerMotion("wave");
    return;
  }
  if(![1,2,3].includes(code))return;
  runEarReaction(code,actor);
});
// マイキャラの名前は聞き取った文字・読み仮名から探す。同じ声から届く別のキャラへの合図は、少しのあいだ受け取らない
let myCallUntil=0,myCallAction="",myMotion=null,myMotionTimer=0;
function clearMyMotion(rerender=true){
  if(myMotionTimer){clearTimeout(myMotionTimer);myMotionTimer=0;}
  const had=Boolean(myMotion);
  myMotion=null;
  if(rerender&&had&&page==="home")render();
}
function startMyMotion(id,slot,ms){
  clearMyMotion(false);
  clearTimeout(earTimer);earAnimation?.cancel();earAnimation=null;
  clearTimeout(deerMotionTimer);deerMotion="";
  earActor=id;
  earBubble=slot==="wave"?"バイバ〜イ！":"";
  myMotion={id,slot,until:Date.now()+ms};
  render();
  myMotionTimer=setTimeout(()=>{
    if(!myMotion||myMotion.id!==id||myMotion.slot!==slot)return;
    myMotion=null;earBubble="";myMotionTimer=0;
    if(page==="home")render();
  },ms);
}
function hearMyCharacter(words,kana=""){
  if((!words&&!kana)||document.querySelector("dialog[open]"))return;
  const residents=[baseCharacter(),canSwitchRoom()?partnerCharacter():"",state.settings.mainCharacter];
  const call=myCharacter.heard(words,myCharacters().filter(item=>residents.includes(item.id)),kana);
  if(!call)return;
  const action=call.action||"greet";
  if(Date.now()<myCallUntil&&(myCallAction==="dance"||(myCallAction==="wave"&&action!=="dance")||action==="greet"))return;
  myCallUntil=Date.now()+2000;myCallAction=action;
  earActor=call.id;
  const mine=myCharacterById(call.id);
  if(action==="dance"&&mine?.slots?.dance){
    startMyMotion(call.id,"dance",3600);
    return;
  }
  if(action==="wave"&&mine?.slots?.wave){
    startMyMotion(call.id,"wave",2600);
    return;
  }
  cheer();
  runEarReaction(action==="dance"?3:0,0);
}
function runEarReaction(code,watchActor){
  earAnimation?.cancel();earAnimation=null;
  clearTimeout(earTimer);
  clearTimeout(deerMotionTimer);deerMotion="";
  clearMyMotion(false);
  if(code===1||code===2)earActor=code===2?"deer":"mikke";
  else if(watchActor===1||watchActor===2)earActor=watchActor===2?"deer":"mikke";
  else if(!["mikke","deer"].includes(selectedCharacter())&&!myCharacterById(selectedCharacter()))earActor="mikke";
  if(code===3&&selectedCharacter()==="deer"){startDeerMotion("dance");return;}
  const replyMs=3000;
  earBubble=code===3?"":"なあに？";
  if(earActor==="deer"){
    clearTimeout(deerAwakeTimeout);
    deerAwakeUntil=Date.now()+(code===3?1600:replyMs);
  }
  render();
  const sprite=byId("main").querySelector(".mascot .mikke-sprite");
  if(sprite?.animate&&!matchMedia("(prefers-reduced-motion: reduce)").matches){
    const k=code===3?[
      {transform:"translateY(0) rotate(0)"},{transform:"translateY(3px) rotate(-9deg) scaleY(.96)"},
      {transform:"translateY(3px) rotate(9deg) scaleY(.96)"},{transform:"translateY(3px) rotate(-9deg) scaleY(.96)"},
      {transform:"translateY(3px) rotate(9deg) scaleY(.96)"},{transform:"translateY(0) rotate(0)"}
    ]:[{transform:"translateY(0)"},{transform:"translateY(-12px)",offset:.4},{transform:"translateY(0)"}];
    earAnimation=sprite.animate(k,{duration:code===3?1500:470,iterations:1,easing:"ease-in-out"});
  }
  if(code===3)window.hakoniwaMode?.dance();else window.hakoniwaMode?.poked();
  earTimer=setTimeout(()=>{
    earBubble="";earAnimation=null;
    if(earActor==="deer")deerAwakeUntil=0;
    if(page==="home")render();
  },code===3?1560:replyMs);
}
function render() {
  const inSession = sessionActive(page);
  const app = document.querySelector(".app");
  app.classList.toggle("is-session", inSession);
  app.classList.toggle("is-home", page === "home");
  const swipeClass = canSwitchRoom() ? " can-swipe" : "";
  const ribbonLabel = canSwitchRoom()
    ? "お名前とおへやの設定（下にスライドでおへや切り替え）"
    : "お名前とおへやの設定";
  byId("header").hidden = inSession || page === "shop";
  byId("header").innerHTML = page === "shop" ? "" : decorating || (page === "home" && hakoniwaMode.decorating()) ? playMode.bar() : `<div class="brand">${button("open-settings", mikkeProfileAvatar.image(state.settings.avatar), `brand-medallion${swipeClass}`, mikkeProfileAvatar.valid(state.settings.avatar) ? "" : "ribbon", `aria-label="${ribbonLabel}"`)}${page === "home" ? "" : escape(roomName())}</div>
    ${button("notice-open", hasUnreadNotice() ? '<i class="notice-dot" aria-hidden="true"></i>' : "", "notice-trigger", "bell", 'aria-label="おしらせ" title="おしらせ"')}${phoneShown() ? '<button type="button" data-action="ohagi-phone" class="usapon-ear" aria-label="おはぎに電話" title="おはぎに電話"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 3.5h3l1.5 4-2 1.6a12 12 0 0 0 5.9 5.9l1.6-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2z"/></svg>' + ohagiBadge() + '</button>' : ""}${earMarkup()}${button("navigate", `<strong id="total">${pointBalance()}</strong> pt`, `points${loginClaimed(Date.now()) ? "" : " has-bonus"}`, "star", 'data-page="shop" aria-label="ポイント交換所を開く"')}`;
  if(page==="home"&&!decorating&&!hakoniwaMode.decorating()&&window.usaponRoom?.active()){
    byId("header").insertAdjacentHTML("beforeend",'<div class="ear-feedback" hidden><span class="ear-wave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span><span class="ear-preview-text" role="status"></span></div>');
    earShowFeedback();
  }
  const nav = byId("nav");
  document.documentElement.dataset.theme = roomTheme();
  // 受験生モードの間は、下のメニューの「あそぶ」を「受験」に入れ替える（ねる・起きる時間は、ふだんは記録、受験の間は受験のページに入る）
  const juken = Boolean(state.settings.jukenMode && globalThis.jukenMode);
  if (page === "sleep") page = "records";      // 前の「おやすみ」ページは、記録へ
  if (juken && page === "play") page = "juken";
  if (!juken && page === "juken") page = "play";
  const tabs = menus.map(item => juken && item[0] === "play" ? ["juken", "受験", "book"] : item);
  nav.innerHTML = tabs.map(([id, label, symbol]) => {
    const current = id === page ? ' aria-current="page"' : "";
    const active = sessionActive(id) ? ' data-in-progress aria-description="実行中"' : "";
    return button("navigate", `<span>${label}</span>`, "", symbol, `data-page="${id}"${current}${active}`);
  }).join("");
  byId("main").innerHTML = `<p id="storage-warning" role="status" class="hint" ${storageAvailable ? "hidden" : ""}>端末に保存できません。この画面を閉じると記録が消えます。</p>` +
    renderRoutineReminder(Date.now()) + ({ home: renderHome, timer: renderTimer, routine: renderRoutine, play: () => playMode.render(), juken: () => globalThis.jukenMode.render(), records: renderRecords, shop: renderShop })[page]();
  if (page === "home" || page === "shop") shopColors.apply(byId("main"), roomAccent());
  updateClocks(Date.now());
  updateRoom(Date.now());
  applyRoomView();
  itemGrip.flat();
  positionGuide();
  requestAnimationFrame(placeBubble);
  roomDepth();
  earPageState();
  syncNativeTimerNotice();
  hakoniwaMode.sync();
  myCharacter.syncAnimations();
}
function roomSendBarMarkup() {
  if (!roomSendPrompt || decorating || !window.usaponRoom?.active()) return "";
  const slot = activeRoomSlot();
  if (roomSendPrompt !== slot) return "";
  const label = escape(roomName(slot));
  return `<div class="room-send-bar" data-room-send-bar>
    ${button("send-room-watch", roomSending ? "時計に送信中…" : `${label}を時計に送る`, "primary", "", roomSending ? "disabled" : "")}
    ${iconButton("dismiss-room-send", "閉じる", "close")}
  </div>`;
}
function renderHome() {
  const active = state.presetRun || state.stopwatch;
  const furniture = displayedGoods("room");
  const seated = !hakoniwaMode.active() && selectedCharacter() === "girl" && furniture.some(item => item.id === "star-cushion");
  const message = earBubble || greeting || (active ? "いっしょに、もうひとがんばり。" :
    lastFocus() ? "おかえり。今日のがんばり、見てたよ！" :
      state.settings.name ? `${escape(state.settings.name)}さん、いっしょにやってみる？` : "いっしょに、ちょっとだけやってみる？");
  const theme = roomTheme();
  const accent = roomAccent();
  const tableAsset = accent === "original" ? undefined : "assets/room-table-" + accent + ".png";
  const counting = state.presetRun ? state.presetRun.paused==null : state.stopwatch?.since!=null;
  const motion = selectedCharacter()==="deer"&&!decorating ? (deerMotion || (counting?"roll":"idle")) : selectedCharacter()==="burger"&&!decorating ? burgerMotion(counting) : selectedCharacter()==="deer3d"&&!decorating ? deer3dMotion(counting) : "";
  return `<section class="room${decorating ? " is-arranging" : ""}" id="room" data-theme="${theme}" data-accent="${accent}" data-light="${roomLight(Date.now())}">
    ${roomSendBarMarkup()}
    <div class="scene-title">${icon("ribbon")}<h1>${escape(roomName())}</h1><p>きょうも、いっしょに。</p></div>
    <div class="bubble" id="greeting">${message}</div>
    <div class="room-art ${decorating ? "is-decorating" : ""}">
      ${roomLayers.filter(layer => activeRoom().layers.includes(layer.id)).map(layer =>
        furnitureLayer(layer, `room-layer room-${layer.id}`, layer.id === "table" ? tableAsset : undefined)).join("")}
      <button type="button" class="mascot${cheering ? " celebrate" : ""}${Date.now() < deerAwakeUntil ? " deer-awake" : ""}${seated ? " is-seated" : ""}" data-action="greet" aria-label="${escape(mascotName())}に話しかける">${mikke(escape(characterName(selectedCharacter())), false, seated, motion)}</button>
      ${furniture.map(item => furnitureLayer(item, `room-decoration room-good-${item.id}`)).join("")}
      ${playMode.toys()}
    </div>
    ${decorating ? iconButton("flip-furniture", "左右反転", "flip", `id="flip-furniture" title="左右反転"${selectedFurniture ? "" : " hidden"}`) : ""}${playMode.sheet()}
    </section>`;
}
// タイマーとストップウォッチの分類。以前の記録は本人が選ぶまで未分類。
const timeKinds = { study: "勉強", play: "遊び", game: "ゲーム", other: "その他", unset: "未分類" };
const timeKind = value => Object.hasOwn(timeKinds, value) ? value : "unset";
const timedEntry = entry => entry.type === "focus" || entry.type === "watch";
const pickedKind = watch => state.settings[watch ? "watchKind" : "focusKind"] ?? "other";
let chartDay = null;
function timePicker(watch) {
  const chosen = pickedKind(watch);
  return `<div class="time-picker" role="group" aria-label="時間の種類">${Object.entries(timeKinds).filter(([k]) => k !== "unset").map(([k, label]) =>
    button("time-kind", label, "time-chip", "", `data-id="${k}" data-kind="${k}" aria-pressed="${chosen === k}"`)).join("")}</div>`;
}
function timeOptions(value) {
  return Object.entries(timeKinds).map(([k, label]) => `<option value="${k}"${timeKind(value) === k ? " selected" : ""}>${label}</option>`).join("");
}
function timeByDay() {
  const days = new Map();
  for (const entry of state.records) {
    if (!timedEntry(entry) || !Number.isFinite(entry.duration) || entry.duration <= 0) continue;
    const day = dateKey(entry.at), k = timeKind(entry.timeKind);
    if (!days.has(day)) days.set(day, {});
    const sums = days.get(day);
    sums[k] = (sums[k] || 0) + entry.duration;
  }
  return days;
}
function timeAmount(ms) {
  const seconds = Math.floor(ms / 1000), h = Math.floor(seconds / 3600), m = Math.floor(seconds / 60) % 60;
  return (h ? h + "時間" : "") + (m ? m + "分" : "") + (seconds % 60 ? seconds % 60 + "秒" : "") || "0分";
}
function timeBars(sums = {}) {
  const total = Object.values(sums).reduce((a, b) => a + b, 0);
  const max = Math.max(1, ...Object.values(sums));
  return `<div class="time-total"><strong>時間の内訳</strong><span>合計 <b>${timeAmount(total)}</b></span></div>
    <div class="time-bars">${Object.entries(timeKinds).filter(([k]) => k !== "unset" || sums[k]).map(([k, label]) =>
      `<div class="time-bar" data-kind="${k}"><span>${label}</span><i aria-hidden="true"><i style="width:${100 * (sums[k] || 0) / max}%"></i></i><b>${timeAmount(sums[k] || 0)}</b></div>`).join("")}</div>
    <p class="time-note">${total ? "タイマーとストップウォッチの合計（記録日別）" : "この日の計測記録はまだありません"}${sums.unset ? "<br>下の「これまでの記録」で種類を選べます。" : ""}</p>`;
}
function timeChart(days = timeByDay()) {
  const today = dateKey(Date.now()), day = chartDay || today;
  const [year, month, date] = day.split("-").map(Number);
  const name = month + "月" + date + "日（" + weekdays[(new Date(year, month - 1, date).getDay() + 6) % 7] + "）";
  return `<section class="card time-chart" aria-label="日ごとの時間" aria-live="polite">
    <div class="time-date">${iconButton("time-day", "前の日", "back", 'data-id="-1"')}
    <h2>${day === today ? "今日 " : year !== new Date().getFullYear() ? year + "年" : ""}${name}</h2>
    ${iconButton("time-day", "次の日", "back", `data-id="1" style="transform:scaleX(-1)" ${day === today ? "disabled" : ""}`)}</div>
    ${timeBars(days.get(day))}
    ${day === today ? "" : button("time-day", "今日にもどる", "plain", "", 'data-id="0"')}</section>`;
}
document.addEventListener("change", event => {
  const select = event.target.closest("select[data-time-entry]");
  if (!select) return;
  const entry = state.records.find(r => r.id === select.dataset.timeEntry && timedEntry(r));
  if (!entry) return;
  const old = entry.timeKind;
  entry.timeKind = timeKind(select.value);
  if (!save()) { entry.timeKind = old; select.value = timeKind(old); return; }
  select.dataset.kind = entry.timeKind;
  chartDay = dateKey(entry.at) === dateKey(Date.now()) ? null : dateKey(entry.at);
  document.querySelector(".time-chart").outerHTML = timeChart();
  byId("announcer").textContent = timeKinds[entry.timeKind] + "で記録しました。";
});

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
    const controls = button("toggle-timer", running ? "一時停止" : "続ける", "primary", running ? "pause" : "play") +
      (watch ? button("finish-watch", "終えて記録") : reached ? button("finish-focus", run.preset.rest ? "記録して休憩へ" : "終えて記録", "primary") + (run.preset.rest ? button("cancel-timer", "やめる") : "") : button("cancel-timer", "やめる") + (!running && !resting ? button("finish-early", "完了", "secondary") : ""));
    const next = run?.preset.rest && !resting
      ? `<div class="session-next">${icon("moon")}<span>このあと休憩</span><small>${run.preset.rest}分</small></div>`
      : resting ? `<div class="session-next">${icon("timer")}<span>このあと集中</span><small>${run.preset.work}分</small></div>` : "";
    return `<section class="card session-view" aria-labelledby="session-title">
      <header class="session-heading"><p class="session-status">${icon(resting ? "moon" : "timer")}${status} · ${timeKinds[timeKind((watch || run).timeKind)]}</p><h1 id="session-title">${title}</h1></header>
      <div class="session-clock">${dial("dial", "timer-value", label)}${running&&selectedCharacter()==="deer"?deerMotionMarkup("roll","鹿の子",true):running&&selectedCharacter()==="burger"?burgerMotionMarkup("kangae"," burger-timer"):running&&selectedCharacter()==="deer3d"?deer3dMotionMarkup("goro"," deer3d-timer"):""}</div>
      <div class="session-footer"><div class="actions">${controls}</div>${reached ? '<small id="focus-bonus" class="hint"></small>' : ""}${next}${resting ? "" : timerBgmStrip()}</div>
    </section>`;
  }
  const active = activePresets();
  const selected = active.find(item => item.id === timerMode) ?? (timerMode === "watch" ? null : active[0]);
  timerMode = selected?.id ?? "watch";
  const isWatch = timerMode === "watch";
  const title = isWatch ? "ストップウォッチ" : escape(selected.name);
  const picks = active.map((preset, at) =>
    `<div class="row"><button type="button" class="picker item-main" data-action="pick-timer" data-id="${escape(preset.id)}" aria-pressed="${preset.id === timerMode}">${tile(preset.rest ? "moon" : "timer", preset.id === "five" ? "gold" : "")}<span><strong>${escape(preset.name)}</strong><small>${restLabel(preset)}・${focusPoints(preset.work * minute, pickedKind(false))} pt</small></span></button>
    ${presetSorting
      ? button("preset-up", "↑", "icon-button", "", `data-id="${escape(preset.id)}" aria-label="${escape(preset.name)}を上へ" ${at ? "" : "disabled"}`) +
        button("preset-down", "↓", "icon-button", "", `data-id="${escape(preset.id)}" aria-label="${escape(preset.name)}を下へ" ${at < active.length - 1 ? "" : "disabled"}`)
      : button("preset-star", preset.star ? "★" : "☆", "icon-button star-toggle", "", `data-id="${escape(preset.id)}" aria-label="${escape(preset.name)}の星" aria-pressed="${Boolean(preset.star)}"`) +
        iconButton("edit-preset", `${escape(preset.name)}を編集`, "pencil", `data-id="${escape(preset.id)}"`)}</div>`
  ).join("");
  return banner("タイマー", "集中した時間を記録しよう") + `<div class="stack">
    ${watchEntry()}
    <section class="card clock-card"><h2>${title}</h2>${dial("dial", "timer-value", isWatch ? "計測" : "集中")}
    ${timePicker(isWatch)}
    ${pickedKind(isWatch) === "study" ? '<p class="hint" style="margin:0 0 8px">勉強はポイント2倍！</p>' : ""}
    <div class="actions">${button("start-timer", "スタート", "primary", "play", `data-id="${escape(timerMode)}"`)}</div>${timerBgmStrip()}</section>
    <section class="card"><div class="section-head"><h2>タイマーを選ぶ</h2>${button("preset-sort", presetSorting ? "✓" : "⇅", "icon-button preset-sort", "", `aria-label="${presetSorting ? "並べ替えを終わる" : "並べ替え"}" aria-pressed="${presetSorting}"`)}</div><div class="list">${picks}
    <div class="row"><button type="button" class="picker item-main" data-action="pick-timer" data-id="watch" aria-pressed="${isWatch}">${tile("timer", "green")}<span><strong>ストップウォッチ</strong><small>5分以上の計測で＋${watchPoints(pickedKind(true))} pt</small></span></button></div>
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
  syncNativeTimerNotice();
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
// 「おやすみ」を押してから「おはよう」までは、記録のページで寝ている（押し忘れは14時間まで）
const asleep = () => { const last = state.records.filter(entry => entry.type === "bed" || entry.type === "wake").at(-1); return last?.type === "bed" && Date.now() - last.at < 14 * 60 * minute; };
function sleepCards() {
  const bed = state.records.filter(entry => entry.type === "bed").at(-1);
  const wake = state.records.filter(entry => entry.type === "wake").at(-1);
  return `
    <section class="card"><h2>おやすみ・おはよう</h2>
    <div class="actions">${button("sleep-log", "おやすみ", "primary", "moon", 'data-id="bed"')}${button("sleep-log", "おはよう", "secondary", "sun", 'data-id="wake"')}</div>
    <div class="numbers sleep-numbers">
    <div><small>最後のおやすみ</small><strong>${timeLabel(bed?.at)}</strong>${bed ? `<small>${dateLabel(bed.at).split(" ")[0]}</small>` : ""}</div>
    <div><small>最後のおはよう</small><strong>${timeLabel(wake?.at)}</strong>${wake ? `<small>${dateLabel(wake.at).split(" ")[0]}</small>` : ""}</div></div></section>
    <section class="card"><h2>目標時刻</h2><form class="goal-form" data-form="sleep">
    <div class="numbers"><label>ねる時間<input type="time" name="bed" value="${escape(state.sleep.bed)}" required></label>
    <label>起きる時間<input type="time" name="wake" value="${escape(state.sleep.wake)}" required></label></div>
    <button type="submit" class="secondary">目標を保存</button></form></section>`;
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
function renderCalendar(days) {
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
    const timed = days.has(day);
    cells.push(`<button type="button" class="calendar-cell${day === today ? " today" : ""}${total ? " has-stamps" : ""}" data-action="calendar-day" data-id="${day}"
      aria-label="${month + 1}月${date}日 ${total ? `できたこと${marks.length}つ${kesa ? "、けさの40分" : ""}` : timed ? "" : "記録なし"}${timed ? " 計測あり" : ""}">
      <span class="calendar-date">${date}${timed ? '<span aria-hidden="true" style="color:var(--mark)"> •</span>' : ""}</span>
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
  const sums = timeByDay().get(day);
  const [year, month, date] = day.split("-").map(Number);
  const items = dayItems(day);
  const editor = byId("editor");
  const groups = [["habit", "習慣"], ["todo", "ToDo"], ["wish", "やりたいこと"]].filter(([kind]) => items[kind].length);
  editor.innerHTML = `<h2 id="editor-title">${month}月${date}日（${weekdays[(new Date(year, month - 1, date).getDay() + 6) % 7]}）にできたこと</h2>
    ${sums ? timeBars(sums) : ""}
    ${globalThis.jukenMode?.dayDetail(day) ?? ""}
    ${groups.length || items.routine.length ? `${groups.map(([kind, label]) => `<h3 class="once-heading">${kindStampImage(kind)} ${label}</h3>
      <div class="list">${items[kind].map(name => `<div class="row"><span>${escape(name)}</span>
        ${button("remove-day-stamp", "外す", "plain stamp-kind-button", "", `data-id="${escape(stepStampKey(name))}" data-index="${day}" aria-label="${escape(name)}のスタンプを外す"`)}</div>`).join("")}</div>`).join("")}
      ${items.routine.length ? `<h3 class="once-heading">${icon("routine")} ルーティン</h3><div class="list">${items.routine.map(name => `<div class="row"><span>${escape(name)}</span></div>`).join("")}</div>` : ""}`
      : sums || globalThis.jukenMode?.dayDetail(day) ? "" : '<p class="empty">この日の記録はありません。</p>'}
    <div class="actions">${button("close-editor", "閉じる", "primary")}</div>`;
  if (!editor.open) editor.showModal();
}
function localDateInput(at) {
  return dateKey(at).split("-").map(part => part.padStart(2, "0")).join("-");
}
function manualRecordEditor() {
  if (!usaponRoom.active() || page !== "records") return;
  const today=localDateInput(Date.now()), editor=byId("editor");
  editor.innerHTML=`<h2 id="editor-title">記録を追加</h2>
    <form data-form="manual-record">
      <label>日付<input name="record-day" type="date" required max="${today}" value="${today}"></label>
      <label>時間（分）<input name="record-minutes" type="number" inputmode="numeric" min="1" max="1440" step="1" required placeholder="例：20"></label>
      <label>時間の種類<select name="time-kind">${timeOptions("other")}</select></label>
      <label>計測方法<select name="record-kind"><option value="focus">集中（タイマー）</option><option value="watch">計測（ストップウォッチ）</option></select></label>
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
  const kind=String(data.get("record-kind")||""), today=localDateInput(Date.now());
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day)||day<"2000-01-01"||day>today) return error("今日までの日付を選んでね。");
  const at=new Date(day+"T12:00:00").getTime();
  if(!Number.isFinite(at)||localDateInput(at)!==day) return error("日付を確認してね。");
  const minutes=Number(raw);
  if(!/^[0-9]{1,4}$/.test(raw)||!Number.isInteger(minutes)||minutes<1||minutes>1440) return error("1分から1,440分まで、分だけ入れてね。");
  if(!["focus","watch"].includes(kind))return error("記録の種類を選び直してね。");
  const name=String(data.get("record-name")||"").trim().slice(0,60)||(kind==="focus"?"集中":"計測");
  const previous=state.records, entryId=uid();
  state.records=previous.slice();
  record({id:entryId,type:kind,timeKind:timeKind(data.get("time-kind")),name,at:day===today?Date.now():at,duration:minutes*minute,manualRecovered:true,points:0});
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
  const days = timeByDay();
  const focus = state.records.filter(item => item.type === "focus");
  const totalMinutes = Math.floor(focus.reduce((sum, item) => sum + item.duration, 0) / minute);
  const date = dateKey(Date.now());
  const todayMinutes = Math.floor(focus.filter(item => dateKey(item.at) === date).reduce((sum, item) => sum + item.duration, 0) / minute);
  const entries = state.records.slice().sort((a, b) => b.at - a.at);
  return banner("記録", "ミッケと過ごした時間", asleep() ? "sleepy" : "") + `<div class="stack">${timeChart(days)}${state.settings.jukenMode && globalThis.jukenMode ? "" : sleepCards()}
    <section class="card numbers">
      <div><small>集めたポイント</small><strong>${pointTotal()} <small>pt</small></strong></div>
      <div><small>今日の集中</small><strong>${todayMinutes} <small>分</small></strong></div>
      <div><small>集中の合計</small><strong>${totalMinutes} <small>分</small></strong></div>
      <div><small>ルーティン完了</small><strong>${entries.filter(item => item.type === "routine").length} <small>回</small></strong></div>
    </section>
    ${usaponRoom.active() ? `<div class="actions manual-record-actions">${button("manual-record-open","＋ 手動で記録を追加","secondary")}</div>` : ""}
    ${renderStamps()}
    ${renderCalendar(days)}
    <section class="card"><div class="section-head"><h2>これまでの記録</h2></div>
      ${entries.length ? `<div class="list">${entries.map(entry => {
        const type = types[entry.type];
        const over = entry.type === "focus" && entry.planned ? entry.duration - entry.planned : 0;
        const detail = entry.type === "routine" && entry.duration != null
          ? ` · ${entry.completedSteps?.length < entry.steps ? "計測分" : "合計"} ${routineDurationLabel(entry.duration)}`
          : entry.duration != null ? (entry.type === "focus" && entry.duration % minute === 0 ? ` · ${entry.duration / minute}分` : ` · ${clock(entry.duration, true)}`)
          : entry.manual ? " · できたをチェック" : entry.steps ? ` · ${entry.steps}ステップ完了` : "";
        return `<div class="row"><div class="item-main">${tile(type.icon, type.style)}
        <div><strong>${escape(entry.name)}</strong><small>${dateLabel(entry.at)} · ${type.label}${detail}${over >= 1000 ? `（${routineDurationLabel(over)}超過）` : ""}${entry.manualRecovered ? " · 手入力" : ""}</small>${timedEntry(entry) ? `<select class="time-edit" aria-label="${escape(entry.name)}の種類" data-kind="${timeKind(entry.timeKind)}" data-time-entry="${escape(entry.id)}">${timeOptions(entry.timeKind)}</select>` : ""}${routineRecordDetails(entry)}</div></div>
        ${entry.manualRecovered && usaponRoom.active() ? button("manual-record-remove","削除","plain","",`data-id="${escape(entry.id)}" aria-label="${escape(entry.name)}の手入力を削除"`) : entry.points ? `<span class="reward-points">${icon("star")} ＋${entry.points} pt</span>` : ""}</div>`;
      }).join("")}</div>` : '<p class="empty">まだ記録はありません。タイマーやおやすみを使うと、ここに残ります。</p>'}
    </section>
  </div>`;
}
function shopTab(type, id, label, selected, panel, symbol = "") {
  return button(`shop-${type}`, label, "shop-tab", symbol,
    `role="tab" id="shop-${type}-${id}" aria-selected="${selected}" aria-controls="${panel}" tabindex="${selected ? 0 : -1}" data-id="${id}"`);
}
function shopLoginBanner() {
  const now = Date.now();
  const claimed = loginClaimed(now);
  const count = state.records.filter(item => item.type === "login-bonus").length;
  const filled = claimed && count ? (count - 1) % loginCardDays + 1 : count % loginCardDays;
  const next = Math.min(loginCardDays, filled + (claimed ? 0 : 1));
  const nextPts = loginPointsForDay(next);
  const sub = claimed
    ? `${filled}/${loginCardDays}日め 受取済み · 7日めは＋${loginWeekPoints} pt`
    : (next === loginCardDays
      ? `7日めごほうび！ ＋${loginWeekPoints} pt もらえるよ`
      : `${next}/${loginCardDays}日め · 7日めは＋${loginWeekPoints} pt ごほうび`);
  return `<section class="card shop-login-banner${claimed ? "" : " is-claimable"}">
    <div class="shop-login-copy">
      <strong>${claimed ? "きょうのスタンプ済み ✨" : "きょうのスタンプ"}</strong>
      <small>${sub}</small>
    </div>
    <div class="shop-login-actions">
      ${claimed
        ? button("login-open", "カード", "plain", "gift")
        : button("login-claim", `＋${nextPts} pt`, "primary", "gift") + button("login-open", "カード", "plain")}
    </div>
  </section>`;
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
    ${shopLoginBanner()}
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
        const equipped = hako ? hakoniwaMode.shows(item.part) : item.group === "room" ? activeRoom().displayed.includes(item.id) : state.shop.displayed.includes(item.id);
        const control = owned ? button("toggle-good", item.group !== "outfit" ? (equipped ? "しまう" : "飾る") : (equipped ? "はずす" : "つける"), "secondary", "", `data-id="${item.id}"`) :
          button("redeem-good", balance >= item.price ? "交換する" : `あと ${item.price - balance} pt`, "primary shop-buy", "",
            `data-id="${item.id}" aria-label="${item.title}を交換する" ${balance < item.price ? "disabled" : ""}`);
        return `<article class="card shop-good">
          <div class="shop-art">${item.koma ? hakoniwaMode.goodPic(item.part) : hako ? `<i class="shop-hako" style="background-position:${-item.index * 88}px 0"></i>` : `<img src="${item.asset}" alt=""${item.group === "room" ? ` data-shop-color="${item.id}"` : ""}>`}</div>
          <h2>${item.title}</h2>
          ${owned ? `<p class="shop-owned">${equipped ? (item.koma ? hakoniwaMode.whereText(item.part) : item.group !== "outfit" ? "飾っています" : "着用中") : "交換済み"}</p>` :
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
  if (item.koma) { if (!redeem) hakoniwaMode.putGood(item.part); return; }      // 交換しただけでは飾らない。飾る場所は、箱庭でえらぶ
  if (item.group === "hako") { hakoniwaMode.toggleExtra(item.part, redeem || undefined); return; }
  if (item.group === "room") {
    const cur = activeRoom();
    if (!redeem && cur.displayed.includes(id)) {
      cur.displayed = cur.displayed.filter(displayed => displayed !== id);
    } else if (!cur.displayed.includes(id)) {
      cur.displayed.push(id);
    }
    mirrorActiveRoom();
    return;
  }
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
      const points = focusBonus(-remaining, run.timeKind);
      const message = points ? `延長ボーナス ＋${points} pt` : `延長5分ごとに ＋${timeMultiplier(run.timeKind)} pt`;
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
  reward.innerHTML = `${latest.points ? `<div class="reward-points">${icon("star")} ＋${latest.points} pt</div>` : ""}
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

const maxStars = 3;
const watchTimerName = t => t.star ? `★${t.name}`.slice(0, 28).trim() : t.name;
let presetSorting = false;
// 星と並びを変えたら、そのまま時計の一覧にも反映する
function changePresets(change) {
  const previous = state.presets, dirty = state.clockCatalogDirty;
  state.presets = previous.map(item => ({ ...item }));
  change(state.presets);
  if (usaponRoom.archiveAvailable()) state.clockCatalogDirty = true;
  if (!save()) {
    state.presets = previous;
    state.clockCatalogDirty = dirty;
    byId("announcer").textContent = "端末に保存できなかったよ。もう一度試してね。";
    return;
  }
  render();
  if (usaponRoom.active()) void publishClockCatalog();
}
function toggleStar(id) {
  const item = activePresets().find(preset => preset.id === id);
  if (!item) return;
  if (!item.star && activePresets().filter(preset => preset.star).length >= maxStars) {
    byId("announcer").textContent = `★は${maxStars}つまでだよ。どれかの★を外してね。`;
    alert(byId("announcer").textContent);
    return;
  }
  changePresets(list => {
    const target = list.find(preset => preset.id === id);
    if (target.star) delete target.star; else target.star = true;
  });
}
function movePreset(id, step) {
  const shown = activePresets(), at = shown.findIndex(preset => preset.id === id), other = shown[at + step];
  if (at < 0 || !other) return;
  changePresets(list => {
    const a = list.findIndex(preset => preset.id === id), b = list.findIndex(preset => preset.id === other.id);
    [list[a], list[b]] = [list[b], list[a]];
  });
}

function clockCatalog() {
  return {
    routines: activeRoutines().map(r => ({id:r.id,name:r.name,steps:r.steps.map(step => ({
      name:step.name,minutes:step.minutes,auto:!!step.auto,video:!!step.video
    }))})),
    // ★は名前の先頭に付けて送る（時計はこれを見て、すぐ押せるボタンに出す）
    timers: activePresets().map(t => ({id:t.id,name:watchTimerName(t),work:t.work,rest:t.rest})),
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
    // 送っている間に変わった分を、もう一度送る
    if (JSON.stringify(clockCatalog())!==snapshot) void publishClockCatalog(allowLegacy);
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
  ["timer", "タイマー", '#nav [data-page="timer"]', `「5分だけ」を選んでスタート。完了で1ポイント、設定20分ごとに＋1、延長5分ごとに＋1。「勉強」はすべて2倍！早く終わったら、一時停止して「完了」。5分以上なら、計った時間の分のポイントになるよ。`],
  ["routine", "ルーティン", '#nav [data-page="routine"]', "行動を順番に登録できます。動画を1本登録すると、設定時刻のお知らせから動画を見て始められます。"],
  ["play", "あそぶ", '#nav :is([data-page="play"], [data-page="juken"])', "もようがえ・おかいもの・ミニゲームは、ここから。お部屋の左下の「もようがえ」からも、家具を並べられます。"],
  ["moon", "おやすみ", '#nav [data-page="records"]', "記録のページの一番上の「おやすみ」「おはよう」で、時刻を記録できます。その下で、寝る時間と起きる時間の目標も決められます。"],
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
    const result = await mikkeProfileAvatar.square(file, () => form.isConnected && form.closest("dialog")?.open && draft === avatarChoice && draft.version === version);
    if (!result) return;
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
let settingsDraft = null;
function captureSettingsDraft() {
  const form = byId("editor").querySelector('[data-form="names"][data-step="settings"]');
  if (!form) return;
  const data = new FormData(form);
  const themeEl = form.elements["room-theme"];
  settingsDraft = {
    slot: form.dataset.roomSlot === "deer" ? "deer" : "koron",
    mascotName: data.has("mascot-name") ? String(data.get("mascot-name")) : state.settings.mascot,
    profileName: data.has("profile-name") ? String(data.get("profile-name")) : state.settings.name,
    avatar: avatarChoice ? avatarChoice.value : (mikkeProfileAvatar.valid(state.settings.avatar) ? state.settings.avatar : ""),
    roomName: data.has("room-name") ? String(data.get("room-name")) : activeRoom().room,
    roomTheme: data.has("room-theme") ? String(data.get("room-theme")) : roomTheme(),
    roomThemeExplicit: themeEl?.dataset.explicit === "true",
    flatSize: Number(data.get("flat-size")) / 100,
    hakoSize: Number(data.get("hako-size")) / 100,
    roomAccent: data.has("room-accent") ? String(data.get("room-accent")) : roomAccentChoice(),
    characterCount: data.get("character-count") === "2" ? "2" : "1",
    character: data.has("character") ? String(data.get("character")) : state.settings.mainCharacter,
    partner: data.has("partner") ? String(data.get("partner")) : partnerCharacter(),
    layers: data.getAll("room-layer"),
    watchLink: form.elements["watch-link"] ? form.elements["watch-link"].checked : watchLinked(),
    jukenMode: form.elements["juken-mode"] ? form.elements["juken-mode"].checked : Boolean(state.settings.jukenMode),
  };
}
function settingsIsUsingMyCharacter(slot, mainId, partnerId, count) {
  const shownId = slot === "deer" && count === "2" && partnerId ? partnerId : mainId;
  return Boolean(myCharacterById(shownId));
}
function updateMascotMyHint(form) {
  const hint = form?.querySelector("[data-mascot-my-hint]");
  if (!hint) return;
  const slot = form.dataset.roomSlot === "deer" ? "deer" : "koron";
  const count = form.elements["character-count"]?.value === "2" || form.querySelector('[name="character-count"]:checked')?.value === "2" ? "2" : "1";
  const mainId = form.elements.character?.value || "";
  const partnerId = form.elements.partner?.value || "";
  hint.hidden = !settingsIsUsingMyCharacter(slot, mainId, partnerId, count);
}
function characterFields(draft = null) {
  const partner = draft ? (draft.characterCount === "2" ? draft.partner : "") : partnerCharacter();
  const main = draft ? draft.character : (activeRoomSlot() === "deer" ? state.settings.mainCharacter : baseCharacter());
  const available = availableCharacters();
  const chosenMain = available.includes(main) ? main : available[0] || "mikke";
  const chosenPartner = available.includes(partner) ? partner : (available.find(id => id !== chosenMain) || chosenMain);
  const options = chosen => available.map(id =>
    `<option value="${id}" ${chosen === id ? "selected" : ""}>${escape(characterName(id))}${myCharacterById(id) ? "（マイキャラ）" : ""}</option>`).join("");
  const isPair = draft ? draft.characterCount === "2" : Boolean(partnerCharacter());
  const rows = myCharacters().map(item => {
    const src = myCharacter.thumbUrl(item);
    return `<div class="my-row">
      <div class="my-thumb">${src ? `<img src="${escape(src)}" alt="">` : "<span>―</span>"}</div>
      <div class="my-row-meta">
        <strong>${escape(item.name)}</strong>
        <span class="my-badge${item.mode === "pack" ? " pack" : ""}">${escape(myCharacter.badge(item))}</span>
      </div>
      ${watchCapable() ? button("my-character-watch", "時計へ", "secondary sm", "", `data-id="${item.id}"${(draft ? draft.watchLink : watchLinked()) ? "" : " hidden"}`) : ""}
      ${button("my-character-edit", "なおす", "secondary sm", "", `data-id="${item.id}"`)}
    </div>`;
  }).join("");
  return `<fieldset><legend>キャラクター</legend>
    <div class="my-seg" role="group" aria-label="人数">
      <label class="my-seg-item"><input type="radio" name="character-count" value="1" ${isPair ? "" : "checked"}><span>ひとり</span></label>
      <label class="my-seg-item"><input type="radio" name="character-count" value="2" ${isPair ? "checked" : ""}><span>ふたり（2部屋）</span></label>
    </div>
    <label>ひとり目<select name="character">${options(chosenMain)}</select></label>
    <label data-partner-field ${isPair ? "" : "hidden"}>ふたり目<select name="partner">${options(chosenPartner)}</select></label>
    <div class="my-character-list">${rows}
    ${myCharacters().length < myCharacter.limit ? button("my-character-add", "＋ マイキャラを追加", "primary") : ""}</div></fieldset>`;
}

let myDraft;
function revokeMyDraftUrls() {
  if (!myDraft?.urls) return;
  for (const u of myDraft.urls.values()) {
    if (typeof u === "string" && u.startsWith("blob:")) {
      try { URL.revokeObjectURL(u); } catch {}
    }
  }
  myDraft.urls.clear();
  myCharacter.clearDraftUrls();
}
function clearMyDraft() {
  revokeMyDraftUrls();
  myDraft = undefined;
}
function rebuildDraftUrls() {
  if (!myDraft) return;
  for (const u of myDraft.urls.values()) {
    if (typeof u === "string" && u.startsWith("blob:")) {
      try { URL.revokeObjectURL(u); } catch {}
    }
  }
  const map = new Map();
  const a = myDraft.assets;
  for (const slot of myCharacter.staticSlots) {
    if (a[slot] instanceof Blob) map.set(slot, URL.createObjectURL(a[slot]));
  }
  for (const slot of myCharacter.animSlots) {
    const val = a[slot];
    if (!val) continue;
    if (val.kind === "animated" && val.blob instanceof Blob) {
      map.set(`${slot}/anim`, URL.createObjectURL(val.blob));
    } else if (val.kind === "frames" && Array.isArray(val.blobs)) {
      val.blobs.forEach((b, idx) => {
        if (b instanceof Blob) map.set(`${slot}/${idx}`, URL.createObjectURL(b));
      });
    }
  }
  myDraft.urls = map;
  myCharacter.setDraftUrls(map);
}
function draftMetaSlots(draft) {
  const s = { still: Boolean(draft.assets.still), happy: Boolean(draft.assets.happy), blink: Boolean(draft.assets.blink), sleep: Boolean(draft.assets.sleep), idle: null, dance: null, wave: null };
  for (const slot of myCharacter.animSlots) {
    const val = draft.assets[slot];
    if (!val) continue;
    if (val.kind === "animated" && val.blob) s[slot] = { kind: "animated" };
    else if (val.kind === "frames" && val.blobs?.length) s[slot] = { kind: "frames", count: val.blobs.length, ...(val.fps ? { fps: val.fps } : {}) };
  }
  return s;
}
function draftSpriteItem(draft) {
  return {
    id: draft.item.id || "",
    name: draft.item.name,
    call: draft.item.call,
    mode: draft.tab,
    move: draft.item.move,
    scale: draft.item.scale,
    fps: draft.item.fps,
    ratio: draft.item.ratio,
    frame: draft.item.frame,
    thumb: draft.item.thumb,
    slots: draftMetaSlots(draft),
  };
}
function draftSlotStatus(draft, slot) {
  if (myCharacter.staticSlots.includes(slot)) {
    if (!draft.assets[slot]) return "";
    if (draft.gridLabels?.[slot]) return draft.gridLabels[slot];
    return "1枚";
  }
  const val = draft.assets[slot];
  if (!val) return "";
  if (val.kind === "animated") return "アニメ";
  if (val.kind === "frames") {
    if (draft.gridLabels?.[slot]) return draft.gridLabels[slot];
    return val.blobs.length === 1 ? "1枚" : `${val.blobs.length}コマ`;
  }
  return "";
}
function hasMultipleDraftSlots(draft) {
  const s = draftMetaSlots(draft);
  let n = 0;
  for (const k of [...myCharacter.staticSlots, ...myCharacter.animSlots]) if (s[k]) n++;
  return n >= 2;
}
function applyGridExtra(draft, mode) {
  if (!draft.gridExtraBlob) return;
  draft.gridExtraMode = mode;
  draft.gridLabels = { still: "左上", happy: "右上", blink: "左下" };
  if (draft.assets.sleep === draft.gridExtraBlob) draft.assets.sleep = null;
  if (draft.assets.dance?.fromGrid) draft.assets.dance = null;
  if (mode === "sleep") {
    draft.assets.sleep = draft.gridExtraBlob;
    draft.gridLabels.sleep = "右下";
  } else if (mode === "dance") {
    draft.assets.dance = { kind: "frames", blobs: [draft.gridExtraBlob], fromGrid: true };
    draft.gridLabels.dance = "右下";
  }
  rebuildDraftUrls();
}
async function myCharacterEditor(id = "") {
  const token = Symbol("my-editor");
  clearMyDraft();
  const saved = myCharacterById(id);
  const draft = {
    token,
    tab: saved ? (saved.mode === "pack" ? "pack" : "simple") : "simple",
    item: saved
      ? { id: saved.id, name: saved.name, call: saved.call || "", move: saved.move || "puni", scale: myCharacter.clampScale(saved.scale), fps: myCharacter.clampFps(saved.fps), ratio: saved.ratio || 1, frame: saved.frame || null, thumb: saved.thumb || "" }
      : { id: "", name: "", call: "", move: "puni", scale: 1, fps: 6, ratio: 1, frame: null, thumb: "" },
    assets: { still: null, happy: null, blink: null, sleep: null, idle: null, dance: null, wave: null },
    simpleFiles: {},
    baseInfo: null,
    gridExtraBlob: null,
    gridExtraMode: "sleep",
    gridLabels: null,
    activeSource: "",
    previewAct: "still",
    promptOpen: false,
    clearBg: true,
    urls: new Map(),
    busy: Boolean(saved),
    saved: Boolean(saved),
  };
  myDraft = draft;
  if (saved) {
    renderMyEditorShell();
    const loaded = await myCharacter.loadAssetBlobs(saved);
    if (myDraft !== draft) return;
    draft.assets = loaded;
    draft.baseInfo = loaded.still ? { blob: loaded.still, frame: saved.frame || null } : null;
    draft.busy = false;
    rebuildDraftUrls();
    refreshMyEditor();
    if (!loaded.still) myNote("もとの絵が読めなくなっているよ。同じ絵をもう一度えらんで、保存してね。");
    return;
  }
  renderMyEditorShell();
}
function renderMyEditorShell() {
  const draft = myDraft, editor = byId("editor");
  if (!draft) return;
  const { item, saved } = draft;
  editor.innerHTML = `<h2 id="editor-title">${saved ? "マイキャラをなおす" : "マイキャラを追加"}</h2>
    <form data-form="my-character">
      <div class="my-seg" role="tablist" aria-label="作り方">
        <button type="button" role="tab" data-action="my-tab" data-id="simple" aria-selected="${draft.tab === "simple"}" aria-pressed="${draft.tab === "simple"}">かんたん（1〜3枚）</button>
        <button type="button" role="tab" data-action="my-tab" data-id="pack" aria-selected="${draft.tab === "pack"}" aria-pressed="${draft.tab === "pack"}">こだわりパック</button>
      </div>

      <div class="my-preview-box">
        <div class="my-preview" data-my-preview></div>
        <div class="my-preview-pills" data-my-test-pills hidden></div>
        <p class="hint" data-my-preview-hint>つつくとにっこり跳ねるよ</p>
      </div>

      <div class="my-tab-panel" data-my-tab-panel="simple" ${draft.tab === "simple" ? "" : "hidden"}>
        <fieldset><legend>絵（1枚だけでも動くよ）</legend>
          <div data-my-simple-poses></div>
          <label class="inline-check"><input type="checkbox" data-my-clear ${draft.clearBg ? "checked" : ""}>まわりの背景を消す（白目は残る）</label>
          <p class="hint">絵はこの端末の中だけに保存されます。</p>
        </fieldset>
      </div>

      <div class="my-tab-panel" data-my-tab-panel="pack" ${draft.tab === "pack" ? "" : "hidden"}>
        <div class="my-ai-card">
          <div class="my-ai-card-title">
            <span>① AIでこだわりセットを作る</span>
            <button type="button" class="plain sm" data-action="my-toggle-prompt">${draft.promptOpen ? "閉じる" : "中身を見る"}</button>
          </div>
          <p class="hint">Geminiやチャッピーに貼ると、目の形や色など質問しながらセット画像を作ってくれます。</p>
          <button type="button" class="primary sm" data-action="my-copy-prompt">📋 Gemini / チャッピー用プロンプトをコピー</button>
          <pre class="my-prompt-preview" data-my-prompt-box ${draft.promptOpen ? "" : "hidden"}>${escape(myCharacter.prompt)}</pre>
        </div>

        <fieldset><legend>② 作った絵を取り込む</legend>
          <div class="my-import-grid">
            <label class="my-import-btn main span2${draft.activeSource === "zip" ? " active-src" : ""}">📦 ZIPパックを選ぶ<input type="file" data-my-import="zip" accept=".zip,application/zip,application/x-zip-compressed" aria-label="ZIPパックを選ぶ"></label>
            <label class="my-import-btn${draft.activeSource === "multi" ? " active-src" : ""}">🖼️ 複数画像をまとめて<input type="file" data-my-import="multi" accept="image/*" multiple aria-label="複数画像をまとめて選ぶ"></label>
            <label class="my-import-btn${draft.activeSource === "grid" ? " active-src" : ""}">⊞ 4マス画像（2×2）<input type="file" data-my-import="grid" accept="image/*" aria-label="4マス画像を選ぶ"></label>
          </div>
          <div class="my-grid-extra" data-my-grid-extra ${draft.gridExtraBlob ? "" : "hidden"}>
            <small class="hint">右下のマスを使う枠：</small>
            <div class="my-seg-3" role="group" aria-label="右下マスの割り当て">
              ${[["sleep", "おやすみ"], ["dance", "ダンス"], ["none", "使わない"]].map(([m, label]) =>
                `<button type="button" data-action="my-grid-extra" data-id="${m}" aria-pressed="${draft.gridExtraMode === m}">${label}</button>`).join("")}
            </div>
          </div>
          <div class="my-slot-grid" data-my-slot-grid></div>
          <label class="inline-check"><input type="checkbox" data-my-clear-pack ${draft.clearBg ? "checked" : ""}>まわりの背景を消す（アニメGIF/WebPはそのまま）</label>
        </fieldset>
      </div>

      <div class="my-field-row">
        <label>名前<input name="my-name" maxlength="14" required value="${escape(item.name)}"></label>
        <label>呼びかけることば<input name="my-call" maxlength="14" value="${escape(item.call)}" placeholder="空なら名前で反応"></label>
      </div>
      <div class="my-move-field">
        <span>動きかた</span>
        <input type="hidden" name="my-move" value="${escape(item.move)}">
        <div class="my-move-chips" role="group" aria-label="動きかた">
          ${Object.entries(myCharacter.moves).map(([move, label]) =>
            `<button type="button" class="my-move-chip" data-action="my-move-pick" data-id="${move}" aria-pressed="${item.move === move}">${label === "ぴょんぴょん" ? "ぴょん" : label}</button>`).join("")}
        </div>
      </div>
      <label class="my-scale-label"><span>大きさ <strong data-my-scale-val>${Math.round(item.scale * 100)}%</strong></span><input type="range" name="my-scale" min="0.7" max="1.4" step="0.05" value="${item.scale}"></label>
      <p data-my-note class="hint" role="status" hidden></p>
      <div class="actions">${button("open-settings", "戻る")}<button type="submit" class="primary">保存</button></div>
      ${saved ? `${button("my-character-ask-delete", "このキャラを消す", "plain")}
      <div class="actions" data-my-delete hidden>${button("my-character-keep", "やめる")}${button("my-character-delete", "本当に消す", "danger", "", `data-id="${item.id}"`)}</div>` : ""}</form>`;
  refreshMyEditor();
  if (!editor.open) editor.showModal();
}
function refreshMyEditor() {
  const draft = myDraft;
  const form = byId("editor").querySelector('[data-form="my-character"]');
  if (!draft || !form) return;

  // タブ表示
  for (const btn of form.querySelectorAll('[data-action="my-tab"]')) {
    const active = btn.dataset.id === draft.tab;
    btn.setAttribute("aria-selected", String(active));
    btn.setAttribute("aria-pressed", String(active));
  }
  for (const panel of form.querySelectorAll("[data-my-tab-panel]")) {
    panel.hidden = panel.dataset.myTabPanel !== draft.tab;
  }

  // チェックボックス同期
  for (const cb of form.querySelectorAll("[data-my-clear], [data-my-clear-pack]")) cb.checked = draft.clearBg;

  // プレビュー
  const spriteItem = draftSpriteItem(draft);
  const s = spriteItem.slots;
  const act = draft.previewAct;
  const validAct = act === "still" || Boolean(s[act]);
  if (!validAct) draft.previewAct = "still";
  const previewEl = form.querySelector("[data-my-preview]");
  if (draft.assets.still) {
    const opts = { draft: true };
    if (draft.previewAct === "dance" || draft.previewAct === "wave") opts.motion = draft.previewAct;
    else if (draft.previewAct === "blink" || draft.previewAct === "sleep" || draft.previewAct === "happy") opts.previewPose = draft.previewAct;
    previewEl.innerHTML = button("poke-mikke", myCharacter.sprite(spriteItem, "", opts), "mikke-button", "", `data-mood="ready" aria-label="つついて動きを見る"`);
  } else {
    previewEl.innerHTML = `<p class="hint">${draft.busy ? "読み込み中…" : "ふつうの絵を選んでね。"}</p>`;
  }

  // 動作テストピル
  const pillsEl = form.querySelector("[data-my-test-pills]");
  const showPills = draft.tab === "pack" || hasMultipleDraftSlots(draft);
  pillsEl.hidden = !showPills;
  if (showPills) {
    const acts = ["still", "happy", "blink", "sleep", "dance", "wave"];
    pillsEl.innerHTML = acts.map(k => {
      const has = k === "still" ? Boolean(s.still) : Boolean(s[k]);
      return `<button type="button" class="my-preview-pill" data-action="my-preview-act" data-id="${k}" aria-pressed="${draft.previewAct === k}" ${has ? "" : "disabled"}>${myCharacter.slotLabels[k]}</button>`;
    }).join("");
  }

  // かんたんパネルの3行
  const simpleEl = form.querySelector("[data-my-simple-poses]");
  if (simpleEl) {
    simpleEl.innerHTML = Object.entries(myCharacter.poses).map(([pose, label]) => {
      const u = draft.urls.get(pose) || "";
      const has = Boolean(draft.assets[pose]);
      const disabled = draft.busy || (pose !== "still" && !draft.assets.still);
      return `<div class="my-pose-row">
        <div class="my-pose-mini${has ? " filled" : ""}">${u ? `<img src="${escape(u)}" alt="">` : "―"}</div>
        <div class="my-pose-name">${label}<small class="hint">${pose === "still" ? "必須" : "なくてもOK"}</small></div>
        <label class="mikke-avatar-pick sm">選ぶ<input type="file" data-my-pose="${pose}" accept="image/*" aria-label="${label}を選ぶ" ${disabled ? "disabled" : ""}></label>
        ${pose !== "still" && has ? button("my-pose-remove", "外す", "plain sm", "", `data-id="${pose}"`) : ""}
      </div>`;
    }).join("");
  }

  // 取り込み元アクティブ強調 & 4マス右下切替
  for (const el of form.querySelectorAll("[data-my-import]")) {
    el.closest(".my-import-btn")?.classList.toggle("active-src", el.dataset.myImport === draft.activeSource);
    el.disabled = draft.busy;
  }
  const extraEl = form.querySelector("[data-my-grid-extra]");
  if (extraEl) {
    extraEl.hidden = !draft.gridExtraBlob;
    for (const b of extraEl.querySelectorAll('[data-action="my-grid-extra"]')) {
      b.setAttribute("aria-pressed", String(b.dataset.id === draft.gridExtraMode));
    }
  }

  // パックスロット一覧
  const gridEl = form.querySelector("[data-my-slot-grid]");
  if (gridEl) {
    const slotOrder = ["still", "happy", "blink", "sleep", "dance", "wave"];
    if (draft.assets.idle) slotOrder.push("idle");
    gridEl.innerHTML = slotOrder.map(slot => {
      const statusText = draftSlotStatus(draft, slot);
      const ok = Boolean(statusText);
      const isAnim = myCharacter.animSlots.includes(slot);
      return `<div class="my-slot-chip${ok ? " ok" : ""}">
        <span class="my-slot-dot">${ok ? "✓" : "−"}</span>
        <span class="my-slot-text"><strong>${myCharacter.slotLabels[slot]}</strong><small>${statusText || "未設定"}</small></span>
        <span class="my-slot-btns">
          <label class="my-chip-pick" title="${myCharacter.slotLabels[slot]}を差し替える">${ok ? "差替" : "選ぶ"}<input type="file" data-my-slot-pick="${slot}" accept="image/*" ${isAnim ? "multiple" : ""} aria-label="${myCharacter.slotLabels[slot]}を選ぶ" ${draft.busy || (slot !== "still" && !draft.assets.still) ? "disabled" : ""}></label>
          ${slot !== "still" && ok ? `<button type="button" class="my-chip-del" data-action="my-pose-remove" data-id="${slot}" aria-label="${myCharacter.slotLabels[slot]}を外す">×</button>` : ""}
        </span>
      </div>`;
    }).join("");
  }

  // 動きかた・大きさ・保存ボタン
  form.elements["my-move"].value = draft.item.move;
  for (const ch of form.querySelectorAll('[data-action="my-move-pick"]')) {
    ch.setAttribute("aria-pressed", String(ch.dataset.id === draft.item.move));
  }
  const scaleLabel = form.querySelector("[data-my-scale-val]");
  if (scaleLabel) scaleLabel.textContent = `${Math.round(draft.item.scale * 100)}%`;
  form.querySelector('[type="submit"]').disabled = draft.busy || !draft.assets.still;
  myCharacter.syncAnimations();
}
function myNote(message = "") {
  const note = byId("editor").querySelector("[data-my-note]");
  if (!note) return;
  note.textContent = message;
  note.hidden = !message;
}
function syncDraftNamesToForm(form, meta) {
  if (!meta || !form) return;
  if (meta.name) {
    myDraft.item.name = meta.name;
    form.elements["my-name"].value = meta.name;
  }
  if (typeof meta.call === "string") {
    myDraft.item.call = meta.call;
    form.elements["my-call"].value = meta.call;
  }
  if (meta.move) myDraft.item.move = meta.move;
  if (meta.scale) {
    myDraft.item.scale = meta.scale;
    form.elements["my-scale"].value = String(meta.scale);
  }
  if (meta.fps) myDraft.item.fps = meta.fps;
}
async function readMyPoses(changed) {
  const draft = myDraft, form = byId("editor").querySelector('[data-form="my-character"]');
  if (!draft || !form) return;
  const clear = draft.clearBg;
  const files = { ...draft.simpleFiles, ...changed };
  draft.busy = true;
  myNote();
  refreshMyEditor();
  try {
    let nextBase = draft.baseInfo;
    if (files.still) {
      const processed = await myCharacter.still(files.still, clear);
      if (draft !== myDraft || !form.isConnected) return;
      nextBase = processed;
      draft.assets.still = processed.blob;
      draft.item.ratio = processed.ratio;
      draft.item.frame = processed.frame;
      draft.item.thumb = processed.thumb;
      if (changed.still) {
        draft.gridExtraBlob = null;
        draft.gridLabels = null;
        for (const p of ["happy", "blink"]) if (!files[p]) draft.assets[p] = null;
      }
    }
    for (const pose of ["happy", "blink"]) {
      if (files[pose] && nextBase) {
        const blob = await myCharacter.pose(files[pose], clear, nextBase);
        if (draft !== myDraft || !form.isConnected) return;
        draft.assets[pose] = blob;
        if (draft.gridLabels) delete draft.gridLabels[pose];
      }
    }
    draft.baseInfo = nextBase;
    draft.simpleFiles = files;
    rebuildDraftUrls();
  } catch (error) {
    if (draft !== myDraft || !form.isConnected) return;
    myNote(/[ぁ-ん]/.test(error.message) ? error.message : "画像を開けなかったよ。別の写真やイラストを選んでね。");
  } finally {
    draft.busy = false;
    if (draft === myDraft && form.isConnected) refreshMyEditor();
  }
}
async function readMySlotPick(slot, fileList) {
  const draft = myDraft, form = byId("editor").querySelector('[data-form="my-character"]');
  if (!draft || !form || !fileList?.length) return;
  const files = [...fileList];
  draft.busy = true;
  myNote();
  refreshMyEditor();
  try {
    if (slot === "still") {
      const processed = await myCharacter.still(files[0], draft.clearBg);
      if (draft !== myDraft || !form.isConnected) return;
      draft.baseInfo = processed;
      draft.assets.still = processed.blob;
      draft.item.ratio = processed.ratio;
      draft.item.frame = processed.frame;
      draft.item.thumb = processed.thumb;
      draft.simpleFiles.still = files[0];
      if (draft.gridLabels) delete draft.gridLabels.still;
    } else if (myCharacter.staticSlots.includes(slot)) {
      if (!draft.baseInfo) throw new Error("先にふつうの絵を選んでね。");
      const blob = await myCharacter.pose(files[0], draft.clearBg, draft.baseInfo);
      if (draft !== myDraft || !form.isConnected) return;
      draft.assets[slot] = blob;
      if (draft.gridLabels) delete draft.gridLabels[slot];
      if (slot === "sleep" && draft.gridExtraBlob) draft.gridExtraMode = "none";
    } else if (myCharacter.animSlots.includes(slot)) {
      if (!draft.baseInfo) throw new Error("先にふつうの絵を選んでね。");
      if (files.length === 1) {
        const res = await myCharacter.animFile(files[0], draft.clearBg, draft.baseInfo);
        if (draft !== myDraft || !form.isConnected) return;
        draft.assets[slot] = res;
      } else {
        const blobs = [];
        const ordered = files.sort((a, b) => a.name.localeCompare(b.name, "ja", { numeric: true })).slice(0, myCharacter.maxFrames);
        for (const f of ordered) blobs.push(await myCharacter.pose(f, draft.clearBg, draft.baseInfo));
        if (draft !== myDraft || !form.isConnected) return;
        draft.assets[slot] = { kind: "frames", blobs };
      }
      if (draft.gridLabels) delete draft.gridLabels[slot];
    }
    rebuildDraftUrls();
  } catch (error) {
    if (draft !== myDraft || !form.isConnected) return;
    myNote(/[ぁ-ん]/.test(error.message) ? error.message : "画像を開けなかったよ。別の画像を選んでね。");
  } finally {
    draft.busy = false;
    if (draft === myDraft && form.isConnected) refreshMyEditor();
  }
}
async function readMyImport(kind, fileList) {
  const draft = myDraft, form = byId("editor").querySelector('[data-form="my-character"]');
  if (!draft || !form || !fileList?.length) return;
  draft.busy = true;
  myNote("取り込み中…");
  refreshMyEditor();
  try {
    if (kind === "zip") {
      const res = await myCharacter.readZip(fileList[0], draft.clearBg);
      if (draft !== myDraft || !form.isConnected) return;
      draft.tab = "pack";
      draft.activeSource = "zip";
      draft.gridExtraBlob = null;
      draft.gridLabels = null;
      draft.simpleFiles = {};
      draft.assets = { still: null, happy: null, blink: null, sleep: null, idle: null, dance: null, wave: null, ...res.assets };
      if (res.base) {
        draft.baseInfo = res.base;
        draft.item.ratio = res.base.ratio;
        draft.item.frame = res.base.frame;
        draft.item.thumb = res.base.thumb;
      }
      syncDraftNamesToForm(form, res.meta);
      draft.previewAct = "still";
      rebuildDraftUrls();
      myNote(res.note || "ZIPパックを取り込んだよ！");
    } else if (kind === "multi") {
      const res = await myCharacter.readMultiple(fileList, draft.clearBg, draft.baseInfo);
      if (draft !== myDraft || !form.isConnected) return;
      draft.tab = "pack";
      draft.activeSource = "multi";
      draft.gridExtraBlob = null;
      draft.gridLabels = null;
      draft.simpleFiles = {};
      if (res.base) {
        draft.assets = { still: null, happy: null, blink: null, sleep: null, idle: null, dance: null, wave: null, ...res.assets };
        draft.baseInfo = res.base;
        draft.item.ratio = res.base.ratio;
        draft.item.frame = res.base.frame;
        draft.item.thumb = res.base.thumb;
      } else {
        Object.assign(draft.assets, res.assets);
      }
      syncDraftNamesToForm(form, res.meta);
      draft.previewAct = "still";
      rebuildDraftUrls();
      myNote(res.note || "画像を取り込んだよ！");
    } else if (kind === "grid") {
      const res = await myCharacter.readGrid2x2(fileList[0], draft.clearBg);
      if (draft !== myDraft || !form.isConnected) return;
      draft.tab = "pack";
      draft.activeSource = "grid";
      draft.simpleFiles = {};
      draft.baseInfo = { width: res.width, height: res.height, frame: null };
      draft.item.ratio = res.ratio;
      draft.item.frame = null;
      draft.item.thumb = res.thumb;
      draft.assets = {
        still: res.still,
        happy: res.happy,
        blink: res.blink,
        sleep: null,
        idle: null,
        dance: null,
        wave: null,
      };
      draft.gridExtraBlob = res.extra;
      draft.gridExtraMode = res.extra ? "sleep" : "none";
      if (res.extra) applyGridExtra(draft, "sleep");
      else {
        draft.gridLabels = { still: "左上", happy: "右上", blink: "左下" };
        rebuildDraftUrls();
      }
      draft.previewAct = "still";
      myNote("4マス画像を切り分けたよ！プレビューで確かめてね。");
    }
  } catch (error) {
    if (draft !== myDraft || !form.isConnected) return;
    myNote(/[ぁ-ん]/.test(error.message) ? error.message : "うまく読み込めなかったよ。別のファイルで試してね。");
  } finally {
    draft.busy = false;
    if (draft === myDraft && form.isConnected) refreshMyEditor();
  }
}
async function copyMyPrompt(btn) {
  const text = myCharacter.prompt;
  let copied = false;
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      copied = true;
    } catch {}
  }
  if (!copied) {
    // showModal() 中は document.body が inert のため dialog 内に一時 textarea を配置する
    const host = byId("editor");
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    ta.style.left = "-9999px";
    host.append(ta);
    ta.select();
    try {
      copied = document.execCommand("copy");
    } catch {}
    ta.remove();
  }
  if (copied) {
    const orig = "📋 Gemini / チャッピー用プロンプトをコピー";
    btn.textContent = "コピーしたよ！Geminiやチャッピーに貼ってね";
    setTimeout(() => { if (btn.isConnected) btn.textContent = orig; }, 2600);
    myNote("コピーしたよ！Geminiやチャッピーに貼ってね");
  } else {
    myNote("コピーできなかったよ。「中身を見る」から選んでコピーしてね。");
  }
}
document.addEventListener("input", event => {
  const field = event.target;
  if (field.name === "flat-size" || field.name === "hako-size") {
    field.closest("label").querySelector("output").textContent = field.value + "%";
    return;
  }
  if (field.name === "my-scale" && myDraft) {
    myDraft.item.scale = myCharacter.clampScale(field.value);
    const label = field.form?.querySelector("[data-my-scale-val]");
    if (label) label.textContent = `${Math.round(myDraft.item.scale * 100)}%`;
    const spriteEl = field.form?.querySelector("[data-my-preview] .my-sprite");
    if (spriteEl) {
      spriteEl.style.width = `${Math.min(125, Math.round(118 * myDraft.item.ratio * myDraft.item.scale))}%`;
      spriteEl.style.setProperty("--my-scale", String(myDraft.item.scale));
    }
  }
});
document.addEventListener("change", event => {
  const field = event.target;
  if (field.name === "character-count") {
    field.form.querySelector("[data-partner-field]").hidden = field.value !== "2";
    field.form.elements.partner.setCustomValidity("");
    updateMascotMyHint(field.form);
  } else if (field.name === "character" || field.name === "partner") {
    field.form.elements.partner.setCustomValidity("");
    updateMascotMyHint(field.form);
  } else if (field.matches("[data-my-pose]")) {
    const file = field.files[0];
    field.value = "";
    if (file && myDraft && !myDraft.busy) readMyPoses({ [field.dataset.myPose]: file });
  } else if (field.matches("[data-my-slot-pick]")) {
    const files = [...field.files];
    field.value = "";
    if (files.length && myDraft && !myDraft.busy) readMySlotPick(field.dataset.mySlotPick, files);
  } else if (field.matches("[data-my-import]")) {
    const files = [...field.files];
    field.value = "";
    if (files.length && myDraft && !myDraft.busy) readMyImport(field.dataset.myImport, files);
  } else if (field.matches("[data-my-clear], [data-my-clear-pack]")) {
    if (!myDraft || myDraft.busy) return;
    myDraft.clearBg = field.checked;
    for (const cb of field.form.querySelectorAll("[data-my-clear], [data-my-clear-pack]")) cb.checked = myDraft.clearBg;
    if (Object.keys(myDraft.simpleFiles).length && myDraft.tab === "simple") readMyPoses({});
  }
});
async function saveMyCharacter(data) {
  if (!myDraft?.assets.still || myDraft.busy) return;
  const draft = myDraft;
  const before = structuredClone(state.settings);
  const adding = !draft.item.id;
  const id = draft.item.id || myCharacter.newId();
  draft.busy = true;
  refreshMyEditor();
  try {
    const writes = new Map();
    const keep = new Set();
    const slotsMeta = { still: true, happy: false, blink: false, sleep: false, idle: null, dance: null, wave: null };

    for (const slot of myCharacter.staticSlots) {
      if (draft.assets[slot] instanceof Blob) {
        const key = myCharacter.assetKey(id, slot);
        writes.set(key, draft.assets[slot]);
        keep.add(key);
        slotsMeta[slot] = true;
      }
    }
    for (const slot of myCharacter.animSlots) {
      const val = draft.assets[slot];
      if (!val) continue;
      if (val.kind === "animated" && val.blob instanceof Blob) {
        const key = myCharacter.assetKey(id, slot, "anim");
        writes.set(key, val.blob);
        keep.add(key);
        slotsMeta[slot] = { kind: "animated" };
      } else if (val.kind === "frames" && Array.isArray(val.blobs) && val.blobs.length > 0) {
        val.blobs.forEach((b, idx) => {
          const key = myCharacter.assetKey(id, slot, idx);
          writes.set(key, b);
          keep.add(key);
        });
        slotsMeta[slot] = { kind: "frames", count: val.blobs.length, ...(val.fps ? { fps: val.fps } : {}) };
      }
    }
    const thumb = draft.item.thumb && myCharacter.validThumb(draft.item.thumb)
      ? draft.item.thumb
      : await myCharacter.makeThumbFromBlob(draft.assets.still).catch(() => "");

    await myCharacter.saveAssets(id, writes, keep);

    const item = {
      id,
      name: String(data.get("my-name") || "").trim(),
      call: String(data.get("my-call") || "").trim(),
      mode: draft.tab === "pack" ? "pack" : "simple",
      move: String(data.get("my-move") || draft.item.move || "puni"),
      scale: myCharacter.clampScale(data.get("my-scale") ?? draft.item.scale),
      fps: myCharacter.clampFps(draft.item.fps),
      ratio: draft.item.ratio || 1,
      frame: draft.item.frame || null,
      thumb,
      slots: slotsMeta,
    };
    const list = adding ? [...myCharacters(), item] : myCharacters().map(old => old.id === id ? item : old);
    state.settings.myCharacters = myCharacter.normalize(list);
    // 追加した子は、いま開いているおへやにすぐ住まわせる
    if (adding) {
      if (activeRoomSlot() === "deer") {
        state.settings.partner = id;
        if (settingsDraft) {
          settingsDraft.characterCount = "2";
          settingsDraft.partner = id;
        }
      } else {
        state.settings.mainCharacter = id;
        if (settingsDraft) settingsDraft.character = id;
      }
      state.settings.character = id;
      earActor = null;
      clearMyMotion(false);
    }
    if (!save()) {
      state.settings = before;
      if (adding) await myCharacter.deleteAssets(id);
      draft.busy = false;
      myNote("端末に保存できなかったよ。空き容量を確認してもう一度試してね。");
      refreshMyEditor();
      return;
    }
    clearMyDraft();
    render();
    nameSettings();
  } catch {
    state.settings = before;
    draft.busy = false;
    myNote("端末に保存できなかったよ。空き容量を確認してもう一度試してね。");
    refreshMyEditor();
  }
}
async function deleteMyCharacter(id) {
  const slot = activeRoomSlot(), before = structuredClone(state.settings);
  if (state.settings.mainCharacter === id) state.settings.mainCharacter = partnerCharacter() === "mikke" ? "bunny" : "mikke";
  if (partnerCharacter() === id) state.settings.partner = "";
  if (state.settings.character === id || slot === "deer" && !partnerCharacter()) state.settings.character = state.settings.mainCharacter;
  state.settings.myCharacters = myCharacters().filter(item => item.id !== id);
  if (settingsDraft) {
    if (settingsDraft.character === id) settingsDraft.character = state.settings.mainCharacter;
    if (settingsDraft.partner === id) {
      settingsDraft.partner = "";
      settingsDraft.characterCount = "1";
    }
  }
  earActor = null;
  clearMyMotion(false);
  if (!save()) {
    state.settings = before;
    myNote("端末に保存できなかったよ。もう一度試してね。");
    return;
  }
  await myCharacter.deleteAssets(id);
  clearMyDraft();
  render();
  nameSettings();
}
function watchFields(draft) {
  if (!onWeb || usaponRoom.active()) return "";
  const on = draft ? draft.watchLink : watchLinked();
  return `<label class="switch-row"><span>M5スタックストップウォッチをつなぐ</span><input type="checkbox" role="switch" name="watch-link" ${on ? "checked" : ""}></label>
    <p class="hint" data-watch-hint ${on ? "" : "hidden"}>${watchCapable()
      ? "タイマーとルーティンのページに「時計に入れる」、マイキャラの横に「時計へ」が出ます。"
      : "時計とつなぐには、AndroidのChromeでこのページを開いてね。"}</p>`;
}
function decorSizeField(hako) {
  const room = activeRoom();
  const size = roomSize(hako ? room.hakoSize : room.flatSize ?? room.mascotPlace?.s, hako);
  const pct = Math.round(size * 100);
  return `<div class="decor-size"><label>大きさ <output>${pct}%</output>
    <input aria-label="キャラの大きさ" type="range" data-decor-size="${hako ? "hako" : "flat"}" min="${hako ? 60 : 40}" max="${hako ? 160 : 250}" value="${pct}"></label>
    <button type="button" data-size-reset>100%に戻す</button></div>`;
}
document.addEventListener("input", event => {
  const field = event.target;
  if (!field.matches("[data-decor-size]")) return;
  const hako = field.dataset.decorSize === "hako", room = activeRoom();
  const size = roomSize(Number(field.value) / 100, hako);
  field.closest("label").querySelector("output").textContent = field.value + "%";
  if (hako) {
    room.hakoSize = size;
    hakoniwaMode.resizeActor();
  } else {
    room.flatSize = size;
    if (room.mascotPlace) room.mascotPlace.s = size;
    applyRoomView();
    roomDepth();
    placeBubble();
  }
});
document.addEventListener("change", event => {
  if (event.target.matches("[data-decor-size]")) save();
});
document.addEventListener("click", event => {
  const reset = event.target.closest("[data-size-reset]");
  if (!reset) return;
  const field = reset.parentElement.querySelector("input");
  field.value = "100";
  field.dispatchEvent(new Event("input", { bubbles: true }));
  save();
}, true);
function roomSizeField(name, title, size, min, max) {
  const percent = Math.round(size * 100);
  return `<label class="my-scale-label"><span>${title}<output>${percent}%</output></span>
    <input type="range" name="${name}" min="${min}" max="${max}" step="1" value="${percent}" aria-label="${title}のキャラの大きさ"></label>`;
}
function nameSettings(step = "settings") {
  const editor = byId("editor");
  editor.classList.remove("walkthrough");
  editor.dataset.intro = String(step !== "settings");
  const draft = step === "settings" ? settingsDraft : null;
  const mascotVal = draft ? draft.mascotName : state.settings.mascot;
  const ownerVal = draft ? draft.profileName : state.settings.name;
  const editSlot = draft ? draft.slot : activeRoomSlot();
  const editRoom = activeRoom(editSlot);
  const usingMy = step === "settings" && settingsIsUsingMyCharacter(
    editSlot,
    draft ? draft.character : (editSlot === "deer" ? state.settings.mainCharacter : baseCharacter()),
    draft ? draft.partner : partnerCharacter(),
    draft ? draft.characterCount : (partnerCharacter() ? "2" : "1")
  );
  const mascotInput = `<label>わたしの名前<input name="mascot-name" maxlength="14" value="${escape(mascotVal)}" placeholder="ミッケ">${step === "settings" ? `<small class="hint" data-mascot-my-hint ${usingMy ? "" : "hidden"}>※マイキャラ表示中はマイキャラの名前が使われます</small>` : ""}</label>`;
  const ownerInput = `<label>あなたのお名前<input name="profile-name" maxlength="14" autocomplete="nickname" value="${escape(ownerVal)}"></label>`;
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
    const roomVal = draft ? draft.roomName : editRoom.room;
    const themeVal = draft ? draft.roomTheme : roomTheme(editSlot);
    const accentVal = draft ? draft.roomAccent : roomAccentChoice(editSlot);
    const layerSet = new Set(draft ? draft.layers : editRoom.layers);
    const jukenVal = draft ? draft.jukenMode : Boolean(state.settings.jukenMode);
    editor.innerHTML = `${usaponRoom.active() ? `<header class="spread room-settings-head"><h2 id="editor-title">お名前とおへやの設定</h2>${button("close-editor", "×", "secondary room-settings-close", "", 'aria-label="おへやの設定を閉じる" title="閉じる"')}</header>` : '<h2 id="editor-title">お名前とおへやの設定</h2>'}
      <form data-form="names" data-step="settings" data-room-slot="${editSlot}">${mascotInput}${ownerInput}${avatarEditor()}
      <label>おへやの名前<input name="room-name" maxlength="24" value="${escape(roomVal)}" placeholder="${escape(defaultRoomNameFor(editSlot))}"></label>
      <label>おへやの色<select name="room-theme" ${draft?.roomThemeExplicit ? 'data-explicit="true"' : ""}>${Object.entries(roomThemes).map(([id, label]) =>
        `<option value="${id}" ${themeVal === id ? "selected" : ""}>${label}</option>`).join("")}</select></label>
      <label>小物の色<select name="room-accent">${Object.entries(roomAccentChoices).map(([id, label]) =>
        `<option value="${id}" ${accentVal === id ? "selected" : ""}>${label}</option>`).join("")}</select></label>
      <fieldset><legend>キャラの大きさ</legend>
        ${roomSizeField("flat-size", "いつものお部屋", roomSize(draft?.flatSize ?? editRoom.flatSize ?? editRoom.mascotPlace?.s), 40, 250)}
        ${roomSizeField("hako-size", "箱庭", roomSize(draft?.hakoSize ?? editRoom.hakoSize, true), 60, 160)}
        ${button("reset-room-size", "両方とも100%に戻す", "plain")}
      </fieldset>
      ${characterFields(draft)}
      ${state.settings.daikonUnlocked && state.settings.deerUnlocked && state.settings.mocchanUnlocked && state.settings.burgerUnlocked && jukenUnlocked() && state.settings.valentineUnlocked && state.settings.easterUnlocked && (!globalThis.usaponOwn || state.settings.ohagiPhone) ? "" : '<details class="routine-option"><summary>ひみつの合言葉</summary><label>合言葉<input name="character-code" maxlength="24" autocomplete="off" spellcheck="false"></label></details>'}
      ${jukenUnlocked() ? `<label class="inline-check"><input type="checkbox" name="juken-mode" ${jukenVal ? "checked" : ""}>受験生モード（朝の40分とワークの予定）</label>` : ""}
      ${watchFields(draft)}
      ${editRoom.mascotPlace ? button("reset-mascot-place", `${escape(mascotName())}の場所と大きさをもとに戻す`, "plain") : ""}
      <fieldset><legend>おへやに置くもの</legend>${roomLayers.map(layer =>
        `<label class="inline-check"><input type="checkbox" name="room-layer" value="${layer.id}" ${layerSet.has(layer.id) ? "checked" : ""}>${layer.title}</label>`).join("")}</fieldset>
      <div class="actions">${button("close-editor", "戻る")}<button type="submit" class="primary">保存</button></div>
      ${button("guide-step", "使い方を見直す", "plain", "", 'data-index="0"')}${usaponRoom.settingsMarkup()}</form>`;
    if (draft && avatarChoice) {
      avatarChoice.value = draft.avatar;
      setAvatarPreview(editor.querySelector('[data-form="names"]'), avatarChoice);
    }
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
    case "preset-sort": presetSorting = !presetSorting; render(); break;
    case "preset-star": toggleStar(id); break;
    case "preset-up": movePreset(id, -1); break;
    case "preset-down": movePreset(id, 1); break;
    case "edit-preset": { const preset=activePresets().find(item=>item.id===id); if (preset) presetEditor(preset); break; }
    case "add-routine": routineEditor({ id: uid(), name: "", time: "07:00", days: [], scheduled: false, steps: [] }); break;
    case "edit-routine": { const routine=selectedRoutine(id); if (routine) routineEditor(routine); break; }
    case "close-editor": byId("editor").close(); break;
    default: changeSteps(action, index);
  }
}
const editActions = new Set(["manual-record-open","manual-record-remove","open-settings", "guide-step", "finish-guide", "add-preset", "edit-preset", "preset-sort", "preset-star", "preset-up", "preset-down", "add-routine", "edit-routine", "close-editor", "add-step", "remove-step", "move-step-up", "move-step-down"]);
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
  if (action === "open-settings" && Date.now() < ignoreRibbonClickUntil) return;
  if (byId("editor").dataset.routineBusy) return;
  if (action.startsWith("catalog-")) { catalogAction(action, target); return; }
  if (action === "login-open") { loginBonusOffered = true; showLoginBonus(); return; }
  if (action === "notice-open") { showNoticeBox(); return; }
  if (action === "notice-close") { byId("notice-box")?.close(); return; }
  if (action === "notice-goto") {
    byId("notice-box")?.close();
    if (destination) { navigate(destination); render(); }
    return;
  }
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
  if (action === "time-day") {
    const [y, m, d] = (chartDay || dateKey(Date.now())).split("-").map(Number);
    const next = new Date(y, m - 1, d + Number(id), 12);
    chartDay = id === "0" || dateKey(next) === dateKey(Date.now()) ? null : dateKey(next);
    target.closest(".time-chart").outerHTML = timeChart();
    document.querySelector('.time-date button[data-id="' + (chartDay ? id : "-1") + '"]')?.focus({ preventScroll:true });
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
  if (action === "reset-room-size") {
    for (const field of target.closest("fieldset").querySelectorAll('input[type="range"]')) {
      field.value = "100";
      field.dispatchEvent(new Event("input", { bubbles: true }));
    }
    return;
  }
  if (action === "reset-mascot-place") {
    activeRoom().mascotPlace = null;
    activeRoom().flatSize = 1;
    byId("editor").close();
    commitAndRender();
    return;
  }
  if (action === "poke-mikke") {
    pokeMikke(target);
    return;
  }
  if (action === "my-character-watch") {
    const item = myCharacterById(id);
    if (!item) return;
    // 公開版だけ。作ったマイキャラを、つないだ時計へ直接送る
    import("./watch-friend.js").then(async watch => watch.openFriend({ name: item.name, blobs: await myCharacter.loadAssetBlobs(item) }))
      .catch(() => alert("時計の画面を開けませんでした。ページを再読み込みしてみてください。"));
    return;
  }
  if (action === "my-character-add" || action === "my-character-edit") {
    captureSettingsDraft();
    myCharacterEditor(id);
    return;
  }
  if (action === "my-tab") {
    if (!myDraft || myDraft.busy) return;
    myDraft.tab = id === "pack" ? "pack" : "simple";
    refreshMyEditor();
    return;
  }
  if (action === "my-preview-act") {
    if (!myDraft) return;
    myDraft.previewAct = id || "still";
    refreshMyEditor();
    return;
  }
  if (action === "my-move-pick") {
    if (!myDraft || !Object.hasOwn(myCharacter.moves, id)) return;
    myDraft.item.move = id;
    refreshMyEditor();
    return;
  }
  if (action === "my-toggle-prompt") {
    if (!myDraft) return;
    myDraft.promptOpen = !myDraft.promptOpen;
    const box = byId("editor").querySelector("[data-my-prompt-box]");
    if (box) box.hidden = !myDraft.promptOpen;
    target.textContent = myDraft.promptOpen ? "閉じる" : "中身を見る";
    return;
  }
  if (action === "my-copy-prompt") {
    copyMyPrompt(target);
    return;
  }
  if (action === "my-grid-extra") {
    if (!myDraft || !myDraft.gridExtraBlob || myDraft.busy) return;
    applyGridExtra(myDraft, id);
    refreshMyEditor();
    return;
  }
  if (action === "my-pose-remove") {
    if (!myDraft || myDraft.busy) return;
    myDraft.assets[id] = null;
    delete myDraft.simpleFiles[id];
    if (myDraft.gridLabels) delete myDraft.gridLabels[id];
    if (id === "sleep" && myDraft.gridExtraBlob && myDraft.gridExtraMode === "sleep") myDraft.gridExtraMode = "none";
    if (id === "dance" && myDraft.gridExtraBlob && myDraft.gridExtraMode === "dance") myDraft.gridExtraMode = "none";
    rebuildDraftUrls();
    refreshMyEditor();
    return;
  }
  if (action === "my-character-ask-delete" || action === "my-character-keep") {
    byId("editor").querySelector("[data-my-delete]").hidden = action === "my-character-keep";
    return;
  }
  if (action === "my-character-delete") {
    deleteMyCharacter(id);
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
    case "ohagi-phone": window.usaponRoom.send("openOhagiPhone").catch(() => { byId("announcer").textContent = "電話を開けませんでした"; }); break;
    case "ear-toggle":
      if(event.isTrusted&&page==="home"&&!decorating&&window.usaponRoom?.active())
        window.usaponRoom.send("earToggle").catch(()=>{});
      return;
    case "navigate": navigate(destination); break;
    case "redeem-good": changeGood(id, true); break;
    case "toggle-good": changeGood(id, false); break;
    case "start-decor":
      navigate("home");
      decorating = true;
      roomSendPrompt = null;
      selectedFurniture = undefined;
      roomIntroUntil = roomMessageUntil = 0;
      break;
    case "finish-decor":
      decorating = false;
      roomSendPrompt = window.usaponRoom?.active() ? activeRoomSlot() : null;
      break;
    case "dismiss-room-send":
      roomSendPrompt = null;
      break;
    case "send-room-watch":
      if (event.isTrusted && window.usaponRoom?.active()) sendRoomToWatch();
      return;
    case "decor-item":
      if (selectedFurniture === id) selectedFurniture = undefined;
      if (playMode.toggle(id)) break;
      if (roomLayers.some(layer => layer.id === id)) {
        const cur = activeRoom();
        if (cur.layers.includes(id)) cur.layers = cur.layers.filter(layer => layer !== id);
        else cur.layers.push(id);
      } else changeGood(id, false);
      break;
    case "flip-furniture":
      if (selectedFurniture) {
        const cur = activeRoom();
        cur.flipped[selectedFurniture] = !cur.flipped[selectedFurniture];
      }
      break;
    case "greet":
      if (decorating || now < ignoreGreetUntil) return;
      cheer();
      hakoniwaMode.poked();
      greeting = greeting === "きてくれて、うれしいな！" ? "きょうは、なにから始めよう？" : "きてくれて、うれしいな！";
      roomMessageUntil = now + roomTextDuration;
      break;
    case "time-kind":
      if (!state.stopwatch && !state.presetRun && timeKind(id) !== "unset") {
        state.settings[timerMode === "watch" ? "watchKind" : "focusKind"] = id;
      }
      break;
    case "pick-timer": if (id === "watch" || activePresets().some(p => p.id === id)) timerMode = id; break;
    case "start-timer":
      if (id === "watch" && !state.presetRun && !state.stopwatch) state.stopwatch = { id: uid(), timeKind: pickedKind(true), since: now, elapsed: 0 };
      else if (id !== "watch") startPreset(activePresets().find(preset => preset.id === id), now);
      syncSessionBgm({ retry: true });
      break;
    case "toggle-timer": toggleTimer(now); break;
    case "finish-focus": finishFocus(now); break;
    case "finish-early": finishEarly(now); break;
    case "cancel-timer":
      // Past zero the focus is recorded first; either way the loop ends here.
      finishFocus(now);
      state.presetRun = null;
      syncSessionBgm();
      break;
    case "finish-watch": {
      const watch = state.stopwatch;
      if (!watch) break;
      const duration = watchTime(watch, now);
      if (duration >= 1000) record({
        id: watch.id, type: "watch", timeKind: timeKind(watch.timeKind), name: "ストップウォッチ", at: now, duration,
        ...(duration >= watchRewardMinimum ? { points: watchPoints(watch.timeKind) } : {}),
      });
      state.stopwatch = null;
      syncSessionBgm();
      byId("announcer").textContent = duration >= watchRewardMinimum ? `計測を記録しました。＋${watchPoints(watch.timeKind)}ポイント！` : duration >= 1000 ? "計測を記録しました。" : "計測は1秒未満でした。";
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
  if (kind === "my-character") {
    saveMyCharacter(data);
    return;
  }
  if (kind === "names") {
    const step = form.dataset.step;
    const profileBefore = step === "settings" ? structuredClone(state.settings) : null;
    if (step === "settings" && avatarChoice?.busy) return;
    const code = data.get("character-code")?.normalize("NFKC").replace(/\s/g, "");
    const deerCode = code === "しかせんべい" || code === "シカセンベイ";
    const mocchanCode = code === "もっちゃん";
    const burgerCode = isBurgerCode(code);
    // 合言葉「じゅけん」は、受験生モードを選ぶチェックを出すだけ（オンにするかは本人が選ぶ）
    const jukenNew = step === "settings" && isJukenCode(code) && !jukenUnlocked();
    if (code && !deerCode && !mocchanCode && !burgerCode && !isJukenCode(code) && !isOwnCode(code) && !seasonOf(code) && code !== "ぽりぽり" && code !== "ポリポリ") {
      const field = form.elements["character-code"];
      field.setCustomValidity("合言葉がちがうみたい。");
      field.reportValidity();
      return;
    }
    const pair = data.get("character-count") === "2";
    if (step === "settings" && (!code || isJukenCode(code) || isOwnCode(code) || seasonOf(code)) && pair && data.get("character") === data.get("partner")) {
      form.elements.partner.setCustomValidity("ひとり目とちがう子を選んでね。");
      form.elements.partner.reportValidity();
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
      const editSlot = form.dataset.roomSlot === "deer" ? "deer" : "koron";
      const editRoom = activeRoom(editSlot);
      editRoom.flatSize = roomSize(Number(data.get("flat-size")) / 100);
      if (editRoom.mascotPlace) editRoom.mascotPlace.s = editRoom.flatSize;
      editRoom.hakoSize = roomSize(Number(data.get("hako-size")) / 100, true);
      editRoom.room = data.get("room-name").trim();
      editRoom.layers = data.getAll("room-layer");
      const theme = form.elements["room-theme"];
      if (theme.dataset.explicit && Object.hasOwn(roomThemes, theme.value)) editRoom.roomTheme = theme.value;
      const accent = data.get("room-accent");
      if (Object.hasOwn(roomAccentChoices, accent)) editRoom.roomAccent = accent;
      if (jukenUnlocked()) state.settings.jukenMode = data.has("juken-mode");
      if (form.elements["watch-link"]) state.settings.watchLink = data.has("watch-link");
      const prevBase = baseCharacter(), prevSlot = activeRoomSlot();
      // 合言葉で来た子は、しかはふたり目、ほかはひとり目になる
      const meetMain = id => {
        if (partnerCharacter() === id) state.settings.partner = "";
        state.settings.character = state.settings.mainCharacter = id;
      };
      if (deerCode) {
        if (prevSlot !== "deer") state.settings.mainCharacter = prevBase === "deer" ? "mikke" : prevBase;
        state.settings.deerUnlocked = true;
        state.settings.partner = "deer";
        state.settings.character = "deer";
      } else if (mocchanCode) {
        state.settings.mocchanUnlocked = true;
        meetMain("mocchan");
      } else if (burgerCode) {
        state.settings.burgerUnlocked = true;
        meetMain("burger");
      } else if (code && !isJukenCode(code) && !isOwnCode(code) && !seasonOf(code)) {
        state.settings.daikonUnlocked = true;
        meetMain("daikon");
      } else {
        const main = data.get("character"), partner = pair ? data.get("partner") : "";
        if (availableCharacters().includes(main)) state.settings.mainCharacter = main;
        state.settings.partner = availableCharacters().includes(partner) ? partner : "";
        state.settings.character = editSlot === "deer" && state.settings.partner ? state.settings.partner : state.settings.mainCharacter;
      }
      earActor = null;
      if (jukenNew) state.settings.jukenUnlocked = true;
      if (isOwnCode(code)) state.settings.ohagiPhone = true;
      if (seasonOf(code)) state.settings[seasonOf(code)] = true;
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
      settingsDraft = null;
      byId("editor").close();
      if (seasonOf(code)) navigate("play");
      render();
      showReward();
      if (deerCode) byId("announcer").textContent = "しかが遊びにきました。";
      if (mocchanCode) byId("announcer").textContent = "もっちゃんが遊びにきました。";
      if (burgerCode) byId("announcer").textContent = "ハンバーガーうさぎが遊びにきました。";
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
  settingsDraft = null;
  clearMyDraft();
  byId("editor").classList.remove("walkthrough");
  myCharacter.syncAnimations();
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
document.addEventListener("contextmenu", event=>{
  if(event.target.closest?.(".usapon-ear"))event.preventDefault();
});
document.addEventListener("load", event=>{
  const node=event.target;
  if((node?.classList?.contains("deer-motion-frame")||node?.classList?.contains("burger-motion")||node?.classList?.contains("deer3d-motion"))&&node.naturalWidth>0)node.dataset.ready="true";
},true);
document.addEventListener("visibilitychange",()=>{
  if(document.hidden&&deerMotion){clearTimeout(deerMotionTimer);deerMotion="";if(page==="home")render();}
  if(document.hidden){clearMyMotion(false);myCharacter.stopAnimations();}
  else myCharacter.syncAnimations();
});
document.addEventListener("visibilitychange", tick);
window.addEventListener("pageshow", tick);
window.addEventListener("resize", () => { positionGuide(); applyRoomView(); itemGrip.flat(); });

// 箱庭：今のお部屋で「持っていて、飾っている物」だけを、同じように箱庭へ出す
const hakoniwaGoods = { "bunny-lamp": "bunny", "dome-lamp": "dome", "rose-dresser": "dresser", "shelf-books": "shelf_books", "trailing-plant": "plant", "star-cushion": "star", "wall-prints": "prints", candle: "candle", diffuser: "diffuser", garland: "garland", "hanging-vine": "vine", "gingham-curtain": "curtain", "pillow-set": "pillows", "bow-pillow": "bow" };
hakoniwaMode.init({
  itemGrip,
  sizeField: () => decorSizeField(true),
  decor: () => playMode.decor(),
  bring: i => playMode.bring(i),
  shop: {
    price: part => goodById("hako-" + part)?.price ?? 0,
    owned: part => state.shop.owned.includes("hako-" + part),
    balance: () => pointBalance(),
    buy(part) { const id = "hako-" + part; changeGood(id, true); if (!save()) state.shop.owned = state.shop.owned.filter(x => x !== id); render(); return state.shop.owned.includes(id); },
    // 増やしたお部屋。交換の記録は shop.owned に1行ずつ（番号つき）。同じ番号なら、何度押しても1回
    rooms: () => hakoniwaRooms.owned(state.shop.owned),
    buyRoom(type, uid) {
      if (storageAvailable) { state = load(); syncRevision = state.watch?.stamp; }      // ほかの画面で使った分も数えなおす
      const price = hakoniwaRooms.TYPES[type]?.price, entry = hakoniwaRooms.line(type, price, uid); if (hakoniwaRooms.owned([entry]).length !== 1) return "save";
      if (state.shop.owned.includes(entry)) return "ok"; if (pointBalance() < price) return "short";
      state.shop.owned.push(entry); if (!save()) { state.shop.owned = state.shop.owned.filter(x => x !== entry); return "save"; }
      byId("announcer").textContent = `${hakoniwaRooms.TYPES[type].name}と交換しました。`; render(); return "ok";
    },
    show(key) { const id = Object.keys(hakoniwaGoods).find(id => hakoniwaGoods[id] === key); if (!id) return; changeGood(id, false); save(); render(); },
  },
  config() {
    const shown = displayedGoods("room").filter(item => state.shop.owned.includes(item.id));
    const items = [...activeRoom().layers, ...shown.map(item => hakoniwaGoods[item.id]).filter(Boolean)];
    const mochi = selectedCharacter() === "mikke", dressed = mochi && displayedGoods("outfit").length > 0;
    const stored = goods.filter(item => item.group === "room" && hakoniwaGoods[item.id] && state.shop.owned.includes(item.id) && !shown.includes(item));
    return {
      page, home: page === "home" && !decorating, slot: activeRoomSlot(), who: selectedCharacter(), koron: mochi && !dressed, dressed, color: "white",
      actorSize: roomSize(activeRoom().hakoSize, true),
      wall: roomTheme(), light: roomLight(Date.now()), items, insets: { top: 84, bottom: 76 },
      missing: shown.filter(item => !hakoniwaGoods[item.id]).map(item => item.title),
      goods: [...roomLayers.filter(layer => activeRoom().layers.includes(layer.id)), ...shown].map(item => ({ key: hakoniwaGoods[item.id] ?? item.id, title: item.title, asset: item.asset })).concat(stored.map(item => ({ key: hakoniwaGoods[item.id], title: item.title, asset: item.asset, stored: true }))),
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
myCharacter.ready().then(async () => {
  const hasLegacy = myCharacters().some(item => myCharacter.isLegacy(item));
  if (hasLegacy) {
    const res = await myCharacter.migrateLegacy(state.settings.myCharacters);
    if (res.changed) {
      state.settings.myCharacters = res.list;
      save();
    }
  }
  render();
  if (byId("editor").open && byId("editor").querySelector('[data-form="names"][data-step="settings"]')) {
    nameSettings("settings");
  }
});
function switchRoomSlot() {
  if (!canSwitchRoom() || decorating) return false;
  const curSlot = activeRoomSlot();
  if (curSlot === "deer") {
    const nextMain = state.settings.mainCharacter;
    state.settings.character = availableCharacters().includes(nextMain) && nextMain !== partnerCharacter() ? nextMain : "mikke";
  } else {
    state.settings.mainCharacter = baseCharacter();
    state.settings.character = partnerCharacter();
  }
  earActor = null;
  clearMyMotion(false);
  roomSendPrompt = null;
  save();
  revealRoomIntro();
  render();
  if (window.usaponRoom?.active()) window.usaponRoom.send("vibrate", { pattern: [22] }).catch(() => {});
  const announcer = byId("announcer");
  if (announcer) announcer.textContent = `${roomName()}に切り替えました。`;
  return true;
}
document.addEventListener("pointerdown", event => {
  const medallion = event.target.closest?.(".brand-medallion.can-swipe");
  if (!medallion || decorating) return;
  ribbonDrag = { el: medallion, pointer: event.pointerId, x: event.clientX, y: event.clientY, dx: 0, dy: 0 };
  try { medallion.setPointerCapture(event.pointerId); } catch {}
});
document.addEventListener("pointermove", event => {
  if (!ribbonDrag || ribbonDrag.pointer !== event.pointerId) return;
  const dx = event.clientX - ribbonDrag.x;
  const dy = event.clientY - ribbonDrag.y;
  ribbonDrag.dx = dx;
  ribbonDrag.dy = dy;
  if (dy > 4 && dy > Math.abs(dx)) {
    ribbonDrag.el.style.transform = `translateY(${Math.min(12, dy * 0.35)}px)`;
  }
});
function endRibbonDrag(event) {
  if (!ribbonDrag || ribbonDrag.pointer !== event.pointerId) return;
  const drag = ribbonDrag;
  ribbonDrag = null;
  drag.el.style.transform = "";
  if (event.type !== "pointercancel" && drag.dy >= 28 && drag.dy > Math.abs(drag.dx) * 1.2) {
    ignoreRibbonClickUntil = Date.now() + 400;
    switchRoomSlot();
  }
}
document.addEventListener("pointerup", endRibbonDrag);
document.addEventListener("pointercancel", endRibbonDrag);

function currentRoomExportConfig(slot = activeRoomSlot()) {
  const cur = activeRoom(slot);
  return {
    slot,
    roomIndex: activeRoomIndex(slot),
    roomName: roomName(slot),
    theme: roomTheme(slot),
    accent: roomAccent(slot),
    layers: [...cur.layers],
    displayedRoomIds: [...cur.displayed],
    positions: structuredClone(cur.positions),
    flipped: { ...cur.flipped },
  };
}
async function sendRoomToWatch(slot = activeRoomSlot()) {
  if (roomSending || !window.usaponRoom?.active()) return;
  if (!window.usaponRoomExport?.buildWatchRoomJpegs) {
    window.usaponRoom.noteRoomBackdrop?.("おへや画像の準備ができませんでした。");
    return;
  }
  const cfg = currentRoomExportConfig(slot);
  roomSending = true;
  if (page === "home") render();
  window.usaponRoom.noteRoomBackdrop?.(`${cfg.roomName}の画像を作っています…`);
  try {
    const frames = await window.usaponRoomExport.buildWatchRoomJpegs(cfg);
    await window.usaponRoom.sendRoomBackdrop(cfg.roomIndex, frames);
    roomSendPrompt = null;
    const announcer = byId("announcer");
    if (announcer) announcer.textContent = `${cfg.roomName}を時計に送る準備ができました。`;
  } catch (err) {
    const msg = err?.message || "時計へ送れませんでした。";
    window.usaponRoom.noteRoomBackdrop?.(msg);
    const announcer = byId("announcer");
    if (announcer) announcer.textContent = msg;
  } finally {
    roomSending = false;
    if (page === "home") render();
  }
}
window.usaponRoomCurrentExport = currentRoomExportConfig;
window.usaponRoomSendToWatch = sendRoomToWatch;

setInterval(tick, 250);
if (onWeb) document.addEventListener("click", async event => {
  if (!event.target.closest("#watch-open")) return;
  try { (await import("./watch-sync.js?v=timer-1")).openSync(watchRoomApi); }
  catch { alert("時計の画面を開けませんでした。ページを再読み込みしてみてください。"); }
});

// 日本語の折り返し：iPhone・iPadは言葉の途中でも折るので、言葉の切れ目に「ここで折ってよい」印（wbr）を入れる。文字は変えない
const phraseWords = window.Intl?.Segmenter ? new Intl.Segmenter("ja", { granularity: "word" }) : null;
const phraseAreas = "#main p, #main small, #main h2, #main h3, #main strong, dialog p, dialog small, dialog h2, dialog h3, .notice-meta strong";
function phraseCuts(text) {
  const kana = /[ぁ-ゖー]/, closing = /[、。，．！？!?…・」』）)ー\s]/, cuts = [];
  let last = "";
  for (const { index, segment } of phraseWords.segment(text)) {
    const a = text[index - 1], b = text[index], before = last; last = segment;
    if (!a || before === "お" || before === "ご" || closing.test(b) || /[「『（(\s]/.test(a)) continue;
    if (/[、。！？!?…・]/.test(a) || (kana.test(a) && !kana.test(b) && a !== "っ" && !(/[おご]/.test(a) && !kana.test(text[index - 2] ?? "")))) cuts.push(index);
  }
  return cuts;
}
function phraseBreaks(element) {
  if (element.classList.contains("phrase") || element.isContentEditable || /flex|grid/.test(getComputedStyle(element).display)) return;
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT), nodes = [];
  while (walker.nextNode()) if (walker.currentNode.data.trim().length > 5) nodes.push(walker.currentNode);
  if (!nodes.length) return;
  element.classList.add("phrase");
  for (const node of nodes) for (const cut of phraseCuts(node.data).reverse()) node.splitText(cut).before(document.createElement("wbr"));
  // 「できた」を、「今のお部屋」でも、＋3 pt の途中では折らない
  const again = document.createTreeWalker(element, NodeFilter.SHOW_TEXT), pieces = [];
  while (again.nextNode()) pieces.push(again.currentNode);
  for (const piece of pieces) for (const hit of [...piece.data.matchAll(/「[^「」]{1,7}」[ぁ-ゖ]{0,2}|.」[ぁ-ゖ]{1,2}|[＋+]?\d+ pt|「★ pt」/g)].reverse()) {
    const text = piece.splitText(hit.index); text.splitText(hit[0].length);
    const keep = document.createElement("span"); keep.className = "phrase-keep"; text.replaceWith(keep); keep.append(text);
  }
}
if (phraseWords) new MutationObserver(changes => {
  for (const { addedNodes } of changes) for (const node of addedNodes) {
    if (node.nodeType !== 1) continue;
    if (node.matches(phraseAreas)) phraseBreaks(node);
    node.querySelectorAll(phraseAreas).forEach(phraseBreaks);
  }
}).observe(document.body, { childList: true, subtree: true });

document.addEventListener("change", event => {
  if (event.target.name !== "watch-link") return;
  // 保存の前でも、出る場所をすぐ見せる
  const form = event.target.closest("form"), on = event.target.checked;
  form.querySelector("[data-watch-hint]").hidden = !on;
  for (const el of form.querySelectorAll('[data-action="my-character-watch"]')) el.hidden = !on;
});
