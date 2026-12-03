// The airframe: nose, canopy, hull, doghouse, boom, cheek fairings, stub wings, nacelles, fin, stabilator, wheels, stores.
// Profiles are read off the 3-view (x aft of the nose, y above ground). Port panels carry a cut group ('skin|boom') so the
// cutaway can dissolve them; every panel has thickness and sits on frames.
import * as THREE from 'three';
import {V, clamp, lerp, loft, table} from './geo.js';

// ------------------------------------------------------------------ profiles
// lower hull: x, waterline height, half width there, max half width, belly height, belly half width
const LOW = table([
  [1.24, 1.76, 0.56, 0.57, 1.12, 0.34], [1.8, 1.81, 0.6, 0.62, 1.05, 0.4], [2.72, 1.88, 0.62, 0.64, 0.99, 0.42], [3.77, 1.94, 0.62, 0.64, 0.94, 0.42],
  [4.8, 1.92, 0.62, 0.64, 0.85, 0.41], [6.2, 1.83, 0.62, 0.64, 0.72, 0.43], [7.4, 1.72, 0.59, 0.61, 0.66, 0.4], [8.2, 1.65, 0.54, 0.56, 0.66, 0.29],
  [9.14, 1.56, 0.46, 0.49, 0.67, 0.24], [11.05, 1.36, 0.37, 0.4, 0.65, 0.18], [12.63, 1.17, 0.3, 0.32, 0.6, 0.14], [13.82, 1.12, 0.25, 0.26, 0.54, 0.11],
]);
export const hull = loft((x) => {
  const [yw, ww, wm, yb, wb] = LOW(x);
  const h = yw - yb;
  return [[ww, yw], [wm, yw - 0.34 * h], [wm * 0.95, yb + 0.4 * h], [wb, yb], [0, yb]];
}, (x) => [0.5, lerp(0.22, 0.3, clamp((x - 5) / 4)), lerp(0.1, 0.24, clamp((x - 7.4) / 2))]);
// doghouse and dorsal spine: x, top height, top half width
const TOP = table([
  [3.6, 2.94, 0.42], [3.74, 3.02, 0.48], [3.95, 3.06, 0.52], [4.2, 3.06, 0.54], [4.9, 3.0, 0.54], [5.8, 2.97, 0.48], [6.6, 2.72, 0.44], [7.5, 2.4, 0.41], [8.16, 2.07, 0.32],
  [8.7, 1.88, 0.22], [9.14, 1.81, 0.17], [11.05, 1.58, 0.13], [12.63, 1.39, 0.12], [13.0, 1.38, 0.12],
]);
export const deck = loft((x) => {
  const [yt, wt] = TOP(x);
  const [yw, ww] = LOW(x);
  const k = clamp((x - 8) / 1.2);
  return [[0, yt], [wt, yt - 0.01], [lerp(ww, lerp(wt, ww, 0.25), k), lerp(yw + 0.02, yw + 0.05, k)], [ww, yw]];
}, (x) => [lerp(0.12, 0.05, clamp((x - 7) / 2)), 0.12]);
// nose: x, deck height, half width, belly height
const NOSE = table([[0.5, 1.99, 0.36, 1.29], [0.62, 2.04, 0.46, 1.25], [0.8, 2.075, 0.52, 1.21], [1.26, 2.13, 0.565, 1.12]]);
export const nose = loft((x) => {
  const [yt, w, yb] = NOSE(x);
  return [[0, yt], [w * 0.72, yt - 0.04], [w, yt - 0.34], [w, 1.5], [w * 0.6, yb], [0, yb]];
}, [0.2, 0.2, 0.2, 0.16]);
// cheek fairing: x, outer half width, top, bottom
const CHEEK = table([
  [0.72, 0.56, 1.47, 1.14], [0.78, 0.66, 1.5, 1.06], [0.9, 0.78, 1.52, 1.01], [1.1, 0.9, 1.53, 0.99], [1.4, 0.98, 1.53, 0.99], [2.7, 1.03, 1.62, 0.95], [4.0, 1.035, 1.7, 0.83], [4.6, 1.02, 1.72, 0.805],
  [5.3, 0.84, 1.66, 0.87], [5.95, 0.6, 1.56, 1.05],
]);
export const cheek = loft((x) => {
  const [w, yt, yb] = CHEEK(x);
  const wi = Math.min(LOW(Math.max(1.24, x))[2], 0.6) * (x < 1.24 ? 0.86 : 1);
  const k = clamp((x - 0.72) / 0.25);
  // the inboard lower lip sits on the belly (a lip hanging 4 to 9 cm under it left a slit that showed the rack)
  const yl = Math.max(yb, hull(Math.max(x, 1.3), 0.8).y - 0.004);
  return [[wi - 0.06, yt + 0.11 * k], [w - 0.03 * k, yt], [w, yt - 0.05 * k], [w - 0.03 * k, yb + 0.035 * k], [lerp(wi - 0.06, wi * 0.55, k), lerp(yb, yl, k)]];
}, [0.02, 0.02, 0.05]);
// canopy side plane
export const zSide = (x, y) => 0.578 + 0.014 * (x - 1.24) - 0.17 * (y - 1.8);
// nacelle: x, centre z, half width, centre y, half height
const NAC = table([
  [5.3, 1.04, 0.315, 2.41, 0.31], [5.34, 1.04, 0.335, 2.4, 0.345], [5.45, 1.035, 0.347, 2.385, 0.372], [5.75, 1.03, 0.352, 2.37, 0.393], [6.9, 1.03, 0.36, 2.35, 0.41], [7.2, 1.03, 0.363, 2.33, 0.445], [7.68, 1.02, 0.355, 2.325, 0.437],
]);
export const nacelle = loft((x) => {
  const [zc, w, yc, h] = NAC(x);
  const P = [];
  const n = 26;
  const pw = lerp(1, 0.5, clamp((x - 5.32) / 0.25));
  const lo = lerp(lerp(1, 0.86, clamp((x - 5.32) / 0.25)), 0.5, clamp((x - 6.75) / 0.3)); // the exhaust box has a square lower edge
  for (let i = 0; i <= n; i++) {
    // round once from the inboard side over the top, outboard, underneath and back
    const a = Math.PI - (i / n) * Math.PI * 2;
    const c = Math.cos(a);
    const s = Math.sin(a);
    P.push([zc + w * Math.sign(c) * Math.abs(c) ** (s > 0 ? pw : lo), yc + h * Math.sign(s) * Math.abs(s) ** (s > 0 ? pw : lo)]);
  }
  return P;
}, 0);
// stub wing
const WING = (z) => { const k = (z - 0.6) / 1.86; return {le: lerp(4.68, 4.76, k), te: lerp(5.82, 5.64, k), y: lerp(1.725, 1.715, k), t: lerp(0.172, 0.138, k)}; };
const foil = (q) => { const v = clamp(q); return Math.pow(clamp(Math.sin(Math.PI * Math.pow(v, 0.62))), 0.62) * lerp(1, 0.62, v); };
export const wingTop = (z, v) => { const w = WING(z); return V(lerp(w.le, w.te, v), w.y + w.t * foil(v), z); };
export const wingBot = (z, v) => { const w = WING(z); return V(lerp(w.le, w.te, v), w.y - w.t * foil(v) * 1.12, z); };
// fin: height → leading and trailing edge
const FIN = table([[1.08, 12.72, 13.86], [1.4, 12.82, 14.03], [2.53, 13.5, 14.72], [3.4, 14.02, 15.04], [3.56, 14.15, 15.0], [3.64, 14.27, 14.9]]);
export const fin = (y, v) => {
  const [le, te] = FIN(y);
  const T = lerp(0.145, 0.085, clamp((y - 1.08) / 2.4)) * clamp((3.665 - y) / 0.06) ** 0.4;
  const round = Math.sqrt(clamp(1 - (1 - clamp(v / 0.12)) ** 2));
  return V(lerp(le, te, v), y, T * round * lerp(1, 0.62, clamp((v - 0.3) / 0.7)));
};

const D = Math.PI / 180;
// turns a part about a z axis through (x, y) as the wheels leave the ground: the legs extend 13 cm (front photo)
const hang = (S, x, y, a) => new THREE.Matrix4().makeTranslation(x, y, 0).multiply(new THREE.Matrix4().makeRotationZ(a * Math.min(1, Math.max(0, S.height / 0.5)))).multiply(new THREE.Matrix4().makeTranslation(-x, -y, 0));
const line = (n, f) => Array.from({length: n}, (_, i) => f(i));

