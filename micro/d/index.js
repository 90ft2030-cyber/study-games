// the nine islands, in lecture order. Story titles come from d/scenes/titles.js (written by the build script)
import l3 from './l3.js'; import l5 from './l5.js'; import l6 from './l6.js'; import l8 from './l8.js'; import l9 from './l9.js'; import l10 from './l10.js'; import l11 from './l11.js'; import l12 from './l12.js'; import l13 from './l13.js';
import t3 from './t3.js'; import t5 from './t5.js'; import t6 from './t6.js'; import t8 from './t8.js'; import t9 from './t9.js'; import t10 from './t10.js'; import t11 from './t11.js'; import t12 from './t12.js'; import t13 from './t13.js';
import mid from './mid.js'; import past from './past.js'; import hot from './hot.js'; import titles from './titles.js';
import { finalQs } from './final.js';
import { WHY } from './why.js';
const T = { 3: t3, 5: t5, 6: t6, 8: t8, 9: t9, 10: t10, 11: t11, 12: t12, 13: t13 };
export const MID = mid;
export const ALL = [l3, l5, l6, l8, l9, l10, l11, l12, l13];
for (const L of ALL) { L.tutor = T[L.id]; L.past = past.filter(q => q.lec === L.id); const H = hot[L.id]; if (H) { L.hot = H.p.map(x => ({ h: x[0], b: x[1] })); L.hotQ = H.q.map((x, i) => ({ q: x[0], o: x[1], a: 0, w: x[2], src: x[3], lec: L.id, id: `${L.id}-h${i}` })).concat(finalQs.filter(q => q.lec === L.id)); } const s = Object.keys(titles).filter(k => k.startsWith(`l${L.id}-`)); L.scenes = s.length ? s : undefined; L.sceneTitles = s.map(k => titles[k]); }
for (const [k, r] of Object.entries(WHY)) { const [l, f, v] = k.split('-'), q = ALL.find(L => L.id === l).facts[f].v[v]; q.x = [...(q.x || [])]; for (const i in r) q.x[i] = r[i]; }
