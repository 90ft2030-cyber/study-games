import { finalQs } from "../d/final.js";
import { finPartQs } from "../d/fin.js";
import { GROUPS, diffQs } from "../d/diff.js";
import { setGloss, S, save, h, md, pages, shuffle, wipe, toast, minutesToday, EXAM, $ } from "./core.js";
import { practice, exam } from "./quiz.js";
import { openTop, openDiff, openFinal, testFinal, openParts, testParts, factQs, caseQs, tutorQs, altOf } from "./lecture.js";
import { Sound } from "./audio.js";
import { calcQs } from "./calc.js";
const seg = (opts, cur, on) => {
  const d = h("div", { class: "seg", role: "group" });
  const draw = (c) => d.replaceChildren(...opts.map(([v, t]) => h("button", { class: v === c ? "on" : "", "aria-pressed": v === c, onclick: () => {
    Sound.sfx("tap");
    on(v);
    draw(v);
  } }, t)));
  draw(cur);
  return d;
};
const card = (t, ...k) => h("div", { class: "card" }, h("h3", {}, t), ...k);
export function settings(world, apply) {
  pages.open("العالم والإعدادات", (el) => {
    const set = (k, v) => {
      S.set[k] = v;
      save();
      apply(k, v);
    };
    const opt = (k, o) => seg(o, S.set[k], (v) => set(k, v));
    el.append(
      card("الخلفية", opt("scene", [["ocean", "🌊 محيط"], ["desert", "🏜️ صحرا"], ["forest", "🌲 غابة"], ["snow", "❄️ ثلج"], ["space", "🚀 فضاء"]])),
      card("الوقت", opt("time", [["auto", "⏱️ مع وقتك"], ["study", "📖 مع مذاكرتك"], ["dawn", "🌅 فجر"], ["day", "☀️ ظهر"], ["sunset", "🌇 غروب"], ["night", "🌙 ليل"]]), h("p", { class: "note" }, "«مع مذاكرتك»: الشمس تمشي كل ما ذاكرت. ساعة مذاكرة = يوم كامل بالمحيط.")),
      card("الطقس", opt("weather", [["clear", "صافي"], ["cloudy", "غيوم"], ["rain", "مطر"], ["storm", "عاصفة ⚡"]])),
      card("صوت الشرح", opt("lang", [["ar", "عربي سعودي"], ["en", "English"]]), h("h3", {}, "الترجمة تحت"), opt("cap2", [[true, "مع اللغة الثانية"], [false, "لغة وحدة"]])),
      card("ترجمة الكلمات", h("p", { class: "note" }, "المعنى يطلع تحت كل كلمة إنجليزية. نفس زر 🌐 اللي فوق بكل صفحة."), seg([[true, "شغالة"], [false, "طافية"]], S.set.gloss, (v) => setGloss(v)), h("h3", {}, "نطق الكلمة الإنجليزية لما أضغطها"), seg([["en", "شغال"], ["off", "طافي"]], S.set.say === "off" ? "off" : "en", (v) => set("say", v))),
      card("الطقطقة لما تغلط", opt("tease", [[true, "اشتمني 😂"], [false, "كن لطيف"]]), h("h3", {}, "مشهد ردة الفعل"), opt("fx", [[true, "مشهد 3D"], [false, "كلمة بس، أسرع"]])),
      card("لون الصفحات", opt("theme", [["auto", "مع الوقت"], ["day", "فاتح"], ["night", "غامق"]])),
      card("جودة الرسم", opt("quality", [["auto", "تلقائي"], ["high", "فخمة"], ["low", "خفيفة (بطارية)"]])),
      card("ابدأ من جديد", h("p", { class: "note" }, "يمسح نقاطك وتقدمك من هالجهاز."), h("button", { class: "btn alt sm", onclick: (e) => {
        if (e.target.dataset.s) {
          wipe();
          location.reload();
        } else {
          e.target.dataset.s = 1;
          e.target.textContent = "متأكد؟ اضغط مرة ثانية";
        }
      } }, "امسح كل شي"))
    );
  });
}
export function sounds() {
  Sound.unlock();
  pages.open("أصوات الخلفية", (el) => {
    const body = h("div");
    const draw = () => {
      const m = Sound.ambience.get();
      body.replaceChildren(card("جاهزة", h("div", { class: "seg" }, Sound.ambience.presets.map((p) => h("button", { onclick: () => {
        Sound.ambience.preset(p[1]);
        draw();
      } }, p[0])), h("button", { onclick: () => {
        Sound.ambience.preset({});
        draw();
      } }, "سكوت"))), card("اخلط على كيفك", ...Sound.ambience.list.map((a) => h("label", { style: "display:grid;grid-template-columns:120px 1fr;align-items:center;gap:10px" }, a.ar, h("input", { type: "range", min: 0, max: 1, step: 0.05, value: m[a.id] || 0, oninput: (e) => Sound.ambience.set(a.id, +e.target.value) })))), card("كل الأصوات", seg([[false, "شغالة"], [true, "صامت"]], S.set.muted, (v) => {
        S.set.muted = v;
        Sound.setMuted(v);
        save();
      })));
    };
    draw();
    el.append(body);
  });
}
export function exams(ALL, MID) {
  pages.open("الاختبارات", (el, pg) => {
    const full = ALL.filter((L) => L.facts);
    const pick = (n, forms, extra) => {
      const per = full.map((L) => factQs(L).filter((q) => forms.includes(q.form)).map((q) => [Math.random() ** q.r, q]).sort((a, b) => a[0] - b[0]).map((x) => x[1]));
      const turn = [...per, ...per.filter((_, i) => full[i].big)], seen = /* @__PURE__ */ new Set(), out = [];
      while (out.length < n && per.some((p) => p.length)) for (const p of turn) {
        let q;
        while ((q = p.pop()) && seen.has(q.lec + "-" + q.fact)) ;
        if (q && out.length < n) {
          seen.add(q.lec + "-" + q.fact);
          out.push(q);
        }
      }
      return shuffle([...out, ...extra]);
    };
    const cases = () => shuffle(full.flatMap(caseQs)).slice(0, 8);
    const body = h("div");
    el.append(body);
    pg.refresh = () => body.replaceChildren(
      card("🎯 الأهم أول", h("p", { class: "note" }, "كل المادة مرتبة: 🔴 الأهم، ثم 🟠، ثم ⚪. 10 أسئلة كل مرة، ومعها الملخص بنفس الترتيب."), h("button", { class: "btn gold", onclick: () => openTop(ALL) }, "ابدأ بالأهم")),
      card("📌 جزئية فاينل", h("p", { class: "note" }, "مهم جدا جدا. الأجزاء اللي مكتوب عليها «فاينل» أول، ثم «100%»، ثم «كتابة»."), h("div", { class: "row" }, h("button", { class: "btn gold", onclick: () => openParts(ALL) }, "📖 1. اقرأها"), h("button", { class: "btn", onclick: () => testParts(ALL) }, "✍️ 2. اختبار عليها"))),
      card("⭐ رسمات الفاينل", h("p", { class: "note" }, "6 رسمات مختصرة، وتحتها اختبار عليها. ابدأ من هنا."), h("div", { class: "row fin" }, h("button", { class: "btn gold", onclick: () => openFinal(ALL) }, "📂 1. الملف مشروح"), h("button", { class: "btn", onclick: testFinal }, `✍️ 2. اختبار عليه: ${finalQs.length} سؤال`))),
      card("شامل: زي الفاينل", h("p", { class: "note" }, "مباشر وواضح، لين 30 سؤال بـ35 دقيقة. يكبر كل ما فتحت جزيرة."), h("button", { class: "btn", onclick: () => exam("شامل: زي الفاينل", pick(30, [0, 1], []), { minutes: 35, key: "easy" }) }, "ابدأ")),
      card("شامل: أصعب من الدكتور", h("p", { class: "note" }, "«ليش» وكيسات وخيارات متقاربة. لين 40 سؤال بـ45 دقيقة."), h("button", { class: "btn gold", onclick: () => exam("شامل: أصعب من الدكتور", pick(32, [2, 1], cases()), { minutes: 45, key: "hard" }) }, "ابدأ")),
      card("🧮 درّب على الحساب", h("p", { class: "note" }, "نسبة التأين و log P و Hansch. 10 مسائل كل مرة."), h("button", { class: "btn gold", onclick: () => practice("درّب على الحساب", shuffle(ALL.flatMap(calcQs)).slice(0, 10), {}) }, "حلها")),
      card("🔀 فرّق بينهم", h("p", { class: "note" }, "المركبات اللي تلخبط، وكل مجموعة لها حركة."), h("button", { class: "btn gold", onclick: () => openDiff() }, "افتحها")),
      card("🔥 مهم جدا جدا", h("p", { class: "note" }, "على السلايدات اللي معلّم عليها بملفك. ابدأ فيها إذا وقتك قليل."), h("button", { class: "btn gold", onclick: () => practice("مهم جدا جدا", shuffle(ALL.flatMap((L) => L.hotQ || [])), {}) }, "حلها")),
      card("📜 كل اللي جاء باختبارات سابقة", h("p", { class: "note" }, "من ملف الاختبارات القديمة اللي أرسلته، والأجوبة مصححة على السلايد. تدريب مو توقع."), h("button", { class: "btn alt", onclick: () => practice("اختبارات سابقة", shuffle(ALL.flatMap((L) => L.past || [])), {}) }, "حلها")),
      S.exams.length ? card("نتائجك", ...S.exams.slice(-8).reverse().map((x) => h("div", { class: "lb" }, h("span", {}, x.r / x.n >= 0.9 ? "🏆" : x.r / x.n >= 0.7 ? "👍" : "📚"), h("span", {}, x.k === "easy" ? "زي الفاينل" : x.k === "hard" ? "أصعب من الدكتور" : `محاضرة ${x.k}`), h("b", {}, `${x.r}/${x.n}`)))) : ""
    );
    pg.refresh();
  });
}
export function mistakes(ALL, MID) {
  const map = /* @__PURE__ */ new Map();
  for (const L of ALL) for (const q of [...factQs(L), ...caseQs(L), ...calcQs(L), ...tutorQs(L), ...L.past || [], ...L.hotQ || []]) map.set(q.id, q);
  [...diffQs(GROUPS), ...finalQs, ...finPartQs].forEach((q) => map.set(q.id, q));
  MID.forEach((q) => map.set(q.id, q));
  const qs = Object.entries(S.q).filter(([id2, r]) => r.fix > 0 && map.has(id2)).sort((a, b) => b[1].no - a[1].no).map((x) => map.get(x[0]));
  if (!qs.length) return toast("ما عندك أغلاط محفوظة. كفو!");
  practice(`أخطائي (${qs.length})`, qs, { alt: (q) => {
    const L = ALL.find((l) => l.id === q.lec);
    return L ? altOf(L)(q) : null;
  } });
}
export function words() {
  pages.open("كلماتي", (el) => {
    const body = h("div");
    el.append(body);
    const list = () => {
      const w = Object.entries(S.words);
      body.replaceChildren(h("p", { class: "note" }, w.length ? "اختبر نفسك، واللي تعرفها 3 مرات تطلع من الاختبار." : "اضغط أي كلمة إنجليزية باللعبة، ثم «+ كلماتي»، وبتلقاها هنا."), w.length ? h("button", { class: "btn", onclick: test }, "اختبرني") : "", ...w.map(([k, v]) => h("div", { class: "lb" }, h("span", {}, v.n >= 3 ? "✅" : "📖"), h("span", {}, h("b", { class: "en", dir: "ltr" }, k), " = " + v.m), h("button", { class: "ic", "aria-label": "اسمعها", onclick: () => Sound.say(k, ["en"], k, v.m) }, "🔊"), h("button", { class: "ic", "aria-label": "حذف", onclick: () => {
        delete S.words[k];
        save();
        list();
      } }, "✕"))));
    };
    function test() {
      const q = shuffle(Object.entries(S.words).filter((x) => x[1].n < 3));
      let i = 0;
      const show = () => {
        if (i >= q.length) {
          toast("خلصت الكلمات");
          return list();
        }
        const [k, v] = q[i];
        let on = false;
        const c = h("button", { class: "flip", onclick: () => {
          on = !on;
          c.textContent = on ? v.m : k;
          if (!on) Sound.say(k, ["en"], k, v.m);
        } }, k);
        const a = (ok) => {
          v.n = ok ? v.n + 1 : 0;
          save();
          Sound.sfx(ok ? "ok" : "no");
          i++;
          show();
        };
        body.replaceChildren(h("p", { class: "note" }, `${i + 1} من ${q.length}. اضغط البطاقة تشوف المعنى.`), c, h("div", { class: "row" }, h("button", { class: "btn", onclick: () => a(true) }, "عرفتها"), h("button", { class: "btn alt", onclick: () => a(false) }, "ما عرفتها")));
      };
      show();
    }
    list();
  });
}
let db = null;
export async function initBoard() {
  try {
    db = await window.claude?.use?.("db");
    const u = db && await window.claude.use("user"), me = await u?.id?.();
    if (me) id = me;
    else db = null;
  } catch (e) {
    console.warn("db", e);
  }
  return db;
}
let id = null;
try {
  id = localStorage.getItem("mc1-id") || crypto.randomUUID().slice(0, 12);
  localStorage.setItem("mc1-id", id);
} catch {
  id = "x" + Math.random().toString(36).slice(2, 10);
}
let pt = 0;
export function pushScore() {
  if (!db || !S.name) return;
  clearTimeout(pt);
  pt = setTimeout(() => db.doc("scores/" + id).set({ name: S.name.slice(0, 20), pts: S.pts, lec: S.lec, t: Date.now() }).catch((e) => console.warn("score", e)), 4e3);
}
export function board(ALL) {
  pages.open("الصدارة", (el, pg) => {
    const inp = h("input", { type: "text", maxlength: 20, placeholder: "اسمك باللوحة (لقب يكفي)", value: S.name, "aria-label": "اسمك باللوحة" });
    let rows = [], tab = "all";
    const list = h("div");
    const draw = () => {
      const v = (r) => tab === "all" ? r.pts : r.lec?.[tab] || 0, all = rows.length ? rows : [{ id, name: S.name || "أنت", pts: S.pts, lec: S.lec }];
      list.replaceChildren(...all.filter((r) => v(r) > 0 || r.id === id).sort((a, b) => v(b) - v(a)).slice(0, 50).map((r, i) => h("div", { class: "lb" + (r.id === id ? " me" : "") }, h("b", {}, ["🥇", "🥈", "🥉"][i] || i + 1), h("span", {}, String(r.name || "؟").slice(0, 20)), h("b", {}, v(r)))));
    };
    el.append(card("اسمك", inp, h("button", { class: "btn sm", style: "margin-top:10px", onclick: () => {
      S.name = inp.value.trim();
      save();
      pushScore();
      toast(db ? "انحفظ. نقاطك بتطلع باللوحة" : "انحفظ على جهازك");
    } }, "حفظ")), seg([["all", "الكل"], ...ALL.map((L) => [L.id, L.title])], "all", (v) => {
      tab = v;
      draw();
    }), list, h("p", { class: "note" }, db ? "اللوحة مشتركة مع اللي تعطيهم رابط اللعبة." : "اللوحة المشتركة مو متصلة، هذي نقاطك أنت."));
    draw();
    if (db) try {
      const un = db.collection("scores").onSnapshot((s) => {
        rows = (s.docs || []).map((d) => ({ id: d.id, ...typeof d.data === "function" ? d.data() : d.data }));
        draw();
      });
      if (typeof un === "function") pg.on(un);
    } catch (e) {
      console.warn(e);
    }
  });
}
