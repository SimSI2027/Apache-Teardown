// Puts the aircraft together and poses it. pose(view) is a pure function of one view state:
//   m       the model state (model.js)            ph     shaft angles in radians {rotor, tail, tailShaft, input, engine, core}
//   open    {head, engines, drive, cockpit, nose, tail, airframe}, 0..1 each        explode, cut, xray, thermal  0..1
//   work    {tag: 0..1} orange on working parts   slew   {az, el} nose sensors      flight {x, y, z, yaw, pitch, roll}
import * as THREE from 'three';
import {Part, REACH, V, bake, clamp, smallCount, ss} from './geo.js';
import {LIFT as RISE, along, makeLeaders, pathOf, spread} from './explode.js';
import {UNI, depthMaterial, ghostMaterial, makeMaterials, matClass} from './materials.js';
import {buildAirframe} from './airframe.js';
import {HUB, LIFT, TAIL, bendBlades, buildRotor} from './rotor.js';
import {buildPower} from './power.js';
import {buildInterior} from './interior.js';
import {buildStruts, makeTyres} from './legs.js';
import {HANG, rest} from './gear.js';
import {head, pedals, slide, stabOf, tailPitch} from './linkage.js';

// which subsystems open which cut group
const CUTS = {
  nose: ['nose', 'airframe'], drum: ['airframe'], cheek: ['airframe'], canopy: [], mid: ['drive', 'airframe'], boom: ['drive', 'airframe'], engine: ['engines', 'drive', 'airframe'], fin: ['tail', 'drive', 'airframe'],
  wing: ['airframe'], sill: ['airframe'], blades: ['drive'], mgb: ['drive'], radome: ['head', 'airframe'],
};
export const WORK = ['input', 'engine2', 'gears', 'mast', 'tailshaft', 'finshaft'];
// which parts belong to a subsystem's button (name prefixes), for Isolate and Alone
export const PARTS = {
  head: ['arm', 'blade', 'damper', 'derot', 'hub', 'link', 'mast', 'radar', 'radome', 'swash'],
  engines: ['eng', 'core', 'pturb', 'exh', 'cowl', 'nac', 'ngb'],
  drive: ['mgb', 'struts', 'input', 'g', 'tshaft', 'igb', 'finShaft', 'tgb', 'brake', 'ngb', 'eng', 'core', 'pturb', 'mast', 'tailMast'],
  cockpit: ['seat_', 'panel_', 'screenWall', 'canopy', 'bulkhead', 'cockpit', 'sidewall'],
  nose: ['turret', 'optics', 'pnvs', 'nose', 'gun'],
  tail: ['tail', 'tgb', 'finShaft', 'igb'],
  airframe: ['frames', 'belly_', 'hull_', 'wing', 'stab', 'gear', 'fuel', 'rack', 'aftBay', 'magazine', 'fin', 'boomEnd', 'house', 'spine', 'cheek', 'bulkhead'],
};
const NOT = {drive: ['gear', 'gun'], tail: ['tailGear']};
const inSys = (k, name) => !!name && PARTS[k].some((p) => name.startsWith(p)) && !(NOT[k] || []).some((p) => name.startsWith(p));
export const PIVOT = V(4.96, 1.9, 0);
/** The legs of a model state: the flight model's own, or standing with what the rotor does not carry. */
export const gearOf = (m) => m.gear || rest(clamp(1 - (m.held ?? m.lift) / 0.93));
/** How high the body stands in the study views: up on its struts first, then off the ground. The hover is 1.5 m up. */
// internals that 1,900 views of the closed aircraft never showed a pixel of: not drawn until something opens
const BURIED = {fin: ['steel', 'rib', 'wire', 'hose', 'brass'], noseBay: ['steel', 'box', 'wire', 'brass', 'dark', 'hose', 'line'], noseBelly: ['rib'], cheekS: ['bay'], nacS: ['hose', 'wire']};
const buried = (m) => m.userData.cls === 'in' && !!BURIED[m.parent.name]?.includes(m.userData.key.split('|')[0]);
export const bodyUp = (m) => m.height * (1 - HANG / 1.5) + gearOf(m).rise;

