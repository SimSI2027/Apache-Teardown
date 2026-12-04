// The machine as numbers: one input s (0..1), every shaft speed, power and angle a pure function of it. No three.js here.
// s 0..0.55 runs the rotor up to 100% N_R, s 0.55..1 raises the collective to hover. Sources: docs/SPEC.md.
// Fields listed in APPROX are calculated or unsourced; the page prints "approx." next to them.
export const HP = 745.7;
export const K = {
  engineOut: 20952, // rpm, T700 output [NASA-ART]
  noseGearbox: 20952 / 9841, // 2.129
  mainTransmission: 9841 / 289, // 34.05
  tailTakeoff: 9841 / 4810, // 2.046, approx.
  tailGearboxes: 4810 / 1403, // 3.428, only the total is known
  core: 44700, // rpm, T700-700 design value, approx.
  R: 7.315, // m, main rotor radius
  Rt: 1.397, // m, tail rotor radius
  rho: 1.225,
  weight: 14667 * 4.4482, // N
  sigmaA: 0.0928 * 5.73,
  ratingHp: 2828, // main transmission rating [NASA-ART]
  hoverCollective: 63, // %
  hoverPitch: 9.1, // deg at 0.75 R, approx.
};
export const APPROX = new Set(['tailShaft', 'core', 'pitch', 'power', 'torque', 'thrust']);
const clamp = (x) => Math.min(1, Math.max(0, x));
const smooth = (x) => { const k = clamp(x); return k * k * (3 - 2 * k); };
const TAU = Math.PI * 2;

/** Thrust coefficient from blade pitch at 0.75 R (radians): theta = 6 CT/(sigma a) + 1.5 sqrt(CT/2), a quadratic in sqrt(CT). */
export const ctOf = (theta) => {
  const a = 6 / K.sigmaA;
  const b = 1.5 / Math.SQRT2;
  const x = (-b + Math.sqrt(b * b + 4 * a * Math.max(0, theta))) / (2 * a);
  return x * x;
};
export const cqOf = (ct) => 1.16e-4 + (1.475 * Math.pow(Math.max(0, ct), 1.5)) / Math.SQRT2;

/** Every shaft speed (rpm) from the rotor speed as a share of 100%. */
export const shafts = (nr) => { const engine = K.engineOut * nr; const input = engine / K.noseGearbox; const tailShaft = input / K.tailTakeoff; return {engine, input, rotor: input / K.mainTransmission, tailShaft, tail: tailShaft / K.tailGearboxes}; };

/** The whole drivetrain at one value of s. Speeds in rpm, power in hp, angles in degrees. lever: the collective in percent, when it is not where s puts it. */
export function state(s, lever) {
  const x = clamp(s);
  const nr = smooth(x / 0.55);
  const coll = lever ?? K.hoverCollective * smooth((x - 0.55) / 0.45);
  const pitch = (K.hoverPitch * coll) / K.hoverCollective;
  const {engine, input, rotor, tailShaft, tail} = shafts(nr);
  const tip = (rotor / 60) * TAU * K.R;
  const ct = ctOf((pitch * Math.PI) / 180);
  const q = K.rho * Math.PI * K.R * K.R * tip * tip;
  const thrust = q * ct;
  const power = (q * tip * cqOf(ct)) / HP;
  const lift = thrust / K.weight;
  return {
    s: x, nr: nr * 100, coll, pitch, engine, input, rotor, tailShaft, tail, tip, ct, thrust, power,
    perEngine: power / 2, torque: (power / K.ratingHp) * 100, lift,
    core: K.core * (0.62 + 0.38 * nr) * clamp(x / 0.08),
    tailTip: (tail / 60) * TAU * K.Rt,
    // metres of wheel clearance: the aircraft leaves the ground as thrust reaches its weight
    height: 1.5 * smooth((lift - 0.93) / 0.07),
  };
}

/** Time scales, printed on screen: the rotor normally, and slower ones so faster shafts do not strobe. */
export const TIME_SCALE = {default: 20, drive: 200, engines: 1000};
