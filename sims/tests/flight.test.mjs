// node sims/tests/flight.test.mjs [trace.csv] : flies the model with no page. Scripted flight in Assist, then physics checks against published numbers.
import fs from 'node:fs';
import {HP, K} from '../apache-shared/model.js';
import {F, KT, hands, parked, readout, run, step} from '../apache-shared/flight.js';
let bad = 0; const D = Math.PI / 180;
const ok = (n, c, x) => { if (!c) bad++; console.log(`${c ? 'ok  ' : 'FAIL'} ${n}: ${x}`); };
const f1 = (x, d = 1) => x.toFixed(d);
const trace = ['t,phase,nr,torque,coll,agl_ft,climb_fpm,air_kt,heading,north_m,east_m,pitch,roll,pedal'];
let s = parked(); const c = hands({power: 1}); let phase = '';
const DT = 1 / 120;
const fly = (sec, name, fn) => { phase = name; const n = Math.round(sec / DT); for (let i = 0; i < n; i++) { const stop = fn?.(s, i * DT); if (stop) return i * DT; s = step(s, c, DT); const r = readout(s); if (Math.round(s.t / DT) % 60 === 0) trace.push([s.t, phase, r.nr, r.torque, r.coll, r.agl / 0.3048, r.climb * 196.85, r.air / KT, r.heading, s.n, s.e, s.th / D, s.ph / D, s.pdl].map((x) => (typeof x === 'number' ? x.toFixed(2) : x)).join(',')); } return null; };

console.log('--- scripted flight, Assist, wind on');
const t99 = fly(60, 'spool-up', (q) => q.om > F.om0 * 0.99);
// constant torque against drag that grows with speed squared: t = J / sqrt(Q k) x atanh(om sqrt(k / Q))
const k = (K.rho * Math.PI * K.R ** 5 * 1.16e-4); const Q = F.startTorque - 150; const expect = (F.J / Math.sqrt(Q * k)) * Math.atanh(F.om0 * 0.99 * Math.sqrt(k / Q));
ok('spool-up to 99%, against the closed-form answer', t99 && Math.abs(t99 / expect - 1) < 0.12, `${f1(t99 ?? -1)} s, expected ${f1(expect)} s`);
ok('still on its wheels', s.ground === 1 && Math.hypot(s.n, s.e) < 0.1, `${f1(Math.hypot(s.n, s.e) * 100)} cm moved`);
fly(5, 'settle');
ok('Nr held at 100%', Math.abs(readout(s).nr - 100) < 1, `${f1(readout(s).nr)}%`);
const up = fly(25, 'lift', (q) => { c.climb = 1; return q.agl > 2.3; });
c.climb = 0; fly(4, 'level off');
let box = {n0: 9e9, n1: -9e9, e0: 9e9, e1: -9e9, h0: 9e9, h1: -9e9, p: 0}; const psi0 = s.psi; let sum = 0; let cnt = 0; let pw = 0;
fly(15, 'hover hold', (q) => { box = {n0: Math.min(box.n0, q.n), n1: Math.max(box.n1, q.n), e0: Math.min(box.e0, q.e), e1: Math.max(box.e1, q.e), h0: Math.min(box.h0, q.agl), h1: Math.max(box.h1, q.agl), p: Math.max(box.p, Math.abs(q.psi - psi0))}; sum += q.coll; pw += q.power / HP; cnt++; });
const hov = {coll: sum / cnt, power: pw / cnt, th: s.th / D, ph: s.ph / D};
ok('lift to a 10 ft hover', up !== null && box.h0 > 2.2 && box.h1 < 4, `in ${f1(up ?? -1)} s, then ${f1(box.h0 / 0.3048)} to ${f1(box.h1 / 0.3048)} ft`);
ok('15 s hold, drift inside 1.5 m', box.n1 - box.n0 < 1.5 && box.e1 - box.e0 < 1.5, `${f1(box.n1 - box.n0, 2)} x ${f1(box.e1 - box.e0, 2)} m, heading within ${f1(box.p / D)}°`);
ok('hover collective in ground effect is under the 63% of free air', hov.coll < 63 && hov.coll > 50, `${f1(hov.coll)}%`);
ok('hover attitude near the flight data (5.5° nose up, 2.2° left)', Math.abs(hov.th - 5.5) < 2 && hov.ph < 0 && hov.ph > -5.5, `${f1(hov.th)}° pitch, ${f1(hov.ph)}° roll`);
let turned = 0; let last = s.psi; const p0 = [s.n, s.e]; let away = 0;
const tt = fly(40, 'pedal turn', (q) => { let d = q.psi - last; d = Math.atan2(Math.sin(d), Math.cos(d)); turned += d; last = q.psi; away = Math.max(away, Math.hypot(q.n - p0[0], q.e - p0[1])); c.ped = turned > 325 * D ? 0.35 : 1; return turned >= 358 * D; });
c.ped = 0; fly(4, 'turn end', (q) => { let d = q.psi - last; d = Math.atan2(Math.sin(d), Math.cos(d)); turned += d; last = q.psi; });
ok('360° pedal turn over the spot', tt && Math.abs(turned / D - 360) < 12 && away < 3, `${f1(turned / D)}° in ${f1(tt ?? -1)} s, ${f1(away)} m off the spot`);
c.climb = 0.8; fly(6, 'climb away'); c.climb = 0;
c.lon = 0.89; let lowest = 9e9; fly(45, 'to 60 kt', (q) => { lowest = Math.min(lowest, q.agl); return q.va > 60 * KT; });
const t60 = s.va / KT; fly(12, 'cruise'); const cr = {coll: s.coll, th: s.th / D, power: s.power / HP, kt: s.va / KT};
ok('forward flight to 60 kt', t60 >= 59.9 && lowest > 3, `${f1(cr.kt)} kt, lowest ${f1(lowest)} m`);
ok('translational lift: less collective than the hover, as in the flight data (about 45% at 60 kt)', cr.coll < hov.coll && Math.abs(cr.coll - 45) < 8, `${f1(cr.coll)}%, nose ${f1(cr.th)}° at ${f1(cr.kt)} kt, ${f1(cr.power, 0)} hp`);
const hc = s.psi; fly(6, 'straight'); ok('holds its heading in the cruise', Math.abs(s.psi - hc) < 3 * D, `${f1((s.psi - hc) / D)}° in 6 s`);
const h0 = s.psi; c.lat = 0.7; fly(6, 'banked turn'); const bank = s.ph / D; c.lat = 0; fly(3, 'roll out'); let dh = (s.psi - h0) / D; dh = ((dh % 360) + 360) % 360;
ok('a banked turn brings the nose round', dh > 20 && dh < 180 && bank > 8, `${f1(dh)}° of heading, ${f1(bank)}° bank`);
c.lon = 0; fly(60, 'slow down', (q) => Math.hypot(q.vn, q.ve) < 0.8); fly(5, 'hover again');
ok('slows to a hover', Math.hypot(s.vn, s.ve) < 1, `${f1(Math.hypot(s.vn, s.ve), 2)} m/s`);
let sink = 0; fly(60, 'landing', (q) => { c.climb = -1; if (!q.ground) sink = q.vh; return q.ground && q.light > 0.9; }); fly(4, 'down');
ok('landing', s.ground && !s.stop && !s.warn && s.coll < 3, `touchdown at ${f1(-sink, 2)} m/s (${f1(-sink * 196.85, 0)} ft/min), collective ${f1(s.coll)}%`);
c.climb = 0; c.power = 0; const td = fly(120, 'shut down', (q) => q.om < 0.01); ok('rotor stops', td !== null, `${f1(td ?? -1)} s`);
const all = s;

