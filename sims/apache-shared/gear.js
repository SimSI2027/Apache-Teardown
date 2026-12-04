// The landing gear: an air spring and a damper in each leg, in line with its tyre. Pure functions, SI units, no three.js.
// Layout, tyre, stroke, pressures and drop tests of the YAH-64 gear: [USARTL] (docs/SPEC.md section 9). The ride height, and how far the
// D-model's wheels hang in flight, are measured off photos. Anything marked approx. is not a published number.
import {K} from './model.js';

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const BASE = 10.59; // m, wheelbase [VP-A]
export const HANG = 0.13; // m the tyres hang below the standing aircraft's ground line in flight [photo]
const leg = (o) => { // air spring: F0 (1 - x / gas)^-n. Its preload follows from the load it stands under.
  const l = {n: 1.1, m: 1.2, back: 1, ...o, xs: HANG - o.ds}; l.f0 = l.load * (1 - l.xs / l.gas) ** l.n; l.kt = l.load / l.ds ** l.m; return l;
};
const main = {r: 0.325, ds: 0.051, flat: 0.152, travel: 0.125, gas: 0.135, c1: 10000, c2: 6000, back: 2.5, ct: 16000, // loaded radius 10.8 in and flat radius 6.8 in [USARTL]; travel, gas and damping approx.: the published 10 ft/s limit landing uses the whole stroke
  pivot: [2.95, 1.05], axle: [3.82, 0.274], top: [2.95, 1.73], lug: [3.524, 0.632], load: (K.weight * (9.5 / BASE)) / 2};
const tail = {r: 0.195, ds: 0.025, flat: 0.08, travel: 0.13, gas: 0.14, c1: 5000, c2: 3000, back: 2.5, ct: 9000, // approx.
  pivot: [13.72, 0.66], axle: [14.46, 0.17], top: [13.8, 1.1], lug: [14.27, 0.57], load: K.weight * (1.09 / BASE)};
export const LEGS = [leg(main), leg(main), leg(tail)]; // right, left, tail

/** Force of the air spring at axle travel x (0 = fully extended), of the damper at speed w, and of the tyre squashed by d. N. */
export const gasForce = (l, x) => l.f0 * (1 - Math.min(x, l.gas * 0.995) / l.gas) ** -l.n;
export const oilForce = (l, w) => (l.c1 * w + l.c2 * w * Math.abs(w)) * (w < 0 ? l.back : 1); // back: the valve that slows the rebound
export const tyreForce = (l, d) => (d <= 0 ? 0 : l.kt * d ** l.m + (d > l.flat ? 6e6 * (d - l.flat) : 0));

/** One leg over dt. c: how far the hanging wheel would be under the ground, cv: how fast that grows, x: the axle's travel so far.
 *  The wheel weighs next to nothing, so the tyre pushes exactly as hard as the strut. */
export function press(l, c, cv, x, dt) {
  let a = -x / dt; let b = (l.travel - x) / dt; let w = 0;
  const tyre = (w) => { const d = c - x - w * dt; return d <= 0 ? 0 : Math.max(0, tyreForce(l, d) + l.ct * (cv - w)); };
  const g = (w) => gasForce(l, x + w * dt) + oilForce(l, w) - tyre(w);
  if (g(a) >= 0) w = a; else if (g(b) <= 0) w = b; else { for (let i = 0; i < 30; i++) { w = (a + b) / 2; if (g(w) > 0) b = w; else a = w; } }
  const x1 = clamp(x + w * dt, 0, l.travel); return {x: x1, d: Math.max(0, c - x1), f: tyre(w), w};
}

/** Standing still with `share` of its normal load on the leg: axle travel and tyre squash. */
export function stand(l, share) {
  const f = l.load * Math.max(0, share); const x = f <= l.f0 ? 0 : Math.min(l.travel, l.gas * (1 - (f / l.f0) ** (-1 / l.n)));
  return {x, d: (f / l.kt) ** (1 / l.m)};
}
/** The whole gear standing with `share` of the weight on it: how far the body rises, and every leg. */
export function rest(share) {
  const q = stand(LEGS[0], share); const t = stand(LEGS[2], share); const c = q.x + q.d; const d = Math.min(t.d, c);
  return {rise: HANG - c, x: [q.x, q.x, c - d], d: [q.d, q.d, d], f: [0, 1, 2].map((i) => (share * LEGS[i].load) / K.weight)};
}

/** Where the leg stands at axle travel x: how far its arm turns from the drawn pose (rad, about z), and the strut from its top mount to the arm. */
export function armOf(l, x) {
  const [px, py] = l.pivot; const L = Math.hypot(l.axle[0] - px, l.axle[1] - py);
  const turn = Math.asin((py - l.axle[1]) / L) - Math.asin(clamp((py - (l.r - HANG + x)) / L, -1, 1)); // drawn as it stands, fully loaded
  const at = (q) => { const c = Math.cos(turn); const s = Math.sin(turn); const u = q[0] - px; const v = q[1] - py; return [px + u * c - v * s, py + u * s + v * c]; };
  const lug = at(l.lug); const ax = at(l.axle); const d = [lug[0] - l.top[0], lug[1] - l.top[1]];
  return {turn, lug, axle: ax, length: Math.hypot(...d), lean: Math.atan2(d[1], d[0])};
}
