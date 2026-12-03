// Nose sensors, gun (outside shape only), cockpits, fuel cells, avionics bays, auxiliary power unit.
import * as THREE from 'three';
import {V} from './geo.js';
import {about} from './rotor.js';
import {zSide} from './airframe.js';

const X = V(1, 0, 0);
const Y = V(0, 1, 0);
const Z = V(0, 0, 1);
const TC = V(0.295, 1.615, 0); // turret centre
const D = Math.PI / 180;

/** A flat outline in the front view (points are [z, y]), extruded forward from x by d. */
const slab = (p, m, pts, x, d, bevel = 0.006) => {
  const g = new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(([z, y]) => new THREE.Vector2(z, y))), {depth: d - 2 * bevel, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel, bevelSegments: 2, curveSegments: 10});
  g.rotateY(-Math.PI / 2); g.translate(x - bevel, 0, 0); p.add(g, m);
};
/** A rounded window outline around (z, y). */
const pane = (z, y, w, h, r) => { const o = []; for (const [sx, sy, a] of [[1, 1, 0], [-1, 1, 1], [-1, -1, 2], [1, -1, 3]]) for (let i = 0; i <= 6; i++) { const t = ((a + i / 6) * Math.PI) / 2; o.push([z + sx * (w / 2 - r) + Math.cos(t) * r, y + sy * (h / 2 - r) + Math.sin(t) * r]); } return o; };

