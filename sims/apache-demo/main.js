// The Apache page. One input s drives the model, the model drives everything you see. With no input the page tours itself;
// any click, drag, wheel or key hands control over, 25 s of quiet takes it back.
import {warmComposer} from '../kit/warm.js';
import {K, TIME_SCALE, state} from '../apache-shared/model.js';
import {WORK, bodyUp, gearOf} from '../apache-shared/aircraft.js';
import {demo} from '../apache-shared/linkage.js';
import {trip} from '../apache-shared/trip.js';
import {createStage} from '../apache-shared/stage.js';
import {SYS, TALL, TOUR, TOUR_END, VIEWS} from './script.js';
import {CHAL, CHASE, CTL, FLY_SCALE, HUD, KEYS, PILOT, makeFly} from './fly.js';
import {PANEL, makeSetup} from './setup.js';
import {INTRO, arrival, calm, swayIn} from './arrival.js';

const Q = new URLSearchParams(location.search);
const IDLE = Number(Q.get('idle') || 25);
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = (x) => { const u = clamp(x); return u * u * u * (u * (u * 6 - 15) + 10); };
const lerp = (a, b, k) => a + (b - a) * k;
const wrap = (d) => ((((d + 180) % 360) + 360) % 360) - 180;
const n0 = (x) => Math.round(x).toLocaleString('en-US');
const $ = (s) => document.querySelector(s);
const TAU = Math.PI * 2;

const app = $('#app');
app.setAttribute('role', 'main');
app.innerHTML = `<canvas id="gl" role="img" aria-label="3D model of an AH-64D Apache Longbow helicopter. The buttons and sliders on this page open it, run it and fly it."></canvas><svg id="notes"></svg><svg id="ih" style="display:none" aria-hidden="true"><path id="ih-hz"/><path id="ih-n" d="M-18 0H-8L-4 6L0 0L4 6L8 0H18"/><g id="ih-p"><circle r="6"/><path d="M-14 0H-6M6 0H14M0-6V-12"/></g><text id="ih-t"/><text id="ih-d"/><text id="ih-a"/><text id="ih-h"/></svg><div id="labels"></div>
<div id="ui">
 <div class="head"><h1>AH-64D Apache Longbow</h1><div class="rpm"><b id="rpm">0</b><span>rpm <br>main rotor</span></div><p class="scale" id="scale"></p></div>
 <div class="data"><dl>
  <dt>Engine 1</dt><dd id="d-e1"></dd><div class="meter"><i id="m-e1"></i></div>
  <dt>Engine 2</dt><dd id="d-e2"></dd><div class="meter"><i id="m-e2"></i></div>
  <dt>Collective</dt><dd id="d-coll"></dd><div class="meter"><i id="m-coll"></i></div>
  <dt>Blade pitch</dt><dd id="d-pitch"></dd><dt>Engine output</dt><dd id="d-eng"></dd><dt>Into transmission</dt><dd id="d-inp"></dd>
  <dt>Tail rotor</dt><dd id="d-tail"></dd><dt>Blade tip speed</dt><dd id="d-tip"></dd></dl></div>
 ${HUD}
 ${CHAL}
 <div class="tour"><button id="fly" aria-pressed="false">Fly</button><button id="tour"></button></div>
 <div class="parts" role="group" aria-label="Subsystems">${Object.entries(SYS).map(([k, v]) => `<button data-sys="${k}" aria-pressed="false">${v.name}</button>`).join('')}
  <div class="modes" hidden><button data-mode="open" aria-pressed="true">Open</button><button data-mode="ghost" aria-pressed="false">Isolate</button><button data-mode="hide" aria-pressed="false">Alone</button></div></div>
 <div class="views" role="group" aria-label="Camera views"><button data-view="chase" class="infly" aria-pressed="false">${CHASE.label}</button><button data-view="pilot" class="infly" aria-pressed="false">${PILOT.label}</button>${Object.entries(VIEWS).map(([k, v]) => `<button data-view="${k}" aria-pressed="false">${v.label}</button>`).join('')}</div>
 <div class="draw"><canvas id="draw"></canvas></div>
 <div class="ctl"><button id="start">Start-up</button>
  <label><span>Rotor, then collective <em id="v-s"></em></span><input id="s" type="range" min="0" max="1" step="0.001" value="1" aria-label="Rotor speed, then collective"></label>
  <label><span>Explode <em id="v-x"></em></span><input id="explode" type="range" min="0" max="1" step="0.001" value="0" aria-label="Explode"></label>
  <div class="tog"><button id="xray" aria-pressed="false">X-ray</button><button id="thermal" aria-pressed="false">Thermal</button></div></div>
 ${CTL}
 <div class="tabs" role="group" aria-label="Panels"><button data-tab="stick" class="infly">Fly</button><button data-tab="parts">Parts</button><button data-tab="run">Run</button><button data-tab="view">Views</button><button data-tab="data">Data</button></div>
 <div class="foot"><span>Unofficial study model, not affiliated with any manufacturer or the US Army.</span></div>
 <button id="help" aria-expanded="false" aria-controls="keys">Controls</button>
 <div id="keys" tabindex="-1" hidden><h2>Controls</h2><dl>
  <dt class="desk">Drag</dt><dd class="desk">orbit</dd><dt class="desk">Scroll</dt><dd class="desk">zoom</dd><dt class="desk">H</dt><dd class="desk">hide the panels</dd><dt class="desk">Esc</dt><dd class="desk">close this</dd>
  <dt class="touch">Drag</dt><dd class="touch">orbit</dd><dt class="touch">Pinch</dt><dd class="touch">zoom</dd>
  <dt>Parts</dt><dd>open one, then show it alone</dd><dt>Views</dt><dd>move the camera</dd><dt class="desk">Sliders</dt><dd class="desk">rotor, then collective, or explode</dd><dt class="touch">Run</dt><dd class="touch">start-up, rotor, explode, x-ray</dd><dt>Fly</dt><dd>fly the aircraft yourself</dd></dl>${KEYS}
  <p class="more"><a href="https://github.com/SimSI2027/Apache-Teardown">Source and numbers</a><a href="app/licences.txt">Licences</a></p></div>
 ${PANEL}
</div>
<div id="ring"></div><svg id="cur" viewBox="0 0 26 26"><path d="M4 2l17 10-8 1.6-4 7.4z" fill="#1b1e1c" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>`;

