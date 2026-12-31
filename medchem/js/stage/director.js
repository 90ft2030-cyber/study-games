import { THREE, clamp, lerp, damp, smooth, ease, reduced } from "./core.js";
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
export class Director {
  constructor(cam) {
    this.cam = cam;
    this.topPx = 68;
    this.base = 0.08;
    this.top = 0.08;
    this.topT = 0.08;
    this.bottom = 0.7;
    this.lift = 0;
    this.zoom = 1;
    this.pos = V(0, 1.4, 7);
    this.look = V(0, 1, 0);
    this.t = 0;
    this.shotT = 0;
    this.shot = null;
    this.shake = 0;
    this.bounds = { x: 5, zMin: -2.2, zMax: 12, yMax: 6 };
    this.first = true;
  }
  resize(w, h) {
    this.w = w;
    this.h = h;
    this.portrait = h > w;
    const c = this.cam;
    c.aspect = w / h;
    c.fov = this.portrait ? 40 : 30;
    this.bottom = this.portrait ? 0.7 : 0.62;
    const b = clamp(this.topPx / h, 0.05, 0.18);
    if (this.topT === this.base) this.topT = b;
    if (this.first) this.top = b;
    this.base = b;
    c.updateProjectionMatrix();
    this.off();
  }
  off() {
    const c = (this.top + this.bottom) / 2;
    this.cam.setViewOffset(this.w, this.h, 0, Math.round((0.5 - c) * this.h), this.w, this.h);
  }
  /** o: {c:center, hw, hh, yaw, pitch, move:'push|dolly|orbit|none', fov} */
  set(o, cut = true) {
    this.shot = { yaw: 0, pitch: 0.06, move: "push", dist: 1, ...o };
    this.shotT = 0;
    if (cut || this.first) {
      this.cut = true;
      this.first = false;
    }
  }
  /** whoever speaks keeps the whole head between the board and the subtitles: trucks (and backs off) just enough, whatever the shot, walk or fall does. star() -> {c, hw, hh} in world units */
  keep(dt, cut, tan) {
    const c = this.cam, s = this.star?.(), f = this.fix ||= { x: 0, y: 0, z: 0 };
    if (cut) f.x = f.y = f.z = 0;
    if (!s) {
      for (const k of "xyz") f[k] = damp(f[k], 0, 3, dt);
    }
    c.updateMatrixWorld();
    const e = c.matrixWorld.elements, R = V(e[0], e[1], e[2]), U = V(e[4], e[5], e[6]), B = V(e[8], e[9], e[10]);
    if (s) {
      const q = s.c.clone().sub(c.position), X = q.dot(R), Y = q.dot(U), D0 = Math.max(0.3, -q.dot(B)), up = Math.abs(s.up?.dot(U) ?? 1), sd = Math.sqrt(Math.max(0, 1 - up * up)), hw = s.hw * up + s.hh * sd, hh = s.hh * up + s.hw * sd, cy = (this.top + this.bottom) / 2, y0 = Math.max(this.top, this.topT) + 0.01, y1 = this.bottom - 0.015, ax = 0.465;
      const z = Math.max(0, Math.max(hw / (ax * 2 * tan * c.aspect), hh / ((y1 - y0) * tan)) * 1.02 - D0);
      f.z = cut ? z : damp(f.z, z, z > f.z ? 12 : 2, dt);
      const K = 2 * tan * (D0 + f.z), W = Math.max(0, ax * K * c.aspect - hw), a = Y - (cy - y0) * K + hh, b = Y + (y1 - cy) * K - hh, m = cut ? 99 : 12 * dt;
      const go = (v, lo, hi) => {
        if (lo > hi) lo = hi = (lo + hi) / 2;
        const w = damp(v, clamp(0, lo, hi), 3, dt);
        return v + clamp(clamp(w, lo, hi) - v, -m, m);
      };
      const Wr = (this.side && !this.portrait ? 0.15 : ax) * K * c.aspect - hw;
      f.x = go(f.x, X - (this.side ? Math.min(W, Wr) : W), X + W);
      f.y = go(f.y, a, b);
    }
    c.position.addScaledVector(R, f.x).addScaledVector(U, f.y).addScaledVector(B, f.z);
    c.updateMatrixWorld();
  }
  step(dt, fxShake = 0) {
    const s = this.shot;
    if (!s) return;
    this.t += dt;
    this.shotT += dt;
    const c = this.cam, T = this.shotT, still = reduced() ? 0.3 : 1;
    this.top = this.cut ? this.topT : damp(this.top, this.topT, 6, dt);
    this.off();
    const tan = Math.tan(c.fov * Math.PI / 360), sf = this.bottom - this.top;
    const C = typeof s.c === "function" ? s.c() : s.c;
    let d = Math.max(s.hh / (tan * sf), s.hw / (tan * c.aspect * 0.93)) + (s.depth || 0);
    if (this.cut) this.zoom = 1;
    d *= this.zoom;
    if (s.floor && C.y !== void 0) {
      const slack = Math.max(0, sf * tan * d - s.hh);
      C.y += slack * 0.62;
    }
    let yaw = s.yaw, pitch = s.pitch;
    const k = Math.min(1, T / 6);
    if (s.move === "push") d *= 1.03 - 0.09 * ease.out(k) * still;
    if (s.move === "dolly") d *= lerp(1.35, 0.82, ease.io(Math.min(1, T / 2.6)));
    if (s.move === "pull") d *= lerp(0.8, 1.15, ease.io(Math.min(1, T / 3)));
    if (s.move === "orbit") yaw += Math.sin(T * 0.55) * 0.75 * still;
    if (s.move === "crash") d *= lerp(1.9, 0.9, ease.back(Math.min(1, T / 0.45)));
    const n = still * 0.012 * d;
    const p = V(C.x + Math.sin(yaw) * Math.cos(pitch) * d + Math.sin(this.t * 0.7) * n, C.y + Math.sin(pitch) * d + Math.sin(this.t * 0.9 + 1) * n * 0.7, C.z + Math.cos(yaw) * Math.cos(pitch) * d);
    p.y = clamp(p.y, 0.22, this.bounds.yMax);
    p.x = clamp(p.x, -this.bounds.x, this.bounds.x);
    p.z = clamp(p.z, this.bounds.zMin, this.bounds.zMax);
    const l = V(C.x + Math.sin(this.t * 0.5 + 2) * n * 0.4, C.y, C.z);
    const cut = this.cut;
    if (this.cut) {
      this.pos.copy(p);
      this.look.copy(l);
      this.cut = false;
    } else {
      const e = 1 - Math.exp(-(s.speed || 5) * dt);
      this.pos.lerp(p, e);
      this.look.lerp(l, e);
    }
    if (s.guard) {
      c.position.copy(this.pos);
      c.lookAt(this.look);
      c.position.y += this.lift;
      c.updateMatrixWorld();
      let need = 0, dd = 1;
      for (const f of s.guard) {
        const q2 = f();
        if (!q2) continue;
        q2.y = Math.min(q2.y, 2.55);
        const D = q2.distanceTo(c.position);
        q2.project(c);
        const e = this.top + 0.012 - (1 - q2.y) / 2 + this.lift / (2 * tan * D);
        if (e > need) {
          need = e;
          dd = D;
        }
      }
      const up = Math.min(need, 0.11), wantL = up * 2 * tan * dd, wantZ = 1 + clamp((need - up) * 1.7, 0, 0.7);
      if (cut) {
        this.lift = wantL;
        if (wantZ > this.zoom) this.pos.lerpVectors(this.look, this.pos, wantZ / this.zoom);
        this.zoom = wantZ;
      } else {
        this.lift = damp(this.lift, wantL, wantL > this.lift ? 9 : 2, dt);
        this.zoom = damp(this.zoom, wantZ, wantZ > this.zoom ? 7 : 1.5, dt);
      }
    } else {
      this.lift = damp(this.lift, 0, 4, dt);
      this.zoom = damp(this.zoom, 1, 3, dt);
    }
    this.shake = Math.max(0, this.shake - dt * 0.9);
    const q = (this.shake + fxShake) ** 1.3 * still;
    c.position.copy(this.pos);
    c.lookAt(this.look);
    c.position.y += this.lift;
    this.keep(dt, cut, tan);
    if (q > 1e-3) {
      const f = this.t * 38;
      c.position.x += Math.sin(f) * q * 0.22;
      c.position.y += Math.sin(f * 1.37 + 1) * q * 0.22;
      c.rotation.z += Math.sin(f * 0.83) * q * 0.05;
    }
    c.updateMatrixWorld();
  }
}