export function buildAirframe(node) {
  const T = 0.022;
  // ---------------------------------------------------------------- skins. Port panels are cut groups.
  const panel = (name, o, side, f) => node(name, {panel: true, ...o}, (p) => { p.side = side; f(p); });
  const both = (name, cut, o, f) => {
    panel(`${name}P`, {...o, cut, ex: o.ex}, 1, (p) => f(p, `skin|${cut}`, `bay|${cut}`, `skin|${cut}`, 1));
    panel(`${name}S`, {...o, ex: [o.ex[0], o.ex[1], -o.ex[2]]}, -1, (p) => f(p, 'skin', 'bay', 'skin', -1));
  };
  // raised access doors and doublers that follow the skin, with fasteners: [x0, x1, v0, v1]
  const doors = (p, s, fn, list, t = 0.005) => {
    for (const [x0, x1, v0, v1] of list) {
      const off = (u, v) => { const q = fn(u, v); const n = fn(u + 0.004, v).sub(fn(u - 0.004, v)).cross(fn(u, Math.min(1, v + 0.004)).sub(fn(u, Math.max(0, v - 0.004)))).normalize(); return q.addScaledVector(n, -t); };
      const nx = Math.max(2, Math.round((x1 - x0) / 0.12));
      const sk = s.replace(/^skin2?/, (m) => (m === 'skin' ? 'skin2' : 'skin'));
      p.shell(p.alt ? sk : s, s, off, x0, x1, nx, v0, v1, 4, t, true, s);
      p.alt = !p.alt;
      const L = [[0.06, 0.1], [0.94, 0.1], [0.06, 0.9], [0.94, 0.9], [0.5, 0.1], [0.5, 0.9], [0.06, 0.5], [0.94, 0.5]];
      for (const [a, b] of L) { const q = off(lerp(x0, x1, a), lerp(v0, v1, b)); const n = fn(x0, v0).distanceTo(fn(x0, v1)); if (n < 0.1 && b === 0.5) continue; const o = fn(lerp(x0, x1, a), lerp(v0, v1, b)); const d = q.clone().sub(o).normalize(); p.cyl(s.replace(/^skin2?/, 'antenna'), q, q.clone().addScaledVector(d, 0.003), 0.0085, 0.007, 8); }
    }
  };
  const DOORS = {
    tub: [[1.4, 1.75, 0.05, 0.16], [2.2, 2.5, 0.04, 0.14]], mid: [[4.2, 4.5, 0.06, 0.2], [4.7, 5.2, 0.1, 0.34]], aft: [[5.7, 6.3, 0.1, 0.36], [6.5, 6.95, 0.1, 0.4], [7.1, 7.55, 0.08, 0.34], [7.7, 7.95, 0.3, 0.48], [5.8, 6.1, 0.42, 0.56]],
    boomA: [[8.3, 8.75, 0.12, 0.36], [9.1, 9.5, 0.2, 0.42], [9.8, 10.1, 0.3, 0.5], [10.3, 10.7, 0.08, 0.26]], boomB: [[11.1, 11.5, 0.14, 0.4], [11.8, 12.1, 0.24, 0.46], [12.4, 12.9, 0.1, 0.34], [13.2, 13.5, 0.2, 0.5]],
    houseA: [[3.72, 4.05, 0.42, 0.56], [4.15, 4.45, 0.44, 0.62], [4.6, 4.95, 0.42, 0.66], [5.02, 5.3, 0.46, 0.6], [4.2, 4.6, 0.7, 0.84]], houseB: [[5.7, 6.2, 0.1, 0.24], [6.4, 6.9, 0.12, 0.26], [7.2, 7.7, 0.14, 0.4]],
    cheek: [[0.98, 1.3, 0.36, 0.62], [1.5, 1.95, 0.3, 0.72], [2.02, 2.3, 0.3, 0.5], [2.45, 3.0, 0.3, 0.74], [3.1, 3.5, 0.3, 0.52], [3.56, 3.92, 0.34, 0.76], [1.5, 2.2, 0.06, 0.2], [2.5, 3.4, 0.06, 0.2]], cheekAft: [[4.12, 4.5, 0.32, 0.5], [4.12, 4.5, 0.54, 0.72], [4.7, 5.3, 0.32, 0.68]],
    cowl: [[5.75, 6.15, 0.2, 0.28], [6.3, 6.85, 0.36, 0.56], [5.75, 6.2, 0.38, 0.58]],
  };
  // nose shell
  both('nose', 'nose', {ex: [-0.75, 0.15, 0.75]}, (p, s, b, r) => {
    p.shell(s, b, nose, 0.5, 1.26, 10, 0, 0.62, 16, T, true, s);
    // a wall behind the seams, so looking through a seam shows skin, not the avionics bay
    for (const x of [0.54, 1.2]) for (const fl of [true, false]) p.shell(s, s, (u, v) => nose(x, v * 0.62).lerp(V(x, 1.64, 0), u), 0, 1, 1, 0, 1, 16, 0, fl);
  });
  node('noseBelly', {ex: [-0.4, -0.55, 0]}, (p) => {
    for (const sd of [1, -1]) { p.side = sd; const t = sd > 0 ? '|nose' : ''; p.shell(`skin${t}`, `bay${t}`, nose, 0.5, 1.26, 8, 0.62, 1, 10, T, true, `skin2${t}`); for (const x of [0.54, 1.2]) for (const fl of [true, false]) p.shell(`skin${t}`, `skin${t}`, (u, v) => nose(x, 0.62 + v * 0.38).lerp(V(x, 1.64, 0), u), 0, 1, 1, 0, 1, 10, 0, fl); }
    p.side = 1;
    // a post behind the centre seam of the nose, so the seam shows skin and not the bay plate
    p.rbox('skin2', 0.08, 0.4, 0.2, 0.01, 1.0, 1.72, 0);
    // the chin plate between the two forward bays
    p.rbox('skin2', 0.5, 0.04, 0.8, 0.015, 1.1, 1.06, 0);
    // the front of the chin: closes the step under the nose (close-up: tads_old_close)
    p.rbox('skin2', 0.03, 0.22, 1.16, 0.012, 0.9, 1.15, 0, 0, 0, 0.12); p.rbox('skin2', 0.4, 0.03, 0.22, 0.01, 1.1, 1.07, 0.5); p.rbox('skin2', 0.4, 0.03, 0.22, 0.01, 1.1, 1.07, -0.5);
    // the ledge that wraps the turret
    for (const sd of [1, -1]) { p.side = sd; const g = new THREE.ExtrudeGeometry(new THREE.Shape([[0.15, 1.875], [0.29, 1.95], [0.43, 1.955], [0.45, 1.68], [0.385, 1.75], [0.17, 1.85]].map(([z, y]) => new THREE.Vector2(z, y))), {depth: 0.2, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.012, bevelOffset: -0.012, bevelSegments: 2}); g.rotateY(-Math.PI / 2); g.translate(0.6, 0, 0); p.add(g, 'skin2'); for (const [z, y] of [[0.3, 1.91], [0.41, 1.91], [0.42, 1.74]]) p.cyl('antenna', V(0.39, y, z), V(0.38, y, z), 0.01, 0.01, 8); }
    p.side = 1;
    p.shell('antenna', 'antenna', (u, v) => nose(0.515, v).lerp(V(0.515, 1.64, 0), u), 0, 1, 1, 0, 1, 30, 0, true); p.side = -1; p.shell('antenna', 'antenna', (u, v) => nose(0.515, v).lerp(V(0.515, 1.64, 0), u), 0, 1, 1, 0, 1, 30, 0, true); p.side = 1; p.rbox('antenna', 0.16, 0.2, 0.3, 0.02, 0.56, 1.42, 0);
  });
  // hull: cockpit tub, mid, aft, boom
  const H = [['tub', 'cheek', 1.24, 3.3, 14, 0.8], ['mid', 'mid', 3.3, 5.5, 12, 0.85], ['aft', 'boom', 5.5, 8.1, 12, 0.8], ['boomA', 'boom', 8.1, 10.9, 12, 0.75], ['boomB', 'boom', 10.9, 13.82, 12, 0.75]];
  for (const [n, cut, a, b, nu, k] of H) {
    both(`hull_${n}`, cut, {ex: [a < 5 ? -0.1 : (a - 5) * 0.09, 0, k]}, (p, s, bb, r) => { p.shell(s, bb, hull, a, b, nu, 0, 0.66, 16, T, true, r); doors(p, s, hull, DOORS[n]); });
    node(`belly_${n}`, {ex: [a < 5 ? 0 : (a - 5) * 0.09, -0.62, 0]}, (p) => {
      // aft of the cockpits the port half of the belly opens with the boom, down to the keel (drawing: 133)
      for (const sd of [1, -1]) { p.side = sd; const t = sd > 0 && a >= 5.5 ? '|boom' : ''; p.shell(`skin2${t}`, `bay${t}`, hull, a, b, nu, 0.66, 1, 8, T, true, `rim${t}`); }
      p.side = 1;
      if (n === 'boomA') { keel(p); }
      if (n === 'boomB') { for (const x of [11.2, 12.1]) p.rbox('antenna', 0.12, 0.1, 0.02, 0.008, x, 0.56, 0); p.cyl('antenna', V(10.95, 0.62, 0.08), V(11.1, 0.5, 0.08), 0.07, 0.09, 12); }
      if (n === 'aft') p.cyl('antenna', V(7.2, 0.68, 0), V(7.25, 0.44, 0), 0.045, 0.03, 8);
      if (n === 'tub') for (const x of [1.6, 2.0]) p.cyl('antenna', V(x, 1.06, 0.25), V(x - 0.02, 0.93, 0.25), 0.03, 0.02, 8);
    });
  }
  // doghouse: side panels, roof panels (with the mast opening), spine fairing
  both('houseA', 'mid', {ex: [0.0, 0.25, 0.95]}, (p, s, b, r) => {
    p.shell(s, b, deck, 3.6, 5.5, 14, 0.36, 1, 14, T, true, r);
    p.shell(s, b, deck, 3.6, 4.6, 8, 0, 0.36, 8, T, true, r);
    p.shell(s, b, deck, 4.6, 5.32, 6, 0.22, 0.36, 4, T, true, r);
    // a front wall behind the lip, so the slit under the roof edge shows skin, not the gearbox at the far end
    for (const fl of [true, false]) p.shell(s, s, (u, v) => deck(3.62, v * 0.36).lerp(V(3.62, 2.55, 0), u), 0, 1, 1, 0, 1, 10, 0, fl);
    doors(p, s, deck, DOORS.houseA);
  });
  both('houseB', 'mid', {ex: [0.3, 0.45, 0.75]}, (p, s, b, r) => {
    if (s.includes('|')) p.shell(s, b, deck, 5.5, 8.1, 16, 0, 1, 20, T, true, r);
    else { p.shell(s, b, deck, 5.5, 8.1, 16, 0.3, 1, 14, T, true, r); p.shell('skin|mid', 'bay|mid', deck, 5.5, 8.1, 16, 0, 0.3, 6, T, true, 'skin|mid'); }
    p.shell(s, b, deck, 5.32, 5.5, 2, 0, 0.36, 8, T, true, r);
    doors(p, s, deck, DOORS.houseB);
  });
  both('spineA', 'boom', {ex: [0.45, 0.75, 0.3]}, (p, s, b, r) => { if (s.includes('|')) p.shell(s, b, deck, 8.1, 10.9, 14, 0, 1, 12, T, true, r); else { p.shell(s, b, deck, 8.1, 10.9, 14, 0.5, 1, 6, T, true, r); p.shell('skin|boom', 'bay|boom', deck, 8.1, 10.9, 14, 0, 0.5, 6, T, true, 'skin|boom'); } });
  both('spineB', 'boom', {ex: [0.7, 0.75, 0.3]}, (p, s, b, r) => { if (s.includes('|')) p.shell(s, b, deck, 10.9, 12.96, 10, 0, 1, 12, T, true, r); else { p.shell(s, b, deck, 10.9, 12.96, 10, 0.5, 1, 6, T, true, r); p.shell('skin|boom', 'bay|boom', deck, 10.9, 12.96, 10, 0, 0.5, 6, T, true, 'skin|boom'); } });
  // the boot round the mast: it closes the roof opening (0.72 x 0.7 m), so the gearbox below cannot be seen from above. It dissolves with the doghouse when that opens.
  node('houseBoot', {panel: true, cut: 'mid', ex: [0.0, 0.25, 0.95]}, (p) => p.lathe('skin2|mid', [[-0.03, 0.19], [-0.03, 0.58], [0.0, 0.58], [0.04, 0.52], [0.1, 0.3], [0.15, 0.205]], V(4.96, 3.0, 0), V(0, 1, 0), 40));
  // things that stand on the roof
  node('roofFit', {ex: [0.1, 0.95, 0]}, (p) => {
    p.rbox('skin2', 0.46, 0.2, 0.42, 0.08, 3.9, 3.085, 0);
    for (const s of [1, -1]) { const t = s > 0 ? '|mid' : ''; p.rbox(`skin2${t}`, 0.3, 0.17, 0.3, 0.035, 4.06, 3.045, s * 0.375); p.rbox(`dark${t}`, 0.02, 0.11, 0.21, 0.02, 3.906, 3.05, s * 0.375); }
    p.cyl('antenna', V(4.3, 3.1, 0.3), V(4.33, 3.38, 0.3), 0.022, 0.012, 8);
    p.cyl('antenna', V(4.1, 3.1, -0.3), V(4.13, 3.33, -0.3), 0.022, 0.012, 8);
    for (const s of [1, -1]) { p.rbox('skin2', 0.22, 0.15, 0.22, 0.02, 5.3, 3.02, s * 0.585); p.rbox('dark', 0.012, 0.09, 0.1, 0.01, 5.186, 3.02, s * 0.6); }
    p.lathe('antenna', [[0, 0.13], [0.05, 0.14], [0.09, 0.12], [0.12, 0.06], [0.125, 0]], V(5.95, 2.95, 0), V(0, 1, 0), 24);
    p.cyl('antenna', V(9.6, 1.74, 0), V(9.64, 2.0, 0), 0.016, 0.01, 6);
  });
  // the rail along the cockpit sill: it shuts the slit between the hull's top edge and the canopy, where you could look into the tub
  node('canopyRail', {}, (p) => {
    for (const sd of [1, -1]) { p.side = sd; p.tube('skin2', Array.from({length: 22}, (_, i) => { const q = hull(1.3 + i * 0.1, 0); return [q.x, q.y + 0.004, q.z]; }), 0.034, 10); }
  });
  // ---------------------------------------------------------------- frames and stringers (always there, behind the skin)
  node('framesFwd', {ex: [0, -0.12, 0]}, (p) => {
    for (const sd of [1, -1]) {
      p.side = sd;
      for (const x of [1.3, 1.75, 2.2, 2.7, 3.2, 3.64]) p.frame('rib', hull, x, 0.24, 0.98, 18, 0.075, 0.01, T + 0.006);
      for (const x of [0.66, 0.95, 1.22]) p.frame('rib', nose, x, 0.08, 0.96, 18, 0.05, 0.01, T + 0.02);
      for (const v of [0.26, 0.42, 0.6, 0.8]) p.stringer('rib', hull, v, 1.28, 3.6, 8, 0.018, T + 0.016);
    }
  });
  node('framesMid', {inside: true, under: ['mid', 'boom'], ex: [0, 0, 0]}, (p) => {
    for (const sd of [1, -1]) {
      p.side = sd;
      for (const x of [4.15, 4.62, 5.3, 5.85, 6.4, 6.95, 7.5, 8.05]) p.frame('rib', hull, x, 0, 0.98, 20, 0.08, 0.012, T + 0.006);
      for (const x of [3.95, 4.5, 5.42, 5.95, 6.5, 7.05, 7.6]) p.frame('rib', deck, x, x > 4.5 && x < 5.4 ? 0.3 : 0.02, 0.98, 18, 0.06, 0.012, T + 0.006);
      for (const v of [0.02, 0.2, 0.4, 0.58, 0.78]) p.stringer('rib', hull, v, 3.7, 8.1, 12, 0.02, T + 0.016);
      for (const v of [0.45, 0.72, 0.97]) p.stringer('rib', deck, v, 3.97, 8.1, 14, 0.02, T + 0.016);
    }
    // transmission deck and the two long beams it stands on
    p.side = 1;
    p.box('bay', 3.9, 0.02, 1.16, 5.75, 1.86, 0);
    for (const z of [0.36, -0.36]) p.rbox('rib', 4.3, 0.12, 0.05, 0.01, 5.7, 1.92, z);
  });
  node('framesBoom', {inside: true, under: ['boom'], ex: [0.55, 0, 0]}, (p) => {
    const xs = line(13, (i) => 8.45 + i * 0.44);
    for (const sd of [1, -1]) {
      p.side = sd;
      for (const x of xs) p.frame('rib', hull, x, 0, 0.98, 18, 0.05, 0.01, T + 0.004);
      for (const x of xs.filter((_, i) => i % 2 === 0)) p.frame('rib', deck, Math.min(x, 12.8), 0.04, 0.96, 8, 0.03, 0.01, T + 0.004, false);
      for (const v of [0.02, 0.14, 0.27, 0.4, 0.54, 0.68, 0.84]) p.stringer('rib', hull, v, 8.1, 13.78, 14, 0.016, T + 0.01);
    }
    p.side = 1;
    p.n('boom frames', 13);
  });
  // ---------------------------------------------------------------- canopy: 7 flat panes in thick frames
  const win1 = [[1.31, 1.84], [1.75, 1.86], [2.66, 2.2], [2.63, 2.765], [1.74, 2.4], [1.31, 2.08]];
  const win2 = [[2.79, 2.08], [3.36, 2.15], [3.78, 2.74], [3.74, 2.805], [2.76, 2.805]];
  const outline = [[1.24, 1.75], [2.2, 1.84], [3.62, 1.93], [3.96, 1.93], [3.98, 2.872], [2.7, 2.865], [1.7, 2.47], [1.23, 2.12]];
  const inset = (P, k) => { const c = P.reduce((a, q) => [a[0] + q[0] / P.length, a[1] + q[1] / P.length], [0, 0]); return P.map(([x, y]) => [x + (c[0] - x) * k, y + (c[1] - y) * k]); };
  const side = (p, s, r, glass, sill = s) => {
    p.plate(sill, outline, [win1, win2], 0.022, zSide);
    for (const w of [win1, win2]) {
      p.plate(s, inset(w, -0.06), [w], 0.02, (x, y) => zSide(x, y) + 0.014);
      p.plate(glass, inset(w, -0.02), [], 0.006, (x, y) => zSide(x, y) - 0.008);
      // fasteners round each frame
      w.forEach(([x0, y0], i) => {
        const [x1, y1] = w[(i + 1) % w.length];
        const n = Math.max(2, Math.round(Math.hypot(x1 - x0, y1 - y0) / 0.09));
        const c = inset(w, -0.035);
        for (let k = 0; k < n; k++) {
          const t = (k + 0.5) / n;
          const x = lerp(c[i][0], c[(i + 1) % w.length][0], t);
          const y = lerp(c[i][1], c[(i + 1) % w.length][1], t);
          p.cyl(r, V(x, y, zSide(x, y) + 0.012), V(x, y, zSide(x, y) + 0.018), 0.007, 0.006, 6);
        }
      });
    }
  };
  node('canopyP', {cut: 'canopy', panel: true, ex: [-0.25, 0.55, 1.0], open: {cockpit: [-0.05, 0.72, 0.75]}, tilt: {sys: 'cockpit', at: [2.6, 2.86, 0.4], axis: [1, 0, 0], deg: -38}}, (p) => {
    side(p, 'skin', 'antenna', 'glass', 'skin|sill');
    for (const [x, y] of [[4.05, 2.45], [4.05, 2.1]]) p.tube('antenna', [[x, y, 0.58], [x + 0.02, y, 0.66], [x + 0.16, y, 0.66], [x + 0.18, y, 0.58]], 0.012, 12);
  });
  node('canopyS', {ex: [-0.25, 0.55, -1.0]}, (p) => { p.side = -1; side(p, 'skin', 'antenna', 'glass'); });
  node('canopyTop', {ex: [-0.35, 1.05, 0], open: {cockpit: [-0.3, 0.55, 0]}}, (p) => {
    const z = (x, y) => zSide(x, y) - 0.02;
    const R = [[1.25, 2.12], [1.71, 2.475], [2.7, 2.85], [3.62, 2.86]];
    const pane = (a, b, m) => {
      const d = [b[0] - a[0], b[1] - a[1]];
      const L = Math.hypot(...d);
      const u = [d[0] / L, d[1] / L];
      const q = (t, s, off) => V(a[0] + u[0] * t - u[1] * off, a[1] + u[1] * t + u[0] * off, s * (z(a[0] + u[0] * t, a[1] + u[1] * t) - 0.05));
      const fn = (uu, v) => q(uu, v * 2 - 1, 0);
      p.shell('glass', 'glass', fn, m, L - m, 1, 0.01, 0.99, 1, 0, true);
      // frame: two side rails and a cross bar with fasteners
      for (const s of [1, -1]) p.cyl('skin', q(-0.01, s, 0.005), q(L + 0.01, s, 0.005), 0.034, 0.034, 8);
      for (const t of [m, L - m]) p.cyl('skin', q(t, 1.06, 0), q(t, -1.06, 0), 0.028, 0.028, 8);
      for (const s of [1, -1]) for (let i = 1; i < L / 0.09; i++) p.cyl('antenna', q(i * 0.09, s, 0.036), q(i * 0.09, s, 0.043), 0.007, 0.006, 6);
    };
    pane(R[0], R[1], 0.02); pane(R[1], R[2], 0.02); pane(R[2], R[3], 0.03);
    // wipers and a wire cutter
    p.cyl('antenna', V(1.2, 2.16, 0.1), V(1.46, 2.36, 0.2), 0.01, 0.008, 6); p.box('antenna', 0.012, 0.012, 0.42, 1.4, 2.31, 0.16, 0, 0.1);
    p.plate('antenna', [[2.62, 2.89], [2.95, 2.9], [2.86, 3.02]], [], 0.014, () => 0.007);
  });
  // ---------------------------------------------------------------- cheek fairings with their avionics racks
  both('cheek', 'cheek', {ex: [-0.2, -0.05, 1.45], open: {airframe: [0, 0, 0]}}, (p, s, b, r) => {
    p.shell(s, s.includes('|') ? b : 'skin2', cheek, 0.722, 2.35, 22, 0, 1, 40, T, true, r);
    p.shell(s, b, cheek, 2.35, 4.0, 14, 0, 1, 40, T, true, r);
    doors(p, s, cheek, DOORS.cheek);
    for (const fl of [true, false]) p.shell(s, s, (u, v) => cheek(0.724, v).lerp(V(0.724, 1.06, 0.1), u), 0, 1, 1, 0, 1, 24, 0, fl);
    for (const x of [1.4, 1.7, 2.0, 2.3, 2.6, 2.9, 3.2, 3.5, 3.8]) { const q = cheek(x, 0.27); p.cyl(s.replace('skin', 'antenna'), q, q.clone().add(V(0, 0, 0.008)), 0.016, 0.014, 10); }
  });
  node('cheekAftP', {panel: true, cut: 'cheek', ex: [0.35, -0.1, 1.2]}, (p) => { p.shell('skin|cheek', 'bay|cheek', cheek, 4.0, 5.95, 18, 0, 1, 40, T, true, 'skin|cheek'); doors(p, 'skin|cheek', cheek, DOORS.cheekAft); for (const [y, w] of [[1.52, 0.1], [1.2, 0.14]]) p.rbox('antenna|cheek', w, 0.1, 0.02, 0.004, 4.32, y, 1.016); });
  node('cheekAftS', {ex: [0.35, -0.1, -1.2]}, (p) => { p.side = -1; p.shell('skin', 'bay', cheek, 4.0, 5.95, 18, 0, 1, 40, T, true, 'skin'); doors(p, 'skin', cheek, DOORS.cheekAft); });
  for (const sd of [1, -1]) {
    node(`rack${sd > 0 ? 'P' : 'S'}`, {inside: true, ex: [-0.15, -0.05, 0.98 * sd], open: {airframe: [0, 0, 0.22 * sd]}}, (p) => {
      p.side = sd;
      for (const x of [1.05, 1.4, 1.9, 2.36, 2.85, 3.35, 3.95, 4.5, 5.1, 5.6]) p.frame('rib', cheek, x, 0.05, 0.95, 30, 0.045, 0.01, T + 0.012);
      for (const v of [0.12, 0.3, 0.5, 0.72, 0.9]) p.stringer('rib', cheek, v, 1.06, 5.6, 18, 0.016, T + 0.016);
      p.box('bay', 0.5, 0.012, 0.22, 1.45, 1.09, 0.73); p.box('bay', 2.35, 0.012, 0.31, 2.88, 1.09, 0.775); p.box('bay', 0.9, 0.012, 0.28, 4.48, 1.0, 0.76); p.box('bay', 0.9, 0.01, 0.26, 4.5, 1.32, 0.74);
      for (const [x, y, w, h, m] of [[4.32, 1.23, 0.5, 0.26, 'box'], [4.8, 1.22, 0.44, 0.24, 'dark'], [4.3, 1.5, 0.44, 0.24, 'dark'], [4.8, 1.5, 0.46, 0.25, 'box']]) { p.rbox(m, w, h, 0.26, 0.012, x, y, 0.71); for (const k of [-0.3, -0.1, 0.1]) p.cyl('brass', V(x + k * w, y - h * 0.2, 0.84), V(x + k * w, y - h * 0.2, 0.86), 0.016, 0.014, 10); for (let j = 0; j < 4; j++) p.box('line', w * 0.4, 0.006, 0.006, x + w * 0.2, y + h * (0.05 + j * 0.09), 0.842); for (const k of [-0.44, 0.44]) p.cyl('steel', V(x + k * w, y + h * 0.5, 0.81), V(x + k * w, y + h * 0.5 + 0.02, 0.81), 0.012, 0.012, 6); }
      p.tube('wire', [[3.9, 1.34, 0.95], [4.3, 1.31, 0.93], [4.9, 1.31, 0.9], [5.5, 1.36, 0.72]], 0.013, 20); p.tube('hose', [[3.9, 1.05, 0.9], [4.6, 1.04, 0.92], [5.3, 1.1, 0.78], [5.6, 1.3, 0.6]], 0.016, 20);
      p.box('bay', 2.4, 0.01, 0.3, 2.8, 1.3, 0.78);
      const boxes = [[1.16, 1.23, 0.3, 0.2, 0.16, 'dark'], [1.64, 1.24, 0.36, 0.22, 0.26, 'box'], [2.12, 1.24, 0.34, 0.22, 0.28, 'dark'], [2.6, 1.23, 0.36, 0.2, 0.28, 'box'], [3.1, 1.24, 0.4, 0.22, 0.28, 'box'], [3.64, 1.24, 0.44, 0.22, 0.28, 'dark'], [1.9, 1.47, 0.3, 0.18, 0.26, 'box'], [2.36, 1.48, 0.4, 0.19, 0.26, 'dark'], [2.94, 1.48, 0.5, 0.2, 0.26, 'box'], [3.6, 1.5, 0.46, 0.22, 0.26, 'box']];
      // how far out things may sit at x, behind the skin of the tapering nose end
      const reach = (x) => (x < 1.25 ? lerp(0.76, 0.85, clamp((x - 1) / 0.25)) : x < 2 ? lerp(0.85, 0.925, (x - 1.25) / 0.75) : 0.935);
      boxes.forEach(([x, y, w, h, d, m], i) => {
        const zc = Math.min(0.8, reach(x - w / 2) - 0.02 - d / 2);
        p.rbox(m, w, h, d, 0.012, x, y, zc);
        const zf = zc + d / 2;
        for (const k of [-0.3, 0, 0.3]) p.cyl(i % 2 ? 'steel' : 'brass', V(x + k * w, y - h * 0.22, zf), V(x + k * w, y - h * 0.22, zf + 0.022), 0.016, 0.014, 10);
        for (const k of [-0.42, 0.42]) p.torus('line', 0.022, 0.004, V(x + k * w, y + h * 0.18, zf + 0.008), V(0, 0, 1), 10, 5);
        if (i % 2) for (let j = 0; j < 5; j++) p.box('line', w * 0.5, 0.006, 0.006, x, y + h * (0.1 + j * 0.07), zf + 0.002);
      });
      p.n('avionics boxes', 10);
      // looms sag from box to box, clipped to the shelf
      const L = [[1.64, 2.12], [2.12, 2.6], [2.6, 3.1], [3.1, 3.64]];
      for (const [a, b] of L) p.tube('wire', [[a, 1.11, reach(a)], [(a + b) / 2, 1.055, reach((a + b) / 2) + 0.005], [b, 1.11, reach(b)]], 0.011, 12);
      for (const [a, b] of [[1.9, 2.36], [2.36, 2.94], [2.94, 3.6]]) p.tube('wire', [[a, 1.39, reach(a) + 0.01], [(a + b) / 2, 1.335, reach((a + b) / 2) + 0.015], [b, 1.39, reach(b) + 0.01]], 0.01, 12);
      p.tube('wire', [[1.25, 1.28, 0.83], [2.0, 1.315, 0.93], [3.0, 1.32, 0.95], [3.9, 1.34, 0.94]], 0.013, 30);
      p.n('looms', 8);
      // cooling duct along the bottom
      p.tube('line', [[0.95, 1.2, 0.6], [1.3, 1.17, 0.64], [2.4, 1.15, 0.62], [3.8, 1.14, 0.62]], 0.04, 30, 10);
      p.n('ducts');
      // sensor on the front face
      p.cyl('antenna', V(0.98, 1.2, 0.76), V(0.9, 1.2, 0.81), 0.035, 0.03, 12);
    });
  }
  node('lamps', {ex: [-0.7, 0, 0]}, (p) => {
    for (const sd of [1, -1]) { p.side = sd; p.cyl('skin2', V(1.22, 1.74, 0.54), V(0.98, 1.72, 0.6), 0.09, 0.075, 14); p.cyl('lens', V(0.98, 1.72, 0.6), V(0.965, 1.72, 0.603), 0.05, 0.05, 14); }
  });
  for (const sd of [1, -1]) node('', {ex: [0.2, 0.2, 0.4 * sd]}, (p) => {
    p.side = sd;
    const on = (fn, x, v, off = 0) => { const q = fn(x, v); return V(q.x, q.y, q.z + off); };
    for (const x of [6.35, 7.0]) { const q = on(hull, x, 0.5); p.tube('antenna', [[x, q.y, q.z - 0.01], [x + 0.02, q.y, q.z + 0.05], [x + 0.2, q.y, q.z + 0.05], [x + 0.22, q.y, q.z - 0.01]], 0.012, 12); }
    const c = on(hull, 12.1, 0.5); p.rbox('skin2', 0.26, 0.2, 0.14, 0.02, c.x, c.y, c.z + 0.02, 0, 0, -0.06); p.box('dark', 0.2, 0.14, 0.01, c.x, c.y, c.z + 0.092, 0, 0, -0.06);
    for (const [x, v] of [[8.6, 0.4], [10.2, 0.42], [13.0, 0.4]]) { const q = on(hull, x, v); p.cyl('antenna', q, V(q.x, q.y, q.z + 0.018), 0.026, 0.02, 12); }
    for (const [x, v] of [[4.2, 0.4], [4.2, 0.66], [5.0, 0.72]]) { const q = on(deck, x, v); p.tube('antenna', [[x, q.y, q.z - 0.01], [x + 0.02, q.y, q.z + 0.06], [x + 0.19, q.y, q.z + 0.06], [x + 0.21, q.y, q.z - 0.01]], 0.013, 12); }
    const t = on(deck, 4.75, 0.45); p.cyl('antenna', t, V(t.x - 0.02, t.y, t.z + 0.1), 0.012, 0.01, 8); p.cyl('lens', V(t.x - 0.01, t.y - 0.14, t.z), V(t.x - 0.01, t.y - 0.14, t.z + 0.02), 0.035, 0.03, 14);
  });
  // small exterior fittings, as dense as the close-up photos: warning antennas, vents, earthing sockets, latches, recessed steps
  for (const sd of [1, -1]) node(`fittings${sd > 0 ? 'P' : 'S'}`, {ex: [0.2, 0.1, 1.1 * sd]}, (p) => {
    p.side = sd;
    const q = (fn, x, v) => fn(x, v);
    const a = q(cheek, 1.14, 0.46); p.cyl('antenna', V(a.x, a.y, a.z - 0.004), V(a.x, a.y, a.z + 0.016), 0.05, 0.046, 20); p.cyl('dark', V(a.x, a.y, a.z + 0.014), V(a.x, a.y, a.z + 0.026), 0.03, 0.026, 16); p.bolts('antenna', V(a.x, a.y, a.z + 0.014), V(0, 0, 1), 0.04, 6, 0.005, 0.005);
    for (const [x, v, w, h] of [[1.86, 0.52, 0.16, 0.06], [2.78, 0.2, 0.2, 0.05], [3.6, 0.6, 0.1, 0.1], [3.3, 0.24, 0.12, 0.04]]) { const c = q(cheek, x, v); p.rbox('antenna', w, h, 0.012, 0.005, c.x, c.y, c.z + 0.003); for (let i = 0; i < 3; i++) p.box('dark', w * 0.84, h * 0.16, 0.004, c.x, c.y + (i - 1) * h * 0.27, c.z + 0.011); }
    for (const [x, v] of [[1.45, 0.42], [2.1, 0.5], [2.6, 0.5], [3.1, 0.5], [3.75, 0.48]]) { const c = q(cheek, x, v); p.rbox('antenna', 0.07, 0.016, 0.014, 0.004, c.x, c.y, c.z + 0.004); p.cyl('steel', V(c.x + 0.045, c.y, c.z), V(c.x + 0.045, c.y, c.z + 0.01), 0.007, 0.007, 8); }
    for (const [x, v] of [[6.1, 0.36], [7.25, 0.4], [8.9, 0.34], [9.9, 0.36], [11.0, 0.4], [12.6, 0.36]]) { const c = q(hull, x, v); p.cyl('antenna', V(c.x, c.y, c.z - 0.004), V(c.x, c.y, c.z + 0.006), 0.036, 0.034, 18); p.cyl('dark', V(c.x, c.y, c.z + 0.005), V(c.x, c.y, c.z + 0.009), 0.02, 0.02, 14); }
    for (const [x, v] of [[6.5, 0.28], [7.6, 0.28], [9.3, 0.24], [10.5, 0.26], [11.7, 0.24]]) { const c = q(hull, x, v); p.rbox('antenna', 0.1, 0.02, 0.016, 0.005, c.x, c.y, c.z + 0.004); }
    for (const [x, v] of [[3.9, 0.5], [4.5, 0.52], [5.15, 0.5]]) { const c = q(deck, x, v); p.cyl('antenna', V(c.x, c.y, c.z - 0.004), V(c.x, c.y, c.z + 0.008), 0.024, 0.02, 12); }
  });
  // landing and search lights under the forward bays (photos: front_headon_dusk, front_radome_flight)
  for (const sd of [-1]) node('', {ex: [-0.3, -0.4, 0.3 * sd]}, (p) => {
    p.side = sd; const r = 0.11; const a = V(1.5, 0.95, 0.617);
    p.lathe('antenna', [[0, 0.03], [0.01, r * 0.8], [0.06, r], [0.14, r], [0.22, r * 0.7], [0.24, 0]], a, V(1, 0, 0), 26); p.cyl('line', V(a.x - 0.004, a.y, a.z), V(a.x + 0.02, a.y, a.z), r * 0.8, r * 0.8, 26);
    p.rbox('strut', 0.12, 0.1, 0.06, 0.01, a.x + 0.12, 1.02, 0.617);
  });
  // ---------------------------------------------------------------- stub wings
  for (const sd of [1, -1]) {
    const tag = sd > 0 ? '|wing' : '';
    const n = sd > 0 ? 'P' : 'S';
    node(`wingTop${n}`, {panel: sd > 0, cut: sd > 0 ? 'wing' : undefined, ex: [0.1, 0.3, 1.5 * sd]}, (p) => { p.side = sd; p.shell(`skin${tag}`, `bay${tag}`, wingTop, 0.6, 2.46, 10, 0, 1, 20, 0.012, false, `rim${tag}`); });
    node(`wing${n}`, {ex: [0.1, 0, 1.5 * sd]}, (p) => {
      p.side = sd;
      p.shell('skin2', 'bay', wingBot, 0.6, 2.46, 10, 0, 1, 20, 0.012, true, 'rim');
      p.add(tipCap(), 'skin');
      // tip fairing with its light, two pylons
      p.rbox('skin2', 0.62, 0.17, 0.22, 0.025, 5.14, 1.725, 2.575); p.cyl('lens', V(4.84, 1.725, 2.57), V(4.81, 1.725, 2.57), 0.04, 0.03, 12);
      for (const [z, yb] of [[1.61, 1.35], [2.37, 1.42]]) {
        p.rbox('skin2', 0.6, 1.65 - yb, 0.165, 0.05, 5.12, (1.65 + yb) / 2, z);
        p.rbox('antenna', 0.74, 0.05, 0.08, 0.02, 5.12, yb + 0.005, z);
        for (const x of [4.9, 5.34]) p.cyl('steel', V(x, yb, z - 0.05), V(x, yb, z + 0.05), 0.014, 0.014, 8);
      }
    });
    node(`wingRibs${n}`, {under: sd > 0 ? ['wing'] : ['none'], ex: [0.1, 0, 1.5 * sd]}, (p) => {
      p.side = sd;
      for (const z of [0.7, 1.0, 1.3, 1.6, 1.9, 2.2, 2.4]) rib(p, z);
      for (const v of [0.2, 0.45, 0.7]) { const a = wingTop(0.62, v); const b = wingTop(2.44, v); const h = 0.1; p.add(quadBox(a, b, h), 'rib'); }
      p.n('wing ribs', 7);
      p.tube('wire', [[5.0, 1.73, 0.62], [5.02, 1.72, 1.4], [5.0, 1.7, 2.4]], 0.012, 16);
    });
    node(`store${n}`, {ex: [0.1, -0.55, 1.5 * sd], store: true}, (p) => {
      p.side = sd;
      // a closed round pod: an exterior shape only
      p.lathe('store', [[0, 0], [0, 0.15], [0.02, 0.185], [0.06, 0.2], [1.36, 0.2], [1.56, 0.15], [1.62, 0.1], [1.62, 0]], V(4.5, 1.17, 2.37), V(1, 0, 0), 28);
      for (const x of [4.72, 5.2, 5.66]) p.torus('store', 0.2, 0.006, V(x, 1.17, 2.37), V(1, 0, 0), 28, 6);
      p.rbox('antenna', 0.5, 0.05, 0.06, 0.01, 5.12, 1.38, 2.37);
    });
  }
  // ---------------------------------------------------------------- nacelles
  for (const sd of [1, -1]) {
    const tag = sd > 0 ? '|engine' : '';
    const n = sd > 0 ? 'P' : 'S';
    // v 0 is inboard, 0.25 top, 0.5 outboard, 0.75 underneath. The big cowl door is top and outboard.
    node(`cowl${n}`, {panel: sd > 0, cut: sd > 0 ? 'engine' : undefined, ex: [0.1, 0.75, 1.9 * sd]}, (p) => {
      p.side = sd; p.shell(`skin${tag}`, `bay${tag}`, nacelle, 5.5, 6.98, 15, 0.12, 0.7, 32, 0.016, true, `rim${tag}`);
      doors(p, `skin${tag}`, nacelle, DOORS.cowl);
    });
    node(`nac${n}`, {ex: [0.1, 0.05, 1.05 * sd]}, (p) => {
      p.side = sd;
      p.shell('skin', 'bay', nacelle, 5.3, 5.5, 7, 0, 1, 44, 0.016, true, 'rim');
      p.shell('skin', 'bay', nacelle, 5.5, 6.98, 8, 0.7, 1.0, 14, 0.016, true, 'rim');
      p.shell('skin', 'bay', nacelle, 5.5, 6.98, 8, 0, 0.12, 6, 0.016, true, 'rim');
      // round lip of the intake
      p.torus('skin', 0.29, 0.045, V(5.31, 2.41, 1.04), V(1, 0, 0), 36, 10);
      // pylon to the fuselage, above the wing
      p.rbox(`skin2${tag}`, 1.5, 0.36, 0.3, 0.05, 6.15, 2.06, 0.67); p.rbox(`skin2${tag}`, 1.5, 0.4, 0.2, 0.04, 6.2, 2.4, 0.64); p.rbox(`skin2${tag}`, 1.6, 0.17, 0.44, 0.04, 6.3, 2.67, 0.66, 0.0);
      // the heat shroud on the body side, with its stiffeners
      p.rbox('rib', 1.36, 0.6, 0.02, 0.008, 6.2, 2.36, 0.6); for (const x of [5.62, 5.9, 6.2, 6.5, 6.8]) p.box('line', 0.016, 0.58, 0.02, x, 2.36, 0.618); for (const y of [2.16, 2.36, 2.56]) p.box('line', 1.34, 0.012, 0.016, 6.2, y, 0.616);
      for (const y of [2.12, 2.62]) p.rbox('rib', 1.4, 0.05, 0.2, 0.012, 6.2, y, 0.67);
      // bleed-air, fuel and fire-detector lines on the shroud, clamped (close-up: engine_bay_open)
      // they sit on the inside of the liner you see when the engine is drawn out
      const liner = (x, v, k) => { const q = nacelle(x, v); return V(q.x, lerp(2.39, q.y, k), lerp(1.035, q.z, k)); };
      for (const [v, m, r] of [[0.03, 'steel', 0.013], [0.07, 'hose', 0.011], [0.95, 'wire', 0.008], [0.925, 'wire', 0.008], [0.89, 'hose', 0.012]]) {
        p.tube(m, line(10, (k) => liner(5.58 + k * 0.145, v + 0.006 * Math.sin(k * 1.3), 0.9)), r, 44);
        for (const x of [5.66, 6.02, 6.55, 6.8]) { const a = liner(x, v, 0.9); p.rbox('steel', 0.022, 0.034, 0.034, 0.006, a.x, a.y, a.z); }
      }
      for (let k = 0; k < 24; k++) for (const v of [0.1, 0.86, 0.99]) { const a = liner(5.57 + k * 0.06, v, 0.935); const b = liner(5.57 + k * 0.06, v, 0.915); p.cyl('steel', a, b, 0.006, 0.005, 5); }
      p.n('shroud lines', 4);
      p.lathe('dark', [[5.4, 0.02], [5.36, 0.3]].reverse(), V(0, 2.41, 1.04), V(1, 0, 0), 30); p.lathe('dark', [[5.4, 0.02], [5.36, 0.3]], V(0, 2.41, 1.04), V(1, 0, 0), 30);
      for (const x of [5.75, 6.3, 6.85]) p.torus('rib', 0.318, 0.012, V(x, 2.39, 1.035), V(1, 0, 0), 36, 6);
    });
    node(`exh${n}`, {ex: [0.95, 0.15, 1.15 * sd], open: {engines: sd > 0 ? [0.85, 0, 0.15] : [0, 0, 0]}}, (p) => {
      p.side = sd;
      const N = [[6.98, 7.5, 0.1, 0.6, true], [6.98, 7.5, 0.6, 1, false], [6.98, 7.5, 0, 0.1, false], [7.5, 7.68, 0, 1, false]];
      for (const [a, b, v0, v1, open] of N) { const t = open ? tag : ''; p.shell(`skin${t}`, `dark${t}`, nacelle, a, b, 6, v0, v1, 44 * (v1 - v0) | 0, 0.03, true, `dark${t}`); }
      // the rear engine-bay wall behind the ducts: from the back you see the exhaust, not the cowl's inside
      for (const fl of [true, false]) p.shell('dark', 'dark', (u, v) => nacelle(6.99, v).lerp(V(6.99, 2.35, 1.03), u), 0, 1, 1, 0, 1, 44, 0, fl);
      for (const [y, z0] of [[2.56, 1.16], [2.36, 1.2], [2.15, 1.16]]) { p.tube('hot', [[6.86, 2.4 + (y - 2.36) * 0.4, 1.04], [7.05, y - 0.01, 1.05], [7.25, y, z0 - 0.04], [7.48, y, z0]], 0.093, 18, 16); p.torus('steel', 0.097, 0.008, V(7.08, y - 0.008, 1.06), V(1, 0, 0.1), 24, 6); p.torus('steel', 0.097, 0.008, V(7.4, y, z0 - 0.008), V(1, 0, 0.1), 24, 6); }
      // three turned ducts behind the open end, and louvres on top
      for (const [y, w] of [[2.43, 0.44], [2.265, 0.5], [2.1, 0.4]]) { p.rbox('hot', 0.5, 0.14, w, 0.03, 7.36, y, 1.02, 0, 0.1, 0); p.rbox('dark', 0.05, 0.09, w - 0.08, 0.01, 7.6, y, 1.04, 0, 0.1, 0); }
      for (let i = 0; i < 6; i++) p.box(`dark${tag}`, 0.05, 0.02, 0.4, 7.12 + i * 0.075, 2.752 - i * 0.002, 1.03, 0, 0, 0.5);
      p.rbox('skin2', 0.24, 0.16, 0.13, 0.03, 7.2, 2.377, 1.425); p.rbox('lens', 0.1, 0.1, 0.02, 0.01, 7.16, 2.377, 1.493);
      p.tube('antenna', [[7.3, 2.68, 1.24], [7.31, 2.76, 1.3], [7.33, 2.765, 1.42], [7.4, 2.765, 1.72]], 0.016, 14); p.cyl('antenna', V(7.36, 2.765, 1.6), V(7.42, 2.765, 1.83), 0.034, 0.03, 12); p.cyl('antenna', V(7.42, 2.765, 1.83), V(7.46, 2.765, 2.0), 0.013, 0.013, 8);
      p.torus('antenna', 0.045, 0.009, V(7.46, 2.765, 1.98), V(0.2, 0, 1), 14, 6);
      if (sd < 0) { p.cyl('antenna', V(6.5, 2.74, 0.93), V(6.5, 2.79, 0.93), 0.03, 0.02, 10); p.cyl('antenna', V(6.5, 2.79, 0.93), V(6.5, 2.92, 0.93), 0.008, 0.006, 8); }
    });
  }
  // ---------------------------------------------------------------- fin, stabilator
  node('finP', {panel: true, cut: 'fin', ex: [1.0, 0.2, 0.85]}, (p) => p.shell('skin|fin', 'bay|fin', fin, 1.1, 3.655, 24, 0, 0.8, 22, 0.014, true, 'skin|fin'));
  node('finS', {ex: [1.0, 0.2, -0.75]}, (p) => { p.side = -1; p.shell('skin', 'bay', fin, 1.1, 3.655, 24, 0, 0.8, 22, 0.014, true, 'skin2'); });
  node('fin', {ex: [1.0, 0.2, 0]}, (p) => {
    for (const sd of [1, -1]) { p.side = sd; p.shell('skin2', 'bay', fin, 1.1, 3.655, 18, 0.8, 1, 4, 0.01, true, 'skin2'); }
    p.side = 1;
    // the tip cap: the fin is shut at the top, so nothing inside shows from above
    for (const sd of [1, -1]) { p.side = sd; for (const fl of [true, false]) p.shell('skin2', 'skin2', (u, v) => { const q = fin(3.65, v); return V(q.x, q.y, q.z * (1 - u)); }, 0, 1, 1, 0, 1, 18, 0, fl); }
    p.side = 1;
    // blunt trailing edge
    p.shell('skin2', 'skin2', (y, v) => { const a = fin(y, 1); a.z *= 1 - 2 * v; return a; }, 1.1, 3.655, 18, 0, 1, 1, 0, true);
    for (let i = 0; i < 9; i++) {
      const y = 1.5 + i * 0.25;
      const pts = line(9, (k) => fin(y, 0.06 + k * 0.09));
      const g = [];
      for (let k = 0; k < 8; k++) g.push([pts[k], pts[k + 1]]);
      for (const [a, b] of g) for (const s of [1, -1]) p.cyl('rib', V(a.x, a.y, (a.z - 0.02) * s), V(b.x, b.y, (b.z - 0.02) * s), 0.009, 0.009, 4, true);
      p.add(ribPlate(pts, 0.02), 'rib');
    }
    for (const v of [0.3, 0.62]) for (let i = 0; i < 12; i++) { const a = fin(1.45 + i * 0.175, v); const b = fin(1.45 + (i + 1) * 0.175, v); p.add(quadBox(V(a.x, a.y, 0), V(b.x, b.y, 0), a.z * 1.7, true), 'rib'); }
    // wiring loom and hydraulic lines up the fin, clamped at every rib, with rivet rows (the drawing: 114 to 121)
    const run = (v, d, m, r) => p.tube(m, line(18, (i) => { const q = fin(1.35 + i * 0.1, v + 0.006 * Math.sin(i * 1.7)); return V(q.x, q.y, q.z - d); }), r, 60);
    run(0.47, 0.05, 'wire', 0.011); run(0.495, 0.052, 'wire', 0.008); run(0.53, 0.05, 'hose', 0.01); run(0.555, 0.05, 'steel', 0.007);
    for (let i = 0; i < 9; i++) { const y = 1.5 + i * 0.25; if (y > 3.0) continue; const q = fin(y, 0.512); p.rbox('steel', 0.11, 0.014, 0.012, 0.003, q.x, q.y + 0.018, q.z - 0.036); for (let k = 1; k < 9; k++) { const c = fin(y, 0.06 + k * 0.085); p.cyl('steel', V(c.x, c.y + 0.006, c.z - 0.022), V(c.x, c.y + 0.006, c.z - 0.016), 0.005, 0.004, 5); } }
    for (const [v, m] of [[0.485, 'brass'], [0.54, 'steel']]) { const q = fin(3.06, v); p.rbox(m, 0.07, 0.05, 0.035, 0.006, q.x, q.y, q.z - 0.045); }
    p.n('fin looms', 4); p.n('fin clamps', 6);
    p.n('fin ribs', 9);
    p.cyl('antenna', V(14.5, 3.62, 0), V(14.56, 4.9, 0), 0.011, 0.004, 6);
    p.rbox('antenna', 0.1, 0.06, 0.09, 0.02, 14.98, 3.48, 0); p.ball('lens', 0.03, 15.02, 3.48, 0);
  });
  node('boomEnd', {ex: [1.3, 0, 0]}, (p) => {
    for (const s of [1, -1]) { p.side = s; const t = s > 0 ? '|boom' : ''; const cone = (u, v) => hull(13.81, v).lerp(V(13.9 + 0.1 * Math.sin(Math.PI * v), 0.84, 0), u * 0.999); for (const fl of [false, true]) p.shell(`skin2${t}`, `bay${t}`, cone, 0, 1, 5, 0, 1, 14, 0, fl); for (const fl of [false, true]) p.shell(`skin${t}`, `skin${t}`, (u, v) => { const a = hull(12.9 + u * 0.92, 0); return V(a.x, a.y + 0.004, a.z * (1 - v)); }, 0, 1, 2, 0, 1, 1, 0, fl); }
    p.side = 1; p.rbox('skin2', 0.3, 0.34, 0.2, 0.05, 13.9, 0.95, 0);
  });
  // in the hover the tailplane stands leading edge up (front photo: 22 degrees)
  const stabL = (q) => hang(q.stab === undefined ? q : {height: q.stab * 0.5}, 14.06, 1.245, -26 * D);
  const S = (top) => (z, v) => { const k = Math.abs(z) / 1.7; const le = lerp(13.66, 13.78, k); const te = lerp(14.66, 14.5, k); return V(lerp(le, te, v), 1.235 + (top ? 1 : -1) * lerp(0.07, 0.05, k) * foil(v), z); };
  // the port half of the top skin opens, like the drawing's tailplane
  node('stabTop', {local: stabL, panel: true, cut: 'fin', ex: [1.6, 0.55, 0.2]}, (p) => p.shell('skin|fin', 'bay|fin', S(true), 0.08, 1.64, 8, 0.06, 0.92, 12, 0.008, false, 'skin|fin'));
  node('stab', {local: stabL, ex: [1.55, -0.15, 0]}, (p) => {
    p.shell('skin', 'skin2', S(true), -1.7, 0.08, 10, 0, 1, 14, 0.008, false, 'skin2');
    p.shell('skin', 'skin2', S(true), 0.08, 1.7, 10, 0, 0.06, 2, 0.008, false, 'skin2'); p.shell('skin', 'skin2', S(true), 0.08, 1.7, 10, 0.92, 1, 2, 0.008, false, 'skin2'); p.shell('skin', 'skin2', S(true), 1.64, 1.7, 1, 0.06, 0.92, 10, 0.008, false, 'skin2');
    for (const z of [0.12, 0.36, 0.6, 0.84, 1.08, 1.32, 1.5]) { const a = S(false)(z, 0.08); const b = S(false)(z, 0.9); p.rbox('rib', b.x - a.x, 0.05, 0.012, 0.003, (a.x + b.x) / 2, 1.23, z); }
    for (const v of [0.25, 0.62]) { const a = S(false)(0.1, v); const b = S(false)(1.6, v); p.cyl('rib', V(a.x, 1.25, a.z), V(b.x, 1.25, b.z), 0.014, 0.014, 6); }
    p.n('tailplane ribs', 7);
    p.shell('skin2', 'skin2', S(false), -1.7, 1.7, 12, 0, 1, 14, 0.008, true, 'skin2'); p.shell('bay', 'bay', (z, v) => S(false)(z, v).add(V(0, 0.012, 0)), 0.1, 1.62, 8, 0.1, 0.9, 10, 0, false);
    for (const z of [1.7, -1.7]) p.shell('skin2', 'skin2', (v, u) => S(true)(z, v).lerp(S(false)(z, v), u), 0, 1, 14, 0, 1, 1, 0, z < 0);
    p.cyl('strut', V(14.2, 1.3, 0.12), V(14.2, 1.3, -0.12), 0.04, 0.04, 12);
  });
  // ---------------------------------------------------------------- landing gear
  for (const sd of [1, -1]) {
    node(`gear${sd > 0 ? 'P' : 'S'}`, {local: (S) => hang(S, 2.95, 1.05, -0.145), ex: [0, -0.35, 0.55 * sd]}, (p) => {
      p.side = sd;
      const W = V(3.82, 0.325, 1.015);
      wheel(p, W, 0.325, 0.21);
      p.cyl('strut', V(2.95, 1.05, 0.7), V(3.78, 0.38, 0.83), 0.075, 0.062, 16); // trailing arm
      p.cyl('strut', V(3.78, 0.33, 0.78), V(3.82, 0.325, 0.95), 0.045, 0.045, 12);
      p.rbox('strut', 0.2, 0.15, 0.09, 0.025, 3.75, 0.36, 0.84, 0, 0, -0.35); p.n('brake calipers'); p.tube('strut', [[3.78, 0.34, 0.8], [3.8, 0.33, 0.74], [3.8, 0.35, 0.7]], 0.018, 10);
      // the step bracket over the tyre (front photo)
      p.tube('strut', [[3.5, 0.63, 0.82], [3.56, 0.66, 0.95], [3.66, 0.665, 1.09], [3.9, 0.665, 1.11]], 0.014, 14); p.tube('strut', [[3.52, 0.6, 0.83], [3.66, 0.625, 0.96], [3.78, 0.62, 1.05]], 0.012, 12);
      p.cyl('strut', V(3.35, 1.2, 0.69), V(3.6, 0.56, 0.8), 0.058, 0.058, 14); p.cyl('steel', V(3.6, 0.56, 0.8), V(3.68, 0.42, 0.82), 0.038, 0.038, 12); // shock strut
      for (const t of [0.1, 0.5, 0.9]) p.torus('strut', 0.059, 0.01, V(3.35, 1.2, 0.69).lerp(V(3.6, 0.56, 0.8), t), V(0.25, -0.64, 0.22), 16, 6);
      p.tube('hose', [[3.0, 1.0, 0.56], [3.35, 0.76, 0.7], [3.7, 0.5, 0.82], [3.8, 0.4, 0.86]], 0.01, 18);
      p.tube('line', [[3.02, 1.06, 0.58], [3.4, 0.74, 0.71], [3.74, 0.46, 0.82]], 0.007, 14);
      p.n('brake hoses', 2);
      p.rbox('strut', 0.16, 0.03, 0.14, 0.01, 3.2, 0.62, 0.72, 0, 0, -0.5); p.cyl('strut', V(3.25, 0.82, 0.62), V(3.2, 0.62, 0.72), 0.018, 0.018, 8);
      p.n('steps');
    });
  }
  node('tailGear', {local: (S) => hang(S, 13.72, 0.66, -0.17), ex: [1.2, -0.4, 0]}, (p) => {
    wheel(p, V(14.46, 0.195, 0), 0.195, 0.13);
    for (const z of [0.1, -0.1]) p.cyl('strut', V(14.44, 0.2, z), V(14.3, 0.56, z * 0.7), 0.024, 0.03, 10);
    p.cyl('strut', V(14.42, 0.2, 0.1), V(14.42, 0.2, -0.1), 0.022, 0.022, 8);
    p.cyl('strut', V(14.3, 0.56, 0), V(13.72, 0.66, 0), 0.05, 0.06, 12); p.cyl('strut', V(14.28, 0.6, 0), V(13.82, 1.08, 0), 0.045, 0.045, 12); p.cyl('steel', V(14.3, 0.57, 0), V(14.1, 0.78, 0), 0.032, 0.032, 10);
    p.n('strut links', 2);
  });

  function wheel(p, c, r, w) {
    p.lathe('tyre', [[-w / 2, r * 0.56], [-w / 2, r * 0.8], [-w * 0.42, r * 0.93], [-w * 0.26, r], [w * 0.26, r], [w * 0.42, r * 0.93], [w / 2, r * 0.8], [w / 2, r * 0.58], [w * 0.36, r * 0.52]], c, V(0, 0, 1), 44);
    for (const k of [-0.12, 0, 0.12]) p.torus('antenna', r * 1.001, 0.004, V(c.x, c.y, c.z + k * w * 1.4), V(0, 0, 1), 44, 5);
    p.lathe('strut', [[-w * 0.46, 0], [-w * 0.46, r * 0.56], [w * 0.4, r * 0.56], [w * 0.36, r * 0.48], [w * 0.2, r * 0.4], [w * 0.22, r * 0.2], [w * 0.4, r * 0.17], [w * 0.42, 0]], c, V(0, 0, 1), 32);
    p.bolts('steel', V(c.x, c.y, c.z + w * 0.21), V(0, 0, 1), r * 0.31, 8, 0.011, 0.014);
  }
  function rib(p, z) { p.add(ribPlate(line(11, (k) => wingTop(z, 0.02 + k * 0.096)), 0.012, line(11, (k) => wingBot(z, 0.02 + k * 0.096))), 'rib'); }
}

