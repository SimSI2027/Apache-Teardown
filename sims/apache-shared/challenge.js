// Two things to try in Fly mode, as pure functions of the flight state: hold a hover in a 3 m box, and land on the marked spot. Every limit and weight here is invented.
import {F} from './flight.js';

const D = Math.PI / 180; const clamp = (x) => Math.min(1, Math.max(0, x));
export const SPOT = {x: -62, z: -27, r: 7}; // the marked landing spot: 62 m north and 27 m east of the pad, arrow to the north
export const GOAL = {
  hover: {name: 'Hover box', n: 0, e: 0, up: 3.05, half: 1.5, hold: 30, from: {agl: 8, n: -14, e: 8}}, // a 3 m cube for the centre of gravity, wheels 10 ft up over the pad
  land: {name: 'Precision landing', n: -SPOT.x, e: -SPOT.z, r: SPOT.r, from: {agl: 20, n: -28, e: -13}}, // 98 m from the spot, nose to the north
};
export const begin = (kind) => ({kind, t: 0, held: 0, sum: 0, hit: 0, hits: 0, rest: 0, in: false, done: false, score: 0, off: [0, 0, 0], text: ''});

/** One step on: c is the challenge so far, s the flight state, dt in seconds. */
export function track(c, s, dt) {
  if (c.done) return c;
  const g = GOAL[c.kind]; const off = [s.n - g.n, s.e - g.e, s.h - F.cgH - F.strut - (g.up ?? 0)]; const o = {...c, t: c.t + dt, off};
  if (s.stop) return {...o, done: true, score: 0, text: 'Flight paused, no score'};
  if (c.kind === 'hover') {
    const far = Math.max(...off.map(Math.abs)) / g.half; o.in = far <= 1 && !s.ground; // outside, the clock starts again
    o.held = o.in ? c.held + dt : 0; o.sum = o.in ? c.sum + far * dt : 0;
    if (o.held >= g.hold) Object.assign(o, {done: true, held: g.hold, score: Math.round(100 * (1 - o.sum / o.held)), text: `Held 30 s, ${((o.sum / o.held) * g.half).toFixed(1)} m from the middle`});
    return o;
  }
  // the landing counts once it stands still: distance 50 points, sink rate 30, heading 20
  if (s.hits > c.hits) { o.hits = s.hits; o.hit = Math.max(c.hit, s.hit); }
  o.in = Math.hypot(off[0], off[1]) < g.r; o.rest = s.ground && s.light > 0.5 && Math.hypot(s.vn, s.ve) < 0.15 ? c.rest + dt : 0;
  if (o.rest > 1 && o.hits) {
    const m = Math.hypot(off[0], off[1]); const turn = Math.abs(Math.atan2(Math.sin(s.psi), Math.cos(s.psi))) / D;
    Object.assign(o, {done: true, score: Math.round(50 * clamp(1 - m / g.r) + 30 * clamp((F.hardLanding - o.hit) / (F.hardLanding - 0.4)) + 20 * clamp(1 - turn / 30)), text: `${m.toFixed(1)} m off, ${o.hit.toFixed(1)} m/s, ${turn.toFixed(0)}° from north`});
  }
  return o;
}
