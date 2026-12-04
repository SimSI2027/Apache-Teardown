// The landing gear's geometry, drawn as it stands under full weight, and how it moves: the arm turns on its pivot, the strut
// telescopes between its top mount and the lug on the arm (photos front34_radome_static and side_port), and the tyre flattens.
import * as THREE from 'three';
import {V, lerp} from './geo.js';
import {LEGS, armOf} from './gear.js';

const about = (x, y, a) => new THREE.Matrix4().makeTranslation(x, y, 0).multiply(new THREE.Matrix4().makeRotationZ(a)).multiply(new THREE.Matrix4().makeTranslation(-x, -y, 0));
const idx = (sd) => (sd > 0 ? 1 : 0); // flight.js counts right, left, tail
const armLocal = (i) => (S) => about(...LEGS[i].pivot, armOf(LEGS[i], S.gear.x[i]).turn);
const lean0 = LEGS.map((l) => armOf(l, l.xs).lean);
const barrelLocal = (i) => (S) => about(...LEGS[i].top, armOf(LEGS[i], S.gear.x[i]).lean - lean0[i]);
const pistonLocal = (i) => (S) => { const a = armOf(LEGS[i], S.gear.x[i]); const l = LEGS[i].lug; return new THREE.Matrix4().makeTranslation(a.lug[0] - l[0], a.lug[1] - l[1], 0).multiply(about(...l, a.lean - lean0[i])); };

function wheel(p, c, r, w) {
  // the tread is ribbed: four grooves run round it (photo front_static)
  const g = (k) => [[k * w - 0.006, r], [k * w - 0.004, r - 0.008], [k * w + 0.004, r - 0.008], [k * w + 0.006, r]];
  p.lathe('tyre', [[-w / 2 + 0.006, r * 0.56], [-w / 2 - 0.002, r * 0.68], [-w / 2, r * 0.8], [-w * 0.455, r * 0.9], [-w * 0.37, r * 0.965], [-w * 0.28, r * 0.996], ...[-0.18, -0.06, 0.06, 0.18].flatMap(g), [w * 0.28, r * 0.996], [w * 0.37, r * 0.965], [w * 0.455, r * 0.9], [w / 2, r * 0.8], [w / 2 + 0.002, r * 0.68], [w / 2 - 0.006, r * 0.56], [w * 0.36, r * 0.52]], c, V(0, 0, 1), 56);
  p.lathe('strut', [[-w * 0.46, 0], [-w * 0.46, r * 0.5], [-w * 0.5, r * 0.58], [-w * 0.42, r * 0.585], [w * 0.4, r * 0.56], [w * 0.47, r * 0.585], [w * 0.47, r * 0.54], [w * 0.36, r * 0.48], [w * 0.2, r * 0.4], [w * 0.22, r * 0.2], [w * 0.4, r * 0.17], [w * 0.42, 0]], c, V(0, 0, 1), 32);
  p.bolts('steel', V(c.x, c.y, c.z + w * 0.21), V(0, 0, 1), r * 0.31, 8, 0.011, 0.014);
  for (let i = 0; i < 6; i++) { const a = i * 1.047 + 0.3; p.cyl('dark', V(c.x + Math.cos(a) * r * 0.43, c.y + Math.sin(a) * r * 0.43, c.z + w * 0.27), V(c.x + Math.cos(a) * r * 0.43, c.y + Math.sin(a) * r * 0.43, c.z + w * 0.285), r * 0.05, r * 0.05, 8); } // cooling holes
  p.cyl('brass', V(c.x + r * 0.47, c.y + 0.03, c.z + w * 0.4), V(c.x + r * 0.5, c.y + 0.035, c.z + w * 0.49), 0.005, 0.004, 6); // tyre valve
}
/** A forged beam from a to b: rounded box section, half sizes in the plane of the leg and across it. */
function beam(p, mat, a, b, [w0, t0], [w1, t1], n = 8) {
  const d = b.clone().sub(a).normalize(); const up = V(-d.y, d.x, 0).normalize(); const out = d.clone().cross(up).normalize();
  const f = (u, v) => { const k = v * Math.PI * 2; const c = Math.cos(k); const s = Math.sin(k); return a.clone().lerp(b, u).addScaledVector(up, lerp(w0, w1, u) * Math.sign(c) * Math.abs(c) ** 0.45).addScaledVector(out, lerp(t0, t1, u) * Math.sign(s) * Math.abs(s) ** 0.45); };
  p.one(() => { p.skin(mat, mat, f, 0, 1, n, 0, 1, 24, 0, true); for (const [u, e] of [[0, a], [1, b]]) p.skin(mat, mat, (k, v) => f(u, v).lerp(e, k), 0, 1, 1, 0, 1, 24, 0, u === 0); });
}

