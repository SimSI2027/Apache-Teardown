// The flight controls as linkages: stick and lever move the swashplate, pitch links of fixed length turn the blades, and the disc leans
// and cones with what they lift. Pedals slide the tail rotor's pitch-change spider. The stabilator follows its published schedule.
// Pure functions, metres and radians, no three.js. Sources: docs/SPEC.md section 9. Dimensions off the photos, approx.
import {K, state} from './model.js';

const D = Math.PI / 180; const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)); const lerp = (a, b, k) => a + (b - a) * k;
const smooth = (a, b, x) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };

// ---------------------------------------------------------------- main rotor. Everything from the hub's centre, in a blade's own frame:
// x towards its leading edge, y up, z outwards. A blade's angle A grows with the turn: 0 to port, 90 aft, 180 to starboard, 270 over the nose.
export const RIG = {
  hinge: 0.3, horn: [0.3, -0.06, 0.285], foot: [0.3, 0.285], star: -0.4, // flap hinge; end of the pitch horn; where the link stands on the star; the star's height with the lever down
  droop: 1.8 * D, sag: 0.48, // the stop the blades rest on, and how far their tips bend down at rest, approx.
  I: 5630 / 4, // kg m^2 per blade [TM4201], approx.
};
RIG.R = Math.hypot(...RIG.foot); RIG.ahead = Math.atan2(...RIG.foot); RIG.link = Math.hypot(RIG.horn[0] - RIG.foot[0], RIG.horn[1] - RIG.star, RIG.horn[2] - RIG.foot[1]);

/** How the blades stand: coning angle and tip bend. Lift raises them, weight lowers them, and the turning rotor pulls both straight. */
export function stance(m) {
  const om = (m.rotor / 60) * 2 * Math.PI; const S = (1.5 * RIG.I) / K.R; const up = (0.7 * K.R * Math.max(0, m.lift) * K.weight) / 4;
  return {cone: Math.max(-RIG.droop, (up - S * 9.80665) / (RIG.I * om * om + 1)), bend: -RIG.sag / (1 + (om / 5) ** 2) + 0.12 * clamp(m.lift, 0, 1.5) * smooth(10, 30, om)};
}
/** The end of the pitch horn at a blade pitch and flap angle (both up positive). */
export const hornAt = (pitch, flap) => { const [x, y, z] = RIG.horn; const c = Math.cos(pitch); const s = Math.sin(pitch); const b = Math.cos(flap); const e = Math.sin(flap); const h = x * s + y * c; const r = z - RIG.hinge; return [x * c - y * s, h * b + r * e, RIG.hinge - h * e + r * b]; };
/** The swashplate for a collective pitch and a cyclic that leans the disc by f forward and r right: its height, and its slope along x (aft) and z (port). */
export function swash(pitch, f, r, cone = 0) {
  const h = hornAt(pitch, cone); const flat = (h[0] - RIG.foot[0]) ** 2 + (h[2] - RIG.foot[1]) ** 2; const a = RIG.ahead; const k = RIG.horn[0] / RIG.R;
  return {y: h[1] - Math.sqrt(RIG.link ** 2 - flat), P: k * (f * Math.sin(a) - r * Math.cos(a)), Q: k * (f * Math.cos(a) + r * Math.sin(a))};
}
/** A point of the swashplate at angle A, radius R and height h over its middle plane, from the hub's centre: [aft, up, port]. */
export function onSwash(w, A, R, h = 0) { // the plate turns about a level axis until it has its slope
  const n = Math.hypot(w.P, w.Q); const x = R * Math.sin(A); const z = R * Math.cos(A); if (n < 1e-9) return [x, w.y + h, z];
  const t = Math.atan(n); const ux = w.P / n; const uz = w.Q / n; const d = x * ux + z * uz; const c = Math.cos(t); const s = Math.sin(t);
  return [x + ux * (d * (c - 1) - h * s), w.y + d * s + h * c, z + uz * (d * (c - 1) - h * s)];
}
/** One blade at angle A: the pitch its link gives it, with the link's two ends in the blade's frame. */
export function bladeAt(w, A, flap) {
  const p = onSwash(w, A + RIG.ahead, RIG.R); const c = Math.cos(A); const s = Math.sin(A); const foot = [p[0] * c - p[2] * s, p[1], p[0] * s + p[2] * c];
  const err = (q) => { const h = hornAt(q, flap); return Math.hypot(h[0] - foot[0], h[1] - foot[1], h[2] - foot[2]) - RIG.link; };
  let q = (w.y - RIG.star + p[1] - w.y) / RIG.horn[0]; for (let i = 0; i < 6; i++) { const e = err(q); const g = (err(q + 1e-4) - e) / 1e-4; if (Math.abs(g) < 1e-4) break; q -= e / g; if (Math.abs(e) < 1e-9) break; }
  return {pitch: q, flap, foot, horn: hornAt(q, flap)};
}
/** The whole head: m is the model's state. m.lean {f, r: how far the disc leans forward and right of the mast, cf, cr: what the stick asks for}, a: the rotor's angle. */
export function head(m, a) {
  const st = stance(m); const d = m.lean || {}; const k = smooth(15, 55, m.nr); const f = (d.f || 0) * k; const r = (d.r || 0) * k; // a slow rotor's blades lie on their stops
  const w = swash((m.pitch || 0) * D, d.cf ?? f, d.cr ?? r, st.cone);
  return {...st, w, a, f, r, blades: [0, 1, 2, 3].map((k) => { const A = a + (k * Math.PI) / 2; return bladeAt(w, A, st.cone + f * Math.sin(A) + r * Math.cos(A)); })};
}
/** The scissors: two arms that make the star turn with the hub. Both ends in the plane of radius and height. Returns the elbow. */
export const SCISSOR = {top: [0.205, -0.17], R: 0.42, a: 0.27, b: 0.24};
export function elbow(foot) { const [x, y] = SCISSOR.top; const dx = foot[0] - x; const dy = foot[1] - y; const d = Math.hypot(dx, dy); const u = (SCISSOR.a ** 2 - SCISSOR.b ** 2 + d * d) / (2 * d); const h = Math.sqrt(Math.max(0, SCISSOR.a ** 2 - u * u)); return [x + (dx * u - dy * h) / d, y + (dy * u + dx * h) / d]; }

