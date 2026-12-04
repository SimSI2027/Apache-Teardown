// The flight model: step(state, controls, dt) returns the next state. Pure functions, SI units, no three.js, no clock, no randomness.
// Axes: n north, e east, h up (centre of gravity). Heading psi, pitch th (nose up +), roll ph (right +), radians. Body rates p, q, r.
// Sources for every constant: docs/SPEC.md section 8. Anything marked approx. there is not a published number.
import {HP, K, shafts} from './model.js';
import {HANG, LEGS, press} from './gear.js';
import {STAB, stabOf} from './linkage.js';

const G = 9.80665; const D = Math.PI / 180; const SLUG = 1.35582; const FT = 0.3048;
export const KT = 0.514444;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, k) => a + (b - a) * k;
const smooth = (a, b, x) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));

const om0 = (289 / 60) * 2 * Math.PI;
const area = Math.PI * K.R * K.R;
const qHover = (1970 * HP) / om0; // main rotor torque in the hover, N m: model.js, fitted to flight data
export const F = {
  G, om0, mass: K.weight / G,
  Ixx: 6852 * SLUG, Iyy: 37961 * SLUG, Izz: 38260 * SLUG, // AH-64A [TM108863]
  J: 5630 + 2 * 0.062 * SLUG * (K.engineOut / 289) ** 2, // rotor (integrated from [TM4201] fig 7) + two power turbines [BALLIN], approx.
  tiltIn: 1.483 / 32.174, // disc tilt, rad per inch of stick [TM108863 X_lon]
  stickIn: 4.5, // inches from the middle to the stop, approx.
  mBeta: (0.2353 / (1.483 / 32.174)) * 37961 * SLUG, // N m of body moment per radian of disc tilt [M_lon / X_lon x Iyy]
  mRoll: (0.8341 / (1.483 / 32.174)) * 6852 * SLUG, // the same for roll [L_lat / X_lon x Ixx]
  Lq: 1.04, Mp: -0.2272, // per second: pitching rolls it, rolling pitches it. The two cross-effects between pitch and roll [TM108863 table 5]
  lagLon: 0.0883, lagLat: 0.1206, lagPed: 0.0795, lagCol: 0.0611, // s [TM108863]
  // damping and stability per second, in the hover and at 60 kt
  Mq: [-0.4192, -1.12], Lp: [-1.828, -3.68], Nr: [-0.2702, -0.482], Nv: [0.003008 / FT, 0.0063 / FT], Lv: [-0.004247 / FT, -0.0097 / FT], Mu: 8.443e-4 / FT, Xu: -0.02,
  pedalN: (0.4943 * 38260 * SLUG) / 9.07, // N of tail rotor thrust per inch of pedal [N_ped x Izz / arm]
  pedalIn: 2.7, pedalHover: -0.54, // inches [SCHROEDER]; 40% from full left in the hover [TM108863 fig 3f]
  arm: 9.07, finH: 1.4, // m, tail rotor behind and above the centre of gravity
  fin: 1.9, // N per (m/s)^2, side force of the cambered fin, from the 60 kt pedal trim, approx.
  stabM: 8.3, // N m per (m/s)^2, nose-up pitching moment of the fuselage and stabilator together (the tailplane pushes down), fitted to the flight-data nose attitude of 1.9 deg at 60 kt [TM108863 fig 3a], approx.
  flat: 33.8 * FT * FT, side: 14, top: 12, // m^2 of drag area: front [TM4201]; side and top approx.
  attHover: 5.5 * D, // nose-up attitude in the hover [TM108863 fig 3a]
  engineMax: 2 * 1800 * HP, engineLag: 0.45, startTorque: 25500, // W [GE]; s approx.; N m, simulation pacing
  cgH: 1.6, strut: HANG, hubH: 3.73, // m: approx.; front photo; SPEC section 1
  wheels: [[1.09, 1.015], [1.09, -1.015], [-9.5, 0]], // m ahead and to the right of the centre of gravity: wheelbase and track [VP-A]
  Jr: 5630, ringUp: 1.2, ringDown: 0.8, shudder: 3.4, swallow: 0.85, // kg m^2 without the turbines; s to build up and to leave the vortex ring; rad/s^2 of shaking, approx.
  lowNr: 0.93, // share of rotor speed where the warning comes on, approx. (no open source)
  // Assist's engine-off landing, fitted by a search over 7 starting points. All approx., no open source for the Apache's own figures: glide 70 kt, flare from 113 ft. [FAA-HFH] only gives the procedure
  // A, B level out between these heights; C last pull starts; U slow enough for it (m/s); P flare attitude; L touchdown attitude; FH, FW flare height and length;
  // V sink that raises it; H, F hold-off; DEC, O, Z braking curve; FF, GP, GI its lever law; KP, KI, KD, NG, NF rotor speed law and its targets
  glide: 36, auto: {A: 6.4, B: 5.9, C: 12.4, U: 12.9, P: 22, DEC: 5.7, H: 8, F: 5, FF: 18.5, GP: 9, GI: 148, L: 5.5, O: 1.7, V: 38, Z: 1.27, FH: 34.5, FW: 5, NF: 0.86, KP: 171, KI: 34.5, KD: 50, NG: 1.04},
  ngIdle: 0.63, ngStart: 1.9, ngUp: 0.5, ngDown: 5.5, // engine core speed: idle share, and lags in s for starting, spooling up and running down, approx.
  damp: {q: 1.5, p: 0.6, r: 1.1, lon: 0.2, lat: 0.1, ped: 0.1}, // Damped: share of full control per rad/s, and how much it may use, approx.
  trim: 4, // % of collective that Assist may add to or take from a real lever, invented
  roll: 0.02, grip: 0.7, // wheels: rolling drag and brake or sideways grip, as shares of the load, approx.
  hardLanding: 2.4, // m/s of sink at touchdown that brings up the warning, approx.
  wind: 1.8, gust: 0.9, // m/s, invented: enough to see it drift
};
F.ratingQ = (K.ratingHp * HP) / om0; // N m at the rotor, the transmission's rating at 100% rpm
F.trimTr = (-tail0() * F.finH) / F.mRoll; // the stick's middle is the hover trim: the disc leans left against the tail rotor
function tail0() { return qHover / F.arm; }
const stood = {x: LEGS.map((l) => l.xs), d: LEGS.map((l) => l.ds), f: LEGS.map((l) => l.load / K.weight), air: [0, 0, 0], n: [0, 0, 0], v: [0, 0, 0]}; const hung = {x: [0, 0, 0], d: [0, 0, 0], f: [0, 0, 0], air: [9, 9, 9], n: [0, 0, 0], v: [0, 0, 0]}; // the gear, standing and hanging
const REAL = 0.06; // m a wheel must have been off the ground for its next contact to be a touchdown: a strut that swings out never lifts its wheel that far

