// node sims/tests/arrival.mjs [url] : the aircraft never jumps. The fly-in from a cold load (new browser, empty cache), from a warm one and through a forced stall,
// then every place where a script hands the aircraft to the flight model or takes it back: Fly, the first flight, the pad, the challenges, the tour's flight. Also on a slow laptop: the CPU at a quarter of its speed, on the automatic quality step and on the two lowest.
// TOUR=0 leaves the tour out (2 minutes), ONLY=intro everything but the fly-in.
import {launch, localPage, sizes} from '../../gpu.mjs';
import {INTRO, arrival} from '../apache-demo/arrival.js'; import {state} from '../apache-shared/model.js'; import {bodyUp, trip} from '../apache-shared/trip.js';
const url = process.argv[2] || (await localPage()); let bad = 0; const ok = (n, c, x = '') => { if (!c) bad++; console.log(`${c ? 'ok  ' : 'FAIL'} ${n}${x ? `: ${x}` : ''}`); };
{
  console.log('--- the paths themselves, 240 steps a second'); const K = ['x', 'y', 'z', 'yaw', 'pitch', 'roll']; const dt = 1 / 240; let back = 0; const v = {}; const a = {}; let p = arrival(0); let w = null;
  for (let t = dt; t <= INTRO + 0.5; t += dt) { const q = arrival(t); if (q.far > p.far + 1e-12) back++; const u = {}; for (const k of K) { u[k] = (q[k] - p[k]) / dt; v[k] = Math.max(v[k] || 0, Math.abs(u[k])); if (w) a[k] = Math.max(a[k] || 0, Math.abs(u[k] - w[k]) / dt); } w = u; p = q; }
  ok('the fly-in only ever goes forward', back === 0); ok('no step in speed, anywhere', a.x < 12 && a.y < 4 && a.pitch < 25 && a.roll < 25 && a.yaw < 10, `hardest ${a.x.toFixed(1)} m/s2 along, ${a.y.toFixed(1)} m/s2 up, ${a.pitch.toFixed(0)} deg/s2 in pitch, ${a.roll.toFixed(0)} in roll`);
  for (const [f, to] of [[1, 0], [0, 1], [0.55, 1]]) { const q = trip(f, to); let y = bodyUp(state(f)); let v0 = 0; let fast = 0; let hard = 0; for (let t = dt * 4; t < q.dur + 0.1; t += dt * 4) { const n = bodyUp(state(q.at(t))); const u = (n - y) / dt / 4; fast = Math.max(fast, Math.abs(u)); hard = Math.max(hard, Math.abs(u - v0) / dt / 4); v0 = u; y = n; } ok(`scripted move, s ${f} to ${to}`, fast < 2 && hard < 6, `${fast.toFixed(2)} m/s at most, ${hard.toFixed(1)} m/s2, ${q.dur.toFixed(1)} s`); }
}
// every frame the page draws: who flies, the clock, where the mast's foot and the mast stand, how the aircraft lies
const record = () => {
  window.REC = []; const D = 180 / Math.PI; let was = 0;
  const f = (now) => { requestAnimationFrame(f); const L = window.LIVE; if (!L || !window.SIM_SHOWN) return; const r = L.st.craft.root; const e = r.matrix.elements; const at = (y) => { const q = r.position.clone().set(4.96, y, 0).applyMatrix4(r.matrix); return [q.x, q.y, q.z]; }; const [x, y, z] = at(0); const m = at(3.5);
    REC.push({gap: was ? now - was : 0, T: L.T, clock: L.intro?.t ?? L.T, x, y, z, mx: m[0], yaw: Math.atan2(-e[2], e[0]) * D, pitch: Math.asin(e[1]) * D, roll: Math.atan2(-e[9], e[5]) * D, tier: L.tier, fl: L.flying, prog: L.st.renderer.info.programs.length}); was = now; };
  requestAnimationFrame(f);
};
/** Speeds, and how much they change between two frames. A frame may change a speed by `step` plus what `acc` allows in its time. */
const rough = (R, acc, step = 0.1) => {
  const o = {v: 0, dv: [0, 0], turn: 0, dturn: [0, 0], far: 0}; let u = null;
  for (let i = 1; i < R.length; i++) { const dt = R[i].T - R[i - 1].T; if (dt < 1e-4) continue; const d = (k) => (R[i][k] - R[i - 1][k]) / dt; const w = {y: d('y'), x: d('x'), z: d('z'), pitch: d('pitch'), roll: d('roll')};
    o.v = Math.max(o.v, Math.abs(w.y)); o.turn = Math.max(o.turn, Math.abs(w.pitch), Math.abs(w.roll)); o.far = Math.max(o.far, Math.hypot(R[i].x - R[i - 1].x, R[i].y - R[i - 1].y, R[i].z - R[i - 1].z));
    if (u) { const t = Math.max(dt, u.dt); const g = Math.max(...['x', 'y', 'z'].map((k) => Math.abs(w[k] - u[k]))) - acc * t; if (g > o.dv[0]) o.dv = [g, R[i].T]; const h = Math.max(...['pitch', 'roll'].map((k) => Math.abs(w[k] - u[k]))) - 60 * t; if (h > o.dturn[0]) o.dturn = [h, R[i].T]; } u = {...w, dt}; }
  o.ok = o.dv[0] <= step && o.dturn[0] <= step * 12; o.txt = `up or down ${o.v.toFixed(2)} m/s at most, turning ${o.turn.toFixed(1)} deg/s, jump in speed ${o.dv[0].toFixed(2)} m/s${o.dv[0] > step ? ` at T ${o.dv[1].toFixed(2)}` : ''}, in turning ${o.dturn[0].toFixed(1)} deg/s${o.dturn[0] > step * 12 ? ` at T ${o.dturn[1].toFixed(2)}` : ''}`; return o;
};
const flyIn = (R, name) => {
  const I = R.filter((r) => r.T <= INTRO + 0.02); const back = (k, e) => I.slice(1).filter((r, i) => r[k] > I[i][k] + e); const clock = R.slice(1).filter((r, i) => r.clock < R[i].clock).length;
  ok(`${name}: the intro clock never drops`, clock === 0, `${I.length} frames`);
  const b = [['x', 1e-4], ['mx', 1e-4]].flatMap(([k, e]) => back(k, e)); ok(`${name}: the aircraft never goes back along its path`, b.length === 0, b.length ? `${b.length} frames, first at T ${b[0].T.toFixed(2)}` : ''); const up = back('y', 0.002); ok(`${name}: and never back up`, up.length === 0, up.length ? `first at T ${up[0].T.toFixed(2)}` : '');
  const q = rough(R.filter((r) => r.T < INTRO + 2.5), 14); ok(`${name}: no jump, from the first frame into the hover`, q.ok && q.v < 2.2, q.txt);
  const usual = I.map((r, i) => (i ? r.T - I[i - 1].T : 0)).sort((x, y) => x - y)[I.length >> 1]; const most = Math.max(...I.slice(1).map((r, i) => r.T - I[i].T)); console.log(`     clock steps: usually ${(usual * 1000).toFixed(0)} ms, longest ${(most * 1000).toFixed(0)} ms; longest real frame ${Math.max(...I.map((r) => r.gap)).toFixed(0)} ms`);
  ok(`${name}: the quality step and the shaders are settled before it starts`, new Set(I.map((r) => r.tier)).size === 1 && new Set(I.map((r) => r.prog)).size === 1, `step ${I[0].tier}, ${I[0].prog} shaders`); return {usual, most};
};
for (const [w, h, touch] of sizes([[1600, 900, false], [390, 844, true]])) {
  console.log(`--- the fly-in, ${w}x${h}`); const b = await launch('test'); const ctx = await b.newContext({viewport: {width: w, height: h}, hasTouch: touch, isMobile: touch, deviceScaleFactor: touch ? 2 : 1}); const p = await ctx.newPage(); await p.addInitScript(record); // a browser that has never seen the page
  const until = (f, a, ms = 90000) => p.waitForFunction(f, a, {timeout: ms}); const all = () => p.evaluate(() => [...REC]);
  const late = () => p.evaluate(() => { const t = performance.getEntriesByName('shown')[0]?.startTime ?? 0; return performance.getEntriesByType('resource').filter((r) => r.responseEnd > t && /app\//.test(r.name)).map((r) => r.name.split('/').pop()); });
  const mark = () => addEventListener('simframe', () => performance.mark('shown')); await p.addInitScript(mark);
  await p.goto(`${url}?idle=999`); await until(() => window.SIM_SHOWN && LIVE.T > 8); flyIn(await all(), 'cold load'); let l = await late(); ok('cold load: every file is there before it starts', l.length === 0, l.join());
  await p.reload(); await until(() => window.SIM_SHOWN && LIVE.T > 8); flyIn(await all(), 'warm load'); l = await late(); ok('warm load: every file is there before it starts', l.length === 0, l.join());
  // a frame that takes 400 ms, in the middle of it
  await p.reload(); await until(() => window.SIM_SHOWN && LIVE.T > 2); await p.evaluate(() => new Promise((r) => requestAnimationFrame(() => { const t = performance.now(); while (performance.now() - t < 400); r(); }))); await until(() => LIVE.T > 8); const s = flyIn(await all(), 'with a 400 ms stall'); ok('the stall moves it no further than 2 usual frames', s.most < Math.max(0.02, s.usual * 2.2));
  if (!touch) { // Fly pressed in the middle of the fly-in
    await p.reload(); await until(() => window.SIM_SHOWN && LIVE.T > 1); await p.evaluate(() => LIVE.act.fly()); await until(() => LIVE.flying === 2); await p.waitForTimeout(800); const q = rough(await all(), 14); ok('Fly pressed during the fly-in: it arrives, settles and hands over', q.ok && q.v < 3.5, q.txt);
  }
  await b.close();
}
for (const [q, rate] of [['', 4], ['&tier=3', 4], ['&tier=4', 4], ['', 8]]) {
  const b = await launch('test'); if (b.browserType().name() !== 'chromium' || process.env.DEVICE) { await b.close(); break; } // only Chromium can slow its CPU down
  const ctx = await b.newContext({viewport: {width: 1366, height: 768}}); const p = await ctx.newPage(); await p.addInitScript(record); await (await ctx.newCDPSession(p)).send('Emulation.setCPUThrottlingRate', {rate}); const n = `slow laptop, CPU / ${rate}${q ? `, quality step ${q.slice(-1)}` : ''}`; console.log(`--- ${n}`);
  await p.goto(`${url}?idle=999${q}`); await p.waitForFunction(() => window.SIM_SHOWN && LIVE.T > 8, null, {timeout: 240000}); flyIn(await p.evaluate(() => [...REC]), n); await b.close();
}
if (process.env.ONLY === 'intro') { console.log(bad ? `${bad} FAILED` : 'all passed'); process.exit(bad ? 1 : 0); }
{
  const b = await launch('test'); const p = await b.newPage({viewport: {width: 1600, height: 900}}); await p.addInitScript(record); console.log('--- from the script to the flight model and back'); await p.goto(`${url}?idle=999`); await p.waitForFunction(() => window.SIM_SHOWN && LIVE.T > 6.5, null, {timeout: 90000}); await p.keyboard.press('Shift');
  const until = (f, ms = 60000) => p.waitForFunction(f, null, {timeout: ms}); const take = async (f, ms) => { await p.evaluate(() => { REC.length = 0; }); await f(); await p.waitForTimeout(ms); return p.evaluate(() => [...REC]); };
  /** The frame where the controller changes: position and attitude on both sides. */
  const over = (R) => { const i = R.findIndex((r, k) => k && r.fl === 2 && R[k - 1].fl !== 2); if (i < 1) return 'no hand-over'; const a = R[i - 1]; const c = R[i]; const d = Math.hypot(c.x - a.x, c.y - a.y, c.z - a.z); const t = Math.max(Math.abs(c.pitch - a.pitch), Math.abs(c.roll - a.roll), Math.abs(c.yaw - a.yaw)); return d < 0.002 && t < 0.05 ? '' : `${(d * 1000).toFixed(1)} mm, ${t.toFixed(2)} deg`; };
  let R = await take(async () => { await p.click('#fly'); await until(() => LIVE.flying === 2); }, 1500); let q = rough(R, 14); ok('Fly: from the hover to the pad', q.ok && q.v < 2.2, q.txt); ok('Fly: the hand-over is the same place, the same attitude', over(R) === '', over(R));
  R = await take(() => p.keyboard.press('e'), 1000); await until(() => LIVE.pilot.s.om > 30); R = await p.evaluate(() => [...REC]); q = rough(R, 14); ok('first flight: the engines start, it stays where it stands', q.ok && q.v < 0.1, q.txt);
  R = await take(async () => { await p.keyboard.down('w'); await until(() => LIVE.pilot.s.agl > 2); await p.keyboard.up('w'); }, 3000); q = rough(R, 14); ok('first flight: the lift-off', q.ok, q.txt);
  // these three put the aircraft somewhere else on purpose: from the next frame on, nothing may jump
  for (const [n, f] of [['back to the pad', () => LIVE.pilot.reset()], ['the hover challenge', () => LIVE.pilot.challenge('hover')], ['the landing challenge', () => LIVE.pilot.challenge('land')], ['back to the pad, engines off', () => { LIVE.pilot.power(); LIVE.pilot.reset(); }]]) { R = await take(() => p.evaluate(f), 2500); const i = R.findIndex((r, k) => k && Math.hypot(r.x - R[k - 1].x, r.y - R[k - 1].y, r.z - R[k - 1].z) > 1); q = rough(R.slice(Math.max(0, i) + 1), 14); ok(`${n}: calm from its first frame`, q.ok && q.v < 1, q.txt); }
  R = await take(() => p.click('#fly'), 5000); q = rough(R.slice(R.findIndex((r) => r.fl === 0) + 2), 14); ok('back to the study: it runs up and lifts off', q.ok && q.v < 2.2, q.txt); R = await take(() => p.click('#start'), 4000); q = rough(R, 14); ok('the Start-up button: it settles first', q.ok && q.v < 2.2, q.txt); await b.close();
}
if (process.env.TOUR !== '0') {
  const b = await launch('test'); const p = await b.newPage({viewport: {width: 1600, height: 900}}); await p.addInitScript(record); console.log('--- the whole tour'); await p.goto(url); await p.waitForFunction(() => window.SIM_SHOWN && LIVE.tour, null, {timeout: 90000}); const t0 = await p.evaluate(() => LIVE.T);
  await p.waitForFunction((t) => LIVE.T > t + 118, t0, {timeout: 240000, polling: 500}); const R = await p.evaluate(() => [...REC]); const i = R.findIndex((r, k) => k && r.fl === 0 && R[k - 1].fl === 2); const high = Math.max(...R.filter((r) => r.fl === 2).map((r) => r.y)); ok('the tour flew', i > 0 && high > 2, `${high.toFixed(1)} m up`);
  const q = rough(R.slice(0, i - 1), 14); ok('up to the end of its flight nothing jumps', q.ok && q.v < 3.5, q.txt); const j = R[i - 1]; const n = R[i + 1]; console.log(`     it leaves Fly mode ${Math.hypot(j.x - n.x, j.z - n.z).toFixed(2)} m from the pad, ${j.y.toFixed(2)} m up, behind a blink`); ok('it has landed before it leaves Fly mode', Math.abs(j.y) < 0.05); const z = rough(R.slice(i + 1), 14); ok('and nothing jumps afterwards', z.ok && z.v < 2.2, z.txt); await b.close();
}
console.log(bad ? `${bad} FAILED` : 'all passed'); process.exit(bad ? 1 : 0);
