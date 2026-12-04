// Which graphics chip runs what. Only Playwright's own browsers are used. Tests: its full Chromium, on the integrated GPU. Captures: its headless shell, on the RTX 4090.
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
  test: {channel: 'chromium', want: /AMD|Intel/i, pref: 1},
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

/** DEVICE="iPhone 15" (or "iPad (gen 11) landscape", any name Playwright knows) runs a test as that device: its screen, touch and browser name. */
const DEVICE = process.env.DEVICE ? playwright().devices[process.env.DEVICE] : null; if (process.env.DEVICE && !DEVICE) throw new Error(`unknown device ${process.env.DEVICE}`);
/** The sizes a test should run at: its own list, or the device's. */
export const sizes = (list) => (DEVICE ? [[DEVICE.viewport.width, DEVICE.viewport.height, true]] : list);
/** Make a browser's new contexts fit the device and the engine: Firefox has no phone mode, and only Chromium has the touch protocol. */
function as(b) {
  const make = b.newContext.bind(b); const kind = b.browserType().name();
  b.newContext = async (o = {}) => {
    const q = {...o, ...(DEVICE ? {viewport: DEVICE.viewport, userAgent: DEVICE.userAgent, deviceScaleFactor: DEVICE.deviceScaleFactor, isMobile: DEVICE.isMobile, hasTouch: DEVICE.hasTouch} : {})}; if (kind === 'firefox') { delete q.isMobile; delete q.hasTouch; } // its touch mode sends no pointer events
    const c = await make(q);
    if (kind === 'firefox') { const np = c.newPage.bind(c); c.newPage = async () => { const p = await np(); const lo = p.locator.bind(p); p.locator = (...a) => { const l = lo(...a); l.tap = l.click.bind(l); return l; }; p.touchscreen.tap = (x, y) => p.mouse.click(x, y); return p; }; }
    if (kind !== 'chromium') c.newCDPSession = async (p) => ({send: async (what, {type, touchPoints: [t] = []} = {}) => { if (what !== 'Input.dispatchTouchEvent') return; if (t) await p.mouse.move(t.x, t.y); if (type === 'touchStart') await p.mouse.down(); if (type === 'touchEnd') await p.mouse.up(); }});
    return c;
  };
}

/** Start the browser for a role ('test' or 'capture') and prove which chip it got. */
export async function launch(role, opts = {}) {
  role = process.env.ROLE || role; // ROLE=capture: a measuring script on the RTX, while the integrated chip is busy with the page tests
  const {want, pref, ...how} = ROLES[role]; const other = role === 'test' && /firefox|webkit|chromium/.test(process.env.BROWSER || '') ? process.env.BROWSER : '';
  // BROWSER=firefox, webkit or chromium runs a test there instead. Their renderer is logged, not enforced: WebKit on Windows does not say which chip it uses
  const b = await (other ? playwright()[other].launch(other === 'chromium' ? {channel: 'chromium', args: ARGS} : other === 'firefox' ? {firefoxUserPrefs: {'webgl.force-enabled': true, 'webgl.disabled': false, 'webgl.enable-debug-renderer-info': true, 'media.autoplay.default': 0}} : {}) : playwright().chromium.launch({...how, headless: opts.headless ?? true, args: [...ARGS, ...(opts.args || [])]}));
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
    const list = [[playwright().firefox.executablePath(), 1], ...['Playwright.exe', 'WebKitGPUProcess.exe', 'WebKitWebProcess.exe'].map((f) => [path.join(path.dirname(playwright().webkit.executablePath()), f), 1]), [chromium, 1], // the full Chromium runs tests, its headless shell the captures
      [chromium.replace(/chromium-(\d+)/, 'chromium_headless_shell-$1').replace('chrome-win64', 'chrome-headless-shell-win64').replace('chrome.exe', 'chrome-headless-shell.exe'), 2]];
    for (const [exe, n] of list) execFileSync('reg', ['add', 'HKCU\\Software\\Microsoft\\DirectX\\UserGpuPreferences', '/v', exe, '/t', 'REG_SZ', '/d', `GpuPreference=${n};`, '/f']);
  }
  for (const r of ['test', 'capture']) await (await launch(r)).close();
}
