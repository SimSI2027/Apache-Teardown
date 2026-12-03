// node sims/tools/zoom.mjs part az el tx ty tz d out : zoomed normal + mesh-focus renders side by side
import {pathToFileURL} from 'node:url'; import path from 'node:path'; import {execFileSync} from 'node:child_process';
import {DIST, PYTHON} from '../../paths.mjs'; import {launch} from '../../gpu.mjs';
const [name, az, el, tx, ty, tz, d, out] = [process.argv[2], +process.argv[3], +process.argv[4], +process.argv[5], +process.argv[6], +process.argv[7], +process.argv[8], process.argv[9]];
const b = await launch('test');
const p = await b.newPage({viewport: {width: 1000, height: 700}}); await p.goto(pathToFileURL(path.join(DIST, 'apache-lab.html')).href); await p.waitForFunction(() => window.LAB?.ready);
const O = {s: 0.6, open: {tail: 0.0004}, ph: {rotor: 0.6, tail: 0.5, tailShaft: 0, input: 0, engine: 0, core: 0}};
const cam = {t: [tx, ty, tz], az, el, d, fov: 34, floorClamp: false};
await p.evaluate(([o, c]) => LAB.shot(o, c), [O, cam]); await p.screenshot({path: 'review/tmp/z1.png'});
await p.evaluate(([o, c, f]) => LAB.flat(o, c, {mode: 'mesh', skip: ['blade', 'store'], focus: f}), [O, cam, name]); await p.screenshot({path: 'review/tmp/z2.png'});
execFileSync(PYTHON, ['-I', '-c', `
from PIL import Image
a=Image.open('review/tmp/z1.png');b=Image.open('review/tmp/z2.png');s=Image.new('RGB',(2000,700));s.paste(a,(0,0));s.paste(b,(1000,0));s.save('${out}')`]);
await b.close();
