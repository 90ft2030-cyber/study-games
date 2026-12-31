// Shared plumbing: one WebGL renderer for the whole module, asset cache, materials, easing, disposal.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

export { THREE };
const BASE = new URL('../../', import.meta.url).href; // game root
export const url = p => BASE + p;
export const reduced = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- maths ----------
export const clamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x;
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
export const rnd = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a);
export const pick = a => a[Math.random() * a.length | 0];
export const ease = {
  out: t => 1 - (1 - t) ** 3, in: t => t * t * t, io: t => t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2,
  back: t => 1 + 2.7 * (t - 1) ** 3 + 1.7 * (t - 1) ** 2,
  bounce: t => { const n = 7.5625, d = 2.75; if (t < 1 / d) return n * t * t; if (t < 2 / d) return n * (t -= 1.5 / d) * t + .75; if (t < 2.5 / d) return n * (t -= 2.25 / d) * t + .9375; return n * (t -= 2.625 / d) * t + .984375; },
  elastic: t => t <= 0 ? 0 : t >= 1 ? 1 : 2 ** (-10 * t) * Math.sin((t * 10 - .75) * 2 * Math.PI / 3) + 1,
};
/** Damped spring for squash/stretch and overshoot. */
export class Spring {
  constructor(v = 0, k = 180, c = 12) { this.x = v; this.v = 0; this.to = v; this.k = k; this.c = c; }
  kick(v) { this.v += v; }
  step(dt) { let n = Math.max(1, Math.ceil(dt / .012)); const h = dt / n; while (n--) { this.v += ((this.to - this.x) * this.k - this.v * this.c) * h; this.x += this.v * h; } return this.x; }
}
/** Tiny tween pool driven by the scene clock, so pausing a scene pauses everything. */
export class Tweens {
  constructor() { this.a = new Set(); }
  to(dur, fn, e = ease.io, delay = 0) { return new Promise(res => this.a.add({ t: -delay, dur, fn, e, res })); }
  wait(s) { return this.to(s, () => {}); }
  step(dt) { for (const w of [...this.a]) { w.t += dt; if (w.t < 0) continue; const k = clamp(w.t / w.dur); w.fn(w.e(k), k); if (k >= 1) { this.a.delete(w); w.res(); } } }
  clear() { this.a.clear(); }
}

// ---------- the one renderer ----------
let R = null, killTimer = 0; const users = [];
function build() {
  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none';
  const r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1;
  r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap;
  r.lost = false;
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); r.lost = true; });
  canvas.addEventListener('webglcontextrestored', () => { r.lost = false; for (const u of users) u.onRestore?.(); });
  return r;
}
/** Become the current drawer. The last user on the stack owns the visible canvas. */
export function acquire(user, bottom = false) {
  clearTimeout(killTimer); if (!R) R = build();
  if (bottom) users.unshift(user); else users.push(user); if (isOwner(user)) place(); return R;
}
export function release(user) {
  const i = users.indexOf(user), was = isOwner(user); if (i < 0) return; users.splice(i, 1); if (!was && users.length) return;
  if (R && !users.length) { R.domElement.remove(); killTimer = setTimeout(() => { if (!users.length && R) { R.dispose(); R.forceContextLoss(); R = null; } }, 4000); } else place();
}
export const owner = () => users[users.length - 1];
export const isOwner = u => owner() === u;
export const renderer = () => R;
function place() { const o = owner(); if (o?.host && R.domElement.parentNode !== o.host) o.host.prepend(R.domElement); if (!o?.host) R.domElement.remove(); o?.onOwn?.(); }

// ---------- assets ----------
const bytes = new Map(), jsons = new Map(); const gl = new GLTFLoader();
export function json(p) {
  if (!jsons.has(p)) jsons.set(p, fetch(url(p)).then(r => r.ok ? r.json() : null).catch(() => null).then(v => { if (!v) jsons.delete(p); return v; }));
  return jsons.get(p);
}
/** CPU-side bytes are cached; every scene parses its own copy, so disposing a scene really frees the GPU. */
export async function glb(p) {
  if (!bytes.has(p)) bytes.set(p, fetch(url(p)).then(r => { if (!r.ok) throw new Error(p + ' ' + r.status); return r.arrayBuffer(); }));
  try { return await gl.parseAsync((await bytes.get(p)).slice(0), url(p.replace(/[^/]*$/, ''))); } catch (e) { bytes.delete(p); console.warn('stage: asset missing', p); return null; }
}
export function disposeTree(root) {
  const seen = new Set(); const kill = o => { if (o && !seen.has(o)) { seen.add(o); o.dispose?.(); } };
  root.traverse(o => {
    kill(o.geometry); o.skeleton && kill(o.skeleton);
    for (const m of [].concat(o.material || [])) { for (const k in m) if (m[k]?.isTexture) kill(m[k]); if (m.uniforms) for (const k in m.uniforms) if (m.uniforms[k].value?.isTexture) kill(m.uniforms[k].value); kill(m); }
    if (o.isLight) { o.shadow?.map && kill(o.shadow.map); kill(o); } if (o.isInstancedMesh) o.dispose();
  });
}