/** Wind over the ground at time t and height z: a steady breeze with slow gusts, weaker near the floor. */
export const windAt = (t, z, k = 1) => {
  const s = (0.35 + 0.65 * smooth(0, 12, z)) * k;
  const g = F.gust * (0.5 * Math.sin(t * 0.43) + 0.3 * Math.sin(t * 0.97 + 1.3) + 0.2 * Math.sin(t * 2.1 + 4));
  const b = 0.6 + 0.35 * Math.sin(t * 0.11);
  return [-(F.wind + g) * Math.cos(b) * s, -(F.wind + g) * Math.sin(b) * s];
};

/** Parked on the pad, rotor still. */
export const parked = (o = {}) => ({
  t: 0, n: 0, e: 0, h: F.cgH, vn: 0, ve: 0, vh: 0, psi: 0, th: 0, ph: 0, p: 0, q: 0, r: 0,
  vrs: 0, om: 0, qe: 0, ng: 0, hit: 0, hits: 0, gov: 0, lam: 0, start: 0, coll: 0, collL: 0, tf: -F.attHover, tr: 0, ped: 0, cyc: [-F.attHover, 0], stab: STAB.rest, // rotor, engines, control lags
  gear: stood, power: 0, torque: 0, thrust: 0, ground: 1, light: 1, agl: 0, ext: 0, va: 0, warn: '', stop: '', land: 0,
  sas: {uc: 0, vc: 0, iu: 0, iv: 0, psi: 0, ir: 0, hold: null, alt: null}, lon: 0, lat: 0, pdl: 0, ...o,
});
/** In the air with the rotor at speed, near trim: the start of a challenge or a test. */
export const flyingState = (o = {}) => parked({gear: hung, om: F.om0, start: 1, qe: 45000, ng: 0.85, ground: 0, light: 0, h: F.cgH + F.strut + (o.agl ?? 15), agl: 15, coll: 62, collL: 62, lam: 0.057, th: F.attHover, tf: 0, ped: F.pedalHover / F.pedalIn, thrust: K.weight, mq: qHover, tail: tail0(), ph: -3 * D, ...o, sas: {...parked().sas, ic: o.coll ?? 62, psi: o.psi ?? 0, ...o.sas}});
/** Controls: coll 0..100 (Raw), climb -1..1 (Assist), lon forward +, lat right +, ped right +, all -1..1. power: engines on.
 *  assist: the stability system flies. damp, without assist: direct controls with the rates damped. Neither: nothing helps.
 *  lever 0..100: a real lever is on the collective, its position counts in Assist too. brk [left, right] 0..1: wheel brakes; null: parking brake on. */
export const hands = (o = {}) => ({coll: 0, lever: null, brk: null, climb: 0, lon: 0, lat: 0, ped: 0, power: 0, assist: true, damp: false, wind: 1, ...o});

