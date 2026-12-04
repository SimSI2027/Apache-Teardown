// node sims/tools/guided.mjs out.json [minutes] [steps] : asks for one control at a time in a visible browser window and records what each one reports.
import fs from 'node:fs'; import http from 'node:http'; import {launch} from '../../gpu.mjs';
const [out = 'out/guided.json', min = '9', only = ''] = process.argv.slice(2);
const srv = http.createServer((q, r) => { r.setHeader('content-type', 'text/html'); r.end(fs.readFileSync(new URL('./guided.html', import.meta.url))); }).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
const b = await launch('test', {headless: false, args: ['--start-maximized']}); const ctx = await b.newContext({viewport: null}); const p = await ctx.newPage();
await p.goto(`http://127.0.0.1:${srv.address().port}/?only=${only}`); await p.bringToFront();
const r = {gpu: b.gpu, devs: {}, res: {}, log: []}; const end = Date.now() + Number(min) * 6e4; let why = 'time limit';
while (Date.now() < end) { try { await p.waitForTimeout(700); const q = await p.evaluate(() => ({devs: PROBE.devs, res: PROBE.res, done: PROBE.done, log: PROBE.log.splice(0)})); Object.assign(r, {devs: q.devs, res: q.res}); r.log.push(...q.log); fs.writeFileSync(out, JSON.stringify(r)); if (q.done) { why = 'done'; await p.waitForTimeout(1500); break; } } catch { why = 'window closed'; break; } }
await b.close().catch(() => {}); srv.close(); console.log(`ended: ${why}`, r.log.length, 'samples'); for (const d of Object.values(r.devs)) console.log(d.id, d.axes, d.buttons); for (const k in r.res) console.log(k, JSON.stringify(r.res[k]));
