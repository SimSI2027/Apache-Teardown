#!/usr/bin/env node
// Bundles every sims/<name>/main.js into one self-contained HTML file:
// out/dist/<name>.html (three.js, fonts, CSS inlined). Opens from file://,
// works offline, can be published as-is.
//
//   node sims/build.mjs                 every example in sims/
//   node sims/build.mjs v8-live         one example
//   node sims/build.mjs ./my-machine    your own sim: any folder with a main.js. Import the kit as
//                                       'teardown-kit/runtime.js', 'teardown-kit/util.js' and so on.
//
// An entry may carry build.json with {"swap": {"heavy.glb": "light.glb"}}: every import of a file named heavy.glb is
// served from light.glb in the same folder (a site page with lighter models than its film). {"external": {...}} does
// the same but leaves the model out of the page: the import becomes the string "url:light.glb", the file is copied
// next to the page and listed in <name>.assets.json (the site build copies those too). The page stays small enough
// for link crawlers (X reads the share card from it). {"files": [...]} copies more files from node_modules next to the
// page the same way (decoders a loader fetches at runtime). {"split": true} keeps the HTML small: the script, its lazy
// chunks and the fonts go to <dist>/app/ (hashed names); the HTML holds the CSS and a loading screen that paints before the
// script arrives. Such a page needs http(s) (or a browser started with --allow-file-access-from-files): modules do not load from file://.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {DEPS, DIST, fromDeps} from '../paths.mjs';

const esbuild = fromDeps('esbuild');

const HERE = path.dirname(fileURLToPath(import.meta.url));
fs.mkdirSync(DIST, {recursive: true});

const font = (weight) => {
  const file = path.join(
    DEPS,
    `@fontsource/jetbrains-mono/files/jetbrains-mono-latin-${weight}-normal.woff2`,
  );
  const b64 = fs.readFileSync(file).toString('base64');
  return `@font-face{font-family:'JetBrains Mono';font-weight:${weight};font-style:normal;font-display:block;src:url(data:font/woff2;base64,${b64}) format('woff2');}`;
};
const inter = fs.readFileSync(path.join(DEPS, '@fontsource-variable/inter/files/inter-latin-wght-normal.woff2')).toString('base64');
const FONTS = [400, 600, 700].map(font).join('\n') +
  `\n@font-face{font-family:'Inter';font-weight:100 900;font-style:normal;font-display:block;src:url(data:font/woff2;base64,${inter}) format('woff2');}`;
const KIT_CSS = fs.readFileSync(path.join(HERE, 'kit/style.css'), 'utf8');

const names = process.argv.slice(2).length
  ? process.argv.slice(2)
  : fs
      .readdirSync(HERE)
      .filter((d) => fs.existsSync(path.join(HERE, d, 'main.js')));

