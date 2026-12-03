// node sims/tests/media.mjs : checks every rendered video: format, colour against a frame drawn by the browser, loudness, metadata. Exit code 1 on any failure.
import {execFileSync, spawnSync} from 'node:child_process'; import fs from 'node:fs'; import path from 'node:path'; import {pathToFileURL} from 'node:url';
import {launch} from '../../gpu.mjs'; import {DIST} from '../../paths.mjs';
let bad = 0; const ok = (n, c, x = '') => { if (!c) bad++; console.log(`${c ? 'ok  ' : 'FAIL'} ${n} ${x}`); };
fs.mkdirSync('review/tmp/media', {recursive: true});
const b = await launch('capture');
for (const [n, t] of [['film', 3.9], ['short', 2.6], ['fly', 4.6]]) {
  const f = `out/apache-${n}.mp4`; console.log(`--- ${f}`);
  const j = JSON.parse(execFileSync('ffprobe', ['-v', 'error', '-show_streams', '-show_format', '-of', 'json', f], {encoding: 'utf8'})); const v = j.streams.find((s) => s.codec_type === 'video');
  ok('H.264, yuv420p, 1920x1080, 60 fps', v.codec_name === 'h264' && v.pix_fmt === 'yuv420p' && v.width === 1920 && v.height === 1080 && v.r_frame_rate === '60/1', `${v.pix_fmt} ${v.color_range} ${v.color_space}`);
  const tags = JSON.stringify([j.format.tags, ...j.streams.map((s) => s.tags)]); ok('no metadata beyond the container basics', !/creation_time|encoder|title|comment|artist|location|Lavf|Lavc|x264/i.test(tags) && !/Lavf|Lavc|[A-Z]:\|Users/.test(fs.readFileSync(f).subarray(-200000).toString('latin1')), tags.slice(0, 120));
  const r = spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-i', f, '-af', 'ebur128=peak=true', '-f', 'null', '-'], {encoding: 'utf8'}).stderr; const last = r.slice(r.lastIndexOf('Summary:'));
  const I = Number(last.match(/I:\s+(-?[\d.]+) LUFS/)[1]); const P = Number(last.match(/Peak:\s+(-?[\d.]+) dBFS/)[1]); ok('loudness -14 LUFS, true peak under -1 dB', Math.abs(I + 14) < 0.6 && P < -1, `${I} LUFS, ${P} dB`);
  // the same moment, once drawn by the page and once played by the browser's own video player
  const p = await b.newPage({viewport: {width: 1920, height: 1080}});
  await p.goto(pathToFileURL(path.resolve(f)).href); const played = `review/tmp/media/${n}_video.png`;
  // wait for the frame the player really shows: a seek can report done while the first frame is still on screen
  const shown = await p.evaluate(async (s) => {
    const e = document.querySelector('video'); e.removeAttribute('controls'); e.style.cssText = 'position:fixed;inset:0;width:1920px;height:1080px;max-width:none;max-height:none'; e.muted = true; e.pause();
    while (e.readyState < 3) await new Promise((r) => setTimeout(r, 50));
    for (let i = 0; i < 10; i++) { const m = new Promise((r) => { e.requestVideoFrameCallback((_, q) => r(q.mediaTime)); setTimeout(() => r(-1), 2000); }); e.currentTime = s + i * 1e-4; const got = await m; if (Math.abs(got - s) < 0.02) { await new Promise((r) => setTimeout(r, 300)); return got; } }
    return -1;
  }, t + 0.002);
  ok('the player shows the frame asked for', shown >= 0, `${shown.toFixed(3)} s`); await p.screenshot({path: played}); await p.close();
  execFileSync(process.execPath, ['sims/capture.mjs', `apache-${n}`, '--size', '1600x900', '--dpr', '1.2', '--still', String(t), '--out', `review/tmp/media/${n}_page.png`], {stdio: 'ignore'});
  const d = JSON.parse(execFileSync('python', ['-c', `
import json,sys
import numpy as np
from PIL import Image
a=np.asarray(Image.open(sys.argv[1]).convert('RGB')).astype(float); b=np.asarray(Image.open(sys.argv[2]).convert('RGB').resize((1920,1080))).astype(float)
print(json.dumps({'mean':[round(float(x),2) for x in (a-b).mean((0,1))],'paper':[[int(x) for x in q[300:330,900:930].reshape(-1,3).mean(0)] for q in (a,b)]}))`, played, `review/tmp/media/${n}_page.png`], {encoding: 'utf8'}));
  ok('colour matches a browser frame within 1.5 levels', d.mean.every((x) => Math.abs(x) < 1.5), JSON.stringify(d));
}
await b.close(); console.log(bad ? `${bad} FAILED` : 'all passed'); process.exit(bad ? 1 : 0);
