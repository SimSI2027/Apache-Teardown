import {pathToFileURL} from 'node:url'; import path from 'node:path';
import {CHROMIUM, CHROMIUM_ARGS, DIST, playwright} from '../../paths.mjs';
const b = await playwright().chromium.launch({executablePath: CHROMIUM, args: CHROMIUM_ARGS});
const p = await b.newPage(); await p.goto(pathToFileURL(path.join(DIST, 'apache-lab.html')).href); await p.waitForFunction(() => window.LAB?.ready);
for (const n of process.argv.slice(2)) console.log(n, JSON.stringify(await p.evaluate((q) => LAB.bounds([q], {s: 1}).map((v) => v.map((x) => +x.toFixed(3))), n)));
console.log(JSON.stringify(await p.evaluate(() => LAB.stats)).slice(0,300));
await b.close();
