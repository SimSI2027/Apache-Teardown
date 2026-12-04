// The canopy and the two cockpits: black interior, armoured seats, instrument panels under their glare shields, displays lit by the model.
// Read off ref/web/cockpit_front (gunner's panel), cockpit_side_open (seats, doors) and ref/ah64longbow (frames, wipers, sealant).
import * as THREE from 'three';
import {V, lerp} from './geo.js';
import {hull, nose, zSide} from './airframe.js';

const Z = V(0, 0, 1);
/** A straight bar from a to b, w wide and h deep; its flat top faces `up`. */
const beam = (p, m, a, b, w, h, up) => {
  const d = b.clone().sub(a); const x = d.clone().normalize(); const z = x.clone().cross(up).normalize(); const y = z.clone().cross(x);
  const g = new THREE.BoxGeometry(d.length(), h, w); g.applyMatrix4(new THREE.Matrix4().makeBasis(x, y, z).setPosition(a.clone().add(b).multiplyScalar(0.5))); p.add(g, m);
};

// ------------------------------------------------------------------ the displays: one canvas, four pages, drawn from the model's own numbers
const G = '#58e39a';
export function makeScreens() {
  const c = document.createElement('canvas'); c.width = 512; c.height = 512; const x = c.getContext('2d');
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; let key = '';
  const txt = (s, a, b, size = 22, al = 'left') => { x.font = `600 ${size}px Inter, Arial, sans-serif`; x.textAlign = al; x.fillText(s, a, b); };
  const page = (i, f) => { x.save(); x.translate((i % 2) * 256, i > 1 ? 256 : 0); x.beginPath(); x.rect(0, 0, 256, 256); x.clip(); x.fillStyle = '#030705'; x.fillRect(0, 0, 256, 256); x.strokeStyle = x.fillStyle = G; x.lineWidth = 3; f(); x.restore(); };
  return {tex, draw(m, f = {}, near = false) {
    const r = (v, s) => Math.round((v || 0) / s); const hd = ((((-(f.yaw || 0)) % 360) + 360) % 360);
    const k = near ? [r(m.nr, 0.5), r(m.torque, 1), r(hd, 1), r(f.pitch, 0.5), r(f.roll, 0.5), r(f.y, 0.3), r(m.core, 100)].join() : `far${r(m.nr, 10)}`; if (k === key) return; key = k;
    // flight page: horizon, heading, height, torque
    page(0, () => { x.save(); x.translate(128, 132); x.rotate((-(f.roll || 0) * Math.PI) / 180); const o = (f.pitch || 0) * 4; x.beginPath(); x.moveTo(-84, o); x.lineTo(-22, o); x.moveTo(22, o); x.lineTo(84, o); for (const q of [-40, 40]) { x.moveTo(-26, o + q); x.lineTo(26, o + q); } x.stroke(); x.restore(); x.beginPath(); x.moveTo(116, 138); x.lineTo(128, 130); x.lineTo(140, 138); x.stroke(); txt(String(Math.round(hd)).padStart(3, '0'), 128, 32, 26, 'center'); txt(`${Math.round(m.torque || 0)}%`, 10, 60); txt(`${Math.max(0, Math.round((f.y || 0) * 3.281))}`, 246, 60, 22, 'right'); txt('FLT', 10, 246, 18); txt('ENG', 246, 246, 18, 'right'); });
    // engine page: torque, turbine and rotor speed as bars
    page(1, () => { [['TQ', m.torque / 115], ['TQ', m.torque / 115], ['NG', m.core / 47000], ['NG', m.core / 47000], ['NR', m.nr / 115]].forEach(([n, v], i) => { const a = 22 + i * 46; x.strokeRect(a, 40, 24, 160); const h = 156 * Math.min(1, Math.max(0, v || 0)); x.fillRect(a + 3, 198 - h, 18, h); txt(n, a + 12, 226, 18, 'center'); }); txt(`${Math.round(m.nr)}`, 128, 28, 24, 'center'); });
    // map page
    page(2, () => { x.strokeRect(22, 22, 212, 212); x.save(); x.translate(128, 138); x.rotate((-hd * Math.PI) / 180); x.lineWidth = 2; x.beginPath(); x.arc(0, 0, 46, 0, 7); x.moveTo(84, 0); x.arc(0, 0, 84, 0, 7); for (const [a, b, e, d] of [[-90, -20, 10, -70], [10, -70, 80, -30], [-60, 60, 40, 30]]) { x.moveTo(a, b); x.lineTo(e, d); } x.stroke(); txt('N', 0, -88, 20, 'center'); x.restore(); x.beginPath(); x.moveTo(128, 122); x.lineTo(138, 150); x.lineTo(118, 150); x.closePath(); x.stroke(); });
    // systems page
    page(3, () => { ['ENG 1', 'ENG 2', 'HYD', 'FUEL', 'ELEC'].forEach((n, i) => { txt(n, 20, 50 + i * 40, 22); txt(i < 2 ? (m.nr > 5 ? 'RUN' : 'OFF') : 'OK', 236, 50 + i * 40, 22, 'right'); }); });
    tex.needsUpdate = true;
  }};
}

