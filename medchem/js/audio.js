import { clip, dictClip } from "./voices.js";
let ac = null, master, ambBus, fxBus, noiseBuf = {}, muted = false, live = {};
const AKEY = "mc1-amb";
let mix = {};
try {
  mix = JSON.parse(localStorage.getItem(AKEY) || "{}");
} catch {
}
const R = Math.random, rnd = (a, b) => a + R() * (b - a);
function noise(kind) {
  if (noiseBuf[kind]) return noiseBuf[kind];
  const n = ac.sampleRate * 6, x = ac.sampleRate * 0.5 | 0, raw = new Float32Array(n + x);
  let b = 0, p = [0, 0, 0];
  for (let i = 0; i < n + x; i++) {
    const w = R() * 2 - 1;
    if (kind === "brown") {
      b = (b + 0.02 * w) / 1.02;
      raw[i] = b * 3.2;
    } else if (kind === "pink") {
      p[0] = 0.997 * p[0] + w * 0.029;
      p[1] = 0.963 * p[1] + w * 0.097;
      p[2] = 0.57 * p[2] + w * 0.3;
      raw[i] = (p[0] + p[1] + p[2] + w * 0.1) * 0.5;
    } else raw[i] = w * 0.6;
  }
  const buf = ac.createBuffer(1, n, ac.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = i < x ? raw[i] * Math.sqrt(i / x) + raw[n + i] * Math.sqrt(1 - i / x) : raw[i];
  return noiseBuf[kind] = buf;
}
const G = (v, to) => {
  const g = ac.createGain();
  g.gain.value = v;
  if (to) g.connect(to);
  return g;
};
const F = (type, f, q, to) => {
  const n = ac.createBiquadFilter();
  n.type = type;
  n.frequency.value = f;
  n.Q.value = q;
  n.connect(to);
  return n;
};
const N = (kind, to, rate = 1) => {
  const s = ac.createBufferSource();
  s.buffer = noise(kind);
  s.loop = true;
  s.playbackRate.value = rate;
  s.connect(to);
  s.start(0, R() * 5);
  return s;
};
const lfo = (f, amt, param) => {
  const o = ac.createOscillator(), g = G(amt);
  o.frequency.value = f;
  o.connect(g);
  g.connect(param);
  o.start();
  return o;
};
function tone(to, t, f0, f1, dur, vol, type = "sine", at = 8e-3) {
  const o = ac.createOscillator(), g = G(0, to);
  o.type = type;
  o.frequency.setValueAtTime(f0, t);
  if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vol, t + at);
  g.gain.exponentialRampToValueAtTime(1e-4, t + dur);
  o.connect(g);
  o.start(t);
  o.stop(t + dur + 0.03);
  return o;
}
function burst(to, t, dur, vol, type, f0, f1 = f0, q = 1, kind = "white", at = 4e-3) {
  const s = ac.createBufferSource(), g = G(0, to), f = F(type, f0, q, g);
  s.buffer = noise(kind);
  f.frequency.setValueAtTime(f0, t);
  f.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t + dur);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vol, t + at);
  g.gain.exponentialRampToValueAtTime(1e-4, t + dur);
  s.connect(f);
  s.start(t, R() * 4, dur + 0.05);
}
const every = (a, b, fn, L) => {
  const go = () => {
    L.tm = setTimeout(() => {
      if (!ac || document.hidden) return go();
      fn(ac.currentTime + 0.05);
      go();
    }, rnd(a, b) * 1e3);
  };
  go();
};
const AMB = {
  waves: ["أمواج البحر", (o, L) => {
    const a = G(0.35, o), f = F("lowpass", 700, 0.4, a);
    L.s.push(N("pink", f), lfo(0.09, 0.26, a.gain), lfo(0.09, 380, f.frequency));
    const b = G(0.18, o);
    L.s.push(N("brown", b), lfo(0.053, 0.1, b.gain));
  }],
  rain: ["مطر", (o, L) => {
    const g = G(0.3, o);
    L.s.push(N("white", F("bandpass", 5200, 0.35, g)), N("pink", F("highpass", 900, 0.5, G(0.32, o))));
    every(0.04, 0.16, (t) => burst(o, t, 0.03, rnd(0.02, 0.07), "bandpass", rnd(1800, 5200), 1500, 6), L);
  }],
  thunder: ["رعد", (o, L) => {
    L.s.push(N("brown", G(0.12, o)));
    every(9, 26, (t) => {
      burst(o, t, 0.5, 0.5, "lowpass", 900, 90, 0.5, "brown");
      burst(o, t + 0.25, rnd(3, 5), 0.9, "lowpass", 220, 45, 0.6, "brown", 0.3);
    }, L);
  }],
  birds: ["غابة وطيور", (o, L) => {
    L.s.push(N("pink", F("lowpass", 900, 0.3, G(0.1, o))));
    every(0.7, 3.4, (t) => {
      const f = rnd(2200, 4600), n = 2 + R() * 5 | 0, v = rnd(0.03, 0.1);
      for (let i = 0; i < n; i++) tone(o, t + i * rnd(0.09, 0.16), f * rnd(0.9, 1.2), f * rnd(0.75, 1.35), 0.09, v);
    }, L);
  }],
  river: ["نهر", (o, L) => {
    const f = F("bandpass", 900, 0.7, G(0.4, o));
    L.s.push(N("white", f), lfo(0.7, 260, f.frequency), N("pink", F("highpass", 1600, 0.5, G(0.16, o))));
    every(0.1, 0.5, (t) => tone(o, t, rnd(380, 800), rnd(700, 1300), 0.07, rnd(0.01, 0.035)), L);
  }],
  wind: ["هوا", (o, L) => {
    const g = G(0.3, o), f = F("bandpass", 420, 1.6, g);
    L.s.push(N("pink", f), lfo(0.07, 240, f.frequency), lfo(0.11, 0.17, g.gain));
  }],
  fire: ["نار", (o, L) => {
    L.s.push(N("brown", F("lowpass", 420, 0.5, G(0.4, o))));
    every(0.05, 0.4, (t) => burst(o, t, rnd(0.01, 0.05), rnd(0.05, 0.3), "bandpass", rnd(900, 4200), 900, 3), L);
  }],
  crickets: ["ليل وصراصير", (o, L) => {
    L.s.push(N("pink", F("lowpass", 500, 0.3, G(0.06, o))));
    every(0.5, 1.1, (t) => {
      const f = rnd(4100, 4700);
      for (let i = 0; i < 4; i++) tone(o, t + i * 0.045, f, f, 0.035, 0.045, "triangle");
    }, L);
  }],
  train: ["قطار", (o, L) => {
    L.s.push(N("brown", F("lowpass", 260, 0.6, G(0.5, o))));
    let k = 0;
    every(0.5, 0.52, (t) => {
      if (k++ % 3 < 2) {
        burst(o, t, 0.09, 0.3, "lowpass", 420, 120, 1, "brown");
        burst(o, t + 0.13, 0.08, 0.22, "lowpass", 380, 120, 1, "brown");
      }
    }, L);
  }],
  cafe: ["كوفي", (o, L) => {
    for (const f of [350, 620, 1100]) {
      const g = G(0.13, o), b = F("bandpass", f, 2.2, g);
      L.s.push(N("pink", b, rnd(0.8, 1.1)), lfo(rnd(1.2, 3.1), 0.07, g.gain), lfo(rnd(0.3, 0.8), f * 0.22, b.frequency));
    }
    every(2, 7, (t) => {
      tone(o, t, 2900, 2850, 0.22, 0.035, "triangle");
      tone(o, t + 0.09, 3700, 3650, 0.18, 0.02, "triangle");
    }, L);
  }],
  brown: ["ضجيج بني للتركيز", (o, L) => {
    L.s.push(N("brown", G(0.6, o)));
  }],
  pad: ["نغمة هادية", (o, L) => {
    const f = F("lowpass", 900, 0.5, G(0.5, o));
    [110, 164.8, 220, 277.2, 329.6].forEach((x, i) => {
      const g = G(0.05, f);
      for (const d of [-4, 5]) {
        const s = ac.createOscillator();
        s.type = "triangle";
        s.frequency.value = x;
        s.detune.value = d;
        s.connect(g);
        s.start();
        L.s.push(s);
      }
      L.s.push(lfo(0.03 + i * 0.017, 0.04, g.gain));
    });
  }]
};
const arp = (o, t, fs, step, dur, v, type) => fs.forEach((f, i) => tone(o, t + i * step, f, f, dur, v, type));
const growl = (o, t, f0, f1, dur, v, lp = 900, vib = 22) => {
  const f = F("lowpass", lp, 2, G(1, o)), x = tone(f, t, f0, f1, dur, v, "sawtooth", 0.06);
  const l = ac.createOscillator(), g = G(f0 * 0.16);
  l.frequency.value = vib;
  l.connect(g);
  g.connect(x.frequency);
  l.start(t);
  l.stop(t + dur);
};
const SFX = {
  tap: (o, t) => tone(o, t, 620, 480, 0.06, 0.16, "triangle"),
  pop: (o, t) => tone(o, t, 340, 900, 0.09, 0.25),
  tick: (o, t) => tone(o, t, 1900, 1700, 0.03, 0.12, "square"),
  ok: (o, t) => {
    arp(o, t, [659, 988, 1319], 0.075, 0.34, 0.2, "triangle");
    arp(o, t, [659, 988, 1319], 0.075, 0.5, 0.07);
  },
  no: (o, t) => {
    growl(o, t, 170, 120, 0.22, 0.22, 700, 7);
    growl(o, t + 0.2, 130, 70, 0.42, 0.24, 600, 7);
  },
  combo: (o, t) => arp(o, t, [523, 659, 784, 1047, 1319], 0.055, 0.3, 0.16, "triangle"),
  win: (o, t) => {
    arp(o, t, [523, 523, 523, 698, 880], 0.12, 0.3, 0.16, "triangle");
    arp(o, t + 0.6, [698, 880, 1047], 1e-3, 1, 0.1, "triangle");
  },
  levelup: (o, t) => arp(o, t, [392, 494, 587, 784, 988], 0.07, 0.35, 0.15, "triangle"),
  whoosh: (o, t) => burst(o, t, 0.42, 0.45, "bandpass", 300, 3200, 1.3, "white", 0.16),
  slide: (o, t) => tone(o, t, 1300, 240, 0.6, 0.2, "sine"),
  splash: (o, t) => {
    burst(o, t, 0.7, 0.6, "lowpass", 4200, 420, 0.6);
    burst(o, t + 0.08, 0.9, 0.25, "highpass", 2400, 1200, 0.5, "white", 0.1);
    for (let i = 0; i < 7; i++) tone(o, t + 0.2 + i * 0.07, rnd(400, 900), rnd(900, 1600), 0.06, 0.05);
  },
  boing: (o, t) => {
    const x = tone(o, t, 180, 330, 0.6, 0.28, "triangle");
    const l = ac.createOscillator(), g = G(80);
    l.frequency.setValueAtTime(18, t);
    l.frequency.linearRampToValueAtTime(6, t + 0.6);
    l.connect(g);
    g.connect(x.frequency);
    l.start(t);
    l.stop(t + 0.6);
  },
  anvil: (o, t) => {
    for (const [f, v] of [[523, 0.2], [1310, 0.17], [2093, 0.12], [3270, 0.08], [4410, 0.05]]) tone(o, t, f, f * 0.995, 1.3, v, "triangle", 1e-3);
    burst(o, t, 0.07, 0.7, "lowpass", 3200, 300);
  },
  crash: (o, t) => {
    burst(o, t, 1.1, 0.7, "lowpass", 6200, 500, 0.4);
    for (let i = 0; i < 12; i++) tone(o, t + rnd(0, 0.6), rnd(1800, 5200), rnd(1200, 3200), rnd(0.05, 0.25), 0.05, "triangle", 1e-3);
  },
  laugh: (o, t) => {
    for (let i = 0; i < 6; i++) growl(o, t + i * 0.15, 330 - i * 14, 230 - i * 10, 0.11, 0.2, 1500, 40);
  },
  applause: (o, t) => {
    for (let i = 0; i < 90; i++) burst(o, t + rnd(0, 2) ** 1.05, 0.025, rnd(0.05, 0.2), "bandpass", rnd(900, 2400), 900, 1.4);
  },
  drum: (o, t) => {
    for (let i = 0; i < 14; i++) burst(o, t + i * 0.055, 0.06, 0.1 + i * 0.015, "bandpass", 900, 500, 0.7);
    tone(o, t + 0.82, 130, 45, 0.5, 0.6);
    burst(o, t + 0.82, 0.5, 0.35, "highpass", 4e3, 6e3, 0.5);
  },
  sparkle: (o, t) => {
    for (let i = 0; i < 9; i++) tone(o, t + i * 0.05, rnd(1800, 4200), rnd(1800, 4200), 0.22, 0.06);
  },
  alarm: (o, t) => arp(o, t, [880, 660, 880, 660, 880, 660], 0.16, 0.16, 0.14, "square"),
  thunder: (o, t) => {
    burst(o, t, 0.4, 0.8, "lowpass", 1800, 120, 0.5, "brown");
    burst(o, t + 0.2, 2.2, 1, "lowpass", 240, 45, 0.6, "brown", 0.15);
  },
  fart: (o, t) => growl(o, t, 95, 58, 0.62, 0.5, 520, 34),
  donkey: (o, t) => {
    for (let i = 0; i < 3; i++) {
      growl(o, t + i * 0.5, 520, 610, 0.2, 0.22, 1900, 28);
      growl(o, t + 0.22 + i * 0.5, 230, 170, 0.26, 0.28, 1100, 22);
    }
  },
  chicken: (o, t) => {
    for (const [d, f] of [[0, 620], [0.16, 640], [0.32, 610], [0.5, 940]]) growl(o, t + d, f, f * (d === 0.5 ? 1.25 : 0.8), d === 0.5 ? 0.3 : 0.08, 0.2, 2600, 30);
  },
  cow: (o, t) => {
    growl(o, t, 135, 165, 0.5, 0.4, 620, 9);
    growl(o, t + 0.45, 165, 110, 0.9, 0.4, 560, 9);
  },
  sheep: (o, t) => growl(o, t, 430, 370, 0.85, 0.3, 1500, 13),
  lion: (o, t) => {
    growl(o, t, 95, 150, 0.5, 0.6, 700, 31);
    growl(o, t + 0.45, 150, 60, 1.2, 0.7, 640, 27);
    burst(o, t + 0.1, 1.4, 0.4, "lowpass", 900, 200, 0.7, "pink", 0.3);
  },
  falcon: (o, t) => {
    for (let i = 0; i < 3; i++) {
      tone(o, t + i * 0.24, 3100, 2300, 0.22, 0.13, "sawtooth");
    }
  },
  rocket: (o, t) => {
    burst(o, t, 2, 0.8, "lowpass", 260, 2600, 0.6, "white", 0.4);
    tone(o, t, 60, 240, 1.8, 0.3, "sawtooth", 0.3);
  },
  firework: (o, t) => {
    tone(o, t, 500, 2100, 0.5, 0.1);
    burst(o, t + 0.5, 0.8, 0.7, "lowpass", 2600, 160, 0.5);
    for (let i = 0; i < 24; i++) burst(o, t + 0.6 + rnd(0, 0.9), 0.02, 0.15, "highpass", 3600, 3600);
  },
  scratch: (o, t) => {
    burst(o, t, 0.16, 0.5, "bandpass", 900, 3400, 3);
    burst(o, t + 0.17, 0.24, 0.5, "bandpass", 3e3, 500, 3);
  },
  explosion: (o, t) => {
    burst(o, t, 1.3, 1, "lowpass", 1600, 60, 0.5, "brown");
    burst(o, t, 0.3, 0.6, "lowpass", 5e3, 600);
  },
  bubbles: (o, t) => {
    for (let i = 0; i < 10; i++) tone(o, t + i * 0.08, rnd(300, 700), rnd(900, 1500), 0.07, 0.09);
  }
};
function boot() {
  if (ac) return;
  const C = window.AudioContext || window.webkitAudioContext;
  if (!C) return;
  ac = new C({ latencyHint: "interactive" });
  const comp = ac.createDynamicsCompressor();
  comp.connect(ac.destination);
  master = G(muted ? 0 : 1, comp);
  ambBus = G(1, master);
  fxBus = G(0.8, master);
  try {
    if (navigator.audioSession) navigator.audioSession.type = "playback";
  } catch {
  }
}
const wake = () => {
  if (ac && ac.state !== "running" && !document.hidden) ac.resume().catch(() => {
  });
};
document.addEventListener("visibilitychange", () => {
  if (!ac) return;
  if (document.hidden) ac.suspend().catch(() => {
  });
  else wake();
});
function start(id) {
  if (!ac || live[id] || !AMB[id]) return;
  const L = { s: [], g: G(0, ambBus) };
  AMB[id][1](L.g, L);
  live[id] = L;
  L.g.gain.setTargetAtTime(mix[id], ac.currentTime, 0.8);
}
function stop(id) {
  const L = live[id];
  if (!L) return;
  delete live[id];
  clearTimeout(L.tm);
  L.g.gain.setTargetAtTime(0, ac.currentTime, 0.3);
  setTimeout(() => {
    L.s.forEach((s) => {
      try {
        s.stop();
      } catch {
      }
    });
    L.g.disconnect();
  }, 1500);
}
let voice = null, sayN = 0;
const stopWord = () => {
  try {
    voice?.stop();
  } catch {
  }
  voice = null;
};
export const Sound = {
  unlock() {
    boot();
    wake();
    for (const id in mix) if (mix[id] > 0) start(id);
  },
  get ctx() {
    return ac;
  },
  get out() {
    return master;
  },
  sfx(n) {
    if (!ac || muted || !SFX[n]) return;
    wake();
    try {
      SFX[n](fxBus, ac.currentTime + 0.01);
    } catch (e) {
      console.warn("sfx", n, e);
    }
  },
  names: Object.keys(SFX),
  ambience: {
    list: Object.entries(AMB).map(([id, v]) => ({ id, ar: v[0] })),
    get: () => ({ ...mix }),
    set(id, v) {
      mix[id] = v;
      if (!v) delete mix[id];
      try {
        localStorage.setItem(AKEY, JSON.stringify(mix));
      } catch {
      }
      if (!ac) return;
      if (v > 0) {
        start(id);
        live[id]?.g.gain.setTargetAtTime(v, ac.currentTime, 0.1);
      } else stop(id);
    },
    preset(o) {
      for (const id of Object.keys(mix)) this.set(id, 0);
      for (const id in o) this.set(id, o[id]);
    },
    presets: [["بحر هادي", { waves: 0.6, birds: 0.15 }], ["مطر ورعد", { rain: 0.55, thunder: 0.6 }], ["غابة", { birds: 0.5, river: 0.4, wind: 0.2 }], ["ليل ونار", { crickets: 0.4, fire: 0.5 }], ["تركيز", { brown: 0.6 }], ["كوفي ومطر", { cafe: 0.5, rain: 0.3 }]]
  },
  setMuted(b) {
    muted = b;
    if (master) master.gain.setTargetAtTime(b ? 0 : 1, ac.currentTime, 0.05);
    if (b) stopWord();
  },
  get muted() {
    return muted;
  },
  duck(on) {
    if (ambBus) ambBus.gain.setTargetAtTime(on ? 0.25 : 1, ac.currentTime, 0.4);
  },
  /** say a dictionary word: langs in order, e.g. ['en','ar']. Words without a recording use the phone's own voice */
  async say(k, langs, text, mean) {
    if (muted) return;
    boot();
    wake();
    const my = ++sayN;
    stopWord();
    try {
      speechSynthesis.cancel();
    } catch {
    }
    for (const l of langs) {
      const b = await dictClip(k, l, ac);
      if (my !== sayN) return;
      if (b) await new Promise((d) => {
        stopWord();
        voice = ac.createBufferSource();
        voice.buffer = b;
        voice.connect(master);
        voice.onended = d;
        voice.start();
      });
      else {
        const t = l === "en" ? text : mean;
        if (t && window.speechSynthesis) await new Promise((d) => {
          const u = new SpeechSynthesisUtterance(t);
          u.lang = l === "en" ? "en-US" : "ar-SA";
          u.rate = 0.9;
          u.onend = u.onerror = d;
          speechSynthesis.speak(u);
          setTimeout(d, 5e3);
        });
      }
      if (my !== sayN) return;
    }
  },
  word(ok, i) {
    if (muted || !ac) return;
    sayN++;
    stopWord();
    clip(`w/${ok ? "ok" : "no"}${i}`, ac).then((b) => {
      if (!b) return;
      stopWord();
      voice = ac.createBufferSource();
      voice.buffer = b;
      voice.connect(master);
      voice.start();
    });
  }
};
