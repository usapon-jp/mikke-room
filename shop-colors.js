"use strict";

const shopColors = (() => {
  const palettes = {
    beige: {
      fabric: [203, 172, 137], second: [162, 164, 132], clay: [193, 130, 115],
      wood: [202, 167, 125], cream: [225, 205, 173], metal: [181, 145, 100],
      leaf: [152, 160, 114],
      pot: [209, 185, 152], wax: [190, 137, 115],
    },
    blue: {
      fabric: [131, 156, 177], second: [198, 167, 124], clay: [180, 132, 123],
      wood: [194, 175, 146], cream: [215, 213, 199], metal: [170, 144, 108],
      leaf: [130, 157, 142],
      pot: [147, 169, 183], wax: [136, 158, 176],
    },
    green: {
      fabric: [151, 172, 134], second: [131, 154, 173], clay: [193, 135, 116],
      wood: [198, 170, 136], cream: [218, 201, 174], metal: [169, 139, 99],
      leaf: [137, 157, 111],
      pot: [193, 135, 116], wax: [161, 175, 139],
    },
  };

  // Work in original sprite coordinates. The regions keep artwork and
  // highlights such as tea-colored reeds, glowing bulbs and paper intact.
  const cloth = (x, y, pink, light, p) => [p.fabric, Math.max(.25, pink)];
  const materials = {
    "trailing-plant": (x, y, pink, light, p) => [p.pot, pink],
    "bunny-lamp": (x, y, pink, light, p) => [p.metal, (1 - light) * .72],
    "shelf-books": (x, y, pink, light, p) => [
      x < .375 ? p.second : x < .725 ? p.fabric : p.clay, Math.max(.24, pink),
    ],
    "dome-lamp": (x, y, pink, light, p) => y < .53 ? [p.fabric, pink] : [p.metal, pink * .85],
    candle: (x, y, pink, light, p) => [p.wax, pink],
    diffuser: (x, y, pink, light, p) => y > .53 ? [p.fabric, pink * .86] : [p.wood, pink * .5],
    garland: (x, y, pink, light, p) => [p.fabric, pink * .85],
    "hanging-vine": (x, y, pink, light, p) => [p.leaf, .7 - pink * .5],
    "wall-prints": (x, y, pink, light, p) => {
      const pin = (x > .23 && x < .355 && y < .19) || (x > .69 && x < .815 && y > .26 && y < .43);
      return pin ? [p.fabric, pink] : [p.wood, Math.max(0, light - .53) * .55];
    },
    "gingham-curtain": cloth,
    "star-cushion": (x, y, pink, light, p) => [p.second, .9 - light * .19],
    "rose-dresser": (x, y, pink, light, p) => {
      const handle = x > .44 && x < .56 && ((y > .31 && y < .41) || (y > .59 && y < .70));
      const drawers = x > .045 && x < .955 && y > .22 && y < .81;
      return handle ? [p.metal, .82] : drawers ? [p.fabric, pink * .9] : [p.wood, pink];
    },
    "pillow-set": (x, y, pink, light, p) => {
      if (y > .47 + Math.abs(x - .47) * .43) return [p.cream, pink];
      return [x < .56 ? p.fabric : p.clay, pink * .94];
    },
    "bow-pillow": (x, y, pink, light, p) => {
      const bow = x > .29 && x < .66 && y > .22 && y < .61 && light < .73;
      return bow ? [p.clay, pink] : cloth(x, y, pink, light, p);
    },
  };

  const cache = new Map();
  const luminance = (red, green, blue) => (red * .213 + green * .715 + blue * .072) / 255;
  const ramp = (value, from, to) => Math.min(1, Math.max(0, (value - from) / (to - from)));

  async function colorize(source, material, palette) {
    const image = new Image();
    image.src = source;
    await image.decode();
    const canvas = document.createElement("canvas");
    const { naturalWidth: width, naturalHeight: height } = image;
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext("2d");
    context.drawImage(image, 0, 0);
    const frame = context.getImageData(0, 0, width, height);
    const pixels = frame.data;
    for (let i = 0; i < pixels.length; i += 4) {
      if (!pixels[i + 3]) continue;
      const red = pixels[i];
      const green = pixels[i + 1];
      const blue = pixels[i + 2];
      const x = (i / 4 % width + .5) / width;
      const y = (Math.floor(i / 4 / width) + .5) / height;
      const light = luminance(red, green, blue);
      const pink = ramp(Math.max(red, blue) - green, 7, 30) * (1 - ramp(green - blue, 12, 38));
      const [target, strength] = material(x, y, pink, light, palette);
      if (!strength) continue;
      const tone = (light - .69) * 252;
      for (let c = 0; c < 3; c++) {
        const tinted = Math.min(255, Math.max(0, target[c] + tone));
        pixels[i + c] += (tinted - pixels[i + c]) * strength;
      }
    }
    context.putImageData(frame, 0, 0);
    return canvas.toDataURL("image/webp", .92);
  }

  function apply(container, accent) {
    const palette = palettes[accent];
    if (!palette) return;
    const tasks=[];
    for (const image of container.querySelectorAll("img[data-shop-color]")) {
      const item = image.dataset.shopColor;
      const material = materials[item];
      if (!material) continue;
      const key = accent + ":" + item;
      if (!cache.has(key)) cache.set(key, colorize(image.src, material, palette));
      tasks.push(cache.get(key).then(source => {
        if (image.isConnected) image.src = source;
      }).catch(() => cache.delete(key)));
    }
    return Promise.all(tasks);
  }

  async function resolve(itemId, source, accent) {
    const palette = palettes[accent];
    const material = materials[itemId];
    if (!palette || !material) return source;
    const key = accent + ":" + itemId;
    if (!cache.has(key)) cache.set(key, colorize(source, material, palette));
    try {
      return await cache.get(key);
    } catch {
      cache.delete(key);
      return source;
    }
  }

  return { apply, resolve };
})();
window.shopColors = shopColors;

