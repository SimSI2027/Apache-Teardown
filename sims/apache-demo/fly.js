// Fly mode: the visitor's hands on the flight model. The controls here only write `hands`; flight.js does everything else.
import {LEGS} from '../apache-shared/gear.js';
import {F, KT, hands, flyingState, parked, place, readout, run, washOf} from '../apache-shared/flight.js';
import {GOAL, begin, track} from '../apache-shared/challenge.js';
import {GUIDE, makeGuide} from './guide.js';
import {makeInputs} from './hotas.js';

const clamp = (x, a = -1, b = 1) => Math.min(b, Math.max(a, x));
const n0 = (x) => Math.round(x).toLocaleString('en-US');
export const RAW = {cyc: 1, ped: 1}; // a joystick in Raw: full stick is full control. Measured in sims/tests/feel.mjs
// how far a held key and a full drag or thumbstick push the stick, [pitch, roll]. Half a second gives about 15 to 25 degrees a second either way
const HELD = {assist: [1, 1], damp: [0.8, 0.45], raw: [0.65, 0.35]}; const PUSH = {assist: [1, 1], damp: [0.9, 0.6], raw: [0.8, 0.5]};
export const FLY_SCALE = 10; // the rotor is drawn at 1/10 speed, with a blur behind each blade
// aircraft metres; az 180 looks from behind
export const CHASE = {t: [7.2, 2.6, 0], az: 160, el: 13, d: 29, fov: 36, label: 'Chase'};
// the rear seat: a head 0.95 m above the seat pan, looking over the gunner. aircraft metres
export const PILOT = {...CHASE, eye: [3.3, 2.62, 0], label: 'Pilot'};

export const HUD = `<div class="fdata"><dl>
  <div><dt>Rotor</dt><dd id="f-nr"></dd></div><div><dt>Torque</dt><dd id="f-tq"></dd><i class="meter"><i id="f-mtq"></i></i></div><div class="pw"><dt>Power</dt><dd id="f-pw"></dd></div>
  <div class="cv"><dt>Collective</dt><dd id="f-coll"></dd></div><div class="ihud"><dt>Height</dt><dd id="f-alt"></dd></div><div><dt>Climb</dt><dd id="f-vs"></dd></div>
  <div class="ihud"><dt>Airspeed</dt><dd id="f-air"></dd></div><div class="ihud"><dt>Heading</dt><dd id="f-hdg"></dd></div><div class="way"><dt>Pad</dt><dd><svg viewBox="-10 -10 20 20" aria-hidden="true"><path id="f-way" d="M0-8L6 7L0 3L-6 7Z"/></svg><span id="f-pad"></span></dd></div>
  <div class="drift"><dt>Drift</dt><dd id="f-drift"></dd><svg viewBox="-50 -50 100 100" aria-hidden="true"><circle r="46"/><circle r="23"/><path d="M0-46V46M-46 0H46"/><path class="nose" d="M0-13L7 10H-7Z"/><line id="f-dv" x1="0" y1="0" x2="0" y2="0"/><circle id="f-dp" r="4"/></svg></div>
  <div class="wow"><dt>On wheels</dt><dd id="f-wow"></dd><svg viewBox="0 0 150 60" aria-hidden="true">${['L', 'T', 'R'].map((k, i) => `<rect x="${19 + i * 50}" y="1" width="12" height="36" rx="2"/><rect class="in" id="f-s${k}" x="${21.5 + i * 50}" y="3.5" width="7" height="0"/><text id="f-w${k}" x="${25 + i * 50}" y="54"></text>`).join('')}</svg></div></dl></div>`;
export const CHAL = `<div class="chal infly" role="group" aria-label="Challenges">${Object.entries(GOAL).map(([k, g]) => `<button data-ch="${k}" aria-pressed="false">${g.name}<small></small></button>`).join('')}</div>
  <div class="frun" id="f-run" hidden><div><b id="r-big"></b><span id="r-txt" role="status"></span></div><svg viewBox="-50 -50 114 100" aria-hidden="true"><path d="M0-9L5 7H-5Z"/><rect id="r-box" x="-20" y="-20" width="40" height="40"/><circle id="r-dot" r="4.5"/><g id="r-up"><path class="ax" d="M58-40V40"/><rect x="53" y="-20" width="10" height="40"/><circle id="r-h" cx="58" r="4"/></g></svg><button id="r-x">Stop</button></div>`;
