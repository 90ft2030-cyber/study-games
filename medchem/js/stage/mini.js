import { THREE, acquire, release, isOwner, renderer, disposeTree, clamp, rim, reduced } from "./core.js";
import { Germ, Beast, ANIMALS } from "./actors.js";
import { Person } from "./people.js";
import { makeProp, PROP_IDS } from "./props.js";
import { json } from "./core.js";
import { envMap } from "./show.js";
const cards = /* @__PURE__ */ new Set();
let hub = null;
function start() {
  if (hub) return;
  const user = { host: null, onOwn: () => {
  }, onRestore: () => {
    hub.rt = null;
  } };
  hub = { user, raf: 0, last: performance.now(), rt: null, i: 0 };
  acquire(user, true);
  const loop = (now) => {
    if (!hub) return;
    hub.raf = requestAnimationFrame(loop);
    const dt = Math.min(0.05, (now - hub.last) / 1e3);
    hub.last = now;
    const r = renderer();
    if (document.hidden || !isOwner(user) || !r || r.lost) return;
    const list = [...cards].filter((c) => c.scene && c.visible);
    if (!list.length) return;
    hub.rt ||= envMap(r, ["#eef6fa", "#e8d8c4", "#8a7a6c"]);
    rim.color.value.set("#fff0dc");
    r.toneMappingExposure = 1.05;
    const n = Math.min(list.length, 6);
    let W = 1, H = 1;
    const batch = [];
    for (let k = 0; k < n; k++) {
      const c = list[(hub.i + k) % list.length];
      batch.push(c);
      W = Math.max(W, c.cv.width);
      H = Math.max(H, c.cv.height);
    }
    hub.i = (hub.i + n) % list.length;
    const step = list.length > n ? dt * list.length / n : dt;
    r.setPixelRatio(1);
    if (r.domElement.width < W || r.domElement.height < H || r.domElement.width > W * 2) r.setSize(W, H, false);
    const CH = r.domElement.height;
    for (const c of batch) {
      const w = c.cv.width, h = c.cv.height;
      c.step(Math.min(step, 0.1));
      c.scene.environment = hub.rt.texture;
      c.scene.environmentIntensity = 0.7;
      r.setScissorTest(true);
      r.setViewport(0, 0, w, h);
      r.setScissor(0, 0, w, h);
      r.setClearColor(0, 0);
      r.render(c.scene, c.cam);
      c.cx.clearRect(0, 0, w, h);
      c.cx.drawImage(r.domElement, 0, CH - h, w, h, 0, 0, w, h);
    }
    r.setScissorTest(false);
  };
  hub.raf = requestAnimationFrame(loop);
}
function stopHub() {
  if (!hub) return;
  cancelAnimationFrame(hub.raf);
  hub.rt?.dispose();
  const u = hub.user;
  hub = null;
  release(u);
}
export function mini(host, modelId, { anim = "idle", spin = 0 } = {}) {
  const cv = document.createElement("canvas");
  cv.style.cssText = "width:100%;height:100%;display:block";
  host.append(cv);
  const c = { cv, cx: cv.getContext("2d"), visible: true, scene: null, dead: false, anim };
  const size = () => {
    const d = Math.min(2, devicePixelRatio || 1), w = Math.max(2, Math.round(host.clientWidth * d)), h = Math.max(2, Math.round(host.clientHeight * d));
    if (cv.width !== w || cv.height !== h) {
      cv.width = Math.min(w, 720);
      cv.height = Math.min(h, 720);
    }
    if (c.cam) {
      c.cam.aspect = cv.width / cv.height;
      c.frame();
    }
  };
  const ro = new ResizeObserver(size);
  ro.observe(host);
  const io = new IntersectionObserver((e) => {
    c.visible = e[e.length - 1].isIntersecting;
  }, { rootMargin: "80px" });
  io.observe(host);
  size();
  cards.add(c);
  start();
  (async () => {
    const reg = await json("m/models.json");
    let o, h, w, upd;
    const e = reg?.[modelId];
    if (["saud", "dr", "noura", "jad"].includes(modelId)) {
      const p = await Person.load(modelId);
      o = p.root;
      h = p.height;
      w = 0.9;
      upd = (dt) => {
        p.gazeAt = c.cam.position;
        p.update(dt);
      };
      c.actor = p;
    } else if (ANIMALS.includes(modelId)) {
      const b2 = await Beast.load(modelId);
      o = b2.root;
      h = b2.height;
      w = h;
      upd = (dt) => {
        b2.gazeAt = c.cam.position;
        b2.update(dt);
      };
      c.actor = b2;
    } else if (!e && !modelId.startsWith("mol:") && !PROP_IDS.includes(modelId) || e?.kind === "microbe" || (e?.anims || []).includes("talk")) {
      const g = await Germ.load(modelId, 1.4);
      o = g.root;
      h = g.height * 1.12;
      w = h;
      upd = (dt) => g.update(dt);
      c.actor = g;
    } else {
      o = await makeProp(modelId, reg);
      h = o.userData.h;
      w = o.userData.w;
      upd = (dt) => o.userData.mixer?.update(dt);
    }
    if (c.dead) {
      disposeTree(o);
      return;
    }
    const s = new THREE.Scene();
    s.add(o, new THREE.HemisphereLight("#f4f8ff", "#b09070", 1.1));
    const k = new THREE.DirectionalLight("#fff0d8", 2.8);
    k.position.set(2, 3, 3);
    const b = new THREE.DirectionalLight("#bcd8ff", 1.6);
    b.position.set(-2, 2, -3);
    s.add(k, b);
    const sh = new THREE.Mesh(new THREE.CircleGeometry(0.5, 24), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: "varying vec2 u;void main(){u=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: "varying vec2 u;void main(){gl_FragColor=vec4(.12,.06,.03,.34*smoothstep(.5,.1,length(u)));}" }));
    sh.rotation.x = -Math.PI / 2;
    sh.scale.setScalar(Math.max(w, h * 0.6) * 1.1);
    sh.position.y = 4e-3;
    s.add(sh);
    c.cam = new THREE.PerspectiveCamera(26, 1, 0.05, 40);
    c.frame = () => {
      const t2 = Math.tan(13 * Math.PI / 180), d = Math.max(h * 0.6 / t2, w * 0.62 / t2 / c.cam.aspect);
      c.cam.position.set(0, h * 0.62, d);
      c.cam.lookAt(0, h * 0.5, 0);
      c.cam.updateProjectionMatrix();
    };
    let t = 0;
    const K = reduced() ? 0.3 : 1;
    c.step = (dt) => {
      t += dt;
      upd(dt);
      if (spin) o.rotation.y += dt * (spin === true ? 0.8 : +spin);
      else o.rotation.y = Math.sin(t * 0.7) * 0.38 * K;
      if (!c.actor) o.position.y = Math.sin(t * 1.8) * h * 0.025 * K;
    };
    c.actor?.setAct(anim);
    size();
    c.frame();
    c.scene = s;
  })().catch((e) => console.warn("stage: mini failed", modelId, e));
  return { play(a) {
    c.anim = a;
    c.actor?.setAct(a);
  }, dispose() {
    if (c.dead) return;
    c.dead = true;
    cards.delete(c);
    ro.disconnect();
    io.disconnect();
    if (c.scene) {
      c.scene.environment = null;
      disposeTree(c.scene);
    }
    cv.remove();
    if (!cards.size) stopHub();
  } };
}
