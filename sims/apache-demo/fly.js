// Fly mode: the visitor's hands on the flight model. The controls here only write `hands`; flight.js does everything else.
import {F, KT, hands, flyingState, parked, place, readout, run, washOf} from '../apache-shared/flight.js';
import {makeInputs} from './hotas.js';

const clamp = (x, a = -1, b = 1) => Math.min(b, Math.max(a, x));
const n0 = (x) => Math.round(x).toLocaleString('en-US');
export const RAW = {cyc: 1, ped: 1}; // a joystick in Raw: full stick is full control. Measured in sims/tests/feel.mjs
export const FLY_SCALE = 10; // the rotor is drawn at 1/10 speed, with a blur behind each blade
// aircraft metres; az 180 looks from behind
export const CHASE = {t: [7.2, 2.6, 0], az: 160, el: 13, d: 29, fov: 36, label: 'Chase'};

export const HUD = `<div class="fdata"><dl>
  <div><dt>Rotor</dt><dd id="f-nr"></dd></div><div><dt>Torque</dt><dd id="f-tq"></dd><i class="meter"><i id="f-mtq"></i></i></div>
  <div><dt>Collective</dt><dd id="f-coll"></dd></div><div><dt>Height</dt><dd id="f-alt"></dd></div><div><dt>Climb</dt><dd id="f-vs"></dd></div>
  <div><dt>Airspeed</dt><dd id="f-air"></dd></div><div><dt>Heading</dt><dd id="f-hdg"></dd></div>
  <div class="drift"><dt>Drift</dt><dd id="f-drift"></dd><svg viewBox="-50 -50 100 100" aria-hidden="true"><circle r="46"/><circle r="23"/><path d="M0-46V46M-46 0H46"/><path class="nose" d="M0-13L7 10H-7Z"/><line id="f-dv" x1="0" y1="0" x2="0" y2="0"/><circle id="f-dp" r="4"/></svg></div></dl></div>`;
export const CTL = `<div class="fctl">
  <div class="fbtn"><button id="f-power" aria-pressed="false">Start engines</button><button id="f-assist" aria-pressed="true">Assist</button><button id="f-raw" aria-pressed="false">Raw</button><button id="f-thermal" aria-pressed="false">Thermal</button><button id="f-sound" aria-pressed="false">Sound</button><button id="f-reset">Back to the pad</button></div>
  <div class="lever" id="lever" role="group" aria-label="Collective lever"><u hidden></u><i></i><b></b><span>Collective</span></div>
  <div class="sticks"><div class="pad" id="cyc" role="group" aria-label="Cyclic stick"><u></u><b></b><span>Cyclic</span></div>
  <div class="ped" id="pedals" role="group" aria-label="Pedals"><u></u><b></b><span>Pedals</span></div></div></div>
  <div class="fnote" id="f-note" role="status" hidden></div>
  <div class="fwarn" id="f-warn" role="alert" hidden><b></b><button id="f-again">Back to the pad</button></div>`;
const row = (k, t, cl = '') => `<dt${cl && ` class="${cl}"`}>${k}</dt><dd${cl && ` class="${cl}"`}>${t}</dd>`;
export const KEYS = `<div id="fkeys"><h2>Fly</h2><dl>${[['W, S', 'collective: hold for up, down'], ['Shift', 'with W or S: slower, for fine changes'], ['Arrows', 'cyclic: forward, back, left, right'], ['A, D', 'pedals: turn left, right'], ['E', 'engines on or off'], ['Q', 'Assist or Raw'], ['R', 'back to the pad'], ['C', 'chase or study camera'], ['M', 'sound on or off'], ['H', 'hide the panels']].map(([k, t]) => row(k, t, 'desk')).join('')}
  ${row('Lever, stick, pedals', 'drag and hold', 'touch')}${row('Joystick', 'stick, throttle and pedals work at once')}${row('Gamepad', 'left stick: collective, pedals. Right stick: cyclic. A: engines')}${row('Assist', 'holds the hover when you let go')}${row('Raw', 'no help at all')}</dl></div>
  <button id="su-open">Set up joystick, throttle, pedals</button>`;