/** Vortex ring state: where it is, and how much more air the rotor must push there than momentum theory says. Speeds as multiples of the hover inflow v_h
 *  (12.6 m/s here), climb positive. Boundary points D, N, X, E and M from Johnson, NASA/TP-2005-213477, tables 3 and 4. */
export const ringOf = (vz, vx) => {
  if (vz > -0.2 || vx >= 0.95) return {in: 0, more: 0};
  const c = 1 - (vx / 0.95) ** 2; const N = -0.975 + 0.525 * c ** 0.2; const X = -0.975 - 0.525 * c ** 1.5; const E = -2 + (X + 1.5);
  const fade = Math.sqrt(1 - (vx / 0.95) ** 6); const out = 1 - smooth(0, 1, (X - vz) / (X - E));
  return {in: smooth(0, 1, (vz + 0.2) / (N + 0.2)) * out * fade, more: lerp(0.05, 0.75, clamp((N - vz) / Math.max(0.05, N - X))) * out * fade};
};

// what the rotor does with a blade pitch: thrust and torque from blade element and momentum theory, with inflow as a state
function rotor(om, collPct, lam, vx, vy, vUp, hub, vrs) {
  const vt = Math.max(om * K.R, 25);
  const theta = (K.hoverPitch * D * collPct) / K.hoverCollective;
  const mu = Math.min(0.45, Math.hypot(vx, vy) / vt);
  const muz = clamp(vUp / vt, -0.25, 0.25);
  const full = K.sigmaA / 6;
  let ct = full * (theta * (1 + 1.5 * mu * mu) - 1.5 * (lam + muz));
  ct = clamp(ct, -0.003, 0.0135); // the blades stall near C_T / sigma 0.145, approx.
  const lh = Math.sqrt(Math.abs(ct) / 2);
  const flow = Math.max(Math.hypot(mu, lam + muz), 0.5 * lh, 1e-3);
  // ground effect (Cheeseman and Bennett), fading with speed
  const k = (K.R / (4 * Math.max(hub, 2.5))) ** 2 / (1 + (mu / Math.max(lh, 0.01)) ** 2);
  const ring = ringOf(muz / Math.max(lh, 0.012), mu / Math.max(lh, 0.012));
  // the same thrust needs 1 - k of the induced flow. The flow feeds back on itself in the hover, where the factor has to count twice
  const want = (ct / (2 * flow)) * (1 - k) ** 2 + vrs * (ring.more * lh + F.swallow * Math.max(0, theta - 0.8 * K.hoverPitch * D)); // in the ring, pulling more pitch mostly feeds the ring [FAA]
  const tau = 0.212 / (Math.max(flow, 0.03) * Math.max(om, 6)); // s, dynamic inflow
  const q = K.rho * area * (om * K.R) ** 2;
  const cq = 1.16e-4 * (1 + 4.65 * mu * mu) + 1.475 * ct * lam + ct * muz;
  return {thrust: q * ct, torque: q * K.R * cq, want, tau, ring: ring.in * (1 - smooth(0.02, 0.06, k))};
}