const veil = document.createElement('div'); veil.id = 'veil'; document.body.append(veil);
const canvas = $('#gl');
// the loading screen: a real bar, filled by what is done (build the aircraft, then every shader program as it links)
const load = document.getElementById('load') || document.createElement('div'); load.id = 'load'; load.setAttribute('role', 'status'); // the page's own HTML already holds it, so it shows before this file arrives
if (!load.isConnected) { load.innerHTML = '<b>AH-64D Apache Longbow</b><div class="bar"><i></i></div><span></span>'; document.body.append(load); }
const step = (k, t) => { load.querySelector('i').style.transform = `scaleX(${k})`; if (t) load.querySelector('span').textContent = t; };
const paint = () => new Promise((r) => { const t = setTimeout(r, 120); requestAnimationFrame(() => setTimeout(() => { clearTimeout(t); r(); }, 0)); });
step(0.08, 'Building the aircraft'); await paint();
const light = matchMedia('(pointer: coarse)').matches || Math.min(innerWidth, innerHeight) < 700;
// a machine without a graphics chip draws in software: start on the lowest step instead of finding out slowly
const gpuName = (() => { try { const g = document.createElement('canvas').getContext('webgl2'); const e = g?.getExtension('WEBGL_debug_renderer_info'); return String(g ? g.getParameter(e ? e.UNMASKED_RENDERER_WEBGL : g.RENDERER) : ''); } catch { return ''; } })();
const soft = /swiftshader|llvmpipe|softpipe|basic render|software/i.test(gpuName);
let st;
try { if (!gpuName) throw new Error('no WebGL 2'); st = createStage({canvas, texSize: soft || Q.get('tier') === '4' ? 1024 : light ? 2048 : 4096, samples: soft ? 0 : light ? 2 : 4, low: soft || Q.get('tier') === '4'}); } catch (e) {
  // no 3D here: say what is wrong and what to do, and show a picture of the aircraft
  console.warn(e); load.classList.add('fail'); load.setAttribute('role', 'alert');
  load.innerHTML = `<b>AH-64D Apache Longbow</b><img src="media/hero.jpg" alt="The finished aircraft, seen from the front left"><span>This browser cannot show the 3D model, because WebGL 2 is missing or switched off. Update the browser, or turn on hardware acceleration in its settings, then reload this page. <a href="https://github.com/SimSI2027/Apache-Teardown/releases/latest">Watch the film instead</a></span>`;
  app.inert = true; window.SIM_FAIL = String(e.message || e); await new Promise(() => {});
}

// ------------------------------------------------------------ quality steps
// pr: pixel ratio. panels / shade: redrawn every n-th frame. lite: plain diffuse shaders. detail: pieces smaller than this (m) are left out.
const TIERS = [
  {samples: 4, ao: true, shadow: 4096, pr: 2, every: 1, shade: 1, lite: false, detail: 0, shadeBig: 0, dust: 1},
  {samples: 4, ao: false, shadow: 2048, pr: 1.25, every: 2, shade: 1, lite: false, detail: 0, shadeBig: 0, dust: 1},
  {samples: 2, ao: false, shadow: 1024, pr: 1, every: 2, shade: 2, lite: false, detail: 0.03, shadeBig: 0.12, dust: 0.45},
  {samples: 0, ao: false, shadow: 1024, pr: 0.8, every: 3, shade: 3, lite: true, detail: 0.07, shadeBig: 0.3, dust: 0},
  {samples: 0, ao: false, shadow: 512, pr: 0.5, every: 4, shade: 6, lite: true, detail: 0.16, shadeBig: 0.6, dust: 0},
];
let tier = Q.has('tier') ? Math.min(TIERS.length - 1, Number(Q.get('tier')) || 0) : soft ? TIERS.length - 1 : light ? 1 : 0;
const lockTier = Q.has('tier');
const size = {w: 0, h: 0, lay: 'wide'};
let dyn = 1; // on the last step the resolution itself gives way, between 0.6 and 1 of that step's pixel ratio
// wide: panels on both sides. side: one column of tabs on the right, for a phone held sideways, a small window or a tablet. tall: tabs at the bottom.
const layOf = (w, h) => (w < h ? 'tall' : w < 1180 || h < 600 ? 'side' : 'wide');
const fit = () => {
  size.w = innerWidth; size.h = innerHeight; size.lay = layOf(size.w, size.h); document.body.dataset.lay = size.lay; room.at = -9;
  st.resize(size.w, size.h, Math.min(devicePixelRatio || 1, (Math.min(size.w, size.h) < 600 ? Math.max(1, TIERS[tier].pr) : TIERS[tier].pr) * (tier === TIERS.length - 1 ? dyn : 1)));
};
// the space the panels leave free, measured from the panels themselves. The aircraft, its labels and the messages live in there.
const room = {at: -9, l: 0, r: 1, t: 0, b: 1};
const measure = () => {
  if (T - room.at < 0.4 && room.at >= 0) return room; room.at = T;
  const o = {l: 8, r: size.w - 8, t: 8, b: size.h - 8}; const box = (q) => { const e = $(q); const r = e && e.getBoundingClientRect(); return r && r.width && r.height ? r : null; };
  const left = (q, g = 12) => { const r = box(q); if (r) o.l = Math.max(o.l, r.right + g); }; const right = (q, g = 12) => { const r = box(q); if (r) o.r = Math.min(o.r, r.left - g); };
  const top = (q, g = 8) => { const r = box(q); if (r) o.t = Math.max(o.t, r.bottom + g); }; const bottom = (q, g = 12) => { const r = box(q); if (r) o.b = Math.min(o.b, r.top - g); };
  if (size.lay === 'wide') { left('.head'); left('.data'); left('.fdata'); right('.parts'); right('.views'); right('.chal'); right('.frun'); right('.fctl'); top('.tour'); if (box('.draw')?.width > 300) bottom('.draw'); bottom('.ctl'); bottom('.foot', 4); }
  else if (size.lay === 'side') { if (flying) { left('.fbtn'); right('.sticks'); right('.frun'); top('.fdata'); } else { top('.head', 2); top('.tour'); } right('.parts'); right('.views'); right('.data'); right('.ctl'); bottom('.foot', 4); }
  else { top('.head', 2); top('.fdata'); top('.tour'); bottom('.tabs'); }
  if (size.lay === 'tall') { const r = box('.frun'); if (r && r.top > size.h * 0.4) bottom('.frun'); else top('.frun'); } if (flying) { const g = box('.guide'); if (g) o.t = Math.max(o.t, g.bottom + 8); else if (size.lay !== 'wide') o.t += 38; } // a line for messages
  // a panel may leave nothing at all on the smallest screens: never less than a third of the screen
  if (o.r - o.l < size.w * 0.3) { o.l = size.w * 0.1; o.r = size.w * 0.9; } if (o.b - o.t < size.h * 0.13) { o.t = size.h * 0.2; o.b = size.h * 0.6; }
  document.body.style.setProperty('--fl', `${Math.round(o.l)}px`); document.body.style.setProperty('--fw', `${Math.round(o.r - o.l)}px`);
  return Object.assign(room, o);
};
/** How far away the camera must be, and how far off the middle, for the whole aircraft to fill the free space. spin: seen from every side. */
const UP = 2.4; // pulled apart, the middle of it all is this much higher
const frameAll = (V, F, ex, spin) => {
  const key = [V.az, V.el, V.fov, ex, spin, F.l, F.r, F.t, F.b, size.w, size.h].join(); if (frameAll.key === key) return frameAll.got;
  const pts = st.craft.hull(ex); const t = [V.t[0] + (spin ? ex * 0.9 : 0), V.t[1] + ex * UP, V.t[2]]; const fl = size.h / 2 / Math.tan((V.fov * Math.PI) / 360); let best = {d: 0, sx: 0, sy: 0};
  for (let i = 0; i < (spin ? 12 : 1); i++) {
    const az = ((V.az + i * 30) * Math.PI) / 180; const el = ((V.el + ex * 9) * Math.PI) / 180; const [ca, sa, ce, se] = [Math.cos(az), Math.sin(az), Math.cos(el), Math.sin(el)];
    const q = pts.map((p) => { const x = p.x - t[0]; const y = p.y - t[1]; const z = p.z - t[2]; return [x * sa + z * ca, x * ca * se + y * ce - z * sa * se, x * ca * ce - y * se - z * sa * ce]; });
    let d = V.d; let m;
    for (let n = 0; n < 9; n++) {
      m = [1e9, -1e9, 1e9, -1e9]; for (const [x, y, z] of q) { const k = fl / Math.max(2, d + z); m = [Math.min(m[0], x * k), Math.max(m[1], x * k), Math.min(m[2], y * k), Math.max(m[3], y * k)]; }
      d *= Math.max((m[1] - m[0]) / (F.r - F.l), (m[3] - m[2]) / (F.b - F.t)); d = Math.max(4, d);
    }
    if (d > best.d) best = {d, sx: spin ? 0 : -(m[0] + m[1]) / 2 / size.w, sy: (m[2] + m[3]) / 2 / size.h};
  }
  frameAll.key = key; frameAll.got = best; return best;
};
const applyTier = async () => {
  const want = tier; const t = TIERS[want];
  if (t.lite && !warmed) { warmed = true; await st.warmLite().catch(() => {}); if (tier !== want) return; }
  st.setQuality({samples: t.samples, ao: t.ao, shadow: t.shadow, every: t.shade, lite: t.lite, detail: t.detail, shadeDetail: t.shadeBig, dust: t.dust}); fit();
};
let warmed = false;
const ready = applyTier();
addEventListener('resize', fit);

