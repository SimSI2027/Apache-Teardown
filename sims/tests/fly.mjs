// node sims/tests/fly.mjs [url] : the flight script flown through the page's own controls, at 1600x900 (mouse, keys, gamepad) and 390x844 (touch),
// on the integrated GPU. Checks the state, the panels and the frame rate. Exit code 1 on any failure.
import {pathToFileURL} from 'node:url'; import path from 'node:path';
import {DIST} from '../../paths.mjs'; import {launch, localPage, sizes} from '../../gpu.mjs';
const url = process.argv[2] || (await localPage());
const b = await launch('test'); let bad = 0; const KT = 0.514444;
const ok = (n, c, x = '') => { if (!c) bad++; console.log(`${c ? 'ok  ' : 'FAIL'} ${n} ${x}`); };
for (const [w, h, touch] of sizes([[1600, 900, false], [390, 844, true]])) {
  console.log(`--- ${w}x${h}`);
  const ctx = await b.newContext({viewport: {width: w, height: h}, hasTouch: touch, isMobile: touch, deviceScaleFactor: touch ? 2 : 1});
  const p = await ctx.newPage(); const errs = []; p.on('console', (m) => m.type() === 'error' && errs.push(m.text())); p.on('pageerror', (e) => errs.push(e.message));
  await p.goto(`${url}?idle=60`); await p.waitForFunction(() => window.SIM_SHOWN, null, {timeout: 90000}); await p.waitForTimeout(5400);
  const cdp = await ctx.newCDPSession(p);
  const st = () => p.evaluate(() => { const s = LIVE.pilot.s; return {agl: s.agl, n: s.n, e: s.e, vn: s.vn, ve: s.ve, vh: s.vh, va: s.va, nr: s.om / 30.264, psi: s.psi, ground: s.ground, coll: s.coll, torque: s.torque, warn: s.warn, stop: s.stop, t: s.t}; });
  const until = (f, ms = 30000) => p.waitForFunction(f, null, {timeout: ms, polling: 30}).then(() => true, () => false);
  // press and hold a control at a fraction of its box
  const down = async (sel, fx, fy) => { const r = await p.locator(sel).boundingBox(); const x = r.x + r.width * fx; const y = r.y + r.height * fy; if (touch) await cdp.send('Input.dispatchTouchEvent', {type: 'touchStart', touchPoints: [{x, y}]}); else { await p.mouse.move(x, y); await p.mouse.down(); } };
  const up = async () => { if (touch) await cdp.send('Input.dispatchTouchEvent', {type: 'touchEnd', touchPoints: []}); else await p.mouse.up(); };
  const press = async (sel) => { const l = p.locator(sel); if (touch) await l.tap(); else await l.click(); };
  const hold = async (sel) => { await down(sel, 0.5, 0.5); await p.waitForTimeout(1150); await up(); }; // the guarded buttons, in the air
  await press('#fly'); ok('Fly button settles the aircraft on the pad', await until(() => LIVE.flying === 2));
  const t0 = Date.now(); await press('#f-power'); ok('engines spin the rotor up', await until(() => LIVE.pilot.s.om / 30.264 > 0.99), `${((Date.now() - t0) / 1000).toFixed(1)} s`); await p.waitForTimeout(1500);
  ok('still on its wheels', (await st()).ground === 1);
  await down('#lever', 0.5, 0.03); ok('lever up: lifts off', await until(() => LIVE.pilot.s.agl > 2.3)); await up(); await p.waitForTimeout(4000);
  let lo = 99; let hi = 0; let far = 0; const h0 = await st(); for (let i = 0; i < 30; i++) { await p.waitForTimeout(500); const s = await st(); lo = Math.min(lo, s.agl); hi = Math.max(hi, s.agl); far = Math.max(far, Math.hypot(s.n - h0.n, s.e - h0.e)); }
  ok('holds a 10 ft hover for 15 s, hands off', lo > 2 && hi < 4.6 && far < 1.5, `${(lo / 0.3048).toFixed(1)} to ${(hi / 0.3048).toFixed(1)} ft, ${far.toFixed(2)} m away`);
  ok('the panels agree with the model', await p.evaluate(() => { const s = LIVE.pilot.s; return document.querySelector('#f-coll').textContent === `${Math.round(s.coll)}%` && Math.abs(parseInt(document.querySelector('#f-alt').textContent, 10) - s.agl / 0.3048) < 1.2 && Math.abs(Number(document.querySelector('#rpm').textContent) - s.om * 9.5493) < 1.5; }));
  await p.evaluate(() => { let a = LIVE.pilot.s.psi; window.TURN = 0; window.TI = setInterval(() => { const q = LIVE.pilot.s.psi; TURN += Math.atan2(Math.sin(q - a), Math.cos(q - a)); a = q; }, 30); });
  await down('#pedals', 0.97, 0.5); const turned = await until(() => TURN > 6.1, 25000); await up(); await p.waitForTimeout(1500); const s1 = await st(); ok('right pedal: a 360° turn on the spot', turned && Math.hypot(s1.n - h0.n, s1.e - h0.e) < 3, `${await p.evaluate(() => (TURN * 57.3).toFixed(0))}°, ${Math.hypot(s1.n - h0.n, s1.e - h0.e).toFixed(1)} m away`);
  await down('#lever', 0.5, 0.03); await until(() => LIVE.pilot.s.agl > 12); await up();
  await down('#cyc', 0.5, 0.02); const fast = await until(() => LIVE.pilot.s.va > 60 * 0.514444, 45000);
  const fps = await p.evaluate(() => new Promise((r) => { let k = 0; const t = performance.now(); const f = () => { k++; if (performance.now() - t > 5000) r(((k - 1) * 1000) / (performance.now() - t)); else requestAnimationFrame(f); }; requestAnimationFrame(f); }));
  const s2 = await st(); await up(); ok('stick forward: 60 kt', fast && s2.agl > 5, `${(s2.va / KT).toFixed(0)} kt at ${(s2.agl / 0.3048).toFixed(0)} ft`);
  const tier = await p.evaluate(() => LIVE.tier); ok('at least 45 fps while flying, automatic quality', fps >= 45, `${fps.toFixed(0)} fps on step ${tier}`);
  ok('let go: slows to a hover by itself', await until(() => Math.hypot(LIVE.pilot.s.vn, LIVE.pilot.s.ve) < 1, 45000)); await p.waitForTimeout(3000);
  await down('#lever', 0.5, 0.97); const onG = await until(() => LIVE.pilot.s.ground && LIVE.pilot.s.light > 0.9, 60000); await p.waitForTimeout(2500); await up(); const s3 = await st(); ok('lever down: lands', onG && s3.ground && !s3.warn && !s3.stop, s3.warn || s3.stop);
  if (touch) { await press('[data-tab=view]'); await press('[data-view=side]'); await press('[data-tab=data]'); await p.waitForTimeout(300); ok('views and drivetrain drawing one tap away', await p.locator('#draw').isVisible()); await press('[data-tab=stick]'); } else {
    await press('[data-view=front]'); await p.waitForTimeout(300); await press('[data-view=chase]');
    await hold('#f-reset'); await p.waitForTimeout(400); const r = await st(); ok('back to the pad', Math.hypot(r.n, r.e) < 0.5 && r.ground === 1 && r.nr > 0.95);
    await p.keyboard.down('w'); ok('keyboard W lifts off', await until(() => LIVE.pilot.s.agl > 2)); await p.keyboard.up('w'); await p.keyboard.down('a'); await p.waitForTimeout(1500); ok('keyboard A turns left', await p.evaluate(() => LIVE.pilot.s.r < -0.1)); await p.keyboard.up('a');
    await p.keyboard.down('ArrowRight'); await p.waitForTimeout(2500); ok('arrow right slides right', await p.evaluate(() => { const s = LIVE.pilot.s; return -s.vn * Math.sin(s.psi) + s.ve * Math.cos(s.psi) > 1; })); await p.keyboard.up('ArrowRight'); await p.waitForTimeout(2500);
    await p.evaluate(() => { window.GP = {connected: true, mapping: 'standard', axes: [0, -1, 0, 0], buttons: [{pressed: false}]}; navigator.getGamepads = () => [GP]; }); const a0 = (await st()).agl; await p.waitForTimeout(2500); const a1 = (await st()).agl; ok('gamepad left stick up climbs', a1 > a0 + 1.5, `${(a1 - a0).toFixed(1)} m`); await p.evaluate(() => { navigator.getGamepads = () => []; });
    await p.keyboard.press('q'); await p.keyboard.press('q'); await p.waitForTimeout(9000); const z = await st(); ok('Raw: hands off, it wanders away', Math.hypot(z.vn, z.ve) > 1 || !!z.stop, `${Math.hypot(z.vn, z.ve).toFixed(1)} m/s ${z.stop}`);
    for (let i = 0; i < 30 && !(await st()).stop; i++) { await p.keyboard.down('ArrowRight'); await p.waitForTimeout(500); } await p.keyboard.up('ArrowRight'); ok('past the limits: a warning and a way back, no crash', (await p.locator('#f-warn').isVisible()) && (await p.locator('#f-again').isVisible()), (await st()).stop);
    await press('#f-again'); await p.waitForTimeout(400); ok('reset works', (await st()).ground === 1 && !(await st()).stop);
  }
  // engines off in the air, and the vortex ring, from a set moment of flight
  await p.evaluate(() => { if (window.GP) GP.axes = [0, 0, 0, 0]; }); await press('#f-assist'); await p.evaluate(() => LIVE.pilot.put({agl: 150, vn: 36, coll: 48, collL: 48})); await hold('#f-power');
  ok('engines off in the air: the page says what Assist does', await until(() => /Assist glides/.test(document.querySelector('#f-note').textContent) && !document.querySelector('#f-note').hidden, 4000));
  ok('low rotor speed turns red, with a warning', await until(() => document.querySelector('#f-nr').classList.contains('over') && /Low rotor/.test(document.querySelector('#f-warn b').textContent), 30000));
  const down1 = await until(() => LIVE.pilot.s.ground && Math.hypot(LIVE.pilot.s.vn, LIVE.pilot.s.ve) < 0.3, 60000); const g = await st(); ok('autorotation to touchdown, hands off', down1 && !g.stop && !g.warn, g.stop || g.warn || `${await p.evaluate(() => LIVE.pilot.s.hit.toFixed(2))} m/s`);
  await p.evaluate(() => LIVE.pilot.put({agl: 220})); await down('#lever', 0.5, 0.97); const ring = await until(() => /Vortex ring/.test(document.querySelector('#f-warn b').textContent) && !document.querySelector('#f-warn').hidden, 20000); await up();
  await down('#cyc', 0.5, 0.02); const out = await until(() => LIVE.pilot.s.vrs < 0.1 && LIVE.pilot.s.vh > -3 && document.querySelector('#f-warn').hidden, 30000); await up(); ok('vortex ring: a warning, and forward cyclic flies out of it', ring && out, `${(await st()).agl.toFixed(0)} m left`);
  await hold('#f-reset'); await p.waitForTimeout(300); ok('held: back to the pad from the air', (await st()).ground === 1);
  await press('#fly'); await p.waitForTimeout(3600); ok('back to the study', await p.evaluate(() => LIVE.flying === 0 && LIVE.s > 0.98 && !document.body.classList.contains('fly')));
  ok('no console errors', errs.length === 0, errs.slice(0, 3).join(' | ').slice(0, 300)); await ctx.close();
}
await b.close(); console.log(bad ? `${bad} FAILED` : 'all passed'); process.exit(bad ? 1 : 0);
