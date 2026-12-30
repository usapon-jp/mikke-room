"use strict";
// 箱庭（3Dの部屋）に入ったら、ころんと同じように自動で3Dになる子たち。
// 箱庭の入口 window.hakoniwaGuest を使う。先に入っている子（自分用アプリのだいこん・きなこ、iPadのぷに）は、そのまま通す。
// 読めなかった時は、今までどおり絵のまま立つ。app.js のすぐ前（own.js や puni.js のあと）で読みこむこと。
(() => {
  const counting = () => { try { return state.presetRun ? state.presetRun.paused == null : state.stopwatch?.since != null; } catch { return false; } };
  // skip: 動きの先頭の止まりをつめる秒数、spin: つついた時に体ごと1回転する秒数、low・lowWide: 時間を計っている間の高さと幅（体が入れかわる子だけ）
  // file: 形、tall: 箱庭での高さ、wide: さわれる幅、idle: ふだん、busy: 時間を計っている間（始め・くり返し・終わり）、poke: つついた時、blink: まばたき、head: 頭の骨
  const KO = {
    burger: { file: "hakoniwa/ko/burger.glb?v=1", size: 2.3515, tall: 2.12, wide: 2.1, idle: "Taiki", busy: ["Kangae_Hajime", "Kangae", "Kangae_Owari"], poke: "Pyon", blink: "Mabataki", head: "panue" },
    // しか：立つ体と寝そべる体が別。計っている間は、ごろんとして足を組む。pokeBusy: 寝そべっている間につついた時、low・lowWide・lowShadow: 寝そべっている間
    deer: { file: "hakoniwa/ko/deer.glb?v=1", size: 1.8579, tall: 2.1, wide: 1.45, shadow: .74, idle: "Taiki", busy: ["Nesoberi_Hajime", "Nesoberi", "Nesoberi_Owari"], low: 1.8, lowWide: 2.2, lowShadow: 1, poke: "Kuru", pokeBusy: "Nesoberi_Pyoko", blink: "Mabataki", head: "atama" },
    get deer3d() { return KO.deer; },
  };
  const own = id => Object.hasOwn(KO, id);
  const files = new Map();
  const file = id => { const url = KO[id].file; if (!files.has(url)) files.set(url, fetch(url).then(r => { if (!r.ok) throw Error(id); return r.arrayBuffer(); }).catch(e => { files.delete(url); throw e; })); return files.get(url); };
  const before = window.hakoniwaGuest ?? null;
  let who = "", stage = null;                                                     // stage: いま動いている箱庭（作り直すたびに新しくなる）

  function build(x, id, gltf) {
    const k = KO[id], root = gltf.scene, K = k.tall / k.size, nodes = new Map(), rest = new Map(), meshes = [];
    root.scale.setScalar(K); root.visible = false;
    const uK = { value: K }, uCalm = { value: 0 };                                  // uCalm: 1の間は、ころん用のぐにゃっとした揺れをのせない
    root.traverse(o => {
      nodes.set(o.name, o); rest.set(o, [o.position.clone(), o.quaternion.clone(), o.scale.clone()]);
      if (!o.isMesh) return;
      const old = o.material, geo = x.keep(o.geometry); o.frustumCulled = false; meshes.push(o);
      o.material = x.M({
        vertexColors: Boolean(geo.attributes.color),
        uniforms: { ...x.U, ...x.S, uK, uCalm, uBase: { value: old.color.clone() } },
        vertexShader: x.DEFORM.replace(/KH = [\d.]+/, "KH = " + k.tall.toFixed(4)) + `
uniform float uK, uCalm; varying vec3 vC, vP; varying float vH;
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
void main(){
  vC = vec3(1.);
  #ifdef USE_COLOR_ALPHA
    vC = color.rgb;
  #elif defined(USE_COLOR)
    vC = color;
  #endif
  #include <begin_vertex>
  #include <morphtarget_vertex>
  #include <skinbase_vertex>
  #include <skinning_vertex>
  vec3 p = transformed * uK, q = mix(soft(p), p, uCalm); vH = p.y;
  vec4 w = modelMatrix * vec4(q / uK, 1.); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w;
}`,
        // 絵本のぬり：形の影はつけず、部屋の明るさ・夕方や夜の色・ランプだけを、うすくのせる
        fragmentShader: x.LIGHTING + `
uniform vec3 uBase; uniform float uWhite, uGround; varying vec3 vC, vP; varying float vH;
void main(){
  vec3 light = clamp(uSky * .92 + uSun * .42 + uWin * .16 + lampAt(vP, uCam, .7) * .8, .42, 1.06);
  vec3 c = vC * uBase * mix(vec3(1.), light, .5);
  c *= 1. - uGround * .14 * exp(-max(vH, 0.) * 9.);
  gl_FragColor = vec4(mix(c, vec3(1., .98, .96), uWhite), 1.);
  #include <colorspace_fragment>
}`,
      });
      old.dispose?.();
    });
    x.group.add(root); root.updateMatrixWorld(true);
    const clips = new Map(gltf.animations.map(a => [a.name, { len: a.duration, tracks: a.tracks.map(t => {
      const at = t.name.lastIndexOf("."), node = nodes.get(t.name.slice(0, at)), prop = t.name.slice(at + 1), n = t.values.length / t.times.length;
      return node && { node, prop, curve: t.createInterpolant(new Float32Array(n)) };
    }).filter(Boolean) }]));
    const lay = (name, t) => { const c = clips.get(name); if (c) for (const q of c.tracks) { const v = q.curve.evaluate(Math.min(c.len, Math.max(0, t))); if (q.prop === "morphTargetInfluences") q.node.morphTargetInfluences.splice(0, v.length, ...v); else q.node[q.prop].fromArray(v); } };
    const pose = (name, t, wink) => { for (const [o, [p, q, s]] of rest) if (o !== root) { o.position.copy(p); o.quaternion.copy(q); o.scale.copy(s); } lay(name, t); if (wink >= 0) lay(k.blink, wink); };
    const skip = k.skip ?? 0, span = name => Math.max(.1, (clips.get(name)?.len ?? 1) - skip), swap = typeof k.busy === "string";
    const lying = () => swap ? now === k.busy : Boolean(k.pokeBusy) && (now === k.busy[1] || now === k.pokeBusy);
    // 動きの切りかえ：前の形から0.2秒でなめらかに移る
    let now = k.idle, t = 0, fade = 1, from = null, wink = -1, next = 3, top = k.tall;
    let turn = -1; const headNode = nodes.get(k.head), probe = new x.Vector3(), inv = root.matrixWorld.clone();
    const height = () => { root.updateMatrixWorld(true); inv.copy(x.group.matrixWorld).invert(); return probe.setFromMatrixPosition(headNode.matrixWorld).applyMatrix4(inv).y; };
    pose(k.idle, skip, -1); const base = headNode ? height() : 0;
    const go = name => { from = [...rest.keys()].filter(o => o !== root).map(o => [o, o.position.clone(), o.quaternion.clone(), o.scale.clone()]); fade = 0; now = name; t = 0; };
    return {
      id, root, meshes, get wide() { return lying() ? k.lowWide : k.wide; }, get tall() { return lying() ? k.low : k.tall; }, get shadow() { return (lying() ? k.lowShadow : k.shadow) ?? 1; }, get yaw() { if (turn < 0) return 0; const u = turn / k.spin; return u * u * (3 - 2 * u) * Math.PI * 2; },
      reset() { now = k.idle; t = 0; fade = 1; from = null; turn = -1; uCalm.value = 0; pose(now, skip, -1); top = k.tall; },
      step(dt, c) {
        t += dt; const len = span(now), work = !c.carry && !c.trip && !c.house && !c.decorate && counting();
        uCalm.value = Math.min(1, Math.max(0, uCalm.value + (turn >= 0 || now === k.poke || k.pokeBusy && now !== k.idle && now !== k.busy[1] ? dt / .1 : -dt / .35)));
        if (turn >= 0 && (turn += dt) >= k.spin) turn = -1;
        if (swap) { const to = work && turn < 0 ? k.busy : now === k.busy && !work ? k.idle : now; if (to !== now) { now = to; t = 0; } else t %= len; top = this.tall; pose(now, t + skip, -1); return; }
        if (now === k.idle) { if (work) go(k.busy[0]); else t %= len; }
        else if (now === k.busy[1]) { if (!work) go(k.busy[2]); else t %= len; }
        else if (now === k.busy[0]) { if (t >= len) { now = k.busy[1]; t -= len; } }
        else if (now === k.pokeBusy) { if (t >= len) { now = k.busy[1]; t = 0; } }
        else if (t >= len) { now = k.idle; t = 0; }                                // 終わりの形＝ふだんの始めの形
        if (wink >= 0) { wink += dt; if (wink > clips.get(k.blink).len) { wink = -1; next = 2.5 + Math.random() * 3; } } else if ((next -= dt) < 0) wink = 0;
        pose(now, t, now === k.poke ? -1 : wink);
        if (from) { fade = Math.min(1, fade + dt / .2); const e = fade * fade * (3 - 2 * fade); for (const [o, p, q, s] of from) { o.position.lerpVectors(p, o.position, e); o.quaternion.slerpQuaternions(q, o.quaternion.clone(), e); o.scale.lerpVectors(s, o.scale, e); } if (fade >= 1) from = null; }
        top = headNode ? k.tall + height() - base : k.tall;
      },
      poke() { if (k.spin) { if (turn < 0) turn = 0; } else if (k.pokeBusy && now !== k.idle) { if (now === k.busy[1]) go(k.pokeBusy); } else if (now !== k.poke) go(k.poke); },                                 // とんでいる途中は、始めからやり直さない
      busy: () => turn >= 0 || uCalm.value > 0 || !swap && now !== k.idle || wink >= 0 || Boolean(from), still: () => now === k.idle || swap, top: () => top,
      get now() { return now; },
    };
  }

  async function load(x) {
    const mine = new Map(), prev = before?.load ? await before.load(x).catch(e => (console.warn("箱庭の子:", e?.message || e), null)) : null;
    const hit = x.M({ vertexShader: "void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: "void main(){discard;}", depthWrite: false, colorWrite: false, side: 2 });
    // さわれる所：見えない柱（上ほど細い8角）。絵の中身にぴったりでなくてよい
    const post = x.keep(new x.BufferGeometry()), none = x.keep(new x.BufferGeometry()), v = [], f = [];
    for (let j = 0; j < 3; j++) for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, r = [.5, .5, .34][j]; v.push(r * Math.cos(a), [0, .55, 1][j], r * Math.sin(a)); }
    v.push(0, 1, 0); for (let i = 0; i < 8; i++) { const n = (i + 1) % 8; for (const b of [0, 8]) f.push(b + i, b + 8 + i, b + n, b + n, b + 8 + i, b + 8 + n); f.push(16 + i, 24, 16 + n); }
    post.setAttribute("position", new x.BufferAttribute(new Float32Array(v), 3)); post.setIndex(new x.BufferAttribute(new Uint16Array(f), 1)); post.computeVertexNormals(); post.computeBoundingSphere();
    none.setAttribute("position", new x.BufferAttribute(new Float32Array(9), 3)); none.computeBoundingSphere();
    const NAMES = ["koron_body", "koron_mouth", "koron_smile"], parts = prev?.parts ?? Object.fromEntries(NAMES.map(n => { const m = new x.Mesh(none, hit); m.frustumCulled = false; m.visible = false; x.group.add(m); return [n, m]; }));
    const uEar = { value: new x.Vector3() }, uFlop = { value: new x.Vector2() }, roam = { x: 0, z: 0, yaw: 0, shadowScale: 1 };
    let shown = false, cur = null, kept = null;
    // ほかの子の部品（own.js など）は、わたしの子が立つ間だけ見えない柱に取りかえ、もどす時に元どおりにする
    const lend = () => { if (kept) return; kept = NAMES.map(n => [parts[n], parts[n].geometry, parts[n].material, parts[n].scale.clone()]); NAMES.forEach((n, i) => { parts[n].geometry = i ? none : post; parts[n].material = hit; }); };
    const back = () => { if (!kept) return; for (const [m, g, a, s] of kept) { m.geometry = g; m.material = a; m.scale.copy(s); } kept = null; };
    const draw = () => {
      for (const q of mine.values()) q.root.visible = shown && q === cur;
      if (cur) { prev?.show(false); lend(); roam.yaw = 0; roam.shadowScale = cur.shadow; parts.koron_body.scale.set(cur.wide, cur.tall, cur.wide); } else { back(); prev?.show(shown); }
      for (const n of NAMES) parts[n].visible = shown;
      if (shown) x.wake?.();                                                     // 作っている途中に呼ぶと、箱庭が止まる
    };
    const api = {
      parts, get uEar() { return cur ? uEar : prev?.uEar ?? uEar; }, get uFlop() { return cur ? uFlop : prev?.uFlop ?? uFlop; }, get roam() { return cur ? roam : prev?.roam; },
      get top() { return cur ? KO[cur.id].tall : prev?.top ?? 2.04; }, get gaze() { return cur ? undefined : prev?.gaze; },
      headTop: () => cur ? cur.top() : prev?.headTop?.() ?? prev?.top ?? 2.04, rigid: () => cur ? false : Boolean(prev?.rigid?.()),
      busy: () => cur ? cur.busy() : Boolean(prev?.busy?.()), ambient: () => cur ? cur.still() : Boolean(prev?.ambient?.()),
      step(dt, c) { if (cur) { cur.step(dt, c); roam.yaw = cur.yaw; roam.shadowScale = cur.shadow; parts.koron_body.scale.set(cur.wide, cur.tall, cur.wide); } else prev?.step?.(dt, c); }, onPoke() { if (cur) cur.poke(); else prev?.onPoke?.(); }, onCarry(on) { if (!cur) prev?.onCarry?.(on); },
      show(on) { const fresh = on && !shown; shown = Boolean(on); if (fresh) cur?.reset(); draw(); },
    };
    const me = stage = {
      ready: id => mine.has(id),
      async add(id) { const bin = await file(id); const g = await new x.GLTFLoader().parseAsync(bin.slice(0), ""); if (stage === me && !mine.has(id)) mine.set(id, build(x, id, g)); },
      pick(id) { const to = mine.get(id) ?? null; if (to === cur) return; cur = to; cur?.reset(); if (shown) draw(); },
      others: Boolean(prev), get now() { return cur && { id: cur.id, now: cur.now, top: cur.top(), busy: cur.busy(), yaw: cur.yaw, shown }; },
    };
    // 今いる子と、となりのお部屋の子だけ先に読む
    const ids = new Set(); try { for (const id of [selectedCharacter(), partnerCharacter(), state.settings.mainCharacter]) if (own(id)) ids.add(id); } catch {}
    await Promise.all([...ids].map(id => me.add(id).catch(e => console.warn("箱庭の子:", e?.message || e))));
    return api;
  }

  const door = {
    is(id) {
      if (own(id)) {
        who = id; if (!stage) return false;
        if (stage.ready(id)) { stage.pick(id); return true; }
        const at = stage; if (at.asked !== id) { at.asked = id; at.add(id).then(() => { if (at === stage && who === id) { window.hakoniwaGuest = Object.create(door); if (page === "home") render(); } }, () => { at.asked = ""; }); }      // 読めたら、入口を新しくして数え直してもらう
        return false;
      }
      who = ""; stage?.pick(""); return stage && !stage.others ? false : Boolean(before?.is?.(id));
    },
    load, season: on => before?.season?.(on), get _qa() { return before?._qa; }, get _ko() { return stage?.now; },
  };
  window.hakoniwaGuest = door;
})();
