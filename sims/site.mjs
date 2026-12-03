// node sims/site.mjs : out/dist/apache-demo.html -> index.html for GitHub Pages, with the share card's meta tags, and out/dist/app/ -> app/ (script, sound chunk, fonts).
import fs from 'node:fs';
const URL = 'https://simsi2027.github.io/Apache-Teardown/';
const T = 'Apache teardown: an AH-64D Longbow that takes itself apart';
const D = 'An interactive 3D study model of the AH-64D Apache Longbow, built in code. Open the engines, rotor head and drivetrain, and watch one model run them all.';
const icon = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Cpath d='M4 4l24 24M28 4L4 28' stroke='%231b1e1c' stroke-width='3'/%3E%3Ccircle cx='16' cy='16' r='5' fill='%23ff5a1f'/%3E%3C/svg%3E";
const meta = `<title>${T}</title>
<meta name="description" content="${D}">
<link rel="canonical" href="${URL}"><link rel="icon" href="${icon}">
<meta property="og:type" content="website"><meta property="og:url" content="${URL}"><meta property="og:title" content="${T}"><meta property="og:description" content="${D}">
<meta property="og:image" content="${URL}media/card.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="AH-64D Apache with its port side opened up">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${T}"><meta name="twitter:description" content="${D}"><meta name="twitter:image" content="${URL}media/card.jpg">`;
const h = fs.readFileSync('out/dist/apache-demo.html', 'utf8').replace('<link rel="icon" href="data:,">\n', '').replace('<title>apache-demo</title>', () => meta);
fs.rmSync('app', {recursive: true, force: true}); fs.cpSync('out/dist/app', 'app', {recursive: true});
fs.writeFileSync('index.html', h);
console.log('index.html', (h.length / 1024).toFixed(0), 'KB');
