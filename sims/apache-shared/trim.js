// Small things the close-up photos show on the skin: hinges, latches, rails, blade antennas, fasteners. They are painted over on the
// real aircraft, so most share the skin's own material and join its mesh.
import * as THREE from 'three';
import {V, lerp} from './geo.js';

/** A point of a surface, raised by h, with its directions: along x, outwards, and across. */
export function on(fn, u, v, h = 0) {
  const q = fn(u, v); const du = fn(u + 0.004, v).sub(fn(u - 0.004, v)).normalize(); const dv = fn(u, Math.min(1, v + 0.004)).sub(fn(u, Math.max(0, v - 0.004)));
  const n = du.clone().cross(dv).normalize().negate(); return {q: q.addScaledVector(n, h), du, n, dv: n.clone().cross(du)};
}
/** A small box lying on a surface: l along x, w across, t thick, turned by a. */
export function tab(p, mat, fn, u, v, l, w, t, a = 0) {
  const s = on(fn, u, v, t * 0.4); const c = Math.cos(a); const k = Math.sin(a); const X = s.du.clone().multiplyScalar(c).addScaledVector(s.dv, k); const Y = s.n.clone().cross(X);
  p.add(new THREE.BoxGeometry(l, w, t), mat, new THREE.Matrix4().makeBasis(X, Y, s.n).setPosition(s.q));
}
/** A rounded blister on a surface. */
export function bump(p, mat, fn, u, v, l, w, t, a = 0) {
  const s = on(fn, u, v); const c = Math.cos(a); const k = Math.sin(a); const X = s.du.clone().multiplyScalar(c).addScaledVector(s.dv, k).multiplyScalar(l / 2); const Y = s.n.clone().cross(X).normalize().multiplyScalar(w / 2);
  p.add(new THREE.SphereGeometry(1, 8, 4, 0, Math.PI * 2, 0, Math.PI / 2), mat, new THREE.Matrix4().makeBasis(Y, s.n.clone().multiplyScalar(t), X.clone().negate()).setPosition(s.q));
}
/** A piano hinge along a surface: knuckles in two sizes. */
export function hinge(p, mat, fn, u0, u1, v, r = 0.0075, step = 0.07) {
  const n = Math.round((u1 - u0) / step); for (let i = 0; i < n; i++) { const a = on(fn, u0 + i * step, v, r * 0.3).q; const b = on(fn, u0 + (i + 0.86) * step, v, r * 0.3).q; p.cyl(mat, a, b, r, r, 6); }
}
/** A rail or loop of tube standing off a surface. */
export function rail(p, mat, fn, pts, r) { p.tube(mat, pts.map(([u, v, h]) => { const q = on(fn, u, v, h).q; return [q.x, q.y, q.z]; }), r, pts.length * 6); }

