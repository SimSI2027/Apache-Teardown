// node sims/tests/linkage.test.mjs : the rotor's and the tail rotor's linkages, and the stabilator's schedule.
import {RIG, SCISSOR, STAB, TAIL, bladeAt, elbow, head, hornAt, onSwash, slide, stabOf, stabilator, stance, swash, tailPitch} from '../apache-shared/linkage.js';
import {state} from '../apache-shared/model.js';
let bad = 0; const ok = (n, v, d = '') => { if (!v) bad++; console.log(`${v ? 'ok  ' : 'FAIL'} ${n}${d ? `: ${d}` : ''}`); };
const D = Math.PI / 180; const deg = (x) => (x / D).toFixed(2); const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
console.log('--- main rotor: every lever and stick position, all the way round');
{
  let len = 0; let flat = 0; let cyc = 0; let disc = 0; let near = 9; let n = 0; const rs = [];
  for (let p = 0; p <= 16; p += 2) for (const [f, r] of [[0, 0], [17, 0], [-7, 0], [0, 12], [0, -12], [12, 8], [-6, 8]]) for (let A = 0; A < 360; A += 15) {
    const w = swash(p * D, f * D, r * D, 2 * D); const b = bladeAt(w, A * D, 2 * D); n++; len = Math.max(len, Math.abs(dist(b.horn, b.foot) - RIG.link));
    if (!f && !r) flat = Math.max(flat, Math.abs(b.pitch - p * D)); const want = p * D + f * D * Math.cos(A * D) - r * D * Math.sin(A * D); cyc = Math.max(cyc, Math.abs(b.pitch - want));
    near = Math.min(near, w.y - 0.02 + 0.63);
  }
  ok('pitch links keep their length', len < 1e-6, `${n} poses, worst ${(len * 1e6).toFixed(3)} µm`);
  ok('lever alone: every blade has the collective pitch', flat < 0.02 * D, `worst ${deg(flat)} deg`);
  ok('stick: the pitch follows the blade round its turn', cyc < 2.2 * D, `worst ${deg(cyc)} deg off the sine at full stick`);
  ok('collective raises the swashplate', swash(10 * D, 0, 0).y > swash(0, 0, 0).y + 0.04, `${((swash(10 * D, 0, 0).y - swash(0, 0, 0).y) * 1000).toFixed(0)} mm over 10 deg`);
  const fw = swash(8 * D, 8 * D, 0); const b = [90, 0, 270, 180].map((A) => bladeAt(fw, A * D, 0).pitch / D); ok('stick forward: more pitch on the port side (retreating), less on the starboard side, so the disc leans forward', b[1] > 14 && b[3] < 2 && Math.abs(b[0] - 8) < 1.2 && Math.abs(b[2] - 8) < 1.2, `port ${b[1].toFixed(1)}, aft ${b[0].toFixed(1)}, starboard ${b[3].toFixed(1)}, nose ${b[2].toFixed(1)} deg`);
  const tilt = onSwash(fw, 1, 0.3); ok('the plate stays a plate', Math.abs(Math.hypot(tilt[0], tilt[1] - fw.y, tilt[2]) - 0.3) < 1e-9);
  let el = 0; for (let p = 0; p <= 16; p += 4) for (let A = 0; A < 360; A += 10) { const w = swash(p * D, 10 * D, 4 * D, 0); const q = onSwash(w, A * D, SCISSOR.R); const foot = [Math.hypot(q[0], q[2]), q[1]]; const e = elbow(foot); el = Math.max(el, Math.abs(Math.hypot(e[0] - SCISSOR.top[0], e[1] - SCISSOR.top[1]) - SCISSOR.a), Math.abs(Math.hypot(e[0] - foot[0], e[1] - foot[1]) - SCISSOR.b)); } ok('scissors keep their length', el < 1e-9);
}
console.log('--- coning and droop');
{
  const at = (s) => stance(state(s)); const r = at(0); const h = at(1); ok('at rest the blades lie on their stops and bend down', Math.abs(r.cone + RIG.droop) < 1e-9 && r.bend < -0.3, `${deg(r.cone)} deg, tips ${(r.bend * 100).toFixed(0)} cm`);
  ok('in the hover they cone up', h.cone > 3 * D && h.cone < 4.2 * D, `${deg(h.cone)} deg`); const run = [...Array(50)].map((_, i) => at(i / 49).cone); ok('they only ever rise on the way up', run.every((x, i) => !i || x >= run[i - 1] - 1e-4));
  const q = head({...state(1), lean: {f: 5 * D, r: 0, cf: 5 * D, cr: 0}}, 0); ok('disc leaning forward: high over the tail, low over the nose', q.blades[1].flap - q.blades[3].flap > 9.9 * D, `${deg(q.blades[1].flap)} and ${deg(q.blades[3].flap)} deg`);
}
console.log('--- tail rotor');
ok('full left pedal 27.9 deg, full right -14.5 deg', Math.abs(tailPitch(-1) - 27.9 * D) < 1e-9 && Math.abs(tailPitch(1) + 14.5 * D) < 1e-9); ok('the spider slides with the pitch', slide(tailPitch(-1)) > 0.03 && slide(tailPitch(1)) < -0.03 && Math.abs(slide(TAIL.rest)) < 1e-9, `${((slide(tailPitch(-1)) - slide(tailPitch(1))) * 1000).toFixed(0)} mm over the pedals`);
console.log('--- stabilator, against the points of the published figure (degrees, trailing edge down)');
for (const [kt, c, want] of [[0, 0, 25], [20, 50, 25], [40, 50, 19], [58, 50, 8], [80, 50, 3], [115, 50, -5], [50, 0, -2], [100, 0, -5], [80, 100, 18], [120, 100, 8.5], [165, 100, -2]]) ok(`${kt} kt, ${c}% collective`, Math.abs(stabilator(kt, c) - want) < 0.6, `${stabilator(kt, c).toFixed(1)}, figure ${want}`);
ok('parked without power it hangs at 3 deg', stabOf(0, 0, 0) === STAB.rest && stabOf(0, 0, 1) === 25);
{ let jump = 0; for (let kt = 0; kt < 180; kt += 0.5) for (const c of [0, 30, 60, 100]) jump = Math.max(jump, Math.abs(stabilator(kt + 0.5, c) - stabilator(kt, c))); ok('no jumps in the schedule', jump < 1, `${jump.toFixed(2)} deg per half knot at most`); }
console.log(bad ? `${bad} failed` : 'all pass'); process.exit(bad ? 1 : 0);
