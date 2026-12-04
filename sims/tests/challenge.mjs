// node sims/tests/challenge.mjs [url] : the two challenges and the pilot camera. A scripted pilot flies them in the model alone, then in the page
// through a gamepad, at 1600x900 and 390x844 on the integrated GPU. Exit code 1 on any failure.
import {pathToFileURL} from 'node:url'; import path from 'node:path';
import {DIST} from '../../paths.mjs'; import {launch, localPage, sizes} from '../../gpu.mjs';
import {GOAL, begin, track} from '../apache-shared/challenge.js';
import {F, flyingState, hands, run} from '../apache-shared/flight.js';
let bad = 0; const ok = (n, c, x = '') => { if (!c) bad++; console.log(`${c ? 'ok  ' : 'FAIL'} ${n} ${x}`); };
const UP = F.cgH + F.strut;

// stick positions for an Assist pilot: fly level to the goal, stop, then come down. Runs here and in the page.
const pilot = `(s, g, up) => { const cl = (x, m) => Math.min(m, Math.max(-m, x)); const a = g.n - s.n; const b = g.e - s.e; const cs = Math.cos(s.psi); const sn = Math.sin(s.psi); const far = Math.hypot(a, b);
  const go = (e, full) => { if (Math.abs(e) < 0.5) return 0; const v = cl(e * 0.25, 5) / full; return Math.sign(v) * Math.max(0.04, Math.abs(v)); }; const h = s.h - ${UP}; const near = far < 1.2 && Math.hypot(s.vn, s.ve) < 0.6; const dz = g.up === undefined ? (near || s.ground || h < 2 ? -1 : 0) : near || far < 6 ? g.up - h : 0;
  return {lon: go(a * cs + b * sn, a * cs + b * sn > 0 ? 36 : 8), lat: go(-a * sn + b * cs, 8), climb: Math.abs(dz) < 0.25 ? 0 : cl(dz * 0.5, 0.7)}; }`;
const fn = eval(pilot);
const fly = (k, o = {}, from = {}) => { let s = flyingState({...GOAL[k].from, ...from}); let c = begin(k); const h = hands({power: 1, wind: 0.5, ...o}); for (let i = 0; i < 150 * 60 && !c.done; i++) { if (!o.idle) Object.assign(h, fn(s, GOAL[k], UP)); s = run(s, h, 1 / 60); c = track(c, s, 1 / 60); } return {s, c}; };
console.log('--- the model alone');
{ const {c} = fly('hover'); ok('hover box: the scripted pilot holds it for 30 s', c.done && c.held === 30 && c.score > 50 && c.score <= 100, `${c.score}: ${c.text}, ${c.t.toFixed(0)} s`); }
{ const {c} = fly('hover', {idle: true}); ok('hover box: hovering outside it never scores', !c.done && c.held === 0); }
{ let c = begin('hover'); const at = (n) => ({...flyingState({agl: 3.05, n, e: 0}), h: UP + 3.05}); for (let i = 0; i < 20; i++) c = track(c, at(0), 1); const h1 = c.held; c = track(c, at(1.6), 1); ok('hover box: the clock starts again after leaving', h1 === 20 && c.held === 0); }
{ const {c} = fly('land'); ok('precision landing: the scripted pilot lands on the spot', c.done && c.score > 80, `${c.score}: ${c.text}, ${c.t.toFixed(0)} s`); const r = fly('land', {}, {psi: 1.2}); ok('precision landing: the wrong heading costs points', r.c.done && r.c.score < c.score - 10, `${r.c.score}: ${r.c.text}`); }
{ const at = {...flyingState({agl: 0}), ground: 1, light: 1, hits: 1, vn: 0, ve: 0}; const end = (o) => { let c = begin('land'); for (let i = 0; i < 5; i++) c = track(c, {...at, n: GOAL.land.n, e: GOAL.land.e, hit: 0.4, ...o}, 0.5); return c.score; }; ok('precision landing: a perfect one is 100, a hard one or a miss less', end({}) === 100 && end({hit: 3}) === 70 && end({n: 0}) === 50, `${end({})}, ${end({hit: 3})}, ${end({n: 0})}`); }

