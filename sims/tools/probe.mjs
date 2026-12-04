// node sims/tools/probe.mjs out.json [minutes] : opens the live input probe in a visible browser window and records every device until Done, a closed window or the time limit.
import fs from 'node:fs'; import {launch} from '../../gpu.mjs';
const [out = 'out/probe.json', min = '10'] = process.argv.slice(2); const U = 'https://simsi2027.github.io/Apache-Teardown/probe.html';
const b = await launch('test', {headless: false, args: ['--start-maximized']}); const ctx = await b.newContext({viewport: null}); const p = await ctx.newPage();
await p.goto(process.env.PROBE_URL || `${U}?${Date.now()}`); await p.bringToFront();
const r = {gpu: b.gpu, devs: {}, log: []}; const end = Date.now() + Number(min) * 6e4; let why = 'time limit';
while (Date.now() < end) {
  try { await p.waitForTimeout(1000); const q = await p.evaluate(() => ({devs: PROBE.devs, done: PROBE.done, log: PROBE.log.splice(0)})); r.devs = q.devs; r.log.push(...q.log); fs.writeFileSync(out, JSON.stringify(r)); if (q.done) { why = 'done'; await p.waitForTimeout(1500); break; } } catch { why = 'window closed'; break; }
}
await b.close().catch(() => {}); console.log(`ended: ${why}. ${Object.keys(r.devs).length} devices, ${r.log.length} samples`); for (const d of Object.values(r.devs)) console.log(JSON.stringify(d));
