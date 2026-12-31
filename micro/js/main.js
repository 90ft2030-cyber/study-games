import { ALL, MID } from '../d/index.js';
import { S, save, flush, h, md, $, pages, setGloss, showWord, hideWord, toast, EXAM, minutesToday, dayKey } from './core.js';
import { openLecture, progress, nextStep, open as openStep } from './lecture.js';
import { settings, sounds, exams, mistakes, words, board, initBoard, pushScore } from './panels.js';
import { getStage } from './film.js';
import { Sound } from './audio.js';
let world = null, filmOpen = false; const boot = $('#boot'), bar = $('#boot .bar i'), lbls = new Map(), byId = new Map(ALL.map(L => [L.id, L]));
const isl = () => [...ALL.map(L => ({ id: L.id, title: L.title, color: L.color, theme: L.theme, progress: L.soon ? 0 : progress(L), locked: !!L.soon })), { id: 'exam', title: 'الاختبار', color: '#f0bd4f', theme: 'trophy', progress: Math.min(1, S.exams.length / 5), locked: false }];

// ---- time of day follows the clock, a fixed choice, or the minutes studied today (one hour = one ocean day)
const phase = () => ['dawn', 'day', 'sunset', 'night'][Math.floor((minutesToday() % 60) / 15)];
let lastT = ''; function applyTime() { const t = S.set.time === 'study' ? phase() : S.set.time; if (t !== lastT) { lastT = t; world?.setTime(t); } const hr = new Date().getHours(), night = t === 'auto' ? hr < 6 || hr >= 18 : t === 'night'; document.documentElement.dataset.mb = S.set.theme === 'auto' ? (night ? 'night' : 'day') : S.set.theme; }
function apply(k, v) { if (k === 'time' || k === 'theme') applyTime(); if (k === 'weather') world?.setWeather(v); if (k === 'scene') world?.setScene(v); if (k === 'quality' && v !== 'auto') world?.setQuality(v); }

// ---- head-up display
const chips = h('div', { class: 'top' }), now = h('button', { class: 'now' }), nav = h('nav', { 'aria-label': 'القائمة' }), labels = h('div', { 'aria-hidden': true, style: 'position:absolute;inset:0;pointer-events:none' }); $('#hud').append(labels, chips, now, nav);
const left = () => { const m = Math.max(0, (EXAM - Date.now()) / 6e4 | 0); return m ? `${m / 60 | 0}س ${m % 60}د` : 'خلص'; };
const wise = () => { const hr = new Date().getHours(), m = minutesToday(); return m && m % 60 < 5 && m >= 55 ? 'ساعة كاملة! قم اشرب مويه' : hr < 4 ? 'الليل متأخر. زبدة وحدة ونم' : hr < 11 ? 'الصبح أحسن وقت للصعب' : 'جلسة 15 دقيقة تكفي تبدأ'; };
function draw() {
  chips.replaceChildren(h('div', { class: 'chip' }, '⭐ ' + S.pts), S.streak > 1 ? h('div', { class: 'chip' }, '🔥 ' + S.streak) : '', h('div', { class: 'sp' }), h('div', { class: 'chip', title: 'باقي على الاختبار' }, h('small', {}, 'الاختبار'), left()), h('button', { class: 'chip', 'aria-label': 'أصوات الخلفية', onclick: () => sounds() }, '🎧'), h('button', { class: 'chip', 'aria-label': 'الإعدادات', onclick: () => settings(world, apply) }, '⚙️'));
  const L = byId.get(S.last) && !byId.get(S.last).soon && nextStep(byId.get(S.last)) ? byId.get(S.last) : ALL.find(x => !x.soon && nextStep(x)); const n = L && nextStep(L);
  now.replaceChildren(h('i', {}, '▶'), h('span', {}, h('b', { html: n ? `${n[2]} · ${md(L.title)}` : 'جاهز للاختبار الشامل' }), h('small', {}, `ذاكرت اليوم ${minutesToday()} دقيقة. ${wise()}`))); now.onclick = async () => { Sound.unlock(); Sound.sfx('whoosh'); if (!n) return exams(ALL.filter(x => !x.soon), MID); await fly(L.id); openLecture(L); openStep(L, n[0]); };
}
const ready = () => ALL.filter(x => !x.soon);
nav.append(...[['🏆', 'الاختبارات', () => exams(ready(), MID)], ['❌', 'أخطائي', () => mistakes(ready(), MID)], ['📖', 'كلماتي', () => words()], ['🥇', 'الصدارة', () => board(ready())]].map(([i, t, f]) => h('button', { onclick: () => { Sound.unlock(); Sound.sfx('tap'); f(); } }, h('span', {}, i), t)));
const fly = id => world ? Promise.race([world.focus(id), new Promise(r => setTimeout(r, 2600))]).catch(() => {}) : Promise.resolve();
async function pick(id) { Sound.unlock(); Sound.sfx('whoosh'); if (id === 'exam') { await fly(id); return exams(ready(), MID); } const L = byId.get(id); if (!L) return; if (L.soon) { toast('هذي الجزيرة تنبني الحين، قريب تفتح'); world?.focus(id); return; } await fly(id); openLecture(L); }

