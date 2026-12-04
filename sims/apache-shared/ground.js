// The airfield of Fly mode: textured land that fades to a horizon, the pad, a landing spot, things of known size, and the rotor's wash on all of it.
// Land and marks are one shader (stage.js puts GLSL into the floor). Everything that stands up is one mesh, its shadows a second, the dust a third.
// Page axes: north is -x, west is +z, metres.
import * as THREE from 'three';
import {SPOT} from './challenge.js';

const rand = (s) => () => ((s = (s * 48271) % 2147483647) / 2147483647);

/** 256 x 256 repeating noise: r fine grain, g soft patches, b tufts. */
export function landTexture() {
  const N = 256; const d = new Uint8Array(N * N * 4); const r = rand(91);
  const layer = (n) => { const g = Float32Array.from({length: n * n}, r); const s = (x) => x * x * (3 - 2 * x); return (x, y) => { const fx = (x / N) * n; const fy = (y / N) * n; const a = Math.floor(fx); const b = Math.floor(fy); const u = s(fx - a); const v = s(fy - b); const q = (i, j) => g[((j + n) % n) * n + ((i + n) % n)]; return (q(a, b) * (1 - u) + q(a + 1, b) * u) * (1 - v) + (q(a, b + 1) * (1 - u) + q(a + 1, b + 1) * u) * v; }; };
  const L = [5, 11, 23, 47, 96, 128, 256].map(layer); const mix = (w, x, y) => { let t = 0; let k = 0; w.forEach((a, i) => { if (a) { t += a * L[i](x, y); k += a; } }); return t / k; };
  const put = (v, k) => Math.max(0, Math.min(255, 128 + (v - 0.5) * k));
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const i = (y * N + x) * 4; d[i] = put(mix([0, 0, 0, 1, 2, 2, 3], x, y), 420); d[i + 1] = put(mix([6, 4, 2, 1, 0.5, 0, 0], x, y), 430); d[i + 2] = put(mix([0, 0, 3, 2, 1, 0, 0], x, y), 430); d[i + 3] = 255; }
  const t = new THREE.DataTexture(d, N, N, THREE.RGBAFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.anisotropy = 8; t.needsUpdate = true; return t;
}

