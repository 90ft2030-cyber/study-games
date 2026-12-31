import { EN } from "../d/en.js";
import { NOTES, TAGS, finalQs } from "../d/final.js";
import { MAP, GROUPS, diffQs } from "../d/diff.js";
import { drawList, scheme } from "./draw.js";
import { FIN, finPartQs } from "../d/fin.js";
import { calcQs } from "./calc.js";
import { RK } from "../d/rank.js";
import { full, S, save, h, md, pages, table, shuffle, toast } from "./core.js";
import { practice, exam, reaction, score } from "./quiz.js";
import { playFilm, getStage } from "./film.js";
import { Sound } from "./audio.js";
const mark = (L, k) => {
  S.done[`${L.id}-${k}`] ||= {};
  S.done[`${L.id}-${k}`].ok = true;
  S.last = L.id;
  save();
};
export const factQs = (L) => (L.facts || []).flatMap((f, i) => f.v.map((v, j) => ({ ...v, a: v.a ?? 0, id: `${L.id}-f${f.i ?? i}-${j}`, lec: L.id, fact: f.i ?? i, form: j, r: f.r, src: v.src ?? (f.r ? `${RK[f.r][0]} ${RK[f.r][1]}` : void 0) })));
export const caseQs = (L) => (L.cases || []).flatMap((c, i) => c.qs.map((q, j) => ({ q: q[0], o: q[1], a: 0, w: q[2], s: c.s, src: "كيس: " + c.t, id: `${L.id}-c${i}-${j}`, lec: L.id })));
export const tutorQs = (L) => (L.tutor || []).map((t, i) => ({ q: t.q, o: t.o, a: "ABCDE".indexOf(t.a), w: t.w, id: `${L.id}-t${i}`, lec: L.id, src: t.out ? "مهم جدا جدا · زيادة، مو معك" : "مهم جدا جدا", out: t.out })).sort((a, b) => !!a.out - !!b.out);
export const altOf = (L) => {
  const all = factQs(L);
  return (q) => q.fact == null ? null : (() => {
    const o = all.filter((x) => x.fact === q.fact && x.id !== q.id);
    return o[(q.form + (S.q[q.id]?.ok || 0)) % o.length];
  })();
};
export const groupsOf = (id) => GROUPS.filter((g) => g.l.includes(id));
const TAG = { B: ["b", "بكتيريا"], V: ["v", "فيروس"] }, tag = (t) => TAG[t] ? h("span", { class: "kind " + TAG[t][0] }, TAG[t][1]) : null;
const mapCard = (r) => h("div", { class: "card mp", dir: "ltr" }, h("h3", {}, h("span", { html: md(r[0]) }), tag(r[1])), h("ul", { class: "en" }, r[2].map((d) => h("li", { html: md(full(d)) }))), h("p", { class: "hk", dir: "rtl", html: "💡 " + md(r[3]) }));
const diffCard = (g, o) => {
  const n = diffQs([g]);
  return h(
    "div",
    { class: "card df" },
    h("h3", {}, h("span", { dir: "ltr", html: md(g.t[0]) }), h("small", {}, g.t[1])),
    h("div", { class: "rule" }, h("p", { dir: "rtl", html: "🪄 " + md(g.r[1]) }), h("p", { class: "note", dir: "ltr", html: md(g.r[0]) })),
    h("div", { class: "dfm" }, g.m.map((m) => h("div", { dir: "ltr" }, h("b", {}, h("span", { html: md(full(m[0])) }), tag(m[1])), h("p", { html: md(m[2]) }), h("p", { class: "hk", dir: "rtl", html: "💡 " + md(m[3]) })))),
    h("div", { class: "row" }, h("button", { class: "btn sm", onclick: () => practice("فرّق بينهم", shuffle(n), o) }, `✍️ جربها: ${n.length} أسئلة`))
  );
};
const FILE = "رسمات الفاينل";
const partQs = (LS, x) => [...finPartQs.filter((q) => q.fi === x.id), ...x.f.flatMap(([l, i]) => factQs(LS.find((L) => L.id === l)).filter((q) => q.fact === i))];
export const testParts = (LS) => practice("جزئية فاينل", shuffle(FIN.flatMap((g) => g.items.flatMap((x) => {
  const q = partQs(LS, x), own = q.filter((y) => y.fi);
  return [...own, ...x.f.map(([, i]) => shuffle(q.filter((y) => !y.fi && y.fact === i))[0])].filter(Boolean);
}))), {});
export const openParts = (LS) => pages.open("جزئية فاينل", (el) => el.append(
  h("p", { class: "note" }, "مرتبة حسب المكتوب عليها بملفك. اقرأ وحدة، وجربها، وبعدها اللي تحتها."),
  h("button", { class: "btn gold", onclick: () => testParts(LS) }, "✍️ اختبار عليها كلها"),
  ...FIN.flatMap((g) => [h("h2", { class: "mph" }, g.h), h("p", { class: "note" }, g.n), ...g.items.map((x) => {
    const z = /* @__PURE__ */ new Set();
    return h(
      "div",
      { class: "card" },
      h("h3", {}, bi(x.h, "", z)),
      h("p", { class: "note" }, `سلايد ${x.s}`),
      h("ul", { class: "en" }, x.b.map((b) => h("li", {}, bi(b, "", z)))),
      h("p", { class: "note", html: "🧠 " + md(x.k) }),
      h("div", { class: "row" }, h("button", { class: "btn sm", onclick: () => practice(x.h, shuffle(partQs(LS, x)), {}) }, "جربها"), x.sc ? h("button", { class: "btn alt sm", onclick: () => openFinal(LS) }, "✏️ الرسمة") : null),
      x.w ? h("details", {}, h("summary", {}, "🖊️ اختياري: اكتبها من راسك"), h("p", { class: "en", dir: "ltr" }, x.w), h("p", { class: "note" }, "اكتبها بورقة، ثم ارفع فوق وقارن.")) : null
    );
  })])
));
export const testFinal = () => practice("اختبار: " + FILE, shuffle(finalQs), {});
export const openFinal = (LS) => pages.open(FILE, (el) => {
  const D = LS.find((L) => L.id === "d"), test = () => h("button", { class: "btn gold", onclick: testFinal }, `✍️ اختبار على الملف: ${finalQs.length} سؤال`);
  el.append(
    h("p", { class: "note" }, `${NOTES.length} رسمات. الدكتور قال بيجي رسم من 4 منها حسب كلامك، والباقي معلّم عليه مهم.`),
    ...NOTES.map((n) => {
      const q = finalQs.filter((x) => x.p === n[0]);
      const [t, at] = n[3].replace(")", "").split(" (");
      return h(
        "div",
        { class: "card pt" },
        h("h3", { dir: "rtl", html: md(t) }),
        h("span", { class: "src" }, TAGS[n[2]]),
        at ? h("p", { class: "note", dir: "rtl" }, `📄 ${at}`) : null,
        h("p", { class: "key", dir: "ltr", html: md(n[4]) }),
        n[5] ? biTable(n[5], /* @__PURE__ */ new Set()) : null,
        h("ul", { dir: "rtl" }, n[6].map((x) => h("li", { html: md(x) }))),
        h("div", { class: "row" }, h("button", { class: "btn sm", onclick: () => practice(t, shuffle(q), {}) }, q.length === 2 ? "جربها: سؤالين" : `جربها: ${q.length} ${q.length > 10 ? "سؤال" : "أسئلة"}`), h("button", { class: "btn alt sm", onclick: () => scheme(D, D.draw.find((s) => s.id === n[0])) }, "✍️ ارسمها"))
      );
    }),
    h("div", { class: "row fin" }, test())
  );
});
export const openDiff = (gs = GROUPS, o = {}, fin) => pages.open("فرّق بينهم", (el) => {
  const q = diffQs(gs);
  el.append(h("p", { class: "note" }, "اقرأ الحركة 🪄، ثم جربها على طول."), h("div", { class: "row" }, h("button", { class: "btn gold", onclick: () => practice("فرّق بينهم", shuffle(q), o) }, `✍️ حل الكل: ${q.length} سؤال`)), ...gs.map((g) => diffCard(g, o)));
  fin?.(el);
}, o);
const packs = (LS) => [1, 2, 3].flatMap((r) => LS.flatMap((L) => {
  const f = factQs(L).filter((x) => x.r === r).sort((a, b) => a.form - b.form), old = r === 1 ? [...L.hotQ || [], ...L.past || []] : [], q = L.id === "d" ? [...f, ...old] : [...old, ...f], n = Math.ceil(q.length / 10);
  return Array.from({ length: n }, (_, i) => ({ r, L, i, n, q: q.slice(i * 10, i * 10 + 10), key: `top-${r}-${L.id}-${i}` }));
}));
export const openTop = (LS) => pages.open("الأهم أول", (el, pg) => {
  const P = packs(LS), run = (p) => {
    if (S.done[p.key]?.ok) S.done[p.key].i = 0;
    practice(`${RK[p.r][0]} ${p.L.title}`, p.q, { tint: p.L.color, alt: altOf(p.L), key: p.key });
  }, body = h("div");
  el.append(body);
  pg.refresh = () => {
    const n = P.find((p) => !S.done[p.key]?.ok), d = P.filter((p) => S.done[p.key]?.ok).length;
    body.replaceChildren(
      h("p", { class: "note" }, "مرتبة حسب العلامات اللي على ملفاتك واللي تكرر باختبارات قديمة. ترتيب مذاكرة، مو توقع مضمون."),
      h("div", { class: "row" }, n ? h("button", { class: "btn gold", onclick: () => run(n) }, `▶ الدفعة الجاية: ${n.q.length} أسئلة`) : h("p", { class: "note" }, "خلصتها كلها. كفو!"), h("button", { class: "btn alt", onclick: () => openTopSum(LS) }, "📄 الملخص، الأهم أول")),
      h("p", { class: "note" }, `خلصت ${d} من ${P.length} دفعة`),
      ...[1, 2, 3].flatMap((r) => [h("h2", { class: "mph" }, `${RK[r][0]} ${RK[r][1]}`), h("p", { class: "note" }, RK[r][2]), h("div", { class: "steps" }, P.filter((p) => p.r === r).map((p) => {
        const s = S.done[p.key];
        return h("button", { class: "step" + (s?.ok ? " done" : ""), onclick: () => run(p) }, h("i", {}, s?.ok ? "✓" : RK[r][0]), h("span", {}, h("b", {}, p.L.title + (p.n > 1 ? ` · ${p.i + 1}` : "")), h("small", {}, `${p.q.length} أسئلة`)), h("em", {}, s?.n && !s.ok ? `${s.i}/${s.n}` : "←"));
      }))])
    );
  };
  pg.refresh();
});
export const openTopSum = (LS) => pages.open("الملخص، الأهم أول", (el) => {
  const body = h("div"), bar = h("div", { class: "seg" });
  const show = (r) => {
    bar.replaceChildren(...[1, 2, 3].map((x) => h("button", { class: x === r ? "on" : "", "aria-pressed": x === r, onclick: () => show(x) }, `${RK[x][0]} ${RK[x][1]}`)));
    body.replaceChildren(h("p", { class: "note" }, RK[r][2]), ...LS.flatMap((L) => {
      const z = (L.zubda || []).filter((_, i) => L.zr?.[i] === r).map((x) => ({ h: x[1], b: [x[2]] })), b = [...L.hot || [], ...L.id === "d" ? z : [], ...L.summary || [], ...L.compare || []].filter((x) => (x.r || r) === r);
      return b.length ? [h("h2", { class: "mph" }, `${L.title}`), ...b.map(block)] : [];
    }));
    el.scrollTo({ top: 0 });
  };
  el.append(bar, body);
  show(1);
});
export const steps = (L) => [
  ["draw", "✍️", "الرسم", "شوفها، كمّلها، ارسمها", L.draw],
  ["goal", "🎯", "وش المطلوب مني؟", "أسئلة الشابتر وأجوبتها بسطر", L.objectives],
  ["hot", "🔥", "المعلّم عليه", "السلايدات اللي عليها «مهم» بملفك", L.hot],
  ["zubda", "⚡", "الزبدة", "دقيقتين. لو ما عندك وقت، هذي بس", L.zubda],
  ["map", "🧾", "المسبب ومرضه", "ملخص الشباب بعد ما تأكدت منه", MAP[L.id]],
  ["diff", "🔀", "فرّق بينهم", "اللي يتشابهون، وحركة لكل واحد", groupsOf(L.id)],
  ["film", "🎬", "المشاهد", L.scenes ? `${L.scenes.length} قصص تشرح لك كل شي` : "", L.scenes],
  ["links", "🔗", "اربطها", "صور وربطات ما تنساها", L.links],
  ["micro", "⚗️", "بطاقات الأدوية", "مجسم المركب وأهم شي عنه", L.microbes],
  ["sum", "📄", "ملخص", "المهم مرتب", L.summary],
  ["big", "📚", "ملخص أكبر", "كل تفصيلة بالسلايد", L.big],
  ["cmp", "⚖️", "المقارنات", "الفروقات اللي يحبها الدكتور", L.compare],
  ["defs", "🖊️", "اكتب التعريف", "احتياط لو جا سؤال كتابي", L.defs],
  ["calc", "🧮", "درّب على الحساب", "10 مسائل كل مرة، والأرقام تتغير", L.calc],
  ["who", "🕵️", "مين أنا؟", "خمّن الدواء من التلميحات", L.who || L.microbes],
  ["match", "🧩", "وصّل", "كل وحدة مع اللي يناسبها", L.pairs],
  ["ask", "✍️", "الأسئلة", L.facts ? `${L.facts.length} معلومة × 3 صياغات` : "", L.facts],
  ["case", "🏥", "الكيسات", L.cases ? `${L.cases.length} كيسات قصيرة` : "", L.cases],
  ["past", "📜", "جاء باختبارات سابقة", L.past?.length ? `${L.past.length} سؤال ومعها مصدرها` : "", L.past?.length],
  ["tutor", "👨‍🏫", "مهم جدا جدا", L.tutor ? `${L.tutor.length} سؤال` : "", L.tutor],
  ["exam", "🏆", "اختبار المحاضرة", `${Math.min(20, L.facts?.length || 0)} سؤال بوقت، زي الاختبار`, L.facts]
].filter((s) => s[4]?.length);
export const progress = (L) => {
  const s = steps(L);
  return s.length ? s.filter((x) => S.done[`${L.id}-${x[0]}`]?.ok).length / s.length : 0;
};
export const nextStep = (L) => steps(L).find((x) => !S.done[`${L.id}-${x[0]}`]?.ok);
export async function live(host, id, spin) {
  try {
    const s = await getStage();
    return s.mini(host, id, { spin });
  } catch (e) {
    console.warn("mini", e);
    host.replaceChildren(h("img", { src: `im/${id}.webp`, alt: "" }));
  }
}
export function openLecture(L) {
  S.last = L.id;
  save();
  pages.open(`${L.title}`, (el, pg) => {
    const m3 = h("div", { class: "m3" }), hero = h("div", { class: "hero" }, h("h1", {}, L.title), h("p", {}, L.ar), L.scope ? h("p", { class: "src", style: "margin-top:8px;color:#12323a;background:#ffe49a", html: md(L.scope) }) : null, m3), list = h("ol", { class: "steps" }), bar = h("i"), go = h("div", { class: "row" });
    el.append(hero, h("div", { class: "pg" }, bar), go, list);
    const hero1 = L.hero || L.microbes?.[0]?.id;
    if (hero1) live(m3, hero1, true).then((m) => m && pg.on(() => m.dispose()));
    pg.refresh = () => {
      const n = nextStep(L);
      bar.style.width = progress(L) * 100 + "%";
      go.replaceChildren(n ? h("button", { class: "btn gold", onclick: () => open(L, n[0]) }, `${n[1]} التالي: ${n[2]}`) : h("p", { class: "note" }, "قفلت المحاضرة كاملة. كفو!"));
      list.replaceChildren(...steps(L).map((s, i) => {
        const d = S.done[`${L.id}-${s[0]}`];
        return h("li", {}, h("button", { class: "step" + (d?.ok ? " done" : ""), onclick: () => open(L, s[0]) }, h("i", {}, d?.ok ? "✓" : s[1]), h("span", {}, h("b", {}, `${i + 1}. ${s[2]}`), h("small", {}, s[3])), h("em", {}, d?.n && !d.ok ? `${d.i}/${d.n}` : "←")));
      }));
    };
    pg.refresh();
  }, { tint: L.color });
}
const finish = (L, k, el) => el.append(h("div", { class: "row" }, h("button", { class: "btn", onclick: () => {
  mark(L, k);
  Sound.sfx("levelup");
  S.pts += S.done[`${L.id}-${k}`].p ? 0 : 5;
  S.done[`${L.id}-${k}`].p = 1;
  save();
  pages.close();
} }, "خلصتها ✓")));
const hasAr = (s) => /[\u0621-\u064a]/.test(s), plain = (s) => s.replace(/\u200f/g, "").replace(/ ?،/g, ",").replace(/؛/g, ";").replace(/؟/g, "?").replace(/←/g, "→");
const bi = (s, pre = "", seen) => {
  const e = EN[s] || (hasAr(s) ? null : plain(s));
  if (!e) return h("span", { class: "bi one", dir: "rtl" }, h("span", { html: pre + md(full(s, seen)) }));
  return h("span", { class: "bi" + (EN[s] ? "" : " one") }, h("span", { class: "be", lang: "en", dir: "ltr", html: pre + md(full(e, seen)) }), EN[s] ? h("span", { class: "ba", dir: "rtl", html: md(s) }) : null);
};
const biTable = (rows, seen) => {
  const t = table(rows), c = [...t.querySelectorAll("th,td")];
  rows.flat().forEach((x, i) => {
    if (c[i]) c[i].replaceChildren(bi(String(x), "", seen));
  });
  t.classList.add("en");
  return t;
};
const badge = (r) => r ? h("span", { class: "kind r" + r }, `${RK[r][0]} ${RK[r][1]}`) : null;
const block = (b) => {
  const z = /* @__PURE__ */ new Set();
  return h("div", { class: "card" }, badge(b.r), h("h3", {}, bi(b.h, "", z)), b.b ? h("ul", { class: "en" }, b.b.map((x) => h("li", {}, bi(x, "", z)))) : null, b.t ? biTable(b.t, z) : null);
};
export function open(L, k) {
  const o = { tint: L.color }, T = (t, f) => pages.open(t, (el, pg) => {
    f(el, pg);
    finish(L, k, el);
  }, o), alt = altOf(L);
  if (k === "draw") pages.open("الرسم", (el, pg) => drawList(el, pg, L, () => {
    if (!S.done[`${L.id}-draw`]?.ok) mark(L, "draw");
  }), o);
  if (k === "goal") T("وش المطلوب مني؟", (el) => el.append(h("p", { class: "note" }, "جاوب بنفسك أول، ثم اضغط تشوف الجواب."), ...L.objectives.map((x, i) => {
    const a = h("p", { hidden: true }, bi(x[1]));
    return h("button", { class: "card", style: "display:block;width:100%;text-align:start", onclick: () => {
      a.hidden = !a.hidden;
      Sound.sfx("pop");
    } }, h("h3", {}, bi(x[0], `${i + 1}. `)), a);
  })));
  if (k === "zubda") T("الزبدة", (el) => el.append(...L.zubda.map((z, i) => h("div", { class: "card zb" }, h("i", {}, z[0]), h("div", {}, badge(L.zr?.[i]), h("h3", {}, bi(z[1])), h("p", {}, bi(z[2])))))));
  if (k === "hot") T("المعلّم عليه", (el) => el.append(h("p", { class: "note" }, "من العلامات المكتوبة على سلايداتك."), ...L.hot.map(block), h("div", { class: "row" }, h("button", { class: "btn gold", onclick: () => practice("مهم جدا جدا", L.hotQ, { ...o, key: `${L.id}-hotq` }) }, `✍️ حل ${L.hotQ.length} أسئلة عليه`))));
  if (k === "map") T("المسبب ومرضه", (el) => {
    const c = (k2) => h("div", {}, h("h2", { class: "mph" }, k2 === "B" ? "🦠 البكتيريا" : "🧬 الفيروسات"), ...MAP[L.id].filter((r) => r[1] === k2).map(mapCard));
    el.append(h("p", { class: "note" }, "ملخص الشباب، راجعته على السلايدات سطر سطر. 💡 = العلامة اللي تميزه."), c("B"), c("V"));
  });
  if (k === "diff") openDiff(groupsOf(L.id), o, (el) => finish(L, k, el));
  if (k === "sum") T("ملخص", (el) => el.append(...L.summary.map(block)));
  if (k === "big") T("ملخص أكبر", (el) => el.append(...L.big.map(block)));
  if (k === "cmp") T("المقارنات", (el) => el.append(...L.compare.map(block)));
  if (k === "links") T("اربطها", (el, pg) => L.links.forEach((x) => {
    const m = h("div", { class: "mini" });
    el.append(h("div", { class: "card" }, m, h("h3", { html: md(full(x[1])) }), h("p", { html: md(full(x[2])) })));
    live(m, x[0], true).then((c) => c && pg.on(() => c.dispose()));
  }));
  if (k === "micro") T("بطاقات الأدوية", (el, pg) => L.microbes.forEach((x) => {
    const m = h("div", { class: "mini" });
    let c, acts = ["laugh", "attack", "hurt", "swim"], n = 0;
    m.onclick = () => {
      c?.play(acts[n++ % acts.length]);
      Sound.sfx("boing");
    };
    el.append(h("div", { class: "card" }, h("div", { class: "micro" }, m, h("div", { dir: "ltr" }, h("h3", { html: md(full(x.n)) }), h("p", { class: "note" }, x.tag), h("dl", {}, [[...L.lab?.[0] || ["Reaction", "التفاعل"], x.shape], [...L.lab?.[1] || ["Product", "الناتج"], x.dis], ["Transmission", "الانتقال", x.tr], ["Diagnosis", "التشخيص", x.dx], ["Treatment", "العلاج", x.rx], ["Key", "المفتاح", x.key]].filter((r) => r[2]).flatMap((r) => [h("dt", { dir: "ltr" }, `${r[0]} · ${r[1]}`), h("dd", {}, bi(r[2]))]))))));
    live(m, x.id, true).then((z) => {
      c = z;
      z && pg.on(() => z.dispose());
    });
  }));
  if (k === "film") pages.open("المشاهد", (el, pg) => {
    const go = async (i) => {
      const list2 = await Promise.all(L.scenes.map((s) => fetch(`d/scenes/${s}.json`).then((r) => r.json())));
      playFilm(list2, i, { tint: L.color, onDone: () => {
        if (L.scenes.every((s) => S.film[s])) mark(L, "film");
        draw();
      } });
    };
    const list = h("div", { class: "steps" });
    el.append(h("p", { class: "note" }, "المشهد يوقف عند السؤال لين تجاوب. تقدر تغير الصوت عربي أو English أي وقت."), list);
    const draw = () => list.replaceChildren(...L.scenes.map((s, i) => h("button", { class: "step" + (S.film[s] ? " done" : ""), onclick: () => go(i).catch((e) => {
      console.error(e);
      toast("المشهد ما انفتح، جرب مرة ثانية");
    }) }, h("i", {}, S.film[s] ? "✓" : "▶"), h("span", {}, h("b", {}, L.sceneTitles?.[i] || `المشهد ${i + 1}`), h("small", {}, S.film[s] ? "شفته" : "دقيقة إلى دقيقتين")), h("em", {}, "←"))));
    draw();
  }, o);
  if (k === "ask") pages.open("الأسئلة", (el, pg) => {
    const all = factQs(L), lv = [1, 2, 3].filter((r) => all.some((q) => q.r === r)).map((r) => [`${RK[r][0]} ${RK[r][1]}`, `${all.filter((q) => q.r === r).length} سؤال. ${RK[r][2]}`, r]);
    const list = h("div", { class: "steps" });
    el.append(h("p", { class: "note" }, "مرتبة من الأهم للأقل. وكل قسم يبدأ بالمباشر، ثم صياغة ثانية، ثم «ليش»."), list);
    pg.refresh = () => {
      list.replaceChildren(...lv.map((v) => {
        const key = `${L.id}-askr${v[2]}`, d = S.done[key];
        return h("button", { class: "step" + (d?.ok ? " done" : ""), onclick: () => {
          if (d?.ok) d.i = 0;
          practice(v[0], all.filter((q) => q.r === v[2]).sort((a, b) => a.form - b.form), { tint: L.color, alt, key, onDone: () => {
            if (lv.every((z) => S.done[`${L.id}-askr${z[2]}`]?.ok)) mark(L, "ask");
          } });
        } }, h("i", {}, d?.ok ? "✓" : RK[v[2]][0]), h("span", {}, h("b", {}, v[0]), h("small", {}, v[1])), h("em", {}, d ? d.ok ? `${d.best}/${d.n}` : `${d.i}/${d.n}` : "←"));
      }));
    };
    pg.refresh();
  }, o);
  if (k === "case") practice("الكيسات", caseQs(L), { ...o, key: `${L.id}-case` });
  if (k === "calc") practice("درّب على الحساب", shuffle(calcQs(L)).slice(0, 10), { ...o, onDone: () => mark(L, "calc") });
  if (k === "past") practice("جاء باختبارات سابقة", L.past, { ...o, key: `${L.id}-past` });
  if (k === "tutor") practice("مهم جدا جدا", tutorQs(L), { ...o, key: `${L.id}-tutor` });
  if (k === "exam") {
    const fs = factQs(L), pick = shuffle([...new Set(fs.map((q) => q.fact))]).slice(0, 20).map((f) => shuffle(fs.filter((q) => q.fact === f && (q.form || fs.length < 30)))[0]);
    exam(`اختبار ${L.title}`, pick, { ...o, minutes: Math.ceil(pick.length * 1.2), key: L.id });
    mark(L, "exam");
  }
  if (k === "defs") T("اكتب التعريف", (el) => defs(el, L));
  if (k === "who") who(L);
  if (k === "match") match(L);
}
function defs(el, L) {
  el.append(h("p", { class: "note" }, "اكتبها بالإنجليزي من راسك، ثم صحح. يدور على الكلمات المهمة، مو على نص حرفي."), ...L.defs.map((d, i) => {
    const box = h("textarea", { id: `def-${L.id}-${i}`, rows: 3, dir: "ltr", "aria-label": d[0], placeholder: "Type the definition...", style: "width:100%;font:16px/1.5 inherit;padding:12px;border-radius:14px;border:2px solid #d9cbb0;background:#fffdf6;color:#12323a" }), out = h("div");
    return h("div", { class: "card" }, h("h3", { dir: "ltr", style: "text-align:left", html: md(d[0]) }), box, h("div", { class: "row" }, h("button", { class: "btn", onclick: () => {
      const t = box.value.toLowerCase(), hit = d[2].map((r) => new RegExp(r).test(t)), ok = t.trim().length > 12 && hit.every(Boolean);
      Sound.sfx(ok ? "ok" : "no");
      out.replaceChildren(h("div", { class: "why", html: `<b>${ok ? "صح، فيها الفكرتين المهمة" : "ناقصة. لازم فيها: " + d[2].map((r, j) => hit[j] ? "" : r.split("|").slice(0, 3).join(" / ")).filter(Boolean).join(" + ")}</b><p dir="ltr">` + md(d[1]) + "</p>" }));
    } }, "صحح"), h("button", { class: "btn alt", onclick: () => out.replaceChildren(h("div", { class: "why", dir: "ltr", html: md(d[1]) })) }, "وريني النموذجي")), out);
  }));
}
function who(L) {
  const M = L.who || L.microbes;
  let list = shuffle(M), i = 0;
  pages.open("مين أنا؟", (el, pg) => {
    const body = h("div");
    el.append(body);
    const show = () => {
      if (i >= list.length) {
        mark(L, "who");
        body.replaceChildren(h("div", { class: "hero" }, h("h1", {}, "عرفتهم كلهم!"), h("p", {}, "أعدها بكرة وشوف إذا للحين تعرفهم.")), h("div", { class: "row" }, h("button", { class: "btn", onclick: () => {
          i = 0;
          list = shuffle(M);
          show();
        } }, "مرة ثانية"), h("button", { class: "btn alt", onclick: () => pages.close() }, "رجوع")));
        return;
      }
      const m = list[i], clues = (m.clues || [m.shape, m.dx, m.tr, m.dis, m.key]).filter((c) => c && !c.includes(m.n));
      let n = 1;
      const box = h("div", { class: "card" }), opts = h("div", { class: "opts" }), more = h("button", { class: "btn alt sm", onclick: () => {
        n++;
        draw();
        Sound.sfx("pop");
      } }, "تلميح ثاني");
      const draw = () => {
        box.replaceChildren(h("h3", {}, "🕵️ أنا..."), h("ul", {}, clues.slice(0, n).map((c) => h("li", { html: md(c) }))));
        more.disabled = n >= clues.length;
      };
      draw();
      const names = shuffle([m, ...shuffle(M.filter((x) => x.n !== m.n)).slice(0, 3)]);
      let done = false;
      opts.append(...names.map((x, j) => h("button", { class: "opt", dir: "ltr", onclick: async (e) => {
        if (done) return;
        done = true;
        const ok = x === m;
        e.currentTarget.classList.add(ok ? "ok" : "no");
        score({ id: `${L.id}-w-${m.n}`, lec: L.id }, ok, n > 2);
        if (!ok) {
          [...opts.children][names.indexOf(m)].classList.add("ok");
          list.push(m);
        }
        await reaction(ok, m.n + (m.dis ? " = " + m.dis : ""));
        i++;
        show();
      } }, h("i", {}, "ABCD"[j]), h("span", { html: md(x.n) }))));
      body.replaceChildren(h("p", { class: "note" }, `${i + 1} من ${list.length}`), box, opts, h("div", { class: "row" }, more));
    };
    show();
  }, { tint: L.color });
}
function match(L) {
  let pool = shuffle(L.pairs), n = 0;
  pages.open("وصّل", (el, pg) => {
    const body = h("div");
    el.append(h("p", { class: "note" }, "اضغط اللي يسار، ثم اللي يناسبه يمين."), body);
    const round = () => {
      const set = pool.slice(n, n + 5);
      if (!set.length) {
        mark(L, "match");
        body.replaceChildren(h("div", { class: "hero" }, h("h1", {}, "وصّلتها كلها!")), h("div", { class: "row" }, h("button", { class: "btn", onclick: () => {
          n = 0;
          pool = shuffle(L.pairs);
          round();
        } }, "مرة ثانية"), h("button", { class: "btn alt", onclick: () => pages.close() }, "رجوع")));
        return;
      }
      let sel = null, left = set.length;
      const mk = (p, k) => {
        const b = h("button", { class: "opt", style: "display:block;text-align:center;font-size:15px", html: md(p[k]) });
        b._p = p;
        b.onclick = async () => {
          if (b.disabled) return;
          if (k === 0) {
            A.childNodes.forEach((x) => x.style.outline = "");
            sel = b;
            b.style.outline = "3px solid var(--gold)";
            Sound.sfx("tap");
            return;
          }
          if (!sel) return;
          const ok = sel._p === p || sel._p[0] === p[0] || sel._p[1] === p[1];
          score({ id: `${L.id}-m-${sel._p[0]}`, lec: L.id }, ok, false);
          if (ok) {
            b.classList.add("ok");
            sel.classList.add("ok");
            b.disabled = sel.disabled = true;
            sel.style.outline = "";
            sel = null;
            Sound.sfx("ok");
            if (!--left) {
              n += 5;
              setTimeout(round, 600);
            }
          } else {
            b.classList.add("no");
            await reaction(false, sel._p[0] + " = " + sel._p[1]);
            b.classList.remove("no");
          }
        };
        return b;
      };
      const A = h("div", {}, shuffle(set).map((p) => mk(p, 0))), B = h("div", {}, shuffle(set).map((p) => mk(p, 1)));
      body.replaceChildren(h("p", { class: "note" }, `${Math.min(n + 5, pool.length)} من ${pool.length}`), h("div", { style: "display:grid;grid-template-columns:1fr 1fr;gap:10px;direction:ltr" }, A, B));
    };
    round();
  }, { tint: L.color });
}
