import ld from "./ld.js";
import l7 from "./l7.js";
import l8 from "./l8.js";
import l9 from "./l9.js";
import l1 from "./l1.js";
import l2 from "./l2.js";
import l3 from "./l3.js";
import l4 from "./l4.js";
import l5 from "./l5.js";
import past from "./past.js";
import hot from "./hot.js";
import titles from "./titles.js";
import mid from "./mid.js";
import { RANK } from "./rank.js";
export const MID = mid;
export const ALL = [ld, l7, l8, l9, l1, l2, l3, l4, l5];
for (const L of ALL) if (!L.soon) {
  L.past = past.filter((q) => q.lec === L.id);
  const H = hot[L.id];
  if (H) {
    L.hot = H.p.map((x) => ({ h: x[0], b: x[1] }));
    L.hotQ = H.q.map((x, i) => ({ q: x[0], o: x[1], a: 0, w: x[2], src: x[3], lec: L.id, id: `${L.id}-h${i}` }));
  }
  const s = Object.keys(titles).filter((k) => k.startsWith(`l${L.id}-`));
  L.scenes = s.length ? s : void 0;
  L.sceneTitles = s.map((k) => titles[k]);
}
for (const L of ALL) {
  const R = RANK[L.id], by = (a, b) => a.r - b.r;
  L.facts.forEach((f, i) => {
    f.i = i;
    f.r = R.f[i];
  });
  L.facts = [...L.facts].sort(by);
  for (const [k, m] of [["summary", "s"], ["compare", "c"]]) if (L[k]) {
    L[k].forEach((b, i) => {
      b.r = R[m][i];
    });
    L[k] = [...L[k]].sort(by);
  }
  L.zr = R.z;
  (L.hot || []).forEach((b) => {
    b.r = 1;
  });
}
