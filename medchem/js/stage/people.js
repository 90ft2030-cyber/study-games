import { THREE, disposeTree, glb, json, mat, canvasTex, clamp, lerp, smooth, damp, rnd, pick, ease, Spring, G, paint } from "./core.js";
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), UP = V(0, 1, 0), FWD = V(0, 0, 1);
export const SCALE = 0.36;
const q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion(), q3 = new THREE.Quaternion(), m1 = new THREE.Matrix4(), v1 = V(), v2 = V(), v3 = V(), v4 = V(), e1 = new THREE.Euler();
const B = ["Body", "Hips", "Abdomen", "Torso", "Neck", "Head", "UpperLeg.L", "LowerLeg.L", "UpperLeg.R", "LowerLeg.R", "Foot.L", "Foot.R", "Shoulder.L", "UpperArm.L", "LowerArm.L", "Palm.L", "MiddleHand.L", "Fingers.L", "Thumb1.L", "Shoulder.R", "UpperArm.R", "LowerArm.R", "Palm.R", "MiddleHand.R", "Fingers.R", "Thumb1.R"];
const ix = Object.fromEntries(B.map((n, i) => [n, i]));
function weigh(kind, x, y, z, out) {
  const s = x >= 0 ? "L" : "R", a = Math.abs(x);
  const add = (n, w) => {
    if (w > 2e-3) out.push([ix[n], w]);
  };
  const head = kind === "head";
  if (!head && a > 0.36 && y > 2.35) {
    const arm = a > 0.75 ? 1 : smooth(0.34, 0.56, a) * smooth(2.42, 2.8, y);
    if (arm > 0) {
      const k1 = smooth(0.98, 1.24, a), k2 = smooth(1.74, 1.86, a), k3 = smooth(1.95, 2.07, a), k4 = smooth(2.12, 2.26, a), th = a > 1.8 ? smooth(0.08, 0.15, z) * smooth(1.84, 1.9, a) : 0, sh = (1 - smooth(0.4, 0.8, a)) * 0.4;
      add("Shoulder." + s, arm * sh * (1 - k1));
      add("UpperArm." + s, arm * (1 - sh) * (1 - k1));
      add("LowerArm." + s, arm * k1 * (1 - k2));
      add("Palm." + s, arm * k2 * (1 - k3) * (1 - th));
      add("MiddleHand." + s, arm * k3 * (1 - k4) * (1 - th));
      add("Fingers." + s, arm * k4 * (1 - th));
      add("Thumb1." + s, arm * th);
      if (arm >= 0.999) return;
      const r = 1 - arm;
      add("Torso", r);
      return;
    }
  }
  if (head) {
    const h = smooth(3.15, 3.6, y), n = smooth(2.8, 3.25, y);
    add("Head", h);
    add("Neck", (1 - h) * n);
    add("Torso", (1 - h) * (1 - n));
    return;
  }
  if (kind === "shoe") {
    add("Foot." + s, 1);
    return;
  }
  if (y > 1.35) {
    const t = smooth(1.95, 2.6, y), h = smooth(1.35, 1.8, y);
    add("Torso", t);
    add("Abdomen", (1 - t) * h);
    add("Hips", (1 - t) * (1 - h));
    return;
  }
  const leg = smooth(1.4, 0.8, y), soft = kind === "legs" ? 0.05 : 0.34, l = smooth(-soft, soft, x), k = smooth(1.02, 0.62, y);
  add("Body", 1 - leg);
  add("UpperLeg.L", leg * l * (1 - k));
  add("LowerLeg.L", leg * l * k);
  add("UpperLeg.R", leg * (1 - l) * (1 - k));
  add("LowerLeg.R", leg * (1 - l) * k);
}
function skinGeometry(g, node, name) {
  const p = g.attributes.position, si = new Uint8Array(p.count * 4), sw = new Float32Array(p.count * 4);
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), out = [];
    const a = Math.abs(x);
    let kind = node === "trousers" ? "legs" : "body";
    if (y < 0.33 && node === "gloss") kind = "shoe";
    else if (node === "shemagh" || node === "skin" && a < 1.2) kind = "head";
    else if (node === "gloss" && y > 3.22 && a < 0.4 || y > 3.6 && a < 1.1) kind = "head";
    else if (node === "cloth" && y > 2.55 && name !== "dr" && g.userData.head?.[i]) kind = "head";
    weigh(kind, x, y, z, out);
    out.sort((m, n) => n[1] - m[1]);
    out.length = Math.min(4, out.length);
    const t = out.reduce((m, n) => m + n[1], 0) || 1;
    out.forEach(([b, w], j) => {
      si[i * 4 + j] = b;
      sw[i * 4 + j] = w / t;
    });
  }
  g.setAttribute("skinIndex", new THREE.BufferAttribute(si, 4));
  g.setAttribute("skinWeight", new THREE.BufferAttribute(sw, 4));
}
function markHead(g) {
  const n = g.attributes.position.count, par = new Int32Array(n).map((_, i) => i), find = (i) => {
    while (par[i] !== i) i = par[i] = par[par[i]];
    return i;
  };
  const ia = g.index.array;
  for (let i = 0; i < ia.length; i += 3) {
    const a = find(ia[i]);
    par[find(ia[i + 1])] = a;
    par[find(ia[i + 2])] = a;
  }
  const top = new Float32Array(n).fill(-9), p = g.attributes.position;
  for (let i = 0; i < n; i++) {
    const r = find(i);
    top[r] = Math.max(top[r], p.getY(i));
  }
  g.userData.head = new Uint8Array(n).map((_, i) => top[find(i)] > 3.45 ? 1 : 0);
}
const shemaghTex = () => canvasTex(128, 128, (c, w) => {
  c.fillStyle = "#f7f1ea";
  c.fillRect(0, 0, w, w);
  c.fillStyle = "#b3202a";
  const s = w / 4;
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
    const x = i * s, y = j * s;
    c.fillRect(x + 3, y + 3, s * 0.52, s * 0.52);
    c.save();
    c.translate(x + s * 0.8, y + s * 0.28);
    c.rotate(0.785);
    c.fillRect(-4, -4, 8, 8);
    c.restore();
    c.save();
    c.translate(x + s * 0.28, y + s * 0.8);
    c.rotate(0.785);
    c.fillRect(-4, -4, 8, 8);
    c.restore();
  }
}, { repeat: [1, 1] });
const lidGeo = (r) => {
  const g = new THREE.SphereGeometry(r, 22, 8, 0, Math.PI * 2, 0, Math.PI / 2);
  return g;
};
function eyeGeo(r, iris) {
  const cap = (k, th, c) => [new THREE.SphereGeometry(r * k, 24, 6, 0, Math.PI * 2, 0, th), c, [0, 0, 0], [Math.PI / 2, 0, 0]];
  const d = new THREE.Color(iris).multiplyScalar(0.35);
  return paint([[G.s(r, 24, 18), "#fbf8f2"], cap(1.006, 0.62, d), cap(1.012, 0.54, iris), cap(1.017, 0.3, "#070606")]);
}
const MC = 19, MR = 5, LAY = 4;
class Face {
  constructor(F, head, inv, skin) {
    this.F = F;
    this.g = new THREE.Group();
    head.add(this.g);
    this.g.applyMatrix4(inv);
    this.e = { open: 1, wide: 0, smile: 0.25, brow: 0, slant: 0, squint: 0, mw: 1, o: 0 };
    this.t = { ...this.e };
    this.blinkT = rnd(1, 3);
    this.blink = 0;
    this.look = V();
    this.saccT = 0;
    this.sacc = V();
    const [ex, ey, ez] = F.eye, r = F.eyeR;
    this.eyes = [];
    const em = mat({ vertexColors: true, roughness: 0.18, rimK: 0 }), lm = mat({ color: skin, roughness: 0.55 }), hm = new THREE.MeshBasicMaterial({ color: "#ffffff" }), bm = mat({ color: F.brow.color, roughness: 0.9 });
    const ld = new THREE.Color(skin).multiplyScalar(0.93);
    const lmU = mat({ color: ld, roughness: 0.5 });
    this.mats = [em, lm, hm, bm, lmU];
    for (const s of [1, -1]) {
      const n2 = new THREE.Group();
      n2.position.set(s * ex, ey, ez - r * 0.62);
      n2.scale.set(1, 1.12, 0.92);
      this.g.add(n2);
      const ball = new THREE.Mesh(eyeGeo(r, F.iris), em);
      n2.add(ball);
      const hi = new THREE.Mesh(paint([[G.s(r * 0.17, 10, 8), "#fff", [r * 0.3, r * 0.36, r * 0.9]], [G.s(r * 0.08, 8, 6), "#fff", [-r * 0.28, -r * 0.26, r * 0.94]]]), hm);
      n2.add(hi);
      const up = new THREE.Mesh(F.lash ? paint([[lidGeo(r * 1.07), "#fff"], [G.t(r * 1.075, r * (F.lash >= 1 ? 0.085 : 0.045), 6, 26, Math.PI), "#1a0f0c", [0, 0, 0], [Math.PI / 2, 0, 0]]]) : lidGeo(r * 1.07), F.lash ? this.lashM ||= mat({ color: ld, vertexColors: true, roughness: 0.5 }) : lmU);
      n2.add(up);
      const dn = new THREE.Mesh(lidGeo(r * 1.05), lm);
      dn.rotation.x = Math.PI;
      n2.add(dn);
      const w = F.brow.w, h = F.brow.h, curve = new THREE.QuadraticBezierCurve3(V(-w, -0.03, -0.06), V(0, 0.09, 0.06), V(w, -0.03, -0.06)), tg = new THREE.TubeGeometry(curve, 14, h, 8);
      const p = tg.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const u = clamp((p.getX(i) + w) / (2 * w)), c2 = curve.getPoint(u), k = Math.sin(Math.PI * clamp(u * 0.86 + 0.1)) ** 0.6;
        p.setXYZ(i, p.getX(i), c2.y + (p.getY(i) - c2.y) * k * 1.15, c2.z + (p.getZ(i) - c2.z) * k * 0.7);
      }
      tg.computeVertexNormals();
      const brow = new THREE.Mesh(tg, bm);
      brow.position.set(s * ex * 1.02, F.browY, F.browZ - 0);
      this.g.add(brow);
      this.eyes.push({ s, n: n2, ball, up, dn, brow });
    }
    if (F.glasses) {
      const gm = mat({ color: "#1d1a1a", roughness: 0.3 }), z = ez + r * 0.52, R = r * 1.28, gl = new THREE.Mesh(paint([[G.t(R, 0.026, 8, 30), "#fff", [ex, ey, z]], [G.t(R, 0.026, 8, 30), "#fff", [-ex, ey, z]], [G.cap(0.024, 0.1), "#fff", [0, ey + 0.04, z + 0.01], [0, 0, Math.PI / 2]], [G.cap(0.022, 0.62), "#fff", [ex + R + 0.02, ey + 0.03, z - 0.32], [Math.PI / 2, 0, -0]], [G.cap(0.022, 0.62), "#fff", [-ex - R - 0.02, ey + 0.03, z - 0.32], [Math.PI / 2, 0, 0]]]), gm);
      const lens = new THREE.Mesh(paint([[new THREE.CircleGeometry(R, 24), "#fff", [ex, ey, z]], [new THREE.CircleGeometry(R, 24), "#fff", [-ex, ey, z]]]), new THREE.MeshStandardMaterial({ color: "#cfe8ff", transparent: true, opacity: 0.13, roughness: 0.05, depthWrite: false }));
      this.g.add(gl, lens);
      this.mats.push(gm, lens.material);
    }
    const n = MC * MR * LAY, pos = new Float32Array(n * 3), col = new Float32Array(n * 3), idx = [], c = [F.lip, "#3a0d10", "#d2575c", "#fffaf2"].map((x) => new THREE.Color(x));
    for (let l = 0; l < LAY; l++) for (let j = 0; j < MR; j++) for (let i = 0; i < MC; i++) {
      const k = (l * MR + j) * MC + i;
      c[l].toArray(col, k * 3);
      if (i < MC - 1 && j < MR - 1) idx.push(k, k + MC, k + 1, k + 1, k + MC, k + MC + 1);
    }
    const mg = new THREE.BufferGeometry();
    mg.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    mg.setAttribute("color", new THREE.BufferAttribute(col, 3));
    const nn = new Float32Array(n * 3);
    for (let i = 2; i < n * 3; i += 3) nn[i] = 1;
    mg.setAttribute("normal", new THREE.BufferAttribute(nn, 3));
    mg.setIndex(idx);
    mg.boundingSphere = new THREE.Sphere(V(0, F.mouthY, 0.5), 1);
    this.mouth = new THREE.Mesh(mg, mat({ vertexColors: true, roughness: 0.55, rimK: 0, side: THREE.DoubleSide }));
    this.g.add(this.mouth);
  }
  z(x, y) {
    const { gx, gy, grid } = this.F, u = clamp((x - gx[0]) / (gx[1] - gx[0])) * (gx[2] - 1), v = clamp((y - gy[0]) / (gy[1] - gy[0])) * (gy[2] - 1), i = Math.min(u | 0, gx[2] - 2), j = Math.min(v | 0, gy[2] - 2), a = u - i, b = v - j;
    return lerp(lerp(grid[j][i], grid[j][i + 1], a), lerp(grid[j + 1][i], grid[j + 1][i + 1], a), b);
  }
  drawMouth(open, w, smile) {
    const p = this.mouth.geometry.attributes.position, y0 = this.F.mouthY;
    let k = 0;
    const W = 0.19 * w, O = open * 0.27;
    const up = (u) => smile * 0.085 * u * u * 1.5 - smile * 0.03 + O * 0.32 * (1 - Math.abs(u) ** 2.4), dn = (u) => smile * 0.085 * u * u * 1.5 - smile * 0.03 - O * 0.68 * (1 - u * u) ** 0.55 - Math.max(0, smile) * O * 0.1 * (1 - u * u);
    for (let l = 0; l < LAY; l++) for (let j = 0; j < MR; j++) for (let i = 0; i < MC; i++) {
      let u = i / (MC - 1) * 2 - 1, v = j / (MR - 1), x, y, off;
      if (l === 0) {
        const t = 0.021 * (1 - 0.45 * u * u) + 4e-3;
        x = u * (W + 0.02);
        y = lerp(up(u) + t, dn(u) - t * 1.25, v);
        off = 0.012 + 0.016 * Math.sin(Math.PI * v) * (1 - u * u * 0.5);
      } else if (l === 1) {
        x = u * W;
        y = lerp(up(u), dn(u), v);
        off = 0.03;
      } else if (l === 2) {
        const s = u * 0.62, b = dn(s), h = Math.min(O * 0.42, 0.07) * Math.sqrt(1 - u * u);
        x = s * W;
        y = lerp(b + h, b, v);
        off = open < 0.12 ? -0.03 : 0.034;
      } else {
        const s = u * 0.86, b = up(s), h = Math.min(O * 0.34, 0.05);
        x = s * W;
        y = lerp(b, b - h * (1 - 0.3 * u * u), v);
        off = open < 0.1 ? -0.03 : 0.037;
      }
      y += y0;
      p.setXYZ(k++, x, y, this.z(x, y) + off);
    }
    p.needsUpdate = true;
  }
  set(o) {
    Object.assign(this.t, { open: 1, wide: 0, smile: 0.25, brow: 0, slant: 0, squint: 0, mw: 1, o: 0 }, o);
  }
  step(dt, amp, gx, gy) {
    const e = this.e, t = this.t;
    for (const k in e) e[k] = damp(e[k], t[k], 14, dt);
    if ((this.blinkT -= dt) < 0) {
      this.blink = 1;
      this.blinkT = Math.random() < 0.2 ? 0.25 : rnd(1.6, 4.5);
    }
    this.blink = Math.max(0, this.blink - dt * 7);
    if ((this.saccT -= dt) < 0) {
      this.saccT = rnd(0.4, 1.6);
      this.sacc.set(rnd(-0.1, 0.1), rnd(-0.06, 0.06), 0);
    }
    const bl = Math.sin(Math.min(1, this.blink) * Math.PI);
    this.look.x = damp(this.look.x, clamp(gx, -0.55, 0.55) + this.sacc.x, 18, dt);
    this.look.y = damp(this.look.y, clamp(gy, -0.4, 0.4) + this.sacc.y, 18, dt);
    for (const { s, n, ball, up, dn, brow } of this.eyes) {
      ball.rotation.set(-this.look.y, this.look.x, 0);
      const wz = 1 + e.wide * 0.16;
      n.scale.set(wz, 1.12 * wz, 0.92);
      const op = lerp(e.open, 0, bl), a = lerp(0.12, -0.72 - e.wide * 0.25, op) + this.look.y * -0.25, b = lerp(0, -0.62 - e.wide * 0.2, op) + e.squint * 0.5;
      up.rotation.set(a, 0, 0);
      up.rotation.z = s * e.slant * 0.38;
      up.rotation.order = "ZXY";
      dn.rotation.set(Math.PI - b, 0, 0);
      const hj = this.F.lash >= 1;
      brow.position.y = this.F.browY + (hj ? Math.min(0.012, e.brow * 0.05 + amp * 0.01) - 0.02 : e.brow * 0.085 + amp * 0.03) - e.slant * 0.06;
    }
    const o = clamp(e.o + amp * 0.95);
    this.drawMouth(o, e.mw * (1 + e.smile * 0.22 - amp * 0.16), e.smile);
  }
}
const EMO = {
  idle: {},
  talk: {},
  happy: { smile: 1, squint: 0.5, brow: 0.5, o: 0.1 },
  laugh: { smile: 1.2, squint: 1.1, open: 0.55, brow: 0.6, o: 0.55, mw: 1.15 },
  sad: { smile: -1, brow: 0.3, slant: -1, open: 0.72 },
  angry: { smile: -0.7, slant: 1, brow: -0.7, open: 0.85, squint: 0.5, mw: 0.95 },
  panic: { smile: -0.5, wide: 1.2, brow: 1.4, slant: -0.6, o: 0.62, mw: 0.95 },
  shock: { smile: 0, wide: 1.3, brow: 1.6, o: 0.75, mw: 0.62 },
  think: { smile: -0.15, brow: 0.5, slant: 0.3, open: 0.8, mw: 0.75 },
  smug: { smile: 0.8, open: 0.62, brow: 0.6, slant: 0.25, squint: 0.3 },
  dead: { smile: -0.3, open: 0, o: 0.3, mw: 0.7 },
  sleepy: { open: 0.3, smile: -0.1 },
  bored: { open: 0.55, smile: -0.35, brow: -0.2 },
  cry: { smile: -1.2, slant: -1.2, open: 0.25, squint: 0.8, o: 0.5, mw: 1.1, brow: 0.4 }
};
const ARM = {
  wave: (s, t) => [V(s * (1.28 + Math.sin(t * 11) * 0.28), 4.55, 0.55), V(s, -0.2, -0.4), 1.4, 0],
  up: (s, t) => [V(s * 1.05, 4.75 + Math.sin(t * 9 + s) * 0.12, 0.35), V(s, 0, -0.6), 1.4, 0],
  point: (s) => [V(s * 0.55, 2.95, 2.1), V(s, -0.5, 0), 0, 0],
  finger: (s, t) => [V(s * 0.95, 3.75 + Math.sin(t * 7) * 0.1, 0.95), V(s, -1, -0.2), 1.5, 0],
  head: (s, t) => [V(s * 0.93, 4.35 + Math.sin(t * 23 + s) * 0.07, 0.2), V(s, 0.3, -0.5), 1.2, 0],
  chin: (s) => [V(s * 0.22, 3.36, 1.02), V(s, -1, 0.3), 0.6, 0],
  belly: (s) => [V(s * 0.3, 1.85, 0.72), V(s, 0, -0.4), 0, 0],
  fold: (s) => [V(-s * 0.06, 2.2 + s * 0.06, 0.74), V(s, -0.45, -0.25), 0, 0],
  hip: (s) => [V(s * 0.62, 1.55, 0.15), V(s, 0.1, -0.7), 0, 0],
  open: (s, t) => [V(s * 1.12, 2.35 + Math.sin(t * 3 + s) * 0.08, 1.05), V(s, -0.8, -0.4), -1.2, 0],
  shrug: (s) => [V(s * 1.25, 2.75, 0.8), V(s, -1, -0.3), -1.6, 0],
  lap: (s) => [V(s * 0.5, 1.5, 0.62), V(s, 0.1, -0.6), 0, 0],
  chop: (s, t) => [V(s * 0.6, 2.55 + Math.sin(t * 9) * 0.22, 1.2), V(s, -0.6, -0.4), 0.8, 0],
  hold: (s) => [V(s * 0.36, 2.35, 1.28), V(s, -0.7, -0.3), 0, 0],
  hold1: (s) => [V(s * 0.8, 2.75, 1.25), V(s, -0.8, -0.3), 0.6, 0],
  face: (s) => [V(s * 0.3, 3.95, 1), V(s, -0.4, 0.2), 1.4, 0],
  down: (s) => [V(s * 0.86, 1.25, 0.16), V(s, 0, -0.6), 0, 0],
  dance1: (s, t) => [V(s * (0.95 + 0.25 * Math.sin(t * 6)), 3.3 + 0.9 * Math.sin(t * 6 + s * 1.57), 0.7), V(s, -0.4, -0.4), 1, 0],
  cane: () => [V(-0.82, 1.72, 0.95), V(-1, 0, -0.4), 0.3, 0],
  clapA: (s, t) => [V(s * (0.12 + 0.34 * Math.abs(Math.sin(t * 9))), 2.75, 1.15), V(s, -0.8, -0.2), 0.8, 0],
  fists: (s, t) => [V(s * 0.8, 2.6 + Math.sin(t * 16 + s) * 0.05, 0.9), V(s, -0.6, -0.4), 0.4, 0],
  fly: (s, t) => [V(s * 2, 3.2 + Math.sin(t * 14) * 0.5, 0.1), V(s, 0, -0.4), 0, 0],
  cross: (s) => [V(s * 1.5, 2.9, 0.5), V(s, -0.5, -0.5), 1, 0],
  tear: (s, t) => [V(s * 0.3, 3.95 + Math.sin(t * 10 + s) * 0.06, 0.92), V(s, -0.6, 0.1), 1.2, 0]
};
const TALK = { saud: [["open", "open"], ["chop", "chop"], ["shrug", "shrug"], ["finger", null], ["head", "open"], [null, "open"]], dr: [["finger", null], ["open", null], ["open", "open"], [null, null], ["chin", null]], noura: [["hip", "open"], ["hip", "finger"], ["fold", "fold"], ["shrug", "shrug"], ["hip", null]], jad: [["open", null], ["finger", null], [null, null], ["fists", null]] };
export class Person {
  static async load(name) {
    const [rig, body, cast] = await Promise.all([glb("c/rig.glb"), glb(`c/${name}.glb`), json("c/cast.json")]);
    return new Person(name, rig, body, cast[name]);
  }
  constructor(name, rig, body, F) {
    this.name = name;
    this.kind = "person";
    this.F = F;
    this.root = new THREE.Group();
    this.pose = new THREE.Group();
    this.root.add(this.pose);
    this.rig = rig.scene;
    this.rig.scale.setScalar(SCALE);
    this.pose.add(this.rig);
    this.bone = {};
    this.rig.traverse((o) => {
      if (o.name) this.bone[o.name.replace(/(\w)([LR])$/, (m, a, b) => /Shoulder|Arm|Palm|Hand|Fingers|Thumb|Leg|Foot|Target/.test(o.name) ? a + "." + b : m)] = o;
    });
    this.rig.updateMatrixWorld(true);
    this.rigInv = new THREE.Matrix4();
    const inv = this.rig.matrixWorld.clone().invert(), bones = B.map((n) => this.bone[n]), invs = bones.map((b) => inv.clone().multiply(b.matrixWorld).invert());
    this.rest = {};
    for (const n of B) {
      const m = inv.clone().multiply(this.bone[n].matrixWorld), p = V(), q = new THREE.Quaternion(), s = V();
      m.decompose(p, q, s);
      this.rest[n] = { p, q };
    }
    const skel = new THREE.Skeleton(bones, invs);
    this.skel = skel;
    this.meshes = [];
    for (const o of [...body.scene.children]) {
      const g = o.geometry;
      if (o.name === "cloth") markHead(g);
      skinGeometry(g, o.name, name);
      let m;
      if (o.name === "shemagh") {
        const p = g.attributes.position, uv = new Float32Array(p.count * 2);
        for (let i = 0; i < p.count; i++) {
          uv[i * 2] = Math.atan2(p.getX(i), p.getZ(i) + 0.1) * 1.75;
          uv[i * 2 + 1] = p.getY(i) * 2.1 + p.getZ(i) * 0.8 * smooth(4.4, 4.9, p.getY(i));
        }
        g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
        m = mat({ map: shemaghTex(), roughness: 0.9 });
      } else m = mat({ vertexColors: true, sq: true, ...{ skin: { roughness: 0.56 }, cloth: { roughness: 0.88 }, trousers: { roughness: 0.85 }, gloss: { roughness: 0.32 }, gold: { roughness: 0.28, metalness: 0.75 } }[o.name] || {} });
      const s = new THREE.SkinnedMesh(g, m);
      s.bind(skel, new THREE.Matrix4());
      s.castShadow = true;
      s.receiveShadow = o.name !== "skin";
      s.frustumCulled = false;
      this.rig.add(s);
      this.meshes.push(s);
      o.material?.dispose?.();
    }
    this.face = new Face(F, this.bone.Head, invs[B.indexOf("Head")], F.skin);
    this.face.g.traverse((o) => {
      if (o.isMesh) o.castShadow = false;
    });
    this.mixer = new THREE.AnimationMixer(this.rig);
    this.clips = {};
    for (const c of rig.animations) {
      this.clips[c.name] = this.mixer.clipAction(c);
    }
    this.cur = null;
    this.clip("Idle", 0);
    this.mixer.setTime(rnd(3));
    this.t = rnd(9);
    this.arm = { L: { w: 0, a: null, p: V(), pole: V(1, 0, 0), tw: 0 }, R: { w: 0, a: null, p: V(), pole: V(-1, 0, 0), tw: 0 } };
    for (const k of "LR") this.arm[k].p.copy(this.rest["Palm." + k].p);
    this.sq = new Spring(1, 260, 13);
    this.lean = V();
    this.leanT = V();
    this.bob = 0;
    this.act = "idle";
    this.emo = "idle";
    this.amp = 0;
    this.speaking = false;
    this.gazeAt = null;
    this.gest = [null, null];
    this.gestT = 0;
    this.yaw = 0;
    this.yawT = 0;
    this.hyper = { saud: 1.35, dr: 0.75, noura: 0.85, jad: 0.8 }[name];
    this.dead = 0;
    this.prop = null;
    this.headYaw = 0;
    this.headPitch = 0;
    this.roll = new Spring(0, 90, 9);
    if (name === "jad") {
      const cm = mat({ color: "#6b3d1e", roughness: 0.4 });
      this.cane = new THREE.Mesh(paint([[G.cy(0.055, 0.045, 1.75, 12), "#fff", [0, -0.88, 0]], [G.t(0.13, 0.055, 8, 16, Math.PI), "#fff", [0.13, 0, 0]], [G.cy(0.07, 0.07, 0.08, 12), "#c9a23a", [0, -1.72, 0]]]), cm);
      this.cane.castShadow = true;
      this.rig.add(this.cane);
    }
  }
  get height() {
    return this.F.top * SCALE;
  }
  headPos(o = V()) {
    return this.bone.Head.getWorldPosition(o).add(v4.set(0, 0.75 * SCALE, 0));
  }
  /** highest point that matters for framing: head cloth or a raised hand */
  topPos(o = V()) {
    this.topOff ??= this.F.top * SCALE - (this.rest.Head.p.y + 0.75) * SCALE;
    this.headPos(o);
    o.y += this.topOff * this.root.scale.y;
    if (this.act === "jump") {
      o.y = this.root.position.y + this.height + 0.62;
      return o;
    }
    for (const k of "LR") if (this.arm[k].w > 0.4) {
      this.bone["Fingers." + k].getWorldPosition(v3);
      o.y = Math.max(o.y, v3.y + 0.1);
    }
    return o;
  }
  clip(n, fade = 0.25, o = {}) {
    const a = this.clips[n];
    if (!a || this.cur === a && !o.once) return a;
    a.reset();
    a.setLoop(o.once ? THREE.LoopOnce : THREE.LoopRepeat);
    a.clampWhenFinished = true;
    a.timeScale = o.speed ?? 1;
    if (this.cur && this.cur !== a) a.crossFadeFrom(this.cur, fade || 1e-3, false);
    a.play();
    this.cur = a;
    return a;
  }
  setEmo(n) {
    this.emo = n;
    this.face.set(EMO[n] || {});
  }
  /** arms that stay until the next action */
  pose2(l, r) {
    this.arms(l, r);
    this.lock = true;
  }
  arms(l, r) {
    this.gestL = l;
    this.gestR = r;
  }
  /** state change; movement itself is tweened by the stage */
  setAct(a) {
    if (a === "sit" && !this.pouf) {
      this.pouf = new THREE.Mesh(paint([[G.cy(0.3, 0.32, 0.32, 28), "#b8532f", [0, 0.17, 0]], [G.t(0.29, 0.045, 10, 32), "#e2ae3c", [0, 0.32, 0], [Math.PI / 2, 0, 0]], [G.cy(0.28, 0.28, 0.06, 28), "#d0714a", [0, 0.34, 0]], [G.t(0.31, 0.03, 8, 32), "#e2ae3c", [0, 0.03, 0], [Math.PI / 2, 0, 0]]]), mat({ vertexColors: true, roughness: 0.8 }));
      this.pouf.castShadow = this.pouf.receiveShadow = true;
      this.pouf.position.z = -0.16;
      this.pouf.scale.set(0.82, 0.94, 0.82);
      this.pose.add(this.pouf);
    }
    if (this.pouf) this.pouf.visible = a === "sit";
    this.act = a;
    this.actT = 0;
    this.lock = false;
    this.leanT.set(0, 0, 0);
    this.arms(null, null);
    this.bob = 0;
    const go = (clip, emo, l, r, o) => {
      this.clip(clip, 0.2, o);
      this.setEmo(emo);
      this.arms(l, r);
    };
    switch (a) {
      case "walk":
        go("Walk", this.emo === "dead" ? "idle" : this.emo, null, null, { speed: 1.35 });
        break;
      case "run":
        go("Run", this.emo === "idle" ? "happy" : this.emo, null, null, { speed: 1.25 });
        break;
      case "panic":
        go("Run", "panic", "head", "head", { speed: 1.5 });
        this.leanT.z = 0.06;
        break;
      case "wave":
        go("Idle", "happy", null, "wave");
        this.leanT.z = 0.06;
        break;
      case "dance":
        go("Idle", "happy", "dance1", "dance1");
        break;
      case "point":
        go("Idle", "smug", null, "point");
        this.leanT.x = 0.12;
        break;
      case "clap":
        go("Idle", "happy", "clapA", "clapA");
        break;
      case "cheer":
        go("Idle", "laugh", "up", "up");
        break;
      case "sad":
        go("Idle", "sad", "down", "down");
        this.leanT.x = 0.3;
        break;
      case "cry":
        go("Idle", "cry", "tear", "tear");
        this.leanT.x = 0.25;
        break;
      case "angry":
        go("Idle", "angry", "fists", "fists");
        this.leanT.x = 0.16;
        break;
      case "think":
        go("Idle", "think", "fold", "chin");
        this.leanT.z = -0.05;
        break;
      case "laugh":
        go("Idle", "laugh", "belly", this.name === "noura" ? "face" : "point");
        break;
      case "facepalm":
        go("Idle", "sad", null, "face");
        this.leanT.x = 0.22;
        break;
      case "shrug":
        go("Idle", "smug", "shrug", "shrug");
        break;
      case "sit":
        go("Sitting", this.emo === "dead" ? "idle" : this.emo, "lap", "lap", { once: true });
        break;
      case "jump":
        go("Idle", "happy", "up", "up");
        break;
      case "shock":
        go("Idle", "shock", "cross", "cross");
        this.leanT.x = -0.18;
        this.sq.kick(3);
        break;
      case "sleep":
        go("Idle", "sleepy", "down", "down");
        this.leanT.x = 0.2;
        break;
      case "faint":
      case "fall":
        go("Idle", a === "faint" ? "dead" : "shock", "cross", "cross");
        break;
      default:
        go("Idle", "idle", null, null);
    }
  }
  hold(o) {
    const old = this.drop();
    if (old) {
      old.removeFromParent();
      disposeTree(old);
    }
    this.prop = o;
    this.pose.add(o);
    this.holdT = 0;
  }
  drop() {
    const o = this.prop;
    this.prop = null;
    return o;
  }
  // two-bone IK blended over the clip
  solveArm(k, dt) {
    const s = k === "L" ? 1 : -1, A = this.arm[k];
    let a = this["gest" + k];
    if (this.name === "jad" && k === "R" && !a && !this.dead && this.act !== "run") a = "cane";
    if (this.prop && this.act !== "faint" && (this.prop.userData.two || k === "R")) a = this.prop.userData.two ? "hold" : "hold1";
    if (a && ARM[a]) {
      const [p, pole, tw] = ARM[a](s, this.t * this.hyper ** 0.5, this);
      const kk = 11 * this.hyper;
      const amp = this.amp * 0.22;
      p.y += amp;
      if (A.w < 0.02) {
        A.p.copy(p).multiplyScalar(0.7);
      }
      A.p.lerp(p, 1 - Math.exp(-kk * dt));
      A.pole.lerp(pole, 1 - Math.exp(-9 * dt));
      A.tw = damp(A.tw, tw, 10, dt);
      A.w = damp(A.w, 1, 10, dt);
    } else A.w = damp(A.w, 0, 7, dt);
    const ub = this.bone["UpperArm." + k], lb = this.bone["LowerArm." + k], pb = this.bone["Palm." + k], r = this.rest;
    if (A.w < 0.01) {
      ub.updateWorldMatrix(true, false);
      const pq = ub.parent.getWorldQuaternion(q2), rq2 = this.rig.getWorldQuaternion(q3);
      v1.set(0, 0, 1).applyQuaternion(rq2).applyQuaternion(pq.invert());
      q1.setFromAxisAngle(v1, s * (this.name === "jad" || this.name === "dr" ? 0.2 : 0.14));
      ub.quaternion.premultiply(q1);
      return;
    }
    ub.parent.updateWorldMatrix(true, false);
    const toRig = m1.copy(this.rig.matrixWorld).invert();
    const S = ub.getWorldPosition(v1).applyMatrix4(toRig);
    const l1 = r["UpperArm." + k].p.distanceTo(r["LowerArm." + k].p), l2 = r["LowerArm." + k].p.distanceTo(r["Palm." + k].p);
    const T = v2.copy(A.p).sub(S);
    let d = T.length();
    const mx = (l1 + l2) * 0.995;
    if (d > mx) d = mx;
    T.normalize();
    const ca = clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1), sa = Math.sqrt(1 - ca * ca);
    const P = v3.copy(A.pole).addScaledVector(T, -A.pole.dot(T)).normalize();
    const d1 = V().copy(T).multiplyScalar(ca).addScaledVector(P, sa), d2 = V().copy(T).multiplyScalar(d).addScaledVector(d1, -l1).normalize();
    const hinge = V().crossVectors(d1, d2);
    if (hinge.lengthSq() < 1e-5) hinge.crossVectors(T, P);
    hinge.normalize();
    const frame = (x, y) => new THREE.Matrix4().makeBasis(x, y, V().crossVectors(x, y)), r0 = V(s, 0, 0), h0 = V(0, -s, 0), F0 = frame(r0, h0).invert();
    const rq = this.rig.getWorldQuaternion(new THREE.Quaternion());
    const setW = (b, n, dir, tw, w2) => {
      const Q = new THREE.Quaternion().setFromRotationMatrix(frame(dir, hinge.clone().addScaledVector(dir, -hinge.dot(dir)).normalize()).multiply(F0));
      if (tw) Q.premultiply(q1.setFromAxisAngle(dir, tw));
      Q.multiply(r[n].q).premultiply(rq);
      b.parent.updateWorldMatrix(true, false);
      const loc = b.parent.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(Q);
      b.quaternion.slerp(loc, w2);
      b.updateMatrixWorld(true);
    };
    const w = smooth(0, 1, A.w);
    setW(ub, "UpperArm." + k, d1, 0, w);
    setW(lb, "LowerArm." + k, d2, A.tw * -s * 0.45, w);
    setW(pb, "Palm." + k, d2, A.tw * -s, w);
  }
  update(dt) {
    this.t += dt;
    this.actT = (this.actT || 0) + dt;
    const t = this.t, h = this.hyper, b = this.bone, a = this.act;
    this.saved ||= [...["Abdomen", "Torso", "Head"], ..."LR"].flatMap((n) => n.length > 1 ? [n] : ["UpperArm." + n, "LowerArm." + n, "Palm." + n, "Fingers." + n]).map((n) => [b[n], b[n].quaternion.clone()]);
    for (const [o, q] of this.saved) o.quaternion.copy(q);
    this.mixer.update(dt * (a === "idle" ? h : 1));
    for (const [o, q] of this.saved) q.copy(o.quaternion);
    if (this.speaking && (a === "idle" || a === "talk")) {
      if ((this.gestT -= dt) < 0) {
        this.gestT = rnd(0.9, 2.2) / h;
        const g = pick(TALK[this.name]);
        this.arms(...Math.random() < 0.5 ? g : [g[1], g[0]]);
        this.sq.kick(-1.1 * h);
        if (this.emo === "idle") this.face.set(pick([EMO.happy, {}, { brow: 0.9 }, EMO.think, { slant: 0.5, brow: -0.2, smile: 0.1 }]));
      }
    } else if (!this.speaking && (a === "idle" || a === "talk") && !this.lock && (this.gestL || this.gestR)) {
      this.arms(null, null);
      this.face.set(EMO[this.emo] || {});
    }
    let sy = this.sq.step(dt), y = 0, rz = 0, rx = 0, ry = 0;
    const br = Math.sin(t * 1.9 * h);
    if (a === "dance") {
      const p = t * 6;
      y = Math.abs(Math.sin(p)) * 0.16;
      sy *= 1 + Math.cos(p * 2) * -0.05;
      rz = Math.sin(p) * 0.14;
      ry = Math.sin(p * 0.5) * 0.7;
    }
    if (a === "laugh") {
      sy *= 1 + Math.sin(t * 19) * 0.025;
      rx = -0.1 + Math.sin(t * 2.4) * 0.16;
    }
    if (a === "clap" || a === "cheer") {
      y = Math.abs(Math.sin(t * 7)) * (a === "cheer" ? 0.2 : 0.06);
      sy *= 1 - 0.06 * Math.cos(t * 14);
    }
    if (a === "jump") {
      const c = this.actT * 1.5 % 1, j = c < 0.2 ? 0 : (c - 0.2) / 0.8;
      y = 4 * j * (1 - j) * 0.62;
      sy *= c < 0.2 ? 1 - 0.22 * Math.sin(c / 0.2 * Math.PI) : 1 + 0.08 * Math.sin(j * Math.PI);
    }
    if (a === "panic") {
      rz = Math.sin(t * 17) * 0.05;
      sy *= 1 + Math.sin(t * 23) * 0.02;
    }
    if (a === "angry") {
      sy *= 1 + Math.sin(t * 38) * 8e-3;
      y = Math.max(0, Math.sin(t * 5)) * 0.03;
    }
    if (a === "cry" || a === "sad") sy *= 1 + Math.abs(Math.sin(t * 5)) * -0.02 * (a === "cry" ? 1.6 : 0.4);
    if (a === "sit") y = this.sitY ?? 0;
    if (a === "faint" || a === "fall") {
      const T = this.actT, wob = a === "faint" ? 0.35 : 0.05, D = 0.5;
      if (T < wob) rz = Math.sin(T * 30) * 0.08;
      else {
        const k = clamp((T - wob) / D);
        rx = -(a === "faint" ? 1 : -1) * Math.PI / 2 * ease.bounce(k) * 0.97;
        y = (a === "fall" ? Math.sin(Math.min(1, k * 1.3) * Math.PI) * 0.5 : 0) + 0.2 * Math.min(1, k);
        if (k >= 0.37 && !this.hit) {
          this.hit = true;
          this.sq.kick(-4);
          this.onHit?.();
        }
      }
    } else this.hit = false;
    if (this.speaking) {
      sy *= 1 + this.amp * 0.035 * h;
    }
    this.pose.scale.set(1 / Math.sqrt(sy), sy, 1 / Math.sqrt(sy));
    this.pose.position.y = y;
    this.yaw = damp(this.yaw, this.yawT, 9, dt);
    this.pose.rotation.set(rx, ry + this.yaw, rz + this.roll.step(dt));
    this.lean.lerp(this.leanT, 1 - Math.exp(-7 * dt));
    const sway = Math.sin(t * 0.8 * h) * 0.03;
    e1.set(this.lean.x * 0.5 + this.amp * 0.05, 0, this.lean.z * 0.5 + sway);
    b.Abdomen.quaternion.multiply(q1.setFromEuler(e1));
    e1.set(this.lean.x * 0.5 + br * 0.012, Math.sin(t * 0.6) * 0.04, this.lean.z * 0.5 - sway * 0.6);
    b.Torso.quaternion.multiply(q1.setFromEuler(e1));
    const bs = 1 + br * 0.012;
    b.Torso.scale.set(bs, 1, bs * (1 + br * 0.012));
    this.root.updateMatrixWorld(true);
    let gx = 0, gy = 0;
    const alive = a !== "faint" && a !== "fall" && a !== "sleep";
    if (this.gazeAt && alive) {
      const hp = this.headPos(v1), g = v2.copy(this.gazeAt).sub(hp).applyQuaternion(this.pose.getWorldQuaternion(q1).invert());
      gx = Math.atan2(g.x, g.z);
      gy = Math.atan2(g.y, Math.hypot(g.x, g.z));
      if (Math.abs(gx) > 2.2) gx = gy = 0;
    }
    this.headYaw = damp(this.headYaw, clamp(gx, -0.95, 0.95) * 0.72, 6, dt);
    this.headPitch = damp(this.headPitch, clamp(gy, -0.5, 0.5) * 0.6, 6, dt);
    const nod = this.amp * 0.12 * Math.sin(t * 8) + (this.speaking ? Math.sin(t * 3.1 * h) * 0.05 : 0), tilt = Math.sin(t * 0.9 + 2) * 0.035 * h + (a === "think" ? 0.14 : 0) + (this.speaking ? Math.sin(t * 2.3) * 0.05 : 0);
    const hb = b.Head;
    hb.parent.updateWorldMatrix(true, false);
    const want = this.pose.getWorldQuaternion(new THREE.Quaternion()).multiply(q1.setFromEuler(e1.set(-this.headPitch - nod + this.lean.x * 0.55 + (a === "laugh" ? -0.25 : 0) + (a === "sad" || a === "cry" || a === "sleep" ? 0.28 : 0), this.headYaw, tilt, "YXZ"))).multiply(this.rest.Head.q);
    const loc = hb.parent.getWorldQuaternion(q2).invert().multiply(want);
    hb.quaternion.slerp(loc, 0.9);
    hb.updateMatrixWorld(true);
    this.solveArm("L", dt);
    this.solveArm("R", dt);
    for (const k of "LR") {
      const g = this["gest" + k] || (k === "R" && this.name === "jad" ? "cane" : ""), c = /fists|cane|hold|point|finger/.test(g) || this.prop ? 1.1 : 0.28;
      b["Fingers." + k].quaternion.multiply(q1.setFromAxisAngle(v1.set(1, 0, 0), 0));
      this.curl = c;
    }
    this.face.step(dt, this.amp, gx - this.headYaw, gy - this.headPitch);
    if (this.cane) {
      const on = !this.dead && !this.prop && a !== "faint" && a !== "fall" && this.arm.R.w > 0.4 && !this.gestR;
      this.cane.visible = on;
      if (on) {
        b["MiddleHand.R"].getWorldPosition(v1);
        this.rig.worldToLocal(v1);
        this.cane.position.set(v1.x, v1.y + 0.06, v1.z);
        this.cane.rotation.set(0, 1.2, 0);
      }
    }
    if (this.prop) {
      this.holdT += dt;
      this.prop.userData.mixer?.update(dt);
      const pb = this.prop.userData.two ? null : b["MiddleHand.R"];
      if (pb) {
        pb.getWorldPosition(v1);
      } else {
        b["MiddleHand.L"].getWorldPosition(v1);
        b["MiddleHand.R"].getWorldPosition(v2);
        v1.lerp(v2, 0.5);
      }
      this.pose.worldToLocal(v1);
      this.prop.position.copy(v1).add(v2.set(0, this.prop.userData.grip ?? 0.06, 0.04));
      this.prop.scale.setScalar((this.prop.userData.hs || 1) * ease.back(clamp(this.holdT / 0.35)));
      this.prop.rotation.y += dt * (this.prop.userData.spin ?? 0);
    }
  }
}