export const CTL = `<div class="fctl">
  <div class="fbtn"><button id="f-power" aria-pressed="false">Start engines</button><button id="f-assist" aria-pressed="true">Assist</button><button id="f-damp" aria-pressed="false">Damped</button><button id="f-raw" aria-pressed="false">Raw</button><button id="f-trim" aria-pressed="false">Trim</button><button id="f-thermal" aria-pressed="false">Thermal</button><button id="f-sound" aria-pressed="false">Sound</button><button id="f-reset">Back to the pad</button></div>
  <div class="lever" id="lever" role="group" aria-label="Collective lever"><u hidden></u><i></i><b></b><span>Collective</span></div>
  <div class="sticks"><div class="pad" id="cyc" role="group" aria-label="Cyclic stick"><u></u><b></b><span>Cyclic</span></div>
  <div class="ped" id="pedals" role="group" aria-label="Pedals"><u></u><b></b><span>Pedals</span></div></div></div>
  <div class="fmsg infly">${GUIDE}<div class="fwarn" id="f-warn" role="alert" hidden><b></b><button id="f-again">Back to the pad</button></div><div class="fnote" id="f-note" role="status" hidden></div></div>`;
const MOVE = ['w', 's', 'a', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'];
const row = (k, t, cl = '') => `<dt${cl && ` class="${cl}"`}>${k}</dt><dd${cl && ` class="${cl}"`}>${t}</dd>`;
export const KEYS = `<div id="fkeys"><h2>Fly</h2><dl>${[['W, S', 'collective: hold for up, down'], ['Shift', 'with W or S: slower, for fine changes'], ['Arrows', 'cyclic: forward, back, left, right'], ['A, D', 'pedals: turn left, right'], ['E', 'engines on or off'], ['Q', 'Assist, Damped or Raw'], ['T', 'trim: this stick position becomes the middle'], ['R', 'back to the pad'], ['C', 'chase or study camera'], ['V', 'pilot camera: drag or hat to look around'], ['M', 'sound on or off'], ['1, 2', 'challenges: hover box, precision landing'], ['H', 'hide the panels']].map(([k, t]) => row(k, t, 'desk')).join('')}
  ${row('Lever, stick, pedals', 'drag and hold', 'touch')}${row('Joystick', 'stick, throttle and pedals work at once')}${row('Gamepad', 'left stick: collective, pedals. Right stick: cyclic. A: engines')}${row('Assist', 'holds the hover when you let go')}${row('Damped', 'your hands fly, it only takes the swing out')}${row('Raw', 'no help at all')}</dl></div>
  <button id="su-open">Set up joystick, throttle, pedals</button><button id="g-again">Show the first flight again</button>`;

export function makeFly({$, onInput, camera, look, sound, touring}) {
  let s = parked(); let on = false;
  const c = hands();
  const key = {}; const drag = {}; // what the keys and the pointers ask for
  const soft = {lon: 0, lat: 0, ped: 0, climb: 0}; // keys build up and let go smoothly
  const tour = {climb: 0}; let padBtn = 0; const used = {hw: 0, key: 0}; // when a device and when the keyboard last moved something
  const io = makeInputs(); const guide = makeGuide({$, touring});
  // trim: the stick position of that moment becomes the middle. The stick itself counts again once it is back in its own middle.
  const trim = {lon: 0, lat: 0, on: false, wait: false};
  const untrim = () => Object.assign(trim, {lon: 0, lat: 0, on: false, wait: false});
  const setTrim = () => { if (s.ground) return; if (trim.wait || Math.hypot(trim.hand?.[0] || 0, trim.hand?.[1] || 0) < 0.04) { if (trim.on) say('Trim is off'); untrim(); } else { Object.assign(trim, {lon: c.lon, lat: c.lat, on: true, wait: true}); say('Trimmed. Let the stick go back to its middle'); } sync(); };
  // Assist flies, Damped takes the swing out, Raw does nothing
  const MODES = ['assist', 'damp', 'raw']; const modeOf = () => (c.assist ? 'assist' : c.damp ? 'damp' : 'raw');
  const setMode = (k) => { if (k === modeOf()) return; c.assist = k === 'assist'; c.damp = k === 'damp'; c.coll = s.coll; sync(); };
  // the throttle lever takes the collective only where the two meet, so it never jumps
  const lv = {on: false, at: 0, d: 0, seen: false}; const letGo = () => { lv.on = false; lv.seen = false; };
  // stopping the engines or leaving in mid-air takes a held press, whatever it was pressed with. Everything else fires at once.
  const HOLD = 0.8; const grip = {}; const asks = {power: 'stop the engines', reset: 'go back to the pad'}; let again = {k: '', until: 0};
  const needs = (k) => (!s.ground && !s.stop && (k === 'reset' || (k === 'power' && c.power)) ? HOLD : 0);
  const fire = (k) => ({power: api.power, assist: () => setMode(MODES[(MODES.indexOf(modeOf()) + 1) % 3]), trim: setTrim, reset: api.reset, cam: camera})[k]();
  const ask = (k, down) => {
    const g = grip[k];
    if (!down) { if (g && !g.done) say(`Hold to ${asks[k]}`); delete grip[k]; return; }
    if (g) return; const n = needs(k); grip[k] = {t: 0, done: !n}; if (!n) fire(k);
  };
  const grips = (dt) => { for (const k in asks) { const g = grip[k]; if (g && !g.done && (g.t += dt) > HOLD) { g.done = true; fire(k); } $(k === 'power' ? '#f-power' : '#f-reset').style.setProperty('--hold', g && !g.done ? Math.min(1, g.t / HOLD) : 0); } };
  const fired = {}; const park = {}; const parkIt = () => Object.assign(park, {on: true, up: false, hit: false, t: 0}); parkIt(); let tip = null; const say = (t, n = 3) => { tip = {t, until: s.t + n}; };
  // the challenges: best scores stay in this browser, one for each mode
  let run1 = null; let help1 = ''; const STORE = 'apache.best'; let best = {}; try { best = JSON.parse(localStorage.getItem(STORE)) || {}; } catch { /* private window: scores last until the page closes */ }
  const SLOT = {assist: '', damp: 'Damped', raw: 'Raw'}; const slot = (k) => `${k}${SLOT[modeOf()]}`;
  const scores = () => { for (const b of document.querySelectorAll('[data-ch]')) { const v = best[slot(b.dataset.ch)]; b.lastElementChild.textContent = v === undefined ? '' : `best ${v}`; b.setAttribute('aria-pressed', String(!!run1 && run1.kind === b.dataset.ch)); } $('#f-run').hidden = !run1; document.body.classList.toggle('run', !!run1); };
  const score = (dt) => {
    if (!run1 || run1.done) return; if (MODES.indexOf(modeOf()) < MODES.indexOf(help1)) help1 = modeOf(); run1 = track(run1, s, dt); if (!run1.done) return;
    const k = `${run1.kind}${SLOT[help1]}`; if (!s.stop && !(best[k] >= run1.score)) { run1.text += best[k] === undefined ? '' : ', a new best'; best[k] = run1.score; try { localStorage.setItem(STORE, JSON.stringify(best)); } catch { /* same */ } } scores();
  };
  const set = (id, t) => { const e = $(id); if (e.textContent !== t) e.textContent = t; };
  const sync = () => {
    scores(); $('#f-power').textContent = c.power ? 'Stop engines' : 'Start engines';
    for (const [id, v] of [['#f-power', c.power], ['#f-assist', c.assist], ['#f-damp', !c.assist && c.damp], ['#f-raw', !c.assist && !c.damp], ['#f-trim', trim.on]]) $(id).setAttribute('aria-pressed', String(!!v));
  };
  const api = {
    get on() { return on; }, get s() { return s; }, get c() { return c; }, tour, io, lv, park, guide, trim,
    enter() { s = parked(); Object.assign(c, hands()); tour.climb = 0; for (const k in soft) soft[k] = 0; for (const k in key) delete key[k]; for (const k in drag) delete drag[k]; letGo(); parkIt(); untrim(); on = true; run1 = null; sync(); },
    leave() { on = false; run1 = null; scores(); guide.leave(); for (const id of ['#f-note', '#f-warn']) $(id).hidden = true; },
    reset() { const p = c.power; const a = {assist: c.assist, damp: c.damp}; untrim(); s = p ? parked({om: F.om0, start: 1, qe: 9000, ng: F.ngIdle + 0.08}) : parked(); run1 = null; Object.assign(c, hands({power: p, ...a})); letGo(); parkIt(); sync(); },
    /** Start from a given moment of flight: what is not named is a running aircraft in trim. */
    put(o, h = {}) { run1 = null; untrim(); s = flyingState(o); Object.assign(c, hands({power: 1, assist: c.assist, damp: c.damp, coll: s.coll}), h); letGo(); parkIt(); sync(); },
    get run() { return run1; }, get best() { return best; },
    /** Start a challenge from its own place in the air; the same one again: start over. */
    challenge(k) { api.put(GOAL[k].from); run1 = begin(k); help1 = modeOf(); $('[data-tab=stick]').click(); sync(); },
    box: () => (run1 && run1.kind === 'hover' && !run1.done ? {at: [0, F.cgH + F.strut + GOAL.hover.up, 0], in: run1.in} : null),
    power() { c.power = c.power ? 0 : 1; sync(); },
    assist(v) { setMode(v ? 'assist' : 'raw'); }, mode: setMode,
    step(dt) {
      // keyboard, pointers, gamepad and the tour all end up in the same four numbers
      const k = (a, b) => (key[a] ? 1 : 0) - (key[b] ? 1 : 0);
      const want = {climb: k('w', 's'), lon: k('arrowup', 'arrowdown'), lat: k('arrowright', 'arrowleft'), ped: k('d', 'a')};
      for (const q in soft) soft[q] += clamp(want[q] - soft[q], -dt * (want[q] ? 2.2 : 4), dt * (want[q] ? 2.2 : 4));
      const g = padRead(); const h = hardware(dt, (soft.climb || g.climb || tour.climb || drag.coll !== undefined));
      const how = c.assist ? 'assist' : c.damp ? 'damp' : 'raw'; const joy = c.assist ? 1 : RAW.cyc;
      ['lon', 'lat'].forEach((a, i) => { c[a] = clamp(((drag[a] ?? 0) + g[a]) * PUSH[how][i] + soft[a] * HELD[how][i] + h[a] * joy); });
      c.ped = clamp((drag.ped ?? 0) + soft.ped * (c.assist ? 1 : 0.6) + g.ped + h.ped * (c.assist ? 1 : RAW.ped));
      trim.hand = [c.lon, c.lat]; // what the hands ask for, without the trim
      if (trim.on) { if (s.ground) { untrim(); sync(); } else { if (trim.wait && Math.hypot(...trim.hand) < 0.12) trim.wait = false; c.lon = clamp(trim.lon + (trim.wait ? 0 : c.lon)); c.lat = clamp(trim.lat + (trim.wait ? 0 : c.lat)); } }
      const lever = soft.climb * (key.shift ? 0.3 : 1) + g.climb + tour.climb;
      c.lever = lv.on ? h.coll : null;
      if (lv.on) { c.climb = 0; c.coll = h.coll; } else if (c.assist) c.climb = clamp(lever + (drag.coll === undefined ? 0 : (drag.coll - s.coll) / 12)); else c.coll = clamp(drag.coll ?? c.coll + lever * 26 * dt, 0, 100);
      grips(dt); s = run(s, c, dt); score(dt);
      guide.step(s, c, dt, {hide: !!run1 || !!s.stop, kind: used.hw > used.key ? (io.out.coll !== null ? 'stick' : 'pad') : matchMedia('(pointer: coarse)').matches && !document.body.classList.contains('hands') ? 'touch' : 'keys'});
      return s;
    },
    wash: () => washOf(s, c.wind), place: () => place(s), read: () => readout(s),
    draw(m) {
      set('#f-nr', `${n0(m.nr)}%`); set('#f-tq', `${n0(m.torque)}% approx.`); set('#f-pw', `${n0(m.power / 10) === '0' ? 0 : n0(Math.round(m.power / 10) * 10)} hp approx.`); set('#f-coll', `${n0(m.coll)}%`); set('#f-alt', `${n0(m.agl / 0.3048)} ft`);
      set('#f-vs', `${n0(Math.round((m.climb * 196.85) / 10) * 10).replace('-0', '0')} ft/min`); set('#f-air', `${n0(m.air / KT)} kt`); set('#f-hdg', `${String(n0(m.heading) % 360).padStart(3, '0')}°`);
      $('#f-mtq').style.width = `${clamp(m.torque / 100, 0, 1) * 100}%`; $('#f-tq').classList.toggle('over', m.torque > 100.5); $('#f-nr').classList.toggle('over', !!m.lowNr);
      const v = Math.hypot(...m.drift); const L = v < 0.02 ? 0 : 46 * Math.min(1, Math.sqrt(v / 15)); const x = v ? (m.drift[1] / v) * L : 0; const y = v ? (-m.drift[0] / v) * L : 0;
      $('#f-dv').setAttribute('x2', x); $('#f-dv').setAttribute('y2', y); $('#f-dp').setAttribute('cx', x); $('#f-dp').setAttribute('cy', y); set('#f-drift', `${(v / KT).toFixed(v / KT < 9.95 ? 1 : 0)} kt`);
      // the way back to the pad: how far, and an arrow seen from the pilot's seat
      const far0 = Math.hypot(s.n, s.e); set('#f-pad', far0 < 10 ? 'here' : far0 < 995 ? `${n0(far0 / 10) * 10} m` : `${(far0 / 1000).toFixed(1)} km`); const way = $('#f-way'); way.parentNode.style.display = far0 < 10 ? 'none' : ''; way.setAttribute('transform', `rotate(${(((Math.atan2(-s.e, -s.n) - s.psi) * 180) / Math.PI).toFixed(0)})`);
      // the wheels: how far each strut is pushed in, and its share of the weight
      $('.fdata').classList.toggle('down', m.agl < 0.6); set('#f-wow', `${n0(m.wow)}%`);
      for (const [k, i] of [['L', 1], ['T', 2], ['R', 0]]) { const k1 = m.gear.x[i] / LEGS[i].travel; const r = $(`#f-s${k}`); r.setAttribute('height', (31 * clamp(k1)).toFixed(1)); r.classList.toggle('over', k1 > 0.9); set(`#f-w${k}`, `${n0(m.gear.f[i] * 100)}%`); }
      const lv = $('#lever'); lv.style.setProperty('--v', s.coll / 100);
      const cy = $('#cyc'); cy.style.setProperty('--x', c.lat); cy.style.setProperty('--y', -c.lon); cy.style.setProperty('--ax', clamp(s.lat)); cy.style.setProperty('--ay', -clamp(s.lon));
      const pe = $('#pedals'); pe.style.setProperty('--x', c.ped); pe.style.setProperty('--ax', clamp(s.pdl));
      if (run1) {
        const h = run1.kind === 'hover'; const g = GOAL[run1.kind]; const [a, b, up] = run1.off; const cs = Math.cos(s.psi); const sn = Math.sin(s.psi); const far = Math.hypot(a, b);
        set('#r-big', run1.done ? `${run1.score}` : h ? `${run1.held.toFixed(1)} s` : `${far.toFixed(far < 9.95 ? 1 : 0)} m`); set('#r-txt', run1.done ? run1.text : h ? (run1.in ? 'Inside: hold it for 30 s' : 'Get the dot into the box') : 'Land on the spot, nose to the north'); set('#r-x', run1.done ? 'Again' : 'Stop');
        // seen from above, nose up: the box or the spot, as it lies from the aircraft
        const k = far > 0 ? (h ? Math.min(46, (far / g.half) * 20) : 46 * Math.min(1, Math.sqrt(far / 100))) / far : 0; const x = (a * sn - b * cs) * k; const y = (a * cs + b * sn) * k;
        $('#r-box').setAttribute('transform', `translate(${h ? 0 : 999})`); $('#r-dot').setAttribute('cx', h ? -x : x); $('#r-dot').setAttribute('cy', h ? -y : y); $('#r-up').style.display = h ? '' : 'none'; $('#r-h').setAttribute('cy', h ? clamp(-up / g.half, -2, 2) * 20 : 0); $('#f-run').classList.toggle('in', run1.in); $('#f-run').classList.toggle('hov', h);
      }
      const w = m.stop || m.warn; const el = $('#f-warn'); el.hidden = !w; note(); if (w) { set('#f-warn b', w); $('#f-again').hidden = !(m.stop || m.warn === 'Hard landing'); }
    },
    /** True when the key belongs to Fly mode. Keys go by their place on the keyboard, so W A S D works on every layout. */
    key(e, down) {
      const k = /^Key[A-Z]$/.test(e.code) ? e.code[3].toLowerCase() : /^Digit\d$/.test(e.code) ? e.code[5] : e.key.toLowerCase();
      if (k === 'shift') { key.shift = down; return false; }
      const fly = MOVE.includes(k); const held = {e: 'power', r: 'reset'}[k];
      // a release always counts, also with Ctrl, Alt or Cmd down. A Mac never reports releases while Cmd is down, so Cmd lets go of everything.
      if (!down) { if (fly) key[k] = false; if (held) ask(held, false); return fly; }
      if (k === 'meta') api.release();
      if (e.ctrlKey || e.metaKey || e.altKey) return false;
      if (fly || held) used.key = s.t + 0.002;
      if (fly) { key[k] = true; e.preventDefault(); return true; }
      if (e.repeat) return !!held;
      if (held) ask(held, true); else if (k === 'q') fire('assist'); else if (k === 't') setTrim(); else if (k === 'c') camera(); else if (k === 'v') camera('pilot'); else if (k === 'm') sound(); else if (k === '1' || k === '2') api.challenge(k === '1' ? 'hover' : 'land'); else return false;
      return true;
    },
    release() { for (const k in key) delete key[k]; for (const k in drag) delete drag[k]; for (const k in grip) delete grip[k]; },
  };
  // an ordinary gamepad, in the browser's standard layout. Dead zone 0.12. Once the visitor binds something to it, the bindings count instead.
  function padRead() {
    const o = {lon: 0, lat: 0, ped: 0, climb: 0};
    const pad = [...io.devs.values()].find((x) => x.std && !io.uses(x.d)); if (!pad || io.waiting || io.calibrating) return o;
    const ax = (i) => { const v = pad.raw[i] || 0; return Math.abs(v) < 0.12 ? 0 : (v - Math.sign(v) * 0.12) / 0.88; };
    Object.assign(o, {ped: ax(0), climb: -ax(1), lat: ax(2), lon: -ax(3)});
    const b = pad.down[0] ? 1 : 0; if (b !== padBtn) ask('power', !!b); padBtn = b;
    if (b || o.ped || o.climb || o.lat || o.lon) { onInput(); used.hw = s.t + 0.001; }
    return o;
  }
  // joystick, throttle, pedals. other: something else is moving the collective right now
  function hardware(dt, other) {
    const o = io.out; if (o.moved) { onInput(); used.hw = s.t + 0.001; }
    if (o.coll === null) letGo(); else {
      const d = o.coll - s.coll; if (!lv.seen) Object.assign(lv, {seen: true, at: o.coll, d});
      const low = s.ground && s.om < F.om0 * 0.9; // no collective on the ground before the rotor is up to speed
      if (other || (low && o.coll > 3)) { lv.on = false; lv.at = o.coll; } else if (!lv.on && Math.abs(o.coll - lv.at) > 1 && (Math.abs(d) < 3 || Math.abs(lv.d) < 3 || d * lv.d < 0)) lv.on = true;
      if (low && o.coll <= 3) lv.on = true;
      lv.d = d;
    }
    for (const k of ['power', 'assist', 'trim', 'reset', 'cam']) { const t = !!o.btn[k]; if (t !== !!fired[k]) { fired[k] = t; ask(k, t); } }
    if (o.look) look(o.look[0] * dt, o.look[1] * dt);
    // parking brake: on at the pad, off after a press of the toe brakes, on again when both are held at a standstill
    if (!o.brk) parkIt(); else if (park.on) {
      const most = Math.max(...o.brk); if (most > 0.5 && park.up) park.hit = true; else if (most < 0.1) { park.up = true; if (park.hit) park.on = false; }
    } else { park.t = s.ground && Math.hypot(s.vn, s.ve) < 0.3 && Math.min(...o.brk) > 0.5 ? park.t + dt : 0; if (park.t > 1.5) parkIt(); }
    c.brk = park.on ? null : o.brk;
    return o;
  }
  function note() {
    const o = io.out; const off = o.coll !== null && !lv.on; const u = $('#lever u'); u.hidden = !off; if (off) u.style.setProperty('--h', o.coll / 100);
    if (tip && s.t > tip.until) tip = null;
    // the throttle message is for hands that fly with the hardware: it comes back when the throttle moves, and goes after 10 s
    const want = off && Math.abs(o.coll - s.coll) > 3; if (!want || Math.abs(o.coll - (lv.told ?? -99)) > 2) { lv.told = want ? o.coll : null; lv.since = s.t; }
    const idle = s.ground && !guide.on ? (!c.power ? 'Start the engines to fly' : s.om > F.om0 * 0.97 && s.coll < 3 && o.coll === null ? 'Raise the collective to lift off' : '') : '';
    const t = io.news ? io.news.t + (io.news.lever && !s.ground ? '. The collective stays where it is' : '') : tip ? tip.t : !c.power && !s.ground ? (c.assist && !lv.on ? 'Engines off. Assist glides and lands: you steer' : 'Engines off. Collective down, then flare near the ground') : want && used.hw && s.t - lv.since < 10 ? (s.ground ? 'Pull the throttle back to take the collective' : `Move the throttle to ${n0(s.coll)}% to take the collective`) : o.centre ? 'Centre the pedals to use them' : idle;
    const el = $('#f-note'); el.hidden = !t || !!s.stop; if (t) set('#f-note', t);
  }
  const hold = (id, move, end) => {
    const el = $(id); let who = null;
    const at = (e) => { const r = el.getBoundingClientRect(); move(clamp(((e.clientX - r.left) / r.width) * 2 - 1), clamp(((e.clientY - r.top) / r.height) * 2 - 1), e); };
    el.addEventListener('pointerdown', (e) => { who = e.pointerId; try { el.setPointerCapture(who); } catch { /* a synthetic event */ } el.classList.add('held'); at(e); onInput(); });
    el.addEventListener('pointermove', (e) => { if (e.pointerId === who) { at(e); onInput(); } });
    for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) el.addEventListener(n, (e) => { if (e.pointerId === who) { who = null; el.classList.remove('held'); end(); } });
  };
  hold('#lever', (x, y) => { drag.coll = clamp((1 - (y * 1.12 + 1) / 2) * 100, 0, 100); }, () => { delete drag.coll; });
  hold('#cyc', (x, y) => { const d = (v) => (Math.abs(v) < 0.08 ? 0 : clamp(v * 1.15)); drag.lat = d(x); drag.lon = -d(y); }, () => { delete drag.lat; delete drag.lon; });
  hold('#pedals', (x) => { drag.ped = Math.abs(x) < 0.08 ? 0 : clamp(x * 1.12); }, () => { delete drag.ped; });
  // a clicked button would keep the focus ring while the keys fly the aircraft
  $('.fctl').addEventListener('click', (e) => { if (e.detail) e.target.closest('button')?.blur(); });
  // the two guarded buttons: a press that has to be held, or for a keyboard or screen reader a second press
  for (const [id, k] of [['#f-power', 'power'], ['#f-reset', 'reset']]) {
    const el = $(id); let hot = false;
    el.addEventListener('pointerdown', (e) => { hot = needs(k) > 0; if (hot) { try { el.setPointerCapture(e.pointerId); } catch { /* a synthetic event */ } ask(k, true); } });
    for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) el.addEventListener(n, () => { if (hot) ask(k, false); });
    el.addEventListener('contextmenu', (e) => e.preventDefault());
    el.addEventListener('click', (e) => {
      if (hot && e.detail) { hot = false; return; } hot = false;
      if (!needs(k) || (again.k === k && s.t < again.until)) { again.k = ''; fire(k); } else { again = {k, until: s.t + 4}; say(`Press again to ${asks[k]}`, 4); }
    });
  }
  for (const k of MODES) $(`#f-${k}`).addEventListener('click', () => setMode(k)); $('#f-trim').addEventListener('click', setTrim);
  for (const b of document.querySelectorAll('[data-ch]')) b.addEventListener('click', (e) => { api.challenge(b.dataset.ch); if (e.detail) b.blur(); });
  $('#r-x').addEventListener('click', (e) => { if (run1?.done) api.challenge(run1.kind); else { run1 = null; scores(); } if (e.detail) e.target.blur(); });
  $('#f-again').addEventListener('click', () => api.reset());
  addEventListener('blur', () => api.release());
  return api;
}
