// Geometry helpers. Everything is written in aircraft coordinates (metres): x aft from the nose, y up from the ground,
// z to port. A Part collects shapes per material and becomes one mesh per material.
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';

export const V = (x, y, z) => new THREE.Vector3(x, y, z);
const UP = V(0, 1, 0);
const M4 = THREE.Matrix4;
const Q = THREE.Quaternion;
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, k) => a + (b - a) * k;
export const smooth = (x) => { const k = clamp(x); return k * k * k * (k * (k * 6 - 15) + 10); };
export const ss = (a, b, x) => smooth((x - a) / (b - a));

/** Table lookup, monotone and smooth: rows [[x, a, b, ...], ...] → [a, b, ...] at x. */
export const table = (rows) => (x) => {
  if (x <= rows[0][0]) return rows[0].slice(1);
  const n = rows.length;
  if (x >= rows[n - 1][0]) return rows[n - 1].slice(1);
  let i = 0;
  while (rows[i + 1][0] < x) i++;
  const r = (k) => rows[clamp(k, 0, n - 1)];
  const [p0, p1, p2, p3] = [r(i - 1), r(i), r(i + 1), r(i + 2)];
  const h = p2[0] - p1[0];
  const u = (x - p1[0]) / h;
  return p1.slice(1).map((_, j) => {
    const k = j + 1;
    const d = (p2[k] - p1[k]) / h;
    const s1 = p1 === p0 ? d : (p1[k] - p0[k]) / (p1[0] - p0[0]);
    const s2 = p3 === p2 ? d : (p3[k] - p2[k]) / (p3[0] - p2[0]);
    const lim = (a, b) => (a * b <= 0 ? 0 : (2 * a * b) / (a + b));
    const m1 = lim(s1, d) * h;
    const m2 = lim(d, s2) * h;
    const u2 = u * u;
    const u3 = u2 * u;
    return (2 * u3 - 3 * u2 + 1) * p1[k] + (u3 - 2 * u2 + u) * m1 + (3 * u2 - 2 * u3) * p2[k] + (u3 - u2) * m2;
  });
};

/** Rounds the corners of an open 2D polyline by `r` metres (n points per corner), then samples it by arc length. */
export function section(pts, r, n = 4) {
  const out = [pts[0]];
  for (let i = 1; i < pts.length - 1; i++) {
    const [a, b, c] = [pts[i - 1], pts[i], pts[i + 1]];
    const da = Math.hypot(a[0] - b[0], a[1] - b[1]);
    const dc = Math.hypot(c[0] - b[0], c[1] - b[1]);
    const rr = Math.min(Array.isArray(r) ? r[i - 1] : r, da * 0.49, dc * 0.49);
    if (rr < 1e-4) { out.push(b); continue; }
    const p = [b[0] + ((a[0] - b[0]) / da) * rr, b[1] + ((a[1] - b[1]) / da) * rr];
    const q = [b[0] + ((c[0] - b[0]) / dc) * rr, b[1] + ((c[1] - b[1]) / dc) * rr];
    for (let k = 0; k <= n; k++) {
      const t = k / n;
      out.push([0, 1].map((j) => (1 - t) * (1 - t) * p[j] + 2 * t * (1 - t) * b[j] + t * t * q[j]));
    }
  }
  out.push(pts[pts.length - 1]);
  const L = [0];
  for (let i = 1; i < out.length; i++) L.push(L[i - 1] + Math.hypot(out[i][0] - out[i - 1][0], out[i][1] - out[i - 1][1]));
  const total = L[L.length - 1];
  return (v) => {
    const s = clamp(v) * total;
    let i = 0;
    while (i < L.length - 2 && L[i + 1] < s) i++;
    const k = (s - L[i]) / Math.max(1e-9, L[i + 1] - L[i]);
    return [lerp(out[i][0], out[i + 1][0], k), lerp(out[i][1], out[i + 1][1], k)];
  };
}

/** A lofted half surface: x → section points [[z, y], ...] from v=0 to v=1 (port side). Returns fn(x, v) → Vector3. */
export function loft(sec, r, n) {
  const cache = new Map();
  return (x, v) => {
    const key = Math.round(x * 2000);
    let f = cache.get(key);
    if (!f) cache.set(key, (f = section(sec(key / 2000), typeof r === 'function' ? r(x) : r, n)));
    const [z, y] = f(v);
    return V(x, y, z);
  };
}
export const mirror = (fn) => (u, v) => { const p = fn(u, v); p.z = -p.z; return p; };

