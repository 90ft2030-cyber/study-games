// Shared helpers: atmosphere uniforms + GLSL, material patching, wave model (GPU and CPU twins), resource tracking.
import * as THREE from 'three';

export const lerp = (a, b, t) => a + (b - a) * t;
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
export const damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
export function rng(seed) { let s = seed >>> 0 || 1; return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

// One set per world. Every material refers to these very objects, so a change is seen everywhere.
export function makeUniforms() {
  const c = () => ({ value: new THREE.Color() }), f = v => ({ value: v }), v3 = () => ({ value: new THREE.Vector3(0, 1, 0) });
  return {
    uTime: f(0), uSunDir: v3(), uKeyDir: v3(), uSunCol: c(), uZenith: c(), uMid: c(), uHorizon: c(), uGlow: c(), uAmb: c(),
    uNight: f(0), uCover: f(.3), uFlash: f(0), uHazeD: f(1 / 420), uWave: f(1), uWind: f(1), uRain: f(0), uDisc: f(1), uDeep: c(), uTeal: c()
  };
}

export const ATMOS = /* glsl */`
uniform vec3 uSunDir,uKeyDir,uSunCol,uZenith,uMid,uHorizon,uGlow,uAmb; uniform float uTime,uNight,uCover,uFlash,uHazeD;
vec3 skyBase(vec3 d){
  float h=max(d.y,0.);
  vec3 c=mix(uMid,uZenith,1.-exp(-h*2.4));
  c=mix(uHorizon,c,1.-exp(-h*8.));
  float mu=max(dot(d,uSunDir),0.); float m2=mu*mu;
  c+=uGlow*(.20*m2*mu*exp(-h*6.)+.50*pow(mu,18.)*exp(-h*2.)+.38*pow(mu,170.));
  return c+uFlash*vec3(.55,.62,.8)*(.35+.65*exp(-h*3.));
}
vec3 hazeCol(vec3 d){ return skyBase(normalize(vec3(d.x,.012*length(d),d.z))); }
vec3 applyHaze(vec3 col,vec3 wp,vec3 cam){ vec3 v=wp-cam; float d=length(v); float f=1.-exp(-pow(d*uHazeD,1.35)); return mix(col,hazeCol(v),clamp(f,0.,1.)); }
`;

// Gerstner set: direction, steepness-limited amplitude and wavelength. JS twin below keeps boats and dolphins on the surface.
export const WAVES = [
  [.80, .60, .300, 31], [.55, .83, .210, 19.5], [.98, -.20, .125, 12.4], [.30, .95, .085, 8.1], [-.45, .89, .050, 5.3], [.70, -.71, .032, 3.7]
].map(([x, z, a, l]) => { const n = Math.hypot(x, z), k = 2 * Math.PI / l; return { x: x / n, z: z / n, a, k, w: Math.sqrt(9.8 * k) * .62 }; });
export const WAVE_GLSL = /* glsl */`
uniform float uWave;
void waveAdd(vec2 p,float t,vec2 d,float a,float k,float w,float q,inout vec3 o,inout vec3 n,inout float j){
  float f=k*dot(d,p)-w*t; float s=sin(f),c=cos(f); o.xz+=d*(q*a*c); o.y+=a*s; n.xz-=d*(k*a*c); n.y-=q*k*a*s; j+=k*a*s; }
// amp: overall amplitude, lod: 0..1 weight of short waves
vec3 waves(vec2 p,float t,float amp,float lod,out vec3 n,out float crest){
  vec3 o=vec3(0.); n=vec3(0.,1.,0.); crest=0.;
${WAVES.map((w, i) => `  waveAdd(p,t,vec2(${w.x.toFixed(5)},${w.z.toFixed(5)}),${w.a.toFixed(4)}*amp${i > 2 ? '*lod' : ''},${w.k.toFixed(5)},${w.w.toFixed(5)},.85,o,n,crest);`).join('\n')}
  n=normalize(n); return o; }
`;
export function waveAt(x, z, t, amp, out = { y: 0, nx: 0, nz: 0 }) {
  let y = 0, nx = 0, nz = 0;
  for (const w of WAVES) { const f = w.k * (w.x * x + w.z * z) - w.w * t; y += w.a * amp * Math.sin(f); const c = w.k * w.a * amp * Math.cos(f); nx -= w.x * c; nz -= w.z * c; }
  out.y = y; out.nx = nx; out.nz = nz; return out;
}

// Adds shared haze and optional vertex/fragment snippets to a three.js lit material.
export function patch(mat, U, o = {}) {
  mat.fog = false;
  mat.onBeforeCompile = s => {
    for (const k in U) s.uniforms[k] = U[k];
    for (const k in (o.uniforms || {})) s.uniforms[k] = o.uniforms[k];
    s.vertexShader = s.vertexShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vWP; ${o.vPre || ''}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>\n${o.vPos || ''}`)
      .replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>\n${o.vNor || ''}`)
      .replace('#include <project_vertex>', `${o.vPre2 || ''}\n#include <project_vertex>
        { vec4 q=vec4(transformed,1.);
        #ifdef USE_INSTANCING
          q=instanceMatrix*q;
        #endif
          vWP=(modelMatrix*q).xyz; ${o.vEnd || ''} }`);
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vWP; ${ATMOS} ${o.fPre || ''}`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\n${o.fNor || ''}`)
      .replace('#include <color_fragment>', `#include <color_fragment>\n${o.fCol || ''}`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>\n${o.fRough || ''}`)
      .replace('#include <metalnessmap_fragment>', `#include <metalnessmap_fragment>\n${o.fMetal || ''}`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\n${o.fEmis || ''}`)
      .replace('#include <aomap_fragment>', `#include <aomap_fragment>\n${o.fAO || ''}`)
      .replace('#include <opaque_fragment>', `${o.fOut || ''}\n#include <opaque_fragment>\n${o.noHaze ? '' : 'gl_FragColor.rgb=applyHaze(gl_FragColor.rgb,vWP,cameraPosition);'}`);
  };
  mat.customProgramCacheKey = () => 'w' + (o.key || JSON.stringify(Object.keys(o)));
  return mat;
}

