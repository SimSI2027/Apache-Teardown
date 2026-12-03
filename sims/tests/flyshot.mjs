// node sims/tests/flyshot.mjs <dir> [w h] : stills of Fly mode, flown through the page's own controls by keyboard.
import {pathToFileURL} from 'node:url'; import path from 'node:path'; import fs from 'node:fs';
import {DIST} from '../../paths.mjs'; import {launch} from '../../gpu.mjs';
const [dir, w = 1600, h = 900] = process.argv.slice(2); fs.mkdirSync(dir, {recursive: true});
const b = await launch('capture'); const phone = +w < 700;
const c = await b.newContext({viewport: {width: +w, height: +h}, hasTouch: phone, isMobile: phone, deviceScaleFactor: phone ? 2 : 1}); const p = await c.newPage();
p.on('console', (m) => m.type() === 'error' && console.log('ERR', m.text())); p.on('pageerror', (e) => console.log('PAGEERR', e.stack));
await p.goto((process.env.URL_ || pathToFileURL(path.join(DIST, 'apache-demo.html')).href) + '?idle=99'); await p.waitForFunction(() => window.SIM_SHOWN, null, {timeout: 90000});
let i = 0; const shot = async (n) => { await p.screenshot({path: `${dir}/${i++}_${n}.png`}); console.log(n, await p.evaluate(() => LIVE.pilot.s && JSON.stringify({agl: +LIVE.pilot.s.agl.toFixed(1), n: +LIVE.pilot.s.n.toFixed(1), nr: +(LIVE.pilot.s.om / 0.3026).toFixed(0), fps: +LIVE.fps.toFixed(0), tier: LIVE.tier}))); };
await p.waitForTimeout(5600); await p.locator('#fly').click(); await p.waitForTimeout(1200); await shot('settling');
await p.waitForFunction(() => LIVE.flying === 2); await p.waitForTimeout(2500); await shot('pad');
await p.keyboard.press('e'); await p.waitForTimeout(4500); await shot('spool'); await p.waitForTimeout(6500);
await p.keyboard.down('w'); await p.waitForFunction(() => LIVE.pilot.s.agl > 2.2, null, {timeout: 30000}); await p.keyboard.up('w'); await p.waitForTimeout(3000); await shot('hover');
await p.keyboard.down('d'); await p.waitForTimeout(2500); await shot('turn'); await p.keyboard.up('d'); await p.waitForTimeout(800);
await p.evaluate(() => document.querySelector('[data-view=side]').click()); await p.waitForTimeout(3000); await shot('side'); await p.evaluate(() => document.querySelector('[data-view=chase]').click());
await p.keyboard.down('ArrowUp'); await p.waitForTimeout(9000); await shot('forward'); await p.keyboard.up('ArrowUp');
await p.keyboard.press('q'); await p.waitForTimeout(1500); await p.keyboard.down('w'); await p.waitForTimeout(2500); await shot('raw');
await b.close();
