import { THREE, glb, json, mat, clamp, lerp, damp, rnd, pick, ease, Spring, G, paint } from "./core.js";
import { clone as skClone } from "../../vendor/three/examples/jsm/utils/SkeletonUtils.js";
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), v1 = V(), v2 = V(), q1 = new THREE.Quaternion();
const hue = (s) => {
  let h = 7;
  for (const c of s) h = (h * 31 + c.charCodeAt(0)) % 360;
  return h;
};
class Critter {
  constructor(name, kind) {
    this.name = name;
    this.kind = kind;
    this.root = new THREE.Group();
    this.pose = new THREE.Group();
    this.root.add(this.pose);
    this.sq = new Spring(1, 230, 10);
    this.act = "idle";
    this.actT = 0;
    this.amp = 0;
    this.speaking = false;
    this.gazeAt = null;
    this.yaw = this.yawT = 0;
    this.t = rnd(9);
    this.rx = this.rz = this.ry = 0;
    this.lift = 0;
    this.fade = 1;
    this.spin = 0;
  }
  headPos(o = V()) {
    return this.pose.localToWorld(o.set(0, this.height * 0.62, 0));
  }
  topPos(o = V()) {
    return this.pose.localToWorld(o.set(0, this.height, 0));
  }
  setAct(a) {
    this.act = a;
    this.actT = 0;
    if (["attack", "laugh", "jump", "hurt", "shoot", "shock"].includes(a)) this.sq.kick(a === "hurt" ? -4 : 3);
  }
  body(dt) {
    this.t += dt;
    this.actT += dt;
    const t = this.t, a = this.act, T = this.actT;
    let sy = this.sq.step(dt), y = 0, rx = 0, rz = Math.sin(t * 1.7) * 0.03, ry = 0, z = 0;
    const hover = this.kind === "germ" ? 0.1 + Math.sin(t * 2.1) * 0.05 : 0;
    y = hover;
    sy *= 1 + Math.sin(t * 2.6) * 0.018 + this.amp * 0.1;
    if (a === "attack") {
      const k = T % 1.1;
      z = k < 0.35 ? -0.25 * ease.out(k / 0.35) : k < 0.5 ? lerp(-0.25, 0.7, (k - 0.35) / 0.15) : lerp(0.7, 0, ease.io(clamp((k - 0.5) / 0.6)));
      rx = k < 0.35 ? -0.3 : k < 0.6 ? 0.35 : 0;
    }
    if (a === "laugh") {
      sy *= 1 + Math.sin(t * 21) * 0.05;
      rx = -0.18 + Math.sin(t * 3) * 0.1;
    }
    if (a === "hurt") {
      rz += Math.sin(T * 34) * 0.3 * Math.exp(-T * 3);
      sy *= 1 - 0.3 * Math.exp(-T * 5);
    }
    if (a === "panic" || a === "run") {
      rz += Math.sin(t * 22) * 0.1;
      y += Math.abs(Math.sin(t * 13)) * 0.12;
    }
    if (a === "dance") {
      y += Math.abs(Math.sin(t * 6)) * 0.2;
      rz = Math.sin(t * 6) * 0.25;
      ry = Math.sin(t * 3) * 0.9;
      sy *= 1 + Math.cos(t * 12) * 0.06;
    }
    if (a === "jump" || a === "cheer" || a === "clap") {
      const c = T * 1.6 % 1, j = c < 0.2 ? 0 : (c - 0.2) / 0.8;
      y += 4 * j * (1 - j) * 0.55;
      sy *= c < 0.2 ? 1 - 0.25 * Math.sin(c * 5 * Math.PI) : 1.06;
    }
    if (a === "swim" || a === "walk" || a === "invade") {
      rz += Math.sin(t * 5) * 0.1;
      y += Math.sin(t * 5) * 0.06;
      rx = 0.12;
    }
    if (a === "stick") {
      rx = -0.55;
      sy *= 1 + Math.sin(t * 9) * 0.02;
    }
    if (a === "angry") {
      sy *= 1 + Math.sin(t * 40) * 0.012;
      rx = 0.12;
    }
    if (a === "sad" || a === "sleep") {
      sy *= 0.93;
      rx = 0.16;
    }
    if (a === "point" || a === "think" || a === "wave") {
      rz += 0.1 * Math.sin(t * (a === "wave" ? 9 : 2));
      rx = a === "point" ? 0.14 : -0.05;
    }
    if (a === "shoot") {
      const k = T % 0.7;
      z = -0.28 * Math.exp(-k * 7);
      sy *= 1 + 0.18 * Math.exp(-k * 8);
    }
    if (a === "die" || a === "faint" || a === "fall") {
      const k = clamp((T - 0.25) / 0.7);
      rz = ease.bounce(k) * Math.PI / 2 * 0.98;
      y = lerp(hover, 0.22, k);
      if (a === "die" && !this.anims?.die) this.fadeTo = 0.25;
      if (k > 0.4 && !this.hit) {
        this.hit = true;
        this.sq.kick(-3);
        this.onHit?.();
      }
    } else this.hit = false;
    this.yaw = damp(this.yaw, this.yawT, 8, dt);
    this.rx = damp(this.rx, rx, 14, dt);
    this.rz = damp(this.rz, rz, 18, dt);
    this.pose.position.set(0, y + this.lift, z);
    this.pose.rotation.set(this.rx, this.yaw + ry + this.spin, this.rz);
    this.pose.scale.set(1 / Math.sqrt(sy), sy, 1 / Math.sqrt(sy));
  }
}
const CLIP = { idle: "idle", talk: "talk", attack: "attack", shoot: "attack", hurt: "hurt", laugh: "laugh", die: "die", faint: "die", swim: "swim", walk: "swim", run: "swim", invade: "swim", panic: "hurt", dance: "laugh", angry: "attack", cheer: "laugh", clap: "laugh", jump: "laugh", sad: "hurt", point: "talk", wave: "talk", stick: "idle" };
export class Germ extends Critter {
  static async load(id, h = 1.3) {
    const reg = await json("m/models.json"), e = reg?.[id];
    const g = e?.file ? await glb("m/" + e.file) : null;
    return new Germ(id, g, h);
  }
  constructor(id, g, h) {
    super(id, "germ");
    this.height = h;
    this.anims = {};
    if (g) {
      this.model = g.scene;
      const b = new THREE.Box3().setFromObject(this.model, true), s = b.getSize(V()), k = Math.min(h / s.y, h * 1.25 / s.x);
      this.model.scale.multiplyScalar(k);
      this.model.position.y = -b.min.y * k;
      this.model.position.x = -(b.min.x + b.max.x) / 2 * k;
      this.height = s.y * k;
      this.pose.add(this.model);
      this.model.traverse((o) => {
        if (o.isMesh) {
          o.castShadow = true;
          o.frustumCulled = false;
          if (o.material.isMeshStandardMaterial) o.material.envMapIntensity = 1;
        }
      });
      this.mixer = new THREE.AnimationMixer(this.model);
      for (const c of g.animations) this.anims[c.name] = this.mixer.clipAction(c);
      this.play("idle", 0);
      this.mixer.update(rnd(2));
    } else this.placeholder(id, h);
  }
  placeholder(id, h) {
    const c = new THREE.Color().setHSL(hue(id) / 360, 0.5, 0.5), r = h * 0.3;
    const body = new THREE.Mesh(paint([[G.cap(r, h * 0.34, 10, 24), c, [0, h * 0.5, 0]], [G.s(r * 0.3), c.clone().offsetHSL(0, 0, 0.1), [r * 0.8, h * 0.72, r * 0.3]], [G.s(r * 0.22), c.clone().offsetHSL(0, 0, -0.08), [-r * 0.86, h * 0.4, r * 0.3]]]), mat({ vertexColors: true, roughness: 0.35 }));
    const e = [];
    for (const s of [1, -1]) e.push([G.s(r * 0.34), "#fff", [s * r * 0.42, h * 0.64, r * 0.74]], [G.s(r * 0.17), "#111", [s * r * 0.42, h * 0.64, r * 1.02]]);
    body.castShadow = true;
    const eyes = new THREE.Mesh(paint(e), mat({ vertexColors: true, roughness: 0.2 }));
    this.mouth = new THREE.Mesh(G.s(r * 0.24, 16, 10), mat({ color: "#4a1018", roughness: 0.4 }));
    this.mouth.position.set(0, h * 0.42, r * 0.86);
    this.pose.add(body, eyes, this.mouth);
    this.model = body;
    this.eyes = eyes;
  }
  play(n, fade = 0.18) {
    const a = this.anims[n] || this.anims.idle;
    if (!a || a === this.cur) return;
    const once = n === "die";
    a.reset();
    a.setLoop(once ? THREE.LoopOnce : THREE.LoopRepeat);
    a.clampWhenFinished = true;
    a.setEffectiveWeight(1);
    if (this.cur && fade) a.crossFadeFrom(this.cur, fade, false);
    a.play();
    this.cur = a;
  }
  setAct(a) {
    super.setAct(a);
    this.play(CLIP[a] || "idle");
  }
  headPos(o = V()) {
    return this.pose.localToWorld(o.set(0, this.height * 0.55, 0));
  }
  update(dt) {
    if (this.speaking && this.act === "idle" && this.anims.talk) this.play("talk");
    else if (!this.speaking && this.act === "idle" && this.cur === this.anims.talk) this.play("idle");
    const amp = this.amp;
    if (this.act === "die" && this.anims.die) this.act = "dead";
    if (this.act === "dead") {
      this.pose.position.y = damp(this.pose.position.y, 0.02, 6, dt);
    } else this.body(dt);
    this.mixer?.update(dt * (this.cur === this.anims.talk ? 0.55 + amp * 1.5 : 1));
    if (this.mouth) {
      this.mouth.scale.set(1.1 - amp * 0.3, 0.22 + amp * 1.1, 0.5);
      const bl = Math.sin(this.t * 1.3) > 0.985 ? 0.1 : 1;
      this.eyes.scale.y = bl;
      this.eyes.position.y = this.height * 0.64 * (1 - bl);
    }
    for (const c of this.kids || []) {
      c.t += dt;
      c.k = Math.min(1, c.k + dt * 2.6);
      const e = ease.back(c.k);
      c.o.position.set(c.x * e, c.y + Math.sin(c.t * 3) * 0.06, c.z * e);
      c.o.scale.setScalar(c.s * Math.max(0.01, e));
      c.o.rotation.y = Math.sin(c.t * 1.4) * 0.5;
      c.m?.update(dt);
    }
  }
  /** Binary fission gag: pops n small copies around the parent (geometry is shared). */
  multiply(n = 6) {
    this.kids ||= [];
    n = clamp(+n || 6, 1, 7);
    this.sq.kick(5);
    for (let i = 0; i < n; i++) {
      const o = this.mixer ? skClone(this.model) : this.pose.clone();
      const holder = new THREE.Group();
      holder.add(o);
      holder.traverse((x) => {
        x.castShadow = false;
        x.frustumCulled = false;
      });
      const a = i / n * Math.PI * 2 + rnd(0.5), r = 0.75 + i % 3 * 0.28, k = { o: holder, x: Math.cos(a) * r, z: -Math.abs(Math.sin(a)) * 0.7 - 0.1, y: i % 3 * 0.34 + rnd(0.1), s: rnd(0.38, 0.55), t: rnd(6), k: -i * 0.12, m: null };
      if (this.mixer) {
        k.m = new THREE.AnimationMixer(o);
        const c = (this.anims.laugh || this.anims.idle)?.getClip();
        c && k.m.clipAction(c).play();
        k.m.update(rnd(2));
      }
      holder.scale.setScalar(1e-3);
      this.root.add(holder);
      this.kids.push(k);
    }
  }
  clearKids() {
    for (const k of this.kids || []) {
      k.m?.stopAllAction();
      this.root.remove(k.o);
      k.o.traverse((x) => x.skeleton?.dispose());
    }
    this.kids = [];
  }
}
export const ANIMALS = ["donkey", "cow", "sheep", "chicken", "bull", "camel", "lion", "falcon"];
export class Beast extends Critter {
  static async load(id, h) {
    const [g, reg] = await Promise.all([glb(`c/${id}.glb`), json("c/beasts.json")]);
    return new Beast(id, g, reg?.[id] || {}, h);
  }
  constructor(id, g, info, h) {
    super(id, "beast");
    this.info = info;
    const H = info.h || 1.6;
    this.height = h || info.stage || 1.4;
    const k = this.height / H;
    this.rig = new THREE.Group();
    this.rig.scale.setScalar(k);
    this.pose.add(this.rig);
    this.j = {};
    this.headY = (info.pivot?.head?.[1] || H * 0.7) * k;
    if (!g) {
      const p = new Germ(id, null, this.height);
      this.pose.add(p.pose);
      this.height = p.height;
      this.sub = p;
      return;
    }
    const M = {}, mk = (n) => M[n] ||= mat({ vertexColors: true, sq: true, roughness: n === "gloss" ? 0.25 : 0.8 });
    const grp = {};
    for (const [n, p] of Object.entries(info.pivot || {})) {
      const o = new THREE.Group();
      o.userData.p = p;
      grp[n] = o;
    }
    for (const [n, o] of Object.entries(grp)) {
      const par = info.parent?.[n], pp = par ? info.pivot[par] : [0, 0, 0];
      (par ? grp[par] : this.rig).add(o);
      o.position.set(...info.pivot[n].map((v, i) => v - pp[i]));
      o.userData.rest = o.position.clone();
      this.j[n] = o;
    }
    for (const o of [...g.scene.children]) {
      const [part, m = "fur"] = o.name.split("__"), p = info.pivot?.[part] || [0, 0, 0];
      o.material?.dispose?.();
      o.material = mk(m);
      o.position.set(-p[0], -p[1], -p[2]);
      o.castShadow = true;
      (grp[part] || this.rig).add(o);
    }
    const eg = info.eye;
    if (eg) {
      const e = [], p = info.pivot.head, r = eg[3];
      for (const s of [1, -1]) e.push([G.s(r), "#fdfaf4", [s * eg[0] - p[0], eg[1] - p[1], eg[2] - p[2]]], [G.s(r * 0.56), "#120c0a", [s * eg[0] * (1 + r * 0.4) - p[0], eg[1] - p[1], eg[2] - p[2] + r * 0.58]], [G.s(r * 0.17), "#fff", [s * eg[0] - p[0] + r * 0.24, eg[1] - p[1] + r * 0.3, eg[2] - p[2] + r * 1.06]]);
      this.eyes = new THREE.Mesh(paint(e), mat({ vertexColors: true, roughness: 0.15 }));
      this.j.head.add(this.eyes);
      this.eyeY = eg[1] - p[1];
    }
    this.blink = rnd(3);
  }
  headPos(o = V()) {
    return this.pose.localToWorld(o.set(0, this.headY, (this.info.pivot?.head?.[2] || 0) * this.rig.scale.x));
  }
  update(dt) {
    this.body(dt);
    if (this.sub) {
      this.sub.amp = this.amp;
      this.sub.update(dt);
      return;
    }
    const j = this.j, t = this.t, a = this.act, run = a === "run" || a === "panic" || a === "attack", walk = run || a === "walk" || a === "invade" || a === "swim", f = run ? 15 : 8, amp = walk ? run ? 0.85 : 0.5 : 0.03;
    [["legFL", 0], ["legFR", Math.PI], ["legBL", Math.PI], ["legBR", 0], ["legL", 0], ["legR", Math.PI]].forEach(([n, ph]) => {
      if (j[n]) j[n].rotation.x = Math.sin(t * f + ph) * amp;
    });
    const bray = this.speaking ? this.amp : a === "laugh" ? 0.5 + 0.5 * Math.sin(t * 13) : a === "roar" ? 1 : a === "attack" ? 0.6 : Math.max(0, Math.sin(t * 0.7)) * Math.max(0, Math.sin(t * 9)) * 0.15;
    if (j.jaw) j.jaw.rotation.x = bray * 0.55;
    let hx = Math.sin(t * 1.3) * 0.06, hy = 0;
    if (this.gazeAt) {
      v1.copy(this.gazeAt);
      this.pose.worldToLocal(v1);
      hy = clamp(Math.atan2(v1.x, v1.z), -0.7, 0.7) * 0.6;
    }
    if (a === "laugh" || a === "roar") hx -= a === "roar" ? 0.3 + bray * 0.15 : 0.04 + bray * 0.1;
    if (a === "attack") hx += 0.4;
    if (a === "sad") hx += 0.35;
    if (this.speaking) hx -= bray * 0.22;
    if (j.head) {
      j.head.rotation.x = damp(j.head.rotation.x, hx, 10, dt);
      j.head.rotation.y = damp(j.head.rotation.y, hy, 6, dt);
      j.head.rotation.z = Math.sin(t * 0.9) * 0.06;
    }
    for (const [n, s] of [["earL", 1], ["earR", -1]]) if (j[n]) j[n].rotation.z = s * (Math.sin(t * 2.2 + s) * 0.1 + Math.max(0, Math.sin(t * 1.1 + s * 2)) ** 12 * 0.7 + bray * 0.25);
    if (j.tail) {
      j.tail.rotation.z = Math.sin(t * 3.3) * 0.4;
      j.tail.rotation.x = Math.sin(t * 1.9) * 0.12;
    }
    const flap = a === "panic" || a === "fly" || a === "jump" || a === "dance" || a === "cheer" || a === "attack" ? 1 : 0.07;
    for (const [n, s] of [["wingL", 1], ["wingR", -1]]) if (j[n]) j[n].rotation.z = s * ((flap > 0.5 ? 0.5 : 0) + Math.sin(t * (flap > 0.5 ? 22 : 3)) * flap * 0.8) * (this.name === "falcon" && flap < 0.5 ? 0.5 : 1);
    if (this.eyes) {
      if ((this.blink -= dt) < 0) this.blink = rnd(1.5, 4);
      const c = this.blink < 0.12 ? 0.08 : 1;
      this.eyes.scale.y = c;
      this.eyes.position.y = this.eyeY * (1 - c);
    }
  }
}
