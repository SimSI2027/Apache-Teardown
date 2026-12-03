// node sims/tests/front.mjs <dir> : the front silhouette through the reference photo's own camera. Prints the IoU, writes front_photo_diff.png.
import {pathToFileURL} from 'node:url';
import {execFileSync} from 'node:child_process';
import path from 'node:path';
import fs from 'node:fs';
import {CHROMIUM, CHROMIUM_ARGS, DIST, PYTHON, playwright} from '../../paths.mjs';
const dir = process.argv[2] || 'review/tmp/front';
fs.mkdirSync(dir, {recursive: true});
const b = await playwright().chromium.launch({executablePath: CHROMIUM, args: CHROMIUM_ARGS});
const p = await b.newPage({viewport: {width: 1350, height: 1280}});
p.on('pageerror', (e) => console.error(e.message));
await p.goto(pathToFileURL(path.join(DIST, 'apache-lab.html')).href);
await p.waitForFunction(() => window.LAB?.ready, null, {timeout: 90000});
const photo = JSON.parse(fs.readFileSync('ref/frontcam.json', 'utf8'));
await p.evaluate((q) => LAB.flat({s: 1, ph: {rotor: 0.12, tail: 0.5, tailShaft: 0, input: 0, engine: 0, core: 0}}, {photo: q}, {skip: ['blade', 'store'], hide: ['store', 'tailBlade', 'tailMast', 'tailSwash']}), photo);
await p.screenshot({path: `${dir}/front_photo.png`});
await b.close();
console.log(execFileSync(PYTHON, ['sims/tests/front.py', dir], {encoding: 'utf8'}).trim());
