// Colours measured off the photos (SPEC section 5). One shader hook gives every surface the same extras: panel lines and
// wear on the skin, a dissolve for panels that open, the orange of the working part, and the white-hot thermal view.
// The hook works in rest coordinates (the geometry's own), so nothing slides when a part moves.
import * as THREE from 'three';
import {rng} from '../kit/util.js';
import {makeScreens} from './cockpit.js';

export const ACCENT = '#ff5a1f';
const U = {uX: {value: 0}, uThermal: {value: 0}, uPower: {value: 0}, uNr: {value: 0}, uSkin: {value: null}, uAccent: {value: new THREE.Color(ACCENT)}};
export const UNI = U;

// name: [colour, roughness, metalness, class]. Classes: skin, glass, blade, gear, store (exterior) or in (internal).
const DEF = {
  skin: ['#6c6a64', 0.72, 0.0, 'skin'],
  skin2: ['#605e58', 0.74, 0.0, 'skin'],
  turret: ['#54544e', 0.6, 0.0, 'gear'],
  void: ['#131416', 0.85, 0.0, 'gear'],
  seal: ['#a7a8a1', 0.6, 0.0, 'gear'],
  antenna: ['#45443f', 0.66, 0.0, 'skin'],
  blade: ['#4a4845', 0.62, 0.0, 'blade'],
  tyre: ['#1c1d21', 0.9, 0.0, 'gear'],
  strut: ['#47453e', 0.55, 0.2, 'gear'],
  store: ['#605e57', 0.66, 0.0, 'store'],
  bay: ['#767244', 0.68, 0.0, 'in'],
  rib: ['#8c8757', 0.6, 0.05, 'in'],
  rim: ['#a39d6e', 0.6, 0.0, 'in'],
  box: ['#5d605c', 0.55, 0.1, 'in'],
  dark: ['#23241f', 0.6, 0.1, 'in'],
  gearbox: ['#719c92', 0.5, 0.05, 'in'],
  wire: ['#8e7f3c', 0.6, 0.0, 'in'],
  steel: ['#a3a39e', 0.46, 0.8, 'in'],
  engine: ['#6f6b64', 0.48, 0.75, 'in'],
  hot: ['#6a5e54', 0.5, 0.7, 'in'],
  head: ['#3d3c37', 0.52, 0.35, 'in'],
  line: ['#b7b9b4', 0.45, 0.6, 'in'],
  hose: ['#1f201e', 0.75, 0.0, 'in'],
  cabin: ['#1e1f1f', 0.72, 0.0, 'in'],
  seat: ['#262724', 0.88, 0.0, 'in'],
  strap: ['#55564a', 0.85, 0.0, 'in'],
  armour: ['#3a3c38', 0.6, 0.1, 'in'],
  tank: ['#33342f', 0.8, 0.0, 'in'],
  brass: ['#857a58', 0.5, 0.55, 'in'],
  screen: ['#050807', 0.3, 0.0, 'in'],
};
const baseOf = (key) => key.split('|')[0];
// optics: colour, roughness, metalness
const OPTIC = {lens: ['#565260', 0.05, 0.9], lens2: ['#3d372b', 0.06, 0.9], mirror: ['#b0a79d', 0.09, 1], lampW: ['#8d908a', 0.16, 0.1], lampR: ['#5a120d', 0.14, 0.1], lampG: ['#0e3d2a', 0.14, 0.1]};
export const matClass = (key) => (baseOf(key) === 'glass' || OPTIC[baseOf(key)] ? 'glass' : DEF[baseOf(key)][3]);
// how warm a material runs at full power in the thermal view
const HEAT = {engine: 0.55, hot: 1.0, gearbox: 0.42, steel: 0.3, head: 0.12, tyre: 0.02};