// Assist: the stability system flies the attitude, holds the point over the ground, the heading and the height.
// It moves the same stick, lever and pedals a pilot would.
function assist(s, c, dt, air) {
  const W = F.auto; const a = {...s.sas}; const cs = Math.cos(s.psi); const sn = Math.sin(s.psi);
  const u = s.vn * cs + s.ve * sn; const v = -s.vn * sn + s.ve * cs; // forward and right over the ground
  const fly = !s.ground; const fast = smooth(9, 17, u);
  const stick = Math.abs(c.lon) > 0.03 || Math.abs(c.lat) > 0.03;
  // commanded speeds, slewed at 2.2 m/s^2
  const slew = (from, to, r) => from + clamp(to - from, -r * dt, r * dt);
  let uT = c.lon * (c.lon > 0 ? 36 : 8); let vT = c.lat * 8 * (1 - fast);
  if (stick || (a.hold && Math.hypot(a.hold[0] - s.n, a.hold[1] - s.e) > 8)) a.hold = null; else if (!fly || (!a.hold && Math.hypot(a.uc, a.vc) < 0.1 && Math.hypot(u, v) < 0.8)) a.hold = [s.n, s.e];
  a.uc = slew(a.uc, uT, uT > a.uc ? 2 : 1.5); a.vc = slew(a.vc, vT, 2.4);
  if (a.hold) { const dn = a.hold[0] - s.n; const de = a.hold[1] - s.e; uT = clamp(0.55 * (dn * cs + de * sn), -1.5, 1.5); vT = clamp(0.55 * (-dn * sn + de * cs), -1.5, 1.5); } else { uT = a.uc; vT = a.vc; }
  if (!fly) { a.uc = a.vc = a.iu = a.iv = 0; }
  const eu = uT - u; const ev = vT - v;
  if (fly) { if (Math.abs(eu) < 1.5) a.iu = clamp(a.iu + 0.22 * eu * dt, -1.8, 1.8); if (Math.abs(ev) < 1.5) a.iv = clamp(a.iv + 0.22 * ev * dt * (1 - fast), -1.2, 1.2); a.iv *= 1 - fast * 1.5 * dt; }
  // engines off in the air: hands off, Assist glides at 70 kt and flares from 38 m (approx.). It holds off low down while the speed still drives the rotor, then levels.
  const dead = !c.power && fly; const low = s.h - F.cgH - F.strut; // height of a level aircraft: the tail hangs lower in the flare
  a.fh = dead ? Math.max(a.fh || 0, W.FH * Math.max(1, -s.vh / W.V)) : 0; const flare = dead ? smooth(a.fh, a.fh - W.FW, low) : 0; // a fast sink needs an earlier flare
  const level = dead ? Math.max(smooth(W.A, W.B, low), flare * smooth(W.U + 3, W.U - 1, u)) : 0;
  const trimRoll = -(air.tail + air.fin) / Math.max(s.thrust, K.weight * 0.6);
  let thC = clamp(F.attHover - (0.85 * eu + a.iu) / G, -13 * D, 16 * D);
  if (dead) { thC = lerp(clamp(F.attHover - 3 * D - 0.022 * (F.glide - u), -(14 + 7 * smooth(22, 10, u)) * D, 12 * D), W.P * D * smooth(4, 14, u) + 4 * D, flare); thC = lerp(thC, W.L * D, level) - c.lon * 12 * D; a.hold = null; a.uc = u; a.iu = 0; }
  const bank = c.lat * 28 * D * fast;
  const phC = clamp(trimRoll + bank + (0.85 * ev * (1 - fast) + a.iv) / G, -31 * D, 31 * D);
  // in the air, or nearly: hold the attitude. Still heavy on the wheels: keep the thrust upright and cancel the tail rotor's push.
  const air1 = 1 - smooth(0.12, 0.5, s.light);
  const tf = lerp(s.th - F.attHover + 0.4 * s.q, -(6.2 * (thC - s.th) - 3.6 * s.q) * (F.Iyy / F.mBeta), air1);
  const tr = lerp(trimRoll - 0.5 * s.ph - 0.25 * s.p, (9 * (phC - s.ph) - 3.4 * s.p) * (F.Ixx / F.mRoll), air1);
  const lon = clamp(tf / (F.tiltIn * F.stickIn), -1, 1); const lat = clamp((tr - F.trimTr) / (F.tiltIn * F.stickIn), -1, 1);
  // pedals: yaw rate, then heading hold. Banked turns bring the nose round.
  const turn = (G * Math.tan(s.ph - trimRoll) / Math.max(u, 9)) * fast * smooth(2 * D, 5 * D, Math.abs(s.ph - trimRoll));
  const rate = fly ? c.ped * 0.52 + turn : 0;
  a.psi = fly ? wrap(a.psi + rate * dt) : s.psi;
  if (Math.abs(wrap(a.psi - s.psi)) > 0.5) a.psi = wrap(s.psi + 0.5 * Math.sign(wrap(a.psi - s.psi)));
  const want = 3.2 * wrap(a.psi - s.psi) + 3.0 * (rate - s.r);
  const ped = clamp((want * F.Izz - air.yaw) / (F.pedalN * F.pedalIn * F.arm) / Math.max(0.4, (s.om / F.om0) ** 2), -1, 1);
  // lever: climb rate, then height hold. It settles softly the last few metres.
  let coll = s.coll;
  if (c.lever !== null) {
    // the lever's position is the collective. Assist only trims it, within F.trim: it damps the climb, and holds the height once the lever and the aircraft are both still.
    if (Math.abs(c.lever - (a.lref ?? -99)) > 0.8) { a.lref = c.lever; a.still = 0; a.alt = null; } else a.still = (a.still ?? 0) + dt;
    if (!s.ground && a.alt === null && a.still > 0.6 && Math.abs(s.vh) < 0.4) { a.alt = s.h; a.hi = 0; }
    const e = a.alt === null ? 0 : a.alt - s.h; a.hi = a.alt === null ? 0 : clamp((a.hi ?? 0) + 1.2 * e * dt, -F.trim, F.trim);
    coll = c.lever + (s.ground ? 0 : clamp(5 * e + a.hi - (a.alt === null ? 1.5 : 6) * s.vh, -F.trim, F.trim)); a.ic = coll;
  } else if (s.ground) {
    // the tail wheel touches first. Until the main wheels carry, the lever lets the nose down at 0.4 m/s instead of dropping it
    const down = s.gear.f[0] + s.gear.f[1] > 0.03; a.alt = null; coll += (c.climb > 0.05 ? c.climb * (s.light > 0.3 ? 26 : 7.2) : down ? -22 : clamp(-34 * (0.4 + s.vh), -10, 14)) * dt;
  } else {
    // without engines the lever holds the rotor at 100%; near the ground it spends that energy to soften the touchdown
    if (dead) {
      const nr = s.om / F.om0; const down = Math.max(0, -s.vh);
      a.ig = clamp((a.ig ?? 22) + W.KI * (nr - W.NG) * dt, 0, 45); const spin = W.KD * ((s.om - (a.om ?? s.om)) / Math.max(dt, 1e-3)) / F.om0; a.om = s.om; const keep = (aim) => clamp(a.ig + W.KP * (nr - aim) + spin, 0, 80);
      // the last pull: down a braking curve, with more pitch as the rotor slows
      if (low < W.C || (flare > 0.9 && u < W.U) || (flare > 0.5 && nr < 0.9)) { if (!a.cu) { a.ci = Math.max(s.coll, W.FF); a.d0 = down; } a.cu = 1; } const curve = Math.sqrt(0.25 + 2 * W.DEC * Math.max(0, low - W.O)); const hold = Math.sqrt(0.2 + 2 * W.H * Math.max(0, low - W.F));
      const off = down - Math.min(curve, a.d0 + W.Z); if (a.cu) a.ci = clamp(a.ci + W.GI * off * dt, 0, 100);
      const coll1 = a.cu ? a.ci / Math.max(0.4, nr) + W.GP * off : lerp(keep(W.NG), clamp(a.ig + 20 + 12 * (down - hold), 0, keep(W.NF)), flare);
      return {sas: a, lon, lat, ped, coll: clamp(coll1 + c.climb * 25, 0, 100)};
    }
    a.om = s.om; a.cu = 0; a.ig = 22; let vT2 = c.climb * Math.min(c.climb < 0 ? 3 + 4 * smooth(25, 60, s.agl) : 3, 0.9 + 0.4 * s.agl);
    if (Math.abs(c.climb) > 0.04) a.alt = null; else { if (a.alt === null && Math.abs(s.vh) < 0.6) a.alt = s.h; if (a.alt !== null) vT2 = clamp(0.9 * (a.alt - s.h), -1.2, 1.2); }
    vT2 = Math.max(vT2, -(0.45 + 0.45 * s.agl));
    a.ic = (s.sas.ic ?? s.coll) + 7 * (vT2 - s.vh) * dt; a.ic = clamp(a.ic, 8, 96);
    coll = a.ic + 10 * (vT2 - s.vh);
  }
  if (s.ground) a.ic = coll; if (c.lever === null) a.lref = null;
  return {sas: a, lon, lat, ped, coll: clamp(coll, 0, 100)};
}