// ---------- materials ----------
export const rim = { color: { value: new THREE.Color(1, .92, .8) }, power: { value: .55 } };
/** Standard PBR plus a soft fresnel rim: the "expensive toy" look at no draw-call cost. */
export function mat(o = {}) {
  const { rimK = 1, sq = false, ...p } = o;
  const m = new THREE.MeshStandardMaterial({ roughness: .7, metalness: 0, ...p });
  m.onBeforeCompile = s => {
    s.uniforms.rimC = rim.color; s.uniforms.rimP = rim.power;
    s.fragmentShader = s.fragmentShader.replace('void main() {', 'uniform vec3 rimC;uniform float rimP;\nvoid main() {')
      .replace('#include <opaque_fragment>', `float rf=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.);outgoingLight+=rimC*rimP*rf*${rimK.toFixed(2)}*(.35+diffuseColor.rgb)*(.55+.45*normal.y);\n#include <opaque_fragment>`);
    if (sq) s.fragmentShader = s.fragmentShader.replace('#include <color_fragment>', 'diffuseColor.rgb*=vColor.rgb*vColor.rgb;');
  };
  m.customProgramCacheKey = () => 'rim' + rimK + sq;
  return m;
}
export function canvasTex(w, h, draw, opt = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  if (opt.repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...opt.repeat); } return t;
}
export const css = v => '#' + new THREE.Color(v).getHexString();
/** Merge painted primitive parts into one vertex-coloured geometry: [geometry, colour, matrix-ish] */
export function paint(parts) {
  const P = [], N = [], C = [], I = []; const c = new THREE.Color(), v = new THREE.Vector3(), nm = new THREE.Matrix3(), M = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
  for (const [g, col, pos = [0, 0, 0], rot = [0, 0, 0], sc = 1] of parts) {
    M.compose(new THREE.Vector3(...pos), q.setFromEuler(e.set(...rot)), typeof sc === 'number' ? new THREE.Vector3(sc, sc, sc) : new THREE.Vector3(...sc)); nm.getNormalMatrix(M);
    const o = P.length / 3, p = g.attributes.position, n = g.attributes.normal; c.set(col);
    for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(M); P.push(v.x, v.y, v.z); v.fromBufferAttribute(n, i).applyMatrix3(nm).normalize(); N.push(v.x, v.y, v.z); C.push(c.r, c.g, c.b); }
    if (g.index) for (let i = 0; i < g.index.count; i++) I.push(o + g.index.getX(i)); else for (let i = 0; i < p.count; i++) I.push(o + i);
    if (M.determinant() < 0) for (let i = I.length - (g.index ? g.index.count : p.count); i < I.length; i += 3) [I[i], I[i + 1]] = [I[i + 1], I[i]];
    g.dispose();
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setIndex(I); return g;
}
export const painted = (parts, o = {}) => { const m = new THREE.Mesh(paint(parts), mat({ vertexColors: true, ...o })); m.castShadow = m.receiveShadow = true; return m; };

// handy primitives, bevelled where it matters
export const G = {
  s: (r = 1, a = 20, b = 14) => new THREE.SphereGeometry(r, a, b), cy: (a, b, h, n = 20, open = false) => new THREE.CylinderGeometry(a, b, h, n, 1, open), cone: (r, h, n = 20) => new THREE.ConeGeometry(r, h, n),
  t: (R, r, a = 10, b = 28, arc) => new THREE.TorusGeometry(R, r, a, b, arc), cap: (r, l, a = 6, b = 14) => new THREE.CapsuleGeometry(r, l, a, b),
  lathe: (pts, n = 28) => new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(...p)), n),
  box(w, h, d, r = .04) { // rounded box
    r = Math.min(r, w / 2.01, h / 2.01, d / 2.01); const s = new THREE.Shape(), x = w / 2 - r, y = h / 2 - r; const k = r;
    s.moveTo(-x, -y - k + k); s.absarc(-x + 0, -y + 0, 0.0001, Math.PI, 1.5 * Math.PI); s.absarc(x, -y, .0001, 1.5 * Math.PI, 0); s.absarc(x, y, .0001, 0, .5 * Math.PI); s.absarc(-x, y, .0001, .5 * Math.PI, Math.PI);
    const g = new THREE.ExtrudeGeometry(s, { depth: d - 2 * r, bevelEnabled: true, bevelThickness: r, bevelSize: r, bevelSegments: 3, curveSegments: 3 }); g.translate(0, 0, -d / 2 + r); return g;
  },
};