// ---------------------------------------------------------------- tail rotor
/** Blade pitch from the pedals: full left 27.9 deg, full right -14.5 deg [AEFA84]. ped: -1 left, 1 right. */
export const TAIL_PITCH = [27.9, -14.5];
export const tailPitch = (ped) => lerp(...TAIL_PITCH, (clamp(ped, -1, 1) + 1) / 2) * D;
export const TAIL = {horn: 0.12, rest: 9 * D};
/** How far the spider slides along the rotor's axis for that pitch, towards the fin. */
export const slide = (pitch) => TAIL.horn * (Math.sin(pitch) - Math.sin(TAIL.rest));
/** The pedals of a model state: the pilot's, or what the hover needs. */
export const pedals = (m) => m.ped ?? -0.2 * clamp(m.lift);

// ---------------------------------------------------------------- the study views' controls demo: the rotor view works the stick and the lever, the tail view the pedals
const side = (f, r) => (Math.abs(f) >= Math.abs(r) ? (f > 0 ? 'forward' : 'back') : r > 0 ? 'right' : 'left');
/** The state at s with somebody on the controls for t seconds. open {head, tail} 0..1. The aircraft is held where it is: only the controls move, and every number follows them. */
export function demo(s, t, open) {
  const base = state(s); const kh = open.head || 0; const kt = open.tail || 0; if (kh + kt < 0.01) return base;
  const u = Math.max(0, t - 0.8) % 9.5; const fade = Math.min(1, Math.max(0, t - 0.8)); const a = 6 * D * kh * fade * smooth(0, 0.5, u) * (1 - smooth(4.5, 5, u)); const p = (u / 5) * 2 * Math.PI; const dip = u > 5 ? Math.sin(((u - 5) / 4.5) * Math.PI) ** 2 : 0;
  const m = state(s, clamp(base.coll + (base.coll > 31 ? -1 : 1) * 32 * dip * kh, 0, 100)); const f = a * Math.cos(p); const r = a * Math.sin(p);
  const lean = a >= 0.5 * D ? `, disc ${Math.round(a / D)}° ${side(f, r)}` : '';
  return {...m, height: base.height, held: base.lift, lean: {f, r, cf: f, cr: r}, ped: -0.2 * clamp(base.lift) + 0.75 * kt * Math.sin(Math.max(0, t - 0.8) * 1.1), stick: lean};
}

// ---------------------------------------------------------------- stabilator: trailing edge down, degrees, over indicated airspeed, at 0, 50 and 100% collective [AEFA84 fig 10]
const PLAN = [[0, [[30, 25], [50, -2], [55, -5]]], [50, [[30, 25], [58, 8], [115, -5]]], [100, [[30, 25], [50, 27], [58, 23], [165, -2]]]];
const along = (p, x) => { if (x <= p[0][0]) return p[0][1]; for (let i = 1; i < p.length; i++) if (x < p[i][0]) return lerp(p[i - 1][1], p[i][1], (x - p[i - 1][0]) / (p[i][0] - p[i - 1][0])); return p.at(-1)[1]; };
export const STAB = {auto: [-5, 25], travel: [-10, 35], rest: 3, rate: 8}; // degrees [AEFA84]; parked off the side drawing; degrees a second, approx.
export function stabilator(kt, coll) { const c = clamp(coll, 0, 100); const i = c < 50 ? 0 : 1; return clamp(lerp(along(PLAN[i][1], kt), along(PLAN[i + 1][1], kt), (c - PLAN[i][0]) / 50), ...STAB.auto); }
/** It needs electrical power: the generators come on with the rotor, so it moves once the rotor is up. */
export const stabOf = (kt, coll, nr) => lerp(STAB.rest, stabilator(kt, coll), smooth(0.6, 0.85, nr));