// ------------------------------------------------------------ state
let T = 0;
let s = 1;
let sAnim = null; // {at, t0, dur, then}: s after so many seconds. at comes from trip(), so the body never jumps
const sTo = (from, to, then, t0 = T) => { const q = trip(from, to); return {...q, t0, then}; };
let sys = null; let sysAt = -9; let handsT = 0; let mode = 'open'; let view = 'hero'; let viewAt = -9;
const tog = {xray: 0, thermal: 0};
let explode = 0; let explodeTo = 0;
const val = {xray: 0, thermal: 0, explode: 0, fly: 0, open: Object.fromEntries(Object.keys(SYS).map((k) => [k, 0]))};
const off = {az: 0, el: 0, k: 1};
const ph = {rotor: 1.43, tail: 0.5, tailShaft: 0, input: 0, engine: 0, core: 0};
const slew = {az: 0, el: 0};
let tscale = 20;
let running = false; // the start-up sequence
let studyTier = 0; let flying = 0; // 0 study, 1 settling onto the pad, 2 flying
const viewOf = (k) => (k === 'chase' ? CHASE : k === 'pilot' ? PILOT : VIEWS[k]);

const press = (el, on) => el.setAttribute('aria-pressed', String(!!on));
const sync = () => {
  document.querySelectorAll('[data-sys]').forEach((b) => press(b, b.dataset.sys === sys));
  document.querySelectorAll('[data-mode]').forEach((b) => press(b, b.dataset.mode === mode));
  document.querySelectorAll('[data-view]').forEach((b) => press(b, !sys && b.dataset.view === view));
  document.querySelectorAll('button[data-tab]').forEach((b) => press(b, document.body.dataset.tab === b.dataset.tab));
  $('.modes').hidden = !sys;
  press($('#xray'), tog.xray); press($('#thermal'), tog.thermal); press($('#f-thermal'), tog.thermal);
  press($('#fly'), flying); $('#fly').textContent = flying ? 'Back to study' : 'Fly'; $('#tour').hidden = !!flying && !AP.on; document.body.classList.toggle('fly', !!flying); document.body.classList.toggle('eye', !!flying && !sys && view === 'pilot');
  document.body.classList.toggle('night', !!tog.thermal); room.at = -9;
  buildNotes();
};
// sound: nothing exists until the visitor asks for it, and a hidden page is silent
let snd = null; let sndOn = false; let sndAt = 0;
// the sound engine is its own file next to the page, fetched after the first picture (or at the first press)
let sndMod = null; const sndLoad = () => (sndMod ||= import('../apache-shared/sound.js'));
const sound = async () => {
  sndOn = !sndOn; press($('#f-sound'), sndOn);
  if (!snd && sndOn) { let ctx; try { ctx = new AudioContext(); ctx.resume(); const {makeSound} = await sndLoad(); snd ||= makeSound(ctx); } catch { sndOn = false; press($('#f-sound'), false); $('#f-sound').textContent = 'No sound'; $('#f-sound').disabled = true; return; } } // resume at once: Safari only allows it inside the tap
  if (sndOn) snd.ctx.resume();
};
addEventListener('visibilitychange', () => { if (snd) { if (document.hidden) snd.ctx.suspend(); else if (sndOn) snd.ctx.resume(); } });
const center = () => Object.assign(off, {az: 0, el: 0, k: 1});
const act = {
  sys(k) { if (sys === k) { sys = null; view = 'hero'; viewAt = T; } else { sys = k; sysAt = T; handsT = 0; explodeTo = 0; } mode = 'open'; center(); sync(); },
  mode(k) { mode = k; sync(); },
  view(k) { sys = null; view = k; viewAt = T; center(); sync(); },
  xray() { tog.xray ^= 1; if (tog.xray) { tog.thermal = 0; sys = null; } sync(); },
  thermal() { tog.thermal ^= 1; if (tog.thermal) { tog.xray = 0; sys = null; } sync(); },
  explode(v) { explodeTo = v; if (v > 0.02 && sys) { sys = null; sync(); } },
  s(v) { sAnim = null; running = false; s = v; },
  // into Fly mode: the rotor runs down and the aircraft settles, then the flight model takes over from that same pose
  fly() {
    if (flying) { land(); return; }
    document.activeElement?.blur(); flying = 1; studyTier = tier; sys = null; explodeTo = 0; tog.xray = 0; running = false; view = 'chase'; viewAt = T; center(); document.body.dataset.tab = 'stick'; keys(false);
    sAnim = sTo(s, 0, () => { pilot.enter(); flying = 2; }, CALM.matches ? T : Math.max(T, INTRO - 0.6)); // pressed during the fly-in: it arrives first, and then settles
    sync();
  },
  power() { if (flying === 2 && !pilot.c.power) pilot.power(); },
  climb(v) { pilot.tour.climb = v; },
  start() {
    running = true; explodeTo = 0;
    const up = () => (sAnim = {at: (t) => (0.55 * t) / 9, t0: T, dur: 9, then: () => { running = false; }});
    if (s > 0.02) sAnim = sTo(s, 0, up); else up();
  },
};
// back to the study: the aircraft may be a kilometre away, so a quick paper-coloured blink hides the jump
const land = (now = false) => {
  const go = () => {
    if (!lockTier && tier !== studyTier) { tier = studyTier; applyTier(); perf.age = perf.slow = 0; } // the study view gets its own quality back
    pilot.leave(); flying = 0; val.fly = 0; view = 'hero'; viewAt = T; center(); document.body.dataset.tab = 'parts'; const V = VIEWS.hero;
    Object.assign(cam, {az: V.az, el: V.el, ...frameAll(V, measure(), 0), fov: V.fov, vel: {}}); V.t.forEach((x, i) => { cam.t[i] = x; });
    s = 0; sAnim = sTo(0, 1); sync();
  };
  if (now) { go(); return; }
  veil.classList.add('on'); setTimeout(() => { if (flying) go(); veil.classList.remove('on'); }, 260);
};
const tab = (k) => { document.body.dataset.tab = k; sync(); };