/** Arms, wheels and everything bolted to them. */
export function buildLegs(node) {
  for (const sd of [1, -1]) {
    node(`gear${sd > 0 ? 'P' : 'S'}`, {local: armLocal(idx(sd)), ex: [0, -0.35, 0.55 * sd]}, (p) => {
      p.side = sd; const l = LEGS[0]; const [px, py] = l.pivot; const W = V(l.axle[0], l.axle[1], 1.015); const [lx, ly] = l.lug;
      wheel(p, W, 0.325, 0.21);
      const at = (u, up = 0, z = 0) => { const a = Math.atan2(W.y - py, W.x - px); return V(lerp(px, W.x, u) - Math.sin(a) * up, lerp(py, W.y, u) + Math.cos(a) * up, lerp(0.7, 0.855, u) + z); };
      p.cyl('strut', V(px, py, 0.55), V(px, py, 0.79), 0.092, 0.092, 24); p.bolts('steel', V(px, py, 0.79), V(0, 0, 1), 0.06, 8, 0.009, 0.01); // the pivot sits on the cross tube
      beam(p, 'strut', at(0.02), at(0.56), [0.088, 0.058], [0.074, 0.05]); beam(p, 'strut', at(0.56), at(0.97), [0.074, 0.05], [0.052, 0.04]);
      for (const u of [0.2, 0.44]) beam(p, 'strut', at(u), at(u + 0.025), [0.095, 0.064], [0.092, 0.062], 1); // forged ribs
      // the lug the strut pushes on: two cheeks and a pin
      for (const z of [0.055, -0.055]) { const o = [at(0.5, 0.05), at(0.75, 0.04), V(lx + 0.05, ly + 0.005, 0), V(lx + 0.025, ly + 0.045, 0), V(lx - 0.02, ly + 0.045, 0)].map((q) => [q.x, q.y]); p.plate('strut', o, [], 0.016, () => 0.795 + z + (z > 0 ? 0.016 : 0), 0.003); }
      p.cyl('steel', V(lx, ly, 0.725), V(lx, ly, 0.872), 0.02, 0.02, 14); p.bolts('steel', V(lx, ly, 0.868), V(0, 0, 1), 0, 1, 0.026, 0.014); p.cyl('strut', V(lx, ly, 0.725), V(lx, ly, 0.718), 0.03, 0.03, 12); p.n('gear pins', 1);
      // axle, brake disc and caliper
      p.cyl('strut', V(W.x - 0.02, W.y + 0.01, 0.79), V(W.x, W.y, 0.95), 0.06, 0.048, 18); p.lathe('steel', [[0, 0.06], [0, 0.15], [0.014, 0.15], [0.014, 0.06]], V(W.x, W.y, 0.894), V(0, 0, 1), 36);
      p.rbox('strut', 0.12, 0.12, 0.075, 0.018, W.x - 0.1, W.y + 0.085, 0.9, 0, 0, 0.6); for (const k of [-0.03, 0.03]) p.cyl('steel', V(W.x - 0.1 + k, W.y + 0.085 - k, 0.86), V(W.x - 0.1 + k, W.y + 0.085 - k, 0.848), 0.016, 0.016, 10); p.n('brake calipers');
      // tow ring inboard of the axle (front photo)
      p.tube('strut', [[W.x - 0.04, W.y, 0.8], [W.x - 0.01, W.y - 0.005, 0.74], [W.x, W.y + 0.015, 0.7], [W.x + 0.02, W.y + 0.045, 0.69]], 0.018, 12); p.torus('strut', 0.026, 0.009, V(W.x + 0.02, W.y - 0.03, 0.74), V(0.2, 0, 1), 16, 6);
      // the tie-down lever that hangs off the arm
      beam(p, 'strut', at(0.74, -0.03, 0), V(3.47, 0.21, 0.82), [0.03, 0.02], [0.016, 0.012], 3); p.cyl('steel', at(0.73, -0.035, -0.04), at(0.73, -0.035, 0.05), 0.015, 0.015, 10);
      // the step over the tyre (front photo)
      p.tube('strut', [[3.55, 0.59, 0.85], [3.6, 0.615, 0.96], [3.68, 0.62, 1.09], [3.9, 0.62, 1.11]], 0.014, 16); p.tube('strut', [[3.56, 0.555, 0.85], [3.68, 0.58, 0.97], [3.79, 0.6, 1.05]], 0.012, 12);
      // brake hose and line down the arm, clipped to it
const run = (up, r, m) => p.tube(m, [...[0.14, 0.3, 0.46, 0.62, 0.78, 0.92].map((u) => { const q = at(u, up, -lerp(0.066, 0.05, u)); return [q.x, q.y, q.z]; }), [W.x - 0.1, W.y + 0.085, 0.855]], r, 24); run(0.03, 0.01, 'hose'); run(0.005, 0.007, 'line');
      for (const u of [0.18, 0.36, 0.66]) { const q = at(u, 0.018, -lerp(0.066, 0.05, u)); p.rbox('steel', 0.022, 0.062, 0.022, 0.004, q.x, q.y, q.z, 0, 0, -0.73); }
      p.n('brake hoses', 2); p.n('gear clips', 3); p.n('steps');
    });
  }
  node('tailGear', {local: armLocal(2), ex: [1.2, -0.4, 0]}, (p) => {
    const l = LEGS[2]; const [px, py] = l.pivot; const W = V(l.axle[0], l.axle[1], 0); const [lx, ly] = l.lug;
    wheel(p, W, 0.195, 0.13);
    // a fork that swivels on the arm's end
    for (const z of [0.1, -0.1]) { beam(p, 'strut', V(W.x, W.y, z), V(14.3, 0.46, z * 0.8), [0.028, 0.012], [0.04, 0.014], 4); p.cyl('steel', V(W.x, W.y, z), V(W.x, W.y, z * 1.3), 0.026, 0.02, 12); }
    p.cyl('strut', V(W.x, W.y, 0.12), V(W.x, W.y, -0.12), 0.02, 0.02, 10); p.rbox('strut', 0.11, 0.05, 0.2, 0.015, 14.29, 0.47, 0, 0, 0, -0.5);
    p.cyl('strut', V(14.29, 0.44, 0), V(14.25, 0.58, 0), 0.05, 0.045, 16); p.torus('steel', 0.05, 0.008, V(14.275, 0.5, 0), V(-0.28, 0.96, 0), 18, 6);
    beam(p, 'strut', V(px, py, 0), V(14.24, 0.55, 0), [0.058, 0.07], [0.045, 0.045]); p.cyl('strut', V(px, py, 0.1), V(px, py, -0.1), 0.05, 0.05, 16);
    for (const z of [0.04, -0.04]) p.plate('strut', [[lx - 0.07, ly - 0.03], [lx + 0.05, ly - 0.05], [lx + 0.03, ly + 0.025], [lx - 0.025, ly + 0.03]], [], 0.012, () => z + 0.006, 0.002);
    p.cyl('steel', V(lx, ly, 0.06), V(lx, ly, -0.06), 0.013, 0.013, 10);
    p.tube('hose', [[13.85, 0.66, 0.05], [14.02, 0.62, 0.07], [14.2, 0.56, 0.055]], 0.007, 12); p.cyl('steel', V(14.33, 0.5, 0.0), V(14.36, 0.56, 0.0), 0.012, 0.012, 8); // lock pin
    // the lock behind the spindle, with its release handle (photos side_port, side_stbd_boom)
    p.rbox('strut', 0.14, 0.03, 0.1, 0.01, 14.33, 0.478, 0); p.cyl('strut', V(14.36, 0.48, 0), V(14.345, 0.65, 0), 0.042, 0.038, 18); for (const y of [0.53, 0.62]) p.cyl('strut', V(14.357, y, 0), V(14.355, y + 0.016, 0), 0.049, 0.049, 18);
    p.rbox('strut', 0.07, 0.06, 0.05, 0.008, 14.36, 0.55, 0.055); p.cyl('steel', V(14.38, 0.55, 0.06), V(14.465, 0.5, 0.06), 0.009, 0.009, 8); p.cyl('steel', V(14.345, 0.64, 0), V(14.343, 0.69, 0), 0.016, 0.012, 10);
    p.tube('hose', [[14.35, 0.64, 0.035], [14.4, 0.68, 0.05], [14.41, 0.6, 0.05], [14.385, 0.555, 0.07]], 0.006, 16); p.n('tail wheel lock');
    p.n('strut links', 2); p.n('gear pins', 1);
  });
}
/** The shock struts, each a barrel that swings on its top mount and a piston that slides in it. */
export function buildStruts(node) {
  const make = (name, i, sd, ex, zT, zL, {r, from, end, mouth}) => {
    const l = LEGS[i]; const T = V(l.top[0], l.top[1], zT); const L = V(l.lug[0], l.lug[1], zL); const at = (u) => T.clone().lerp(L, u); const d = L.clone().sub(T).normalize();
    node(`${name}`, {local: barrelLocal(i), ex}, (p) => {
      p.side = sd; p.cyl('strut', at(from), at(end), r, r, 24); p.lathe('strut', [[-0.02, r], [-0.02, r * 1.16], [0.03, r * 1.2], [0.036, r * 1.02], [0.05, r * 0.98], [0.052, r * 0.7]], at(end), d, 26); // the gland nut
      for (const u of mouth) p.torus('strut', r * 1.01, r * 0.12, at(u), d, 22, 6);
      const q = at(lerp(from, end, 0.35)); p.rbox('steel', 0.028, 0.034, 0.028, 0.005, q.x - r * 1.05, q.y, q.z); p.cyl('brass', V(q.x - r * 1.05 - 0.012, q.y, q.z), V(q.x - r * 1.05 - 0.034, q.y + 0.006, q.z), 0.006, 0.005, 8); // gas valve
      p.n('strut valves');
    });
    node(`${name}Rod`, {local: pistonLocal(i), ex: [ex[0], ex[1] - 0.1, ex[2]]}, (p) => {
      p.side = sd; p.cyl('steel', at(end - (i === 2 ? 0.2 : 0.12)), at(0.955), r * 0.66, r * 0.66, 22); p.lathe('strut', [[0, r * 0.66], [0, r * 0.8], [0.03, r * 0.82], [0.045, r * 0.5]], at(0.93), d, 18);
      p.torus('strut', r * 0.5, r * 0.2, L, V(0, 0, 1), 20, 8);
    });
  };
  for (const sd of [1, -1]) make(`gearStrut${sd > 0 ? 'P' : 'S'}`, idx(sd), sd, [0.1, -0.2, 0.75 * sd], 0.765, 0.795, {r: 0.052, from: 0.47, end: 0.8, mouth: [0.52, 0.64, 0.72]});
  make('tailGearStrut', 2, 1, [1.1, 0.1, 0], 0, 0, {r: 0.036, from: 0.08, end: 0.62, mouth: [0.3, 0.5]});
}