export function makeFly({$, onInput, camera, look, sound}) {
  let s = parked(); let on = false;
  const c = hands();
  const key = {}; const drag = {}; // what the keys and the pointers ask for
  const soft = {lon: 0, lat: 0, ped: 0, climb: 0}; // keys build up and let go smoothly
  const tour = {climb: 0}; let padBtn = 0;
  const io = makeInputs();
  // the throttle lever takes the collective only where the two meet, so it never jumps
  const lv = {on: false, at: 0, d: 0, seen: false}; const letGo = () => { lv.on = false; lv.seen = false; };
  const fired = {}; const park = {}; const parkIt = () => Object.assign(park, {on: true, up: false, hit: false, t: 0}); parkIt(); let tip = null; const say = (t) => { tip = {t, until: s.t + 3}; };
  const set = (id, t) => { const e = $(id); if (e.textContent !== t) e.textContent = t; };
  const sync = () => {
    $('#f-power').textContent = c.power ? 'Stop engines' : 'Start engines';
    for (const [id, v] of [['#f-power', c.power], ['#f-assist', c.assist], ['#f-raw', !c.assist]]) $(id).setAttribute('aria-pressed', String(!!v));
  };
  const api = {
    get on() { return on; }, get s() { return s; }, get c() { return c; }, tour, io, lv, park,
    enter() { s = parked(); Object.assign(c, hands()); tour.climb = 0; for (const k in soft) soft[k] = 0; for (const k in key) delete key[k]; for (const k in drag) delete drag[k]; letGo(); parkIt(); on = true; sync(); },
    leave() { on = false; for (const id of ['#f-note', '#f-warn']) $(id).hidden = true; },
    reset() { const p = c.power; const a = c.assist; s = p ? parked({om: F.om0, start: 1, qe: 9000, ng: F.ngIdle + 0.08}) : parked(); Object.assign(c, hands({power: p, assist: a})); letGo(); parkIt(); sync(); },
    /** Start from a given moment of flight: what is not named is a running aircraft in trim. */
    put(o, h = {}) { s = flyingState(o); Object.assign(c, hands({power: 1, assist: c.assist, coll: s.coll}), h); letGo(); parkIt(); sync(); },
    power() { c.power = c.power ? 0 : 1; sync(); },
    assist(v) { if (c.assist === v) return; c.assist = v; c.coll = s.coll; sync(); },
    step(dt) {
      // keyboard, pointers, gamepad and the tour all end up in the same four numbers
      const k = (a, b) => (key[a] ? 1 : 0) - (key[b] ? 1 : 0);
      const want = {climb: k('w', 's'), lon: k('arrowup', 'arrowdown'), lat: k('arrowright', 'arrowleft'), ped: k('d', 'a')};
      for (const q in soft) soft[q] += clamp(want[q] - soft[q], -dt * (want[q] ? 2.2 : 4), dt * (want[q] ? 2.2 : 4));
      const g = padRead(); const h = hardware(dt, (soft.climb || g.climb || tour.climb || drag.coll !== undefined));
      const gain = c.assist ? 1 : 0.35; // Raw: small movements, as with a real stick
      c.lon = clamp((drag.lon ?? 0) * (c.assist ? 1 : 0.5) + soft.lon * gain + g.lon * (c.assist ? 1 : 0.5) + h.lon * (c.assist ? 1 : RAW.cyc)); c.lat = clamp((drag.lat ?? 0) * (c.assist ? 1 : 0.5) + soft.lat * gain + g.lat * (c.assist ? 1 : 0.5) + h.lat * (c.assist ? 1 : RAW.cyc)); c.ped = clamp((drag.ped ?? 0) + soft.ped * (c.assist ? 1 : 0.6) + g.ped + h.ped * (c.assist ? 1 : RAW.ped));
      const lever = soft.climb * (key.shift ? 0.3 : 1) + g.climb + tour.climb;
      c.lever = lv.on ? h.coll : null;
      if (lv.on) { c.climb = 0; c.coll = h.coll; } else if (c.assist) c.climb = clamp(lever + (drag.coll === undefined ? 0 : (drag.coll - s.coll) / 12)); else c.coll = clamp(drag.coll ?? c.coll + lever * 26 * dt, 0, 100);
      s = run(s, c, dt);
      return s;
    },
    wash: () => washOf(s, c.wind), place: () => place(s), read: () => readout(s),
    draw(m) {
      set('#f-nr', `${n0(m.nr)}%`); set('#f-tq', `${n0(m.torque)}% approx.`); set('#f-coll', `${n0(m.coll)}%`); set('#f-alt', `${n0(m.agl / 0.3048)} ft`);
      set('#f-vs', `${n0(Math.round((m.climb * 196.85) / 10) * 10).replace('-0', '0')} ft/min`); set('#f-air', `${n0(m.air / KT)} kt`); set('#f-hdg', `${String(n0(m.heading) % 360).padStart(3, '0')}°`);
      $('#f-mtq').style.width = `${clamp(m.torque / 100, 0, 1) * 100}%`; $('#f-tq').classList.toggle('over', m.torque > 100.5); $('#f-nr').classList.toggle('over', !!m.lowNr);
      const v = Math.hypot(...m.drift); const L = v < 0.02 ? 0 : 46 * Math.min(1, Math.sqrt(v / 15)); const x = v ? (m.drift[1] / v) * L : 0; const y = v ? (-m.drift[0] / v) * L : 0;
      $('#f-dv').setAttribute('x2', x); $('#f-dv').setAttribute('y2', y); $('#f-dp').setAttribute('cx', x); $('#f-dp').setAttribute('cy', y); set('#f-drift', `${v.toFixed(v < 9.95 ? 1 : 0)} m/s`);
      const lv = $('#lever'); lv.style.setProperty('--v', s.coll / 100);
      const cy = $('#cyc'); cy.style.setProperty('--x', c.lat); cy.style.setProperty('--y', -c.lon); cy.style.setProperty('--ax', clamp(s.lat)); cy.style.setProperty('--ay', -clamp(s.lon));
      const pe = $('#pedals'); pe.style.setProperty('--x', c.ped); pe.style.setProperty('--ax', clamp(s.pdl));
      const w = m.stop || m.warn; const el = $('#f-warn'); el.hidden = !w; note(); if (w) { set('#f-warn b', w); $('#f-again').hidden = !(m.stop || m.warn === 'Hard landing'); }
    },
    /** True when the key belongs to Fly mode. */
    key(e, down) {
      const k = e.key.toLowerCase(); if (e.ctrlKey || e.metaKey || e.altKey) return false;
      if (k === 'shift') { key.shift = down; return false; }
      if (['w', 's', 'a', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) { key[k] = down; e.preventDefault(); return true; }
      if (!down || e.repeat) return false;
      if (k === 'e') api.power(); else if (k === 'q') api.assist(!c.assist); else if (k === 'r') api.reset(); else if (k === 'c') camera(); else if (k === 'm') sound(); else return false;
      return true;
    },
    release() { for (const k in key) delete key[k]; for (const k in drag) delete drag[k]; },
  };
  // an ordinary gamepad, in the browser's standard layout. Dead zone 0.12. Once the visitor binds something to it, the bindings count instead.
  function padRead() {
    const o = {lon: 0, lat: 0, ped: 0, climb: 0};
    const pad = [...io.devs.values()].find((x) => x.std && !io.uses(x.d)); if (!pad || io.waiting || io.calibrating) return o;
    const ax = (i) => { const v = pad.raw[i] || 0; return Math.abs(v) < 0.12 ? 0 : (v - Math.sign(v) * 0.12) / 0.88; };
    Object.assign(o, {ped: ax(0), climb: -ax(1), lat: ax(2), lon: -ax(3)});
    const b = pad.down[0] ? 1 : 0; if (b && !padBtn) api.power(); padBtn = b;
    if (b || o.ped || o.climb || o.lat || o.lon) onInput();
    return o;
  }
  // joystick, throttle, pedals. other: something else is moving the collective right now
  function hardware(dt, other) {
    const o = io.out; if (o.moved) onInput();
    if (o.coll === null) letGo(); else {
      const d = o.coll - s.coll; if (!lv.seen) Object.assign(lv, {seen: true, at: o.coll, d});
      const low = s.ground && s.om < F.om0 * 0.9; // no collective on the ground before the rotor is up to speed
      if (other || (low && o.coll > 3)) { lv.on = false; lv.at = o.coll; } else if (!lv.on && Math.abs(o.coll - lv.at) > 1 && (Math.abs(d) < 3 || Math.abs(lv.d) < 3 || d * lv.d < 0)) lv.on = true;
      if (low && o.coll <= 3) lv.on = true;
      lv.d = d;
    }
    // stopping the engines or leaving in mid-air takes a held button
    const air = !s.ground; for (const k of ['power', 'assist', 'reset', 'cam']) {
      const t = o.btn[k]; const need = air && (k === 'reset' || (k === 'power' && c.power)) ? 0.8 : 0;
      if (!t) { if (fired[k] === false) say(k === 'reset' ? 'Hold the button to go back to the pad' : 'Hold the button to stop the engines'); delete fired[k]; } else if (!fired[k]) { fired[k] = t > need; if (fired[k]) ({power: api.power, assist: () => api.assist(!c.assist), reset: api.reset, cam: camera})[k](); }
    }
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
    const t = io.news ? io.news.t + (io.news.lever && !s.ground ? '. The collective stays where it is' : '') : tip ? tip.t : off && Math.abs(o.coll - s.coll) > 3 ? (s.ground ? 'Pull the throttle back to take the collective' : `Move the throttle to ${n0(s.coll)}% to take the collective`) : o.centre ? 'Centre the pedals to use them' : !c.power && !s.ground ? (c.assist && !lv.on ? 'Engines off. Assist glides and lands: you steer' : 'Engines off. Collective down, then flare near the ground') : '';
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
  $('#f-power').addEventListener('click', () => api.power()); $('#f-assist').addEventListener('click', () => api.assist(true)); $('#f-raw').addEventListener('click', () => api.assist(false));
  for (const id of ['#f-reset', '#f-again']) $(id).addEventListener('click', () => api.reset());
  addEventListener('blur', () => api.release());
  return api;
}
