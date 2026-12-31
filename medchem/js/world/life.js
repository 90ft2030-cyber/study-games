import * as THREE from "../../vendor/three/build/three.module.js";
import { ATMOS, WAVE_GLSL, waveAt, rng, lerp, clamp, damp, smooth } from "./util.js";
const D = new THREE.Object3D(), V = new THREE.Vector3(), C = new THREE.Color(), W = { y: 0, nx: 0, nz: 0 }, TAU = Math.PI * 2, NP = 420;
export class Life {
  constructor(ctx) {
    this.ctx = ctx;
    this.root = new THREE.Group();
    ctx.scene.add(this.root);
    this.pool();
    this.boatT = 0.35;
    this.sea = true;
  }
  async load() {
    await Promise.resolve();
    while (!this.ctx.geo) await new Promise((r) => setTimeout(r, 15));
    this.build();
  }
  build() {
    const { mk, geo, islands: I } = this.ctx, r = rng(17);
    const add = (g, k, n, sh) => {
      const m = I.inst(geo[g], k, n, true);
      m.castShadow = !!sh;
      this.root.add(m);
      return m;
    };
    this.gull = add("gull", mk("bird"), 29);
    this.birds = [...Array(29).keys()].map((k) => ({ g: k < 12 ? 0 : k < 22 ? 1 : 2, r: 5 + r() * 9, h: 8 + r() * 8, s: (0.22 + r() * 0.16) * (k % 2 ? 1 : -1), p: r() * TAU, f: 7 + r() * 4, v: k - 22, q: r() }));
    this.birds.forEach((b, k) => this.gull.anim.set([b.f, b.p, 1, 0], k * 4));
    this.dol = add("dolphin", mk("cet"), 4, true);
    this.pods = [...Array(4).keys()].map((k) => ({ k, t: -k * 0.42 - 1.2, x: 0, z: 0, a: 0, was: 0 }));
    this.podAt = null;
    this.whale = add("whale", mk("cet"), 1);
    this.wh = { t: 3.2, x: -24, z: -66, a: -0.3 };
    this.fish = I.inst(geo.fish, this.ctx.bin.add(new THREE.ShaderMaterial({
      uniforms: { ...this.ctx.U },
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      vertexShader: `${WAVE_GLSL} uniform float uTime; attribute vec4 aAnim; varying float a; varying vec3 vW; void main(){ vec3 p=position; float t=p.x*.5+.5; p.z+=sin(uTime*7.+aAnim.y+t*4.)*.10*(1.-t); vec4 w=instanceMatrix*vec4(p,1.); vec3 n; float c; vec3 o=waves(w.xz,uTime,uWave,1.,n,c); w.y=o.y+.05; vW=w.xyz; a=aAnim.z; gl_Position=projectionMatrix*viewMatrix*w; gl_Position.z-=.0012*gl_Position.w; }`,
      fragmentShader: `${ATMOS} varying float a; varying vec3 vW; void main(){ float d=length(vW-cameraPosition); gl_FragColor=vec4(uZenith*.04,a*exp(-d*.014)); 
        #include <colorspace_fragment>
      }`
    })), 30, true);
    this.fish.renderOrder = 11;
    this.root.add(this.fish);
    this.shoal = [...Array(30).keys()].map((k) => ({ s: k % 3, a: r() * TAU, r: 1.5 + r() * 3.4, v: 0.22 + r() * 0.2, z: 0.9 + r() * 0.8, p: r() * 9 }));
    this.shoal.forEach((f, k) => this.fish.anim.set([0, f.p, 0.34, 0], k * 4));
    const mv = (m) => {
      m.castShadow = true;
      m.layers.enable(1);
      m.frustumCulled = false;
      this.root.add(m);
      return m;
    };
    this.mBoat = this.ctx.bin.add(mk("isl"));
    this.boat = mv(new THREE.Mesh(geo.dhow, this.mBoat));
    this.boat.scale.setScalar(1);
    this.mDrone = mk("still");
    this.drone = I.inst(geo.drone, this.mDrone, 3);
    this.root.add(this.drone);
    this.dr = [0, 1, 2].map((k) => ({ from: k * 2, to: k * 2 + 1, t: 0.2 + k * 0.28, p: new THREE.Vector3(), l: new THREE.Vector3(), lean: 0 }));
    this.rotor = I.inst(this.ctx.bin.add(new THREE.CircleGeometry(0.27, 16)), this.ctx.bin.add(new THREE.ShaderMaterial({ uniforms: { ...this.ctx.U }, transparent: true, depthWrite: false, side: THREE.DoubleSide, vertexShader: "varying vec2 v; void main(){ v=position.xy/.27; gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.); }", fragmentShader: "uniform float uTime; varying vec2 v; void main(){ float a=atan(v.y,v.x); float b=.5+.5*cos(a*2.-uTime*38.); gl_FragColor=vec4(vec3(.75,.85,.9),(.10+.30*b*b)*smoothstep(1.,.9,length(v))); }" })), 12);
    this.rotor.renderOrder = 13;
    this.root.add(this.rotor);
  }
  // boat course: always on the open side of each island, back along the outside
  route(I) {
    const L = I.list.filter((i) => !i.floating), p = [];
    if (!L.length) {
      for (let k = 0; k < 8; k++) p.push(new THREE.Vector3(Math.cos(k / 8 * TAU) * 14, 0, -20 + Math.sin(k / 8 * TAU) * 16));
    } else {
      p.push(new THREE.Vector3(-L[0].x * 0.3, 0, L[0].z + 15));
      L.forEach((i, k) => {
        p.push(new THREE.Vector3(-Math.sign(i.x) * 9.6, 0, i.z));
        void k;
      });
      const e = L[L.length - 1].z;
      p.push(new THREE.Vector3(2, 0, e - 17), new THREE.Vector3(24, 0, e - 14), new THREE.Vector3(27, 0, e * 0.5), new THREE.Vector3(24, 0, L[0].z + 8), new THREE.Vector3(9, 0, L[0].z + 17));
    }
    this.curve = new THREE.CatmullRomCurve3(p, true, "centripetal");
    this.len = this.curve.getLength();
    this.curve.arcLengthDivisions = 400;
    this.boatT = L.length > 1 ? 14 / this.len : 0;
  }
  pool() {
    const g = new THREE.InstancedBufferGeometry();
    this.ctx.bin.add(g);
    g.setAttribute("position", new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3));
    g.setIndex([0, 1, 2, 0, 2, 3]);
    this.pA = new Float32Array(NP * 4);
    this.pB = new Float32Array(NP * 4);
    this.pD = new Float32Array(NP * 4);
    g.setAttribute("a", this.aA = new THREE.InstancedBufferAttribute(this.pA, 4).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute("b", this.aB = new THREE.InstancedBufferAttribute(this.pB, 4).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute("d", this.aD = new THREE.InstancedBufferAttribute(this.pD, 4).setUsage(THREE.DynamicDrawUsage));
    this.ps = [];
    const m = this.pm = new THREE.Mesh(g, this.ctx.bin.add(new THREE.ShaderMaterial({
      uniforms: { ...this.ctx.U, tO: { value: this.ctx.tex.ocean } },
      transparent: true,
      depthWrite: false,
      blending: THREE.CustomBlending,
      blendSrc: THREE.OneFactor,
      blendDst: THREE.OneMinusSrcAlphaFactor,
      vertexShader: `attribute vec4 a,b,d; varying vec2 v; varying vec4 c; varying float k; varying vec2 u; void main(){ v=position.xy; u=position.xy*.10+vec2(d.z,d.w); k=d.y; vec4 p=viewMatrix*vec4(a.xyz,1.); vec2 q=position.xy; float s=sin(d.x),e=cos(d.x); q=mat2(e,s,-s,e)*q; if(d.y>1.5) q.x*=cos(d.x*2.3+d.z); p.xy+=q*a.w*vec2(1.,d.y>1.5?.62:1.); c=vec4(b.rgb*b.a,b.a*(1.-step(.5,d.y)*step(d.y,1.5))); gl_Position=projectionMatrix*p; }`,
      fragmentShader: `varying vec2 v; varying vec4 c; varying float k; varying vec2 u; uniform sampler2D tO; void main(){ float d=dot(v,v); float f=k>1.5?1.:(k>.5?exp(-d*5.)*.7+exp(-d*30.):smoothstep(1.,.1,d)*smoothstep(.12,.75,texture2D(tO,u).b+.55-d*.7)); if(k<1.5&&d>1.)discard; gl_FragColor=c*f;
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
    })));
    m.frustumCulled = false;
    m.renderOrder = 20;
    m.visible = false;
    this.root.add(m);
  }
  emit(o) {
    if (this.ps.length >= NP) this.ps.shift();
    this.ps.push(o);
  }
  // kinds: 0 soft matter, 1 light, 2 paper
  splash(x, z, s = 1, dust = null) {
    const U = this.ctx.U, y = dust ? 0.1 : waveAt(x, z, U.uTime.value, U.uWave.value, W).y;
    C.copy(U.uAmb.value).multiplyScalar(0.75).add(V2c(U.uSunCol.value, 0.24));
    if (dust) C.lerp(DC.set(dust), 0.6);
    for (let k = 0; k < 44 * s + 8; k++) {
      const a = Math.random() * TAU, q = (0.5 + Math.random()) * 1.5 * s;
      this.emit({ x: x + Math.cos(a) * 0.15, y: y + 0.05, z: z + Math.sin(a) * 0.15, vx: Math.cos(a) * q, vy: (2.2 + Math.random() * 3.6) * Math.sqrt(s), vz: Math.sin(a) * q, l: 0, m: 0.7 + Math.random() * 0.5, s: (0.035 + Math.random() * 0.085) * (0.6 + s * 0.5), g: 9.8, d: 0.6, r: C.r, gr: C.g, b: C.b, a: 0.8, k: 0, grow: 0.6 });
    }
    for (let k = 0; k < 5; k++) this.emit({ x: x + (Math.random() - 0.5) * s, y: y + 0.2, z: z + (Math.random() - 0.5) * s, vx: 0, vy: 1.1 * s, vz: 0, l: 0, m: 0.8, s: 0.42 * s, g: 1.6, d: 1, r: C.r, gr: C.g, b: C.b, a: 0.3, k: 0, grow: 1.5 });
  }
  burst(x, y, z, col, n = 34, sp = 6) {
    C.set(col);
    for (let k = 0; k < n; k++) {
      const u = Math.random() * 2 - 1, a = Math.random() * TAU, q = Math.sqrt(1 - u * u), s = sp * (0.75 + Math.random() * 0.35);
      this.emit({ x, y, z, vx: q * Math.cos(a) * s, vy: u * s, vz: q * Math.sin(a) * s, l: 0, m: 1.1 + Math.random() * 0.6, s: 0.3, g: 2.4, d: 1.7, r: C.r * 2.2 + 0.3, gr: C.g * 2.2 + 0.3, b: C.b * 2.2 + 0.3, a: 1, k: 1, grow: -0.6 });
    }
  }
  cheer(i, c) {
    const x = i ? i.x : c.x, z = i ? i.z : c.z, y = i ? i.labelY : 9;
    this.show = { t: 0, n: 0, x, y, z, col: i ? i.color : "#ffd35c" };
    this.pods.forEach((p, k) => {
      p.t = -k * 0.22;
    });
    this.podAt = [x + 9, z + 13];
    const P = ["#ffd24d", "#36d6c3", "#ff7a6b", "#ffffff", "#7fb2ff"];
    for (let k = 0; k < 110; k++) {
      C.set(P[k % 5]);
      const a = Math.random() * TAU, s = Math.random() * 5;
      this.emit({ x: x + Math.cos(a) * 0.4, y: y - 1, z: z + Math.sin(a) * 0.4, vx: Math.cos(a) * s, vy: 6 + Math.random() * 7, vz: Math.sin(a) * s, l: 0, m: 2.6 + Math.random() * 1.2, s: 0.11 + Math.random() * 0.07, g: 5, d: 1.3, r: C.r, gr: C.g, b: C.b, a: 1, k: 2, grow: 0, sp: 3 + Math.random() * 6 });
    }
  }
  gloom(i, c) {
    const x = i ? i.x : c.x, z = i ? i.z : c.z, y = i ? i.labelY : 8;
    for (let k = 0; k < 24; k++) {
      const a = Math.random() * TAU, q = Math.random() * 2.4;
      this.emit({ x: x + Math.cos(a) * q, y: y + Math.random(), z: z + Math.sin(a) * q, vx: Math.cos(a) * 0.6, vy: 0.3, vz: Math.sin(a) * 0.6, l: 0, m: 1.7 + Math.random() * 0.6, s: 1.3 + Math.random(), g: -0.1, d: 0.8, r: 0.05, gr: 0.06, b: 0.085, a: 0.34, k: 0, grow: 0.7 });
    }
  }
  setSea(on) {
    this.sea = on;
    for (const m of [this.dol, this.whale, this.fish, this.boat]) if (m) m.visible = on;
  }
  update(dt, t, c, night, wx) {
    if (!this.gull) return;
    const U = this.ctx.U, amp = U.uWave.value, I = this.ctx.islands, cam = this.ctx.camera.position;
    const near = I.focused || I.nearest(c.x, c.z - 8) || c;
    this.bx = damp(this.bx ?? near.x, near.x, 0.5, dt);
    this.bz = damp(this.bz ?? near.z, near.z, 0.5, dt);
    const fade = this.noBirds ? 0 : 1;
    this.birds.forEach((b, k) => {
      let x, y, z, a, bank = 0, f = 1;
      if (b.g < 2) {
        const ox = b.g ? -this.bx * 0.7 : this.bx, oz = this.bz - (b.g ? 26 : 0), w = t * b.s + b.p, R = b.r + 2.5 * Math.sin(t * 0.13 + b.p);
        x = ox + Math.cos(w) * R;
        z = oz + Math.sin(w) * R * 0.8;
        y = b.h + 1.6 * Math.sin(t * 0.37 + b.p * 3) + (I.focused ? 1 : 0);
        a = -w - (b.s > 0 ? Math.PI / 2 : -Math.PI / 2);
        bank = b.s > 0 ? -0.35 : 0.35;
        f = smooth(-0.25, 0.55, Math.sin(t * 0.31 + b.p * 2));
      } else {
        const w = (t * 0.018 + 0.22) % 1 * 2 - 1, s2 = b.v % 2 ? 1 : -1, q = Math.ceil(b.v / 2);
        x = c.x + w * 95 - q * 1.7;
        z = c.z - 62 + s2 * q * 1.5;
        y = 19 + Math.sin(t * 0.4) * 1.2 + Math.sin(t * 0.9 + k) * 0.3;
        a = -0.06;
        f = 0.85;
      }
      D.position.set(x, y, z);
      D.rotation.set(bank, a, 0, "YXZ");
      D.scale.setScalar((b.g < 2 ? 0.74 : 1.2) * fade);
      D.updateMatrix();
      this.gull.setMatrixAt(k, D.matrix);
      this.gull.anim[k * 4 + 2] = f;
    });
    this.gull.instanceMatrix.needsUpdate = true;
    this.gull.geometry.attributes.aAnim.needsUpdate = true;
    const L = I.list;
    if (L.length) this.dr.forEach((d, k) => {
      const A = L[d.from % L.length], B = L[d.to % L.length];
      d.t += dt / 13;
      if (d.t > 1.12) {
        d.from = d.to;
        d.to = (d.to + 1 + (k * 2 + Math.floor(t)) % 3) % L.length;
        if (d.to === d.from) d.to = (d.to + 1) % L.length;
        d.t = -0.12;
      }
      const e = clamp(d.t), q = e * e * (3 - 2 * e);
      V.set(lerp(A.x, B.x, q) + 2.4 * Math.sin(k * 2 + t * 0.2), lerp(A.labelY, B.labelY, q) + 0.4 + 3 * Math.sin(Math.PI * q) + Math.sin(t * 1.9 + k) * 0.22, lerp(A.z, B.z, q) + 2.6);
      if (d.p.lengthSq() === 0) d.p.copy(V);
      const vx = (V.x - d.p.x) / Math.max(dt, 1e-3), vz = (V.z - d.p.z) / Math.max(dt, 1e-3);
      d.p.copy(V);
      d.l.x = damp(d.l.x, vx, 2, dt);
      d.l.z = damp(d.l.z, vz, 2, dt);
      const yaw = Math.atan2(-d.l.z, d.l.x);
      D.position.copy(V);
      D.rotation.set(Math.sin(t * 2.3 + k) * 0.05, yaw, -Math.min(0.35, Math.hypot(d.l.x, d.l.z) * 0.06), "YXZ");
      D.scale.setScalar(1.15);
      D.updateMatrix();
      this.drone.setMatrixAt(k, D.matrix);
      const M4 = this._m || (this._m = new THREE.Matrix4()), Q = this._q || (this._q = new THREE.Matrix4());
      [[0.5, 0.46], [0.5, -0.46], [-0.5, 0.46], [-0.5, -0.46]].forEach(([x, z], j) => {
        Q.makeRotationX(-Math.PI / 2).setPosition(x, 0.125, z);
        this.rotor.setMatrixAt(k * 4 + j, M4.multiplyMatrices(D.matrix, Q));
      });
    });
    this.drone.instanceMatrix.needsUpdate = this.rotor.instanceMatrix.needsUpdate = true;
    this.drone.visible = this.rotor.visible = L.length > 0;
    this.mDrone.userData.u.uGlowK.value = lerp(1.2, 3, night);
    if (this.sea) this.ocean(dt, t, c, amp, wx, cam);
    else U && this.ctx.water.u.uBoat.value.set(0, 9999, 0, 1);
    const s = this.show;
    if (s) {
      s.t += dt;
      if (s.t > s.n * 0.28 && s.n < 7) {
        const P = [s.col, "#ffd24d", "#5fe0ff", "#ff8a7a", "#8effa8"];
        this.burst(s.x + (Math.random() - 0.5) * 11, s.y + 2 + Math.random() * 6, s.z - Math.random() * 7, P[s.n % 5]);
        s.n++;
      }
      if (s.t > 4) this.show = null;
    }
    this.particles(dt);
  }
  ocean(dt, t, c, amp, wx, cam) {
    const U = this.ctx.U, I = this.ctx.islands, free = (x, z) => {
      const n = I.nearest(x, z);
      return !n || n.floating || Math.hypot(n.x - x, n.z - z) > 12.5;
    };
    if (this.curve) {
      this.boatT = (this.boatT + dt * 1.25 / this.len) % 1;
      const p = this.curve.getPointAt(this.boatT, V), px = p.x, pz = p.z, h = this.curve.getTangentAt(this.boatT, V), a = Math.atan2(-h.z, h.x), hx = h.x, hz = h.z;
      const f = waveAt(px + hx * 1.8, pz + hz * 1.8, t, amp, W).y, b = waveAt(px - hx * 1.8, pz - hz * 1.8, t, amp, W).y, l = waveAt(px + hz, pz - hx, t, amp, W).y, r = waveAt(px - hz, pz + hx, t, amp, W).y;
      this.boat.position.set(px, (f + b) * 0.5 * 0.9 - 0.02, pz);
      this.boat.rotation.set((r - l) * 0.42 + 0.05 * Math.sin(t * 0.9), a, (f - b) * 0.26, "YXZ");
      this.ctx.water.u.uBoat.value.set(px + hx * 1.6, pz + hz * 1.6, hx, hz);
      this.mBoat.userData.u.uGlowK.value = lerp(0.8, 3, U.uNight.value);
    }
    if (!this.podAt || this.pods.every((p) => p.t > 7.5)) {
      const y = Math.atan2(c.x - cam.x, cam.z - c.z);
      for (let k = 0; k < 24; k++) {
        const d = 13 + Math.random() * 30, a = y + (Math.random() - 0.5) * 0.75, x = cam.x + Math.sin(a) * (d + 8), z = cam.z - Math.cos(a) * (d + 8);
        if (free(x, z) && free(x + 5, z)) {
          this.podAt = [x, z];
          break;
        }
      }
      if (!this.podAt) this.podAt = [c.x, c.z + 9];
      this.podA = Math.random() > 0.5 ? 0 : Math.PI;
      this.pods.forEach((p, k) => {
        p.t = -k * 0.5 - (this.first ? 1.5 : 0.2);
      });
      this.first = 1;
    }
    this.pods.forEach((p, k) => {
      p.t += dt;
      const cyc = 2.35, n = Math.floor(p.t / cyc), u = p.t / cyc - n, dir = this.podA ? -1 : 1, x = this.podAt[0] + dir * (p.t * 2.7 - 5) + k % 2 * 0.8, z = this.podAt[1] + k * 1.05 - 1.5, air = Math.sin(u * TAU - 0.35), y = -1 + air * 2.55, on = p.t > 0 && n < 3;
      const vy = Math.cos(u * TAU - 0.35) * 2.55 * TAU / cyc;
      D.position.set(x, on ? y : -9, z);
      D.rotation.set(0.12 * Math.sin(p.t * 2 + k), dir > 0 ? 0 : Math.PI, Math.atan2(vy, 6.4), "YXZ");
      D.scale.setScalar(0.98 + 0.08 * (k % 3));
      D.updateMatrix();
      this.dol.setMatrixAt(k, D.matrix);
      this.dol.anim.set([6, k * 2, 0.1, 0.17 * Math.max(0, air)], k * 4);
      const up = on && y > -0.15;
      if (up !== !!p.was) {
        p.was = up;
        if (p.t > 0.05) {
          const q = x + dir * (up ? 0.8 : 1.1);
          this.splash(q, z, up ? 0.6 : 0.9);
          this.ctx.ripple(q, z, 0.9);
        }
      }
    });
    this.dol.instanceMatrix.needsUpdate = true;
    this.dol.geometry.attributes.aAnim.needsUpdate = true;
    const w = this.wh;
    w.t += dt;
    if (w.t > 30) {
      w.t = 0;
      const s = Math.random() > 0.5 ? 1 : -1;
      w.x = c.x * 0.3 + s * (18 + Math.random() * 5);
      w.z = c.z - 44 - Math.random() * 22;
      w.a = s > 0 ? Math.PI : 0;
      w.a += 0.35 * s;
      w.b = 0;
    }
    const wt = clamp(w.t / 15), roll = Math.sin(wt * Math.PI), wy = -3 + roll * 2.75 + waveAt(w.x, w.z, t, amp, W).y * 0.5, vx = Math.cos(w.a), vz = -Math.sin(w.a);
    w.x += vx * dt * 1.5 * (w.t < 15);
    w.z += vz * dt * 1.5 * (w.t < 15);
    D.position.set(w.x, w.t < 15 ? wy : -20, w.z);
    D.rotation.set(0, w.a, lerp(0.3, -0.42, smooth(0.15, 0.95, wt)), "YXZ");
    D.scale.setScalar(1.15);
    D.updateMatrix();
    this.whale.setMatrixAt(0, D.matrix);
    this.whale.instanceMatrix.needsUpdate = true;
    this.whale.anim.set([1.5, 0, 0.5, 0.35], 0);
    this.whale.geometry.attributes.aAnim.needsUpdate = true;
    if (w.t > 4.6 && w.t < 7.2) {
      C.copy(U.uAmb.value).multiplyScalar(0.8).add(V2c(U.uSunCol.value, 0.22));
      for (let k = 0; k < 3; k++) this.emit({ x: w.x + vx * 3.2, y: wy + 1.2, z: w.z + vz * 3.2, vx: (Math.random() - 0.5) * 1.3, vy: 6 + Math.random() * 3, vz: (Math.random() - 0.5) * 1.3, l: 0, m: 1.5, s: 0.3 + Math.random() * 0.3, g: 6.5, d: 0.7, r: C.r, gr: C.g, b: C.b, a: 0.3, k: 0, grow: 1.7 });
    }
    if (w.t > 2.5 && w.t < 13 && Math.floor(w.t * 2) !== Math.floor((w.t - dt) * 2)) this.ctx.ripple(w.x, w.z, 0.8);
    if (!this.sc || t > this.scT) {
      this.scT = t + 14;
      this.sc ||= [[0, 0], [0, 0], [0, 0]];
      this.sc = this.sc.map((o, s) => {
        for (let k = 0; k < 14; k++) {
          const x = c.x + (Math.random() - 0.5) * 22, z = c.z + 10 - Math.random() * 30;
          if (free(x, z)) return [x, z];
        }
        return o[0] ? o : [c.x, c.z + 11 + s * 4];
      });
      this.sg = this.sg || this.sc.map((o) => [...o]);
    }
    this.sg.forEach((g, s) => {
      g[0] = damp(g[0], this.sc[s][0], 0.22, dt);
      g[1] = damp(g[1], this.sc[s][1], 0.22, dt);
    });
    this.shoal.forEach((f, k) => {
      const g = this.sg[f.s], a = f.a + t * f.v, R = f.r * (1 + 0.25 * Math.sin(t * 0.4 + f.p));
      D.position.set(g[0] + Math.cos(a) * R, 0, g[1] + Math.sin(a) * R * 0.8);
      D.rotation.set(0, -a - Math.PI / 2, 0);
      D.scale.setScalar(f.z);
      D.updateMatrix();
      this.fish.setMatrixAt(k, D.matrix);
    });
    this.fish.instanceMatrix.needsUpdate = true;
    void wx;
  }
  particles(dt) {
    let n = 0;
    const A = this.pA, B = this.pB, E = this.pD;
    for (let i = this.ps.length - 1; i >= 0; i--) {
      const p = this.ps[i];
      p.l += dt;
      if (p.l > p.m) {
        this.ps.splice(i, 1);
        continue;
      }
      const q = Math.exp(-p.d * dt);
      p.vx *= q;
      p.vz *= q;
      p.vy = p.vy * (p.k ? q : 1) - p.g * dt;
      if (p.k === 2 && p.vy < -1.6) p.vy = -1.6;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.z += p.vz * dt;
      const u = p.l / p.m;
      const j = n * 4;
      A[j] = p.x;
      A[j + 1] = p.y;
      A[j + 2] = p.z;
      A[j + 3] = Math.max(1e-3, p.s * (1 + p.grow * u));
      const fl = p.k === 2 ? 0.55 + 0.45 * Math.abs(Math.sin(p.l * p.sp)) : 1;
      B[j] = p.r * fl;
      B[j + 1] = p.gr * fl;
      B[j + 2] = p.b * fl;
      B[j + 3] = p.a * (p.k === 2 ? smooth(1, 0.85, u) : (1 - u) * smooth(0, 0.06, u));
      E[j] = p.k === 2 ? p.l * p.sp : 0;
      E[j + 1] = p.k;
      E[j + 2] = p.k === 2 ? p.sp : p.sd ??= Math.random();
      E[j + 3] = p.k === 2 ? 0 : p.sd * 7.7 % 1;
      n++;
    }
    this.pm.geometry.instanceCount = n;
    this.pm.visible = n > 0;
    if (n) for (const a of [this.aA, this.aB, this.aD]) {
      a.clearUpdateRanges();
      a.addUpdateRange(0, n * 4);
      a.needsUpdate = true;
    }
  }
  dispose() {
    this.ctx.scene.remove(this.root);
    this.ps = [];
  }
}
const T3 = new THREE.Color(), DC = new THREE.Color();
function V2c(c, k) {
  return T3.copy(c).multiplyScalar(k);
}
