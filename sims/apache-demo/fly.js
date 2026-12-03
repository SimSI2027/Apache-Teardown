// Fly mode: the visitor's hands on the flight model. The controls here only write `hands`; flight.js does everything else.
import {F, KT, hands, parked, place, readout, run} from '../apache-shared/flight.js';

const clamp = (x, a = -1, b = 1) => Math.min(b, Math.max(a, x));
const n0 = (x) => Math.round(x).toLocaleString('en-US');
export const FLY_SCALE = 10; // the rotor is drawn at 1/10 speed, with a blur behind each blade
// aircraft metres; az 180 looks from behind
export const CHASE = {t: [7.2, 2.6, 0], az: 160, el: 13, d: 29, fov: 36, label: 'Chase'};

export const HUD = `<div class="fdata"><dl>
  <div><dt>Rotor</dt><dd id="f-nr"></dd></div><div><dt>Torque</dt><dd id="f-tq"></dd><i class="meter"><i id="f-mtq"></i></i></div>
  <div><dt>Collective</dt><dd id="f-coll"></dd></div><div><dt>Height</dt><dd id="f-alt"></dd></div><div><dt>Climb</dt><dd id="f-vs"></dd></div>
  <div><dt>Airspeed</dt><dd id="f-air"></dd></div><div><dt>Heading</dt><dd id="f-hdg"></dd></div>
  <div class="drift"><dt>Drift</dt><dd id="f-drift"></dd><svg viewBox="-50 -50 100 100" aria-hidden="true"><circle r="46"/><circle r="23"/><path d="M0-46V46M-46 0H46"/><path class="nose" d="M0-13L7 10H-7Z"/><line id="f-dv" x1="0" y1="0" x2="0" y2="0"/><circle id="f-dp" r="4"/></svg></div></dl></div>`;
export const CTL = `<div class="fctl">
  <div class="fbtn"><button id="f-power" aria-pressed="false">Start engines</button><button id="f-assist" aria-pressed="true">Assist</button><button id="f-raw" aria-pressed="false">Raw</button><button id="f-thermal" aria-pressed="false">Thermal</button><button id="f-reset">Back to the pad</button></div>
  <div class="lever" id="lever" role="group" aria-label="Collective lever"><i></i><b></b><span>Collective</span></div>
  <div class="sticks"><div class="pad" id="cyc" role="group" aria-label="Cyclic stick"><u></u><b></b><span>Cyclic</span></div>
  <div class="ped" id="pedals" role="group" aria-label="Pedals"><u></u><b></b><span>Pedals</span></div></div></div>
  <div class="fwarn" id="f-warn" role="alert" hidden><b></b><button id="f-again">Back to the pad</button></div>`;
export const KEYS = `<div id="fkeys"><h2>Fly</h2><dl><dt class="desk">W, S</dt><dd class="desk">collective: up, down</dd><dt class="desk">Arrows</dt><dd class="desk">cyclic: forward, back, left, right</dd><dt class="desk">A, D</dt><dd class="desk">pedals: turn left, right</dd><dt class="desk">E</dt><dd class="desk">engines on or off</dd><dt class="desk">Q</dt><dd class="desk">Assist or Raw</dd><dt class="desk">R</dt><dd class="desk">back to the pad</dd>
  <dt class="touch">Lever, stick, pedals</dt><dd class="touch">drag and hold</dd><dt>Gamepad</dt><dd>left stick: collective, pedals. Right stick: cyclic. A: engines</dd><dt>Assist</dt><dd>holds the hover when you let go</dd><dt>Raw</dt><dd>no help at all</dd></dl></div>`;

