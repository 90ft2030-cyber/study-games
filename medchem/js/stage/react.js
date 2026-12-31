import { THREE, clamp, lerp, rnd, ease, painted, G, canvasTex, disposeTree, mat, glb, json } from "./core.js";
import { Show } from "./show.js";
import { Plate, fitText } from "./fx.js";
import { Person } from "./people.js";
import { Beast } from "./actors.js";
import { makeProp } from "./props.js";
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), P = Math.PI;
const sound = import("../audio.js").then((m) => m.Sound, () => null), sfx = (n) => sound.then((s) => {
  try {
    s?.sfx?.(n);
  } catch {
  }
});
class K {
  constructor(S, word, ok) {
    this.S = S;
    this.fx = S.fx;
    this.tw = S.tw;
    this.word = word;
    this.ok = ok;
  }
  add(o) {
    this.S.scene.add(o);
    return o;
  }
  async man(n = "saud", x = 0, z = 0) {
    const p = await Person.load(n);
    if (this.S.dead) return p;
    p.root.position.set(x, 0, z);
    this.add(p.root);
    p.gaze = V(0, 1.4, 6);
    p.gazeAt = p.gaze;
    this.S.ups.add((dt) => p.update(dt));
    return p;
  }
  async beast(n, x = 0, z = 0, h) {
    const b = await Beast.load(n, h);
    b.root.position.set(x, 0, z);
    this.add(b.root);
    b.gazeAt = V(0, 1.2, 6);
    this.S.ups.add((dt) => {
      b.update(dt);
    });
    return b;
  }
  async prop(n, h, x = 0, y = 0, z = 0) {
    const o = await makeProp(n, {});
    if (h) o.scale.setScalar(h / o.userData.h);
    o.position.set(x, y, z);
    return this.add(o);
  }
  shot(y, hh, hw, o = {}) {
    this.S.dir.set({ c: V(0, y, 0), hh, hw, pitch: 0.04, move: "push", ...o });
  }
  to(d, f, e, w) {
    return this.tw.to(d, f, e, w);
  }
  wait(s) {
    return this.tw.wait(s);
  }
  shake(a = 0.5) {
    this.fx.shake = a;
  }
  /** drop something on a head: fall, impact, squash */
  async drop(o, topY, t = 0.3, from = 5) {
    await this.to(t, (k) => {
      o.position.y = lerp(from, topY, k);
    }, (x) => x * x);
  }
}
const screen = (w, h, draw, tw = 512) => {
  const t = canvasTex(tw, Math.round(tw * h / w), draw);
  const g = new THREE.Group();
  g.add(new THREE.Mesh(G.box(w * 1.02, h * 1.02, 0.06, 0.03), mat({ color: "#dfe5ea", roughness: 0.4 })), new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, toneMapped: false })));
  g.children[1].position.z = 0.034;
  return g;
};
export const NO = {
  async anvil(k) {
    const p = await k.man();
    k.shot(1, 1.15, 0.9);
    p.setAct("wave");
    const a = await k.prop("anvil", 0.75, 0, 5);
    await k.wait(0.22);
    p.setAct("shock");
    p.gaze.set(0, 5, 1);
    await k.drop(a, p.height - 0.12);
    sfx("anvil");
    k.shake(0.7);
    p.setAct("shock");
    p.sq.to = 0.34;
    p.sq.x = 0.4;
    p.sq.c = 18;
    k.fx.play("stars", V(0, 1, 0.4));
    k.fx.play("dust", V(0, 0.1, 0.2));
    await k.to(0.8, (_, u) => {
      a.position.y = p.height * p.sq.x - 0.06;
      a.rotation.z = Math.sin(u * 20) * 0.06 * (1 - u);
    });
  },
  async wall(k) {
    const w = await k.prop("wall", 2, 0.75, 0, 0), p = await k.man("saud", -2.6);
    k.shot(1, 1.15, 1);
    w.rotation.y = -0.75;
    p.setAct("run");
    p.yaw = p.yawT = 1.35;
    await k.to(0.5, (u) => {
      p.root.position.x = lerp(-2.6, 0.05, u);
    }, (x) => x);
    sfx("crash");
    k.shake(0.7);
    p.setAct("shock");
    p.sq.kick(-6);
    k.fx.play("stars", p.headPos());
    k.fx.play("dust", V(0.2, 1, 0.3));
    await k.wait(0.25);
    p.yawT = -0.3;
    p.setAct("faint");
    await k.to(0.5, (u) => {
      w.rotation.z = u * 0.12;
    }, ease.elastic);
  },
  async donkey(k) {
    const b = await k.beast("donkey", 0, 0, 1.9);
    k.shot(1.25, 0.9, 0.72);
    b.root.position.y = -2.4;
    sfx("donkey");
    const g = await k.prop("book", 0.5, 0.62, 0.35, 0.75);
    g.rotation.set(-0.3, -0.4, 0.2);
    await k.to(0.3, (u) => {
      b.root.position.y = lerp(-2.4, 0, u);
    }, ease.back);
    b.setAct("laugh");
    b.sq.kick(4);
    k.fx.play("question", V(0, 2.1, 0.3));
    k.shake(0.3);
    b.speaking = true;
    await k.to(1.1, (_, u) => {
      b.amp = 0.5 + 0.5 * Math.sin(u * 30);
    });
  },
  async chicken(k) {
    const [p, e, ...L] = await Promise.all([k.man(), k.prop("egg", 0.35, 0, 4), ...[0, 1, 2].map(() => k.beast("chicken", 0, 0, 0.8))]);
    k.shot(0.95, 1.1, 1.1);
    p.setAct("panic");
    sfx("chicken");
    L.forEach((b) => b.setAct("panic"));
    k.S.ups.add((dt, t) => L.forEach((b, i) => {
      const a = t * 5 + i * 2.1;
      b.root.position.set(Math.cos(a) * 1.05, 0, Math.sin(a) * 0.7 + 0.1);
      b.yaw = b.yawT = -a;
    }));
    await k.wait(0.5);
    await k.drop(e, p.height - 0.05, 0.25, 4);
    sfx("splash");
    k.fx.burst(k.fx.n, 24, V(0, p.height, 0.2), { v: 2.4, s: 0.16, cell: "drop", c: ["#f6c63a", "#fff6e0"], life: 0.9, g: 8 });
    e.visible = false;
    p.setAct("shock");
    await k.wait(0.6);
  },
  async sheep(k) {
    const [p, ...L] = await Promise.all([k.man("saud", 0, -0.9), ...[0, 1, 2].map((i) => k.beast("sheep", -3, 0.2 - i * 0.35, 1.05))]);
    k.shot(1, 1.1, 1.15);
    sfx("sheep");
    p.setAct("sleep");
    const t0 = k.S.t;
    L.forEach((b) => b.setAct("run"));
    k.S.ups.add((dt, t) => L.forEach((b, i) => {
      const u = clamp((t - t0 - i * 0.28) / 0.95);
      b.root.position.x = lerp(-2.6, 2.6, u);
      b.root.position.y = Math.abs(Math.sin(u * P * 2)) * 0.75;
      b.yaw = b.yawT = 1.2;
    }));
    for (let i = 0; i < 3; i++) k.fx.burst(k.fx.n, 3, V(0.35, 1.8, -0.6), { v: 0.5, s: 0.3, cell: "bubble", c: "#ffffff", life: 1.2, vy: 0.7, stagger: 0.8 });
    await k.wait(1.5);
  },
  async cow(k) {
    const [p, c] = await Promise.all([k.man(), k.beast("cow", 0, 0.05, 1.5)]);
    k.shot(0.95, 1.15, 1);
    p.setAct("point");
    c.root.position.y = 5;
    sfx("cow");
    await k.wait(0.25);
    p.setAct("shock");
    await k.to(0.32, (u) => {
      c.root.position.y = lerp(5, 0.28, u);
    }, (x) => x * x);
    p.root.visible = false;
    c.sq.kick(-10);
    k.shake(0.8);
    sfx("crash");
    k.fx.play("dust", V(0, 0.2, 0.4));
    k.fx.play("stars", V(0, 0.7, 0.8));
    const h = await k.prop("sandal", 0.2, 0.7, 0.05, 0.6);
    h.rotation.y = 1;
    c.setAct("laugh");
    await k.wait(0.9);
  },
  async bull(k) {
    const [p, b] = await Promise.all([k.man("saud", 0.35), k.beast("bull", -3.4, 0, 1.6)]);
    k.shot(1, 1.15, 1.15);
    p.setAct("dance");
    b.setAct("run");
    b.yaw = b.yawT = P / 2;
    sfx("cow");
    await k.to(0.5, (u) => {
      b.root.position.x = lerp(-3.4, -0.55, u);
    }, (x) => x);
    sfx("boing");
    k.shake(0.6);
    k.fx.play("stars", p.headPos());
    p.setAct("shock");
    await k.to(0.7, (_, u) => {
      p.root.position.set(0.35 + u * 2.6, Math.sin(u * P * 0.8) * 2.2, u * 0.5);
      p.root.rotation.z = -u * 7;
      b.root.position.x = lerp(-0.55, 0.3, u);
    });
    b.setAct("laugh");
    await k.wait(0.4);
  },
  async lift(k) {
    const p = await k.man("saud", 0, -0.6);
    k.shot(1.1, 1.15, 0.95);
    p.setEmo("sleepy");
    p.pose2("shrug", "shrug");
    const mk = (s2) => painted([[G.box(1.15, 2.5, 0.09, 0.02), "#b8c0c6", [s2 * 0.575, 1.25, 0]], [G.box(0.95, 2.2, 0.1, 0.02), "#a2abb2", [s2 * 0.575, 1.25, 0.01]]], { metalness: 0.55, roughness: 0.3 }), a = k.add(mk(-1)), b = k.add(mk(1));
    k.add(painted([[G.box(3, 0.3, 0.3, 0.05), "#6a7278", [0, 2.7, -0.05]], [G.box(0.3, 2.9, 0.3, 0.05), "#6a7278", [-1.35, 1.4, -0.05]], [G.box(0.3, 2.9, 0.3, 0.05), "#6a7278", [1.35, 1.4, -0.05]], [G.box(3, 3, 0.1, 0.02), "#d8c8a8", [0, 1.4, -1.4]]], { metalness: 0.3, roughness: 0.4 }));
    const s = screen(1.1, 0.26, (c, w, h) => {
      c.fillStyle = "#1c1010";
      c.fillRect(0, 0, w, h);
      c.fillStyle = "#ff5a3a";
      c.textAlign = "center";
      c.textBaseline = "middle";
      fitText(c, "مقفل ✕ CLOSED", w * 0.9, 70);
      c.fillText("مقفل ✕ CLOSED", w / 2, h / 2);
    });
    s.position.set(0, 2.7, 0.15);
    k.add(s);
    const set = (u) => {
      a.position.x = -1.15 * (1 - u);
      b.position.x = 1.15 * (1 - u);
    };
    set(0);
    await k.wait(0.25);
    sfx("slide");
    await k.to(0.5, (u) => set(u * 0.8), ease.in);
    sfx("anvil");
    k.shake(0.4);
    p.setAct("shock");
    await k.to(0.15, (u) => set(0.8 - u * 0.12));
    await k.wait(0.25);
    await k.to(0.3, (u) => set(0.68 + u * 0.32), ease.in);
    sfx("crash");
    k.shake(0.5);
    k.fx.play("dust", V(0, 0.2, 0.3));
    await k.wait(0.3);
  },
  async can(k) {
    const [c, foot] = await Promise.all([k.prop("can", 1.5), k.prop("shoe", 1.1, 0, 4, 0)]);
    k.shot(0.8, 0.95, 0.8);
    const e = painted([[G.s(0.17), "#fff", [0.2, 0.95, 0.56]], [G.s(0.17), "#fff", [-0.2, 0.95, 0.56]], [G.s(0.08), "#111", [0.17, 0.93, 0.7]], [G.s(0.08), "#111", [-0.23, 0.97, 0.7]], [G.t(0.13, 0.035, 8, 16, P), "#3a1010", [0, 0.52, 0.6]]], { roughness: 0.2 });
    e.scale.setScalar(1 / c.scale.x);
    c.add(e);
    await k.to(0.35, (_, u) => {
      c.rotation.y = Math.sin(u * 12) * 0.2;
    });
    await k.drop(foot, 1.5, 0.25, 4);
    sfx("crash");
    k.shake(0.7);
    const s0 = c.scale.x;
    await k.to(0.12, (u) => {
      c.scale.set(s0 * (1 + u * 0.5), s0 * (1 - u * 0.72), s0 * (1 + u * 0.5));
      foot.position.y = lerp(1.5, 0.4, u);
    });
    k.fx.play("sparks", V(0, 0.3, 0.5));
    k.fx.play("stars", V(0, 0.7, 0.5));
    await k.to(0.6, (u) => {
      foot.position.y = lerp(0.4, 3, u);
      c.rotation.z = Math.sin(u * 14) * 0.12 * (1 - u);
    }, ease.io, 0.15);
  },
  async bucket(k) {
    const [p, b] = await Promise.all([k.man(), k.prop("bucket", 0.95, 0, 5)]);
    k.shot(1.05, 1.2, 0.85);
    p.setAct("wave");
    b.rotation.x = P;
    await k.wait(0.2);
    await k.drop(b, p.height + 0.28, 0.3);
    sfx("anvil");
    p.sq.kick(-8);
    k.shake(0.5);
    k.fx.play("splash", V(0, 1.7, 0.3));
    p.setAct("panic");
    k.S.ups.add((dt, t) => {
      const h = p.headPos(V());
      b.position.set(h.x, h.y + 0.62, h.z);
      b.rotation.z = Math.sin(t * 17) * 0.16;
    });
    await k.to(1.1, (_, u) => {
      p.root.position.x = Math.sin(u * 12) * 0.35;
    });
  },
  async cone(k) {
    const [p, b] = await Promise.all([k.man(), k.prop("cone", 0.95, 0, 5)]);
    k.shot(1.25, 1.4, 0.85);
    p.setAct("think");
    await k.wait(0.2);
    await k.drop(b, p.height - 0.1, 0.3);
    sfx("boing");
    p.sq.kick(-7);
    k.shake(0.4);
    p.setAct("sad");
    p.setEmo("sleepy");
    k.fx.play("stars", V(0, 1.7, 0.4));
    k.S.ups.add((dt, t) => {
      const h = p.headPos(V());
      b.position.set(h.x, h.y + 0.24, h.z);
      b.rotation.z = Math.sin(t * 6) * 0.12;
      b.rotation.y += dt * 2;
    });
    await k.wait(1);
  },
  async battery(k) {
    k.shot(0.85, 1, 0.8);
    const b = await k.prop("battery", 1.7);
    const C = ["#d2382c", "#e8842c", "#e8c23c", "#5fae4c"], bars = C.map((c, i) => k.add(painted([[G.box(0.56, 0.19, 0.07, 0.03), c, [0, 0.3 + i * 0.24, 0.56]]], { emissive: c, emissiveIntensity: 0.4 })));
    for (let i = 3; i >= 0; i--) {
      await k.wait(0.15);
      bars[i].visible = false;
      sfx("tick");
      b.scale.multiplyScalar(0.97);
    }
    sfx("slide");
    k.fx.play("sparks", V(0, 1.5, 0.4));
    k.fx.play("smoke", V(0, 1.6, 0.2));
    k.shake(0.3);
    await k.to(0.7, (u) => {
      b.rotation.z = -u * P / 2;
      b.position.set(-0.8 * u, 0.45 * u, 0);
    }, ease.bounce);
  },
  async error(k) {
    k.shot(1.1, 1.05, 0.85);
    const mk = (t, s) => screen(1.5, 0.82, (c, w, h) => {
      c.fillStyle = "#ece9e2";
      c.fillRect(0, 0, w, h);
      c.fillStyle = "#b3282a";
      c.fillRect(0, 0, w, 46);
      c.fillStyle = "#fff";
      c.font = "700 26px system-ui,Arial";
      c.fillText("✕", w - 36, 32);
      c.direction = "rtl";
      c.textAlign = "right";
      c.fillText("خطأ في الدماغ", w - 60, 32);
      c.fillStyle = "#c8322e";
      c.beginPath();
      c.arc(76, 130, 40, 0, 7);
      c.fill();
      c.fillStyle = "#fff";
      c.font = "900 58px Arial";
      c.textAlign = "center";
      c.fillText("✕", 76, 150);
      c.fillStyle = "#2a2020";
      fitText(c, t, w * 0.66, 40);
      c.fillText(t, w * 0.6, 118);
      c.font = "600 24px system-ui,Arial";
      c.fillText(s, w * 0.6, 160);
      c.fillStyle = "#d2cdc2";
      c.fillRect(w / 2 - 70, h - 62, 140, 42);
      c.fillStyle = "#2a2020";
      c.font = "700 24px system-ui,Arial";
      c.fillText("موافق", w / 2, h - 33);
    });
    const L = [];
    for (let i = 0; i < 7; i++) {
      const s = mk(i === 6 ? k.word || "المخ لا يستجيب" : "المخ لا يستجيب", "Brain.exe has stopped");
      s.position.set(-0.62 + i * 0.13, 1.75 - i * 0.19, -0.7 + i * 0.16);
      s.scale.setScalar(1e-3);
      k.add(s);
      L.push(s);
    }
    for (const s of L) {
      sfx("no");
      k.to(0.2, (u) => s.scale.setScalar(Math.max(1e-3, u)), ease.back);
      await k.wait(0.12);
    }
    k.shake(0.4);
    await k.to(0.7, (_, u) => L.forEach((s, i) => {
      s.rotation.z = Math.sin(u * 14 + i) * 0.05;
    }));
  },
  async lock(k) {
    const [p, l, y] = await Promise.all([k.man(), k.prop("lock", 1.5, 0, 5, 0.25), k.prop("key", 0.5, 1, 1.8, 0.8)]);
    k.shot(1.1, 1.1, 0.85);
    p.setAct("idle");
    p.setEmo("smug");
    await k.wait(0.25);
    await k.drop(l, 0, 0.3);
    sfx("anvil");
    p.sq.kick(-6);
    k.shake(0.6);
    p.setAct("panic");
    k.fx.play("sparks", V(0, 1.1, 0.7));
    await k.to(1, (_, u) => {
      l.rotation.z = Math.sin(u * 34) * 0.07;
      y.position.set(1 + u * 1.2, 1.7 + Math.sin(u * 14) * 0.15, 0.8);
      y.rotation.z = u * 8;
    });
  },
  async bomb(k) {
    const [p, b] = await Promise.all([k.man(), makeProp("bomb", {})]);
    k.shot(1, 1.15, 0.95);
    p.hold(b);
    p.setAct("think");
    sfx("alarm");
    k.fx.play("sparks", V(0, 1.4, 0.8));
    await k.wait(0.55);
    p.drop();
    b.visible = false;
    k.fx.play("explosion", V(0, 1, 0.5));
    sfx("crash");
    p.meshes.forEach((m) => {
      m.material.color.set("#3a322e");
    });
    p.setAct("shock");
    p.sq.kick(-6);
    await k.wait(0.35);
    k.fx.play("smoke", V(0, 1.9, 0.1));
    await k.wait(0.3);
    p.setAct("faint");
    await k.wait(0.5);
  },
  async phone(k) {
    k.shot(1, 1.1, 0.85);
    const g = k.add(new THREE.Group());
    const f = await makeProp("phone", {});
    f.scale.setScalar(1.9 / f.userData.h);
    g.add(f);
    const s = screen(0.8, 1.62, (c, w) => {
      const h = c.canvas.height;
      c.fillStyle = "#14202c";
      c.fillRect(0, 0, w, h);
      c.fillStyle = "#e8eef2";
      c.textAlign = "center";
      for (let i = 0; i < 4; i++) {
        c.globalAlpha = 0.25;
        c.fillRect(w * 0.28 + i * 60, 330 - i * 50, 40, 60 + i * 50);
      }
      c.globalAlpha = 1;
      c.strokeStyle = "#ff5a4a";
      c.lineWidth = 20;
      c.beginPath();
      c.moveTo(w * 0.2, 420);
      c.lineTo(w * 0.8, 130);
      c.stroke();
      fitText(c, "خارج التغطية", w * 0.86, 80);
      c.fillText("خارج التغطية", w / 2, 560);
      c.font = "600 44px system-ui,Arial";
      c.fillText("No Service", w / 2, 640);
      c.fillText("مخك مقفل حاليًا", w / 2, 760);
    });
    s.position.set(0, 0.96, 0.08);
    g.add(s);
    sfx("no");
    await k.to(1.5, (_, u) => {
      g.rotation.z = Math.sin(u * 60) * 0.05 * (Math.sin(u * 12) > 0 ? 1 : 0);
      g.rotation.y = Math.sin(u * 5) * 0.3;
    });
  },
  async fuse(k) {
    const p = await k.man();
    k.shot(1, 1.15, 0.9);
    p.setAct("dance");
    await k.wait(0.35);
    k.fx.play("lightning", V(0, 1.6, 0.1));
    sfx("thunder");
    p.setAct("panic");
    p.meshes.forEach((m) => m.material.emissive.set("#7ab8ff"));
    await k.to(0.5, (_, u) => {
      const f = (u * 16 | 0) % 2;
      p.meshes.forEach((m) => {
        m.material.emissiveIntensity = f * 0.9;
      });
      p.root.position.x = (f - 0.5) * 0.07;
    });
    p.meshes.forEach((m) => {
      m.material.emissiveIntensity = 0;
      m.material.color.set("#5a4c44");
    });
    k.fx.play("smoke", V(0, 1.8, 0.1));
    p.setAct("faint");
    await k.wait(0.7);
  },
  async dune(k) {
    k.add(painted([[G.s(1.7, 40, 16), "#d9b06a", [0.2, -0.12, -0.5], [0, 0, 0], [1.25, 0.42, 0.8]], [G.s(1.1, 32, 12), "#e2bd7a", [-1.1, -0.1, 0.2], [0, 0, 0], [1.2, 0.3, 0.8]]], { roughness: 1 }));
    const p = await k.man("saud", -2.4, 0.1);
    k.shot(1.1, 1.25, 1.05);
    p.setAct("run");
    p.yaw = p.yawT = 1.4;
    await k.to(0.4, (u) => {
      p.root.position.set(lerp(-2.4, -0.4, u), u * 0.6, 0.3);
    }, (x) => x);
    sfx("boing");
    p.setAct("shock");
    await k.to(0.4, (u) => {
      p.root.position.set(lerp(-0.4, 0.15, u), lerp(0.6, 2.05, u) + Math.sin(u * P) * 0.7, 0.35);
      p.root.rotation.z = -u * P;
    }, (x) => x);
    sfx("crash");
    k.shake(0.6);
    k.fx.play("dust", V(0.15, 0.7, 0.6));
    p.clip("Run", 0.1, { speed: 2 });
    p.act = "panic";
    await k.to(1, (_, u) => {
      p.root.rotation.z = -P + Math.sin(u * 24) * 0.09;
      p.root.position.y = 2.05 - u * 0.12;
    });
  }
};
export const YES = {
  async trophy(k) {
    const [p, t] = await Promise.all([k.man(), k.prop("trophy", 0.9, 0, 4, 0.1)]);
    k.shot(1.4, 1.5, 0.95);
    p.setAct("cheer");
    await k.to(0.45, (u) => {
      t.position.y = lerp(4, 1.95, u);
    }, ease.bounce);
    k.fx.play("gold", V(0, 1, 0.2));
    k.fx.play("sparkle", V(0, 2.2, 0.3));
    k.S.ups.add((dt) => {
      t.rotation.y += dt * 4;
    });
    sfx("win");
    await k.wait(0.3);
    k.fx.play("confetti", V(0, 1, 0.2));
    await k.wait(0.6);
  },
  async fireworks(k) {
    const p = await k.man();
    k.shot(1.35, 1.45, 1);
    p.setAct("jump");
    for (let i = 0; i < 7; i++) {
      sfx("firework");
      k.fx.play("firework", V(rnd(-1, 1), rnd(1.8, 2.8), -0.6));
      await k.wait(0.2);
    }
  },
  async lion(k) {
    const [b, c] = await Promise.all([k.beast("lion", 0, 0, 1.9), k.prop("crown", 0.5, 0, 4, 0)]);
    k.shot(1.25, 1.05, 0.8, { move: "crash" });
    sfx("lion");
    b.setAct("roar");
    k.fx.play("zoomlines", V());
    k.shake(0.6);
    let y = 4;
    k.S.ups.add(() => {
      const h = b.headPos(V());
      c.position.set(h.x, Math.max(h.y + 0.55, y), h.z - 0.05);
    });
    await k.to(0.4, (u) => {
      y = lerp(4, 1, u);
    }, ease.bounce);
    k.fx.play("gold", V(0, 1.4, 0.3));
    await k.wait(0.9);
  },
  async falcon(k) {
    const b = await k.beast("falcon", 0, 0, 1.7);
    k.shot(1.05, 1.1, 1);
    b.setAct("fly");
    sfx("falcon");
    await k.to(0.7, (u) => {
      b.root.position.set(lerp(-2.6, 0, u), lerp(3.2, 0.1, u), lerp(-3, 0.1, u));
      b.yaw = b.yawT = lerp(1.2, 0, u);
    }, ease.out);
    k.fx.play("dust", V(0, 0.1, 0.3));
    k.fx.play("sparkle", V(0, 1.6, 0.2));
    b.setAct("cheer");
    k.fx.play("confetti", V(0, 0.8, 0.2));
    await k.wait(0.7);
  },
  async rocket(k) {
    const [r, p] = await Promise.all([k.prop("rocket", 1.9, 0, 0.15, 0), k.man("saud", -0.75, -0.7)]);
    k.shot(1.3, 1.45, 0.95);
    p.setAct("cheer");
    sfx("rocket");
    await k.to(0.4, (_, u) => {
      r.position.x = 0.25 + Math.sin(u * 60) * 0.03;
      if (Math.random() < 0.4) k.fx.play("smoke", V(0.25, 0.15, 0.2));
    });
    k.fx.play("explosion", V(0.25, 0.1, 0));
    let n = 0;
    await k.to(0.9, (u) => {
      r.position.y = lerp(0.15, 5.5, u);
      if (++n % 2 === 0) k.fx.burst(k.fx.a, 5, V(0.25, r.position.y, 0), { v: 1, s: 0.4, c: ["#ffd27a", "#ff8a3c"], life: 0.5, vy: -2 });
    }, ease.in);
    k.fx.play("firework", V(0, 2.4, -0.5));
    await k.wait(0.3);
  },
  async crown(k) {
    const [p, c] = await Promise.all([k.man(), k.prop("crown", 0.5, 0, 4, 0)]);
    k.shot(1.2, 1.2, 0.85);
    p.setAct("idle");
    p.setEmo("smug");
    p.pose2("hip", "hip");
    await k.to(0.45, (u) => {
      c.position.y = lerp(4, p.height - 0.02, u);
    }, ease.bounce);
    sfx("win");
    p.sq.kick(-4);
    p.setEmo("happy");
    k.fx.play("gold", V(0, 1.2, 0.3));
    k.fx.play("sparkle", V(0, 2, 0.2));
    k.S.ups.add((dt, t) => {
      const h = p.headPos(V());
      c.position.set(h.x, h.y + 0.3, h.z - 0.03);
      c.rotation.y = t;
    });
    await k.wait(0.5);
    p.setAct("dance");
    await k.wait(0.6);
  },
  async gold(k) {
    const [p, ...L] = await Promise.all([k.man(), ...[...Array(9)].map(() => k.prop("coin", 0.42, rnd(-1.2, 1.2), 4 + rnd(3), rnd(-0.4, 0.7)))]);
    k.shot(1.05, 1.2, 1);
    p.setAct("cheer");
    for (const x of [-0.9, 0.9]) k.add(painted([[G.box(0.8, 0.5, 0.5, 0.07), "#7a4a26", [x, 0.25, 0.3]], [G.box(0.84, 0.1, 0.54, 0.03), "#e2ae3c", [x, 0.5, 0.3]], [G.s(0.36, 20, 10), "#f0c040", [x, 0.5, 0.3], [0, 0, 0], [1, 0.5, 0.6]]], { roughness: 0.35 }));
    sfx("sparkle");
    k.fx.play("gold", V(0, 1.4, 0.2));
    L.forEach((c, i) => {
      const y = c.position.y;
      k.to(0.7, (u) => {
        c.position.y = lerp(y, 0.02, u);
        c.rotation.set(u * 5, u * 9, 0);
      }, ease.bounce, i * 0.07);
    });
    await k.wait(0.7);
    k.fx.play("gold", V(0, 1.4, 0.3));
    await k.wait(0.7);
  },
  async volcano(k) {
    k.shot(1.2, 1.4, 1.15);
    const v = k.add(painted([[G.lathe([[1.35, 0], [0.8, 0.7], [0.5, 1.2], [0.42, 1.3], [0.34, 1.25]], 36), "#6b4a3a"], [G.cy(0.36, 0.36, 0.1, 28), "#ff8a2a", [0, 1.2, 0]], ...[0, 1, 2, 3, 4].map((i) => {
      const a = i * 1.256 + 0.6;
      return [G.cap(0.07, 0.7), "#ff7a24", [Math.cos(a) * 0.72, 0.82, Math.sin(a) * 0.72], [-Math.sin(a) * 0.72, 0, Math.cos(a) * 0.72]];
    })], { roughness: 0.8, side: THREE.DoubleSide }));
    await k.to(0.35, (_, u) => {
      v.position.x = Math.sin(u * 70) * 0.04;
      v.scale.y = 1 + Math.sin(u * 40) * 0.04;
    });
    sfx("thunder");
    k.fx.play("explosion", V(0, 1.5, 0));
    k.shake(0.8);
    for (let i = 0; i < 10; i++) {
      k.fx.burst(k.fx.a, 22, V(0, 1.4, 0), { v: 1.3, vy: 4.2, s: 0.3, c: ["#ffd25a", "#ff7a24", "#ff4a1a"], life: 1.1, g: 6 });
      k.fx.burst(k.fx.n, 4, V(0, 1.6, -0.2), { v: 0.6, vy: 1.8, s: 0.6, grow: 2.2, c: ["#6b5c54", "#4a3e3a"], life: 1.3, a: 0.6 });
      await k.wait(0.12);
    }
  },
  async tornado(k) {
    const p = await k.man();
    k.shot(1.1, 1.3, 1);
    p.setAct("cheer");
    const rings = [...Array(9)].map((_, i) => {
      const m = k.add(new THREE.Mesh(G.t(0.28 + i * 0.11, 0.055 + i * 0.012, 8, 30), mat({ color: ["#dfe8ec", "#c4d2d8", "#b0c2ca"][i % 3], transparent: true, opacity: 0.62, roughness: 0.7 })));
      m.position.y = 0.1 + i * 0.27;
      return m;
    });
    sfx("whoosh");
    k.S.ups.add((dt, t) => {
      rings.forEach((m, i) => {
        m.rotation.set(P / 2 + Math.sin(t * 9 + i) * 0.14, 0, t * 10);
        m.position.x = Math.sin(t * 7 + i * 0.5) * 0.1 * i * 0.4;
      });
      p.root.rotation.y = t * 13;
      p.root.position.y = 0.35 + Math.sin(t * 5) * 0.2;
      if (Math.random() < 0.5) {
        const a = rnd(6);
        k.fx.burst(k.fx.n, 1, V(Math.cos(a), rnd(2.2), Math.sin(a)), { v: 1, s: 0.16, cell: "star", c: ["#f3c53d", "#fff2b0"], life: 0.8 });
      }
    });
    await k.wait(1.5);
  },
  async diamond(k) {
    k.shot(1.1, 1.1, 0.9);
    const d = await k.prop("diamond", 1.5, 0, 0.35, 0);
    const s0 = d.scale.x;
    sfx("sparkle");
    k.S.ups.add((dt) => {
      d.rotation.y += dt * 2.6;
    });
    await k.to(0.5, (u) => {
      d.scale.setScalar(Math.max(1e-3, s0 * u));
    }, ease.elastic);
    k.fx.play("sparkle", V(0, 1.2, 0.6));
    k.fx.play("sparks", V(0, 1.1, 0.4));
    await k.wait(0.3);
    k.fx.play("sparkle", V(0, 1.4, 0.6));
    k.fx.play("confetti", V(0, 0.8, 0.1));
    await k.wait(0.7);
  },
  async strong(k) {
    const [p, c] = await Promise.all([k.man(), k.prop("car", 0.95, 0, 0.2, 0.3)]);
    k.shot(1.4, 1.5, 1.1);
    p.setAct("idle");
    p.setEmo("angry");
    p.pose2("up", "up");
    await k.to(0.5, (u) => {
      c.position.set(0, lerp(0.2, p.height + 0.02, u), lerp(0.9, 0, u));
    }, ease.back);
    sfx("win");
    k.shake(0.3);
    p.sq.kick(-3);
    p.setEmo("laugh");
    k.fx.play("zoomlines", V());
    k.S.ups.add((dt, t) => {
      c.position.y = p.height + 0.04 + Math.sin(t * 9) * 0.05;
      c.rotation.z = Math.sin(t * 7) * 0.05;
    });
    k.fx.play("sweat", V(0, 1.7, 0.4));
    await k.wait(0.4);
    k.fx.play("confetti", V(0, 1, 0.4));
    await k.wait(0.5);
  },
  async moustache(k) {
    const p = await k.man();
    k.shot(1.42, 0.68, 0.62, { move: "crash" });
    p.setEmo("smug");
    p.pose2("hip", "hip");
    const m = painted([[G.s(0.13), "#1a0f0b", [0.13, 0, 0], [0, 0, -0.25], [1.35, 0.55, 0.55]], [G.s(0.13), "#1a0f0b", [-0.13, 0, 0], [0, 0, 0.25], [1.35, 0.55, 0.55]], [G.t(0.13, 0.04, 8, 18, 3.6), "#1a0f0b", [0.38, 0.1, -0.03], [0, 0, 2.9]], [G.t(0.13, 0.04, 8, 18, 3.6), "#1a0f0b", [-0.38, 0.1, -0.03], [0, P, 2.9]]], { roughness: 0.5 });
    p.face.g.add(m);
    m.position.set(0, 3.88, 0.82);
    m.scale.setScalar(0.01);
    await k.wait(0.25);
    sfx("boing");
    await k.to(0.6, (u) => m.scale.setScalar(Math.max(0.01, u * 1.5)), ease.elastic);
    k.fx.play("sparkle", p.headPos());
    p.setEmo("happy");
    await k.to(0.8, (_, u) => {
      m.rotation.z = Math.sin(u * 22) * 0.09;
    });
  },
  async star(k) {
    const s = await k.prop("star", 1.5, 0, 0.35, 0);
    k.shot(1.15, 1.25, 0.95);
    const e = painted([[G.s(0.11), "#fff", [0.13, 0.5, 0.1]], [G.s(0.11), "#fff", [-0.13, 0.5, 0.1]], [G.s(0.055), "#111", [0.13, 0.5, 0.2]], [G.s(0.055), "#111", [-0.13, 0.5, 0.2]], [G.t(0.1, 0.025, 8, 16, P), "#6a2a10", [0, 0.37, 0.12], [0, 0, P]]], { roughness: 0.2 });
    e.scale.setScalar(0.85);
    s.add(e);
    sfx("sparkle");
    const y = s.position.y;
    await k.to(1.5, (_, u) => {
      s.position.y = y + Math.abs(Math.sin(u * 12)) * 0.5;
      s.rotation.y = u < 0.5 ? ease.io(u * 2) * P * 2 : 0;
      s.rotation.z = Math.sin(u * 14) * 0.16;
      if (Math.random() < 0.12) k.fx.play("stars", V(rnd(-0.8, 0.8), 1.3, 0.3));
    });
  },
  async party(k) {
    const L = await Promise.all([k.man("dr", -0.95, -0.3), k.man("saud", 0, 0.3), k.man("noura", 0.95, -0.3)]);
    k.shot(1.1, 1.2, 1.35);
    L[0].setAct("clap");
    L[1].setAct("dance");
    L[2].setAct("cheer");
    sfx("applause");
    k.fx.play("confetti", V(0, 1, 0.3));
    await k.wait(0.7);
    k.fx.play("firework", V(0, 2.4, -1));
    await k.wait(0.8);
  },
  async hero(k) {
    const [p, s] = await Promise.all([k.man(), makeProp("sword", {})]);
    k.shot(1.1, 1.2, 0.9, { pitch: -0.22, move: "crash" });
    p.setAct("idle");
    p.setEmo("smug");
    p.pose2("hip", null);
    p.hold(s);
    const cg = new THREE.PlaneGeometry(1, 1.3, 12, 12), c = new THREE.Mesh(cg, mat({ color: "#b3202a", side: THREE.DoubleSide, roughness: 0.7 }));
    {
      const q = cg.attributes.position;
      for (let i = 0; i < q.count; i++) q.setX(i, q.getX(i) * (0.62 + (0.65 - q.getY(i)) * 0.75));
    }
    c.position.set(0, 0.72, -0.24);
    p.pose.add(c);
    k.S.ups.add((dt, t) => {
      const q = cg.attributes.position;
      for (let i = 0; i < q.count; i++) {
        const v = 0.65 - (i / 13 | 0) * 1.3 / 12, d = (0.65 - v) / 1.3;
        q.setZ(i, -d * 0.55 + Math.sin(t * 9 - d * 5 + q.getX(i) * 3) * 0.1 * d);
      }
      q.needsUpdate = true;
      cg.computeVertexNormals();
    });
    sfx("win");
    k.fx.play("zoomlines", V());
    k.fx.play("lightning", V(-0.8, 1, -1.4));
    await k.wait(0.6);
    p.setEmo("happy");
    k.fx.play("sparkle", V(-0.4, 2, 0.3));
    await k.wait(0.8);
  }
};
const MAP = [
  [0, "donkey", "حمار|حمير|جحش|بهيم"],
  [0, "bull", "ثور|تيس|هايشه"],
  [0, "cow", "بقر|عجل|دبه|دبّ"],
  [0, "sheep", "خروف|نعج|غنم|طلي|نايم|نوم|راقد|سرحان"],
  [0, "chicken", "دجاج|ديك|بيض|جبان|خواف"],
  [0, "can", "تنك|علبه|علبة|خرده|خردة|سكراب|صفيح"],
  [0, "bucket", "سطل|جردل|دلو|برميل"],
  [0, "wall", "جدار|جدر|طوف|بلوك|طوب|حجر"],
  [0, "cone", "لوح|قمع|كون|خشب"],
  [0, "dune", "طعس|رمل|غرز"],
  [0, "lift", "مقفل|مسكر|مغلق"],
  [0, "lock", "قفل|غبي|مصدي"],
  [0, "battery", "فاصل|بطاري|طافي|ميت|تعبان|فاضي"],
  [0, "fuse", "فيوز|ضارب|محروق|كهرب|ملحوس|لاسع"],
  [0, "phone", "تغطي|شبكة|شبكه|مشغول|سيرفر"],
  [0, "error", "منتهي|خطأ|خربان|معلق|هنق|فيروس|باق|غلط"],
  [0, "bomb", "كارث|قنبل|مصيب|انفجار|فضيح|دمار"],
  [0, "anvil", "ثقيل|دلخ|بليد|أهبل|اهبل|مطفوق"],
  [1, "lion", "أسد|اسد|نمر|ذيب|ذئب|سبع|وحش|ليث|فهد"],
  [1, "falcon", "صقر|شاهين|نسر|طير"],
  [1, "rocket", "صاروخ|طيار|قمة|نفاث|سريع"],
  [1, "volcano", "بركان|نار|حريق|مولع"],
  [1, "tornado", "إعصار|اعصار|عاصف|زلزال|زوبع"],
  [1, "gold", "ذهب|كنز|فلوس|ثمين|مليون"],
  [1, "diamond", "ألماس|الماس|جوهر|لؤلؤ|ياقوت|درر"],
  [1, "crown", "تاج|ملك|أمير|امير|زعيم|شيخ|كبير|أسطورة|اسطورة"],
  [1, "strong", "بطل|قوي|عملاق|جبار|شديد"],
  [1, "moustache", "شنب|رجال|كفو|قدها"],
  [1, "star", "نجم|لامع|فنان"],
  [1, "hero", "فارس|سيف|مقاتل|خطير"],
  [1, "trophy", "كاس|كأس|فوز|فائز|الأول|دكتور|عبقري|ذكي"]
];
const bag = { a: [], b: [] }, plain = (s) => String(s || "").replace(/[\u064b-\u0652\u0640]/g, "");
export function gagFor(ok, word) {
  const w = plain(word), hit = MAP.find(([s, , re]) => !!s === !!ok && new RegExp(re).test(w));
  if (hit) return hit[1];
  const k = ok ? "a" : "b";
  if (!bag[k].length) bag[k] = Object.keys(ok ? YES : NO).sort(() => Math.random() - 0.5);
  return bag[k].pop();
}
export const GAGS = { ok: Object.keys(YES), no: Object.keys(NO) };
export const preload = () => Promise.all(["c/rig.glb", "c/saud.glb"].map((p) => glb(p).then((g) => g && disposeTree(g.scene)))).then(() => json("c/cast.json"));
export async function react(host, ok, word, opts = {}) {
  const name = opts.gag || gagFor(ok, word);
  const box = document.createElement("div");
  box.style.cssText = "position:absolute;inset:0;overflow:hidden;z-index:30;pointer-events:none;opacity:0;transition:opacity .16s";
  if (getComputedStyle(host).position === "static") host.style.position = "relative";
  host.append(box);
  const S = new Show(box, ok ? "burst_ok" : "burst_no"), k = new K(S, word, ok);
  let plate = null;
  S.dir.topPx = 0;
  S.dir.bounds = { x: 9, zMin: -3, zMax: 20, yMax: 9 };
  opts.onShow?.(S);
  if (word) {
    plate = new Plate(String(word));
    S.cam.add(plate.g);
    S.dir.top = S.dir.topT = S.dir.portrait ? 0.13 + plate.h * 0.84 * S.w / S.h : 0.06;
    S.ups.add((dt) => {
      plate.step(dt, S.cam, S.dir.portrait);
    });
  }
  const br = S.dir.resize.bind(S.dir);
  S.dir.resize = (w, h) => {
    br(w, h);
    S.dir.bottom = S.dir.portrait ? 0.82 : 0.92;
  };
  S.resize();
  k.shot(1, 1.1, 0.9);
  box.style.opacity = "1";
  try {
    const run = (ok ? YES : NO)[name](k);
    const wall = new Promise((r) => setTimeout(r, 9e3));
    await Promise.race([run, S.tw.wait(2.3), wall]);
    if (S.t < 1.8) await Promise.race([S.tw.wait(1.8 - S.t), wall]);
  } catch (e) {
    console.warn("stage: gag failed", name, e);
  }
  box.style.opacity = "0";
  await new Promise((r) => setTimeout(r, 170));
  S.dispose();
  box.remove();
  return name;
}
