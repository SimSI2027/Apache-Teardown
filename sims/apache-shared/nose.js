// The nose: two sight drums on one yoke, the pilot's night sensor on top, and what sits behind them.
// Shapes and sizes are read off ref/web/tads_arrowhead (front, 660 px to the metre), tads_old_close (side) and ref/ah64longbow.
import * as THREE from 'three';
import {V, clamp, lerp} from './geo.js';
import {about} from './rotor.js';

const X = V(1, 0, 0);
const Y = V(0, 1, 0);
const Z = V(0, 0, 1);
const D = Math.PI / 180;
export const TC = V(0.295, 1.615, 0); // the turret's centre
const R = 0.272;

/** A flat outline in the front view (points are [z, y]), extruded back from x by d. */
export const slab = (p, m, pts, x, d, bevel = 0.006, warp) => {
  const g = new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(([z, y]) => new THREE.Vector2(z, y))), {depth: d - 2 * bevel, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel, bevelSegments: 3, curveSegments: 10});
  g.rotateY(-Math.PI / 2); g.translate(x + d - bevel, 0, 0);
  if (warp) { const a = g.attributes.position; for (let i = 0; i < a.count; i++) a.setX(i, a.getX(i) + warp(a.getZ(i), a.getY(i), a.getX(i))); g.computeVertexNormals(); }
  p.add(g, m);
};
/** A rounded outline around (z, y). r may be [top, bottom]. */
export const pane = (z, y, w, h, r) => { const [rt, rb] = Array.isArray(r) ? r : [r, r]; const o = []; for (const [sx, sy, a] of [[1, 1, 0], [-1, 1, 1], [-1, -1, 2], [1, -1, 3]]) for (let i = 0; i <= 8; i++) { const q = sy > 0 ? rt : rb; const t = ((a + i / 8) * Math.PI) / 2; o.push([z + sx * (w / 2 - q) + Math.cos(t) * q, y + sy * (h / 2 - q) + Math.sin(t) * q]); } return o; };
/** A pane of glass over an outline, bulging forward by h, so it catches the light like a real optic. */
export const bulge = (p, m, pts, x, h, rings = 5) => {
  const n = pts.length; const c = pts.reduce((a, q) => [a[0] + q[0] / n, a[1] + q[1] / n], [0, 0]);
  const area = pts.reduce((a, q, i) => { const b = pts[(i + 1) % n]; return a + q[0] * b[1] - q[1] * b[0]; }, 0); const P = area > 0 ? pts : pts.slice().reverse();
  const pos = [x - h, c[1], c[0]]; const idx = [];
  for (let k = 1; k <= rings; k++) for (const [z, y] of P) { const r = k / rings; pos.push(x - h * (1 - r * r), lerp(c[1], y, r), lerp(c[0], z, r)); }
  for (let i = 0; i < n; i++) { const j = (i + 1) % n; idx.push(0, 1 + i, 1 + j); for (let k = 0; k < rings - 1; k++) { const a = 1 + k * n; const b = a + n; idx.push(a + i, b + i, b + j, a + i, b + j, a + j); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); p.add(g, m);
};

// the drum: a rounded barrel, flatter at the front where the windows sit, domed at its outer end
const sq = (c, s, n) => (Math.abs(c) ** n + Math.abs(s) ** n) ** (-1 / n);
const ring = (u) => { if (u < 0.3) return [lerp(0.084, 0.215, u / 0.3), R]; const a = ((u - 0.3) / 0.7) * Math.PI * 0.5 * 0.985; return [0.215 + 0.152 * Math.sin(a) ** 0.72, R * Math.cos(a) ** 0.62]; };
const drum = (u, v, k = 1) => { const [z, r] = ring(clamp(u)); const t = v * Math.PI * 2; const c = Math.cos(t); const s = Math.sin(t); const q = sq(c, s, c > 0 ? 2.75 : 2.2) * r * k; return V(TC.x - c * q, TC.y + s * q * 0.93, z); };

const PNVS = new THREE.Matrix4().makeTranslation(-0.055, 0, 0); // where the 3-view has it
export function buildNose(node) {
  const slew = (S) => about(TC, Y, S.slew.az * D).multiply(about(TC, Z, S.slew.el * D));
  const azOnly = (S) => about(TC, Y, S.slew.az * D);
  for (const sd of [1, -1]) {
    node(`turret${sd > 0 ? 'P' : 'S'}`, {ex: [-1.0, -0.1, 0.4 * sd], open: {nose: [-0.06, 0.0, 0.5 * sd]}, local: slew}, (p) => {
      p.side = sd;
      p.shell('turret', 'void', drum, 0, 1, 26, 0, 1, 72, 0.012, false, 'turret');
      // bearing cover and the seam of the outer shell
      p.lathe('turret', [[0, 0.062], [0.006, 0.058], [0.008, 0]], V(TC.x, TC.y, 0.364), Z, 28); p.bolts('antenna', V(TC.x, TC.y, 0.367), Z, 0.045, 6, 0.005, 0.005);
      const seam = (u, r) => p.tube('void', Array.from({length: 49}, (_, i) => { const q = drum(u, i / 48, 1.0); return q; }), r, 96, 4);
      seam(0.4, 0.0022);
      for (const v of [0.14, 0.22, 0.78, 0.86]) for (const u of [0.33, 0.47]) { const a = drum(u, v); const b = drum(u, v, 1.012); p.cyl('antenna', a, b, 0.006, 0.005, 8); }
      const wx = TC.x - R;
      if (sd > 0) {
        // day side: a tall oval housing with a round blue optic on top and a dark window under it
        slab(p, 'turret', pane(0.178, TC.y + 0.012, 0.168, 0.338, [0.083, 0.07]), wx - 0.008, 0.06, 0.008);
        bulge(p, 'void', pane(0.178, TC.y + 0.012, 0.142, 0.312, [0.07, 0.056]), wx - 0.0085, 0.0005, 1);
        const c = [0.178, TC.y + 0.094]; const disc = (r) => pane(c[0], c[1], 2 * r, 2 * r, r);
        bulge(p, 'lens', disc(0.061), wx - 0.0095, 0.016); p.torus('antenna', 0.063, 0.0036, V(wx - 0.01, c[1], c[0]), X, 40, 8);
        bulge(p, 'lens2', pane(0.178, TC.y - 0.062, 0.124, 0.142, [0.02, 0.05]), wx - 0.0095, 0.01);
      } else {
        // night side: one big plate of grey mirror-like germanium in a raised frame, and the small tracker window under it
        const o = [[0.112, TC.y - 0.128], [0.276, TC.y - 0.128], [0.298, TC.y - 0.07], [0.3, TC.y + 0.015], [0.28, TC.y + 0.1], [0.246, TC.y + 0.152], [0.2, TC.y + 0.168], [0.158, TC.y + 0.152], [0.122, TC.y + 0.07], [0.1, TC.y - 0.05]];
        const k = (f) => o.map(([z, y]) => [0.2 + (z - 0.2) * f, TC.y + 0.02 + (y - TC.y - 0.02) * f]);
        slab(p, 'turret', k(1.09), wx - 0.008, 0.07, 0.009); slab(p, 'void', k(1.0), wx - 0.0095, 0.02, 0.002); bulge(p, 'mirror', k(0.965), wx - 0.0105, 0.007);
        p.cyl('void', V(wx + 0.03, TC.y - 0.178, 0.15), V(wx - 0.004, TC.y - 0.178, 0.15), 0.034, 0.032, 24); bulge(p, 'lens', pane(0.15, TC.y - 0.178, 0.05, 0.05, 0.025), wx - 0.005, 0.008);
      }
      if (sd > 0) p.tag('drum'); // the port drum opens in the cutaway, with the sights behind it
    });
    // the optical bench inside each drum: a black barrel with four lens groups, a fine gimbal ring, the torque motor and its boards
    node(`optics${sd > 0 ? 'P' : 'S'}`, {inside: true, ex: [-1.35, -0.05, 0.15 * sd], open: {nose: [-0.02, 0, 0.1 * sd]}, local: slew}, (p) => {
      p.side = sd; const z = 0.18; const at = (x, y = 0, w = 0) => V(TC.x + x, TC.y + y, z + w);
      p.lathe('dark', [[-0.2, 0.082], [-0.2, 0.094], [-0.185, 0.094], [-0.18, 0.084], [-0.1, 0.08], [-0.095, 0.086], [-0.08, 0.086], [-0.075, 0.074], [0.02, 0.066], [0.025, 0.072], [0.04, 0.072], [0.045, 0.058], [0.1, 0.052], [0.1, 0]], at(0), X, 40);
      bulge(p, 'lens', pane(z, TC.y, 0.164, 0.164, 0.082), TC.x - 0.19, 0.018); for (const x of [-0.13, -0.05, 0.03]) p.torus('steel', 0.079 - (x + 0.13) * 0.16, 0.0022, at(x), X, 40, 6);
      p.bolts('steel', at(-0.2), X.clone().negate(), 0.088, 12, 0.003, 0.003);
      for (const s of [-1, 1]) { p.rbox('box', 0.15, 0.006, 0.1, 0.002, TC.x - 0.02, TC.y + s * 0.108, z); for (let i = 0; i < 5; i++) p.rbox(i % 2 ? 'dark' : 'line', 0.018, 0.01, 0.022, 0.002, TC.x - 0.08 + i * 0.03, TC.y + s * 0.116, z + (i % 3 - 1) * 0.024); }
      p.rbox('dark', 0.07, 0.11, 0.12, 0.008, TC.x + 0.135, TC.y, z); for (let i = 0; i < 7; i++) p.box('head', 0.05, 0.003, 0.124, TC.x + 0.135, TC.y - 0.045 + i * 0.015, z);
      p.torus('head', 0.2, 0.009, V(TC.x, TC.y, 0.1), Z, 56, 10); p.torus('steel', 0.2, 0.0035, V(TC.x, TC.y, 0.112), Z, 56, 6); p.lathe('brass', [[0, 0.03], [0, 0.046], [0.02, 0.046], [0.02, 0.03]], V(TC.x, TC.y + 0.2, 0.09), Z, 26); p.bolts('steel', V(TC.x, TC.y, 0.11), Z, 0.2, 16, 0.004, 0.004);
      for (const [y, dz] of [[0.05, 0.02], [-0.05, 0.02], [0.02, 0.045]]) p.tube('hose', [at(0.16, y, dz), at(0.15, y * 2.4, dz * 0.4), at(0.06, y * 3.2, -0.05)], 0.0045, 18);
      p.n('gimbal rings'); p.n('sensor motors'); p.n('window frames'); p.n('sensor harnesses', 2);
    });
  }
  // the yoke: the post between the drums, the ring it turns in, the guard rod and the label plate
  node('turretMid', {ex: [-0.8, -0.1, 0], local: azOnly}, (p) => {
    const post = (z, v) => { const q = drum(0, v, 0.9); q.z = z; return q; };
    p.shell('antenna', 'antenna', post, -0.076, 0.076, 2, 0, 1, 48, 0, false); for (const s of [1, -1]) p.shell('void', 'void', (u, v) => post(s * 0.076, v).lerp(V(TC.x, TC.y, s * 0.076), u), 0, 0.999, 1, 0, 1, 48, 0, s < 0);
    p.rbox('turret', 0.09, 0.25, 0.15, 0.014, TC.x - 0.235, TC.y + 0.112, 0); p.rbox('turret', 0.05, 0.05, 0.12, 0.01, TC.x - 0.235, TC.y - 0.235, 0); p.bolts('antenna', V(TC.x - 0.278, TC.y + 0.19, 0), X.clone().negate(), 0.045, 4, 0.006, 0.006, Math.PI / 4);
    p.tube('antenna', [[TC.x - 0.272, TC.y + 0.21, 0.004], [TC.x - 0.296, TC.y + 0.17, 0.004], [TC.x - 0.298, TC.y, 0.002], [TC.x - 0.285, TC.y - 0.17, -0.006], [TC.x - 0.255, TC.y - 0.24, -0.01]], 0.0075, 30, 8);
    // the collar over the drums
    p.lathe('turret', [[0, 0.2], [0, 0.288], [0.006, 0.296], [0.046, 0.296], [0.054, 0.288], [0.058, 0.2], [0.1, 0.19], [0.1, 0]], V(TC.x + 0.03, 1.862, 0), Y, 56);
    p.bolts('antenna', V(TC.x + 0.03, 1.918, 0), Y, 0.27, 22, 0.005, 0.006); p.cyl('antenna', V(TC.x, 1.375, 0), V(TC.x, 1.3, 0), 0.12, 0.09, 24);
  });
  // pilot's night sensor: a wedge-topped box on its own turntable, off centre as on the aircraft
  node('pnvs', {ex: [-0.7, 0.5, 0], open: {nose: [-0.05, 0.3, 0]}, local: (S) => about(V(0.34, 2.05, 0), Y, S.slew.az * 1.25 * D).premultiply(PNVS)}, (p) => {
    p.lathe('turret', [[0, 0], [0, 0.17], [0.012, 0.186], [0.03, 0.186], [0.036, 0.165], [0.05, 0.165]], V(0.34, 1.935, 0), Y, 40);
    const tip = (z, y, x) => (x < 0.3 ? Math.max(0, y - 2.1) * 0.85 + Math.max(0, 2.0 - y) * 0.4 : 0);
    slab(p, 'turret', pane(-0.052, 2.085, 0.335, 0.215, 0.02), 0.172, 0.33, 0.01, tip);
    slab(p, 'turret', pane(0.02, 2.04, 0.4, 0.17, 0.03), 0.25, 0.28, 0.014, (z, y, x) => (x < 0.35 ? Math.max(0, Math.abs(z) - 0.12) * 0.5 : 0));
    // a round infrared window in its bezel, and a flat side window
    p.lathe('antenna', [[0, 0.062], [0.012, 0.062], [0.016, 0.052], [0.008, 0.05]], V(0.176, 2.075, -0.012), X.clone().negate(), 36); slab(p, 'void', pane(-0.012, 2.075, 0.102, 0.102, 0.051), 0.166, 0.012, 0.001); bulge(p, 'mirror', pane(-0.012, 2.075, 0.096, 0.096, 0.048), 0.165, 0.02);
    slab(p, 'antenna', pane(-0.132, 2.078, 0.068, 0.126, 0.01), 0.164, 0.02, 0.004); bulge(p, 'lens', pane(-0.132, 2.078, 0.05, 0.106, 0.006), 0.1635, 0.004);
    for (const [z, y] of [[-0.2, 2.0], [0.095, 2.0], [0.095, 2.12], [-0.06, 2.0]]) p.cyl('antenna', V(0.18, y, z), V(0.168, y, z), 0.006, 0.006, 8);
    p.bolts('antenna', V(0.36, 2.19, -0.05), Y, 0.1, 6, 0.005, 0.005); p.tube('antenna', [[0.5, 2.0, 0.17], [0.53, 2.05, 0.2], [0.56, 2.0, 0.24], [0.56, 1.95, 0.26]], 0.009, 14);
  });
  // the shoulders: swept plates from the collar back to the nose rim
  node('noseYoke', {ex: [-0.5, 0.1, 0]}, (p) => {
    for (const sd of [1, -1]) {
      p.side = sd;
      const sweep = (z, y, x) => -0.2 * clamp((0.43 - z) / 0.2);
      slab(p, 'turret', [[0.215, 1.865], [0.235, 1.935], [0.29, 1.965], [0.425, 1.968], [0.448, 1.93], [0.448, 1.72], [0.42, 1.69], [0.385, 1.74], [0.3, 1.84]], 0.395, 0.2, 0.012, sweep);
      for (const [z, y] of [[0.41, 1.93], [0.425, 1.78]]) p.cyl('antenna', V(0.4, y, z), V(0.388, y, z), 0.008, 0.008, 8);
      p.cyl('antenna', V(0.47, 1.88, 0.452), V(0.47, 1.76, 0.452), 0.01, 0.01, 10); // the hinge
      // the laser and missile warning sensor on the cheek of the nose: a boxed round window
      p.rbox('turret', 0.2, 0.15, 0.15, 0.035, 1.07, 1.745, 0.575, 0, 0.16, 0); p.lathe('antenna', [[0, 0.06], [0.014, 0.06], [0.022, 0.05], [0.02, 0.034]], V(0.985, 1.745, 0.59), V(-1, 0, 0.12), 32); p.lathe('turret', [[0.012, 0.036], [0.02, 0.034], [0.02, 0.022]], V(0.985, 1.745, 0.59), V(-1, 0, 0.12), 28);
      p.cyl('lens', V(0.985, 1.745, 0.59), V(0.963, 1.745, 0.5927), 0.023, 0.02, 24); p.bolts('antenna', V(0.978, 1.745, 0.591), V(-1, 0, 0.12), 0.055, 8, 0.004, 0.005);
    }
  });
  node('noseBay', {ex: [-0.3, 0.1, 0]}, (p) => {
    for (const [x, y, z, w, h, d, m] of [[0.98, 1.9, 0.22, 0.34, 0.16, 0.26, 'box'], [0.98, 1.9, -0.2, 0.34, 0.16, 0.26, 'dark'], [0.96, 1.62, 0.26, 0.3, 0.26, 0.22, 'dark'], [0.96, 1.62, -0.24, 0.3, 0.26, 0.22, 'box'], [1.0, 1.36, 0.16, 0.34, 0.16, 0.36, 'box']]) {
      p.rbox(m, w, h, d, 0.014, x, y, z); const s = z > 0 ? 1 : -1; const zf = z + (s * d) / 2;
      for (const k of [-0.25, 0.05, 0.3]) { p.cyl('brass', V(x + k * w, y, zf), V(x + k * w, y, zf + s * 0.02), 0.014, 0.012, 12); p.torus('steel', 0.015, 0.002, V(x + k * w, y, zf + s * 0.012), Z, 16, 5); }
      for (let j = 0; j < 3; j++) p.box('line', w * 0.8, 0.004, 0.006, x, y + h * (0.3 + j * 0.06), zf + s * 0.002); p.bolts('steel', V(x, y + h / 2, z), Y, Math.min(w, d) * 0.4, 4, 0.005, 0.005, Math.PI / 4);
    }
    p.n('nose boxes', 5);
    for (const z of [0.3, 0.335, 0.36]) p.tube('wire', [[0.74, 1.52, z], [0.84, 1.72, z + 0.02], [1.05, 1.74, z], [1.2, 1.6, z]], 0.006, 24);
    p.tube('hose', [[0.74, 1.42, 0.28], [0.86, 1.48, 0.34], [1.2, 1.4, 0.36]], 0.014, 20); p.box('bay', 0.02, 0.62, 0.84, 1.235, 1.66, 0);
  });
}
