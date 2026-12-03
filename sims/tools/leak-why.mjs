// node sims/tools/leak-why.mjs part[,part..] : for each leaking view, the meshes that show and what the ray there hits (aircraft metres)
import {pathToFileURL} from 'node:url'; import path from 'node:path'; import {execFileSync} from 'node:child_process';
import {DIST, PYTHON} from '../../paths.mjs'; import {launch} from '../../gpu.mjs';
const parts = process.argv[2].split(',');
const b = await launch('test');
const p = await b.newPage({viewport: {width: 1600, height: 900}}); await p.goto(pathToFileURL(path.join(DIST, 'apache-lab.html')).href); await p.waitForFunction(() => window.LAB?.ready);
const O = {s: 0.6, open: {tail: 0.0004}, ph: {rotor: 0.6, tail: 0.5, tailShaft: 0, input: 0, engine: 0, core: 0}};
const V = [[0, 3], [30, 6], [60, 6], [90, 4], [130, 8], [180, 6], [230, 8], [270, 4], [310, 6], [90, 65], [90, -20], [270, -20]];
for (const name of parts) {
  const keys = await p.evaluate((n) => LAB.keys(n), name);
  for (const [az, el] of V) {
    const cam = {t: [7, 1.9, 0], az, el, d: 24, fov: 34, floorClamp: false};
    await p.evaluate(([o, c, f]) => LAB.flat(o, c, {mode: 'mesh', skip: ['blade', 'store'], focus: f}), [O, cam, name]);
    await p.screenshot({path: 'review/tmp/why.png'});
    const o = JSON.parse(execFileSync(PYTHON, ['-I', '-c', `
import json,numpy as np
from PIL import Image
a=np.asarray(Image.open('review/tmp/why.png').convert('RGB')).astype(int)
m=(abs(a[...,1]-200)<4)&(a[...,2]>200); k=(a[...,0]+5)//10; out={}
for j in np.unique(k[m]):
    mm=m&(k==j)
    if mm.sum()<=4: continue
    ys,xs=np.nonzero(mm); o=np.argsort(xs); out[int(j)]=[int(mm.sum()),int(xs[o[len(o)//2]]),int(ys[o[len(o)//2]]),int(xs.min()),int(xs.max())]
print(json.dumps(out))`], {encoding: 'utf8'}));
    for (const [j, [n, x, y, x0, x1]] of Object.entries(o)) {
      await p.evaluate(([o2, c]) => LAB.flat(o2, c, {mode: 'part', skip: ['blade', 'store']}), [O, cam]);
      const h = await p.evaluate(([a, c]) => LAB.pick(a, c, 3), [x, y]);
      console.log(`${name} ${az}/${el} ${n}px ${keys[j - 1]} @${x},${y} [${x0}-${x1}] -> ` + h.map((q) => `${q.node}:${q.key}@${q.p.map((v, i) => (i == 0 ? v + 4.96 : v).toFixed(2)).join(',')}`).join(' | '));
    }
  }
}
await b.close();
