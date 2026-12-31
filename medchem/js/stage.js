import { THREE, url, json, clamp, lerp, damp, smooth, rnd, pick, ease, reduced, disposeTree } from "./stage/core.js";
import { Person } from "./stage/people.js";
import { Germ, Beast, ANIMALS } from "./stage/actors.js";
import { Show } from "./stage/show.js";
import { Plate } from "./stage/fx.js";
import { makeProp } from "./stage/props.js";
import { clip, stretch } from "./voices.js";
export { mini } from "./stage/mini.js";
export { react } from "./stage/react.js";
const PEOPLE = ["saud", "dr", "noura", "jad"], V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const sound = import("./audio.js").then((m) => m.Sound, () => null);
const sfx = (n) => sound.then((s) => {
  try {
    s?.sfx?.(n);
  } catch {
  }
});
const STAY = /* @__PURE__ */ new Set(["sit", "faint", "fall", "sleep", "die", "dead", "stick"]);
const ACT_SFX = { jump: "boing", faint: "crash", fall: "slide", dance: "drum", clap: "applause", attack: "whoosh", multiply: "pop", shoot: "whoosh", enter: "whoosh", die: "slide", laugh: "laugh", cheer: "applause" };
const FX_SFX = { explosion: "crash", splash: "splash", water: "splash", bubbles: "pop", confetti: "win", lightning: "thunder", sparks: "sparkle", hearts: "sparkle", toxin: "fart", freeze: "sparkle", question: "pop", smoke: "whoosh", firework: "firework", gold: "sparkle" };
class Voice {
  constructor(key, chars, muted, rate) {
    this.key = key;
    this.dur = Math.max(1.2, chars * 0.065) / rate;
    this.t = 0;
    this.amp = 0;
    this.done = false;
    this.muted = muted;
    this.rate = rate;
    this.fake = true;
    this.pos = 0;
  }
  async start() {
    const s = await sound;
    if (!s) return;
    s.unlock();
    const ac = this.ac = s.ctx;
    if (!ac) return;
    const [raw] = await Promise.all([clip(this.key, ac), ac.state === "running" ? 0 : Promise.race([ac.resume().catch(() => {
    }), new Promise((r) => setTimeout(r, 400))])]);
    if (!raw || this.done || ac.state !== "running") return;
    this.raw = raw;
    this.node = ac.createAnalyser();
    this.node.fftSize = 512;
    this.buf = new Uint8Array(512);
    this.gain = ac.createGain();
    this.gain.gain.value = this.muted ? 0 : 1.15;
    this.node.connect(this.gain);
    this.gain.connect(s.out);
    this.fake = false;
    this.cut();
    if (!this.held) this.play();
  }
  cut() {
    this.b = stretch(this.ac, this.raw, this.rate);
    this.dur = this.raw.duration / this.rate;
  }
  play() {
    const n = this.src = this.ac.createBufferSource();
    n.buffer = this.b;
    n.connect(this.node);
    this.t0 = this.ac.currentTime - this.pos;
    n.onended = () => {
      if (this.src === n) this.done = true;
    };
    n.start(0, Math.min(this.pos, this.dur));
  }
  halt() {
    if (!this.src) return;
    this.pos = clamp(this.ac.currentTime - this.t0, 0, this.dur);
    const n = this.src;
    this.src = null;
    n.onended = null;
    try {
      n.stop();
    } catch {
    }
    n.disconnect();
  }
  drop() {
    this.halt();
    this.gain?.disconnect();
    this.node?.disconnect();
    this.node = null;
  }
  step(dt) {
    this.t += dt;
    let a;
    if (this.node && !this.muted) {
      this.node.getByteTimeDomainData(this.buf);
      let s = 0;
      for (const b of this.buf) s += ((b - 128) / 128) ** 2;
      a = clamp(Math.sqrt(s / this.buf.length) * 5.2);
    } else {
      const t = this.t * 1.05;
      a = clamp((Math.sin(t * 21) * 0.4 + Math.sin(t * 13.3 + 1) * 0.35 + 0.35) * (Math.sin(t * 3.1) > -0.72 ? 1 : 0));
    }
    if (this.fake ? this.t >= this.dur : this.src && this.ac.currentTime - this.t0 > this.dur + 0.4) this.done = true;
    if (this.done) a = 0;
    this.amp = damp(this.amp, a, a > this.amp ? 34 : 18, dt);
    return clamp(this.fake ? this.t / this.dur : (this.src ? this.ac.currentTime - this.t0 : this.pos) / this.dur);
  }
  hold(b) {
    this.held = b;
    if (this.fake) return;
    if (b) this.halt();
    else if (!this.src && !this.done) this.play();
  }
  setRate(r) {
    if (this.fake) {
      this.dur *= this.rate / r;
      this.rate = r;
      return;
    }
    const on = !!this.src;
    this.halt();
    this.pos *= this.rate / r;
    this.rate = r;
    this.cut();
    if (on) this.play();
  }
  setMuted(m) {
    this.muted = m;
    if (this.gain) this.gain.gain.value = m ? 0 : 1.15;
  }
  stop() {
    this.done = true;
    this.amp = 0;
    this.drop();
  }
}
export async function playScene(host, script, opts = {}) {
  const S = new Show(host, script.set || "stage"), { scene, dir, fx, tw } = S;
  let lang = opts.lang || "ar", muted = !!opts.muted, rate = opts.rate || 1, token = 0, stopped = false, cur = 0, voice = null, plate = null, speaker = null, last = null, wideCount = 0;
  const actors = /* @__PURE__ */ new Map(), props = /* @__PURE__ */ new Map(), lines = script.lines || [];
  const veil = document.createElement("div");
  veil.style.cssText = "position:absolute;inset:0;background:#120c0a;pointer-events:none;transition:opacity .5s;z-index:1";
  host.append(veil);
  const cast = [...new Set(script.cast || [])].filter((c) => c !== "narr");
  for (const l of lines) if (l.w && l.w !== "narr" && l.w !== "germ" && !cast.includes(l.w)) cast.push(l.w);
  const firstCue = {};
  for (const l of lines) for (const d of l.do || []) if (cast.includes(d[0]) && !firstCue[d[0]]) firstCue[d[0]] = d[1];
  await Promise.all(cast.map(async (id) => {
    try {
      const a = await loadActor(id);
      if (S.dead) return;
      actors.set(id, a);
    } catch (e) {
      console.warn("stage: actor failed", id, e);
    }
  }));
  const order = cast.filter((c) => actors.has(c));
  function api() {
    return { pause, resume, seek, stop, dispose: stop, setLang, setRate, setMuted(m) {
      muted = m;
      voice?.setMuted(m);
    }, get index() {
      return cur;
    }, _show: S, _actors: actors, _speaker: () => speaker, _do: (...c) => command(c) };
  }
  async function loadActor(id) {
    if (PEOPLE.includes(id)) return Person.load(id);
    if (ANIMALS.includes(id)) return Beast.load(id);
    return Germ.load(id, 1.3);
  }
  const guard = (A) => A.map((a) => () => a.root && a.root.visible && !a.entering ? a.topPos(V()) : null);
  function layout(snap) {
    const L = order.filter((id) => actors.get(id).here), n = L.length, w = dir.portrait ? 1 : 1.3, gap = n > 5 ? 0.48 : n > 4 ? 0.58 : n > 3 ? 0.7 : n > 2 ? 0.8 : 1.1;
    for (const id of order) {
      const a = actors.get(id), i = L.indexOf(id);
      a.home ||= V();
      if (i < 0) continue;
      a.home.set((i - (n - 1) / 2) * gap * w, 0, n > 4 ? [0.5, -0.25, -1][i % 3] : n > 3 ? i % 2 ? -0.5 : 0.35 : n > 2 ? i % 2 ? -0.35 : 0.1 : 0);
      if (snap) a.root.position.copy(a.home);
      else if (a.root.visible && !a.mover && !STAY.has(a.act)) glide(a);
    }
  }
  function glide(a) {
    a.mover = (dt) => {
      const p = a.root.position;
      p.lerp(a.home, 1 - Math.exp(-6 * dt));
      if (p.distanceTo(a.home) < 0.03) {
        p.copy(a.home);
        a.mover = null;
      }
    };
  }
  function vis() {
    return order.map((i) => actors.get(i)).filter((a) => a.root.visible);
  }
  function who(id) {
    if (!id) return null;
    if (id === "germ") return actors.get("germ") || order.map((i) => actors.get(i)).find((a) => a.kind === "germ") || null;
    return actors.get(id) || props.get(id) || null;
  }
  function centre(a, k) {
    if (!a.headPos) return () => V(a.position.x, a.position.y + a.userData.h * a.scale.y * 0.5, a.position.z);
    const c = V();
    let ready = false;
    return () => {
      const h = a.headPos(V());
      if (a.entering) h.set(a.home.x, a.height * (a.kind === "person" ? 0.84 : 0.58), a.home.z);
      else if (a.act === "jump" && a.kind === "person") h.y = a.root.position.y + a.height * 0.84 + 0.22;
      h.y = h.y * k;
      if (!ready) {
        c.copy(h);
        ready = true;
      }
      return c.lerp(h, 0.14);
    };
  }
  function shoot(kind, target, cut = true) {
    const A = vis(), t = target || speaker || A[0];
    if (!t) return wide(cut);
    const s = t.root ? t.root.position.x : t.position.x, side = s > 0.1 ? -1 : s < -0.1 ? 1 : pick([-1, 1]), isP = t.kind === "person", H = t.height || t.userData.h * t.scale.y;
    const C = (k) => centre(t, k);
    fx.keep = null;
    const G1 = guard([t]), solo = kind !== "over" && kind !== "wide" && kind !== "orbit" ? t : null, med = isP ? { c: C(0.86), hh: 0.68, hw: 0.56, guard: G1, solo } : { c: C(1), hh: H * 0.72, hw: H * 0.72, guard: G1, solo }, cls = isP ? { c: C(0.985), hh: 0.46, hw: 0.42, guard: G1, solo } : { c: C(1), hh: H * 0.54, hw: H * 0.56, guard: G1, solo };
    if (isP && t.act === "jump") {
      const j = { c: C(0.95), hh: 0.84, hw: 0.6, solo };
      Object.assign(med, j);
      Object.assign(cls, j);
      med.guard = cls.guard = void 0;
    }
    switch (kind) {
      case "wide":
        return wide(cut);
      case "close":
        return dir.set({ ...cls, yaw: side * rnd(0.12, 0.32), pitch: 0.03, move: "push" }, cut);
      case "medium":
        return dir.set({ ...med, yaw: side * rnd(0.1, 0.4), pitch: 0.05 }, cut);
      case "over": {
        const o = A.find((a) => a !== t && Math.abs(a.root.position.x - s) < 2.4);
        if (!o) return dir.set({ ...med, yaw: side * 0.55 }, cut);
        med.solo = t;
        med.keep = o;
        const d = Math.sign(o.root.position.x - s) || 1;
        return dir.set({ ...med, hh: med.hh * 1.12, hw: med.hw * 1.15, yaw: d * 0.72, pitch: 0.13, move: "push" }, cut);
      }
      case "low":
        return dir.set({ ...med, hh: med.hh * 1.12, yaw: side * 0.28, pitch: -0.24, move: "push" }, cut);
      case "dolly":
        return dir.set({ ...med, yaw: side * 0.12, move: "dolly" }, cut);
      case "orbit":
        return dir.set({ ...med, hh: med.hh * 1.15, hw: med.hw * 1.2, move: "orbit", pitch: 0.1 }, cut);
      case "crash":
        return dir.set({ ...cls, move: "crash" }, cut);
      case "shake":
        dir.shake = 0.6;
        if (!dir.shot) wide();
        return;
      default:
        console.warn("stage: unknown camera", kind);
    }
  }
  function group(A, cut, o = {}) {
    const g = () => {
      let x02 = 9, x12 = -9, z = 0;
      for (const a of A) {
        const p = a.entering ? a.home : a.root ? a.root.position : a.position;
        x02 = Math.min(x02, clamp(p.x, -2, 2));
        x12 = Math.max(x12, clamp(p.x, -2, 2));
        z += p.z / A.length;
      }
      return [x02, x12, z];
    };
    const [x0, x1] = g(), c = V();
    let ok = false;
    const top = Math.max(...A.map((a) => a.height || a.userData.h * a.scale.y + a.position.y));
    dir.set({ c: () => {
      const [a, b, z] = g(), v = V((a + b) / 2, top * 0.5 + 0.02, z);
      if (!ok) {
        c.copy(v);
        ok = true;
      }
      return c.lerp(v, 0.1).clone();
    }, hh: top * 0.56, hw: (x1 - x0) / 2 + (A.some((a) => a.kind !== "person") ? 0.6 : 0.46), pitch: 0.07, yaw: rnd(-0.12, 0.12), guard: guard(A), floor: true, ...o }, cut);
  }
  function wide(cut = true) {
    const A = vis();
    if (!A.length) return dir.set({ c: V(0, 1.1, 0), hh: 1.35, hw: 1.2, pitch: 0.08, move: "dolly" }, cut);
    group(A, cut);
  }
  function autoShot(i, sp, touched) {
    const A = vis();
    wideCount++;
    if (!sp) {
      return touched ? group([touched, ...A].slice(0, 3), true) : wide();
    }
    if (touched) return group([sp, touched], true, { move: "push" });
    if (i === 0 || wideCount >= 4 || !sp.root.visible) {
      wideCount = 0;
      return wide();
    }
    const same = last === sp, seq = A.length > 1 ? ["medium", "over", "close", "medium", "low", "close"] : ["medium", "close", "low", "medium"];
    let k = seq[i % seq.length];
    if (same && k === "medium") k = "close";
    if (A.length > 1 && last && last !== sp && i % 3 === 1 && last.root?.visible) return group([sp, last], true, { yaw: sp.root.position.x > last.root.position.x ? -0.3 : 0.3 });
    shoot(k, sp);
  }
  function unblock() {
    const t = dir.shot?.solo, c = S.cam.position;
    if (!t) {
      for (const a of actors.values()) if (a.cheat) {
        a.cheat = false;
        a.pose.visible = true;
      }
      return;
    }
    const tp = t === speaker ? headNow(t).c : t.entering ? t.home : t.root ? t.root.position : t.position, tx = tp.x - c.x, tz = tp.z - c.z, L = Math.hypot(tx, tz) || 1;
    for (const a of actors.values()) {
      if (a === t || a === dir.shot.keep) {
        if (a.cheat) {
          a.cheat = false;
          a.pose.visible = true;
        }
        continue;
      }
      const p = a.root.position, ax = p.x - c.x, az = p.z - c.z, al = (ax * tx + az * tz) / L, lat = Math.abs(ax * tz - az * tx) / L * L / Math.max(0.3, al), on = al - (a.kind === "person" || t !== speaker ? 0 : 0.3) < L - 0.12 && lat < (a.cheat ? 0.15 : 0) + (a.kind !== "person" && t === speaker ? 1.15 : 0.8);
      if (on !== !!a.cheat) {
        a.cheat = on;
        a.pose.visible = !on;
      }
    }
  }
  function headBox(a) {
    if (a.hbox) return a.hbox;
    const node = a.bone?.Head || a.root.getObjectByName("head") || a.j?.head || a.pose, set = /* @__PURE__ */ new Set(), b = new THREE.Box3(), p = V();
    node.traverse((o) => {
      if (a.kind !== "person" || o === node) set.add(o);
    });
    a.root.updateMatrixWorld(true);
    const inv = node.matrixWorld.clone().invert(), y0 = a.kind === "person" ? a.rest.Head.p.y + 0.05 : -1e9;
    if (a.kind !== "beast") a.root.traverse((m) => {
      if (!m.isSkinnedMesh) return;
      const g = m.geometry.attributes, si = g.skinIndex, sw = g.skinWeight;
      for (let i = 0; i < si.count; i += 5) {
        let w = 0;
        for (let k = 0; k < 4; k++) if (set.has(m.skeleton.bones[si.getComponent(i, k)])) w += sw.getComponent(i, k);
        if (w > 0.6 && g.position.getY(i) > y0) b.expandByPoint(m.getVertexPosition(i, p).applyMatrix4(m.matrixWorld).applyMatrix4(inv));
      }
    });
    if (b.isEmpty()) {
      const h = a.height / node.getWorldScale(V()).y;
      b.set(V(-h * 0.25, a.j?.head ? -h * 0.15 : h * 0.3, -h * 0.1), V(h * 0.25, a.j?.head ? h * 0.25 : h * 0.95, h * 0.1));
    }
    const s = b.getSize(V());
    return a.hbox = { node, c: b.getCenter(V()), hw: Math.max(s.x, s.z) / 2, hh: s.y / 2 };
  }
  function headNow(a) {
    const h = headBox(a), n = h.node;
    n.updateWorldMatrix(true, false);
    const k = n.getWorldScale(V()).y;
    return { c: n.localToWorld(h.c.clone()), up: V(0, 1, 0).transformDirection(n.matrixWorld), hw: h.hw * k, hh: h.hh * k };
  }
  dir.star = () => speaker?.root?.visible && !lines[cur]?.quiz ? headNow(speaker) : null;
  function covered() {
    const sh = dir.shot, c = S.cam;
    if (!speaker?.root?.visible || sh?.solo === speaker && !sh.keep) return false;
    c.updateMatrixWorld();
    const inv = c.matrixWorldInverse, h = headNow(speaker), q = h.c.clone().applyMatrix4(inv), D = -q.z, sx = q.x / D, sy = q.y / D, w = h.hw / D, v = h.hh / D;
    for (const a of actors.values()) {
      if (a === speaker || !a.root.visible || !a.pose.visible && !a.cheat || sh?.solo && a !== sh.keep) continue;
      const p = a.root.position.clone(), d = -p.clone().applyMatrix4(inv).z;
      if (d - (a.kind === "person" ? 0.1 : 0.4) > D - 0.1 || d < 0.1) continue;
      const b = p.clone().applyMatrix4(inv), t = p.clone().add(V(0, a.height * a.root.scale.y, 0)).applyMatrix4(inv), r = (a.kind === "person" ? 0.34 : Math.max(0.3, a.height * 0.42)) * a.root.scale.x / d;
      const ix = Math.min(sx + w, b.x / d + r) - Math.max(sx - w, b.x / d - r), iy = Math.min(sy + v, t.y / d) - Math.max(sy - v, b.y / d);
      if (ix > 0 && iy > 0 && ix * iy > 0.15 * 4 * w * v) return true;
    }
    return false;
  }
  function showSpeaker() {
    if (!speaker?.root?.visible || !dir.shot) return;
    const o = dir.shot.solo;
    if (o && o !== speaker) group([speaker, o], true);
    dir.step(0);
    if (!covered()) return;
    if (!dir.shot.solo) {
      const y = dir.shot.yaw;
      for (const k of [0.35, -0.35, 0.6, -0.6]) {
        dir.shot.yaw = y + k;
        dir.cut = true;
        dir.step(0);
        if (!covered()) return;
      }
    }
    shoot("medium", speaker);
    dir.step(0);
  }
  let look = 0, hid = 0;
  function step(dt, t) {
    if (voice) {
      const u = voice.step(dt / S.rate * 1);
      if (speaker) speaker.amp = voice.amp;
      if (words && u >= 0) {
        let k = 0;
        while (k < words.length - 1 && words[k] <= u) k++;
        if (k !== wordAt) {
          wordAt = k;
          opts.onWord?.(k, cur);
        }
      }
    }
    const cam = S.cam.position;
    for (const a of actors.values()) {
      if (!a.root.visible) continue;
      const spk = a === speaker && voice && !voice.done;
      a.speaking = !!spk;
      if (!spk) a.amp = damp(a.amp, 0, 14, dt);
      const partner = a === speaker ? a.lookAt?.root?.visible ? a.lookAt : last && last !== a && last.root?.visible ? last : null : speaker?.root?.visible ? speaker : null;
      const toCam = a === speaker ? Math.sin(t * 0.55 + a.root.position.x) > -0.25 : false;
      a.gaze ||= V();
      let target = a.lookAt?.root ? a.lookAt.headPos(V()) : a.lookAt?.position ? a.lookAt.position : partner && !toCam ? partner.headPos(V()) : V(cam.x, cam.y, cam.z);
      const own = dir.shot?.solo === a && !a.entering, pp = a.root.position, ca = Math.atan2(cam.x - pp.x, cam.z - pp.z);
      if (own) {
        const f = Math.atan2(target.x - pp.x, target.z - pp.z), e = clamp(Math.atan2(Math.sin(f - ca), Math.cos(f - ca)), -0.62, 0.62);
        target = V(pp.x + Math.sin(ca + e) * 2.5, target.y, pp.z + Math.cos(ca + e) * 2.5);
      }
      a.gaze.lerp(target, 1 - Math.exp(-7 * dt));
      a.gazeAt = a.gaze;
      if (a.mover) a.mover(dt, t);
      else if (a.act === "faint" || a.act === "fall") a.yawT = a.root.position.x > 0 ? -0.55 : 0.55;
      else {
        const f = target, dx = f.x - a.root.position.x, dz = f.z - a.root.position.z;
        let y = Math.atan2(dx, Math.max(0.4, dz));
        a.yawT = clamp(y * (partner && !toCam ? 0.62 : 0.5), -0.85, 0.85);
        if (own) a.yawT = ca + clamp(y - ca, -0.42, 0.42);
      }
      if (own && a.mover && a.kind === "person") a.yawT = ca + clamp(a.yawT - ca, -0.7, 0.7);
      a.update(dt);
    }
    unblock();
    if ((look -= dt) < 0) {
      look = 0.2;
      hid = speaker && covered() ? hid + 1 : 0;
      if (hid >= 2) {
        hid = 0;
        shoot("medium", speaker);
      }
    }
    for (const p of props.values()) if (p.visible) {
      p.userData.mixer?.update(dt);
      const u = p.userData;
      u.t += dt;
      if (!u.stand) {
        p.position.y = u.y + Math.sin(u.t * 2.2) * 0.045;
        p.rotation.y = Math.sin(u.t * 0.9) * 0.45 + (u.spinA = (u.spinA || 0) + (u.sp || 0) * dt);
        u.sp = damp(u.sp || 0, u.spin || 0, 1.2, dt);
        p.rotation.z = Math.sin(u.t * 1.6) * 0.05;
      } else p.rotation.y += (u.sp = damp(u.sp || 0, 0, 1.2, dt)) * dt;
    }
    if (plate && !plate.step(dt, S.cam, dir.portrait, dir.base + 0.012)) {
      S.cam.remove(plate.g);
      disposeTree(plate.g);
      plate = null;
    }
    if (S.spot.intensity > 1) {
      const f = speaker?.root?.visible ? speaker.root.position : V();
      S.spot.target.position.lerp(f, 0.06);
      S.spot.position.x = S.spot.target.position.x * 0.5;
    }
  }
  const OFF = () => dir.portrait ? 3.1 : 4.6;
  function moveTo(a, x, z, { speed = 3.1, act: act2 = "walk", then = "idle", face } = {}) {
    if (a.kind === "person" && a.name === "saud" && act2 === "walk") {
      act2 = "run";
      speed *= 1.35;
    }
    if (a.kind === "person" && a.name === "jad") speed *= 0.75;
    if (a.kind !== "person" && act2 === "walk") act2 = "swim";
    a.setAct(act2);
    return new Promise((res) => {
      let dust = 0;
      a.mover = (dt) => {
        const p = a.root.position, dx = x - p.x, dz = z - p.z, d = Math.hypot(dx, dz), s = Math.min(d, speed * dt);
        if (d > 0.02) {
          p.x += dx / d * s;
          p.z += dz / d * s;
          a.yawT = Math.atan2(dx, dz);
        }
        if (act2 === "run" && a.kind === "person" && (dust -= dt) < 0) {
          dust = 0.22;
          fx.play("dust", p.clone().setY(0.08));
        }
        if (d <= 0.03) {
          a.mover = null;
          a.setAct(then);
          a.sq.kick(-3);
          res();
        }
      };
    });
  }
  function enter(a, from) {
    if (!a.here) {
      a.here = true;
      const k = [...actors.entries()].find((e) => e[1] === a)[0];
      if (from === "left" || from === "right") {
        order.splice(order.indexOf(k), 1);
        from === "left" ? order.unshift(k) : order.push(k);
      }
      layout();
    }
    enter0(a, from);
    a.entering = true;
    const mv = a.mover;
    a.mover = mv && ((dt, t) => {
      mv(dt, t);
      if (a.mover === null) {
        a.entering = false;
        const q = a.queued;
        a.queued = null;
        if (q) act(...q);
      }
    });
    a.queued = null;
  }
  function enter0(a, from) {
    a.root.visible = true;
    a.root.position.copy(a.home);
    a.pose.visible = true;
    a.setAct("idle");
    a.mover = null;
    if (from === "top") {
      const g = a.nearIn ? 40 : 17;
      a.root.position.y = a.nearIn ? 2.8 : 5.2;
      let v = 0;
      a.setAct(a.kind === "person" ? "shock" : "jump");
      a.mover = (dt) => {
        v += g * dt;
        a.root.position.y -= v * dt;
        a.yawT = 0;
        if (a.root.position.y <= 0) {
          a.root.position.y = 0;
          a.mover = null;
          a.sq.kick(-9);
          fx.play("dust", a.root.position.clone());
          fx.shake = 0.35;
          sfx("boing");
          a.setAct("idle");
        }
      };
      return;
    }
    if (from === "door") {
      a.root.position.z = a.home.z - 1.9;
      fx.play("smoke", a.root.position.clone().setY(0.9));
      return moveTo(a, a.home.x, a.home.z, { speed: 2 });
    }
    const s = from === "right" ? 1 : from === "left" ? -1 : a.home.x > 0 ? 1 : -1;
    a.root.position.x = a.nearIn ? a.home.x + s * 1.25 : s * OFF();
    return moveTo(a, a.home.x, a.home.z);
  }
  function exit(a, to) {
    if (!a.root.visible) return;
    const s = to === "left" ? -1 : to === "right" ? 1 : a.root.position.x >= 0 ? 1 : -1;
    moveTo(a, s * (OFF() + 0.4), a.home.z, { act: "walk" }).then(() => {
      a.root.visible = false;
    });
    a.here = false;
    layout();
  }
  const PATHS = {
    run(a) {
      const h = a.home, r = dir.portrait ? 1 : 1.9;
      let u = 0;
      return (dt) => {
        u += dt * 2.5;
        const x = Math.sin(u) * r, vx = Math.cos(u);
        a.root.position.x = damp(a.root.position.x, h.x * 0.3 + x, 9, dt);
        a.root.position.z = damp(a.root.position.z, h.z + Math.sin(u * 2) * 0.25 + 0.15, 6, dt);
        a.yawT = vx > 0 ? 1.25 : -1.25;
      };
    },
    panic(a) {
      const h = a.home;
      let u = rnd(6), d = 0;
      return (dt) => {
        u += dt * 4.4;
        a.root.position.x = damp(a.root.position.x, h.x + Math.sin(u) * 0.4, 10, dt);
        a.root.position.z = damp(a.root.position.z, h.z + Math.cos(u) * 0.26, 10, dt);
        a.yawT = Math.cos(u) > 0 ? 1 : -1;
        if ((d -= dt) < 0) {
          d = 0.4;
          fx.play("sweat", a.headPos(V()).add(V(0, 0.35, 0)));
        }
      };
    },
    swim(a) {
      const h = a.home;
      let u = 0;
      return (dt) => {
        u += dt;
        const x = Math.sin(u * 1.2);
        a.root.position.x = damp(a.root.position.x, h.x + x * 0.55, 4, dt);
        a.root.position.y = damp(a.root.position.y, 0.35 + Math.sin(u * 2.3) * 0.2, 4, dt);
        a.yawT = Math.cos(u * 1.2) * 0.9;
      };
    },
    invade(a) {
      const h = a.home;
      let u = 0;
      return (dt) => {
        u += dt;
        a.root.position.x = damp(a.root.position.x, h.x * 0.35 + Math.sin(u * 3) * 0.12, 2.5, dt);
        a.root.position.z = damp(a.root.position.z, 1, 2, dt);
        a.root.scale.setScalar(damp(a.root.scale.x, 1.28, 2, dt));
        a.yawT = Math.sin(u * 4) * 0.25;
      };
    }
  };
  const MOVES = /* @__PURE__ */ new Set(["enter", "exit", "run", "panic", "swim", "invade", "stick", "hold", "drop", "multiply", "idle", "talk"]);
  function act(a, id, name, arg) {
    if (a.entering && a.mover && !MOVES.has(name)) {
      a.queued = [a, id, name, arg];
      return;
    }
    a.lookAt = null;
    if (name !== "hold" && name !== "drop" && name !== "multiply") {
      a.mover = null;
      a.entering = false;
      if (a.act === "dead") a.act = "idle";
    }
    if (ACT_SFX[name]) sfx(ACT_SFX[name]);
    if (name !== "exit" && name !== "enter" && !a.root.visible) {
      a.root.visible = true;
      if (!a.here) {
        a.here = true;
        layout();
        a.root.position.copy(a.home);
      }
    }
    if ((name === "faint" || name === "fall") && a.prop) act(a, id, "drop");
    switch (name) {
      case "enter":
        enter(a, arg);
        break;
      case "exit":
        exit(a, arg);
        break;
      case "idle":
      case "talk":
      case "wave":
      case "dance":
      case "clap":
      case "sad":
      case "cry":
      case "angry":
      case "sit":
      case "jump":
      case "think":
      case "laugh":
      case "faint":
      case "fall":
      case "cheer":
      case "shock":
      case "facepalm":
      case "shrug":
      case "sleep":
      case "attack":
      case "hurt":
      case "die":
      case "roar":
      case "fly":
        a.setAct(name === "talk" ? "idle" : name);
        if (name === "shock" || name === "hurt") {
          fx.play("stars", a.headPos(V()).add(V(0, 0.3, 0)));
        }
        if (name === "faint") fx.play("stars", a.headPos(V()));
        if (name === "laugh") a.lookAt = who(arg);
        if (name === "attack") tw.wait(0.45).then(() => {
          const v = who(arg) || vis().find((x) => x !== a && x.kind === "person");
          if (v && !S.dead) {
            fx.play("stars", v.headPos(V()));
            v.sq.kick(-5);
            if (v.act === "idle") v.setAct("shock");
          }
        });
        if (name === "die") tw.wait(0.8).then(() => fx.play("smoke", a.root.position.clone().setY(0.4)));
        break;
      case "run":
      case "panic":
        a.setAct(name);
        a.mover = PATHS[name](a);
        break;
      case "swim":
      case "invade":
        a.setAct(name);
        a.mover = PATHS[name](a);
        break;
      case "stick": {
        const v = who(arg) || vis().find((x) => x !== a && x.kind === "person");
        a.setAct("stick");
        if (v) {
          const s = Math.sign(a.home.x - v.root.position.x) || 1;
          a.mover = (dt) => {
            const p = a.root.position, q = v.root.position;
            p.x = damp(p.x, q.x + s * 0.5, 6, dt);
            p.y = damp(p.y, 0.55, 6, dt);
            p.z = damp(p.z, q.z + 0.3, 6, dt);
            a.root.scale.setScalar(damp(a.root.scale.x, 0.62, 5, dt));
            a.yawT = -s * 1.1;
          };
        }
        break;
      }
      case "point":
        a.setAct("point");
        a.lookAt = who(arg);
        break;
      case "multiply":
        a.multiply ? a.multiply(arg) : console.warn("stage: only microbes multiply", id);
        fx.play("poof", a.headPos(V()));
        break;
      case "shoot": {
        a.setAct("shoot");
        const v = vis().find((x) => x !== a && x.kind === "person");
        (async () => {
          const o = await makeProp(arg || "toxin_ab5");
          if (S.dead) return;
          scene.add(o);
          const from = a.headPos(V()), to = () => v ? v.headPos(V()) : V(-Math.sign(a.home.x || 1) * 2, 1.4, 0.8);
          o.scale.setScalar(0.55);
          await tw.to(0.55, (k) => {
            const p = to();
            o.position.lerpVectors(from, p, k);
            o.position.y += Math.sin(k * Math.PI) * 0.5 - 0.2;
            o.rotation.set(k * 9, k * 7, 0);
          }, (x) => x);
          scene.remove(o);
          disposeTree(o);
          if (v) {
            fx.play(arg === "pill" ? "sparks" : "toxin", v.headPos(V()));
            v.sq.kick(-6);
            v.setAct("shock");
            sfx("splash");
          }
        })();
        break;
      }
      case "hold":
        makeProp(arg).then((o) => {
          if (S.dead) return;
          if (a.hold) {
            a.hold.call(a, o);
            fx.play("poof", a.headPos(V()).add(V(0, -0.5, 0.4)));
          } else placeProp(arg, "show", id);
        });
        break;
      case "drop": {
        const o = a.drop?.();
        if (o) {
          const p = o.getWorldPosition(V());
          scene.attach(o);
          let v = 0;
          tw.to(0.7, () => {
            v += 0.012;
            p.y = Math.max(0.02, p.y - v);
            o.position.copy(p);
            o.rotation.x += 0.1;
          }).then(() => {
            fx.play("dust", p);
            sfx("crash");
            return tw.to(0.4, (k) => o.scale.setScalar(Math.max(1e-3, 1 - k)), ease.in, 0.5);
          }).then(() => {
            o.removeFromParent();
            disposeTree(o);
          });
        }
        break;
      }
      default:
        console.warn("stage: unknown action", id, name);
        if (a.act !== "idle") a.setAct("idle");
    }
  }
  async function placeProp(id, how = "show", near) {
    const own = [...actors.values()].find((a) => a.prop?.name === id);
    if (own && ["spin", "grow", "pop", "hide", "break"].includes(how)) {
      const o = own.prop, u2 = o.userData, at2 = () => own.headPos(V()).add(V(0, -0.45, 0.5));
      if (how === "spin") tw.to(1.6, (_, k) => {
        o.rotation.y = ease.out(k) * Math.PI * 8;
      });
      else if (how === "grow") {
        const f = u2.hs;
        tw.to(0.6, (k) => {
          u2.hs = f * (1 + 0.6 * k);
        }, ease.elastic);
      } else if (how === "pop") fx.play("sparkle", at2());
      else {
        own.drop();
        o.removeFromParent();
        disposeTree(o);
        fx.play(how === "break" ? "dust" : "poof", at2());
        if (how === "break") sfx("crash");
      }
      return;
    }
    let p = props.get(id);
    if (how === "hide" && !p) return;
    if (!p) {
      p = await makeProp(id);
      if (S.dead) return;
      if (props.has(id)) {
        disposeTree(p);
        p = props.get(id);
      } else {
        p.userData.t = 0;
        props.set(id, p);
        scene.add(p);
        p.visible = false;
      }
    }
    const u = p.userData, n = who(near), i = [...props.values()].filter((x) => x.visible && x !== p).length;
    const fresh = !p.visible;
    u.line = cur;
    if (fresh || near) {
      const s = n?.root ? n.root.position : null;
      u.stand = u.h > 1.15;
      const base = u.stand ? 1 : clamp(0.78 / u.h, 0.6, 1.7);
      u.k = base;
      const x = s ? s.x + (s.x > 0.2 ? -0.62 : 0.62) : [0, 0.95, -0.95, 0][i % 4];
      p.position.set(clamp(x, -1.7, 1.7), 0, (s ? s.z : 0) + (u.stand ? -0.9 : 0.75));
      u.y = u.stand ? 0 : 0.62;
      p.position.y = u.y;
    }
    const at = () => p.position.clone().add(V(0, u.h * u.k * 0.5, 0.1));
    if (how === "hide") {
      await tw.to(0.3, (k) => p.scale.setScalar(Math.max(1e-3, u.k * (1 - k))), ease.in);
      p.visible = false;
      return;
    }
    if (how === "break") {
      if (!fresh) {
        fx.shake = 0.3;
      }
      p.visible = false;
      fx.play("dust", at());
      fx.play("sparks", at());
      fx.burst(fx.n, 30, at(), { v: 4, s: 0.15, cell: "paper", c: ["#8a5a34", "#c9b08a", "#e8dcc4", "#6b7078"], life: 1.4, g: 10, floor: true, w: 12, flip: 8 });
      sfx("crash");
      return;
    }
    if (fresh) {
      p.visible = true;
      fx.play("poof", at());
      sfx("pop");
      tw.to(0.6, (k) => p.scale.setScalar(Math.max(1e-3, u.k * k)), ease.elastic);
    }
    if (how === "pop") {
      fx.play("sparkle", at());
    }
    if (how === "spin") u.sp = 15;
    if (how === "grow") {
      const f = u.k, to = f * 1.7;
      u.k = to;
      tw.to(0.7, (k) => p.scale.setScalar(lerp(f, to, k)), ease.elastic);
      fx.play("sparkle", at());
    }
    if (!["show", "pop", "spin", "grow"].includes(how)) console.warn("stage: unknown prop action", how);
    return p;
  }
  function label(text, sub) {
    if (plate) {
      S.cam.remove(plate.g);
      disposeTree(plate.g);
      plate = null;
    }
    dir.side = !!text;
    if (!text) {
      dir.topT = dir.base;
      return;
    }
    plate = new Plate(String(text), sub ? String(sub) : "");
    S.cam.add(plate.g);
    dir.topT = dir.portrait ? dir.base + 0.035 + plate.h * 0.84 * S.w / S.h : dir.base;
    sfx("pop");
  }
  function command(c) {
    const [a, b, x, y] = c;
    try {
      if (a === "cam") {
        shoot(b, who(x));
        return;
      }
      if (a === "prop") {
        placeProp(b, x || "show", y);
        return;
      }
      if (a === "fx") {
        const n = who(x);
        const p = n?.headPos ? n.headPos(V()).add(V(0, -0.35, 0.25)) : n ? n.position.clone().add(V(0, 0.4, 0.2)) : ["confetti", "gold", "water"].includes(b) ? V(0, 1, 0.3) : speaker?.root?.visible && ["hearts", "question", "sparks", "stars", "sweat"].includes(b) ? speaker.headPos(V()).add(V(0, 0.3, 0.2)) : speaker?.root?.visible ? V(speaker.home.x, 0.9, speaker.home.z - 0.35) : V(0, 1, -0.3);
        if (fx.play(b, p) && FX_SFX[b]) sfx(FX_SFX[b]);
        if (b === "explosion") for (const v of vis()) v.sq.kick(-3);
        return;
      }
      if (a === "label") {
        label(b, x);
        return;
      }
      if (a === "light") {
        S.setMood(b);
        return;
      }
      if (a === "sfx") {
        sfx(b);
        return;
      }
      const act0 = who(a);
      if (!act0 || !act0.setAct) {
        console.warn("stage: unknown command", JSON.stringify(c));
        return;
      }
      act(act0, a, b, x);
    } catch (e) {
      console.warn("stage: command failed", JSON.stringify(c), e);
    }
  }
  let words = null, wordAt = -1;
  const alive = (k) => k === token && !stopped && !S.dead;
  const wait = (s) => tw.wait(s);
  function settle(l) {
    const cued = new Set((l.do || []).map((d) => d[0]));
    for (const [id, a] of actors) {
      if (cued.has(id) || l.w === "germ" && cued.has("germ") && a.kind === "germ") continue;
      if (a.act === "idle" && !a.mover) continue;
      const speaks = speakerOf(l) === a;
      if (a.leaving || a.act === "walk") continue;
      if (STAY.has(a.act) && !speaks) continue;
      if (["faint", "fall"].includes(a.act)) {
        a.sq.kick(5);
        sfx("boing");
      }
      a.setAct("idle");
      a.lookAt = null;
      if (a.mover || a.root.position.distanceTo(a.home) > 0.05) {
        const h = a.home;
        a.root.scale.setScalar(1);
        a.mover = (dt) => {
          const p = a.root.position;
          p.lerp(h, 1 - Math.exp(-6 * dt));
          a.yawT = 0;
          if (p.distanceTo(h) < 0.03) {
            p.copy(h);
            a.mover = null;
          }
        };
      }
    }
  }
  let lastGerm = null;
  function speakerOf(l) {
    if (l.w !== "germ") return who(l.w);
    const ids = (l.do || []).flatMap((c) => [c[0], c[0] === "cam" ? c[2] : 0]), g = ids.map((x) => actors.get(x)).find((a) => a?.kind === "germ" && a.here !== false || a?.kind === "germ");
    return lastGerm = g || (lastGerm?.here ? lastGerm : null) || order.map((x) => actors.get(x)).find((a) => a.kind === "germ" && a.here) || who("germ");
  }
  let host1 = null;
  async function line(i, k, silent) {
    const l = lines[i];
    cur = i;
    if (!silent) settle(l);
    const sp = speakerOf(l);
    if (sp !== speaker) {
      last = speaker || last;
      if (last === sp) last = null;
    }
    speaker = sp?.setAct ? sp : null;
    for (const [id, p] of props) if (p.visible && !silent && i - (p.userData.line ?? i) >= 3) placeProp(id, "hide");
    if (host1) {
      host1.here = host1.root.visible = false;
      host1 = null;
      layout();
    }
    if (l.w === "narr" && !vis().length && (host1 = order.map((x) => actors.get(x)).find((a) => a.kind === "person"))) {
      host1.here = host1.root.visible = true;
      layout();
      host1.root.position.copy(host1.home);
      host1.setAct("wave");
    }
    const cues = l.do || [];
    opts.onLine?.(i, l);
    let touched = null;
    if (!silent) {
      for (const c of cues) {
        const a = c[1] === "enter" && who(c[0]);
        if (a) a.nearIn = a === speaker || cues.some((d) => d[0] === "cam" && !["wide", "shake"].includes(d[1]) && (!d[2] || d[2] === c[0]));
      }
      for (const c of cues) if (c[0] !== "cam") {
        command(c);
        if (c[0] === "prop" && c[2] !== "hide" && c[2] !== "break") await wait(0.02);
      }
      if (!alive(k)) return;
      for (const c of cues) if (c[0] === "prop" && props.get(c[1])?.visible) touched = props.get(c[1]);
      if (speaker && !speaker.root.visible && !cues.some((c) => c[0] === l.w && c[1] === "exit")) {
        speaker.nearIn = true;
        enter(speaker);
      }
      const cams = cues.filter((c) => c[0] === "cam");
      const mover = cues.find((c) => c[1] === "enter" || c[1] === "exit" || c[1] === "multiply" || c[1] === "shoot");
      if (cams.length) {
        if (cams.every((c) => c[1] === "shake")) autoShot(i, speaker, touched);
        for (const c of cams) command(c);
      } else if (mover) {
        wideCount = 0;
        wide();
      } else autoShot(i, speaker, touched);
      showSpeaker();
    }
    const text = (lang === "en" ? l.en || l.ar : l.ar || l.en) || "";
    if (text) {
      const W = text.split(/\s+/).filter(Boolean);
      let n = 0;
      const T = W.reduce((a, w) => a + w.length + 1, 0);
      words = W.map((w) => (n += w.length + 1) / T);
      wordAt = -1;
    }
    voice?.stop();
    const v = voice = new Voice(`${lang}/${script.id}-${i}`, text.length, muted, rate);
    for (const n of [i + 1, i + 2]) if (lines[n]) sound.then((x) => x?.ctx && clip(`${lang}/${script.id}-${n}`, x.ctx));
    await v.start();
    if (S.paused) v.hold(true);
    await new Promise((res) => {
      const f = () => {
        if (v.done || !alive(k)) {
          S.ups.delete(f);
          res();
        }
      };
      S.ups.add(f);
      if (!alive(k)) f();
    });
    v.stop();
    if (!alive(k)) return;
    if (voice === v) {
      voice = null;
      words = null;
    }
    await wait(0.28);
  }
  async function quiz(i, k) {
    cur = i;
    const q = lines[i].quiz;
    for (const a of actors.values()) if (a.root.visible && a.act !== "idle") {
      a.mover = null;
      a.setAct("idle");
    }
    speaker = null;
    opts.onLine?.(i, lines[i]);
    const A = vis(), star = actors.get("saud")?.root.visible ? actors.get("saud") : A.find((a) => a.kind === "person") || A[0];
    for (const a of A) {
      a.lookAt = null;
      if (a.kind === "person") a.setAct("think");
    }
    if (star) dir.set({ c: centre(star, star.kind === "person" ? 0.95 : 1), hh: 0.55, hw: 0.5, yaw: 0.1, pitch: 0.03, move: "dolly" }, false);
    sfx("drum");
    fx.play("question", star ? star.headPos(V()).add(V(0, 0.4, 0)) : V(0, 1.5, 0));
    let r;
    try {
      r = await opts.onQuiz?.(q);
    } catch (e) {
      console.warn("stage: onQuiz failed", e);
    }
    if (!alive(k)) return;
    if (!r || typeof r.ok !== "boolean") {
      for (const a of A) a.setAct("idle");
      return;
    }
    await reactIn(r, star);
    if (!alive(k)) return;
    label("");
    S.setMood("normal");
    for (const a of vis()) {
      a.setAct("idle");
      a.lookAt = null;
    }
  }
  async function reactIn({ ok, word }, star) {
    const A = vis();
    if (word) label(word);
    const zoo = { "حمار": "donkey", "ثور": "bull", "بقر": "cow", "خروف": "sheep", "دجاج": "chicken", "جمل": "camel", "أسد": "lion", "اسد": "lion", "صقر": "falcon" }, guest = Object.keys(zoo).find((z) => (word || "").includes(z));
    let b = null;
    if (guest) {
      b = await Beast.load(zoo[guest]);
      if (S.dead) return;
      b.root.position.set(0, 0, 0.95);
      scene.add(b.root);
      b.setAct(ok ? "roar" : "laugh");
      b.sq.kick(8);
      S.ups.add(b.tickFn = (dt) => {
        b.gazeAt = S.cam.position;
        b.update(dt);
      });
      fx.play("poof", V(0, 0.7, 1));
      sfx(zoo[guest]);
    }
    A.forEach((a, i) => {
      a.lookAt = null;
      if (ok) a.setAct(a === star ? "cheer" : pick(["clap", "dance", "cheer"]));
      else a.setAct(a === star && a.kind === "person" && Math.random() < 0.5 ? "facepalm" : a.kind === "person" && i % 3 === 2 ? "point" : "laugh");
    });
    if (ok) {
      wide();
      fx.play("confetti", V(0, 1, 0.3));
      sfx("win");
      tw.wait(0.6).then(() => S.dead || fx.play("firework", V(-0.9, 2.4, -1)));
      tw.wait(1.1).then(() => S.dead || fx.play("firework", V(0.9, 2.6, -1)));
    } else {
      S.setMood("red");
      fx.play("zoomlines", V());
      dir.shake = 0.4;
      shoot(b ? "wide" : "crash", star);
      sfx("no");
      tw.wait(0.8).then(() => {
        if (!S.dead) {
          S.setMood("normal");
          wide();
          sfx("laugh");
        }
      });
    }
    await wait(ok ? 2.4 : 2.6);
    if (b) {
      S.ups.delete(b.tickFn);
      b.root.removeFromParent();
      disposeTree(b.root);
    }
  }
  async function run(i, silent) {
    const k = ++token;
    for (; i < lines.length; i++) {
      if (!alive(k)) return;
      if (lines[i].quiz) await quiz(i, k);
      else await line(i, k, silent);
      silent = false;
    }
    if (alive(k)) {
      speaker = null;
      for (const a of vis()) if (a.act === "idle") a.setAct(a.kind === "person" ? pick(["wave", "cheer"]) : "laugh");
      wide(false);
      opts.onEnd?.();
    }
  }
  function pause() {
    S.paused = true;
    voice?.hold(true);
  }
  function resume() {
    S.paused = false;
    S.last = performance.now();
    sound.then((x) => x?.unlock());
    voice?.hold(false);
  }
  function seek(i) {
    i = clamp(i | 0, 0, lines.length - 1);
    token++;
    voice?.stop();
    voice = null;
    tw.clear();
    label("");
    S.setMood("normal");
    for (const p of props.values()) p.visible = false;
    const on = {};
    for (const id of order) on[id] = firstCue[id] !== "enter";
    for (let j = 0; j < i; j++) for (const d of lines[j].do || []) {
      if (d[0] in on) {
        if (d[1] === "exit") on[d[0]] = false;
        else on[d[0]] = true;
      }
    }
    for (const id of order) actors.get(id).here = on[id];
    layout(true);
    for (const id of order) {
      const a = actors.get(id);
      a.mover = null;
      a.entering = false;
      a.lookAt = null;
      a.root.scale.setScalar(1);
      a.root.position.copy(a.home);
      a.root.visible = on[id];
      const h = a.drop?.();
      if (h) {
        h.removeFromParent();
        disposeTree(h);
      }
      a.clearKids?.();
      a.act = "x";
      a.setAct("idle");
    }
    wideCount = 0;
    if (S.paused) resume();
    run(i);
  }
  function setLang(l) {
    if (l === lang) return;
    lang = l;
    if (voice && !lines[cur]?.quiz) {
      voice.stop();
      run(cur, true);
    }
  }
  function setRate(r) {
    rate = clamp(+r || 1, 0.5, 2);
    voice?.setRate(rate);
  }
  function stop() {
    if (stopped) return;
    stopped = true;
    token++;
    voice?.stop();
    voice = null;
    tw.clear();
    veil.remove();
    for (const a of actors.values()) a.mixer?.stopAllAction();
    S.dispose();
    actors.clear();
    props.clear();
  }
  if (S.dead || stopped) return api();
  for (const id of order) {
    const a = actors.get(id);
    a.here = a.root.visible = firstCue[id] !== "enter";
  }
  layout(true);
  for (const id of order) {
    const a = actors.get(id);
    scene.add(a.root);
    a.root.position.copy(a.home);
    a.onHit = () => {
      fx.play("dust", a.root.position.clone().setY(0.1));
      fx.shake = 0.22;
      sfx("crash");
    };
  }
  S.onResize = () => layout(true);
  S.ups.add(step);
  wide();
  S.tick(0.016);
  try {
    await S.r.compileAsync(scene, S.cam);
  } catch {
  }
  for (let i = 0; i < 3; i++) S.tick(0.016);
  veil.style.opacity = "0";
  setTimeout(() => veil.remove(), 600);
  run(0);
  return api();
}
export { GAGS, preload } from "./stage/react.js";
