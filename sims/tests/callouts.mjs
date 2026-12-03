// node sims/tests/callouts.mjs [url] : at both sizes, every part's labels must not overlap each other, cover another label's target, sit on a panel or leave the screen.
import {pathToFileURL} from 'node:url'; import path from 'node:path';
import {CHROMIUM, CHROMIUM_ARGS, DIST, playwright} from '../../paths.mjs';
const url = process.argv[2] || pathToFileURL(path.join(DIST, 'apache-demo.html')).href;
const b = await playwright().chromium.launch({executablePath: CHROMIUM, args: CHROMIUM_ARGS}); let bad = 0;
for (const [w, h, touch] of [[1600, 900, false], [1280, 720, false], [390, 844, true]]) {
  const c = await b.newContext({viewport: {width: w, height: h}, hasTouch: touch, isMobile: touch, deviceScaleFactor: touch ? 2 : 1}); const p = await c.newPage();
  await p.goto(`${url}?idle=9999`); await p.waitForFunction(() => window.SIM_SHOWN && LIVE.T > 5.6, null, {timeout: 90000}); await p.evaluate(() => dispatchEvent(new KeyboardEvent('keydown', {key: 'Shift'})));
  for (const k of ['head', 'engines', 'drive', 'cockpit', 'nose', 'tail', 'airframe']) {
    if (touch) await p.locator('button[data-tab=parts]').tap();
    await p.evaluate((s) => document.querySelector(`[data-sys=${s}]`).click(), k);
    const found = new Set();
    // the camera is still moving at 1.6 s, at rest at 4 s: both must be clean
    for (const t of [1600, 1200, 1400]) {
      await p.waitForTimeout(t);
      for (const s of await p.evaluate(() => {
        const R = (e) => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom]; };
        const hit = (a, b, m = 1) => a[0] < b[2] - m && a[2] > b[0] + m && a[1] < b[3] - m && a[3] > b[1] + m;
        const notes = [...document.querySelectorAll('.note')].filter((e) => Number(getComputedStyle(e).opacity) > 0.3).map((e) => [e.textContent.slice(0, 22), R(e)]);
        const dots = [...document.querySelectorAll('#notes circle')].filter((e) => Number(getComputedStyle(e).opacity) > 0.3).map((e) => [+e.getAttribute('cx'), +e.getAttribute('cy')]);
        const panels = [...document.querySelectorAll('.head,.data,.parts,.views,.draw,.ctl,.tour,#help,.tabs,.foot')].filter((e) => e.offsetParent && getComputedStyle(e).display !== 'none').map((e) => [e.className || e.id, R(e)]);
        const o = [];
        notes.forEach(([n, r], i) => {
          notes.slice(i + 1).forEach(([m, q]) => { if (hit(r, q)) o.push(`${n} overlaps ${m}`); });
          for (const [m, q] of panels) if (hit(r, q, 3)) o.push(`${n} on panel ${m}`);
          for (const [x, y] of dots) if (x > r[0] && x < r[2] && y > r[1] && y < r[3]) o.push(`${n} covers a target`);
          if (r[0] < 0 || r[2] > innerWidth || r[1] < 0 || r[3] > innerHeight) o.push(`${n} leaves the screen`);
        });
        return o;
      })) found.add(s);
    }
    if (found.size) bad++; console.log(`${found.size ? 'FAIL' : 'ok  '} ${w}x${h} ${k} ${[...found].slice(0, 3).join('; ')}`);
  }
  await c.close();
}
await b.close(); console.log(bad ? `${bad} FAILED` : 'all clean'); process.exit(bad ? 1 : 0);