// ------------------------------------------------------------ callouts
const svg = $('#notes');
let notes = [];
function buildNotes() {
  const want = sys ? SYS[sys].notes : [];
  if (notes.src === want) return;
  $('#labels').innerHTML = ''; svg.innerHTML = '';
  notes = want.map(([node, p, t, f]) => {
    const el = document.createElement('div'); el.className = 'note'; el.innerHTML = `${t}<small></small>`; $('#labels').append(el);
    const l = document.createElementNS('http://www.w3.org/2000/svg', 'line'); const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); c.setAttribute('r', 2.5); svg.append(l, c);
    return {node, p, f, el, l, c, w: 0, h: 0, side: 0};
  });
  notes.src = want;
}
function drawNotes(m, k) {
  const F = measure(); const P = F.r - F.l < 560; const L = F.l + 4; const R = F.r - 4; const top = F.t + 4; const bot = F.b - 4;
  const pts = [];
  for (const n of notes) {
    const w = st.craft.anchor(n.node, n.p); const q = w && st.project(w);
    n.on = !!q && k > 0.01 && q[0] > F.l - 6 && q[0] < F.r + 6 && q[1] > F.t - 6 && q[1] < F.b + 6;
    for (const e of [n.el, n.l, n.c]) e.style.opacity = n.on ? k : 0;
    if (!n.on) continue;
    const txt = n.f(m); if (txt !== n.txt) { n.txt = txt; n.el.lastChild.textContent = txt; n.w = n.el.offsetWidth; n.h = n.el.offsetHeight; }
    n.q = q; pts.push(n);
  }
  // a long subject gets its labels in a row above it, leaders straight down
  if (!P && pts.length > 1 && SYS[sys]?.row) {
    const o = pts.sort((a, b) => a.q[0] - b.q[0]); const y = Math.max(top, Math.min(...o.map((n) => n.q[1])) - SYS[sys].row);
    let x = L; o.forEach((n, i) => { const room = o.slice(i).reduce((a, b) => a + b.w + 14, 0); n.x = clamp(n.q[0] - n.w / 2, x, Math.max(x, R - room)); x = n.x + n.w + 14; });
    for (const n of o) { n.el.style.transform = `translate(${n.x.toFixed(1)}px,${y.toFixed(1)}px)`; const ax = clamp(n.q[0], n.x + 8, n.x + n.w - 8); for (const [a, v] of [['x1', ax], ['y1', y + n.h], ['x2', n.q[0]], ['y2', n.q[1]]]) n.l.setAttribute(a, v); n.c.setAttribute('cx', n.q[0]); n.c.setAttribute('cy', n.q[1]); }
    return;
  }
  // two columns at the edges of the free space: left of the middle goes left, and no column takes more than half + 1
  if (!notes.sided && pts.length && k > 0.01) {
    const o = [...pts].sort((a, b) => a.q[0] - b.q[0]); o.forEach((n, i) => { n.side = i < Math.round(o.length / 2) ? -1 : 1; }); notes.sided = true;
  }
  for (const n of pts) if (!n.side) n.side = pts.filter((q) => q.side < 0).length <= pts.filter((q) => q.side > 0).length ? -1 : 1;
  for (const side of [-1, 1]) {
    const c = pts.filter((n) => n.side === side).sort((a, b) => a.q[1] - b.q[1]);
    // on a phone the labels stack above the part
    let y = top; const roof = P ? Math.min(...pts.map((n) => n.q[1])) - 24 : 1e9;
    c.forEach((n, i) => {
      const room = c.slice(i).reduce((a, b) => a + b.h + 14, 0);
      n.y = clamp(n.q[1] - n.h / 2 - 46, y, Math.max(y, Math.min(bot, roof) - room)); y = n.y + n.h + 14;
      const gap = P ? 0 : 1;
      n.x = side < 0 ? Math.max(L, gap ? Math.min(L + 60, n.q[0] - n.w - 60) : L) : Math.min(R, gap ? Math.max(R - 60, n.q[0] + n.w + 60) : R) - n.w;
      n.el.style.transform = `translate(${n.x.toFixed(1)}px,${n.y.toFixed(1)}px)`;
      const ax = side < 0 ? n.x + n.w : n.x;
      n.l.setAttribute('x1', ax); n.l.setAttribute('y1', n.y + n.h / 2); n.l.setAttribute('x2', n.q[0]); n.l.setAttribute('y2', n.q[1]);
      n.c.setAttribute('cx', n.q[0]); n.c.setAttribute('cy', n.q[1]);
    });
  }
}

// ------------------------------------------------------------ the drivetrain drawing, redrawn from the model
const dc = $('#draw'); const g = dc.getContext('2d');
function schematic(m) {
  const r = dc.getBoundingClientRect(); if (r.width < 20) return;
  const pr = Math.min(2, devicePixelRatio || 1); const W = Math.round(r.width * pr); const H = Math.round(r.height * pr);
  if (dc.width !== W || dc.height !== H) { dc.width = W; dc.height = H; }
  const night = tog.thermal; const ink = night ? '#eef0ee' : '#1b1e1c'; const soft = night ? '#a3aaa5' : '#5b615d'; const hot = night ? '#ff8a55' : '#e2470f'; // a shade darker than the working part: 3:1 on the pale panel
  const small = r.width < 360; const k = Math.min(r.width / (small ? 250 : 520), r.height / 176) * pr;
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H); g.setTransform(k, 0, 0, k, small ? Math.max(0, (W - 250 * k) / 2) : 0, 0);
  g.font = '12px Inter, sans-serif'; g.textBaseline = 'middle';
  const live = clamp(m.nr / 20); const load = clamp(m.torque / 100);
  const S = small ? 0.48 : 1; const X = (x) => x * S;
  const shaft = (x1, y1, x2, y2, a, on = 1) => {
    g.lineCap = 'butt'; g.strokeStyle = live > 0.02 && on ? hot : soft; g.lineWidth = 2 + 4 * load * on; g.setLineDash([9, 5]); g.lineDashOffset = -((a * 14) / TAU) % 14;
    g.beginPath(); g.moveTo(X(x1), y1); g.lineTo(X(x2), y2); g.stroke(); g.setLineDash([]);
  };
  const wheel = (x, y, rad, a, n) => {
    g.strokeStyle = ink; g.lineWidth = 1.4; g.beginPath(); g.arc(X(x), y, rad, 0, TAU); g.stroke(); g.lineWidth = 2; g.beginPath();
    for (let i = 0; i < n; i++) { const b = a + (i / n) * TAU; g.moveTo(X(x), y); g.lineTo(X(x) + Math.cos(b) * rad, y + Math.sin(b) * rad); } g.stroke();
  };
  const box = (x, y, w, h) => { g.fillStyle = night ? '#1c211e' : '#fff'; g.strokeStyle = ink; g.lineWidth = 1.4; g.beginPath(); g.rect(X(x) - (w * S) / 2, y - h / 2, w * S, h); g.fill(); g.stroke(); };
  const text = (t, x, y, c = soft, al = 'center') => { if (small) return; g.fillStyle = c; g.textAlign = al; g.fillText(t, X(x), y); };
  shaft(62, 34, 130, 34, ph.engine); shaft(62, 142, 130, 142, ph.engine); shaft(130, 34, 178, 74, ph.input); shaft(130, 142, 178, 102, ph.input);
  shaft(200, 88, 392, 88, ph.tailShaft); shaft(392, 88, 470, 60, ph.tailShaft);
  box(36, 34, 56, 26); box(36, 142, 56, 26); box(130, 34, 24, 24); box(130, 142, 24, 24); box(392, 88, 22, 22);
  wheel(186, 88, small ? 24 : 34, ph.rotor, 4); wheel(472, 58, small ? 16 : 24, ph.tail, 4);
  text('Engine 1', 36, 34, ink); text('Engine 2', 36, 142, ink);
  text(`${n0(m.engine)}`, 92, 18); text(`${n0(m.input)}`, 172, 34, soft, 'left'); text(`Main rotor ${n0(m.rotor)}`, 186, 140, ink, 'left'); text(`Tail shaft ${n0(m.tailShaft)} approx.`, 300, 70);
  text(`Tail rotor ${n0(m.tail)}`, 472, 98, ink); text(`${n0(m.engine)} ÷ ${K.noseGearbox.toFixed(3)} ÷ ${K.mainTransmission.toFixed(2)} = ${n0(m.rotor)} rpm`, 186, 162, soft, 'left');
}