export function buildCockpit(node) {
  // ---------------------------------------------------------------- canopy
  const win1 = [[1.31, 1.84], [1.75, 1.86], [2.66, 2.2], [2.63, 2.765], [1.74, 2.4], [1.31, 2.08]];
  const win2 = [[2.79, 2.08], [3.36, 2.15], [3.78, 2.74], [3.74, 2.805], [2.76, 2.805]];
  const outline = [[1.24, 1.75], [2.2, 1.84], [3.62, 1.93], [3.96, 1.93], [3.98, 2.876], [2.72, 2.87], [1.7, 2.47], [1.23, 2.12]];
  const inset = (P, k) => { const c = P.reduce((a, q) => [a[0] + q[0] / P.length, a[1] + q[1] / P.length], [0, 0]); return P.map(([x, y]) => [x + (c[0] - x) * k, y + (c[1] - y) * k]); };
  const off = (d) => (x, y) => zSide(x, y) + d;
  // the fixed frame, black inside
  const frame = (p, s) => { p.plate(s, outline, [inset(win1, -0.015), inset(win2, -0.02)], 0.022, zSide); p.plate(s.includes('|') ? 'cabin|sill' : 'cabin', inset(outline, 0.01), [inset(win1, 0.01), inset(win2, 0.01)], 0.012, off(-0.024)); };
  // a window with its raised frame, rubber seal, light sealant line and fasteners: the port ones are the doors
  const pane = (p, w, s) => {
    p.plate(s, inset(w, -0.07), [w], 0.022, off(0.015), 0.003); p.plate('cabin', inset(w, -0.05), [inset(w, 0.035)], 0.02, off(-0.01));
    p.plate('seal', inset(w, -0.004), [inset(w, 0.016)], 0.006, off(0.0165)); p.plate('glass', inset(w, -0.02), [], 0.006, off(-0.002));
    w.forEach(([x0, y0], i) => {
      const [x1, y1] = w[(i + 1) % w.length]; const n = Math.max(2, Math.round(Math.hypot(x1 - x0, y1 - y0) / 0.07)); const c = inset(w, -0.038); const e = c[(i + 1) % w.length];
      for (let k = 0; k < n; k++) { const t = (k + 0.5) / n; const x = lerp(c[i][0], e[0], t); const y = lerp(c[i][1], e[1], t); p.cyl('antenna', V(x, y, zSide(x, y) + 0.014), V(x, y, zSide(x, y) + 0.018), 0.006, 0.005, 6); }
    });
  };
  const handle = (p, x, y) => { const z = zSide(x, y) - 0.02; p.tube('cabin', [[x - 0.07, y, z], [x - 0.07, y - 0.01, z - 0.05], [x + 0.07, y + 0.03, z - 0.05], [x + 0.07, y + 0.04, z]], 0.009, 18, 8); };
  node('canopyP', {cut: 'canopy', panel: true, ex: [-0.25, 0.55, 1.0]}, (p) => {
    frame(p, 'skin|sill');
    for (const [x, y] of [[4.05, 2.45], [4.05, 2.1]]) p.tube('antenna', [[x, y, 0.58], [x + 0.02, y, 0.66], [x + 0.16, y, 0.66], [x + 0.18, y, 0.58]], 0.012, 12);
  });
  // both doors swing up on their top edge (photo: cockpit_side_open)
  const hinge = (a, b) => ({sys: 'cockpit', at: [a[0], a[1], zSide(...a)], axis: V(b[0] - a[0], b[1] - a[1], zSide(...b) - zSide(...a)).normalize().toArray(), deg: -104});
  node('canopyDoorF', {ex: [-0.45, 0.8, 1.5], tilt: hinge([1.74, 2.42], [2.64, 2.79])}, (p) => { pane(p, win1, 'skin'); handle(p, 2.1, 1.97); });
  node('canopyDoorR', {ex: [0.05, 0.95, 1.5], tilt: hinge([2.76, 2.825], [3.74, 2.825])}, (p) => { pane(p, win2, 'skin'); handle(p, 3.05, 2.12); });
  node('canopyS', {ex: [-0.25, 0.55, -1.0]}, (p) => { p.side = -1; frame(p, 'skin'); pane(p, win1, 'skin'); pane(p, win2, 'skin'); handle(p, 2.1, 1.97); handle(p, 3.05, 2.12); });
  // windscreen, the pane over it and the roof pane: flat glass in riveted bars
  node('canopyTop', {ex: [-0.35, 1.05, 0]}, (p) => {
    const P = [[1.25, 2.12], [1.71, 2.475], [2.72, 2.872], [3.62, 2.882]].map(([x, y]) => [x, y, zSide(x, y) - 0.02]);
    for (let i = 0; i < 3; i++) {
      const [a, b] = [P[i], P[i + 1]]; const d = V(b[0] - a[0], b[1] - a[1], 0); const L = d.length(); d.normalize(); const up = V(-d.y, d.x, 0); const q = (t, s, o = 0) => V(a[0] + d.x * t, a[1] + d.y * t, s * lerp(a[2], b[2], t / L)).addScaledVector(up, o);
      p.shell('glass', 'glass', (u, v) => q(u, v * 2 - 1, 0.004), 0.02, L - 0.02, 1, 0.03, 0.97, 1, 0, true);
      for (const s of [1, -1]) {
        beam(p, 'skin', q(-0.012, s * 0.95, 0.012), q(L + 0.012, s * 0.95, 0.012), 0.062, 0.02, up); beam(p, 'cabin', q(0, s * 0.94, -0.016), q(L, s * 0.94, -0.016), 0.05, 0.034, up); beam(p, 'seal', q(0.05, s * 0.875, 0.013), q(L - 0.05, s * 0.875, 0.013), 0.007, 0.008, up);
        for (let k = 1; k < L / 0.06; k++) p.cyl('antenna', q(k * 0.06, s * 0.955, 0.02), q(k * 0.06, s * 0.955, 0.025), 0.0055, 0.005, 6);
      }
      for (const [t, w] of [[0.02, 0.06], [L - 0.02, 0.06]]) { beam(p, 'skin', q(t, 0.98, 0.012), q(t, -0.98, 0.012), w, 0.022, up); beam(p, 'cabin', q(t, 0.95, -0.014), q(t, -0.95, -0.014), w * 0.8, 0.032, up); const e = t < 0.1 ? 0.036 : -0.036; beam(p, 'seal', q(t + e, 0.87, 0.013), q(t + e, -0.87, 0.013), 0.007, 0.008, up); for (let k = -8; k <= 8; k++) p.cyl('antenna', q(t, k * 0.11, 0.022), q(t, k * 0.11, 0.027), 0.0055, 0.005, 6); }
      // wipers: an arm from its spindle and a long black blade lying on the glass
      if (i < 2) { const piv = q(0.0, i ? 0.62 : -0.5, 0.05); const tip = q(0.2, i ? -0.1 : 0.16, 0.04); p.cyl('antenna', q(0.0, i ? 0.62 : -0.5, 0.0), piv, 0.018, 0.014, 12); p.tube('void', [piv, piv.clone().lerp(tip, 0.5).addScaledVector(up, 0.018), tip], 0.007, 12, 6); beam(p, 'void', q(0.1, i ? 0.42 : -0.42, 0.026), q(0.16, i ? -0.62 : 0.66, 0.026), 0.01, 0.018, up); }
    }
    p.plate('antenna', [[2.62, 2.89], [2.95, 2.9], [2.86, 3.02]], [], 0.014, () => 0.007); // wire cutter
  });

  // ---------------------------------------------------------------- the two cockpits: gunner in front, pilot behind and higher
  const screen = (p, x, y, z, w, tilt, i) => { const g = new THREE.PlaneGeometry(w, w); const uv = g.attributes.uv; for (let k = 0; k < 4; k++) uv.setXY(k, ((i % 2) + uv.getX(k)) / 2, ((i > 1 ? 0 : 1) + uv.getY(k)) / 2); g.rotateY(Math.PI / 2); p.add(g, 'screen', p.at(x, y, z, 0, 0, tilt)); };
  for (const [nm, x, y] of [['front', 1.98, 1.18], ['rear', 3.16, 1.62]]) {
    const f = nm === 'front';
    node(`seat_${nm}`, {ex: [f ? -0.5 : -0.1, f ? 1.15 : 1.5, 0], open: {cockpit: [0, f ? 0.04 : 0.06, 0]}}, (p) => {
      // an armoured bucket with tall side wings, a ribbed black cushion, headrest and a five-point harness
      const t = -0.2;
      p.rbox('armour', 0.035, 0.9, 0.5, 0.012, x + 0.335, y + 0.54, 0, 0, 0, t); p.rbox('armour', 0.5, 0.035, 0.5, 0.012, x + 0.02, y + 0.1, 0, 0, 0, -0.08);
      for (const s of [1, -1]) { p.plate('armour', [[x - 0.22, y + 0.1], [x + 0.26, y + 0.08], [x + 0.45, y + 0.98], [x + 0.3, y + 0.99], [x + 0.16, y + 0.86], [x + 0.1, y + 0.46], [x - 0.02, y + 0.32], [x - 0.2, y + 0.26]], [], 0.018, () => s * 0.262 + 0.009, 0.004); for (const [a, b] of [[-0.12, 0.17], [0.2, 0.2], [0.26, 0.6], [0.34, 0.9]]) p.cyl('steel', V(x + a, y + b, s * 0.27), V(x + a, y + b, s * 0.277), 0.007, 0.006, 8); }
      p.rbox('seat', 0.42, 0.08, 0.4, 0.035, x + 0.02, y + 0.165, 0, 0, 0, -0.08); for (let i = 0; i < 7; i++) p.rbox('seat', 0.075, 0.075, 0.38, 0.03, x + 0.2 + i * 0.0165, y + 0.26 + i * 0.081, 0, 0, 0, t);
      p.rbox('seat', 0.1, 0.16, 0.24, 0.04, x + 0.345, y + 0.94, 0, 0, 0, t); for (const s of [1, -1]) p.rbox('seat', 0.13, 0.15, 0.05, 0.02, x + 0.3, y + 0.94, s * 0.14, 0, s * 0.3, t);
      for (const s of [1, -1]) {
        const st = (P, w = 0.045) => { for (let i = 0; i < P.length - 1; i++) beam(p, 'strap', V(...P[i]), V(...P[i + 1]), w, 0.006, V(-0.9, 0.4, 0)); };
        st([[x + 0.27, y + 0.84, s * 0.08], [x + 0.2, y + 0.72, s * 0.09], [x + 0.12, y + 0.4, s * 0.05], [x + 0.05, y + 0.26, 0]]); st([[x + 0.16, y + 0.24, s * 0.19], [x + 0.06, y + 0.262, s * 0.09], [x + 0.04, y + 0.26, 0]]);
        p.cyl('steel', V(x + 0.22, y - 0.08, s * 0.18), V(x + 0.44, y + 0.82, s * 0.18), 0.014, 0.014, 10); p.rbox('steel', 0.01, 0.03, 0.055, 0.003, x + 0.155, y + 0.56, s * 0.07, 0, 0, t);
      }
      p.lathe('steel', [[0, 0.032], [0.01, 0.034], [0.016, 0.028], [0.016, 0]], V(x + 0.045, y + 0.262, 0), V(-0.35, 1, 0), 20);
      p.n('seat harnesses'); p.n('seat rails', 2);
    });
    node(`panel_${nm}`, {ex: [f ? -0.75 : -0.35, f ? 0.95 : 1.3, 0]}, (p) => {
      const px = x - (f ? 0.42 : 0.5); const py = y + (f ? 0.46 : 0.6); const t = f ? -0.28 : -0.42; const hood = f ? 0.31 : 0.16; const top = f ? 0.215 : 0.195; const da = f ? 0 : 0.055; const c = Math.cos(t); const s0 = Math.sin(t);
      // a point on the panel's face: a up the panel, z across, d out of it towards the crew
      const at = (a, z, d = 0) => V(px + 0.062 + d * c - a * s0, py + d * s0 + a * c, z);
      p.rbox('cabin', 0.12, 0.36, 0.84, 0.03, px, py, 0, 0, 0, t);
      // the glare shield: a padded hood with a rolled lip
      p.shell('cabin', 'cabin', (u, v) => { const z = (v * 2 - 1) * 0.43; const k = Math.abs(v * 2 - 1); return V(px - 0.14 + u * hood, py + top - 0.05 * k ** 4 + 0.012 * Math.sin(u * Math.PI) - u * 0.015, z); }, 0, 1, 8, 0, 1, 24, 0.022, false);
      p.tube('seat', Array.from({length: 13}, (_, i) => { const k = (i / 6) - 1; return V(px - 0.135 + hood, py + top - 0.025 - 0.05 * Math.abs(k) ** 4, k * 0.425); }), 0.013, 40, 8);
      for (const s of [1, -1]) {
        // a display: raised bezel, buttons on all four sides, the picture from the model
        const b = at(da, s * 0.225, 0.008); p.rbox('dark', 0.026, 0.215, 0.215, 0.008, b.x, b.y, b.z, 0, 0, t); const q = at(da, s * 0.225, 0.0225); screen(p, q.x, q.y, q.z, 0.15, t, f ? (s > 0 ? 2 : 3) : (s > 0 ? 1 : 0));
        for (let i = -2; i <= 2; i++) for (const [a, z] of [[0.092, i * 0.028], [-0.092, i * 0.028], [i * 0.028, 0.092], [i * 0.028, -0.092]]) { const k = at(da + a, s * 0.225 + z, 0.024); if (f) p.box('head', 0.008, 0.012, 0.014, k.x, k.y, k.z, 0, 0, t); else p.rbox('head', 0.008, 0.012, 0.014, 0.002, k.x, k.y, k.z, 0, 0, t); }
        for (const a of [0.092, -0.092]) { const k = at(da + a, s * 0.317, 0.02); p.cyl('box', k, at(da + a, s * 0.317, 0.034), 0.007, 0.006, 12); }
        p.n('displays');
      }
      if (f) {
        // the gunner's sight: a hood with two eyepieces, a small display under it, a grip on each side
        const b = at(0.1, 0, 0.1); p.rbox('cabin', 0.15, 0.13, 0.24, 0.03, b.x, b.y, 0, 0, 0, -0.12); for (const s of [1, -1]) { p.lathe('seat', [[0, 0.046], [0.02, 0.05], [0.03, 0.046], [0.03, 0.036], [0.01, 0.034]], V(b.x + 0.07, b.y - 0.008, s * 0.055), V(1, -0.12, 0), 28); p.cyl('lens', V(b.x + 0.072, b.y - 0.008, s * 0.055), V(b.x + 0.084, b.y - 0.01, s * 0.055), 0.035, 0.033, 24); }
        const l = at(-0.1, 0, 0.07); p.rbox('cabin', 0.11, 0.25, 0.17, 0.02, l.x, l.y, 0, 0, 0, -0.16); screen(p, l.x + 0.0565, l.y + 0.045, 0, 0.1, -0.16, 2); for (let i = 0; i < 8; i++) p.rbox('line', 0.008, 0.009, 0.014, 0.002, l.x + 0.05, l.y - 0.045 - (i >> 2) * 0.03, ((i % 4) - 1.5) * 0.03, 0, 0, -0.16);
        for (const s of [1, -1]) { p.tube('seat', [[l.x, l.y - 0.02, s * 0.09], [l.x + 0.07, l.y - 0.03, s * 0.125], [l.x + 0.08, l.y - 0.12, s * 0.125]], 0.018, 16, 10); p.cyl('line', V(l.x + 0.078, l.y + 0.0, s * 0.125), V(l.x + 0.078, l.y - 0.012, s * 0.125), 0.008, 0.008, 10); }
      } else {
        // standby instruments between the pilot's displays, and the switch panel under the hood
        for (const [a, z] of [[0.115, 0.034], [0.115, -0.034], [0.045, 0.0], [-0.03, 0.0]]) { const r = a === 0.045 ? 0.036 : 0.028; p.lathe('head', [[0, r + 0.005], [0.008, r + 0.004], [0.008, r]], at(a, z, 0), V(c, s0, 0), 26); p.cyl('void', at(a, z, 0), at(a, z, 0.004), r, r, 24); beam(p, 'line', at(a, z, 0.006), at(a + r * 0.7, z + r * 0.3, 0.006), 0.003, 0.002, V(c, s0, 0)); for (let i = 0; i < 11; i++) { const w = (i / 10 - 0.5) * 4.6; const [u, v] = [Math.cos(w), Math.sin(w)]; const r0 = i % 5 ? 0.82 : 0.7; beam(p, 'line', at(a + u * r * r0, z + v * r * r0, 0.0046), at(a + u * r * 0.94, z + v * r * 0.94, 0.0046), 0.0016, 0.0006, V(c, s0, 0)); } }
        // photo cockpit_front: the keypad, the switch row and its labels, and the quarter-turn fasteners that hold each unit in the panel
        { const b = at(-0.105, 0.225, 0.004); p.rbox('dark', 0.012, 0.085, 0.2, 0.004, b.x, b.y, b.z, 0, 0, t); for (let i = 0; i < 4; i++) for (let j = 0; j < 9; j++) { const k = at(-0.077 - i * 0.018, 0.145 + j * 0.02, 0.012); p.box('head', 0.006, 0.012, 0.014, k.x, k.y, k.z, 0, 0, t); } }
        { const b = at(-0.105, -0.225, 0.004); p.rbox('dark', 0.012, 0.085, 0.2, 0.004, b.x, b.y, b.z, 0, 0, t); for (let i = 0; i < 12; i++) { const [u, v] = [-0.085 - (i > 5) * 0.04, -0.145 - (i % 6) * 0.032]; p.cyl('box', at(u, v, 0.01), at(u + 0.006, v, 0.024), 0.0028, 0.0036, 6); const l = at(u + 0.016, v, 0.0104); p.box('line', 0.001, 0.003, 0.016, l.x, l.y, l.z, 0, 0, t); } }
        for (const s of [1, -1]) for (const [u, v] of [[0.155, 0.112], [-0.045, 0.112], [0.155, 0.338], [-0.045, 0.338], [-0.14, 0.332], [-0.14, 0.118], [0.155, 0.075], [-0.14, 0.04]]) p.cyl('head', at(u, s * v, 0), at(u, s * v, 0.0025), 0.005, 0.0045, 8);
      }
      if (f) for (let i = 0; i < 12; i++) { const k = at(0.145, (i - 5.5) * 0.064, 0.0); p.cyl(i % 4 ? 'line' : 'brass', k, at(0.145, (i - 5.5) * 0.064, 0.02), 0.005, 0.004, 8); }
      // stick, collective, pedals, side consoles with their switch panels
      p.lathe('seat', [[0, 0.06], [0.03, 0.05], [0.06, 0.026], [0.1, 0.018]], V(x - 0.2, y - 0.02, 0), Z.clone().set(0, 1, 0), 20); p.tube('cabin', [[x - 0.2, y + 0.04, 0], [x - 0.22, y + 0.16, 0], [x - 0.19, y + 0.3, 0]], 0.014, 14, 10); p.rbox('seat', 0.045, 0.12, 0.045, 0.02, x - 0.185, y + 0.35, 0, 0, 0, 0.2); p.cyl('line', V(x - 0.19, y + 0.41, 0.008), V(x - 0.193, y + 0.42, 0.008), 0.008, 0.007, 10);
      p.tube('cabin', [[x + 0.1, y + 0.06, 0.34], [x - 0.14, y + 0.2, 0.34]], 0.016, 8, 10); p.rbox('seat', 0.13, 0.05, 0.05, 0.02, x - 0.2, y + 0.235, 0.34, 0, 0, -0.5);
      for (const s of [1, -1]) {
        p.rbox('head', 0.03, 0.12, 0.1, 0.01, x - 0.62, y + 0.1, s * 0.13, 0, 0, 0.4); for (let i = 0; i < 4; i++) p.box('line', 0.006, 0.005, 0.09, x - 0.604 - i * 0.01, y + 0.075 + i * 0.022, s * 0.13, 0, 0, 0.4); p.cyl('steel', V(x - 0.62, y + 0.04, s * 0.13), V(x - 0.5, y - 0.04, s * 0.13), 0.012, 0.012, 8); p.n('pedals');
        p.rbox('cabin', 0.72, 0.16, 0.13, 0.015, x, y + 0.18, s * 0.45); p.n('consoles');
        for (let i = 0; i < 6; i++) { const a = x - 0.28 + i * 0.108; p.rbox('dark', 0.1, 0.008, 0.116, 0.003, a, y + 0.262, s * 0.45); for (let k = 0; k < 6; k++) p.cyl((i + k) % 5 ? 'box' : 'brass', V(a - 0.03 + (k % 3) * 0.03, y + 0.266, s * 0.45 - 0.026 + (k > 2) * 0.052), V(a - 0.03 + (k % 3) * 0.03, y + 0.276 + (i % 2) * 0.006, s * 0.45 - 0.026 + (k > 2) * 0.052), i % 2 ? 0.0045 : 0.008, i % 2 ? 0.003 : 0.007, 8); }
        p.tube('hose', [[px, py - 0.12, s * 0.3], [px + 0.04, y + 0.02, s * 0.42], [x + 0.4, y + 0.0, s * 0.5]], 0.012, 18); p.tube('cabin', [[px, py - 0.14, s * 0.22], [px + 0.06, y + 0.0, s * 0.38], [x + 0.4, y - 0.01, s * 0.46]], 0.009, 18);
      }
      p.n('sticks'); p.n('collectives'); p.n('conduits', 4);
      p.box('cabin', 1.02, 0.018, 1.06, x + 0.02, y - 0.04, 0);
    });
  }
  // the side walls: black quilted lining, sill beam and posts, breaker panels, map case, hatch strut
  for (const sd of [1, -1]) node(`sidewall${sd > 0 ? 'P' : 'S'}`, {ex: [-0.2, 0.6, 0.7 * sd]}, (p) => {
    p.side = sd; const tag = sd > 0 ? '|cheek' : '';
    const q = (x, y, d = 0.045) => V(x, y, zSide(x, y) - d);
    for (const fl of [true, false]) p.shell(`cabin${tag}`, `cabin${tag}`, (u, v) => { const a = hull(u, v); a.z -= 0.115; return a; }, 1.36, 3.62, 16, 0.02, 0.42, 6, 0, fl);
    for (const [a, b, r] of [[[1.62, 1.83], [2.2, 1.89], 0.018], [[2.2, 1.89], [3.9, 1.985], 0.018], [[2.71, 1.95], [2.7, 2.8], 0.02], [[3.9, 1.98], [3.9, 2.82], 0.02], [[1.7, 2.42], [2.7, 2.81], 0.014], [[2.7, 2.82], [3.9, 2.83], 0.016]]) beam(p, 'cabin', q(...a), q(...b), r * 2, r * 1.7, Z);
    for (const [x, y, w, h] of [[2.95, 2.0, 0.34, 0.12], [3.45, 2.05, 0.3, 0.14], [1.55, 1.84, 0.3, 0.1]]) { const c = q(x, y, 0.1); p.rbox('cabin', w, h, 0.07, 0.008, c.x, c.y, c.z, 0, 0, 0.05); for (let i = 0; i < 8; i++) for (const k of [-1, 1]) p.cyl('box', V(x + (i - 3.5) * w * 0.115, y + k * h * 0.26, c.z - 0.034), V(x + (i - 3.5) * w * 0.115, y + k * h * 0.26, c.z - 0.044), 0.005, 0.004, 6); }
    p.cyl('steel', q(3.0, 2.76, 0.07), q(3.55, 2.5, 0.07), 0.01, 0.01, 10); p.cyl('cabin', q(3.55, 2.5, 0.07), q(3.8, 2.38, 0.07), 0.018, 0.018, 12);
    p.tube('cabin', [q(1.62, 1.79, 0.1), q(2.1, 1.84, 0.07), q(3.0, 1.91, 0.06), q(3.85, 1.95, 0.06)], 0.011, 30); p.tube('hose', [q(2.4, 1.86, 0.08), q(3.1, 1.88, 0.08), q(3.8, 1.9, 0.08)], 0.014, 20);
    p.n('breaker panels', 3); p.n('hatch struts');
  });
  node('cockpitFront', {ex: [-0.6, 0.5, 0]}, (p) => { for (const s of [1, -1]) { p.side = s; for (const fl of [true, false]) p.shell('cabin', 'cabin', (u, v) => { const q = nose(1.258, v); return V(1.262 + u * 0.004, lerp(q.y - 0.012, 1.5, u), q.z * 0.97 * (1 - u)); }, 0, 1, 1, 0, 0.8, 16, 0, fl); } p.side = 1; p.rbox('cabin', 0.2, 0.02, 0.96, 0.008, 1.36, 2.02, 0, 0, 0, 0.1); });
  // the blast shield between the seats, and the wall behind the pilot
  node('screenWall', {ex: [-0.3, 1.2, 0]}, (p) => { p.rbox('armour', 0.03, 0.7, 0.86, 0.01, 2.62, 1.72, 0, 0, 0, -0.12); p.shell('glass', 'glass', (u, v) => V(2.66 + u * 0.1, 2.08 + u * 0.66, (v * 2 - 1) * 0.42), 0, 1, 1, 0.01, 0.99, 1, 0); for (const s of [1, -1]) beam(p, 'cabin', V(2.66, 2.08, s * 0.42), V(2.76, 2.74, s * 0.42), 0.022, 0.022, Z); beam(p, 'cabin', V(2.76, 2.74, -0.42), V(2.76, 2.74, 0.42), 0.022, 0.022, V(0, 1, 0)); });
  node('bulkhead', {ex: [0, 0, 0]}, (p) => {
    const w = (y) => (y > 1.9 ? zSide(3.66, y) : 0.6) - 0.05;
    for (const x of [3.655, 3.665]) p.shell(x > 3.66 ? 'cabin' : 'bay', 'bay', (u, v) => V(x, 1.0 + u * 1.8, (v * 2 - 1) * w(1.0 + u * 1.8)), 0, 1, 12, 0, 1, 1, 0, x > 3.66);
    for (const z of [-0.3, 0, 0.3]) p.box('rib', 0.03, 1.74, 0.03, 3.685, 1.88, z); for (const y of [1.3, 1.7, 2.1, 2.5]) p.box('rib', 0.03, 0.03, w(y) * 2 - 0.04, 3.685, y, 0);
    for (const z of [-0.22, 0.22]) { p.rbox('cabin', 0.05, 0.5, 0.36, 0.012, 3.63, 2.3, z); for (let i = 0; i < 4; i++) p.rbox('seat', 0.02, 0.1, 0.33, 0.01, 3.602, 2.12 + i * 0.12, z); }
  });
}
