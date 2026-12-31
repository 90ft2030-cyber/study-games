import { THREE, canvasTex, clamp, lerp, rnd, pick, ease, Spring, G, reduced } from "./core.js";
const MAX = 900, CELL = { puff: 0, spark: 1, bubble: 2, heart: 3, q: 4, drop: 5, paper: 6, star: 7 };
const atlas = () => canvasTex(512, 256, (c) => {
  const at = (i, f) => {
    c.save();
    c.translate(i % 4 * 128 + 64, (i / 4 | 0) * 128 + 64);
    f();
    c.restore();
  };
  const rg = (r, ...s) => {
    const g = c.createRadialGradient(0, 0, 0, 0, 0, r);
    s.forEach(([o, a]) => g.addColorStop(o, `rgba(255,255,255,${a})`));
    return g;
  };
  at(0, () => {
    c.fillStyle = rg(60, [0, 0.85], [0.45, 0.6], [1, 0]);
    c.fillRect(-64, -64, 128, 128);
  });
  at(1, () => {
    c.fillStyle = rg(30, [0, 1], [0.35, 1], [1, 0]);
    c.beginPath();
    c.ellipse(0, 0, 60, 9, 0, 0, 7);
    c.fill();
    c.beginPath();
    c.ellipse(0, 0, 9, 60, 0, 0, 7);
    c.fill();
    c.beginPath();
    c.arc(0, 0, 30, 0, 7);
    c.fill();
  });
  at(2, () => {
    c.strokeStyle = "rgba(255,255,255,.95)";
    c.lineWidth = 6;
    c.fillStyle = "rgba(255,255,255,.18)";
    c.beginPath();
    c.arc(0, 0, 50, 0, 7);
    c.fill();
    c.stroke();
    c.lineWidth = 9;
    c.lineCap = "round";
    c.beginPath();
    c.arc(0, 0, 36, 3.5, 4.5);
    c.stroke();
  });
  at(3, () => {
    c.fillStyle = "#fff";
    c.beginPath();
    c.moveTo(0, 48);
    c.bezierCurveTo(-90, -10, -40, -70, 0, -26);
    c.bezierCurveTo(40, -70, 90, -10, 0, 48);
    c.fill();
  });
  at(4, () => {
    c.fillStyle = "#fff";
    c.font = "900 112px Arial";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText("?", 0, 6);
  });
  at(5, () => {
    c.fillStyle = "#fff";
    c.beginPath();
    c.moveTo(0, -50);
    c.quadraticCurveTo(40, 8, 26, 30);
    c.arc(0, 26, 27, 0.1, Math.PI - 0.1);
    c.quadraticCurveTo(-40, 8, 0, -50);
    c.fill();
  });
  at(6, () => {
    c.fillStyle = "#fff";
    c.fillRect(-26, -40, 52, 80);
  });
  at(7, () => {
    c.fillStyle = "#fff";
    c.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 ? 24 : 56, a = i * Math.PI / 5 - Math.PI / 2;
      c.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    c.fill();
  });
});
class Sprites {
  constructor(tex, add) {
    this.n = 0;
    this.p = [];
    const g = this.geo = new THREE.BufferGeometry();
    for (const [k, s] of [["position", 3], ["col", 4], ["dat", 3]]) {
      const a = new THREE.BufferAttribute(new Float32Array(MAX * s), s);
      a.setUsage(THREE.DynamicDrawUsage);
      g.setAttribute(k, a);
    }
    this.mat = new THREE.ShaderMaterial({
      uniforms: { map: { value: tex }, px: { value: 800 } },
      transparent: true,
      depthWrite: false,
      blending: add ? THREE.AdditiveBlending : THREE.NormalBlending,
      vertexShader: "attribute vec4 col;attribute vec3 dat;varying vec4 vC;varying vec2 vD;uniform float px;void main(){vC=col;vD=dat.yz;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(480.,dat.x*px/-m.z);}",
      fragmentShader: "uniform sampler2D map;varying vec4 vC;varying vec2 vD;void main(){vec2 p=gl_PointCoord-.5;float s=sin(vD.y),c=cos(vD.y);p=mat2(c,-s,s,c)*p;if(max(abs(p.x),abs(p.y))>.49)discard;p+=.5;vec2 cell=vec2(mod(vD.x,4.),floor(vD.x/4.));vec4 t=texture2D(map,vec2((cell.x+p.x)/4.,1.-(cell.y+p.y)/2.));gl_FragColor=vec4(vC.rgb,vC.a*t.a);\n#include <colorspace_fragment>\n}"
    });
    this.o = new THREE.Points(g, this.mat);
    this.o.frustumCulled = false;
    this.o.renderOrder = 5;
    g.setDrawRange(0, 0);
  }
  add(p) {
    if (this.p.length < MAX) this.p.push(p);
  }
  step(dt) {
    const P = this.geo.attributes.position, C = this.geo.attributes.col, D = this.geo.attributes.dat;
    let k = 0;
    this.p = this.p.filter((p) => (p.t += dt) < p.life);
    for (const p of this.p) {
      if (p.t < 0) continue;
      p.vy -= (p.g || 0) * dt;
      const dr = Math.exp(-(p.drag || 0) * dt);
      p.vx *= dr;
      p.vy *= dr;
      p.vz *= dr;
      p.x += p.vx * dt + (p.sway ? Math.sin(p.t * 5 + p.seed) * p.sway * dt : 0);
      p.y += p.vy * dt;
      p.z += p.vz * dt;
      if (p.floor && p.y < 0.03 && p.vy < 0) {
        p.y = 0.03;
        p.vy *= -0.35;
        p.vx *= 0.6;
        p.vz *= 0.6;
      }
      p.r += p.w * dt;
      const u = p.t / p.life, a = p.a * Math.min(1, u * 12) * (1 - Math.max(0, (u - (p.hold ?? 0.5)) / (1 - (p.hold ?? 0.5))));
      P.setXYZ(k, p.x, p.y, p.z);
      C.setXYZW(k, p.c.r, p.c.g, p.c.b, a);
      D.setXYZ(k, lerp(p.s, p.s2 ?? p.s, u) * (p.flip ? 0.35 + 0.65 * Math.abs(Math.sin(p.t * p.flip + p.seed)) : 1), p.cell, p.r);
      k++;
    }
    this.geo.setDrawRange(0, k);
    P.needsUpdate = C.needsUpdate = D.needsUpdate = true;
  }
}
const col = (c) => new THREE.Color(c);
export class FX {
  constructor(scene, camera, tweens) {
    this.scene = scene;
    this.camera = camera;
    this.tw = tweens;
    const t = this.tex = atlas();
    this.n = new Sprites(t, false);
    this.a = new Sprites(t, true);
    scene.add(this.n.o, this.a.o);
    this.flash = new THREE.PointLight("#ffd9a0", 0, 14, 1.6);
    scene.add(this.flash);
    this.temp = /* @__PURE__ */ new Set();
    this.shake = 0;
    this.emit = [];
    this.slow = 1;
  }
  size(h, cam) {
    const px = h / (2 * Math.tan(cam.fov * Math.PI / 360));
    this.n.mat.uniforms.px.value = this.a.mat.uniforms.px.value = px;
  }
  burst(sys, n, p, o) {
    n = Math.round(n * (reduced() ? 0.4 : 1));
    for (let i = 0; i < n; i++) {
      const th = rnd(Math.PI * 2), ph = Math.acos(rnd(o.up ?? -1, 1)), v = rnd(o.v0 ?? 0, o.v), sp = o.spread ?? 0.1, s = rnd(o.s * 0.6, o.s * 1.3);
      sys.add({ x: p.x + rnd(-sp, sp), y: p.y + rnd(-sp, sp) * (o.flat ?? 1), z: p.z + rnd(-sp, sp), vx: Math.sin(ph) * Math.cos(th) * v, vy: Math.cos(ph) * v + (o.vy || 0), vz: Math.sin(ph) * Math.sin(th) * v, s, s2: o.grow ? s * o.grow : void 0, r: o.r0 ?? rnd(6), w: rnd(-1, 1) * (o.w ?? 2), a: o.a ?? 1, t: -rnd(o.stagger || 0), life: rnd(o.life * 0.6, o.life), g: o.g, drag: o.drag, cell: CELL[o.cell || "puff"], c: col(Array.isArray(o.c) ? pick(o.c) : o.c), sway: o.sway, seed: rnd(6), floor: o.floor, hold: o.hold, flip: o.flip });
    }
  }
  ring(p, c = "#fff", r = 2.4, flat = true) {
    const m = new THREE.Mesh(new THREE.RingGeometry(0.86, 1, 48), new THREE.MeshBasicMaterial({ color: c, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }));
    m.position.copy(p);
    if (flat) {
      m.rotation.x = -Math.PI / 2;
      m.position.y = Math.max(0.04, p.y - 0.3);
    } else m.quaternion.copy(this.camera.quaternion);
    this.own(m);
    this.tw.to(0.55, (k) => {
      m.scale.setScalar(0.1 + r * k);
      m.material.opacity = (1 - k) * 0.8;
    }, ease.out).then(() => this.kill(m));
  }
  own(o) {
    this.temp.add(o);
    this.scene.add(o);
    return o;
  }
  kill(o) {
    if (!this.temp.delete(o)) return;
    o.parent?.remove(o);
    o.traverse((x) => {
      x.geometry?.dispose();
      if (x.material) {
        x.material.map?.dispose();
        x.material.dispose();
      }
    });
  }
  light(p, c, i, d) {
    this.flash.position.copy(p).add({ x: 0, y: 0.6, z: 0.8 });
    this.flash.color.set(c);
    this.tw.to(d, (k) => this.flash.intensity = i * (1 - k), ease.out);
  }
  play(n, p) {
    const { n: N, a: A } = this;
    p = p.clone();
    switch (n) {
      case "explosion":
        this.burst(A, 26, p, { v: 5, s: 0.5, c: ["#ffd27a", "#ff9a3c", "#fff0c0"], life: 0.6, drag: 4, grow: 2 });
        this.burst(A, 30, p, { v: 8, s: 0.16, cell: "spark", c: ["#fff", "#ffc04a"], life: 0.8, g: 6, drag: 1 });
        this.burst(N, 26, p, { v: 2.6, s: 0.7, c: ["#5b524c", "#8a7f78", "#3d3734"], life: 1.9, drag: 2.4, grow: 2.2, vy: 0.7, a: 0.75, stagger: 0.15 });
        this.burst(N, 18, p, { v: 6, s: 0.13, cell: "paper", c: ["#4a3a30", "#7b5a3c"], life: 1.6, g: 11, floor: true, w: 12 });
        this.ring(p, "#ffd9a0", 3.4);
        this.light(p, "#ffb560", 60, 0.7);
        this.shake = 0.5;
        break;
      case "smoke":
        this.burst(N, 26, p, { v: 1.2, s: 0.55, c: ["#e9e6e2", "#cfcac5", "#fff"], life: 1.6, drag: 2, grow: 2.4, vy: 0.8, a: 0.7, spread: 0.35 });
        break;
      case "poof":
        this.burst(N, 16, p, { v: 2.2, s: 0.4, c: ["#fff", "#eee4da"], life: 0.7, drag: 4, grow: 1.8, a: 0.8, spread: 0.2 });
        break;
      case "dust":
        this.burst(N, 14, p, { v: 1.8, s: 0.3, c: ["#d9cbb8", "#c4b49e"], life: 0.8, drag: 4, grow: 2, a: 0.6, spread: 0.3, flat: 0.1, up: 0.4 });
        break;
      case "splash":
        this.burst(N, 46, p, { v: 4.6, v0: 1.5, up: 0.35, s: 0.15, cell: "drop", c: ["#bfe6f5", "#7fc6e4", "#e9f8ff"], life: 1.1, g: 10, floor: true, w: 1, r0: 0 });
        this.burst(N, 12, p, { v: 1.6, s: 0.45, c: "#dff4fb", life: 0.6, grow: 2, a: 0.5, drag: 3 });
        this.ring(p, "#a8dcf0", 1.8);
        break;
      case "water":
        for (let i = 0; i < 5; i++) this.burst(N, 26, p.clone().setY(p.y + 2.6), { v: 0.7, s: 0.17, cell: "drop", c: ["#9fd8ee", "#d6f2fc", "#6fbfe0"], life: 1.3, g: 9, floor: true, stagger: 1.2, r0: 0, w: 0.3, spread: 0.3 });
        this.tw.wait(0.6).then(() => this.play("splash", p.clone().setY(0.2)));
        break;
      case "sparks":
        this.burst(A, 46, p, { v: 5, s: 0.17, cell: "spark", c: ["#fff3c0", "#ffc24a", "#ff8a30"], life: 0.9, g: 7, drag: 0.8, floor: true });
        this.light(p, "#ffc870", 22, 0.4);
        break;
      case "sparkle":
        this.burst(A, 26, p, { v: 1.4, s: 0.22, cell: "spark", c: ["#fff", "#ffe9a8", "#cfe9ff"], life: 1.3, drag: 1.5, spread: 0.6, stagger: 0.5, w: 3 });
        break;
      case "confetti":
        for (const s of [-1, 1]) this.burst(N, 70, p.clone().add({ x: s * 1.1, y: 0.4, z: 0.3 }), { v: 3.2, up: 0.2, vy: 2.6, s: 0.13, cell: "paper", c: ["#e2453c", "#f2b632", "#3d9be0", "#4cb86a", "#f7f2e8", "#c765c0"], life: 3.2, g: 3, drag: 1, sway: 1.2, w: 9, flip: 9, floor: true, hold: 0.8 });
        break;
      case "gold":
        this.burst(N, 60, p.clone().setY(p.y + 2.4), { v: 0.6, s: 0.15, cell: "star", c: ["#f3c53d", "#ffe38a", "#d99a1e"], life: 2.4, g: 4, spread: 1.2, flat: 0.3, stagger: 1.4, floor: true, w: 6, flip: 7, hold: 0.8 });
        break;
      case "toxin":
        this.burst(N, 34, p, { v: 1.4, s: 0.5, c: ["#8fae3a", "#b9cf52", "#6d8a2e"], life: 2.2, drag: 1.6, grow: 2.2, vy: 0.5, a: 0.55, spread: 0.3 });
        this.burst(N, 16, p, { v: 1.8, s: 0.14, cell: "bubble", c: ["#d6ec7a", "#eaffb0"], life: 1.6, drag: 1.5, vy: 0.9 });
        break;
      case "bubbles":
        this.burst(N, 34, p, { v: 0.7, s: 0.2, cell: "bubble", c: ["#fff", "#d5effa", "#ffe3ee"], life: 2.6, drag: 1, vy: 0.9, spread: 0.7, stagger: 0.8, sway: 0.5, w: 0.4 });
        break;
      case "blood":
        this.burst(N, 40, p, { v: 3.6, up: 0.1, s: 0.14, cell: "drop", c: ["#a81c22", "#c9353a", "#7d1016"], life: 1.2, g: 9, floor: true, r0: 0, w: 0.6 });
        this.burst(N, 8, p, { v: 1, s: 0.4, c: "#b5282c", a: 0.5, life: 0.6, grow: 1.8 });
        break;
      case "hearts":
        this.burst(N, 20, p, { v: 0.8, s: 0.28, cell: "heart", c: ["#e2506a", "#f28aa0", "#d23450"], life: 2.2, vy: 1.1, drag: 1, spread: 0.5, stagger: 0.7, r0: 0, w: 0.5, sway: 0.7 });
        break;
      case "question":
        this.burst(N, 12, p, { v: 0.9, s: 0.5, cell: "q", c: ["#ffd24a", "#fff", "#7fd0f0"], life: 2, vy: 0.9, drag: 1.2, spread: 0.5, stagger: 0.6, r0: 0, w: 0.6 });
        break;
      case "stars":
        this.burst(N, 10, p, { v: 1.6, s: 0.24, cell: "star", c: ["#ffd84a", "#fff2b0"], life: 1.2, drag: 2, vy: 0.5 });
        break;
      case "sweat":
        this.burst(N, 7, p, { v: 1.8, up: 0.3, s: 0.13, cell: "drop", c: "#cfeefb", life: 0.7, g: 5, r0: 0, spread: 0.25 });
        break;
      case "lightning":
        this.bolt(p);
        break;
      case "freeze":
        this.veil("#a9dcff", 0.42, 1.6);
        this.slow = 0.12;
        this.tw.to(0.25, () => {
        }).then(() => {
          this.slow = 1;
        });
        this.burst(A, 40, p, { v: 1.2, s: 0.18, cell: "spark", c: ["#fff", "#bfe6ff"], life: 1.8, spread: 1, drag: 1 });
        break;
      case "zoomlines":
        this.lines();
        break;
      case "fire":
        this.burst(A, 70, p.clone().setY(Math.max(0.15, p.y - 0.5)), { v: 0.35, vy: 1.9, s: 0.5, c: ["#ffd25a", "#ff8a2a", "#ff4a14"], life: 0.8, spread: 0.55, flat: 0.3, stagger: 1.3, grow: 0.4 });
        this.burst(N, 14, p, { v: 0.3, vy: 1.2, s: 0.5, grow: 2, c: ["#5a4c46", "#3a302c"], life: 1.4, a: 0.4, spread: 0.4, stagger: 1.2 });
        this.light(p, "#ff8a3a", 22, 1.6);
        break;
      case "firework": {
        const c = pick([["#ffd24a", "#fff2b0"], ["#ff6a5a", "#ffd0a8"], ["#5ac8ff", "#dff5ff"], ["#7be07b", "#e6ffd6"], ["#e080ff", "#ffe0ff"]]);
        this.burst(A, 60, p, { v: 4.6, v0: 3.6, s: 0.2, cell: "spark", c, life: 1.5, drag: 1.7, g: 1.6 });
        this.light(p, c[0], 25, 0.6);
        break;
      }
      default:
        console.warn("stage: unknown fx", n);
        return false;
    }
    return true;
  }
  bolt(p) {
    const pts = [];
    let x = p.x + rnd(-0.6, 0.6), top = p.y + 5;
    for (let y = top, i = 0; y > 0.05; y -= rnd(0.3, 0.6), i++) {
      pts.push(new THREE.Vector3(x, y, p.z));
      x += (p.x - x) * 0.25 + rnd(-0.32, 0.32);
    }
    pts.push(new THREE.Vector3(p.x, 0.05, p.z));
    const P = [], I = [];
    pts.forEach((q, i) => {
      const w = 0.09 * (1 - i / pts.length * 0.5);
      P.push(q.x - w, q.y, q.z, q.x + w, q.y, q.z);
      if (i) {
        const k = i * 2;
        I.push(k - 2, k - 1, k, k, k - 1, k + 1);
      }
    });
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3));
    g.setIndex(I);
    const m = this.own(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: "#eaf4ff", side: THREE.DoubleSide, transparent: true, toneMapped: false })));
    this.tw.to(0.5, (_, k) => m.material.opacity = k > 0.85 ? 0 : (k * 9 | 0) % 2 ? 0.35 : 1).then(() => this.kill(m));
    this.veil("#dcebff", 0.55, 0.25);
    this.light(p, "#cfe2ff", 80, 0.5);
    this.shake = 0.3;
    this.play("sparks", p.clone().setY(0.2));
  }
  screen(mat) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat);
    m.frustumCulled = false;
    m.renderOrder = 20;
    return this.own(m);
  }
  veil(c, a, d) {
    const m = this.screen(new THREE.ShaderMaterial({ uniforms: { c: { value: col(c) }, a: { value: a } }, transparent: true, depthTest: false, depthWrite: false, vertexShader: "varying vec2 v;void main(){v=position.xy;gl_Position=vec4(position.xy,0.,1.);}", fragmentShader: "uniform vec3 c;uniform float a;varying vec2 v;void main(){gl_FragColor=vec4(c,a*(.45+.55*dot(v,v)));}" }));
    return this.tw.to(d, (k) => m.material.uniforms.a.value = a * (1 - k), ease.in).then(() => this.kill(m));
  }
  lines(d = 1.1) {
    const m = this.screen(new THREE.ShaderMaterial({ uniforms: { t: { value: 0 }, a: { value: 1 } }, transparent: true, depthTest: false, depthWrite: false, vertexShader: "varying vec2 v;void main(){v=position.xy;gl_Position=vec4(position.xy,0.,1.);}", fragmentShader: "uniform float t,a;varying vec2 v;float h(float n){return fract(sin(n*91.7)*4375.5);}void main(){vec2 p=v-vec2(0.,.3);float g=atan(p.y,p.x)*26.,i=floor(g),f=abs(fract(g)-.5)*2.,s=h(i+floor(t*14.)),r=length(p);float l=smoothstep(.55+s*.5,1.25+s*.3,r)*step(.35,s)*smoothstep(1.,.35,f);gl_FragColor=vec4(1.,1.,1.,l*a*.85);}" }));
    this.tw.to(d, (_, k) => {
      m.material.uniforms.t.value = k * d;
      m.material.uniforms.a.value = 1 - k ** 3;
    }).then(() => this.kill(m));
  }
  step(dt) {
    this.n.step(dt);
    this.a.step(dt);
    this.shake = Math.max(0, this.shake - dt * 1.1);
  }
}
export const isAr = (s) => /[\u0600-\u06ff]/.test(s);
export const FONT = () => typeof getComputedStyle === "function" && getComputedStyle(document.body).fontFamily || "system-ui,sans-serif";
export function fitText(c, text, max, px, weight = 800) {
  c.direction = isAr(text) ? "rtl" : "ltr";
  do {
    c.font = `${weight} ${px}px ${FONT()}`;
    px -= 3;
  } while (c.measureText(text).width > max && px > 18);
  return px + 3;
}
export function wrap(c, text, max) {
  const out = [];
  let l = "";
  for (const w of text.split(/\s+/)) {
    const n = l ? l + " " + w : w;
    if (l && c.measureText(n).width > max) {
      out.push(l);
      l = w;
    } else l = n;
  }
  if (l) out.push(l);
  return out;
}
export class Plate {
  constructor(text, sub = "", wide = false) {
    const W = 1024;
    const m = document.createElement("canvas").getContext("2d");
    m.direction = isAr(text) ? "rtl" : "ltr";
    let px = 118;
    m.font = `900 ${px}px ${FONT()}`;
    let L = [text];
    const parts = text.split(/\s*\|\s*|\s{2,}·\s{2,}|\s{2,}/).filter(Boolean);
    if (m.measureText(text).width > W - 130 && parts.length > 1 && parts.length < 5) {
      L = parts;
      px = parts.length > 2 ? 84 : 100;
      m.font = `900 ${px}px ${FONT()}`;
      while (Math.max(...L.map((l) => m.measureText(l).width)) > W - 120 && px > 40) {
        px -= 4;
        m.font = `900 ${px}px ${FONT()}`;
      }
    } else if (m.measureText(text).width > W - 130) {
      px = 96;
      m.font = `900 ${px}px ${FONT()}`;
      L = wrap(m, text, W - 130);
      while (L.length > 2 && px > 54) {
        px -= 8;
        m.font = `900 ${px}px ${FONT()}`;
        L = wrap(m, text, W - 130);
      }
      while (Math.max(...L.map((l) => m.measureText(l).width)) > W - 120 && px > 40) {
        px -= 4;
        m.font = `900 ${px}px ${FONT()}`;
      }
    }
    m.font = `700 52px ${FONT()}`;
    m.direction = isAr(sub) ? "rtl" : "ltr";
    const S = sub ? wrap(m, sub, W - 130).slice(0, 2) : [];
    const H = Math.round(74 + L.length * px * 1.22 + S.length * 68);
    const t = canvasTex(W, H, (c) => {
      const g = c.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, "#fffaf0");
      g.addColorStop(1, "#f1e2c6");
      c.fillStyle = g;
      c.beginPath();
      c.roundRect(6, 6, W - 12, H - 12, 54);
      c.fill();
      c.lineWidth = 12;
      c.strokeStyle = "#d79a33";
      c.stroke();
      c.lineWidth = 3;
      c.strokeStyle = "rgba(120,70,10,.35)";
      c.beginPath();
      c.roundRect(20, 20, W - 40, H - 40, 42);
      c.stroke();
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.direction = isAr(text) ? "rtl" : "ltr";
      c.font = `900 ${px}px ${FONT()}`;
      let y = 38 + px * 0.61;
      for (const l of L) {
        c.fillStyle = "rgba(120,60,10,.25)";
        c.fillText(l, W / 2 + 3, y + 6);
        c.fillStyle = "#3b1f12";
        c.fillText(l, W / 2, y);
        y += px * 1.22;
      }
      c.direction = isAr(sub) ? "rtl" : "ltr";
      c.font = `700 52px ${FONT()}`;
      c.fillStyle = "#a2431f";
      y += 34 - px * 0.61 + 4;
      for (const l of S) {
        c.fillText(l, W / 2, y);
        y += 66;
      }
    });
    this.g = new THREE.Group();
    const w = 1, h = H / W;
    this.h = h;
    const sh = new THREE.Shape(), r = 0.055, x = w / 2, yy = h / 2;
    sh.moveTo(-x + r, -yy);
    sh.lineTo(x - r, -yy);
    sh.quadraticCurveTo(x, -yy, x, -yy + r);
    sh.lineTo(x, yy - r);
    sh.quadraticCurveTo(x, yy, x - r, yy);
    sh.lineTo(-x + r, yy);
    sh.quadraticCurveTo(-x, yy, -x, yy - r);
    sh.lineTo(-x, -yy + r);
    sh.quadraticCurveTo(-x, -yy, -x + r, -yy);
    const back = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.03, bevelEnabled: true, bevelSize: 6e-3, bevelThickness: 8e-3, bevelSegments: 2 }), new THREE.MeshStandardMaterial({ color: "#b87420", roughness: 0.35, metalness: 0.3 }));
    back.position.z = -0.045;
    const front = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, transparent: true, toneMapped: false, fog: false }));
    this.g.add(back, front);
    this.sp = new Spring(0, 130, 9);
    this.sp.to = 1;
    this.t = 0;
    this.out = false;
  }
  hide() {
    this.out = true;
    this.sp.to = 0;
    this.sp.c = 20;
  }
  /** lives in camera space so it is always readable: top centre of the picture */
  step(dt, cam, portrait, y0 = portrait ? 0.105 : 0.05) {
    this.t += dt;
    const s = Math.max(1e-3, this.sp.step(dt));
    const d = 1.2, vh = 2 * d * Math.tan(cam.fov * Math.PI / 360), vw = vh * cam.aspect, W = portrait ? vw * 0.84 : Math.min(vw * 0.31, vh * 0.8), off = cam.view?.enabled ? cam.view.offsetY / cam.view.fullHeight : 0;
    this.g.position.set(portrait ? 0 : vw * 0.485 - W / 2, vh * (0.5 - y0) - W * this.h / 2 - vh * off + (1 - Math.min(1, s)) * vh * 0.25, -d);
    this.g.scale.setScalar(W * s);
    this.g.rotation.set(Math.sin(this.t * 1.3) * 0.05, Math.sin(this.t * 0.9) * 0.11, Math.sin(this.t * 1.1) * 0.012 + (1 - s) * 0.5);
    return !(this.out && s < 0.02);
  }
}
