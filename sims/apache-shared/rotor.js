// The rotor system: hub, four pitch housings with two dampers each, pitch links, swashplate, the fixed mast with the
// radome on top (it never turns), and the tail rotor: two teetering pairs of blades 55° apart.
import * as THREE from 'three';
import {V, clamp, lerp} from './geo.js';
import {RIG, SCISSOR, TAIL as TR, elbow, onSwash} from './linkage.js';

export const HUB = V(4.96, 3.6, 0);
// the whole rotor system stands this much higher: 3.73 m, between the AH-64A drawing (3.60) and the AH-64D front photo (3.80)
export const LIFT = 0.13;
export const TAIL = V(14.03, 3.0, 0.7);
const Y = V(0, 1, 0);
const ROD = [0.5, 2.6, 4.7].map((a) => Math.PI / 2 - a); // where the control rods stand round the mast, as rotor angles
const AT = -0.56; // the scissors, behind every second blade

/** Blade surfaces along +z from the axis: chord along x with the leading edge at +x. prof(r) → {c, le, t, tw}. */
function blade(p, mat, r0, r1, n, prof, at) {
  const pt = (top) => (r, q) => {
    const v = clamp(q);
    const b = prof(r);
    const x = b.le - v * b.c;
    const th = b.t * 2.6 * (0.2969 * Math.sqrt(v) - 0.126 * v - 0.3516 * v * v + 0.2843 * v ** 3 - 0.1 * v ** 4) * (top ? 1 : -0.72);
    const c = Math.cos(b.tw);
    const s = Math.sin(b.tw);
    const xx = x - b.mid;
    return V(b.mid + xx * c - th * s, xx * s + th * c, r).applyMatrix4(at);
  };
  // dr x dv = z x (-x) = -y
  p.shell(mat, mat, pt(true), r0, r1, n, 0, 1, 12, 0, true);
  p.shell(mat, mat, pt(false), r0, r1, n, 0, 1, 12, 0, false);
  for (const [r, f] of [[r0, true], [r1, false]]) p.shell(mat, mat, (v, u) => pt(true)(r, v).lerp(pt(false)(r, v), u), 0, 1, 10, 0, 1, 1, 0, f);
}

