// node sims/tools/flysound.mjs out.wav : the Fly clip's sound. The page's own sound graph, rendered offline and driven by the clip's flight table.
import {createRequire} from 'node:module'; import path from 'node:path'; import fs from 'node:fs'; import {spawnSync} from 'node:child_process';
import {DEPS} from '../../paths.mjs'; import {launch} from '../../gpu.mjs'; import {fly} from '../apache-fly/table.js';
const TL = JSON.parse(fs.readFileSync('sims/apache-fly/timeline.json', 'utf8')); const L = fly(TL); const R = 48000; const rows = [];
for (let t = 0; t < TL.duration; t += 1 / 60) rows.push([t, L.at(t).m]);
const js = (await createRequire(path.join(DEPS, 'x.js'))('esbuild').build({entryPoints: ['sims/apache-shared/sound.js'], bundle: true, write: false, format: 'iife', globalName: 'SND'})).outputFiles[0].text;
const b = await launch('capture'); const p = await b.newPage(); await p.setContent('<p>'); await p.addScriptTag({content: js});
const d64 = await p.evaluate(async ([rows, dur, R]) => {
  const c = new OfflineAudioContext(1, dur * R, R); const s = SND.makeSound(c); for (const [t, m] of rows) s.set(m, t, t > dur - 0.5 ? 0 : 1);
  const d = (await c.startRendering()).getChannelData(0); const u = new Uint8Array(d.buffer); let o = ''; for (let i = 0; i < u.length; i += 32768) o += String.fromCharCode(...u.subarray(i, i + 32768)); return btoa(o);
}, [rows, TL.duration, R]);
await b.close(); const f = Buffer.from(d64, 'base64'); const n = f.length / 4; const w = Buffer.alloc(44 + n * 8);
// 32 bit float, two equal channels
w.write('RIFF', 0); w.writeUInt32LE(36 + n * 8, 4); w.write('WAVEfmt ', 8); w.writeUInt32LE(16, 16); w.writeUInt16LE(3, 20); w.writeUInt16LE(2, 22); w.writeUInt32LE(R, 24); w.writeUInt32LE(R * 8, 28); w.writeUInt16LE(8, 32); w.writeUInt16LE(32, 34); w.write('data', 36); w.writeUInt32LE(n * 8, 40);
for (let i = 0; i < n; i++) { const x = f.readFloatLE(i * 4); w.writeFloatLE(x, 44 + i * 8); w.writeFloatLE(x, 48 + i * 8); }
const out = process.argv[2]; const raw = `${out}.raw.wav`; fs.writeFileSync(raw, w);
// master: gain into a limiter, turned until it measures -14 LUFS
const level = (a) => { const r = spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-i', a, '-af', 'ebur128=peak=true', '-f', 'null', '-'], {encoding: 'utf8'}).stderr; const q = r.slice(r.lastIndexOf('Summary:')); return [Number(q.match(/I:\s+(-?[\d.]+) LUFS/)[1]), Number(q.match(/Peak:\s+(-?[\d.]+) dBFS/)[1])]; };
let gain = -14 - level(raw)[0]; let m;
for (let i = 0; i < 8; i++) {
  spawnSync('ffmpeg', ['-v', 'error', '-y', '-i', raw, '-af', `volume=${gain.toFixed(2)}dB,aresample=192000,alimiter=limit=0.7:attack=3:release=60:level=false,aresample=48000`, '-c:a', 'pcm_s24le', out], {stdio: 'inherit'});
  m = level(out); if (Math.abs(m[0] + 14) < 0.15) break; gain += -14 - m[0];
}
fs.unlinkSync(raw); console.log(`${out}: ${(n / R).toFixed(1)} s, ${m[0]} LUFS, true peak ${m[1]} dB`);