const hex = (h) => { const c = new THREE.Color(h); return `vec3(${[c.r, c.g, c.b].map((x) => x.toFixed(4)).join()})`; };
/** vec3 land(p): the ground's colour at a point, in metres from the pad. Needs bx() and w from the floor shader. */
export const LAND = `uniform sampler2D uTex; uniform vec4 uWash, uDisc; uniform float uTime, uTh;
  float cov(float d, float f){ return 1.0 - smoothstep(-0.5 * f, 0.5 * f, d); }
  vec3 land(vec2 p, float f){
    vec3 a = texture2D(uTex, p / 7.3).rgb, b = texture2D(uTex, p.yx / 53.0 + 0.37).rgb, c = texture2D(uTex, p / 611.0 + 0.11).rgb;
    float dry = smoothstep(0.47, 0.72, b.g * 0.5 + c.g * 0.5);
    vec3 g = mix(mix(${hex('#a0a78a')}, ${hex('#b1b298')}, c.b), ${hex('#c8bea5')}, dry * 0.8);
    float tile = floor(p.y / 4.0); g *= 1.0 + 0.035 * (mod(tile, 2.0) * 2.0 - 1.0) * (1.0 - dry) * (1.0 - smoothstep(1.0, 4.0, f)); // mown in strips
    g *= 1.0 + (a.r - 0.5) * 0.34 + (a.b - 0.5) * 0.16 + (b.b - 0.5) * 0.2;
    // wash: the grass flattens and the dust runs outwards in streaks
    vec2 q = p - uWash.xy; float r = length(q); float ring = uWash.z * smoothstep(3.0, 8.0, r) * (1.0 - smoothstep(13.0, 34.0, r));
    if (ring > 0.004) { float an = atan(q.y, q.x) * 0.15915; float s = textureLod(uTex, vec2(an * 5.0, r * 0.035 - uTime * 0.42), 1.5).g * 0.6 + textureLod(uTex, vec2(an * 9.0, r * 0.09 - uTime * 0.95), 1.0).b * 0.4; g = mix(g, g * (0.74 + 0.66 * s), ring); }
    // concrete: the apron with the pad, a strip to the north, the landing spot
    float ap = bx(p, vec2(0.0), vec2(17.0)); float st = bx(p, vec2(-460.0, 0.0), vec2(443.0, 6.0)); float sd = length(p - vec2(${SPOT.x.toFixed(1)}, ${SPOT.z.toFixed(1)}));
    float sp = sd - ${(SPOT.r + 2).toFixed(1)}; float con = min(min(ap, st), sp);
    float k = cov(con, f);
    if (k > 0.0) {
      vec2 cell = floor(p / 4.25 + 0.5); float h = fract(sin(dot(cell, vec2(12.9, 78.2))) * 43758.5); vec2 j = abs(fract(p / 4.25) - 0.5) * 4.25;
      vec3 s = ${hex('#c2c3bd')} * (0.96 + 0.07 * h) * (1.0 + (a.r - 0.5) * 0.1 + (b.g - 0.5) * 0.18);
      s *= 1.0 - 0.22 * (1.0 - smoothstep(0.02, 0.02 + f, min(j.x, j.y))) * (1.0 - smoothstep(0.1, 0.6, f));
      // white paint
      float rr = length(p); float d = min(abs(rr - 9.6) - 0.22, abs(rr - 4.6) - 0.09);
      d = min(d, min(min(bx(p, vec2(0.0, 1.5), vec2(2.3, 0.3)), bx(p, vec2(0.0, -1.5), vec2(2.3, 0.3))), bx(p, vec2(0.0), vec2(0.3, 1.5))));
      if (p.x < -18.0 && st < 0.0) { d = min(d, max(abs(p.y) - 0.15, abs(fract(p.x / 12.0) - 0.5) * 12.0 - 3.0)); d = min(d, abs(abs(p.y) - 5.4) - 0.1); d = min(d, max(abs(fract(p.x / 100.0 + 0.5) - 0.5) * 100.0 - 0.5, abs(p.y) - 4.6)); }
      vec2 o = p - vec2(${SPOT.x.toFixed(1)}, ${SPOT.z.toFixed(1)}); d = min(d, abs(sd - ${SPOT.r.toFixed(1)}) - 0.2); d = min(d, abs(sd - 1.5) - 0.12); d = min(d, min(bx(o, vec2(-4.2, 0.0), vec2(1.3, 0.16)), max(abs(abs(o.y) - (o.x + 5.9) * 0.8) - 0.2, abs(o.x + 5.1) - 0.75)));
      g = mix(g, mix(s, ${hex('#f4f4f0')}, cov(d, f) * (0.82 + 0.18 * a.r)), k);
    }
    // the rotor's own shadow, blade by blade
    vec2 v = p - uDisc.xy; float rd = length(v);
    if (uDisc.w > 0.0 && rd < 7.4) { float sw = 0.0; for (int i = 0; i < 2; i++) { float t = uDisc.z + float(i) * 1.5707963; vec2 u = vec2(-sin(t), -cos(t)); sw = max(sw, cov(abs(dot(v, vec2(-u.y, u.x))) - 0.27, f + 0.05)); } g *= 1.0 - uDisc.w * (0.07 + 0.3 * sw) * cov(rd - 7.3, f + 0.1); }
    return g; }`;