export function buildRotor(add) {
  const node = (n, o, f) => add(n, {...o, dy: LIFT}, f);
  const rotSpin = [{k: 'rotor', at: HUB, axis: Y}];
  // ---------------------------------------------------------------- fixed parts
  node('mast', {ex: [0, 1.35, 0]}, (p) => {
    p.lathe('head', [[0, 0.27], [0.04, 0.27], [0.08, 0.19], [0.12, 0.155], [0.34, 0.148]], V(4.96, 2.9, 0), Y, 32);
    p.bolts('steel', V(4.96, 2.94, 0), Y, 0.245, 16, 0.011, 0.014);
    // the polished sleeve the swashplate slides on, its seal, and the rubber bellows under it (photo rotorhead_close)
    p.lathe('steel', [[0, 0.142], [0.16, 0.142], [0.18, 0.15], [0.2, 0.15], [0.205, 0.12], [0.26, 0.12]], V(4.96, 3.19, 0), Y, 40); for (const y of [3.4, 3.425]) p.torus('dark', 0.15, 0.014, V(4.96, y, 0), Y, 36, 8);
    p.lathe('hose', Array.from({length: 13}, (_, i) => [i * 0.0065, i % 2 ? 0.172 : 0.153]), V(4.96, 2.965, 0), Y, 32); for (const a of ROD) p.lathe('hose', Array.from({length: 9}, (_, i) => [i * 0.011, (i % 2 ? 0.034 : 0.027) - i * 0.0008]), V(4.96 + Math.sin(a) * 0.372, 2.885, Math.cos(a) * 0.372), Y, 18); // where the control rods come through the deck
    p.n('rotor boots', 4);
  });
  node('derot', {ex: [0, 2.35, 0], open: {head: [0, 0.3, 0]}}, (p) => {
    // the stand for the radome: fixed, it comes up through the hollow hub
    p.lathe('head', [[0, 0.125], [0.17, 0.125], [0.175, 0.16], [0.34, 0.16], [0.35, 0.19], [0.41, 0.195], [0.42, 0.13], [0.6, 0.125]], V(4.96, 3.72, 0), Y, 36);
    p.bolts('steel', V(4.96, 4.125, 0), Y, 0.175, 20, 0.008, 0.01);
    for (let i = 0; i < 12; i++) { const a = (i / 12) * 6.283; p.box('head', 0.012, 0.12, 0.02, 4.96 + Math.cos(a) * 0.165, 3.97, Math.sin(a) * 0.165, 0, -a, 0); }
    p.rbox('box', 0.1, 0.13, 0.1, 0.015, 4.85, 4.25, 0.1); p.rbox('box', 0.11, 0.12, 0.11, 0.015, 5.07, 4.23, -0.09); p.rbox('dark', 0.1, 0.1, 0.09, 0.01, 5.0, 4.24, 0.13);
    for (const a of [0.4, 1.7, 2.9, 4.2, 5.4]) p.tube('hose', [[4.96 + Math.cos(a) * 0.15, 4.1, Math.sin(a) * 0.15], [4.96 + Math.cos(a) * 0.21, 4.2, Math.sin(a) * 0.21], [4.96 + Math.cos(a + 0.3) * 0.17, 4.34, Math.sin(a + 0.3) * 0.17]], 0.012, 12);
    p.cyl('head', V(4.96, 4.28, 0), V(4.96, 4.345, 0), 0.13, 0.24, 24);
    for (const s of [1, -1]) { p.tube('hose', [[4.96, 4.335, s * 0.4], [4.94, 4.29, s * 0.36], [4.93, 4.28, s * 0.26], [4.95, 4.22, s * 0.21], [4.96, 4.16, s * 0.17]], 0.013, 18); p.cyl('antenna', V(4.96, 4.35, s * 0.41), V(4.96, 4.3, s * 0.41), 0.018, 0.018, 8); p.tube('hose', [[4.9, 4.14, s * 0.17], [4.88, 4.16, s * 0.24], [4.9, 4.2, s * 0.25], [4.92, 4.22, s * 0.18]], 0.013, 12); }
  });
  // radome: a flat round shell, the port half opens
  // measured off the front photo: 1.31 m across, 0.46 m tall
  const RC = V(4.96, 4.572, 0);
  const dome = (a, v) => {
    const t = (v - 0.5) * Math.PI; // -90..90
    const cr = Math.cos(t);
    const sr = Math.sin(t);
    const r = 0.47 + 0.186 * Math.sign(cr) * Math.abs(cr) ** 0.8;
    return V(RC.x + Math.cos(a) * r * clamp(v * 14), RC.y - 0.228 * Math.sign(sr) * Math.abs(sr) ** 0.9, RC.z + Math.sin(a) * r * clamp(v * 14) * 1);
  };
  node('radomeP', {panel: true, cut: 'radome', ex: [-0.1, 3.75, 0.55], open: {head: [0, 0.42, 0.0]}}, (p) => p.shell('skin2|radome', 'dark|radome', dome, 0.02, Math.PI + 0.12, 36, 0, 0.86, 26, 0.022, false, 'skin2|radome'));
  node('radomeS', {ex: [0, 3.35, -0.3], open: {head: [0, 0.42, 0]}}, (p) => {
    p.shell('skin2', 'dark', dome, Math.PI + 0.126, Math.PI * 2 + 0.014, 34, 0, 0.86, 26, 0.022, false, 'skin2');
    p.shell('skin2', 'dark', dome, 0, Math.PI * 2, 56, 0.862, 1, 6, 0.022, false, 'skin2');
    for (let i = 0; i < 40; i++) { const a = (i / 40) * 6.283; const q = dome(a, 0.84); p.cyl('antenna', q, q.clone().add(V(Math.cos(a) * 0.004, -0.003, Math.sin(a) * 0.004)), 0.008, 0.007, 6); }
  });
  node('radar', {ex: [0, 3.05, 0], open: {head: [0, 0.42, 0]}}, (p) => {
    p.lathe('box', [[0, 0.1], [0, 0.36], [0.02, 0.4], [0.04, 0.4], [0.05, 0.1], [0.12, 0.1]], V(4.96, 4.385, 0), Y, 32);
    // antenna slab on its turntable, electronics behind it
    p.rbox('box', 0.06, 0.2, 0.98, 0.015, 4.84, 4.58, 0, 0, 0.5, 0.1);
    for (let i = 0; i < 11; i++) p.box('line', 0.008, 0.17, 0.012, 4.805 + (i - 5) * 0.0405, 4.585, (5 - i) * 0.074 + 0.02, 0, 0.5, 0.1);
    p.rbox('dark', 0.26, 0.2, 0.3, 0.015, 5.12, 4.56, -0.12); p.rbox('box', 0.22, 0.22, 0.22, 0.015, 5.08, 4.57, 0.2); p.rbox('armour', 0.16, 0.12, 0.2, 0.01, 5.3, 4.53, 0.08);
    p.tube('line', [[5.15, 4.67, 0.2], [5.28, 4.71, 0.16], [5.4, 4.65, 0.0], [5.36, 4.49, -0.08]], 0.035, 20, 10);
    for (const z of [-0.2, 0, 0.14]) p.tube('wire', [[5.0, 4.47, z], [5.02, 4.43, z + 0.04], [4.96, 4.39, z * 0.4]], 0.01, 10);
    p.n('radar boxes', 4);
    // more of the drawing's radome avionics: a second deck of boxes, waveguide, cable loops to the turntable
    p.rbox('box', 0.2, 0.16, 0.24, 0.015, 5.28, 4.56, -0.2); p.rbox('dark', 0.16, 0.18, 0.18, 0.012, 5.1, 4.56, -0.4); p.rbox('box', 0.2, 0.15, 0.16, 0.012, 5.2, 4.54, 0.4); p.rbox('box', 0.5, 0.02, 0.8, 0.008, 5.16, 4.45, 0);
    for (const z of [-0.36, -0.12, 0.12, 0.36]) { p.cyl('steel', V(5.0, 4.44, z), V(4.88, 4.56, z * 0.9), 0.012, 0.012, 8); p.cyl('brass', V(5.19, 4.5, z * 0.7), V(5.215, 4.5, z * 0.7), 0.014, 0.012, 8); }
    p.tube('line', [[4.88, 4.64, 0.36], [4.98, 4.72, 0.36], [5.1, 4.71, 0.3], [5.16, 4.66, 0.22]], 0.022, 18, 8); p.tube('wire', [[5.2, 4.47, 0.46], [5.05, 4.46, 0.5], [4.9, 4.47, 0.4], [4.86, 4.5, 0.25]], 0.011, 18);
  });
  // ---------------------------------------------------------------- swashplate: the lower ring stands still, the star above it turns. linkage.js says where they are
  const HY = HUB.y; const from = (q) => V(HUB.x + q[0], HY + q[1], HUB.z + q[2]);
  const pol = (A, r, y) => V(HUB.x + Math.sin(A) * r, HY + y, HUB.z + Math.cos(A) * r); // rotor angle, radius, height from the hub
  const tilt = (S) => { const w = S.head.w; const n = Math.hypot(w.P, w.Q); const m = new THREE.Matrix4().makeTranslation(HUB.x, HY + w.y, HUB.z); if (n > 1e-6) m.multiply(new THREE.Matrix4().makeRotationAxis(V(-w.Q / n, 0, w.P / n), Math.atan(n))); return m.multiply(new THREE.Matrix4().makeTranslation(-HUB.x, -HY - RIG.star, -HUB.z)); };
  const turned = (S) => { const R = (a) => about(HUB, Y, a); return R(-S.head.a).multiply(tilt(S)).multiply(R(S.head.a)); };
  node('swashFixed', {ex: [0, 1.55, 0], local: tilt}, (p) => {
    p.lathe('head', [[0, 0.256], [0, 0.262], [0.012, 0.272], [0.024, 0.273], [0.03, 0.284], [0.065, 0.284], [0.075, 0.262], [0.075, 0.205], [0.035, 0.22], [0, 0.256]], V(4.96, HY - 0.545, 0), Y, 44); p.bolts('steel', V(4.96, HY - 0.545, 0), V(0, -1, 0), 0.264, 16, 0.006, 0.01); // as deep as the front photo shows it
    for (const a of ROD) { // the broad arms its control rods push on (photo rotorhead_close)
      const o = [[0.26, -0.1], [0.4, -0.052], [0.425, 0], [0.4, 0.052], [0.26, 0.1]]; const c = Math.sin(a); const d = Math.cos(a);
      for (const y of [-0.52, -0.485]) { const g = new THREE.Shape(o.map(([r, t]) => new THREE.Vector2(r, t))); const q = new THREE.ExtrudeGeometry(g, {depth: 0.014, bevelEnabled: true, bevelThickness: 0.003, bevelSize: 0.003, bevelOffset: -0.003, bevelSegments: 1}); q.applyMatrix4(new THREE.Matrix4().makeBasis(V(c, 0, d), V(d, 0, -c), V(0, -1, 0)).setPosition(4.96, HY + y, 0)); p.add(q, 'head'); }
      p.cyl('steel', pol(a, 0.385, -0.475), pol(a, 0.385, -0.545), 0.014, 0.014, 8); p.n('actuator lugs');
    }
  });
  node('swashTurn', {ex: [0, 1.75, 0], spins: rotSpin, local: turned}, (p) => {
    p.lathe('head', [[0, 0.2], [0, 0.27], [0.02, 0.285], [0.06, 0.28], [0.085, 0.25], [0.125, 0.238], [0.135, 0.226], [0.135, 0.19], [0, 0.2]], V(4.96, HY - 0.45, 0), Y, 44);
    p.bolts('steel', V(4.96, HY - 0.315, 0), Y, 0.208, 20, 0.008, 0.01);
    // the star's four arms, each with a clevis for its pitch link
    const arm = (A, R, w) => {
      const c = Math.sin(A); const d = Math.cos(A); const X = V(c, 0, d); const T = V(d, 0, -c); const at = (r, t, y) => pol(A, r, y).addScaledVector(T, t);
      const f = (u, v) => { const k = v * Math.PI * 2; const cs = Math.cos(k); const sn = Math.sin(k); const r = lerp(0.22, R - 0.035, u); return at(r, lerp(w, 0.03, u) * Math.sign(cs) * Math.abs(cs) ** 0.4, -0.41 + lerp(0.042, 0.024, u) * Math.sign(sn) * Math.abs(sn) ** 0.4); };
      p.shell('head', 'head', f, 0, 1, 6, 0, 1, 24, 0, false); for (const t of [1, -1]) { const g = at(0.31, t * w * 0.5, -0.385); p.rbox('head', 0.012, 0.016, 0.15, 0.004, g.x, g.y, g.z, 0, A); }
      for (const t of [0.032, -0.032]) p.cyl('head', at(R, t - 0.007, -0.4), at(R, t + 0.007, -0.4), 0.034, 0.034, 16);
      p.rbox('head', 0.078, 0.05, 0.05, 0.01, ...at(R - 0.045, 0, -0.405).toArray(), 0, A); p.cyl('brass', at(R, -0.056, -0.4), at(R, 0.056, -0.4), 0.012, 0.012, 8); for (const t of [0.048, -0.048]) p.cyl('brass', at(R, t - 0.006, -0.4), at(R, t + 0.006, -0.4), 0.019, 0.019, 6);
      return X;
    };
    for (let k = 0; k < 4; k++) arm((k * Math.PI) / 2 + RIG.ahead, RIG.R, 0.085);
    for (const k of [1, 3]) { const A = (k * Math.PI) / 2 + AT; p.cyl('head', pol(A, 0.26, -0.41), pol(A, SCISSOR.R - 0.02, -0.402), 0.034, 0.026, 12); p.ball('head', 0.036, ...pol(A, SCISSOR.R, -0.4).toArray(), 14); }
    p.n('swashplate bolts', 20);
  });
  // the rods, cranks and servos that push the lower ring from under the deck
  ROD.forEach((a, i) => {
    const C = [0.45, -0.98]; const L = 0.1; const top0 = [0.385, -0.51]; const tip = (q) => [C[0] - L * Math.cos(q), C[1] + L * Math.sin(q)]; const len = Math.hypot(top0[0] - tip(0)[0], top0[1] - tip(0)[1]);
    const solve = (S) => { const t = onSwash(S.head.w, a, 0.385, -0.11); const top = [Math.hypot(t[0], t[2]), t[1]]; let lo = -1.2; let hi = 1.2; for (let n = 0; n < 24; n++) { const q = (lo + hi) / 2; const e = tip(q); if (top[1] - e[1] > Math.sqrt(Math.max(0, len * len - (top[0] - e[0]) ** 2))) lo = q; else hi = q; } return {t, q: (lo + hi) / 2}; };
    const end = (q) => [C[0] + 0.085 * Math.cos(q), C[1] - 0.085 * Math.sin(q)]; const P2 = ([r, y]) => pol(a, r, y); const T = [0.53, -1.36]; const axis = V(Math.cos(a), 0, -Math.sin(a));
    node(`swashRod${i}`, {ex: [0, 1.3, 0], local: (S) => { const o = solve(S); return aim(P2(top0), P2(tip(0)), from(o.t), P2(tip(o.q))); }}, (p) => {
      const b = P2(top0); const e = P2(tip(0)); p.cyl('steel', b, e, 0.015, 0.015, 12); for (const k of [0.44, 0.82]) p.cyl('steel', b.clone().lerp(e, k - 0.02), b.clone().lerp(e, k + 0.02), 0.025, 0.025, 6);
      for (const q of [b, e]) p.torus('steel', 0.019, 0.009, q, axis, 16, 8); p.n('control rods');
    });
    node(`swashCrank${i}`, {ex: [0, 1.2, 0], inside: true, local: (S) => about(P2(C), axis, -solve(S).q)}, (p) => {
      const c = P2(C); for (const t of [0.018, -0.018]) { const o = (v) => v.clone().addScaledVector(axis, t); p.cyl('gearbox', o(c), o(P2(tip(0))), 0.022, 0.015, 10); p.cyl('gearbox', o(c), o(P2(end(0))), 0.022, 0.015, 10); }
      p.cyl('steel', c.clone().addScaledVector(axis, 0.05), c.clone().addScaledVector(axis, -0.05), 0.016, 0.016, 12); for (const q of [tip(0), end(0)]) p.cyl('steel', P2(q).addScaledVector(axis, 0.032), P2(q).addScaledVector(axis, -0.032), 0.008, 0.008, 8); p.n('bellcranks');
    });
    node(`swashServo${i}`, {ex: [0, 1.15, 0], inside: true, local: (S) => aim(P2(end(0)), P2(T), P2(end(solve(S).q)), P2(T))}, (p) => { const e = P2(end(0)); const t = P2(T); p.cyl('steel', e, e.clone().lerp(t, 0.5), 0.012, 0.012, 12); p.torus('steel', 0.016, 0.007, e, axis, 14, 6); });
    node(`swashServoBody${i}`, {ex: [0, 1.1, 0], inside: true}, (p) => {
      const e = P2(end(0)); const t = P2(T); const u = e.clone().lerp(t, 0.36); p.cyl('gearbox', u, t, 0.042, 0.042, 20); p.lathe('gearbox', [[-0.01, 0.02], [0, 0.048], [0.02, 0.048], [0.025, 0.03]], u, t.clone().sub(u), 18); p.rbox('gearbox', 0.09, 0.09, 0.09, 0.014, t.x, t.y, t.z, 0, a); p.bolts('steel', t, t.clone().sub(u), 0.03, 4, 0.006, 0.05);
      for (const k of [0.1, 0.75]) { const q = u.clone().lerp(t, k).addScaledVector(axis, 0.045); p.tube('steel', [q, q.clone().addScaledVector(axis, 0.03).add(V(0, -0.05, 0)), q.clone().addScaledVector(axis, 0.02).add(V(0, -0.22 + k * 0.1, 0))], 0.006, 8); p.ball('steel', 0.01, q.x, q.y, q.z, 8); } p.n('actuators'); p.n('servo lines', 2);
    });
  });
  // ---------------------------------------------------------------- hub and arms
  node('hub', {ex: [0, 1.95, 0], spins: rotSpin}, (p) => {
    p.lathe('head', [[-0.2, 0.13], [-0.2, 0.24], [-0.16, 0.27], [-0.1, 0.25], [-0.085, 0.33], [-0.055, 0.34], [-0.05, 0.2], [0.05, 0.2], [0.05, 0.145], [-0.2, 0.13]], HUB, Y, 36); // the bore has a wall, so you can't see out through it
    p.torus('steel', 0.2, 0.018, V(4.96, 3.4, 0), Y, 32, 8);
  });
  node('hubTop', {ex: [0, 2.15, 0], spins: rotSpin, open: {head: [0, 0.2, 0]}}, (p) => {
    p.lathe('head', [[0.05, 0.2], [0.055, 0.34], [0.085, 0.33], [0.1, 0.22], [0.15, 0.2], [0.15, 0.14], [0.05, 0.14]], HUB, Y, 36);
    p.bolts('steel', V(4.96, 3.665, 0), Y, 0.28, 12, 0.014, 0.02); p.n('hub bolts', 12);
    p.bolts('brass', V(4.96, 3.73, 0), Y, 0.17, 12, 0.009, 0.012);
  });
  for (let k = 0; k < 4; k++) {
    const az = (k * Math.PI) / 2;
    const base = new THREE.Matrix4().makeTranslation(HUB.x, HUB.y, HUB.z).multiply(new THREE.Matrix4().makeRotationY(az));
    const pv = (x, y, z) => V(x, y, z).applyMatrix4(base);
    const radial = V(0, 0, 1).applyAxisAngle(Y, az);
    const flapAxis = V(1, 0, 0).applyAxisAngle(Y, az);
    const hinge = pv(0, 0, 0.3);
    // the blade flaps on its hinge and turns in pitch, as far as its link says (linkage.js)
    const flapM = (S) => about(hinge, flapAxis, -S.head.blades[k].flap);
    const feather = (S) => flapM(S).multiply(about(HUB, radial, S.head.blades[k].pitch));
    const P = (p) => ({
      rbox: (m, w, h, d, r, x, y, z, ...e) => { const q = pv(x, y, z); p.rbox(m, w, h, d, r, q.x, q.y, q.z, 0, az + (e[0] || 0), 0); },
      cyl: (m, a, b, ...e) => p.cyl(m, pv(...a), pv(...b), ...e),
    });
    const out = (d, y = 0) => [radial.x * d, y, radial.z * d];
    node(`arm${k}`, {ex: [0, 1.95, 0], exl: out(0.45), spins: rotSpin, local: feather}, (p) => {
      const q = P(p);
      q.rbox('head', 0.24, 0.21, 0.3, 0.04, 0, 0, 0.42); q.rbox('head', 0.3, 0.19, 0.5, 0.045, 0, 0, 0.72); q.rbox('head', 0.32, 0.2, 0.18, 0.04, 0, 0, 1.0);
      for (const y of [0.098, 0.108]) q.rbox(y > 0.1 ? 'antenna' : 'steel', 0.1, 0.006, 0.56, 0.002, 0, y, 0.64);
      // side ribs, the blade-fold fork bolts and the standing de-ice cable clamps (close-ups: rotorhead_close, rotorhead_radome_crew)
      for (const s of [1, -1]) { for (const z of [0.6, 0.72, 0.84]) q.rbox('head', 0.02, 0.15, 0.03, 0.006, s * 0.15, 0, z); q.cyl('steel', [s * 0.11, -0.125, 1.0], [s * 0.11, 0.125, 1.0], 0.016, 0.016, 12); q.cyl('head', [s * 0.11, 0.12, 1.0], [s * 0.11, 0.135, 1.0], 0.026, 0.024, 10); }
      for (const z of [0.46, 0.66, 0.9]) q.cyl('steel', [0.0, 0.1, z], [0.0, 0.17, z], 0.006, 0.006, 6);
      p.tube('wire', [pv(0.02, 0.17, 0.46), pv(0.04, 0.18, 0.56), pv(0.02, 0.165, 0.66), pv(0.05, 0.18, 0.78), pv(0.02, 0.165, 0.9), pv(0.1, 0.1, 1.08), pv(0.1, 0.06, 1.2)], 0.006, 30);
      for (const z of [0.36, 0.54]) q.rbox('antenna', 0.018, 0.05, 0.018, 0.004, -0.11, 0.11, z);
      p.n('strap packs');
      q.cyl('steel', [0, -0.1, 1.02], [0, 0.1, 1.02], 0.032, 0.032, 14);
      // lead-lag link and the blade's root forks
      q.rbox('head', 0.32, 0.12, 0.14, 0.02, 0, 0, 1.13); p.n('lead-lag links');
      for (const x of [-0.13, 0.13]) { q.cyl('steel', [x, -0.075, 1.14], [x, 0.085, 1.14], 0.022, 0.022, 12); q.cyl('head', [x, -0.055, 1.14], [x, 0.07, 1.14], 0.04, 0.04, 14); }
      // pitch horn: a forged arm with a clevis over the link (photo rotorhead_close)
      const h = RIG.horn; q.cyl('head', [0.1, -0.02, 0.46], [h[0] - 0.035, h[1] + 0.012, h[2] + 0.02], 0.044, 0.026, 14); q.rbox('head', 0.05, 0.04, 0.075, 0.01, h[0] - 0.035, h[1] + 0.008, h[2]);
      for (const z of [0.031, -0.031]) q.cyl('head', [h[0], h[1], h[2] + z - 0.006], [h[0], h[1], h[2] + z + 0.006], 0.03, 0.03, 16);
      q.cyl('brass', [h[0], h[1], h[2] - 0.052], [h[0], h[1], h[2] + 0.052], 0.011, 0.011, 8); for (const z of [0.045, -0.045]) q.cyl('brass', [h[0], h[1], h[2] + z - 0.006], [h[0], h[1], h[2] + z + 0.006], 0.018, 0.018, 6);
      q.rbox('head', 0.05, 0.05, 0.05, 0.01, 0, -0.1, 0.5); p.n('droop stops'); p.n('pitch horns');
      p.tube('hose', [pv(0.05, 0.1, 0.3), pv(0.1, 0.14, 0.5), pv(0.06, 0.12, 0.8), pv(0.08, 0.06, 1.05)], 0.007, 16);
    });
    node(`damper${k}`, {ex: [0, 1.95, 0], exl: out(0.45, 0.16), spins: rotSpin, local: feather, openl: {head: out(0.1, 0.14)}}, (p) => {
      const q = P(p);
      for (const s of [1, -1]) {
        q.rbox('head', 0.085, 0.16, 0.42, 0.025, s * 0.185, 0.01, 0.7); q.rbox('antenna', 0.014, 0.12, 0.34, 0.012, s * 0.226, 0.01, 0.7);
        q.rbox('head', 0.016, 0.06, 0.2, 0.008, s * 0.234, 0.01, 0.7);
        for (const z of [0.46, 0.94]) { q.cyl('steel', [s * 0.175, 0.01, z - 0.05], [s * 0.175, 0.01, z + 0.05], 0.024, 0.024, 10); q.cyl('brass', [s * 0.175, -0.05, z + (z < 0.7 ? -0.05 : 0.05)], [s * 0.175, 0.07, z + (z < 0.7 ? -0.05 : 0.05)], 0.02, 0.02, 10); }
        for (const z of [0.56, 0.84]) for (const y of [-0.03, 0.05]) q.cyl('steel', [s * 0.23, y, z], [s * 0.246, y, z], 0.008, 0.008, 6);
        p.n('dampers');
      }
    });
    const F0 = [RIG.foot[0], RIG.star, RIG.foot[1]];
    node(`link${k}`, {ex: [0, 1.85, 0], exl: out(0.2), spins: rotSpin, local: (S) => { const b = S.head.blades[k]; return aim(pv(...F0), pv(...RIG.horn), pv(...b.foot), pv(...b.horn)); }}, (p) => {
      const a = pv(...RIG.horn); const b = pv(...F0); const at = (u) => b.clone().lerp(a, u); const ax = radial.clone();
      p.cyl('steel', at(0.04), at(0.96), 0.013, 0.013, 12); p.cyl('dark', at(0.24), at(0.76), 0.02, 0.02, 16); // the barrel that sets its length, between two lock nuts
      for (const u of [0.25, 0.75]) { p.cyl('steel', at(u - 0.025), at(u + 0.025), 0.025, 0.025, 6); p.cyl('steel', at(u - 0.04), at(u - 0.028), 0.021, 0.021, 10); }
      for (const u of [0.4, 0.52, 0.6]) p.cyl('steel', at(u), at(u + 0.012), 0.0205, 0.0205, 16, true);
      for (const [q, t] of [[b, V(Math.cos(az + RIG.ahead), 0, -Math.sin(az + RIG.ahead))], [a, ax]]) { p.torus('steel', 0.02, 0.011, q, t, 20, 8); p.cyl('dark', q.clone().addScaledVector(t, -0.024), q.clone().addScaledVector(t, 0.024), 0.019, 0.019, 14); } // rod ends with rubber boots
      p.n('pitch links'); p.n('link nuts', 2);
    });
    if (k % 2) { // scissors: they turn the star with the hub
      const A = az + AT; const t = V(Math.cos(A), 0, -Math.sin(A)); const pt = ([r, y]) => pol(A, r, y); const f0 = [SCISSOR.R, RIG.star]; const e0 = elbow(f0);
      const now = (S) => { const q = onSwash(S.head.w, S.head.a + A, SCISSOR.R); const f = [Math.hypot(q[0], q[2]), q[1]]; return {f, e: elbow(f)}; };
      node(`linkArm${k}`, {ex: [0, 1.85, 0], exl: out(0.3), spins: rotSpin, local: (S) => aim(pt(SCISSOR.top), pt(e0), pt(SCISSOR.top), pt(now(S).e))}, (p) => {
        p.cyl('head', pt(SCISSOR.top), pt(e0), 0.034, 0.028, 18); for (const q of [pt(SCISSOR.top), pt(e0)]) p.cyl('head', q.clone().addScaledVector(t, -0.04), q.clone().addScaledVector(t, 0.04), 0.038, 0.038, 18);
        p.cyl('brass', pt(e0).addScaledVector(t, -0.052), pt(e0).addScaledVector(t, 0.052), 0.018, 0.018, 6); p.n('scissors');
      });
      node(`linkLeg${k}`, {ex: [0, 1.75, 0], exl: out(0.35), spins: rotSpin, local: (S) => { const o = now(S); return aim(pt(e0), pt(f0), pt(o.e), pt(o.f)); }}, (p) => {
        const a = pt(e0).addScaledVector(t, 0.058); const b = pt(f0).addScaledVector(t, 0.03); p.cyl('head', a, b, 0.026, 0.02, 14); p.cyl('head', a.clone().addScaledVector(t, -0.018), a.clone().addScaledVector(t, 0.014), 0.036, 0.036, 16); p.ball('head', 0.034, ...b.toArray(), 14); p.cyl('head', b.clone().addScaledVector(t, -0.04), b.clone().addScaledVector(t, 0.045), 0.012, 0.012, 8);
      });
    }
    node(`blade${k}`, {ex: [0, 1.95, 0], exl: out(1.35), spins: rotSpin, local: feather, blade: true}, (p) => {
      const root = (r) => {
        const k1 = clamp((r - 1.1) / 0.55);
        const k2 = k1 * k1 * (3 - 2 * k1);
        const sw = Math.max(0, r - 6.86) * Math.tan((20 * Math.PI) / 180);
        const c = lerp(0.24, 0.533, k2) - Math.max(0, r - 6.86) * 0.12;
        return {c, le: lerp(0.12, 0.16, k2) - sw, t: lerp(0.1, 0.05, k2), tw: (-(9 * Math.PI) / 180) * (r / 7.315 - 0.75), mid: 0};
      };
      blade(p, 'blade|blades', 1.1, 7.315, 64, root, base);
      const q = P(p);
      q.rbox('blade|blades', 0.24, 0.1, 0.3, 0.035, 0, 0, 1.3);
      // bolt heads lie almost flush in the blade root (close-up photos)
      for (let i = 0; i < 8; i++) {
        const r = 1.34 + i * 0.045; const x = 0.02 - (i % 2) * 0.1; const b = root(r); const v = clamp((b.le - x) / b.c);
        const th = b.t * 2.6 * (0.2969 * Math.sqrt(v) - 0.126 * v - 0.3516 * v * v + 0.2843 * v ** 3 - 0.1 * v ** 4); const h = r < 1.44 ? 0.05 : x * Math.sin(b.tw) + th * Math.cos(b.tw); // on the root block, then on the blade
        q.cyl('steel|blades', [x, h - 0.01, r], [x, h + 0.004, r], 0.011, 0.01, 8);
      }
    });
  }
  // ---------------------------------------------------------------- tail rotor: the pedals slide a ring along the mast, the spider turning in it pulls four links, and the blades change pitch
  const Z = V(0, 0, 1); const ZS = 0.45; const OPEN = {tail: [0, 0, 0.42]}; const HR = 0.24; // where the ring stands, and how far out the pitch horns are
  const tSpin = [{k: 'tail', at: TAIL, axis: Z, s: -1}]; const slid = (S) => new THREE.Matrix4().makeTranslation(0, 0, -S.tailSlide);
  add('tailMast', {ex: [1.1, 0.2, 1.0], open: OPEN}, (p) => {
    p.lathe('head', [[-0.06, 0.12], [0.0, 0.13], [0.05, 0.13], [0.07, 0.09], [0.09, 0.078]], V(TAIL.x, TAIL.y, 0.2), Z, 28); p.cyl('steel', V(TAIL.x, TAIL.y, 0.26), V(TAIL.x, TAIL.y, 0.66), 0.058, 0.058, 28); // the polished mast the ring slides on
    p.bolts('steel', V(TAIL.x, TAIL.y, 0.25), Z, 0.11, 10, 0.009, 0.012);
    p.lathe('hose', Array.from({length: 11}, (_, i) => [i * 0.009, i % 2 ? 0.084 : 0.068]), V(TAIL.x, TAIL.y, 0.285), Z, 24); p.n('rotor boots');
    // the bracket the lever turns in, and the servo's end coming out of the fin
    for (const y of [0.045, -0.045]) p.rbox('head', 0.06, 0.014, 0.17, 0.005, TAIL.x - 0.26, TAIL.y + y, 0.292); p.rbox('head', 0.08, 0.13, 0.03, 0.01, TAIL.x - 0.25, TAIL.y, 0.21);
    p.cyl('head', V(TAIL.x - 0.35, TAIL.y, 0.12), V(TAIL.x - 0.35, TAIL.y, 0.27), 0.034, 0.034, 16); p.torus('steel', 0.03, 0.008, V(TAIL.x - 0.35, TAIL.y, 0.27), Z, 18, 6); p.n('tail servo');
  });
  // the lever: the servo pushes one end, its fork moves the ring
  const C = V(TAIL.x - 0.26, TAIL.y, 0.35); const ZF = ZS - 0.02; const crank = (S) => about(C, Y, Math.asin(clamp(S.tailSlide / 0.26, -1, 1)));
  add('tailCrank', {ex: [1.1, 0.2, 1.1], open: OPEN, local: crank}, (p) => {
    for (const y of [1, -1]) { p.tube('head', [[C.x, C.y + 0.015 * y, C.z], [C.x + 0.09, C.y + 0.1 * y, C.z], [C.x + 0.18, C.y + 0.137 * y, ZF - 0.02], [TAIL.x, C.y + 0.137 * y, ZF]], 0.014, 18, 8); p.cyl('brass', V(TAIL.x, C.y + 0.115 * y, ZF), V(TAIL.x, C.y + 0.16 * y, ZF), 0.011, 0.011, 8); }
    p.cyl('head', V(C.x, C.y - 0.06, C.z), V(C.x, C.y + 0.06, C.z), 0.026, 0.026, 16); p.cyl('brass', V(C.x, C.y - 0.072, C.z), V(C.x, C.y + 0.072, C.z), 0.011, 0.011, 8); p.cyl('head', C, V(C.x - 0.09, C.y, C.z), 0.018, 0.014, 10); p.n('bellcranks');
  });
  { const e0 = V(C.x - 0.09, C.y, C.z); const t = V(TAIL.x - 0.35, TAIL.y, 0.14); add('tailRod', {ex: [1.1, 0.2, 1.05], local: (S) => aim(e0, t, e0.clone().applyMatrix4(crank(S)), t)}, (p) => { p.cyl('steel', e0, e0.clone().lerp(t, 0.6), 0.013, 0.013, 12); p.torus('steel', 0.017, 0.009, e0, Y, 16, 8); p.n('control rods'); }); }
  add('tailRing', {ex: [1.1, 0.2, 1.2], open: OPEN, local: slid}, (p) => {
    p.lathe('head', [[-0.05, 0.065], [-0.05, 0.1], [-0.035, 0.122], [0.01, 0.122], [0.016, 0.1], [0.016, 0.065]], V(TAIL.x, TAIL.y, ZS), Z, 32); p.bolts('steel', V(TAIL.x, TAIL.y, ZS - 0.05), V(0, 0, -1), 0.085, 10, 0.006, 0.008); p.n('tail swashplate');
  });
  const horn = (q) => [TR.horn * Math.cos(q), TR.horn * Math.sin(q), HR]; const B = [[0, 0.7], [55, 0.82]];
  const frame = (a, z) => new THREE.Matrix4().makeTranslation(TAIL.x, TAIL.y, z).multiply(new THREE.Matrix4().makeRotationZ(-a)).multiply(new THREE.Matrix4().makeBasis(V(1, 0, 0), V(0, 0, -1), V(0, 1, 0))); // +z of a blade's frame runs out along it, +y towards the fin
  const arms = B.flatMap(([deg, z], i) => [0, 180].map((s) => ({i, s, z, a: ((deg + s) * Math.PI) / 180})));
  add('tailSwash', {ex: [1.1, 0.2, 1.25], spins: tSpin, open: OPEN, local: slid}, (p) => {
    p.lathe('head', [[0, 0.065], [0, 0.1], [0.012, 0.112], [0.045, 0.108], [0.06, 0.08], [0.06, 0.065]], V(TAIL.x, TAIL.y, ZS + 0.018), Z, 30);
    for (const q of arms) { const m = frame(q.a, ZS + 0.045); const at = (x, y, z) => V(x, y, z).applyMatrix4(m); const h = horn(TR.rest); const d = Math.hypot(h[0], h[2]); p.cyl('head', at(h[0] * 0.3, 0, h[2] * 0.3), at(h[0] * (1 - 0.012 / d), 0, h[2] * (1 - 0.012 / d)), 0.022, 0.015, 10); for (const t of [0.016, -0.016]) p.cyl('head', at(h[0] + t - 0.005, 0, h[2]), at(h[0] + t + 0.005, 0, h[2]), 0.019, 0.019, 12); p.cyl('brass', at(h[0] - 0.03, 0, h[2]), at(h[0] + 0.03, 0, h[2]), 0.008, 0.008, 8); }
    p.n('spider');
  });
  for (const q of arms) {
    const m = frame(q.a, q.z); const at = (v) => V(...v).applyMatrix4(m); const radial = V(Math.sin(q.a), Math.cos(q.a), 0); const n = `${q.i}${q.s ? 'b' : 'a'}`; const tang = V(Math.cos(q.a), -Math.sin(q.a), 0);
    const h0 = at(horn(TR.rest)); const f0 = h0.clone(); f0.z = ZS + 0.045;
    add(`tailLink${n}`, {ex: [1.1, 0.2, 1.35 + q.i * 0.2], spins: tSpin, open: OPEN, local: (S) => { const f = f0.clone(); f.z -= S.tailSlide; return aim(h0, f0, at(horn(S.tailPitch)), f); }}, (p) => {
      p.cyl('head', h0, f0, 0.008, 0.008, 10); for (const u of [0.25, 0.5, 0.75]) p.cyl('head', h0.clone().lerp(f0, u - 0.05), h0.clone().lerp(f0, u + 0.05), 0.013, 0.013, 12); for (const e of [h0, f0]) p.torus('head', 0.011, 0.007, e, tang, 14, 8); p.n('tail pitch links');
    });
    add(`tailBlade${n}`, {ex: [1.1, 0.2, 1.45 + q.i * 0.35], spins: tSpin, open: {tail: [0, 0, 0.42]}, blade: true, local: (S) => about(V(TAIL.x, TAIL.y, q.z), radial, S.tailPitch - TR.rest)}, (p) => {
      blade(p, 'blade', 0.26, 1.397, 22, (r) => {
        const k = clamp((r - 0.26) / 0.16);
        const c = lerp(0.08, 0.253, k * k * (3 - 2 * k)) - Math.max(0, r - 1.3) * 0.5;
        return {c, le: c * 0.42 - Math.max(0, r - 1.3) * 0.3, t: lerp(0.05, 0.03, k), tw: TR.rest, mid: 0};
      }, m);
      const o = (x, y, zz) => at([x, y, zz]); const h = horn(TR.rest);
      p.cyl('head', o(0, 0, 0.1), o(0, 0, 0.3), 0.04, 0.03, 16); p.cyl('head', o(-0.04, 0, 0.2), o(0.04, 0, 0.2), 0.016, 0.016, 8); for (const z of [0.13, 0.27]) p.torus('head', 0.036, 0.006, o(0, 0, z), radial, 18, 6);
      for (const [zz, h] of [[0.34, 0.0145], [0.4, 0.0125], [0.46, 0.0115]]) p.cyl('head', o(0.004, -h, zz), o(0.004, h, zz), 0.01, 0.01, 6);
      // the pitch horn
      p.cyl('head', o(0.02, 0.003, h[2]), o(h[0] - 0.02, h[1], h[2]), 0.02, 0.013, 10); for (const t of [0.014, -0.014]) p.cyl('head', o(h[0] + t - 0.004, h[1], h[2]), o(h[0] + t + 0.004, h[1], h[2]), 0.017, 0.017, 12); p.cyl('head', o(h[0] - 0.027, h[1], h[2]), o(h[0] + 0.027, h[1], h[2]), 0.007, 0.007, 8);
      p.n('tail straps');
    });
    if (!q.s) add(`tailFork${q.i}`, {ex: [1.1, 0.2, 1.4 + q.i * 0.35], spins: tSpin, open: {tail: [0, 0, 0.42]}}, (p) => { // the fork each pair teeters in
      const o = (x, y, zz) => at([x, y, zz]); p.cyl('head', V(TAIL.x, TAIL.y, q.z - 0.045), V(TAIL.x, TAIL.y, q.z + 0.045), 0.085, 0.085, 24); p.bolts('steel', V(TAIL.x, TAIL.y, q.z + 0.045), Z, 0.06, 6, 0.009, 0.012);
      for (const s of [1, -1]) { for (const y of [0.034, -0.034]) p.rbox('head', 0.07, 0.07, 0.014, 0.005, ...o(0, y, s * 0.1).toArray(), 0, 0, -q.a); p.cyl('steel', o(0.045, 0, s * 0.075), o(-0.045, 0, s * 0.075), 0.01, 0.01, 8); } p.n('hub forks');
    });
  }
}

