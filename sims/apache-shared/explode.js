// The pull-apart: every subsystem leaves on its own path. Skins first, then the systems behind them, then the insides.
// A path has two legs, so parts come straight out of their mounts before they travel: a = the way out, b = the rest of the way (metres).
// Parts on the port side (name ends in P) use +z, the starboard twins (S) the mirror image.
import * as THREE from 'three';
import {V, ss} from './geo.js';

export const LIFT = 2.5; // the whole aircraft rises, so nothing goes through the floor
// [name, first leg, second leg, start 0..0.4]
const PATHS = [
  // nose
  [/^turret[PS]/, [-0.5, 0, 0.35], [-0.95, -0.1, 0.6], 0.04], [/^optics/, [-0.3, 0, 0.1], [-1.35, 0, 0.12], 0.2], [/^turretMid/, [-0.6, 0, 0], [-0.1, -0.35, 0], 0.22], [/^pnvs/, [0, 0.4, 0], [-0.9, 0.6, 0], 0.02], [/^noseYoke/, [-0.4, 0, 0], [-0.4, 0.75, 0], 0.1],
  [/^nose[PS]/, [0, 0, 0.6], [-0.5, 0.1, 0.9], 0.06], [/^noseBelly/, [0, -0.5, 0], [-0.4, -0.8, 0], 0.04], [/^noseBay/, [-0.2, 0.2, 0], [-0.25, 0.35, 0], 0.3],
  // canopy and cockpits
  [/^canopyTop/, [0, 0.8, 0], [-0.5, 1.5, 0], 0.0], [/^canopyDoorF/, [0, 0.2, 0.8], [-0.5, 1.0, 1.9], 0.0], [/^canopyDoorR/, [0, 0.2, 0.8], [0.25, 1.15, 1.9], 0.02], [/^canopyP/, [0, 0.1, 0.6], [-0.2, 0.9, 1.0], 0.05], [/^canopyS/, [0, 0.1, -0.6], [-0.2, 0.9, -1.0], 0.05],
  [/^seat_front/, [0, 0.8, 0], [-0.3, 0.75, 0], 0.28], [/^seat_rear/, [0, 0.8, 0], [0.0, 0.75, 0], 0.3], [/^panel_front/, [0, 0.6, 0], [-0.75, 0.5, 0], 0.22], [/^panel_rear/, [0, 0.6, 0], [-0.4, 0.3, 0], 0.25], [/^screenWall/, [0, 0.5, 0], [-0.15, 0.05, 0], 0.32],
  [/^sidewall/, [0, 0, 0.3], [0, 0.3, 0.55], 0.2], [/^cockpitFront/, [0, 0.3, 0], [-0.45, 0.25, 0], 0.25], [/^bulkhead/, [0, 0.35, 0], [0.1, 0.15, 0], 0.35],
  // hull skins, outside in: fairings, racks, side skins, belly
  [/^cheek[PS]/, [0, 0, 0.7], [-0.45, -1.65, 1.9], 0.0], [/^cheekAft/, [0, 0, 0.7], [0.35, -1.7, 1.7], 0.02], [/^fittings/, [0, 0, 0.9], [-0.3, -1.3, 2.2], 0.0], [/^rack/, [0, 0, 0.5], [-0.15, -1.25, 1.1], 0.14],
  [/^hull_tub/, [0, 0, 0.5], [-0.15, -0.85, 0.6], 0.12], [/^hull_mid/, [0, 0, 0.5], [0, -0.95, 0.75], 0.12], [/^hull_aft/, [0, 0, 0.5], [0.35, -0.95, 0.7], 0.1], [/^hull_boomA/, [0, 0, 0.5], [0.8, -0.75, 0.6], 0.08], [/^hull_boomB/, [0, 0, 0.5], [1.3, -0.65, 0.5], 0.06],
  [/^belly_(tub|mid)/, [0, -0.6, 0], [0, -1.6, 0], 0.06], [/^belly_aft/, [0, -0.6, 0], [0.35, -1.5, 0], 0.05], [/^belly_boomA/, [0, -0.5, 0], [0.8, -1.15, 0], 0.04], [/^belly_boomB/, [0, -0.5, 0], [1.3, -1.0, 0], 0.03],
  // doghouse and spine
  [/^houseA/, [0, 0.25, 0.6], [0.0, 1.35, 1.15], 0.02], [/^houseB/, [0, 0.3, 0.6], [0.5, 1.35, 1.0], 0.04], [/^spineA/, [0, 0.5, 0.15], [0.85, 1.05, 0.5], 0.04], [/^spineB/, [0, 0.5, 0.15], [1.35, 0.95, 0.45], 0.06], [/^houseBoot/, [0, 0.4, 0], [0, 1.15, 0], 0.1], [/^roofFit/, [0, 0.5, 0], [-0.1, 1.45, 0], 0.0],
  // structure stays where it is, the boom drawn aft a little
  [/^frames(Fwd|Mid)/, [0, 0, 0], [0, 0, 0], 0.3], [/^framesBoom/, [0.2, 0, 0], [0.6, 0, 0], 0.15], [/^canopyRail/, [0, 0, 0], [0, 0.12, 0], 0.3],
  // engines: cowl up, engine out sideways, exhaust aft, nose gearbox forward
  [/^cowl/, [0, 0.5, 0.3], [0.3, 1.3, 2.1], 0.0], [/^nac/, [0, 0, 0.4], [0.1, 0.0, 0.6], 0.16], [/^exh/, [0.6, 0, 0], [1.1, 0.0, 1.0], 0.04], [/^ngbFair/, [-0.5, 0, 0], [-1.0, 0.15, 1.9], 0.0], [/^ngb/, [-0.5, 0, 0.1], [-0.35, 0.1, 2.2], 0.18],
  [/^engA/, [0, 0, 0.9], [-0.55, 0.1, 1.6], 0.22], [/^core/, [0, 0, 0.9], [-0.1, 0.45, 1.6], 0.28], [/^engB/, [0, 0, 0.9], [0.1, 0.1, 1.6], 0.24], [/^pturb/, [0, 0, 0.9], [0.5, 0.45, 1.6], 0.28], [/^engC/, [0, 0, 0.9], [0.8, 0.1, 1.6], 0.26],
  // main transmission: straight up out of the deck, opened like a stack
  [/^input/, [0, 0, 0.3], [0, 0.6, 0.75], 0.3], [/^mgbDoor/, [0, 0.2, 0.4], [0, 0.6, 0.9], 0.2], [/^mgb/, [0, 0.55, 0], [0, 0.3, 0], 0.3], [/^struts/, [0, 0.2, 0], [0, 0.15, 0], 0.38], [/^g(Combine|Pin|Planet|Carrier|Ring)/, [0, 0.55, 0], [0, 0.3, 0], 0.3],
  // rotor: a stack on the mast's axis
  [/^swashFixed/, [0, 0.5, 0], [0, 0.95, 0], 0.16], [/^swash(Rod|Crank|Servo)/, [0, 0.45, 0], [0, 0.72, 0], 0.2], [/^swashTurn/, [0, 0.5, 0], [0, 1.2, 0], 0.15], [/^mast/, [0, 0.5, 0], [0, 0.85, 0], 0.2], [/^link/, [0, 0.5, 0], [0, 1.45, 0], 0.14], [/^(hub$|arm|damper|blade)/, [0, 0.6, 0], [0, 1.5, 0], 0.1], [/^hubTop/, [0, 0.6, 0], [0, 1.8, 0], 0.08],
  [/^derot/, [0, 0.7, 0], [0, 2.0, 0], 0.06], [/^radar/, [0, 0.7, 0], [0, 2.55, 0], 0.04], [/^radomeP/, [0, 0.7, 0], [0, 2.9, 1.1], 0.0], [/^radomeS/, [0, 0.7, 0], [0, 2.9, -1.1], 0.0],
  // tail drive, tail rotor, fin, tailplane
  [/^tshaft(\d)/, [0, 0.45, 0], [0, 0.5, 0], 0.28], [/^brake/, [0, 0.45, 0], [0.1, 0.45, 0], 0.26], [/^igb/, [0.1, 0.4, 0], [1.05, 0.35, 0.3], 0.22], [/^finShaft/, [0.2, 0, 0.5], [1.3, 0.2, 0.55], 0.2], [/^tgbFair/, [0, 0, 0.5], [1.1, 0.5, 1.2], 0.0], [/^tgb/, [0, 0, 0.4], [1.5, 0.3, 0.5], 0.16],
  [/^tail(Mast|Crank|Rod)/, [0, 0, 0.5], [1.5, 0.3, 0.7], 0.12], [/^tailRing/, [0, 0, 0.55], [1.5, 0.3, 0.85], 0.11], [/^tailSwash/, [0, 0, 0.6], [1.5, 0.3, 1.0], 0.1], [/^tailLink/, [0, 0, 0.65], [1.5, 0.3, 1.1], 0.08], [/^tail(Blade|Fork)0/, [0, 0, 0.7], [1.5, 0.3, 1.3], 0.06], [/^tail(Blade|Fork)1/, [0, 0, 0.8], [1.5, 0.3, 1.7], 0.04],
  [/^finP/, [0, 0, 0.5], [1.45, 0.2, 0.35], 0.05], [/^finS/, [0, 0, -0.5], [1.45, 0.2, -0.4], 0.05], [/^fin$/, [0.3, 0, 0], [1.15, 0.2, 0], 0.18], [/^boomEnd/, [0.4, 0, 0], [1.2, 0, 0], 0.12], [/^stabTop/, [0.5, 0.2, 0], [1.2, 0.15, 0.1], 0.0], [/^stab(Hinge|Jack)/, [0.4, -0.05, 0], [1.2, -0.15, 0], 0.08], [/^stab$/, [0.5, 0, 0], [1.2, -0.35, 0], 0.04], [/^tailGear/, [0, -0.3, 0], [1.3, -0.65, 0], 0.08],
  // wings, stores, wheels, gun
  [/^wingTop/, [0, 0.4, 0.4], [0.15, 0.0, 1.7], 0.0], [/^wingRibs/, [0, 0, 0.8], [0.15, -0.1, 1.2], 0.08], [/^wing/, [0, 0, 0.8], [0.15, -0.5, 1.2], 0.06], [/^store/, [0, -0.45, 0], [0.15, -0.95, 1.9], 0.0],
  [/^gear/, [0, -0.45, 0.2], [0.1, -1.1, 1.0], 0.06], [/^gun/, [0, -0.5, 0], [-0.7, -1.2, 0], 0.04],
  // under the deck: fuel, feed magazine, bays
  [/^fuelF/, [0, -0.7, 0], [-0.25, -0.3, 0], 0.3], [/^magazine/, [0, -0.7, 0], [0, -0.35, 0], 0.3], [/^fuelA/, [0, -0.7, 0], [0.3, -0.3, 0], 0.3], [/^aftBay/, [0, 0, 0.35], [0.5, 0.0, 0.1], 0.3], [/^apu/, [0, 0.5, -0.1], [0.3, 0.5, -0.2], 0.28], [/^coolers/, [0, 0.5, 0.1], [0.35, 0.45, 0.2], 0.26], [/^controls/, [0, 0.4, 0], [-0.4, 0.5, 0.2], 0.26],
];
/** A part's path: {a, b, at}. Parts without a name follow the offset they were built with. */
export function pathOf(n) {
  if (n.follow) return pathOf(n.follow);
  const r = n.name && PATHS.find(([q]) => q.test(n.name));
  if (!r) return {a: n.exv.clone().multiplyScalar(0.5), b: n.exv.clone().multiplyScalar(0.7), at: 0.1};
  const s = /S$/.test(n.name) && !/^canopyS|^finS|^radomeS/.test(n.name) ? -1 : 1; const m = ([x, y, z]) => V(x, y, z * s);
  const shaft = /^tshaft(\d)/.exec(n.name); const b = m(r[2]); if (shaft) b.x += 0.35 * Number(shaft[1]);
  return {a: m(r[1]), b, at: r[3]};
}
/** How far along a part is, 0..1 on each leg, when the whole aircraft is at ex. */
export const along = (p, ex, out) => { const k = (ex - p.at) / 0.6; return out.copy(p.a).multiplyScalar(ss(0, 0.62, k)).addScaledVector(p.b, ss(0.3, 1, k)); };
export const spread = (p, ex) => ss(0.35, 1, (ex - p.at) / 0.6);

