"use strict";
globalThis.myCharacter = (() => {
  const limit = 8;
  const edge = 480;
  const outEdge = 320;
  const thumbEdge = 96;
  const maxBlobBytes = 300 * 1024;
  const maxThumbLen = 24 * 1024;
  const maxAnimBytes = 2.5 * 1024 * 1024;
  const maxFrames = 12;
  const maxInputBytes = 16 * 1024 * 1024;
  const maxLegacyDataLen = 400000;
  const maxZipBytes = 20 * 1024 * 1024;
  const maxZipUnpacked = 40 * 1024 * 1024;
  const maxZipEntries = 64;
  const maxMetaJsonBytes = 16 * 1024;

  const dbName = "mikke-my-characters";
  const storeName = "assets";

  const moves = {
    puni: "ぷにぷに",
    yura: "ゆらゆら",
    pyon: "ぴょんぴょん",
    fuwa: "ふわふわ",
    none: "そのまま",
  };
  const poses = {
    still: "ふつうの絵",
    happy: "にっこりの絵",
    blink: "目をとじた絵",
  };
  const staticSlots = ["still", "happy", "blink", "sleep"];
  const animSlots = ["idle", "dance", "wave"];
  const slotLabels = {
    still: "ふつう",
    happy: "にっこり",
    blink: "まばたき",
    sleep: "おやすみ",
    dance: "ダンス",
    wave: "手をふる",
    idle: "ふだん",
  };

  const prompt = [
    "あなたは「うさぽんルーム」のマイキャラ制作アシスタントです。",
    "ユーザーが思い描くオリジナルキャラクターやペット、お気に入りのモチーフを、アプリのお部屋でかわいく動かせる画像セットとして一緒に作ってください。",
    "",
    "【進め方（必ずこの順番で進めること）】",
    "ステップ1：ヒアリング（1回につき2〜3問ずつ、わかりやすく質問する）",
    "- どんなキャラクターにしたいか（動物・オリジナル・雰囲気など）",
    "- 色や体型、しっぽ・耳・持ち物などの特徴",
    "- こだわりたいポイント（特に目の描き方：例「白目の中に小さめの黒目」「にっこりは白目の中に弧を描く」など、模様の有無、手足の形）",
    "- 呼びたい名前",
    "",
    "ステップ2：基準の1枚（still.png）だけ先に作って確認する",
    "- いきなり全部作らず、まず「ふつうの姿（still.png）」を1枚だけ生成する",
    "- 生成後「気になるところ（目の大きさ、にっこりの形、色、模様、しっぽの向きなど）はありますか？」と必ず確認し、OKが出るまで何度でも微調整する",
    "",
    "ステップ3：セット作成コースをユーザーに選んでもらう",
    "- コースA【スマホおすすめ・4マス1枚セット】",
    "  確定した基準絵とまったく同じ絵柄・同じ頭身で、正方形の1枚画像を縦横2×2の4マス（枠線・区切り線なし）に分けて生成する：",
    "  ・左上：ふつうの顔",
    "  ・右上：にっこり笑顔（うれしい顔）",
    "  ・左下：目を閉じた顔（まばたき用）",
    "  ・右下：おやすみ姿（または喜びポーズ）",
    "- コースB【こだわりフルセット（個別画像／可能ならZIP）】",
    "  同じキャンバスサイズ（1024×1024）・同じ足元位置で以下を生成する：",
    "  ・still.png（ふつう・必須）",
    "  ・happy.png（にっこり）",
    "  ・blink.png（目を閉じた顔）",
    "  ・sleep.png（おやすみ姿・任意）",
    "  ・dance_1.png 〜 dance_4.png（ダンスのコマ・任意）",
    "  ・wave_1.png 〜 wave_2.png（手をふるコマ・任意）",
    "  ※ZIPファイルを作成できる環境なら、上記画像と以下の character.json を1つのZIPにまとめてダウンロードリンクを出してください。ZIPが作れない環境なら、それぞれのファイル名を添えて1枚ずつ保存できるよう案内してください。",
    "  character.json の例：",
    '  {"name":"キャラ名","call":"呼びかけワード","move":"puni","fps":6}',
    "  （move は puni / yura / pyon / fuwa から選択）",
    "",
    "【画像生成の絶対ルール（アプリで綺麗に動かすため）】",
    "1. 背景は完全な真っ白（#FFFFFF）の単色にする。グラデーション・床の影・枠線・文字は入れない。",
    "2. キャラの白目や白いパーツは、背景透過で消えないよう必ず輪郭線で囲む。",
    "3. 表情差分（still / happy / blink）は、体・頭・足の位置と大きさを一切変えず、目や口だけ変える。",
    "4. キャラの全身が端で切れないよう、周囲に少し余白を残して中央下寄りに配置する。",
  ].join("\n");

  const isId = id => typeof id === "string" && /^my-[a-z0-9]{6,16}$/.test(id);
  const valid = value =>
    typeof value === "string" &&
    value.length <= maxLegacyDataLen &&
    /^data:image\/(?:png|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(value);
  const validThumb = value =>
    typeof value === "string" &&
    value.length <= maxThumbLen &&
    /^data:image\/(?:png|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(value);
  const text = (value, max) => (typeof value === "string" ? value.trim().slice(0, max) : "");
  const fraction = value => Number.isFinite(value) && value >= 0 && value <= 1;
  const clamp = (value, min, max, fallback) => {
    const n = Number(value);
    return Number.isFinite(n) ? Math.max(min, Math.min(max, n)) : fallback;
  };
  const clampScale = value => Math.round(clamp(value, 0.7, 1.4, 1) * 100) / 100;
  const clampFps = value => Math.round(clamp(value, 2, 15, 6));
  const normalizeFrame = frame =>
    frame &&
    ["x", "y", "w", "h"].every(k => fraction(frame[k])) &&
    frame.w > 0 &&
    frame.h > 0 &&
    Number.isFinite(frame.aspect) &&
    frame.aspect > 0
      ? { x: frame.x, y: frame.y, w: frame.w, h: frame.h, aspect: frame.aspect }
      : null;

  function normalizeAnimSlot(raw) {
    if (!raw || typeof raw !== "object") return null;
    if (raw.kind === "animated") return { kind: "animated" };
    if (raw.kind === "frames") {
      const count = Math.round(Number(raw.count));
      if (!Number.isFinite(count) || count < 1 || count > maxFrames) return null;
      const out = { kind: "frames", count };
      if (Number.isFinite(Number(raw.fps))) out.fps = clampFps(raw.fps);
      return out;
    }
    return null;
  }

  const isLegacy = item => Boolean(item && !item.slots && valid(item.still));

  function normalize(list) {
    const seen = new Set();
    const out = [];
    for (const item of Array.isArray(list) ? list : []) {
      if (!item || !isId(item.id) || seen.has(item.id)) continue;
      if (item.slots && typeof item.slots === "object" && item.slots.still === true) {
        seen.add(item.id);
        out.push({
          id: item.id,
          name: text(item.name, 14) || "マイキャラ",
          call: text(item.call, 14),
          mode: item.mode === "pack" ? "pack" : "simple",
          move: Object.hasOwn(moves, item.move) ? item.move : "puni",
          scale: clampScale(item.scale),
          fps: clampFps(item.fps),
          ratio: item.ratio > 0.1 && item.ratio < 10 ? item.ratio : 1,
          frame: normalizeFrame(item.frame),
          thumb: validThumb(item.thumb) ? item.thumb : "",
          slots: {
            still: true,
            happy: item.slots.happy === true,
            blink: item.slots.blink === true,
            sleep: item.slots.sleep === true,
            idle: normalizeAnimSlot(item.slots.idle),
            dance: normalizeAnimSlot(item.slots.dance),
            wave: normalizeAnimSlot(item.slots.wave),
          },
        });
      } else if (!item.slots && valid(item.still)) {
        seen.add(item.id);
        out.push({
          id: item.id,
          name: text(item.name, 14) || "マイキャラ",
          call: text(item.call, 14),
          mode: "simple",
          move: Object.hasOwn(moves, item.move) ? item.move : "puni",
          scale: clampScale(item.scale),
          fps: clampFps(item.fps),
          ratio: item.ratio > 0.1 && item.ratio < 10 ? item.ratio : 1,
          frame: normalizeFrame(item.frame),
          still: item.still,
          happy: valid(item.happy) ? item.happy : "",
          blink: valid(item.blink) ? item.blink : "",
        });
      }
      if (out.length >= limit) break;
    }
    return out;
  }

  const newId = () =>
    "my-" +
    Array.from(crypto.getRandomValues(new Uint8Array(5)), n => n.toString(36).padStart(2, "0")).join("");
  const canvas = (width, height) => Object.assign(document.createElement("canvas"), { width, height });
  const esc = value =>
    String(value).replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);
  const escAttr = value => esc(value);

  // ---------- IndexedDB & ObjectURL cache ----------
  const urlCache = new Map();
  let draftUrlMap = new Map();
  let loaded = false;
  let loadPromise = null;

  function assetKey(id, slot, index = 0) {
    if (staticSlots.includes(slot)) return `${id}/${slot}`;
    if (animSlots.includes(slot)) return index === "anim" ? `${id}/${slot}/anim` : `${id}/${slot}/${index}`;
    return `${id}/${slot}`;
  }

  function openDb() {
    return new Promise((resolve, reject) => {
      if (!("indexedDB" in globalThis)) {
        reject(new Error("IndexedDB unavailable"));
        return;
      }
      const req = indexedDB.open(dbName, 1);
      req.onupgradeneeded = () => {
        if (!req.result.objectStoreNames.contains(storeName)) {
          req.result.createObjectStore(storeName);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error || new Error("IndexedDB open failed"));
      req.onblocked = () => reject(new Error("IndexedDB blocked"));
    });
  }

  async function withStore(mode, fn) {
    const db = await openDb();
    try {
      return await new Promise((resolve, reject) => {
        const tx = db.transaction(storeName, mode);
        let resultFn;
        try {
          resultFn = fn(tx.objectStore(storeName));
        } catch (err) {
          tx.abort();
          reject(err);
          return;
        }
        tx.oncomplete = () => resolve(typeof resultFn === "function" ? resultFn() : resultFn);
        tx.onabort = tx.onerror = () => reject(tx.error || new Error("IndexedDB transaction failed"));
      });
    } finally {
      db.close();
    }
  }

  /** 端末の保存場所から読んだ絵は、同じ場所へ書き直すと iPad・iPhone で中身が消える。先に中身をまるごと写しておく */
  async function solid(blob) {
    const data = await blob.arrayBuffer();
    if (!data.byteLength || data.byteLength !== blob.size) throw new Error("絵の中身が読めません");
    return new Blob([data], { type: blob.type });
  }

  function revokeUrl(url) {
    if (typeof url === "string" && url.startsWith("blob:")) {
      try {
        URL.revokeObjectURL(url);
      } catch {}
    }
  }

  function setCacheUrl(key, blob) {
    const old = urlCache.get(key);
    if (old) revokeUrl(old);
    if (blob instanceof Blob && blob.size > 0) {
      urlCache.set(key, URL.createObjectURL(blob));
    } else {
      urlCache.delete(key);
    }
  }

  function deleteCacheKey(key) {
    const old = urlCache.get(key);
    if (old) revokeUrl(old);
    urlCache.delete(key);
  }

  async function refreshCache() {
    try {
      const entries = await withStore("readonly", store => {
        const keysReq = store.getAllKeys();
        const valsReq = store.getAll();
        return () => keysReq.result.map((k, i) => [k, valsReq.result[i]]);
      });
      const next = new Map();
      for (const [key, value] of entries) {
        if (typeof key === "string" && value instanceof Blob && value.size > 0) {
          // 読めないときは一度だけ読み直す。それでもだめなら使わず、小さい控えの絵を出す
          let blob = value;
          try { if (!(await value.slice(0, 1).arrayBuffer()).byteLength) throw 0; }
          catch { try { blob = await solid(await withStore("readonly", store => { const req = store.get(key); return () => req.result; })); } catch { continue; } }
          next.set(key, URL.createObjectURL(blob));
        }
      }
      for (const old of urlCache.values()) revokeUrl(old);
      urlCache.clear();
      for (const [k, v] of next) urlCache.set(k, v);
      loaded = true;
      return true;
    } catch {
      loaded = true;
      return false;
    }
  }

  function ready(force = false) {
    if (force || !loadPromise) loadPromise = refreshCache();
    return loadPromise;
  }

  function url(id, slot = "still", index = 0) {
    if (!id) return "";
    const key = assetKey(id, slot, index);
    return urlCache.get(key) || "";
  }

  function setDraftUrls(map) {
    draftUrlMap = map instanceof Map ? map : new Map();
  }

  function clearDraftUrls() {
    draftUrlMap = new Map();
  }

  function lookupUrl(item, slot, index = 0, useDraft = false) {
    if (!item) return "";
    if (useDraft) {
      const dk = assetKey(item.id || "draft", slot, index);
      if (draftUrlMap.has(dk)) return draftUrlMap.get(dk);
      const plainKey = index === "anim" ? `${slot}/anim` : animSlots.includes(slot) ? `${slot}/${index}` : slot;
      if (draftUrlMap.has(plainKey)) return draftUrlMap.get(plainKey);
    }
    if (item.id) {
      const cached = url(item.id, slot, index);
      if (cached) return cached;
    }
    if (staticSlots.includes(slot) && valid(item[slot])) return item[slot];
    return "";
  }

  function thumbUrl(item) {
    if (!item) return "";
    if (validThumb(item.thumb)) return item.thumb;
    const cached = item.id ? url(item.id, "still") : "";
    if (cached) return cached;
    if (valid(item.still)) return item.still;
    return "";
  }

  async function saveAssets(id, writeBlobs, keepKeys) {
    if (!isId(id)) throw new Error("Invalid character ID");
    const prefix = id + "/";
    const keep = keepKeys instanceof Set ? keepKeys : new Set();
    const writes = writeBlobs instanceof Map ? [...writeBlobs.entries()] : Object.entries(writeBlobs || {});
    for (const w of writes) if (w[1] instanceof Blob) w[1] = await solid(w[1]);      // 読めない絵があれば、ここで止まる（保存場所には触らない）
    for (const [k] of writes) keep.add(k);

    const existingKeys = await withStore("readonly", store => {
      const req = store.getAllKeys();
      return () => req.result.filter(k => typeof k === "string" && k.startsWith(prefix));
    });
    const removeKeys = existingKeys.filter(k => !keep.has(k));

    await withStore("readwrite", store => {
      for (const k of removeKeys) store.delete(k);
      for (const [k, blob] of writes) {
        if (typeof k === "string" && k.startsWith(prefix) && blob instanceof Blob && blob.size > 0) {
          store.put(blob, k);
        }
      }
      return () => true;
    });

    for (const k of removeKeys) deleteCacheKey(k);
    for (const [k, blob] of writes) {
      if (typeof k === "string" && k.startsWith(prefix)) setCacheUrl(k, blob);
    }
  }

  async function deleteAssets(id) {
    if (!isId(id)) return;
    const prefix = id + "/";
    try {
      const existingKeys = await withStore("readonly", store => {
        const req = store.getAllKeys();
        return () => req.result.filter(k => typeof k === "string" && k.startsWith(prefix));
      });
      await withStore("readwrite", store => {
        for (const k of existingKeys) store.delete(k);
        return () => true;
      });
      for (const k of existingKeys) deleteCacheKey(k);
    } catch {
      for (const k of [...urlCache.keys()]) {
        if (k.startsWith(prefix)) deleteCacheKey(k);
      }
    }
  }

  async function getAssetBlob(id, slot, index = 0) {
    if (!isId(id)) return null;
    try {
      const key = assetKey(id, slot, index);
      let val = await withStore("readonly", store => {
        const req = store.get(key);
        return () => req.result;
      });
      if (val instanceof Blob) val = await solid(val);
      return val instanceof Blob ? val : null;
    } catch {
      return null;
    }
  }

  async function loadAssetBlobs(item) {
    const out = { still: null, happy: null, blink: null, sleep: null, idle: null, dance: null, wave: null };
    if (!item || !isId(item.id)) return out;
    if (item.slots) {
      for (const slot of staticSlots) {
        if (item.slots[slot]) out[slot] = await getAssetBlob(item.id, slot);
      }
      for (const slot of animSlots) {
        const spec = item.slots[slot];
        if (!spec) continue;
        if (spec.kind === "animated") {
          const blob = await getAssetBlob(item.id, slot, "anim");
          if (blob) out[slot] = { kind: "animated", blob };
        } else if (spec.kind === "frames") {
          const blobs = [];
          for (let i = 0; i < spec.count; i++) {
            const b = await getAssetBlob(item.id, slot, i);
            if (b) blobs.push(b);
          }
          if (blobs.length) out[slot] = { kind: "frames", blobs, ...(spec.fps ? { fps: spec.fps } : {}) };
        }
      }
    } else if (valid(item.still)) {
      out.still = dataUrlToBlob(item.still);
      if (valid(item.happy)) out.happy = dataUrlToBlob(item.happy);
      if (valid(item.blink)) out.blink = dataUrlToBlob(item.blink);
    }
    return out;
  }

  function dataUrlToBlob(dataUrl) {
    const match = /^data:(image\/(?:png|webp|gif|jpeg));base64,([A-Za-z0-9+/]+={0,2})$/.exec(dataUrl);
    if (!match) throw new Error("Invalid image data");
    const mime = match[1];
    const binary = atob(match[2]);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return new Blob([bytes], { type: mime });
  }

  // ---------- Image processing ----------
  function isAllowedFile(file) {
    if (!file || file.size <= 0 || file.size > maxInputBytes) return false;
    const type = String(file.type || "").toLowerCase();
    const name = String(file.name || "");
    if (type === "image/svg+xml" || /\.svgz?$/i.test(name)) return false;
    if (/^image\/(png|jpe?g|webp|gif|avif|heic|heif)$/.test(type)) return true;
    if ((type === "" || type === "image/jpg" || type === "application/octet-stream") &&
        /\.(png|jpe?g|webp|gif|avif|heic|heif)$/i.test(name)) return true;
    return false;
  }

  function colorDistance(a, b) {
    return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  }

  function pickBackgroundColor(px, width, height) {
    const coords = [0, width - 1, (height - 1) * width, height * width - 1].map(i => i * 4);
    if (coords.some(i => px[i + 3] < 250)) return null; // もともと透過している絵
    const colors = coords.map(i => [px[i], px[i + 1], px[i + 2]]);
    const avgOf = idxs => [0, 1, 2].map(c => idxs.reduce((sum, idx) => sum + colors[idx][c], 0) / idxs.length);
    const maxSpread = (idxs, center) => Math.max(...idxs.map(idx => colorDistance(colors[idx], center)));

    // 4隅すべてが近い背景色なら優先採用
    const allAvg = avgOf([0, 1, 2, 3]);
    if (maxSpread([0, 1, 2, 3], allAvg) <= 36) return allAvg;

    // 1隅に軽い影があっても動くよう、3隅以上が距離36以内のクラスタを許容
    const triples = [
      [0, 1, 2],
      [0, 1, 3],
      [0, 2, 3],
      [1, 2, 3],
    ];
    let best = null;
    let bestSpread = Infinity;
    for (const tri of triples) {
      const center = avgOf(tri);
      const spread = maxSpread(tri, center);
      if (spread <= 36 && spread < bestSpread) {
        best = center;
        bestSpread = spread;
      }
    }
    return best;
  }

  // 外側からつながっている背景だけを消す（白目や白い服など、線で囲まれた内側の白は残る）
  function clearBackground(ctx, width, height) {
    const picture = ctx.getImageData(0, 0, width, height);
    const px = picture.data;
    const back = pickBackgroundColor(px, width, height);
    if (!back) return;
    const distance = i => Math.hypot(px[i * 4] - back[0], px[i * 4 + 1] - back[1], px[i * 4 + 2] - back[2]);
    const gone = new Uint8Array(width * height);
    const queue = [];
    const visit = i => {
      if (!gone[i] && distance(i) < 36) {
        gone[i] = 1;
        queue.push(i);
      }
    };
    const around = (i, use) => {
      const x = i % width;
      if (x) use(i - 1);
      if (x < width - 1) use(i + 1);
      if (i >= width) use(i - width);
      if (i < width * (height - 1)) use(i + width);
    };
    for (let x = 0; x < width; x++) {
      visit(x);
      visit((height - 1) * width + x);
    }
    for (let y = 0; y < height; y++) {
      visit(y * width);
      visit(y * width + width - 1);
    }
    while (queue.length) around(queue.pop(), visit);
    // 輪郭に残る背景色のにじみをやわらげる
    const fringe = new Map();
    gone.forEach((out, i) => {
      if (out) around(i, j => { if (!gone[j]) fringe.set(j, distance(j)); });
    });
    for (const [i, d] of fringe) px[i * 4 + 3] *= Math.min(1, d / 110);
    gone.forEach((out, i) => {
      if (out) px[i * 4 + 3] = 0;
    });
    ctx.putImageData(picture, 0, 0);
  }

  function bounds(ctx, width, height) {
    const px = ctx.getImageData(0, 0, width, height).data;
    let left = width;
    let top = height;
    let right = -1;
    let bottom = -1;
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        if (px[(y * width + x) * 4 + 3] < 24) continue;
        left = Math.min(left, x);
        right = Math.max(right, x);
        top = Math.min(top, y);
        bottom = Math.max(bottom, y);
      }
    }
    return right < 0 ? null : { left, top, width: right - left + 1, height: bottom - top + 1, right, bottom };
  }

  async function decodeSource(file) {
    const urlStr = URL.createObjectURL(file);
    try {
      const source = new Image();
      source.src = urlStr;
      await source.decode();
      if (!source.naturalWidth || !source.naturalHeight) {
        throw new Error("画像を開けなかったよ。別の画像を選んでね。");
      }
      return source;
    } finally {
      URL.revokeObjectURL(urlStr);
    }
  }

  async function read(file, clear) {
    if (!isAllowedFile(file)) {
      throw new Error("16MBまでの写真や画像を選んでね。");
    }
    const urlStr = URL.createObjectURL(file);
    try {
      const source = new Image();
      source.src = urlStr;
      await source.decode();
      const scale = Math.min(1, edge / Math.max(source.naturalWidth, source.naturalHeight));
      const c = canvas(
        Math.max(1, Math.round(source.naturalWidth * scale)),
        Math.max(1, Math.round(source.naturalHeight * scale))
      );
      const ctx = c.getContext("2d", { willReadFrequently: true });
      ctx.drawImage(source, 0, 0, c.width, c.height);
      if (clear) clearBackground(ctx, c.width, c.height);
      const box = bounds(ctx, c.width, c.height);
      if (!box) throw new Error("絵が見つからなかったよ。別の画像を選んでね。");
      return { c, box, aspect: source.naturalWidth / source.naturalHeight };
    } finally {
      URL.revokeObjectURL(urlStr);
    }
  }

  function canvasToBlob(c, type, quality) {
    return new Promise(resolve => {
      c.toBlob(blob => resolve(blob), type, quality);
    });
  }

  async function encodeBlob(c) {
    for (const quality of [0.9, 0.75, 0.55]) {
      const blob = await canvasToBlob(c, "image/webp", quality);
      if (blob && blob.type === "image/webp" && blob.size > 0 && blob.size <= maxBlobBytes) return blob;
    }
    const png = await canvasToBlob(c, "image/png");
    if (png && png.size > 0 && png.size <= maxBlobBytes) return png;
    throw new Error("絵が大きすぎたみたい。別の画像を選んでね。");
  }

  function makeThumbFromCanvas(srcCanvas) {
    const scale = Math.min(1, thumbEdge / Math.max(srcCanvas.width, srcCanvas.height));
    const tc = canvas(
      Math.max(1, Math.round(srcCanvas.width * scale)),
      Math.max(1, Math.round(srcCanvas.height * scale))
    );
    tc.getContext("2d").drawImage(srcCanvas, 0, 0, tc.width, tc.height);
    for (const q of [0.8, 0.6, 0.4]) {
      const data = tc.toDataURL("image/webp", q);
      if (validThumb(data)) return data;
    }
    const png = tc.toDataURL("image/png");
    return validThumb(png) ? png : "";
  }

  async function makeThumbFromBlob(blob) {
    const source = await decodeSource(blob);
    const scale = Math.min(1, thumbEdge / Math.max(source.naturalWidth, source.naturalHeight));
    const tc = canvas(
      Math.max(1, Math.round(source.naturalWidth * scale)),
      Math.max(1, Math.round(source.naturalHeight * scale))
    );
    tc.getContext("2d").drawImage(source, 0, 0, tc.width, tc.height);
    return makeThumbFromCanvas(tc);
  }

  async function still(file, clear) {
    const { c, box, aspect } = await read(file, clear);
    const scale = Math.min(1, outEdge / Math.max(box.width, box.height));
    const out = canvas(
      Math.max(1, Math.round(box.width * scale)),
      Math.max(1, Math.round(box.height * scale))
    );
    out.getContext("2d").drawImage(c, box.left, box.top, box.width, box.height, 0, 0, out.width, out.height);
    const blob = await encodeBlob(out);
    const thumb = makeThumbFromCanvas(out);
    return {
      blob,
      thumb,
      width: out.width,
      height: out.height,
      ratio: out.width / out.height,
      frame: {
        x: box.left / c.width,
        y: box.top / c.height,
        w: box.width / c.width,
        h: box.height / c.height,
        aspect,
      },
    };
  }

  async function getBaseDimensions(base) {
    if (Number.isFinite(base?.width) && Number.isFinite(base?.height) && base.width > 0 && base.height > 0) {
      return { width: base.width, height: base.height };
    }
    const src = base?.blob instanceof Blob ? base.blob : null;
    if (src) {
      const img = await decodeSource(src);
      return { width: img.naturalWidth, height: img.naturalHeight };
    }
    const urlStr = typeof base?.url === "string" && base.url ? base.url : valid(base?.still) ? base.still : "";
    if (urlStr) {
      const img = new Image();
      img.src = urlStr;
      await img.decode();
      return { width: img.naturalWidth, height: img.naturalHeight };
    }
    throw new Error("先にふつうの絵を選んでね。");
  }

  // 差分の絵は、ふつうの絵と同じ位置・大きさに重ねる。元の画像の縦横比が同じなら同じ場所を切り出し、違えば足元をそろえる
  async function pose(file, clear, base) {
    const { c, box, aspect } = await read(file, clear);
    const dims = await getBaseDimensions(base);
    const out = canvas(dims.width, dims.height);
    const ctx = out.getContext("2d");
    const frame = base?.frame;
    if (frame && Math.abs(frame.aspect / aspect - 1) < 0.01) {
      ctx.drawImage(
        c,
        frame.x * c.width,
        frame.y * c.height,
        frame.w * c.width,
        frame.h * c.height,
        0,
        0,
        out.width,
        out.height
      );
    } else {
      const scale = Math.min(out.width / box.width, out.height / box.height);
      const width = box.width * scale;
      const height = box.height * scale;
      ctx.drawImage(c, box.left, box.top, box.width, box.height, (out.width - width) / 2, out.height - height, width, height);
    }
    return encodeBlob(out);
  }

  // ---------- Animated WebP / GIF detection ----------
  function isAnimatedWebP(bytes) {
    if (bytes.length < 16) return false;
    const str = (off, len) => String.fromCharCode(...bytes.slice(off, off + len));
    if (str(0, 4) !== "RIFF" || str(8, 4) !== "WEBP") return false;
    let off = 12;
    while (off + 8 <= bytes.length) {
      const fourcc = str(off, 4);
      const size = bytes[off + 4] | (bytes[off + 5] << 8) | (bytes[off + 6] << 16) | (bytes[off + 7] << 24);
      if (fourcc === "ANIM") return true;
      if (fourcc === "VP8X" && off + 9 <= bytes.length && (bytes[off + 8] & 0x02) !== 0) return true;
      if (size < 0) break;
      off += 8 + size + (size & 1);
    }
    return false;
  }

  function isAnimatedGif(bytes) {
    if (bytes.length < 14) return false;
    const head = String.fromCharCode(...bytes.slice(0, 6));
    if (head !== "GIF87a" && head !== "GIF89a") return false;
    const packed = bytes[10];
    let off = 13;
    if (packed & 0x80) off += 3 * (1 << ((packed & 0x07) + 1));
    let frames = 0;
    const skipSubBlocks = () => {
      while (off < bytes.length) {
        const len = bytes[off++];
        if (len === 0) break;
        off += len;
      }
    };
    while (off < bytes.length) {
      const block = bytes[off++];
      if (block === 0x3b) break; // trailer
      if (block === 0x21) {
        if (off >= bytes.length) break;
        off++; // extension label
        skipSubBlocks();
      } else if (block === 0x2c) {
        frames++;
        if (frames >= 2) return true;
        if (off + 9 > bytes.length) break;
        const imgPacked = bytes[off + 8];
        off += 9;
        if (imgPacked & 0x80) off += 3 * (1 << ((imgPacked & 0x07) + 1));
        off++; // LZW min code size
        skipSubBlocks();
      } else {
        break;
      }
    }
    return false;
  }

  async function detectAnimated(blob, name = "") {
    const ext = String(name).toLowerCase();
    const type = String(blob.type || "").toLowerCase();
    if (!type.includes("webp") && !type.includes("gif") && !/\.(webp|gif)$/.test(ext)) return null;
    const buf = new Uint8Array(await blob.slice(0, Math.min(blob.size, maxAnimBytes)).arrayBuffer());
    if (isAnimatedWebP(buf)) return "image/webp";
    if (isAnimatedGif(buf)) return "image/gif";
    return null;
  }

  async function animFile(file, clear, base) {
    if (!isAllowedFile(file)) throw new Error("16MBまでの画像を選んでね。");
    const animMime = await detectAnimated(file, file.name);
    if (animMime) {
      if (file.size > maxAnimBytes) {
        throw new Error("アニメ画像は2.5MBまでにしてね。");
      }
      const raw = file.type === animMime ? file : new Blob([await file.arrayBuffer()], { type: animMime });
      return { kind: "animated", blob: raw };
    }
    const blob = await pose(file, clear, base);
    return { kind: "frames", blobs: [blob] };
  }

  // ---------- 0.3.23 -> 0.3.24 legacy migration ----------
  async function migrateLegacy(list) {
    let changed = false;
    const out = [];
    for (const item of Array.isArray(list) ? list : []) {
      if (!isLegacy(item)) {
        out.push(item);
        continue;
      }
      try {
        const stillBlob = dataUrlToBlob(item.still);
        const writes = new Map([[assetKey(item.id, "still"), stillBlob]]);
        let hasHappy = false;
        let hasBlink = false;
        if (valid(item.happy)) {
          writes.set(assetKey(item.id, "happy"), dataUrlToBlob(item.happy));
          hasHappy = true;
        }
        if (valid(item.blink)) {
          writes.set(assetKey(item.id, "blink"), dataUrlToBlob(item.blink));
          hasBlink = true;
        }
        const thumb = await makeThumbFromBlob(stillBlob).catch(() => "");
        await saveAssets(item.id, writes, new Set(writes.keys()));
        changed = true;
        out.push({
          id: item.id,
          name: item.name,
          call: item.call || "",
          mode: "simple",
          move: Object.hasOwn(moves, item.move) ? item.move : "puni",
          scale: clampScale(item.scale),
          fps: clampFps(item.fps),
          ratio: item.ratio > 0.1 && item.ratio < 10 ? item.ratio : 1,
          frame: normalizeFrame(item.frame),
          thumb,
          slots: {
            still: true,
            happy: hasHappy,
            blink: hasBlink,
            sleep: false,
            idle: null,
            dance: null,
            wave: null,
          },
        });
      } catch {
        // IDB 移行に失敗した場合は旧 dataURL を残して安全にフォールバックする
        out.push(item);
      }
    }
    return { changed, list: normalize(out) };
  }

  // ---------- Pack filename mapping ----------
  const extRe = "(?:png|webp|jpe?g|gif|avif)";
  const staticMap = [
    ["still", new RegExp(`^(?:still|normal|base)\\.${extRe}$`, "i")],
    ["happy", new RegExp(`^(?:happy|smile|joy)\\.${extRe}$`, "i")],
    ["blink", new RegExp(`^(?:blink|close|closed)\\.${extRe}$`, "i")],
    ["sleep", new RegExp(`^(?:sleep|rest|sleeping)\\.${extRe}$`, "i")],
  ];
  const frameRe = new RegExp(`^(dance|wave|idle)[_-]?(\\d+)\\.${extRe}$`, "i");
  const singleAnimRe = new RegExp(`^(dance|wave|idle)\\.${extRe}$`, "i");

  function mimeFromName(name) {
    const lower = String(name || "").toLowerCase();
    if (lower.endsWith(".png")) return "image/png";
    if (lower.endsWith(".webp")) return "image/webp";
    if (lower.endsWith(".gif")) return "image/gif";
    if (lower.endsWith(".avif")) return "image/avif";
    if (lower.endsWith(".heic")) return "image/heic";
    if (lower.endsWith(".heif")) return "image/heif";
    if (/\.jpe?g$/.test(lower)) return "image/jpeg";
    return "application/octet-stream";
  }

  function classifyFileName(name) {
    const base = String(name || "").split("/").at(-1);
    if (!base) return null;
    if (base.toLowerCase() === "character.json") return { kind: "meta", name: base };
    for (const [slot, re] of staticMap) {
      if (re.test(base)) return { kind: "static", slot, name: base };
    }
    const fm = frameRe.exec(base);
    if (fm) return { kind: "frame", slot: fm[1].toLowerCase(), num: Number(fm[2]), name: base };
    const sm = singleAnimRe.exec(base);
    if (sm) return { kind: "singleAnim", slot: sm[1].toLowerCase(), name: base };
    return null;
  }

  function sanitizeMeta(raw) {
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
    const out = {};
    if (typeof raw.name === "string") {
      const n = text(raw.name, 14);
      if (n) out.name = n;
    }
    if (typeof raw.call === "string") out.call = text(raw.call, 14);
    if (typeof raw.move === "string" && Object.hasOwn(moves, raw.move)) out.move = raw.move;
    if (Number.isFinite(Number(raw.scale))) out.scale = clampScale(raw.scale);
    if (Number.isFinite(Number(raw.fps))) out.fps = clampFps(raw.fps);
    if (typeof raw.clearBackground === "boolean") out.clearBackground = raw.clearBackground;
    return out;
  }

  // ---------- ZIP pack reader (pure JS, no dependencies) ----------
  async function extractZipEntries(archive) {
    if (!archive || archive.size === 0 || archive.size > maxZipBytes) {
      throw new Error("20MBまでのZIPパックを選んでね。");
    }
    const endStart = Math.max(0, archive.size - 65557);
    const end = new DataView(await archive.slice(endStart).arrayBuffer());
    let footer = end.byteLength - 22;
    while (
      footer >= 0 &&
      (end.getUint32(footer, true) !== 0x06054b50 ||
        footer + 22 + end.getUint16(footer + 20, true) !== end.byteLength)
    ) {
      footer--;
    }
    if (footer < 0 || end.getUint32(footer + 4, true) !== 0) {
      throw new Error("ZIPファイルを開けなかったよ。");
    }
    const count = end.getUint16(footer + 10, true);
    const length = end.getUint32(footer + 12, true);
    const offset = end.getUint32(footer + 16, true);
    if (offset + length > endStart + footer || length > 1048576) {
      throw new Error("ZIPの目次がこわれているみたい。");
    }
    const directory = new DataView(await archive.slice(offset, offset + length).arrayBuffer());
    const decoder = new TextDecoder();
    const entries = [];
    let cursor = 0;
    let unpacked = 0;
    for (let i = 0; i < count; i++) {
      if (cursor + 46 > length || directory.getUint32(cursor, true) !== 0x02014b50) {
        throw new Error("ZIPの中身を読めなかったよ。");
      }
      const flags = directory.getUint16(cursor + 8, true);
      const method = directory.getUint16(cursor + 10, true);
      const compressed = directory.getUint32(cursor + 20, true);
      const size = directory.getUint32(cursor + 24, true);
      const nameLength = directory.getUint16(cursor + 28, true);
      const extraLength = directory.getUint16(cursor + 30, true);
      const commentLength = directory.getUint16(cursor + 32, true);
      const header = directory.getUint32(cursor + 42, true);
      const nameStart = cursor + 46;
      cursor = nameStart + nameLength + extraLength + commentLength;
      if (cursor > length) throw new Error("ZIPのファイル名がこわれているみたい。");

      const path = decoder.decode(new Uint8Array(directory.buffer, nameStart, nameLength));
      if (!path || path.endsWith("/")) continue;
      if (path.startsWith("/") || path.includes("\\") || path.split("/").includes("..")) {
        throw new Error("安全ではないパスを含むZIPは読み込めないよ。");
      }
      const parts = path.split("/");
      const base = parts.at(-1);
      if (parts[0] === "__MACOSX" || base.startsWith(".") || parts.length > 3) continue;

      const info = classifyFileName(base);
      if (!info) continue;
      if (entries.length >= maxZipEntries) {
        throw new Error("ZIPの中のファイルが多すぎるよ（64個まで）。");
      }
      if (flags & 1) {
        throw new Error("パスワード付きZIPは読み込めないよ。");
      }
      if (info.kind === "meta" && size > maxMetaJsonBytes) {
        throw new Error("character.json が大きすぎるよ。");
      }
      unpacked += size;
      if (unpacked > maxZipUnpacked || header + 30 > offset || size === 0) {
        throw new Error("ZIPを展開できなかったよ。");
      }
      const local = new DataView(await archive.slice(header, header + 30).arrayBuffer());
      if (local.getUint32(0, true) !== 0x04034b50) {
        throw new Error("ZIPのヘッダーがこわれているみたい。");
      }
      const start = header + 30 + local.getUint16(26, true) + local.getUint16(28, true);
      if (start + compressed > offset) {
        throw new Error("ZIPのデータ位置がこわれているみたい。");
      }
      let blob = archive.slice(start, start + compressed);
      if (method === 8) {
        if (typeof DecompressionStream !== "function") {
          throw new Error("この端末では圧縮ZIPを開けなかったよ。");
        }
        let remaining = size;
        const limiter = new TransformStream({
          transform(chunk, controller) {
            remaining -= chunk.byteLength;
            if (remaining < 0) throw new Error("ZIPのファイルサイズが不正だよ。");
            controller.enqueue(chunk);
          },
        });
        blob = await new Response(
          blob.stream().pipeThrough(new DecompressionStream("deflate-raw")).pipeThrough(limiter)
        ).blob();
      } else if (method !== 0) {
        throw new Error("対応していない圧縮形式のZIPだよ。");
      }
      if (blob.size !== size) throw new Error("ZIPの展開サイズが合わなかったよ。");
      const type = info.kind === "meta" ? "application/json" : mimeFromName(base);
      entries.push({ info, file: new File([blob], base, { type }) });
    }
    return entries;
  }

  async function processMappedFiles(mapped, clear, existingBase, missingStillMessage) {
    let meta = {};
    const statics = {};
    const frames = { idle: [], dance: [], wave: [] };
    const singleAnims = {};

    for (const { info, file } of mapped) {
      if (info.kind === "meta") {
        try {
          const parsed = JSON.parse(await file.text());
          meta = sanitizeMeta(parsed);
        } catch {
          // 不正な character.json は無視して画像のみ取り込む
        }
      } else if (info.kind === "static") {
        statics[info.slot] = file;
      } else if (info.kind === "frame") {
        frames[info.slot].push({ num: info.num, file });
      } else if (info.kind === "singleAnim") {
        singleAnims[info.slot] = file;
      }
    }

    const useClear = typeof meta.clearBackground === "boolean" ? meta.clearBackground : clear;
    for (const slot of animSlots) {
      frames[slot].sort((a, b) => a.num - b.num || a.file.name.localeCompare(b.file.name, "ja", { numeric: true }));
      if (frames[slot].length > maxFrames) frames[slot] = frames[slot].slice(0, maxFrames);
    }

    let base = null;
    const assets = {};
    let stillSourceFile = statics.still || null;
    if (!stillSourceFile && frames.idle.length > 0) {
      stillSourceFile = frames.idle[0].file;
    }

    if (stillSourceFile) {
      const processed = await still(stillSourceFile, useClear);
      base = processed;
      assets.still = processed.blob;
    } else if (existingBase) {
      base = existingBase;
    } else {
      throw new Error(missingStillMessage);
    }

    for (const slot of ["happy", "blink", "sleep"]) {
      if (statics[slot]) assets[slot] = await pose(statics[slot], useClear, base);
    }

    for (const slot of animSlots) {
      if (frames[slot].length > 0) {
        const blobs = [];
        for (const f of frames[slot]) {
          blobs.push(await pose(f.file, useClear, base));
        }
        assets[slot] = { kind: "frames", blobs };
      } else if (singleAnims[slot]) {
        assets[slot] = await animFile(singleAnims[slot], useClear, base);
      }
    }

    return {
      meta,
      base: stillSourceFile ? base : null,
      assets,
      clearApplied: useClear,
      note: "",
    };
  }

  async function readZip(archive, clear = true) {
    const entries = await extractZipEntries(archive);
    if (!entries.length) {
      throw new Error("ZIPの中に still.png（ふつうの絵）が見つからなかったよ。");
    }
    return processMappedFiles(
      entries,
      clear,
      null,
      "ZIPの中に still.png（ふつうの絵）が見つからなかったよ。"
    );
  }

  async function readMultiple(fileList, clear = true, existingBase = null) {
    const files = [...(fileList || [])].filter(Boolean);
    if (!files.length) throw new Error("画像を選んでね。");
    const mapped = [];
    for (const file of files) {
      const info = classifyFileName(file.name);
      if (info) {
        if (info.kind !== "meta" && !isAllowedFile(file)) {
          throw new Error("16MBまでの画像を選んでね。");
        }
        mapped.push({ info, file });
      }
    }
    if (mapped.length > 0) {
      return processMappedFiles(
        mapped,
        clear,
        existingBase,
        "ふつうの絵（still.png など）を一緒に選んでね。"
      );
    }

    // 規則に一致するファイル名が無い場合は、名前順で最大4枚を順番に仮割り当てする
    const validFiles = files.filter(isAllowedFile);
    if (!validFiles.length) throw new Error("16MBまでの画像を選んでね。");
    validFiles.sort((a, b) => a.name.localeCompare(b.name, "ja", { numeric: true }));
    const assigned = validFiles.slice(0, 4).map((file, idx) => ({
      info: { kind: "static", slot: staticSlots[idx], name: file.name },
      file,
    }));
    const result = await processMappedFiles(
      assigned,
      clear,
      null,
      "画像を開けなかったよ。"
    );
    result.note = "ファイル名から役割が分からなかったので順番に入れたよ。違っていたら下の枠で入れ替えてね。";
    return result;
  }

  // ---------- 2x2 Grid splitter ----------
  async function readGrid2x2(file, clear = true) {
    if (!isAllowedFile(file)) {
      throw new Error("16MBまでの4マス画像を選んでね。");
    }
    const source = await decodeSource(file);
    const cellSrcW = source.naturalWidth / 2;
    const cellSrcH = source.naturalHeight / 2;
    const marginX = cellSrcW * 0.03;
    const marginY = cellSrcH * 0.03;
    const cropW = Math.max(1, cellSrcW - marginX * 2);
    const cropH = Math.max(1, cellSrcH - marginY * 2);
    const scale = Math.min(1, edge / Math.max(cropW, cropH));
    const workW = Math.max(1, Math.round(cropW * scale));
    const workH = Math.max(1, Math.round(cropH * scale));

    const order = [
      ["still", 0, 0],
      ["happy", 1, 0],
      ["blink", 0, 1],
      ["extra", 1, 1],
    ];
    const cells = [];
    for (const [slot, col, row] of order) {
      const c = canvas(workW, workH);
      const ctx = c.getContext("2d", { willReadFrequently: true });
      ctx.drawImage(
        source,
        col * cellSrcW + marginX,
        row * cellSrcH + marginY,
        cropW,
        cropH,
        0,
        0,
        workW,
        workH
      );
      if (clear) clearBackground(ctx, workW, workH);
      const box = bounds(ctx, workW, workH);
      cells.push({ slot, c, box });
    }

    const stillCell = cells.find(x => x.slot === "still");
    if (!stillCell?.box) {
      throw new Error("左上のマスに絵が見つからなかったよ。別の画像を選んでね。");
    }

    const nonEmpty = cells.filter(x => x.box);
    const maxW = Math.max(...nonEmpty.map(x => x.box.width));
    const maxH = Math.max(...nonEmpty.map(x => x.box.height));
    const fit = Math.min(1, outEdge / Math.max(maxW, maxH));
    const outW = Math.max(1, Math.round(maxW * fit));
    const outH = Math.max(1, Math.round(maxH * fit));

    const assets = {};
    let thumb = "";
    for (const { slot, c, box } of cells) {
      if (!box) continue;
      const out = canvas(outW, outH);
      const ctx = out.getContext("2d");
      const dw = Math.max(1, Math.round(box.width * fit));
      const dh = Math.max(1, Math.round(box.height * fit));
      // 4セルすべて同一キャンバス・水平中央・足元揃え
      const dx = (outW - dw) / 2;
      const dy = outH - dh;
      ctx.drawImage(c, box.left, box.top, box.width, box.height, dx, dy, dw, dh);
      assets[slot] = await encodeBlob(out);
      if (slot === "still") thumb = makeThumbFromCanvas(out);
    }

    return {
      still: assets.still,
      happy: assets.happy || null,
      blink: assets.blink || null,
      extra: assets.extra || null,
      thumb,
      width: outW,
      height: outH,
      ratio: outW / outH,
      frame: null,
    };
  }

  // ---------- Voice fuzzy matching ----------
  // 長音符「ー」は「ヤッホー」などの検出に必要なため除去しない
  const sound = value =>
    String(value || "")
      .normalize("NFKC")
      .replace(/[\s、。！？!?,.・「」『』()（）~〜]/g, "")
      .replace(/[ぁ-ゖ]/g, c => String.fromCharCode(c.charCodeAt(0) + 0x60))
      .toUpperCase();

  function levenshtein(a, b) {
    const m = a.length;
    const n = b.length;
    if (m === 0) return n;
    if (n === 0) return m;
    let prev = Array.from({ length: n + 1 }, (_, j) => j);
    let curr = new Array(n + 1);
    for (let i = 1; i <= m; i++) {
      curr[0] = i;
      const ca = a.charAt(i - 1);
      for (let j = 1; j <= n; j++) {
        const cost = ca === b.charAt(j - 1) ? 0 : 1;
        curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
      }
      const tmp = prev;
      prev = curr;
      curr = tmp;
    }
    return prev[n];
  }

  function matchesCall(target, word) {
    if (!target || word.length < 2) return false;
    if (target.includes(word)) return true;
    if (word.length < 3) return false;
    if (word.length === 3 && target.length > 10) return false;
    if (levenshtein(target, word) <= 1) return true;
    const minLen = Math.max(2, word.length - 1);
    const maxLen = word.length + 1;
    for (let len = minLen; len <= maxLen; len++) {
      if (len > target.length) continue;
      for (let i = 0; i + len <= target.length; i++) {
        if (levenshtein(target.slice(i, i + len), word) <= 1) return true;
      }
    }
    return false;
  }

  function heard(words, list, kana = "") {
    const targets = [sound(words), sound(kana)].filter(Boolean);
    if (!targets.length) return null;
    const combined = targets.join(" ");
    const item = (Array.isArray(list) ? list : []).find(({ call, name }) => {
      const word = sound(call || name);
      return word.length >= 2 && targets.some(t => matchesCall(t, word));
    });
    if (!item) return null;
    const dance = /オドッテ|オドレ|踊ッテ|ダンス|ダンシング/.test(combined);
    const wave = /バイバイ|バィバィ|テオ|手ヲ|オハヨ|コンニチハ|オツカレ|ヤッホー/.test(combined);
    return { id: item.id, action: dance ? "dance" : wave ? "wave" : "greet" };
  }

  // ---------- Sprite rendering & shared frame timer ----------
  function slotInfo(item, slot) {
    if (!item) return null;
    if (item.slots) return item.slots[slot] || null;
    return staticSlots.includes(slot) && valid(item[slot]);
  }

  function badge(item) {
    if (!item) return "かんたん";
    const s = item.slots || {};
    const count = ["still", "happy", "blink"].filter(k => item.slots ? s[k] : valid(item[k])).length;
    if (item.mode === "pack") {
      if (s.dance) return "こだわりパック・ダンス付";
      if (s.wave) return "こだわりパック・手ふり付";
      return "こだわりパック";
    }
    return count > 0 ? `かんたん・${count}枚` : "かんたん";
  }

  function sprite(item, alt = "", opts = {}) {
    const opt = typeof opts === "boolean" ? { resting: opts } : opts || {};
    const resting = Boolean(opt.resting);
    const useDraft = Boolean(opt.draft);
    const motion = opt.motion || "";
    const previewPose = opt.previewPose || "";

    const stillSrc = lookupUrl(item, "still", 0, useDraft) || thumbUrl(item);
    const happySrc = slotInfo(item, "happy") ? lookupUrl(item, "happy", 0, useDraft) : "";
    const blinkSrc = slotInfo(item, "blink") ? lookupUrl(item, "blink", 0, useDraft) : "";
    const sleepSrc = slotInfo(item, "sleep") ? lookupUrl(item, "sleep", 0, useDraft) : "";

    let bodySrc = stillSrc;
    let isResting = resting;
    let isPlaying = false;
    let animHtml = "";
    let showBlink = Boolean(blinkSrc && !resting && !previewPose);
    let showHappy = Boolean(happySrc && !resting && !previewPose);

    if (previewPose === "blink" && blinkSrc) {
      bodySrc = blinkSrc;
      isResting = false;
      showBlink = false;
      showHappy = false;
    } else if (previewPose === "sleep" || resting) {
      bodySrc = sleepSrc || blinkSrc || stillSrc;
      isResting = true;
      showBlink = false;
      showHappy = false;
    } else if (previewPose === "happy" && happySrc) {
      bodySrc = happySrc;
      showBlink = false;
      showHappy = false;
    } else {
      const targetAnimSlot = motion === "dance" || motion === "wave" ? motion : "idle";
      const animSpec = slotInfo(item, targetAnimSlot);
      if (animSpec && (targetAnimSlot !== "idle" || (!resting && !previewPose))) {
        const isIdle = targetAnimSlot === "idle";
        const fps = clampFps(animSpec.fps || item.fps);
        const keyBase = useDraft ? `draft:${targetAnimSlot}` : `${item.id}:${targetAnimSlot}`;
        if (animSpec.kind === "animated") {
          const animSrc = lookupUrl(item, targetAnimSlot, "anim", useDraft);
          if (animSrc) {
            isPlaying = true;
            animHtml = `<img class="my-anim-frame${isIdle ? " my-idle-frame" : ""}" src="${escAttr(animSrc)}" alt="${escAttr(alt)}" data-my-anim-kind="animated" data-my-slot="${targetAnimSlot}">`;
          }
        } else if (animSpec.kind === "frames" && animSpec.count >= 1) {
          const firstSrc = lookupUrl(item, targetAnimSlot, 0, useDraft);
          if (firstSrc) {
            isPlaying = true;
            const multi = animSpec.count > 1;
            animHtml = `<img class="my-anim-frame${isIdle ? " my-idle-frame" : ""}" src="${escAttr(firstSrc)}" alt="${escAttr(alt)}" data-my-anim-kind="frames" data-my-slot="${targetAnimSlot}"${multi ? ` data-my-anim-key="${escAttr(keyBase)}" data-my-fps="${fps}" data-my-count="${animSpec.count}" data-frame="0"` : ""}>`;
          }
        }
      }
    }

    const scale = clampScale(item.scale);
    const ratio = item.ratio > 0.1 && item.ratio < 10 ? item.ratio : 1;
    const width = Math.min(125, Math.round(118 * ratio * scale));
    const classes = [
      "mikke-sprite",
      "my-sprite",
      isResting ? "my-resting" : "",
      isPlaying ? "is-playing" : "",
      isPlaying && !motion && !previewPose ? "is-idle-playing" : "",
    ]
      .filter(Boolean)
      .join(" ");
    const move = Object.hasOwn(moves, item.move) ? item.move : "puni";
    const idleAttr = isPlaying && !motion && !previewPose ? ` data-my-idle="true"` : "";

    return `<span class="${classes}" data-move="${move}" style="width:${width}%;--my-scale:${scale}"${idleAttr}><span class="my-motion">
      <img class="mikke-body" src="${escAttr(bodySrc)}" alt="${escAttr(alt)}">
      ${showBlink ? `<img class="mikke-expression mikke-blink" src="${escAttr(blinkSrc)}" alt="">` : ""}
      ${showHappy ? `<img class="mikke-expression mikke-reaction" src="${escAttr(happySrc)}" alt="">` : ""}
      ${animHtml}
    </span></span>`;
  }

  let animTimer = 0;
  let animTick = 0;
  const reducedMotion = () =>
    typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;

  function resolveAnimFrameUrl(keyBase, index) {
    if (keyBase.startsWith("draft:")) {
      const slot = keyBase.slice(6);
      return draftUrlMap.get(`${slot}/${index}`) || "";
    }
    const [id, slot] = keyBase.split(":");
    return url(id, slot, index);
  }

  function stepAnimations() {
    if (document.hidden || reducedMotion()) {
      stopAnimations();
      return;
    }
    const nodes = document.querySelectorAll(".my-anim-frame[data-my-anim-key]");
    if (!nodes.length) {
      stopAnimations();
      return;
    }
    const now = performance.now();
    for (const node of nodes) {
      const keyBase = node.dataset.myAnimKey;
      const count = Number(node.dataset.myCount) || 1;
      const fps = clampFps(node.dataset.myFps);
      if (count <= 1) continue;
      const idx = Math.floor((now * fps) / 1000) % count;
      if (String(idx) !== node.dataset.frame) {
        const nextUrl = resolveAnimFrameUrl(keyBase, idx);
        if (nextUrl) {
          node.src = nextUrl;
          node.dataset.frame = String(idx);
        }
      }
    }
    animTick++;
  }

  function stopAnimations() {
    if (animTimer) {
      clearInterval(animTimer);
      animTimer = 0;
    }
  }

  function syncAnimations() {
    if (document.hidden || reducedMotion()) {
      stopAnimations();
      return;
    }
    const nodes = document.querySelectorAll(".my-anim-frame[data-my-anim-key]");
    if (!nodes.length) {
      stopAnimations();
      return;
    }
    if (!animTimer) {
      animTimer = setInterval(stepAnimations, 50);
    }
  }

  return {
    limit,
    maxFrames,
    maxAnimBytes,
    maxBlobBytes,
    moves,
    poses,
    staticSlots,
    animSlots,
    slotLabels,
    prompt,
    isId,
    isLegacy,
    valid,
    validThumb,
    normalize,
    newId,
    clampScale,
    clampFps,
    ready,
    isLoaded: () => loaded,
    assetKey,
    url,
    thumbUrl,
    setDraftUrls,
    clearDraftUrls,
    saveAssets,
    deleteAssets,
    getAssetBlob,
    loadAssetBlobs,
    still,
    pose,
    animFile,
    readZip,
    readMultiple,
    readGrid2x2,
    migrateLegacy,
    makeThumbFromBlob,
    badge,
    sprite,
    heard,
    syncAnimations,
    stopAnimations,
    classifyFileName,
    detectAnimated,
    _clearBackground: clearBackground,
  };
})();