// `teardown-kit/x.js` and `cutaway-kit/x.js` both resolve to sims/kit/x.js (the two skills ship the same kit).
const kitPlugin = {
  name: 'teardown-kit',
  setup(b) {
    b.onResolve({filter: /^(teardown|cutaway)-kit\//}, (args) => ({path: path.join(HERE, 'kit', args.path.replace(/^[a-z]+-kit\//, ''))}));
  },
};

for (const arg of names) {
  const dir = fs.existsSync(path.join(HERE, arg, 'main.js')) ? path.join(HERE, arg) : path.resolve(arg);
  if (!fs.existsSync(path.join(dir, 'main.js'))) {
    console.error(`no main.js in ${dir}`);
    process.exit(1);
  }
  const name = path.basename(dir);
  const t0 = Date.now();
  const cfgFile = path.join(dir, 'build.json');
  const bcfg = fs.existsSync(cfgFile) ? JSON.parse(fs.readFileSync(cfgFile, 'utf8')) : {};
  const swap = bcfg.swap || {};
  const external = bcfg.external || {};
  const assets = [];
  const plugins = Object.keys(external).length
    ? [
        {
          name: 'external',
          setup(b) {
            b.onResolve({filter: /\.glb$/}, (args) => {
              const base = path.basename(args.path);
              if (!external[base]) return undefined;
              const src = path.join(args.resolveDir, path.dirname(args.path), external[base]);
              if (!assets.includes(src)) assets.push(src);
              return {path: external[base], namespace: 'ext'};
            });
            b.onLoad({filter: /.*/, namespace: 'ext'}, (args) => ({contents: `export default ${JSON.stringify('url:' + args.path)};`, loader: 'js'}));
          },
        },
      ]
    : Object.keys(swap).length
    ? [
        {
          name: 'swap',
          setup(b) {
            b.onResolve({filter: /\.glb$/}, (args) => {
              const base = path.basename(args.path);
              if (!swap[base]) return undefined;
              return {path: path.join(args.resolveDir, path.dirname(args.path), swap[base])};
            });
          },
        },
      ]
    : [];
  const split = !!bcfg.split;
  const APP = path.join(DIST, 'app');
  if (split) { fs.rmSync(APP, {recursive: true, force: true}); fs.mkdirSync(APP, {recursive: true}); }
  const res = await esbuild.build({
    plugins: [kitPlugin, ...plugins],
    entryPoints: [path.join(dir, 'main.js')],
    ...(split ? {outdir: APP, splitting: true, entryNames: 'main-[hash]', chunkNames: '[name]-[hash]'} : {}),
    bundle: true,
    nodePaths: [DEPS],
    format: 'esm',
    minify: !process.env.SIMS_DEBUG,
    write: false,
    target: 'es2022',
    legalComments: 'none',
    loader: {'.glb': 'base64', '.woff2': 'base64'},
    logLevel: 'warning',
  });
  let js = '';
  let entry = '';
  let fonts = FONTS;
  if (split) {
    // the script, its lazy chunks and the fonts become files in dist/app/, named by content hash
    for (const f of res.outputFiles) {
      fs.writeFileSync(f.path, f.contents);
      if (/^main-/.test(path.basename(f.path))) entry = path.basename(f.path); // the entry; chunks (sound, shared) are named for what they hold
    }
    if (!entry) throw new Error('split build: no entry file');
    fs.copyFileSync(path.join(DEPS, '@fontsource-variable/inter/files/inter-latin-wght-normal.woff2'), path.join(APP, 'inter-var.woff2'));
    fonts = `@font-face{font-family:'Inter';font-weight:100 900;font-style:normal;font-display:swap;src:url(app/inter-var.woff2) format('woff2');}`;
    // what the page ships from others, with their own notices (the bundler strips comments)
    fs.writeFileSync(path.join(APP, 'licences.txt'), ['Third-party software and fonts in this page', ...[['three.js', 'three'], ['Inter (font)', '@fontsource-variable/inter']].map(([n, d]) => `${'='.repeat(72)}\n${n}\n${'='.repeat(72)}\n\n${fs.readFileSync(path.join(DEPS, d, 'LICENSE'), 'utf8').trim()}`), ...['teardown', 'cutaway'].map((n) => `${'='.repeat(72)}\n${n} (the kit this page is built with)\n${'='.repeat(72)}\n\n${fs.readFileSync(path.join(HERE, '../licenses', `${n}-LICENSE.txt`), 'utf8').trim()}`)].join('\n\n') + '\n');
  } else js = res.outputFiles[0].text.replace(/<\/script/g, '<\\/script');
  const css = fs.existsSync(path.join(dir, 'style.css')) ? fs.readFileSync(path.join(dir, 'style.css'), 'utf8') : '';
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${name}</title>
${split ? '<link rel="icon" href="data:,">\n' : ''}<style>
${fonts}
${split ? '*{box-sizing:border-box}html,body{margin:0;height:100%}' : KIT_CSS}
${css}
</style>
</head>
<body>
<div id="app"></div>
${split ? '<noscript><p style="position:fixed;inset:0;z-index:30;display:grid;place-content:center;margin:0;padding:24px;background:#f1f2f0;font-family:system-ui,sans-serif">This page needs JavaScript to draw the aircraft.</p></noscript>\n' : ''}${split ? `<div id="load" role="status"><b>AH-64D Apache Longbow</b><div class="bar"><i></i></div><span>Loading</span></div>
<script type="module" src="app/${entry}" onerror="document.querySelector('#load span').textContent='The page could not load. Check the connection and reload.'"></script>` : `<script type="module">
${js}
</script>`}
</body>
</html>
`;
  const out = path.join(DIST, `${name}.html`);
  fs.writeFileSync(out, html);
  const listFile = path.join(DIST, `${name}.assets.json`);
  assets.push(...(bcfg.files || []).map((f) => path.join(DEPS, f)));
  if (assets.length) {
    for (const a of assets) fs.copyFileSync(a, path.join(DIST, path.basename(a)));
    fs.writeFileSync(listFile, JSON.stringify(assets.map((a) => path.basename(a))));
  } else if (fs.existsSync(listFile)) fs.rmSync(listFile);
  console.log(`${out}  ${(html.length / 1024).toFixed(0)} KB  ${Date.now() - t0} ms`);
}