console.log('--- physics, Raw');
const free = {...hands({assist: false, power: 1, wind: 0})};
// free air, high up, held by hand at the attitude and speed wanted: find the collective that carries the weight
const trim = (kt, high) => { let lo = 0; let hi = 100; let x; for (let i = 0; i < 26; i++) { const mid = (lo + hi) / 2; x = parked({om: F.om0, start: 1, h: high, vn: kt * KT, ground: 0, agl: high, coll: mid, collL: mid, th: kt ? 0 : F.attHover, lam: 0.05}); const cc = {...free, coll: mid}; for (let j = 0; j < 240; j++) { const y = step(x, cc, DT); x = {...y, n: 0, e: 0, h: high, vn: kt * KT, ve: 0, vh: 0, th: kt ? F.attHover - 3.6 * D : F.attHover, ph: 0, psi: 0, p: 0, q: 0, r: 0, tf: 0, tr: 0}; } if (x.thrust > K.weight) hi = mid; else lo = mid; } return x; };
const h = trim(0, 300); const ige = trim(0, 1.6 + 3.05); const v60 = trim(60, 300); const v20 = trim(20, 300);
ok('hover collective in free air, flight data 63%', Math.abs(h.coll - 63) < 2, `${f1(h.coll)}%`);
ok('hover power, flight data fit 1,970 hp', Math.abs((h.mq * F.om0) / HP / 1970 - 1) < 0.03, `${f1((h.mq * F.om0) / HP, 0)} hp`);
ok('ground effect at 10 ft saves power', ige.mq < h.mq * 0.97, `${f1((1 - ige.mq / h.mq) * 100)}% less torque`);
ok('collective at 60 kt, flight data about 45%', Math.abs(v60.coll - 45) < 5, `${f1(v60.coll)}% (20 kt: ${f1(v20.coll)}%, flight data about 57%)`);
// yaw with the pedals in the middle: the rotor's torque turns the nose right
{ let x = {...h}; for (let i = 0; i < 240; i++) x = {...step(x, {...free, coll: h.coll, ped: 0}, DT), n: 0, e: 0, h: 300, vn: 0, ve: 0, vh: 0, th: F.attHover, ph: 0, p: 0, q: 0}; const want = (0.4943 * 0.54 / 0.2702) * (1 - Math.exp(-0.2702 * 2)); ok('hover with the pedals centred: the nose swings right', x.r > 0.1 && Math.abs(x.r / want - 1) < 0.25, `${f1(x.r / D)}°/s after 2 s, the flight derivatives give ${f1(want / D)}°/s`); }
{ let x = {...h}; for (let i = 0; i < 240; i++) x = {...step(x, {...free, coll: h.coll, ped: F.pedalHover / F.pedalIn}, DT), n: 0, e: 0, h: 300, vn: 0, ve: 0, vh: 0, th: F.attHover, ph: 0, p: 0, q: 0}; ok('hover with the pedal at the published trim: no swing', Math.abs(x.r / D) < 3, `${f1(x.r / D)}°/s after 2 s`); }
{ let x = parked({om: F.om0, start: 1, h: 300, ground: 0, agl: 300, coll: h.coll, collL: h.coll, th: F.attHover, lam: 0.057, qe: h.mq}); let low = 1; for (let i = 0; i < 480; i++) { x = {...step(x, {...free, coll: 100}, DT), th: F.attHover, ph: 0, p: 0, q: 0, r: 0}; low = Math.min(low, x.om / F.om0); } ok('full collective: the engines run out and the rotor droops', low < 0.95 && low > 0.5, `down to ${f1(low * 100)}%`); }
{ let x = parked({om: F.om0 * 0.8, start: 0}); const cc = {...free, power: 1, coll: 100}; let high = 0; for (let i = 0; i < 240; i++) { x = step(x, cc, DT); if (x.om / F.om0 < 0.9) high = Math.max(high, x.agl); } ok('no lift below 90% rotor speed', high < 0.01, `${f1(high, 3)} m`); }
{ let x = parked({om: F.om0, start: 0, h: 300, vn: 25, ground: 0, agl: 300, coll: 25, collL: 25, th: 3 * D, lam: 0.02}); for (let i = 0; i < 1200; i++) x = {...step(x, {...free, power: 0, coll: 22}, DT), th: 4 * D, ph: 0, p: 0, q: 0, r: 0, psi: 0, vn: 25, ve: 0, h: 300}; ok('engines off at 50 kt: the air keeps the rotor turning', x.om / F.om0 > 0.7, `${f1((x.om / F.om0) * 100)}% after 10 s, sinking ${f1(-x.vh)} m/s`); }
{ let x = {...h, ph: -3 * D}; const as = {...x, sas: {...h.sas, hold: [0, 0], ic: h.coll}}; let y = as; const cc = {...free, wind: 1, coll: h.coll, ped: F.pedalHover / F.pedalIn}; const ca = hands({power: 1}); for (let i = 0; i < 960; i++) { x = step(x, cc, DT); y = step(y, ca, DT); } const dx = Math.hypot(x.n, x.e); const dy = Math.hypot(y.n, y.e); ok('hands off for 8 s: Raw wanders away, Assist stays', dx > 4 && dx < 60 && dy < 3 && !y.stop, `${f1(dx)} m against ${f1(dy)} m`); }
{ const a = JSON.stringify(run(h, hands({climb: 1}), 0.1)); const b = JSON.stringify(run(h, hands({climb: 1}), 0.1)); ok('same inputs, same result', a === b, 'pure'); }
// the nose attitude at 60 kt, flown on its own: Assist with the stick that holds about 60 kt, wind on, averaged over the 6 s windows where the speed is within 2 kt of 60
{ let x = parked(); const cc = hands({power: 1}); const go = (sec, fn) => { for (let i = 0, n = Math.round(sec / DT); i < n; i++) { if (fn?.(x)) return; x = step(x, cc, DT); } };
  go(60, (q) => q.om > F.om0 * 0.99); go(5); cc.climb = 1; go(25, (q) => q.agl > 2.3); cc.climb = 0; go(19); cc.climb = 0.8; go(6); cc.climb = 0; cc.lon = 0.82; go(45, (q) => q.va > 60 * KT);
  let sum = 0; let n = 0; let kt = 0; for (let i = 0; i < 18 * 120; i++) { x = step(x, cc, DT); if (Math.abs(x.va / KT - 60) < 2) { sum += x.th / D; kt += x.va / KT; n++; } }
  const nose = sum / Math.max(1, n); ok('nose attitude at 60 kt, flight data 1.9° nose up', n > 600 && Math.abs(nose - 1.9) < 0.5, `${f1(nose)}° at ${f1(kt / Math.max(1, n))} kt`); }
if (process.argv[2]) fs.writeFileSync(process.argv[2], trace.join('\n'));
void all; console.log(bad ? `${bad} FAILED` : 'all pass'); process.exit(bad ? 1 : 0);