// ------------------------------------------------------------ the tour
const cur = $('#cur'); const ring = $('#ring');
const AP = {on: false, t0: 0, i: 0, from: [innerWidth * 0.6, innerHeight * 0.6], pos: [innerWidth * 0.6, innerHeight * 0.6], drag: null};
let lastInput = -1e9; let touched = false; // touched: somebody has pressed something since the page opened
const FLYEL = {fly: '#fly', power: '#f-power', climb: '#lever'};
const elOf = ([, a, b]) => (FLYEL[a] ? $(FLYEL[a]) : a === 'sys' ? $(`[data-sys=${b}]`) : a === 'explode' ? $('#explode') : a === 's' ? $('#s') : $('#' + a));
const tabOf = ([, a]) => (a === 'fly' ? document.body.dataset.tab : FLYEL[a] ? 'stick' : a === 'sys' ? 'parts' : 'run');
const spot = (e) => {
  const r = elOf(e).getBoundingClientRect();
  if (e[1] === 'climb') { const b = $('#lever b').getBoundingClientRect(); return [b.left + b.width * 0.6, b.top + b.height * 0.5]; }
  if (e[1] === 'explode' || e[1] === 's') { const v = e[1] === 's' ? s : explodeTo; return [r.left + 8 + (r.width - 16) * v, r.top + r.height / 2]; }
  return [r.left + Math.min(r.width * 0.6, 120), r.top + r.height * 0.6];
};
const tourLabel = () => { $('#tour').textContent = AP.on ? (size.lay !== 'wide' ? 'Take over' : 'Auto tour: click anywhere to take over') : tourDue && !touched ? 'Start tour' : 'Resume tour'; };
const reset = () => { if (flying) land(true); sys = null; mode = 'open'; tog.xray = tog.thermal = 0; explodeTo = 0; view = 'hero'; viewAt = T; running = false; center(); if (s < 0.999) sAnim = sTo(s, 1); sync(); };
const startTour = () => { tourDue = 0; AP.on = true; AP.t0 = T; AP.i = 0; AP.drag = null; AP.from = [...AP.pos]; document.body.classList.remove('clean'); reset(); tourLabel(); };
const takeOver = () => { lastInput = T; touched = true; if (!AP.on) return; AP.on = false; pilot.tour.climb = 0; AP.drag = null; tourLabel(); };
// somebody is reading, typing or flying: the tour waits
const busy = () => !$('#keys').hidden || setup.open || (flying && !AP.on) || ptr.size > 0 || document.hidden || !!document.activeElement?.matches('input, select, textarea, #ui :focus-visible');
function tour() {
  let c = T - AP.t0;
  if (c > TOUR_END) { startTour(); c = 0; }
  const e = TOUR[AP.i];
  if (e) {
    if (size.lay !== 'wide' && document.body.dataset.tab !== tabOf(e) && c > e[0] - 1.2) tab(tabOf(e));
    if (c > e[0] - 0.85) { const q = spot(e); const k = ease((c - e[0] + 0.85) / 0.75); if (!AP.go) { AP.go = [...AP.pos]; } AP.pos = [lerp(AP.go[0], q[0], k), lerp(AP.go[1], q[1], k)]; }
    if (c >= e[0]) {
      const p = spot(e); AP.go = null; AP.ring = T; AP.rp = p; ring.style.translate = `${p[0]}px ${p[1]}px`;
      if (e[1] === 'explode' || e[1] === 's') { const x = explodeTo; AP.drag = {k: e[1], t0: T, ...(e[1] === 's' ? trip(s, e[2]) : {dur: 1.8, at: (t) => lerp(x, e[2], ease(t / 1.8))})}; } else act[e[1]](e[2]);
      AP.i++;
    }
  }
  if (pilot.tour.climb && flying === 2 && !AP.go) AP.pos = spot([0, 'climb']);
  if (AP.drag) { const d = AP.drag; act[d.k](d.at(T - d.t0)); AP.pos = spot([0, d.k]); if (T - d.t0 > d.dur) AP.drag = null; }
}

