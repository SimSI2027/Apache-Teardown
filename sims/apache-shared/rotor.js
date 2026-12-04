// The rotor system: hub, four pitch housings with two dampers each, pitch links, swashplate, the fixed mast with the
// radome on top (it never turns), and the tail rotor: two teetering pairs of blades 55° apart.
import * as THREE from 'three';
import {V, clamp, lerp} from './geo.js';

export const HUB = V(4.96, 3.6, 0);
// the whole rotor system stands this much higher: 3.73 m, between the AH-64A drawing (3.60) and the AH-64D front photo (3.80)
export const LIFT = 0.13;
export const TAIL = V(14.03, 3.0, 0.7);
const Y = V(0, 1, 0);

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
    p.lathe('head', [[0, 0.27], [0.04, 0.27], [0.1, 0.2], [0.3, 0.165], [0.34, 0.165]], V(4.96, 2.9, 0), Y, 32);
    p.bolts('steel', V(4.96, 2.94, 0), Y, 0.245, 16, 0.011, 0.014);
    p.cyl('steel', V(4.96, 3.2, 0), V(4.96, 3.46, 0), 0.115, 0.115, 32);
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
  // ---------------------------------------------------------------- swashplate: the lower ring stands still, the upper ring turns
  const lift = (S) => new THREE.Matrix4().makeTranslation(0, (S.coll / 63) * 0.05 - 0.02, 0);
  node('swashFixed', {ex: [0, 1.55, 0], local: lift}, (p) => {
    p.lathe('head', [[0, 0.2], [0, 0.285], [0.02, 0.31], [0.06, 0.31], [0.08, 0.28], [0.08, 0.2], [0, 0.2]], V(4.96, 3.16, 0), Y, 40);
    for (const a of [0.5, 2.6, 4.7]) { p.rbox('head', 0.1, 0.07, 0.07, 0.012, 4.96 + Math.cos(a) * 0.345, 3.17, Math.sin(a) * 0.345, 0, -a); p.n('actuator lugs'); }
  });
  node('swashTurn', {ex: [0, 1.75, 0], spins: rotSpin, local: lift}, (p) => {
    p.lathe('head', [[0, 0.2], [0, 0.31], [0.015, 0.335], [0.07, 0.335], [0.1, 0.28], [0.12, 0.2], [0, 0.2]], V(4.96, 3.255, 0), Y, 40);
    for (let k = 0; k < 4; k++) { const a = (k * Math.PI) / 2 + 0.62; p.rbox('head', 0.13, 0.05, 0.07, 0.012, 4.96 + Math.cos(a) * 0.36, 3.28, Math.sin(a) * 0.36, 0, -a); }
    p.bolts('steel', V(4.96, 3.35, 0), Y, 0.28, 16, 0.009, 0.012);
  });
  for (const a of [0.5, 2.6, 4.7]) {
    node('', {ex: [0, 1.2, 0]}, (p) => {
      const q = (r, y) => V(4.96 + Math.cos(a) * r, y, Math.sin(a) * r);
      p.cyl('steel', q(0.36, 3.16), q(0.47, 2.72), 0.018, 0.018, 10); p.cyl('gearbox', q(0.47, 2.74), q(0.52, 2.3), 0.05, 0.05, 14); p.rbox('gearbox', 0.12, 0.12, 0.1, 0.015, 4.96 + Math.cos(a) * 0.53, 2.28, Math.sin(a) * 0.53, 0, -a);
      p.tube('line', [q(0.56, 2.62), q(0.62, 2.5), q(0.6, 2.28)], 0.008, 8);
      p.n('actuators'); p.n('control rods', 2);
    });
  }
  // ---------------------------------------------------------------- hub and arms
  node('hub', {ex: [0, 1.95, 0], spins: rotSpin}, (p) => {
    p.lathe('head', [[-0.2, 0.13], [-0.2, 0.24], [-0.16, 0.27], [-0.1, 0.25], [-0.085, 0.33], [-0.055, 0.34], [-0.05, 0.2], [0.05, 0.2]], HUB, Y, 36);
    p.torus('steel', 0.2, 0.018, V(4.96, 3.4, 0), Y, 32, 8);
  });
  node('hubTop', {ex: [0, 2.15, 0], spins: rotSpin, open: {head: [0, 0.2, 0]}}, (p) => {
    p.lathe('head', [[0.05, 0.2], [0.055, 0.34], [0.085, 0.33], [0.1, 0.22], [0.15, 0.2], [0.15, 0.14]], HUB, Y, 36);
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
    // flap with thrust, droop at rest; feather about the arm
    const flapM = (S) => {
      const flap = lerp(1.8, -3.4, clamp(S.lift)) * (1 - 0.35 * clamp(S.nr / 100) * (1 - clamp(S.lift)));
      // in flight the cyclic leans the whole disc: each blade rises and falls once a turn
      const a = S.disc ? S.disc.a + az : 0;
      return about(hinge, flapAxis, (flap * Math.PI) / 180 - (S.disc ? S.disc.f * Math.sin(a) + S.disc.r * Math.cos(a) : 0));
    };
    const feather = (S) => flapM(S).multiply(about(HUB, radial, (-(S.pitch + 1.5) * Math.PI) / 180));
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
      // pitch horn
      q.cyl('head', [0.1, -0.03, 0.4], [0.3, -0.06, 0.32], 0.036, 0.026, 10);
      q.rbox('head', 0.05, 0.05, 0.05, 0.01, 0, -0.1, 0.5); p.n('droop stops');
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
    node(`link${k}`, {ex: [0, 1.85, 0], exl: out(0.2), spins: rotSpin, local: lift}, (p) => {
      const a = pv(0.3, -0.06, 0.32);
      const b = pv(0.24, -0.31, 0.33);
      p.cyl('steel', a, b, 0.016, 0.016, 10); p.cyl('brass', a.clone().lerp(b, 0.3), a.clone().lerp(b, 0.5), 0.024, 0.024, 6);
      p.ball('head', 0.03, a.x, a.y, a.z); p.ball('head', 0.03, b.x, b.y, b.z);
      p.n('pitch links');
      if (k % 2 === 0) { // scissors
        const c = pv(-0.2, -0.16, 0.12); const d = pv(-0.42, -0.2, 0.1); const e = pv(-0.32, -0.32, 0.06);
        p.cyl('head', c, d, 0.026, 0.02, 8); p.cyl('head', d, e, 0.02, 0.024, 8); p.n('scissors');
      }
    });
    node(`blade${k}`, {ex: [0, 1.95, 0], exl: out(1.35), spins: rotSpin, local: feather, blade: true}, (p) => {
      blade(p, 'blade|blades', 1.1, 7.315, 64, (r) => {
        const k1 = clamp((r - 1.1) / 0.55);
        const root = k1 * k1 * (3 - 2 * k1);
        const sw = Math.max(0, r - 6.86) * Math.tan((20 * Math.PI) / 180);
        const c = lerp(0.24, 0.533, root) - Math.max(0, r - 6.86) * 0.12;
        return {c, le: lerp(0.12, 0.16, root) - sw, t: lerp(0.1, 0.05, root), tw: (-(9 * Math.PI) / 180) * (r / 7.315 - 0.75), mid: 0};
      }, base);
      const q = P(p);
      q.rbox('blade|blades', 0.24, 0.1, 0.3, 0.035, 0, 0, 1.3);
      // bolt heads lie almost flush in the blade root (close-up photos)
      for (let i = 0; i < 8; i++) { const h = lerp(0.1, 0.05, clamp((0.24 + i * 0.045) / 0.55)) * 0.5; q.cyl('steel|blades', [0.02 - (i % 2) * 0.1, -0.01, 1.34 + i * 0.045], [0.02 - (i % 2) * 0.1, h + 0.005, 1.34 + i * 0.045], 0.011, 0.011, 8); }
    });
  }
  // ---------------------------------------------------------------- tail rotor
  const Z = V(0, 0, 1);
  const tSpin = [{k: 'tail', at: TAIL, axis: Z, s: -1}];
  add('tailMast', {ex: [1.1, 0.2, 1.0], open: {tail: [0, 0, 0.25]}}, (p) => {
    p.lathe('head', [[-0.06, 0.12], [0.0, 0.13], [0.05, 0.13], [0.07, 0.09], [0.34, 0.075]], V(TAIL.x, TAIL.y, 0.3), Z, 28);
    p.bolts('steel', V(TAIL.x, TAIL.y, 0.35), Z, 0.11, 10, 0.009, 0.012);
    // servo and bellcrank beside the mast
    p.cyl('head', V(TAIL.x - 0.16, 3.12, 0.3), V(TAIL.x - 0.16, 3.12, 0.52), 0.04, 0.04, 12); p.cyl('steel', V(TAIL.x - 0.16, 3.12, 0.52), V(TAIL.x - 0.16, 3.12, 0.6), 0.016, 0.016, 8);
    p.n('tail servo');
  });
  add('tailSwash', {ex: [1.1, 0.2, 1.25], spins: tSpin, open: {tail: [0, 0, 0.42]}}, (p) => {
    p.lathe('head', [[0, 0.07], [0, 0.15], [0.03, 0.16], [0.05, 0.15], [0.05, 0.07]], V(TAIL.x, TAIL.y, 0.585), Z, 24);
    for (let k = 0; k < 4; k++) { const a = k * 1.571 + 0.5; p.cyl('steel', V(TAIL.x + Math.cos(a) * 0.15, TAIL.y + Math.sin(a) * 0.15, 0.61), V(TAIL.x + Math.cos(a) * 0.17, TAIL.y + Math.sin(a) * 0.17, k % 2 ? 0.8 : 0.69), 0.01, 0.01, 8); }
    p.n('tail pitch links', 4); p.n('tail swashplate'); p.n('spider');
  });
  [[0, 0.7, 0.62], [55, 0.82, 1.0]].forEach(([deg, z, o], i) => {
    for (const s of [0, 180]) {
      add(`tailBlade${i}${s ? 'b' : 'a'}`, {ex: [1.1, 0.2, 1.45 + i * 0.35], spins: tSpin, open: {tail: [0, 0, o]}, blade: true}, (p) => {
        const a = ((deg + s) * Math.PI) / 180;
        // +z of the blade frame goes to the rotor's radial direction, +y of it to the rotor axis
        const m = new THREE.Matrix4().makeTranslation(TAIL.x, TAIL.y, z).multiply(new THREE.Matrix4().makeRotationZ(-a)).multiply(new THREE.Matrix4().makeBasis(V(1, 0, 0), V(0, 0, -1), V(0, 1, 0)));
        blade(p, 'blade', 0.26, 1.397, 22, (r) => {
          const k = clamp((r - 0.26) / 0.16);
          const c = lerp(0.08, 0.253, k * k * (3 - 2 * k)) - Math.max(0, r - 1.3) * 0.5;
          return {c, le: c * 0.42 - Math.max(0, r - 1.3) * 0.3, t: lerp(0.05, 0.03, k), tw: 0.16, mid: 0};
        }, m);
        const q = (x, y, zz) => V(x, y, zz).applyMatrix4(m);
        p.cyl('head', q(0, 0, 0), q(0, 0, 0.3), 0.04, 0.03, 12); p.cyl('steel', q(-0.04, 0, 0.2), q(0.04, 0, 0.2), 0.016, 0.016, 8);
        for (const zz of [0.34, 0.4, 0.46]) p.cyl('steel', q(0, -0.03, zz), q(0, 0.03, zz), 0.01, 0.01, 6);
        if (!s) { p.cyl('head', V(TAIL.x, TAIL.y, z - 0.045), V(TAIL.x, TAIL.y, z + 0.045), 0.085, 0.085, 20); p.bolts('steel', V(TAIL.x, TAIL.y, z + 0.045), Z, 0.06, 6, 0.009, 0.012); p.n('hub forks'); }
        p.n('tail straps');
      });
    }
  });
}

/** Rotation about a point. */
export function about(c, axis, a) {
  return new THREE.Matrix4().makeTranslation(c.x, c.y, c.z).multiply(new THREE.Matrix4().makeRotationAxis(axis, a)).multiply(new THREE.Matrix4().makeTranslation(-c.x, -c.y, -c.z));
}
