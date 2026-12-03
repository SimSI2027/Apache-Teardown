// node sims/tests/parts.mjs <out.png> : from the cutaway drawing's viewpoint, how many pixels each part covers (exterior skin first).
import {pathToFileURL} from 'node:url'; import path from 'node:path'; import {execFileSync} from 'node:child_process';
import {CHROMIUM, CHROMIUM_ARGS, DIST, PYTHON, playwright} from '../../paths.mjs';
const out = process.argv[2];
const b = await playwright().chromium.launch({executablePath: CHROMIUM, args: CHROMIUM_ARGS});
const p = await b.newPage({viewport: {width: 1600, height: 900}}); await p.goto(pathToFileURL(path.join(DIST, 'apache-lab.html')).href); await p.waitForFunction(() => window.LAB?.ready);
await p.evaluate(() => LAB.flat({s: 1, cut: 1, ph: {rotor: Math.PI / 4, tail: 0.5, tailShaft: 0, input: 0, engine: 0, core: 0}}, {t: [6, 1.9, 0], az: 56, el: 24, d: 44, fov: 20}, {mode: 'part', skip: ['blade', 'store', 'glass']}));
await p.screenshot({path: out});
const names = await p.evaluate(() => LAB.names());
await b.close();
console.log(execFileSync(PYTHON, ['-c', `
import sys,json,collections,numpy as np
from PIL import Image
a=np.asarray(Image.open(sys.argv[1]).convert('RGB')).astype(int); n=json.load(sys.stdin)
i=((a[...,0]/255-.03)*16).round()*16+((a[...,1]/255-.03)*16).round(); inn=a[...,2]>200; ok=(a[...,2]>200)|(a[...,2]<60); ok&=~((a.min(2)>225))
for lab,m in (('OUT',ok&~inn),('IN',ok&inn)):
    c=collections.Counter(i[m].astype(int).tolist()); print(lab,int(m.sum()),' '.join(f'{n[k-1] if 0<k<=len(n) else k}:{v}' for k,v in c.most_common(34)))
`, out], {input: JSON.stringify(names), encoding: 'utf8'}));