// ------------------------------------------------------------ the visitor
// moving the mouse is enough to keep the tour away, but only a press takes over
addEventListener('pointermove', (e) => { if (e.isTrusted && !AP.on) lastInput = T; if (e.pointerType === 'mouse' && e.isTrusted) document.body.classList.add('hands'); }, {passive: true});
// a slider dragged with the mouse would keep the focus, and the tour away, for ever
for (const id of ['#s', '#explode']) $(id).addEventListener('pointerup', (e) => setTimeout(() => e.target.blur(), 0));
addEventListener('pointerdown', (e) => { if (e.isTrusted && e.target.id !== 'tour') takeOver(); }, true);
$('#tour').addEventListener('click', () => { if (AP.on) takeOver(); else startTour(); });
app.addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return;
  lastInput = T; takeOver();
  if (b.dataset.sys) act.sys(b.dataset.sys); else if (b.dataset.mode) act.mode(b.dataset.mode); else if (b.dataset.view) act.view(b.dataset.view);
  else if (b.dataset.tab) tab(b.dataset.tab); else if (['xray', 'thermal', 'start', 'fly'].includes(b.id)) act[b.id](); else if (b.id === 'f-thermal') act.thermal(); else if (b.id === 'f-sound') sound();
});
$('#tour').addEventListener('click', (e) => e.stopPropagation(), true);
$('#s').addEventListener('input', (e) => { takeOver(); act.s(Number(e.target.value)); });
$('#explode').addEventListener('input', (e) => { takeOver(); act.explode(Number(e.target.value)); });
const keys = (on) => { $('#keys').hidden = !on; $('#help').setAttribute('aria-expanded', on); };
$('#help').addEventListener('click', () => { takeOver(); keys($('#keys').hidden); });
canvas.addEventListener('pointerdown', () => keys(false));
addEventListener('keydown', (e) => { takeOver(); if (setup.key(e)) return; if (flying === 2 && pilot.key(e, true)) return; if (e.key === 'Escape') keys(false); if (!e.ctrlKey && !e.metaKey && !e.altKey && e.key.toLowerCase() === 'h') document.body.classList.toggle('clean'); });
addEventListener('keyup', (e) => { if (flying === 2) { pilot.key(e, false); lastInput = T; } });
$('#g-again').addEventListener('click', () => { keys(false); pilot.guide.again(); if (!flying) act.fly(); });
const pilot = makeFly({$, onInput: () => takeOver(), sound, touring: () => AP.on, camera: (k) => act.view(k ? (view === k ? 'chase' : k) : view === 'chase' ? 'hero' : 'chase'), look: (x, y) => { off.az -= x * 70; off.el = clamp(off.el + y * 45 * (view === 'pilot' ? -1 : 1), -40, 80); }});
const setup = makeSetup({$, io: pilot.io, onInput: () => takeOver(), onOpen: () => keys(false)});
const ptr = new Map(); let pinch = 0;
canvas.addEventListener('pointerdown', (e) => { ptr.set(e.pointerId, [e.clientX, e.clientY]); canvas.setPointerCapture(e.pointerId); canvas.classList.add('drag'); });
canvas.addEventListener('pointermove', (e) => {
  const p = ptr.get(e.pointerId); if (!p) return; lastInput = T;
  if (ptr.size === 1) { off.az -= (e.clientX - p[0]) * 0.28; off.el = clamp(off.el + (e.clientY - p[1]) * 0.2, -40, 80); }
  ptr.set(e.pointerId, [e.clientX, e.clientY]);
  if (ptr.size === 2) { const [a, b] = [...ptr.values()]; const d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) off.k = clamp(off.k * (pinch / d), 0.4, 2.4); pinch = d; }
});
for (const n of ['pointerup', 'pointercancel']) canvas.addEventListener(n, (e) => { ptr.delete(e.pointerId); pinch = 0; canvas.classList.remove('drag'); });
canvas.addEventListener('wheel', (e) => { e.preventDefault(); takeOver(); off.k = clamp(off.k * Math.exp(e.deltaY * 0.0012), 0.4, 2.4); }, {passive: false});

