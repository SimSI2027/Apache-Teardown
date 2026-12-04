// node sims/tests/clear.mjs : nothing the controls move cuts through anything else, over its whole travel. Runs on out/dist/apache-lab.html.
import {pathToFileURL} from 'node:url';
import path from 'node:path';
import {DIST} from '../../paths.mjs'; import {launch} from '../../gpu.mjs';
const b = await launch('test'); const p = await b.newPage({viewport: {width: 400, height: 300}});
await p.goto(pathToFileURL(path.join(DIST, 'apache-lab.html')).href); await p.waitForFunction(() => window.LAB?.ready, null, {timeout: 90000});
let bad = 0; const ok = (n, o, d = '') => { const k = Object.entries(o); if (k.length) bad++; console.log(`${k.length ? 'FAIL' : 'ok  '} ${n}${d ? `: ${d}` : ''}${k.length ? `: ${k.slice(0, 8).map(([a, c]) => `${a} (${c})`).join(', ')}` : ''}`); };
const cuts = (a, b, o) => p.evaluate(([x, y, z]) => LAB.cuts(x, y, z), [a, b, o]);
const PH = {rotor: 0.5, tail: 0.3, tailShaft: 0, input: 0, engine: 0, core: 0};
const all = {}; const FIX = '^(fin|finP|finS|boomEnd|hull_.*|belly_.*|spine.*|tailGear.*|tgb.*|igb.*|finShaft.*|stabJack)$';
for (let a = -10; a <= 35; a += 2.5) Object.entries(await cuts('^(stab|stabTop)$', FIX, {s: 1, ph: PH, m: {stab: a}})).forEach(([k, v]) => { (all[k] ??= []).push(`${a} deg: ${v[0]} at ${v[1]}`); });
ok('stabilator, 10 degrees up to 35 down, against the fin, the boom, the tail wheel and the drive', all, '19 angles');
const rot = {}; for (const a of [-10, 25, 35]) for (let t = 0; t < 3.14; t += 0.13) for (const ped of [-1, 1]) Object.assign(rot, await cuts('^(stab|stabTop)$', '^tailBlade', {s: 1, ph: {...PH, tail: t}, m: {stab: a, ped}})); ok('stabilator against the turning tail rotor', rot);
const tr = {}; for (const ped of [-1, -0.5, 0, 0.5, 1]) for (const t of [0.1, 0.5, 0.9, 1.3]) Object.assign(tr, await cuts('^tail(Blade|Link|Swash)', '^(fin|finP|finS|tgb.*|tailMast|tailCrank|tailRod)$', {s: 1, ph: {...PH, tail: t}, m: {ped}})); ok('tail rotor and its links against the fin, the gearbox and the lever, at 5 pedal positions', tr);
// main rotor: what moves at different angles may not meet. Pins in their clevises are meant to
const mr = {}; let n = 0;
for (const [f, r] of [[0, 0], [0.28, 0], [-0.1, 0], [0, 0.2], [0, -0.2]]) for (const s of [0, 1]) for (const a of [0.1, 0.5, 0.9, 1.3]) { n++; const o = {s, ph: {...PH, rotor: a}, m: {lean: {f: f * 0.5 * s, r: r * 0.5 * s, cf: f, cr: r}}};
  Object.assign(mr, await cuts('^(link[0-9]|linkArm|linkLeg|swashTurn)', '^(swashRod[0-9]|mast|house.*|roofFit|hull_.*)$', o), await cuts('^swashFixed$', '^(mast|house.*|link.*)$', o), await cuts('^link[0-9]$', '^(linkArm[0-9]|linkLeg[0-9]|hub)$', o), await cuts('^blade', '^(canopy.*|house.*|roofFit|radome.*|boomEnd|fin.*)$', o)); }
ok('pitch links, scissors, swashplate and blades against the rest, at 5 stick positions all the way round', mr, `${n} poses`);
await b.close(); console.log(bad ? `${bad} failed` : 'all pass'); process.exit(bad ? 1 : 0);