/** One step, dt at most 1/100 s. */
export function step(s, c, dt) {
  if (s.stop) return s;
  const t = s.t + dt; const nr = s.om / F.om0;
  const cps = Math.cos(s.psi); const sps = Math.sin(s.psi); const cth = Math.cos(s.th); const sth = Math.sin(s.th); const cph = Math.cos(s.ph); const sph = Math.sin(s.ph);
  // body axes (forward, right, down) to north, east, down
  const R = [[cth * cps, sph * sth * cps - cph * sps, cph * sth * cps + sph * sps], [cth * sps, sph * sth * sps + cph * cps, cph * sth * sps - sph * cps], [-sth, sph * cth, cph * cth]];
  const toBody = (n, e, d) => [R[0][0] * n + R[1][0] * e + R[2][0] * d, R[0][1] * n + R[1][1] * e + R[2][1] * d, R[0][2] * n + R[1][2] * e + R[2][2] * d];
  const toWorld = (x, y, z) => [R[0][0] * x + R[0][1] * y + R[0][2] * z, R[1][0] * x + R[1][1] * y + R[1][2] * z, R[2][0] * x + R[2][1] * y + R[2][2] * z];
  const w = windAt(t, s.agl, c.wind);
  const [u, v, dn] = toBody(s.vn - w[0], s.ve - w[1], -s.vh); // speed through the air
  const spd = Math.hypot(u, v, dn); const k60 = clamp(Math.hypot(u, v) / (60 * KT), 0, 1.3); const at = ([a, b]) => lerp(a, b, k60);

  // ---- hands or the stability system on the controls
  const hoverTail = tail0();
  const tailOf = (ped) => (hoverTail - F.pedalN * (ped * F.pedalIn - F.pedalHover)) * nr * nr;
  const finY = F.fin * u * Math.abs(u); // the fin pushes the same way as the tail rotor
  const shaftQ = s.mq ?? 0;
  let lon = c.lon; let lat = c.lat; let pdl = c.ped; let coll = c.coll; let sas = s.sas;
  if (c.assist) { const base = shaftQ - F.arm * (tailOf(0) + finY) + F.Izz * (at(F.Nv) * v); const o = assist(s, c, dt, {tail: s.tail ?? 0, fin: finY, yaw: base}); ({lon, lat, coll, sas} = o); pdl = o.ped; } else sas = {...s.sas, uc: 0, vc: 0, iu: 0, iv: 0, psi: s.psi, hold: null, alt: null, ic: s.coll};
  // Damped: your hands move the controls, the system only adds a little against every rotation
  if (!c.assist && c.damp && !s.ground) { const d = F.damp; const add = (k, v, m) => clamp(k * v, -m, m); lon += add(d.q, s.q, d.lon); lat -= add(d.p, s.p, d.lat); pdl -= add(d.r, s.r, d.ped); }
  // standing on its main wheels, the lever stays down until the rotor is up to 90%
  if (s.gear.f[0] + s.gear.f[1] > 0.12 && nr < 0.9) coll = 0;
  const quick = c.power ? 60 : 140; coll = s.coll + clamp(coll - s.coll, -quick * dt, quick * dt); // % per second
  const stabT = stabOf(Math.max(0, u) / KT, coll, nr); const stab = s.stab + clamp(stabT - s.stab, -STAB.rate * dt, STAB.rate * dt); // only shown: its push is part of stabM
  const lag = (from, to, tau) => from + (to - from) * (1 - Math.exp(-dt / tau));
  const collL = lag(s.collL, coll, F.lagCol); const ped = lag(s.ped, pdl, F.lagPed);
  const full = F.tiltIn * F.stickIn;
  const tf = lag(s.tf, lon * full - (F.Mu * F.Iyy / F.mBeta) * u, F.lagLon); const tr = lag(s.tr, lat * full + F.trimTr, F.lagLat);

  // ---- main rotor. Its disc leans forward of the body by the hover attitude, plus the cyclic.
  const lean = tf + F.attHover; const up = [lean, tr, -1]; const len = Math.hypot(...up); up.forEach((x, i) => { up[i] = x / len; });
  const climb = u * up[0] + v * up[1] + dn * up[2];
  const hub = s.h - F.cgH + F.hubH;
  const m = rotor(s.om, collL, s.lam, u - climb * up[0], v - climb * up[1], climb, hub, s.vrs);
  const lam = lag(s.lam, m.want, m.tau);
  // the ring needs power on the rotor (20% or more [FAA]), and a moment to build up or to be left behind
  const ringT = m.ring * smooth(0.1, 0.25, (s.qe * s.om) / F.engineMax); const vrs = lag(s.vrs, ringT, ringT > s.vrs ? F.ringUp : F.ringDown);

  // ---- engines and rotor speed
  let start = s.start; let gov = s.gov; let want = 0;
  if (c.power) {
    start = nr > 0.96 ? Math.min(1, start + dt / 1.5) : start;
    gov = clamp(gov + (1 - nr) * 60000 * dt * (start > 0 ? 1 : 0), -12000, 45000);
    const most = Math.min(F.engineMax / Math.max(s.om, 8), 130000);
    want = clamp(m.torque + (1 - nr) * 420000 + gov, 0, start > 0 ? lerp(F.startTorque, most, start) : Math.min(F.startTorque, most));
  } else { start = 0; gov = 0; }
  const qe = lag(s.qe, want, F.engineLag);
  // the gas generator: idle, then up with the power asked of it. It winds down slowly when the fuel stops.
  const ngT = c.power ? F.ngIdle + (1 - F.ngIdle) * clamp(qe * s.om / F.engineMax) : 0; const ng = lag(s.ng, ngT, ngT > s.ng ? (s.ng < F.ngIdle ? F.ngStart : F.ngUp) : c.power ? F.ngUp : F.ngDown);
  const brake = !c.power && s.ground && nr < 0.5 ? 5200 : 0;
  const om = Math.max(0, s.om + ((qe - m.torque - (s.om > 0 ? brake + 150 : 0)) / (c.power ? F.J : F.Jr)) * dt); // a freewheel lets go of the dead engines

  // ---- tail rotor, fin, body drag
  const tail = tailOf(ped);
  const drag = (a) => -0.5 * K.rho * a * spd;
  let fx = m.thrust * up[0] + drag(F.flat) * u + F.mass * F.Xu * u * nr;
  let fy = m.thrust * up[1] + drag(F.side) * v + tail + finY;
  let fz = m.thrust * up[2] + drag(F.top) * dn;
  let L = F.mRoll * tr * (m.thrust / K.weight) + F.Ixx * (at(F.Lp) * s.p + at(F.Lv) * v + F.Lq * s.q) * nr + tail * F.finH;
  let M = -F.mBeta * tf * (m.thrust / K.weight) + F.Iyy * (at(F.Mq) * s.q + F.Mp * s.p) * nr + F.stabM * u * Math.abs(u);
  let N = m.torque - F.arm * (tail + finY) + F.Izz * (at(F.Nr) * s.r + at(F.Nv) * v);

  if (vrs > 0.01) { const w0 = vrs * F.shudder; L += w0 * F.Ixx * Math.sin(t * 13.1); M += w0 * 0.6 * F.Iyy * Math.sin(t * 10.3 + 1); fz += w0 * 0.5 * F.mass * Math.sin(t * 16.7 + 2); } // unsteady air: it shakes

  // ---- wheels: strut and tyre (gear.js). Brakes on, or free to roll with a brake per main wheel and a castering tail wheel
  let light = 0; let touch = false; let ext = 0; let agl = 1e4; const gear = {x: [0, 0, 0], d: [0, 0, 0], f: [0, 0, 0], w: 0, air: [...s.gear.air], n: [...s.gear.n], v: [...s.gear.v]}; // air, n, v: how far it has been off the ground (m), touchdowns so far and the sink of the last one, wheel by wheel. Only heard, never flown
  F.wheels.forEach(([x, y], i) => {
    const z = F.cgH + F.strut; // the wheel hangs this far below the centre of gravity
    const r = toWorld(x, y, z); const high = s.h - r[2]; agl = Math.min(agl, high);
    if (i < 2) ext += clamp(high / F.strut + 1) / 2; gear.air[i] = Math.max(gear.air[i], high);
    const pv = toWorld(s.q * z - s.r * y, s.r * x - s.p * z, s.p * y - s.q * x); // velocity of the contact point
    const vz = -s.vh + pv[2];
    if (high >= 0 && !s.gear.x[i]) return;
    const g = press(LEGS[i], Math.max(0, -high), high < 0 ? vz : 0, s.gear.x[i], dt); const f = Math.min(g.f, K.weight * 4); gear.x[i] = g.x; gear.d[i] = g.d; gear.f[i] = f / K.weight; gear.w = Math.max(gear.w, f > 0 ? Math.abs(g.w) : 0);
    if (f <= 0) return;
    touch = true; light += f / K.weight; if (gear.air[i] > REAL) { gear.n[i]++; gear.v[i] = Math.max(0, vz); } gear.air[i] = 0;
    const sn = s.vn + pv[0]; const se = s.ve + pv[1]; const grip = (k) => (-k * f) / (Math.hypot(sn, se) + 0.12);
    let gn = grip(F.grip) * sn; let ge = grip(F.grip) * se;
    // the parking brake holds a standing aircraft; on a run-on landing it only drags
    const run = c.brk ? 0 : smooth(1, 3, Math.abs(sn * cps + se * sps));
    if (run) { const along = sn * cps + se * sps; const side = -sn * sps + se * cps; const ka = grip(lerp(F.grip, 0.16, run)) * along; const ks = grip(i < 2 ? F.grip : lerp(F.grip, F.roll, run)) * side; gn = ka * cps - ks * sps; ge = ka * sps + ks * cps; }
    if (c.brk) { const along = sn * cps + se * sps; const side = -sn * sps + se * cps; const ka = grip(F.roll + (i < 2 ? (F.grip - F.roll) * c.brk[y > 0 ? 1 : 0] : 0)) * along; const ks = grip(i < 2 ? F.grip : F.roll) * side; gn = ka * cps - ks * sps; ge = ka * sps + ks * cps; }
    const b = toBody(gn, ge, -f);
    fx += b[0]; fy += b[1]; fz += b[2];
    L += y * b[2] - z * b[1]; M += z * b[0] - x * b[2]; N += x * b[1] - y * b[0];
  });
  agl = Math.max(0, agl);

  // ---- motion
  const a = toWorld(fx / F.mass, fy / F.mass, fz / F.mass);
  const vn = s.vn + a[0] * dt; const ve = s.ve + a[1] * dt; const vh = s.vh - (a[2] + G) * dt;
  const p = s.p + ((L + (F.Iyy - F.Izz) * s.q * s.r) / F.Ixx) * dt; const q = s.q + ((M + (F.Izz - F.Ixx) * s.p * s.r) / F.Iyy) * dt; const r = s.r + ((N + (F.Ixx - F.Iyy) * s.p * s.q) / F.Izz) * dt;
  const th = s.th + (cph * q - sph * r) * dt; const ph = s.ph + (p + (sth / cth) * (sph * q + cph * r)) * dt;
  const psi = wrap(s.psi + ((sph * q + cph * r) / cth) * dt);

  // ---- limits: a warning or a stop, nothing breaks
  const ground = touch ? 1 : 0; const power = qe * s.om; const torque = (qe / F.ratingQ) * 100; // real torque: a slow rotor carries more of it for the same power
  let land = Math.max(0, s.land - dt); let warn = ''; let stop = '';
  if (ground && !s.ground && s.vh < -F.hardLanding) land = 6;
  if (Math.abs(ph) > 70 * D || Math.abs(th) > 55 * D) stop = 'Too steep. Flight paused.';
  else if (ground && (Math.abs(ph) > 22 * D || Math.abs(th) > 24 * D)) stop = 'Tipping over. Flight paused.';
  if (land) warn = 'Hard landing'; else if (!ground && nr < F.lowNr) warn = 'Low rotor speed, lower the collective'; else if (vrs > 0.3) warn = 'Vortex ring: fly forward, or lower the collective'; else if (torque > 100.5) warn = 'Over torque, lower the collective';
  const hit = ground && !s.ground ? -s.vh : s.hit; const hits = s.hits + (ground && !s.ground && s.vh < -0.12 ? 1 : 0);
  if (stop) return {...s, va: 0, vn: 0, ve: 0, vh: 0, p: 0, q: 0, r: 0, warn, stop, land};
  return {...s, t, n: s.n + vn * dt, e: s.e + ve * dt, h: s.h + vh * dt, vn, ve, vh, psi, th, ph, p, q, r, vrs, om, qe, ng, hit, hits, gov, lam, start, coll, collL, tf, tr, ped, cyc: [lon * full, lat * full + F.trimTr], stab, power, torque, thrust: m.thrust, mq: m.torque, tail, ground, light: clamp(light), gear, agl, ext, va: u, warn, stop, land, sas, lon, lat, pdl};
}

