// node sims/tests/feel.mjs : a simulated pilot hovers in Raw with ED's devices, for a range of cyclic curves. Real input code, real flight model, no page.
// The pilot has learnt each mode: Raw by hand, Damped by attitude with a firmer stick (PILOT). The pilot sees everything 0.2 s late, the hand takes 0.12 s and trembles by 1% of the travel. Out: how much the aircraft twitches, how much the hand works.
import {F, KT, hands, parked, run} from '../apache-shared/flight.js'; import {makeInputs} from '../apache-demo/hotas.js'; import {DEV} from './rig.mjs';
const D = Math.PI / 180; const clamp = (x, a = -1, b = 1) => Math.min(b, Math.max(a, x)); const DT = 1 / 60;
let seed = 1; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }; const gauss = () => Math.sqrt(-2 * Math.log(rnd() + 1e-9)) * Math.cos(2 * Math.PI * rnd());
const pads = ['stick', 'throttle', 'pedals'].map((n, i) => ({index: i, id: DEV[n].id, connected: true, mapping: '', axes: [...DEV[n].rest], buttons: Array.from({length: DEV[n].buttons}, () => ({pressed: false}))}));
Object.defineProperty(globalThis, 'navigator', {value: {getGamepads: () => pads}, configurable: true});
export function hover(tune = {}, {sec = 90, tremor = 0.01, raw = 1, damp = false, kl = 1.56, kp = 1, kv = 0.09, kx = 0.277, ka = 1, kr = 1} = {}) {
  seed = 7; const io = makeInputs(); for (const k in tune) io.set(k, tune[k]);
  let s = parked({om: F.om0, start: 1, h: 8, ground: 0, agl: 6.3, coll: 61, collL: 61, th: F.attHover, lam: 0.055, qe: 40000, ped: F.pedalHover / F.pedalIn}); const c = hands({power: 1, assist: false, damp, coll: 61}); s = {...s, qe: 64000};
  const hist = []; const hand = {lon: 0, lat: 0, ped: F.pedalHover / F.pedalIn, coll: 0.6}; const shake = {lon: 0, lat: 0}; let iu = 0; let iv = 0; let ih = 0; let ir = 0; const m = {n: 0, rate: 0, pos: 0, work: 0, h: 0, yaw: 0, worst: 0};
  // what the hand has to do for a wanted output: the pilot has learnt the curve
  const inv = (k, y) => { const t = io.tune(k); let v = Math.abs(y); let x = v; for (let i = 0; i < 20; i++) x -= ((1 - t.curve) * x + t.curve * x ** 3 - v) / (1 - t.curve + 3 * t.curve * x * x); return y === 0 ? 0 : Math.sign(y) * (t.dz + x * (1 - t.dz)); };
  for (let i = 0; i < sec / DT; i++) {
    hist.push(s); const q = hist[Math.max(0, i - 12)]; const cs = Math.cos(q.psi); const sn = Math.sin(q.psi); const u = q.vn * cs + q.ve * sn; const v = -q.vn * sn + q.ve * cs; const x = -(q.n * cs + q.e * sn); const y = -(-q.n * sn + q.e * cs);
    iu = clamp(iu + (clamp(0.25 * x, -1, 1) - u) * 0.012 * DT, -0.06, 0.06); iv = clamp(iv + (clamp(0.25 * y, -1, 1) - v) * 0.012 * DT, -0.06, 0.06);
    const th = F.attHover - clamp(kv * (clamp(0.2 * x, -1.2, 1.2) - u) + iu, -0.12, 0.12); const ph = -2.5 * D + clamp(kv * (clamp(0.2 * y, -1.2, 1.2) - v) + iv, -0.12, 0.12);
    const want = {lon: clamp(-(1.1 * ka * (th - q.th) - 1.5 * kr * q.q)), lat: clamp((0.5 * (ph - q.ph) - 0.32 * kp * q.p) * 0.75 * kl - kx * q.q)};
    ih = clamp(ih + (6.3 - q.agl) * 0.6 * DT, -12, 12); ir = clamp(ir - q.psi * 0.1 * DT, -0.4, 0.4); const coll = 61 + clamp(2.2 * (6.3 - q.agl) - 5 * q.vh, -15, 15) + ih; const ped = F.pedalHover / F.pedalIn + clamp(-0.5 * q.psi - 0.7 * q.r, -0.6, 0.6) + ir;
    for (const k of ['lon', 'lat']) { const a = inv(k, want[k] / raw); shake[k] += (-shake[k] * 6 + gauss() * tremor * 3.46 / Math.sqrt(DT)) * DT; const b = hand[k]; hand[k] += (a - hand[k]) * (1 - Math.exp(-DT / 0.12)); m.work += Math.abs(hand[k] - b); }
    hand.ped += (inv('ped', ped) - hand.ped) * (1 - Math.exp(-DT / 0.12)); hand.coll += (0.5 + 0.5 * inv0(io.tune('coll'), coll / 50 - 1) - hand.coll) * (1 - Math.exp(-DT / 0.12));
    pads[0].axes[0] = clamp(hand.lat + shake.lat); pads[0].axes[1] = clamp(-(hand.lon + shake.lon)); pads[1].axes[2] = clamp(1 - 2 * hand.coll); pads[2].axes[2] = clamp(hand.ped + gauss() * 0.005);
    const o = io.poll(DT); if (i === 0) F0(io); if (i > 2) Object.assign(c, {lon: o.lon * raw, lat: o.lat * raw, ped: o.ped, coll: o.coll}); s = run(s, c, DT); if (s.stop) return {stop: s.stop, t: i * DT};
    if (i * DT > 30) { m.n++; m.rate += s.p * s.p + s.q * s.q; m.pos += s.n * s.n + s.e * s.e; m.h += (s.agl - 6.3) ** 2; m.yaw += s.psi ** 2; m.worst = Math.max(m.worst, Math.hypot(s.n, s.e)); }
  }
  return {rate: Math.sqrt(m.rate / m.n) / D, pos: Math.sqrt(m.pos / m.n), worst: m.worst, h: Math.sqrt(m.h / m.n), yaw: Math.sqrt(m.yaw / m.n) / D, work: m.work / sec};
}
const PILOT = {Raw: {kl: 2, kv: 0.07}, Damped: {damp: true, ka: 1.5, kr: 0.5, kl: 3, kp: 0.5, kv: 0.07}};
const F0 = (io) => { for (const k of ['lat', 'lon', 'ped']) if (io.val(k)) io.val(k).armed = true; }; // feet already on the pedals
function inv0(t, y) { let x = y; for (let i = 0; i < 20; i++) x -= ((1 - t.curve) * x + t.curve * x ** 3 - y) / (1 - t.curve + 3 * t.curve * x * x); return (t.dz + (0.5 + 0.5 * x) * (1 - 2 * t.dz)) * 2 - 1; }
const f = (x, d = 2) => (x === undefined ? '-' : x.toFixed(d));
if (process.argv[1].endsWith('feel.mjs')) {
  console.log('roll and pitch rate, deg/s / metres off the spot. Columns: how much the hand trembles');
  for (const n in PILOT) for (const [curve, dz] of [[0, 0.01], [0.2, 0.01], [0.4, 0.01], [0.6, 0.01], [0.4, 0.06]]) { const t = {lat: {curve, dz}, lon: {curve, dz}}; console.log(`${n.padEnd(6)} curve ${f(curve, 1)} dead zone ${f(dz)}  ${[0.01, 0.02, 0.04, 0.08].map((tremor) => { const r = hover(t, {...PILOT[n], tremor}); return `${tremor * 100}%: ${r.stop || `${f(r.rate, 1)} / ${f(r.pos, 1)} m`}`; }).join('   ')}`); }
}
