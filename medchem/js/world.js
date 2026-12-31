import * as THREE from "../vendor/three/build/three.module.js";
import { makeUniforms, Bin, loadTex, lerp, clamp, ease, damp, waveAt, smooth } from "./world/util.js";
import { Sky, FIXED } from "./world/sky.js";
import { Water } from "./world/water.js";
import { Post } from "./world/post.js";
import { Islands } from "./world/islands.js";
import { Life } from "./world/life.js";
import { Weather } from "./world/weather.js";
import { Scenes } from "./world/scenes.js";
export async function createWorld(canvas, opts = {}) {
  const base = opts.base || new URL("../", import.meta.url).href, bin = new Bin(), U = makeUniforms();
  const mq = matchMedia("(prefers-reduced-motion: reduce)");
  let reduced = opts.reduced ?? mq.matches;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: "high-performance", stencil: false });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.92;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.info.autoReset = false;
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(52, 1, 0.3, 2600);
  const tx = (n) => loadTex(bin, base + "t/" + n + ".webp", { repeat: n !== "moon" && n !== "cumulus" });
  const [ocean, cloud, detail, moon, cumulus] = await Promise.all(["ocean", "cloud", "detail", "moon", "cumulus"].map(tx));
  const tex = { ocean, cloud, detail, moon, cumulus };
  ocean.anisotropy = 8;
  const sky = new Sky(U, bin, tex, scene), water = new Water(U, bin, tex, scene), post = new Post(bin);
  const sun = new THREE.DirectionalLight(16777215, 1), hemi = new THREE.HemisphereLight(16777215, 4482645, 1), fill = new THREE.DirectionalLight(16777215, 0.3);
  for (const l of [sun, hemi, fill]) {
    l.layers.enable(1);
    scene.add(l);
  }
  scene.add(sun.target, fill.target);
  sun.castShadow = true;
  const sc = sun.shadow.camera;
  sc.left = sc.bottom = -26;
  sc.right = sc.top = 26;
  sc.near = 1;
  sc.far = 150;
  sun.shadow.bias = -6e-4;
  sun.shadow.normalBias = 0.1;
  const ctx = { U, bin, tex, scene, camera, renderer, base, get reduced() {
    return reduced;
  }, ripple: (x, z, s) => water.ripple(x, z, U.uTime.value, s), water, sky };
  const islands = ctx.islands = new Islands(ctx), life = ctx.life = new Life(ctx), weather = ctx.weather = new Weather(ctx), scenes = ctx.scenes = new Scenes(ctx);
  await Promise.all([islands.load(), life.load()]);
  const pm = new THREE.PMREMGenerator(renderer), envScene = new THREE.Scene(), envDome = new THREE.Mesh(sky.dome.geometry, sky.dome.material), envSea = new THREE.Mesh(bin.add(new THREE.CircleGeometry(60, 24)), bin.add(new THREE.MeshBasicMaterial()));
  envDome.frustumCulled = false;
  envSea.rotation.x = -Math.PI / 2;
  envSea.position.y = -5;
  envScene.add(envDome, envSea);
  let envRT = null, envAt = -99, envDirty = true;
  function bakeEnv() {
    envSea.material.color.copy(U.uDeep.value).lerp(U.uTeal.value, 0.35).add(new THREE.Color().copy(U.uHorizon.value).multiplyScalar(0.12));
    const d = U.uDisc.value;
    U.uDisc.value = 0;
    const n = pm.fromScene(envScene, 0.02, 0.1, 2e3);
    U.uDisc.value = d;
    scene.environment = n.texture;
    if (envRT) envRT.dispose();
    envRT = n;
    envDirty = false;
    envAt = clock;
  }
  let clock = 40, W = 1, H = 1, raf = 0, last = 0, running = false, hidden = document.hidden, dead = false, lost = false, labelCb = null, pickCb = null, quality = "high", auto = !opts.quality, dprCap = 2, level = 0, frame = 0, shake = 0, tintK = 0, tintTo = new THREE.Color(1, 1, 1);
  let timeMode = "auto", hour = null, sceneName = "ocean";
  const W0 = { cover: 0.3, dark: 0, rain: 0, wave: 1, wind: 1 }, wx = { ...W0 };
  const nowHour = () => {
    if (timeMode !== "auto") return FIXED[timeMode];
    const d = /* @__PURE__ */ new Date();
    return d.getHours() + d.getMinutes() / 60 + d.getSeconds() / 3600;
  };
  const home = () => {
    const p = W / H < 0.8;
    return p ? { yaw: 0, pitch: 0.285, dist: 47, y: 3 } : { yaw: 0, pitch: 0.235, dist: 34, y: 2.8 };
  };
  const c = { x: 0, y: 3, z: 0, yaw: 0, pitch: 0.3, dist: 60 }, g = { ...c };
  let focusId = null, fly = null;
  const vel = { x: 0, z: 0, yaw: 0, pitch: 0 };
  const bounds = () => islands.list.length ? islands.bounds : { x0: -10, x1: 10, z0: -30, z1: 10 };
  const setGoal = (o) => {
    Object.assign(g, o);
  };
  function endFly() {
    if (fly) {
      const f = fly;
      fly = null;
      f.done();
    }
  }
  function flyTo(to, sec) {
    endFly();
    vel.x = vel.z = vel.yaw = vel.pitch = 0;
    const from = { ...c };
    let dy = to.yaw - from.yaw;
    dy = Math.atan2(Math.sin(dy), Math.cos(dy));
    to = { ...to, yaw: from.yaw + dy };
    return new Promise((done) => {
      fly = { from, to, t: 0, sec: reduced ? 0.45 : sec, done, lift: Math.min(26, Math.hypot(to.x - from.x, to.z - from.z) * 0.22) };
    });
  }
  function focus(id) {
    const i = id == null ? null : islands.get(id);
    const old = focusId != null ? islands.get(focusId) : null;
    focusId = i ? String(id) : null;
    islands.focused = i;
    if (!i) {
      const h = home(), b = bounds();
      const x = old ? old.x * 0.25 : clamp(g.x, b.x0, b.x1), z = old ? old.z : clamp(g.z, b.z0, b.z1);
      return flyTo({ x, z, ...h }, 1.7);
    }
    const p = W / H < 0.8, yaw = i.x > 0 ? 0.44 : -0.44;
    return flyTo({ x: i.x, z: i.z, y: i.lookY + (p ? 0.2 : 0), yaw, pitch: p ? 0.27 : 0.22, dist: p ? 25 : 19 }, 2.1);
  }
  function resize() {
    const r = canvas.getBoundingClientRect();
    const w = Math.max(1, Math.round(r.width || innerWidth)), h = Math.max(1, Math.round(r.height || innerHeight));
    if (w === W && h === H && !resize.force) return;
    resize.force = false;
    const first = W === 1;
    W = w;
    H = h;
    const dpr = Math.min(devicePixelRatio || 1, dprCap, opts.dpr || 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    camera.fov = W / H < 0.8 ? 52 : 40;
    camera.updateProjectionMatrix();
    sky.resize(dpr);
    post.size(W * dpr, H * dpr, quality !== "high");
    water.setReflection(quality === "high", W, H);
    if (focusId == null) {
      const o = home();
      Object.assign(g, first ? { ...o } : { dist: o.dist, pitch: o.pitch, y: o.y });
      if (first) Object.assign(c, g);
    }
  }
  function applyQuality(q) {
    quality = q === "low" ? "low" : "high";
    dprCap = quality === "high" ? 2 : 1.25;
    const s = quality === "high" ? 1536 : 768;
    if (sun.shadow.mapSize.x !== s) {
      sun.shadow.mapSize.set(s, s);
      if (sun.shadow.map) {
        sun.shadow.map.dispose();
        sun.shadow.map = null;
      }
    }
    resize.force = true;
    resize();
  }
  let ema = 16, slow = 0, limitMs = 24, was = 0;
  function govern(ms) {
    ema = ms > 250 ? ema : lerp(ema, ms, 0.06);
    if (!auto || ms > 250) return;
    slow = ema > limitMs ? slow + ms : 0;
    if (slow > 2600) {
      if (level === 1 && ema > 31 && ema < 35.5 && Math.abs(ema - was) < 1.2) {
        level = 0;
        dprCap = 2;
        limitMs = 41;
        slow = 0;
        resize.force = true;
        resize();
        return;
      }
      slow = -3500;
      was = ema;
      level++;
      if (level === 1) dprCap = 1.6;
      else if (level === 2) {
        dprCap = 1.3;
      } else if (level === 3) {
        applyQuality("low");
        return;
      } else {
        dprCap = 1;
      }
      resize.force = true;
      resize();
      if (level === 2) water.setReflection(false);
    }
  }
  function dropGPU() {
    for (const x of [...bin.set]) x.dispose?.();
    post.free();
    if (envRT) {
      envRT.dispose();
      envRT = null;
      scene.environment = null;
    }
    if (sun.shadow.map) {
      sun.shadow.map.dispose();
      sun.shadow.map = null;
    }
    pm.dispose();
  }
  const ptr = /* @__PURE__ */ new Map();
  let moved = 0, downAt = 0, pinch = 0, twist = 0, trail = 0;
  const ray = new THREE.Raycaster(), v2 = new THREE.Vector2(), v3 = new THREE.Vector3();
  const local = (e) => {
    const r = canvas.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  };
  function ground(x, y, out) {
    ray.setFromCamera(v2.set(x / W * 2 - 1, 1 - y / H * 2), camera);
    const o = ray.ray, t = -o.origin.y / o.direction.y;
    if (!(t > 0) || t > 260) return null;
    return out.copy(o.direction).multiplyScalar(t).add(o.origin);
  }
  function ripple(x, y, s = 1.2, splash = true) {
    const p = ground(x, y, v3);
    if (!p || islands.inside(p.x, p.z)) return false;
    if (scenes.wet) ctx.ripple(p.x, p.z, s);
    if (splash) life.splash(p.x, p.z, scenes.wet ? 0.8 : 0.45, scenes.dust);
    return true;
  }
  function down(e) {
    canvas.setPointerCapture?.(e.pointerId);
    const p = local(e);
    ptr.set(e.pointerId, p);
    if (ptr.size === 1) {
      moved = 0;
      downAt = performance.now();
      vel.x = vel.z = vel.yaw = vel.pitch = 0;
    } else {
      moved = 99;
      const [a, b] = [...ptr.values()];
      pinch = Math.hypot(a[0] - b[0], a[1] - b[1]);
      twist = Math.atan2(b[1] - a[1], b[0] - a[0]);
    }
  }
  function move(e) {
    const o = ptr.get(e.pointerId);
    if (!o) return;
    const p = local(e), dx = p[0] - o[0], dy = p[1] - o[1];
    ptr.set(e.pointerId, p);
    if (ptr.size >= 2) {
      const [a, b] = [...ptr.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]), w = Math.atan2(b[1] - a[1], b[0] - a[0]);
      if (fly) endFly();
      if (pinch) zoom(pinch / d);
      let dt = w - twist;
      dt = Math.atan2(Math.sin(dt), Math.cos(dt));
      g.yaw -= dt;
      pinch = d;
      twist = w;
      limit();
      return;
    }
    moved += Math.abs(dx) + Math.abs(dy);
    if (moved < 7) return;
    if (fly) endFly();
    if (focusId != null) {
      vel.yaw = -dx * 62e-4;
      vel.pitch = dy * 36e-4;
      g.yaw += vel.yaw;
      g.pitch += vel.pitch;
    } else {
      const k = c.dist / H * 1.55, s = Math.sin(c.yaw), q = Math.cos(c.yaw), px = -dx * k * 0.62, pz = -dy * k * 1.35;
      vel.x = px * q - pz * s;
      vel.z = px * s + pz * q;
      g.x += vel.x;
      g.z += vel.z;
      g.yaw -= dx * 11e-4;
      vel.yaw = -dx * 4e-4;
    }
    limit();
    const n = performance.now();
    if (n - trail > 170) {
      trail = n;
      ripple(p[0], p[1], 0.55, false);
    }
  }
  function up(e) {
    const p = ptr.get(e.pointerId);
    if (!p) return;
    ptr.delete(e.pointerId);
    pinch = 0;
    if (ptr.size === 0 && moved < 9 && performance.now() - downAt < 600 && e.type === "pointerup") tap(p[0], p[1]);
  }
  function tap(x, y) {
    ray.setFromCamera(v2.set(x / W * 2 - 1, 1 - y / H * 2), camera);
    const i = islands.pick(ray.ray);
    if (i) {
      islands.poke(i);
      if (pickCb) pickCb(i.id);
      return;
    }
    ripple(x, y, 1.6);
  }
  function zoom(k) {
    const f = focusId != null;
    g.dist = clamp(g.dist * k, f ? 13 : 24, f ? 38 : 80);
  }
  function wheel(e) {
    e.preventDefault();
    if (e.ctrlKey || focusId != null) zoom(Math.exp(e.deltaY * 16e-4));
    else {
      g.z += e.deltaY * 0.03;
      g.x += e.deltaX * 0.02;
      limit();
    }
  }
  function limit() {
    if (focusId != null) {
      g.pitch = clamp(g.pitch, 0.07, 1.05);
      return;
    }
    const b = bounds();
    g.x = clamp(g.x, b.x0 * 0.55, b.x1 * 0.55);
    g.z = clamp(g.z, b.z0, b.z1);
    g.yaw = clamp(g.yaw, -0.55, 0.55);
  }
  const L = [
    [canvas, "pointerdown", down],
    [canvas, "pointermove", move],
    [canvas, "pointerup", up],
    [canvas, "pointercancel", up],
    [canvas, "wheel", wheel, { passive: false }],
    [window, "resize", resize],
    [document, "visibilitychange", () => {
      hidden = document.hidden;
      kick();
    }],
    [canvas, "webglcontextlost", (e) => {
      e.preventDefault();
      lost = true;
      cancelAnimationFrame(raf);
      raf = 0;
      dropGPU();
      opts.onLost?.();
    }],
    [canvas, "webglcontextrestored", () => {
      lost = false;
      envDirty = true;
      resize.force = true;
      resize();
      kick();
      opts.onRestored?.();
    }],
    [mq, "change", () => {
      if (opts.reduced == null) reduced = mq.matches;
    }]
  ];
  for (const [t, n, f, o] of L) t.addEventListener(n, f, o);
  canvas.style.touchAction = "none";
  const ro = new ResizeObserver(() => resize());
  ro.observe(canvas);
  const tmp = { y: 0, nx: 0, nz: 0 }, labels = [], col = new THREE.Color();
  function step(dt) {
    clock += dt;
    U.uTime.value = clock;
    frame++;
    const want = nowHour();
    if (hour == null) hour = want;
    else {
      let d = want - hour;
      if (d > 12) d -= 24;
      if (d < -12) d += 24;
      const n = Math.abs(d) < 4e-3 ? d : d * (1 - Math.exp(-dt * 1.25));
      if (Math.abs(n) > 1e-5) {
        hour = (hour + n + 24) % 24;
        if (Math.abs(d) > 0.02) envDirty = envDirty || clock - envAt > 0.35;
      }
    }
    const wt = weather.target;
    for (const k in wx) wx[k] = damp(wx[k], k === "wave" ? wt[k] * scenes.wave : k === "cover" ? Math.max(wt[k], 0) * scenes.cover : wt[k], 1.1, dt);
    if (Math.abs(wx.cover - wt.cover * scenes.cover) > 0.02 && clock - envAt > 0.5) envDirty = true;
    U.uWave.value = wx.wave;
    U.uWind.value = wx.wind;
    U.uRain.value = wx.rain;
    sky.set(scenes.hour ?? hour, wx);
    scenes.grade(U, dt);
    U.uFlash.value = weather.flash;
    if (envDirty || clock - envAt > 90) bakeEnv();
    const night = U.uNight.value, amb = U.uAmb.value;
    scene.environmentIntensity = lerp(lerp(0.62, 0.85, smooth(5, 30, sky.el)), 1.5, night);
    sun.color.copy(U.uSunCol.value);
    const m = Math.max(sun.color.r, sun.color.g, sun.color.b, 1e-4);
    sun.color.multiplyScalar(1 / m);
    sun.intensity = m * lerp(1, 1, night);
    hemi.color.copy(amb);
    hemi.groundColor.copy(U.uTeal.value).lerp(amb, 0.35).multiplyScalar(0.75);
    hemi.intensity = lerp(0.95, 1.5, night) + weather.flash * 1.4;
    if (fly) {
      fly.t = Math.min(1, fly.t + dt / fly.sec);
      const e = ease(fly.t);
      for (const k in c) c[k] = lerp(fly.from[k], fly.to[k], e);
      c.dist += Math.sin(Math.PI * e) * fly.lift;
      Object.assign(g, fly.to);
      if (fly.t >= 1) endFly();
    } else {
      if (!ptr.size) {
        const q = Math.exp(-dt * 3.2);
        g.x += vel.x * dt * 45;
        g.z += vel.z * dt * 45;
        g.yaw += vel.yaw * dt * 45;
        g.pitch += vel.pitch * dt * 45;
        for (const k in vel) vel[k] *= q;
        if (focusId == null) g.yaw = damp(g.yaw, 0, 0.12, dt);
        limit();
      }
      for (const k in c) c[k] = damp(c[k], g[k], 9, dt);
    }
    const dr = reduced ? 0 : 1, yaw = c.yaw + dr * (Math.sin(clock * 0.11) * 0.035 + Math.sin(clock * 0.047) * 0.03) + (focusId != null && !fly && !ptr.size ? dr * Math.sin((clock - 0) * 0.13) * 0.1 : 0), pit = c.pitch + dr * Math.sin(clock * 0.083 + 1) * 0.012, di = c.dist * (1 + dr * Math.sin(clock * 0.061) * 0.018);
    shake = Math.max(0, shake - dt * 1.5);
    const sh = shake * shake * 0.55 * dr;
    camera.position.set(c.x + Math.sin(yaw) * Math.cos(pit) * di + Math.sin(clock * 47) * sh, c.y + Math.sin(pit) * di + Math.sin(clock * 53) * sh, c.z + Math.cos(yaw) * Math.cos(pit) * di);
    if (camera.position.y < 1.3) camera.position.y = 1.3;
    camera.lookAt(c.x, c.y, c.z);
    if (sh) camera.rotateZ(Math.sin(clock * 41) * sh * 0.03);
    camera.updateMatrixWorld();
    water.update(camera, yaw);
    const foc = focusId != null ? 15 : 25, sx = c.x, sz = c.z + (foc - 15) * 0.25;
    if (sc.right !== foc) {
      sc.left = sc.bottom = -foc;
      sc.right = sc.top = foc;
      sc.updateProjectionMatrix();
    }
    const tt = foc * 2 / sun.shadow.mapSize.x * 4;
    sun.target.position.set(Math.round(sx / tt) * tt, 0, Math.round(sz / tt) * tt);
    sun.position.copy(U.uKeyDir.value).multiplyScalar(75).add(sun.target.position);
    sun.target.updateMatrixWorld();
    fill.position.set(camera.position.x, camera.position.y + 14, camera.position.z + 8);
    fill.target.position.set(c.x, 0, c.z);
    fill.target.updateMatrixWorld();
    fill.color.copy(amb);
    fill.intensity = lerp(0.35, 0.75, night);
    tintK = Math.max(0, tintK - dt * 0.75);
    const po = post.out.uniforms;
    po.tint.value.copy(col.set(1, 1, 1)).lerp(tintTo, smooth(0, 0.6, tintK));
    po.flash.value = 0;
    po.bloom.value = lerp(0.26, 0.8, night);
    islands.update(dt, clock, c, night);
    life.update(dt, clock, c, night, wx);
    weather.update(dt, clock, c);
    scenes.update(dt, clock, c, night);
  }
  const shadowTurn = () => !noShadow && (frame % 2 === 1 || frame < 4);
  let noShadow = false;
  function draw() {
    renderer.info.reset();
    renderer.shadowMap.needsUpdate = false;
    water.renderReflection(renderer, scene, camera);
    renderer.shadowMap.needsUpdate = shadowTurn();
    post.render(renderer, scene, camera, U);
  }
  function pushLabels() {
    if (!labelCb) return;
    labels.length = 0;
    const oc = islands.list;
    for (const i of oc) {
      v3.set(i.x, i.labelY, i.z);
      const d = v3.distanceTo(camera.position);
      v3.project(camera);
      const x = (v3.x * 0.5 + 0.5) * W, y = (0.5 - v3.y * 0.5) * H;
      labels.push({ id: i.id, x, y, visible: v3.z < 1 && x > -60 && x < W + 60 && y > -40 && y < H + 40 && (focusId == null ? d < 190 : i.id === focusId), scale: clamp(38 / d, 0.42, 1.25), distance: d });
    }
    labelCb(labels);
  }
  function loop(t) {
    raf = 0;
    if (dead || lost || !running || hidden) return;
    raf = requestAnimationFrame(loop);
    const ms = last ? t - last : 16;
    last = t;
    govern(ms);
    step(Math.min(ms, 60) / 1e3);
    draw();
    pushLabels();
  }
  function kick() {
    if (!raf && running && !hidden && !lost && !dead) {
      last = 0;
      raf = requestAnimationFrame(loop);
    }
  }
  applyQuality(opts.quality || "high");
  weather.set(opts.weather || "clear");
  Object.assign(wx, weather.target);
  const api = {
    setIslands(list) {
      islands.set(list || []);
      if (focusId != null && !islands.get(focusId)) focus(null);
      water.setShore(islands.list.filter((i) => !i.floating).map((i) => ({ x: i.x, z: i.z, rot: i.rot, shore: i.shore })));
      if (focusId == null && islands.list.length) {
        const p = list.findIndex((i) => !i.locked && (i.progress || 0) < 1), q = islands.list[Math.max(0, p)];
        g.z = c.z = q.z - 4;
        g.x = c.x = q.x * 0.35;
        limit();
      }
      life.route(islands);
      scenes.fit(islands);
    },
    onPick(cb) {
      pickCb = cb;
    },
    focus,
    setTime(t) {
      timeMode = FIXED[t] != null ? t : "auto";
      envDirty = true;
    },
    setWeather(w) {
      weather.set(w);
      envDirty = true;
    },
    setScene(n) {
      sceneName = scenes.set(n);
      water.mesh.visible = scenes.wet;
      envDirty = true;
      return sceneName;
    },
    ripple(x, y) {
      return ripple(x, y, 1.6);
    },
    celebrate(ok) {
      const i = focusId != null ? islands.get(focusId) : islands.nearest(c.x, c.z);
      if (ok) {
        tintTo.setRGB(1.16, 1.06, 0.86);
        tintK = 1;
        life.cheer(i, c);
        islands.cheer(i);
      } else {
        tintTo.setRGB(0.66, 0.7, 0.92);
        tintK = 1.25;
        shake = 1;
        weather.strike(i ? i.x + 5 : c.x, i ? i.z - 9 : c.z - 12);
        life.gloom(i, c);
        islands.poke(i, -1);
      }
    },
    ready: () => islands.ready || Promise.resolve(),
    pause() {
      running = false;
      cancelAnimationFrame(raf);
      raf = 0;
    },
    resume() {
      running = true;
      kick();
    },
    setQuality(q) {
      auto = false;
      level = 3;
      applyQuality(q);
    },
    labels(cb) {
      labelCb = cb;
    },
    // dispose(true) also gives the WebGL context back at once (the canvas element cannot be reused then)
    dispose(kill) {
      if (dead) return;
      dead = true;
      running = false;
      cancelAnimationFrame(raf);
      endFly();
      ro.disconnect();
      for (const [t, n, f, o] of L) t.removeEventListener(n, f, o);
      post.free();
      if (envRT) envRT.dispose();
      scene.environment = null;
      pm.dispose();
      if (sun.shadow.map) sun.shadow.map.dispose();
      sun.dispose();
      islands.dispose();
      life.dispose();
      scenes.dispose();
      weather.dispose();
      bin.dispose();
      scene.clear();
      renderer.renderLists.dispose();
      renderer.dispose();
      if (kill === true) renderer.forceContextLoss();
    },
    // extras for tests and tuning
    stats: () => ({ calls: renderer.info.render.calls, triangles: renderer.info.render.triangles, geometries: renderer.info.memory.geometries, textures: renderer.info.memory.textures, quality, level, dpr: renderer.getPixelRatio(), ms: ema }),
    shadows(on) {
      noShadow = !on;
    },
    warp(sec) {
      for (let i = 0; i < sec * 30; i++) step(1 / 30);
      draw();
      pushLabels();
    },
    view(o) {
      Object.assign(g, o);
      Object.assign(c, o);
    },
    get time() {
      return hour;
    },
    _: { scene, camera, renderer, U, islands, life, weather, water, sky, post, ctx }
  };
  void waveAt;
  void tmp;
  void setGoal;
  if (opts.time) api.setTime(opts.time);
  if (opts.islands) api.setIslands(opts.islands);
  if (opts.scene) api.setScene(opts.scene);
  api.resume();
  return api;
}
