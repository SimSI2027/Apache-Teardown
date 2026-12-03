// node sims/tests/shot.mjs out.png '{"s":1,"cut":1}' '{"t":[5,1.9,0],"az":40,"el":6,"d":20}' [WxH] [flat options]   (several triples with ;;)
import {pathToFileURL} from 'node:url';
import path from 'node:path';
import fs from 'node:fs';
import {CHROMIUM, CHROMIUM_ARGS, DIST, playwright} from '../../paths.mjs';
const [out, ...jobs] = process.argv.slice(2);
const [W, H] = (process.env.SIZE || '1600x900').split('x').map(Number);
const list = jobs.join(' ').split(';;').map((j) => JSON.parse(j));
const {chromium} = playwright();
const b = await chromium.launch({executablePath: CHROMIUM, args: CHROMIUM_ARGS});
const p = await b.newPage({viewport: {width: W, height: H}, deviceScaleFactor: Number(process.env.DPR || 1)});
p.on('console', (m) => ['error', 'warning'].includes(m.type()) && console.error('[page]', m.text().slice(0, 900)));
p.on('pageerror', (e) => console.error('[page error]', e.stack.slice(0, 900)));
await p.goto(pathToFileURL(path.join(DIST, 'apache-lab.html')).href);
await p.waitForFunction(() => window.LAB?.ready, null, {timeout: 90000});
if (process.env.STATS) console.log(JSON.stringify(await p.evaluate(() => LAB.stats)));
fs.mkdirSync(path.dirname(path.resolve(out)), {recursive: true});
for (const [i, j] of list.entries()) {
  await p.evaluate((q) => (q.flat ? LAB.flat(q.v || {}, q.cam, q.flat) : LAB.shot(q.v || {}, q.cam)), j);
  await p.screenshot({path: list.length > 1 ? out.replace(/\.(png|jpg)$/, `_${i}.$1`) : out});
}
await b.close();
