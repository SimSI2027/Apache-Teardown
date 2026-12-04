// node sims/tests/speed.mjs [url] : frames per second on the integrated GPU at every quality step: the tour, Fly mode at 60 kt, and Fly mode low over the grass with dust.
// APACHE_OUT=out/base measures the build kept there, so an old and a new version can run one after the other on the same machine.
import {launch, localPage} from '../../gpu.mjs';
const url = process.argv[2] || (await localPage()); const b = await launch('test'); const out = {gpu: b.gpu.replace(/.*(AMD Radeon[^(]*).*/, '$1').trim()};
const count = (p, s = 4) => p.evaluate((n) => new Promise((r) => { let k = 0; const t = performance.now(); const f = () => { k++; if (performance.now() - t > n * 1000) r(((k - 1) * 1000) / (performance.now() - t)); else requestAnimationFrame(f); }; requestAnimationFrame(f); }), s);
const steps = (process.env.STEPS || '0,1,2,3,4').split(',').map(Number);
for (const [w, h] of process.env.SMALL === '0' ? [[1600, 900]] : [[1600, 900], [390, 844]]) for (const t of steps) {
  const c = await b.newContext({viewport: {width: w, height: h}, deviceScaleFactor: w < 600 ? 2 : 1, isMobile: w < 600, hasTouch: w < 600}); const p = await c.newPage();
  await p.goto(`${url}?tier=${t}`); await p.waitForFunction(() => window.SIM_SHOWN && LIVE.T > 6.5, null, {timeout: 120000}); const tour = await count(p, 6);
  await p.evaluate(() => { LIVE.act.fly(); }); await p.waitForFunction(() => LIVE.flying === 2, null, {timeout: 30000}); await p.keyboard.press('Shift');
  await p.evaluate(() => { LIVE.pilot.put({agl: 25, vn: 31, coll: 46, collL: 46}); dispatchEvent(new KeyboardEvent('keydown', {key: 'ArrowUp', code: 'ArrowUp', bubbles: true})); }); await p.waitForTimeout(2500); const fast = await count(p);
  await p.evaluate(() => { dispatchEvent(new KeyboardEvent('keyup', {key: 'ArrowUp', code: 'ArrowUp', bubbles: true})); LIVE.pilot.put({agl: 3, n: 60}); }); await p.waitForTimeout(2500); const low = await count(p);
  out[`${w}x${h} step ${t}`] = [tour, fast, low].map((x) => Math.round(x)); console.error(`${w}x${h} step ${t}: tour ${tour.toFixed(0)}, 60 kt ${fast.toFixed(0)}, low with dust ${low.toFixed(0)}`); await c.close();
}
await b.close(); console.log(JSON.stringify(out, null, 1));
