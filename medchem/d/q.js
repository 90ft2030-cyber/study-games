export const F = (f, ...v) => ({ f, v: v.map(([q, o, w, x]) => ({ q, o, w, x: ["", ...x] })) });
export const TF = ["True", "False"], FT = ["False", "True"];
