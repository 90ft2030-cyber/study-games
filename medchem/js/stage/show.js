import { THREE, acquire, release, isOwner, renderer, disposeTree, Tweens, clamp, lerp, rim, ease } from "./core.js";
import { FX } from "./fx.js";
import { Director } from "./director.js";
import { buildSet } from "./sets.js";
export function envMap(r, [a, b, c]) {
  const s = new THREE.Scene();
  const g = new THREE.SphereGeometry(10, 24, 16), p = g.attributes.position, col = new Float32Array(p.count * 3), A = new THREE.Color(a), B = new THREE.Color(b), C = new THREE.Color(c), k = new THREE.Color();
  for (let i = 0; i < p.count; i++) {
    const h = p.getY(i) / 10;
    k.copy(B).lerp(h > 0 ? A : C, Math.min(1, Math.abs(h) * 1.5));
    k.toArray(col, i * 3);
  }
  g.setAttribute("color", new THREE.BufferAttribute(col, 3));
  s.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })));
  for (const [x, y, z, w, h, i] of [[-4, 6, 5, 4, 3, 6], [6, 4, 2, 1.6, 5, 4], [-6, 3, -4, 1.4, 5, 5]]) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(1, 0.95, 0.88).multiplyScalar(i), side: THREE.DoubleSide }));
    m.position.set(x, y, z);
    m.lookAt(0, 0, 0);
    s.add(m);
  }
  const pm = new THREE.PMREMGenerator(r), rt = pm.fromScene(s, 0.03, 0.1, 30);
  pm.dispose();
  disposeTree(s);
  return rt;
}
export class Show {
  constructor(host, setId, { alpha = false } = {}) {
    this.host = host;
    if (getComputedStyle(host).position === "static") host.style.position = "relative";
    this.user = { host, onOwn: () => this.resize(), onRestore: () => this.relight() };
    this.dead = false;
    this.paused = false;
    this.t = 0;
    this.rate = 1;
    this.ups = /* @__PURE__ */ new Set();
    this.scene = new THREE.Scene();
    this.cam = new THREE.PerspectiveCamera(35, 1, 0.08, 90);
    this.scene.add(this.cam);
    this.tw = new Tweens();
    this.dir = new Director(this.cam);
    this.fx = new FX(this.scene, this.cam, this.tw);
    this.set = buildSet(setId);
    this.scene.add(this.set.group);
    this.alpha = alpha;
    this.dpr = Math.min(2, window.devicePixelRatio || 1);
    this.slowT = 0;
    this.shadows = true;
    this.lights();
    acquire(this.user);
    this.relight();
    this.resize();
    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(host);
    this.loop = this.loop.bind(this);
    this.last = performance.now();
    this.raf = requestAnimationFrame(this.loop);
  }
  get r() {
    return renderer();
  }
  lights() {
    const L = this.set.look, s = this.scene;
    this.hemi = new THREE.HemisphereLight(L.hemi[0], L.hemi[1], L.hemi[2] * 0.8);
    this.key = new THREE.DirectionalLight(L.key[0], L.key[1]);
    this.key.position.set(...L.key[2]);
    const k = this.key;
    k.castShadow = true;
    k.shadow.mapSize.set(1024, 1024);
    Object.assign(k.shadow.camera, { left: -4.2, right: 4.2, top: 4.2, bottom: -3, near: 0.5, far: 16 });
    k.shadow.normalBias = 0.03;
    k.shadow.bias = -6e-4;
    k.shadow.radius = 5;
    this.fill = new THREE.PointLight(L.fill[0], L.fill[1], 12, 1.6);
    this.fill.position.set(...L.fill[2]);
    this.front = new THREE.DirectionalLight("#fff4e6", 0.7);
    this.front.position.set(0, 1.2, 6);
    this.spot = new THREE.SpotLight("#fff1d6", 0, 14, 0.32, 0.6, 1);
    this.spot.position.set(0, 7, 3);
    s.add(this.spot, this.spot.target);
    s.add(this.hemi, k, k.target, this.fill, this.front);
    if (L.fog) s.fog = new THREE.Fog(L.fog[0], L.fog[1], L.fog[2]);
    if (L.bg) s.background = new THREE.Color(L.bg);
    rim.color.value.set(L.rim);
    this.mood = { hemi: this.hemi.intensity, key: L.key[1], fill: L.fill[1], front: 0.7, env: 0.55, exp: 1.02, spot: 0, kc: new THREE.Color(L.key[0]), hc: new THREE.Color(L.hemi[0]), fc: new THREE.Color(L.fill[0]) };
    this.base = { ...this.mood, kc: this.mood.kc.clone(), hc: this.mood.hc.clone(), fc: this.mood.fc.clone() };
    this.applyMood(this.mood);
  }
  relight() {
    this.rt?.dispose();
    this.rt = envMap(this.r, this.set.look.env);
    this.scene.environment = this.rt.texture;
  }
  applyMood(m) {
    this.hemi.intensity = m.hemi;
    this.key.intensity = m.key;
    this.fill.intensity = m.fill;
    this.front.intensity = m.front;
    this.scene.environmentIntensity = m.env;
    this.scene.backgroundIntensity = Math.min(1, m.exp);
    this.exposure = m.exp;
    this.spot.intensity = m.spot;
    this.key.color.copy(m.kc);
    this.hemi.color.copy(m.hc);
    this.fill.color.copy(m.fc);
  }
  setMood(n) {
    const b = this.base, C = (c) => new THREE.Color(c);
    const T = { normal: {}, dark: { hemi: b.hemi * 0.38, key: b.key * 0.32, fill: b.fill * 1.6, front: 0.85, env: 0.26, exp: 0.95, kc: C("#9ab4e8"), hc: C("#7088c0") }, red: { hemi: b.hemi * 0.55, key: b.key * 0.75, fill: 26, front: 0.55, env: 0.34, kc: C("#ff8c70"), hc: C("#ffa694"), fc: C("#ff2a1c") }, spot: { hemi: b.hemi * 0.34, key: b.key * 0.18, fill: b.fill * 0.5, front: 0.75, env: 0.2, spot: 90, exp: 1 }, sunset: { hemi: b.hemi * 0.7, key: b.key * 1.15, fill: b.fill * 1.4, kc: C("#ffa45c"), hc: C("#ffc4a0"), fc: C("#ff8a5a") } }[n];
    if (!T) {
      console.warn("stage: unknown light", n);
      return;
    }
    const to = { ...b, ...T }, f = { ...this.mood, kc: this.mood.kc.clone(), hc: this.mood.hc.clone(), fc: this.mood.fc.clone() };
    this.tw.to(0.6, (k) => {
      for (const q of ["hemi", "key", "fill", "front", "env", "exp", "spot"]) this.mood[q] = lerp(f[q], to[q], k);
      for (const q of ["kc", "hc", "fc"]) this.mood[q].copy(f[q]).lerp(to[q], k);
      this.applyMood(this.mood);
    });
  }
  resize() {
    if (this.dead || !isOwner(this.user)) return;
    const w = this.host.clientWidth || 1, h = this.host.clientHeight || 1;
    const r = this.r;
    r.setPixelRatio(this.dpr);
    r.setSize(w, h, false);
    r.setScissorTest(false);
    r.setViewport(0, 0, w, h);
    this.dir.resize(w, h);
    this.w = w;
    this.h = h;
    this.fx.size(h * this.dpr, this.cam);
    this.onResize?.(w, h);
    if (!this.busy) this.draw();
  }
  loop(now) {
    if (this.dead) return;
    this.raf = requestAnimationFrame(this.loop);
    const raw = (now - this.last) / 1e3;
    this.last = now;
    if (this.paused || document.hidden || !isOwner(this.user) || this.r.lost) return;
    if (raw < 0.25 && this.t > 1.5) {
      this.slowT = lerp(this.slowT, raw, 0.04);
      if (this.slowT > 0.026 && this.dpr > 1) {
        this.dpr = Math.max(1, this.dpr - 0.25);
        this.slowT = 0.016;
        this.resize();
      } else if (this.slowT > 0.034 && this.shadows) {
        this.shadows = false;
        this.key.castShadow = false;
        this.slowT = 0.016;
      }
    }
    const all = clamp(raw, 0, 0.3), n = Math.max(1, Math.ceil(all / 0.05));
    this.hold = true;
    for (let i = 1; i < n && !this.dead; i++) this.tick(all / n * this.rate);
    this.hold = false;
    if (!this.dead) this.tick(all / n * this.rate);
  }
  tick(dt) {
    this.busy = true;
    this.t += dt;
    const d = dt * this.fx.slow;
    this.tw.step(dt);
    this.set.update(d, this.t);
    for (const u of this.ups) u(d, this.t);
    this.fx.step(d);
    this.dir.step(dt, this.fx.shake);
    this.busy = false;
    this.draw();
  }
  draw() {
    const r = this.r;
    if (this.hold || r.lost || !this.dir.shot || !isOwner(this.user)) return;
    r.toneMappingExposure = this.exposure;
    rim.color.value.set(this.set.look.rim);
    r.render(this.scene, this.cam);
  }
  dispose() {
    if (this.dead) return;
    this.dead = true;
    cancelAnimationFrame(this.raf);
    this.ro.disconnect();
    this.set.dispose();
    this.tw.clear();
    this.ups.clear();
    disposeTree(this.scene);
    this.fx.tex.dispose();
    this.rt?.dispose();
    this.scene.clear();
    this.r.renderLists.dispose();
    release(this.user);
  }
}
