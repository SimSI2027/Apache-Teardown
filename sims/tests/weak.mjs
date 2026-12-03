// node sims/tests/weak.mjs [soft|low] [url] [secs] : fps at every quality step, and where the automatic step-down lands. soft = software rendering, low = low-power GPU. Measured while the tour runs.
import {pathToFileURL} from 'node:url'; import path from 'node:path';
import {CHROMIUM, DIST, playwright} from '../../paths.mjs';
const mode = process.argv[2] || 'soft';
const url = (process.argv[3] && process.argv[3] !== '-' ? process.argv[3] : pathToFileURL(path.join(DIST, 'apache-demo.html')).href);
const secs = Number(process.argv[4] || 6);
const steps = (process.env.STEPS || '').split(',').filter(Boolean).map(Number);
const ARGS = mode === 'soft' ? ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--use-gl=angle', '--ignore-gpu-blocklist', '--hide-scrollbars'] : ['--use-angle=d3d11', '--force_low_power_gpu', '--ignore-gpu-blocklist', '--enable-webgl', '--hide-scrollbars'];
const b = await playwright().chromium.launch({executablePath: CHROMIUM, args: ARGS});
for (const [w, h] of [[1600, 900], [390, 844]]) {
  let first = true;
  const open = async (q) => {
    const c = await b.newContext({viewport: {width: w, height: h}, deviceScaleFactor: w < 600 ? 2 : 1, isMobile: w < 600, hasTouch: w < 600}); const p = await c.newPage(); const t0 = Date.now();
    await p.goto(`${url}?${q}`); await p.waitForFunction(() => window.SIM_SHOWN, null, {timeout: 240000}); return [c, p, Date.now() - t0];
  };
  // frames drawn per second, counted by the browser over `secs`, not by the page's own clock
  const fps = (p, s) => p.evaluate((n) => new Promise((r) => { let k = 0; const t = performance.now(); const f = () => { k++; if (performance.now() - t > n * 1000) r(((k - 1) * 1000) / (performance.now() - t)); else requestAnimationFrame(f); }; requestAnimationFrame(f); }), s);
  const n = Number(process.env.TIERS || 5);
  for (let t = 0; t < n; t++) {
    if (steps.length && !steps.includes(t)) continue;
    const [c, p, ms] = await open(`tier=${t}`); if (first) { console.log(`--- ${mode} ${w}x${h}  gpu: ${await p.evaluate(() => { const g = document.createElement('canvas').getContext('webgl2'); const e = g.getExtension('WEBGL_debug_renderer_info'); return g.getParameter(e ? e.UNMASKED_RENDERER_WEBGL : g.RENDERER); })}`); first = false; }
    await p.waitForFunction(() => LIVE.T > 6.5, null, {timeout: 120000}); console.log(`  step ${t}: ${(await fps(p, secs)).toFixed(1)} fps, ready after ${(ms / 1000).toFixed(1)} s`); await c.close();
  }
  if (process.env.AUTO !== '0') { const [c, p, ms] = await open('idle=2'); await p.waitForTimeout(Number(process.env.SETTLE || 25) * 1000); console.log(`  automatic: ended on step ${await p.evaluate(() => LIVE.tier)}, ${(await fps(p, secs)).toFixed(1)} fps, ready after ${(ms / 1000).toFixed(1)} s`); await c.close(); }
}
await b.close();
