// The studio: near-white backdrop, one soft key light with shadows, ambient occlusion. frame(view, cam) draws one frame.
import * as THREE from 'three';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {GTAOPass} from 'three/addons/postprocessing/GTAOPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
import {Pass} from 'three/addons/postprocessing/Pass.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {warmUp} from '../kit/warm.js';
import {buildAircraft} from './aircraft.js';
import {GEO} from './geo.js';
import {LAND, landTexture, makeGround} from './ground.js';
import {rng} from '../kit/util.js';
import {sky} from './materials.js';

const V3 = THREE.Vector3;
/** The sky that glass and optics reflect: blue overhead, broken cloud, a dark line of trees, ground. Only ever seen in a reflection. */
function skyTexture() {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const x = c.getContext('2d'); const R = rng(7); const H = 256;
  const g = x.createLinearGradient(0, 0, 0, H); for (const [k, v] of [[0, '#4a6484'], [0.45, '#7d97b0'], [0.8, '#b9c6cf'], [1, '#dde1e0']]) g.addColorStop(k, v); x.fillStyle = g; x.fillRect(0, 0, 1024, H);
  for (let i = 0; i < 34; i++) { // a cloud: many soft puffs on a flat base
    const cx = R() * 1024; const cy = H * (0.12 + 0.76 * Math.sqrt(R())); const w = (26 + R() * 90) * (0.5 + 0.7 * (1 - cy / H)); const h = w * 0.24;
    for (let k = 0; k < 26; k++) { const a = cx + (R() + R() - 1) * w; const b = cy - R() * R() * h * 1.7; const r = h * (0.35 + R() * 0.6); for (const o of [-1024, 0, 1024]) { const q = x.createRadialGradient(a + o, b, 0, a + o, b, r); q.addColorStop(0, `rgba(250,250,247,${0.16 + 0.22 * R()})`); q.addColorStop(1, 'rgba(250,250,247,0)'); x.fillStyle = q; x.fillRect(a + o - r, b - r, 2 * r, 2 * r); } }
  }
  const f = x.createLinearGradient(0, H, 0, 512); f.addColorStop(0, '#8e8d84'); f.addColorStop(0.3, '#6c6b63'); f.addColorStop(1, '#4b4a45'); x.fillStyle = f; x.fillRect(0, H, 1024, 256);
  x.fillStyle = '#4c5347'; for (let i = 0; i < 1024; i += 3) { const h = 4 + 5 * Math.sin(i * 0.021) ** 2 + R() * 4; x.fillRect(i, H - h, 3, h + 1); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
export const PAPER = new THREE.Color('#f1f2f0');
const NIGHT = new THREE.Color('#0b0d0e');

export function createStage({canvas, texSize = 4096, samples = 4, low = false}) {
  GEO.low = low;
  const renderer = new THREE.WebGLRenderer({canvas, antialias: false,  powerPreference: 'high-performance'});
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.debug.checkShaderErrors = false;
  renderer.shadowMap.enabled = true; renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  const scene = new THREE.Scene();
  scene.background = PAPER.clone();
  const camera = new THREE.PerspectiveCamera(26, 16 / 9, 0.3, 160);
  const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(4, 4, {type: THREE.HalfFloatType, samples, resolveDepthBuffer: false})); // nothing reads that depth, and WebKit breaks the target when it is copied
  composer.addPass(new RenderPass(scene, camera));
  const gtao = new GTAOPass(scene, camera, 4, 4);
  gtao.output = GTAOPass.OUTPUT.Default;
  gtao.blendIntensity = 0.9;
  gtao.updateGtaoMaterial({radius: 0.32, distanceExponent: 1.5, thickness: 0.8, scale: 1.1, samples: 16, distanceFallOff: 1.0, screenSpaceRadius: false});
  gtao.updatePdMaterial({lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 5, rings: 2, samples: 16});
  class Hook extends Pass { constructor(fn) { super(); this.needsSwap = false; this.fn = fn; } render() { this.fn(); } }
  const hidden = [];
  // glass, floor and half-dissolved skins stay out of the occlusion pass
  const before = new Hook(() => {
    hidden.length = 0;
    const hide = (o) => { if (o.visible) { o.visible = false; hidden.push(o); } };
    hide(floor); hide(shade); hide(craft.blur); hide(craft.leaders.o); for (const o of ground.hide) hide(o);
    for (const m of craft.meshes) if (m.userData.cls === 'glass' || (m.material.userData.u && m.material.userData.u.uDis.value > 0.25)) hide(m);
  });
  const after = new Hook(() => { for (const o of hidden) o.visible = true; });
  composer.addPass(before); composer.addPass(gtao); composer.addPass(after);
  composer.addPass(new OutputPass());

  let craft = null; const SUN = new V3(-0.42, 0.8, 0.5).normalize();
  // the reflections live on the graphics chip only: when the browser drops and restores it, they are drawn again
  const makeEnv = () => {
    const env = new THREE.Scene();
    env.background = new THREE.Color('#cfd3d4');
    const box = (w, h, pos, k) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({color: new THREE.Color(1, 1, 1).multiplyScalar(k), side: THREE.DoubleSide})); m.position.copy(pos); m.lookAt(0, 0, 0); env.add(m); };
    box(16, 12, new V3(-3, 14, 5), 2.8); box(3, 16, new V3(-14, 4, 7), 3.4); box(3, 14, new V3(12, 5, -8), 2.6); box(20, 2, new V3(0, 3, 16), 1.6);
    const g = new THREE.Mesh(new THREE.CircleGeometry(50, 32), new THREE.MeshBasicMaterial({color: '#a3a5a3'})); g.rotation.x = -Math.PI / 2; g.position.y = -3; env.add(g);
    const pm = new THREE.PMREMGenerator(renderer);
    scene.environment = pm.fromScene(env, 0.02).texture;
    scene.environmentIntensity = 0.62;
    const dome = new THREE.Mesh(new THREE.SphereGeometry(60, 48, 24), new THREE.MeshBasicMaterial({map: skyTexture(), side: THREE.BackSide, toneMapped: false})); const out = new THREE.Scene(); out.add(dome);
    const sunny = new THREE.Mesh(new THREE.CircleGeometry(3.4, 24), new THREE.MeshBasicMaterial({color: new THREE.Color(9, 8.6, 8), toneMapped: false})); sunny.position.copy(SUN).multiplyScalar(50); sunny.lookAt(0, 0, 0); out.add(sunny);
    const tex = pm.fromScene(out, 0, 0.1, 100, {size: low ? 128 : 512}).texture; if (craft) craft.mats.sky(tex); else sky.tex = tex;
    pm.dispose();
  };
  makeEnv(); canvas.addEventListener('webglcontextrestored', makeEnv);
  const sun = new THREE.DirectionalLight('#fffaf4', 3.0);
  sun.castShadow = true;
  sun.shadow.mapSize.set(4096, 4096);
  sun.shadow.radius = 2.4;
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.012;
  sun.shadow.intensity = 0.62;
  scene.add(sun, sun.target);
  const rim = new THREE.DirectionalLight('#eef4ff', 0.8);
  rim.position.set(9, 6, -10);
  scene.add(rim);
  const hemi = new THREE.HemisphereLight('#f7fafc', '#b9b8b0', 0.3);
  scene.add(hemi);

  // floor: paper with a faint 1 m measuring grid that fades out, and a soft contact shadow
  const floorMat = new THREE.ShaderMaterial({
    toneMapped: false, uniforms: {uBg: {value: PAPER.clone()}, uInk: {value: new THREE.Color('#b9beba')}, uA: {value: 1}, uOff: {value: new THREE.Vector2()}, uC: {value: new THREE.Vector2()}, uFly: {value: 0}, uUp: {value: 0}, uTex: {value: landTexture()}, uWash: {value: new THREE.Vector4()}, uDisc: {value: new THREE.Vector4()}, uTime: {value: 0}, uTh: {value: 0}},
    vertexShader: 'varying vec3 w; void main(){ vec4 p = modelMatrix * vec4(position,1.0); w = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }',
    fragmentShader: `uniform vec3 uBg, uInk; uniform float uA, uFly, uUp; uniform vec2 uOff, uC; varying vec3 w;
      float bx(vec2 p, vec2 c, vec2 h){ vec2 d = abs(p - c) - h; return max(d.x, d.y); }
      ${LAND}
      float ln(float x, float k){ float d = abs(fract(x / k + 0.5) - 0.5) * k; float f = fwidth(x); return 1.0 - smoothstep(0.0, 1.0, (d - 0.006) / max(f * 1.2, 1e-4)); }
      void main(){ vec2 q = w.xz + uOff; float fw = max(fwidth(q.x), fwidth(q.y)); vec3 col = uBg;
        if (uFly < 1.0) { // the studio: a faint measuring grid
          float g = max(max(ln(q.x, 1.0), ln(q.y, 1.0)) * 0.18, max(ln(q.x, 5.0), ln(q.y, 5.0)) * 0.4);
          col = mix(uBg, uInk, g * uA * (1.0 - smoothstep(7.0, 17.0, length(w.xz - uC)))); }
        if (uFly > 0.0) { // the airfield, out to the horizon
          float r = length(w.xz - uC); vec3 g = land(w.xz, fw); g = mix(g, uBg + dot(g, vec3(0.035)), uTh);
          col = mix(col, mix(g, uBg, smoothstep(110.0 + uUp * 3.0, 1050.0 + uUp * 4.0, r)), uFly); }
        gl_FragColor = vec4(col, 1.0); }`,
  });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), floorMat);
  floor.rotation.x = -Math.PI / 2;
  scene.add(floor);
  const shade = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.ShadowMaterial({color: '#2b2f31', opacity: 0.5, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -8}));
  // the studio's shadow is soft, like one under a big lamp: crisp where something touches the floor, wider the higher the part is that throws it
  const uSoft = {value: new THREE.Vector3(1, 0, 0)}; // x: shadow map share of a metre, y: depth share of a metre, z: softness in metres, 0 for the plain crisp shadow
  shade.material.onBeforeCompile = (sh) => {
    sh.uniforms.uSoft = uSoft;
    sh.fragmentShader = 'uniform vec3 uSoft;\n' + sh.fragmentShader.replace('void main() {', /* glsl */ `
      #if defined( USE_SHADOWMAP ) && defined( SHADOWMAP_TYPE_PCF ) && NUM_DIR_LIGHT_SHADOWS > 0
      float softMask() {
        vec3 c = vDirectionalShadowCoord[0].xyz / vDirectionalShadowCoord[0].w; c.z += directionalLightShadows[0].shadowBias;
        if (c.x < 0.0 || c.x > 1.0 || c.y < 0.0 || c.y > 1.0 || c.z > 1.0) return 1.0;
        float phi = interleavedGradientNoise(gl_FragCoord.xy) * PI2; float w = uSoft.z * uSoft.x; float any = 0.0, high = 0.0;
        for (int i = 0; i < 6; i++) { vec2 q = c.xy + vogelDiskSample(i, 6, phi) * w; any += 1.0 - texture(directionalShadowMap[0], vec3(q, c.z)); }
        if (any < 0.01) return 1.0; if (any > 5.99) return 1.0 - directionalLightShadows[0].shadowIntensity; // all lit, or all dark: most of the floor
        for (int i = 0; i < 3; i++) high += 1.0 - texture(directionalShadowMap[0], vec3(c.xy + vogelDiskSample(i, 3, phi) * w * 0.8, c.z - 1.1 * uSoft.y)); high *= 2.0;
        float r = w * mix(0.12, 1.0, clamp(high / any, 0.0, 1.0)); float s = 0.0;
        for (int i = 0; i < 9; i++) s += texture(directionalShadowMap[0], vec3(c.xy + vogelDiskSample(i, 9, phi) * r, c.z));
        return mix(1.0, s / 9.0, directionalLightShadows[0].shadowIntensity);
      }
      #else
      float softMask() { return getShadowMask(); }
      #endif
      void main() {`).replace('getShadowMask() );', '(uSoft.z > 0.0 ? softMask() : getShadowMask()) );').replace('( 1.0 - getShadowMask() )', '( 1.0 - (uSoft.z > 0.0 ? softMask() : getShadowMask()) )');
  };
  shade.rotation.x = -Math.PI / 2;
  shade.receiveShadow = true;
  scene.add(shade);

  // the 3 m hover box, seen through the aircraft
  const cube = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(3, 3, 3)), new THREE.LineBasicMaterial({color: '#1b1e1f', depthTest: false, transparent: true, toneMapped: false})); cube.visible = false; cube.renderOrder = 20; scene.add(cube);
  const ground = makeGround({paper: PAPER, sun: SUN, tex: floorMat.uniforms.uTex.value}); scene.add(ground.root);
  craft = buildAircraft({texSize});
  scene.add(craft.root);

  const size = {w: 1600, h: 900};
  const resize = (w, h, pr) => {
    size.w = w; size.h = h;
    renderer.setPixelRatio(pr); renderer.setSize(w, h, false);
    composer.setPixelRatio(pr); composer.setSize(w, h);
    camera.aspect = w / h; camera.updateProjectionMatrix();
  };
  const bg = new THREE.Color();
  let tick = 0; let shadowEvery = 1; const fill = new THREE.AmbientLight('#eef2f4', 0); scene.add(fill);
  const c = new V3(); const eyeQ = new THREE.Quaternion(); const eyeE = new THREE.Euler(); const HALF = new THREE.Quaternion().setFromAxisAngle(new V3(0, 1, 0), Math.PI / 2); // a camera looks along -z, the aircraft along -x
  // cam.eye: {p, az, el, fov}: a head inside the aircraft, p in aircraft metres, az to the right and el up, in degrees. Or an orbit:
  // cam: {t: [x, y, z] in aircraft metres, az, el (degrees; az 0 looks at the nose, 90 at the port side), d, fov, sx, sy, follow 0..1}
  const frame = (view, cam) => {
    craft.pose(view);
    const f = view.flight || {x: 0, y: 0, z: 0};
    const k = cam.follow ?? 1;
    const az = (cam.az * Math.PI) / 180;
    const el = (cam.el * Math.PI) / 180;
    const fly = view.fly || 0; const hd = (fly ? f.yaw : 0) * Math.PI / 180; const ox = cam.t[0] - 4.96; const oz = cam.t[2];
    // in Fly mode the cameras turn with the aircraft's heading
    c.set(ox * Math.cos(hd) + oz * Math.sin(hd) + f.x * k, cam.t[1] + f.y * k, -ox * Math.sin(hd) + oz * Math.cos(hd) + f.z * k);
    camera.fov = cam.fov ?? 26; camera.near = fly ? 0.8 : 0.3; camera.far = fly ? 2600 : 160;
    camera.position.set(c.x - Math.cos(az) * Math.cos(el) * cam.d, c.y + Math.sin(el) * cam.d, c.z + Math.sin(az) * Math.cos(el) * cam.d);
    if (cam.floorClamp !== false && camera.position.y < 0.12) camera.position.y = 0.12;
    camera.lookAt(c);
    if (cam.eye) {
      const e = cam.eye; camera.fov = e.fov; camera.near = 0.1; craft.root.updateMatrixWorld(true);
      camera.position.set(...e.p).applyMatrix4(craft.root.matrixWorld); camera.quaternion.setFromRotationMatrix(craft.root.matrixWorld).multiply(HALF).multiply(eyeQ.setFromEuler(eyeE.set((e.el * Math.PI) / 180, (-e.az * Math.PI) / 180, 0, 'YXZ')));
    }
    camera.setViewOffset(size.w, size.h, -(cam.sx ?? 0) * size.w, -(cam.sy ?? 0) * size.h, size.w, size.h);
    camera.updateMatrixWorld();
    const th = view.thermal || 0;
    cube.visible = !!view.box; if (view.box) { cube.position.set(...view.box.at); cube.material.opacity = view.box.in ? 1 : 0.45; cube.material.color.set(th > 0.5 ? '#f1f2f0' : '#1b1e1f'); }
    if (glassOff !== !!cam.eye) { glassOff = !!cam.eye; for (const m of craft.meshes) if (m.userData.cls === 'glass') m.layers.set(glassOff ? 1 : 0); } // from the seat the panes are clear
    bg.copy(PAPER).lerp(NIGHT, th);
    scene.background.copy(bg); floorMat.uniforms.uBg.value.copy(bg);
    floorMat.uniforms.uInk.value.set('#b9beba').lerp(new THREE.Color('#22282a'), th);
    shade.material.opacity = (0.5 + 0.12 * fly) * (1 - th) * (1 - 0.6 * (view.xray || 0));
    // the shadow box: tight on the hull, wider when everything flies apart
    const ext = 8.5 + 5 * (view.explode || 0);
    const s = sun.shadow.camera;
    if (s.right !== ext) { Object.assign(s, {left: -ext, right: ext, top: ext, bottom: -ext, near: 1, far: 60}); s.updateProjectionMatrix(); }
    const far = fly ? 60 + f.y * 1.4 : 60; if (Math.abs(s.far - far) > 4 || (!fly && s.far !== 60)) { s.far = far; s.updateProjectionMatrix(); }
    floorMat.uniforms.uFly.value = fly; floorMat.uniforms.uUp.value = fly ? f.y : 0; floor.scale.setScalar(fly ? 13 : 1); floorMat.uniforms.uC.value.set(fly ? f.x : 0, fly ? f.z : 0); floor.position.set(fly ? f.x : 0, 0, fly ? f.z : 0);
    // the shadow lands along the sun's rays, so the light looks at the aircraft itself and the catcher slides under it
    shade.position.set(fly ? f.x - (f.y * SUN.x) / SUN.y : 0, 0, fly ? f.z - (f.y * SUN.z) / SUN.y : 0);
    // in the studio the catcher is only as big as the light's own picture of the floor: the rest of the screen then costs nothing
    if (!fly) { const ty = Math.min(f.y, 6) * 0.5 + 1; shade.position.set(f.x + 1 - (ty * SUN.x) / SUN.y, 0, f.z - (ty * SUN.z) / SUN.y); } shade.scale.setScalar(fly ? 1 : (ext * 1.5) / 30 / Math.min(1, SUN.y * 1.2));
    sun.shadow.radius = fly ? 1 : 2.4; // a crisp shadow shows the height
    uSoft.value.set(1 / (2 * ext), 1 / (s.far - s.near), soft && fly < 0.5 ? 0.34 : 0);
    const wash = view.wash || {k: 0, t: 0}; const fu = floorMat.uniforms; const disc = view.m.disc; const hy = f.y + 3.8;
    fu.uTh.value = th; fu.uWash.value.set(f.x, f.z, wash.k * fly, 0); fu.uTime.value = wash.t;
    // where the rotor disc's shadow falls: it is turned by the heading, like the blades
    fu.uDisc.value.set(f.x - (hy * SUN.x) / SUN.y, f.z - (hy * SUN.z) / SUN.y, (disc ? disc.a : 0) + hd, disc ? fly * (1 - th) * Math.min(1, view.m.nr / 30 + 0.6) : 0);
    ground.update({fly, f, th, bg, wash, px: (size.h * renderer.getPixelRatio()) / (2 * Math.tan((camera.fov * Math.PI) / 360))});
    sun.target.position.set(f.x + 1, fly ? f.y + 1 : Math.min(f.y, 6) * 0.5 + 1, f.z);
    sun.position.copy(sun.target.position).addScaledVector(SUN, 28);
    sun.target.updateMatrixWorld();
    gtao.blendIntensity = 0.9 * (1 - Math.min(1, (view.explode || 0) * 8)); gtao.enabled = ao && (view.explode || 0) < 0.125 && th < 0.5 && (view.xray || 0) < 0.02 && !view.solo;
    renderer.shadowMap.needsUpdate = tick++ % shadowEvery === 0;
    composer.render();
  };
  let soft = true; let ao = true; let isLite = false; let glassOff = false;
  const pv = new V3();
  const project = (p) => { pv.copy(p).project(camera); return pv.z > 1 ? null : [(pv.x * 0.5 + 0.5) * size.w, (-pv.y * 0.5 + 0.5) * size.h]; };
  const setQuality = ({samples: n, ao: a, shadow, every: se, lite, detail, shadeDetail, dust}) => {
    if (shadow !== undefined) soft = shadow >= 2048;
    if (dust !== undefined) ground.quality(dust);
    if (shadeDetail !== undefined) craft.setShadowDetail(shadeDetail);
    if (se !== undefined) shadowEvery = se;
    if (lite !== undefined && lite !== isLite) { isLite = lite; craft.setLite(lite, !lite); fill.intensity = lite ? 0.95 : 0; renderer.setOpaqueSort(lite ? (a, b) => a.groupOrder - b.groupOrder || a.renderOrder - b.renderOrder || a.z - b.z : null); }
    if (detail !== undefined) craft.setDetail(detail);
    if (n !== undefined) for (const t of [composer.renderTarget1, composer.renderTarget2]) if (t.samples !== n) { t.samples = n; t.dispose(); }
    if (a !== undefined) ao = a;
    if (shadow !== undefined && sun.shadow.mapSize.x !== shadow) { sun.shadow.mapSize.set(shadow, shadow); sun.shadow.map?.dispose(); sun.shadow.map = null; tick = 0; } // drawn again at once: WebKit refuses a frame without one
  };
  // compile the cheap shaders before switching to them, so the step down never freezes the page
  const warmLite = () => warmUp(renderer, camera, [{materials: [...new Set(craft.meshes.map((m) => craft.mats.lite(m.userData.full ?? m.userData.solid)))], target: composer.renderTarget1, lights: scene}]);
  return {warmLite, renderer, scene, camera, composer, craft, sun, floor, shade, gtao, size, resize, frame, project, setQuality, floorMat, ground};
}
