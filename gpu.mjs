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
const HERE = path.dirname(fileURLToPath(import.meta.url));
export const rendererOf = (page) => page.evaluate(() => { const g = document.createElement('canvas').getContext('webgl2'); const e = g?.getExtension('WEBGL_debug_renderer_info'); return g ? String(g.getParameter(e ? e.UNMASKED_RENDERER_WEBGL : g.RENDERER)) : 'no WebGL'; });

/** The page under test, served from out/dist over http (a split page's modules do not load from file://). Returns its URL; the server dies with the process. */
let served = null;
export async function localPage(name = 'apache-demo.html') {
  if (!served) {
    const types = {'.html': 'text/html', '.js': 'text/javascript', '.woff2': 'font/woff2', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.txt': 'text/plain; charset=utf-8'};
    const srv = http.createServer((q, r) => {
      const u = decodeURIComponent(q.url.split('?')[0]); const f = u.startsWith('/media/') ? path.join(HERE, 'media', path.basename(u)) : path.join(DIST, u); // the site's pictures live next to the page
      if (!(f.startsWith(DIST) || f.startsWith(HERE)) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); r.end(); return; }
      r.writeHead(200, {'content-type': types[path.extname(f)] || 'application/octet-stream'}); fs.createReadStream(f).pipe(r);
    });
    await new Promise((ok) => srv.listen(0, '127.0.0.1', ok)); srv.unref();
    served = `http://127.0.0.1:${srv.address().port}/`;
  }
  return served + name;
}

/** Playwright's Chromium is set to the fast card for captures. A test in it asks for the other card by its Windows number, which changes with every start (0: a card from an earlier start). */
function onChip(want) {
  try {
    const t = execFileSync('reg', ['query', 'HKLM\\SOFTWARE\\Microsoft\\DirectX', '/s'], {encoding: 'utf8'});
    for (const k of t.split(/\r?\n\r?\n/)) { const n = /Description\s+REG_SZ\s+(.+)/.exec(k); const l = /AdapterLuid\s+REG_QWORD\s+0x([0-9a-f]+)/i.exec(k); if (n && l && /[1-9a-f]/i.test(l[1]) && want.test(n[1])) { const q = BigInt('0x' + l[1]); return [`--use-adapter-luid=${q >> 32n},${q & 0xffffffffn}`]; } }
  } catch { /* not Windows */ }
  return [];
}
/** DEVICE="iPhone 15" (or "iPad (gen 11) landscape", any name Playwright knows) runs a test as that device: its screen, touch and browser name. */
const DEVICE = process.env.DEVICE ? playwright().devices[process.env.DEVICE] : null; if (process.env.DEVICE && !DEVICE) throw new Error(`unknown device ${process.env.DEVICE}`);
/** The sizes a test should run at: its own list, or the device's. */
export const sizes = (list) => (DEVICE ? [[DEVICE.viewport.width, DEVICE.viewport.height, true]] : list);
/** Make a browser's new contexts fit the device and the engine: Firefox has no phone mode, and only Chromium has the touch protocol. */
function as(b) {
  const make = b.newContext.bind(b); const kind = b.browserType().name();
  b.newContext = async (o = {}) => {
    const q = {...o, ...(DEVICE ? {viewport: DEVICE.viewport, userAgent: DEVICE.userAgent, deviceScaleFactor: DEVICE.deviceScaleFactor, isMobile: DEVICE.isMobile, hasTouch: DEVICE.hasTouch} : {})}; if (kind === 'firefox') delete q.isMobile;
    const c = await make(q);
    if (kind !== 'chromium') c.newCDPSession = async (p) => ({send: async (what, {type, touchPoints: [t] = []} = {}) => { if (what !== 'Input.dispatchTouchEvent') return; if (t) await p.mouse.move(t.x, t.y); if (type === 'touchStart') await p.mouse.down(); if (type === 'touchEnd') await p.mouse.up(); }});
    return c;
  };
}

/** Start the browser for a role ('test' or 'capture') and prove which chip it got. */
export async function launch(role, opts = {}) {
  const {want, pref, ...how} = ROLES[role]; const other = role === 'test' && /firefox|webkit|chromium/.test(process.env.BROWSER || '') ? process.env.BROWSER : '';
  // BROWSER=firefox, webkit or chromium runs a test there instead of in Edge. Their renderer is logged, not enforced: WebKit on Windows does not say which chip it uses
  const b = await (other ? playwright()[other].launch(other === 'chromium' ? {args: [...ARGS, ...onChip(want)]} : other === 'firefox' ? {firefoxUserPrefs: {'webgl.force-enabled': true, 'webgl.disabled': false, 'webgl.enable-debug-renderer-info': true, 'media.autoplay.default': 0}} : {}) : playwright().chromium.launch({...how, headless: opts.headless ?? true, args: [...ARGS, ...(opts.args || [])]}));
  const p = await b.newPage(); const gpu = await rendererOf(p); await p.close();
  console.error(`gpu (${role}${other && `, ${other} ${b.version()}`}): ${gpu}`); b.gpu = gpu; as(b); if (other) return b;
  const soft = /swiftshader|llvmpipe|basic render|no webgl/i.test(gpu);
  if (soft || (!want.test(gpu) && process.env.GPU !== 'any')) { await b.close(); throw new Error(`WRONG GPU for ${role}: ${gpu}. Run: node gpu.mjs --setup`); }
  b.gpu = gpu;
  return b;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (process.argv.includes('--setup')) {
    const chromium = playwright().chromium.executablePath();
    const list = [[playwright().firefox.executablePath(), 1], ...['Playwright.exe', 'WebKitGPUProcess.exe', 'WebKitWebProcess.exe'].map((f) => [path.join(path.dirname(playwright().webkit.executablePath()), f), 1]), [`${process.env['ProgramFiles(x86)']}\\Microsoft\\Edge\\Application\\msedge.exe`, 1], [chromium, 2],
      [chromium.replace(/chromium-(\d+)/, 'chromium_headless_shell-$1').replace('chrome-win64', 'chrome-headless-shell-win64').replace('chrome.exe', 'chrome-headless-shell.exe'), 2]];
    for (const [exe, n] of list) execFileSync('reg', ['add', 'HKCU\\Software\\Microsoft\\DirectX\\UserGpuPreferences', '/v', exe, '/t', 'REG_SZ', '/d', `GpuPreference=${n};`, '/f']);
  }
  for (const r of ['test', 'capture']) await (await launch(r)).close();
}
