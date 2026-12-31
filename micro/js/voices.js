// recorded voices: one packed file per scene and language, plus one for the reaction words. index: key -> [pack, offset, length, seconds]
let index = null; const packs = new Map(), urls = new Map();
const getIndex = () => index ||= fetch('a/pack.json').then(r => r.ok ? r.json() : {}).catch(() => ({}));
const getPack = p => { if (!packs.has(p)) packs.set(p, fetch(`a/${p}.mp3`).then(r => { if (!r.ok) throw Error(p); return r.arrayBuffer(); }).catch(e => { packs.delete(p); throw e; })); return packs.get(p); };
export async function voice(key) {
  if (urls.has(key)) return urls.get(key); const e = (await getIndex())[key]; if (!e) return null;
  try { const buf = await getPack(e[0]); if (!urls.has(key)) urls.set(key, URL.createObjectURL(new Blob([buf.slice(e[1], e[1] + e[2])], { type: 'audio/mpeg' }))); return urls.get(key); } catch { return null; }
}
globalThis.mbVoice = voice;
/** Recorded clip as samples. Played through the one audio context that the first tap unlocked: iPhones refuse a new <audio> element that starts without a tap. */
const clips = new Map();
export async function clip(key, ac) {
  if (clips.has(key)) return clips.get(key); const e = (await getIndex())[key]; if (!e || !ac) return null;
  try { const buf = await getPack(e[0]), b = await new Promise((ok, no) => ac.decodeAudioData(buf.slice(e[1], e[1] + e[2]), ok, no)); if (clips.size > 40) clips.delete(clips.keys().next().value); clips.set(key, b); return b; } catch (err) { console.warn('voice', key, err); return null; }
}
/** one dictionary word: "en" = the word itself, "ar" = its meaning. dict.json lists the packs; offsets follow from the lengths */
let dix = null; const getDict = () => dix ||= fetch('a/dict.json').then(r => r.ok ? r.json() : []).catch(() => []).then(P => { const M = new Map(); P.forEach((p, n) => { let o = 0; for (const [k, e, a] of p) { M.set(k, { en: ['d/' + n, o, e], ar: ['d/' + n, o + e, a] }); o += e + a; } }); return M; });
export async function dictClip(k, lang, ac) {
  const e = (await getDict()).get(k)?.[lang]; if (!e || !e[2] || !ac) return null;
  try { const buf = await getPack(e[0]); return await new Promise((ok, no) => ac.decodeAudioData(buf.slice(e[1], e[1] + e[2]), ok, no)); } catch (err) { console.warn('dict voice', k, err); return null; }
}
/** faster or slower speech at the same pitch: overlapping windows, each moved to where it fits the previous one best */
export function stretch(ac, b, rate) {
  if (Math.abs(rate - 1) < .01) return b; const x = b.getChannelData(0), sr = b.sampleRate, W = Math.round(sr * .04) & ~1, H = W / 2, R = Math.round(sr * .008), n = Math.floor(x.length / rate), out = ac.createBuffer(1, n + W, sr), y = out.getChannelData(0); let prev = 0;
  for (let o = 0; o < n; o += H) { let at = Math.round(o * rate); if (o) { const want = prev + H; let best = -1e9, pick = at; for (let d = -R; d <= R; d += 4) { const s = at + d; if (s < 0 || s + W > x.length || want + H > x.length) continue; let c = 0; for (let i = 0; i < H; i += 4) c += x[s + i] * x[want + i]; if (c > best) { best = c; pick = s; } } at = pick; } for (let i = 0; i < W && at + i < x.length && o + i < y.length; i++) y[o + i] += x[at + i] * (.5 - .5 * Math.cos(2 * Math.PI * i / W)); prev = at; }
  return out;
}