export function buildAircraft(opts = {}) {
  const mats = makeMaterials(opts);
  const root = new THREE.Group();
  const nodes = [];
  const byName = {};
  const node = (name, o, f) => {
    const p = new Part(name);
    f(p);
    const g = bake(p, mats.get);
    g.matrixAutoUpdate = false;
    root.add(g);
    const n = {name, g, ex: V(...(o.ex || [0, 0, 0])), ...o, exv: V(...(o.ex || [0, 0, 0])), exl: V(...(o.exl || [0, 0, 0])), rnd: nodes.length * 0.618 % 1};
    // the tail drive runs just under the spine: only there for the eye while the spine or fin is open
    if (/^tshaft/.test(name)) n.under = ['boom'];
    if (/^(igb|finShaft)/.test(name)) n.under = ['boom', 'fin'];
    nodes.push(n);
    if (name) byName[name] = n;
    // skin that belongs to another opening becomes its own part, moving with this one, so an open bay really is open
    const off = new Map();
    for (const m of [...g.children]) { const t = m.userData.key.split('|')[1]; if (t && CUTS[t] && t !== o.cut) { if (!off.has(t)) off.set(t, []); off.get(t).push(m); } }
    for (const [t, ms] of off) {
      const h = new THREE.Group(); h.name = g.name; h.matrixAutoUpdate = false; h.add(...ms); root.add(h);
      nodes.push({...n, g: h, cut: t, panel: true, twin: true});
    }
    return n;
  };
  buildAirframe(node);
  buildRotor(node);
  buildPower(node);
  buildInterior(node);
  buildStruts(node);
  const tyres = makeTyres(byName); const bend = bendBlades(byName);

  // Fly mode: each blade drags a fan of blur behind it, as strong as the rotor is fast
  const blur = new THREE.Mesh(new THREE.RingGeometry(1.2, 7.3, 96, 1), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, toneMapped: false, uniforms: {uA: {value: 0}, uPh: {value: 0}, uCone: {value: 0}, uInk: {value: new THREE.Color('#33373a')}},
    vertexShader: 'uniform float uCone; varying vec2 q; void main(){ q = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(q, length(q) * uCone, 1.0); }',
    fragmentShader: `uniform float uA, uPh; uniform vec3 uInk; varying vec2 q;
      void main(){ float r = length(q); float a = atan(q.x, -q.y); float d = mod(uPh - a, 1.5707963); float e = smoothstep(1.2, 2.2, r) * (1.0 - smoothstep(7.05, 7.3, r));
        gl_FragColor = vec4(uInk, uA * e * (0.05 + 0.26 * exp(-d * 3.4))); }`,
  }));
  blur.matrixAutoUpdate = false; blur.renderOrder = 6; blur.frustumCulled = false; root.add(blur);

  const meshes = []; const depth = depthMaterial();
  for (const n of nodes) { n.path = pathOf(n); n.off = V(); const b = new THREE.Box3().setFromObject(n.g); n.mid = b.isEmpty() ? V() : b.getCenter(V()); }
  for (const n of nodes) for (const m of n.g.children) {
    const base = m.userData.key.split('|')[0];
    m.userData.cls = n.store ? 'store' : n.blade && matClass(m.userData.key) === 'blade' ? 'blade' : matClass(m.userData.key);
    m.userData.solid = m.material;
    m.userData.drive = /^(gearbox|steel|engine|hot|brass)/.test(base) && (inSys('drive', n.name) || /^exh/.test(n.name));
    if (m.userData.cls === 'glass') { m.castShadow = false; m.renderOrder = 5; }
    m.geometry.computeBoundingSphere(); m.geometry.boundingSphere.radius += REACH; m.customDepthMaterial = depth;
    meshes.push(m);
  }
  const drive = mats.all().filter((m) => /^(gearbox|engine|hot)$/.test(m.name) && m.userData.u);
  const ghost = ghostMaterial();
  const leaders = makeLeaders(nodes); root.add(leaders.o);
  const M = new THREE.Matrix4();
  const A = new THREE.Matrix4();
  const t = V();
  const last = {key: 'false'};
  const cutVal = (tag, v) => Math.max(v.cut && tag !== 'canopy' && tag !== 'blades' ? v.cut : 0, ...CUTS[tag].map((s) => v.open[s] || 0));

  const pose = (v) => {
    if (v.seat || v.open.cockpit > 0.02 || !drawn) { mats.screens.draw(v.m, v.flight, true); drawn = true; }
    const tp = tailPitch(pedals(v.m)); const S = {...v.m, slew: v.slew || {az: 0, el: 0}, gear: gearOf(v.m), head: head(v.m, v.ph.rotor || 0), tailPitch: tp, tailSlide: slide(tp), stab: v.m.stab ?? stabOf(0, v.m.coll, v.m.nr / 100)}; bend(S.head.bend);
    const ex = v.explode || 0; tyres(S.gear, ((v.flight?.pitch || 0) * Math.PI) / 180, (-(v.flight?.roll || 0) * Math.PI) / 180, ex > 0 || v.solo ? 0 : 1);
    // skins dissolve when their bay opens, and come back as solid plates when everything flies apart
    for (const tag of Object.keys(CUTS)) {
      const d = cutVal(tag, v) * (1 - ss(0.02, 0.2, ex));
      mats.set(tag, 'uDis', d);
      cutState[tag] = d;
    }
    for (const w of WORK) mats.set(w, 'uWork', clamp(Math.max(v.work?.[w] || 0, v.work?.all || 0)) * clamp(v.m.nr / 20));
    // x-ray: the whole drivetrain glows, the tagged shafts brightest
    const gl = clamp(v.xray || 0) * 0.42 * clamp(v.m.nr / 20);
    for (const m of drive) m.userData.u.uWork.value = gl;
    UNI.uThermal.value = v.thermal || 0;
    UNI.uPower.value = clamp(v.m.power / 1970, 0, 1.2) * 0.85 + clamp(v.m.nr / 100) * 0.15;
    UNI.uNr.value = v.m.nr / 100;
    UNI.uX.value = REACH * ss(0.4, 1, ex); const rise = RISE * ss(0, 0.6, ex);
    const solo = v.solo || null; // {sys, hide}: the rest turns to a ghost, or goes
    const closed = !solo && ex < 0.001 && !(v.xray > 0.02) && !(v.cut > 0) && !Object.values(v.open).some((o) => o > 0);
    for (const n of nodes) {
      if (closed && n.inside) { n.g.visible = false; continue; }
      // frames and ribs only exist for the eye while their own bay is open, so they can never poke through a closed skin
      if (n.under && ex < 0.001 && !(v.xray > 0.02) && !solo && !n.under.some((t) => cutState[t] > 0.01)) { n.g.visible = false; continue; }
      const e = ex > 0 ? spread(n.path, ex) : 0;
      if (ex > 0) { along(n.path, ex, t); t.y += rise; n.off.copy(t); n.off.y -= rise; } else t.set(0, 0, 0);
      if (n.open) for (const k in n.open) { const o = v.open[k] || 0; if (o > 0) { const q = n.open[k]; const kk = o * (1 - e); t.x += q[0] * kk; t.y += q[1] * kk; t.z += q[2] * kk; } }
      M.makeTranslation(t.x, t.y + (n.dy || 0), t.z);
      if (n.spins) for (const s of n.spins) {
        const a = (v.ph[s.k] || 0) * (s.s ?? 1) * (s.mirror ?? 1);
        const c = s.mirror === -1 ? V(s.at.x, s.at.y, -s.at.z) : s.at;
        M.multiply(A.makeTranslation(c.x, c.y, c.z)).multiply(A.makeRotationAxis(s.axis, a)).multiply(A.makeTranslation(-c.x, -c.y, -c.z));
      }
      t.copy(n.exl).multiplyScalar(e * 1.5);
      if (n.openl) for (const k in n.openl) { const o = (v.open[k] || 0) * (1 - e); const q = n.openl[k]; t.x += q[0] * o; t.y += q[1] * o; t.z += q[2] * o; }
      if (t.lengthSq() > 0) M.multiply(A.makeTranslation(t.x, t.y, t.z));
      if (n.tilt) { const o = (v.open[n.tilt.sys] || 0) * (1 - e); if (o > 0) { const c = n.tilt.at; M.multiply(A.makeTranslation(...c)).multiply(A.makeRotationAxis(V(...n.tilt.axis), (n.tilt.deg * o * Math.PI) / 180)).multiply(A.makeTranslation(-c[0], -c[1], -c[2])); } }
      if (n.local) M.multiply(n.local(S));
      n.g.matrix.copy(M);
      n.g.matrixWorldNeedsUpdate = true;
      const d = n.cut ? cutState[n.cut] || 0 : 0;
      n.g.visible = d < 0.985 && !(solo?.hide && !inSys(solo.sys, n.name));
      const cast = d < 0.4;
      if (n.cast !== cast) { n.cast = cast; for (const m of n.g.children) m.castShadow = cast && !m.userData.noShadow && !['glass', 'blade'].includes(m.userData.cls); }
    }
    // x-ray: everything but the drivetrain turns to a thin ghost
    const sk = solo && !solo.hide ? solo.sys : '';
    const xr = (v.xray || 0) > 0.02 || !!sk;
    const key = `${xr}${sk}${closed}`;
    if (key !== last.key) {
      last.key = key;
      for (const m of meshes) {
        // only the outside turns to a ghost: stacked frames and boxes would darken it
        m.visible = !xr || (sk ? inSys(sk, m.parent.name) : m.userData.drive) || m.userData.cls !== 'in' || inSys('head', m.parent.name); if (closed && buried(m)) m.visible = false;
        const keep = sk ? inSys(sk, m.parent.name) : m.userData.drive;
        m.material = xr && !keep ? ghost : m.userData.solid;
        m.renderOrder = xr && !keep ? 8 : m.userData.cls === 'glass' ? 5 : 0;
        m.receiveShadow = selfShadow;
      }
    }
    ghost.uniforms.uA.value = Math.max(v.xray || 0, sk ? 0.8 : 0);
    // the skin thins out into the ghost instead of blinking away
    ghost.uniforms.uF.value = sk ? 0 : clamp(1 - (v.xray || 0) * 1.15) ** 1.5;
    const disc = v.m.disc; blur.visible = !!disc && ex < 0.001 && v.m.nr > 3;
    if (disc) { blur.material.uniforms.uA.value = clamp(v.m.nr / 100) ** 1.4; blur.material.uniforms.uPh.value = disc.a % (Math.PI * 2); blur.material.uniforms.uCone.value = Math.tan(S.head.cone); blur.matrix.makeTranslation(HUB.x, HUB.y + LIFT + 0.03, HUB.z).multiply(A.makeRotationFromEuler(new THREE.Euler(-S.head.r, 0, S.head.f))).multiply(A.makeRotationX(-Math.PI / 2)); blur.matrixWorldNeedsUpdate = true; }
    leaders.update(ex); leaders.o.position.y = rise;
    const f = v.flight || {x: 0, y: 0, z: 0, yaw: 0, pitch: 0, roll: 0};
    const D = Math.PI / 180;
    root.matrixAutoUpdate = false;
    root.matrix.makeTranslation(f.x, f.y, f.z).multiply(A.makeRotationFromEuler(new THREE.Euler(-(f.roll || 0) * D, (f.yaw || 0) * D, (f.pitch || 0) * D, 'YZX'))).multiply(A.makeTranslation(-PIVOT.x, 0, 0));
    root.matrixWorldNeedsUpdate = true;
  };
  const cutState = {}; let drawn = false;
  const tris = meshes.reduce((a, m) => a + (m.geometry.index ? m.geometry.index.count : 0) / 3, 0);
  // the corners of every part but the main blades, at rest or pulled apart: the page frames the aircraft with them
  const corners = [];
  for (const n of nodes) {
    if (/^blade/.test(n.name)) continue; const b = new THREE.Box3(); for (const m of n.g.children) { m.geometry.computeBoundingBox(); b.union(m.geometry.boundingBox); } if (b.isEmpty()) continue;
    if (/^tailBlade/.test(n.name)) { b.min.x = TAIL.x - 1.42; b.max.x = TAIL.x + 1.42; b.min.y = TAIL.y - 1.42; b.max.y = TAIL.y + 1.42; } // it turns: the room it needs is its whole disc
    for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) corners.push([V(x, y, z), n]);
  }
  const hull = (ex = 0) => corners.map(([c, n]) => { const p = along(n.path, ex, V()).add(c); p.y += RISE * ss(0, 0.6, ex); return p; });
  /** A named part's point in world space, for labels and cameras. */
  const anchor = (name, p, out = V()) => { const n = byName[name] || nodes.find((q) => q.name && q.name.startsWith(name)); if (!n) return null; root.updateMatrixWorld(); return out.set(...p).applyMatrix4(n.g.matrixWorld); };
  /** Weak GPUs: leave out pieces smaller than `size` metres, and use the cheap shaders. */
  const setDetail = (size) => { for (const m of meshes) { const lod = m.userData.lod; let n = 0; for (const [r, c] of lod) { if (r < size) break; n = c; } m.userData.drawN = size > 0 ? n : Infinity; m.geometry.setDrawRange(0, m.userData.drawN); m.userData.empty = size > 0 && n === 0; } };
  // the shadow only needs the big pieces on weak GPUs
  const setShadowDetail = (size) => { for (const m of meshes) { const lod = m.userData.lod; let n = 0; for (const [r, c] of lod) { if (r < size) break; n = c; } m.userData.noShadow = size > 0 && n === 0; m.userData.shadowN = size > 0 ? n : 0; m.onBeforeShadow = size > 0 ? () => { m.geometry.setDrawRange(0, n); } : () => {}; m.onAfterShadow = size > 0 ? () => { m.geometry.setDrawRange(0, m.userData.drawN ?? Infinity); } : () => {}; } for (const n of nodes) n.cast = undefined; };
  let selfShadow = true;
  const setLite = (on, shadows = true) => { selfShadow = shadows; for (const m of meshes) { m.userData.full ??= m.userData.solid; const want = on ? mats.lite(m.userData.full) : m.userData.full; m.userData.solid = want; } last.key = ''; };
  return {root, blur, leaders, nodes, byName, meshes, mats, pose, anchor, hull, ghost, setDetail, setShadowDetail, setLite, stats: {tris, meshes: meshes.length, nodes: nodes.length, small: smallCount()}};
}

export const restView = (m, extra = {}) => ({m, ph: {rotor: 0.5, tail: 0.3, tailShaft: 0, input: 0, engine: 0, core: 0}, open: {}, explode: 0, cut: 0, xray: 0, thermal: 0, work: {}, slew: {az: 0, el: 0}, ...extra});