/** Dashed lines from every part that left to the place it came from. */
export function makeLeaders(nodes) {
  const list = nodes.filter((n) => n.name && !/^(g[A-Z]|blade|tailBlade|fittings|canopyRail|frames)/.test(n.name) && n.path.a.length() + n.path.b.length() > 0.5 && !n.twin);
  const g = new THREE.BufferGeometry(); const pos = new Float32Array(list.length * 6); const d = new Float32Array(list.length * 2); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('lineDistance', new THREE.BufferAttribute(d, 1));
  const m = new THREE.LineDashedMaterial({color: '#4c524e', dashSize: 0.07, gapSize: 0.05, transparent: true, opacity: 0, depthWrite: false, toneMapped: false}); const o = new THREE.LineSegments(g, m); o.frustumCulled = false; o.visible = false; o.renderOrder = 4;
  return {o, update(ex) {
    o.visible = ex > 0.02; if (!o.visible) return; m.opacity = 0.75 * ss(0.05, 0.4, ex);
    list.forEach((n, i) => { const c = n.mid; const q = n.off; pos.set([c.x, c.y, c.z, c.x + q.x, c.y + q.y, c.z + q.z], i * 6); d[i * 2] = 0; d[i * 2 + 1] = q.length(); });
    g.attributes.position.needsUpdate = g.attributes.lineDistance.needsUpdate = true;
  }};
}
