const r2 = (x) => (Math.round(x * 100) / 100).toString().replace("-", "−"), sg = (x) => (x < 0 ? "− " : "+ ") + r2(Math.abs(x));
const uniq = (a, n) => [...new Set(a)].slice(0, n);
const TAB = [99.01, 90.91, 50, 9.09, 0.99], PC = (x) => x + "%";
function ion(half) {
  const out = [];
  for (const kind of ["acid", "base"]) for (const pKa of [3.4, 5, 7.4, 8.8]) for (const d of [-2, -1, 0, 1, 2]) {
    const pH = Math.round((pKa + d) * 10) / 10, e = kind === "acid" ? -d : d, v = TAB[e + 2], un = TAB[-e + 2], ans = half ? un : v, rest = TAB.filter((x) => x !== ans);
    const sw = d ? half ? v : un : 99.01, o = uniq([ans, sw, ...rest], 4), f = kind === "acid" ? "pKa − pH" : "pH − pKa", a = kind === "acid" ? pKa : pH, b = kind === "acid" ? pH : pKa;
    out.push({
      q: `A weak ${kind} has pKa ${pKa}. At pH ${pH}, what percent is **${half ? "un-ionized and can be absorbed" : "ionized"}**?`,
      o: o.map(PC),
      a: 0,
      w: `${f} = ${a} − ${b} = **${r2(e)}** → 100 ÷ (1 + 10^${r2(e)}) = **${v}%** ionized${half ? ` → 100 − ${v} = **${un}%** un-ionized` : ""}`,
      x: o.map((z, i) => !i ? "" : z === sw && d ? half ? "هذي نسبة الـ ionized. اطرحها من 100" : `عكست القانون. الـ ${kind} يبدأ بـ ${kind === "acid" ? "pKa" : "pH"}` : "احسب الفرق أول: صفر = 50، درجة = 9 أو 91، درجتين = 1 أو 99"),
      id: `${half ? "u" : "i"}-${kind}-${pKa}-${d}`
    });
  }
  return out;
}
const FR = [
  ["ibuprofen", [["aliphatic C", 6, 0.5], ["phenyl", 1, 2], ["carboxyl", 1, -0.7]]],
  ["captopril", [["aliphatic C", 7, 0.5], ["S", 1, 0], ["carboxyl", 1, -0.7], ["amide", 1, -0.7]]],
  ["diclofenac", [["aliphatic C", 1, 0.5], ["phenyl", 2, 2], ["Cl", 2, 0.5], ["carboxyl", 1, -0.7], ["amine N", 1, -1]]],
  ["anileridine", [["phenyl", 2, 2], ["aliphatic C", 9, 0.5], ["ester", 1, -0.7], ["amine N", 2, -1]]],
  ["a drug", [["aliphatic C", 4, 0.5], ["phenyl", 1, 2], ["hydroxyl", 1, -1]]],
  ["a drug", [["aliphatic C", 3, 0.5], ["phenyl", 1, 2], ["Cl", 1, 0.5]]],
  ["a drug", [["phenyl", 2, 2], ["Br", 2, 0.7], ["carboxyl", 1, -0.7]]],
  ["a drug", [["aliphatic C", 2, 0.5], ["phenyl", 1, 2], ["amine N", 1, -1]]],
  ["a drug", [["aliphatic C", 5, 0.5], ["ester", 1, -0.7]]],
  ["a drug", [["phenyl", 1, 2], ["Cl", 2, 0.5], ["hydroxyl", 1, -1]]]
];
function frag() {
  return FR.map(([n, l], i) => {
    const g = n === "diclofenac" ? [...l, ["intramolecular H bond", 1, 0.65]] : l, sum = g.reduce((s, x) => s + x[1] * x[2], 0), v = r2(sum), flip = r2(g.reduce((s, x) => s + x[1] * Math.abs(x[2]), 0)), o = uniq([v, flip, r2(sum + 1), r2(sum - 0.5), r2(sum + 0.5)], 4);
    return { q: `Add the fragments of ${n}: ${g.map((x) => `${x[1]} ${x[0]} (${x[2] < 0 ? "−" : ""}${Math.abs(x[2])} each)`).join(", ")}. What is **log P**?`, o, a: 0, w: g.map((x, j) => j ? sg(x[1] * x[2]) : r2(x[1] * x[2])).join(" ") + ` = **${v}**`, x: o.map((z, j) => !j ? "" : z === flip ? "جمعت السالب كأنه موجب" : "راجع عدد القطع واضرب كل عدد بقيمته"), id: `f-${i}` };
  });
}
const PI = { Cl: 0.71, Br: 0.86, F: 0.14, "CH₃": 0.52, OH: -0.67, "CONH₂": -1.49, "CF₃": 1.16 };
function pi() {
  return [["Cl"], ["CH₃"], ["OH"], ["CF₃"], ["Cl", "CONH₂"], ["OH", "F", "CH₃"], ["Cl", "F", "CH₃"], ["Br", "OH"], ["CF₃", "OH"], ["Br", "CH₃"]].map((l, i) => {
    const s = l.reduce((a, k) => a + PI[k], 2.13), v = r2(s), no = r2(s - 2.13), ab = r2(l.reduce((a, k) => a + Math.abs(PI[k]), 2.13)), op = r2(l.reduce((a, k) => a - PI[k], 2.13)), o = uniq([v, no, ab, op, r2(s + 0.5), r2(s - 0.4)], 4);
    return { q: `log P of benzene = 2.13. Substituents: ${l.map((k) => `${k} (π = ${PI[k] < 0 ? "−" : "+"}${Math.abs(PI[k])})`).join(", ")}. What is **log P** of the product?`, o, a: 0, w: `2.13 ${l.map((k) => sg(PI[k])).join(" ")} = **${v}**`, x: o.map((z, j) => !j ? "" : z === no ? "نسيت تجمع benzene: 2.13" : z === ab ? "جمعت السالب كأنه موجب" : z === op ? "عكست الإشارات" : "راجع الجمع"), id: `p-${i}` };
  });
}
function eq() {
  const S = [["CF₃", 1, 1], ["CH₃", 1, -1], ["CN", -1, 1], ["OH", -1, -1]], T = { 1: ["hydrophobic", "electron withdrawing"], "-1": ["hydrophilic", "electron donating"] };
  return [[1.22, -1.59, 7.89], [1.9, -1.09, 4.54], [2.9, 3.09, 4.5], [-0.8, 1.2, 3.1], [-0.6, -1.4, 5.2], [0.9, 1.5, 2.7]].map(([a, b, c], i) => {
    const g = S.find((x) => x[1] === Math.sign(a) && x[2] === Math.sign(b)), o = [g, ...S.filter((x) => x !== g)];
    return { q: `log 1/C = ${r2(a)}π ${sg(b)}σ + ${c}. Which substituent should give the **highest activity**?`, o: o.map((x) => x[0]), a: 0, w: `π is ${a > 0 ? "positive" : "negative"} → ${T[Math.sign(a)][0]}. σ is ${b > 0 ? "positive" : "negative"} → ${T[Math.sign(b)][1]}. So **${g[0]}**`, x: o.map((x, j) => !j ? "" : `${x[0]}: ${T[x[1]][0]}, ${T[x[2]][1]}`), id: `e-${i}` };
  });
}
const K = { ion: () => ion(false), ion2: () => ion(true), frag, pi, eq };
export const calcQs = (L) => (L.calc || []).flatMap((k) => K[k]()).map((q) => ({ ...q, lec: L.id, src: "🧮 تمرين حساب", id: `${L.id}-k-${q.id}` }));
