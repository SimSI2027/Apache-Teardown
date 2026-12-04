// The film, one script: cutaway's wasp choreography on the Apache. Fly in banking, one part after another under its own
// camera, everything apart on a 330 degree turntable, home fast, bank away out of frame. Same act clocks, blends and turntable
// as the wasp's tour_v2.js, with distances scaled to metres. Every beat comes from the entry's timeline.json.
import {K, TIME_SCALE, state} from './model.js';
import {createStage} from './stage.js';
import {bodyUp} from './aircraft.js';
import {SYS} from '../apache-demo/script.js';

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const smoother = (x) => { const u = clamp(x); return u * u * u * (u * (u * 6 - 15) + 10); };
const ss = (a, b, t) => smoother((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const D = Math.PI / 180; const TAU = Math.PI * 2;
const n0 = (x) => Math.round(x).toLocaleString('en-US');
// seconds after the click: when a part opens and when it is home again
const OPEN = [0.3, 1.35]; const CLOSE = [1.95, 2.4];
const ACTS = ['nose', 'head', 'engines', 'drive', 'tail'];
// [az, el, distance, target x, y, z, fov], u = seconds since the click
const CAM = {
  intro: (u) => { const k = ss(0, 2.8, u); return [lerp(-14, 36, k), lerp(5, 3, k), lerp(10.9, 10.9, k), 4.9, 2.35, 0.1, 37]; },
  nose: (u) => [27 - 5 * u, -1, lerp(6.0, 5.1, ss(0, 1.6, u)), 0.6, 1.8, 0.05, 34],
  head: (u) => [46 + 6 * u, 25, lerp(7.4, 6.4, ss(0, 1.6, u)), 4.96, 3.9, 0, 34],
  engines: (u) => [80 + 5 * u, 10, lerp(7.0, 6.0, ss(0, 1.6, u)), 6.15, 2.3, 1.0, 34],
  drive: (u) => [124 + 6 * u, 36, lerp(9.4, 8.2, ss(0, 1.6, u)), 6.4, 2.1, 0.1, 34],
  tail: (u) => [140 - 7 * u, 3, lerp(7.0, 6.1, ss(0, 1.6, u)), 13.9, 2.55, 0.35, 34],
  exploded: (u) => { const k = ss(3.15, 4.1, u); return [34 + 5 * u, 11, lerp(22.6, 14.5, k), 4.96, lerp(4.95, 2.9, k), 0, 36]; }, // closer again while everything goes home
  hero: (u) => [2 + 5 * u, 1.5, 11.6, 4.9, 2.4, 0, 37],
};
export const CSS = `#app{font-family:Inter,sans-serif!important;color:#1b1e1c;font-variant-numeric:tabular-nums}html,body{background:#f1f2f0}
.f{position:absolute}.bk{left:22px;top:20px;width:302px;height:206px;background:rgba(241,242,240,.86);border-radius:2px}.bs div.on{z-index:1}.ttl{left:44px;top:32px;font-size:20px;font-weight:650}.num{left:41px;top:52px;font-size:104px;line-height:1.08;font-weight:560;letter-spacing:-.05em}.unit{left:44px;top:166px;font-size:17px;color:#5b615d;line-height:1.4}
.bs{right:44px;top:34px;width:212px}.bs div{height:42px;line-height:40px;border:1px solid #cfd2cd;border-radius:3px;padding:0 15px;margin-bottom:8px;font-size:16px;font-weight:500;background:rgba(241,242,240,.88)}.bs div.on{background:#1b1e1c;color:#f1f2f0;border-color:#1b1e1c}
.ft{left:34px;bottom:22px;padding:4px 10px;background:rgba(241,242,240,.86);font-size:15px;color:#5b615d}.nt{left:0;top:0;font-size:19px;font-weight:620;line-height:1.28;white-space:nowrap;background:rgba(241,242,240,.9);padding:4px 9px;border-radius:2px}.nt small{display:block;font-size:15px;font-weight:400;color:#5b615d}
svg.ln{left:0;top:0;width:100%;height:100%;overflow:visible}svg.ln line{stroke:#1b1e1c;stroke-width:1.2}svg.ln circle{fill:#1b1e1c}.cu{left:0;top:0;width:34px;height:34px}.rg{left:-26px;top:-26px;width:52px;height:52px;border:2.5px solid #ff5a1f;border-radius:50%}`;

export function makeFilm(TL) {
  const script = [...TL.script].sort((a, b) => a.t - b.t);
  const at = (k) => script.find((e) => e.act === k)?.t ?? 999;
  const [EXP, ASM, END] = [at('exploded'), at('assemble'), at('hero')];
  const openOf = (k, t) => { const a = at(k); return ss(a + OPEN[0], a + OPEN[1], t) * (1 - ss(a + CLOSE[0], a + CLOSE[1], t)); };
  const explodeAt = (t) => ss(EXP + 0.2, EXP + 1.8, t) * (1 - ss(ASM, ASM + 1.0, t));
  const turnAt = (t) => {
    const a = EXP + 0.2; const b = ASM + 1.5; if (t <= a) return 0;
    const R = 0.6; const span = b - a; const v = 330 / (span - R); const x = Math.min(t, b) - a;
    if (x < R) return (v * x * x) / (2 * R);
    if (x < span - R) return v * (x - R / 2);
    const y = x - (span - R); return v * (span - 1.5 * R) + v * y - (v * y * y) / (2 * R);
  };
  const m = state(1);
  // the printed time scale: shafts that would strobe are slowed further while they are on show
  const scaleAt = (t) => { const w = {engines: openOf('engines', t), drive: openOf('drive', t)}; const l = Math.log; return Math.exp(l(20) + (l(TIME_SCALE.engines) - l(20)) * w.engines + (l(TIME_SCALE.drive) - l(20)) * Math.max(w.drive, explodeAt(t) * 0.6)); };
  const DT = 1 / 240; const CLK = [0];
  for (let i = 1; i * DT <= TL.duration + 1; i++) CLK.push(CLK[i - 1] + DT / scaleAt((i - 0.5) * DT));
  const clk = (t) => { const u = clamp(t / DT, 0, CLK.length - 2); const i = Math.floor(u); return lerp(CLK[i], CLK[i + 1], u - i); };
  const flightAt = (t) => {
    const k = ss(-0.6, 2.5, t); const calm = 1 - Math.min(1, explodeAt(t) * 2.5);
    const f = {x: lerp(9, 0, k), y: lerp(2.4, 0, k) + 0.06 * Math.sin(t * 1.6) * calm, z: lerp(-9, 0, k), yaw: lerp(-50, 0, k) + 6 * Math.sin(Math.PI * k), roll: 17 * Math.sin(Math.PI * Math.min(1, k * 1.05)) + 0.8 * Math.sin(t * 1.3 + 1.1) * calm, pitch: 5 * Math.sin(Math.PI * k) + 0.6 * Math.sin(t * 1.7) * calm};
    f.yaw += turnAt(t);
    if (t > END + 1) {
      const u = t - END - 1; const g = 9 / (TL.duration - END - 1.12) ** 2; const q = ss(0, 1, u);
      f.yaw += 26 * q; f.roll += 24 * q; f.pitch += 9 * q;
      f.x -= Math.cos(f.yaw * D) * g * u * u; f.z += Math.sin(f.yaw * D) * g * u * u; f.y += 0.64 * g * u * u;
    }
    return f;
  };
  const VIEWS = [{t: -1, k: 'intro'}, ...script.map((e) => ({t: e.t, k: e.act === 'assemble' ? 'exploded' : e.act}))];
  const idx = (t) => { let i = 0; while (i < VIEWS.length - 1 && VIEWS[i + 1].t <= t) i++; return i; };
  const fn = (V, t) => CAM[V.k](V.k === 'intro' ? t : t - V.t);
  const camAt = (t) => {
    const i = idx(t); let o = fn(VIEWS[i], t);
    if (VIEWS[i].k === 'exploded' && VIEWS[i - 1].k === 'exploded') o = fn(VIEWS[i - 1], t);
    else if (i > 0) {
      const k = ss(VIEWS[i].t, VIEWS[i].t + 0.85, t);
      if (k < 1) { const a = fn(VIEWS[i - 1], t); const dAz = ((o[0] - a[0] + 540) % 360) - 180; const b = o.map((v, j) => lerp(a[j], v, k)); b[0] = a[0] + dAz * k; b[2] += 2 * Math.sin(Math.PI * k); o = b; }
    }
    return o;
  };
  return {m, openOf, explodeAt, scaleAt, clk, flightAt, camAt, at, script, EXP, ASM, END, act: (t) => VIEWS[idx(t)].k};
}

export function filmSim(TL) {
  return async ({canvas}) => {
    const F = makeFilm(TL);
    const st = createStage({canvas, texSize: 8192, samples: 8});
    const app = document.getElementById('app');
    app.insertAdjacentHTML('beforeend', `<style>${CSS}</style><svg class="f ln"></svg><div class="f lb"></div><div class="f bk"></div><div class="f ttl">AH-64D Apache Longbow</div><div class="f num"></div><div class="f unit">rpm, main rotor<br><span></span></div>
      <div class="f bs">${[...F.script.filter((e) => ACTS.includes(e.act)).map((e) => [e.act, SYS[e.act].name]), ['exploded', 'Explode']].map(([k, n]) => `<div data-k="${k}">${n}</div>`).join('')}</div><div class="f ft">Unofficial study model, not affiliated with any manufacturer or the US Army.</div>
      <svg class="f cu" viewBox="0 0 26 26"><path d="M4 2l17 10-8 1.6-4 7.4z" fill="#1b1e1c" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg><div class="f rg"></div>`);
    const q = (s) => app.querySelector(s); const btn = (k) => q(`[data-k=${k}]`);
    // one set of labels per part, measured once
    const NS = {};
    for (const a of ACTS.filter((x) => F.at(x) < 900)) NS[a] = SYS[a].notes.map(([node, p, tx, f]) => {
      const el = document.createElement('div'); el.className = 'f nt'; el.innerHTML = `${tx}<small>${f(F.m)}</small>`; q('.lb').append(el);
      const l = document.createElementNS('http://www.w3.org/2000/svg', 'line'); const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); c.setAttribute('r', 3); q('.ln').append(l, c);
      return {node, p, el, l, c, w: el.offsetWidth, h: el.offsetHeight};
    });
    const resize = () => st.resize(innerWidth, innerHeight, devicePixelRatio || 1);
    resize();
    // each label keeps the side it has while its part hangs open, so it never jumps across when the turret slews
    let learn = null; let ready = false;
    const labels = (t) => {
      const W = innerWidth; const H = innerHeight;
      for (const a in NS) {
        const t0 = F.at(a); const o = ss(t0 + OPEN[1] - 0.45, t0 + OPEN[1] - 0.1, t) * (1 - ss(t0 + CLOSE[0] - 0.2, t0 + CLOSE[0], t));
        const on = [];
        for (const n of NS[a]) { const w = o > 0.001 && st.craft.anchor(n.node, n.p); const s = w && st.project(w); n.q = s; const v = s && s[0] > 20 && s[0] < W - 20 && s[1] > 20 && s[1] < H - 20; for (const e of [n.el, n.l, n.c]) e.style.opacity = v ? o : 0; if (v) on.push(n); }
        if (!on.length) continue;
        on.sort((x, y) => x.q[0] - y.q[0]);
        const put = (n, x, y, ax, ay) => { n.el.style.transform = `translate(${x}px,${y}px)`; n.l.setAttribute('x1', ax); n.l.setAttribute('y1', ay); n.l.setAttribute('x2', n.q[0]); n.l.setAttribute('y2', n.q[1]); n.c.setAttribute('cx', n.q[0]); n.c.setAttribute('cy', n.q[1]); };
        if (SYS[a].row) {
          const y = Math.max(36, Math.min(...on.map((n) => n.q[1])) - SYS[a].row - 20); let x = 340;
          on.forEach((n, i) => { const room = on.slice(i).reduce((s, b) => s + b.w + 16, 0); const X = clamp(n.q[0] - n.w / 2, x, Math.max(x, W - 270 - room)); x = X + n.w + 16; put(n, X, y, clamp(n.q[0], X + 10, X + n.w - 10), y + n.h); });
        } else for (const side of [0, 1]) {
          if (learn === a) on.forEach((n, i) => { n.side = i < Math.ceil(on.length / 2) ? 0 : 1; });
          const c = on.filter((n) => n.side === side).sort((x, y) => x.q[1] - y.q[1]); let y = 210;
          for (const n of c) { const Y = Math.max(y, Math.min(H - 110, n.q[1] - n.h - 40)); y = Y + n.h + 16; const X = side ? Math.min(W - 270 - n.w, n.q[0] + 190) : Math.max(Y < 250 ? 344 : 60, n.q[0] - 190 - n.w); put(n, X, Y, side ? X : X + n.w, Y + n.h / 2); }
        }
      }
    };
    const api = {
      resize,
      render(t) {
        if (!ready) { ready = true; for (const a in NS) { learn = a; api.render(F.at(a) + 1.65); } learn = null; }
        const f = F.flightAt(t); const ex = F.explodeAt(t); const [az, el, d, tx, ty, tz, fov] = F.camAt(t);
        const c = F.clk(t); const ph = {}; const P0 = {rotor: 1.43, tail: 0.5, tailShaft: 0, input: 0, engine: 0, core: 0};
        for (const k in P0) ph[k] = P0[k] + (F.m[k] / 60) * TAU * c;
        const open = {}; const work = {};
        for (const a of ACTS) { open[a] = F.openOf(a, t); for (const w of SYS[a].work) work[w] = Math.max(work[w] || 0, open[a]); }
        const track = 1 - 0.85 * ss(F.END + 1, F.END + 1.9, t); const back = (v) => v * (1 - track);
        const near = open.nose;
        // on the turntable the camera aims at the middle of the aircraft, which swings round the mast
        const mid = 2.5 * ss(F.EXP, F.EXP + 1, t) * (1 - ss(F.ASM + 0.6, F.ASM + 1.6, t)); const mx = mid * Math.cos(f.yaw * D); const mz = -mid * Math.sin(f.yaw * D);
        st.frame({m: F.m, ph, open, explode: ex, cut: 0, xray: 0, thermal: 0, work, slew: {az: 22 * near * Math.sin(t * 2), el: 6 * near * Math.sin(t * 1.4)}, flight: {...f, y: f.y + bodyUp(F.m)}},
          {t: [tx - back(f.x) + mx, ty - back(f.y), tz - back(f.z) + mz], az, el, d, fov, sx: -0.012, sy: 0.0});
        q('.num').textContent = n0(F.m.rotor); const sc = F.scaleAt(t); q('.unit span').textContent = `drawn at 1/${sc < 21 ? 20 : sc > 900 ? 1000 : Math.round(sc / 10) * 10} speed`;
        labels(t);
        // the cursor reaches each button as its act starts
        let from = [innerWidth * 0.62, innerHeight * 0.72]; let p = from; let ring = 0; let rp = from;
        const A = F.act(t);
        app.querySelectorAll('.bs div').forEach((b) => b.classList.toggle('on', b.dataset.k === A && (A !== 'exploded' || t < F.ASM)));
        for (const e of F.script) {
          const b = btn(e.act === 'assemble' ? 'exploded' : e.act); const r = b?.getBoundingClientRect();
          const to = r ? [r.left + r.width * 0.7, r.top + r.height * 0.6] : [innerWidth * 0.62, innerHeight * 1.1];
          const k = ss(e.t - 0.75, e.t, t); if (k > 0) { p = [lerp(from[0], to[0], k), lerp(from[1], to[1], k)]; from = to; }
          const u = (t - e.t) / 0.5; if (r && u >= 0 && u < 1) { ring = 1 - u; rp = to; }
        }
        q('.cu').style.transform = `translate(${p[0]}px,${p[1]}px)`; const g = q('.rg'); g.style.opacity = ring; g.style.transform = `translate(${rp[0]}px,${rp[1]}px) scale(${1.2 - ring * 0.8})`;
        return {};
      },
    };
    return api;
  };
}
void K;