/** Any frame time, in steps of at most 1/120 s. */
export function run(s, c, dt) { const n = Math.max(1, Math.ceil(dt * 120 - 1e-6)); let x = s; for (let i = 0; i < n; i++) x = step(x, c, dt / n); return x; }

/** What the panels, the drivetrain drawing and the pose read: the same fields as model.js state(), plus the flight instruments. */
export function readout(s) {
  const nr = s.om / F.om0; const hp = s.power / HP; const cs = Math.cos(s.psi); const sn = Math.sin(s.psi);
  const sp = shafts(nr);
  return {
    ...sp, nr: nr * 100, coll: s.coll, pitch: (K.hoverPitch * s.coll) / K.hoverCollective, tip: s.om * K.R, power: hp, perEngine: hp / 2, torque: s.torque, thrust: s.thrust, lift: s.thrust / K.weight,
    core: K.core * s.ng, tailTip: (sp.tail / 60) * 2 * Math.PI * K.Rt,
    gear: s.gear, wow: s.light * 100, stab: s.stab, ped: s.ped, lean: {f: s.tf + F.attHover, r: s.tr, cf: s.cyc[0] + F.attHover, cr: s.cyc[1]},
    agl: s.agl, climb: s.vh, air: Math.max(0, s.va), ground: Math.hypot(s.vn, s.ve), heading: ((s.psi / D) % 360 + 360) % 360,
    drift: [s.vn * cs + s.ve * sn, -s.vn * sn + s.ve * cs], warn: s.warn, stop: s.stop, onGround: !!s.ground,
    speed: Math.hypot(s.vn, s.ve, s.vh), bank: s.ph / D, hit: s.hit, hits: s.hits, vrs: s.vrs, lowNr: !s.ground && nr < F.lowNr && !s.stop,
  };
}