/** Boom sides (photos side_stbd_boom, rear34_tail). n: which panel, sd: 1 port, -1 starboard. */
export function boomTrim(p, s, hull, n, sd) {
  if (n === 'boomA') { hinge(p, s, hull, 8.2, 10.85, 0.03); for (let x = 8.45; x < 10.8; x += 0.42) tab(p, s, hull, x, 0.075, 0.07, 0.022, 0.012); for (const x of [8.9, 10.1]) for (const k of [0, 0.24]) tab(p, s, hull, x + k, 0.45, 0.02, 0.2, 0.008); }
  if (n === 'boomB') {
    hinge(p, s, hull, 10.95, 12.9, 0.03); for (let x = 11.1; x < 12.8; x += 0.42) tab(p, s, hull, x, 0.075, 0.07, 0.022, 0.012);
    rail(p, s, hull, [[13.12, 0.5, -0.01], [13.13, 0.5, 0.045], [13.2, 0.5, 0.055], [13.36, 0.5, 0.055], [13.43, 0.5, 0.045], [13.44, 0.5, -0.01]], 0.011); // the handling rail in front of the fin
    if (sd > 0) { const a = on(hull, 12.42, 0.42); p.lathe(s, [[-0.02, 0.115], [0.05, 0.11], [0.062, 0.1], [0.064, 0.075], [0.056, 0.07], [0.056, 0]], a.q, a.n, 30); p.bolts(s, a.q.clone().addScaledVector(a.n, 0.062), a.n, 0.088, 12, 0.006, 0.006); p.n('boom drum'); } // the round housing on the port side
  }
  if (n === 'aft') { rail(p, s, hull, [[7.62, 0.58, -0.01], [7.64, 0.58, 0.05], [7.72, 0.58, 0.06], [7.82, 0.58, 0.05], [7.84, 0.58, -0.01]], 0.011); p.n('tie-down rails'); }
}
/** Under the boom: blade antennas, and the long rail antenna on the starboard side. */
export function bellyTrim(p, hull, n) {
  const m = n === 'boomB' ? 'antenna|boom' : 'antenna'; const blade = (x, l, h, foot) => { const y = hull(x, 1).y; p.add(new THREE.CylinderGeometry(l / 2, l * 0.42, h, 14, 1).applyMatrix4(new THREE.Matrix4().makeScale(1, 1, 0.12)), m, p.at(x, y - h / 2 + 0.01, 0)); p.rbox(m, l * 1.5, 0.012, 0.07, 0.005, x, y - 0.004, 0); if (foot) p.rbox(m, foot, 0.016, 0.03, 0.006, x + foot * 0.35, y - h + 0.014, 0); p.n('blade antennas'); };
  if (n === 'aft') blade(6.55, 0.1, 0.24, 0.3);
  if (n === 'boomB') {
    blade(11.65, 0.09, 0.15); p.side = -1; const v = 0.78; p.tube('antenna', Array.from({length: 9}, (_, i) => { const q = on(hull, 10.95 + i * 0.23, v, i % 8 ? 0.075 : 0.07).q; return [q.x, q.y, q.z]; }), 0.011, 40);
    for (const x of [10.97, 11.45, 11.93, 12.4, 12.77]) p.cyl('antenna', on(hull, x, v, -0.01).q, on(hull, x, v, 0.078).q, 0.012, 0.009, 8); p.side = 1; p.n('rail antenna');
  }
}
/** The fin (photo tailrotor_hub_fin): slanted blisters over the spar, hinges of the shaft cover, and a doubler round the gearbox. */
export function finTrim(p, s, fin) {
  const f = (y, v) => fin(y, v); for (let i = 0; i < 12; i++) bump(p, s, f, 1.62 + i * 0.075, 0.42, 0.07, 0.016, 0.009, 0.8); for (let i = 0; i < 15; i++) { const a = on(f, 1.45 + i * 0.11, 0.155, 0.002).q; const b = on(f, 1.45 + (i + 0.82) * 0.11, 0.155, 0.002).q; p.cyl(s, a, b, 0.007, 0.007, 6); }
  for (let i = 0; i < 5; i++) tab(p, s, f, 1.62 + i * 0.3, 0.215, 0.05, 0.02, 0.01); p.n('fin hinges');
}

