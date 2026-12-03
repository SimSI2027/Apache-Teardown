// node sims/tests/smoke.mjs [url] : every control must change the scene, at 1600x900 and 390x844. Exit code 1 on any failure.
import {pathToFileURL} from 'node:url'; import path from 'node:path';
import {DIST} from '../../paths.mjs'; import {launch, localPage, sizes} from '../../gpu.mjs';
const url = process.argv[2] || (await localPage());
const b = await launch('test');
let bad = 0;
const ok = (n, c, x = '') => { if (!c) bad++; console.log(`${c ? 'ok  ' : 'FAIL'} ${n} ${x}`); };
for (const [w, h, touch] of sizes([[1600, 900, false], [390, 844, true]])) {
  console.log(`--- ${w}x${h}`);
  const ctx = await b.newContext({viewport: {width: w, height: h}, hasTouch: touch, isMobile: touch, deviceScaleFactor: touch ? 2 : 1});
  const p = await ctx.newPage(); const errs = [];
  p.on('console', (m) => m.type() === 'error' && errs.push(m.text())); p.on('pageerror', (e) => errs.push(e.message)); p.on('requestfailed', (r) => errs.push('request ' + r.url()));
  await p.goto(`${url}?idle=4`); await p.waitForFunction(() => window.SIM_SHOWN, null, {timeout: 90000});
  const wait = (ms) => p.waitForTimeout(ms);
  // the picture itself: a 64x36 luminance grid of the canvas with the aircraft frozen enough to compare
  const grid = () => p.evaluate(async () => { await new Promise((r) => requestAnimationFrame(r)); const c = document.createElement('canvas'); c.width = 64; c.height = 64; const x = c.getContext('2d'); x.drawImage(document.querySelector('#gl'), 0, 0, 64, 64); const d = x.getImageData(0, 0, 64, 64).data; const o = []; for (let i = 0; i < d.length; i += 4) o.push(d[i] + d[i + 1] + d[i + 2]); return o; });
  const diff = (a, c) => a.reduce((s, v, i) => s + Math.abs(v - c[i]), 0) / a.length / 3;
  await p.waitForFunction(() => LIVE.tour, null, {timeout: 20000}); ok('tour starts by itself', true);
  await p.waitForFunction(() => LIVE.sys === 'nose', null, {timeout: 20000}); ok('tour cursor opens the first part', true);
  const tap = async (sel) => { const l = p.locator(sel); if (touch) await l.tap(); else await l.click(); };
  const tab = async (k) => { if (touch) await tap(`button[data-tab=${k}]`); };
  const keep = async () => { await p.evaluate(() => dispatchEvent(new KeyboardEvent('keydown', {key: 'Shift'}))); };
  await p.mouse.click(w / 2, h * 0.45); ok('a click hands control over', await p.waitForFunction(() => !LIVE.tour, null, {timeout: 1000}).then(() => true, () => false));
  const st = () => p.evaluate(() => ({sys: LIVE.sys, s: LIVE.s, x: LIVE.explode}));
  // the blades stand still while pictures are compared, so only the control under test can change them
  await p.evaluate(() => { LIVE.still = true; });
  await tab('view'); await tap('[data-view=hero]'); await wait(4000);
  const base = async () => { await keep(); return grid(); };
  // noise floor: how much the running rotor alone changes the picture in 1.6 s
  let a = await base(); await wait(1600); const floor = diff(a, await base()); console.log('     change with no input', floor.toFixed(2));
  const need = Math.max(1.2, floor * 1.35);
  for (const k of ['head', 'engines', 'drive', 'cockpit', 'nose', 'tail', 'airframe']) {
    await tab('parts'); a = await base(); await tap(`[data-sys=${k}]`); await wait(1600); const d = diff(a, await base()); ok(`part ${k}`, d > need && (await st()).sys === k, d.toFixed(1));
    if (k === 'engines') for (const m of ['ghost', 'hide', 'open']) { a = await base(); await tap(`[data-mode=${m}]`); await wait(500); const e = diff(a, await base()); ok(`  mode ${m}`, e > 1.2, e.toFixed(1)); }
  }
  for (const k of ['side', 'front', 'top', 'rear', 'hero']) { await tab('view'); a = await base(); await tap(`[data-view=${k}]`); await wait(1600); const d = diff(a, await base()); ok(`view ${k}`, d > need, d.toFixed(1)); }
  await tab('run');
  for (const k of ['xray', 'thermal']) { a = await base(); await tap('#' + k); await wait(1500); const d = diff(a, await base()); ok(k, d > need, d.toFixed(1)); await tap('#' + k); await wait(1000); }
  const slide = async (id, v) => { const r = await p.locator(id).boundingBox(); if (touch) await p.touchscreen.tap(r.x + 8 + (r.width - 16) * v, r.y + r.height / 2); else await p.mouse.click(r.x + 8 + (r.width - 16) * v, r.y + r.height / 2); };
  a = await base(); await slide('#explode', 0.98); await wait(1600); let d = diff(a, await base()); ok('explode slider', d > need && (await st()).x > 0.9, d.toFixed(1));
  await slide('#explode', 0.0); await wait(1200);
  await p.evaluate(() => { LIVE.still = false; });
  const rpm = () => p.locator('#rpm').textContent(); const r0 = Number(await rpm()); await slide('#s', 0.25); await wait(400); const r1 = Number(await rpm()); ok('input slider moves the rotor speed', r1 < r0 - 50, `${r0} to ${r1}`);
  await tap('#start'); await wait(3000); const r2 = Number(await rpm()); for (let i = 0; i < 10; i++) { await wait(1000); await keep(); } const r3 = Number(await rpm()); ok('start-up runs the rotor up to 100%', r3 === 289 && r2 < 200, `${r2} to ${r3}`);
  await slide('#s', 1); await wait(300); ok('then the slider has the collective', (await st()).s > 0.95, (await p.locator('#v-s').textContent()));
  if (touch) { await tab('data'); ok('data panel readable', await p.locator('#draw').isVisible() && await p.locator('#d-e1').isVisible()); }
  else { a = await base(); await p.mouse.move(800, 450); await p.mouse.down(); await p.mouse.move(1050, 420, {steps: 6}); await p.mouse.up(); await wait(1400); d = diff(a, await base()); ok('drag orbits', d > need, d.toFixed(1)); a = await base(); await p.mouse.wheel(0, -500); await wait(1400); d = diff(a, await base()); ok('scroll zooms', d > need, d.toFixed(1)); await p.keyboard.press('h'); await wait(400); ok('H hides the panels', (await p.evaluate(() => getComputedStyle(document.querySelector('#ui')).opacity)) === '0'); await p.keyboard.press('h'); }
  await p.waitForFunction(() => LIVE.tour, null, {timeout: 9000}).then(() => ok('quiet hands control back to the tour', true), () => ok('quiet hands control back to the tour', false));
  const over = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth); ok('no sideways overflow', !over);
  ok('no console errors', errs.length === 0, errs.slice(0, 3).join(' | ').slice(0, 300));
  await ctx.close();
  for (const t of [0, 1, 2]) { const c2 = await b.newContext({viewport: {width: w, height: h}}); const q = await c2.newPage(); await q.goto(`${url}?tier=${t}`); await q.waitForFunction(() => window.SIM_SHOWN && LIVE.T > 5, null, {timeout: 90000}); console.log(`     fps, quality step ${t}: ${await q.evaluate(() => LIVE.fps.toFixed(0))}`); await c2.close(); }
}
await b.close(); console.log(bad ? `${bad} FAILED` : 'all passed'); process.exit(bad ? 1 : 0);
