// The drivetrain: two engines, nose gearboxes, main transmission with its gears, tail drive, intermediate and tail gearboxes.
// Turning parts carry a work group ('steel|input') so the page can light the ones that are working. Anything that would
// strobe at the printed time scale is perfectly round, with a witness stripe that only shows when it turns slowly.
import * as THREE from 'three';
import {V, clamp, lerp} from './geo.js';
import {TAIL} from './rotor.js';

const X = V(1, 0, 0);
const Y = V(0, 1, 0);
const Z = V(0, 0, 1);
const M = V(4.96, 0, 0); // main transmission axis
const EY = 2.4; // engine axis, off the front photo (the intake barrel's centre is at 2.46)
const EZ = 1.04;
// inside the main transmission (drawn, not labelled): bevel 29/94, helical 52/141, sun 48, planets 45, ring 138
const SUN = 1 + 138 / 48;
const PIN = (SUN * 141) / 52;
export const SHAFT = [V(5.46, 2.26, 0), V(8.35, 1.765, 0), V(10.62, 1.53, 0), V(12.86, 1.285, 0)];
export const IGB = V(13.0, 1.29, 0);

export function buildPower(node) {
  for (const sd of [1, -1]) {
    const n = sd > 0 ? 'P' : 'S';
    const out = sd > 0 ? 1 : 0;
    const E = V(0, EY, EZ);
    const at = (x, y = 0, z = 0) => V(x, EY + y, EZ + z);
    const mod = (name, dx, f, extra = {}) => node(`${name}${n}`, {inside: true, ex: [dx * 0.7 + 0.1, 0.35, 1.45 * sd], open: {engines: [dx * out, 0, 0.42 * out]}, ...extra}, (p) => { p.side = sd; f(p); });
    // cold section: intake, compressor case, accessory gearbox with everything that hangs on it
    mod('engA', -0.5, (p) => {
      p.lathe('engine', [[5.5, 0.125], [5.5, 0.19], [5.52, 0.2], [5.6, 0.2], [5.68, 0.17], [5.7, 0.185], [5.715, 0.185], [5.73, 0.155], [5.86, 0.15], [5.865, 0.175], [5.885, 0.175], [5.89, 0.15], [6.0, 0.155], [6.0, 0.19], [6.02, 0.19], [6.02, 0.1]], E.clone().setX(0), X, 44);
      p.lathe('engine', [[5.44, 0.0], [5.45, 0.05], [5.5, 0.1], [5.62, 0.115]], E.clone().setX(0), X, 28);
      for (let i = 0; i < 12; i++) { const a = (i / 12) * 6.283; p.box('engine', 0.1, 0.07, 0.006, 5.56, EY + Math.cos(a) * 0.155, EZ + Math.sin(a) * 0.155, a + 0.4, 0, 0); }
      for (const x of [5.715, 5.885, 6.02]) p.bolts('steel', at(x), X, 0.172, 24, 0.006, 0.01);
      // accessory gearbox on top
      p.rbox('engine', 0.34, 0.1, 0.26, 0.03, 5.84, EY + 0.225, EZ); p.cyl('dark', at(5.72, 0.29, -0.07), at(5.95, 0.29, -0.07), 0.048, 0.048, 16); p.cyl('engine', at(5.7, 0.3, 0.07), at(5.86, 0.3, 0.07), 0.055, 0.055, 16); p.rbox('dark', 0.13, 0.1, 0.12, 0.015, 5.97, EY + 0.28, EZ + 0.06);
      p.rbox('box', 0.2, 0.13, 0.05, 0.01, 5.84, EY - 0.02, EZ + 0.2); for (const k of [-0.06, 0, 0.06]) p.cyl('brass', at(5.84 + k, -0.06, 0.22), at(5.84 + k, -0.09, 0.235), 0.013, 0.013, 8);
      p.n('separator'); p.n('engine sensors', 4);
      for (let i = 0; i < 6; i++) { const a = -0.6 + i * 0.62; p.tube(i % 3 === 2 ? 'wire' : 'line', [at(5.66, Math.cos(a) * 0.2, Math.sin(a) * 0.2), at(5.78, Math.cos(a + 0.2) * 0.2, Math.sin(a + 0.2) * 0.2), at(5.9, Math.cos(a + 0.1) * 0.19, Math.sin(a + 0.1) * 0.19), at(6.0, Math.cos(a) * 0.205, Math.sin(a) * 0.205)], 0.008, 16); }
      p.n('engine tubes', 4); p.n('engine harnesses', 2);
    });
    // hot section: combustor and gas generator turbine
    mod('engB', 0.06, (p) => {
      p.lathe('engine', [[6.03, 0.1], [6.03, 0.19], [6.05, 0.19], [6.06, 0.17], [6.1, 0.195], [6.2, 0.2], [6.25, 0.185], [6.26, 0.2], [6.28, 0.2], [6.28, 0.1]], E.clone().setX(0), X, 44);
      p.lathe('hot', [[6.28, 0.1], [6.285, 0.175], [6.37, 0.165], [6.38, 0.185], [6.395, 0.185], [6.395, 0.1]], E.clone().setX(0), X, 44);
      for (const x of [6.05, 6.28]) p.bolts('steel', at(x), X, 0.185, 24, 0.006, 0.01);
      for (let i = 0; i < 12; i++) { const a = (i / 12) * 6.283; const q = (r, x) => at(x, Math.cos(a) * r, Math.sin(a) * r); p.cyl('brass', q(0.18, 6.1), q(0.222, 6.09), 0.011, 0.009, 8); p.tube('line', [q(0.218, 6.09), q(0.236, 6.12), q(0.225, 6.17)], 0.005, 6, 5); }
      p.torus('line', 0.226, 0.009, at(6.17), X, 40, 6); p.torus('wire', 0.214, 0.007, at(6.235), X, 40, 6);
      p.n('engine tubes', 4); p.n('engine harnesses', 2); p.n('engine sensors', 2);
    });
    // power turbine and exhaust frame
    mod('engC', 0.56, (p) => {
      p.lathe('hot', [[6.4, 0.1], [6.4, 0.185], [6.415, 0.185], [6.42, 0.17], [6.56, 0.185], [6.565, 0.205], [6.58, 0.205], [6.585, 0.19], [6.7, 0.2], [6.7, 0.21], [6.715, 0.21], [6.715, 0.19]], E.clone().setX(0), X, 44);
      p.lathe('dark', [[6.69, 0.19], [6.6, 0.18], [6.55, 0.1], [6.72, 0.06], [6.8, 0.0]], E.clone().setX(0), X, 32);
      for (const x of [6.415, 6.58, 6.715]) p.bolts('steel', at(x), X, 0.19, 24, 0.006, 0.01);
      for (let i = 0; i < 3; i++) { const a = i * 2.1; p.tube('line', [at(6.36, Math.cos(a) * 0.21, Math.sin(a) * 0.21), at(6.48, Math.cos(a) * 0.215, Math.sin(a) * 0.215), at(6.6, Math.cos(a + 0.2) * 0.22, Math.sin(a + 0.2) * 0.22)], 0.007, 10); }
      p.n('engine tubes', 2); p.n('engine mounts', 3);
    });
    // the turning parts inside
    const rot = (name, key, dx, f) => mod(name, dx, f, {spins: [{k: key, at: E, axis: X, s: 1, mirror: sd}]});
    rot('core', 'core', -0.22, (p) => {
      const t = '|engine2';
      for (let i = 0; i < 5; i++) disc(p, `steel${t}`, at(5.74 + i * 0.05), 0.06, 0.135 - i * 0.005, 26, 0.02);
      p.lathe(`steel${t}`, [[5.96, 0.05], [5.99, 0.07], [6.0, 0.14], [6.01, 0.14], [6.015, 0.05]], E.clone().setX(0), X, 30);
      p.cyl(`steel${t}`, at(5.68), at(6.36), 0.045, 0.045, 18);
      for (const x of [6.31, 6.36]) disc(p, `hot${t}`, at(x), 0.08, 0.15, 30, 0.018);
    });
    rot('pturb', 'engine', 0.34, (p) => {
      const t = '|engine2';
      for (const x of [6.46, 6.52]) disc(p, `hot${t}`, at(x), 0.08, 0.165, 32, 0.02);
      p.cyl(`steel${t}`, at(5.56), at(6.5), 0.024, 0.024, 14);
    });
    // nose gearbox: shaft in from the engine, turned 90° inboard
    node(`ngb${n}`, {inside: true, ex: [-0.75, 0.3, 1.35 * sd], open: {engines: [-0.85 * out, 0, 0.3 * out]}}, (p) => {
      p.side = sd;
      const c = V(5.1, 2.43, EZ);
      p.lathe('gearbox', [[-0.13, 0], [-0.13, 0.07], [-0.1, 0.12], [0.02, 0.135], [0.09, 0.13], [0.1, 0.155], [0.125, 0.155], [0.13, 0.06]], c, X, 30);
      p.lathe('gearbox', [[0, 0.1], [0.12, 0.1], [0.14, 0.125], [0.16, 0.125], [0.16, 0.05]], c, V(0, 0, -1), 26);
      for (let i = 0; i < 10; i++) { const a = (i / 10) * 6.283; p.box('gearbox', 0.16, 0.03, 0.008, c.x - 0.04, c.y + Math.cos(a) * 0.135, c.z + Math.sin(a) * 0.135, a, 0, 0); }
      p.bolts('steel', c.clone().add(V(0.125, 0, 0)), X, 0.142, 14, 0.007, 0.01);
      p.tube('line', [[5.06, 2.3, EZ], [5.1, 2.22, EZ - 0.1], [5.12, 2.24, EZ - 0.3]], 0.01, 12);
    });
    const ft = sd > 0 ? '|engine' : '';
    node(`ngbFair${n}`, {panel: sd > 0, cut: sd > 0 ? 'engine' : undefined, ex: [-1.25, 0.35, 1.55 * sd]}, (p) => {
      p.side = sd;
      const c = V(0, 2.44, EZ);
      // round barrel with a rolled lip and a recessed grille
      p.lathe(`skin${ft}`, [[5.24, 0.17], [5.22, 0.195], [5.0, 0.2], [4.93, 0.185], [4.895, 0.155], [4.9, 0.135], [4.95, 0.13]].reverse(), c, X, 40);
      p.lathe(`dark${ft}`, [[4.95, 0], [4.95, 0.132]], c, X, 24);
      for (let i = -3; i <= 3; i++) p.box(`antenna${ft}`, 0.012, 0.008, 2 * Math.sqrt(0.0165 - (i * 0.034) ** 2), 4.942, 2.44 + i * 0.034, EZ);
      p.lathe(`skin${ft}`, [[0.1, 0.125], [0.46, 0.14]], V(5.1, 2.44, EZ), V(0, 0, -1), 24);
    });
    node(`input${n}`, {ex: [0, 0.62, 0.75 * sd], spins: [{k: 'input', at: V(5.08, 2.43, 0), axis: Z, s: -1}]}, (p) => {
      p.side = sd;
      p.lathe('steel|input', [[0.44, 0], [0.44, 0.085], [0.455, 0.085], [0.46, 0.05], [0.78, 0.05], [0.785, 0.085], [0.8, 0.085], [0.8, 0]], V(5.08, 2.43, 0), Z, 26);
      for (const z of [0.48, 0.5, 0.74, 0.76]) p.torus('steel|input', 0.066, 0.006, V(5.08, 2.43, z), Z, 24, 5);
      p.box('dark', 0.006, 0.02, 0.24, 5.08, 2.48, 0.62);
    });
  }
  // ---------------------------------------------------------------- main transmission
  const prof = (y) => { // housing radius by height
    const T = [[1.98, 0.2], [2.02, 0.31], [2.16, 0.35], [2.22, 0.41], [2.5, 0.42], [2.54, 0.36], [2.6, 0.335], [2.8, 0.33], [2.86, 0.3], [2.96, 0.2]];
    let i = 0;
    while (i < T.length - 2 && T[i + 1][0] < y) i++;
    return lerp(T[i][1], T[i + 1][1], clamp((y - T[i][0]) / (T[i + 1][0] - T[i][0])));
  };
  const shellFn = (a, v) => { const y = lerp(2.97, 1.98, v); const r = prof(y); return V(M.x + Math.cos(a) * r, y, Math.sin(a) * r); };
  // the window looks forward and to port
  const A0 = 1.1;
  const A1 = 3.0;
  node('mgbDoor', {inside: true, panel: true, cut: 'mgb', ex: [-0.35, 1.0, 0.7]}, (p) => {
    p.shell('gearbox|mgb', 'gearbox|mgb', shellFn, A0, A1, 22, 0.1, 0.78, 22, 0.02, false, 'gearbox|mgb');
    for (let i = 0; i < 7; i++) { const a = A0 + 0.14 + i * 0.27; p.box('gearbox|mgb', 0.014, 0.26, 0.05, M.x + Math.cos(a) * 0.345, 2.7, Math.sin(a) * 0.345, 0, -a + 1.571); }
  });
  node('mgb', {inside: true, ex: [0, 0.9, 0]}, (p) => {
    p.shell('gearbox', 'gearbox', shellFn, A1 + 0.006, A0 + Math.PI * 2 - 0.006, 52, 0.0, 1, 34, 0.02, false, 'gearbox');
    p.shell('gearbox', 'gearbox', shellFn, A0, A1, 22, 0, 0.096, 4, 0.02, false, 'gearbox'); p.shell('gearbox', 'gearbox', shellFn, A0, A1, 22, 0.784, 1, 8, 0.02, false, 'gearbox');
    for (let i = 0; i < 14; i++) { const a = A1 + 0.15 + i * 0.3; p.box('gearbox', 0.014, 0.26, 0.05, M.x + Math.cos(a) * 0.345, 2.7, Math.sin(a) * 0.345, 0, -a + 1.571); }
    p.bolts('steel', V(M.x, 2.535, 0), Y, 0.39, 28, 0.008, 0.012); p.bolts('steel', V(M.x, 2.87, 0), Y, 0.27, 20, 0.008, 0.012);
    // input bosses at each side, tail take-off aft, accessories forward and below
    for (const s of [1, -1]) {
      p.lathe('gearbox', [[0, 0.17], [0.1, 0.14], [0.11, 0.16], [0.13, 0.16], [0.13, 0.08]], V(5.06, 2.43, s * 0.34), V(0, 0, s), 26); p.bolts('steel', V(5.06, 2.43, s * 0.47), V(0, 0, s), 0.145, 12, 0.007, 0.01);
      p.cyl('dark', V(4.62, 2.2, s * 0.2), V(4.36, 2.2, s * 0.2), 0.085, 0.085, 20); p.cyl('steel', V(4.4, 2.2, s * 0.2), V(4.36, 2.2, s * 0.2), 0.09, 0.09, 20); p.n('generators');
      p.cyl('line', V(4.66, 2.44, s * 0.24), V(4.5, 2.44, s * 0.24), 0.045, 0.045, 14); p.rbox('gearbox', 0.1, 0.1, 0.1, 0.015, 4.46, 2.44, s * 0.24); p.n('hydraulic pumps');
      p.cyl('dark', V(4.8, 2.05, s * 0.4), V(4.8, 1.92, s * 0.4), 0.04, 0.04, 12); p.n('filters');
      p.tube('line', [[4.6, 2.5, s * 0.25], [4.4, 2.62, s * 0.3], [4.25, 2.4, s * 0.36], [4.3, 2.0, s * 0.38]], 0.013, 24); p.tube('line', [[4.82, 2.06, s * 0.42], [4.7, 2.1, s * 0.5], [5.2, 2.08, s * 0.5], [5.42, 2.2, s * 0.28]], 0.011, 24);
      p.tube('hose', [[4.5, 2.16, s * 0.28], [4.3, 2.05, s * 0.42], [4.35, 1.9, s * 0.45]], 0.016, 14); p.tube('wire', [[4.4, 2.28, s * 0.16], [4.3, 2.5, s * 0.1], [4.5, 2.75, s * 0.2], [4.72, 2.8, s * 0.3]], 0.011, 20);
      p.n('oil lines', 4); p.n('transmission sensors', 4);
    }
    p.lathe('gearbox', [[0, 0.16], [0.14, 0.12], [0.15, 0.14], [0.17, 0.14], [0.17, 0.05]], V(5.26, 2.295, 0), V(0.986, -0.165, 0), 24);
    p.cyl('dark', V(4.95, 2.0, 0), V(4.95, 1.9, 0), 0.16, 0.13, 18); p.n('sumps', 2);
  });
  node('struts', {inside: true, ex: [0, 0.45, 0]}, (p) => {
    for (let i = 0; i < 8; i++) { const a = (i / 8) * 6.283 + 0.39; const t = V(M.x + Math.cos(a) * 0.31, 2.84, Math.sin(a) * 0.31); const b = V(M.x + Math.cos(a) * 0.66, 1.89, clamp(Math.sin(a) * 0.66, -0.5, 0.5)); p.cyl('steel', t, b, 0.02, 0.02, 10); p.cyl('gearbox', b, b.clone().lerp(t, 0.08), 0.034, 0.026, 10); p.n('support struts'); }
    p.torus('gearbox', 0.31, 0.022, V(M.x, 2.85, 0), Y, 40, 8);
  });
  // gears, all meshing at their real radii
  const gx = [0, 0.9, 0];
  const g = (name, spins, f) => node(name, {inside: true, ex: gx, open: {drive: [0, 0, 0]}, spins}, f);
  const mAxis = (k, s = 1) => ({k: 'rotor', at: M, axis: Y, s: s * k});
  g('gCombine', [mAxis(SUN)], (p) => { p.gear('steel|gears', V(M.x, 2.36, 0), Y, 0.29, 94, 0.07, 1, 0.5); p.gear('steel|gears', V(M.x, 2.68, 0), Y, 0.094, 48, 0.1, 1, 0.5); p.cyl('steel|gears', V(M.x, 2.3, 0), V(M.x, 2.72, 0), 0.05, 0.05, 16); for (let i = 0; i < 6; i++) { const a = i * 1.047; p.box('steel|gears', 0.13, 0.03, 0.03, M.x + Math.cos(a) * 0.1, 2.36, Math.sin(a) * 0.1, 0, -a); } });
  for (const s of [1, -1]) {
    const px = M.x - 0.11;
    const pz = Math.sqrt((0.29 * (1 + 52 / 141)) ** 2 - 0.11 ** 2) * s;
    if (Math.abs(pz) < 0.5) g(`gPin${s}`, [{k: 'rotor', at: V(px, 0, pz * 0.92), axis: Y, s: -PIN}], (p) => p.gear('steel|gears', V(px, 2.36, pz * 0.92), Y, 0.1, 40, 0.075, 1, 0.3));
  }
  const pr = 0.094 + 0.088;
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const c = V(M.x + Math.cos(a) * pr, 0, Math.sin(a) * pr);
    g(`gPlanet${i}`, [mAxis(1), {k: 'rotor', at: c, axis: Y, s: -((SUN - 1) * 48) / 45}], (p) => p.gear('steel|gears', V(c.x, 2.68, c.z), Y, 0.088, 45, 0.085, 1, 0.35));
  }
  g('gCarrier', [mAxis(1)], (p) => { p.lathe('steel|gears', [[2.745, 0.06], [2.745, 0.25], [2.765, 0.25], [2.775, 0.11], [2.95, 0.1]], M, Y, 36); p.cyl('steel|mast', V(M.x, 2.78, 0), V(M.x, 3.5, 0), 0.09, 0.09, 24); });
  node('gRing', {inside: true, ex: gx}, (p) => { p.torus('steel', 0.281, 0.016, V(M.x, 2.68, 0), Y, 60, 6); });
  // ---------------------------------------------------------------- rotor brake, tail shafts
  const segs = [[0, 1], [1, 2], [2, 3]];
  segs.forEach(([a, b], i) => {
    const A = SHAFT[a];
    const B = SHAFT[b];
    const d = B.clone().sub(A).normalize();
    const L = A.distanceTo(B);
    node(`tshaft${i}`, {inside: true, ex: [0.25 + i * 0.3, 0.55, 0], spins: [{k: 'tailShaft', at: A, axis: d}]}, (p) => {
      p.lathe('steel|tailshaft', [[0.02, 0], [0.02, 0.075], [0.035, 0.075], [0.04, 0.05], [L - 0.04, 0.05], [L - 0.035, 0.075], [L - 0.02, 0.075], [L - 0.02, 0]], A, d, 20);
      p.box('dark', L * 0.9, 0.004, 0.016, (A.x + B.x) / 2, (A.y + B.y) / 2 + 0.051, 0, 0, 0, Math.atan2(d.y, d.x));
      p.n('shaft couplings', 2);
    });
    node('', {inside: true, under: ['boom'], ex: [0.25 + i * 0.3, 0.35, 0]}, (p) => {
      const c = i === 0 ? A.clone().lerp(B, 0.52) : B;
      for (const q of i === 0 ? [c, B] : i === 1 ? [A.clone().lerp(B, 0.5), B] : [A.clone().lerp(B, 0.5)]) {
        p.torus('gearbox', 0.085, 0.024, q, d, 24, 8); p.rbox('rib', 0.04, 0.16, 0.16, 0.01, q.x, q.y - 0.14, 0); p.n('hanger bearings');
      }
      if (i > 0) { p.lathe('line', [[0, 0.07], [0.3, 0.07]], A.clone().addScaledVector(d, 0.4), d, 18); p.n('antiflail sleeves'); }
    });
  });
  node('brake', {inside: true, ex: [0.2, 0.8, 0], spins: [{k: 'tailShaft', at: SHAFT[0], axis: V(0.986, -0.165, 0).normalize()}]}, (p) => p.lathe('steel|tailshaft', [[0, 0.06], [0, 0.15], [0.012, 0.15], [0.012, 0.06]], SHAFT[0].clone().add(V(0.02, 0, 0)), V(0.986, -0.165, 0), 36));
  node('brakeCal', {inside: true, ex: [0.2, 0.8, 0]}, (p) => { p.rbox('gearbox', 0.07, 0.07, 0.1, 0.012, 5.49, 2.385, 0.04); p.rbox('gearbox', 0.07, 0.07, 0.1, 0.012, 5.46, 2.14, 0.04); p.tube('line', [[5.49, 2.42, 0.06], [5.4, 2.6, 0.2], [5.3, 2.62, 0.3]], 0.008, 12); p.n('brake calipers', 2); });
  // ---------------------------------------------------------------- intermediate gearbox, fin shaft, tail gearbox
  const top = V(TAIL.x - 0.06, 2.9, 0.02);
  const fd = top.clone().sub(IGB).normalize();
  node('igb', {inside: true, ex: [0.75, 0.45, 0]}, (p) => {
    p.lathe('gearbox', [[-0.13, 0.03], [-0.13, 0.09], [-0.1, 0.13], [0.05, 0.135], [0.07, 0.11], [0.1, 0.1]], IGB, X, 26);
    p.lathe('gearbox', [[0, 0.11], [0.12, 0.1], [0.13, 0.12], [0.15, 0.12], [0.15, 0.04]], IGB, fd, 24); p.bolts('steel', IGB.clone().addScaledVector(fd, 0.15), fd, 0.105, 10, 0.007, 0.01);
    for (let i = 0; i < 8; i++) { const a = (i / 8) * 6.283; p.box('gearbox', 0.12, 0.03, 0.008, IGB.x - 0.02, IGB.y + Math.cos(a) * 0.14, Math.sin(a) * 0.14, a); }
    p.n('gearbox sensors', 4);
  });
  node('finShaft', {inside: true, ex: [1.0, 0.45, 0.35], spins: [{k: 'tailShaft', at: IGB, axis: fd}]}, (p) => { const L = IGB.distanceTo(top); p.lathe('steel|finshaft', [[0.16, 0], [0.16, 0.06], [0.18, 0.06], [0.185, 0.042], [L - 0.17, 0.042], [L - 0.16, 0.06], [L - 0.14, 0.06], [L - 0.14, 0]], IGB, fd, 18); });
  node('tgb', {inside: true, ex: [1.05, 0.2, 0.65], open: {tail: [0, 0, 0.1]}}, (p) => {
    const c = V(TAIL.x, 3.0, 0.02);
    p.lathe('gearbox', [[-0.1, 0.04], [-0.1, 0.11], [-0.07, 0.145], [0.1, 0.15], [0.12, 0.17], [0.15, 0.17], [0.16, 0.13], [0.24, 0.12]], c, Z, 30);
    p.lathe('gearbox', [[-0.02, 0.1], [0.11, 0.1], [0.12, 0.115], [0.15, 0.115], [0.15, 0.04]], c.clone().addScaledVector(fd, 0), fd.clone().negate(), 22);
    p.bolts('steel', c.clone().add(V(0, 0, 0.15)), Z, 0.15, 14, 0.008, 0.01);
    for (let i = 0; i < 12; i++) { const a = (i / 12) * 6.283; p.box('gearbox', 0.05, 0.01, 0.12, c.x + Math.cos(a) * 0.155, c.y + Math.sin(a) * 0.155, c.z + 0.03, 0, 0, a); }
    p.tube('line', [[c.x - 0.15, 3.05, 0.1], [c.x - 0.25, 2.9, 0.06], [c.x - 0.3, 2.6, 0.04]], 0.009, 12); p.tube('wire', [[c.x + 0.12, 2.92, 0.1], [c.x + 0.16, 2.7, 0.05], [c.x + 0.02, 2.4, 0.04]], 0.01, 12);
    p.n('gearbox sensors', 4);
  });
  node('tgbFair', {panel: true, cut: 'fin', ex: [0.75, 0.4, 0.95]}, (p) => {
    p.lathe('skin|fin', [[0.04, 0.27], [0.2, 0.255], [0.28, 0.2], [0.3, 0.12]], V(TAIL.x, 3.0, 0), Z, 32);
    p.rbox('skin|fin', 0.4, 0.34, 0.16, 0.06, TAIL.x - 0.14, 3.1, 0.12, 0, 0, 1.05);
  });

  function disc(p, mat, c, r0, r1, n, w) {
    p.lathe(mat, [[-w * 0.5, 0.02], [-w * 0.5, r0], [w * 0.5, r0], [w * 0.5, 0.02]], c, X, 24);
    for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; const r = (r0 + r1) / 2; p.box(mat, w, r1 - r0, 0.004, c.x, c.y + Math.cos(a) * r, c.z + Math.sin(a) * r, a, 0.5, 0); }
  }
}