/** Flattens the tyres where they press on the ground. Every render pass sees it, because the vertices themselves move. */
export function makeTyres(byName) {
  const T = [['gearS', 0], ['gearP', 1], ['tailGear', 2]].map(([n, i]) => {
    const m = byName[n].g.children.find((q) => q.userData.key === 'tyre'); const a = m.geometry.attributes.position; const b = new THREE.Box3().setFromBufferAttribute(a);
    return {i, a, rest: a.array.slice(), z: (b.min.z + b.max.z) / 2, w: (b.max.z - b.min.z) / 2, d: 0, u: [0, 1, 0]};
  });
  /** gear: the legs now. pitch, roll: of the body, radians, as three.js turns it. k: 0 when there is no ground to stand on. */
  return (gear, pitch = 0, roll = 0, k = 1) => {
    for (const t of T) {
      const l = LEGS[t.i]; const d = Math.round((gear.d[t.i] || 0) * k * 4000) / 4000; const turn = pitch + armOf(l, gear.x[t.i]).turn;
      const u = [Math.sin(turn), Math.cos(turn) * Math.cos(roll), -Math.cos(turn) * Math.sin(roll)]; // straight up, as the leg sees it
      if (d === t.d && (!d || Math.abs(u[0] - t.u[0]) + Math.abs(u[2] - t.u[2]) < 0.002)) continue;
      t.d = d; t.u = u; const A = t.a.array; const R = t.rest; const low = -(l.r - d); const reach = l.r * 0.62;
      for (let i = 0; i < A.length; i += 3) {
        let x = R[i] - l.axle[0]; let y = R[i + 1] - l.axle[1]; let z = R[i + 2] - t.z; const h = x * u[0] + y * u[1] + z * u[2];
        if (d && h < low + reach) {
          const b = Math.min(1, 1 - (h - low) / reach); const out = 1 + (0.42 * d * b * b) / t.w; // the sidewall bulges over the flat spot
          if (h < low) { const up = low - h; x += u[0] * up; y += u[1] * up; z += u[2] * up; } z *= out;
        }
        A[i] = x + l.axle[0]; A[i + 1] = y + l.axle[1]; A[i + 2] = z + t.z;
      }
      t.a.needsUpdate = true;
    }
  };
}
