"use strict";
globalThis.mikkeProfileAvatar = (() => {
  const valid = value => typeof value === "string" && value.length <= 48000 &&
    /^data:image\/png;base64,iVBORw0KGgo[A-Za-z0-9+/]+={0,2}$/.test(value);
  const image = (value, css = "") => valid(value)
    ? `<img class="mikke-profile-avatar ${css}" src="${value}" alt="" width="40" height="40">` : "";
  function crop(source, edge) {
    const dialog = document.createElement("dialog");
    dialog.className = "avatar-crop";
    dialog.setAttribute("aria-label", "アイコンの切り取り");
    dialog.innerHTML = `<h2>丸に合わせよう</h2>
      <p class="hint">写真を動かして、好きなところを丸の中に入れてね。</p>
      <canvas width="480" height="480" tabindex="0" aria-label="写真の位置。指か矢印キーで動かせます"></canvas>
      <label class="my-scale-label"><span>拡大 <output>100%</output></span>
        <input type="range" min="100" max="400" value="100" aria-label="拡大"></label>
      <div class="actions"><button type="button" class="secondary">やめる</button>
        <button type="button" class="primary">これにする</button></div>`;
    const canvas = dialog.querySelector("canvas"), zoom = dialog.querySelector("input");
    const ctx = canvas.getContext("2d"), w = source.naturalWidth, h = source.naturalHeight;
    let x = w / 2, y = h / 2, side = edge, drag;
    function draw() {
      side = edge * 100 / Number(zoom.value);
      x = Math.max(side/2, Math.min(w-side/2, x));
      y = Math.max(side/2, Math.min(h-side/2, y));
      ctx.clearRect(0, 0, 480, 480);
      ctx.drawImage(source, x-side/2, y-side/2, side, side, 0, 0, 480, 480);
      dialog.querySelector("output").textContent = zoom.value + "%";
    }
    zoom.oninput = draw;
    canvas.onpointerdown = e => {
      if (drag) return;
      canvas.setPointerCapture(e.pointerId);
      drag = { id:e.pointerId, x:e.clientX, y:e.clientY };
    };
    canvas.onpointermove = e => {
      if (drag?.id !== e.pointerId) return;
      const factor = side / canvas.getBoundingClientRect().width;
      x -= (e.clientX - drag.x) * factor;
      y -= (e.clientY - drag.y) * factor;
      drag.x = e.clientX; drag.y = e.clientY;
      draw();
    };
    canvas.onlostpointercapture = e => { if (drag?.id === e.pointerId) drag = null; };
    canvas.onkeydown = e => {
      if (!e.key.startsWith("Arrow")) return;
      e.preventDefault();
      x += ((e.key === "ArrowLeft") - (e.key === "ArrowRight")) * side / 40;
      y += ((e.key === "ArrowUp") - (e.key === "ArrowDown")) * side / 40;
      draw();
    };
    draw();
    document.body.append(dialog);
    return new Promise(resolve => {
      dialog.querySelector(".secondary").onclick = () => dialog.close();
      dialog.querySelector(".primary").onclick = () => dialog.close("ok");
      dialog.onclose = () => {
        dialog.remove();
        resolve(dialog.returnValue === "ok" ? [x-side/2, y-side/2, side, side] : null);
      };
      dialog.showModal();
    });
  }
  async function square(file, canCrop) {
    if (!file || !/^image\/(png|jpeg|webp|gif|avif|heic|heif)$/.test(file.type) || file.size > 16 * 1024 * 1024)
      throw new Error("16MBまでの写真や画像を選んでね。");
    const url = URL.createObjectURL(file);
    try {
      const source = new Image();
      source.src = url;
      await source.decode();
      const edge = Math.min(source.naturalWidth, source.naturalHeight);
      if (!edge) throw new Error();
      const rect = canCrop ? (canCrop() && await crop(source, edge)) :
        [(source.naturalWidth-edge)/2, (source.naturalHeight-edge)/2, edge, edge];
      if (!rect) return null;
      const c = document.createElement("canvas");
      c.width = c.height = 64;
      c.getContext("2d").drawImage(source, ...rect, 0, 0, 64, 64);
      const data = c.toDataURL("image/png");
      if (!valid(data)) throw new Error();
      return data;
    } finally { URL.revokeObjectURL(url); }
  }
  return { valid, image, square };
})();
