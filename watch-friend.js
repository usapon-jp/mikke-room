// マイキャラを、つないだ時計に直接送る（ネットには出さない）。時計が確かめて保存できた物だけ「送れた」にする。
const SERVICE = "6515c90a-61fe-418a-aee4-d9c3416ba801", LINK = SERVICE.slice(0, -2) + "19";
const SIZE = 466, CELL = 233, MAX = 48000, colors = ["#fff1dc", "#ffe3e6", "#e2f1fb", "#e4f3e2", "#efe6fa", "#ffffff"];
const wait = ms => new Promise(r => setTimeout(r, ms));
const sheetOf = (w, h = w) => { const c = document.createElement("canvas"); c.width = w; c.height = h; const d = c.getContext("2d", { willReadFrequently: true }); d.imageSmoothingQuality = "high"; return [c, d]; };
async function picture(blob) {
  const url = URL.createObjectURL(blob);
  try { const i = new Image(); i.src = url; await i.decode(); const [c, d] = sheetOf(i.naturalWidth, i.naturalHeight); d.drawImage(i, 0, 0); return c; }
  finally { URL.revokeObjectURL(url); }
}
// 絵のある所だけの四角
function box(c) {
  const w = c.width, h = c.height, p = c.getContext("2d").getImageData(0, 0, w, h).data; let x0 = w, y0 = h, x1 = -1, y1 = -1;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (p[(y * w + x) * 4 + 3] > 24) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  return x1 < 0 ? { x: 0, y: 0, w, h } : { x: x0, y: y0, w: x1 - x0 + 1, h: y1 - y0 + 1 };
}
export async function open(blobs) {
  const pic = {}; for (const k of ["still", "happy", "blink"]) if (blobs[k]) pic[k] = await picture(blobs[k]);
  if (!pic.still) throw Error("ふつうの絵が見つからなかったよ。");
  const b = box(pic.still);
  return { pic, box: b, view: { x: b.x + b.w / 2, y: b.y + Math.min(b.h, b.w) * .5, zoom: 1, color: colors[0] } };
}
// 顔の画面：見ている所（view）を中心に。1倍で、横幅がちょうど入る大きさ
export function paintFace(d, f, slot = "still") {
  const { pic, box: b, view: v } = f, s = SIZE * .8 / b.w * v.zoom, i = pic[slot] || pic.still;
  d.fillStyle = v.color; d.fillRect(0, 0, SIZE, SIZE); d.save(); d.translate(SIZE / 2, SIZE / 2 + 16); d.scale(s, s); d.translate(-v.x, -v.y);
  const r = pic.still.width / i.width; d.drawImage(i, 0, 0, i.width * r, i.height * r); d.restore();
}
async function jpeg(c, mark = false) {
  for (const q of [.9, .82, .72, .6, .48]) {
    const blob = await new Promise(r => c.toBlob(r, "image/jpeg", q)); if (!blob || blob.type !== "image/jpeg") break;
    let a = new Uint8Array(await blob.arrayBuffer());
    if (mark) { const m = new Uint8Array(a.length + 8); m.set(a.subarray(0, 2)); m.set([255, 254, 0, 6, 80, 65, 76, 49], 2); m.set(a.subarray(2), 10); a = m; }
    if (a.length <= (q > .5 ? 40000 : MAX)) return a;
  }
  throw Error("絵を時計用に小さくできなかったよ。");
}
// お部屋の子：左に色、右に「どこまでが体か」。上がふつう、下がにっこり
function bodySheet(f) {
  const [c, d] = sheetOf(SIZE), { pic, box: b } = f, s = Math.min(215 / b.w, 219 / b.h);
  d.fillStyle = "#000"; d.fillRect(0, 0, SIZE, SIZE);
  ["still", "happy"].forEach((slot, row) => {
    const i = pic[slot] || pic.still, r = pic.still.width / i.width, [one, o] = sheetOf(CELL);
    o.translate(CELL / 2, CELL - 7); o.scale(s, s); o.translate(-(b.x + b.w / 2), -(b.y + b.h)); o.drawImage(i, 0, 0, i.width * r, i.height * r);
    const im = o.getImageData(0, 0, CELL, CELL), p = im.data, m = o.createImageData(CELL, CELL), q = m.data;
    for (let k = 0; k < p.length; k += 4) { q[k] = q[k + 1] = q[k + 2] = p[k + 3]; q[k + 3] = 255; }
    // ふちの色を外へのばす（JPEGで黒や白がにじまないように）
    const known = new Uint8Array(CELL * CELL); for (let k = 0; k < known.length; k++) known[k] = p[k * 4 + 3] > 200 ? 1 : 0;
    for (let n = 0; n < 12; n++) {
      const add = [];
      for (let y = 0; y < CELL; y++) for (let x = 0; x < CELL; x++) {
        const k = y * CELL + x; if (known[k]) continue; let t = 0, r1 = 0, g1 = 0, b1 = 0;
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + dx, Y = y + dy, j = Y * CELL + X; if (X < 0 || Y < 0 || X >= CELL || Y >= CELL || !known[j]) continue; t++; r1 += p[j * 4]; g1 += p[j * 4 + 1]; b1 += p[j * 4 + 2]; }
        if (t) add.push([k, r1 / t, g1 / t, b1 / t]);
      }
      for (const [k, r1, g1, b1] of add) { p[k * 4] = r1; p[k * 4 + 1] = g1; p[k * 4 + 2] = b1; known[k] = 1; }
    }
    for (let k = 0; k < known.length; k++) { if (!known[k]) p[k * 4] = p[k * 4 + 1] = p[k * 4 + 2] = 128; p[k * 4 + 3] = 255; }
    d.putImageData(im, 0, row * CELL); d.putImageData(m, CELL, row * CELL);
  });
  return c;
}
export async function compose(f) {
  const face = async (slot, mark) => { const [c, d] = sheetOf(SIZE); paintFace(d, f, slot); return jpeg(c, mark); };
  return [
    { slot: 1, band: 2, bytes: await jpeg(bodySheet(f)) },
    { slot: 1, band: 1, bytes: f.pic.happy ? await face("happy") : null },
    { slot: 0, band: 1, bytes: f.pic.blink ? await face("blink") : null },
    { slot: 1, band: 0, bytes: await face("still", true) }, // さいごに送る（ここまで届いたら入れかわる）
  ];
}
// もとの子にもどす：顔の印を先に消す
export const original = [{ slot: 1, band: 0 }, { slot: 1, band: 1 }, { slot: 1, band: 2 }, { slot: 0, band: 1 }];
const sum = async a => new Uint8Array(await crypto.subtle.digest("SHA-256", a || new Uint8Array())).slice(0, 16);
export async function send(items, notice) {
  const device = await navigator.bluetooth.requestDevice({ filters: [{ services: [SERVICE] }] });
  return navigator.locks.request("mikke-watch-transfer", { ifAvailable: true }, async lock => {
    if (!lock) throw Error("別の画面で時計とつないでいるよ。");
    const server = device.gatt;
    try {
      notice("時計とスマホに出た番号が同じなら、両方で許可してね。");
      await server.connect();
      const chr = await (await server.getPrimaryService(SERVICE)).getCharacteristic(LINK);
      const put = (...v) => chr.writeValueWithResponse(Uint8Array.from(v));
      const get = async () => { const v = await chr.readValue(); if (v.byteLength !== 20) throw Error("時計の返事を確かめられなかったよ。"); return new Uint8Array(v.buffer, v.byteOffset, 20); };
      let hello; for (let i = 0; !hello; i++) try { hello = await get(); } catch (e) { if (!server.connected || i > 110) throw e; await wait(350); }
      const step = Math.max(20, Math.min(200, hello[16])) - 3, old = Error("この時計は、まだキャラの入れかえに対応していないよ。");
      try { await put(17, 1); } catch { throw old; }
      if (new TextDecoder().decode((await get()).slice(0, 9)) !== "MKR-PAL-1") throw old;
      const total = items.reduce((n, x) => n + (x.bytes?.length || 0), 0); let done = 0;
      for (const { slot, band, bytes } of items) {
        const size = bytes?.length || 0, want = await sum(bytes), same = v => want.every((n, i) => n === v[4 + i]);
        await put(18, 1, slot, band);
        if (!same(await get())) {
          await put(19, 1, slot, band); await put(6, size & 255, size >> 8);
          for (let at = 0; at < size; at += step) { await put(7, at & 255, at >> 8, ...bytes.subarray(at, at + step)); notice(`時計に送っているよ… ${Math.min(99, Math.round((done + at) * 100 / total))}%`); }
          await put(8); if (!same(await get())) throw Error("時計に正しく入ったか確かめられなかったよ。もう一度送ってね。");
        }
        done += size;
      }
      await put(10).catch(() => {});
    } finally { if (server.connected) server.disconnect(); }
  });
}
const box2 = document.createElement("dialog"); box2.id = "mkf"; box2.setAttribute("aria-labelledby", "mkf-title"); document.body.append(box2);
export async function openFriend({ name, blobs }) {
  const f = await open(blobs); let busy = false, timer = 0;
  box2.innerHTML = `<header><h2 id="mkf-title"></h2><button type="button" class="x" aria-label="閉じる">×</button></header>
    <section><canvas width="${SIZE}" height="${SIZE}" aria-label="時計に出る顔の見本"></canvas>
    <p class="note">絵を指で動かして、ちょうどいい所に合わせてね。</p>
    <label>大きさ<input type="range" min="0.6" max="3" step="0.02" value="1"></label>
    <div class="colors" role="group" aria-label="うしろの色">${colors.map((c, i) => `<button type="button" data-c="${c}" style="background:${c}" aria-label="色${i + 1}" aria-pressed="${!i}"></button>`).join("")}</div>
    <ol><li>時計の「設定」→「時計とスマホ」→<b>「スマホから絵を送る」</b>を押す</li><li>下の「時計に送る」を押して <b>OHAGI-BLE</b> を選ぶ</li><li>番号が同じなら、時計とスマホの両方で許可する</li></ol></section>
    <footer><div role="status"></div><button type="button" class="push">時計に送る</button><button type="button" class="back">時計を、もとの子にもどす</button></footer>`;
  const $ = s => box2.querySelector(s), c = $("canvas"), d = c.getContext("2d"), v = f.view, say = t => $("[role=status]").textContent = t;
  $("h2").textContent = `${name}を時計へ`; d.imageSmoothingQuality = "high";
  const draw = slot => paintFace(d, f, slot);
  const lock = on => { busy = on; for (const b of box2.querySelectorAll("button,input")) b.disabled = on; };
  c.onpointerdown = e => { if (busy) return; c.setPointerCapture(e.pointerId); let x = e.clientX, y = e.clientY; const k = SIZE / c.getBoundingClientRect().width / (SIZE * .8 / f.box.w * v.zoom), b = f.box;
    c.onpointermove = m => { v.x = Math.max(b.x, Math.min(b.x + b.w, v.x - (m.clientX - x) * k)); v.y = Math.max(b.y, Math.min(b.y + b.h, v.y - (m.clientY - y) * k)); x = m.clientX; y = m.clientY; draw(); };
    c.onpointerup = c.onpointercancel = () => { c.onpointermove = null; if (f.pic.happy) { draw("happy"); clearTimeout(timer); timer = setTimeout(() => box2.open && draw(), 700); } }; };
  $("input").oninput = e => { v.zoom = Number(e.target.value); draw(); };
  $(".colors").onclick = e => { const b = e.target.closest("[data-c]"); if (!b) return; v.color = b.dataset.c; for (const x of box2.querySelectorAll("[data-c]")) x.setAttribute("aria-pressed", x === b); draw(); };
  const run = async (make, ok) => { lock(true); clearTimeout(timer); draw(); try { await send(await make(), say); say(ok); }
    catch (e) { say(e.name === "NotFoundError" ? "時計が選ばれなかったよ。" : e instanceof DOMException ? "時計とつながらなかったよ。時計で「スマホから絵を送る」を押し直して、もう一度ためしてね。" : e.message); }
    finally { lock(false); } };
  $(".push").onclick = () => run(async () => { say("絵を用意しているよ…"); const items = compose(f); const list = await items; return list; }, `${name}が時計に入ったよ！`);
  $(".back").onclick = () => run(async () => original, "もとの子にもどしたよ。");
  $(".x").onclick = () => box2.close(); box2.oncancel = e => { if (busy) e.preventDefault(); };
  draw(); box2.showModal();
}
