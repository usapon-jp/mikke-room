"use strict";
// 「あそぶ」の3択（もようがえ・おかいもの・ミニゲーム）と、今のお部屋の模様替えメニュー。
// app.js の state・goods・furnitureLayer などをそのまま使う。ぬいぐるみの出し入れは箱庭と共通（usapon-hakoniwa-v1 の plush）、置き場所は家具と同じ positions。
window.playMode = (() => {
  const ROLLER = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="13" height="5" rx="1.5"/><path d="M17 6.5h3v5h-8V14"/><rect x="10.5" y="14" width="3" height="6" rx="1"/></svg>';
  const BIG = 13;                                          // ほしぞらくじらだけ大きめに
  let tab = "goods", folded = false, scroll = 0, busy = 0, tip = 0;
  const refresh = () => window.usaponRoomRefresh();
  const layers = () => typeof activeRoom === "function" ? activeRoom().layers : state.settings.layers;
  const big = (action, picture, title, note) => `<button type="button" class="play-big" data-play="${action}"><span class="play-pic">${picture}</span><span><strong>${title}</strong><small>${note}</small></span></button>`;
  const game = () => big("pond", '<img src="plush/1.webp" alt="">', "ミニゲーム", "池で、つりをしよう");
  // 合言葉（ピヨピヨバレンタイン・ピヨピヨイースター）を入れた端末だけ。ゲームは別のページで開く
  const SEASONS = [["valentine", "バレンタイン", "チョコのミニゲーム"], ["easter", "イースター", "たまごのミニゲーム"]];
  const seasons = () => SEASONS.map(([id, title, note]) => state.settings[id + "Unlocked"] ? `<a class="play-big" href="https://usapon-jp.github.io/usapon-${id}-test/${id}/" target="_blank" rel="noopener"><span class="play-pic"><img src="assets/${id}-game.png" alt=""></span><span><strong>${title}</strong><small>${note}</small></span></a>` : "").join("");
  const render = () => banner("あそぶ", "なにしてあそぶ？", "ready") + `<div class="play-three">
      ${big("decor", ROLLER, "もようがえ", "家具やぬいぐるみを、ならべよう")}
      ${big("shop", icon("star"), "おかいもの", `いま ${pointBalance()} ポイント`)}
      ${game()}${seasons()}</div>`;
  const rest = () => `<h3 class="play-rest">ひとやすみする？</h3>${game()}${seasons()}`;

  /* ---------- ぬいぐるみ：家具と同じしくみ（data-furniture）に乗せる ---------- */
  const nuiId = id => typeof id === "string" && /^plush-\d+$/.test(id) && hakoniwaMode.plush[+id.slice(6)] ? +id.slice(6) : -1;
  const nui = i => ({ id: "plush-" + i, title: hakoniwaMode.plush[i][0], asset: `plush/${i > 31 ? "c" : ""}${i & 15}.webp` });
  const spot = id => { const i = Math.max(0, nuiId(id)); return i & 16 ? { x: i & 1 ? 84 : 16, y: 74 + (i >> 1 & 3) * 6 } : { x: 12 + (i % 16 % 6) * 15, y: 66 + Math.floor(i % 16 / 6) * 8 }; };
  const toys = () => hakoniwaMode.toys().map(i => {
    const [, l, t, r, b] = hakoniwaMode.plush[i], w = r - l + 8, h = b - t + 8;
    return furnitureLayer(nui(i), "room-decoration nui").replace('style="', `style="width:${(((i & 15) === BIG ? 21 : 14) * (i & 16 ? 1.8 : 1) * w / Math.max(w, h)).toFixed(1)}%;`);
  }).join("");
  function toggle(id) {
    const i = nuiId(id); if (i < 0) return false;
    const on = hakoniwaMode.toys(); hakoniwaMode.setToys(on.includes(i) ? on.filter(n => n !== i) : [...on, i]); return true;
  }

  /* ---------- 模様替え ---------- */
  function decor(to = "goods") {
    busy++; tab = to; scroll = 0; folded = false; navigate("home"); decorating = true; selectedFurniture = undefined; roomIntroUntil = roomMessageUntil = 0; tip = Date.now() + 5000; refresh();
  }
  /** 箱庭を見ている子は箱庭のメニュー、今のお部屋の子はお部屋の模様替えへ */
  async function goDecor(to = "goods") {
    if (hakoniwaMode.prefs().mode !== "hako") { decor(to); return; }
    const my = ++busy, here = () => my === busy && page === "home" && !decorating; navigate("home"); refresh();
    for (let n = 0; n < 220 && here() && hakoniwaMode.prefs().mode === "hako" && hakoniwaMode.phase() !== "in"; n++) await new Promise(ok => setTimeout(ok, 100));
    if (!here()) return;
    if (hakoniwaMode.phase() !== "in") { decor(to); return; }      // 3Dが開けなかったときは、今のお部屋で
    await hakoniwaMode.toRoom(); if (here()) hakoniwaMode.openSheet(to);
  }
  const bar = () => `<strong class="play-title">もようがえ中</strong>${!decorating ? '<button type="button" class="primary play-done" data-play="done">できた</button>' : `${window.usaponRoom?.active?.() && typeof sendRoomToWatch === "function" ? button("send-room-watch", roomSending ? "送信中…" : "時計に送る", "plain decor-send-watch", "", roomSending ? "disabled" : "") : ""}${button("finish-decor", "できた", "primary play-done")}`}`;
  const titleOf = id => (nuiId(id) >= 0 ? nui(nuiId(id)) : roomLayers.find(layer => layer.id === id) ?? goodById(id))?.title ?? "";
  // メニューを低くするため、選んでいる間だけ、上の列が「向きをかえる・しまう」に入れかわる
  const topRow = () => selectedFurniture
    ? `<b>${escape(titleOf(selectedFurniture))}</b>${button("flip-furniture", "向きをかえる", "plain")}${button("decor-item", "しまう", "plain", "", `data-id="${selectedFurniture}"`)}<button type="button" class="play-back" data-play-back>もどる</button>`
    : `${tabButton("goods", "家具・こもの")}${tabButton("size", "キャラ")}${tabButton("toy", `ぬいぐるみ ${hakoniwaMode.owned().length}`)}<button type="button" class="play-more" data-play="${tab === "toy" ? "pond" : "shop"}">${tab === "toy" ? "つりへ" : "交換所へ"}</button>`;
  const tabButton = (id, label) => `<button type="button" data-play-tab="${id}" aria-pressed="${tab === id}">${label}</button>`;
  function sheet() {
    if (!decorating) return "";
    const dolls = hakoniwaMode.owned(), on = hakoniwaMode.toys(), shown = displayedGoods("room").map(item => item.id);
    const card = (item, visible) => `<button type="button" data-action="decor-item" data-id="${item.id}" aria-pressed="${visible}"><i class="hk-pic" style="background-image:url('${item.asset}')"></i><span>${escape(item.id.startsWith("plush-") ? item.title.split("・")[0] : item.title)}</span></button>`;
    const body = tab === "toy"
      ? dolls.length ? dolls.map(i => card(nui(i), on.includes(i))).join("") : "<p>釣った子を「ぬいぐるみ」にすると、ここに入るよ。</p>"
      : [...roomLayers.map(layer => card(layer, layers().includes(layer.id))), ...goods.filter(item => item.group === "room" && state.shop.owned.includes(item.id)).map(item => card(item, shown.includes(item.id)))].join("");
    requestAnimationFrame(() => { const row = document.querySelector(".play-sheet .hk-row"); if (row) row.scrollLeft = scroll; });
    return `<div class="play-sheet hk-pick hk-sheet${folded ? " is-folded" : ""}" role="group" aria-label="もようがえのメニュー"><div class="hk-tabs play-top${selectedFurniture ? " play-pick" : ""}">${topRow()}</div>
      ${tab === "size" && !selectedFurniture ? decorSizeField(false) : `<div class="hk-row">${body}</div>`}</div><div class="hk-bar play-bar">${hakoniwaMode.decorSwitch(true, 'data-play="done"')}${hakoniwaMode.foldButton(folded, "data-play-fold")}</div>${Date.now() < tip ? `<p class="play-tip" style="animation-delay:${tip - Date.now() - 5000}ms">お部屋の物は、指で動かせるよ。<br>下の絵を押すと、出したり、しまったりできるよ。</p>` : ""}`;
  }
  const picked = () => { const row = document.querySelector(".play-top"); if (row) { row.innerHTML = topRow(); row.classList.toggle("play-pick", Boolean(selectedFurniture)); } };
  /** 釣った子を「ぬいぐるみ」にしたとき：出してある状態で、並べる画面を開く */
  function bring(i) {
    if (hakoniwaMode.prefs().mode === "hako") { goDecor("toy"); return; }
    decor("toy"); const el = document.querySelector(`#room [data-furniture="plush-${i}"]`); if (el) selectFurniture(el);
    const row = document.querySelector(".play-sheet .hk-row"), c = row?.querySelector(`[data-id="plush-${i}"]`); if (c) scroll = c.offsetLeft - row.clientWidth / 2;
  }

  document.addEventListener("scroll", event => { if (event.target.matches?.(".play-sheet .hk-row")) scroll = event.target.scrollLeft; }, true);
  for (const type of ["pointerdown", "pointermove"]) document.addEventListener(type, event => { if (event.target.closest?.(".play-sheet, .play-bar")) event.stopPropagation(); }, true);
  // 動かしている間は、下のメニューをよける
  document.addEventListener("pointermove", () => { if (furnitureDrag) document.getElementById("room")?.classList.add("is-moving"); });
  for (const type of ["pointerup", "pointercancel"]) document.addEventListener(type, () => document.getElementById("room")?.classList.remove("is-moving"));
  document.addEventListener("click", event => {
    const b = event.target.closest?.("[data-play], [data-play-tab], [data-play-fold], [data-play-back]"); if (!b) return;
    if ("playBack" in b.dataset) { selectedFurniture = undefined; refresh(); }
    else if ("playFold" in b.dataset) { folded = !folded; refresh(); }
    else if (b.dataset.playTab) { tab = b.dataset.playTab; folded = false; scroll = 0; refresh(); }
    else if (b.dataset.play === "pond") hakoniwaMode.openPond();
    else if (b.dataset.play === "shop") { navigate("shop"); refresh(); }
    else if (b.dataset.play === "done") { if (decorating) document.querySelector('[data-action="finish-decor"]')?.click(); else hakoniwaMode.closeSheet(); }
    else if (b.dataset.play === "decor") goDecor();
  });
  return { render, rest, toys, spot, toggle, decor, goDecor, bar, sheet, picked, bring };
})();
