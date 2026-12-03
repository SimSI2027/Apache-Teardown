// Which graphics chip runs what. Tests: installed Edge, on the integrated GPU. Captures: Playwright's Chromium, on the RTX 4090.
// Windows decides by executable (Settings > Display > Graphics). `node gpu.mjs --setup` writes those two preferences, `node gpu.mjs` checks them.
// Every launch reads the renderer string back, prints it, and throws on software rendering or the wrong chip. GPU=any skips the chip check.
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import {CHROMIUM, DIST, playwright} from './paths.mjs';

export const ARGS = ['--use-angle=d3d11', '--enable-gpu-rasterization', '--ignore-gpu-blocklist', '--hide-scrollbars'];
const ROLES = {
  test: {channel: 'msedge', want: /AMD|Intel/i, pref: 1},
  capture: {executablePath: CHROMIUM, want: /NVIDIA/i, pref: 2},
};
export const rendererOf = (page) => page.evaluate(() => { const g = document.createElement('canvas').getContext('webgl2'); const e = g?.getExtension('WEBGL_debug_renderer_info'); return g ? String(g.getParameter(e ? e.UNMASKED_RENDERER_WEBGL : g.RENDERER)) : 'no WebGL'; });

/** The page under test, served from out/dist over http (a split page's modules do not load from file://). Returns its URL; the server dies with the process. */
let served = null;
export async function localPage(name = 'apache-demo.html') {
  if (!served) {
    const types = {'.html': 'text/html', '.js': 'text/javascript', '.woff2': 'font/woff2', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png'};
    const srv = http.createServer((q, r) => {
      const f = path.join(DIST, decodeURIComponent(q.url.split('?')[0]));
      if (!f.startsWith(DIST) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); r.end(); return; }
      r.writeHead(200, {'content-type': types[path.extname(f)] || 'application/octet-stream'}); fs.createReadStream(f).pipe(r);
    });
    await new Promise((ok) => srv.listen(0, '127.0.0.1', ok)); srv.unref();
    served = `http://127.0.0.1:${srv.address().port}/`;
  }
  return served + name;
}

/** Start the browser for a role ('test' or 'capture') and prove which chip it got. */
export async function launch(role, opts = {}) {
  const {want, pref, ...how} = ROLES[role];
  const b = await playwright().chromium.launch({...how, headless: opts.headless ?? true, args: [...ARGS, ...(opts.args || [])]});
  const p = await b.newPage(); const gpu = await rendererOf(p); await p.close();
  console.error(`gpu (${role}): ${gpu}`);
  const soft = /swiftshader|llvmpipe|basic render|no webgl/i.test(gpu);
  if (soft || (!want.test(gpu) && process.env.GPU !== 'any')) { await b.close(); throw new Error(`WRONG GPU for ${role}: ${gpu}. Run: node gpu.mjs --setup`); }
  b.gpu = gpu;
  return b;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (process.argv.includes('--setup')) {
    const chromium = playwright().chromium.executablePath();
    const list = [[`${process.env['ProgramFiles(x86)']}\Microsoft\Edge\Application\msedge.exe`, 1], [chromium, 2],
      [chromium.replace(/chromium-(\d+)/, 'chromium_headless_shell-$1').replace('chrome-win64', 'chrome-headless-shell-win64').replace('chrome.exe', 'chrome-headless-shell.exe'), 2]];
    for (const [exe, n] of list) execFileSync('reg', ['add', 'HKCU\Software\Microsoft\DirectX\UserGpuPreferences', '/v', exe, '/t', 'REG_SZ', '/d', `GpuPreference=${n};`, '/f']);
  }
  for (const r of ['test', 'capture']) await (await launch(r)).close();
}
