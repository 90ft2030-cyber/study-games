export const EN = /* @__PURE__ */ Object.create(null);
export const t = (en, ar) => {
  while (EN[ar] && EN[ar] !== en) ar += "​";
  EN[ar] = en;
  return ar;
};