// Tracks everything that owns GPU memory so that dispose() can release all of it.
export class Bin {
  constructor() { this.set = new Set(); }
  add(x) { this.set.add(x); return x; }
  tree(root) { root.traverse(o => { if (o.geometry) this.add(o.geometry); for (const m of [].concat(o.material || [])) this.mat(m); if (o.skeleton) this.add(o.skeleton); if (o.isInstancedMesh) this.add(o); }); return root; }
  mat(m) { this.add(m); for (const k in m) if (m[k] && m[k].isTexture) this.add(m[k]); }
  dispose() { for (const x of this.set) { try { x.dispose && x.dispose(); } catch (e) { /* already gone */ } } this.set.clear(); }
}

export function loadTex(bin, url, o = {}) {
  return new Promise((ok, bad) => new THREE.TextureLoader().load(url, t => {
    if (o.repeat !== false) t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.colorSpace = o.srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = o.aniso || 4; if (o.premul === false) t.premultiplyAlpha = false;
    ok(bin.add(t));
  }, undefined, () => bad(new Error('texture ' + url))));
}

// A merged BufferGeometry from [{geo, color, matrix}] with vertex colours. Used for small procedural props.
export function merge(parts) {
  const P = [], N = [], C = [], I = []; const v = new THREE.Vector3(), nm = new THREE.Matrix3(), col = new THREE.Color(); let base = 0;
  for (const { geo, color = 0xffffff, m } of parts) {
    const p = geo.attributes.position, n = geo.attributes.normal; col.set(color); if (m) nm.getNormalMatrix(m);
    for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); if (m) v.applyMatrix4(m); P.push(v.x, v.y, v.z); v.fromBufferAttribute(n, i); if (m) v.applyMatrix3(nm).normalize(); N.push(v.x, v.y, v.z); C.push(col.r, col.g, col.b); }
    if (geo.index) for (const i of geo.index.array) I.push(base + i); else for (let i = 0; i < p.count; i++) I.push(base + i);
    base += p.count; geo.dispose();
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setIndex(I); return g;
}
export const M = (x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) => new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(sx, sy, sz));
