import ld from "./ld.js";
import { SCHEMES } from "./schemes.js";
const chain = (s) => {
  const o = ["a"];
  let x;
  while (x = s.s.find((y) => y[0] === o.at(-1))) o.push(x[1]);
  return o.map((k) => s.n[k][0]).join(" → ");
};
export const TAGS = Object.fromEntries(SCHEMES.map((s) => [s.id, s.tag]));
export const NOTES = SCHEMES.filter((s) => s.id !== "ch").map((s, i) => [s.id, "d", s.id, `${i + 1}. ${s.t} (سلايد ${s.slide})`, chain(s), [["Step", "Arrow", "Product"], ...s.s.map((x, j) => [String(j + 1), x[2] || "→", s.n[x[1]][0]])], [s.hook, ...s.s.map((x) => x[3]).filter(Boolean)]]);
export const finalQs = ld.facts.flatMap((f, i) => f.v.map((v, j) => ({ ...v, a: 0, id: `d-f${i}-${j}`, lec: "d", fact: i, form: j, p: f.p, src: TAGS[f.p] })));