const geoOf = (pos, nor, idx) => {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  if (nor) g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setIndex(idx);
  if (!nor) g.computeVertexNormals();
  return g;
};
export const flat = (g) => { const f = g.index ? g.toNonIndexed() : g; f.computeVertexNormals(); return f; };

const SMALL = {};
/** Small mechanism parts per family (the checklist's level 2). */
export const smallCount = () => SMALL;

/** low: built coarser, for machines that draw without a graphics chip. Set before the aircraft is built. */
export const GEO = {low: false};

export class Part {
  constructor(name) { this.name = name; this.items = new Map(); this.side = 1; this.bits = []; this.bit = null; }
  /** Everything added inside f is one piece when the aircraft is pulled apart. */
  one(f) { const out = this.bit; this.bit = out || this.newBit(); f(); this.bit = out; return this; }
  newBit() { const b = {lo: [1e9, 1e9, 1e9], hi: [-1e9, -1e9, -1e9]}; this.bits.push(b); return b; }
  /** Everything in this part opens with one cut group. */
  tag(t) { this.items = new Map([...this.items].map(([k, a]) => [`${k.split('|')[0]}|${t}`, a])); return this; }
  n(family, k = 1) { SMALL[family] = (SMALL[family] || 0) + k; return this; }
  add(geo, mat, m) {
    let g = geo;
    if (m) { g = geo.clone(); g.applyMatrix4(m); }
    if (!g.attributes.normal) g.computeVertexNormals();
    let a = this.items.get(mat);
    if (!a) this.items.set(mat, (a = {pos: [], nor: [], idx: [], own: []}));
    const base = a.pos.length / 3;
    const p = g.attributes.position.array;
    if (mat === 'screen') (a.uv ??= []).push(...g.attributes.uv.array);
    const q = g.attributes.normal.array;
    const mz = this.side;
    for (let i = 0; i < p.length; i += 3) {
      a.pos.push(p[i], p[i + 1], p[i + 2] * mz);
      a.nor.push(q[i], q[i + 1], q[i + 2] * mz);
    }
    const bit = this.bit || this.newBit(); a.own.push([base, p.length / 3, bit]);
    for (let i = base * 3; i < a.pos.length; i += 3) for (let c = 0; c < 3; c++) { const q = a.pos[i + c]; if (q < bit.lo[c]) bit.lo[c] = q; if (q > bit.hi[c]) bit.hi[c] = q; }
    const flip = mz < 0 !== (m ? m.determinant() < 0 : false);
    const i0 = a.idx.length; let lo = [1e9, 1e9, 1e9]; let hi = [-1e9, -1e9, -1e9];
    for (let i = 0; i < p.length; i += 3) for (let c = 0; c < 3; c++) { lo[c] = Math.min(lo[c], p[i + c]); hi[c] = Math.max(hi[c], p[i + c]); }
    const ix = g.index ? g.index.array : null;
    const n = ix ? ix.length : p.length / 3;
    for (let i = 0; i < n; i += 3) {
      const [i0, i1, i2] = ix ? [ix[i], ix[i + 1], ix[i + 2]] : [i, i + 1, i + 2];
      if (flip) a.idx.push(base + i0, base + i2, base + i1);
      else a.idx.push(base + i0, base + i1, base + i2);
    }
    // how big this piece is and which triangles it owns, so weak GPUs can leave the smallest out (bake sorts by size)
    (a.pieces ??= []).push([Math.hypot(hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]), i0, a.idx.length - i0]);
    return this;
  }
  at(x, y, z, rx = 0, ry = 0, rz = 0) { return new M4().compose(V(x, y, z), new Q().setFromEuler(new THREE.Euler(rx, ry, rz)), V(1, 1, 1)); }
  box(mat, w, h, d, x, y, z, rx = 0, ry = 0, rz = 0) { return this.add(new THREE.BoxGeometry(w, h, d), mat, this.at(x, y, z, rx, ry, rz)); }
  /** Box with rounded edges. */
  rbox(mat, w, h, d, r, x, y, z, rx = 0, ry = 0, rz = 0) { return this.add(GEO.low && (r < 0.04 || Math.max(w, h, d) < 0.5) ? new THREE.BoxGeometry(w, h, d) : new RoundedBoxGeometry(w, h, d, GEO.low || r <= 0.006 ? 1 : 2, Math.min(r, w * 0.49, h * 0.49, d * 0.49)), mat, this.at(x, y, z, rx, ry, rz)); }
  /** Cylinder or cone between two points. */
  cyl(mat, a, b, r0, r1 = r0, sides = 16, open = false) {
    if (GEO.low && Math.max(r0, r1) < 0.009) return this;
    const seg = GEO.low ? Math.max(5, Math.round(sides * 0.5)) : sides;
    const d = b.clone().sub(a);
    const m = new M4().compose(a.clone().add(b).multiplyScalar(0.5), new Q().setFromUnitVectors(UP, d.clone().normalize()), V(1, 1, 1));
    return this.add(new THREE.CylinderGeometry(r1, r0, d.length(), seg, 1, open), mat, m);
  }
  /** Smooth hose through points. */
  tube(mat, pts, r, seg = 0, rad = 6) {
    const c = new THREE.CatmullRomCurve3(pts.map((p) => (p.isVector3 ? p : V(...p))), false, 'centripetal');
    return this.add(new THREE.TubeGeometry(c, GEO.low ? Math.max(3, Math.round((seg || pts.length * 5) * 0.4)) : seg || pts.length * 5, r, GEO.low ? 4 : rad, false), mat);
  }
  /** Revolved profile [[along, radius], ...] from `o` in direction `dir`. */
  lathe(mat, prof, o, dir, sides = 32) {
    const seg = GEO.low ? Math.max(8, Math.round(sides * 0.5)) : sides;
    const g = new THREE.LatheGeometry(prof.map(([t, r]) => new THREE.Vector2(Math.max(r, 1e-4), t)), seg);
    return this.add(crease(g, 0.6), mat, new M4().compose(o, new Q().setFromUnitVectors(UP, dir.clone().normalize()), V(1, 1, 1)));
  }
  torus(mat, R, r, o, dir, sides = 32, ribs = 8, arc = Math.PI * 2) {
    const seg = GEO.low ? Math.max(8, Math.round(sides * 0.5)) : sides; const rs = GEO.low ? 4 : ribs;
    return this.add(new THREE.TorusGeometry(R, r, rs, seg, arc), mat, new M4().compose(o, new Q().setFromUnitVectors(V(0, 0, 1), dir.clone().normalize()), V(1, 1, 1)));
  }
  ball(mat, r, x, y, z, sides = 12) { const seg = GEO.low ? Math.max(5, Math.round(sides * 0.5)) : sides; return this.add(new THREE.SphereGeometry(r, seg, Math.ceil(seg * 0.7)), mat, this.at(x, y, z)); }
  /** Ring of hex bolts facing `dir`. */
  bolts(mat, o, dir, R, n, r = 0.008, h = 0.012, a0 = 0) {
    if (GEO.low) return this;
    const q = new Q().setFromUnitVectors(UP, dir.clone().normalize());
    const g = new THREE.CylinderGeometry(r, r, h, 6);
    return this.one(() => { for (let i = 0; i < n; i++) { const a = a0 + (i / n) * Math.PI * 2; this.add(g, mat, new M4().compose(V(Math.cos(a) * R, h / 2, Math.sin(a) * R).applyQuaternion(q).add(o), q, V(1, 1, 1))); } });
  }
  /** Spur (or, with cone < 1, bevel) gear: teeth on a disc, axis `dir`. */
  gear(mat, o, dir, R, teeth, w, cone = 1, bore = 0.3) {
    const pos = [];
    const idx = [];
    const h = Math.min(0.09 * R, (Math.PI * R) / teeth);
    const N = teeth * 4;
    const ring = (y, k, rr) => { for (let i = 0; i < N; i++) { const a = (i / N) * Math.PI * 2; const r = rr ?? (i % 4 < 2 ? R + h * 0.5 : R - h * 0.5); pos.push(Math.cos(a) * r * k, y, Math.sin(a) * r * k); } };
    ring(-w / 2, 1); ring(w / 2, cone); ring(w / 2, 1, R * bore); ring(-w / 2, 1, R * bore);
    for (let s = 0; s < 4; s++) for (let i = 0; i < N; i++) {
      const [a, b, c, d] = [s * N + i, s * N + ((i + 1) % N), ((s + 1) % 4) * N + i, ((s + 1) % 4) * N + ((i + 1) % N)];
      idx.push(a, c, b, b, c, d);
    }
    return this.add(flat(geoOf(pos, null, idx)), mat, new M4().compose(o, new Q().setFromUnitVectors(UP, dir.clone().normalize()), V(1, 1, 1)));
  }
  /** Flat outline in the x/y plane with holes, `t` thick inwards, mapped onto z = zf(x, y). */
  plate(mat, outline, holes, t, zf, bevel = 0) {
    const sh = new THREE.Shape(outline.map(([x, y]) => new THREE.Vector2(x, y)));
    for (const h of holes) sh.holes.push(new THREE.Path(h.map(([x, y]) => new THREE.Vector2(x, y))));
    const g = new THREE.ExtrudeGeometry(sh, {depth: t, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel, bevelSegments: 1, curveSegments: 6});
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) p.setZ(i, p.getZ(i) - t + zf(p.getX(i), p.getY(i)));
    g.computeVertexNormals();
    return this.add(g, mat);
  }
  /** A thick skin panel cut from a surface fn(u, v): outside, inside and rim. flip when du x dv points inwards. */
  shell(...a) { return this.one(() => this.skin(...a)); }
  skin(outer, inner, fn, u0, u1, nu, v0, v1, nv, t, flip = false, rim = inner) {
    const P = [];
    const N = [];
    const eps = 2e-3;
    for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) {
      const u = lerp(u0, u1, i / nu);
      const v = lerp(v0, v1, j / nv);
      const p = fn(u, v);
      const du = fn(u + eps, v).sub(fn(u - eps, v));
      const dv = fn(u, Math.min(1, v + eps)).sub(fn(u, Math.max(0, v - eps)));
      const n = du.cross(dv);
      if (n.lengthSq() < 1e-16) n.copy(N[N.length - 1] || V(0, 1, 0));
      else { n.normalize(); if (flip) n.negate(); }
      P.push(p);
      N.push(n);
    }
    const W = nv + 1;
    const grid = (off, sgn) => {
      const pos = [];
      const nor = [];
      const idx = [];
      P.forEach((p, i) => { const q = p.clone().addScaledVector(N[i], off); pos.push(q.x, q.y, q.z); nor.push(N[i].x * sgn, N[i].y * sgn, N[i].z * sgn); });
      for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
        const [a, b, c, d] = [i * W + j, i * W + j + 1, (i + 1) * W + j, (i + 1) * W + j + 1];
        if (sgn > 0 !== flip) idx.push(a, c, b, b, c, d);
        else idx.push(a, b, c, b, d, c);
      }
      return geoOf(pos, nor, idx);
    };
    this.add(grid(0, 1), outer);
    if (t > 0) {
      this.add(grid(-t, -1), inner);
      const edge = (ids) => {
        const pos = [];
        const idx = [];
        ids.forEach((i) => { const q = P[i].clone().addScaledVector(N[i], -t); pos.push(P[i].x, P[i].y, P[i].z, q.x, q.y, q.z); });
        for (let i = 0; i < ids.length - 1; i++) idx.push(2 * i, 2 * i + 1, 2 * i + 2, 2 * i + 1, 2 * i + 3, 2 * i + 2, 2 * i, 2 * i + 2, 2 * i + 1, 2 * i + 1, 2 * i + 2, 2 * i + 3);
        const g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
        g.setIndex(idx);
        this.add(flat(g), rim);
      };
      const R = (n, f) => Array.from({length: n}, (_, i) => f(i));
      edge(R(nu + 1, (i) => i * W)); edge(R(nu + 1, (i) => i * W + nv));
      edge(R(nv + 1, (j) => j)); edge(R(nv + 1, (j) => nu * W + j));
    }
    return this;
  }
  /** A ring frame with lightening holes just inside a surface: at station u, from v0 to v1, `depth` deep, with a flange. */
  frame(mat, fn, u, v0, v1, n, depth, t = 0.008, inset = 0.012, holes = true, axis = V(1, 0, 0)) {
    const A = [];
    const B = [];
    const mid = fn(u, 0.5 * (v0 + v1)); mid.z *= 0.1; mid.y = (fn(u, v0).y + fn(u, v1).y) / 2;
    for (let i = 0; i <= n; i++) {
      const v = lerp(v0, v1, i / n);
      const p = fn(u, v);
      const d = fn(u, Math.min(1, v + 0.004)).sub(fn(u, Math.max(0, v - 0.004)));
      const c = d.normalize().cross(axis);
      if (c.dot(mid.clone().sub(p)) < 0) c.negate();
      A.push(p.clone().addScaledVector(c, inset));
      B.push(p.clone().addScaledVector(c, inset + depth));
    }
    const pos = [];
    const tri = (...q) => { for (const p of q) pos.push(p.x, p.y, p.z); };
    const quad = (a, b, c, d) => { tri(a, b, c); tri(b, d, c); };
    for (let i = 0; i < n; i++) {
      const [a, b, c, d] = [A[i], A[i + 1], B[i], B[i + 1]];
      for (const s of [-1, 1]) {
        const o = axis.clone().multiplyScalar((s * t) / 2);
        const [a1, b1, c1, d1] = [a, b, c, d].map((p) => p.clone().add(o));
        if (holes && i % 2 === 0) {
          const m = a1.clone().add(b1).add(c1).add(d1).multiplyScalar(0.25);
          const ex = b1.clone().sub(a1);
          const ey = c1.clone().sub(a1);
          const r = Math.min(ex.length(), ey.length()) * 0.3;
          ex.normalize(); ey.normalize();
          // 8 points round the cell's edge and 8 on the hole, both starting at b's side and going round together
          const avg = (p, q) => p.clone().add(q).multiplyScalar(0.5);
          const rim = [avg(b1, d1), d1, avg(d1, c1), c1, avg(c1, a1), a1, avg(a1, b1), b1];
          const hole = rim.map((_, k) => { const an = (k / 8) * Math.PI * 2; return m.clone().addScaledVector(ex, Math.cos(an) * r).addScaledVector(ey, Math.sin(an) * r); });
          for (let k = 0; k < 8; k++) quad(rim[k], rim[(k + 1) % 8], hole[k], hole[(k + 1) % 8]);
        } else quad(a1, b1, c1, d1);
      }
      const o = axis.clone().multiplyScalar(0.018);
      quad(c.clone().sub(o), d.clone().sub(o), c.clone().add(o), d.clone().add(o));
    }
    // both windings, so a thin web reads from either side
    const cnt = pos.length / 3;
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.computeVertexNormals();
    const n2 = Array.from(g.attributes.normal.array);
    const idx = Array.from({length: cnt}, (_, i) => i);
    const back = idx.map((_, i) => cnt + (i % 3 === 1 ? i + 1 : i % 3 === 2 ? i - 1 : i));
    return this.add(geoOf([...pos, ...pos], [...n2, ...n2.map((x) => -x)], [...idx, ...back]), mat);
  }
  /** A stringer: a thin square tube running along a surface at constant v. */
  stringer(mat, fn, v, u0, u1, n, w = 0.016, inset = 0.02) {
    const pts = [];
    for (let i = 0; i <= n; i++) {
      const u = lerp(u0, u1, i / n);
      const p = fn(u, v);
      const c = fn(u + 0.01, v).sub(fn(u - 0.01, v)).cross(fn(u, Math.min(1, v + 0.01)).sub(fn(u, Math.max(0, v - 0.01)))).normalize();
      if (c.dot(V(p.x, (fn(u, 0).y + fn(u, 1).y) / 2, 0).sub(p)) < 0) c.negate();
      pts.push(p.addScaledVector(c, inset));
    }
    return this.one(() => { for (let i = 0; i < n; i++) this.cyl(mat, pts[i], pts[i + 1], w * 0.7, w * 0.7, 4, true); });
  }
}