/** Bends the main blades: at rest their tips hang, lift and spin pull them up. Moves the vertices, so every pass agrees. */
export function bendBlades(byName) {
  const L = [0, 1, 2, 3].flatMap((k) => byName[`blade${k}`].g.children.map((m) => { const a = m.geometry.attributes.position; const y = new Float32Array(a.count); const q = new Float32Array(a.count); for (let i = 0; i < a.count; i++) { y[i] = a.getY(i); q[i] = clamp((Math.hypot(a.getX(i) - HUB.x, a.getZ(i) - HUB.z) - 1.3) / 6) ** 2; } return {a, y, q}; }));
  let was = 0;
  return (b) => { if (Math.abs(b - was) < 0.0015) return; was = b; for (const {a, y, q} of L) { for (let i = 0; i < a.count; i++) a.setY(i, y[i] + b * q[i]); a.needsUpdate = true; } };
}

/** Moves a drawn segment a0-b0 onto a1-b1: the first end lands exactly, the second lies on the new line. */
export const aim = (a0, b0, a1, b1) => new THREE.Matrix4().makeTranslation(a1.x, a1.y, a1.z).multiply(new THREE.Matrix4().makeRotationFromQuaternion(new THREE.Quaternion().setFromUnitVectors(b0.clone().sub(a0).normalize(), b1.clone().sub(a1).normalize()))).multiply(new THREE.Matrix4().makeTranslation(-a0.x, -a0.y, -a0.z));
/** Rotation about a point. */
export function about(c, axis, a) {
  return new THREE.Matrix4().makeTranslation(c.x, c.y, c.z).multiply(new THREE.Matrix4().makeRotationAxis(axis, a)).multiply(new THREE.Matrix4().makeTranslation(-c.x, -c.y, -c.z));
}