// ---- the ocean sleeps while a page or a story covers it, so only one 3D view uses the phone at a time
let wasOpen = false; function gate() { const on = pages.depth > 0 || filmOpen; $('#hud').classList.toggle('off', on); if (on) world?.pause(); else { world?.resume(); if (wasOpen) { world?.setIslands(isl()); world?.focus(null); } draw(); } wasOpen = on; }
pages.onChange(gate); addEventListener('film-open', () => { filmOpen = true; gate(); }); addEventListener('film-close', () => { filmOpen = false; gate(); }); addEventListener('pts', () => { pushScore(); });
addEventListener('say-word', e => { const d = e.detail; Sound.say(d.k, d.l, d.t, d.m); });
if (S.set.gloss) setGloss(true);
document.addEventListener('click', e => { const w = e.target.closest?.('.w'); if (w && !w.closest('.opt:not(.ok):not(.no)') || w && w.closest('[data-tr]')) showWord(w); else if (!e.target.closest('#pop')) hideWord(); });
document.addEventListener('pointerdown', () => Sound.unlock(), { passive: true });

// ---- study clock: counts only while the page is visible and touched in the last 3 minutes
let act = Date.now(); for (const ev of ['pointerdown', 'scroll', 'keydown']) document.addEventListener(ev, () => { act = Date.now(); }, { passive: true, capture: true });
setInterval(() => { if (document.hidden || !started || (Date.now() - act > 18e4 && !filmOpen)) return; const k = dayKey(), b = minutesToday(); S.days[k] = (S.days[k] || 0) + 10; save(); const m = minutesToday(); if (m !== b) { applyTime(); if (!pages.depth && !filmOpen) draw(); if (m % 25 === 0) { Sound.sfx('levelup'); toast(m % 50 === 0 ? `${m} دقيقة! خذ راحة 10 دقايق، وتحرك` : `${m} دقيقة تركيز! خذ 5 دقايق راحة`); } } }, 1e4);

// labels follow the islands; near ones win when two would collide, and none may leave the screen
function placeLabels(a) {
  const W = innerWidth, taken = [];
  for (const p of [...a].sort((x, y) => y.scale - x.scale)) {
    let l = lbls.get(p.id); if (!l) { const L = byId.get(p.id); l = h('div', { class: 'lbl' + (L?.soon ? ' lock' : '') }, p.id === 'exam' ? 'الاختبار' : L?.title || p.id, h('small', {}, p.id === 'exam' ? 'وريني نفسك' : L?.soon ? 'قريب' : L?.ar)); labels.append(l); lbls.set(p.id, l); l._w = l.offsetWidth || 110; l._h = l.offsetHeight || 44; }
    const k = Math.max(.72, Math.min(1.05, p.scale)), w = l._w * k, ht = l._h * k, x = Math.max(w / 2 + 6, Math.min(W - w / 2 - 6, p.x)), y = Math.max(ht + 62, p.y), box = [x - w / 2, y - ht, x + w / 2, y];
    const off = !p.visible || p.x < -40 || p.x > W + 40 || taken.some(t => box[0] < t[2] && box[2] > t[0] && box[1] < t[3] && box[3] > t[1]);
    l.style.visibility = off ? 'hidden' : ''; if (off) continue; taken.push(box); l.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-100%) scale(${k.toFixed(3)})`;
  }
}

let started = false; async function start() {
  if (started) return; started = true; Sound.unlock(); Sound.setMuted(S.set.muted); if (!Object.keys(Sound.ambience.get()).length && !S.seen) Sound.ambience.set('waves', .35); S.seen = 1; save(); Sound.sfx('splash'); boot.style.opacity = 0; setTimeout(() => boot.remove(), 650); draw(); gate();
}
async function init() {
  applyTime(); draw(); $('#hud').classList.add('off'); bar.style.width = '35%';
  try { const { createWorld } = await import('./world.js'); bar.style.width = '60%'; world = await createWorld($('#world'), {}); lastT = ''; applyTime(); world.setWeather(S.set.weather); if (S.set.scene !== 'ocean') world.setScene(S.set.scene); if (S.set.quality !== 'auto') world.setQuality(S.set.quality); world.setIslands(isl()); world.onPick(pick);
    world.labels(placeLabels); }
  catch (e) { console.error('world', e); $('#world').style.background = 'linear-gradient(#8fd0e0,#0b7f86 55%,#07343d)'; labels.style.cssText = 'position:absolute;inset:80px 12px 190px;overflow:auto;display:grid;grid-template-columns:1fr 1fr;gap:10px;align-content:start;pointer-events:auto'; labels.replaceChildren(...isl().map(i => h('button', { class: 'btn alt', onclick: () => pick(i.id) }, i.title))); }
  bar.style.width = '100%'; const b = h('button', { class: 'btn gold', style: 'min-width:220px;font-size:19px', onclick: start }, S.pts ? 'كمّل من وين ما وقفت' : 'ادخل البحر'); $('#boot .bar').replaceWith(b); b.focus({ preventScroll: true });
  // the 3D files go only to the owner and to signed-in invited people: say so instead of leaving an empty sea
  fetch('m/isl_common.glb').then(r => r.ok ? null : r.status, () => 'شبكة').then(c => { if (!c) return; const n = h('div', { class: 'card', role: 'status', style: 'position:fixed;inset-inline:12px;top:calc(76px + var(--sat));z-index:30;max-width:520px;margin:auto' }, h('b', {}, 'المجسمات الـ3D ما تحمّلت'), h('p', { class: 'note' }, `سجّل دخولك بـClaude بنفس الإيميل اللي وصلته الدعوة، وافتح الرابط من Safari أو Chrome، مو من داخل الواتساب. الأسئلة والملخصات شغالة بدونها. (رمز ${c})`), h('button', { class: 'btn sm', onclick: () => n.remove() }, 'فهمت')); document.body.append(n); });
  initBoard().then(() => pushScore()); setTimeout(() => getStage().catch(e => console.warn('stage', e)), 1500);
}
window.claude?.hot?.snapshot?.(() => { flush(); return { ok: 1 }; });
window.__mb = { S, pages, get world() { return world; }, pick };
init();
