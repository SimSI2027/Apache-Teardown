// node sims/tests/sound.mjs [url] : the sound follows the model. First every level measured off an offline render of the same graph the page uses,
// then the page itself: silent until the button, then following a start-up, a lift-off and a shut-down. Exit code 1 on any failure.
import {createRequire} from 'node:module'; import {pathToFileURL} from 'node:url'; import path from 'node:path'; import fs from 'node:fs';
import {DEPS, DIST} from '../../paths.mjs'; import {launch, localPage, sizes} from '../../gpu.mjs';
import {F, hands, parked, readout, run} from '../apache-shared/flight.js'; import {levels} from '../apache-shared/sound.js';
const url = process.argv[2] || (await localPage());
const b = await launch('test'); let bad = 0; const ok = (n, c, x = '') => { if (!c) bad++; console.log(`${c ? 'ok  ' : 'FAIL'} ${n} ${x}`); };
const js = (await createRequire(path.join(DEPS, 'x.js'))('esbuild').build({entryPoints: ['sims/apache-shared/sound.js'], bundle: true, write: false, format: 'iife', globalName: 'SND'})).outputFiles[0].text;
const base = {...readout(parked({om: F.om0, ng: 0.8, ground: 0})), nr: 100, coll: 62, lift: 1, climb: 0, speed: 0, bank: 0, torque: 70, onGround: false, hits: 0, hit: 0};
const at = (nr, o = {}) => ({...base, nr: nr * 100, rotor: 289 * nr, tail: 1403 * nr, ...o});
{ // Playwright's WebKit for Windows has no Web Audio: then the page must say so, and the rest needs a real Safari
  const p = await b.newPage(); if (!(await p.evaluate(() => 'AudioContext' in window))) {
    console.log('--- no Web Audio in this browser: the sound itself needs a real device'); const errs = []; p.on('pageerror', (e) => errs.push(e.message)); await p.goto(`${url}?idle=999`); await p.waitForFunction(() => window.SIM_SHOWN, null, {timeout: 90000}); await p.waitForTimeout(4000); await p.click('#fly'); await p.waitForFunction(() => LIVE.flying === 2, null, {timeout: 30000}); await p.click('#f-sound');
    ok('the Sound button says there is none', await p.waitForFunction(() => document.querySelector('#f-sound').textContent === 'No sound', null, {timeout: 5000}).then(() => true, () => false)); ok('no errors', errs.length === 0, errs[0]); await b.close(); console.log(bad ? `${bad} FAILED` : 'all passed'); process.exit(bad ? 1 : 0); } await p.close(); }
{
  const p = await b.newPage(); await p.setContent('<p>'); await p.addScriptTag({content: js});
  // 2 s of sound for one state; solo: only one voice. Returns rms, peak, and the size of a frequency or band in it
  const render = (m, o = {}) => p.evaluate(async ([m, o]) => {
    const R = 48000; const c = new OfflineAudioContext(1, R * 2.5, R); const s = SND.makeSound(c); s.set(m, 0, 1); for (let t = 0.1; t < 2.4; t += 0.1) s.set(t > 0.7 && o.thump ? {...m, ...o.thump} : m, t, 1);
    const d = (await c.startRendering()).getChannelData(0).subarray(R * 0.5); let q = 0; let pk = 0; let lp = 0; let hi = 0; for (const x of d) { q += x * x; lp += (x - lp) * 0.04; hi += (x - lp) ** 2; pk = Math.max(pk, Math.abs(x)); } // hi: the part above 300 Hz, the crack of the blades
    const tone = (f) => { let a = 0; let e = 0; for (let i = 0; i < d.length; i++) { const w = 0.5 - 0.5 * Math.cos((2 * Math.PI * i) / d.length); a += w * d[i] * Math.cos((2 * Math.PI * f * i) / R); e += w * d[i] * Math.sin((2 * Math.PI * f * i) / R); } return (4 * Math.hypot(a, e)) / d.length; };
    // the pulse rate: the frequency whose first harmonics together are strongest
    const comb = (f0, f1, n) => { let best = [0, 0]; for (let f = f0; f <= f1; f += 0.1) { let v = 0; for (let h = 1; h <= n; h++) v += tone(f * h); if (v > best[0]) best = [v, f]; } return best[1]; };
    let hit = 0; for (let i = R * 0.15; i < R * 0.6; i++) hit = Math.max(hit, Math.abs(d[i]));
    return {rms: Math.sqrt(q / d.length), sharp: Math.sqrt(hi / d.length), peak: pk, hit, bpf: o.bpf ? comb(o.bpf[0], o.bpf[1], 5) : 0, tones: (o.tones || []).map(tone)};
  }, [m, o]);
  console.log('--- the sound graph, measured');
  const full = await render(at(1), {bpf: [16, 23]}); const slow = await render(at(0.9), {bpf: [14, 23]});
  ok('rotor beat at the blade-pass frequency: 289 rpm x 4 / 60 = 19.3 Hz', Math.abs(full.bpf - 19.27) < 0.3, `${full.bpf.toFixed(1)} Hz`); ok('and it follows Nr: 17.3 Hz at 90%', Math.abs(slow.bpf - 17.34) < 0.3, `${slow.bpf.toFixed(1)} Hz`);
  const lo = await render(at(1, {coll: 10})); ok('louder with collective', full.rms > lo.rms * 1.25, `${(20 * Math.log10(full.rms / lo.rms)).toFixed(1)} dB from 10% to 62%`);
  const N = (g) => ({...at(0), core: 44700 * g, coll: 0, torque: 0, onGround: true}); const w6 = await render(N(0.63), {tones: [939, 1490]}); const w10 = await render(N(1), {tones: [939, 1490]}); ok('turbine whine moves with Ng: 939 Hz at idle, 1,490 Hz at 100%', w6.tones[0] > 5 * w6.tones[1] && w10.tones[1] > 5 * w10.tones[0], `x${(w6.tones[0] / w6.tones[1]).toFixed(0)}, x${(w10.tones[1] / w10.tones[0]).toFixed(0)}`);
  ok('and it is louder at full speed', w10.rms > w6.rms * 1.5); ok('everything still: silence', (await render({...at(0), core: 0, coll: 0, torque: 0, lift: 0, onGround: true})).rms < 1e-4);
  ok('a soft knock on touchdown, louder when harder', await (async () => { const g = {...at(0), core: 0, coll: 0, torque: 0, lift: 0, onGround: true}; const a = await render(g, {thump: {hits: 1, hit: 0.4}}); const c = await render(g, {thump: {hits: 1, hit: 2.4}}); return a.hit > 0.03 && c.hit > a.hit * 1.4 && c.peak < 0.9; })());
  const L = (o) => levels({...base, ...o}); ok('slap: none in the hover, some in a fast descent, more in a descending turn and in a pull-up', L({}).slap === 0 && L({speed: 30, climb: -4}).slap > 0.05 && L({speed: 30, climb: -4, bank: 25}).slap > L({speed: 30, climb: -4}).slap * 2 && L({lift: 1.5}).slap > 0.4);
  const g = await render(at(1, {lift: 1.5})); ok('slap is heard', g.sharp > full.sharp * 1.2, `${(20 * Math.log10(g.sharp / full.sharp)).toFixed(1)} dB above 300 Hz`); const v = await render({...N(0), speed: 45}); const v2 = await render({...N(0), speed: 22}); ok('wind grows with speed', v.rms > v2.rms * 2, `${(20 * Math.log10(v.rms / v2.rms)).toFixed(1)} dB from 43 to 87 kt`);
  const worst = await render(at(1.15, {core: 44700, coll: 100, lift: 2, climb: -6, speed: 70, bank: 60, torque: 130, vrs: 1, lowNr: true}), {thump: {hits: 1, hit: 5}}); ok('everything at once: no clipping', worst.peak <= 0.891, `peak ${worst.peak.toFixed(3)} (${(20 * Math.log10(worst.peak)).toFixed(1)} dB)`); ok('normal flight stays under the limiter\'s curve', full.peak < 0.6 && full.rms > 0.03, `peak ${full.peak.toFixed(2)}, ${(20 * Math.log10(full.rms)).toFixed(0)} dB rms`);
  await p.close();
}
{
  console.log('--- the levels through a scripted flight'); let s = parked(); const c = hands({power: 1}); const go = (sec, f) => { for (let i = 0; i < sec * 120; i++) { s = run(s, c, 1 / 120); f?.(levels(readout(s))); } };
  const ng = []; go(9, (l) => ng.push(l.ng)); ok('start-up: the whine only rises', ng.every((x, i) => !i || x >= ng[i - 1] - 0.5) && ng.at(-1) > 450, `${ng[60].toFixed(0)} Hz after 0.5 s, ${ng.at(-1).toFixed(0)} Hz at the end (one turn of the core)`);
  go(4); const r0 = levels(readout(s)).rotor; c.climb = 1; go(9); const r1 = levels(readout(s)).rotor; c.climb = 0; go(4); ok('lift-off: the beat gets louder', r1 > r0 * 1.8, `x${(r1 / r0).toFixed(1)}`); c.climb = -1; go(30); ok('one knock on landing', s.hits === 1, `${s.hits} at ${s.hit.toFixed(2)} m/s`); c.climb = 0; c.power = 0; const off = []; go(25, (l) => off.push(l.ng)); ok('spool-down: the whine only falls', off.every((x, i) => !i || x <= off[i - 1] + 0.01) && off.at(-1) < 20 && off[600] > 80);
}
for (const [w, h, touch] of sizes([[1600, 900, false], [390, 844, true]])) {
  console.log(`--- the page, ${w}x${h}`); const ctx = await b.newContext({viewport: {width: w, height: h}, hasTouch: touch, isMobile: touch, deviceScaleFactor: touch ? 2 : 1}); const p = await ctx.newPage(); const errs = []; p.on('console', (m) => m.type() === 'error' && errs.push(m.text())); p.on('pageerror', (e) => errs.push(e.message));
  await p.addInitScript(() => { const A = window.AudioContext; window.MADE = 0; window.AudioContext = class extends A { constructor(...a) { super(...a); window.MADE++; } }; });
  await p.goto(`${url}?idle=120`); await p.waitForFunction(() => window.SIM_SHOWN, null, {timeout: 90000}); await p.waitForTimeout(5400); const press = async (q) => { if (touch) await p.locator(q).tap(); else await p.locator(q).click(); }; const until = (f, ms = 30000) => p.waitForFunction(f, null, {timeout: ms}).then(() => true, () => false);
  await press('#fly'); await until(() => LIVE.flying === 2); await press('#f-power'); await p.waitForTimeout(500); ok('no sound until it is asked for', await p.evaluate(() => MADE === 0 && !LIVE.soundOn)); await press('#f-sound');
  await p.evaluate(() => { const s = LIVE.sound; const a = s.ctx.createAnalyser(); a.fftSize = 8192; s.limit.connect(a); const d = new Float32Array(8192); window.RMS = () => { a.getFloatTimeDomainData(d); return Math.sqrt(d.reduce((q, x) => q + x * x, 0) / d.length); }; });
  ok('the button starts it', await until(() => LIVE.soundOn && LIVE.sound.ctx.state === 'running' && RMS() > 0.002) && await p.locator('#f-sound').getAttribute('aria-pressed') === 'true'); const a0 = await p.evaluate(() => RMS()); await until(() => LIVE.pilot.s.om / 30.264 > 0.99); await p.waitForTimeout(1200); const a1 = await p.evaluate(() => RMS()); ok('louder at full rotor speed', a1 > a0 * 1.3, `${a0.toFixed(3)} to ${a1.toFixed(3)}`);
  ok('the beat is the rotor on the panel', await p.evaluate(() => Math.abs(LIVE.sound.level.bpf - (Number(document.querySelector('#rpm').textContent) * 4) / 60) < 0.1)); await press('#f-sound'); ok('off again: silence', await until(() => RMS() < 0.001 || LIVE.sound.ctx.state === 'suspended', 4000));
  if (!touch) { await p.keyboard.press('m'); ok('M: on', await until(() => LIVE.soundOn && LIVE.sound.ctx.state === 'running')); } else await press('#f-sound'); await press('#fly'); ok('back in the study: silence', await until(() => LIVE.flying === 0 && RMS() < 0.001, 8000)); await p.screenshot({path: `out/sound_${w}.png`}); ok('no console errors', errs.length === 0, errs.join(' | ').slice(0, 300)); await ctx.close();
}
void fs; await b.close(); console.log(bad ? `${bad} FAILED` : 'all passed'); process.exit(bad ? 1 : 0);