/** The rotor's wash on the ground, for the dust and the grass: 1 with the full weight on the rotor close to the ground, gone one and a bit rotor diameters up
 *  (ground effect ends at about one [FAA]) or when the aircraft outruns it. v and wind in the page's axes and in north, east. */
export const washOf = (s, wind = 1) => ({k: Math.sqrt(clamp(s.thrust / K.weight, 0, 1.6)) * (1 - smooth(0.3, 1.2, s.agl / (2 * K.R))) * (1 - smooth(7, 20, Math.hypot(s.vn, s.ve))) * smooth(0.25, 0.7, s.thrust / K.weight), t: s.t, v: [-s.vn, -s.ve], wind: windAt(s.t, 6, wind)});

/** Where the 3D aircraft goes: the ground point under the mast, in the page's axes (nose towards -x, up y, port +z). */
export function place(s) {
  const cth = Math.cos(s.th); const sth = Math.sin(s.th); const cph = Math.cos(s.ph); const sph = Math.sin(s.ph); const cps = Math.cos(s.psi); const sps = Math.sin(s.psi); const z = F.cgH;
  return {x: -(s.n + (cph * sth * cps + sph * sps) * z), y: s.h - cph * cth * z, z: -(s.e + (cph * sth * sps - sph * cps) * z), yaw: -s.psi / D, pitch: -s.th / D, roll: s.ph / D};
}