/** Panel lines, rivets, doors and wear, tiled 4.8 x 2.4 m. R colour, G height, B roughness; 160/128/128 is neutral. */
function skinTexture(size, aniso = 16) {
  const W = size;
  const H = size / 2;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const x = c.getContext('2d');
  const m = W / 4.8; // pixels per metre
  const R = rng(41);
  x.fillStyle = 'rgb(160,128,128)';
  x.fillRect(0, 0, W, H);
  for (let i = 0; i < 260; i++) {
    const px = R() * W;
    const py = R() * H;
    const r = (0.04 + R() * 0.28) * m;
    const v = R() < 0.6 ? 132 : 184;
    const a = 0.1 + 0.12 * R();
    for (const ox of [-W, 0, W]) for (const oy of [-H, 0, H]) {
      if (px + ox + r < 0 || px + ox - r > W || py + oy + r < 0 || py + oy - r > H) continue;
      const g = x.createRadialGradient(px + ox, py + oy, 0, px + ox, py + oy, r);
      g.addColorStop(0, `rgba(${v},128,${v < 150 ? 100 : 150},${a})`);
      g.addColorStop(1, `rgba(${v},128,128,0)`);
      x.fillStyle = g;
      x.fillRect(px + ox - r, py + oy - r, 2 * r, 2 * r);
    }
  }
  // fluid streaks run down
  for (let i = 0; i < 90; i++) {
    const px = R() * W;
    const py = R() * H;
    const l = (0.08 + R() * 0.4) * m;
    const g = x.createLinearGradient(0, py, 0, py + l);
    g.addColorStop(0, `rgba(112,128,104,${0.16 + 0.2 * R()})`);
    g.addColorStop(1, 'rgba(112,128,128,0)');
    x.fillStyle = g;
    x.fillRect(px, py, (0.004 + R() * 0.012) * m, l);
  }
  // mottling a hand wide, and long faint rain streaks: the skin never has one flat tone
  for (let i = 0; i < 620; i++) {
    const px = R() * 4.8 * m; const py = R() * 2.4 * m; const r = (0.02 + R() * R() * 0.14) * m; const dark = R() < 0.62;
    const g = x.createRadialGradient(px, py, 0, px, py, r); g.addColorStop(0, dark ? `rgba(112,128,146,${0.06 + 0.16 * R()})` : `rgba(192,128,116,${0.06 + 0.12 * R()})`); g.addColorStop(1, dark ? 'rgba(112,128,146,0)' : 'rgba(192,128,116,0)');
    x.fillStyle = g; x.save(); x.translate(px, py); x.scale(1, 0.5 + R()); x.translate(-px, -py); x.fillRect(px - r, py - r, 2 * r, 2 * r); x.restore();
  }
  for (let i = 0; i < 420; i++) {
    const px = R() * W; const l = (0.1 + R() * R() * 0.8) * m; const py = R() * H - l * 0.3; const v = R() < 0.65 ? '84,128,150' : '212,128,112';
    const g = x.createLinearGradient(0, py, 0, py + l); g.addColorStop(0, `rgba(${v},0)`); g.addColorStop(0.15, `rgba(${v},${0.05 + 0.15 * R()})`); g.addColorStop(1, `rgba(${v},0)`);
    x.fillStyle = g; x.fillRect(px, py, (0.003 + R() * R() * 0.026) * m, l);
  }
  const line = (x0, y0, x1, y1) => {
    x.strokeStyle = 'rgba(100,122,140,0.26)'; x.lineWidth = 0.026 * m;
    x.beginPath(); x.moveTo(x0 * m, y0 * m); x.lineTo(x1 * m, y1 * m); x.stroke();
    // dirt gathers along the seam in uneven patches, and runs down from the level ones
    const len = Math.hypot(x1 - x0, y1 - y0);
    for (let d = 0; d < len; d += 0.05) {
      const k = d / len; const px = (x0 + (x1 - x0) * k) * m; const py = (y0 + (y1 - y0) * k) * m; const q = (0.02 + R() * 0.07) * m; const a = R() * R() * 0.5;
      const g = x.createRadialGradient(px, py, 0, px, py, q); g.addColorStop(0, `rgba(70,126,150,${a})`); g.addColorStop(1, 'rgba(70,126,150,0)'); x.fillStyle = g; x.fillRect(px - q, py - q, 2 * q, 2 * q);
      if (y0 === y1 && R() < 0.3) { const l = (0.05 + R() * 0.3) * m; const h = x.createLinearGradient(0, py, 0, py + l); h.addColorStop(0, `rgba(66,126,150,${0.15 + 0.3 * R()})`); h.addColorStop(1, 'rgba(66,126,150,0)'); x.fillStyle = h; x.fillRect(px, py, (0.003 + R() * 0.014) * m, l); }
    }
    x.strokeStyle = 'rgb(58,52,168)'; x.lineWidth = Math.max(1.4, 0.0085 * m);
    x.beginPath(); x.moveTo(x0 * m, y0 * m); x.lineTo(x1 * m, y1 * m); x.stroke();
  };
  const rivet = (px, py, r = 0.0052) => {
    x.fillStyle = 'rgb(84,92,150)';
    x.beginPath(); x.arc(px * m, py * m, r * m * 1.5, 0, 7); x.fill();
    x.fillStyle = 'rgb(168,176,120)';
    x.beginPath(); x.arc(px * m, py * m, r * m, 0, 7); x.fill();
  };
  // every panel between two lines has its own tone: sun-bleached, replaced, oil-stained
  const PX = [0.0, 0.62, 1.02, 1.74, 2.3, 2.96, 3.5, 4.22, 4.8]; const PY = [0.0, 0.46, 0.98, 1.36, 1.92, 2.4];
  for (let i = 0; i < 8; i++) for (let j = 0; j < 5; j++) { const d = R(); x.fillStyle = d < 0.45 ? `rgba(118,128,140,${0.12 + 0.34 * R()})` : `rgba(186,128,116,${0.08 + 0.26 * R()})`; x.fillRect(PX[i] * m, PY[j] * m, (PX[i + 1] - PX[i]) * m, (PY[j + 1] - PY[j]) * m); }
  const XS = [0.0, 0.62, 1.02, 1.74, 2.3, 2.96, 3.5, 4.22];
  const YS = [0.0, 0.46, 0.98, 1.36, 1.92];
  XS.forEach((a, i) => line(a, i % 3 === 1 ? 0.46 : 0, a, i % 3 === 2 ? 1.36 : 2.4));
  YS.forEach((a, i) => line(i % 2 ? 0.62 : 0, a, i % 2 ? 4.22 : 4.8, a));
  for (const a of XS) for (let y = 0.02; y < 2.4; y += 0.034) { rivet(a + 0.018, y); rivet(a - 0.018, y); }
  for (const b of YS) for (let a = 0.02; a < 4.8; a += 0.034) rivet(a, b + 0.018);
  // access doors with quarter-turn fasteners
  const doors = [[0.12, 0.1, 0.36, 0.26], [0.72, 0.56, 0.22, 0.32], [1.16, 0.08, 0.42, 0.3], [1.86, 0.52, 0.32, 0.36], [2.42, 1.04, 0.4, 0.24], [3.06, 0.1, 0.3, 0.28], [3.58, 0.56, 0.48, 0.34], [0.14, 1.46, 0.36, 0.36], [1.14, 1.46, 0.44, 0.36], [3.04, 1.44, 0.34, 0.4], [4.3, 1.02, 0.38, 0.26], [2.04, 2.0, 0.2, 0.3], [4.34, 2.0, 0.34, 0.3]];
  for (const [a, b, w, h] of doors) {
    x.strokeStyle = 'rgb(54,44,170)';
    x.lineWidth = Math.max(1.4, 0.009 * m);
    x.beginPath(); x.roundRect(a * m, b * m, w * m, h * m, 0.035 * m); x.stroke();
    x.fillStyle = `rgba(${R() < 0.5 ? 148 : 172},132,128,0.45)`;
    x.fill();
    for (const [fx, fy] of [[0.1, 0.12], [0.9, 0.12], [0.1, 0.88], [0.9, 0.88], [0.5, 0.12], [0.5, 0.88]]) rivet(a + w * fx, b + h * fy, 0.008);
  }
  // paint chips along the lines
  for (let i = 0; i < 420; i++) {
    const a = R() < 0.5 ? XS[(R() * XS.length) | 0] + (R() - 0.5) * 0.03 : R() * 4.8;
    const b = R() < 0.5 ? YS[(R() * YS.length) | 0] + (R() - 0.5) * 0.03 : R() * 2.4;
    x.fillStyle = `rgba(196,122,110,${0.25 + 0.4 * R()})`;
    x.fillRect(a * m, b * m, (0.002 + R() * 0.008) * m, (0.002 + R() * 0.005) * m);
  }
  // scuffs: short bright scratches where boots, tools and covers rub
  for (let i = 0; i < 260; i++) {
    const px = R() * W; const py = R() * H; const a = (R() - 0.5) * 1.2; const l = (0.01 + R() * R() * 0.07) * m;
    x.strokeStyle = `rgba(222,134,104,${0.2 + 0.4 * R()})`; x.lineWidth = Math.max(0.8, (0.001 + R() * 0.0025) * m); x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(a) * l, py + Math.sin(a) * l); x.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = aniso;
  return t;
}

