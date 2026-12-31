import { THREE, glb, json, mat, painted, canvasTex, G, rnd } from "./core.js";
import { fitText, isAr } from "./fx.js";
const P = Math.PI, H = P / 2;
const steel = "#b9c0c6", dark = "#2a2c30", gold = "#e2ae3c", wood = "#8a5a34", red = "#c0342c", white = "#f6f2ea", glass = "#cfe9f2";
const metal = { metalness: 0.75, roughness: 0.28 }, shiny = { roughness: 0.25 };
const glassM = (c = "#d8f1f8", o = 0.35) => new THREE.MeshStandardMaterial({ color: c, transparent: true, opacity: o, roughness: 0.05, metalness: 0.1, depthWrite: false, side: THREE.DoubleSide });
const add = (...o) => {
  const g = new THREE.Group();
  g.add(...o);
  return g;
};
const texP = (w, h, draw, tw = 256, th = Math.round(tw * h / w), glow = 0) => {
  const t = canvasTex(tw, th, draw);
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h), glow ? new THREE.MeshBasicMaterial({ map: t }) : new THREE.MeshStandardMaterial({ map: t, roughness: 0.6, alphaTest: 0.4 }));
};
export const say = (w, h, text, bg = "#fffaf0", fg = "#3a2014", border = "#c98f2c") => texP(w, h, (c, W, HH) => {
  c.fillStyle = bg;
  c.fillRect(0, 0, W, HH);
  if (border) {
    c.lineWidth = W * 0.03;
    c.strokeStyle = border;
    c.strokeRect(W * 0.015, W * 0.015, W * 0.97, HH - W * 0.03);
  }
  const L = String(text).split("\n");
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillStyle = fg;
  L.forEach((l, i) => {
    fitText(c, l, W * 0.86, HH / L.length * 0.62);
    c.fillText(l, W / 2, HH * (i + 0.54) / L.length);
  });
}, 512);
const at = (o, x, y, z, rx = 0, ry = 0, rz = 0) => {
  o.position.set(x, y, z);
  o.rotation.set(rx, ry, rz);
  return o;
};
const liquid = (r, h, c) => painted([[G.cy(r, r, h, 20), c]], { roughness: 0.15 });
const LIB = {
  trophy: [() => painted([[G.lathe([[0, 0], [0.22, 0], [0.22, 0.08], [0.1, 0.14], [0.06, 0.3], [0.1, 0.36], [0.26, 0.5], [0.3, 0.78], [0.27, 0.78], [0.22, 0.52], [0, 0.42]]), gold], [G.t(0.13, 0.026), gold, [0.32, 0.62, 0]], [G.t(0.13, 0.026), gold, [-0.32, 0.62, 0]], [G.box(0.4, 0.12, 0.4), "#4a2c1c", [0, -0.05, 0]]], metal), { h: 0.8, two: 1 }],
  book: [() => painted([[G.box(0.5, 0.64, 0.13), "#9c2f2a"], [G.box(0.46, 0.58, 0.11, 0.01), white, [0.035, 0, 0]], [G.box(0.3, 0.05, 0.01, 4e-3), gold, [0, 0.16, 0.068]], [G.box(0.22, 0.04, 0.01, 4e-3), gold, [0, 0.07, 0.068]]]), { h: 0.5 }],
  phone: [() => add(painted([[G.box(0.34, 0.7, 0.05, 0.024), dark]], shiny), at(texP(0.3, 0.63, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#3f8fd0");
    g.addColorStop(1, "#e58a5a");
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    c.fillStyle = "#fff";
    for (let i = 0; i < 12; i++) {
      c.beginPath();
      c.roundRect(24 + i % 4 * 56, 60 + (i / 4 | 0) * 60, 40, 40, 10);
      c.fill();
    }
  }, 256, 540, 1), 0, 0, 0.027)), { h: 0.42 }],
  pill: [() => painted([[new THREE.SphereGeometry(0.2, 24, 12, 0, P * 2, 0, H), "#d8433a", [0, 0.22, 0]], [G.cy(0.2, 0.2, 0.22, 24, true), "#d8433a", [0, 0.11, 0]], [G.cy(0.2, 0.2, 0.22, 24, true), white, [0, -0.11, 0]], [new THREE.SphereGeometry(0.2, 24, 12, 0, P * 2, H, H), white, [0, -0.22, 0]], [G.t(0.2, 6e-3, 6, 28), "#b8b0a4", [0, 0, 0], [H, 0, 0]]], shiny), { h: 0.55, tilt: 0.5 }],
  syringe: [() => add(painted([[G.cy(0.11, 0.11, 0.06), steel, [0, 0.62, 0]], [G.cy(0.03, 0.03, 0.4), steel, [0, 0.44, 0]], [G.cy(0.16, 0.16, 0.03), white, [0, 0.3, 0]], [G.cone(0.05, 0.1), white, [0, -0.33, 0], [P, 0, 0]], [G.cy(8e-3, 8e-3, 0.34, 6), steel, [0, -0.52, 0]]]), at(liquid(0.085, 0.34, "#5cc1b0"), 0, -0.08, 0), new THREE.Mesh(G.cy(0.105, 0.105, 0.6), glassM())), { h: 1, spin: 0 }],
  cup: [() => painted([[G.lathe([[0, 0], [0.16, 0], [0.2, 0.38], [0.17, 0.38], [0.14, 0.05], [0, 0.05]]), white], [G.cy(0.165, 0.165, 0.02), "#5a3018", [0, 0.3, 0]], [G.t(0.1, 0.026), white, [0.23, 0.2, 0]]], shiny), { h: 0.32 }],
  water: [() => add(painted([[G.cy(0.08, 0.08, 0.1), "#3a86c4", [0, 0.74, 0]], [G.cy(0.172, 0.172, 0.2, 24), "#4aa0d8", [0, 0.3, 0]]]), new THREE.Mesh(G.lathe([[0, 0], [0.16, 0], [0.17, 0.05], [0.16, 0.5], [0.08, 0.64], [0.08, 0.7]]), glassM("#a8dcf2", 0.55))), { h: 0.6 }],
  milk: [() => painted([[G.box(0.34, 0.5, 0.34), white, [0, 0.25, 0]], [G.box(0.35, 0.16, 0.35), "#3a86c4", [0, 0.16, 0]], [new THREE.CylinderGeometry(0.02, 0.24, 0.2, 4), white, [0, 0.6, 0], [0, P / 4, 0]], [G.box(0.34, 0.07, 0.04, 0.01), "#3a86c4", [0, 0.72, 0]]]), { h: 0.6 }],
  rice: [() => painted([[G.lathe([[0, 0], [0.18, 0], [0.42, 0.24], [0.4, 0.27], [0.16, 0.06], [0, 0.06]]), "#3a78a8"], [G.s(0.37, 24, 12), "#f7efdc", [0, 0.24, 0], [0, 0, 0], [1, 0.55, 1]], ...Array.from({ length: 40 }, (_, i) => {
    const a = i * 2.4, r = Math.sqrt(i / 40) * 0.34;
    return [G.cap(0.014, 0.04, 3, 6), i % 5 ? "#fffaf0" : "#e8a83a", [Math.cos(a) * r, 0.24 + Math.sqrt(Math.max(0, 0.137 - r * r)) * 0.56, Math.sin(a) * r], [a, a * 2, a]];
  })]), { h: 0.42, two: 1 }],
  kabsa: [() => painted([[G.lathe([[0, 0], [0.6, 0], [0.78, 0.08], [0.74, 0.1], [0.56, 0.04], [0, 0.04]]), steel], [G.s(0.6, 28, 12), "#e6b565", [0, 0.06, 0], [0, 0, 0], [1, 0.4, 1]], [G.s(0.2), "#9c5426", [0.05, 0.3, 0.1], [0, 0.5, 0], [1.25, 0.8, 0.9]], [G.cap(0.055, 0.22), "#9c5426", [0.3, 0.33, 0.18], [0, 0, -1]], [G.s(0.05), white, [0.42, 0.4, 0.18]], [G.s(0.11), "#c23a2a", [-0.28, 0.24, 0.24], [0, 0, 0], [1, 0.8, 1]], [G.s(0.07), "#4d8a34", [-0.1, 0.27, 0.38]], [G.s(0.09), "#f0c23a", [0.12, 0.24, 0.42]]]), { h: 0.5, two: 1 }],
  samosa: [() => {
    const s = new THREE.Shape();
    s.moveTo(-0.4, 0);
    s.quadraticCurveTo(-0.46, 0.02, -0.42, 0.1);
    s.lineTo(-0.06, 0.62);
    s.quadraticCurveTo(0, 0.7, 0.06, 0.62);
    s.lineTo(0.42, 0.1);
    s.quadraticCurveTo(0.46, 0.02, 0.4, 0);
    s.closePath();
    const b = new THREE.ExtrudeGeometry(s, { depth: 0.1, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.11, bevelSegments: 6, curveSegments: 8 });
    b.translate(0, 0.06, -0.05);
    const crust = painted([[b, "#d99a42"], ...Array.from({ length: 13 }, (_, i) => [G.s(0.05, 8, 6), ["#b8702a", "#e8b864", "#c47f30"][i % 3], [-0.36 + i * 0.06, 0.07 + i % 2 * 0.015, 0.15], [0, 0, 0], [0.8, 1, 0.55]]), ...[[-0.15, 0.2], [0.12, 0.32], [0.02, 0.5], [0.2, 0.16], [-0.05, 0.34]].map(([x, y], i) => [G.s(0.06, 8, 6), ["#b06a26", "#e9bd6c"][i % 2], [x, y, 0.155], [0, 0, i], [1.3, 0.7, 0.18]]), [G.s(0.045, 8, 6), "#5f9a3a", [-0.3, 0.17, 0.15], [0, 0, 0], [1, 1, 0.4]]], { roughness: 0.42 });
    const fly = new THREE.Group();
    fly.add(painted([[G.s(0.055, 12, 8), "#23262c", [0, 0, 0], [0, 0, 0], [1.35, 0.9, 0.9]], [G.s(0.04, 12, 8), "#30343c", [0.085, 0.01, 0]], [G.s(0.022, 8, 6), "#c0302a", [0.105, 0.025, 0.024]], [G.s(0.022, 8, 6), "#c0302a", [0.105, 0.025, -0.024]], ...[-1, 0, 1].flatMap((i) => [-1, 1].map((z) => [G.cy(5e-3, 5e-3, 0.08, 4), "#17181c", [i * 0.035, -0.05, z * 0.04], [z * 0.6, 0, 0]]))]));
    const wm = new THREE.MeshStandardMaterial({ color: "#e4f2f8", transparent: true, opacity: 0.6, side: THREE.DoubleSide, roughness: 0.2 }), wg = new THREE.CircleGeometry(0.07, 12);
    const W = [-1, 1].map((z) => {
      const w = new THREE.Mesh(wg, wm);
      w.scale.set(1.3, 0.55, 1);
      w.position.set(-0.05, 0.05, z * 0.05);
      w.rotation.set(H, 0, z * 0.5);
      fly.add(w);
      return w;
    });
    fly.position.set(0.1, 0.74, 0.06);
    fly.scale.setScalar(1.25);
    let t = 0;
    const g = add(crust, fly);
    g.userData.tick = (dt) => {
      t += dt;
      const lift = Math.max(0, Math.sin(t * 1.1)) ** 2;
      fly.position.set(0.1 + Math.sin(t * 5) * 0.3 * lift, 0.73 + lift * 0.28 + Math.sin(t * 9) * 0.03 * lift, 0.06 + Math.cos(t * 5) * 0.25 * lift);
      fly.rotation.y = lift > 0.05 ? t * 5 : 0;
      W.forEach((w, i) => {
        w.rotation.x = H + (lift > 0.03 ? Math.sin(t * 90 + i) * 0.7 : i ? -0.3 : 0.3);
      });
    };
    return g;
  }, { h: 0.44 }],
  egg: [() => painted([[G.lathe([...Array(15)].map((_, i) => {
    const a = i / 14 * P;
    return [Math.sin(a) * 0.26 * (1 + 0.16 * Math.cos(a)), -Math.cos(a) * 0.36 + 0.36];
  }).map(([x, y]) => [x, 0.72 - y]).reverse()), "#ead2b2"]], { roughness: 0.45 }), { h: 0.55 }],
  burger: [() => painted([[G.s(0.36, 24, 12), "#d08a3c", [0, 0.3, 0], [0, 0, 0], [1, 0.62, 1]], [G.cy(0.38, 0.38, 0.09), "#6b3318", [0, 0.22, 0]], [G.cy(0.42, 0.4, 0.03, 9), "#6aa23c", [0, 0.285, 0]], [G.box(0.62, 0.02, 0.62, 8e-3), "#f2b83a", [0, 0.27, 0]], [G.cy(0.34, 0.3, 0.14), "#d08a3c", [0, 0.09, 0]], ...[...Array(12)].map((_, i) => [G.s(0.018, 6, 4), "#fff2d0", [Math.cos(i * 2.4) * 0.06 * Math.sqrt(i), 0.515 - i * 6e-3, Math.sin(i * 2.4) * 0.06 * Math.sqrt(i)], [0, 0, 0], [1, 0.6, 1.6]])]), { h: 0.5, two: 1 }],
  chicken_leg: [() => painted([[G.s(0.2), "#a85c26", [0, 0.42, 0], [0, 0, 0], [1, 1.25, 1]], [G.cy(0.035, 0.035, 0.34), white, [0, 0.1, 0]], [G.s(0.055), white, [0.035, -0.07, 0]], [G.s(0.055), white, [-0.035, -0.07, 0]]], { roughness: 0.4 }), { h: 0.6 }],
  cheese: [() => painted([[new THREE.CylinderGeometry(0.5, 0.5, 0.3, 20, 1, false, 0, 0.9), "#f2bf3e"], [G.s(0.07), "#dba42e", [0.2, 0.1, 0.43]], [G.s(0.05), "#dba42e", [0.32, -0.06, 0.36]]]), { h: 0.32, two: 1 }],
  cake: [() => painted([[G.cy(0.42, 0.42, 0.3, 28), "#f4e2c8", [0, 0.15, 0]], [G.cy(0.43, 0.43, 0.09, 28), "#c8435c", [0, 0.3, 0]], ...[0, 1, 2, 3, 4].map((i) => [G.cy(0.02, 0.02, 0.18, 8), ["#3d9be0", "#f2b632"][i % 2], [Math.cos(i * 1.256) * 0.25, 0.43, Math.sin(i * 1.256) * 0.25]]), ...[0, 1, 2, 3, 4].map((i) => [G.s(0.03, 8, 6), "#ffb23a", [Math.cos(i * 1.256) * 0.25, 0.55, Math.sin(i * 1.256) * 0.25], [0, 0, 0], [1, 1.6, 1]])]), { h: 0.6, two: 1 }],
  banana: [() => painted([[G.t(0.3, 0.07, 10, 20, 2.2), "#f2cf3c", [0, 0, 0], [0, 0, 0.5]], [G.s(0.04), "#5a4420", [0.263, 0.144, 0]]]), { h: 0.35 }],
  fish: [() => painted([[G.s(0.24), "#6f9cb0", [0, 0, 0], [0, 0, 0], [1.7, 0.9, 0.5]], [G.cone(0.2, 0.28, 4), "#4d7c94", [-0.5, 0, 0], [0, 0, -H], [1, 1, 0.3]], [G.s(0.05), "#fff", [0.26, 0.06, 0.09]], [G.s(0.03), "#111", [0.28, 0.06, 0.125]]], shiny), { h: 0.4 }],
  meat: [() => painted([[G.s(0.34), "#a8322c", [0, 0.15, 0], [0, 0, 0], [1.2, 0.42, 0.8]], [G.t(0.33, 0.045, 8, 26), "#f3ddd0", [0, 0.15, 0], [H, 0, 0], [1.2, 0.8, 1]], [G.cy(0.07, 0.07, 0.3), white, [0.1, 0.16, 0]]]), { h: 0.3 }],
  bucket: [() => painted([[G.lathe([[0, 0], [0.26, 0], [0.36, 0.56], [0.39, 0.58], [0.36, 0.6], [0.33, 0.56], [0.24, 0.04], [0, 0.04]]), "#8c9aa3"], [G.t(0.36, 0.014, 6, 24, P), "#5b666d", [0, 0.56, 0]]], metal), { h: 0.62 }],
  can: [() => painted([[G.cy(0.24, 0.24, 0.62, 28), "#b7bec2", [0, 0.31, 0]], [G.cy(0.245, 0.245, 0.36, 28), red, [0, 0.31, 0]], [G.t(0.235, 0.016), steel, [0, 0.62, 0], [H, 0, 0]], [G.t(0.235, 0.016), steel, [0, 0, 0], [H, 0, 0]], [G.t(0.04, 0.012, 6, 14), steel, [0, 0.64, 0.08], [H, 0, 0]]], { roughness: 0.35, metalness: 0.4 }), { h: 0.6 }],
  cone: [() => painted([[G.box(0.72, 0.06, 0.72), "#e8641e", [0, 0.03, 0]], [G.cy(0.06, 0.28, 0.86, 28), "#ef6a20", [0, 0.47, 0]], [G.cy(0.145, 0.205, 0.2, 28), white, [0, 0.52, 0], [0, 0, 0], [1.03, 1, 1.03]]]), { h: 0.9 }],
  brick: [() => painted([[G.box(0.62, 0.26, 0.3), "#a84a32"]]), { h: 0.24 }],
  anvil: [() => painted([[G.box(0.9, 0.22, 0.34, 0.05), "#3f454b", [0, 0.6, 0]], [G.cone(0.15, 0.42), "#3f454b", [0.62, 0.6, 0], [0, 0, -H]], [G.box(0.3, 0.32, 0.26, 0.05), "#3a4046", [0, 0.36, 0]], [G.box(0.62, 0.18, 0.4, 0.05), "#3a4046", [0, 0.1, 0]]], metal), { h: 0.75, two: 1 }],
  bomb: [() => painted([[G.s(0.36, 28, 20), "#26282c", [0, 0.36, 0]], [G.cy(0.1, 0.1, 0.1), "#5a5f66", [0, 0.74, 0]], [G.t(0.13, 0.02, 6, 14, 2), "#c9a878", [0.12, 0.78, 0], [0, 0, 1]], [G.s(0.05), "#ffb23a", [0.07, 0.92, 0]]], shiny), { h: 0.85, two: 1 }],
  toilet: [() => painted([[G.lathe([[0, 0], [0.24, 0], [0.2, 0.1], [0.17, 0.24], [0.32, 0.42], [0.34, 0.46], [0.25, 0.46], [0.2, 0.36], [0, 0.3]]), white, [0, 0, 0.1], [0, 0, 0], [1, 1, 1.2]], [G.t(0.29, 0.045, 8, 28), "#fff", [0, 0.48, 0.1], [H, 0, 0], [1, 1.2, 1]], [G.box(0.62, 0.5, 0.24, 0.06), white, [0, 0.72, -0.36]], [G.cy(0.04, 0.04, 0.04), steel, [0, 0.99, -0.36]], [G.cy(0.17, 0.17, 0.02), "#7fc4e0", [0, 0.4, 0.1]]], shiny), { h: 1 }],
  tap: [() => painted([[G.cy(0.09, 0.11, 0.1), steel, [0, 0.05, 0]], [G.cy(0.05, 0.05, 0.42), steel, [0, 0.26, 0]], [G.t(0.15, 0.05, 10, 20, P), steel, [0, 0.47, 0.15], [0, -H, 0]], [G.cy(0.055, 0.06, 0.1), steel, [0, 0.42, 0.3]], [G.box(0.3, 0.05, 0.06, 0.02), red, [0, 0.34, -0.08]]], metal), { h: 0.8 }],
  soap: [() => painted([[G.box(0.5, 0.2, 0.32, 0.09), "#e8a7bd"], ...[0, 1, 2, 3, 4].map((i) => [G.s(0.05 + i % 3 * 0.02, 12, 8), "#fff", [-0.2 + i * 0.1, 0.12, 0.05 * (i % 2)]])], shiny), { h: 0.28 }],
  sponge: [() => painted([[G.box(0.5, 0.16, 0.32, 0.05), "#f2c53c", [0, 0.08, 0]], [G.box(0.5, 0.08, 0.32, 0.03), "#4a9a4e", [0, 0.2, 0]]]), { h: 0.26 }],
  toilet_paper: [() => painted([[G.cy(0.26, 0.26, 0.3, 28), white], [G.cy(0.09, 0.09, 0.31), "#b08a60"], [G.box(0.02, 0.34, 0.29, 4e-3), white, [0.255, -0.15, 0]]]), { h: 0.42 }],
  suitcase: [() => painted([[G.box(0.8, 0.58, 0.28, 0.06), "#a5482f", [0, 0.33, 0]], [G.box(0.06, 0.6, 0.3, 0.01), "#5b2a1a", [0.24, 0.33, 0]], [G.box(0.06, 0.6, 0.3, 0.01), "#5b2a1a", [-0.24, 0.33, 0]], [G.t(0.1, 0.025, 8, 16, P), "#3a2418", [0, 0.62, 0]], [G.cy(0.11, 0.11, 0.01), "#f2c040", [0.05, 0.4, 0.145], [H, 0, 0]], [G.box(0.16, 0.1, 0.01, 4e-3), "#3d86c0", [-0.02, 0.22, 0.146], [0, 0, 0.3]]]), { h: 0.75 }],
  passport: [() => add(painted([[G.box(0.42, 0.58, 0.05, 0.02), "#1f5a3c"]]), at(say(0.36, 0.5, "PASSPORT\nجواز سفر", "#1f5a3c", "#f0d078", "#f0d078"), 0, 0, 0.027)), { h: 0.5 }],
  ticket: [() => say(0.8, 0.36, "BOARDING PASS\nتذكرة سفر", "#fdfaf2", "#214e7a", "#3d86c0"), { h: 0.3 }],
  plane: [() => painted([[G.cap(0.2, 1.3, 8, 20), white, [0, 0, 0], [H, 0, 0]], [G.box(2.1, 0.035, 0.36, 0.016), "#dfe5ea", [0, -0.04, 0.05], [0, 0, 0]], [G.box(0.7, 0.03, 0.2, 0.014), "#dfe5ea", [0, 0.06, -0.72]], [G.box(0.035, 0.42, 0.3, 0.016), "#1f7a54", [0, 0.28, -0.72], [-0.3, 0, 0]], [G.cap(0.075, 0.2), "#8f9aa4", [0.55, -0.13, 0.12], [H, 0, 0]], [G.cap(0.075, 0.2), "#8f9aa4", [-0.55, -0.13, 0.12], [H, 0, 0]], [G.box(0.31, 0.07, 0.13, 0.03), "#22384c", [0, 0.09, 0.74]], [G.box(0.405, 0.035, 1.2, 0.01), "#1f7a54", [0, -0.02, 0]]], shiny), { h: 0.6 }],
  microscope: [() => painted([[G.box(0.5, 0.08, 0.62, 0.03), dark, [0, 0.04, 0]], [G.box(0.12, 0.7, 0.12, 0.04), white, [0, 0.42, -0.2], [-0.12, 0, 0]], [G.box(0.4, 0.04, 0.34, 0.015), dark, [0, 0.34, 0.06]], [G.cy(0.08, 0.08, 0.44), white, [0, 0.72, 0], [0.35, 0, 0]], [G.cy(0.06, 0.06, 0.16), dark, [0, 0.96, 0.1 - 0.2], [0.35, 0, 0]], [G.cy(0.035, 0.05, 0.14), steel, [0, 0.47, 0.1], [0.1, 0, 0]], [G.cy(0.09, 0.09, 0.06), steel, [0.1, 0.3, -0.2], [0, 0, H]]], shiny), { h: 0.85, two: 1 }],
  flask: [() => add(liquidCone("#58b868"), new THREE.Mesh(G.lathe([[0, 0], [0.3, 0], [0.33, 0.04], [0.09, 0.5], [0.09, 0.7], [0.12, 0.72]]), glassM())), { h: 0.65 }],
  testtube: [() => add(at(liquid(0.07, 0.34, "#c8486a"), 0, 0.22, 0), new THREE.Mesh(G.lathe([[0, 0], [0.06, 0.02], [0.09, 0.08], [0.09, 0.7], [0.11, 0.72]]), glassM())), { h: 0.6 }],
  petri: [() => add(painted([[G.cy(0.4, 0.4, 0.05, 32), "#d9a24a", [0, 0.05, 0]], ...[...Array(9)].map((_, i) => [G.s(0.045, 10, 6), ["#f4ead0", "#b8344a", "#e8d24a"][i % 3], [Math.cos(i * 2.4) * 0.1 * Math.sqrt(i), 0.08, Math.sin(i * 2.4) * 0.1 * Math.sqrt(i)], [0, 0, 0], [1, 0.5, 1]])]), new THREE.Mesh(G.cy(0.43, 0.43, 0.13, 32), glassM())), { h: 0.16, two: 1 }],
  magnifier: [() => add(painted([[G.t(0.26, 0.035), "#4a3020", [0, 0.6, 0]], [G.cap(0.045, 0.34), "#8a5a34", [0, 0.15, 0]]], shiny), at(new THREE.Mesh(new THREE.CircleGeometry(0.25, 28), glassM("#d8f1f8", 0.3)), 0, 0.6, 0)), { h: 0.85 }],
  crown: [() => painted([[G.cy(0.34, 0.3, 0.16, 28, true), gold, [0, 0.08, 0]], [G.t(0.3, 0.03), gold, [0, 0, 0], [H, 0, 0]], ...[...Array(8)].flatMap((_, i) => {
    const a = i * P / 4;
    return [[G.cone(0.08, 0.26, 8), gold, [Math.cos(a) * 0.33, 0.28, Math.sin(a) * 0.33]], [G.s(0.042), ["#c0342c", "#2f7fc4"][i % 2], [Math.cos(a) * 0.345, 0.43, Math.sin(a) * 0.345]], [G.s(0.035), "#3aa56a", [Math.cos(a + 0.4) * 0.335, 0.09, Math.sin(a + 0.4) * 0.335]]];
  })], { ...metal, side: THREE.DoubleSide }), { h: 0.5 }],
  sword: [() => painted([[G.box(0.09, 0.9, 0.025, 0.012), steel, [0, 0.7, 0]], [G.cone(0.05, 0.14, 4), steel, [0, 1.2, 0]], [G.box(0.36, 0.06, 0.07, 0.02), gold, [0, 0.24, 0]], [G.cap(0.035, 0.18), "#5b2a1a", [0, 0.1, 0]], [G.s(0.05), gold, [0, -0.04, 0]]], metal), { h: 1.1 }],
  shield: [() => painted([[G.s(0.46, 28, 14), "#2f6fa8", [0, 0, 0], [0, 0, 0], [1, 1.15, 0.22]], [G.t(0.46, 0.045), gold, [0, 0, 0], [0, 0, 0], [1, 1.15, 1]], [G.s(0.1), gold, [0, 0, 0.1]], [G.box(0.1, 0.62, 0.05, 0.02), white, [0, 0, 0.085]], [G.box(0.55, 0.1, 0.05, 0.02), white, [0, 0, 0.08]]], shiny), { h: 0.95 }],
  key: [() => painted([[G.t(0.15, 0.045), gold, [0, 0.52, 0]], [G.cy(0.035, 0.035, 0.5), gold, [0, 0.14, 0]], [G.box(0.14, 0.05, 0.05, 0.01), gold, [0.08, -0.06, 0]], [G.box(0.1, 0.05, 0.05, 0.01), gold, [0.07, 0.04, 0]]], metal), { h: 0.6 }],
  lock: [() => painted([[G.box(0.5, 0.42, 0.2, 0.06), gold, [0, 0.21, 0]], [G.t(0.15, 0.04, 10, 20, P), steel, [0, 0.44, 0]], [G.s(0.05), dark, [0, 0.24, 0.1], [0, 0, 0], [1, 1, 0.3]], [G.box(0.035, 0.12, 0.02, 6e-3), dark, [0, 0.16, 0.102]]], metal), { h: 0.6 }],
  heart: [() => {
    const s = new THREE.Shape();
    s.moveTo(0, -0.34);
    s.bezierCurveTo(-0.62, 0.06, -0.28, 0.5, 0, 0.2);
    s.bezierCurveTo(0.28, 0.5, 0.62, 0.06, 0, -0.34);
    return painted([[new THREE.ExtrudeGeometry(s, { depth: 0.1, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.08, bevelSegments: 5 }), "#d2333f", [0, 0.4, -0.05]]], shiny);
  }, { h: 0.7 }],
  clock: [() => add(painted([[G.cy(0.42, 0.42, 0.12, 36), red, [0, 0.5, 0], [H, 0, 0]], [G.s(0.12), gold, [0.25, 0.92, 0]], [G.s(0.12), gold, [-0.25, 0.92, 0]], [G.cy(0.03, 0.03, 0.2), steel, [0.2, 0.1, 0], [0, 0, 0.5]], [G.cy(0.03, 0.03, 0.2), steel, [-0.2, 0.1, 0], [0, 0, -0.5]]], shiny), at(texP(0.72, 0.72, (c, w) => {
    c.beginPath();
    c.arc(w / 2, w / 2, w / 2, 0, 7);
    c.fillStyle = "#fffaf0";
    c.fill();
    c.translate(w / 2, w / 2);
    c.strokeStyle = "#2a2020";
    c.lineCap = "round";
    for (let i = 0; i < 12; i++) {
      c.lineWidth = i % 3 ? 4 : 9;
      c.beginPath();
      c.moveTo(0, -w * 0.4);
      c.lineTo(0, -w * 0.45);
      c.stroke();
      c.rotate(P / 6);
    }
    c.lineWidth = 12;
    c.beginPath();
    c.moveTo(0, 0);
    c.lineTo(-w * 0.16, -w * 0.16);
    c.stroke();
    c.lineWidth = 7;
    c.beginPath();
    c.moveTo(0, 0);
    c.lineTo(w * 0.12, -w * 0.3);
    c.stroke();
  }), 0, 0.5, 0.064)), { h: 0.9, two: 1 }],
  calendar: [() => add(painted([[G.box(0.7, 0.74, 0.07, 0.02), white, [0, 0.37, 0]], [G.box(0.7, 0.17, 0.08, 0.02), red, [0, 0.67, 0]], [G.t(0.04, 0.012), steel, [0.18, 0.77, 0], [0, H, 0]], [G.t(0.04, 0.012), steel, [-0.18, 0.77, 0], [0, H, 0]]]), at(say(0.6, 0.46, "٢٩\nDEC", white, "#2a2020", null), 0, 0.3, 0.042)), { h: 0.75, two: 1 }],
  money: [() => painted([...Array(5)].map((_, i) => [G.box(0.62, 0.035, 0.3, 0.01), i % 2 ? "#5fa06c" : "#86bd8c", [0, i * 0.045, 0], [0, i * 0.11, 0]])), { h: 0.22 }],
  coin: [() => painted([[G.cy(0.26, 0.26, 0.06, 32), gold, [0, 0.28, 0], [H, 0, 0]], [G.t(0.22, 0.018), "#f7d777", [0, 0.28, 0.03]], [G.s(0.09), "#f7d777", [0, 0.28, 0.02], [0, 0, 0], [1, 1, 0.3]]], metal), { h: 0.5, spin: 3 }],
  megaphone: [() => painted([[G.cy(0.08, 0.32, 0.6, 28, true), white, [0, 0.3, 0.2], [-H, 0, 0]], [G.t(0.32, 0.035), red, [0, 0.3, 0.5]], [G.cap(0.05, 0.22), red, [0, 0.1, 0]], [G.cy(0.09, 0.09, 0.14), red, [0, 0.3, -0.13], [H, 0, 0]]], { side: THREE.DoubleSide }), { h: 0.6 }],
  mic: [() => painted([[G.s(0.13), "#4a4f56", [0, 0.52, 0]], [G.t(0.125, 0.018), gold, [0, 0.46, 0], [H, 0, 0]], [G.cy(0.06, 0.045, 0.42), dark, [0, 0.22, 0]]], shiny), { h: 0.55 }],
  stethoscope: [() => painted([[G.t(0.24, 0.025, 8, 26, P), "#23405c", [0, 0.5, 0], [0, 0, P]], [G.cy(0.025, 0.025, 0.22), "#23405c", [0, 0.16, 0]], [G.cy(0.1, 0.1, 0.05, 24), steel, [0, 0.03, 0.02], [H, 0, 0]], [G.cy(0.015, 0.015, 0.26, 8), steel, [0.24, 0.62, 0]], [G.cy(0.015, 0.015, 0.26, 8), steel, [-0.24, 0.62, 0]]], shiny), { h: 0.75 }],
  thermometer: [() => painted([[G.cap(0.055, 0.62), white, [0, 0.42, 0]], [G.s(0.09), red, [0, 0.06, 0]], [G.cy(0.022, 0.022, 0.5), red, [0, 0.32, 0.045]]], shiny), { h: 0.8 }],
  mask: [() => painted([[G.s(0.3, 24, 12), "#8fc4dd", [0, 0, 0], [0, 0, 0], [1.05, 0.75, 0.5]], [G.t(0.16, 0.012, 6, 20), white, [0.34, 0, -0.05], [0, H, 0]], [G.t(0.16, 0.012, 6, 20), white, [-0.34, 0, -0.05], [0, H, 0]]]), { h: 0.4 }],
  ors: [() => add(painted([[G.box(0.52, 0.7, 0.1, 0.03), "#f2f6f8", [0, 0.35, 0]], [G.box(0.54, 0.05, 0.11, 0.015), "#3d86c0", [0, 0.69, 0]]]), at(say(0.46, 0.52, "ORS\nمحلول\nجفاف", "#2f7fc4", "#fff", "#fff"), 0, 0.34, 0.053)), { h: 0.6 }],
  medicine: [() => add(painted([[G.cy(0.2, 0.2, 0.46, 28), "#c4762c", [0, 0.23, 0]], [G.cy(0.18, 0.18, 0.14, 28), white, [0, 0.52, 0]]], shiny), at(new THREE.Mesh(G.cy(0.204, 0.204, 0.26, 28, true), mat({ color: white })), 0, 0.23, 0), at(say(0.24, 0.18, "Rx", white, red, null), 0, 0.23, 0.207)), { h: 0.6 }],
  bandage: [() => painted([[G.cap(0.1, 0.5), "#e3b48a", [0, 0.1, 0], [0, 0, H], [1, 1, 0.4]], [G.box(0.22, 0.19, 0.09, 0.02), "#f4dcc4", [0, 0.1, 0]]]), { h: 0.24 }],
  scissors: [() => painted([[G.box(0.05, 0.55, 0.02, 8e-3), steel, [0.06, 0.5, 0], [0, 0, -0.16]], [G.box(0.05, 0.55, 0.02, 8e-3), steel, [-0.06, 0.5, 0], [0, 0, 0.16]], [G.t(0.09, 0.028), red, [0.12, 0.13, 0]], [G.t(0.09, 0.028), red, [-0.12, 0.13, 0]]], shiny), { h: 0.75 }],
  shoe: [() => painted([[G.s(0.2), "#7a4c2c", [0, 0.13, 0.16], [0, 0, 0], [0.8, 0.62, 1.3]], [G.s(0.17), "#7a4c2c", [0, 0.2, -0.12], [0, 0, 0], [0.85, 0.95, 1]], [G.box(0.3, 0.05, 0.72, 0.02), dark, [0, 0.025, 0.06]]], shiny), { h: 0.36 }],
  sandal: [() => painted([[G.box(0.28, 0.06, 0.7, 0.03), "#6b3d1e", [0, 0.03, 0]], [G.t(0.13, 0.035, 8, 18, P), "#8a5a34", [0, 0.05, 0.08], [0, 0, 0]], [G.t(0.12, 0.03, 8, 18, P), "#8a5a34", [0, 0.05, -0.05], [0, 0.4, 0]]]), { h: 0.22 }],
  umbrella: [() => painted([[new THREE.SphereGeometry(0.62, 24, 10, 0, P * 2, 0, H * 0.9), "#c0342c", [0, 0.6, 0], [0, 0, 0], [1, 0.7, 1]], [G.cy(0.018, 0.018, 1.1, 8), steel, [0, 0.5, 0]], [G.t(0.07, 0.02, 6, 14, P), wood, [0.07, -0.05, 0], [0, 0, P]]], { side: THREE.DoubleSide }), { h: 1.2 }],
  gift: [() => painted([[G.box(0.56, 0.46, 0.56), "#3a78a8", [0, 0.23, 0]], [G.box(0.58, 0.47, 0.11, 0.01), gold, [0, 0.235, 0]], [G.box(0.11, 0.47, 0.58, 0.01), gold, [0, 0.235, 0]], [G.t(0.1, 0.03), gold, [0.09, 0.53, 0], [0, 0.5, 0.6]], [G.t(0.1, 0.03), gold, [-0.09, 0.53, 0], [0, -0.5, -0.6]]]), { h: 0.62, two: 1 }],
  star: [() => {
    const s = new THREE.Shape();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 ? 0.19 : 0.42, a = i * P / 5 - H;
      s[i ? "lineTo" : "moveTo"](Math.cos(a) * r, -Math.sin(a) * r);
    }
    return painted([[new THREE.ExtrudeGeometry(s, { depth: 0.1, bevelEnabled: true, bevelSize: 0.035, bevelThickness: 0.05, bevelSegments: 3 }), gold, [0, 0.45, -0.05]]], metal);
  }, { h: 0.7, spin: 2 }],
  skull: [() => painted([[G.s(0.3), "#efe6d4", [0, 0.42, 0], [0, 0, 0], [1, 0.95, 1.05]], [G.box(0.3, 0.2, 0.26, 0.06), "#efe6d4", [0, 0.14, 0.08]], [G.s(0.085), "#1d1512", [0.12, 0.4, 0.25]], [G.s(0.085), "#1d1512", [-0.12, 0.4, 0.25]], [G.cone(0.04, 0.07, 3), "#1d1512", [0, 0.28, 0.3]], ...[-1.5, -0.5, 0.5, 1.5].map((i) => [G.box(0.012, 0.1, 0.02, 3e-3), "#8a7a60", [i * 0.065, 0.1, 0.21]])]), { h: 0.6 }],
  stop: [() => add(painted([[G.cy(0.42, 0.42, 0.05, 8), "#fff", [0, 1.2, 0], [H, 0, 0]], [G.cy(0.03, 0.03, 1.1), steel, [0, 0.5, -0.02]]]), at(texP(0.74, 0.74, (c, w) => {
    c.translate(w / 2, w / 2);
    c.beginPath();
    for (let i = 0; i < 8; i++) c.lineTo(Math.cos(i * P / 4 + P / 8) * w * 0.5, Math.sin(i * P / 4 + P / 8) * w * 0.5);
    c.fillStyle = red;
    c.fill();
    c.fillStyle = "#fff";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.font = "900 84px Arial";
    c.fillText("قف", 0, -24);
    c.font = "900 50px Arial";
    c.fillText("STOP", 0, 54);
  }), 0, 1.2, 0.03)), { h: 1.6 }],
  camera: [() => painted([[G.box(0.6, 0.4, 0.24, 0.05), dark, [0, 0.2, 0]], [G.cy(0.15, 0.15, 0.2, 28), "#4a4f56", [0, 0.2, 0.2], [H, 0, 0]], [G.cy(0.12, 0.12, 0.02, 28), "#27506c", [0, 0.2, 0.31], [H, 0, 0]], [G.box(0.18, 0.08, 0.14, 0.02), dark, [0, 0.43, 0]]], shiny), { h: 0.42, two: 1 }],
  gavel: [() => painted([[G.cy(0.13, 0.13, 0.4), "#6b3a1c", [0, 0.5, 0], [0, 0, H]], [G.t(0.13, 0.02), gold, [0.12, 0.5, 0], [0, H, 0]], [G.t(0.13, 0.02), gold, [-0.12, 0.5, 0], [0, H, 0]], [G.cy(0.035, 0.03, 0.6), "#8a5a34", [0, 0.2, 0]]], shiny), { h: 0.7 }],
  scales: [() => painted([[G.cy(0.22, 0.26, 0.07), gold, [0, 0.03, 0]], [G.cy(0.03, 0.04, 1), gold, [0, 0.5, 0]], [G.cap(0.025, 0.9), gold, [0, 0.98, 0], [0, 0, H]], [G.s(0.06), gold, [0, 1.05, 0]], ...[-0.46, 0.46].flatMap((x) => [[G.cone(0.2, 0.4, 3), "#b8872a", [x, 0.76, 0], [0, 0, 0], [0.08, 1, 0.08]], [G.s(0.2, 20, 8), gold, [x, 0.55, 0], [0, 0, 0], [1, 0.3, 1]]])], metal), { h: 1.1, two: 1 }],
  laptop: [() => add(painted([[G.box(0.86, 0.04, 0.56, 0.018), "#9aa3ab", [0, 0.02, 0]], [G.box(0.86, 0.56, 0.03, 0.014), "#9aa3ab", [0, 0.3, -0.3], [-0.22, 0, 0]], [G.box(0.74, 0.01, 0.3, 4e-3), dark, [0, 0.043, -0.06]]], shiny), at(texP(0.78, 0.48, (c, w, h) => {
    c.fillStyle = "#12324a";
    c.fillRect(0, 0, w, h);
    c.strokeStyle = "#5fe0c0";
    c.lineWidth = 6;
    c.beginPath();
    for (let x = 0; x < w; x += 4) c.lineTo(x, h / 2 + Math.sin(x * 0.05) * 30 * Math.sin(x * 0.013));
    c.stroke();
  }, 512, 0 | 315, 1), 0, 0.3, -0.28, -0.22, 0, 0)), { h: 0.6, two: 1 }],
  tv: [() => add(painted([[G.box(1.3, 0.8, 0.1, 0.03), dark, [0, 0.52, 0]], [G.box(0.5, 0.05, 0.3, 0.02), dark, [0, 0.03, 0]], [G.box(0.1, 0.12, 0.06, 0.02), dark, [0, 0.1, 0]]], shiny), at(say(1.2, 0.7, "خبر عاجل\nBREAKING NEWS", "#8c1f2a", "#fff", "#fff"), 0, 0.52, 0.052)), { h: 1 }],
  battery: [() => painted([[G.cy(0.24, 0.24, 0.62, 28), "#2c2f34", [0, 0.31, 0]], [G.cy(0.242, 0.242, 0.2, 28), "#c47a34", [0, 0.55, 0]], [G.cy(0.09, 0.09, 0.06), steel, [0, 0.68, 0]], [G.box(0.14, 0.04, 0.02, 5e-3), "#fff", [0, 0.55, 0.24]], [G.box(0.04, 0.14, 0.02, 5e-3), "#fff", [0, 0.55, 0.24]], [G.box(0.2, 0.08, 0.03, 0.01), red, [0, 0.1, 0.235]]], shiny), { h: 0.8 }],
  fan: [() => painted([[G.cy(0.22, 0.26, 0.06), white, [0, 0.03, 0]], [G.cy(0.03, 0.03, 0.6), white, [0, 0.33, 0]], [G.t(0.32, 0.02), steel, [0, 0.78, 0]], ...[0, 1, 2, 3].map((i) => [G.s(0.15, 12, 8), "#4a9ac8", [Math.cos(i * H) * 0.16, 0.78 + Math.sin(i * H) * 0.16, 0], [0, 0, i * H], [1, 0.6, 0.12]])]), { h: 1.1 }],
  dallah: [() => painted([[G.lathe([[0, 0], [0.2, 0], [0.24, 0.1], [0.13, 0.34], [0.17, 0.44], [0.19, 0.5], [0.1, 0.58], [0.03, 0.72], [0, 0.76]]), gold], [G.t(0.17, 0.025, 8, 18, P), gold, [-0.2, 0.32, 0], [0, 0, H]], [G.cone(0.05, 0.34), gold, [0.27, 0.42, 0], [0, 0, -0.9]]], metal), { h: 0.75 }],
  dates: [() => painted([[G.lathe([[0, 0], [0.3, 0], [0.42, 0.1], [0.4, 0.12], [0.28, 0.03], [0, 0.03]]), gold], ...[...Array(16)].map((_, i) => [G.cap(0.05, 0.07, 4, 8), i % 3 ? "#5a2c14" : "#7a4320", [Math.cos(i * 2.4) * 0.07 * Math.sqrt(i), 0.1 + (16 - i) * 9e-3, Math.sin(i * 2.4) * 0.07 * Math.sqrt(i)], [H, i, 0]])], { roughness: 0.3 }), { h: 0.28, two: 1 }],
  tent: [() => painted([[G.cone(1, 1.1, 4), "#7a3a2a", [0, 0.55, 0], [0, P / 4, 0]], [G.cone(0.35, 0.7, 3), "#22130c", [0, 0.3, 0.52], [-0.36, 0, 0]]]), { h: 1.2 }],
  bed: [() => painted([[G.box(2, 0.16, 0.95, 0.05), steel, [0, 0.42, 0]], [G.box(1.9, 0.2, 0.88, 0.09), white, [0, 0.58, 0]], [G.box(0.45, 0.16, 0.62, 0.07), "#dfeaf0", [-0.68, 0.74, 0]], [G.box(1.1, 0.1, 0.92, 0.05), "#6fb0bf", [0.36, 0.68, 0]], [G.box(0.06, 0.6, 0.95, 0.03), "#dfe5ea", [-1, 0.7, 0]], ...[[0.85, 0.38], [0.85, -0.38], [-0.85, 0.38], [-0.85, -0.38]].map(([x, z]) => [G.cy(0.035, 0.035, 0.36), steel, [x, 0.2, z]])]), { h: 1 }],
  chair: [() => painted([[G.box(0.5, 0.07, 0.5, 0.03), "#3a78a8", [0, 0.46, 0]], [G.box(0.5, 0.52, 0.06, 0.03), "#3a78a8", [0, 0.78, -0.24], [-0.08, 0, 0]], ...[[0.2, 0.2], [-0.2, 0.2], [0.2, -0.2], [-0.2, -0.2]].map(([x, z]) => [G.cy(0.022, 0.022, 0.46, 8), steel, [x, 0.23, z]])]), { h: 1 }],
  table: [() => painted([[G.box(1.4, 0.08, 0.7, 0.03), wood, [0, 0.74, 0]], ...[[0.6, 0.27], [-0.6, 0.27], [0.6, -0.27], [-0.6, -0.27]].map(([x, z]) => [G.cy(0.04, 0.03, 0.72, 10), "#6b4226", [x, 0.36, z]])]), { h: 0.78 }],
  fire: [() => painted([[G.cy(0.05, 0.05, 0.7), "#6b4226", [0, 0.06, 0], [H, 0, 0.5]], [G.cy(0.05, 0.05, 0.7), "#6b4226", [0, 0.06, 0], [H, 0, -0.7]], [G.cone(0.24, 0.6), "#f0862a", [0, 0.42, 0]], [G.cone(0.15, 0.42), "#ffd24a", [0, 0.36, 0.06]]], { emissive: "#ff7a20", emissiveIntensity: 0.35 }), { h: 0.8 }],
  rocket: [() => painted([[G.lathe([[0, 0], [0.2, 0], [0.26, 0.4], [0.22, 0.85], [0.1, 1.12], [0, 1.24]]), white], [G.lathe([[0.18, 0.95], [0.1, 1.125], [0, 1.25]]), red], ...[0, 1, 2].map((i) => [G.box(0.05, 0.4, 0.3, 0.02), red, [Math.sin(i * 2.094) * 0.28, 0.1, Math.cos(i * 2.094) * 0.28], [0, i * 2.094, 0]]), [G.cy(0.1, 0.1, 0.04, 24), "#3d86c0", [0, 0.72, 0.22], [H, 0, 0]], [G.t(0.1, 0.025), steel, [0, 0.72, 0.23]]], shiny), { h: 1.3 }],
  diamond: [() => painted([[new THREE.CylinderGeometry(0.26, 0.42, 0.18, 8), "#bfe9f7", [0, 0.58, 0]], [new THREE.ConeGeometry(0.42, 0.5, 8), "#8fd3ec", [0, 0.24, 0], [P, 0, 0]]], { flatShading: true, roughness: 0.04, metalness: 0.75, emissive: "#2f86b4", emissiveIntensity: 0.22 }), { h: 0.7, spin: 1.5 }],
  brain: [() => painted([...Array(26)].map((_, i) => {
    const a = i * 2.4, y = 1 - i / 13, r = Math.sqrt(Math.max(0.02, 1 - y * y));
    return [G.t(0.13, 0.06, 8, 14, 4.5), i % 2 ? "#e2a0a0" : "#d68f92", [Math.cos(a) * r * 0.3, 0.35 + y * 0.22, Math.sin(a) * r * 0.36], [a, y * 2, a * 1.7]];
  }).concat([[G.s(0.33), "#c97f84", [0, 0.35, 0], [0, 0, 0], [1, 0.8, 1.2]], [G.cy(0.07, 0.05, 0.24), "#d9a0a0", [0, 0.04, -0.1]]]), { roughness: 0.4 }), { h: 0.7, two: 1 }],
  kidney: [() => painted([[G.t(0.2, 0.19, 16, 26, 3.5), "#9c3a34", [0, 0.35, 0], [0, 0, -1.75], [1, 1.15, 0.8]], [G.cy(0.035, 0.035, 0.4), "#e0c26a", [-0.28, 0.15, 0], [0, 0, -0.4]], [G.cy(0.035, 0.035, 0.26), "#c0342c", [-0.28, 0.42, 0], [0, 0, H]], [G.cy(0.035, 0.035, 0.26), "#3a62a8", [-0.28, 0.34, 0], [0, 0, H]]], shiny), { h: 0.75 }],
  liver: [() => painted([[G.s(0.5, 28, 16), "#8a2f24", [0.1, 0.3, 0], [0, 0, 0.15], [1.25, 0.55, 0.6]], [G.s(0.3), "#7d2a20", [-0.45, 0.32, 0.02], [0, 0, 0.3], [1.2, 0.55, 0.7]], [G.s(0.11), "#5d8a3a", [0.2, 0.1, 0.22], [0, 0, 0], [0.8, 1.2, 0.8]]], shiny), { h: 0.6, two: 1 }],
  dna: [() => painted([...Array(18)].flatMap((_, i) => {
    const a = i * 0.55, y = i * 0.062;
    return [[G.s(0.06, 10, 8), "#2f7fc4", [Math.cos(a) * 0.2, y, Math.sin(a) * 0.2]], [G.s(0.06, 10, 8), "#d2503a", [-Math.cos(a) * 0.2, y, -Math.sin(a) * 0.2]], [G.cy(0.018, 0.018, 0.4, 6), "#e8d9b8", [0, y, 0], [0, -a, H]]];
  }), shiny), { h: 1, spin: 1.6 }],
  antibody: [() => painted([[G.cap(0.06, 0.4), "#3d86c0", [0, 0.25, 0]], [G.cap(0.06, 0.36), "#3d86c0", [0.17, 0.62, 0], [0, 0, -0.75]], [G.cap(0.06, 0.36), "#3d86c0", [-0.17, 0.62, 0], [0, 0, 0.75]], [G.cap(0.045, 0.2), "#f2b632", [0.33, 0.66, 0.02], [0, 0, -0.75]], [G.cap(0.045, 0.2), "#f2b632", [-0.33, 0.66, 0.02], [0, 0, 0.75]]], shiny), { h: 0.85 }],
  bone: [() => painted([[G.cy(0.06, 0.06, 0.5), "#f0e6d2", [0, 0.35, 0]], ...[[0.06, 0.62], [-0.06, 0.62], [0.06, 0.08], [-0.06, 0.08]].map(([x, y]) => [G.s(0.085), "#f0e6d2", [x, y, 0]])]), { h: 0.6 }],
  duck: [() => painted([[G.s(0.28), "#f4c62e", [0, 0.22, 0], [0, 0, 0], [1, 0.8, 1.2]], [G.s(0.18), "#f4c62e", [0, 0.52, 0.14]], [G.s(0.07), "#e8792a", [0, 0.49, 0.33], [0, 0, 0], [1.2, 0.5, 1]], [G.s(0.025), "#111", [0.075, 0.57, 0.28]], [G.s(0.025), "#111", [-0.075, 0.57, 0.28]]], shiny), { h: 0.5 }],
  door: [() => painted([[G.box(1.1, 2.2, 0.1, 0.02), "#7a4a2a", [0, 1.1, 0]], [G.box(0.8, 0.8, 0.04, 0.02), "#8f5a35", [0, 1.6, 0.05]], [G.box(0.8, 0.8, 0.04, 0.02), "#8f5a35", [0, 0.6, 0.05]], [G.s(0.05), gold, [0.42, 1.05, 0.1]]]), { h: 2.2 }],
  wall: [() => {
    const p = [];
    for (let y = 0; y < 7; y++) for (let x = 0; x < 5; x++) p.push([G.box(0.4, 0.19, 0.22, 0.03), ["#a84a32", "#b5553a", "#984028"][(x * 7 + y * 3) % 3], [(x - 2) * 0.42 + (y % 2 ? 0.1 : -0.1), 0.1 + y * 0.21, 0]]);
    return painted(p);
  }, { h: 1.5 }],
  mosquito: [() => painted([[G.s(0.1), "#4a3a30", [0, 0.3, 0.1]], [G.cap(0.06, 0.3), "#6a4a3a", [0, 0.26, -0.18], [H, 0, 0]], [G.cy(0.01, 4e-3, 0.3, 6), dark, [0, 0.2, 0.3], [1.1, 0, 0]], [G.s(0.045), "#c0342c", [0.06, 0.34, 0.17]], [G.s(0.045), "#c0342c", [-0.06, 0.34, 0.17]], [G.s(0.2, 10, 6), "#dfeaf0", [0.2, 0.42, -0.05], [0, 0, 0.5], [1, 0.06, 0.4]], [G.s(0.2, 10, 6), "#dfeaf0", [-0.2, 0.42, -0.05], [0, 0, -0.5], [1, 0.06, 0.4]]]), { h: 0.5 }],
  car: [() => painted([[G.box(1.7, 0.4, 0.8, 0.14), "#c0342c", [0, 0.38, 0]], [G.box(0.95, 0.38, 0.7, 0.14), "#c0342c", [-0.05, 0.7, 0]], [G.box(0.86, 0.26, 0.72, 0.05), "#22384c", [-0.05, 0.72, 0]], ...[[0.5, 0.38], [0.5, -0.38], [-0.5, 0.38], [-0.5, -0.38]].map(([x, z]) => [G.cy(0.18, 0.18, 0.12, 20), dark, [x, 0.18, z], [H, 0, 0]]), [G.s(0.07), "#fff2c0", [0.84, 0.42, 0.25]], [G.s(0.07), "#fff2c0", [0.84, 0.42, -0.25]]], shiny), { h: 0.9 }],
  podium: [() => painted([[G.cy(0.6, 0.7, 0.3, 40), "#c9cfd4", [0, 0.15, 0]], [G.t(0.6, 0.04, 10, 40), gold, [0, 0.3, 0], [H, 0, 0]]], shiny), { h: 0.34 }]
};
function liquidCone(c) {
  return painted([[G.lathe([[0, 0.02], [0.28, 0.02], [0.3, 0.05], [0.17, 0.3], [0, 0.3]]), c]], { roughness: 0.15 });
}
const ALIAS = { ricebowl: "rice", plate: "kabsa", food: "kabsa", chicken: "chicken_leg", bottle: "water", cola: "can", coffee: "cup", tea: "cup", tissue: "toilet_paper", ticket_plane: "ticket", bag: "suitcase", luggage: "suitcase", drug: "medicine", antibiotic: "pill", pill_doxy: "pill", vaccine: "syringe", needle: "syringe", injection: "syringe", slipper: "sandal", microphone: "mic", sign: "stop", cash: "money", bricks: "brick", magnifying_glass: "magnifier", loudspeaker: "megaphone", bowl: "rice", cane: "umbrella", tnt: "bomb", plaster: "bandage", broom: "magnifier", sweets: "cake", test_tube: "testtube", tube: "testtube", campfire: "fire", passport_plane: "plane", salad: "rice", exam: "calendar", computer: "laptop" };
const CPK = { C: ["#4a4f57", 0.34], H: ["#f4f1ea", 0.22], N: ["#3f6fe0", 0.36], O: ["#e0382f", 0.36], S: ["#f2c230", 0.44], P: ["#f08a2c", 0.46], Cl: ["#45b84a", 0.44], Br: ["#a8452c", 0.5], F: ["#7fe0c8", 0.34] };
function molecule({ a, b }) {
  const V = a.map((x) => new THREE.Vector3(x[1], x[2], x[3])), parts = a.map((x, i) => [G.s(CPK[x[0]][1], 18, 12), CPK[x[0]][0], V[i].toArray()]), up = new THREE.Vector3(0, 1, 0), z = new THREE.Vector3(0, 0, 1);
  for (const [i, j, n] of b) {
    const d = V[j].clone().sub(V[i]), L = d.length(), m = V[i].clone().add(V[j]).multiplyScalar(0.5), e = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(up, d.clone().normalize())), s = d.clone().cross(z).normalize().multiplyScalar(0.13);
    for (let k = 0; k < n; k++) parts.push([G.cy(n > 1 ? 0.07 : 0.1, n > 1 ? 0.07 : 0.1, L, 8), "#c9c4b8", m.clone().addScaledVector(s, 2 * k - (n - 1)).toArray(), [e.x, e.y, e.z]]);
  }
  const f = V.map((v, i) => [i, v.length() - (a[i][0] === "H" ? -99 : a[i][0] === "C" ? 0 : 1)]).sort((x, y) => x[1] - y[1])[0][0], r = CPK[a[f][0]][1], c = V[f];
  parts.push([G.s(r * 1.75, 22, 16), CPK[a[f][0]][0], c.toArray()]);
  for (const s of [1, -1]) parts.push([G.s(r * 0.56), "#fffdf6", [c.x + s * r * 0.62, c.y + r * 0.4, c.z + r * 1.4]], [G.s(r * 0.3), "#14100e", [c.x + s * r * 0.62, c.y + r * 0.4, c.z + r * 1.8]]);
  return painted(parts, { roughness: 0.32 });
}
export const PROP_IDS = Object.keys(LIB), PROP_ALIAS = ALIAS;
export async function makeProp(id, reg = null) {
  reg ||= await json("m/models.json");
  const g = new THREE.Group();
  g.name = id;
  let inner, o = {}, anims = null;
  const e = reg?.[id];
  if (e?.file) {
    const m = await glb("m/" + e.file);
    if (m) {
      inner = m.scene;
      o = { h: { iv_drip: 1.9, toilet: 1.05, intestine_wall: 1.6, podium_ok: 1.5, podium_no: 1.5, podium_quiz: 1.5, ribosome60: 0.9, toxin_ab5: 0.9, passport_plane: 0.8, egg_chicken: 0.8 }[id] || LIB[ALIAS[id] || id]?.[1].h || 0.8, two: LIB[ALIAS[id] || id]?.[1].two };
      anims = m.animations;
      inner.traverse((x) => {
        if (x.isMesh) {
          x.castShadow = true;
          x.frustumCulled = false;
        }
      });
    }
  }
  if (id.startsWith("mol:")) {
    const M = (await json("d/mol3d.json"))?.[id.slice(4)];
    if (M) {
      inner = molecule(M);
      o = { h: 0.8, two: 1 };
    }
  }
  if (!inner) {
    const L = LIB[id] || LIB[ALIAS[id]];
    if (L) {
      inner = L[0]();
      o = L[1];
    } else {
      console.warn("stage: unknown prop", id);
      inner = add(painted([[G.box(0.7, 0.7, 0.7, 0.06), "#b98a54", [0, 0.35, 0]]]), at(say(0.56, 0.56, String(id).replace(/_/g, "\n"), "#f4e6c8", "#4a2c14", "#8a5a2c"), 0, 0.35, 0.355));
      o = { h: 0.7, two: 1 };
    }
  }
  const b = new THREE.Box3().setFromObject(inner, true), s = b.getSize(new THREE.Vector3()), k = (o.h || 0.7) / Math.max(s.y, s.x * 0.5, 0.01);
  const w = new THREE.Group();
  w.add(inner);
  w.scale.setScalar(k);
  w.position.set(-(b.min.x + b.max.x) / 2 * k, -b.min.y * k, -(b.min.z + b.max.z) / 2 * k);
  g.add(w);
  if (anims?.length) {
    const mx = new THREE.AnimationMixer(inner);
    mx.clipAction(anims.find((a) => a.name === "idle") || anims[0]).play();
    g.userData.mixer = mx;
  } else if (inner.userData.tick) g.userData.mixer = { update: inner.userData.tick };
  g.traverse((x) => {
    if (x.isMesh && !x.material.transparent) x.castShadow = true;
  });
  g.userData.h = s.y * k;
  g.userData.w = s.x * k;
  g.userData.two = !!o.two;
  g.userData.spin = o.spin || 0;
  g.userData.hs = Math.min(1, (o.two ? 0.66 : 0.54) / Math.max(0.3, g.userData.h));
  g.userData.grip = -g.userData.h * g.userData.hs * (o.two ? 0.12 : 0.3);
  return g;
}