/** Everything that stands on the field. Sizes are real: a person, a truck, cones, posts, trees, a hangar. */
function scenery(sun) {
  const pos = []; const nor = []; const col = []; const M = new THREE.Matrix4(); const C = new THREE.Color(); const r = rand(17); let leaf = 1;
  const add = (geo, x, y, z, c, yaw = 0, sx = 1, sy = 1, sz = 1) => { const g = geo.index ? geo.toNonIndexed() : geo.clone(); M.compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), yaw), new THREE.Vector3(sx, sy, sz)); g.applyMatrix4(M); C.set(c); const p = g.attributes.position.array; for (const v of p) pos.push(v); for (const v of g.attributes.normal.array) nor.push(v); for (let i = 0; i < p.length; i += 3) col.push(C.r, C.g, C.b, leaf); };
  const B = new THREE.BoxGeometry(1, 1, 1); const CY = new THREE.CylinderGeometry(0.5, 0.5, 1, 8); const CO = new THREE.ConeGeometry(0.5, 1, 8); const IC = new THREE.IcosahedronGeometry(0.5, 1);
  const BLOB = [0, 1, 2].map(() => { const g = new THREE.IcosahedronGeometry(0.5, 1); const p = g.attributes.position; const seen = {}; for (let i = 0; i < p.count; i++) { const k = [p.getX(i), p.getY(i), p.getZ(i)].map((v) => v.toFixed(3)).join(); const q = (seen[k] ??= 0.78 + r() * 0.42); const l = Math.hypot(p.getX(i), p.getY(i), p.getZ(i)); g.attributes.normal.setXYZ(i, p.getX(i) / l, p.getY(i) / l, p.getZ(i) / l); p.setXYZ(i, p.getX(i) * q, p.getY(i) * q, p.getZ(i) * q); } return g; }); // a rough crown
  const box = (x, y, z, w, h, d, c, yaw) => add(B, x, y + h / 2, z, c, yaw, w, h, d);
  for (const a of [-1, 1]) for (const b of [-1, 1]) for (const [i, j] of [[0, 0], [5.5, 0], [0, 5.5]]) { const x = a * (16.2 - i); const z = b * (16.2 - j); box(x, 0, z, 0.36, 0.04, 0.36, '#33373a'); add(CO, x, 0.4, z, '#d9571f', 0, 0.3, 0.72, 0.3); add(CY, x, 0.36, z, '#f0f0ec', 0, 0.19, 0.12, 0.19); }
  // a person, 1.76 m: boots, legs, a vest over the shoulders, arms, a head with a helmet
  const person = (x, z, yaw, vest) => { const s = Math.sin(yaw); const c = Math.cos(yaw); const at = (f, k) => [x + f * c + k * s, z - f * s + k * c]; const part = (g, f, y, k, col, w, h, d) => { const [a, q] = at(f, k); add(g, a, y, q, col, yaw, w, h, d); };
    for (const k of [-0.1, 0.1]) { part(CY, 0, 0.47, k, '#5a5f55', 0.17, 0.86, 0.18); part(B, -0.05, 0.05, k, '#2e302d', 0.28, 0.1, 0.11); part(CY, -0.02, 1.12, k * 2.7, '#5a5f55', 0.11, 0.62, 0.12); part(IC, -0.03, 0.79, k * 2.7, '#a98b74', 0.1, 0.13, 0.09); }
    part(CY, 0, 1.14, 0, vest, 0.27, 0.6, 0.43); part(IC, 0, 1.42, 0, vest, 0.28, 0.2, 0.5); part(IC, -0.01, 1.6, 0, '#a98b74', 0.2, 0.25, 0.18); part(IC, 0.01, 1.66, 0, '#4b524a', 0.26, 0.22, 0.24); };
  person(-15, 12.6, 0.4, '#d8d24a'); person(-16.2, -11.4, -0.5, '#d8d24a'); person(-33, 21.5, 1.2, '#7c8076');
  // a fuel truck, 7.8 m long
  { const x = -37; const z = 24; const c = '#8a8f80'; box(x + 1.1, 0.95, z, 5.4, 0.2, 2.3, '#4a4d48'); add(CY, x + 1.1, 2.05, z, c, 0, 2.1, 1, 2.1); add(new THREE.CylinderGeometry(1.1, 1.1, 5.2, 12).rotateZ(Math.PI / 2), x + 1.2, 2.2, z, c); box(x - 2.9, 0.75, z, 1.9, 2.0, 2.35, '#7c8174'); box(x - 3.6, 1.75, z, 0.6, 0.8, 2.1, '#37403f'); for (const w of [-2.7, 1.2, 2.9]) for (const s of [-1, 1]) add(new THREE.CylinderGeometry(0.52, 0.52, 0.36, 12).rotateX(Math.PI / 2), x + w, 0.52, z + s, '#2f3230'); }
  // hangar 34 x 22 x 9 m with a dark door, and a small tower
  { const x = -92; const z = 62; box(x, 0, z, 34, 7, 22, '#b9beb6'); for (let i = 0; i < 6; i++) box(x, 7 + i * 0.42, z, 34.6, 0.42, 22.6 - i * 3.6, '#a3a9a1'); for (let i = 0; i < 4; i++) box(x - 10.5 + i * 7, 0, z - 11.05, 6.7, 5.9, 0.2, i === 1 ? '#555b57' : '#8e958d'); box(x + 32, 0, z - 2, 5, 11, 5, '#c4c7c0'); box(x + 32, 11, z - 2, 6.4, 2.4, 6.4, '#4b5553'); box(x + 32, 13.4, z - 2, 7, 0.4, 7, '#b9beb6'); }
  for (let x = -30; x > -880; x -= 20) for (const s of [-1, 1]) { box(x, 0, s * 7, 0.16, 0.34, 0.16, '#e9e7df'); if (x % 100 === -10 || x % 100 === -90) box(x - (x % 100 === -10 ? 90 : 10), 0, s * 9, 0.14, 1.5, 1.3, '#d9571f'); }
  for (let x = -420; x <= 220; x += 8) for (const z of [104, -104]) box(x, 0, z, 0.12, 1.7, 0.12, '#6c716a'); for (const z of [104, -104]) for (const y of [0.6, 1.1, 1.6]) box(-100, y, z, 640, 0.035, 0.035, '#82877f');
  // trees: 5 to 13 m, in rows along the fields and in clumps
  // a crown is a heap of leaf clumps, dark and full at the bottom, on a short trunk. Colour alpha 0 marks leaves: the shader breaks them up
  const tree = (x, z, n = 4) => { if (Math.abs(z) < 30 && x < 40 && x > -930) return; const h = 5 + r() * 8; const w = h * (0.5 + r() * 0.32); const c = ['#6f765c', '#7b8066', '#666f58', '#868468'][Math.floor(r() * 4)]; add(CY, x, h * 0.12, z, '#5d564b', 0, h * 0.034, h * 0.26, h * 0.034);
    const t0 = r() * 6; leaf = 0; for (let k = 0; k < n; k++) { const a = t0 + k * 2.4; const u = k / (n - 1); const q = w * 0.27 * (1 - u * 0.8); const d = w * (0.66 - 0.2 * u) * (0.85 + r() * 0.3); add(BLOB[k % 3], x + Math.cos(a) * q, h * (0.36 + 0.44 * u), z + Math.sin(a) * q, c, r() * 6, d, h * (0.44 - 0.08 * u), d); } leaf = 1; };
  for (let i = 0; i < 120; i++) { const s = i % 2 ? 1 : -1; tree(-700 + i * 8 + r() * 5, s * (128 + r() * 9)); }
  for (let i = 0; i < 34; i++) { const a = r() * 6.283; const d = 190 + r() * 800; const x = Math.cos(a) * d; const z = Math.sin(a) * d; if (Math.abs(z) < 60) continue; for (let k = 0; k < 6; k++) tree(x + (r() - 0.5) * 44, z + (r() - 0.5) * 44, 3); }
  const g = new THREE.BufferGeometry(); for (const [k, v, n] of [['position', pos, 3], ['normal', nor, 3], ['color', col, 4]]) g.setAttribute(k, new THREE.Float32BufferAttribute(v, n));
  void sun; return g;
}