const FRAG_PARS = /* glsl */ `
varying vec3 vRest; varying vec3 vRN;
uniform float uThermal, uPower, uNr, uWork, uDis, uHeat; uniform vec3 uAccent;
float h31(vec3 p){ p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float vn(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
  return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z); }
#ifdef SKIN
uniform sampler2D uSkin;
vec4 skinTex(){
  vec3 a = abs(vRN); vec3 dx = dFdx(vRest), dy = dFdy(vRest);
  vec2 uv, gx, gy;
  if (a.z >= a.x && a.z >= a.y) { uv = vec2(vRest.x, -vRest.y); gx = vec2(dx.x, -dx.y); gy = vec2(dy.x, -dy.y); }
  else if (a.y >= a.x) { uv = vec2(vRest.x, vRest.z + 0.7); gx = dx.xz; gy = dy.xz; }
  else { uv = vec2(vRest.z + 0.3, -vRest.y); gx = vec2(dx.z, -dx.y); gy = vec2(dy.z, -dy.y); }
  vec2 k = vec2(1.0/4.8, 1.0/2.4);
#ifdef LITE
  return texture2D(uSkin, uv * k);
#else
  return textureGrad(uSkin, uv * k, gx * k, gy * k);
#endif
}
#endif
float spot(vec3 c, vec3 r){ vec3 d = (vec3(vRest.xy, abs(vRest.z)) - c) / r; return exp(-dot(d, d)); }
`;

