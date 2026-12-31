import { full, S, save, h, md, isAr, shuffle, pickWord, pages, $, toast } from "./core.js";
import { Sound } from "./audio.js";
let stage = null;
export const setStage = (s) => {
  stage = s;
};
export async function reaction(ok, sub = "") {
  const r = $("#react"), p = pickWord(ok), show = S.set.tease || ok;
  Sound.sfx(ok ? "ok" : "no");
  if (show) Sound.word(ok, p.i);
  r.className = "on " + (ok ? "ok" : "no");
  const host = h("div", { class: "h3" });
  r.replaceChildren(host, h("div", { class: "big" }, show ? p.w : "غلط"), h("small", {}, sub));
  let skip;
  const tap = new Promise((d) => {
    skip = d;
  });
  r.onclick = skip;
  const wait = new Promise((d) => setTimeout(d, S.set.fx ? 1900 : 1e3));
  const gag = S.set.fx && stage?.react ? Promise.resolve().then(() => stage.react(host, ok, p.w)).catch((e) => console.warn("react", e)) : null;
  await Promise.race([tap, gag ? Promise.all([gag, wait]) : wait, new Promise((d) => setTimeout(d, 4200))]);
  r.className = "";
  r.replaceChildren();
  r.onclick = null;
  return p.w;
}
export function score(q, ok, hinted) {
  const r = S.q[q.id] ||= { ok: 0, no: 0 };
  let add = 0;
  if (ok) {
    add = r.ok ? 2 : r.no ? 5 : 10;
    if (hinted) add = Math.max(1, add - 3);
    S.streak++;
    S.best = Math.max(S.best, S.streak);
    if (S.streak % 5 === 0) {
      add += 5;
      Sound.sfx("combo");
    }
    r.ok++;
    r.fix = r.fix ? r.fix - 1 : 0;
  } else {
    S.streak = 0;
    r.no++;
    r.fix = 2;
  }
  r.t = Date.now();
  S.pts += add;
  if (q.lec) S.lec[q.lec] = (S.lec[q.lec] || 0) + add;
  save();
  dispatchEvent(new Event("pts"));
  return add;
}
const letters = "ABCDEFG";
export function card(q, { onAnswer, exam: exam2 = false, chosen = null, reveal = false } = {}) {
  const order = q.fixed ? q.o.map((_, i) => i) : q._ord ||= shuffle(q.o.map((_, i) => i));
  let done = reveal, hinted = false;
  const box = h("div", {}), ask = h("div", { class: "q", dir: isAr(q.q) ? "rtl" : "ltr", html: md(full(q.q, /* @__PURE__ */ new Set(), q.o[q.a])) });
  if (q.src) box.append(h("span", { class: "src" }, q.src));
  if (q.s) box.append(h("div", { class: "card q", dir: "ltr", style: "font-size:16px;font-weight:400", html: md(full(q.s, /* @__PURE__ */ new Set(), q.o[q.a])) }));
  const btns = order.map((oi, i) => {
    const b = h("button", { class: "opt", dir: isAr(q.o[oi]) ? "rtl" : "ltr" }, h("i", {}, letters[i]), h("span", { html: md(q.o[oi]) }));
    b._o = oi;
    b.addEventListener("click", (e) => {
      if (done) return;
      if (box.dataset.tr && e.target.closest(".w")) return;
      e.stopPropagation();
      pick(oi);
    });
    return b;
  });
  const why = h("div", {});
  box.append(ask, h("div", { class: "opts" }, btns), why);
  function paint(sel) {
    ask.innerHTML = md(full(q.q));
    btns.forEach((b) => {
      b.querySelector("span").innerHTML = md(full(q.o[b._o]));
    });
    btns.forEach((b) => {
      b.classList.remove("cut");
      if (b._o === q.a) b.classList.add("ok");
      else if (b._o === sel) b.classList.add("no");
      const x = q.x?.[b._o];
      if (x && b._o !== q.a) b.append(h("p", { html: md("✗ " + x) }));
    });
    if (q.w) why.replaceChildren(h("div", { class: "why", html: "<b>ليش؟</b> " + (isAr(q.w) ? md(q.w) : `<p dir="ltr" style="margin:6px 0 0;text-align:left">${md(q.w)}</p>`) }));
  }
  function pick(oi) {
    if (exam2) {
      btns.forEach((b) => b.style.boxShadow = b._o === oi ? "inset 0 0 0 2.5px var(--gold)" : "");
      chosen = oi;
      onAnswer?.(oi);
      return;
    }
    done = true;
    const ok = oi === q.a;
    paint(oi);
    onAnswer?.(ok, hinted, oi);
  }
  if (reveal) paint(chosen);
  else if (chosen != null) btns.find((b) => b._o === chosen).style.boxShadow = "inset 0 0 0 2.5px var(--gold)";
  box.hint = () => {
    if (done) return;
    const c = shuffle(btns.filter((b) => b._o !== q.a && !b.classList.contains("cut")))[0];
    if (c && btns.filter((b) => !b.classList.contains("cut")).length > 2) {
      c.classList.add("cut");
      hinted = true;
      Sound.sfx("pop");
    }
  };
  box.translate = () => {
    const on = !box.dataset.tr;
    if (on) box.dataset.tr = 1;
    else delete box.dataset.tr;
    toast(on ? "اضغط أي كلمة بالسؤال أو الخيارات: تسمعها وتشوف معناها" : "رجعنا للحل");
  };
  return box;
}
export function practice(title, qs, { tint, alt, key, onDone } = {}) {
  if (!qs.length) {
    toast("ما فيه أسئلة هنا للحين");
    return;
  }
  let i = 0, right = 0;
  const wrong = [];
  if (key && S.done[key]?.i > 0 && S.done[key].i < qs.length) i = S.done[key].i;
  pages.open(title, (el, pg) => {
    const pgb = h("i"), body = h("div"), count = h("span", { class: "note" });
    el.append(h("div", { class: "pg" }, pgb), count, body);
    const next = () => {
      i++;
      if (key) {
        S.done[key] = { i, n: qs.length };
        save();
      }
      i < qs.length ? show(qs[i]) : end();
    };
    function show(q, extra) {
      pgb.style.width = i / qs.length * 100 + "%";
      count.textContent = extra ? "نفس المعلومة بصياغة ثانية" : `سؤال ${i + 1} من ${qs.length}`;
      el.scrollTo({ top: 0 });
      const c = card(q, { onAnswer: async (ok, hinted) => {
        const add = score(q, ok, hinted);
        if (!extra) {
          if (ok) right++;
          else wrong.push(q);
        }
        bar.replaceChildren(h("button", { class: "btn", onclick: next }, i + 1 < qs.length || extra ? "التالي ←" : "النتيجة ←"));
        const a = alt?.(q);
        if (a) bar.append(h("button", { class: "btn alt", onclick: () => show(a, true) }, "🔁 نفس السؤال بصياغة ثانية"));
        await reaction(ok, ok ? `+${add} نقطة` : "شف ليش بالأسفل");
        bar.scrollIntoView({ block: "end", behavior: "smooth" });
      } });
      const bar = h("div", { class: "row" }, h("button", { class: "btn alt sm", onclick: () => c.hint() }, "💡 احذف خيار (−3)"), h("button", { class: "btn alt sm", onclick: () => c.translate() }, "👆 انطق كلمة"));
      body.replaceChildren(c, bar);
    }
    function end() {
      if (key) {
        S.done[key] = { i: qs.length, n: qs.length, ok: true, best: Math.max(right, S.done[key]?.best || 0) };
        save();
      }
      pgb.style.width = "100%";
      count.textContent = "";
      Sound.sfx("win");
      const pc = Math.round(right / qs.length * 100);
      body.replaceChildren(h("div", { class: "hero" }, h("h1", {}, right + " من " + qs.length), h("p", {}, pc >= 90 ? "كفو والله! كذا الـ A+ قريبة." : pc >= 70 ? "زين، راجع الغلط بس وتقفلها." : "عادي، الغلط هنا أحسن من الاختبار. راجعها الحين.")), h("div", { class: "row" }, wrong.length ? h("button", { class: "btn", onclick: () => {
        pages.close();
        practice("اللي غلطت فيها", wrong, { tint, alt });
      } }, `أعد الـ${wrong.length} اللي غلطت فيها`) : null, h("button", { class: "btn alt", onclick: () => pages.close() }, "رجوع")));
      onDone?.(right, qs.length);
    }
    i < qs.length ? show(qs[i]) : end();
  }, { tint });
}
export function exam(title, qs, { minutes = 30, tint, key } = {}) {
  const ans = new Array(qs.length).fill(null);
  let i = 0, over = false;
  const endAt = Date.now() + minutes * 6e4;
  pages.open(title, (el, pg) => {
    const clock = h("span", { class: "src", style: "margin:0" }), body = h("div"), dots = h("div", { class: "seg" });
    pg.bar.append(clock);
    el.append(body, dots);
    const tm = setInterval(() => {
      const s = Math.max(0, Math.round((endAt - Date.now()) / 1e3));
      clock.textContent = `${s / 60 | 0}:${String(s % 60).padStart(2, "0")}`;
      if (!s && !over) finish();
    }, 500);
    pg.on(() => clearInterval(tm));
    const paint = () => dots.replaceChildren(...qs.map((_, j) => h("button", { style: "flex:0 0 46px;padding:0" + (ans[j] != null ? ";background:var(--hl)" : ""), class: j === i ? "on" : "", onclick: () => {
      i = j;
      show();
    } }, j + 1)));
    function show() {
      el.scrollTo({ top: 0 });
      paint();
      body.replaceChildren(h("p", { class: "note" }, `سؤال ${i + 1} من ${qs.length}`), card(qs[i], { exam: true, chosen: ans[i], onAnswer: (o) => {
        ans[i] = o;
        Sound.sfx("tap");
        paint();
      } }), h("div", { class: "row" }, h("button", { class: "btn alt", disabled: i === 0, onclick: () => {
        i--;
        show();
      } }, "→ السابق"), i + 1 < qs.length ? h("button", { class: "btn", onclick: () => {
        i++;
        show();
      } }, "التالي ←") : h("button", { class: "btn gold", onclick: ask }, "سلّم الورقة")));
    }
    function ask() {
      const n = ans.filter((a) => a == null).length;
      if (!n || body.dataset.sure) return finish();
      body.dataset.sure = 1;
      toast(`باقي ${n} بدون جواب. اضغط «سلّم» مرة ثانية إذا متأكد`);
    }
    function finish() {
      over = true;
      clearInterval(tm);
      let r = 0;
      qs.forEach((q, j) => {
        const ok = ans[j] === q.a;
        if (ok) r++;
        score(q, ok, false);
      });
      const pc = Math.round(r / qs.length * 100);
      S.exams.push({ t: Date.now(), k: key || title, r, n: qs.length });
      save();
      dots.replaceChildren();
      clock.remove();
      reaction(pc >= 70, `${r} من ${qs.length}`);
      el.scrollTo({ top: 0 });
      body.replaceChildren(h("div", { class: "hero" }, h("h1", {}, pc + "%"), h("p", {}, `${r} صح من ${qs.length}. الغلط مشروح تحت، وانحفظ في «أخطائي».`)), ...qs.map((q, j) => h("div", { class: "card" }, h("h3", {}, `${j + 1}. ${ans[j] === q.a ? "✅" : ans[j] == null ? "⬜ ما جاوبت" : "❌"}`), card(q, { reveal: true, chosen: ans[j] }))), h("div", { class: "row" }, h("button", { class: "btn", onclick: () => pages.close() }, "خلصت")));
    }
    show();
  }, { tint });
}