export function makeGround({paper, sun, tex}) {
  const U = {uBg: {value: paper.clone()}, uFly: {value: 0}, uUp: {value: 0}, uTh: {value: 0}, uC: {value: new THREE.Vector2()}, uTex: {value: tex}};
  const FOG = 'float fog(float r){ return smoothstep(110.0 + uUp * 3.0, 1050.0 + uUp * 4.0, r); }';
  const head = 'attribute vec4 color; varying vec3 c; varying float r; uniform vec2 uC; uniform float uFly, uUp, uTh; uniform vec3 uBg;';
  const geo = scenery();
  const S = `vec3(${sun.toArray().map((x) => x.toFixed(4)).join()})`;
  const solid = new THREE.Mesh(geo, new THREE.ShaderMaterial({toneMapped: false, uniforms: U,
    vertexShader: `${head} varying vec4 lf; void main(){ vec4 p = modelMatrix * vec4(position, 1.0); vec3 n = normalize(mat3(modelMatrix) * normal); c = color.rgb * (0.6 + 0.55 * max(0.0, dot(n, ${S})) + 0.1 * n.y); lf = vec4(p.xyz, 0.0); if (color.a < 0.5) { c = color.rgb * (0.5 + 0.62 * max(0.0, dot(n, ${S})) + 0.3 * n.y); lf.w = 1.0 + dot(n, normalize(cameraPosition - p.xyz)); } r = length(p.xz - uC); gl_Position = projectionMatrix * viewMatrix * p; }`,
    fragmentShader: `varying vec3 c; varying float r; varying vec4 lf; uniform vec3 uBg; uniform float uFly, uUp, uTh; uniform sampler2D uTex; ${FOG} void main(){ vec3 c0 = c;
      if (lf.w > 0.0) { vec2 q = vec2(lf.x + lf.y * 0.6, lf.z - lf.y * 0.8); float n = texture2D(uTex, q / 9.0).b * 0.6 + texture2D(uTex, q / 3.1).r * 0.4; if (lf.w - 1.0 < (n - 0.28) * 0.9 * (1.0 - smoothstep(120.0, 420.0, r))) discard; c0 *= 0.62 + 0.76 * n; }
      gl_FragColor = vec4(mix(uBg, mix(c0, uBg + dot(c0, vec3(0.04)), uTh), (1.0 - fog(r)) * uFly), 1.0); }`}));
  // shadows: the same shapes pressed flat along the sun's rays. "Darker wins" blending, so overlaps do not add up
  const flat = new THREE.Mesh(geo, new THREE.ShaderMaterial({toneMapped: false, uniforms: U, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendEquation: THREE.MinEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4, side: THREE.DoubleSide,
    vertexShader: `${head} void main(){ vec4 p = modelMatrix * vec4(position, 1.0); p.xz -= ${S}.xz / ${S}.y * p.y; p.y = 0.015; r = length(p.xz - uC); c = vec3(0.0); gl_Position = projectionMatrix * viewMatrix * p; }`,
    fragmentShader: `varying float r; uniform vec3 uBg; uniform float uFly, uUp, uTh; ${FOG} void main(){ gl_FragColor = vec4(mix(vec3(1.0), ${hex('#86897a')}, (1.0 - fog(r)) * uFly * (1.0 - uTh)), 1.0); }`}));
  // the sky: pale blue overhead, soft cloud, and at the horizon exactly the haze the land fades into
  const sky = new THREE.Mesh(new THREE.SphereGeometry(1500, 24, 10, 0, 6.2832, 0, 1.62), new THREE.ShaderMaterial({toneMapped: false, uniforms: U, side: THREE.BackSide, depthWrite: false,
    vertexShader: 'varying vec3 d; void main(){ d = position; vec4 p = projectionMatrix * viewMatrix * vec4(cameraPosition + position, 1.0); gl_Position = p; }',
    fragmentShader: `varying vec3 d; uniform vec3 uBg; uniform float uFly, uTh; uniform sampler2D uTex; void main(){ vec3 v = normalize(d); float h = max(v.y, 0.0);
      vec2 q = v.xz / (h + 0.16); float n = texture2D(uTex, q * 0.085).g * 0.62 + texture2D(uTex, q * 0.23 + 0.3).g * 0.26 + texture2D(uTex, q * 0.6).b * 0.12;
      vec3 s = mix(uBg, ${hex('#a9bccb')}, smoothstep(0.0, 0.55, h)); s = mix(s, ${hex('#f4f5f4')}, smoothstep(0.46, 0.74, n) * smoothstep(0.015, 0.22, h) * 0.85);
      gl_FragColor = vec4(mix(uBg, s, uFly * (1.0 - uTh)), 1.0); }`}));
  sky.frustumCulled = false; sky.renderOrder = 5;
  // the windsock shows the wind the flight model flies in
  const sock = new THREE.Group(); { const g = new THREE.CylinderGeometry(0.16, 0.42, 3.2, 10, 5, true).rotateZ(Math.PI / 2).translate(1.7, 0, 0); const c = []; const a = new THREE.Color('#d9571f'); const b = new THREE.Color('#f2f1ec'); const n = g.attributes.position.count; for (let i = 0; i < n; i++) { const q = Math.floor(((g.attributes.position.array[i * 3] - 0.1) / 3.2) * 4.99) % 2 ? b : a; c.push(q.r, q.g, q.b); } g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); const m = new THREE.Mesh(g, solid.material.clone()); m.material.uniforms = U; m.material.side = THREE.DoubleSide; sock.add(m); sock.position.set(-19, 6, 19.5); }
  const mast = new THREE.Mesh((() => { const g = new THREE.CylinderGeometry(0.05, 0.07, 6.2, 8); g.setAttribute('color', new THREE.Float32BufferAttribute(new Array(g.attributes.position.count * 3).fill(0.75), 3)); return g; })(), solid.material); mast.position.set(-19, 3.1, 19.5);
  // dust: every grain's path is a function of time, so nothing is stored
  const N = 1100; const seed = new Float32Array(N * 4); { const r = rand(5); for (let i = 0; i < seed.length; i++) seed[i] = r(); }
  const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(N * 3), 3)); dg.setAttribute('seed', new THREE.Float32BufferAttribute(seed, 4));
  const dust = new THREE.Points(dg, new THREE.ShaderMaterial({toneMapped: false, transparent: true, depthWrite: false, uniforms: {uWash: {value: new THREE.Vector4()}, uVel: {value: new THREE.Vector2()}, uTime: {value: 0}, uPx: {value: 1}, uTh: U.uTh},
    vertexShader: `attribute vec4 seed; uniform vec4 uWash; uniform vec2 uVel; uniform float uTime, uPx; varying float a;
      void main(){ float rate = 0.34 + 0.3 * seed.y; float l = fract(seed.x + uTime * rate); float o = 1.0 - pow(1.0 - l, 1.8);
        float rr = mix(6.0, 13.0 + 9.0 * seed.z, o); float an = seed.w * 6.2831853 + 0.3 * o; vec2 q = uWash.xy + vec2(cos(an), sin(an)) * rr - uVel * l / rate;
        float y = 0.12 + o * o * (0.3 + 3.4 * seed.y * seed.y) * (0.55 + 0.45 * uWash.z); float con = max(abs(q.x), abs(q.y));
        a = uWash.z * sin(3.14159 * min(1.0, l * 1.08)) * (0.3 + 0.35 * seed.z) * mix(0.35, 1.0, smoothstep(13.0, 18.0, con));
        vec4 p = viewMatrix * vec4(q.x, y, q.y, 1.0); gl_Position = projectionMatrix * p; gl_PointSize = min(220.0, mix(0.7, 3.4, o) * (0.6 + 0.8 * fract(seed.w * 7.0)) * uPx / max(1.0, -p.z)); if (a < 0.003) gl_Position = vec4(2.0, 2.0, 2.0, 1.0); }`,
    fragmentShader: `varying float a; uniform float uTh; void main(){ vec2 q = gl_PointCoord * 2.0 - 1.0; float d = dot(q, q); if (d > 1.0) discard; gl_FragColor = vec4(mix(${hex('#dccfb2')}, vec3(0.05), uTh), a * (1.0 - d) * (1.0 - d)); }`}));
  dust.frustumCulled = false; dust.renderOrder = 7; solid.frustumCulled = flat.frustumCulled = false; flat.renderOrder = -1;
  const root = new THREE.Group(); root.add(sky, solid, flat, sock, mast, dust); let dustOn = true; let most = N;
  return {
    root, dust, U, hide: [sky, solid, flat, sock, mast, dust],
    /** Weak GPUs get fewer grains, then none. */
    quality(n) { most = Math.round(N * n); dustOn = n > 0; dg.setDrawRange(0, most); },
    get dustOn() { return dustOn; },
    /** wash: {k 0..1, t seconds, v [x, z] metres per second, wind [north, east]} */
    update({fly, f, th, bg, wash, px}) {
      root.visible = fly > 0.01; if (!root.visible) return;
      U.uFly.value = fly; U.uUp.value = f.y; U.uTh.value = th; U.uBg.value.copy(bg); U.uC.value.set(f.x, f.z);
      const d = dust.material.uniforms; d.uWash.value.set(f.x, f.z, wash.k * fly, 0); d.uVel.value.set(...(wash.v || [0, 0])); d.uTime.value = wash.t; d.uPx.value = px; dust.visible = dustOn && wash.k > 0.02;
      const w = wash.wind || [-1.6, -0.8]; sock.rotation.set(0, Math.atan2(w[1], -w[0]), 0); sock.children[0].rotation.z = -0.95 + Math.min(0.8, Math.hypot(...w) * 0.3); // it hangs lower in a light wind
    },
  };
}
