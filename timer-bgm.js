"use strict";

const timerBgm = (() => {
  const standard = [1, 2, 3, 4].map(number => ({
    id: `standard-bgm-${number}`,
    name: `やさしいBGM ${number}`,
    source: `assets/audio/study-bgm-${number}.mp3`,
  }));
  const metaKey = "mikke-timer-bgm";
  const defaults = { enabled: false, selected: standard[0].id, volume: .6, mode: "one", lists: [], listId: null };
  function readSettings() {
    try { return { ...defaults, ...JSON.parse(localStorage.getItem(metaKey)) }; }
    catch { return { ...defaults }; }
  }
  let settings = readSettings();
  let library = standard;
  const ownDatabase = "mikke-timer-audio";
  const store = "tracks";
  const manabiMetaKey = "manabi-bgm-meta";
  const previousSources = [
    ["manabi-bgm", manabiMetaKey, state => state?.tracks],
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
    const copied = new Set(own.map(track => track.id));
    library = [...standard, ...own, ...previous.flat().filter(track => !copied.has(track.id))];
  }
  let loading = refreshLibrary();
  function set(changes) {
    settings = { ...settings, ...changes };
    try { localStorage.setItem(metaKey, JSON.stringify(settings)); }
    catch { /* The current session can still play music. */ }
    if (player) player.volume = settings.volume;
  }
  const tracks = () => library;
  const activeList = () => settings.lists.find(list => list.id === settings.listId);
  const selected = () => library.find(track => track.id === settings.selected) ?? standard[0];
  const currentTracks = () => {
    if (settings.mode === "one") return [selected()];
    const list = activeList();
    return list
      ? list.ids.map(id => library.find(track => track.id === id)).filter(Boolean)
      : library;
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
  async function importFile(file) {
    const video = videoFile(file);
    const blob = video ? await videoAudio(file) : file;
    const track = { id: idFor(), name: file.name.replace(/\.[^.]+$/, "").slice(0, 40) || "取り込んだ曲",
      kind: video && blob === file ? "video" : "audio", blob };
    await addTracks([track]);
    set({ selected: track.id });
    return track;
  }
  async function importLibrary(file) {
    const data = JSON.parse(await file.text());
    if (data?.format === "manabi-bgm-library-v1") return importManabiFile(data);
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
  async function importManabiPlaylists() {
    const meta = JSON.parse(localStorage.getItem(manabiMetaKey));
    const source = Array.isArray(meta?.lists) ? meta.lists : Array.isArray(meta?.playlist)
      ? [{ id: "list-1", name: "わたしのリスト", ids: meta.playlist }] : [];
    const sourceLists = source.filter(list => Array.isArray(list?.ids) && list.ids.length);
    if (!sourceLists.length) return { status: "not-found" };

    await loading;
    const tracksById = new Map(library.map(track => [track.id, track]));
    const addedLists = [];
    const copies = new Map();
    const existingIds = new Set(settings.lists.map(list => list.id));
    const available = [];
    let missing = 0;
    let full = 0;

    for (const [index, list] of sourceLists.entries()) {
      const id = `manabi-list:${list.id || index}`;
      if (existingIds.has(id)) {
        available.push({ sourceId: list.id, id });
        continue;
      }
      const tracks = list.ids.map(sourceId => tracksById.get(sourceId) ??
        previousSources.map(([db]) => tracksById.get(`${db}:${sourceId}`)).find(Boolean));
      if (tracks.some(track => !track)) { missing++; continue; }
      if (settings.lists.length + addedLists.length >= 12) { full++; continue; }

      for (const track of tracks) {
        if (!track.previous) continue;
        const { id: trackId, name, kind, blob } = track;
        copies.set(trackId, { id: trackId, name, kind, blob });
      }
      const name = String(list.name || "").trim().slice(0, 16) || "まなびタウンのリスト";
      addedLists.push({ id, name, ids: tracks.map(track => track.id) });
      existingIds.add(id);
      available.push({ sourceId: list.id, id });
    }
    await addTracks([...copies.values()]);
    if (addedLists.length) set({ lists: [...settings.lists, ...addedLists] });
    return {
      status: "found", added: addedLists.length, missing, full,
      listId: available.find(list => list.sourceId === meta.listId)?.id ?? available[0]?.id,
      mode: meta.mode === "shuffle" ? "shuffle" : "all",
    };
  }
  async function importManabiFile(data) {
    if (!Array.isArray(data.customTracks) || !Array.isArray(data.lists)) throw new Error("Invalid Manabi BGM file");
    const trackIds = new Map(standard.map(track => [track.id, track.id]));
    const entries = [];
    for (const track of data.customTracks) {
      if (typeof track?.id !== "string" || trackIds.has(track.id) ||
          !/^data:(?:audio\/|video\/|application\/(?:octet-stream|ogg)[;,])/i.test(track.dataUrl ?? "")) continue;
      const id = `manabi-file:${track.id}`;
      const blob = await (await fetch(track.dataUrl)).blob();
      entries.push({ id, name: String(track.name || "学びタウンの曲").slice(0, 40),
        kind: track.kind === "video" ? "video" : "audio", blob });
      trackIds.set(track.id, id);
    }
    const lists = [...settings.lists];
    const imported = [];
    let skipped = 0;
    for (const list of data.lists) {
      if (typeof list?.id !== "string" || !Array.isArray(list.ids) || !list.ids.length) continue;
      const id = `manabi-file-list:${list.id}`;
      const index = lists.findIndex(list => list.id === id);
      const ids = list.ids.map(id => trackIds.get(id));
      if (ids.some(id => !id) || (index < 0 && lists.length >= 12)) { skipped++; continue; }
      const item = { id, name: String(list.name || "").trim().slice(0, 16) || "学びタウンのリスト", ids };
      if (index < 0) lists.push(item);
      else lists[index] = item;
      imported.push(item);
    }
    await addTracks(entries);
    set({ lists });
    const active = imported.find(list => list.id === `manabi-file-list:${data.listId}`) ?? imported[0];
    const mode = data.mode === "shuffle" ? "shuffle" : data.mode === "all" ? "all" : "one";
    const selected = trackIds.get(data.selected);
    return { tracks: entries.length, lists: imported.length, skipped, choice: active || selected ? {
      selected: selected ?? active.ids[0],
      listId: active?.id ?? null,
      mode: active ? mode : "one",
    } : null };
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
      if (media === player) error?.("BGMを再生できませんでした。別の曲をお試しください。");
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
  function play(kind, trackId) {
    const tracks = trackId
      ? library.filter(track => track.id === trackId)
      : currentTracks();
    if (!tracks.length) {
      stop();
      error?.("再生する曲を選んでください。");
      return;
    }
    const mode = trackId ? "one" : settings.mode;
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
  return { tracks, prefs: () => settings, activeList, currentTracks, selected, set, refresh, ready: () => loading,
    importFile, importLibrary, importManabiPlaylists, remove, play, pause: () => player?.pause(), resume, stop,
    playback: () => playback, paused: () => !player || player.paused, onError: handler => { error = handler; }, idFor };
})();
