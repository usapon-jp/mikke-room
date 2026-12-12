"use strict";

const timerBgm = (() => {
  const standard = [1, 2, 3, 4].map(number => ({
    id: `standard-bgm-${number}`,
    name: `やさしいBGM ${number}`,
    source: `assets/audio/study-bgm-${number}.mp3`,
  }));
  const names = new Intl.Collator("ja", { numeric: true });
  const compareNames = (left, right) => names.compare(left.name, right.name);
  const metaKey = "juken-test.mikke-timer-bgm";
  const defaults = { enabled: false, selected: standard[0].id, volume: .6, mode: "one", lists: [], listId: null };
  function readSettings() {
    try { return { ...defaults, ...JSON.parse(localStorage.getItem(metaKey)) }; }
    catch { return { ...defaults }; }
  }
  let settings = readSettings();
  let library = standard;
  const ownDatabase = "juken-test.mikke-timer-audio";
  const store = "tracks";
  const previousSources = [
    ["manabi-bgm", "manabi-bgm-meta", state => state?.tracks],
    ["tama-study-timer-bgm", "tama-study-timer-state-v1", state => state?.sound?.customTracks],
    ["usapon-timer-bgm", "usapon-timer-state-v1", state => state?.sound?.customTracks],
  ];

  function openDatabase(name) {
    return new Promise((resolve, reject) => {
      if (!("indexedDB" in window)) { reject(new Error("IndexedDB unavailable")); return; }
      const request = indexedDB.open(name, 1);
      request.onupgradeneeded = () => {
        if (name === ownDatabase) request.result.createObjectStore(store, { keyPath: "id" });
        else request.transaction.abort();
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
      request.onblocked = () => reject(new Error("Storage is busy"));
    });
  }
  async function transact(name, mode, read) {
    const db = await openDatabase(name);
    try {
      return await new Promise((resolve, reject) => {
        if (!db.objectStoreNames.contains(store)) { resolve([]); return; }
        const transaction = db.transaction(store, mode);
        const request = read(transaction.objectStore(store));
        transaction.oncomplete = () => resolve(request.result);
        transaction.onabort = transaction.onerror = () => reject(transaction.error ?? new Error("Storage operation failed"));
      });
    } finally { db.close(); }
  }
  async function readPrevious(name, key, getTracks) {
    try {
      const metadata = getTracks(JSON.parse(localStorage.getItem(key))) ?? [];
      if (!metadata.length) return [];
      const entries = await transact(name, "readonly", target => {
        const pending = metadata.map(track => [track, target.get(track.id)]);
        return { get result() { return pending.map(([track, request]) => [track, request.result]); } };
      });
      return entries.flatMap(([track, blob]) => {
        return blob instanceof Blob
          ? [{ id: `${name}:${track.id}`, name: String(track.name || "前のタイマーの曲").slice(0, 40), kind: track.kind, blob, previous: true }]
          : [];
      });
    } catch { return []; }
  }
  async function refreshLibrary() {
    const [own, ...previous] = await Promise.all([
      transact(ownDatabase, "readonly", target => target.getAll()).catch(() => []),
      ...previousSources.map(source => readPrevious(...source)),
    ]);
    library = [...standard, ...own, ...previous.flat()].sort(compareNames);
  }
  let loading = refreshLibrary();
  function set(changes) {
    settings = { ...settings, ...changes };
    try { localStorage.setItem(metaKey, JSON.stringify(settings)); }
    catch { /* The current session can still play music. */ }
    if (player) player.volume = settings.volume;
  }
  const tracks = () => library;
  function albums() {
    const groups = new Map();
    const legacy = new Map();
    for (const list of settings.lists) {
      if (!/^取り込んだ\d+曲/.test(list.name)) continue;
      for (const id of list.ids) legacy.set(id, { id: list.id, name: list.name });
    }
    const numbered = library.filter(track => /^\d{2} /.test(track.name) && track.blob && !track.album);
    const oldArchive = numbered.length === 18 && numbered.every((track, index) =>
      track.name.startsWith(String(index + 1).padStart(2, "0") + " "));
    for (const track of library) {
      const album = track.source ? { id: "standard", name: "最初から入っている曲" }
        : track.album ?? (track.id.startsWith("room-archive-") || oldArchive && numbered.includes(track)
          ? { id: "archive", name: "おへやのBGM18曲" }
          : legacy.get(track.id) ?? (track.previous
            ? { id: "previous", name: "前のタイマーの曲" }
            : { id: "imported", name: "取り込んだ曲" }));
      if (!groups.has(album.id)) groups.set(album.id, { ...album, tracks: [] });
      groups.get(album.id).tracks.push(track);
    }
    return [...groups.values()].sort((left, right) => Number(right.id === "standard") - Number(left.id === "standard"));
  }
  function idsByName(ids) {
    const order = new Map(library.map((track, index) => [track.id, index]));
    return [...ids].sort((left, right) =>
      (order.get(left) ?? library.length) - (order.get(right) ?? library.length));
  }
  const activeList = (choice = settings) => settings.lists.find(list => list.id === choice.listId);
  const selected = (choice = settings) => library.find(track => track.id === choice.selected) ?? standard[0];
  const currentTracks = (choice = settings) => {
    if (choice.mode === "one") return [selected(choice)];
    const list = activeList(choice);
    return list
      ? list.ids.map(id => library.find(track => track.id === id)).filter(Boolean)
      : choice.listId ? [] : library;
  };
  async function addTracks(entries) {
    if (!entries.length) return;
    await transact(ownDatabase, "readwrite", store => {
      let request;
      for (const entry of entries) request = store.put(entry);
      return request;
    });
    loading = refreshLibrary();
    await loading;
  }
  const idFor = () => globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  function videoFile(file) {
    return file.type.startsWith("video/") || /\.(mp4|mov|m4v|webm)$/i.test(file.name);
  }
  async function videoAudio(file) {
    const Context = window.AudioContext ?? window.webkitAudioContext;
    if (!Context) return file;
    const context = new Context();
    try {
      const input = await context.decodeAudioData(await file.arrayBuffer());
      const sampleRate = 22050;
      const samples = Math.floor(input.duration * sampleRate);
      const wave = new DataView(new ArrayBuffer(44 + samples * 2));
      for (const [offset, text] of [[0, "RIFF"], [8, "WAVEfmt "], [36, "data"]]) {
        for (let index = 0; index < text.length; index++) wave.setUint8(offset + index, text.charCodeAt(index));
      }
      wave.setUint32(4, 36 + samples * 2, true);
      wave.setUint32(16, 16, true);
      wave.setUint16(20, 1, true);
      wave.setUint16(22, 1, true);
      wave.setUint32(24, sampleRate, true);
      wave.setUint32(28, sampleRate * 2, true);
      wave.setUint16(32, 2, true);
      wave.setUint16(34, 16, true);
      wave.setUint32(40, samples * 2, true);
      const channels = Array.from({ length: input.numberOfChannels }, (_, channel) => input.getChannelData(channel));
      for (let index = 0; index < samples; index++) {
        const from = Math.min(input.length - 1, Math.floor(index * input.sampleRate / sampleRate));
        const level = channels.reduce((sum, channel) => sum + channel[from], 0) / channels.length;
        wave.setInt16(44 + index * 2, Math.max(-1, Math.min(level, 1)) * 32767, true);
      }
      return new Blob([wave], { type: "audio/wav" });
    } catch { return file; }
    finally { context.close().catch(() => {}); }
  }
  async function filesFromZip(archive) {
    const endStart = Math.max(0, archive.size - 65557);
    const end = new DataView(await archive.slice(endStart).arrayBuffer());
    let footer = end.byteLength - 22;
    while (footer >= 0 && (end.getUint32(footer, true) !== 0x06054b50 ||
      footer + 22 + end.getUint16(footer + 20, true) !== end.byteLength)) footer--;
    if (footer < 0 || end.getUint32(footer + 4, true) !== 0) throw new Error("Invalid ZIP");
    const count = end.getUint16(footer + 10, true);
    const length = end.getUint32(footer + 12, true);
    const offset = end.getUint32(footer + 16, true);
    if (offset + length > endStart + footer || length > 1048576) throw new Error("Invalid ZIP directory");
    const directory = new DataView(await archive.slice(offset, offset + length).arrayBuffer());
    const decoder = new TextDecoder();
    const files = [];
    let cursor = 0;
    let unpacked = 0;
    for (let entry = 0; entry < count; entry++) {
      if (cursor + 46 > length || directory.getUint32(cursor, true) !== 0x02014b50) throw new Error("Invalid ZIP entry");
      const flags = directory.getUint16(cursor + 8, true);
      const method = directory.getUint16(cursor + 10, true);
      const compressed = directory.getUint32(cursor + 20, true);
      const size = directory.getUint32(cursor + 24, true);
      const nameLength = directory.getUint16(cursor + 28, true);
      const header = directory.getUint32(cursor + 42, true);
      const nameStart = cursor + 46;
      cursor = nameStart + nameLength + directory.getUint16(cursor + 30, true) + directory.getUint16(cursor + 32, true);
      if (cursor > length) throw new Error("Invalid ZIP filename");
      const path = decoder.decode(new Uint8Array(directory.buffer, nameStart, nameLength));
      const name = path.split("/").at(-1);
      if (path.startsWith("__MACOSX/") || name.startsWith(".") || !/\.mp3$/i.test(name)) continue;
      unpacked += size;
      if (flags & 1 || unpacked > 512 * 1024 * 1024 || header + 30 > offset || size === 0) {
        throw new Error("Unsupported ZIP entry");
      }
      const local = new DataView(await archive.slice(header, header + 30).arrayBuffer());
      if (local.getUint32(0, true) !== 0x04034b50) throw new Error("Invalid ZIP header");
      const start = header + 30 + local.getUint16(26, true) + local.getUint16(28, true);
      if (start + compressed > offset) throw new Error("Invalid ZIP file bounds");
      let audio = archive.slice(start, start + compressed);
      if (method === 8 && typeof DecompressionStream === "function") {
        let remaining = size;
        const limit = new TransformStream({
          transform(chunk, controller) {
            remaining -= chunk.byteLength;
            if (remaining < 0) throw new Error("ZIP audio exceeds its declared size");
            controller.enqueue(chunk);
          },
        });
        audio = await new Response(audio.stream().pipeThrough(new DecompressionStream("deflate-raw"))
          .pipeThrough(limit)).blob();
      } else if (method !== 0) throw new Error("Unsupported ZIP compression");
      if (audio.size !== size) throw new Error("Invalid ZIP audio size");
      files.push(new File([audio], name, { type: "audio/mpeg" }));
    }
    return files;
  }
  async function importFiles(files, albumName) {
    const ordered = [...files].sort(compareNames);
    const entries = [];
    const album = albumName ? { id: idFor(), name: albumName } : undefined;
    for (const file of ordered) {
      const video = videoFile(file);
      const blob = video ? await videoAudio(file) : file;
      entries.push({ id: idFor(), name: file.name.replace(/\.[^.]+$/, "").slice(0, 40) || "取り込んだ曲",
        kind: video && blob === file ? "video" : "audio", blob, ...(album ? { album } : {}) });
    }
    await addTracks(entries);
    return entries;
  }
  async function importLibrary(file) {
    const data = JSON.parse(await file.text());
    const tracks = data?.customTracks ?? data?.sound?.customTracks ?? data?.data?.sound?.customTracks ?? [];
    const entries = [];
    for (const track of tracks) {
      if (!/^data:(?:audio\/|video\/|application\/(?:octet-stream|ogg)[;,])/i.test(track?.dataUrl ?? "")) continue;
      const blob = await (await fetch(track.dataUrl)).blob();
      entries.push({ id: idFor(), name: String(track.name || "前のタイマーの曲").slice(0, 40),
        kind: track.kind === "video" ? "video" : "audio", blob });
    }
    await addTracks(entries);
    return entries.length;
  }
  async function remove(id) {
    await transact(ownDatabase, "readwrite", target => target.delete(id));
    set({
      selected: settings.selected === id ? standard[0].id : settings.selected,
      lists: settings.lists.map(list => ({ ...list, ids: list.ids.filter(item => item !== id) })),
    });
    loading = refreshLibrary();
    await loading;
  }

  let player;
  let objectUrl;
  let playback;
  let queue = [];
  let error;
  function stop() {
    if (player) {
      player.pause();
      player.removeAttribute("src");
      player.load();
      player.remove();
      player = undefined;
    }
    if (objectUrl) URL.revokeObjectURL(objectUrl);
    objectUrl = undefined;
    playback = undefined;
    queue = [];
  }
  function shuffle(list, previous) {
    const shuffled = [...list];
    for (let index = shuffled.length - 1; index > 0; index--) {
      const other = Math.floor(Math.random() * (index + 1));
      [shuffled[index], shuffled[other]] = [shuffled[other], shuffled[index]];
    }
    if (shuffled.length > 1 && shuffled[0].id === previous) shuffled.push(shuffled.shift());
    return shuffled;
  }
  function playMedia(media) {
    media.play().catch(() => {
      if (media === player && !media.paused) return;
      if (media === player) error?.("BGMの再生ボタンを押すか、別の曲をお試しください。");
    });
  }
  function startTrack(track) {
    if (objectUrl) URL.revokeObjectURL(objectUrl);
    const tag = track.kind === "video" ? "VIDEO" : "AUDIO";
    if (player?.tagName !== tag) {
      player?.pause();
      player?.remove();
      player = document.createElement(tag.toLowerCase());
      player.hidden = true;
      player.dataset.timerBgm = "";
      player.playsInline = true;
      player.preload = "none";
      player.addEventListener("ended", advance);
      document.body.append(player);
    }
    objectUrl = track.source ? undefined : URL.createObjectURL(track.blob);
    playback.track = track.id;
    player.loop = playback.kind === "preview" || playback.tracks.length === 1;
    player.volume = settings.volume;
    player.src = track.source ?? objectUrl;
    playMedia(player);
  }
  function advance() {
    if (!playback) return;
    const { tracks, track, mode } = playback;
    if (!queue.length) queue = mode === "shuffle" ? shuffle(tracks, track) : [...tracks];
    startTrack(queue.shift());
  }
  function play(kind, trackId, choice = settings) {
    const tracks = trackId
      ? library.filter(track => track.id === trackId)
      : currentTracks(choice);
    if (!tracks.length) {
      stop();
      error?.("再生する曲を選んでください。");
      return;
    }
    const mode = trackId ? "one" : choice.mode;
    stop();
    playback = { kind, tracks, mode };
    queue = mode === "shuffle" ? shuffle(tracks) : [...tracks];
    startTrack(queue.shift());
  }
  function resume() { if (player) playMedia(player); }
  function refresh() {
    settings = readSettings();
    if (player) player.volume = settings.volume;
  }
  return { tracks, albums, idsByName, prefs: () => settings, activeList, currentTracks, selected, set, refresh, ready: () => loading,
    filesFromZip, importFiles, importLibrary, remove, play, pause: () => player?.pause(), resume, stop,
    playback: () => playback, paused: () => !player || player.paused, onError: handler => { error = handler; }, idFor };
})();
