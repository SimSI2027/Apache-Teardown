// The measuring bench: one aircraft, any pose and camera, orthographic silhouettes and the mechanism ID pass.
// Driven from sims/tests/checks.mjs through window.LAB.
import * as THREE from 'three';
import {createStage} from '../apache-shared/stage.js';
import {bodyUp, restView} from '../apache-shared/aircraft.js';
import {state} from '../apache-shared/model.js';

const canvas = document.createElement('canvas');
document.getElementById('app').appendChild(canvas);
canvas.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;display:block';
const st = createStage({canvas, samples: 8});
const size = () => st.resize(innerWidth, innerHeight, devicePixelRatio);
size();
const flat = {
  in: new THREE.MeshBasicMaterial({color: '#ff0000', side: THREE.DoubleSide}), out: new THREE.MeshBasicMaterial({color: '#0000ff', side: THREE.DoubleSide}),
};
const flatFront = new THREE.MeshBasicMaterial({color: '#0000ff'});
const tele = new THREE.PerspectiveCamera(1, 1, 100, 400);
const ortho = new THREE.OrthographicCamera(-9, 9, 5, -5, 0.1, 100);

window.LAB = {
  stats: st.craft.stats,
  view: (o = {}) => { const m = {...state(o.s ?? 1, o.lever), ...o.m}; return {...restView(m), ...o, m}; },
  shot(o, cam) { const v = this.view(o); st.frame(v.flight ? v : {...v, flight: {x: 0, y: Math.min(bodyUp(v.m), 0.13), z: 0, yaw: 0, pitch: 0, roll: 0}}, cam); }, // hanging wheels stand on the floor, not in it
  /** Flat pass. mode 'sil': aircraft in blue; 'id': internals red, exterior blue. skip: classes left out. */
  flat(o, cam, {mode = 'sil', skip = ['blade', 'store', 'glass'], hide = [], px = 100, focus = ''} = {}) {
    const v = this.view(o);
    const keep = new Map();
    st.craft.pose(v);
    for (const m of st.craft.meshes) {
      keep.set(m, [m.material, m.visible]);
      const c = m.userData.cls;
      m.visible = !skip.includes(c) && !hide.some((h) => m.parent.name.startsWith(h));
      m.material = mode === 'id' && c === 'in' ? flat.in : flat.out;
      if (mode === 'mesh') { const nd = st.craft.nodes.find((n) => n.g === m.parent); const foc = nd && nd.name === focus; m.material = new THREE.MeshBasicMaterial({color: foc ? new THREE.Color().setRGB(((nd.g.children.indexOf(m) + 1) * 10) / 255, 200 / 255, c === 'in' ? 1 : 0, THREE.SRGBColorSpace) : new THREE.Color().setRGB(0.5, 0.5, 0.5, THREE.SRGBColorSpace), side: m.userData.solid.side}); }
      if (mode === 'bay') { const bay = /^(bay|rib|rim)(||$)/.test(m.userData.key); m.material = new THREE.MeshBasicMaterial({color: bay ? '#ff0000' : '#0000ff', side: m.userData.solid.side}); }
      if (mode === 'each') { const i = st.craft.meshes.indexOf(m) + 1; m.material = new THREE.MeshBasicMaterial({color: new THREE.Color().setRGB(((i >> 5) * 8 + 4) / 255, ((i & 31) * 8 + 4) / 255, 0, THREE.SRGBColorSpace), side: m.userData.solid.side}); }
      if (mode === 'part') { const i = st.craft.nodes.findIndex((n) => n.g === m.parent) + 1; m.material = new THREE.MeshBasicMaterial({color: new THREE.Color().setRGB((i >> 4) / 16 + 0.03, (i & 15) / 16 + 0.03, c === 'in' ? 1 : 0, THREE.SRGBColorSpace), side: m.userData.solid.side}); }
    }
    const tm = st.renderer.toneMapping;
    st.renderer.toneMapping = THREE.NoToneMapping;
    st.floor.visible = st.shade.visible = false;
    const bg = st.scene.background;
    st.scene.background = new THREE.Color('#000000');
    let c = st.camera;
    if (cam.ortho) {
      // metres: side sees x 0.. along the width, front sees z
      const w = innerWidth / px;
      const h = innerHeight / px;
      Object.assign(ortho, {left: -w / 2, right: w / 2, top: h / 2, bottom: -h / 2});
      ortho.updateProjectionMatrix();
      const [cx, cy] = cam.c;
      if (cam.ortho === 'side') { ortho.position.set(cx - 4.96, cy, 40); ortho.lookAt(cx - 4.96, cy, 0); } else { ortho.position.set(-40, cy, cx); ortho.lookAt(0, cy, cx); }
      ortho.updateMatrixWorld();
      c = ortho;
    } else if (cam.photo) {
      // the camera a reference photo was taken with (ref/frontcam.json): yaw, el, roll in radians, F in px per radian, aimed at (4.96, cy, cz)
      const q = cam.photo;
      const f = new THREE.Vector3(Math.cos(q.el) * Math.cos(q.yaw), -Math.sin(q.el), Math.cos(q.el) * Math.sin(q.yaw));
      tele.fov = (2 * Math.atan(innerHeight / 2 / q.F) * 180) / Math.PI; tele.aspect = innerWidth / innerHeight; tele.updateProjectionMatrix();
      const t = new THREE.Vector3(0, q.cy, q.cz); tele.position.copy(t).addScaledVector(f, -q.D); tele.lookAt(t); tele.rotateZ(q.roll); tele.updateMatrixWorld();
      c = tele;
    } else if (['part', 'mesh', 'bay', 'each'].includes(mode)) { const k = st.craft.meshes.map((m) => [m.material, m.visible]); st.frame(v, cam); st.craft.meshes.forEach((m, i) => { [m.material, m.visible] = k[i]; }); } else { st.frame(v, cam); for (const m of st.craft.meshes) { const k = m.userData.cls; m.material = mode === 'id' && k === 'in' ? flat.in : flat.out; } }
    st.renderer.setRenderTarget(null);
    st.renderer.render(st.scene, c);
    for (const [m, [a, b]] of keep) { m.material = a; m.visible = b; }
    st.renderer.toneMapping = tm;
    st.floor.visible = st.shade.visible = true;
    st.scene.background = bg;
  },
  /** first hits along the ray through a pixel of the last frame, after flat(): node, material key, point in metres */
  pick(px, py, n = 4) {
    const rc = new THREE.Raycaster(); rc.setFromCamera(new THREE.Vector2((px / innerWidth) * 2 - 1, -(py / innerHeight) * 2 + 1), st.camera);
    const ms = st.craft.meshes.filter((m) => m.visible && !['blade', 'store'].includes(m.userData.cls)); const keep = ms.map((m) => m.material); ms.forEach((m) => { m.material = m.userData.solid.side === THREE.DoubleSide ? flat.out : flatFront; });
    const h = rc.intersectObjects(ms, false).slice(0, n).map((x) => ({node: st.craft.nodes.find((q) => q.g === x.object.parent)?.name, key: x.object.userData.key, d: +x.distance.toFixed(3), p: x.point.toArray().map((v) => +v.toFixed(3))}));
    ms.forEach((m, i) => { m.material = keep[i]; }); return h;
  },
  /** How many triangles of the parts named in `a` cut through parts named in `b` (names are patterns), posed as o: {part pair: count}. Where the first cut is comes with it. */
  cuts(a, b, o = {}) {
    st.craft.pose(this.view(o)); const A = new RegExp(a); const B = new RegExp(b); const v = new THREE.Vector3();
    const tris = (n) => n.g.children.flatMap((m) => { const g = m.geometry; const ix = g.index.array; const ps = g.attributes.position; const w = []; for (let i = 0; i < ps.count; i++) { v.fromBufferAttribute(ps, i).applyMatrix4(n.g.matrix); w.push([v.x, v.y, v.z]); } const t = []; for (let i = 0; i < ix.length; i += 3) t.push([w[ix[i]], w[ix[i + 1]], w[ix[i + 2]]]); return t; });
    const box = (t) => [0, 1, 2].map((c) => [Math.min(t[0][c], t[1][c], t[2][c]), Math.max(t[0][c], t[1][c], t[2][c])]); const meet = (p, q) => [0, 1, 2].every((c) => p[c][0] <= q[c][1] && q[c][0] <= p[c][1]);
    const sub = (p, q) => [p[0] - q[0], p[1] - q[1], p[2] - q[2]]; const cr = (p, q) => [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]]; const dot = (p, q) => p[0] * q[0] + p[1] * q[1] + p[2] * q[2];
    const seg = (p, q, t) => { const d = sub(q, p); const e1 = sub(t[1], t[0]); const e2 = sub(t[2], t[0]); const h = cr(d, e2); const k = dot(e1, h); if (Math.abs(k) < 1e-14) return 0; const s0 = sub(p, t[0]); const u = dot(s0, h) / k; if (u < 0 || u > 1) return 0; const r = cr(s0, e1); const w = dot(d, r) / k; if (w < 0 || u + w > 1) return 0; const x = dot(e2, r) / k; return x > 0 && x < 1; };
    const cross = (p, q) => { for (const [x, y] of [[p, q], [q, p]]) for (let i = 0; i < 3; i++) if (seg(x[i], x[(i + 1) % 3], y)) return true; return false; };
    const side = (R) => st.craft.nodes.filter((n) => R.test(n.name) && n.g.children.length).map((n) => { const t = tris(n); const bs = t.map(box); return {n, t, bs, all: [0, 1, 2].map((c) => [Math.min(...bs.map((x) => x[c][0])), Math.max(...bs.map((x) => x[c][1]))])}; });
    const out = {}; const SA = side(A); const SB = side(B);
    for (const p of SA) for (const q of SB) { if (p.n === q.n || (A.test(q.n.name) && B.test(p.n.name) && p.n.name >= q.n.name) || !meet(p.all, q.all)) continue; const cand = q.t.map((t, i) => i).filter((i) => meet(q.bs[i], p.all)); let c = 0; let at; p.t.forEach((t, i) => { if (!meet(p.bs[i], q.all)) return; for (const j of cand) if (meet(p.bs[i], q.bs[j]) && cross(t, q.t[j])) { c++; at ??= t[0]; break; } }); if (c) out[`${p.n.name} x ${q.n.name}`] = [c, at.map((x) => +x.toFixed(3))]; }
    return out;
  },
  drawnEach: (o) => { st.craft.pose(window.LAB.view(o)); return st.craft.meshes.map((m) => { let v = m.visible; for (let q = m.parent; q; q = q.parent) v = v && q.visible; return v && !m.userData.empty; }); },
  each: () => st.craft.meshes.map((m) => [m.parent.name, m.userData.key, Math.round((m.geometry.index?.count || 0) / 3), m.userData.cls]),
  /** Triangles by piece size in metres (largest first), and by node. */
  drawn: (o) => { st.craft.pose(window.LAB.view(o)); const node = {}; let all = 0; for (const m of st.craft.meshes) { let v = m.visible; for (let q = m.parent; q; q = q.parent) v = v && q.visible; if (!v) continue; const c = (m.geometry.index ? m.geometry.index.count : 0) / 3; all += c; const k = m.parent.name || '(none)'; node[k] = (node[k] || 0) + c; } return {all, top: Object.entries(node).sort((a, b) => b[1] - a[1]).slice(0, 60).map(([k, v]) => `${k} ${Math.round(v)}`)}; },
  tris: () => { const cut = [0.01, 0.02, 0.03, 0.05, 0.1, 0.3, 9]; const by = cut.map(() => 0); const node = {}; for (const m of st.craft.meshes) { let prev = 0; for (const [r, c] of m.userData.lod) { by[cut.findIndex((x) => r < x) < 0 ? cut.length - 1 : cut.findIndex((x) => r < x)] += (c - prev) / 3; prev = c; } const k = m.parent.name || '(none)'; node[k] = (node[k] || 0) + prev / 3; } return {by: Object.fromEntries(cut.map((x, i) => [`<${x}`, Math.round(by[i])])), top: Object.entries(node).sort((a, b) => b[1] - a[1]).slice(0, 26).map(([k, v]) => `${k} ${Math.round(v)}`)}; },
  keys: (name) => st.craft.nodes.find((n) => n.name === name)?.g.children.map((m) => m.userData.key + ' ' + m.userData.cls),
  names: () => st.craft.nodes.map((n, i) => n.name || `(${i})`),
  /** Bounding box in aircraft metres of the nodes whose name starts with one of the prefixes. */
  bounds(names, o = {}) {
    st.craft.pose(this.view(o));
    const b = new THREE.Box3();
    for (const n of st.craft.nodes) if (names.some((p) => n.name.startsWith(p))) for (const m of n.g.children) { m.geometry.computeBoundingBox(); b.union(m.geometry.boundingBox.clone().applyMatrix4(n.g.matrix)); }
    return [b.min.toArray(), b.max.toArray()];
  },
};
window.LAB.ready = true;
