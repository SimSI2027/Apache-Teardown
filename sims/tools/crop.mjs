// node sims/tools/crop.mjs part az el px py half out : normal + focus render of the standard leak view, cropped
import {pathToFileURL} from 'node:url'; import path from 'node:path'; import {execFileSync} from 'node:child_process';
import {DIST, PYTHON} from '../../paths.mjs'; import {launch} from '../../gpu.mjs';
const [name, az, el, px, py, half, out] = [process.argv[2], +process.argv[3], +process.argv[4], +process.argv[5], +process.argv[6], +process.argv[7], process.argv[8]];
const b = await launch('test');
const p = await b.newPage({viewport: {width: 1600, height: 900}}); await p.goto(pathToFileURL(path.join(DIST, 'apache-lab.html')).href); await p.waitForFunction(() => window.LAB?.ready);
const O = {s: 0.6, open: {tail: 0.0004}, ph: {rotor: 0.6, tail: 0.5, tailShaft: 0, input: 0, engine: 0, core: 0}};
const cam = {t: [7, 1.9, 0], az, el, d: 24, fov: 34, floorClamp: false};
await p.evaluate(([o, c]) => LAB.shot(o, c), [O, cam]); await p.screenshot({path: 'review/tmp/c1.png'});
await p.evaluate(([o, c, f]) => LAB.flat(o, c, {mode: 'mesh', skip: ['blade', 'store'], focus: f}), [O, cam, name]); await p.screenshot({path: 'review/tmp/c2.png'});
execFileSync(PYTHON, ['-I', '-c', `
from PIL import Image
box=(${px}-${half},${py}-${half},${px}+${half},${py}+${half})
a=Image.open('review/tmp/c1.png').crop(box).resize((700,700),Image.NEAREST);b=Image.open('review/tmp/c2.png').crop(box).resize((700,700),Image.NEAREST)
s=Image.new('RGB',(1400,700));s.paste(a,(0,0));s.paste(b,(700,0));s.save('${out}')`]);
await b.close();
