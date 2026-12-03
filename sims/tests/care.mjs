// node sims/tests/care.mjs [url] : the page takes care of its visitor. The tour keeps away, no key sticks, no single tap stops the engines in the air, and a browser without 3D gets an explanation.
import {launch, localPage} from '../../gpu.mjs';
const url = process.argv[2] || (await localPage());
const b = await launch('test'); let bad = 0;
const ok = (n, c, x = '') => { if (!c) bad++; console.log(`${c ? 'ok  ' : 'FAIL'} ${n} ${x}`); };
const open = async (q = 'idle=2', o = {}, init) => { const c = await b.newContext({viewport: {width: 1600, height: 900}, ...o}); const p = await c.newPage(); if (init) await p.addInitScript(init); await p.goto(`${url}?tier=3&${q}`); return p; };
const shown = (p) => p.waitForFunction(() => window.SIM_SHOWN, null, {timeout: 90000});
const tour = (p) => p.evaluate(() => LIVE.tour);
{ // the tour never takes over while a card, the setup panel or an input is in use, in Fly mode, or too soon after an input
  const p = await open(); await shown(p); await p.keyboard.press('Shift');
  const quiet = async (n, ms = 3600) => { await p.waitForTimeout(ms); ok(`tour stays away: ${n}`, !(await tour(p))); };
  await p.click('#help'); await quiet('Controls card open'); ok('tour stays away: card still open', await p.isVisible('#keys'));
  await p.click('#su-open'); await quiet('setup panel open'); await p.click('#su-close');
  await p.focus('#s'); await quiet('a slider has the focus'); await p.evaluate(() => document.activeElement.blur());
  await p.mouse.move(700, 400); for (let i = 0; i < 8; i++) { await p.mouse.move(700 + i * 5, 400); await p.waitForTimeout(400); } ok('tour stays away: the mouse is moving', !(await tour(p)));
  await p.waitForFunction(() => LIVE.tour, null, {timeout: 6000}).then(() => ok('then it starts after the quiet time', true), () => ok('then it starts after the quiet time', false));
  await p.mouse.click(800, 450); await p.click('#fly'); await p.waitForFunction(() => LIVE.flying === 2, null, {timeout: 20000}); await quiet('Fly mode, engines off', 5000); ok('still in Fly mode', (await p.evaluate(() => LIVE.flying)) === 2);
  // a key let go while Ctrl is down must not stick
  await p.evaluate(() => LIVE.pilot.put({agl: 20})); await p.waitForTimeout(300);
  await p.keyboard.down('w'); await p.waitForTimeout(300); await p.keyboard.down('Control'); await p.keyboard.up('w'); await p.keyboard.up('Control'); await p.waitForTimeout(1600);
  const h0 = await p.evaluate(() => LIVE.pilot.s.h); await p.waitForTimeout(4000); const h1 = await p.evaluate(() => LIVE.pilot.s.h); ok('W then Ctrl: nothing sticks', Math.abs(h1 - h0) < 0.8, `${(h1 - h0).toFixed(2)} m in 4 s`);
  // the keys go by their place: a Russian layout sends another letter
  await p.evaluate(() => dispatchEvent(new KeyboardEvent('keydown', {key: 'ц', code: 'KeyW', bubbles: true}))); await p.waitForTimeout(1500); const c1 = await p.evaluate(() => LIVE.pilot.c.climb || LIVE.pilot.s.vh); await p.evaluate(() => dispatchEvent(new KeyboardEvent('keyup', {key: 'ц', code: 'KeyW', bubbles: true}))); ok('keys work by place, not by letter', c1 > 0.2, c1.toFixed(2));
  // engines and the way back to the pad, in the air
  const on = () => p.evaluate(() => LIVE.pilot.c.power); const agl = () => p.evaluate(() => LIVE.pilot.s.agl);
  await p.evaluate(() => LIVE.pilot.put({agl: 60})); await p.waitForTimeout(200);
  await p.keyboard.press('e'); await p.waitForTimeout(300); ok('one tap of E in the air: engines keep running', (await on()) === 1, await p.textContent('#f-note'));
  await p.click('#f-power'); await p.waitForTimeout(300); ok('one click on Stop engines in the air: they keep running', (await on()) === 1);
  await p.keyboard.press('r'); await p.click('#f-reset'); await p.waitForTimeout(200); ok('one tap of R or Back to the pad in the air: still flying', (await agl()) > 30, `${(await agl()).toFixed(0)} m`);
  await p.keyboard.down('e'); await p.waitForTimeout(1100); await p.keyboard.up('e'); ok('holding E stops them', (await on()) === 0);
  await p.keyboard.press('e'); await p.waitForTimeout(100); ok('a tap starts them again', (await on()) === 1);
  const r = await p.locator('#f-power').boundingBox(); await p.mouse.move(r.x + 20, r.y + 10); await p.mouse.down(); await p.waitForTimeout(1100); await p.mouse.up(); await p.waitForTimeout(100); ok('holding the button stops them, and letting go does not start them again', (await on()) === 0);
  await p.evaluate(() => LIVE.pilot.put({agl: 60})); await p.focus('#f-power'); await p.keyboard.press('Enter'); await p.waitForTimeout(150); const one = await on(); await p.keyboard.press('Enter'); await p.waitForTimeout(150); ok('with the keyboard: a second press confirms', one === 1 && (await on()) === 0);
  await p.evaluate(() => LIVE.pilot.reset()); await p.waitForTimeout(300); await p.evaluate(() => { LIVE.pilot.c.power || LIVE.pilot.power(); }); await p.click('#f-power'); ok('on the ground one click is enough', (await on()) === 0);
  await p.context().close();
}
{ // the first flight: four steps that follow the aircraft, flown with real keys, remembered, and there again when asked for
  const p = await open('idle=999'); await shown(p); const say = () => p.textContent('#g-txt'); const at = () => p.evaluate(() => LIVE.pilot.guide.at); const wait = (f, ms = 40000) => p.waitForFunction(f, null, {timeout: ms}).then(() => true, () => false);
  await p.click('#fly'); await p.waitForFunction(() => LIVE.flying === 2, null, {timeout: 20000}); await p.waitForTimeout(300); ok('first flight: it starts with the engines', (await p.isVisible('#guide')) && (await at()) === 0, await say());
  await p.keyboard.press('e'); ok('first flight: then the lift', await wait(() => LIVE.pilot.guide.at === 1), await say());
  await p.keyboard.down('w'); ok('first flight: then the hover', await wait(() => LIVE.pilot.guide.at === 2), await say()); await p.waitForTimeout(600); await p.keyboard.up('w');
  ok('first flight: a steady hover leads to the landing', await wait(() => LIVE.pilot.guide.at === 3), await say());
  await p.keyboard.down('s'); ok('first flight: landed', await wait(() => LIVE.pilot.guide.at === 4), await say()); await p.keyboard.up('s'); await p.waitForTimeout(8000); ok('first flight: it goes away by itself', !(await p.isVisible('#guide')));
  await p.reload(); await shown(p); await p.keyboard.press('Shift'); await p.click('#fly'); await p.waitForFunction(() => LIVE.flying === 2, null, {timeout: 20000}); await p.waitForTimeout(400); ok('first flight: remembered after a reload', !(await p.isVisible('#guide')), await p.textContent('#f-note'));
  await p.click('#help'); await p.click('#g-again'); await p.waitForTimeout(300); ok('first flight: the Controls card brings it back', await p.isVisible('#guide')); await p.click('#g-skip'); await p.waitForTimeout(300); ok('first flight: skipped', !(await p.isVisible('#guide')));
  // the trim, and the help modes
  await p.evaluate(() => LIVE.pilot.put({agl: 60, vn: 20})); await p.keyboard.down('ArrowUp'); await p.waitForTimeout(900); await p.keyboard.press('t'); await p.keyboard.up('ArrowUp'); await p.waitForTimeout(900); const lon = await p.evaluate(() => LIVE.pilot.c.lon); await p.keyboard.press('t'); await p.waitForTimeout(400); ok('T holds the stick where it was, T again lets it go', lon > 0.6 && (await p.evaluate(() => LIVE.pilot.c.lon)) === 0, lon.toFixed(2));
  const modes = []; for (let i = 0; i < 4; i++) { modes.push(await p.evaluate(() => (LIVE.pilot.c.assist ? 'Assist' : LIVE.pilot.c.damp ? 'Damped' : 'Raw'))); await p.keyboard.press('q'); } ok('Q goes through the three modes', modes.join() === 'Assist,Damped,Raw,Assist', modes.join(' '));
  await p.evaluate(() => LIVE.pilot.put({agl: 60, n: 400, psi: 0})); await p.waitForTimeout(500); ok('the way back to the pad', /^400 m$|^4[01]0 m$/.test(await p.textContent('#f-pad')) && /rotate\(-?1[78]\d\)/.test(await p.getAttribute('#f-way', 'transform')), `${await p.textContent('#f-pad')} ${await p.getAttribute('#f-way', 'transform')}`);
  // the setup panel keeps the focus
  await p.click('#help'); await p.click('#su-open'); let out = 0; for (let i = 0; i < 60; i++) { await p.keyboard.press(i < 50 ? 'Tab' : 'Shift+Tab'); if (!(await p.evaluate(() => !!document.activeElement.closest('#setup')))) out++; } ok('Tab stays in the setup panel', out === 0, `${out} times out`);
  await p.context().close();
}
{ // reduced motion: no fly-in, no tour by itself
  const p = await open('idle=2', {reducedMotion: 'reduce'}); await shown(p); const x = await p.evaluate(() => LIVE.st.craft.root.position.x); await p.waitForTimeout(8000); ok('reduced motion: no fly-in and no tour', Math.abs(x - (await p.evaluate(() => LIVE.st.craft.root.position.x))) < 0.05 && !(await tour(p))); await p.context().close();
}
{ // the browser drops the graphics and gives them back: the picture is the same afterwards
  const p = await open('idle=999', {reducedMotion: 'reduce'}); await shown(p); await p.keyboard.press('Shift'); await p.waitForTimeout(3000);
  const mean = async () => p.evaluate(async () => { await new Promise((r) => requestAnimationFrame(r)); const c = document.createElement('canvas'); c.width = 160; c.height = 90; const g = c.getContext('2d'); g.drawImage(document.querySelector('#gl'), 0, 0, 160, 90); const d = g.getImageData(50, 20, 60, 50).data; let s = 0; for (let i = 0; i < d.length; i += 4) s += d[i]; return s / (d.length / 4); });
  const a = await mean(); await p.evaluate(() => { const e = LIVE.st.renderer.getContext().getExtension('WEBGL_lose_context'); window.LC = e; e.loseContext(); }); await p.waitForTimeout(800); await p.evaluate(() => LC.restoreContext()); await p.waitForTimeout(4000); const z = await mean(); ok('lost and restored graphics: the same picture', Math.abs(a - z) < 4, `${a.toFixed(1)} and ${z.toFixed(1)}`); await p.context().close();
}
{ // Isolate and Alone show everything the labels point at
  const p = await open('idle=999'); await shown(p); await p.keyboard.press('Shift'); await p.click('[data-sys=engines]');
  for (const m of ['ghost', 'hide']) { await p.click(`[data-mode=${m}]`); await p.waitForTimeout(700); const o = await p.evaluate(() => ['coreP', 'pturbP', 'engAP', 'ngbP'].filter((n) => { const q = LIVE.st.craft.byName[n]; return !q || !q.g.visible || q.g.children.some((c) => !c.visible || c.material === LIVE.st.craft.ghost); })); ok(`engines, ${m}: compressor and turbine wheels are there`, o.length === 0, o.join()); }
  await p.context().close();
}
{ // no WebGL: an explanation and a picture, not an endless loading screen
  const p = await open('idle=999', {}, () => { const f = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function g(t, ...a) { return /webgl/.test(t) ? null : f.call(this, t, ...a); }; });
  await p.waitForFunction(() => window.SIM_FAIL, null, {timeout: 20000}).catch(() => {}); await p.waitForTimeout(400);
  const t = await p.textContent('#load'); const pic = await p.evaluate(() => document.querySelector('#load img')?.naturalWidth || 0); ok('without WebGL the page says so', /WebGL/.test(t) && pic > 0, `picture ${pic} px`);
  await p.context().close();
}
{ const r = await (await b.newContext()).request.get(new URL('app/licences.txt', url).href); const t = r.ok() ? await r.text() : ''; ok('licence texts ship with the page', /three\.js/.test(t) && /Open Font License|OFL/i.test(t) && /MIT/i.test(t), `${t.length} characters`); }
await b.close(); console.log(bad ? `${bad} FAILED` : 'all passed'); process.exit(bad ? 1 : 0);
