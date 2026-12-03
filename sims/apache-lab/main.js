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
const ortho = new THREE.OrthographicCamera(-9, 9, 5, -5, 0.1, 100);

window.LAB = {
  stats: st.craft.stats,
  view: (o = {}) => ({...restView(state(o.s ?? 1)), ...o, m: state(o.s ?? 1)}),
  shot(o, cam) { st.frame(this.view(o), cam); },
  /** Flat pass. mode 'sil': aircraft in blue; 'id': internals red, exterior blue. skip: classes left out. */
  flat(o, cam, {mode = 'sil', skip = ['blade', 'store', 'glass'], hide = [], px = 100} = {}) {
    const v = this.view(o);
    const keep = new Map();
    st.craft.pose(v);
    for (const m of st.craft.meshes) {
      keep.set(m, [m.material, m.visible]);
      const c = m.userData.cls;
      m.visible = !skip.includes(c) && !hide.some((h) => m.parent.name.startsWith(h));
      m.material = mode === 'id' && c === 'in' ? flat.in : flat.out;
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
    } else { st.frame(v, cam); for (const m of st.craft.meshes) { const k = m.userData.cls; m.material = mode === 'id' && k === 'in' ? flat.in : flat.out; } }
    st.renderer.setRenderTarget(null);
    st.renderer.render(st.scene, c);
    for (const [m, [a, b]] of keep) { m.material = a; m.visible = b; }
    st.renderer.toneMapping = tm;
    st.floor.visible = st.shade.visible = true;
    st.scene.background = bg;
  },
  /** Bounding box in aircraft metres of the nodes whose name starts with one of the prefixes. */
  bounds(names, o = {}) {
    st.craft.pose(this.view(o));
    const b = new THREE.Box3();
    for (const n of st.craft.nodes) if (names.some((p) => n.name.startsWith(p))) for (const m of n.g.children) { m.geometry.computeBoundingBox(); b.union(m.geometry.boundingBox.clone().applyMatrix4(n.g.matrix)); }
    return [b.min.toArray(), b.max.toArray()];
  },
};
window.LAB.ready = true;