/** Engine cowls (photo engine_bay_open): hinges along the top, latches along the bottom, the drains underneath. */
export function cowlTrim(p, s, nacelle) {
  for (const x of [5.62, 6.2, 6.72]) for (let i = 0; i < 4; i++) { const a = on(nacelle, x + i * 0.036, 0.135, 0.004).q; const b = on(nacelle, x + i * 0.036 + 0.03, 0.135, 0.004).q; p.cyl(s, a, b, i % 2 ? 0.0125 : 0.011, i % 2 ? 0.0125 : 0.011, 8); }
  for (const x of [5.66, 5.98, 6.3, 6.62, 6.9]) { tab(p, s, nacelle, x, 0.672, 0.05, 0.07, 0.012); tab(p, s, nacelle, x, 0.655, 0.03, 0.02, 0.026); }
  p.n('cowl hinges', 3); p.n('cowl latches', 5);
}
/** Wing root strip, sway braces, the store's cable, wicks on the back edge. */
export function wingTrim(p, wingTop, wingBot, hull) {
  const root = (f, y0) => Array.from({length: 12}, (_, i) => { const q = f(0.7, 0.06 + i * 0.076); let lo = 0; let hi = 0.6; for (let k = 0; k < 18; k++) { const m = (lo + hi) / 2; if (hull(q.x, m).y > q.y) lo = m; else hi = m; } const z = Math.max(0.6, hull(q.x, lo).z); const w = f(z + 0.006, 0.06 + i * 0.076); return [w.x, w.y + y0, w.z]; });
  for (const [f, y] of [[wingTop, 0.002], [wingBot, -0.002]]) { const L = root(f, y); p.tube('skin2', L, 0.013, 36); for (let i = 1; i < 11; i++) p.cyl('steel', V(L[i][0], L[i][1], L[i][2] + 0.03), V(L[i][0], L[i][1] + (y > 0 ? 0.004 : -0.004), L[i][2] + 0.03), 0.006, 0.005, 6); }
  for (const [z, yb] of [[1.61, 1.35], [2.37, 1.42]]) for (const x of [4.84, 5.4]) for (const s of [1, -1]) { p.cyl('store', V(x, yb + 0.012, z + s * 0.03), V(x, yb - 0.028, z + s * 0.094), 0.013, 0.01, 8); p.cyl('store', V(x, yb - 0.03, z + s * 0.094), V(x, yb - 0.054, z + s * 0.1), 0.007, 0.007, 6); p.cyl('store', V(x, yb - 0.054, z + s * 0.1), V(x, yb - 0.061, z + s * 0.102), 0.02, 0.02, 10); }
  p.tube('store', [[5.43, 1.52, 2.4], [5.52, 1.5, 2.42], [5.57, 1.43, 2.43], [5.6, 1.35, 2.42]], 0.011, 18); p.n('sway braces', 8); p.n('wing root strip');
  for (const z of [1.35, 1.85, 2.3]) { const q = wingTop(z, 1); p.cyl('antenna', q, V(q.x + 0.09, q.y - 0.004, q.z), 0.004, 0.0015, 5); }
}
/** The boom's end is a rounded cap (photos side_port, side_stbd_boom). u 0 at its rim to 1 at its point, v from the top down. */
export function boomCap(hull, u, v) { const a = hull(13.81, v); const c = Math.cos((u * Math.PI) / 2); return V(13.81 + 0.17 * Math.sin((u * Math.PI) / 2), 0.84 + (a.y - 0.84) * c, a.z * c); }
/** On it (photo rear34_tail): the seam's fasteners, an access plate, the lifting rings on both sides and a drain. */
export function endTrim(p, hull) {
  p.rbox('skin2', 0.014, 0.16, 0.12, 0.004, 14.054, 0.98, 0); for (const y of [0.92, 1.04]) for (const z of [0.045, -0.045]) p.cyl('skin2', V(14.06, y, z), V(14.068, y, z), 0.009, 0.008, 6);
  for (const sd of [1, -1]) {
    p.side = sd; const m = `skin2${sd > 0 ? '|boom' : ''}`;
    for (const u of [0.12, 0.62]) for (let i = 1; i < (u < 0.5 ? 14 : 8); i++) { const v = i / (u < 0.5 ? 14 : 8); const a = boomCap(hull, u, v); const n = V((a.x - 13.81) / 0.0289, (a.y - 0.84) / 0.09, a.z / 0.06).normalize(); p.cyl(m, a, a.clone().addScaledVector(n, 0.005), 0.009, 0.008, 6); }
    rail(p, m, hull, [[13.58, 0.62, -0.01], [13.585, 0.62, 0.04], [13.63, 0.62, 0.06], [13.675, 0.62, 0.04], [13.68, 0.62, -0.01]], 0.01);
  }
  p.side = 1; p.n('end plate'); p.n('lifting rings', 2);
}
/** Rubber cuffs where the main struts go up into the belly. */
export function cuff(p, T, L) { const d = L.clone().sub(T).normalize(); const q = T.clone().lerp(L, 0.7); p.lathe('antenna', [[-0.03, 0.12], [0, 0.118], [0.012, 0.11], [0.02, 0.098], [0.034, 0.094], [0.04, 0.084], [0.052, 0.08], [0.052, 0.066]], q, d, 30); p.n('strut cuffs'); }