const url = process.argv[2] || (await localPage()); const b = await launch('test');
for (const [w, h, touch] of sizes([[1600, 900, false], [390, 844, true]])) {
  console.log(`--- the page, ${w}x${h}`); const ctx = await b.newContext({viewport: {width: w, height: h}, hasTouch: touch, isMobile: touch, deviceScaleFactor: touch ? 2 : 1}); const p = await ctx.newPage();
  const errs = []; p.on('console', (m) => m.type() === 'error' && errs.push(m.text())); p.on('pageerror', (e) => errs.push(e.message));
  await p.addInitScript(() => { window.GP = {connected: true, mapping: 'standard', id: 'test pad', index: 0, axes: [0, 0, 0, 0], buttons: [{pressed: false, value: 0}]}; navigator.getGamepads = () => [GP]; });
  await p.goto(`${url}?idle=400`); await p.waitForFunction(() => window.SIM_SHOWN, null, {timeout: 90000}); await p.waitForTimeout(5400);
  const press = async (q) => { const l = p.locator(q); if (touch) await l.tap(); else await l.click(); }; const until = (f, ms, a) => p.waitForFunction(f, a, {timeout: ms, polling: 50}).then(() => true, () => false);
  await press('#fly'); await until(() => LIVE.flying === 2, 20000);
  // the gamepad's dead zone is 0.12, so the pilot's small movements start just past it
  await p.evaluate(([code, up]) => { const f = eval(code); window.AUTO = setInterval(() => { const q = LIVE.pilot.run; if (!window.GOALS || !q || q.done) { GP.axes = [0, 0, 0, 0]; return; } const o = f(LIVE.pilot.s, GOALS[q.kind], up); const v = (x) => (x ? Math.sign(x) * (0.12 + 0.88 * Math.abs(x)) : 0); GP.axes = [0, -v(o.climb), v(o.lat), -v(o.lon)]; }, 15); }, [pilot, UP]);
  await p.evaluate((g) => { window.GOALS = g; }, GOAL);
  for (const [k, ms] of [['land', 110000], ['hover', 90000]]) {
    if (touch) await press('[data-tab=view]'); await press(`[data-ch=${k}]`); ok(`${GOAL[k].name} starts from its button`, await until((q) => LIVE.pilot.run?.kind === q && !document.querySelector('#f-run').hidden, 3000, k));
    const done = await until(() => LIVE.pilot.run?.done, ms); const r = await p.evaluate(() => ({...LIVE.pilot.run, big: document.querySelector('#r-big').textContent, best: localStorage.getItem('apache.best')}));
    await p.waitForTimeout(200); const big = await p.evaluate(() => document.querySelector('#r-big').textContent); ok(`${GOAL[k].name}: flown through the gamepad, scored, and kept`, done && r.score > 50 && big === String(r.score) && JSON.parse(r.best || '{}')[k] === r.score, `${r.score}: ${r.text}`);
  }
  await press('#r-x'); ok('Again starts it over', await until(() => LIVE.pilot.run && !LIVE.pilot.run.done && LIVE.pilot.run.t < 2, 2000)); await press('#r-x'); ok('Stop closes it', await until(() => !LIVE.pilot.run && document.querySelector('#f-run').hidden, 2000));
  // the pilot camera
  if (touch) { await press('[data-tab=view]'); await press('[data-view=pilot]'); } else await p.keyboard.press('v');
  await p.waitForTimeout(700); const eye = () => p.evaluate(() => { const c = LIVE.st.camera; c.updateMatrixWorld(); const m = LIVE.st.craft.root.matrixWorld.clone().invert(); const v = c.position.clone().applyMatrix4(m); const f = c.getWorldDirection(c.position.clone()); return {p: v.toArray(), f: f.toArray(), hud: document.querySelector('#ih').style.display !== 'none', canopy: LIVE.st.craft.byName.canopyTop.g.visible}; });
  const e0 = await eye(); ok('pilot camera: in the rear seat, canopy frame and head-up numbers showing', Math.abs(e0.p[0] - 3.3) < 0.02 && Math.abs(e0.p[1] - 2.62) < 0.02 && e0.hud && e0.canopy && e0.f[0] < -0.9, e0.p.map((x) => x.toFixed(2)).join(' '));
  const lit = () => p.evaluate(() => { let c; LIVE.st.craft.root.traverse((o) => { c ||= o.material?.emissiveMap?.image; }); const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let n = 0; let h = 0; for (let i = 0; i < d.length; i += 4) if (d[i + 1] > 90) { n++; h = (h * 31 + i) | 0; } return [n / (d.length / 4), h]; });
  const l0 = await lit(); await p.evaluate(() => LIVE.pilot.put({agl: 40, vn: 20})); await p.waitForTimeout(900); const l1 = await lit(); ok('its displays are lit, and follow the flight', l0[0] > 0.02 && l1[1] !== l0[1], `${(l0[0] * 100).toFixed(0)}% of the glass lit`);
  const bx = await p.locator('#gl').boundingBox(); if (!touch) { await p.mouse.move(bx.width / 2, 420); await p.mouse.down(); await p.mouse.move(bx.width / 2 + 200, 420, {steps: 5}); await p.mouse.up(); await p.waitForTimeout(300); const e1 = await eye(); ok('drag right: looks to the right', e1.f[2] < e0.f[2] - 0.4, `${e1.f[2].toFixed(2)}`); await p.keyboard.press('v'); await p.waitForTimeout(300); ok('V again: back to the chase camera', !(await eye()).hud); }
  const fps = await p.evaluate(() => LIVE.fps); ok('at least 45 fps', fps >= 45, fps.toFixed(0)); ok('no console errors', errs.length === 0, errs.slice(0, 3).join(' | ').slice(0, 300)); await ctx.close();
}
// a browser that refuses storage still plays
{ const ctx = await b.newContext({viewport: {width: 1200, height: 800}}); const p = await ctx.newPage(); const errs = []; p.on('pageerror', (e) => errs.push(e.message)); await p.addInitScript(() => { Object.defineProperty(window, 'localStorage', {get() { throw new Error('refused'); }}); navigator.getGamepads = () => []; }); await p.goto(`${url}?idle=400`); await p.waitForFunction(() => window.SIM_SHOWN, null, {timeout: 90000}); await p.waitForTimeout(5400); await p.locator('#fly').click(); await p.waitForFunction(() => LIVE.flying === 2); await p.locator('[data-ch=hover]').click(); await p.waitForTimeout(500); ok('no storage: challenges still start', errs.length === 0 && await p.evaluate(() => LIVE.pilot.run?.kind === 'hover'), errs[0] || ''); await ctx.close(); }
await b.close(); console.log(bad ? `${bad} FAILED` : 'all passed'); process.exit(bad ? 1 : 0);
