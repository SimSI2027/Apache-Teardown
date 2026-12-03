// node sims/tests/tour.mjs <out.jpg> [w h] [t,t,...] : plays the demo page in real time and takes stills at those seconds.
import {pathToFileURL} from 'node:url'; import path from 'node:path'; import {execFileSync} from 'node:child_process';
import {CHROMIUM, CHROMIUM_ARGS, DIST, PYTHON, playwright} from '../../paths.mjs';
const [out, w = 1600, h = 900, ts = '1.5,3,5.4,9.5,14.5,19.4,24.3,29.2,34,38.9,41.5,46.5,52,56,61.5,66,74,81'] = process.argv.slice(2);
const b = await playwright().chromium.launch({executablePath: CHROMIUM, args: CHROMIUM_ARGS});
const p = await b.newPage({viewport: {width: +w, height: +h}});
p.on('console', (m) => m.type() === 'error' && console.log('ERR', m.text())); p.on('pageerror', (e) => console.log('PAGEERR', e.message));
await p.goto(pathToFileURL(path.join(DIST, 'apache-demo.html')).href + (process.env.Q || ''));
await p.waitForFunction(() => window.SIM_SHOWN, null, {timeout: 90000});
const list = ts.split(',').map(Number); let i = 0;
for (const t of list) { await p.waitForFunction((x) => LIVE.T >= x, t, {timeout: 120000, polling: 30}); await p.screenshot({path: `review/tmp/tour_${i++}.png`}); }
console.log('fps', await p.evaluate(() => LIVE.fps.toFixed(0)), 'tier', await p.evaluate(() => LIVE.tier));
await b.close();
execFileSync(PYTHON, ['-c', `
from PIL import Image, ImageDraw
import sys
n=${list.length}; ts='${ts}'.split(','); w,h=${+w},${+h}; tw=${+w > 800 ? 660 : 300}; th=int(tw*h/w); c=${+w > 800 ? 3 : 6}
s=Image.new('RGB',(c*tw,((n+c-1)//c)*th),'white')
for i in range(n):
    im=Image.open(f'review/tmp/tour_{i}.png').convert('RGB').resize((tw,th),Image.LANCZOS); ImageDraw.Draw(im).text((tw//2,th-14),'t='+ts[i],fill=(200,0,0)); s.paste(im,((i%c)*tw,(i//c)*th))
s.save('${out}',quality=90)`]);
