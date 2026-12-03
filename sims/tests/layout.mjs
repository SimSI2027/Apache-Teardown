// node sims/tests/layout.mjs [url] [WxH ...] : from 360 to 2560 px, no panel may cover the aircraft, another panel or leave the screen, and the Controls card is never cut off.
// Pictures go to review/layout/. SHOTS=0 skips them.
import fs from 'node:fs';
import {launch, localPage, sizes} from '../../gpu.mjs';
const args = process.argv.slice(2); const url = args.find((a) => /^http/.test(a)) || (await localPage());
const SIZES = args.filter((a) => /^\d+x\d+$/.test(a)).map((a) => a.split('x').map(Number));
const ALL = [[360, 640], [390, 844], [430, 932], [640, 360], [667, 375], [844, 390], [932, 430], [768, 1024], [820, 1180], [1024, 768], [1180, 820], [1280, 600], [1280, 720], [1366, 641], [1440, 900], [1600, 900], [1920, 1080], [2560, 1440]];
const b = await launch('test'); let bad = 0; const dir = 'review/layout'; fs.mkdirSync(dir, {recursive: true});
for (const [w, h] of sizes(SIZES.length ? SIZES : ALL)) {
  const touch = Math.min(w, h) < 900 && w < 1200;
  const c = await b.newContext({viewport: {width: w, height: h}, hasTouch: touch, isMobile: touch}); const p = await c.newPage();
  await p.goto(`${url}?idle=9999&tier=3`); await p.waitForFunction(() => window.SIM_SHOWN, null, {timeout: 90000}); await p.evaluate(() => dispatchEvent(new KeyboardEvent('keydown', {key: 'Shift'})));
  const found = []; const lay = await p.evaluate(() => LIVE.lay);
  const look = async (name, {craft = true, shot = true} = {}) => {
    const o = await p.evaluate((withCraft) => {
      const seen = (e) => { const s = getComputedStyle(e); return e.offsetParent !== null && s.display !== 'none' && s.visibility !== 'hidden'; };
      const R = (e) => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom]; };
      const hit = (a, q, m = 2) => a[0] < q[2] - m && a[2] > q[0] + m && a[1] < q[3] - m && a[3] > q[1] + m;
      // what takes up room: every button, slider, number and label on its own, grouped by panel
      const groups = ['.head', '.tour', '.data', '.parts', '.views', '.draw', '.ctl', '.tabs', '.foot', '#help', '.fdata', '.fbtn', '.lever', '.sticks', '.chal', '.frun', '.fwarn', '.fnote', '.guide'].map((q) => [q, document.querySelector(q)]).filter(([, e]) => e && seen(e));
      const leaf = (e) => { const t = [...e.querySelectorAll('button,input,h1,b,dt,dd,p,span,canvas,svg,label')].filter((x) => seen(x) && x.getBoundingClientRect().width > 0 && !x.closest('#keys')); return (t.length ? t : [e]).map(R); };
      const clip = (e) => { const s = getComputedStyle(e); return /auto|scroll/.test(s.overflowY) ? R(e) : null; };
      const bs = groups.map(([q, e]) => { const c0 = clip(e); return [q, leaf(e).map((r) => (c0 ? [Math.max(r[0], c0[0]), Math.max(r[1], c0[1]), Math.min(r[2], c0[2]), Math.min(r[3], c0[3])] : r)).filter((r) => r[2] > r[0] && r[3] > r[1])]; });
      const out = [];
      bs.forEach(([n, a], i) => { for (const [m, q] of bs.slice(i + 1)) if (a.some((x) => q.some((y) => hit(x, y)))) out.push(`${n} over ${m}`); if (a.some((x) => x[0] < -1 || x[1] < -1 || x[2] > innerWidth + 1 || x[3] > innerHeight + 1)) out.push(`${n} leaves the screen`); });
      if (withCraft) { const k = LIVE.box(); for (const [n, a] of bs) if (a.some((x) => hit(k, x, 4))) out.push(`${n} covers the aircraft`); const fill = Math.max((k[2] - k[0]) / innerWidth, (k[3] - k[1]) / innerHeight); if (fill < 0.2) out.push(`aircraft fills only ${fill.toFixed(2)}`); }
      for (const e of document.querySelectorAll('button')) if (seen(e) && e.scrollWidth > e.clientWidth + 1) out.push(`"${e.textContent.slice(0, 18)}" is cut off`);
      if (document.documentElement.scrollWidth > innerWidth) out.push('sideways overflow');
      return out;
    }, craft);
    for (const x of o) found.push(`${name}: ${x}`);
    if (shot && process.env.SHOTS !== '0') await p.screenshot({path: `${dir}/${w}x${h}_${name}.png`});
  };
  const click = (q) => p.evaluate((s) => document.querySelector(s).click(), q);
  const small = lay !== 'wide';
  await p.waitForFunction(() => LIVE.T > 6.5, null, {timeout: 60000});
  for (const v of ['hero', 'side', 'front', 'top', 'rear']) { await click(`[data-view=${v}]`); await p.waitForTimeout(2600); await look(`view-${v}`, {shot: v === 'hero' || v === 'side'}); }
  await click('[data-view=hero]'); await p.waitForTimeout(1800);
  if (small) for (const t of ['run', 'view', 'data', 'parts']) { await click(`[data-tab=${t}]`); await p.waitForTimeout(1700); await look(`tab-${t}`, {craft: true, shot: t !== 'view'}); }
  await click('[data-sys=engines]'); await p.waitForTimeout(400); await look('part', {craft: false, shot: false}); await click('[data-sys=engines]');
  const card = async (name) => {
    await click('#help'); await p.waitForTimeout(150);
    const o = await p.evaluate(() => { const e = document.querySelector('#keys'); const r = e.getBoundingClientRect(); const out = []; if (r.left < 0 || r.top < 0 || r.right > innerWidth + 1 || r.bottom > innerHeight + 1) out.push('card cut off'); e.scrollTop = 1e6; const l = e.querySelector('.more').getBoundingClientRect(); if (l.bottom > r.bottom + 1) out.push('card end cannot be reached'); if (e.scrollWidth > e.clientWidth + 1) out.push('card cut off sideways'); e.scrollTop = 0; return out; });
    for (const x of o) found.push(`${name}: ${x}`); if (process.env.SHOTS !== '0') await p.screenshot({path: `${dir}/${w}x${h}_${name}.png`}); await click('#help');
  };
  await card('card');
  await click('#fly'); await p.waitForFunction(() => LIVE.flying === 2, null, {timeout: 20000}); await p.waitForTimeout(2600); await look('fly');
  if (small) for (const t of ['view', 'data', 'stick']) { await click(`[data-tab=${t}]`); await p.waitForTimeout(1600); await look(`fly-${t}`, {craft: t === 'stick', shot: t !== 'stick'}); }
  await card('fly-card');
  await p.evaluate(() => LIVE.pilot.challenge('hover')); await p.waitForTimeout(2600); await look('fly-run');
  if (found.length) bad++; console.log(`${found.length ? 'FAIL' : 'ok  '} ${w}x${h} (${lay}) ${[...new Set(found)].slice(0, 14).join('; ')}`);
  await c.close();
}
await b.close(); console.log(bad ? `${bad} sizes FAILED` : 'all sizes clean'); process.exit(bad ? 1 : 0);