/** Split vertex normals on a lathe where the profile turns more than `lim` radians. */
function crease(g, lim) {
  const f = g.toNonIndexed();
  const p = f.attributes.position;
  const n = f.attributes.normal;
  const a = V(); const b = V(); const c = V(); const fn = V(); const vn = V();
  for (let i = 0; i < p.count; i += 3) {
    a.fromBufferAttribute(p, i); b.fromBufferAttribute(p, i + 1); c.fromBufferAttribute(p, i + 2);
    fn.copy(b).sub(a).cross(c.clone().sub(a));
    if (fn.lengthSq() < 1e-18) continue;
    fn.normalize();
    for (let k = 0; k < 3; k++) {
      vn.fromBufferAttribute(n, i + k);
      if (vn.dot(fn) > Math.cos(lim * 0.5)) continue;
      // keep the roundness about the axis, take the slope from the face
      const px = p.getX(i + k);
      const pz = p.getZ(i + k);
      const r = Math.hypot(px, pz);
      const rad = Math.sqrt(Math.max(0, 1 - fn.y * fn.y));
      const cx = a.x + b.x + c.x;
      const cz = a.z + b.z + c.z;
      const sgn = fn.x * cx + fn.z * cz < 0 ? -1 : 1;
      if (r > 1e-3) vn.set((px / r) * rad * sgn, fn.y, (pz / r) * rad * sgn);
      else vn.copy(fn);
      n.setXYZ(i + k, vn.x, vn.y, vn.z);
    }
  }
  return f;
}

