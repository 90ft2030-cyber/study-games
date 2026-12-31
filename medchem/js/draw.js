import { S, save, h, md, pages, shuffle } from "./core.js";
import { reaction, score } from "./quiz.js";
import { Sound } from "./audio.js";
import { MOL } from "../d/mol2d.js";
const NUM = ["", "سهم واحد", "سهمين"];
const arrows = (n) => NUM[n] || `${n} أسهم`;
const node = (s, k, cls = "") => {
  const n = s.n[k], g = MOL[s.id]?.[k];
  return h("div", { class: "nd " + cls + (g ? "" : " txt") }, g ? h("div", { class: "mol", html: g }) : null, h("b", { dir: "ltr", html: md(n[0]) }), n[1] ? h("small", { dir: "rtl", html: md(n[1]) }) : null);
};
const arrow = (x) => h("div", { class: "arw" }, h("i", {}, "↓"), x[2] ? h("b", { dir: "ltr", html: md(x[2]) }) : null);
const D = (s) => S.done["draw-" + s.id] ||= {};
const MODES = [["see", "👀", "1. شوفها", "سهم سهم، على مهلك"], ["fill", "🧩", "2. كمّلها", "وش يجي بعد السهم؟"], ["pen", "✍️", "3. ارسمها", "بإصبعك أو بورقة، ثم قارن"]];
const doneN = (s) => MODES.filter((m) => D(s)[m[0]]).length;
export function drawList(el, pg, L, onAll) {
  const list = h("div", { class: "steps" });
  el.append(h("p", { class: "note" }, "أول 4 هي اللي قال الدكتور بيجي منها الرسم. وحدة بس الحين، خلص رسمة كاملة قبل ما تنتقل للي بعدها."), list);
  pg.refresh = () => {
    const next = L.draw.find((s) => doneN(s) < 3);
    if (L.draw.slice(0, 6).every((s) => D(s).pen)) onAll();
    list.replaceChildren(...L.draw.map((s, i) => h("button", { class: "step" + (doneN(s) === 3 ? " done" : "") + (s === next ? " nxt" : ""), onclick: () => scheme(L, s) }, h("i", {}, doneN(s) === 3 ? "✓" : i + 1), h("span", {}, h("b", { dir: "ltr", style: "display:block;text-align:right" }, s.t), h("small", {}, s.tag)), h("em", {}, `${doneN(s)}/3`))));
  };
  pg.refresh();
}
export function scheme(L, s) {
  pages.open(s.t, (el, pg) => {
    const list = h("div", { class: "steps" });
    el.append(h("div", { class: "card" }, h("span", { class: "src" }, `${s.tag} · سلايد ${s.slide}`), h("p", { class: "hkbig", html: "💡 " + md(s.hook) }), h("p", { class: "note" }, `${arrows(s.s.length)}. اللون البرتقالي = اللي تغير.`)), list);
    pg.refresh = () => {
      const n = MODES.find((m) => !D(s)[m[0]]);
      list.replaceChildren(...MODES.map((m) => h("button", { class: "step" + (D(s)[m[0]] ? " done" : "") + (m === n ? " nxt" : ""), onclick: () => ({ see, fill, pen })[m[0]](L, s) }, h("i", {}, D(s)[m[0]] ? "✓" : m[1]), h("span", {}, h("b", {}, m[2]), h("small", {}, m[3])), h("em", {}, "←"))));
    };
    pg.refresh();
  }, { tint: L.color });
}
const done = (s, k) => {
  if (!D(s)[k]) {
    D(s)[k] = 1;
    S.pts += 5;
  }
  save();
  Sound.sfx("levelup");
};
function see(L, s) {
  pages.open("شوفها: " + s.t, (el) => {
    let i = -1;
    const box = h("div", { class: "sch" }, node(s, "a")), b = h("button", { class: "btn gold" }, "السهم الأول ↓"), bar = h("div", { class: "row stick" }, b);
    b.onclick = () => {
      if (++i >= s.s.length) {
        done(s, "see");
        return pages.close();
      }
      const x = s.s[i], side = i && x[0] !== s.s[i - 1][1];
      Sound.sfx("pop");
      if (side) box.append(h("p", { class: "fork", html: "🔀 نرجع لـ " + md(`**${s.n[x[0]][0]}**`) + "، ومنه بعد:" }), MOL[s.id]?.[x[0]] ? node(s, x[0], "dim") : "");
      const a = arrow(x);
      box.append(a, node(s, x[1]), h("p", { class: "whyl", html: md(x[3]) }));
      b.textContent = i + 1 < s.s.length ? "السهم اللي بعده ↓" : "فهمتها ✓";
      a.scrollIntoView({ block: "start", behavior: "smooth" });
    };
    el.append(box, bar);
  }, { tint: L.color });
}
function fill(L, s) {
  pages.open("كمّلها: " + s.t, (el) => {
    const body = h("div");
    el.append(body);
    let i = 0;
    const drawn = s.s.filter((x) => MOL[s.id]?.[x[1]]);
    const next = () => {
      if (i >= drawn.length) {
        done(s, "fill");
        return pages.close();
      }
      const x = drawn[i], id = `dr-${s.id}-${i}`;
      let over = false;
      const same = Object.keys(MOL[s.id]).filter((k) => k !== x[1]).map((k) => [s, k]), other = L.draw.filter((z) => z !== s).flatMap((z) => Object.keys(MOL[z.id]).slice(1).map((k) => [z, k]));
      const o = shuffle([[s, x[1]], ...shuffle(same).slice(0, 2), ...shuffle(other)].slice(0, 4)), out = h("div");
      const opts = h("div", { class: "mopts" }, o.map((c) => h("button", { class: "mo", "aria-label": "خيار", onclick: async (e) => {
        if (over) return;
        over = true;
        const ok = c[0] === s && c[1] === x[1];
        const b = e.currentTarget;
        b.classList.add(ok ? "ok" : "no");
        [...opts.children].forEach((z, j) => {
          z.append(h("small", { dir: "ltr" }, o[j][0].n[o[j][1]][0]));
          if (o[j][0] === s && o[j][1] === x[1]) z.classList.add("ok");
        });
        score({ id, lec: L.id }, ok, false);
        await reaction(ok, ok ? "كمّل!" : "شف ليش تحت");
        out.append(h("div", { class: "why", html: `<b>الجواب: ${md(s.n[x[1]][0])}</b><p>${md(x[3])}</p>` }), h("div", { class: "row" }, h("button", { class: "btn", onclick: () => {
          if (ok) i++;
          next();
        } }, ok ? "اللي بعده ←" : "أعدها ↺")));
        out.scrollIntoView({ block: "end", behavior: "smooth" });
      } }, h("div", { class: "mol plain", html: MOL[c[0].id][c[1]] }))));
      body.replaceChildren(h("p", { class: "note" }, `${i + 1} من ${drawn.length}`), h("div", { class: "sch" }, node(s, x[0]), arrow(x)), h("h3", { style: "text-align:center" }, "وش يطلع؟"), opts, out);
      el.scrollTo?.(0, 0);
    };
    next();
  }, { tint: L.color });
}
function pen(L, s) {
  pages.open("ارسمها: " + s.t, (el, pg) => {
    const body = h("div");
    el.append(body);
    let i = 0;
    const seq = [["a"], ...s.s.map((x) => [x[1], x])];
    const next = () => {
      if (i >= seq.length) {
        done(s, "pen");
        body.replaceChildren(h("div", { class: "hero" }, h("h1", {}, "رسمتها كلها!"), h("p", {}, "الحين مرة وحدة على ورقة فاضية من راسك، زي الاختبار.")), h("div", { class: "row" }, h("button", { class: "btn", onclick: () => pages.close() }, "رجوع")));
        return;
      }
      const [k, x] = seq[i], cv = h("canvas", { class: "pad", "aria-label": "لوحة الرسم" }), ans = h("div"), st = [];
      let cur = null;
      const paint = () => {
        const c = cv.getContext("2d");
        c.clearRect(0, 0, cv.width, cv.height);
        c.lineWidth = 5;
        c.lineCap = c.lineJoin = "round";
        c.strokeStyle = "#12323a";
        for (const l of st) {
          c.beginPath();
          l.forEach((p, j) => j ? c.lineTo(...p) : c.moveTo(...p));
          if (l.length === 1) c.lineTo(l[0][0] + 0.1, l[0][1]);
          c.stroke();
        }
      };
      const at = (e) => {
        const r = cv.getBoundingClientRect();
        return [(e.clientX - r.left) * cv.width / r.width, (e.clientY - r.top) * cv.height / r.height];
      };
      cv.onpointerdown = (e) => {
        e.preventDefault();
        cv.setPointerCapture(e.pointerId);
        st.push(cur = [at(e)]);
        paint();
      };
      cv.onpointermove = (e) => {
        if (cur) {
          cur.push(at(e));
          paint();
        }
      };
      cv.onpointerup = cv.onpointercancel = () => {
        cur = null;
      };
      const show = h("button", { class: "btn gold", onclick: () => {
        show.disabled = true;
        Sound.sfx("pop");
        ans.replaceChildren(h("div", { class: "sch" }, node(s, k)), h("p", { class: "note", style: "text-align:center" }, "قارن: نفس الذرات؟ نفس الشحنات؟"), h("div", { class: "row" }, h("button", { class: "btn", onclick: () => {
          score({ id: `dp-${s.id}-${i}`, lec: L.id }, true, false);
          Sound.sfx("ok");
          i++;
          next();
        } }, "زيها ✓"), h("button", { class: "btn alt", onclick: () => {
          score({ id: `dp-${s.id}-${i}`, lec: L.id }, false, false);
          next();
        } }, "لا، أعيدها ↺")));
        ans.scrollIntoView({ block: "end", behavior: "smooth" });
      } }, "وريني الحل");
      body.replaceChildren(h("p", { class: "note" }, `${i + 1} من ${seq.length}`), x ? h("div", { class: "sch" }, MOL[s.id]?.[x[0]] ? node(s, x[0]) : h("div", { class: "nd txt" }, s.n[x[0]][0]), arrow(x)) : h("p", { style: "text-align:center" }, "ابدأ بأول مركب:"), h("h3", { class: "ask", dir: "ltr" }, MOL[s.id]?.[k] ? `Draw: ${s.n[k][0]}` : `Write: ${s.n[k][0]}`), cv, h("div", { class: "row" }, h("button", { class: "btn alt sm", onclick: () => {
        st.pop();
        paint();
      } }, "↶ تراجع"), h("button", { class: "btn alt sm", onclick: () => {
        st.length = 0;
        paint();
      } }, "امسح"), show), ans);
      cv.width = Math.min(1200, cv.clientWidth * 2);
      cv.height = cv.width * 0.7;
      body.parentElement.scrollTop = 0;
    };
    next();
  }, { tint: L.color });
}
