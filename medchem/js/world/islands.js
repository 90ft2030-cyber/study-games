import * as THREE from "../../vendor/three/build/three.module.js";
import { GLTFLoader } from "../../vendor/three/examples/jsm/loaders/GLTFLoader.js";
import * as SkeletonUtils from "../../vendor/three/examples/jsm/utils/SkeletonUtils.js";
import { kitMaterial } from "./kitmat.js";
import { ATMOS, patch, lerp, clamp, damp, smooth, rng } from "./util.js";
const THEMES = ["gut", "liver", "kidney", "virus", "brain", "farm", "skin", "throat", "lungs", "trophy"], DZ = 18;
const D = new THREE.Object3D(), C = new THREE.Color(), V = new THREE.Vector3();
export class Islands {
  constructor(ctx) {
    Object.assign(this, { ctx, list: [], cache: {}, focused: null, bounds: { x0: 0, x1: 0, z0: 0, z1: 0 } });
    this.loader = new GLTFLoader();
    this.root = new THREE.Group();
    ctx.scene.add(this.root);
    this.dyn = [];
    this.gen = 0;
  }
  async gltf(n) {
    return this.cache[n] || (this.cache[n] = this.loader.loadAsync(this.ctx.base + "m/" + n + ".glb").then((g) => {
      this.ctx.bin.tree(g.scene);
      return g;
    }));
  }
  async load() {
    const g = await this.gltf("isl_common"), { U, tex, bin } = this.ctx;
    this.geo = {};
    g.scene.traverse((o) => {
      if (o.isMesh) this.geo[o.name] = o.geometry;
    });
    const mk = (k, x) => bin.add(kitMaterial(U, tex, k, x));
    this.mat = { plant: mk("plant"), cloth: mk("cloth"), still: mk("still"), crystal: mk("still", { uGlowK: { value: 1 } }), germ: mk("germ") };
    this.ctx.mk = mk;
    this.ctx.geo = this.geo;
  }
  get(id) {
    return this.list.find((i) => i.id === String(id)) || null;
  }
  nearest(x, z) {
    let b = null, m = 1e9;
    for (const i of this.list) {
      const d = Math.hypot(i.x - x, i.z - z);
      if (d < m) {
        m = d;
        b = i;
      }
    }
    return b;
  }
  inside(x, z) {
    for (const i of this.list) {
      if (i.floating) continue;
      const dx = x - i.x, dz = z - i.z, r = Math.hypot(dx, dz);
      if (r > 13) continue;
      const a = (Math.atan2(dz, dx) / 6.28318 % 1 + 1) % 1 * i.shore.length;
      if (r < i.shore[Math.floor(a) % i.shore.length]) return true;
    }
    return false;
  }
  pick(ray) {
    let best = null, bt = 1e9;
    const s = this._s || (this._s = new THREE.Sphere());
    for (const i of this.list) for (const [y, r] of [[1, 7.2], [i.lookY - i.y, 4.3], [(i.labelY - i.y) * 0.8, 2.6]]) {
      s.center.set(i.x, i.y + y, i.z);
      s.radius = r;
      if (y === 1) {
        const t = (i.y + 1.2 - ray.origin.y) / ray.direction.y;
        if (!(t > 0)) continue;
        V.copy(ray.direction).multiplyScalar(t).add(ray.origin);
        if (Math.hypot(V.x - i.x, V.z - i.z) < 7.6 && t < bt) {
          bt = t;
          best = i;
        }
      } else if (ray.intersectSphere(s, V)) {
        const t = V.distanceTo(ray.origin);
        if (t < bt) {
          bt = t;
          best = i;
        }
      }
    }
    return best;
  }
  poke(i, s = 1) {
    if (i) {
      i.poke = 1;
      i.pokeS = s;
    }
  }
  cheer(i) {
    if (i) {
      i.cheer = 1;
    }
  }
  // Positions first (sync), models stream in afterwards, nearest first.
  set(list) {
    const same = list.length === this.list.length && list.every((l, k) => String(l.id) === this.list[k].id && l.theme === this.list[k].theme);
    if (same) {
      list.forEach((l, k) => Object.assign(this.list[k], { title: l.title, goal: clamp(l.progress || 0), locked: !!l.locked, color: l.color || this.list[k].color }));
      this.tint();
      return;
    }
    this.clear();
    const gen = ++this.gen;
    list.forEach((l, k) => {
      const theme = THEMES.includes(l.theme) ? l.theme : THEMES[k % 9], fl = theme === "trophy", r = rng(k * 77 + 5), s = k % 2 ? -1 : 1;
      const x = fl ? 0 : s * (5.5 + r() * 0.7), z = -k * DZ - (fl ? 9 : r() * 1.5), y = fl ? 5.2 : 0;
      const i = { id: String(l.id), title: l.title, theme, color: l.color || "#34c6d6", goal: clamp(l.progress || 0), prog: 0, locked: !!l.locked, x, y, z, rot: 0, floating: fl, shore: Array(64).fill(8), labelY: y + 11, lookY: y + 5, poke: 0, cheer: 0, lock: l.locked ? 1 : 0, g: new THREE.Group() };
      i.g.position.set(x, y, z);
      this.root.add(i.g);
      this.list.push(i);
    });
    const xs = this.list.map((i) => i.x), zs = this.list.map((i) => i.z);
    this.bounds = { x0: Math.min(...xs, 0), x1: Math.max(...xs, 0), z0: Math.min(...zs) - 2, z1: Math.max(...zs) + 3 };
    this.ready = (async () => {
      for (const i of this.list) {
        if (gen !== this.gen) return;
        try {
          await this.build(i, gen);
        } catch (e) {
          console.warn("island", i.theme, e.message);
        }
      }
      if (gen !== this.gen) return;
      this.scatter();
    })();
  }
  async build(i, gen) {
    const g = await this.gltf("isl_" + i.theme);
    if (gen !== this.gen) return;
    const { U, tex, bin } = this.ctx, n = {};
    let meta = {};
    g.scene.traverse((o) => {
      if (o.isMesh) n[o.name] = o;
      if (o.name === "meta") meta = o.userData;
    });
    i.meta = meta;
    i.shore = meta.shore;
    i.labelY = i.y + meta.top + 1.2;
    i.lookY = i.y + meta.look * 0.92;
    i.mat = bin.add(kitMaterial(U, tex, "isl"));
    i.u = i.mat.userData.u;
    i.u.uLock.value = i.lock;
    this.ctx.scenes.dress(i);
    const q = this.pair(i.theme, n.hi.geometry, n.lo.geometry), hi = i.hi = new THREE.Mesh(q.hi, i.mat), lo = i.lo = new THREE.Mesh(q.lo, i.mat);
    hi.onBeforeShadow = () => q.hi.setDrawRange(q.n, q.m);
    hi.onAfterShadow = () => q.hi.setDrawRange(0, q.n);
    hi.castShadow = hi.receiveShadow = lo.receiveShadow = true;
    lo.layers.set(1);
    i.g.add(hi, lo);
    i.spin = [];
    for (const k in n) if (k.startsWith("spin") || k.startsWith("orb")) {
      const e = n[k].userData, m = k.startsWith("orb") ? new THREE.InstancedMesh(n[k].geometry, bin.add(kitMaterial(U, tex, "still")), e.n) : new THREE.Mesh(n[k].geometry, i.mat);
      m.castShadow = true;
      if (!k.startsWith("orb")) m.layers.enable(1);
      m.position.copy(n[k].position);
      if (m.isInstancedMesh) m.frustumCulled = false;
      i.g.add(m);
      i.spin.push({ m, e, y: m.position.y });
    }
    if (i.floating) this.float(i);
    if (meta.germs) this.germs(i, meta);
    if (meta.farm) await this.animals(i, gen);
    i.show = 1;
    this.onShore?.();
  }
  // hi and lo share one vertex buffer; the shadow pass draws only the lo range of it
  pair(k, a, b) {
    const P = this.pairs || (this.pairs = {});
    if (P[k]) return P[k];
    const { bin } = this.ctx, hi = bin.add(new THREE.BufferGeometry()), lo = bin.add(new THREE.BufferGeometry()), na = a.attributes.position.count, nb = b.attributes.position.count;
    for (const n in a.attributes) {
      const x = a.attributes[n], y = b.attributes[n];
      const flat = (t2) => {
        if (!t2.isInterleavedBufferAttribute) return t2.array;
        const o2 = new t2.data.array.constructor(t2.count * t2.itemSize);
        for (let i = 0; i < t2.count; i++) for (let j = 0; j < t2.itemSize; j++) o2[i * t2.itemSize + j] = t2.data.array[i * t2.data.stride + t2.offset + j];
        return o2;
      };
      const u = flat(x), v = flat(y), s = x.itemSize, z = s === 3 && u.BYTES_PER_ELEMENT === 1 ? 4 : s, o = new u.constructor((na + nb) * z);
      for (let i = 0; i < na + nb; i++) for (let j = 0; j < s; j++) o[i * z + j] = i < na ? u[i * s + j] : v[(i - na) * s + j];
      const t = new THREE.BufferAttribute(o, z, x.normalized);
      hi.setAttribute(n, t);
      lo.setAttribute(n, t);
    }
    const I = new Uint16Array(a.index.count + b.index.count);
    I.set(a.index.array);
    for (let i = 0; i < b.index.count; i++) I[a.index.count + i] = b.index.array[i] + na;
    const ix = new THREE.BufferAttribute(I, 1);
    hi.setIndex(ix);
    lo.setIndex(ix);
    const q = { hi, lo, n: a.index.count, m: b.index.count };
    hi.setDrawRange(0, q.n);
    lo.setDrawRange(q.n, q.m);
    hi.boundingSphere = lo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 3, 0), 17.5);
    if (na + nb > 65535) throw new Error("mesh too big");
    return P[k] = q;
  }
  float(i) {
    const { U, bin, tex } = this.ctx, b = new THREE.Mesh(this.geo.belly, i.mat);
    b.scale.set(8.7, 7.8, 8.7);
    b.position.y = -0.35;
    b.castShadow = true;
    b.layers.enable(1);
    i.g.add(b);
    this.falls ||= [];
    const P = [], T = [], I = [];
    for (const [a, w] of [[1.12, 1.5], [2.25, 1.1], [0.35, 0.9]]) {
      const nx = Math.cos(a), nz = Math.sin(a), base = P.length / 3;
      for (let j = 0; j <= 14; j++) for (let k = 0; k <= 4; k++) {
        const t = j / 14, u = k / 4 - 0.5, r = 7 + 1.9 * Math.min(1, t * 3.2) + 0.5 * t, y = j < 2 ? 0.75 - j * 0.12 : 0.62 - Math.pow((j - 1) / 13, 1.5) * (i.y + 1), ww = w * (1 + t * 0.7);
        P.push(nx * r - nz * u * ww * 2, y, nz * r + nx * u * ww * 2);
        T.push(k / 4, t);
        if (j < 14 && k < 4) {
          const q = base + j * 5 + k;
          I.push(q, q + 5, q + 1, q + 1, q + 5, q + 6);
        }
      }
    }
    const g = bin.add(new THREE.BufferGeometry());
    g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(T, 2));
    g.setIndex(I);
    const m = new THREE.Mesh(g, bin.add(new THREE.ShaderMaterial({
      uniforms: { ...U, t: { value: tex.ocean }, d: { value: tex.detail } },
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      vertexShader: "varying vec2 vU; varying vec3 vW; void main(){ vU=uv; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",
      fragmentShader: `${ATMOS} varying vec2 vU; varying vec3 vW; uniform sampler2D t,d; void main(){ float v=pow(vU.y,.7); float a=texture2D(t,vec2(vU.x*.32,v*.9-uTime*.42)).b, b=texture2D(d,vec2(vU.x*.9,v*.45-uTime*.62)).b; float s=clamp(a*.7+b*.8,0.,1.5); float e=smoothstep(0.,.22,vU.x)*smoothstep(1.,.78,vU.x); float al=e*(.45+.55*smoothstep(.4,.95,s))*mix(1.,.55,vU.y); vec3 c=mix(vec3(.10,.42,.46),vec3(1.),smoothstep(.35,1.,s)*.8+.2)*(uAmb*.85+uSunCol*.15); c=applyHaze(c,vW,cameraPosition); gl_FragColor=vec4(c,al*.92);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
    })));
    m.renderOrder = 12;
    i.g.add(m);
    i.falls = [[1.12, 9.4], [2.25, 9.4], [0.35, 9.4]];
  }
  inst(geo, mat, n, anim) {
    const m = new THREE.InstancedMesh(geo, mat, n);
    if (anim) {
      m.geometry = geo.clone();
      this.ctx.bin.add(m.geometry);
      const a = new Float32Array(n * 4);
      m.geometry.setAttribute("aAnim", new THREE.InstancedBufferAttribute(a, 4));
      m.anim = a;
    }
    m.frustumCulled = false;
    this.ctx.bin.add(m);
    return m;
  }
  germs(i, meta) {
    const m = this.inst(this.geo.germ, this.mat.germ, meta.germs, true), r = rng(9);
    for (let k = 0; k < meta.germs; k++) m.anim.set([1, k * 1.7, 0, 0], k * 4);
    i.g.add(m);
    const G = [...Array(meta.germs).keys()].map((k) => ({ r: 2.5 + r() * 0.8, a: r() * 6.28, s: (0.16 + r() * 0.22) * (k % 2 ? 1 : -1), h: k > 4 ? 1 : 0, p: r() * 9, z: 1 + r() * 0.5 }));
    i.tick = (t) => {
      G.forEach((q, k) => {
        const a = q.a + t * q.s, hop = Math.abs(Math.sin(t * 2.6 + q.p));
        D.position.set(Math.cos(a) * q.r, meta.plaza + 0.42 + hop * 0.3 + (q.h ? 3.2 + 1.4 * Math.sin(t * 0.5 + q.p) : 0), Math.sin(a) * q.r);
        if (q.h) {
          D.position.x = Math.cos(a) * 3.2;
          D.position.z = Math.sin(a) * 2.2;
        }
        D.rotation.set(0, -a - (q.s > 0 ? Math.PI / 2 : -Math.PI / 2), Math.sin(t * 5.2 + q.p) * 0.18);
        D.scale.setScalar(q.z * 1.15);
        D.updateMatrix();
        m.setMatrixAt(k, D.matrix);
      });
      m.instanceMatrix.needsUpdate = true;
    };
  }
  async animals(i, gen) {
    const defs = [["isl_cow", 0.3, 3.1, 1.6, 1], ["isl_sheep", 0.24, -1.2, 3, 2], ["isl_pig", 0.21, 1.5, 3.4, 1]], { U, bin } = this.ctx;
    i.mix = [];
    i.beasts = [];
    for (const [f, s, x, z, n] of defs) {
      const g = await this.gltf(f).catch(() => null);
      if (!g || gen !== this.gen) continue;
      for (let k = 0; k < n; k++) {
        const o = SkeletonUtils.clone(g.scene), w = new THREE.Group();
        w.add(o);
        o.traverse((m) => {
          if (m.isMesh) {
            if (!m.material.userData.kit) {
              m.material = bin.add(patch(m.material.clone(), U, { key: "beast" }));
              m.material.userData.kit = 1;
            }
            m.castShadow = true;
            m.frustumCulled = false;
          }
        });
        w.scale.setScalar(s);
        i.g.add(w);
        const mx = new THREE.AnimationMixer(o), A = {};
        for (const c of g.animations) A[c.name] = mx.clipAction(c);
        A.Idle?.play();
        A.Walk?.play();
        A.Walk?.setEffectiveWeight(0);
        i.mix.push(mx);
        i.beasts.push({ w, A, x: x + k * 1.6, z: z - k * 1.1, a: k * 2, tx: x, tz: z, wait: 1 + k * 2 + s, go: 0, sp: 0.5, r: rng(f.length * 7 + k * 13 + s * 100) });
      }
    }
  }
  // Everything that repeats is instanced across all islands: one draw call per kind.
  scatter() {
    const { bin, tex, U } = this.ctx, L = this.list.filter((i) => i.meta), by = {};
    if (!L.length) return;
    for (const i of L) for (const v of i.meta.veg) (by[v[0]] ||= []).push([i, ...v.slice(1)]);
    this.plants = [];
    for (const k in by) {
      const m = this.inst(this.geo[k], this.mat.plant, by[k].length);
      by[k].forEach(([i, x, y, z, s, r], n) => {
        D.position.set(i.x + x, i.y + y - 0.03, i.z + z);
        D.rotation.set(0, r, 0);
        D.scale.setScalar(s);
        D.updateMatrix();
        m.setMatrixAt(n, D.matrix);
        const j = 0.92 + 0.16 * (n * 37 % 11) / 11;
        C.setRGB(j, j * (0.98 + 0.04 * (n % 3)), j * 0.95);
        m.setColorAt(n, C);
      });
      m.castShadow = k[0] === "p";
      m.onBeforeShadow = () => {
        m.full = m.count;
        m.count = m.near;
      };
      m.onAfterShadow = () => {
        m.count = m.full;
      };
      m.receiveShadow = true;
      this.root.add(m);
      this.dyn.push(m);
      m.all = m.instanceMatrix.array.slice();
      m.allC = m.instanceColor.array.slice();
      m.own = by[k].map((v) => v[0]);
      m.far = { grass: 40, flower: 66, bush: 84 }[k] || 150;
      this.plants.push(m);
    }
    const cr = this.crystal = this.inst(this.geo.crystal, this.mat.crystal, L.length * 8), cl = this.cloth = this.inst(this.geo.cloth, this.mat.cloth, L.length), po = this.inst(this.geo.pole, this.mat.still, L.length), la = this.inst(this.geo.lamp, this.mat.still, L.length * 4);
    L.forEach((i, a) => {
      i.ix = a;
      const f = i.meta.flag;
      D.position.set(i.x + f[0], i.y + f[1], i.z + f[2]);
      D.rotation.set(0, 0, 0);
      D.scale.setScalar(1.25);
      D.updateMatrix();
      po.setMatrixAt(a, D.matrix);
      i.meta.lamps.forEach((l, k) => {
        D.position.set(i.x + l[0], i.y + l[1] - 0.02, i.z + l[2]);
        D.rotation.set(0, k, 0);
        D.scale.setScalar(0.95);
        D.updateMatrix();
        la.setMatrixAt(a * 4 + k, D.matrix);
      });
      i.crot = i.meta.crystals.map((_, k) => k * 2.1 + a);
    });
    po.castShadow = true;
    for (const m of [cr, cl, po, la]) {
      this.root.add(m);
      this.dyn.push(m);
    }
    this.particles(L);
    this.arcs(L);
    this.beams(L);
    this.tint(true);
    void bin;
    void tex;
    void U;
  }
  tint(force) {
    if (!this.crystal) return;
    for (const i of this.list) if (i.meta) {
      C.set(i.color);
      for (let k = 0; k < 8; k++) this.crystal.setColorAt(i.ix * 8 + k, C);
      C.set(i.color);
      C.r = Math.sqrt(C.r);
      C.g = Math.sqrt(C.g);
      C.b = Math.sqrt(C.b);
      this.cloth.setColorAt(i.ix, C);
      for (let k = 0; k < 8; k++) this.crystal.setColorAt(i.ix * 8 + k, C);
    }
    this.crystal.instanceColor.needsUpdate = this.cloth.instanceColor.needsUpdate = true;
    i_dirty(this);
    void force;
  }
  // GPU-only particles: lamp and crystal halos, fountain, breath, pollen/fireflies, waterfall mist. One draw call.
  particles(L) {
    const O = [], A = [], K = [], add = (x, y, z, type, seed, size, col, a = 1) => {
      O.push(x, y, z, type);
      A.push(seed, size, a, 0);
      C.set(col);
      K.push(C.r, C.g, C.b);
    }, r = rng(31);
    this.halo = [];
    for (const i of L) {
      const m = i.meta, X = i.x, Y = i.y, Z = i.z;
      m.lamps.forEach((l) => add(X + l[0], Y + l[1] + 0.95, Z + l[2], 0, r(), 3, "#ffb45a", 0.9));
      m.path.forEach((p2, k) => k % 2 || add(X + p2[0], Y + p2[1] + 0.2, Z + p2[2], 0, r(), 2.6, "#38d8ee", 0.34));
      for (let k = 0; k < 9; k++) {
        const a = r() * 6.28, q = 2.5 + r() * 5;
        add(X + Math.cos(a) * q, Y + 1.6 + r() * 3.5, Z + Math.sin(a) * q, 1, r(), 0.34 + r() * 0.2, "#ffe08a");
      }
      if (m.fountain) for (let k = 0; k < 300; k++) add(X + m.fountain[0], Y + m.fountain[1], Z + m.fountain[2], 2, r(), 0.1 + r() * 0.13, "#c8f6ff");
      if (m.mist) for (let k = 0; k < 16; k++) add(X + m.mist[0], Y + m.mist[1], Z + m.mist[2], 3, k / 16, 2.2, "#e8f4ff");
      if (m.arcs) add(X, Y + m.arcs[1], Z, 0, 0.3, 9, "#46d4ff", 0.3);
      if (m.sparks) for (let k = 0; k < 26; k++) {
        const a = r() * 6.28, b = r() * 1.4, q = m.sparks[3];
        add(X + Math.cos(a) * Math.cos(b) * q * 0.85, Y + m.sparks[1] + Math.sin(b) * q * 0.75, Z + m.sparks[2] + Math.sin(a) * Math.cos(b) * q * 1.05, 4, r(), 0.9 + r() * 0.8, r() > 0.5 ? "#5fe6ff" : "#ffd36a");
      }
      if (i.falls) for (const [a, q] of i.falls) for (let k = 0; k < 9; k++) add(X + Math.cos(a) * q, 0.3, Z + Math.sin(a) * q, 5, k / 9, 2.4 + r() * 1.8, "#ffffff");
      if (m.beam) for (let k = 0; k < 26; k++) add(X, Y + 3, Z, 6, r(), 0.5 + r() * 0.4, "#ffd97a");
    }
    const g = this.ctx.bin.add(new THREE.BufferGeometry());
    g.setAttribute("position", new THREE.Float32BufferAttribute(O.filter((_, i) => i % 4 < 3), 3));
    g.setAttribute("o", new THREE.Float32BufferAttribute(O, 4));
    g.setAttribute("a", new THREE.Float32BufferAttribute(A, 4));
    g.setAttribute("k", new THREE.Float32BufferAttribute(K, 3));
    this.pu = { ...this.ctx.U, uH: { value: 800 } };
    const p = this.pts = new THREE.Points(g, this.ctx.bin.add(new THREE.ShaderMaterial({
      uniforms: this.pu,
      transparent: true,
      depthWrite: false,
      blending: THREE.CustomBlending,
      blendSrc: THREE.OneFactor,
      blendDst: THREE.OneMinusSrcAlphaFactor,
      vertexShader: `${ATMOS} uniform float uH; attribute vec4 o,a; attribute vec3 k; varying vec4 vC; varying float vT; void main(){ vec3 p=o.xyz; float s=a.y,T=o.w,al=a.z,add=1.; vec3 c=k; vT=0.; float t=uTime;
        if(T<.5){ al*=mix(.10,.85,uNight)*(.85+.15*sin(t*2.+a.x*40.)); }
        else if(T<1.5){ float h=a.x*50.; p+=vec3(sin(t*.31+h)*1.6,sin(t*.43+h*2.)*.9,cos(t*.27+h*3.)*1.6); al=mix(.30,1.15*pow(.5+.5*sin(t*1.8+h*5.),2.),uNight); c=mix(vec3(1.,.95,.8),vec3(.75,1.,.25),uNight); s*=mix(.45,1.,uNight); }
        else if(T<2.5){ float l=fract(t*.62+a.x*7.13); float an=a.x*6.283*13.; an=floor(an*1.4)/1.4+.12*sin(an*9.); float q=.62+.4*fract(a.x*91.); p+=vec3(cos(an)*q*l*1.5,2.6*l-4.4*l*l+.1,sin(an)*q*l*1.5); al=.62*smoothstep(1.,.75,l)*smoothstep(0.,.05,l); add=.25; c=uAmb*.7+uSunCol*.22; vT=1.; }
        else if(T<3.5){ float b=.5+.5*sin(t*1.25+3.6); float l=fract(t*.1989+a.x); p+=vec3(sin(a.x*40.)*l*1.6+l*l*1.4,l*3.6,cos(a.x*31.)*l*1.2); s*=.3+l*1.5; al=.30*smoothstep(1.,.3,l)*smoothstep(0.,.1,l)*(.5+.5*b); add=0.; c=uAmb*.9+uSunCol*.2; vT=2.; }
        else if(T<4.5){ float q=fract(t*(.5+a.x*.6)+a.x*17.); al=pow(1.-q,3.)*step(.35,fract(a.x*77.+floor(t*(.5+a.x*.6)+a.x*17.)*.37))*1.0; s*=.5+q; }
        else if(T<5.5){ float l=fract(t*.32+a.x); p+=vec3(sin(a.x*50.)*1.6*l,l*1.7,cos(a.x*61.)*1.2*l+l); s*=.5+l; al=.11*(1.-l)*smoothstep(0.,.15,l); add=0.; c=uAmb*.9+uSunCol*.25; vT=2.; }
        else { float l=fract(t*.16+a.x); float an=a.x*77.+t*.6; p+=vec3(cos(an)*(1.2+a.x*1.4),l*7.,sin(an)*(1.2+a.x*1.4)); al=sin(l*3.1416)*.9; }
        vec4 v=viewMatrix*vec4(p,1.); if(vT<.5) v.xyz*=1.-min(.7/length(v.xyz),.2); float d=-v.z; vec3 cc=mix(c,hazeCol(p-cameraPosition),(1.-add)*(1.-exp(-pow(d*uHazeD,1.35)))); al*=mix(1.,exp(-d*.006),add); vC=vec4(cc*al,al*(1.-add)); gl_Position=projectionMatrix*v; gl_PointSize=clamp(s*uH/d,1.,220.);  }`,
      fragmentShader: `varying vec4 vC; varying float vT; void main(){ vec2 q=gl_PointCoord*2.-1.; float d=dot(q,q); if(d>1.)discard; float f=vT<.5?exp(-d*5.)*.8+exp(-d*38.)*1.1-.006:(vT<1.5?smoothstep(1.,.2,d):exp(-d*3.2)-.04); gl_FragColor=vC*max(f,0.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
    })));
    p.frustumCulled = false;
    p.renderOrder = 14;
    this.root.add(p);
    this.dyn.push(p);
  }
  // crackling energy between the pylons of the virus chamber and across the brain
  arcs(L) {
    const P = [], Q = [], S = [], I = [], seg = 9, r = rng(3);
    for (const i of L) {
      const m2 = i.meta, set = [];
      if (m2.arcs) for (let k = 0; k < 3; k++) {
        const a = Math.PI / 2 + k * 2.0944, c = [i.x + 2.2 * Math.cos(a), i.y + m2.arcs[1] + 2.5, i.z - 2.2 * Math.sin(a)];
        set.push([c, [i.x + 0.6 * Math.cos(a), i.y + m2.arcs[1] + 1.6, i.z - 0.6 * Math.sin(a)]], [c, [i.x + 2.2 * Math.cos(a + 2.0944), i.y + m2.arcs[1] + 2.5, i.z - 2.2 * Math.sin(a + 2.0944)]]);
      }
      if (m2.sparks) for (let k = 0; k < 7; k++) {
        const a = r() * 6.28, b = a + 0.5 + r() * 0.7, e = 0.1 + r() * 0.7, f = 0.1 + r() * 0.7, q = m2.sparks[3], pt = (a2, e2) => [i.x + Math.cos(a2) * Math.cos(e2) * q * 0.92, i.y + m2.sparks[1] + Math.sin(e2) * q * 0.8 - 0.2, i.z + m2.sparks[2] + Math.sin(a2) * Math.cos(e2) * q * 1.1];
        set.push([pt(a, e), pt(b, f)]);
      }
      for (const [a, b] of set) {
        const s = r(), n = P.length / 3;
        for (let k = 0; k <= seg; k++) for (const w of [-1, 1]) {
          P.push(...a);
          Q.push(...b);
          S.push(k / seg, w, s);
          if (k < seg && w < 0) {
            const o = n + k * 2;
            I.push(o, o + 1, o + 2, o + 2, o + 1, o + 3);
          }
        }
      }
    }
    if (!P.length) return;
    const g = this.ctx.bin.add(new THREE.BufferGeometry());
    g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3));
    g.setAttribute("b", new THREE.Float32BufferAttribute(Q, 3));
    g.setAttribute("s", new THREE.Float32BufferAttribute(S, 3));
    g.setIndex(I);
    const m = new THREE.Mesh(g, this.ctx.bin.add(new THREE.ShaderMaterial({ uniforms: { ...this.ctx.U }, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, vertexShader: `uniform float uTime; attribute vec3 b,s; varying vec2 v; float h(float n){return fract(sin(n)*43758.5)*2.-1.;} void main(){ float st=floor(uTime*14.+s.z*9.); float on=step(.30,fract(s.z*31.+floor(uTime*2.2+s.z*7.)*.618)); vec3 p=mix(position,b,s.x); float e=sin(s.x*3.1416); float L=length(b-position); p+=vec3(h(st+s.x*91.+s.z*7.),h(st*1.3+s.x*57.+s.z*3.),h(st*.7+s.x*33.+s.z*5.))*e*L*.11; p.y+=e*L*.14; vec4 q=viewMatrix*vec4(p,1.); vec4 q2=viewMatrix*vec4(b-position,0.); vec2 n=normalize(vec2(-q2.y,q2.x)+1e-4); q.xy+=n*s.y*.10*on; v=vec2(s.y,on*(.5+.5*h(st+s.z))+.35*on); gl_Position=projectionMatrix*q; }`, fragmentShader: `varying vec2 v; void main(){ float d=abs(v.x); vec3 c=vec3(.25,.75,1.)*exp(-d*4.)*1.6+vec3(1.)*exp(-d*14.)*2.4; gl_FragColor=vec4(c*v.y,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }` })));
    m.frustumCulled = false;
    m.renderOrder = 15;
    this.root.add(m);
    this.dyn.push(m);
  }
  // light shafts: trophy island always, plus a beacon on the island to play next
  beams(L) {
    const n = 3, g = this.ctx.bin.add(new THREE.CylinderGeometry(1, 0.72, 1, 28, 1, true));
    g.translate(0, 0.5, 0);
    this.beamA = new Float32Array(n * 4);
    const ig = new THREE.InstancedBufferGeometry().copy(g);
    this.ctx.bin.add(ig);
    ig.setAttribute("a", this.beamAt = new THREE.InstancedBufferAttribute(this.beamA, 4));
    this.beamC = new Float32Array(n * 4);
    ig.setAttribute("c", this.beamCt = new THREE.InstancedBufferAttribute(this.beamC, 4));
    ig.instanceCount = n;
    const m = new THREE.Mesh(ig, this.ctx.bin.add(new THREE.ShaderMaterial({
      uniforms: { ...this.ctx.U, t: { value: this.ctx.tex.cloud } },
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      vertexShader: `attribute vec4 a,c; varying vec2 vU; varying vec3 vN,vV; varying vec4 vC; void main(){ vU=uv; vC=c; float r=a.w; vec3 p=vec3(position.x*r*(1.+position.y*.5),position.y*30.,position.z*r*(1.+position.y*.5))+a.xyz; vN=normalize(vec3(position.x,0.,position.z)); vV=normalize(cameraPosition-p); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,
      fragmentShader: `uniform float uTime; uniform sampler2D t; varying vec2 vU; varying vec3 vN,vV; varying vec4 vC; void main(){ float f=pow(abs(dot(vN,normalize(vec3(vV.x,0.,vV.z)))),2.2); float n=.55+.9*texture2D(t,vec2(vU.x*2.,vU.y*.4-uTime*.03)).r; float a=f*n*pow(1.-vU.y,1.8)*smoothstep(0.,.14,vU.y)*vC.a; gl_FragColor=vec4(vC.rgb*a,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
    })));
    m.frustumCulled = false;
    m.renderOrder = 16;
    this.root.add(m);
    this.dyn.push(m);
    void L;
  }
  // plants of islands that are off screen or too far are left out of the instance buffers
  cull(t) {
    if (!this.plants || t < (this.cullT || 0)) return;
    this.cullT = t + 0.2;
    const F = this._f || (this._f = new THREE.Frustum()), P = this._p || (this._p = new THREE.Matrix4()), S = this._cs || (this._cs = new THREE.Sphere()), cam = this.ctx.camera;
    F.setFromProjectionMatrix(P.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse));
    let key = "";
    for (const i of this.list) {
      S.center.set(i.x, i.y + 3, i.z);
      S.radius = 13;
      i.dist = cam.position.distanceTo(S.center);
      i.seen = F.intersectsSphere(S);
      key += i.seen ? Math.round(i.dist / 6) + "," : "-";
    }
    if (key === this.cullK) return;
    this.cullK = key;
    const O = this.list.map((i, k) => k).filter((k) => this.list[k].seen && this.list[k].meta).sort((a, b) => this.list[a].dist - this.list[b].dist);
    for (const m of this.plants) {
      let n = 0;
      m.near = 0;
      const A = m.instanceMatrix.array, B = m.instanceColor.array;
      for (const q of O) {
        const o = this.list[q];
        if (o.dist > m.far) break;
        if (o.dist < 33) m.near = -1;
        for (let k = 0; k < m.own.length; k++) {
          if (m.own[k] !== o) continue;
          for (let j = 0; j < 16; j++) A[n * 16 + j] = m.all[k * 16 + j];
          for (let j = 0; j < 3; j++) B[n * 3 + j] = m.allC[k * 3 + j];
          n++;
        }
        if (m.near < 0) m.near = n;
      }
      m.count = n;
      m.visible = n > 0;
      m.instanceMatrix.needsUpdate = m.instanceColor.needsUpdate = true;
    }
  }
  update(dt, t, cam, night) {
    this.cull(t);
    if (this.pu) this.pu.uH.value = this.ctx.renderer.domElement.height / 2 / Math.tan(this.ctx.camera.fov * Math.PI / 360);
    const gk = lerp(1.15, 2.6, night);
    if (this.mat) {
      this.mat.still.userData.u.uGlowK.value = lerp(0.7, 2.6, night);
      this.mat.crystal.userData.u.uGlowK.value = lerp(0.8, 2, night);
    }
    let dirty = false;
    const cp = this.ctx.camera.position;
    for (const i of this.list) i.cd = Math.hypot(cp.x - i.x, cp.z - i.z);
    const rank = this._r ||= [];
    rank.length = 0;
    rank.push(...this.list);
    rank.sort((a, b) => a.cd - (a.near ? 3 : 0) - b.cd + (b.near ? 3 : 0));
    for (const i of this.list) {
      if (!i.meta) continue;
      const d = i.cd, near = d < 60 && (rank.indexOf(i) < 3 || i === this.focused);
      if (near !== i.near) {
        i.near = near;
        for (const s of i.spin) s.m.visible = near || !s.m.isInstancedMesh;
      }
      i.hi.visible = near;
      i.lo.layers.set(near ? 1 : 0);
      i.poke = Math.max(0, i.poke - dt * 2.2);
      i.cheer = Math.max(0, i.cheer - dt * 0.45);
      i.lock = damp(i.lock, i.locked ? 1 : 0, 2, dt);
      i.u.uLock.value = i.lock;
      i.u.uPoke.value = i.poke * i.poke;
      i.u.uGlowK.value = gk * (1 + i.cheer * 2.2);
      i.u.uWave && 0;
      if (i.floating) {
        i.g.position.y = i.y + Math.sin(t * 0.5) * 0.25;
      }
      for (const { m, e, y } of i.spin) {
        if (m.isInstancedMesh) {
          for (let k = 0; k < e.n; k++) {
            const a = t * e.speed * (0.6 + 0.12 * k) + k * 1.257, q = e.r * (1 + 0.12 * Math.sin(t * 0.7 + k));
            D.position.set(Math.cos(a) * q, e.y + Math.sin(a * 1.3 + k) * 1.5, Math.sin(a) * q * 0.9);
            D.rotation.set(t * 0.8 + k, t * 0.6, k);
            D.scale.setScalar(e.scale * (0.8 + 0.12 * k));
            D.updateMatrix();
            m.setMatrixAt(k, D.matrix);
          }
          m.instanceMatrix.needsUpdate = true;
        } else {
          if (e.axis === "z") m.rotation.z = -t * e.speed * (1 + i.cheer * 3);
          else m.rotation.y = t * e.speed * (1 + i.cheer * 4) + (e.tilt ? 0 : 0);
          if (e.tilt) m.rotation.z = Math.sin(t * 0.4) * e.tilt;
          m.position.y = y + Math.sin(t * 1.1) * (e.bob || 0);
        }
      }
      if (near) {
        i.tick?.(t);
        if (i.mix) {
          i.mix.forEach((m) => m.update(dt));
          this.roam(i, dt);
        }
      }
      if (Math.abs(i.prog - i.goal) > 5e-4 || !i.done) {
        i.prog = damp(i.prog, i.goal, 1.6, dt);
        i.done = Math.abs(i.prog - i.goal) < 1e-3;
        dirty = true;
      } else if (i.cheer > 0) dirty = true;
      if (this.crystal && dirty) {
        const p = i.prog * 8;
        i.meta.crystals.forEach((c, k) => {
          const s = clamp(p - k), z = (s > 0 ? 0.45 + 0.55 * s : 0.22) * (1 + 0.15 * i.cheer * Math.sin(t * 9 + k));
          D.position.set(i.x + c[0], i.y + c[1] - 0.04, i.z + c[2]);
          D.rotation.set(0, i.crot[k], 0);
          D.scale.set(z, z * (0.8 + 0.7 * s), z);
          D.updateMatrix();
          this.crystal.setMatrixAt(i.ix * 8 + k, D.matrix);
        });
        const f = i.meta.flag;
        D.position.set(i.x + f[0], i.y + f[1] - 2.1 * 1.25 * (1 - i.prog), i.z + f[2]);
        D.rotation.set(0, -0.55, 0);
        D.scale.setScalar(1.25);
        D.updateMatrix();
        this.cloth.setMatrixAt(i.ix, D.matrix);
      }
    }
    if (dirty && this.crystal) {
      this.crystal.instanceMatrix.needsUpdate = this.cloth.instanceMatrix.needsUpdate = true;
    }
    if (this.beamA) {
      const T = this.list.find((i) => i.floating && i.meta), N = this.list.find((i) => i.meta && !i.locked && i.goal < 1), F = this.list.find((i) => i.cheer > 0);
      const put = (k, i, r, col, a, y = 1) => {
        if (!i) {
          this.beamC[k * 4 + 3] = 0;
          return;
        }
        this.beamA.set([i.x, i.y + y, i.z, r], k * 4);
        C.set(col);
        this.beamC.set([C.r, C.g, C.b, a], k * 4);
      };
      put(0, T, 2.3, "#ffd77e", lerp(0.1, 0.17, night), 5);
      put(1, N, 1, "#bff4ff", lerp(0.1, 0.2, night) * (0.85 + 0.15 * Math.sin(t * 1.4)), N ? N.labelY - N.y - 1.2 : 2);
      put(2, F, 4.2, "#fff0b8", F ? smooth(0, 0.6, F.cheer) * 0.26 : 0);
      this.beamAt.needsUpdate = this.beamCt.needsUpdate = true;
    }
  }
  roam(i, dt) {
    for (const b of i.beasts) {
      if (b.go) {
        const dx = b.tx - b.x, dz = b.tz - b.z, d = Math.hypot(dx, dz);
        if (d < 0.12) {
          b.go = 0;
          b.wait = 1.5 + b.r() * 4;
        } else {
          const s = Math.min(d, b.sp * dt);
          b.x += dx / d * s;
          b.z += dz / d * s;
          let e = Math.atan2(dx, dz) - b.a;
          e = Math.atan2(Math.sin(e), Math.cos(e));
          b.a += e * Math.min(1, dt * 4);
        }
      } else if ((b.wait -= dt) < 0) {
        b.go = 1;
        const a = -0.3 + b.r() * 2.4, q = 1.9 + b.r() * 1.9;
        b.tx = Math.cos(a) * q;
        b.tz = 1.1 + Math.sin(a) * q * 0.8;
      }
      b.m = damp(b.m || 0, b.go, 5, dt);
      b.A.Walk?.setEffectiveWeight(b.m);
      b.A.Idle?.setEffectiveWeight(1 - b.m);
      b.w.position.set(b.x, i.meta.plaza - 0.06, b.z);
      b.w.rotation.y = b.a;
    }
  }
  clear() {
    this.gen++;
    for (const i of this.list) {
      this.root.remove(i.g);
      if (i.mat) {
        i.mat.dispose();
        this.ctx.bin.set.delete(i.mat);
      }
      i.mix?.forEach((m) => m.stopAllAction());
      i.beasts?.forEach((b) => b.w.traverse((m) => {
        if (m.isSkinnedMesh) {
          m.skeleton.dispose();
          m.material.dispose();
          this.ctx.bin.set.delete(m.material);
        }
      }));
    }
    for (const d of this.dyn) {
      this.root.remove(d);
      d.isInstancedMesh && d.dispose();
      if (d.isPoints || d.isMesh && !d.isInstancedMesh) {
        d.geometry.dispose();
        d.material.dispose();
      }
    }
    this.dyn = [];
    this.plants = null;
    this.cullK = "";
    this.cullT = 0;
    this.list = [];
    this.crystal = this.cloth = this.beamA = this.pu = null;
  }
  dispose() {
    this.clear();
    this.ctx.scene.remove(this.root);
    this.cache = {};
    this.pairs = {};
  }
}
function i_dirty(s) {
  for (const i of s.list) i.done = false;
}
