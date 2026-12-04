// node sims/tests/regress.mjs [--record] : flies the same scripts as the recorded baseline (docs/baseline/flight.json) and compares every sample.
// Air: the aircraft never touches the ground, so the numbers have to be the same. Ground: the wheels are in it, so only the marks in LIMITS count.
import fs from 'node:fs';
import {F, KT, flyingState, hands, parked, readout, step} from '../apache-shared/flight.js';
const FILE = 'docs/baseline/flight.json'; const DT = 1 / 120; const D = Math.PI / 180;
const COLS = {nr: [(s) => (s.om / F.om0) * 100, 0.5], torque: [(s) => s.torque, 1.5], coll: [(s) => s.coll, 1], thrust: [(s) => s.thrust / 65240, 0.02], h: [(s) => s.h, 0.15], n: [(s) => s.n, 0.3], e: [(s) => s.e, 0.3], air: [(s) => s.va / KT, 0.5], climb: [(s) => s.vh, 0.1], pitch: [(s) => s.th / D, 0.3], roll: [(s) => s.ph / D, 0.3], head: [(s) => s.psi / D, 0.6], q: [(s) => s.q / D, 0.3], p: [(s) => s.p / D, 0.3], vrs: [(s) => s.vrs, 0.02], ped: [(s) => s.pdl, 0.01], lon: [(s) => s.lon, 0.01], lat: [(s) => s.lat, 0.01]};
const ROWS = Object.keys(COLS);
/** Fly f(hands, state, t) from a state; stop when it returns true. Sampled every half second. */
const go = (from, sec, f, o = {}) => {
  let s = from; const c = hands({power: 1, ...o}); const T = []; const m = {};
  for (let i = 0, n = Math.round(sec / DT); i <= n; i++) { const t = i * DT; if (f?.(c, s, t, m) === true) break; if (i % 60 === 0) T.push(ROWS.map((k) => +COLS[k][0](s).toFixed(5))); s = step(s, c, DT); if (!s.ground) m.ever = 1; }
  return {s, T, m};
};
const ready = () => parked({om: F.om0, start: 1, qe: 9000, ng: 0.71});
const still = (q) => q.stop || (q.ground && Math.hypot(q.vn, q.ve) < 0.2);
const AIR = {
  hover: () => go(flyingState({agl: 3.05}), 25),
  'hover, Raw': () => go(flyingState({agl: 60}), 5, (c, s) => { c.coll = 62; c.ped = F.pedalHover / F.pedalIn; }, {assist: false}),
  'pedal turn': () => go(flyingState({agl: 5}), 18, (c, s, t) => { c.ped = t > 1 && t < 12 ? 1 : 0; }),
  'forward flight': () => go(flyingState({agl: 25}), 60, (c, s, t) => { c.lon = t > 1 && t < 38 ? 0.89 : 0; c.lat = t > 26 && t < 32 ? 0.7 : 0; }),
  'climb and descent': () => go(flyingState({agl: 30}), 24, (c, s, t) => { c.climb = t < 6 ? 1 : t > 12 && t < 18 ? -1 : 0; }),
  'stick steps, Raw': () => go(flyingState({agl: 200}), 6, (c, s, t) => { c.coll = 62; c.ped = F.pedalHover / F.pedalIn; c.lon = t > 0.5 && t < 1 ? 0.2 : 0; c.lat = t > 2 && t < 2.4 ? 0.15 : 0; }, {assist: false, wind: 0}),
  'stick steps, Damped': () => go(flyingState({agl: 200}), 8, (c, s, t) => { c.coll = 62; c.ped = F.pedalHover / F.pedalIn; c.lon = t > 0.5 && t < 1.2 ? 0.2 : 0; c.lat = t > 2.5 && t < 3 ? 0.15 : 0; }, {assist: false, damp: true, wind: 0}),
  'lever in Assist': () => go(flyingState({agl: 60}), 14, (c, s, t) => { c.lever = t < 4 ? 62 : t < 9 ? 70 : 62; }),
  'autorotation, the glide': () => go(flyingState({agl: 400, vn: 36, coll: 48, collL: 48}), 24, (c, s, t) => { c.lon = t < 2 ? 1 : 0; c.power = t < 2 ? 1 : 0; return s.agl < 60; }),
  'vortex ring, in and out': () => go(flyingState({agl: 900}), 40, (c, s, t) => { c.lever = t < 2 ? 62 : t < 18 ? 48 : 62; c.lon = t < 18 ? 0 : 1; }),
};
const GROUND = {
  'spool-up': () => { let at = 0; const r = go(parked(), 14, (c, s, t) => { if (!at && s.om > F.om0 * 0.99) at = t; }); return {...r, marks: {'s to 99%': at}}; },
  'lift-off': () => { const k = {}; const r = go(ready(), 14, (c, s, t) => { c.climb = 1; if (!k.coll && !s.ground && s.agl > 0.02) Object.assign(k, {coll: s.coll, t}); return s.agl > 2.3; }); return {...r, marks: {'collective at lift-off, %': k.coll, 's to lift-off': k.t, 's to 2.3 m': r.T.length / 2}}; },
  landing: () => { let sink = 0; let at = 0; const r = go(flyingState({agl: 3.05}), 30, (c, s, t) => { c.climb = t > 1 ? -1 : 0; if (!s.ground && !at) sink = -s.vh; if (s.ground && !at) at = t; return s.ground && s.light > 0.9; }); return {...r, marks: {'sink at touchdown, m/s': sink, 's to touchdown': at}}; },
  'autorotation, 720 ft at 70 kt': () => { const r = go(flyingState({agl: 220, vn: 36, coll: 48, collL: 48}), 90, (c, s, t) => { c.lon = t < 2 ? 1 : 0; c.power = t < 2 ? 1 : 0; return t > 3 && still(s); }, {wind: 0.5}); return {...r, marks: {'touchdown, m/s': r.s.hit, 'bank at rest, deg': Math.abs(r.s.ph / D)}}; },
  'autorotation, 1,300 ft hover': () => { const r = go(flyingState({agl: 400}), 90, (c, s, t) => { c.power = t < 2 ? 1 : 0; return t > 3 && still(s); }, {wind: 0.5}); return {...r, marks: {'touchdown, m/s': r.s.hit}}; },
};
// how far a ground mark may move. Everything before the wheels touch is an air number.
const LIMITS = {'s to 99%': 0.05, 'collective at lift-off, %': 1.5, 's to lift-off': 0.35, 's to 2.3 m': 1, 'sink at touchdown, m/s': 0.05, 's to touchdown': 0.15, 'touchdown, m/s': 0.1, 'bank at rest, deg': 1.5};
const out = {cols: ROWS, air: {}, ground: {}};
for (const k in AIR) { const r = AIR[k](); if (r.s.ground) throw new Error(`${k} touched the ground`); out.air[k] = r.T; }
for (const k in GROUND) out.ground[k] = GROUND[k]().marks;
if (process.argv.includes('--record')) { fs.mkdirSync('docs/baseline', {recursive: true}); fs.writeFileSync(FILE, JSON.stringify(out)); console.log(`recorded ${Object.keys(out.air).length} flights, ${JSON.stringify(out).length} bytes`); for (const k in out.ground) console.log(k, JSON.stringify(out.ground[k])); process.exit(0); }
const base = JSON.parse(fs.readFileSync(FILE, 'utf8')); let bad = 0;
for (const k in base.air) {
  const a = base.air[k]; const b = out.air[k]; let worst = [0, '', 0, 0]; let most = 0;
  a.forEach((row, i) => row.forEach((v, j) => { const c = ROWS[j]; const d = Math.abs((c === 'head' ? ((b[i]?.[j] - v + 540) % 360) - 180 : (b[i]?.[j] ?? 1e9) - v)); const r = d / COLS[c][1]; most = Math.max(most, d); if (r > worst[0]) worst = [r, c, d, i / 2]; }));
  const ok = worst[0] <= 1 && a.length === b.length; if (!ok) bad++; console.log(`${ok ? 'ok  ' : 'FAIL'} air, ${k}: ${most === 0 ? 'identical' : `largest difference ${worst[2].toFixed(4)} in ${worst[1]} at ${worst[3]} s (${(worst[0] * 100).toFixed(0)}% of what is allowed)`}, ${a.length} samples`);
}
for (const k in base.ground) for (const m in base.ground[k]) { const a = base.ground[k][m]; const b = out.ground[k][m]; const ok = Math.abs(a - b) <= LIMITS[m] || (/touchdown, m\/s|bank/.test(m) && b < a); if (!ok) bad++; console.log(`${ok ? 'ok  ' : 'FAIL'} ground, ${k}, ${m}: ${(+b).toFixed(3)}, baseline ${(+a).toFixed(3)} (allowed ${LIMITS[m]})`); }
console.log(bad ? `${bad} FAILED` : 'all pass'); process.exit(bad ? 1 : 0);
