// node sims/tools/leak-px.mjs part az el : every leaking pixel of a part in that view with the first two ray hits
import {pathToFileURL} from 'node:url'; import path from 'node:path'; import {execFileSync} from 'node:child_process';
import {DIST, PYTHON} from '../../paths.mjs'; import {launch} from '../../gpu.mjs';
const [name, az, el] = [process.argv[2], +process.argv[3], +process.argv[4]];
const b = await launch('test');
const p = await b.newPage({viewport: {width: 1600, height: 900}}); await p.goto(pathToFileURL(path.join(DIST, 'apache-lab.html')).href); await p.waitForFunction(() => window.LAB?.ready);
const O = {s: 0.6, open: {tail: 0.0004}, ph: {rotor: 0.6, tail: 0.5, tailShaft: 0, input: 0, engine: 0, core: 0}};
const cam = {t: [7, 1.9, 0], az, el, d: 24, fov: 34, floorClamp: false};
await p.evaluate(([o, c, f]) => LAB.flat(o, c, {mode: 'mesh', skip: ['blade', 'store'], focus: f}), [O, cam, name]); await p.screenshot({path: 'review/tmp/px.png'});
const pts = JSON.parse(execFileSync(PYTHON, ['-I', '-c', `
import json,numpy as np
from PIL import Image
a=np.asarray(Image.open('review/tmp/px.png').convert('RGB')).astype(int)
m=(abs(a[...,1]-200)<4)&(a[...,2]>200); ys,xs=np.nonzero(m); print(json.dumps([[int(x),int(y)] for x,y in zip(xs,ys)]))`], {encoding: 'utf8'}));
await p.evaluate(([o, c]) => LAB.flat(o, c, {mode: 'part', skip: ['blade', 'store']}), [O, cam]);
for (const [x, y] of pts) { const h = await p.evaluate(([a, c]) => LAB.pick(a, c, 3), [x, y]); console.log(x, y, h.map((q) => `${q.node}:${q.key}@${(q.p[0] + 4.96).toFixed(2)},${q.p[1].toFixed(2)},${q.p[2].toFixed(2)}`).join(' | ')); }
await b.close();
