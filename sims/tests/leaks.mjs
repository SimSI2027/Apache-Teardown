// node sims/tests/leaks.mjs : nothing inside may show through a closed skin. Every internal part is drawn behind closed panels and counted, from 10 sides.
import {pathToFileURL} from 'node:url'; import path from 'node:path'; import {execFileSync} from 'node:child_process';
import {DIST, PYTHON} from '../../paths.mjs'; import {launch} from '../../gpu.mjs';
// seen on purpose: the rotor system, what the cockpit glass shows (seats, panels, side walls, and the far inner wall of the tub, hull_tub), the gun, gear steel, and parts that hang outside
// the drawing uses each material's own face culling, as the page does, so a flipped face shows up as a leak
const FINE = /^(hub|arm|damper|link|derot|swash|mast|radar|radome|tailMast|tail|tblade|seat_|panel_|screenWall|sidewall|bulkhead|hull_tub|controls|gun|gear|tailGear|blade|turret|pnvs|optics|canopy|cockpitFront|exh|nac|ngb|eng|roofFit|fittings|stab|wing|belly|lamps|\()/;
const LIM = +(process.env.LEAK_PX || 4);
const b = await launch('test');
const p = await b.newPage({viewport: {width: 1600, height: 900}}); await p.goto(pathToFileURL(path.join(DIST, 'apache-lab.html')).href); await p.waitForFunction(() => window.LAB?.ready);
const names = await p.evaluate(() => LAB.names()); let bad = 0; const all = {};
const V = [[0, 3], [30, 6], [60, 6], [90, 4], [130, 8], [180, 6], [230, 8], [270, 4], [310, 6], [90, 65], [90, -20], [270, -20]];
for (const [az, el] of V) {
  await p.evaluate(([a, e]) => LAB.flat({s: 0.6, open: {tail: 0.0004}, ph: {rotor: 0.6, tail: 0.5, tailShaft: 0, input: 0, engine: 0, core: 0}}, {t: [7, 1.9, 0], az: a, el: e, d: 24, fov: 34, floorClamp: false}, {mode: 'part', skip: ['blade', 'store']}), [az, el]);
  await p.screenshot({path: 'review/tmp/leak.png'});
  const o = JSON.parse(execFileSync(PYTHON, ['-c', `
import sys,json,collections,numpy as np
from PIL import Image
a=np.asarray(Image.open('review/tmp/leak.png').convert('RGB')).astype(int)
i=((a[...,0]/255-.03)*16).round()*16+((a[...,1]/255-.03)*16).round(); m=(a[...,2]>200)&~(a.min(2)>225)
c=collections.Counter(i[m].astype(int).tolist()); print(json.dumps({str(k):v for k,v in c.items()}))`], {encoding: 'utf8'}));
  for (const [k, v] of Object.entries(o)) { const n = names[k - 1]; if (!n || FINE.test(n) || v <= LIM) continue; all[n] = Math.max(all[n] || 0, v); (all[n + '@'] ??= []).push(`${az}/${el}:${v}`); }
}
await b.close();
for (const n of Object.keys(all).filter((k) => !k.endsWith('@')).sort((a, c) => all[c] - all[a])) { bad++; console.log(`leak ${n} ${all[n]} px  (${all[n + '@'].slice(0, 5).join(' ')})`); }
console.log(bad ? `${bad} parts show` : 'nothing shows through'); process.exit(bad ? 1 : 0);
