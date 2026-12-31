import { THREE, glb, mat, painted, paint, canvasTex, G, rnd, pick, clamp, lerp, smooth } from "./core.js";
import { say, makeProp } from "./props.js";
const P = Math.PI, H = P / 2, V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const TIME = { value: 0 };
const M = (g, m, s = false, r = true) => {
  const o = new THREE.Mesh(g, m);
  o.castShadow = s;
  o.receiveShadow = r;
  return o;
};
const at = (o, x, y, z, ry = 0) => {
  o.position.set(x, y, z);
  o.rotation.y = ry;
  return o;
};
function sky(a, b, c, r = 40) {
  const m = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { a: { value: new THREE.Color(a) }, b: { value: new THREE.Color(b) }, c: { value: new THREE.Color(c) } }, vertexShader: "varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: "uniform vec3 a,b,c;varying vec3 p;void main(){float h=normalize(p).y;vec3 k=h>0.?mix(b,a,pow(min(1.,h*1.6),.7)):mix(b,c,min(1.,-h*3.));gl_FragColor=vec4(k,1.);\n#include <colorspace_fragment>\n}" });
  const s = new THREE.Mesh(new THREE.SphereGeometry(r, 32, 16), m);
  s.renderOrder = -10;
  return s;
}
function shafts(list, c = "#ffe2b0", a = 0.16) {
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { t: TIME, c: { value: new THREE.Color(c) }, a: { value: a } }, vertexShader: "varying vec2 u;varying float s;void main(){u=uv;s=position.x+position.z*3.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: "uniform float t,a;uniform vec3 c;varying vec2 u;varying float s;void main(){float e=smoothstep(0.,.35,u.x)*smoothstep(1.,.65,u.x)*smoothstep(0.,.55,u.y)*smoothstep(1.02,.8,u.y);float f=.75+.25*sin(t*.5+u.x*9.+s);gl_FragColor=vec4(c,a*e*f);}" });
  const g = new THREE.Group();
  for (const [x, y, z, w, h, rz, ry = 0] of list) {
    const o = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m);
    o.position.set(x, y, z);
    o.rotation.set(0, ry, rz);
    o.renderOrder = 3;
    g.add(o);
  }
  return g;
}
function motes(n, box, c = "#ffffff", size = 0.05, speed = 0.15, op = 0.6) {
  const p = new Float32Array(n * 3), s = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    p[i * 3] = rnd(-box[0], box[0]);
    p[i * 3 + 1] = rnd(0, box[1]);
    p[i * 3 + 2] = rnd(-box[2], box[2] * 0.5);
    s[i] = Math.random();
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(p, 3));
  g.setAttribute("s", new THREE.BufferAttribute(s, 1));
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { t: TIME, c: { value: new THREE.Color(c) }, z: { value: size }, h: { value: box[1] }, v: { value: speed }, o: { value: op } }, vertexShader: "attribute float s;uniform float t,z,h,v;varying float a;void main(){vec3 p=position;p.y=mod(p.y+t*v*(.4+s),h);p.x+=sin(t*.4+s*40.)*.3;a=(.4+.6*sin(t*1.5+s*50.)*.5+.3)*smoothstep(0.,.4,p.y)*smoothstep(h,h-.5,p.y);vec4 q=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=z*(.5+s)*900./-q.z;}", fragmentShader: "uniform vec3 c;uniform float o;varying float a;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(c,smoothstep(.5,.1,d)*a*o);\n#include <colorspace_fragment>\n}" });
  const o = new THREE.Points(g, m);
  o.frustumCulled = false;
  return o;
}
function liquid(w, d, c1, c2, flow = 0.4, op = 0.92, seg = 40) {
  const m = mat({ color: "#fff", roughness: 0.12, transparent: op < 1, opacity: op });
  const base = m.onBeforeCompile;
  m.onBeforeCompile = (s) => {
    base(s);
    Object.assign(s.uniforms, { t: TIME, k1: { value: new THREE.Color(c1) }, k2: { value: new THREE.Color(c2) }, fl: { value: flow } });
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nuniform float t,fl;varying vec2 wq;float wv(vec2 p){return sin(p.x*1.7+t*1.3)*.035+sin(p.y*2.3-t*fl*3.+p.x)*.045+sin((p.x+p.y)*4.1+t*2.)*.012;}").replace("#include <beginnormal_vertex>", "vec2 wp=position.xy;float e=.05;vec3 objectNormal=normalize(vec3((wv(wp-vec2(e,0.))-wv(wp+vec2(e,0.)))/(2.*e),(wv(wp-vec2(0.,e))-wv(wp+vec2(0.,e)))/(2.*e),1.));").replace("#include <begin_vertex>", "vec3 transformed=position;transformed.z+=wv(position.xy);wq=position.xy;");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nuniform float t,fl;uniform vec3 k1,k2;varying vec2 wq;").replace("#include <color_fragment>", "float n=sin(wq.x*2.+sin(wq.y*1.3+t*fl*2.)*1.4)*.5+.5;float f=smoothstep(.93,1.,sin(wq.x*5.+sin(wq.y*3.-t*fl*5.)*2.)*sin(wq.y*4.-t*fl*7.+sin(wq.x*3.)));diffuseColor.rgb=mix(k1,k2,n)+f*.35;");
  };
  m.customProgramCacheKey = () => "liq" + op;
  const o = M(new THREE.PlaneGeometry(w, d, seg, seg), m);
  o.rotation.x = -H;
  return o;
}
function sway(geo, n, place, amp = 0.12, o = {}) {
  const m = mat({ vertexColors: true, roughness: 0.42, ...o });
  const base = m.onBeforeCompile;
  m.onBeforeCompile = (s) => {
    base(s);
    s.uniforms.t = TIME;
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nuniform float t;").replace("#include <begin_vertex>", `vec3 transformed=position;float ph=instanceMatrix[3].x*1.7+instanceMatrix[3].z*1.3+instanceMatrix[3].y;float b=position.y*position.y;transformed.x+=sin(t*1.6+ph)*${amp.toFixed(3)}*b;transformed.z+=cos(t*1.25+ph*1.4)*${amp.toFixed(3)}*b;transformed.xz*=1.+.06*sin(t*2.2+ph+position.y*4.);`);
  };
  m.customProgramCacheKey = () => "sway" + amp + (o.roughness || "");
  const I = new THREE.InstancedMesh(geo, m, n), d = new THREE.Object3D(), c = new THREE.Color();
  for (let i = 0; i < n; i++) {
    const [p, r, s, col] = place(i);
    d.position.set(...p);
    d.rotation.set(...r);
    d.scale.set(...typeof s === "number" ? [s, s, s] : s);
    d.updateMatrix();
    I.setMatrixAt(i, d.matrix);
    I.setColorAt(i, c.set(col || "#fff"));
  }
  I.frustumCulled = false;
  I.receiveShadow = true;
  return I;
}
function inst(geo, m, n) {
  const I = new THREE.InstancedMesh(geo, m, n);
  I.frustumCulled = false;
  return I;
}
const D = new THREE.Object3D();
const setI = (I, i, p, r, s) => {
  D.position.set(...p);
  D.rotation.set(...r);
  D.scale.set(...typeof s === "number" ? [s, s, s] : s);
  D.updateMatrix();
  I.setMatrixAt(i, D.matrix);
};
const tiles = (a, b, g, n = 4, w = 256) => canvasTex(w, w, (c) => {
  const s = w / n;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    c.fillStyle = (i + j) % 2 ? a : b;
    c.fillRect(i * s, j * s, s, s);
    c.fillStyle = `rgba(255,255,255,${Math.random() * 0.08})`;
    c.fillRect(i * s, j * s, s, s);
  }
  if (g) {
    c.strokeStyle = g;
    c.lineWidth = 3;
    for (let i = 0; i <= n; i++) {
      c.beginPath();
      c.moveTo(i * s, 0);
      c.lineTo(i * s, w);
      c.moveTo(0, i * s);
      c.lineTo(w, i * s);
      c.stroke();
    }
  }
});
const planks = (a, b) => canvasTex(512, 512, (c, w) => {
  for (let i = 0; i < 8; i++) {
    c.fillStyle = i % 2 ? a : b;
    c.fillRect(0, i * 64, w, 64);
    for (let k = 0; k < 26; k++) {
      c.strokeStyle = `rgba(60,30,10,${rnd(0.03, 0.12)})`;
      c.lineWidth = rnd(0.5, 2);
      const y = i * 64 + rnd(64);
      c.beginPath();
      c.moveTo(0, y);
      c.bezierCurveTo(170, y + rnd(-6, 6), 340, y + rnd(-6, 6), w, y);
      c.stroke();
    }
    c.fillStyle = "rgba(40,20,8,.55)";
    c.fillRect(0, i * 64, w, 2.5);
    c.fillRect(i * 197 % w, i * 64, 3, 64);
  }
});
function floor(tex, rep, o = {}, size = 30) {
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(rep, rep);
  tex.anisotropy = 8;
  const f = M(new THREE.PlaneGeometry(size, size), mat({ map: tex, roughness: 0.5, rimK: 0, ...o }));
  f.rotation.x = -H;
  return f;
}
function room(w, h, d, c, trim = "#fff", o = {}) {
  const g = painted([[new THREE.PlaneGeometry(w, h), c, [0, h / 2, -d]], [new THREE.PlaneGeometry(d + 6, h), c, [-w / 2, h / 2, -d / 2 + 3], [0, H, 0]], [new THREE.PlaneGeometry(d + 6, h), c, [w / 2, h / 2, -d / 2 + 3], [0, -H, 0]], [G.box(w, 0.22, 0.08, 0.02), trim, [0, 0.11, -d + 0.04]], [G.box(0.08, 0.22, d + 6, 0.02), trim, [-w / 2 + 0.04, 0.11, -d / 2 + 3]], [G.box(0.08, 0.22, d + 6, 0.02), trim, [w / 2 - 0.04, 0.11, -d / 2 + 3]], [G.box(w, 0.16, 0.2, 0.04), trim, [0, h - 0.08, -d + 0.1]], [G.box(0.2, 0.16, d + 6, 0.04), trim, [-w / 2 + 0.1, h - 0.08, -d / 2 + 3]], [G.box(0.2, 0.16, d + 6, 0.04), trim, [w / 2 - 0.1, h - 0.08, -d / 2 + 3]], ...o.ceil ? [[new THREE.PlaneGeometry(w, d + 6), o.ceil, [0, h, -d / 2 + 3], [H, 0, 0]]] : []], { roughness: 0.9, rimK: 0 });
  g.castShadow = false;
  return g;
}
function glow(c, s, a = 0.9) {
  const t = canvasTex(64, 64, (x) => {
    const g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.3, "rgba(255,255,255,.45)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    x.fillStyle = g;
    x.fillRect(0, 0, 64, 64);
  });
  const o = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, color: c, transparent: true, opacity: a, blending: THREE.AdditiveBlending, depthWrite: false }));
  o.scale.setScalar(s);
  return o;
}
function live(w, h, draw, tw = 256, fps = 12) {
  const c = document.createElement("canvas");
  c.width = tw;
  c.height = Math.round(tw * h / w);
  const x = c.getContext("2d"), t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  const o = M(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, toneMapped: false }));
  let last = -1;
  o.userData.up = (T) => {
    const k = T * fps | 0;
    if (k !== last) {
      last = k;
      draw(x, c.width, c.height, T);
      t.needsUpdate = true;
    }
  };
  o.userData.up(0);
  return o;
}
const ecg = (c, w, h, t) => {
  c.fillStyle = "#0c2a26";
  c.fillRect(0, 0, w, h);
  c.strokeStyle = "rgba(90,220,170,.15)";
  for (let i = 0; i < w; i += 16) {
    c.beginPath();
    c.moveTo(i, 0);
    c.lineTo(i, h);
    c.stroke();
  }
  c.strokeStyle = "#5cf0b0";
  c.lineWidth = 3;
  c.beginPath();
  for (let x = 0; x < w; x += 2) {
    const p = ((x / w * 2 - t * 0.9) % 1 + 1) % 1;
    const y = p < 0.06 ? -Math.sin(p / 0.06 * P) * 8 : p > 0.12 && p < 0.16 ? -(p - 0.12) / 0.04 * 52 : p >= 0.16 && p < 0.2 ? -52 + (p - 0.16) / 0.04 * 70 : p >= 0.2 && p < 0.23 ? 18 - (p - 0.2) / 0.03 * 18 : p > 0.34 && p < 0.46 ? -Math.sin((p - 0.34) / 0.12 * P) * 12 : 0;
    c.lineTo(x, h * 0.6 + y * h / 130);
  }
  c.stroke();
};
const waves = (c, w, h, t) => {
  c.fillStyle = "#0f2f48";
  c.fillRect(0, 0, w, h);
  ["#5fd8e8", "#f0b04a", "#e8647a"].forEach((k, i) => {
    c.strokeStyle = k;
    c.lineWidth = 3;
    c.beginPath();
    for (let x = 0; x < w; x += 4) c.lineTo(x, h * (0.3 + i * 0.2) + Math.sin(x * 0.04 + t * (2 + i)) * 12 * Math.sin(x * 0.011 + t));
    c.stroke();
  });
  c.fillStyle = "#9fd8e8";
  for (let i = 0; i < 9; i++) {
    const b = (Math.sin(t * 2 + i * 1.3) * 0.5 + 0.5) * h * 0.22;
    c.fillRect(w - 90 + i * 9, h - 10 - b, 6, b);
  }
};
const pal = (x, z, s = 1) => {
  const p = [[G.cy(0.09, 0.15, 2.6, 10), "#8a6a48", [0, 1.3, 0], [0, 0, 0.05]]];
  for (let i = 0; i < 9; i++) {
    const a = i / 9 * P * 2;
    for (let k = 0; k < 4; k++) p.push([G.s(0.2, 8, 5), k % 2 ? "#4d7d3a" : "#5f9246", [Math.cos(a) * (0.2 + k * 0.26) - 0.06, 2.72 + 0.14 * k - k * k * 0.075, Math.sin(a) * (0.2 + k * 0.26)], [0, -a, -0.3 * k + 0.35], [1.1, 0.1, 0.42]]);
  }
  for (let i = 0; i < 6; i++) p.push([G.s(0.07, 8, 6), "#a5562a", [Math.cos(i) * 0.17 - 0.06, 2.5, Math.sin(i) * 0.17]]);
  const o = painted(p);
  o.position.set(x, 0, z);
  o.scale.setScalar(s);
  return o;
};
const lampPost = () => painted([[G.cy(0.05, 0.07, 3, 10), "#3a4048", [0, 1.5, 0]], [G.cap(0.035, 0.6), "#3a4048", [0.3, 3, 0], [0, 0, H]], [G.s(0.14), "#ffe9b8", [0.62, 2.94, 0], [0, 0, 0], [1.3, 0.6, 1]]]);
const shelf = (cols, w = 1.6, c = "#8a5a34") => {
  const p = [[G.box(w, 0.06, 0.34, 0.02), c, [0, 0, 0]], [G.box(w, 0.06, 0.34, 0.02), c, [0, 0.52, 0]], [G.box(w, 0.06, 0.34, 0.02), c, [0, 1.04, 0]], [G.box(0.06, 1.7, 0.34, 0.02), c, [-w / 2, 0.55, 0]], [G.box(0.06, 1.7, 0.34, 0.02), c, [w / 2, 0.55, 0]]];
  for (let r = 0; r < 3; r++) for (let x = -w / 2 + 0.14; x < w / 2 - 0.1; ) {
    const s = rnd(0.07, 0.13), h = rnd(0.24, 0.4);
    p.push([Math.random() < 0.3 ? G.cy(s * 0.7, s * 0.7, h, 10) : G.box(s, h, 0.22, 0.015), pick(cols), [x, 0.03 + r * 0.52 + h / 2, 0]]);
    x += s + 0.03 + (Math.random() < 0.12 ? 0.12 : 0);
  }
  return painted(p);
};
const drift = (o, f) => (o.userData.f = f, o);
function cave({ wall, wall2, deep, floorC, bump = 0.1, liquidC, villi, rib = 0.5 }) {
  const g = new THREE.Group();
  const c1 = new THREE.Color(wall), c2 = new THREE.Color(wall2), c3 = new THREE.Color(deep), c = new THREE.Color();
  const geo = new THREE.CylinderGeometry(6.4, 6.4, 34, 60, 80, true);
  geo.rotateX(H);
  const p = geo.attributes.position, col = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Math.atan2(y, x), f = Math.sin(z * 1.55 + Math.sin(a * 3) * 0.7) * rib + Math.sin(a * 9 + z * 0.8) * 0.16 + Math.sin(a * 5 - z * 1.7) * 0.14, r = 6.4 - f - 0.4;
    p.setXYZ(i, Math.cos(a) * r, Math.sin(a) * r * 0.82 + 2.4, z - 4 + Math.sin(a * 4 + z) * 0.1);
    c.copy(c1).lerp(c2, clamp(f / rib * 0.5 + 0.5));
    c.lerp(c3, smooth(-6, -17, z) * 0.75);
    c.toArray(col, i * 3);
  }
  geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
  geo.computeVertexNormals();
  const m = mat({ vertexColors: true, roughness: 0.38, side: THREE.BackSide, rimK: 0.4 });
  const base = m.onBeforeCompile;
  m.onBeforeCompile = (s) => {
    base(s);
    s.uniforms.t = TIME;
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nuniform float t;").replace("#include <begin_vertex>", "vec3 transformed=position;float pk=sin(position.z*.55+t*.9);transformed.xy=(transformed.xy-vec2(0.,2.4))*(1.-.045*pk)+vec2(0.,2.4);");
  };
  m.customProgramCacheKey = () => "cave";
  const tube = M(geo, m);
  g.add(tube);
  const fg = new THREE.PlaneGeometry(9, 22, 70, 120);
  fg.rotateX(-H);
  const q = fg.attributes.position, fc = new Float32Array(q.count * 3);
  const f1 = new THREE.Color(floorC), f2 = c2.clone();
  for (let i = 0; i < q.count; i++) {
    const x = q.getX(i), z = q.getZ(i), n = Math.sin(x * 3.1 + Math.sin(z * 2.2)) * Math.sin(z * 2.7 + x), e = smooth(2.2, 4.2, Math.abs(x));
    q.setY(i, n * bump * (0.35 + e) - e * 1 - 0);
    c.copy(f1).multiplyScalar(0.74).lerp(f2, clamp(0.3 + n * 0.6 + e * 0.25));
    c.multiplyScalar(1 - 0.2 * smooth(0.15, 0.75, Math.sin(x * 6.3 + Math.sin(z * 4.1) * 1.6) * Math.sin(z * 5.2 + Math.sin(x * 3.7) * 1.3)));
    c.toArray(fc, i * 3);
  }
  fg.setAttribute("color", new THREE.BufferAttribute(fc, 3));
  fg.computeVertexNormals();
  const fl = M(fg, mat({ vertexColors: true, roughness: 0.4, rimK: 0.3 }));
  fl.position.z = -3;
  g.add(fl);
  if (liquidC) {
    const l = liquid(14, 30, ...liquidC, 0.5, 0.94);
    l.position.set(0, -0.52, -3);
    g.add(l);
  }
  if (villi) {
    const vg = paint([[G.lathe([[0, 1], [0.09, 0.98], [0.15, 0.88], [0.165, 0.7], [0.15, 0.4], [0.17, 0.15], [0.26, 0]], 9), "#fff"]]);
    const n = villi.n || 420;
    g.add(sway(vg, n, (i) => {
      const z = rnd(-15, 3.5), a = rnd(-0.35, P + 0.35);
      const top = Math.sin(a) > 0.75;
      const r = 5.55;
      if (i % 4 === 0) {
        const s = i % 8 ? 1 : -1, x = s * rnd(2.1, 4.2);
        return [[x, -0.3 - smooth(2.2, 4.2, Math.abs(x)) * 0.6, rnd(-9, 1.2)], [0, rnd(6), 0], [1, rnd(0.7, 1.5), 1].map((k) => k * rnd(0.8, 1.15)), pick(villi.c)];
      }
      return [[Math.cos(a) * r, Math.sin(a) * r * 0.82 + 2.4, z], [0, 0, a + H], [1.25, rnd(0.7, 1.15) * (top ? 0.6 : 1), 1.25], pick(villi.c)];
    }, 0.22, { roughness: 0.35 }));
  }
  return g;
}
function stream(geo, m, n, { x = 4, y = [0.5, 4], z = [-12, -3], v = 1.4, s = [0.6, 1.1], dir = 1, spin = 1 }) {
  const I = inst(geo, m, n), A = [...Array(n)].map(() => ({ x: rnd(-x, x), y: rnd(...y), z: rnd(...z), s: rnd(...s), v: rnd(0.6, 1.2) * v, p: rnd(6) }));
  I.userData.f = (dt, t) => {
    A.forEach((a, i) => {
      a.x += a.v * dt * dir;
      if (a.x * dir > x) a.x = -x * dir;
      setI(I, i, [a.x, a.y + Math.sin(t + a.p) * 0.15, a.z], [t * 0.4 * spin + a.p, t * 0.6 * spin + a.p, a.p], a.s);
    });
    I.instanceMatrix.needsUpdate = true;
  };
  return I;
}
const SETS = {
  gut(g) {
    g.add(cave({ wall: "#d9897a", wall2: "#efb09a", deep: "#5c1c22", floorC: "#c9705e", bump: 0.09, liquidC: ["#b98a3c", "#d9b25c"], villi: { c: ["#eeb0a0", "#e59a8c", "#f4c4b2", "#d98577"], n: 460 } }));
    g.add(shafts([[-1.6, 3.4, -3.5, 2.2, 7, 0.3], [1.8, 3.6, -5, 2.6, 7, -0.2], [0.2, 3.4, -7.5, 3, 7, 0.1]], "#ffcf9c", 0.22), motes(90, [4, 5, 7], "#ffe6c8", 0.05, 0.12, 0.55));
    g.add(stream(G.s(0.16, 14, 10), mat({ color: "#e6c36a", roughness: 0.5 }), 14, { y: [0.1, 0.8], z: [-7, -3.2], v: 0.5, s: [0.5, 1.3] }));
    return { hemi: ["#ffd9c6", "#8a3a34", 1.5], key: ["#fff0dc", 3, [2.5, 5, 4]], fill: ["#ff9c7a", 14, [-3, 2.2, -3]], rim: "#ffd0b0", fog: ["#7a2a2c", 7, 22], bg: "#5c1c22", env: ["#ffd6c0", "#d98a78", "#7a3030"] };
  },
  liver(g) {
    g.add(cave({ wall: "#8c3a2c", wall2: "#b5563e", deep: "#34100e", floorC: "#a04a36", bump: 0.05, liquidC: ["#5d7a2a", "#8ea53c"], rib: 0.3 }));
    const hex = inst(paint([[new THREE.CylinderGeometry(0.62, 0.68, 0.22, 6), "#fff", [0, 0, 0]], [new THREE.CylinderGeometry(0.14, 0.14, 0.3, 14), "#5b1512"]]), mat({ vertexColors: true, roughness: 0.4 }), 60);
    const c = new THREE.Color();
    for (let i = 0; i < 60; i++) {
      const r = i / 10 | 0, x = (i % 10 - 4.5) * 1.22 + r % 2 * 0.61, y = r * 1.06 + 0.3;
      setI(hex, i, [x, y, -5.6 + Math.abs(x) * 0.16], [H, 0, 0], 1);
      hex.setColorAt(i, c.set(["#a44b36", "#b35a42", "#96402e"][i % 3]));
    }
    g.add(hex);
    hex.userData.f = (dt, t) => {
      for (let i = 0; i < 60; i++) {
        const r = i / 10 | 0, x = (i % 10 - 4.5) * 1.22 + r % 2 * 0.61;
        setI(hex, i, [x, r * 1.06 + 0.3, -5.6 + Math.abs(x) * 0.16 + Math.sin(t * 1.6 + i * 0.7) * 0.07], [H, 0, 0], 1);
      }
      hex.instanceMatrix.needsUpdate = true;
    };
    g.add(stream(G.s(0.1, 12, 8), mat({ color: "#a8bf3c", roughness: 0.15 }), 26, { y: [0.2, 5], z: [-5, -3], v: 0.8 }), shafts([[-1.8, 3.4, -3.6, 2.4, 7, 0.3], [1.8, 3.4, -4, 2.2, 7, -0.25]], "#ffc088", 0.2), motes(60, [4, 5, 6], "#e8d890", 0.05));
    return { hemi: ["#ffd2b4", "#5a2018", 1.4], key: ["#ffeeda", 3.1, [2.5, 5, 4]], fill: ["#c8d860", 10, [-3, 1.5, -3]], rim: "#ffc890", fog: ["#481612", 7, 22], bg: "#34100e", env: ["#ffd2b0", "#a85a44", "#481a14"] };
  },
  kidneys(g) {
    g.add(cave({ wall: "#a8504a", wall2: "#cc7a6c", deep: "#421418", floorC: "#c07064", bump: 0.06, liquidC: ["#d8b23c", "#f0d468"], rib: 0.35 }));
    const tube = (pts, r, c) => M(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => V(...p))), 90, r, 12), mat({ color: c, roughness: 0.3 }), true);
    g.add(tube([[-6, 3.6, -5], [-3.5, 4.4, -5], [-2.6, 1.6, -4.6], [-1.8, 0.6, -4.8], [-1.1, 3.6, -5], [0.2, 4.4, -5.2], [1, 2, -4.8], [2, 0.8, -4.8], [2.9, 4, -5], [6, 4.6, -5]], 0.3, "#e6c46c"));
    const kn = [];
    for (let i = 0; i < 34; i++) {
      const a = i * 2.4, y = 1 - i / 17, r = Math.sqrt(1 - y * y);
      kn.push([G.t(0.24, 0.09, 8, 14, 5), i % 2 ? "#c0302c" : "#d6493e", [Math.cos(a) * r * 0.55, y * 0.55, Math.sin(a) * r * 0.55], [a, y, a * 2]]);
    }
    const kg = painted(kn, { roughness: 0.25 });
    for (const [x, y, z, s] of [[-2.6, 2.7, -4.2, 1], [2.7, 2.2, -4.2, 1.15], [0.2, 4.5, -5.4, 1]]) {
      const o = kg.clone();
      o.position.set(x, y, z);
      o.scale.setScalar(s);
      g.add(drift(o, (dt, t) => {
        o.rotation.y += dt * 0.3;
        o.scale.setScalar(s * (1 + Math.sin(t * 3 + x) * 0.04));
      }));
    }
    g.add(stream(G.s(0.09, 12, 8), mat({ color: "#f2dc7a", roughness: 0.12 }), 30, { y: [0.2, 5], z: [-4, -3], v: 1.1 }), shafts([[-1.5, 3.4, -3.6, 2.4, 7, 0.3], [2, 3.4, -4, 2.2, 7, -0.25]], "#ffe09a", 0.2), motes(50, [4, 5, 6], "#ffe9a8", 0.05));
    return { hemi: ["#ffe0c4", "#6a2a28", 1.45], key: ["#fff0dc", 3, [2.5, 5, 4]], fill: ["#ffd860", 12, [-3, 1.5, -3]], rim: "#ffdca0", fog: ["#5c1e20", 7, 22], bg: "#421418", env: ["#ffe0c0", "#c07866", "#5c2422"] };
  },
  brain(g) {
    g.add(cave({ wall: "#c08a98", wall2: "#dcaab0", deep: "#2e1c38", floorC: "#d49ca4", bump: 0.16, rib: 0.42 }));
    const nodes = [...Array(16)].map((_, i) => V((i % 6 - 2.5) * 1.5 + rnd(-0.4, 0.4), 0.7 + (i / 6 | 0) * 1.7 + rnd(-0.4, 0.4), rnd(-6.5, -4)));
    const parts = [];
    for (const n of nodes) {
      parts.push([G.s(0.24, 16, 12), "#e8c8b0", n.toArray()]);
      for (let k = 0; k < 6; k++) parts.push([G.cone(0.06, 0.5, 8), "#e0b8a4", [n.x + Math.cos(k * 1.05) * 0.32, n.y + Math.sin(k * 1.05) * 0.32, n.z], [0, 0, k * 1.05 - H]]);
    }
    g.add(painted(parts, { roughness: 0.4 }));
    const links = [];
    nodes.forEach((a, i) => nodes.forEach((b, j) => {
      if (j > i && a.distanceTo(b) < 2.4) links.push([a, b, rnd(1)]);
    }));
    const lg = [];
    for (const [a, b] of links) {
      const m = a.clone().lerp(b, 0.5).add(V(0, rnd(-0.3, 0.3), 0.2));
      lg.push([new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(a, m, b), 12, 0.035, 6), "#d8a898"]);
    }
    g.add(painted(lg, { roughness: 0.4 }));
    const pu = inst(G.s(0.075, 10, 8), new THREE.MeshBasicMaterial({ color: "#bfe8ff", toneMapped: false }), links.length);
    pu.userData.f = (dt, t) => {
      links.forEach(([a, b, p], i) => {
        const k = (t * 0.7 + p) % 1;
        v.copy(a).lerp(b, k);
        setI(pu, i, [v.x, v.y, v.z + 0.12 * Math.sin(k * P)], [0, 0, 0], 0.6 + Math.sin(k * P));
      });
      pu.instanceMatrix.needsUpdate = true;
    };
    const v = V();
    g.add(pu, motes(80, [4, 5, 6], "#cfe6ff", 0.05), shafts([[0, 3.4, -4.4, 3, 7, 0.2], [-2.4, 3.4, -4, 2, 7, -0.2]], "#b8d4ff", 0.2));
    return { hemi: ["#e8dcff", "#5a3a58", 1.5], key: ["#fff2e6", 3, [2.5, 5, 4]], fill: ["#8ab8ff", 16, [-3, 2, -3]], rim: "#cfe0ff", fog: ["#40284c", 7, 22], bg: "#2e1c38", env: ["#e0dcff", "#c094a4", "#4a3050"] };
  },
  bloodstream(g) {
    g.add(cave({ wall: "#a62a2a", wall2: "#cc4a40", deep: "#3a0a10", floorC: "#b83c36", bump: 0.05, rib: 0.28 }));
    const rbc = G.lathe([[0, -0.05], [0.12, -0.05], [0.26, -0.13], [0.36, -0.1], [0.4, 0], [0.36, 0.1], [0.26, 0.13], [0.12, 0.05], [0, 0.05]], 24);
    g.add(stream(rbc, mat({ color: "#c8322e", roughness: 0.35 }), 70, { x: 7, y: [0.2, 5.4], z: [-10, -2.6], v: 2.2, s: [0.6, 1.25] }));
    g.add(stream(paint([[G.s(0.5, 22, 16), "#f2e8dc"], ...[...Array(14)].map((_, i) => [G.s(0.13, 10, 8), "#e2d2c8", [Math.cos(i * 2.4) * 0.44 * Math.sqrt(1 - (1 - i / 7) ** 2), (1 - i / 7) * 0.44, Math.sin(i * 2.4) * 0.44 * Math.sqrt(1 - (1 - i / 7) ** 2)]])]), mat({ vertexColors: true, roughness: 0.5 }), 4, { x: 7, y: [1.5, 4.5], z: [-8, -4], v: 1.2, spin: 0.5 }));
    g.add(motes(80, [5, 5, 6], "#ffcfb8", 0.05, 0.1), shafts([[-1.5, 3.4, -3.6, 2.6, 7, 0.4], [2, 3.4, -5, 2.6, 7, 0.3]], "#ffb09a", 0.2));
    return { hemi: ["#ffd0c0", "#6a1418", 1.5], key: ["#fff0e0", 3.1, [2.5, 5, 4]], fill: ["#ff7058", 14, [-3, 2, -3]], rim: "#ffc0a8", fog: ["#5a1014", 7, 21], bg: "#3a0a10", env: ["#ffd4c4", "#c04a40", "#5a1418"] };
  },
  sea(g) {
    g.add(sky("#5d9ccc", "#dcebee", "#2a6c86"));
    const w = liquid(60, 60, "#1f6f8c", "#3f9fb0", 0.35, 1, 90);
    w.position.y = -0.42;
    w.scale.z = 3;
    g.add(w);
    const deck = new THREE.Group();
    const p = [];
    for (let i = 0; i < 14; i++) p.push([G.box(0.42, 0.16, 4.4, 0.04), ["#a87848", "#b88654", "#9c6c3e"][i % 3], [(i - 6.5) * 0.44, -0.08, -0.6]]);
    for (const x of [-3, 3]) for (const z of [-2.6, 1.4]) p.push([G.cy(0.09, 0.1, 1.1, 12), "#7a5230", [x, 0.4, z]], [G.s(0.12), "#e8d8b8", [x, 0.98, z]]);
    for (const x of [-3, 3]) p.push([G.cap(0.035, 3.9), "#e0cfa4", [x, 0.75, -0.6], [H, 0, 0]]);
    p.push([G.cap(0.035, 5.9), "#e0cfa4", [0, 0.75, -2.6], [0, 0, H]], [G.t(0.32, 0.11, 12, 28), "#f6f2ea", [-1.6, 0.52, -2.52]], [G.t(0.325, 0.105, 12, 10, 0.8), "#d2503a", [-1.6, 0.52, -2.52]], [G.t(0.325, 0.105, 12, 10, 0.8), "#d2503a", [-1.6, 0.52, -2.52], [0, 0, P]]);
    deck.add(painted(p));
    g.add(deck);
    const isl = painted([[G.s(3, 24, 10), "#d8c08c", [0, -0.2, 0], [0, 0, 0], [1.6, 0.3, 1]], [G.s(1.6, 20, 10), "#6d8f4c", [-0.4, 0.5, -0.3], [0, 0, 0], [1.5, 0.5, 1]]]);
    isl.position.set(-7, -0.5, -17);
    g.add(isl, at(pal(-7, -16, 1.5), -7, 0.2, -16), at(pal(-9, -17, 1.2), -9, 0.1, -17));
    const boat = painted([[G.s(0.8, 20, 10), "#8a4a2a", [0, 0, 0], [0, 0, 0], [1.9, 0.5, 0.7]], [G.cy(0.04, 0.04, 2.6), "#5b3a20", [0, 1.4, 0]], [new THREE.ConeGeometry(1, 2, 3), "#f4ead6", [0.5, 1.5, 0], [0, 0.5, 0], [0.9, 1, 0.1]]]);
    g.add(drift(boat, (dt, t) => {
      boat.position.set((t * 0.35 + 6) % 24 - 12, -0.25 + Math.sin(t * 1.3) * 0.08, -13);
      boat.rotation.z = Math.sin(t * 1.1) * 0.06;
    }));
    const fish = [0, 1, 2].map((i) => {
      const f = painted([[G.s(0.2, 14, 10), ["#e8843a", "#5fa8c8", "#d8c04a"][i], [0, 0, 0], [0, 0, 0], [1.6, 0.9, 0.55]], [G.cone(0.17, 0.24, 4), "#f0ead8", [-0.4, 0, 0], [0, 0, -H], [1, 1, 0.3]], [G.s(0.04), "#111", [0.2, 0.05, 0.1]]], { roughness: 0.3 });
      return drift(f, (dt, t) => {
        const k = (t * 0.33 + i * 0.37) % 1.6;
        f.visible = k < 1;
        const s = i % 2 ? -1 : 1;
        f.position.set(s * (-3.4 + k * 2.6) + (i - 1), -0.6 + Math.sin(k * P) * 2, -4.6 - i * 0.7);
        f.rotation.set(0, s < 0 ? P : 0, (k - 0.5) * -2.2);
      });
    });
    g.add(...fish);
    const gull = [...Array(5)].map((_, i) => {
      const o = painted([[G.s(0.12, 10, 8), "#fff", [0, 0, 0], [0, 0, 0], [0.8, 0.7, 1.8]], [G.s(0.3, 10, 6), "#f4f4f0", [0.3, 0.02, 0], [0, 0, 0.2], [1, 0.1, 0.4]], [G.s(0.3, 10, 6), "#f4f4f0", [-0.3, 0.02, 0], [0, 0, -0.2], [1, 0.1, 0.4]]]);
      return drift(o, (dt, t) => {
        const a = t * 0.25 + i * 1.25;
        o.position.set(Math.cos(a) * (4 + i), 4.2 + Math.sin(a * 2 + i) * 0.4 + i * 0.3, -9 + Math.sin(a) * 2);
        o.rotation.set(0, -a, Math.sin(t * 6 + i) * 0.3);
      });
    });
    g.add(...gull, motes(40, [5, 4, 6], "#fff", 0.04));
    return { hemi: ["#d8ecf6", "#7a8f88", 1.5], key: ["#ffefd2", 3.6, [4, 6, 3]], fill: ["#9fd8e8", 5, [-3, 1, 2]], rim: "#fff0d0", fog: ["#c8dfe6", 16, 46], env: ["#8fc0e0", "#e8f0ee", "#3f7f90"] };
  },
  airport(g) {
    g.add(sky("#5f94c8", "#f3cfa4", "#c79a72"));
    const t = canvasTex(256, 256, (c, w) => {
      c.fillStyle = "#d9d5cc";
      c.fillRect(0, 0, w, w);
      c.fillStyle = "#cbc6bb";
      c.fillRect(0, 0, w / 2, w / 2);
      c.fillRect(w / 2, w / 2, w / 2, w / 2);
      for (let i = 0; i < 700; i++) {
        c.fillStyle = `rgba(${pick(["120,100,80", "255,255,255", "80,80,90"])},.25)`;
        c.fillRect(rnd(w), rnd(w), 2, 2);
      }
      c.strokeStyle = "#a9a396";
      c.strokeRect(0, 0, w, w);
      c.strokeRect(0, 0, w / 2, w / 2);
    });
    g.add(floor(t, 9, { roughness: 0.16 }));
    const fr = [];
    for (let i = -5; i <= 5; i++) fr.push([G.box(0.12, 5.4, 0.16, 0.03), "#e4e8ea", [i * 1.7, 2.7, -5]]);
    fr.push([G.box(19, 0.3, 0.4, 0.04), "#cfd4d6", [0, 0.15, -5]], [G.box(19, 0.1, 0.16, 0.03), "#e4e8ea", [0, 3.3, -5]], [G.box(19, 0.7, 1.2, 0.1), "#f2f0ea", [0, 5.4, -4.7]], [G.box(0.4, 6, 0.4, 0.08), "#f2f0ea", [-5.6, 3, -3.8]], [G.box(0.4, 6, 0.4, 0.08), "#f2f0ea", [5.6, 3, -3.8]]);
    g.add(painted(fr));
    const apron = M(new THREE.PlaneGeometry(60, 20), mat({ color: "#8f8c86", roughness: 0.95 }));
    apron.rotation.x = -H;
    apron.position.set(0, -0.03, -15.2);
    g.add(apron);
    const tower = painted([[G.cy(0.5, 0.7, 5, 16), "#e8e2d6", [0, 2.5, 0]], [G.cy(1.2, 0.8, 1, 16), "#35556c", [0, 5.4, 0]], [G.cy(1.3, 1.3, 0.2, 16), "#e8e2d6", [0, 6, 0]]]);
    tower.position.set(6, 0, -22);
    g.add(tower);
    makeProp("plane", {}).then((pl) => {
      if (g.userData.dead) return;
      const a = pl, b = pl.clone();
      a.scale.setScalar(3.6);
      b.scale.setScalar(2);
      g.add(drift(a, (dt, T) => {
        const k = (T * 0.055 + 0.3) % 1;
        a.position.set(lerp(-15, 15, k), 0.35 + Math.max(0, k - 0.55) ** 2 * 26, -13);
        a.rotation.set(-Math.max(0, k - 0.55) * 0.9, H, 0, "YXZ");
      }));
      g.add(drift(b, (dt, T) => {
        const k = T * 0.035 % 1;
        b.position.set(lerp(14, -14, k), 7.2 - k * 2.4, -24);
        b.rotation.set(0.12, -H, 0, "YXZ");
      }));
    });
    const belt = painted([[G.box(6.4, 0.5, 1, 0.1), "#5b6066", [0, 0.25, 0]], [G.box(6.4, 0.04, 0.8, 0.01), "#2c2e32", [0, 0.52, 0]], [G.box(6.4, 0.1, 0.1, 0.04), "#c8ccd0", [0, 0.56, 0.46]], [G.box(6.4, 0.1, 0.1, 0.04), "#c8ccd0", [0, 0.56, -0.46]]]);
    belt.position.set(0, 0, -3);
    g.add(belt);
    const bags = ["#b0492e", "#2f6f8f", "#c99a34", "#5b7a48", "#7a4a78"].map((c, i) => {
      const b = painted([[G.box(0.62, 0.46, 0.3, 0.07), c, [0, 0.23, 0]], [G.box(0.04, 0.47, 0.31, 0.01), "#3a2a20", [0.18, 0.23, 0]], [G.box(0.04, 0.47, 0.31, 0.01), "#3a2a20", [-0.18, 0.23, 0]], [G.t(0.08, 0.02, 6, 12, P), "#2a2020", [0, 0.46, 0]]]);
      return drift(b, (dt, T) => {
        const k = (T * 0.09 + i / 5) % 1;
        b.position.set(lerp(-3.4, 3.4, k), 0.54 + Math.abs(Math.sin(T * 9 + i)) * 0.012, -3);
        b.scale.setScalar(Math.min(1, Math.min(k, 1 - k) * 14));
      });
    });
    g.add(...bags);
    const B = live(2.8, 1.1, (c, w, h, T) => {
      c.fillStyle = "#14202c";
      c.fillRect(0, 0, w, h);
      c.fillStyle = "#f0b83c";
      c.font = "700 26px system-ui,Arial";
      c.textAlign = "center";
      c.fillText("ARRIVALS  الوصول  ✈", w / 2, 32);
      c.font = "600 20px monospace";
      const R = ["CAI 0157 ON TIME", "BKK 0981 DELAYED", "DEL 0432 LANDED", "MEX 0157 DIARRHEA"];
      const o = T * 0.5 | 0;
      for (let i = 0; i < 4; i++) {
        c.fillStyle = i === o % 4 ? "#ffe9a8" : "#7fd0c0";
        c.fillText(R[(i + (T / 6 | 0)) % 4], w / 2, 66 + i * 26);
      }
    }, 420, 2);
    B.position.set(-1.6, 4.05, -4.4);
    const B2 = say(1.9, 0.62, "الجوازات\nPASSPORTS ➜", "#1f5a7c", "#fff", null);
    B2.position.set(2.1, 4.2, -4.4);
    g.add(B, B2);
    const seats = [];
    for (let i = 0; i < 3; i++) seats.push([G.box(0.58, 0.08, 0.5, 0.04), "#2f5f7c", [i * 0.66, 0.46, 0]], [G.box(0.58, 0.56, 0.08, 0.04), "#2f5f7c", [i * 0.66, 0.8, -0.25], [-0.12, 0, 0]], [G.cy(0.03, 0.03, 0.44), "#9aa2a8", [i * 0.66, 0.22, 0]]);
    const s1 = painted(seats), s2 = s1.clone();
    g.add(at(s1, -4.4, 0, -1.6, 0.5), at(s2, 3.6, 0, -2, -0.5));
    g.add(at(pal(4.4, -4, 0.8), 4.6, 0, -3.8), shafts([[-2.4, 2.4, -3, 1.6, 7, 0.55], [-0.2, 2.4, -3.4, 1.4, 7, 0.55], [2.2, 2.4, -3, 1.6, 7, 0.55]], "#ffd9a0", 0.2), motes(40, [4, 4, 4], "#ffeccc", 0.035));
    return { hemi: ["#dfeaf4", "#b89a78", 1.5], key: ["#ffe2b8", 3.4, [-3.5, 5, 3.5]], fill: ["#ffc890", 8, [3, 2, -2.5]], rim: "#ffe0b0", fog: ["#e8cfae", 16, 48], env: ["#a8c8e4", "#fbe4c4", "#b8a488"] };
  },
  majlis(g) {
    const sadu = canvasTex(512, 512, (c, w) => {
      c.fillStyle = "#8c1f22";
      c.fillRect(0, 0, w, w);
      for (let r = 0; r < 8; r++) {
        const y = r * 64;
        c.fillStyle = r % 2 ? "#1c1614" : "#a32a28";
        c.fillRect(0, y, w, 64);
        c.fillStyle = "#efe2c8";
        c.fillRect(0, y, w, 3);
        c.fillRect(0, y + 58, w, 3);
        for (let i = 0; i < 16; i++) {
          const x = i * 32 + 16;
          c.fillStyle = r % 2 ? "#c03a30" : "#efe2c8";
          c.beginPath();
          c.moveTo(x, y + 10);
          c.lineTo(x + 13, y + 31);
          c.lineTo(x, y + 52);
          c.lineTo(x - 13, y + 31);
          c.fill();
          c.fillStyle = r % 2 ? "#efe2c8" : "#1c1614";
          c.beginPath();
          c.moveTo(x, y + 22);
          c.lineTo(x + 6, y + 31);
          c.lineTo(x, y + 40);
          c.lineTo(x - 6, y + 31);
          c.fill();
        }
      }
    });
    g.add(room(11, 4.6, 4.2, "#dcc4a0", "#8a5a34", { ceil: "#7a5230" }), floor(sadu, 5, { roughness: 0.95 }));
    const lat = [];
    for (const X of [-2.6, 0, 2.6]) {
      lat.push([G.box(1.5, 2.1, 0.1, 0.03), "#6b3d1e", [X, 2.35, -4.16]], [G.box(1.3, 1.9, 0.1, 0.02), "#ffe0a0", [X, 2.35, -4.12]]);
      for (let i = -4; i <= 4; i++) lat.push([G.box(0.035, 1.9, 0.04, 8e-3), "#7a4a26", [X + i * 0.15, 2.35, -4.05]]);
      for (let i = -6; i <= 6; i++) lat.push([G.box(1.3, 0.035, 0.04, 8e-3), "#7a4a26", [X, 2.35 + i * 0.15, -4.05]]);
    }
    g.add(painted(lat));
    const cu = [];
    for (let i = 0; i < 6; i++) {
      const x = (i - 2.5) * 1.5;
      cu.push([G.box(1.44, 0.32, 0.85, 0.12), "#8f2324", [x, 0.16, -3.5]], [G.box(1.3, 0.62, 0.24, 0.12), i % 2 ? "#a63029" : "#8f2324", [x, 0.62, -3.9], [-0.15, 0, 0]], [G.box(1.44, 0.06, 0.87, 0.02), "#e2b45c", [x, 0.1, -3.5]]);
    }
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) cu.push([G.box(0.85, 0.32, 1.4, 0.12), "#8f2324", [s * 4.9, 0.16, -2.4 + i * 1.5]], [G.box(0.24, 0.62, 1.3, 0.12), "#a63029", [s * 5.3, 0.62, -2.4 + i * 1.5]]);
    for (const x of [-3.1, -0.9, 1, 3]) cu.push([G.box(0.42, 0.42, 0.42, 0.16), "#e2b45c", [x, 0.55, -3.45], [0.2, 0.7, 0.3]]);
    g.add(painted(cu, { roughness: 0.95 }));
    const tb = painted([[G.cy(0.62, 0.66, 0.12, 30), "#6b3d1e", [0, 0.3, 0]], [G.cy(0.1, 0.3, 0.28, 16), "#5b3018", [0, 0.14, 0]], [G.cy(0.56, 0.56, 0.03, 30), "#c99a3c", [0, 0.37, 0]]], { roughness: 0.35 });
    g.add(at(tb, 2.1, 0, -2.2));
    makeProp("dallah", {}).then((o) => g.userData.dead || g.add(at(o, 2.25, 0.38, -2.25, 2.4)));
    makeProp("dates", {}).then((o) => g.userData.dead || g.add(at(o, 1.86, 0.38, -2)));
    for (const x of [-3.9, 3.9]) {
      const l = painted([[G.cy(0.01, 0.01, 1.1, 6), "#5b4020", [0, 0.75, 0]], [G.cone(0.2, 0.22, 8), "#c99a3c", [0, 0.28, 0]], [G.cy(0.17, 0.13, 0.34, 8), "#ffcf7a", [0, 0.02, 0]], [G.t(0.17, 0.025, 6, 8), "#c99a3c", [0, 0.18, 0], [H, 0, 0]], [G.t(0.14, 0.025, 6, 8), "#c99a3c", [0, -0.15, 0], [H, 0, 0]]], { emissive: "#ff9c3a", emissiveIntensity: 0.25 });
      const h = new THREE.Group();
      h.position.set(x * 0.62, 3.3, -2.6);
      const gl = glow("#ffb560", 1.9, 0.5);
      h.add(l, gl);
      g.add(drift(h, (dt, t) => {
        h.rotation.z = Math.sin(t * 1.1 + x) * 0.05;
        gl.material.opacity = 0.45 + Math.sin(t * 9 + x) * 0.04;
      }));
    }
    const sm = smokeCol("#efe6da", 10, 0.5);
    sm.position.set(1.75, 0.55, -2.5);
    g.add(sm, shafts([[-1.9, 2, -2.7, 1.3, 5.4, 0.6], [0.6, 2, -2.7, 1.3, 5.4, 0.6], [3.1, 2, -2.7, 1.3, 5.4, 0.6]], "#ffd08a", 0.3), motes(70, [4, 3.6, 3.6], "#ffe2b0", 0.03));
    return { hemi: ["#ffe8c8", "#7a4030", 1.35], key: ["#ffe0b0", 3.2, [-3, 4.6, 4]], fill: ["#ffa850", 12, [2.6, 2.6, -1.8]], rim: "#ffd8a0", fog: ["#b88a5c", 12, 40], bg: "#7a5230", env: ["#ffe4c0", "#d8b080", "#7a3c30"] };
  },
  bathroom(g) {
    g.add(room(9, 4.4, 3.8, "#6fa9b0", "#f4f6f4", { ceil: "#eef4f2" }), floor(tiles("#c9d6d2", "#4d7783", "#a9bdbc", 4), 7, { roughness: 0.2 }));
    const wt = tiles("#93c4c6", "#84b8bc", "#c4e0de", 4);
    const wm = M(new THREE.PlaneGeometry(9, 2.3), mat({ map: wt, roughness: 0.15, rimK: 0 }));
    wt.wrapS = wt.wrapT = THREE.RepeatWrapping;
    wt.repeat.set(5, 1.3);
    wm.position.set(0, 1.15, -3.77);
    g.add(wm);
    makeProp("toilet").then((o) => {
      if (!g.userData.dead) {
        o.scale.setScalar(1.15);
        g.add(at(o, -2.1, 0, -2.9, 0.35));
      }
    });
    const sink = painted([[G.lathe([[0, 0], [0.16, 0], [0.1, 0.1], [0.1, 0.62], [0.4, 0.86], [0.42, 0.92], [0.36, 0.92], [0.24, 0.78], [0, 0.74]]), "#fbfaf6"], [G.cy(0.03, 0.03, 0.26), "#c0c8cc", [0, 1.02, -0.28]], [G.t(0.08, 0.03, 8, 14, P), "#c0c8cc", [0, 1.14, -0.2], [0, -H, 0]]], { roughness: 0.12 });
    g.add(at(sink, 1.7, 0, -3.2));
    const mir = painted([[G.box(1.1, 1.3, 0.07, 0.03), "#c99a4c", [0, 0, 0]], [G.box(0.94, 1.14, 0.08, 0.02), "#dff0f2", [0, 0, 0.01]]], { roughness: 0.05, metalness: 0.35 });
    g.add(at(mir, 1.7, 2.2, -3.72));
    const cur = new THREE.PlaneGeometry(1.9, 3, 40, 1), q = cur.attributes.position;
    for (let i = 0; i < q.count; i++) q.setZ(i, Math.sin(q.getX(i) * 16) * 0.07);
    cur.computeVertexNormals();
    const cu = M(cur, mat({ color: "#e8b04c", side: THREE.DoubleSide }), true);
    g.add(drift(at(cu, 3.7, 1.75, -2.6, -0.5), (dt, t) => {
      cu.rotation.z = Math.sin(t * 0.9) * 0.015;
      cu.scale.x = 1 + Math.sin(t * 0.7) * 0.02;
    }), painted([[G.cap(0.03, 2.2), "#c0c8cc", [3.7, 3.28, -2.6], [0, -0.5, H]]]));
    makeProp("duck", {}).then((o) => {
      if (!g.userData.dead) {
        o.scale.setScalar(0.7);
        g.add(drift(at(o, 1.45, 0.93, -3), (dt, t) => {
          o.rotation.y = Math.sin(t) * 0.6;
          o.position.y = 0.88 + Math.sin(t * 2) * 0.02;
        }));
      }
    });
    const dr = M(G.s(0.035, 8, 8), new THREE.MeshStandardMaterial({ color: "#a8dcf0", roughness: 0.05 }));
    g.add(drift(dr, (dt, t) => {
      const k = t * 0.8 % 1;
      dr.position.set(1.7, 1.12 - k * k * 0.3, -3.06);
      dr.scale.set(1, 1 + k, 1);
    }));
    const mat1 = painted([[G.cy(0.85, 0.85, 0.05, 32), "#d8785c", [0, 0.025, 0], [0, 0, 0], [1.3, 1, 0.7]]]);
    g.add(at(mat1, 0, 0, -1.9));
    const sm = smokeCol("#ffffff", 12, 0.9);
    sm.position.set(3.4, 0.1, -2.6);
    g.add(sm, stream(G.s(0.1, 14, 10), new THREE.MeshStandardMaterial({ color: "#dff4ff", transparent: true, opacity: 0.45, roughness: 0.05 }), 16, { y: [0.8, 3.8], z: [-3, -1.4], v: 0.25 }), shafts([[-2.6, 2, -2.4, 1.6, 5, 0.5], [-0.6, 2, -2.8, 1.2, 5, 0.5]], "#fff2d8", 0.2));
    return { hemi: ["#e4f2f4", "#6f8f90", 1.35], key: ["#ffeccc", 2.7, [-2.5, 5, 4]], fill: ["#ffd8a0", 7, [2.4, 2.6, -2]], rim: "#e8faff", fog: ["#b8d4d2", 14, 40], bg: "#9fc8c8", env: ["#f4fbfa", "#cfe4e0", "#8fa4a0"] };
  },
  lab(g) {
    g.add(room(11, 4.6, 4.2, "#7fa3b4", "#eef2f2", { ceil: "#e4eaea" }), floor(tiles("#9db4bb", "#8ea7af", "#768f98", 4), 7, { roughness: 0.22 }));
    const b = [[G.box(8.6, 0.9, 0.85, 0.05), "#f2f4f2", [0, 0.45, -3.6]], [G.box(8.8, 0.09, 0.95, 0.03), "#3a4a50", [0, 0.94, -3.6]]];
    for (let i = 0; i < 7; i++) b.push([G.box(1.12, 0.72, 0.03, 0.012), "#5b9aa0", [(i - 3) * 1.22, 0.44, -3.16]], [G.cap(0.018, 0.3), "#d8dcdc", [(i - 3) * 1.22, 0.7, -3.13], [0, 0, H]]);
    g.add(painted(b, { roughness: 0.4 }));
    const cols = ["#4fae7c", "#c8486a", "#e0a83a", "#4a8fc8"];
    cols.forEach((c, i) => {
      const f = flaskObj(c);
      f.scale.setScalar(1 + i % 2 * 0.3);
      f.position.set(-1.9 + i * 0.62, 0.98, -3.5 + i % 2 * 0.12);
      g.add(f);
      const bb = inst(G.s(0.03, 8, 6), new THREE.MeshBasicMaterial({ color: "#fff", transparent: true, opacity: 0.7 }), 6);
      bb.userData.f = (dt, t) => {
        for (let k = 0; k < 6; k++) {
          const u = (t * 0.5 + k / 6 + i * 0.2) % 1;
          setI(bb, k, [f.position.x + Math.sin(k * 5 + t * 3) * 0.06, 1.02 + u * 0.75, f.position.z], [0, 0, 0], (1 - u) * (1 + k % 3 * 0.4));
        }
        bb.instanceMatrix.needsUpdate = true;
      };
      g.add(bb);
    });
    makeProp("microscope", {}).then((o) => {
      if (!g.userData.dead) {
        o.scale.setScalar(1.15);
        g.add(at(o, 1.5, 0.98, -3.5, -0.4));
      }
    });
    const scr = live(1.5, 0.9, waves, 300, 12);
    scr.position.set(2.9, 1.72, -3.62);
    const sf = painted([[G.box(1.62, 1.02, 0.08, 0.03), "#2a2e34", [2.9, 1.72, -3.68]], [G.box(0.12, 0.3, 0.1, 0.02), "#2a2e34", [2.9, 1.1, -3.7]]]);
    g.add(sf, scr);
    const s1 = shelf(["#c8486a", "#4a8fc8", "#e0a83a", "#4fae7c", "#f2ece0", "#8a5a9a"], 2.2, "#dfe4e2");
    s1.position.set(-3.1, 2.1, -3.9);
    g.add(s1);
    const s2 = shelf(["#c8486a", "#4a8fc8", "#e0a83a", "#f2ece0"], 1.7, "#dfe4e2");
    s2.position.set(0.6, 2.3, -3.9);
    g.add(s2);
    const fan = painted([[G.t(0.42, 0.04), "#dfe4e2"], [G.s(0.09), "#8a9298"], ...[0, 1, 2].map((i) => [G.s(0.2, 12, 8), "#9ab4bc", [Math.cos(i * 2.094) * 0.22, Math.sin(i * 2.094) * 0.22, 0], [0, 0, i * 2.094], [1, 0.5, 0.15]])]);
    g.add(drift(at(fan, 4.4, 3.5, -4.05), (dt) => {
      fan.rotation.z += dt * 5;
    }));
    const sm = smokeCol("#dff2e6", 10, 0.4);
    sm.position.set(-1.9, 1.7, -3.5);
    const dn = painted([...Array(22)].flatMap((_, i) => {
      const a = i * 0.5, y = i * 0.085;
      return [[G.s(0.075, 10, 8), "#4a8fc8", [Math.cos(a) * 0.26, y, Math.sin(a) * 0.26]], [G.s(0.075, 10, 8), "#d2604a", [-Math.cos(a) * 0.26, y, -Math.sin(a) * 0.26]], [G.cy(0.02, 0.02, 0.5, 6), "#e8e0cc", [0, y, 0], [0, -a, H]]];
    }));
    g.add(sm, drift(at(dn, -4.4, 0.1, -2.4), (dt) => {
      dn.rotation.y += dt * 0.7;
    }), shafts([[-2, 2.3, -2.7, 1.5, 5, 0.4], [1.4, 2.3, -2.8, 1.5, 5, 0.4]], "#e4f4ff", 0.16), motes(40, [4, 4, 4], "#fff", 0.03));
    return { hemi: ["#e2f0f6", "#70868c", 1.35], key: ["#ffeed4", 2.8, [-2.5, 5, 4]], fill: ["#7fd0e0", 9, [2.6, 2, -2]], rim: "#dff2ff", fog: ["#c4d2d6", 14, 42], bg: "#c4d2d6", env: ["#f4fafc", "#d4dfe0", "#98a4a4"] };
  },
  kitchen(g) {
    g.add(room(10, 4.4, 4, "#ecd2a4", "#fbf4e6", { ceil: "#f6ead2" }), floor(planks("#b98352", "#a87344"), 4, { roughness: 0.4 }));
    const ti = tiles("#f6f0e2", "#e8d8bc", "#d2bf9c", 6);
    ti.wrapS = ti.wrapT = THREE.RepeatWrapping;
    ti.repeat.set(5, 0.7);
    const bs = M(new THREE.PlaneGeometry(7.4, 1), mat({ map: ti, roughness: 0.2, rimK: 0 }));
    bs.position.set(-0.5, 1.5, -3.97);
    g.add(bs);
    const b = [];
    for (let i = 0; i < 6; i++) if (i !== 3) b.push([G.box(1.16, 0.86, 0.8, 0.04), "#4d7f78", [(i - 3.1) * 1.2, 0.43, -3.5]], [G.box(0.98, 0.62, 0.03, 0.012), "#5d928a", [(i - 3.1) * 1.2, 0.44, -3.09]], [G.s(0.035), "#e2b45c", [(i - 3.1) * 1.2 + 0.38, 0.6, -3.05]]);
    b.push([G.box(7.3, 0.09, 0.92, 0.03), "#f0e8da", [-0.6, 0.92, -3.5]], [G.box(1.18, 0.94, 0.84, 0.05), "#3a3e44", [-0.12, 0.47, -3.48]], [G.box(0.86, 0.46, 0.03, 0.02), "#1c1e22", [-0.12, 0.42, -3.04]], [G.cap(0.02, 0.7), "#d8dcdc", [-0.12, 0.74, -3], [0, 0, H]]);
    for (let i = 0; i < 4; i++) if (i !== 2) b.push([G.box(1.2, 0.95, 0.45, 0.04), "#4d7f78", [-3.1 + i * 1.28, 2.75, -3.75]], [G.box(1, 0.74, 0.03, 0.012), "#5d928a", [-3.1 + i * 1.28, 2.75, -3.51]]);
    b.push([new THREE.CylinderGeometry(0.3, 0.66, 0.7, 4), "#c8ccce", [-0.12, 2.7, -3.65], [0, P / 4, 0]], [G.box(1.25, 2.6, 0.85, 0.1), "#e8ebea", [3.75, 1.3, -3.4]], [G.box(1.27, 0.03, 0.87, 0.01), "#b8bcbc", [3.75, 1.7, -3.4]], [G.cap(0.03, 0.5), "#b0b6b8", [3.3, 2.1, -2.94]], [G.cap(0.03, 0.5), "#b0b6b8", [3.3, 1.2, -2.94]], [G.box(0.2, 0.2, 0.02, 0.01), "#d2503a", [3.9, 2.1, -2.96], [0, 0, 0.1]], [G.box(0.22, 0.16, 0.02, 0.01), "#f2c23c", [4.05, 1.9, -2.96], [0, 0, -0.1]]);
    g.add(painted(b, { roughness: 0.45 }));
    const pot = painted([[G.lathe([[0, 0], [0.34, 0], [0.38, 0.06], [0.38, 0.42], [0.41, 0.45], [0.36, 0.45], [0.34, 0.1], [0, 0.08]]), "#b8543a"], [G.cap(0.03, 0.1), "#3a3a3e", [0.45, 0.34, 0], [0, 0, H]], [G.cap(0.03, 0.1), "#3a3a3e", [-0.45, 0.34, 0], [0, 0, H]]], { roughness: 0.3 });
    const lid = painted([[G.s(0.4, 24, 8), "#b8543a", [0, 0, 0], [0, 0, 0], [1, 0.25, 1]], [G.s(0.06), "#3a3a3e", [0, 0.12, 0]]], { roughness: 0.3 });
    g.add(at(pot, -0.12, 1.02, -3.45), drift(lid, (dt, t) => {
      const j = Math.max(0, Math.sin(t * 2.2)) * Math.abs(Math.sin(t * 24));
      lid.position.set(-0.12, 1.48 + j * 0.06, -3.45);
      lid.rotation.z = Math.sin(t * 24) * 0.05 * j;
    }));
    const fl = inst(G.cone(0.05, 0.16, 8), new THREE.MeshBasicMaterial({ color: "#5ab4ff", transparent: true, opacity: 0.85 }), 10);
    fl.userData.f = (dt, t) => {
      for (let i = 0; i < 10; i++) {
        const a = i * 0.628;
        setI(fl, i, [-0.12 + Math.cos(a) * 0.26, 1, -3.45 + Math.sin(a) * 0.26], [0, 0, 0], [1, 0.8 + Math.sin(t * 19 + i * 2) * 0.3, 1]);
      }
      fl.instanceMatrix.needsUpdate = true;
    };
    g.add(fl);
    const sm = smokeCol("#ffffff", 14, 0.9);
    sm.position.set(-0.12, 1.6, -3.4);
    g.add(sm);
    const win = painted([[G.box(1.36, 1.2, 0.1, 0.03), "#fbf4e6"], [G.box(1.2, 1.04, 0.1, 0.01), "#a8d4ec", [0, 0, 0.01]], [G.box(0.05, 1.04, 0.12, 0.01), "#fbf4e6", [0, 0, 0.02]], [G.box(1.2, 0.05, 0.12, 0.01), "#fbf4e6", [0, 0, 0.02]], [G.s(0.2), "#7fae5c", [-0.3, -0.4, 0.05], [0, 0, 0], [1.6, 0.6, 0.1]], [G.s(0.2), "#6d9c4c", [0.3, -0.42, 0.05], [0, 0, 0], [1.6, 0.7, 0.1]]]);
    g.add(at(win, 1.85, 2.5, -3.95));
    [-2.6, -2.1, -1.6].forEach((x, i) => {
      const p = painted([[G.cy(0.2, 0.17, 0.09, 22), ["#3a3e44", "#a8553a", "#5b6066"][i], [0, -0.52, 0], [H, 0, 0]], [G.cap(0.02, 0.3), "#3a3e44", [0, -0.16, 0]]], { metalness: 0.4, roughness: 0.35 });
      g.add(drift(at(p, x, 2.05, -3.72), (dt, t) => {
        p.rotation.z = Math.sin(t * 1.6 + i) * 0.07;
      }));
    });
    const isl = painted([[G.box(1.5, 0.84, 0.8, 0.06), "#a86e42", [0, 0.42, 0]], [G.box(1.66, 0.08, 0.94, 0.03), "#f0e8da", [0, 0.88, 0]], [G.s(0.12), "#c8382c", [0.4, 1.02, 0.1]], [G.s(0.12), "#d8a02c", [0.18, 1.02, -0.12]], [G.cap(0.05, 0.3), "#5a8a3c", [0.5, 0.97, -0.2], [0, 0.4, H]], [G.box(0.6, 0.04, 0.4, 0.015), "#8a5a34", [-0.3, 0.94, 0]]]);
    g.add(at(isl, -3, 0, -1.7, 0.35), shafts([[1.1, 2.2, -2.6, 1.3, 4.6, 0.55], [2, 2.2, -2.6, 1.1, 4.6, 0.55]], "#ffe2a0", 0.28), motes(50, [4, 3.6, 4], "#fff0cc", 0.03));
    return { hemi: ["#fff0d6", "#a87a50", 1.5], key: ["#ffe8c0", 3.2, [-2.5, 5, 4]], fill: ["#ffb868", 9, [2.4, 2.4, -2]], rim: "#ffe4b4", fog: ["#e8cfa4", 14, 42], bg: "#ecd2a4", env: ["#fff2da", "#ecd2a8", "#a87c54"] };
  },
  clinic(g, wall = "#79b09c", t1 = "#a4c0b2", t2 = "#93b2a4", tg = "#7a998c") {
    g.add(room(10.5, 4.5, 4, wall, "#fbfaf4", { ceil: "#f0f4f0" }), floor(tiles(t1, t2, tg, 4), 7, { roughness: 0.24 }));
    const stripe = painted([[G.box(10.4, 0.14, 0.03, 0.01), "#4a9a88", [0, 1.35, -3.97]]]);
    g.add(stripe);
    makeProp("bed", {}).then((o) => {
      if (!g.userData.dead) {
        o.scale.setScalar(1.05);
        g.add(at(o, -2.7, 0, -2.9, 0.12));
      }
    });
    makeProp("iv_drip").then((o) => {
      if (!g.userData.dead) g.add(at(o, -4.1, 0, -2.6));
    });
    const mon = live(1, 0.68, ecg, 256, 15);
    mon.position.set(-1.1, 1.92, -3.76);
    g.add(painted([[G.box(1.12, 0.8, 0.1, 0.03), "#e8ecea", [-1.1, 1.92, -3.84]], [G.box(0.1, 1.1, 0.1, 0.02), "#c8d0cc", [-1.1, 1, -3.86]]]), mon);
    const desk = painted([[G.box(1.9, 0.08, 0.8, 0.03), "#c99a64", [0, 0.78, 0]], [G.box(0.08, 0.76, 0.7, 0.02), "#b88a54", [-0.86, 0.38, 0]], [G.box(0.5, 0.7, 0.68, 0.03), "#b88a54", [0.6, 0.4, 0]], [G.box(0.42, 0.18, 0.02, 0.01), "#d8ac74", [0.6, 0.6, 0.35]], [G.box(0.42, 0.18, 0.02, 0.01), "#d8ac74", [0.6, 0.36, 0.35]], [G.box(0.36, 0.02, 0.48, 6e-3), "#fff", [-0.2, 0.83, 0.05], [0, 0.2, 0]], [G.cy(0.08, 0.07, 0.18), "#4a9a88", [0.75, 0.91, -0.1]], [G.cy(0.012, 0.012, 0.24, 6), "#d2503a", [0.74, 1.05, -0.1], [0, 0, 0.2]]]);
    g.add(at(desk, 2.7, 0, -3.1, -0.12));
    const eye = say(0.8, 1.2, "E\nF P\nT O Z\nض ع ف", "#fffdf6", "#1c1c1c", "#4a9a88");
    eye.position.set(0.75, 2.35, -3.96);
    const post = say(1.1, 1.3, "اغسل\nيدينك\nWASH HANDS", "#4a9a88", "#fff", "#fff");
    post.position.set(2.6, 2.45, -3.96);
    g.add(eye, post);
    const sc = painted([[G.cy(0.36, 0.36, 0.06, 32), "#fbfaf4", [0, 0, 0], [H, 0, 0]], [G.t(0.36, 0.03), "#4a9a88"]]), hh = painted([[G.box(0.02, 0.24, 0.01, 4e-3), "#222", [0, 0.1, 0.05]]]), mm = painted([[G.box(0.012, 0.3, 0.01, 4e-3), "#c0342c", [0, 0.13, 0.06]]]);
    const ck = new THREE.Group();
    ck.add(sc, hh, mm);
    g.add(drift(at(ck, 4, 2.9, -3.92), (dt, t) => {
      mm.rotation.z = -Math.floor(t) * P / 30 - Math.min(1, t % 1 * 9) * P / 30;
      hh.rotation.z = -t * 0.01 - 1;
    }));
    const cur = new THREE.PlaneGeometry(1.6, 2.8, 36, 1), q = cur.attributes.position;
    for (let i = 0; i < q.count; i++) q.setZ(i, Math.sin(q.getX(i) * 15) * 0.07);
    cur.computeVertexNormals();
    const cu = M(cur, mat({ color: "#7fb8b0", side: THREE.DoubleSide }), true);
    g.add(drift(at(cu, -4.6, 1.75, -1.5, 0.7), (dt, t) => {
      cu.rotation.z = Math.sin(t * 0.9) * 0.015;
    }));
    g.add(at(pal(0, 0, 0.55), 4.6, 0, -2.4), shafts([[-1.6, 2.2, -2.6, 1.5, 5, 0.45], [1.2, 2.2, -2.7, 1.5, 5, 0.45]], "#fff4dc", 0.2), motes(40, [4, 4, 4], "#fff", 0.03));
    return { hemi: ["#e8f6ee", "#768c7e", 1.35], key: ["#ffeccc", 2.8, [-2.5, 5, 4]], fill: ["#a8e8d8", 7, [2.6, 2.2, -2]], rim: "#e8fff4", fog: ["#c4d8ce", 14, 42], bg: "#b8d2c8", env: ["#f8fcf8", "#cfe0d6", "#98a89c"] };
  },
  hospital(g) {
    SETS.clinic(g, "#7f9fc0", "#a6b6c8", "#95a7bc", "#7e90a6");
    makeProp("bed", {}).then((o) => {
      if (g.userData.dead) return;
      const b = o.clone();
      g.add(drift(b, (dt, t) => {
        const k = t * 0.07 % 1.3;
        b.position.set(lerp(-9, 9, k), 0, -1.9);
        b.visible = k < 1;
      }));
    });
    return { hemi: ["#e4eefa", "#76849a", 1.35], key: ["#fff0dc", 2.8, [-2.5, 5, 4]], fill: ["#9fd0f0", 8, [2.6, 2.2, -2]], rim: "#e4f4ff", fog: ["#c8d6dc", 14, 42], bg: "#b8c8d0", env: ["#f6fafc", "#d4e0e6", "#98a4ac"] };
  },
  stage(g) {
    g.add(sky("#141a3c", "#3a2458", "#0c0e20"));
    const f = floor(canvasTex(256, 256, (c2, w) => {
      c2.fillStyle = "#232a52";
      c2.fillRect(0, 0, w, w);
      c2.strokeStyle = "#5b6ab0";
      c2.lineWidth = 4;
      c2.strokeRect(0, 0, w, w);
      c2.fillStyle = "rgba(255,255,255,.04)";
      c2.fillRect(8, 8, w - 16, w - 16);
    }), 16, { roughness: 0.12 });
    g.add(f);
    const disc = painted([[G.cy(3.1, 3.3, 0.14, 56), "#3c4880", [0, -0.075, -0.4]], [G.t(3.14, 0.05, 10, 60), "#ffc850", [0, -0.02, -0.4], [H, 0, 0]]], { roughness: 0.2 });
    disc.castShadow = false;
    disc.position.y = 0;
    g.add(disc);
    const bulbs = inst(G.s(0.07, 10, 8), new THREE.MeshBasicMaterial({ toneMapped: false }), 64);
    const c = new THREE.Color();
    bulbs.userData.f = (dt, t) => {
      for (let i = 0; i < 64; i++) {
        const a = i / 63 * P;
        setI(bulbs, i, [Math.cos(a) * 3.6, Math.sin(a) * 4.4 + 0.2, -3.7], [0, 0, 0], 1);
        bulbs.setColorAt(i, c.set((i + (t * 6 | 0)) % 4 < 2 ? "#ffe2a0" : "#c0602a"));
      }
      bulbs.instanceMatrix.needsUpdate = true;
      bulbs.instanceColor.needsUpdate = true;
    };
    bulbs.userData.f(0, 0);
    const arch = M(new THREE.TorusGeometry(1, 0.075, 12, 60, P), mat({ color: "#b03048", roughness: 0.3 }));
    arch.scale.set(3.6, 4.4, 3);
    arch.position.set(0, 0.2, -3.9);
    const arch2 = M(new THREE.TorusGeometry(1, 0.06, 12, 60, P), mat({ color: "#3a62a8", roughness: 0.3 }));
    arch2.scale.set(4.4, 5.3, 3);
    arch2.position.set(0, 0.2, -4.6);
    g.add(arch, arch2, bulbs);
    const wall = live(6.2, 4, (x, w, h, t) => {
      x.fillStyle = "#1a1640";
      x.fillRect(0, 0, w, h);
      for (let i = 0; i < 24; i++) for (let j = 0; j < 15; j++) {
        const v = Math.sin(i * 0.5 + t * 2) + Math.sin(j * 0.6 - t * 1.4) + Math.sin((i + j) * 0.4 + t);
        x.fillStyle = `hsl(${(250 + v * 30 + t * 8) % 360},60%,${32 + v * 11}%)`;
        x.beginPath();
        x.arc((i + 0.5) * w / 24, (j + 0.5) * h / 15, 4.2 + v * 0.9, 0, 7);
        x.fill();
      }
    }, 256, 10);
    wall.position.set(0, 2.3, -4.4);
    g.add(wall);
    const cone = (x, c2, p) => {
      const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { c: { value: new THREE.Color(c2) } }, vertexShader: "varying vec2 u;varying vec3 n,v;void main(){u=uv;vec4 q=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-q.xyz);gl_Position=projectionMatrix*q;}", fragmentShader: "uniform vec3 c;varying vec2 u;varying vec3 n,v;void main(){float e=pow(abs(dot(normalize(n),normalize(v))),2.);gl_FragColor=vec4(c,e*u.y*u.y*.34);}" });
      const o = new THREE.Mesh(new THREE.ConeGeometry(1.1, 7, 28, 1, true).translate(0, -3.5, 0), m);
      o.position.set(x, 6.3, -2.6);
      o.renderOrder = 3;
      return drift(o, (dt, t) => {
        o.rotation.z = Math.sin(t * 0.8 + p) * 0.42;
        o.rotation.x = Math.cos(t * 0.6 + p) * 0.22;
      });
    };
    g.add(cone(-3, "#ffb45a", 0), cone(-1, "#6ab4ff", 1.6), cone(1, "#ff7a9a", 3), cone(3, "#8affc0", 4.4));
    const aud = [];
    for (const s of [-1, 1]) for (let i = 0; i < 12; i++) aud.push([s * (3.9 + i % 3 * 0.75), i % 3 * 0.34, -2.6 + (i / 3 | 0) * 0.85, rnd(6)]);
    const A = inst(paint([[G.s(0.2, 14, 10), "#fff", [0, 0.72, 0]], [G.cap(0.23, 0.3), "#fff", [0, 0.28, 0]], [G.cap(0.05, 0.3), "#fff", [0.24, 0.62, 0], [0, 0, -0.4]], [G.cap(0.05, 0.3), "#fff", [-0.24, 0.62, 0], [0, 0, 0.4]]]), mat({ vertexColors: true, roughness: 0.8 }), 24);
    aud.forEach((a, i) => A.setColorAt(i, c.set(pick(["#3a4478", "#5a3a68", "#6a4458", "#34547a", "#7a5a4a"]))));
    A.userData.f = (dt, t) => {
      aud.forEach((a, i) => {
        const j = Math.abs(Math.sin(t * 4.5 + a[3]));
        setI(A, i, [a[0], a[1] + j * 0.14, a[2]], [0, -Math.sign(a[0]) * 1, Math.sin(t * 3 + a[3]) * 0.08], [1, 1 + j * 0.06, 1]);
      });
      A.instanceMatrix.needsUpdate = true;
    };
    g.add(A, motes(80, [4, 5, 4], "#ffe9b0", 0.04));
    const pd = painted([[G.box(0.9, 1, 0.5, 0.08), "#b03048", [0, 0.5, 0]], [G.box(1, 0.08, 0.6, 0.03), "#ffc850", [0, 1.02, 0]], [G.cy(0.17, 0.17, 0.06), "#e83a30", [0, 1.09, 0.05]]], { roughness: 0.25 });
    const p2 = pd.clone();
    g.add(at(pd, -2.6, 0, -2.2, 0.4), at(p2, 2.6, 0, -2.2, -0.4));
    const Q = say(1.7, 0.6, "سؤال المليون", "#ffc850", "#3a1430", "#fff");
    Q.position.set(0, 4.05, -3.5);
    g.add(drift(Q, (dt, t) => {
      Q.rotation.z = Math.sin(t * 1.4) * 0.03;
    }));
    return { hemi: ["#d8ccff", "#4a3a70", 1.35], key: ["#fff0d8", 3.6, [1.5, 6, 4.5]], fill: ["#ff8aa8", 16, [-3, 2.5, -2]], rim: "#d8dcff", fog: ["#241c48", 12, 40], env: ["#e4dcff", "#8a6ab0", "#2a2850"] };
  },
  classroom(g) {
    g.add(room(10.5, 4.5, 4.2, "#e4d6b4", "#8a5a34", { ceil: "#f4ecda" }), floor(planks("#c08e5a", "#b07e4c"), 4, { roughness: 0.4 }));
    const bb = live(4.4, 1.9, (c, w, h, t) => {
      c.fillStyle = "#24483c";
      c.fillRect(0, 0, w, h);
      c.strokeStyle = "rgba(255,255,255,.08)";
      c.lineWidth = 20;
      c.beginPath();
      c.moveTo(20, h - 40);
      c.quadraticCurveTo(w / 2, h - 90, w - 40, h - 30);
      c.stroke();
      c.fillStyle = "#f4f2e6";
      c.textAlign = "center";
      c.font = "700 44px system-ui,Arial";
      c.direction = "rtl";
      c.fillText("ميكرو ٢: لا تنام!", w / 2, 58);
      c.font = "600 30px system-ui,Arial";
      c.direction = "ltr";
      c.fillStyle = "#ffe08a";
      const s = "Gram + / Gram −";
      c.fillText(s.slice(0, Math.min(s.length, (t * 5 | 0) % 34)), w / 2, 108);
      c.strokeStyle = "#ff9c8a";
      c.lineWidth = 4;
      for (let i = 0; i < 5; i++) {
        c.beginPath();
        c.ellipse(80 + i * 88, 164 + Math.sin(t * 2 + i) * 5, 24, 11, t * 0.4 + i, 0, 7);
        c.stroke();
      }
    }, 520, 8);
    bb.position.set(0, 2.35, -4.08);
    g.add(painted([[G.box(4.7, 2.2, 0.08, 0.03), "#7a4a26", [0, 2.35, -4.14]], [G.box(4.4, 0.07, 0.18, 0.02), "#7a4a26", [0, 1.3, -4.02]]]), bb);
    const ds = [];
    for (const [x, z] of [[-2.9, -2.4], [2.9, -2.4], [-4.1, -1], [4.1, -1]]) ds.push([G.box(1, 0.06, 0.6, 0.02), "#d0a064", [x, 0.72, z]], [G.cy(0.03, 0.03, 0.7, 8), "#5b6066", [x - 0.42, 0.36, z]], [G.cy(0.03, 0.03, 0.7, 8), "#5b6066", [x + 0.42, 0.36, z]], [G.box(0.3, 0.06, 0.22, 0.015), pick(["#c0342c", "#2f7fc4", "#4fae7c"]), [x + 0.2, 0.78, z]], [G.box(0.28, 0.05, 0.2, 0.015), "#e0a83a", [x + 0.19, 0.83, z], [0, 0.3, 0]]);
    g.add(painted(ds));
    const gl = painted([[G.s(0.3, 24, 16), "#3a86b8"], [G.s(0.16, 10, 8), "#7aa84c", [0.14, 0.1, 0.18]], [G.s(0.14, 10, 8), "#7aa84c", [-0.18, -0.04, 0.16]], [G.s(0.13, 10, 8), "#7aa84c", [0.02, 0.02, -0.22]]]);
    g.add(drift(at(gl, 3, 1.12, -2.5), (dt) => {
      gl.rotation.y += dt * 0.8;
    }));
    const s1 = shelf(["#a83a30", "#2f6f8f", "#c99a34", "#5b7a48", "#7a4a78", "#e8dcc0"], 1.9);
    g.add(at(s1, -4, 0.4, -3.95), shafts([[-1.7, 2.2, -2.7, 1.4, 5, 0.5], [0.8, 2.2, -2.8, 1.4, 5, 0.5]], "#ffe6b0", 0.24), motes(60, [4, 4, 4], "#fff4d8", 0.03));
    return { hemi: ["#fff4de", "#a08058", 1.5], key: ["#ffecc8", 3.1, [-2.8, 5, 4]], fill: ["#ffd08a", 7, [2.6, 2.2, -2]], rim: "#ffeccc", fog: ["#e4d6b4", 14, 42], bg: "#e4d6b4", env: ["#fff6e2", "#e4d2ac", "#a08460"] };
  },
  street(g) {
    g.add(sky("#5a9ad0", "#f4dcb8", "#c8a478"));
    const rd = floor(canvasTex(256, 256, (c, w) => {
      c.fillStyle = "#c9b391";
      c.fillRect(0, 0, w, w);
      for (let i = 0; i < 900; i++) {
        c.fillStyle = `rgba(90,70,40,${rnd(0.12)})`;
        c.fillRect(rnd(w), rnd(w), 3, 3);
      }
      c.strokeStyle = "rgba(110,85,55,.5)";
      c.lineWidth = 3;
      c.strokeRect(0, 0, w, w);
    }), 14, { roughness: 0.95 }, 60);
    g.add(rd);
    const road = painted([[new THREE.PlaneGeometry(60, 3.4), "#55565a", [0, 0.012, -5.4], [-H, 0, 0]], ...[...Array(14)].map((_, i) => [new THREE.PlaneGeometry(1.2, 0.12), "#f2ead8", [(i - 7) * 2.6, 0.02, -5.4], [-H, 0, 0]]), [G.box(60, 0.16, 0.26, 0.05), "#d8ceb8", [0, 0.08, -3.6]], [G.box(60, 0.16, 0.26, 0.05), "#d8ceb8", [0, 0.08, -7.2]]]);
    road.castShadow = false;
    g.add(road);
    const hs = [];
    let x = -11;
    for (let i = 0; i < 8; i++) {
      const w = rnd(2.2, 3), h = rnd(2.6, 4.8), c = ["#e2c698", "#d8b484", "#eed8b0", "#cfa878"][i % 4];
      hs.push([G.box(w, h, 2.4, 0.08), c, [x + w / 2, h / 2, -9.6]], [G.box(w + 0.1, 0.2, 2.5, 0.05), "#fff4dc", [x + w / 2, h, -9.6]], [G.box(0.7, 1.3, 0.06, 0.02), ["#3a7a78", "#7a4a26", "#2f5f8f"][i % 3], [x + w / 2, 0.65, -8.38]]);
      for (let k = 0; k < Math.floor(h / 1.4); k++) for (const s of [-1, 1]) hs.push([G.box(0.46, 0.62, 0.06, 0.02), "#4a6878", [x + w / 2 + s * w * 0.27, 1.9 + k * 1.2, -8.38]], [G.box(0.56, 0.08, 0.12, 0.02), "#fff4dc", [x + w / 2 + s * w * 0.27, 1.55 + k * 1.2, -8.36]]);
      x += w + 0.12;
    }
    g.add(painted(hs));
    const shop = say(2.3, 0.5, "بقالة أبو مشعل  MINI MARKET", "#c0342c", "#fff", "#fff");
    shop.position.set(-1.6, 2.35, -8.3);
    g.add(shop, at(pal(0, 0, 1.15), -3.5, 0, -3.1), at(pal(0, 0, 1), 3.9, 0, -3.2), at(lampPost(), 1.9, 0, -3.3), at(lampPost(), -5.6, 0, -3.3));
    ["cars__Taxi", "cars__NormalCar1", "cars__SUV"].forEach((n, i) => glb(`c/${n.replace("cars__", "car_").toLowerCase()}.glb`).then((a) => {
      if (!a || g.userData.dead) return;
      const o = a.scene, s = i % 2 ? -1 : 1;
      g.add(drift(o, (dt, t) => {
        const k = (t * (0.07 + i * 0.012) + i * 0.36) % 1;
        o.position.set(s * lerp(-15, 15, k), 0.02 + Math.abs(Math.sin(t * 9 + i)) * 0.015, -5.4 - s * 0.75);
        o.rotation.y = s * H;
      }));
    }));
    const cl = painted([[G.s(1, 14, 10), "#fff", [0, 0, 0], [0, 0, 0], [1.6, 0.55, 0.6]], [G.s(0.8, 14, 10), "#fff", [0.9, -0.05, 0], [0, 0, 0], [1.4, 0.5, 0.6]], [G.s(0.7, 14, 10), "#fff", [-1, -0.08, 0], [0, 0, 0], [1.4, 0.5, 0.6]]], { roughness: 1 });
    cl.castShadow = false;
    [0, 1, 2].forEach((i) => {
      const o = cl.clone();
      g.add(drift(o, (dt, t) => {
        o.position.set((t * 0.25 + i * 9) % 28 - 14, 8.4 + i * 1.1, -20);
      }));
    });
    g.add(motes(40, [5, 3, 5], "#ffeccc", 0.035));
    return { hemi: ["#e2eef8", "#c8a478", 1.5], key: ["#ffe8bc", 3.7, [3.5, 6, 3.5]], fill: ["#ffd8a0", 4, [-3, 1.5, 2]], rim: "#fff0cc", fog: ["#f0dcb8", 18, 50], env: ["#8fbce0", "#f8e8cc", "#c0a07c"] };
  },
  farm(g) {
    g.add(sky("#4f98d0", "#e8f0dc", "#8aa85a"));
    const gr = floor(canvasTex(256, 256, (c, w) => {
      c.fillStyle = "#83a350";
      c.fillRect(0, 0, w, w);
      for (let i = 0; i < 1600; i++) {
        c.fillStyle = pick(["#8fb058", "#74953f", "#9aba66", "#6b8a3c"]);
        c.fillRect(rnd(w), rnd(w), 2, rnd(3, 8));
      }
    }), 14, { roughness: 1 }, 60);
    g.add(gr);
    const hl = painted([[G.s(6, 28, 12), "#7a9a48", [-7, -3.4, -18]], [G.s(8, 28, 12), "#88a854", [6, -5.2, -21]], [new THREE.PlaneGeometry(3.4, 12), "#c8a878", [0, 0.012, -3], [-H, 0, 0]]], { roughness: 1 });
    hl.castShadow = false;
    g.add(hl);
    glb("c/barn.glb").then((a) => a && !g.userData.dead && g.add(at(a.scene, -4.2, 0, -10.5, 0.35)));
    glb("c/windmill.glb").then((a) => {
      if (!a || g.userData.dead) return;
      a.scene.scale.setScalar(0.62);
      g.add(at(a.scene, 4.4, 0, -11, -0.2));
    });
    const fc = [];
    for (let i = -7; i < 7; i++) fc.push([G.box(0.12, 1, 0.12, 0.03), "#f4ead6", [i * 1.3, 0.5, -3.7]], [G.box(1.32, 0.12, 0.06, 0.02), "#f4ead6", [i * 1.3 + 0.65, 0.72, -3.7]], [G.box(1.32, 0.12, 0.06, 0.02), "#f4ead6", [i * 1.3 + 0.65, 0.38, -3.7]]);
    g.add(painted(fc));
    const hay = [];
    for (const [x, y, z, r] of [[2.6, 0.3, -2.6, 0.2], [3.3, 0.3, -2.5, -0.1], [2.95, 0.86, -2.55, 0.1]]) hay.push([G.box(0.72, 0.56, 0.5, 0.06), "#dcb452", [x, y, z], [0, r, 0]], [G.box(0.04, 0.58, 0.52, 0.01), "#a87c34", [x + 0.16, y, z], [0, r, 0]], [G.box(0.04, 0.58, 0.52, 0.01), "#a87c34", [x - 0.16, y, z], [0, r, 0]]);
    g.add(painted(hay, { roughness: 1 }));
    import("./actors.js").then(async ({ Beast }) => {
      for (const [n, x, z, s] of [["sheep", -2.3, -5.6, 0.9], ["cow", 2.2, -6.4, 1.3], ["chicken", -2.6, -2.7, 0.5]]) {
        const b = await Beast.load(n, s);
        if (g.userData.dead) return;
        g.add(b.root);
        b.setAct("walk");
        b.root.userData.f = (dt, t) => {
          b.root.position.set(x + Math.sin(t * 0.23 + x) * 1.1, 0, z);
          b.yawT = Math.cos(t * 0.23 + x) > 0 ? H : -H;
          b.update(dt);
        };
      }
    });
    const gs = sway(paint([[G.cone(0.035, 0.34, 4), "#fff", [0, 0.17, 0]], [G.cone(0.03, 0.28, 4), "#fff", [0.06, 0.14, 0], [0, 0, -0.3]], [G.cone(0.03, 0.26, 4), "#fff", [-0.05, 0.13, 0.03], [0, 0, 0.35]]]), 320, () => {
      const x = rnd(-6, 6);
      return [[x, 0, rnd(-8, 1.5)], [0, rnd(6), 0], rnd(0.7, 1.4) * (Math.abs(x) < 1.6 ? 0.4 : 1), pick(["#7a9c44", "#94b45a", "#6a8a38", "#a8bc60"])];
    }, 0.9);
    g.add(gs, motes(40, [5, 3, 5], "#fff6d0", 0.04));
    return { hemi: ["#dcecf8", "#8a9a58", 1.5], key: ["#fff0c8", 3.7, [3.5, 6, 3.5]], fill: ["#ffe8a8", 4, [-3, 1.5, 2]], rim: "#fff4cc", fog: ["#dfe8d4", 18, 50], env: ["#8fc4e8", "#f0f4dc", "#8aa060"] };
  },
  court(g) {
    g.add(room(11, 5.4, 4.4, "#6a4028", "#4a2a18", { ceil: "#8a6a48" }), floor(tiles("#e0d4bc", "#7a5c44", "#c8b898", 4), 6, { roughness: 0.2 }));
    const b = [[G.box(4.4, 1.5, 0.9, 0.06), "#7a4526", [0, 0.75, -3.5]], [G.box(4.7, 0.14, 1.1, 0.04), "#5b3018", [0, 1.54, -3.5]], [G.box(1.2, 2.3, 0.3, 0.1), "#8c2a28", [0, 2.1, -4.1]], [G.box(1.4, 0.2, 0.36, 0.06), "#e2ae3c", [0, 3.3, -4.1]]];
    for (let i = -1; i <= 1; i++) b.push([G.box(1.2, 1, 0.05, 0.02), "#8f5632", [i * 1.42, 0.72, -3.03]]);
    for (const x of [-4.4, -2.9, 2.9, 4.4]) b.push([G.cy(0.26, 0.3, 4.6, 20), "#e8dcc4", [x, 2.5, -4.1]], [G.box(0.76, 0.24, 0.76, 0.05), "#d8c8a8", [x, 0.12, -4.1]], [G.box(0.76, 0.24, 0.76, 0.05), "#d8c8a8", [x, 4.9, -4.1]]);
    for (const s2 of [-1, 1]) b.push([G.box(1.7, 0.9, 0.1, 0.03), "#7a4526", [s2 * 3.6, 0.45, -1.9], [0, s2 * -0.5, 0]], [G.box(1.8, 0.1, 0.2, 0.03), "#5b3018", [s2 * 3.6, 0.92, -1.9], [0, s2 * -0.5, 0]]);
    g.add(painted(b, { roughness: 0.4 }));
    makeProp("scales", {}).then((o) => {
      if (!g.userData.dead) {
        g.add(drift(at(o, 1.5, 1.6, -3.4), (dt, t) => {
          o.rotation.z = Math.sin(t * 1.3) * 0.05;
          o.rotation.y = Math.sin(t * 0.5) * 0.3;
        }));
      }
    });
    makeProp("gavel", {}).then((o) => {
      if (!g.userData.dead) {
        o.scale.setScalar(0.7);
        g.add(drift(at(o, -1.4, 1.6, -3.4), (dt, t) => {
          o.rotation.z = -1.1 + Math.abs(Math.sin(t * 2)) * 0.6 * (Math.sin(t * 0.5) > 0 ? 1 : 0);
        }));
      }
    });
    const s = say(2.4, 0.6, "محكمة الميكروبات", "#e2ae3c", "#3a1a10", "#fff2c8");
    s.position.set(0, 4.3, -4.15);
    g.add(s);
    for (const x of [-1.9, 1.9]) {
      const cl = new THREE.PlaneGeometry(0.9, 1.7, 12, 10), m = mat({ color: x < 0 ? "#1f6a48" : "#8c2a28", side: THREE.DoubleSide });
      const o = M(cl, m, true);
      g.add(drift(at(o, x, 3, -4.2), (dt, t) => {
        const q = cl.attributes.position;
        for (let i = 0; i < q.count; i++) q.setZ(i, Math.sin(q.getX(i) * 5 + t * 2) * 0.05 * (0.85 - q.getY(i)));
        q.needsUpdate = true;
      }));
    }
    g.add(shafts([[-2.2, 2.6, -2.7, 1.5, 6, 0.5], [0.7, 2.6, -2.9, 1.5, 6, 0.5], [3, 2.6, -2.7, 1.3, 6, 0.5]], "#ffd89a", 0.28), motes(80, [4, 4.5, 4], "#ffe8c0", 0.03));
    return { hemi: ["#ffe8cc", "#5a3a28", 1.35], key: ["#ffe6bc", 3.4, [-3, 5.5, 4]], fill: ["#ffb060", 10, [2.8, 2.6, -2]], rim: "#ffe0b0", fog: ["#8a6448", 13, 42], bg: "#6a4028", env: ["#fff0d8", "#c89c70", "#5a3c2a"] };
  }
};
function burst(c1, c2, fl) {
  return (g) => {
    const m = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: { t: TIME, a: { value: new THREE.Color(c1) }, b: { value: new THREE.Color(c2) } }, vertexShader: "varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: "uniform vec3 a,b;uniform float t;varying vec3 p;void main(){vec3 q=normalize(p);vec2 d=q.xy-vec2(0.,.02);float an=atan(d.y,d.x)*7./3.14159+t*.35;float s=smoothstep(.46,.54,abs(fract(an)-.5)*2.);float r=length(d);vec3 c=mix(a,b,s*.55+r*.45);c=mix(vec3(1.,.9,.7),c,.55+.45*smoothstep(-.05,.36,r));c*=1.-.45*smoothstep(.5,1.1,r);gl_FragColor=vec4(c,1.);\n#include <colorspace_fragment>\n}" });
    const o = new THREE.Mesh(new THREE.SphereGeometry(30, 40, 24), m);
    o.renderOrder = -10;
    g.add(o);
    const d = painted([[G.cy(2.6, 2.9, 0.3, 60), fl, [0, -0.15, 0]], [G.t(2.62, 0.07, 10, 70), "#f4d9a0", [0, 0, 0], [H, 0, 0]], [G.cy(6, 6, 0.1, 50), c2, [0, -0.34, 0]]], { roughness: 0.35 });
    d.castShadow = false;
    g.add(d, motes(50, [3, 4, 3], "#fff4d8", 0.045, 0.6));
    return { hemi: ["#fff2de", "#b88a68", 1.5], key: ["#fff0d6", 3.4, [2.4, 5, 4.5]], fill: [c1, 10, [-2.6, 2, -2]], rim: "#fff0cc", env: ["#fff6e6", c1, c2] };
  };
}
SETS.burst_no = burst("#e0673c", "#8c2430", "#c9553c");
SETS.burst_ok = burst("#f0b440", "#2f7f94", "#3f98a4");
function flaskObj(c) {
  const g = new THREE.Group();
  g.add(painted([[G.lathe([[0, 0.02], [0.2, 0.02], [0.22, 0.05], [0.13, 0.24], [0, 0.24]]), c]], { roughness: 0.1, emissive: c, emissiveIntensity: 0.15 }));
  const o = new THREE.Mesh(G.lathe([[0, 0], [0.22, 0], [0.245, 0.04], [0.07, 0.38], [0.07, 0.54], [0.1, 0.56]]), new THREE.MeshStandardMaterial({ color: "#e4f6fa", transparent: true, opacity: 0.32, roughness: 0.04, side: THREE.DoubleSide, depthWrite: false }));
  g.add(o);
  return g;
}
function smokeCol(c, n, h) {
  const p = new Float32Array(n * 3), s = new Float32Array(n);
  for (let i = 0; i < n; i++) s[i] = i / n;
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(p, 3));
  g.setAttribute("s", new THREE.BufferAttribute(s, 1));
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { t: TIME, c: { value: new THREE.Color(c) }, h: { value: h } }, vertexShader: "attribute float s;uniform float t,h;varying float a;void main(){float k=fract(t*.18+s);vec3 p=vec3(sin(t*.8+s*30.+k*4.)*.14*k,k*h*1.6,cos(s*40.+t*.6)*.1*k);a=sin(k*3.1416)*.32;vec4 q=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=(.12+k*.5)*900./-q.z;}", fragmentShader: "uniform vec3 c;varying float a;void main(){gl_FragColor=vec4(c,smoothstep(.5,0.,length(gl_PointCoord-.5))*a);\n#include <colorspace_fragment>\n}" });
  const o = new THREE.Points(g, m);
  o.frustumCulled = false;
  return o;
}
export const SET_IDS = Object.keys(SETS).filter((k) => !k.startsWith("burst"));
const SALIAS = { intestine: "gut", stomach: "gut", colon: "gut", kidney: "kidneys", blood: "bloodstream", ocean: "sea", beach: "sea", house: "majlis", home: "majlis", restaurant: "kitchen", pharmacy: "clinic", exam: "classroom", gameshow: "stage", school: "classroom", desert: "street", lungs: "bloodstream", plane: "airport" };
export function buildSet(id) {
  const k = SETS[id] ? id : SALIAS[id];
  if (!k) console.warn("stage: unknown set", id);
  const group = new THREE.Group(), look = SETS[k || "stage"](group);
  const run = (o) => o.userData.f && dyn.push(o);
  let dyn = [], seen = -1;
  return { id: k || "stage", group, look, update(dt, t) {
    TIME.value = t;
    let n = 0;
    group.traverse(() => n++);
    if (n !== seen) {
      seen = n;
      dyn = [];
      group.traverse(run);
      this.live = [];
      group.traverse((o) => o.userData.up && this.live.push(o));
    }
    for (const o of dyn) o.userData.f(dt, t);
    for (const o of this.live) o.userData.up(t);
  }, dispose() {
    group.userData.dead = true;
  } };
}