/** Where each piece of a part goes when everything is pulled apart: off the skin it sits on, or away from its neighbours. Metres, at most REACH. */
export const REACH = 0.64;
function scatter(part) {
  const B = part.bits; if (!B.length) return; const lo = [1e9, 1e9, 1e9]; const hi = [-1e9, -1e9, -1e9]; let big = 0; let mother = null;
  for (const b of B) { b.c = [0, 1, 2].map((i) => (b.lo[i] + b.hi[i]) / 2); b.r = Math.hypot(...[0, 1, 2].map((i) => b.hi[i] - b.lo[i])); if (b.r > big) { big = b.r; mother = b; } for (let i = 0; i < 3; i++) { lo[i] = Math.min(lo[i], b.lo[i]); hi[i] = Math.max(hi[i], b.hi[i]); } }
  const c = [0, 1, 2].map((i) => (lo[i] + hi[i]) / 2); const ext = Math.max(...[0, 1, 2].map((i) => hi[i] - lo[i])); const skin = [...part.items.keys()].some((k) => /^skin/.test(k)) && big > ext * 0.55; const k = Math.min(0.55, 0.6 / ext);
  B.forEach((b, j) => {
    let d;
    if (skin) { // what is fixed to a skin panel lifts off it, small things further
      if (b === mother || b.r > big * 0.6) d = [0, 0, 0];
      else { const n = Math.abs(c[2]) > 0.12 ? [0, 0, Math.sign(c[2])] : [0, c[1] > 1.6 ? 1 : -1, 0]; const a = 0.16 + 0.2 * clamp(1 - b.r / 0.4) + 0.05 * ((j * 0.618) % 1); d = n.map((v) => v * a); }
    } else d = [0, 1, 2].map((i) => (b.c[i] - c[i]) * k);
    const l = Math.hypot(...d); b.d = l > REACH ? d.map((v) => (v * REACH) / l) : d;
  });
}
/** Bake a Part into one mesh per material. mats: key → material. */
export function bake(part, mats) {
  scatter(part);
  const g = new THREE.Group();
  g.name = part.name;
  for (const [key, a] of part.items) {
    const big = a.pos.length / 3 > 65535;
    const ps = (a.pieces || []).slice().sort((x, y) => y[0] - x[0]);
    const idx = []; const lod = []; for (const [r, s, n] of ps) { for (let i = s; i < s + n; i++) idx.push(a.idx[i]); lod.push([r, idx.length]); }
    const geo = geoOf(a.pos, a.nor, new THREE.BufferAttribute(big ? new Uint32Array(idx) : new Uint16Array(idx), 1));
    const out = new Int8Array((a.pos.length / 3) * 4); for (const [b0, n, b] of a.own) for (let i = b0; i < b0 + n; i++) for (let j = 0; j < 3; j++) out[i * 4 + j] = Math.round((b.d[j] / REACH) * 127);
    geo.setAttribute('aOut', new THREE.BufferAttribute(out, 4, true));
    if (a.uv) geo.setAttribute('uv', new THREE.Float32BufferAttribute(a.uv, 2));
    const m = new THREE.Mesh(geo, mats(key));
    m.userData.key = key; m.userData.lod = lod;
    m.castShadow = m.receiveShadow = true;
    g.add(m);
  }
  return g;
}