export function buildInterior(node) {
  // ---------------------------------------------------------------- nose turret: two barrels on one bracket, slewing together
  const slew = (S) => about(TC, Y, S.slew.az * D).multiply(about(TC, Z, S.slew.el * D));
  const azOnly = (S) => about(TC, Y, S.slew.az * D);
  for (const sd of [1, -1]) {
    node(`turret${sd > 0 ? 'P' : 'S'}`, {ex: [-1.0, -0.1, 0.4 * sd], open: {nose: [-0.2, 0.0, 0.36 * sd]}, local: slew}, (p) => {
      p.side = sd;
      p.lathe('turret', [[0.055, 0.0], [0.055, 0.262], [0.07, 0.27], [0.2, 0.275], [0.27, 0.262], [0.325, 0.22], [0.352, 0.15], [0.36, 0]], TC, Z, 48);
      p.rbox('turret', 0.2, 0.36, 0.24, 0.07, TC.x - 0.16, TC.y, 0.19);
      // windows as on the real sight: a tall split oval on one drum, one large framed pane on the other
      const wx = TC.x - 0.255;
      if (sd > 0) {
        slab(p, 'antenna', pane(0.2, TC.y + 0.01, 0.15, 0.31, 0.074), wx, 0.016);
        slab(p, 'lens', pane(0.2, TC.y + 0.086, 0.122, 0.13, 0.058), wx - 0.012, 0.01, 0.003); slab(p, 'lens', pane(0.2, TC.y - 0.066, 0.122, 0.13, 0.058), wx - 0.012, 0.01, 0.003);
      } else {
        slab(p, 'antenna', [[0.1, TC.y - 0.15], [0.29, TC.y - 0.15], [0.31, TC.y - 0.02], [0.27, TC.y + 0.12], [0.22, TC.y + 0.165], [0.16, TC.y + 0.165], [0.11, TC.y + 0.1], [0.09, TC.y - 0.02]], wx, 0.016);
        slab(p, 'lens', [[0.112, TC.y - 0.136], [0.278, TC.y - 0.136], [0.296, TC.y - 0.02], [0.258, TC.y + 0.112], [0.214, TC.y + 0.15], [0.166, TC.y + 0.15], [0.122, TC.y + 0.092], [0.104, TC.y - 0.02]], wx - 0.012, 0.01, 0.003);
        p.cyl('lens', V(wx - 0.005, TC.y - 0.185, 0.14), V(wx - 0.02, TC.y - 0.185, 0.14), 0.018, 0.016, 16);
      }
      p.bolts('antenna', V(TC.x, TC.y, 0.335), Z, 0.12, 8, 0.008, 0.02);
    });
    node(`optics${sd > 0 ? 'P' : 'S'}`, {inside: true, ex: [-1.35, -0.05, 0.15 * sd], open: {nose: [-0.42, 0, 0.08 * sd]}, local: slew}, (p) => {
      p.side = sd;
      // lens train, gimbal ring and torque motor behind the window
      for (const [x, r] of [[-0.18, 0.075], [-0.1, 0.066], [-0.02, 0.058], [0.06, 0.05]]) { p.cyl('lens', V(TC.x + x, TC.y, 0.18), V(TC.x + x + 0.014, TC.y, 0.18), r, r, 24); p.torus('steel', r + 0.006, 0.007, V(TC.x + x + 0.007, TC.y, 0.18), X, 28, 6); }
      for (const a of [0.6, 2.2, 3.8, 5.4]) p.cyl('steel', V(TC.x - 0.2, TC.y + Math.cos(a) * 0.08, 0.18 + Math.sin(a) * 0.08), V(TC.x + 0.1, TC.y + Math.cos(a) * 0.06, 0.18 + Math.sin(a) * 0.06), 0.006, 0.006, 6);
      p.rbox('dark', 0.1, 0.13, 0.13, 0.01, TC.x + 0.14, TC.y, 0.18); p.torus('brass', 0.17, 0.012, V(TC.x, TC.y, 0.1), Z, 36, 8); p.cyl('steel', V(TC.x, TC.y + 0.13, 0.1), V(TC.x, TC.y + 0.2, 0.1), 0.03, 0.03, 14);
      p.tube('wire', [[TC.x + 0.16, TC.y + 0.04, 0.2], [TC.x + 0.12, TC.y + 0.14, 0.16], [TC.x + 0.02, TC.y + 0.2, 0.06]], 0.009, 14); p.tube('wire', [[TC.x + 0.16, TC.y - 0.04, 0.2], [TC.x + 0.1, TC.y - 0.15, 0.14], [TC.x, TC.y - 0.18, 0.06]], 0.009, 14);
      p.n('gimbal rings'); p.n('sensor motors'); p.n('window frames'); p.n('sensor harnesses', 2);
    });
  }
  node('turretMid', {ex: [-0.8, -0.1, 0], local: azOnly}, (p) => {
    p.rbox('turret', 0.3, 0.5, 0.1, 0.03, TC.x - 0.11, TC.y, 0); p.rbox('antenna', 0.03, 0.3, 0.02, 0.008, TC.x - 0.275, TC.y + 0.02, 0);
    p.lathe('turret', [[0, 0.3], [0.02, 0.31], [0.05, 0.31], [0.06, 0.2], [0.09, 0.2]], V(TC.x + 0.02, 1.855, 0), Y, 36); p.cyl('turret', V(TC.x, 1.36, 0), V(TC.x, 1.3, 0), 0.1, 0.07, 20);
  });
  // pilot's night sensor on top
  node('pnvs', {ex: [-0.7, 0.5, 0], open: {nose: [-0.05, 0.3, 0]}, local: (S) => about(V(0.34, 2.05, 0), Y, S.slew.az * 1.25 * D)}, (p) => {
    p.lathe('turret', [[0, 0.15], [0.02, 0.165], [0.05, 0.16]], V(0.34, 1.93, 0), Y, 32);
    p.rbox('turret', 0.27, 0.075, 0.44, 0.02, 0.33, 1.975, 0); slab(p, 'turret', [[-0.21, 1.97], [0.21, 1.97], [0.2, 2.1], [0.15, 2.185], [-0.15, 2.185], [-0.2, 2.1]], 0.46, 0.27, 0.012);
    slab(p, 'antenna', pane(0.06, 2.085, 0.12, 0.15, 0.056), 0.2, 0.014, 0.004); slab(p, 'lens', pane(0.06, 2.085, 0.096, 0.126, 0.046), 0.19, 0.01, 0.003); slab(p, 'lens', [[-0.14, 2.03], [-0.06, 2.03], [-0.05, 2.14], [-0.13, 2.15]], 0.19, 0.008, 0.002);
    for (const [z, y] of [[-0.17, 2.01], [0.17, 2.01], [-0.13, 2.16], [0.13, 2.16]]) p.cyl('antenna', V(0.2, y, z), V(0.184, y, z), 0.009, 0.009, 8);
    p.bolts('antenna', V(0.3, 2.155, 0), Y, 0.1, 4, 0.007, 0.008);
  });
  node('noseBay', {ex: [-0.3, 0.1, 0]}, (p) => {
    for (const [x, y, z, w, h, d, m] of [[0.86, 1.9, 0.22, 0.34, 0.16, 0.26, 'box'], [0.86, 1.9, -0.2, 0.34, 0.16, 0.26, 'dark'], [0.82, 1.62, 0.28, 0.3, 0.26, 0.22, 'dark'], [0.82, 1.62, -0.26, 0.3, 0.26, 0.22, 'box'], [0.88, 1.36, 0.16, 0.34, 0.16, 0.36, 'box']]) {
      p.rbox(m, w, h, d, 0.014, x, y, z); for (const k of [-0.25, 0.05, 0.3]) p.cyl('brass', V(x + k * w, y, z + (z > 0 ? 1 : -1) * d * 0.5), V(x + k * w, y, z + (z > 0 ? 1 : -1) * (d * 0.5 + 0.02)), 0.014, 0.012, 8);
    }
    p.n('nose boxes', 5);
    for (const z of [0.3, 0.36]) p.tube('wire', [[0.74, 1.52, z], [0.84, 1.72, z + 0.02], [1.05, 1.74, z], [1.2, 1.6, z]], 0.01, 18);
    p.tube('hose', [[0.74, 1.42, 0.28], [0.86, 1.48, 0.34], [1.2, 1.4, 0.36]], 0.02, 16); p.box('bay', 0.02, 0.7, 0.96, 1.235, 1.62, 0);
  });
  // ---------------------------------------------------------------- gun under the nose: exterior shape, follows the sensors
  const GC = V(2.42, 0.95, 0);
  node('gun', {ex: [-0.25, -0.35, 0], local: (S) => about(GC, Y, S.slew.az * 0.6 * D).multiply(about(GC, Z, S.slew.el * 0.35 * D))}, (p) => {
    p.lathe('strut', [[0, 0.2], [0.05, 0.22], [0.1, 0.22]], V(2.42, 0.9, 0), Y, 28);
    for (const s of [1, -1]) { p.rbox('strut', 0.14, 0.4, 0.035, 0.01, 2.47, 0.72, s * 0.15, 0, 0, -0.2); p.cyl('steel', V(2.5, 0.56, s * 0.12), V(2.5, 0.56, s * 0.18), 0.04, 0.04, 14); p.cyl('strut', V(2.7, 0.9, s * 0.1), V(2.62, 0.56, s * 0.08), 0.018, 0.018, 8); }
    p.rbox('strut', 0.62, 0.13, 0.17, 0.02, 2.52, 0.55, 0, 0, 0, -0.17); p.rbox('antenna', 0.3, 0.1, 0.2, 0.02, 2.68, 0.5, 0.02, 0, 0, -0.17);
    const a = V(2.3, 0.6, 0); const b = V(1.22, 0.89, 0);
    p.cyl('antenna', a, b, 0.032, 0.026, 14); p.cyl('antenna', b, V(1.1, 0.922, 0), 0.04, 0.036, 14);
    for (const s of [1, -1]) p.cyl('strut', V(2.24, 0.555, s * 0.07), V(1.75, 0.7, s * 0.05), 0.012, 0.012, 8);
    for (const t of [0.2, 0.4]) p.torus('strut', 0.05, 0.01, a.clone().lerp(b, t), X, 16, 6);
    p.tube('hose', [[2.5, 0.5, 0.14], [2.66, 0.6, 0.27], [2.74, 0.8, 0.24], [2.7, 0.98, 0.2]], 0.07, 20, 10);
    // feed and return chutes, recoil housing, the loop that deflects cables
    p.tube('antenna', [[2.62, 0.62, -0.08], [2.78, 0.78, -0.14], [2.72, 0.98, -0.16]], 0.045, 16, 8);
    for (const s of [1, -1]) { p.rbox('strut', 0.34, 0.13, 0.06, 0.015, 2.5, 0.5, s * 0.12, 0, 0, -0.17); p.tube('strut', [[2.2, 0.5, s * 0.06], [2.3, 0.45, s * 0.15], [2.62, 0.42, s * 0.15], [2.82, 0.5, s * 0.1]], 0.014, 18, 6); p.rbox('antenna', 0.2, 0.14, 0.08, 0.02, 2.36, 0.72, s * 0.2); }
    p.rbox('strut', 0.26, 0.09, 0.2, 0.02, 2.56, 0.465, 0, 0, 0, -0.17);
    for (const s of [1, -1]) { p.rbox('strut', 0.3, 0.16, 0.09, 0.025, 2.6, 0.66, s * 0.13, 0, 0, -0.17); p.cyl('antenna', V(2.46, 0.6, s * 0.14), V(2.7, 0.56, s * 0.14), 0.04, 0.04, 16); p.rbox('strut', 0.05, 0.42, 0.05, 0.01, 2.78, 0.8, s * 0.18, 0, 0, 0.1); }
  });
  // ---------------------------------------------------------------- cockpits: gunner in front, pilot behind and higher
  const CP = [['front', 1.98, 1.18, 1], ['rear', 3.16, 1.62, 1]];
  for (const [nm, x, y] of CP) {
    const f = nm === 'front';
    node(`seat_${nm}`, {ex: [f ? -0.5 : -0.1, f ? 1.15 : 1.5, 0], open: {cockpit: [0, f ? 0.12 : 0.18, 0]}}, (p) => {
      // armoured bucket
      p.rbox('armour', 0.05, 0.86, 0.5, 0.02, x + 0.32, y + 0.52, 0, 0, 0, -0.2); p.rbox('armour', 0.5, 0.05, 0.5, 0.02, x + 0.02, y + 0.1, 0, 0, 0, -0.08);
      for (const s of [1, -1]) { p.plate('armour', [[x - 0.2, y + 0.1], [x + 0.26, y + 0.08], [x + 0.42, y + 0.92], [x + 0.28, y + 0.9], [x + 0.14, y + 0.42], [x - 0.18, y + 0.28]], [], 0.02, () => s * 0.25 + 0.01); }
      p.rbox('seat', 0.42, 0.09, 0.4, 0.04, x + 0.02, y + 0.17, 0, 0, 0, -0.08); p.rbox('seat', 0.08, 0.62, 0.4, 0.04, x + 0.25, y + 0.5, 0, 0, 0, -0.2); p.rbox('seat', 0.1, 0.17, 0.26, 0.04, x + 0.35, y + 0.92, 0, 0, 0, -0.2);
      for (const s of [1, -1]) { p.tube('wire', [[x + 0.3, y + 0.86, s * 0.07], [x + 0.2, y + 0.7, s * 0.09], [x + 0.17, y + 0.4, s * 0.1], [x + 0.1, y + 0.23, s * 0.06]], 0.014, 16, 5); p.cyl('steel', V(x + 0.22, y - 0.08, s * 0.18), V(x + 0.42, y + 0.8, s * 0.18), 0.014, 0.014, 8); }
      p.rbox('steel', 0.03, 0.06, 0.06, 0.01, x + 0.06, y + 0.235, 0);
      p.n('seat harnesses'); p.n('seat rails', 2);
    });
    node(`panel_${nm}`, {ex: [f ? -0.75 : -0.35, f ? 0.95 : 1.3, 0]}, (p) => {
      const px = x - 0.42;
      const py = y + 0.46;
      p.rbox('dark', 0.16, 0.34, 0.8, 0.03, px, py, 0, 0, 0, -0.28); p.rbox('antenna', 0.24, 0.03, 0.82, 0.012, px + 0.02, py + 0.185, 0, 0, 0, -0.1);
      for (const s of [1, -1]) { p.rbox('antenna', 0.02, 0.2, 0.2, 0.01, px + 0.085, py + 0.01, s * 0.2, 0, 0, -0.28); p.rbox('screen', 0.01, 0.15, 0.15, 0.004, px + 0.098, py + 0.013, s * 0.2, 0, 0, -0.28); p.n('displays'); for (let i = 0; i < 5; i++) p.box('line', 0.006, 0.01, 0.014, px + 0.07, py - 0.09, s * 0.2 + (i - 2) * 0.034, 0, 0, -0.28); }
      if (f) { p.rbox('dark', 0.16, 0.24, 0.15, 0.03, px + 0.1, py + 0.06, 0); p.cyl('lens', V(px + 0.185, py + 0.12, 0), V(px + 0.2, py + 0.12, 0), 0.05, 0.05, 18); }
      // stick, collective, pedals, side consoles
      p.tube('dark', [[x - 0.2, y - 0.02, 0], [x - 0.22, y + 0.16, 0], [x - 0.19, y + 0.32, 0]], 0.017, 10, 8); p.rbox('dark', 0.05, 0.1, 0.05, 0.018, x - 0.185, y + 0.36, 0, 0, 0, 0.2);
      p.tube('dark', [[x + 0.1, y + 0.06, 0.34], [x - 0.14, y + 0.2, 0.34]], 0.016, 6, 8); p.rbox('dark', 0.1, 0.05, 0.05, 0.015, x - 0.18, y + 0.225, 0.34, 0, 0, -0.5);
      for (const s of [1, -1]) { p.rbox('steel', 0.03, 0.12, 0.1, 0.01, x - 0.62, y + 0.1, s * 0.13, 0, 0, 0.4); p.cyl('steel', V(x - 0.62, y + 0.04, s * 0.13), V(x - 0.5, y - 0.04, s * 0.13), 0.012, 0.012, 6); p.n('pedals'); p.rbox('dark', 0.7, 0.16, 0.13, 0.015, x, y + 0.18, s * 0.45); p.n('consoles'); for (let i = 0; i < 6; i++) p.box(i % 2 ? 'line' : 'box', 0.07, 0.012, 0.09, x - 0.25 + i * 0.1, y + 0.264, s * 0.45); }
      for (const s of [1, -1]) { p.tube('wire', [[px, py - 0.14, s * 0.3], [px + 0.02, y, s * 0.44], [x + 0.3, y - 0.02, s * 0.5]], 0.01, 14); p.tube('hose', [[px, py - 0.12, s * 0.22], [px + 0.06, y + 0.04, s * 0.38], [x + 0.4, y + 0.02, s * 0.52]], 0.013, 14); }
      p.n('sticks'); p.n('collectives'); p.n('conduits', 4);
      p.box('bay', 1.02, 0.018, 1.06, x + 0.02, y - 0.04, 0);
    });
  }
  // the cockpit's port side behind the skin: sill beam, posts, breaker panels, glare shields, hatch struts (drawing 33 to 42)
  for (const sd of [1, -1]) node(`sidewall${sd > 0 ? 'P' : 'S'}`, {ex: [-0.2, 0.6, 0.7 * sd]}, (p) => {
    p.side = sd;
    const q = (x, y, d = 0.045) => V(x, y, zSide(x, y) - d);
    for (const [a, b, r] of [[[1.62, 1.83], [2.2, 1.89], 0.018], [[2.2, 1.89], [3.9, 1.985], 0.018], [[2.71, 1.95], [2.7, 2.8], 0.02], [[3.9, 1.98], [3.9, 2.82], 0.02], [[1.7, 2.42], [2.7, 2.81], 0.014], [[2.7, 2.82], [3.9, 2.83], 0.016], [[2.2, 1.89], [2.68, 2.22], 0.012]]) p.cyl('rib', q(...a), q(...b), r, r, 8);
    for (const [x, y, w, h] of [[2.95, 2.0, 0.34, 0.12], [3.45, 2.05, 0.3, 0.14], [1.55, 1.84, 0.3, 0.1]]) { const c = q(x, y, 0.1); p.rbox('dark', w, h, 0.07, 0.008, c.x, c.y, c.z, 0, 0, 0.05); for (let i = 0; i < 6; i++) for (const k of [-1, 1]) p.cyl('line', V(x + (i - 2.5) * w * 0.15, y + k * h * 0.2, c.z + 0.034), V(x + (i - 2.5) * w * 0.15, y + k * h * 0.2, c.z + 0.046), 0.008, 0.007, 6); }
    p.cyl('steel', q(3.0, 2.76, 0.07), q(3.55, 2.5, 0.07), 0.012, 0.012, 8); p.cyl('dark', q(3.55, 2.5, 0.07), q(3.8, 2.38, 0.07), 0.018, 0.018, 10);
    p.tube('wire', [q(1.62, 1.79, 0.1), q(2.1, 1.84, 0.07), q(3.0, 1.91, 0.06), q(3.85, 1.95, 0.06)], 0.012, 30); p.tube('hose', [q(2.4, 1.86, 0.08), q(3.1, 1.88, 0.08), q(3.8, 1.9, 0.08)], 0.014, 20);
    p.n('breaker panels', 3); p.n('hatch struts');
  });
  node('screenWall', {ex: [-0.3, 1.2, 0]}, (p) => { p.rbox('armour', 0.03, 0.7, 0.86, 0.01, 2.62, 1.72, 0, 0, 0, -0.12); p.shell('glass', 'glass', (u, v) => V(2.66 + u * 0.1, 2.08 + u * 0.66, (v * 2 - 1) * 0.42), 0, 1, 1, 0.01, 0.99, 1, 0); });
  node('bulkhead', {ex: [0, 0, 0]}, (p) => { 
    const w = (y) => (y > 1.9 ? zSide(3.66, y) : 0.6) - 0.05;
    for (const x of [3.655, 3.665]) p.shell('bay', 'bay', (u, v) => V(x, 1.0 + u * 1.8, (v * 2 - 1) * w(1.0 + u * 1.8)), 0, 1, 12, 0, 1, 1, 0, x > 3.66);
    for (const z of [-0.3, 0, 0.3]) p.box('rib', 0.03, 1.74, 0.03, 3.685, 1.88, z); for (const y of [1.3, 1.7, 2.1, 2.5]) p.box('rib', 0.03, 0.03, w(y) * 2 - 0.04, 3.685, y, 0); });
  // ---------------------------------------------------------------- under the deck: two fuel cells, feed magazine, bays
  node('fuelF', {inside: true, ex: [0, -1.0, 0.35]}, (p) => { p.rbox('tank', 0.72, 0.74, 1.0, 0.09, 4.06, 1.4, 0); for (const x of [3.86, 4.26]) p.box('armour', 0.04, 0.755, 1.015, x, 1.4, 0); p.cyl('steel', V(4.06, 1.77, 0.3), V(4.06, 1.81, 0.3), 0.07, 0.07, 18); p.tube('hose', [[4.06, 1.5, 0.5], [4.1, 1.3, 0.57], [4.4, 1.15, 0.56], [4.6, 1.2, 0.5]], 0.018, 16); p.n('fuel hoses', 2); });
  node('magazine', {inside: true, ex: [0, -1.25, 0]}, (p) => { p.rbox('box', 0.86, 0.66, 0.92, 0.02, 4.98, 1.4, 0); for (let i = 0; i < 6; i++) p.box('line', 0.012, 0.6, 0.93, 4.6 + i * 0.15, 1.4, 0); });
  node('fuelA', {inside: true, ex: [0.25, -1.0, 0.35]}, (p) => { p.rbox('tank', 0.98, 0.8, 0.98, 0.1, 5.98, 1.28, 0); for (const x of [5.7, 6.26]) p.box('armour', 0.04, 0.815, 0.995, x, 1.28, 0); p.cyl('steel', V(5.98, 1.67, -0.2), V(5.98, 1.71, -0.2), 0.07, 0.07, 18); p.tube('hose', [[5.6, 1.5, 0.46], [5.45, 1.6, 0.5], [5.4, 1.8, 0.4]], 0.018, 14); p.tube('hose', [[6.4, 1.4, 0.48], [6.7, 1.6, 0.5], [6.9, 1.78, 0.4]], 0.018, 14); p.n('fuel hoses', 4); });
  node('aftBay', {inside: true, ex: [0.4, -0.2, 0.8]}, (p) => {
    for (const [x, y, w, h, m] of [[6.86, 1.12, 0.34, 0.3, 'box'], [7.26, 1.12, 0.36, 0.28, 'dark'], [7.68, 1.1, 0.36, 0.26, 'box'], [6.9, 1.48, 0.4, 0.26, 'dark'], [7.36, 1.46, 0.42, 0.26, 'box'], [7.82, 1.42, 0.3, 0.22, 'dark']]) { p.rbox(m, w, h, 0.4, 0.014, x, y, 0.22); for (const k of [-0.25, 0.05, 0.3]) p.cyl('brass', V(x + k * w, y - 0.05, 0.42), V(x + k * w, y - 0.05, 0.445), 0.015, 0.013, 8); p.box('line', w * 0.6, 0.02, 0.01, x, y + 0.07, 0.424); }
    p.n('aft boxes', 6);
    p.tube('wire', [[6.7, 1.3, 0.44], [7.2, 1.29, 0.47], [7.9, 1.26, 0.42], [8.6, 1.2, 0.36], [10.5, 1.06, 0.28], [13.0, 0.95, 0.18]], 0.014, 60); p.tube('wire', [[6.7, 1.27, 0.45], [7.5, 1.26, 0.46], [9.0, 1.15, 0.34], [12.2, 0.98, 0.2]], 0.011, 50); p.tube('line', [[6.6, 0.9, 0.36], [8.5, 0.92, 0.3], [11, 0.9, 0.22], [13.4, 0.86, 0.14]], 0.011, 50); p.tube('line', [[6.6, 0.86, 0.36], [8.5, 0.885, 0.31], [11, 0.87, 0.225], [13.4, 0.83, 0.145]], 0.009, 50);
    p.tube('head', [[5.7, 1.98, 0.22], [8.2, 1.48, 0.2], [10.6, 1.3, 0.17], [12.8, 1.1, 0.1]], 0.011, 40); // tail pitch control tube
    p.n('aft looms', 4); p.n('control rods', 2); p.n('bellcranks', 6);
    for (const [x, y] of [[6.6, 1.78], [7.7, 1.57], [8.8, 1.43], [9.9, 1.34], [11, 1.26], [12.1, 1.16]]) p.rbox('rib', 0.02, 0.09, 0.07, 0.006, x, y - 0.04, 0.2);
  });
  // ---------------------------------------------------------------- deck behind the transmission: APU and hydraulics
  node('apu', {inside: true, ex: [0.3, 0.75, -0.6]}, (p) => {
    p.lathe('engine', [[0, 0], [0, 0.09], [0.05, 0.13], [0.16, 0.14], [0.18, 0.11], [0.36, 0.13], [0.4, 0.15], [0.5, 0.12], [0.52, 0]], V(6.25, 2.2, -0.2), X, 30); p.rbox('gearbox', 0.16, 0.2, 0.2, 0.03, 6.2, 2.16, -0.2); p.cyl('hot', V(6.78, 2.2, -0.2), V(7.1, 2.35, -0.3), 0.07, 0.08, 16); p.cyl('steel', V(5.5, 2.3, -0.1), V(6.12, 2.2, -0.18), 0.018, 0.018, 10);
    p.tube('line', [[6.3, 2.34, -0.2], [6.5, 2.4, -0.12], [6.7, 2.34, -0.2]], 0.009, 12); p.n('APU');
  });
  node('coolers', {inside: true, ex: [0.2, 0.75, 0.5]}, (p) => {
    for (const s of [1, -1]) { p.rbox('dark', 0.28, 0.24, 0.1, 0.012, 5.72, 2.52, s * 0.33); for (let i = 0; i < 9; i++) p.box('line', 0.006, 0.2, 0.008, 5.61 + i * 0.027, 2.52, s * 0.383); p.tube('line', [[5.6, 2.42, s * 0.33], [5.45, 2.36, s * 0.34], [5.25, 2.44, s * 0.36]], 0.013, 12); }
    p.rbox('box', 0.36, 0.18, 0.26, 0.015, 6.95, 2.12, 0.2); p.cyl('line', V(6.36, 2.0, 0.28), V(6.72, 2.0, 0.28), 0.07, 0.07, 18); p.tube('wire', [[5.6, 1.96, 0.42], [6.4, 1.94, 0.44], [7.4, 1.88, 0.4]], 0.013, 20); p.tube('line', [[5.6, 1.93, 0.46], [6.5, 1.91, 0.47], [7.6, 1.8, 0.42]], 0.009, 20);
    p.n('cooler lines', 4);
  });
  // control rods up the front of the transmission, air conditioning duct
  node('controls', {inside: true, ex: [-0.35, 0.6, 0.35]}, (p) => {
    for (const z of [0.1, 0.22, 0.34]) { p.cyl('steel', V(3.84, 1.95, z), V(3.94, 2.82, z), 0.011, 0.011, 8); p.cyl('steel', V(3.95, 2.82, z), V(4.5, 2.86, z * 0.9), 0.011, 0.011, 8); p.rbox('head', 0.1, 0.07, 0.016, 0.006, 3.94, 2.83, z); p.n('control rods', 2); }
    p.tube('dark', [[3.82, 2.2, -0.3], [3.95, 2.6, -0.34], [4.2, 2.85, -0.3]], 0.05, 16, 10);
    p.rbox('box', 0.28, 0.3, 0.2, 0.02, 4.1, 2.15, 0.42); p.tube('wire', [[4.1, 2.32, 0.46], [4.2, 2.6, 0.48], [4.6, 2.72, 0.42]], 0.011, 14);
  });
}