const SKIN_MAP = /* glsl */ `
  vec4 tx = skinTex();
#ifdef LITE
  float gr = 0.5;
#else
  float gr = vn(vRest * vec3(1.3, 2.1, 1.7)) * 0.6 + vn(vRest * 5.0) * 0.4;
#endif
  diffuseColor.rgb *= max(0.2, 1.0 + (tx.r - 0.615) * 1.75) * (0.74 + 0.52 * gr);
  // dirt is brown, worn paint is grey; soot trails back from the exhausts onto the boom
  diffuseColor.rgb *= mix(vec3(0.985, 0.975, 0.93), vec3(1.0), smoothstep(0.36, 0.64, tx.r));
#ifndef LITE
  diffuseColor.rgb *= 1.0 - 0.34 * spot(vec3(9.3, 2.15, 0.6), vec3(1.5, 0.42, 0.6)) * (0.6 + 0.6 * gr);
#endif
  diffuseColor.rgb *= mix(vec3(0.80, 0.79, 0.775), vec3(1.0), smoothstep(0.7, 1.75, vRest.y));`;

const SKIN_BUMP = /* glsl */ `#include <normal_fragment_maps>
  { float h = tx.g * 0.0065; vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition);
    vec3 r1 = cross(sy, normal), r2 = cross(normal, sx); float det = dot(sx, r1) * faceDirection;
    vec3 g = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2);
    float lim = 1.4 * abs(det) / max(length(g), 1e-12);
    normal = normalize(max(abs(det), 1e-12) * normal - g * min(1.0, lim)); }`;

// white hot: skin soaks heat from what is under it; everything scales with the model's power and rotor speed
const THERMAL = /* glsl */ `#include <opaque_fragment>
  if (uThermal > 0.001) {
    float eng = spot(vec3(6.1, 2.25, 1.04), vec3(0.75, 0.42, 0.42));
    float exh = spot(vec3(7.55, 2.2, 1.0), vec3(0.42, 0.5, 0.5));
    float box = spot(vec3(4.96, 2.5, 0.0), vec3(0.55, 0.6, 0.6)) * 0.7 + spot(vec3(14.0, 3.0, 0.1), vec3(0.3)) * 0.7 + spot(vec3(13.0, 1.4, 0.0), vec3(0.28)) * 0.5;
    float ngb = spot(vec3(5.15, 2.33, 1.04), vec3(0.3)) * 0.6;
    float heat = (eng * 0.5 + exh * 1.05) * uPower + (box * 0.5 + ngb) * uNr + uHeat * (0.25 * uNr + 0.75 * uPower);
    float lum = dot(gl_FragColor.rgb, vec3(0.3, 0.6, 0.1));
    float fres = 1.0 - abs(dot(normalize(vViewPosition), normal));
    float v = 0.17 + 0.3 * sqrt(max(lum, 0.0)) + 0.10 * fres + heat * 0.95;
    v = v / (1.0 + 0.16 * v * v);
    gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(v * v * 1.05), uThermal);
  }`;

