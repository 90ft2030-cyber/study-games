import { S, save, h, md, $, glossBtn } from "./core.js";
import { card, reaction, score, setStage } from "./quiz.js";
import { Sound } from "./audio.js";
const NAMES = { saud: "سعود", dr: "الدكتور", noura: "نورة", jad: "الجد", germ: "المركب", narr: "المذيع" };
let stage = null;
export async function getStage() {
  if (!stage) {
    stage = await import("./stage.js");
    setStage(stage);
  }
  return stage;
}
export async function playFilm(list, start, { tint, onDone } = {}) {
  Sound.unlock();
  Sound.duck(true);
  let i = start, ctl = null, scene = null, playing = true, rate = S.set.rate || 1, closed = false;
  const st = h("div", { class: "st" }), who = h("div", { class: "who" }), ln = h("div", { class: "ln", "aria-live": "off" }), tl = h("i"), ti = h("div", { class: "chip", style: "flex:1;min-width:0;overflow:hidden" });
  const bPlay = h("button", { onclick: () => toggle() }, "⏸ وقف"), bLang = h("button", { onclick: () => {
    S.set.lang = S.set.lang === "ar" ? "en" : "ar";
    save();
    lab();
    ctl?.setLang(S.set.lang);
    cap(cur);
  } }, ""), bRate = h("button", { onclick: () => {
    rate = { 1: 1.25, 1.25: 1.5, 1.5: 0.85, 0.85: 1 }[rate] || 1;
    S.set.rate = rate;
    save();
    bRate.textContent = "×" + rate;
    ctl?.setRate(rate);
  } }, "×" + rate);
  const lab = () => {
    const ar = S.set.lang === "ar";
    bLang.setAttribute("aria-label", "لغة الشرح");
    bLang.innerHTML = `<span class="lg${ar ? " on" : ""}">عربي</span><span class="lg${ar ? "" : " on"}">English</span>`;
  };
  bLang.className = "lgs";
  lab();
  let cur = -1;
  const el = h("section", { id: "film", role: "dialog", "aria-label": "مشهد الشرح" }, st, h("div", { class: "hd" }, h("button", { class: "chip", "aria-label": "إغلاق", onclick: close }, "✕"), ti, glossBtn("chip")), h("div", { class: "cap" }, who, ln, h("div", { class: "tl" }, tl), h("div", { class: "ct" }, h("button", { onclick: () => ctl?.seek(Math.max(0, cur - 1)) }, "↺ أعد"), bPlay, h("button", { onclick: () => ctl?.seek(cur + 1) }, "تخطى"), bLang, bRate)));
  document.body.append(el);
  dispatchEvent(new Event("film-open"));
  function toggle(f) {
    playing = f ?? !playing;
    bPlay.textContent = playing ? "⏸ وقف" : "▶ كمل";
    playing ? ctl?.resume() : ctl?.pause();
  }
  function cap(k) {
    cur = k;
    const l = scene?.lines[k];
    if (!l || l.quiz) {
      ln.textContent = "";
      who.textContent = "";
      return;
    }
    tl.style.width = (k + 1) / scene.lines.length * 100 + "%";
    who.textContent = NAMES[l.w] || "";
    const ar = S.set.lang === "ar";
    ln.innerHTML = md(ar ? l.ar : l.en) + (S.set.cap2 ? `<small dir="${ar ? "ltr" : "rtl"}">${md(ar ? l.en : l.ar)}</small>` : "");
  }
  function quiz(q) {
    return new Promise((res) => {
      const Q = { id: `film-${scene.id}-${scene.lines.findIndex((l) => l.quiz === q)}`, q: q.q, o: q.o, a: q.a, w: q.why, lec: scene.id.slice(1).split("-")[0] };
      let out = null;
      const c = card(Q, { onAnswer: async (ok) => {
        score(Q, ok, false);
        const word = await reaction(ok, ok ? "كمّل!" : "اقرأ الشرح وكمّل");
        out = { ok, word };
        box.append(h("button", { class: "btn", style: "width:100%;margin-top:14px", onclick: () => {
          box.remove();
          res(out);
        } }, "كمّل المشهد ←"));
        box.scrollTo({ top: 9e3, behavior: "smooth" });
      } });
      const box = h("div", { class: "qz" }, c);
      el.append(box);
      if (closed) res({ ok: true, word: "" });
    });
  }
  async function load(k) {
    i = k;
    scene = list[k];
    ti.textContent = `${k + 1}/${list.length} · ${scene.title}`;
    ln.textContent = "لحظة، الممثلين يلبسون...";
    who.textContent = "";
    tl.style.width = "0";
    const my = scene;
    try {
      const s = await getStage();
      if (closed) return;
      ctl?.stop();
      st.replaceChildren();
      ctl = await s.playScene(st, scene, { lang: S.set.lang, rate, muted: S.set.muted, onLine: (n) => cap(typeof n === "number" ? n : cur + 1), onQuiz: quiz, onEnd: () => {
        if (scene === my) end();
      } });
      if (rate !== 1) ctl.setRate(rate);
      if (closed) ctl.stop();
    } catch (e) {
      console.error(e);
      ln.textContent = "تعذر تشغيل المشهد ثلاثي الأبعاد على هالجهاز.";
    }
  }
  function end() {
    S.film[scene.id] = 1;
    save();
    onDone?.(scene.id);
    Sound.sfx("win");
    const more = i + 1 < list.length;
    const box = h("div", { class: "qz" }, h("h1", {}, "خلص المشهد! 🎬"), h("p", {}, more ? `الجاي: ${list[i + 1].title}` : "خلصت كل مشاهد المحاضرة."), h("div", { class: "row" }, more ? h("button", { class: "btn", onclick: () => {
      box.remove();
      load(i + 1);
    } }, "المشهد الجاي ←") : null, h("button", { class: "btn alt", onclick: () => {
      box.remove();
      load(i);
    } }, "↺ أعده"), h("button", { class: "btn alt", onclick: close }, "رجوع")));
    el.append(box);
  }
  function close() {
    if (closed) return;
    closed = true;
    try {
      ctl?.stop();
    } catch (e) {
      console.warn(e);
    }
    el.remove();
    Sound.duck(false);
    document.removeEventListener("visibilitychange", vis);
    removeEventListener("say-word", hush);
    dispatchEvent(new Event("film-close"));
  }
  const vis = () => {
    if (document.hidden && playing) toggle(false);
  };
  document.addEventListener("visibilitychange", vis);
  const hush = () => {
    if (playing) toggle(false);
  };
  addEventListener("say-word", hush);
  await load(i);
}
