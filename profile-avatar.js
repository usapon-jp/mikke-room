"use strict";
globalThis.mikkeProfileAvatar = (() => {
  const valid = value => typeof value === "string" && value.length <= 48000 &&
    /^data:image\/png;base64,iVBORw0KGgo[A-Za-z0-9+/]+={0,2}$/.test(value);
  const image = (value, css = "") => valid(value)
    ? `<img class="mikke-profile-avatar ${css}" src="${value}" alt="" width="40" height="40">` : "";
  async function square(file) {
    if (!file || !/^image\/(png|jpeg|webp|gif|avif|heic|heif)$/.test(file.type) || file.size > 16 * 1024 * 1024)
      throw new Error("16MBまでの写真や画像を選んでね。");
    const url = URL.createObjectURL(file);
    try {
      const source = new Image();
      source.src = url;
      await source.decode();
      const edge = Math.min(source.naturalWidth, source.naturalHeight);
      if (!edge) throw new Error();
      const c = document.createElement("canvas");
      c.width = c.height = 64;
      c.getContext("2d").drawImage(source, (source.naturalWidth-edge)/2,
        (source.naturalHeight-edge)/2, edge, edge, 0, 0, 64, 64);
      const data = c.toDataURL("image/png");
      if (!valid(data)) throw new Error();
      return data;
    } finally { URL.revokeObjectURL(url); }
  }
  return { valid, image, square };
})();
