// node sims/tests/gear.test.mjs : the landing gear. The published drop tests, the stroke under full weight, the collective that unloads each wheel, landings.
import {F, flyingState, hands, parked, step} from '../apache-shared/flight.js';
import {HANG, LEGS, armOf, gasForce, press, rest} from '../apache-shared/gear.js';
import {K} from '../apache-shared/model.js';
let bad = 0; const ok = (n, v, d = '') => { if (!v) bad++; console.log(`${v ? 'ok  ' : 'FAIL'} ${n}${d ? `: ${d}` : ''}`); };
const DT = 1 / 120; const near = (a, b, k) => Math.abs(a / b - 1) <= k; const mm = (v) => `${(v * 1000).toFixed(0)} mm`;

console.log('--- one leg of the YAH-64 against its published drop tests [USARTL table 9]. Damping fitted on the first, the second predicted');
{
  const load = (13950 * 4.44822 * 0.897) / 2; const gas = 0.1905 / (1 - 0.3 ** (1 / 1.1));
  const P = {...LEGS[0], load, gas, travel: 0.254, f0: 0.3 * load, kt: load / 0.051 ** 1.2, c1: 30000, c2: 30000, back: 1, ct: 0};
  const drop = (lb, fps) => { const m = lb * 0.45359; let z = 0; let v = fps * 0.3048; let x = 0; const o = {f: 0, x: 0, z: 0}; const dt = 1 / 2000; for (let t = 0; t < 0.4; t += dt) { const g = press(P, z, v, x, dt); x = g.x; v += (9.80665 - g.f / m) * dt; z += v * dt; o.f = Math.max(o.f, g.f); o.x = Math.max(o.x, x); o.z = Math.max(o.z, z); } return o; };
  const a = drop(5110, 9.1); const b = drop(5610, 10.9); const st = (x) => (x / 0.254) * 3.63;
  ok('9.1 ft/s: load', near(a.f, 21000 * 4.448, 0.06), `${(a.f / 4448).toFixed(1)} of 21.0 thousand lb`); ok('9.1 ft/s: strut stroke and body travel', near(st(a.x), 2.31, 0.08) && near(a.z, 9.9 * 0.0254, 0.04), `${st(a.x).toFixed(2)} of 2.31 in, ${(a.z / 0.0254).toFixed(2)} of 9.90 in`);
  ok('10.9 ft/s: strut stroke and body travel', near(st(b.x), 2.56, 0.08) && near(b.z, 11.75 * 0.0254, 0.08) && near(b.f, 34800 * 4.448, 0.08), `${st(b.x).toFixed(2)} of 2.56 in, ${(b.z / 0.0254).toFixed(2)} of 11.75 in; ${(b.f / 4448).toFixed(1)} of 34.8 thousand lb`);
}
console.log('--- standing, rotor stopped');
{
  let s = parked(); const c = hands({assist: false, wind: 0}); let move = 0; for (let i = 0; i < 1200; i++) { s = step(s, c, DT); move = Math.max(move, Math.abs(s.h - F.cgH), Math.abs(s.th), Math.abs(s.ph)); }
  ok('it stands where it was drawn, and stays', move < 0.0005, `moved ${(move * 1000).toFixed(2)} mm`);
  ok('struts compressed under the full weight', near(s.gear.x[0], LEGS[0].xs, 0.02) && near(s.gear.x[2], LEGS[2].xs, 0.02), `axle travel ${mm(s.gear.x[0])} main, ${mm(s.gear.x[2])} tail; tyres squashed ${mm(s.gear.d[0])} and ${mm(s.gear.d[2])}`);
  ok('the wheels carry the weight, split by the centre of gravity', near(s.light, 1, 0.001) && near(s.gear.f[0], 0.4485, 0.005) && near(s.gear.f[2], 0.103, 0.01), s.gear.f.map((f) => `${(f * 100).toFixed(1)}%`).join(' '));
  ok('standing solution agrees with the moving one', Math.abs(rest(1).rise) < 1e-6 && near(rest(1).x[0], s.gear.x[0], 0.02) && near(rest(0).rise, HANG, 1e-6));
  ok('load never drops as the leg closes', [...Array(60)].every((_, i) => gasForce(LEGS[0], ((i + 1) / 60) * LEGS[0].travel) > gasForce(LEGS[0], (i / 60) * LEGS[0].travel)));
  const a = armOf(LEGS[0], LEGS[0].xs); ok('the drawn leg is the standing leg', Math.abs(a.turn) < 1e-6 && Math.abs(a.axle[1] - 0.274) < 1e-6);
}
console.log('--- lift-off, Raw, collective raised 4% a second');
{
  let s = parked({om: F.om0, start: 1, qe: 12000, ng: 0.8}); const c = hands({power: 1, assist: false, damp: true, wind: 0}); const off = [0, 0, 0]; const rise = []; let last = 9; let jump = 0; let t = 0;
  for (; t < 40 && s.ground | t < 5; t += DT) {
    // feet and hands that keep it straight: the same corrections Assist makes
    c.coll = Math.min(100, t * 4); c.lat = -s.ph * 4 - s.p; c.lon = (s.th) * 3 + s.q; c.ped = -s.r * 4 - s.psi * 2 + F.pedalHover / F.pedalIn * 0.8 * Math.min(1, s.coll / 60);
    const h0 = s.h; s = step(s, c, DT); jump = Math.max(jump, Math.abs(s.h - h0)); s.gear.f.forEach((f, i) => { if (!off[i] && t > 1 && f < 0.002) off[i] = s.coll; }); if (Math.floor(t * 2) !== last) { last = Math.floor(t * 2); rise.push([s.coll, s.h - F.cgH, s.light]); }
  }
  console.log(`     collective, rise, weight on wheels: ${rise.filter((_, i) => i % 4 === 0).map(([c0, h, l]) => `${c0.toFixed(0)}% ${mm(h)} ${(l * 100).toFixed(0)}%`).join(', ')}`);
  ok('each wheel unloads between 45% and 66% collective', off.every((v) => v > 45 && v < 66), `right ${off[0].toFixed(1)}%, left ${off[1].toFixed(1)}%, tail ${off[2].toFixed(1)}%`);
  ok('they do not all leave together', Math.max(...off) - Math.min(...off) > 0.2, `${(Math.max(...off) - Math.min(...off)).toFixed(1)}% apart`);
  ok('the body rises smoothly on its struts', rise.every(([, h], i) => !i || h > rise[i - 1][1] - 0.003) && jump < 0.006, `fastest ${(jump / DT).toFixed(2)} m/s`);
}
console.log('--- landings, falling onto the wheels with the rotor carrying two thirds');
{
  const land = (v) => {
    let s = flyingState({agl: 0.01, vh: -v, th: 0, ph: 0, tf: -F.attHover}); const c = hands({power: 1, assist: false, damp: true, wind: 0}); const o = {x: 0, f: 0, up: 0, hit: 0, warn: '', rest: 0}; let low = 9; s = {...s, coll: 44, collL: 44, lam: 0.045};
    for (let t = 0; t < 6; t += DT) { c.coll = t < 0.1 ? 44 : 0; c.lat = -s.ph * 4 - s.p; c.lon = s.th * 2 + s.q; s = step(s, c, DT); o.x = Math.max(o.x, s.gear.x[0]); o.f = Math.max(o.f, s.gear.f[0] + s.gear.f[1]); o.hit = Math.max(o.hit, s.hit); if (s.warn === 'Hard landing') o.warn = s.warn; if (t < 1.2) low = Math.min(low, s.h - F.cgH); if (Math.abs(s.vh) > 0.02) o.rest = t; } return {...o, low, s};
  };
  const soft = land(0.6); const hard = land(3.05); const p = (o) => `axle travel ${mm(o.x)}, peak load ${o.f.toFixed(2)} x weight, body ${mm(o.low)}, still after ${o.rest.toFixed(1)} s`;
  ok('0.6 m/s: a soft compression', soft.x < 0.11 && soft.f < 1.6 && !soft.warn, p(soft)); ok('10 ft/s, the design limit: full stroke, and the warning', hard.x > 0.92 * LEGS[0].travel && hard.f > soft.f * 1.5 && hard.warn === 'Hard landing', p(hard));
  ok('both come to rest', soft.rest < 5 && hard.rest < 5 && soft.s.ground && hard.s.ground && !hard.s.stop);
}
console.log(bad ? `${bad} failed` : 'all pass'); process.exit(bad ? 1 : 0);
