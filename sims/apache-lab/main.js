// The measuring bench: one aircraft, any pose and camera, orthographic silhouettes and the mechanism ID pass.
// Driven from sims/tests/checks.mjs through window.LAB.
import * as THREE from 'three';
import {createStage} from '../apache-shared/stage.js';
import {restView} from '../apache-shared/aircraft.js';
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
  view: (o = {}) => ({...restView(state(o.s ?? 1)), ...o, m: state(o.s ?? 1)}),
  shot(o, cam) { st.frame(this.view(o), cam); },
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
    } else if (['part', 'mesh', 'bay'].includes(mode)) { const k = st.craft.meshes.map((m) => [m.material, m.visible]); st.frame(v, cam); st.craft.meshes.forEach((m, i) => { [m.material, m.visible] = k[i]; }); } else { st.frame(v, cam); for (const m of st.craft.meshes) { const k = m.userData.cls; m.material = mode === 'id' && k === 'in' ? flat.in : flat.out; } }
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
