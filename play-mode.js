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
    if (to !== "goods" || hakoniwaMode.prefs().at !== "soto") await hakoniwaMode.toRoom();
    if (here()) hakoniwaMode.openSheet(to);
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
      ${tab === "size" && !selectedFurniture ? decorSizeField(false) : `<div class="hk-row">${body}</div>`}</div><div class="hk-bar play-bar">${hakoniwaMode.decorSwitch(true, 'data-play="done"')}${hakoniwaMode.foldButton(folded, "data-play-fold")}</div>${Date.now() < tip ? `<p class="play-tip" style="animation-delay:${tip - Date.now() - 5000}ms">小物は指で動かせるよ。タップで矢印が出るよ。<br>矢印を引くと大きさ、回すと角度、押すと微調整。</p>` : ""}`;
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

// 保存は指を離したときだけ。いつものお部屋と箱庭の各部屋で分ける。
const itemGrip = (() => {
  const key = (at, id) => at + "/" + id;
  const max = id => /rug|mat$/.test(id) ? 1.35 : 1.65;
  function read(at, id) {
    const t = activeRoom().itemLooks?.[key(at,id)];
    return { size: Number.isFinite(t?.size) ? limit(t.size,.5,max(id)) : 1,
      angle: Number.isFinite(t?.angle) ? limit(t.angle,-45,45) : 0 };
  }
  const allowed = id => !["table","rose-dresser","gingham-curtain"].includes(id);
  function css(id) {
    const t = read("flat",id);
    return allowed(id) ? `--item-size:${t.size};--item-turn:${t.angle}deg` : "";
  }
  const frame = document.createElement("div");
  frame.className = "item-grip";
  frame.innerHTML = '<button type="button" class="item-reset" aria-label="大きさと角度を戻す">↺</button><output></output><button type="button" class="item-dial" aria-label="引いて大きさ、回して角度を調整">⤢</button>';
  const dial = frame.querySelector(".item-dial"), reset = frame.querySelector(".item-reset"), output = frame.querySelector("output");
  let current, drag;
  function hide(at) {
    if (!current || (at === "flat") !== (current.at === "flat")) return;
    if (drag) end(false);
    current = null; frame.remove();
  }
  function show(room, at, id, rect, update) {
    if (!rect || !id) return hide(at);
    if (current?.at !== at || current.id !== id || frame.parentElement !== room) {
      if (drag) end(false);
      current = { at,id,update }; room.append(frame);
    }
    const r = room.getBoundingClientRect(), panel = room.querySelector(".play-sheet,.hk-ui .hk-sheet");
    const right = room.clientWidth - 23, bottom = Math.min(room.clientHeight, panel ? panel.getBoundingClientRect().top - r.top : Infinity) - 24;
    const {x,y,w,h} = rect;
    Object.assign(frame.style,{left:x+"px",top:y+"px",width:w+"px",height:h+"px"});
    function pin(el, px, py) {
      el.style.left = (limit(px,23,right)-x)+"px";
      el.style.top = (limit(py,24,bottom)-y)+"px";
    }
    pin(dial,x+w+6,y+h+6);
    pin(reset,x-8,y-8);
    pin(output,limit(x+w/2,65,right-42),Math.max(24,y-25));
    const t = read(at,id);
    output.textContent = Math.round(t.size*100)+"% · "+Math.round(t.angle)+"°";
    reset.hidden = !!drag || (t.size===1 && t.angle===0);
    frame.classList.toggle("adjusting",!!drag);
  }
  function flat() {
    const room = byId("room"), el = room?.querySelector("[data-furniture].selected");
    if (!decorating || !el || !allowed(el.dataset.furniture) || !el.offsetWidth) return hide("flat");
    const a = el.getBoundingClientRect(), r = room.getBoundingClientRect();
    show(room,"flat",el.dataset.furniture,{x:a.left-r.left-room.clientLeft-3,y:a.top-r.top-room.clientTop-3,w:a.width+6,h:a.height+6},()=>{
      const t=read("flat",el.dataset.furniture);
      el.style.setProperty("--item-size", t.size);
      el.style.setProperty("--item-turn", t.angle+"deg");
      flat(); roomDepth();
    });
  }
  function put(t) {
    const {at,id,update} = current, looks = activeRoom().itemLooks ??= {};
    if (t.size===1 && t.angle===0) delete looks[key(at,id)];
    else looks[key(at,id)] = t;
    update();
  }
  function end(ok) {
    const d = drag; if (!d) return;
    drag = null;
    if (!ok) put(d.start); else { current.update(); save(); }
  }
  for (const type of ["pointerdown","pointermove","pointerup","pointercancel","click"]) frame.addEventListener(type,e=>e.stopPropagation());
  reset.onclick = () => { put({size:1,angle:0}); save(); };
  // 端に寄せて矢印を引く余白がないときは、タップして微調整。
  function fineTune() {
    const target = current, start = read(target.at,target.id);
    const dialog = document.createElement("dialog");
    dialog.className="item-fine";
    if (frame.getBoundingClientRect().bottom > innerHeight*.65) dialog.style.inset="max(12px,env(safe-area-inset-top)) 0 auto";
    dialog.setAttribute("aria-label","小物の調整");
    dialog.innerHTML = `<label class="my-scale-label"><span>大きさ<output></output></span><input type="range" min="50" max="${Math.round(max(target.id)*100)}" value="${Math.round(start.size*100)}"></label>
      <label class="my-scale-label"><span>角度<output></output></span><input type="range" min="-45" max="45" value="${start.angle}"></label>
      <div class="actions"><button type="button" class="secondary">やめる</button><button type="button" class="primary">決定</button></div>`;
    const [size,angle]=dialog.querySelectorAll("input"),[percent,degree]=dialog.querySelectorAll("output");
    function labels() { percent.value=size.value+"%"; degree.value=angle.value+"°"; }
    labels();
    dialog.oninput=()=>{
      labels();
      if (target===current) put({size:Number(size.value)/100, angle:Number(angle.value)});
    };
    dialog.querySelector(".secondary").onclick=()=>dialog.close();
    dialog.querySelector(".primary").onclick=()=>dialog.close("ok");
    dialog.onclose=()=>{
      dialog.remove();
      if (current!==target) return;
      if (dialog.returnValue==="ok") save(); else put(start);
    };
    document.body.append(dialog);
    dialog.showModal();
  }
  dial.onpointerdown = e => {
    if (drag || e.button !== 0) return;
    const r = frame.getBoundingClientRect(), x = r.left+r.width/2, y = r.top+r.height/2;
    const dx=e.clientX-x, dy=e.clientY-y;
    drag = { pointer:e.pointerId, ox:e.clientX, oy:e.clientY, start:read(current.at,current.id), x,y, radius:Math.max(1,Math.hypot(dx,dy)), theta:Math.atan2(dy,dx) };
    dial.setPointerCapture(e.pointerId); current.update();
  };
  dial.onpointermove = e => {
    const d = drag; if (d?.pointer !== e.pointerId) return;
    if (!d.moved && Math.hypot(e.clientX-d.ox,e.clientY-d.oy)<4) return;
    d.moved=true;
    const dx=e.clientX-d.x, dy=e.clientY-d.y, diff=Math.atan2(dy,dx)-d.theta;
    const size=limit(Math.round(d.start.size*Math.hypot(dx,dy)/d.radius*100)/100,.5,max(current.id));
    const angle=limit(Math.round(d.start.angle+Math.atan2(Math.sin(diff),Math.cos(diff))*180/Math.PI),-45,45);
    put({size:Math.abs(size-1)<.03 ? 1 : size,angle:Math.abs(angle)<3 ? 0 : angle});
  };
  dial.onpointerup = e => { if (e.pointerId!==drag?.pointer) return; const tap=!drag.moved; end(true); if (tap) fineTune(); };
  dial.onlostpointercapture = dial.onpointercancel = e => { if (e.pointerId===drag?.pointer) end(false); };
  dial.onkeydown = e => {
    if (e.key==="Enter" || e.key===" ") { e.preventDefault(); fineTune(); return; }
    if (!e.key.startsWith("Arrow")) return;
    e.preventDefault(); const t=read(current.at,current.id);
    t.size=limit(Math.round(t.size*100+5*((e.key==="ArrowUp")-(e.key==="ArrowDown")))/100,.5,max(current.id));
    t.angle=limit(t.angle+5*((e.key==="ArrowRight")-(e.key==="ArrowLeft")),-45,45);
    put(t); save();
  };
  return {read,css,flat,show,hide};
})();

document.addEventListener("load", e => {
  if (e.target.matches?.("[data-furniture].selected")) itemGrip.flat();
}, true);
