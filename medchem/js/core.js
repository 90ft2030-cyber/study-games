import { DICT } from "../d/dict.js";
import { WORDS } from "../d/words.js";
import { ABBR, FULL } from "../d/abbr.js";
export const EXAM = 0;
const KEY = "mc1-1";
const fresh = () => ({
  pts: 0,
  streak: 0,
  best: 0,
  name: "",
  q: {},
  done: {},
  film: {},
  words: {},
  days: {},
  lec: {},
  exams: [],
  last: null,
  set: { time: "auto", weather: "clear", scene: "ocean", lang: "ar", tease: true, fx: true, quality: "auto", theme: "auto", cap2: true, muted: false, gloss: false, say: "en" }
});
let raw = null;
try {
  raw = JSON.parse(localStorage.getItem(KEY) || "null");
} catch {
}
const f = fresh();
export const S = Object.assign(f, raw || {}, { set: Object.assign(f.set, raw?.set || {}) });
let t = 0;
export function save() {
  clearTimeout(t);
  t = setTimeout(flush, 150);
}
export function flush() {
  try {
    localStorage.setItem(KEY, JSON.stringify(S));
  } catch {
  }
}
addEventListener("pagehide", flush);
export function wipe() {
  for (const k of Object.keys(S)) delete S[k];
  Object.assign(S, fresh());
  flush();
}
export const dayKey = () => new Date(Date.now()).toLocaleDateString("en-CA");
export const minutesToday = () => Math.floor((S.days[dayKey()] || 0) / 60);
export const $ = (s, r = document) => r.querySelector(s);
export function h(tag, props = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) if (v != null && v !== false) {
    if (k === "html") e.innerHTML = v;
    else if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
    else if (k === "class") e.className = v;
    else e.setAttribute(k, v === true ? "" : v);
  }
  e.append(...kids.flat().filter((x) => x != null && x !== false));
  return e;
}
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const RUN = /[\u0001\u0002]*[A-Za-z0-9ωαβσπ↑↓(][\u0001\u0002A-Za-z0-9ωαβσπ•\[\]'’⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻₀₁₂₃₄₅₆₇₈₉↑↓→✕=·×.:\/+\-–−, ()＆]*[\u0001\u0002]*/g, WORD = /[A-Za-z\u0001\u0002][A-Za-z0-9'’⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻₀₁₂₃₄₅₆₇₈₉\-\u0001\u0002]*/g;
export function md(s) {
  let bold = false;
  const A = "", B = "";
  s = esc(s).replace(/&(amp|lt|gt);/g, (m, k) => ({ amp: "＆", lt: "‹", gt: "›" })[k]);
  let n = 0;
  s = s.replace(/\*\*/g, () => n++ % 2 ? B : A);
  const box = (open, inner, close) => {
    const pre = bold ? "</b>" : "", re = bold ? "<b>" : "";
    const body = inner();
    return pre + open + re + body + (bold ? "</b>" : "") + close + (bold ? "<b>" : "");
  };
  const plain = (t2) => t2.replace(/[\u0001\u0002]/g, (c) => {
    bold = c === A;
    return bold ? "<b>" : "</b>";
  });
  const latinRun = (t2) => {
    let o = "", i = 0;
    for (const m of t2.matchAll(WORD)) {
      o += plain(t2.slice(i, m.index));
      o += /[A-Za-z]/.test(m[0]) ? box('<span class="w">', () => plain(m[0]), "</span>") : plain(m[0]);
      i = m.index + m[0].length;
    }
    return o + plain(t2.slice(i));
  };
  let out = "";
  if (!/[\u0600-\u06ff]/.test(s)) out = /[A-Za-z]/.test(s) ? `<span class="en" dir="ltr">${latinRun(s)}</span>` : plain(s);
  else {
    let i = 0;
    for (const m of s.matchAll(RUN)) {
      let r = m[0], tail = r.match(/[ .,:=·→\-]*$/)[0];
      r = r.slice(0, r.length - tail.length);
      if ((r.match(/\(/g) || []).length > (r.match(/\)/g) || []).length) {
        const k = r.lastIndexOf("(");
        if (k > 0) {
          tail = r.slice(k) + tail;
          r = r.slice(0, k);
        }
      }
      if (!r) continue;
      out += plain(s.slice(i, m.index)) + box('<span class="en" dir="ltr">', () => latinRun(r), "</span>");
      i = m.index + r.length;
    }
    out += plain(s.slice(i));
  }
  return out.replace(/<b><\/b>/g, "").replace(/＆/g, "&amp;").replace(/‹/g, "&lt;").replace(/›/g, "&gt;");
}
export const isAr = (s) => /[\u0600-\u06ff]/.test(s);
export const shuffle = (a) => {
  a = [...a];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.random() * (i + 1) | 0;
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const norm = (s) => s.toLowerCase().replace(/[–-]/g, " ").replace(/ae/g, "e"), FRE = new RegExp(`(${[...FULL].sort((a, b) => b.length - a.length).join("|")})(s?)(?![A-Za-z0-9]|-[A-Za-z0-9])`, "g");
export function full(s, seen = /* @__PURE__ */ new Set(), avoid = "") {
  s = String(s);
  const av = new Set(norm(avoid).match(/[a-z]{4,}/g) || []);
  return s.replace(FRE, (m, k, pl, i) => {
    if (/[A-Za-z0-9\-\u0640]/.test(s[i - 1] || "") || seen.has(k)) return m;
    const name = ABBR[k][0], n = norm(name);
    if (n.split(" ").some((w) => av.has(w))) return m;
    seen.add(k);
    if (norm(s).includes(n)) return m;
    const low = /[a-z,;] \**$/i.test(s.slice(0, i)) && !/^(Group|Middle|Epstein|Haemo)/.test(name) ? name[0].toLowerCase() + name.slice(1) : name, nm = low + (pl ? /s$/.test(name) ? "" : "s" : "");
    return s[i - 1] === "(" && s[i + m.length] === ")" ? `${nm}, ${m}` : `${nm} (${m})`;
  });
}
export const abbr = (w) => {
  const c = w.replace(/[\u0001\u0002₀₁₂₃₄₅₆₇₈₉⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]/g, "").replace(/[’']s?$/, "");
  for (const k of [c, c.replace(/s$/, ""), c.replace(/^a(?=nti-)/, "A")]) if (Object.hasOwn(ABBR, k)) return [k, ABBR[k][1], ABBR[k][0]];
  return null;
};
const clean = (w) => w.toLowerCase().replace(/[’']s$/, "").replace(/[^a-z0-9\-]/g, "");
export function lookup(w) {
  const c = clean(w);
  if (!c) return null;
  const ab = abbr(w);
  if (ab) return [c, ab[1], ab[2]];
  if (/^[A-Z0-9]+-/.test(w)) {
    const i = w.lastIndexOf("-"), l = abbr(w.slice(0, i)), r = l && lookup(w.slice(i + 1));
    if (l) return [c, [l[1], r?.[1]].filter(Boolean).join(" + "), `${l[2]} ${w.slice(i + 1)}`];
  }
  const t2 = [c, c.replace(/ies$/, "y"), c.replace(/es$/, ""), c.replace(/s$/, ""), c.replace(/ed$/, ""), c.replace(/ed$/, "e"), c.replace(/ing$/, ""), c.replace(/ing$/, "e"), c.replace(/ly$/, ""), c.replace(/al$/, "")];
  for (const k of t2) if (DICT[k]) return [k, DICT[k]];
  if (c.includes("-")) {
    const p = c.split("-").map((x) => lookup(x)?.[1]).filter(Boolean);
    if (p.length) return [c, p.join(" + ")];
  }
  return [c, null];
}
let popT = 0;
export function showWord(el) {
  document.querySelectorAll(".w.hit").forEach((x) => x.classList.remove("hit"));
  el.classList.add("hit");
  const [k, m, en] = lookup(el.textContent) || [];
  if (!k) return;
  const p = $("#pop"), has = S.words[k], say = (l) => dispatchEvent(new CustomEvent("say-word", { detail: { k, l, t: el.textContent, m } }));
  p.replaceChildren(h("div", {}, h("b", {}, el.textContent), en ? h("p", { class: "long", dir: "ltr", lang: "en" }, en) : null, h("span", {}, m || "ما عندي ترجمتها")));
  p.append(h("button", { class: "btn sm", "aria-label": "انطق الكلمة بالإنجليزي", onclick: () => say(["en"]) }, "🔊 انطقها"));
  if (S.set.say !== "off") say(["en"]);
  if (m) p.append(h("button", { class: "btn sm", onclick: (e) => {
    if (S.words[k]) delete S.words[k];
    else S.words[k] = { m: en ? `${en} = ${m}` : m, n: 0 };
    save();
    e.target.textContent = S.words[k] ? "محفوظة ✓" : "+ كلماتي";
  } }, has ? "محفوظة ✓" : "+ كلماتي"));
  p.classList.add("on");
  clearTimeout(popT);
  popT = setTimeout(hideWord, 9e3);
}
const SMALL = new Set("a an the of is are was were be been to in on at by or and as it its if so do does did for from with that this these those has have had he she they we you i not no vs than then which who into can may will would".split(" "));
const short = (m) => m.replace(/\(.*?\)/g, "").split(/[\/،؛:]/)[0].trim();
function gloss(root) {
  for (const w of root.querySelectorAll(".w:not([data-m])")) {
    const c = clean(w.textContent);
    const m = !SMALL.has(c) && lookup(w.textContent)?.[1];
    w.dataset.m = m ? short(m) : "";
  }
}
let watch = null;
const gBtns = /* @__PURE__ */ new Set();
export function setGloss(on) {
  S.set.gloss = on;
  save();
  document.documentElement.classList.toggle("gl", on);
  watch?.disconnect();
  watch = null;
  if (on) {
    gloss(document.body);
    watch = new MutationObserver((l) => {
      for (const m of l) for (const n of m.addedNodes) if (n.nodeType === 1) gloss(n);
    });
    watch.observe(document.body, { childList: true, subtree: true });
  }
  for (const b of gBtns) if (b.isConnected) b.setAttribute("aria-pressed", on);
  else gBtns.delete(b);
}
export const glossBtn = (cls) => {
  const b = h("button", { class: cls, "aria-pressed": String(S.set.gloss), onclick: () => setGloss(!S.set.gloss) }, "🌐 ترجمة");
  setTimeout(() => gBtns.add(b));
  return b;
};
export function hideWord() {
  $("#pop")?.classList.remove("on");
  document.querySelectorAll(".w.hit").forEach((x) => x.classList.remove("hit"));
}
export function toast(t2) {
  const p = $("#pop");
  p.replaceChildren(h("div", {}, t2));
  p.classList.add("on");
  clearTimeout(popT);
  popT = setTimeout(hideWord, 3200);
}
const bag = { ok: [], no: [] };
export function pickWord(ok) {
  const k = ok ? "ok" : "no";
  if (!bag[k].length) bag[k] = shuffle(WORDS[k].map((_, i2) => i2));
  const i = bag[k].pop();
  return { i, w: WORDS[k][i] };
}
const stack = [];
let onChange = () => {
};
export const pages = {
  onChange: (f2) => {
    onChange = f2;
  },
  get depth() {
    return stack.length;
  },
  open(title, build, { tint, onclose } = {}) {
    const el = h("section", { class: "page", role: "dialog", "aria-label": title });
    if (tint) el.style.setProperty("--tint", tint);
    const pg = { el, clean: [], title };
    pg.on = (f2) => pg.clean.push(f2);
    if (onclose) pg.on(onclose);
    const bar = h("div", { class: "bar2" }, h("button", { class: "ic", "aria-label": "رجوع", onclick: () => pages.close() }, "→"), h("h2", { html: md(title) }), glossBtn("glb"));
    el.append(bar);
    pg.bar = bar;
    stack.push(pg);
    document.body.append(el);
    build(el, pg);
    onChange(stack.length);
    return pg;
  },
  close() {
    const p = stack.pop();
    if (!p) return;
    p.clean.forEach((f2) => {
      try {
        f2();
      } catch (e) {
        console.warn(e);
      }
    });
    p.el.remove();
    hideWord();
    onChange(stack.length);
    stack.at(-1)?.refresh?.();
  },
  closeAll() {
    while (stack.length) pages.close();
  }
};
export function table(rows) {
  return h("div", { class: "tw" }, h("table", {}, h("thead", {}, h("tr", {}, rows[0].map((c) => h("th", { html: md(c) })))), h("tbody", {}, rows.slice(1).map((r) => h("tr", {}, r.map((c, i) => h(i ? "td" : "th", { html: md(c) })))))));
}