export function makeFly({$, onInput}) {
  let s = parked(); let on = false;
  const c = hands();
  const key = {}; const drag = {}; // what the keys and the pointers ask for
  const soft = {lon: 0, lat: 0, ped: 0, climb: 0}; // keys build up and let go smoothly
  const tour = {climb: 0}; let pad = null; let padBtn = 0;
  const set = (id, t) => { const e = $(id); if (e.textContent !== t) e.textContent = t; };
  const sync = () => {
    $('#f-power').textContent = c.power ? 'Stop engines' : 'Start engines';
    for (const [id, v] of [['#f-power', c.power], ['#f-assist', c.assist], ['#f-raw', !c.assist]]) $(id).setAttribute('aria-pressed', String(!!v));
  };
  const api = {
    get on() { return on; }, get s() { return s; }, get c() { return c; }, tour,
    enter() { s = parked(); Object.assign(c, hands()); tour.climb = 0; for (const k in soft) soft[k] = 0; for (const k in key) delete key[k]; for (const k in drag) delete drag[k]; on = true; sync(); },
    leave() { on = false; },
    reset() { const p = c.power; const a = c.assist; s = p ? parked({om: F.om0, start: 1, qe: 9000}) : parked(); Object.assign(c, hands({power: p, assist: a})); sync(); },
    power() { c.power = c.power ? 0 : 1; sync(); },
    assist(v) { if (c.assist === v) return; c.assist = v; c.coll = s.coll; sync(); },
    step(dt) {
      // keyboard, pointers, gamepad and the tour all end up in the same four numbers
      const k = (a, b) => (key[a] ? 1 : 0) - (key[b] ? 1 : 0);
      const want = {climb: k('w', 's'), lon: k('arrowup', 'arrowdown'), lat: k('arrowright', 'arrowleft'), ped: k('d', 'a')};
      for (const q in soft) soft[q] += clamp(want[q] - soft[q], -dt * (want[q] ? 2.2 : 4), dt * (want[q] ? 2.2 : 4));
      const g = padRead();
      const gain = c.assist ? 1 : 0.35; // Raw: small movements, as with a real stick
      c.lon = clamp((drag.lon ?? 0) * (c.assist ? 1 : 0.5) + soft.lon * gain + g.lon * (c.assist ? 1 : 0.5)); c.lat = clamp((drag.lat ?? 0) * (c.assist ? 1 : 0.5) + soft.lat * gain + g.lat * (c.assist ? 1 : 0.5)); c.ped = clamp((drag.ped ?? 0) + soft.ped * (c.assist ? 1 : 0.6) + g.ped);
      const lever = soft.climb + g.climb + tour.climb;
      if (c.assist) c.climb = clamp(lever + (drag.coll === undefined ? 0 : (drag.coll - s.coll) / 12)); else c.coll = clamp(drag.coll ?? c.coll + lever * 26 * dt, 0, 100);
      s = run(s, c, dt);
      return s;
    },
    place: () => place(s), read: () => readout(s),
    draw(m) {
      set('#f-nr', `${n0(m.nr)}%`); set('#f-tq', `${n0(m.torque)}% approx.`); set('#f-coll', `${n0(m.coll)}%`); set('#f-alt', `${n0(m.agl / 0.3048)} ft`);
      set('#f-vs', `${n0(Math.round((m.climb * 196.85) / 10) * 10).replace('-0', '0')} ft/min`); set('#f-air', `${n0(m.air / KT)} kt`); set('#f-hdg', `${String(n0(m.heading) % 360).padStart(3, '0')}°`);
      $('#f-mtq').style.width = `${clamp(m.torque / 100, 0, 1) * 100}%`; $('#f-tq').classList.toggle('over', m.torque > 100.5);
      const v = Math.hypot(...m.drift); const L = v < 0.02 ? 0 : 46 * Math.min(1, Math.sqrt(v / 15)); const x = v ? (m.drift[1] / v) * L : 0; const y = v ? (-m.drift[0] / v) * L : 0;
      $('#f-dv').setAttribute('x2', x); $('#f-dv').setAttribute('y2', y); $('#f-dp').setAttribute('cx', x); $('#f-dp').setAttribute('cy', y); set('#f-drift', `${v.toFixed(v < 9.95 ? 1 : 0)} m/s`);
      const lv = $('#lever'); lv.style.setProperty('--v', s.coll / 100);
      const cy = $('#cyc'); cy.style.setProperty('--x', c.lat); cy.style.setProperty('--y', -c.lon); cy.style.setProperty('--ax', clamp(s.lat)); cy.style.setProperty('--ay', -clamp(s.lon));
      const pe = $('#pedals'); pe.style.setProperty('--x', c.ped); pe.style.setProperty('--ax', clamp(s.pdl));
      const w = m.stop || m.warn; const el = $('#f-warn'); el.hidden = !w; if (w) { set('#f-warn b', w); $('#f-again').hidden = !(m.stop || m.warn === 'Hard landing'); }
    },
    /** True when the key belongs to Fly mode. */
    key(e, down) {
      const k = e.key.toLowerCase(); if (e.ctrlKey || e.metaKey || e.altKey) return false;
      if (['w', 's', 'a', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) { key[k] = down; e.preventDefault(); return true; }
      if (!down || e.repeat) return false;
      if (k === 'e') api.power(); else if (k === 'q') api.assist(!c.assist); else if (k === 'r') api.reset(); else return false;
      return true;
    },
    release() { for (const k in key) delete key[k]; for (const k in drag) delete drag[k]; },
  };
  // any pad that is plugged in and moved. Standard layout, dead zone 0.12.
  function padRead() {
    const o = {lon: 0, lat: 0, ped: 0, climb: 0};
    const list = navigator.getGamepads ? [...navigator.getGamepads()].filter((p) => p && p.connected) : []; pad = list.find((p) => p.mapping === 'standard') || list[0]; if (!pad) return o;
    const ax = (i) => { const v = pad.axes[i] || 0; return Math.abs(v) < 0.12 ? 0 : (v - Math.sign(v) * 0.12) / 0.88; };
    Object.assign(o, {ped: ax(0), climb: -ax(1), lat: ax(2), lon: -ax(3)});
    const b = pad.buttons[0]?.pressed ? 1 : 0; if (b && !padBtn) api.power(); padBtn = b;
    if (b || o.ped || o.climb || o.lat || o.lon) onInput();
    return o;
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