/** The ventral antenna fairing: a lofted box, open to port, with three antenna plates inside. */
function keel(p) {
  const P = [[7.3, 0.69], [7.85, 0.525], [8.8, 0.515], [9.4, 0.68]];
  const at = (x) => { let i = 0; while (i < 2 && P[i + 1][0] < x) i++; return lerp(P[i][1], P[i + 1][1], clamp((x - P[i][0]) / (P[i + 1][0] - P[i][0]))); };
  const z0 = -0.43; const z1 = 0.29;
  const bot = (x, v) => V(x, at(x), lerp(z1 - 0.03, z0 + 0.03, v));
  p.shell('skin2', 'bay', bot, 7.3, 9.4, 18, 0, 1, 4, 0.008, false, 'skin2');
  for (const [z, t] of [[z1, '|boom'], [z0, '']]) p.shell(`skin2${t}`, `bay${t}`, (x, v) => V(x, lerp(0.74, at(x), v), v > 0.99 ? z + (z > 0 ? -0.03 : 0.03) : z), 7.32, 9.38, 18, 0, 1, 3, 0.006, z > 0, `skin2${t}`);
  for (const [x, w] of [[7.95, 0.34], [8.35, 0.34], [8.76, 0.34]]) { p.rbox('box', w, 0.05, 0.4, 0.012, x, 0.565, 0.02); p.rbox('dark', w, 0.06, 0.4, 0.01, x, 0.63, 0.02); for (const k of [-0.12, 0, 0.12]) p.box('line', 0.02, 0.012, 0.38, x + k, 0.594, 0.02); for (const k of [-0.1, 0.1]) p.cyl('brass', V(x + k, 0.63, 0.22), V(x + k, 0.63, 0.245), 0.014, 0.012, 8); }
  p.tube('wire', [[7.8, 0.63, 0.245], [8.15, 0.61, 0.262], [8.55, 0.61, 0.262], [8.95, 0.66, 0.2]], 0.01, 20);
}
/** A thin web between two edge curves (or a curve and its mirror in z), open in the middle of each bay. */
function ribPlate(a, inset, b) {
  const pos = [];
  const lo = b || a.map((p) => V(p.x, p.y, -p.z));
  const A = a.map((p, i) => p.clone().lerp(lo[i], inset / Math.max(0.05, p.distanceTo(lo[i]))));
  const B = lo.map((p, i) => p.clone().lerp(a[i], inset / Math.max(0.05, p.distanceTo(a[i]))));
  const q = (p0, p1, p2, p3) => { for (const p of [p0, p1, p2, p1, p3, p2, p0, p2, p1, p1, p2, p3]) pos.push(p.x, p.y, p.z); };
  for (let i = 0; i < a.length - 1; i++) {
    const m = (t) => [A[i].clone().lerp(B[i], t), A[i + 1].clone().lerp(B[i + 1], t)];
    const [a0, a1] = m(0); const [b0, b1] = m(0.25); const [c0, c1] = m(0.75); const [d0, d1] = m(1);
    q(a0, a1, b0, b1); q(c0, c1, d0, d1);
    if (i % 2 === 0) q(b0, b1, c0, c1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.computeVertexNormals();
  return g;
}
/** A spar: a thin upright board from a to b, h high (or h wide across z). */
function quadBox(a, b, h, acrossZ = false) {
  const d = b.clone().sub(a);
  const g = new THREE.BoxGeometry(acrossZ ? h : 0.012, d.length(), acrossZ ? 0.012 : h);
  const y = d.clone().normalize();
  const x = acrossZ ? V(0, 0, 1) : V(1, 0, 0).addScaledVector(y, -y.x).normalize();
  const z = x.clone().cross(y);
  const c = a.clone().add(b).multiplyScalar(0.5);
  if (!acrossZ) c.y -= h / 2;
  g.applyMatrix4(new THREE.Matrix4().makeBasis(x, y, z).setPosition(c));
  return g;
}
function tipCap() {
  const pos = [];
  for (let i = 0; i < 20; i++) {
    const [a, b] = [wingTop(2.46, i / 20), wingTop(2.46, (i + 1) / 20)];
    const [c, d] = [wingBot(2.46, i / 20), wingBot(2.46, (i + 1) / 20)];
    for (const p of [a, c, b, b, c, d]) pos.push(p.x, p.y, p.z);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.computeVertexNormals();
  return g;
}