// ------------------------------------------------------------ the frame
const CALM = matchMedia('(prefers-reduced-motion: reduce)'); // no fly-in, no tour by itself, no slow swaying
const OPEN = () => ({t: [...VIEWS.hero.t], az: 37, el: 3, d: 15.5, fov: 34, sx: 0, sy: 0, vel: {}}); const cam = OPEN();
// behind the loading screen the clock stands still, and real frames of the aircraft in its hover are drawn: the heaviest picture of the first seconds
let hold = true; const gaps = []; const costs = []; let pace = 1 / 60; // s: time between frames, what one costs, and the usual time between two
const px = new Uint8Array(4); const finish = () => { const g = st.renderer.getContext(); st.renderer.setRenderTarget(null); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, px); }; // waits for the chip: without it the first frames only queue up, look cheap, and stall the fly-in
const smooth = (o, k, to, dt, time) => { const w = 2 / time; const x = w * dt; const e = 1 / (1 + x + 0.48 * x * x + 0.235 * x * x * x); const c = o[k] - to; const v = cam.vel; const id = k + (o === cam ? '' : 't'); const tmp = ((v[id] || 0) + w * c) * dt; v[id] = ((v[id] || 0) - w * tmp) * e; o[k] = to + (c + tmp) * e; };
// opening and closing: from rest to rest, whatever the frame rate (a plain approach would start with a jump)
const vels = new Map();
const glide = (o, k, to, dt, time) => {
  const id = `${k}`; const key = o === val ? `v:${id}` : `o:${id}`;
  let v = vels.get(key) || 0; const w = 2 / (time * 0.5); const x = w * dt; const e = 1 / (1 + x + 0.48 * x * x + 0.235 * x * x * x); const c = o[k] - to; const tmp = (v + w * c) * dt;
  v = (v - w * tmp) * e; o[k] = to + (c + tmp) * e;
  if (Math.abs(o[k] - to) < 0.0008 && Math.abs(v) < 0.004) { o[k] = to; v = 0; } vels.set(key, v);
};
const perf = {n: 0, sum: 0, slow: 0, age: 0, fps: 0};
const FLOOR = [45, 40, 32, 26]; const FLOOR_FLY = [46, 46, 46, 26]; // step down when the real frame rate stays under this; flying needs more
let last = performance.now(); let frames = 0; let tourDue = INTRO + 0.6;
const set = (id, t) => { const e = $(id); if (e.textContent !== t) e.textContent = t; };
// what the pilot sees projected in front of the eye: the numbers stay in the middle, the horizon, the nose and the flight path lie where they really are
const ih = $('#ih'); const iv = st.camera.position.clone();
const at3 = (x, y, z) => { const n = Math.hypot(x, y, z); return st.project(iv.set(x / n, y / n, z / n).multiplyScalar(900).add(st.camera.position)); };
const eyeHud = (m, on, shot) => {
  ih.style.display = on ? '' : 'none'; if (!on) return; const q = pilot.s; const F = measure(); const wide = size.lay === 'wide'; const gap = Math.min(160, (F.r - F.l) * 0.36, size.h * 0.29); const cx = clamp(size.w * (0.5 + shot.sx), gap + 34, size.w - gap - 34);
  // the numbers stand in the open sky, over the wipers and the canopy bar: 15.7 degrees above the middle of the view
  const cy = Math.max(F.t + (wide ? 78 : 14), size.h * (0.5 + shot.sy) - (0.281 * size.h) / 2 / Math.tan((shot.eye.fov * Math.PI) / 360)); const g = st.camera.getWorldDirection(iv).clone(); const a = Math.atan2(g.z, g.x);
  const L = at3(Math.cos(a - 0.16), 0, Math.sin(a - 0.16)); const R = at3(Math.cos(a + 0.16), 0, Math.sin(a + 0.16)); $('#ih-hz').setAttribute('d', L && R ? `M${L}L${R}` : ''); // level, whatever the aircraft does
  const N = at3(-Math.cos(q.psi) * Math.cos(q.th), Math.sin(q.th), -Math.sin(q.psi) * Math.cos(q.th)); $('#ih-n').setAttribute('transform', N ? `translate(${N})` : 'translate(-99)');
  const v = Math.hypot(q.vn, q.ve, q.vh); const P = v > 2 ? at3(-q.vn, q.vh, -q.ve) : null; $('#ih-p').setAttribute('transform', P ? `translate(${P})` : 'translate(-99)');
  const t = {a: [cx - gap, cy, `${n0(m.air / 0.514444)} kt`], t: [cx - gap * 0.36, cy, `${n0(m.torque)}%`], d: [cx + gap * 0.3, cy, `${String(n0(m.heading) % 360).padStart(3, '0')}°`], h: [cx + gap, cy, `${n0(m.agl / 0.3048)} ft`]};
  for (const k in t) { const e = $(`#ih-${k}`); e.setAttribute('x', t[k][0]); e.setAttribute('y', t[k][1]); if (e.textContent !== t[k][2]) e.textContent = t[k][2]; }
};
const panels = (m) => {
  set('#rpm', n0(m.rotor)); const up = running || (flying === 2 && pilot.c.power && pilot.s.start < 1 && pilot.s.ground);
  set('#scale', up ? 'Start-up, simulation pacing' : `Rotor drawn at 1/${Math.round(tscale)} speed`);
  if (up) set('#scale', `Start-up, simulation pacing. Drawn at 1/${Math.round(tscale)} speed`);
  const e = `${n0(m.perEngine)} hp approx.`; set('#d-e1', e); set('#d-e2', e); set('#d-coll', `${n0(m.coll)}%`); set('#d-pitch', `${m.pitch.toFixed(1)}° approx.`);
  set('#d-eng', `${n0(m.engine)} rpm`); set('#d-inp', `${n0(m.input)} rpm`); set('#d-tail', `${n0(m.tail)} rpm`); set('#d-tip', `${n0(m.tip)} m/s`);
  for (const id of ['#m-e1', '#m-e2']) $(id).style.width = `${clamp(m.torque / 100) * 100}%`; $('#m-coll').style.width = `${m.coll}%`;
  set('#v-s', s <= 0.55 ? `${n0(m.nr)}% rpm` : `${n0(m.coll)}%`); set('#v-x', `${n0(explodeTo * 100)}%`);
  if (document.activeElement !== $('#s') || sAnim || AP.on) $('#s').value = s; $('#explode').value = explodeTo;
  if (flying) pilot.draw(flying === 2 ? m : {...m, gear: gearOf(m), wow: 100 * clamp(1 - m.lift / 0.93), agl: m.height, climb: 0, air: 0, heading: 0, drift: [0, 0]});
  schematic(m);
};
const frame = (now) => {
  // real time for the frame counter, capped time for the motion, so a stall never makes the picture jump
  const raw = (now - last) / 1000; last = now; frames++; const intro = T < INTRO;
  const dt = hold ? 0 : intro ? calm(raw, pace) : clamp(raw, 0, 0.1); T += dt; if (hold) gaps.push(raw); else if (intro) pace += (clamp(raw, 0, 0.1) - pace) * 0.15;
  if (document.hidden || raw > 3 || hold) { perf.sum = perf.n = perf.slow = 0; } else { perf.age += raw; perf.sum += raw; perf.n++; }
  if (perf.sum >= 0.5) {
    perf.fps = perf.n / perf.sum;
    if (!lockTier && perf.age > 1.5 && tier < TIERS.length - 1 && !intro) { // never during the fly-in: the step was picked before it
      perf.slow = perf.fps < (flying ? FLOOR_FLY : FLOOR)[tier] ? perf.slow + 1 : 0;
      // far below the mark: skip a step, or the lowest comes too late
      if (perf.slow >= (perf.fps < 15 ? 2 : 3)) { tier = Math.min(TIERS.length - 1, tier + (perf.fps < 18 ? 2 : 1)); applyTier(); perf.age = perf.slow = 0; }
    }
    if (tier === TIERS.length - 1 && perf.age > 1 && T > 1) {
      const was = dyn; if (perf.fps < 25) dyn = Math.max(0.6, dyn * 0.88); else if (perf.fps > 38) dyn = Math.min(1, dyn * 1.08);
      if (Math.abs(dyn - was) > 0.005) fit();
    }
    perf.sum = perf.n = 0;
  }
  if (tourDue && T > tourDue) { tourDue = 0; tourLabel(); if (!touched && !busy() && !CALM.matches) startTour(); else lastInput = T; }
  if (AP.on) tour(); else if (busy()) lastInput = T; else if (!tourDue && T - lastInput > IDLE && !CALM.matches) startTour();
  if (sAnim) { const a = sAnim; s = a.at(Math.min(T - a.t0, a.dur)); if (T - a.t0 >= a.dur) { sAnim = null; a.then?.(); } }

  const hand = pilot.io.poll(dt); if (setup.open) { setup.draw(); if (hand.moved) lastInput = T; }
  if (flying === 2) pilot.step(dt);
  if (!LIVE.still) handsT += dt; const m = flying === 2 ? pilot.read() : flying ? state(s) : demo(s, handsT, val.open);
  if (snd && T - sndAt > 0.03) { sndAt = T; const on = sndOn && flying === 2 && !m.stop; if (on) snd.level = snd.set(m); else snd.fade(0); if (!on && snd.live) { snd.live = false; setTimeout(() => { if (snd.live === false && !sndOn) snd.ctx.suspend(); }, 900); } else snd.live = on; }
  const near = (o, k, to, time) => { o[k] += (to - o[k]) * (1 - Math.exp(-dt / time)); if (Math.abs(o[k] - to) < 0.0015) o[k] = to; };
  near(val, 'xray', tog.xray, 0.2); near(val, 'thermal', tog.thermal, 0.25); glide(val, 'explode', explodeTo, dt, 0.55);
  for (const k in val.open) glide(val.open, k, sys === k ? 1 : 0, dt, sys === k ? 1.05 : 0.6);
  explode = val.explode;
  const want = flying ? FLY_SCALE : sys ? SYS[sys].scale : TIME_SCALE.default; tscale = Math.abs(Math.log(tscale / want)) < 0.004 ? want : tscale * (want / tscale) ** (1 - Math.exp(-dt / 0.35));
  if (!LIVE.still) for (const k in ph) ph[k] = (ph[k] + ((m[k] / 60) * TAU * dt) / tscale) % (TAU * 1000);
  if (flying) m.disc = {a: ph.rotor};
  near(val, 'fly', flying ? 1 : 0, 0.35);
  const look = sys === 'nose' ? 1 : 0.25; near(slew, 'az', look * 26 * Math.sin(T * 0.8), 0.4); near(slew, 'el', look * 9 * Math.sin(T * 0.55 + 1), 0.4);

  const A = arrival(CALM.matches || hold ? INTRO : T); const up = CALM.matches ? 0 : clamp(m.height / 1.5) * swayIn(T); const high = flying === 2 ? 0 : bodyUp(m);
  const fly = {x: A.x, y: A.y + high + up * 0.05 * Math.sin(T * 1.1), z: A.z, yaw: A.yaw + up * 0.5 * Math.sin(T * 0.5), pitch: A.pitch, roll: A.roll + up * 0.6 * Math.sin(T * 0.8)};

  const air = flying === 2 ? pilot.place() : null;
  const V = sys ? SYS[sys].cam : view === 'hero' && size.lay === 'tall' ? TALL : viewOf(view);
  const since = T - (sys ? sysAt : viewAt);
  const portrait = clamp(1.5 / (size.w / size.h), 1, 3.4);
  const F = measure(); const fl = size.h / 2 / Math.tan((V.fov * Math.PI) / 360); const mid = {sx: ((F.l + F.r) / 2 - size.w / 2) / size.w, sy: ((F.t + F.b) / 2 - size.h / 2) / size.h};
  // the whole aircraft fills the free space. A close-up keeps its part as big as on a 1600 x 900 screen, scaled to that space. In flight the rotor disc sets the size.
  let shape;
  if (sys && V.fit) { const G = {...F, t: F.t + 44}; shape = frameAll(V, G, 0, false); } // its labels stand above it
  else if (sys) shape = {d: (V.d * (size.h / 900)) / Math.min(1.15, (F.r - F.l) / 1010, (F.b - F.t) / 620), sx: 0, sy: 0};
  else if (view === 'chase' || view === 'pilot') { const q = frameAll(V, F, 0, false); shape = {...q, d: Math.max(q.d * 1.16, (14.6 * fl) / (0.8 * (F.r - F.l)))}; }
  else { shape = frameAll(V, F, 0, false); if (explodeTo > 0.02) { const x = frameAll(V, F, 1, true); shape = {d: lerp(shape.d, x.d * 1.05, explodeTo), sx: lerp(shape.sx, x.sx, explodeTo), sy: lerp(shape.sy, x.sy, explodeTo)}; } if (flying) shape = {...shape, d: shape.d * 1.2}; }
  const goal = {az: V.az + off.az + (air ? air.yaw : 0) + (sys ? 0 : explode * (CALM.matches ? 0 : 13) * Math.max(0, T - (frame.ex || T))), el: clamp(V.el + off.el + explode * 9 - (V.sink || 0) * ease((handsT - 1.1) / 2.2), -12, 88), d: shape.d * off.k * (1 - (V.push || 0) * ease(since / 4)), fov: V.fov, sx: mid.sx + shape.sx, sy: mid.sy + shape.sy};
  if (explode > 0.02) frame.ex ??= T; else if (frame.ex) { frame.ex = null; cam.az = V.az + wrap(cam.az - V.az); }
  goal.az = cam.az + wrap(goal.az - cam.az);
  const tm = sys ? 0.75 : 0.9; if (hold) { Object.assign(cam, goal, {vel: {}}); V.t.forEach((x, i) => { cam.t[i] = x; }); }
  for (const k of ['az', 'el', 'd', 'fov', 'sx', 'sy']) smooth(cam, k, goal[k], dt, tm);
  for (let i = 0; i < 3; i++) smooth(cam.t, i, V.t[i] + (i === 1 ? explode * UP : i === 0 ? explode * (sys ? 0 : 0.9) : 0), dt, tm);
  const shot = air ? {...cam, t: [cam.t[0] + clamp(m.drift[0] * 0.1, -2, 4), cam.t[1] - clamp(m.climb * 0.12, -0.6, 0.6), cam.t[2] + clamp(m.drift[1] * 0.1, -2, 2)]} : {...cam, t: [cam.t[0] - fly.x * 0.86, cam.t[1] - (fly.y - high) * 0.86, cam.t[2] - fly.z * 0.86]};
  if (air && view === 'pilot') { off.az = clamp(off.az, -130, 130); shot.eye = {p: V.eye, az: -off.az, el: -off.el - 6, fov: clamp(62 * off.k * lerp(1, 1.25, clamp(portrait - 1)), 28, 88)}; }
  const work = {};
  if (val.xray > 0.02) for (const w of WORK) work[w] = val.xray; else if (sys) for (const w of SYS[sys].work) work[w] = val.open[sys];
  const solo = sys && mode !== 'open' ? {sys, hide: mode === 'hide'} : null;
  const c0 = performance.now(); st.frame({m, ph, open: val.open, explode, cut: 0, xray: val.xray, thermal: val.thermal, work, slew, seat: !!shot.eye, flight: air || fly, solo, fly: val.fly, wash: air ? pilot.wash() : null, box: air ? pilot.box() : null}, shot); if (hold) { const c1 = performance.now(); finish(); costs.push(Math.max(c1 - c0, performance.now() - c1) / 1000); } eyeHud(m, !!shot.eye, shot);
  if (frames % TIERS[tier].every === 0 || frames < 3) panels(m);
  if (notes.length) drawNotes(m, ease((since - 1.0) / 0.5));
  cur.style.opacity = AP.on ? 1 : 0; cur.style.transform = `translate(${AP.pos[0]}px,${AP.pos[1]}px)`;
  const rk = (T - (AP.ring ?? -9)) / 0.5; ring.style.opacity = rk < 1 ? 1 - rk : 0; ring.style.scale = String(0.4 + Math.min(1, rk) * 0.8);
  if (!window.SIM_SHOWN && !hold) { step(1); load.classList.add('gone'); setTimeout(() => load.remove(), 700); window.SIM_SHOWN = true; dispatchEvent(new Event('simframe')); }
  requestAnimationFrame(frame);
};
document.body.dataset.tab = 'parts';
tourLabel(); sync();
step(0.45, 'Warming the shaders'); await paint();
await ready;
{
  let done = false; const warming = warmComposer(st.renderer, st.composer, st.scene, st.camera).catch(() => {}).then(() => { done = true; });
  const programs = () => st.renderer.info.programs || [];
  // the programs finish one by one: the bar follows them
  while (!done) { const p = programs(); const n = p.filter((q) => q.isReady?.() ?? true).length; step(0.45 + 0.5 * (p.length ? n / p.length : 0)); await Promise.race([warming, new Promise((r) => setTimeout(r, 60))]); }
  step(0.95);
}
window.LIVE = {still: false, st, cam, act, get T() { return T; }, /** The fly-in's clock, s, and how far there is to go, 1 to 0. Neither ever goes back. */ get intro() { return {t: Math.min(T, INTRO), far: arrival(T).far, dur: INTRO}; }, get tier() { return tier; }, get fps() { return perf.fps; }, get tour() { return AP.on; }, get s() { return s; }, get sys() { return sys; }, get step() { return AP.i; }, get explode() { return explode; }, get flying() { return flying; }, get free() { return measure(); }, get lay() { return size.lay; },
  /** The aircraft's box on the screen, main blades left out: the layout test compares it with the panels. */
  box() { const o = [1e9, 1e9, -1e9, -1e9]; for (const p of st.craft.hull(explode)) { const q = st.project(p.applyMatrix4(st.craft.root.matrixWorld)); if (q) { o[0] = Math.min(o[0], q[0]); o[1] = Math.min(o[1], q[1]); o[2] = Math.max(o[2], q[0]); o[3] = Math.max(o[3], q[1]); } } return o; }, get busy() { return busy(); }, pilot, setup, get sound() { return snd; }, get soundOn() { return sndOn; }};
last = performance.now(); requestAnimationFrame(frame);
{ // the usual frame time, from a few real frames. The quality step is picked here, not in the middle of the fly-in
  const nap = (ms) => new Promise((r) => setTimeout(r, ms)); const late = Promise.allSettled([sndLoad(), document.fonts?.ready]); // what used to arrive during the fly-in
  const mid = (a) => [...a].sort((x, y) => x - y)[a.length >> 1]; const usual = async () => { gaps.length = costs.length = 0; const t0 = performance.now(); while (costs.length < 8 && !(costs.length > 5 && performance.now() - t0 > 350)) await nap(8); pace = clamp(mid(gaps.slice(2)), 1 / 250, 0.1); return mid(costs.slice(2)); };
  for (;;) {
    let c = await usual(); const slow = () => !lockTier && tier < TIERS.length - 1 && 1 / c < FLOOR[tier]; if (slow() && 1 / c > FLOOR[tier] * 0.77) c = Math.min(c, await usual()); // a close call: look twice
    if (!slow()) break; tier = Math.min(TIERS.length - 1, tier + (1 / c < 18 ? 2 : 1)); await applyTier();
  }
  await Promise.race([late, nap(1500)]); Object.assign(cam, OPEN()); room.at = -9; hold = false;
}