// pulled apart, every piece also leaves its neighbours: aOut holds its way (geo.js)
const apart = (v) => 'attribute vec4 aOut; uniform float uX;\n' + v.replace('#include <project_vertex>', 'transformed += aOut.xyz * uX;\n#include <project_vertex>');
const loose = (m, key) => { m.onBeforeCompile = (sh) => {
  // a pane keeps its reflections at full strength, however clear it is, and they hide what is behind it
  if (key === 'glass') sh.fragmentShader = sh.fragmentShader.replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n normal = normalize(normal + 0.05 * vec3(sin(vViewPosition.x * 2.3 + vViewPosition.y), sin(vViewPosition.y * 2.9), 0.0));').replace('#include <opaque_fragment>', 'float rf = dot(totalSpecular, vec3(0.3, 0.6, 0.1)); gl_FragColor = vec4((outgoingLight - totalSpecular) * diffuseColor.a + totalSpecular, mix(diffuseColor.a, 1.0, clamp(rf * 0.8, 0.0, 0.85)));').replace('#include <premultiplied_alpha_fragment>', '');
  sh.uniforms.uX = U.uX; sh.vertexShader = apart(sh.vertexShader); if (key === 'depth') return;
  // glass is cold and grey in the thermal view
  sh.uniforms.uThermal = U.uThermal; sh.fragmentShader = 'uniform float uThermal;\n' + sh.fragmentShader.replace('#include <dithering_fragment>', '#include <dithering_fragment>\n gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.05 + 0.35 * dot(gl_FragColor.rgb, vec3(0.333))) * gl_FragColor.a, uThermal);');
}; m.customProgramCacheKey = () => `apart-${key}`; return m; };
/** The shadows follow the pieces. */
export const depthMaterial = () => loose(new THREE.MeshDepthMaterial({depthPacking: THREE.RGBADepthPacking}), 'depth');
const WORKTAGS = new Set(['input', 'engine2', 'gears', 'mast', 'tailshaft', 'finshaft']);
/** What glass and optics see: set by stage.js, and again when the graphics come back. */
export const sky = {tex: null};
export function makeMaterials({texSize = 4096} = {}) {
  const screens = makeScreens();
  U.uSkin.value = skinTexture(texSize, texSize <= 1024 ? 1 : 16);
  const cache = new Map();
  // only the skins that open need discard: without it the GPU can skip hidden pixels
  const hook = (m, base, cls, key, lite = null) => {
    const tag = key.split('|')[1]; const dis = !!tag && !WORKTAGS.has(tag); const wipe = tag === 'blades';
    const skin = cls === 'skin' || cls === 'store';
    m.userData.u = lite ? lite.userData.u : {uWork: {value: 0}, uDis: {value: 0}, uHeat: {value: HEAT[base] || 0}};
    m.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, U, m.userData.u);
      sh.vertexShader = 'varying vec3 vRest; varying vec3 vRN;\n' + apart(sh.vertexShader).replace('#include <begin_vertex>', '#include <begin_vertex>\n vRest = position; vRN = normal;');
      let f = (skin ? '#define SKIN\n' : '') + (lite ? '#define LITE\n' : '') + (dis ? '#define DISSOLVE\n' : '') + (wipe ? '#define WIPE\n' : '') + FRAG_PARS + sh.fragmentShader;
      f = f.replace('#include <map_fragment>', /* glsl */ `
        #ifdef DISSOLVE
        #ifdef WIPE
        // the rotor blades draw in from the tip to the hub
        if (uDis > 0.001 && distance(vRest.xz, vec2(4.96, 0.0)) > mix(7.5, 1.0, uDis)) discard;
        #else
        if (uDis > 0.001) { float n = vn(vRest * 9.0) * 0.6 + vn(vRest * 34.0) * 0.4; if (n < uDis * 1.04) discard; }
        #endif
        #endif
        ${skin ? SKIN_MAP : lite ? '' : 'diffuseColor.rgb *= 0.9 + 0.2 * vn(vRest * 14.0);'}
        diffuseColor.rgb = mix(diffuseColor.rgb, uAccent, uWork * 0.97);`);
      if (skin && !lite) {
        f = f.replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n roughnessFactor = clamp(roughnessFactor + (tx.b - 0.5) * 0.5, 0.46, 1.0);');
        f = f.replace('#include <normal_fragment_maps>', SKIN_BUMP);
      }
      f = f.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance += uAccent * uWork * 0.16; // enough to be seen in a dark bay, not enough to flatten the part');
      sh.fragmentShader = f.replace('#include <opaque_fragment>', THERMAL);
    };
    m.customProgramCacheKey = () => `apache-${skin ? 'skin' : 'plain'}${lite ? '-lite' : ''}${dis ? '-cut' : ''}${wipe ? '-wipe' : ''}${base === 'screen' ? '-screen' : ''}`;
    return m;
  };
  /** key: 'steel', 'skin|boom' (a cut group) or 'steel|tail' (a work group): same look, its own switch. */
  const get = (key) => {
    let m = cache.get(key);
    if (m) return m;
    const base = baseOf(key);
    if (base === 'glass') {
      m = new THREE.MeshPhysicalMaterial({color: '#22303c', roughness: 0.03, metalness: 0, ior: 1.6, transparent: true, premultipliedAlpha: true, opacity: 0.3, envMap: sky.tex, envMapIntensity: 0.62, depthWrite: false});
    } else if (OPTIC[base]) {
      const [c, r, me] = OPTIC[base];
      m = new THREE.MeshPhysicalMaterial({color: c, roughness: r, metalness: me, clearcoat: base === 'mirror' ? 0 : 1, clearcoatRoughness: 0.04, envMap: sky.tex, envMapIntensity: base === 'mirror' ? 0.95 : 0.8});
    } else {
      const [c, r, me, cls] = DEF[base];
      m = hook(new THREE.MeshStandardMaterial({color: c, roughness: r, metalness: me, envMapIntensity: 0.75}), base, cls, key);
      if (base === 'screen') { m.emissive.set('#ffffff'); m.emissiveMap = screens.tex; m.emissiveIntensity = 0.9; }
    }
    if (base === 'glass' || OPTIC[base]) loose(m, base === 'glass' ? 'glass' : 'optic');
    m.name = key;
    cache.set(key, m);
    return m;
  };
  const groups = {};
  // the cheap twin of a material for the lowest quality steps: diffuse only, no noise, same switches (they share uniforms)
  const lites = new Map();
  const lite = (m) => {
    let l = lites.get(m); if (l) return l;
    const b = baseOf(m.name);
    if (b === 'glass') l = new THREE.MeshBasicMaterial({color: '#59615f', transparent: true, opacity: 0.3, side: THREE.DoubleSide, depthWrite: false});
    else if (OPTIC[b]) l = new THREE.MeshLambertMaterial({color: {mirror: '#77736e', lens: '#1a2140', lens2: '#1b1d16'}[b] || OPTIC[b][0], emissive: '#04060f'});
    else { l = hook(new THREE.MeshLambertMaterial({color: m.color, emissive: m.emissive, emissiveMap: m.emissiveMap, emissiveIntensity: m.emissiveIntensity}), b, DEF[b][3], m.name, m); }
    if (b === 'glass' || OPTIC[b]) loose(l, b === 'glass' ? 'glass-lite' : 'optic-lite');
    l.name = m.name; lites.set(m, l); return l;
  };
  return {
    get, lite, screens,
    all: () => [...cache.values()],
    sky(tex) { sky.tex = tex; for (const m of cache.values()) if (m.envMap) m.envMap = tex; },
    /** Set a uniform on every material of a group tag. */
    set(tag, u, v) {
      const g = (groups[tag] ??= [...cache.entries()].filter(([k]) => k.split('|')[1] === tag).map(([, m]) => m));
      for (const m of g) if (m.userData.u) m.userData.u[u].value = v;
    },
  };
}

/** The x-ray shell: ink at the silhouette, nearly clear face on. */
export const ghostMaterial = () => new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: {uA: {value: 0}, uF: {value: 0}, uCol: {value: new THREE.Color('#3d4a52')}},
  vertexShader: 'varying vec3 vN; varying vec3 vP; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalMatrix * normal; vP = -mv.xyz; gl_Position = projectionMatrix * mv; }',
  fragmentShader: 'uniform vec3 uCol; uniform float uA; uniform float uF; varying vec3 vN; varying vec3 vP; void main(){ float f = pow(clamp(1.0 - abs(dot(normalize(vN), normalize(vP))), 0.0, 1.0), 2.2); gl_FragColor = vec4(mix(uCol, vec3(0.115, 0.106, 0.092), uF), mix(0.018 + 0.34 * f, 0.6, uF) * mix(uA, 1.0, uF)); }',
});
