// Joysticks, throttles and pedals. Every device the Gamepad API reports is read on its own, in any order, and can come and go.
// poll() turns them into one set of numbers (io.out); fly.js decides what those do. Device facts: docs/HOTAS.md.
const clamp = (x, a = -1, b = 1) => Math.min(b, Math.max(a, x));

// dz: dead zone. curve: 0 straight, higher is calmer near the middle. Both chosen with sims/tests/feel.mjs.
// kind mid: springs back to the middle, -1..1. kind end: a lever or a brake, 0..1, released at +1 as Thrustmaster's are.
export const FN = {
  lat: {name: 'Cyclic left, right', kind: 'mid', dz: 0.03, curve: 0.4},
  lon: {name: 'Cyclic forward, back', kind: 'mid', dz: 0.03, curve: 0.4, neg: true},
  coll: {name: 'Collective', kind: 'end', dz: 0.02, curve: 0.3},
  ped: {name: 'Pedals', kind: 'mid', dz: 0.05, curve: 0.2, calm: true},
  brkL: {name: 'Left wheel brake', kind: 'end', dz: 0.06, curve: 0},
  brkR: {name: 'Right wheel brake', kind: 'end', dz: 0.06, curve: 0},
};
export const BTN = {power: 'Engines on or off', assist: 'Assist, Damped or Raw', trim: 'Trim the stick', reset: 'Back to the pad', cam: 'Chase or study camera', look: 'Look around (hat)'};

// what each device's axes and buttons do at first. a: axes, b: buttons, hat: axis of the hat, trigger: never used.
const STICK = {dz: 0.01, a: {lat: 0, lon: 1}, b: {assist: 3, reset: 4, cam: 2, trim: 6}, hat: 9, trigger: [0, 5]};
const PEDALS = {a: {ped: 2, brkR: 0, brkL: 1}, b: {}};
const KNOWN = {
  '044f:0402': STICK, '044f:0403': {...STICK, b: {}}, // Warthog stick, F/A-18 grip
  '044f:0404': {a: {coll: 2}, b: {power: 14}}, // Warthog throttle
  '044f:b679': PEDALS, '044f:b68f': PEDALS, // T.Flight pedals (T-Rudder), Pendular Rudder
  '044f:b10a': {a: {lat: 0, lon: 1}, alt: {ped: 5, coll: 6}, b: {power: 4, assist: 2, cam: 3, reset: 5}, hat: 9, trigger: [0]}, // T.16000M
  '044f:b687': {a: {coll: 2}, alt: {ped: 5}, b: {}}, // TWCS throttle
};
const guess = (p) => (/rudder|pedal/i.test(p.id) ? PEDALS : /throttle|quadrant/i.test(p.id) ? {a: {coll: 2}, b: {}} : {a: {lat: 0, lon: 1}, alt: {ped: 5, coll: 6}, b: {}, hat: 9, trigger: [0]});
const ident = (id) => { const m = /vendor:\s*([0-9a-f]{4}).*?product:\s*([0-9a-f]{4})/i.exec(id) || /^([0-9a-f]{1,4})-([0-9a-f]{1,4})-/i.exec(id); return m ? `${m[1].padStart(4, '0')}:${m[2].padStart(4, '0')}`.toLowerCase() : id; };
const label = (id) => id.replace(/\s*\((standard gamepad )?(vendor|xinput).*/i, '').replace(/^[0-9a-f]{1,4}-[0-9a-f]{1,4}-/i, '') || 'Controller';
const HATS = [[0, 1], [1, 1], [1, 0], [1, -1], [0, -1], [-1, -1], [-1, 0], [-1, 1]]; // clockwise from up
const hatOf = (v) => { const i = (v + 1) * 3.5; return v && Math.abs(v) < 1.02 && Math.abs(i - Math.round(i)) < 0.06 ? HATS[Math.round(i)] : null; };

const STORE = 'apache-controls';
const blank = () => ({v: 1, bind: {}, btn: {}, tune: {}, cal: {}});
const loadCfg = () => { try { const c = JSON.parse(localStorage.getItem(STORE)); return c && c.v === 1 ? {...blank(), ...c} : blank(); } catch { return blank(); } };

export function makeInputs() {
  let cfg = loadCfg(); const devs = new Map(); const F = {}; const held = {}; let wait = null; let cal = null; let mark = {};
  const save = () => { try { localStorage.setItem(STORE, JSON.stringify(cfg)); } catch { /* private window: settings last until the page closes */ } };
  const tune = (k) => ({inv: false, dz: (k === 'lat' || k === 'lon' ? devs.get(io.source(k)?.d)?.map.dz : 0) || FN[k].dz, curve: FN[k].curve, ...cfg.tune[k]});
  const none = () => ({lat: 0, lon: 0, ped: 0, coll: null, brk: null, look: null, btn: {}, moved: false});
  const io = {
    out: none(), devs, news: null, rev: 0, get waiting() { return wait; }, get calibrating() { return cal; }, get any() { return devs.size > 0; },
    tune,
    /** True when the visitor bound something to this device. */
    uses: (d) => [cfg.bind, cfg.btn].some((m) => Object.values(m).some((u) => u && u.d === d)),
    /** Where a control comes from now: what the visitor bound, else the first connected device that has it. */
    source(k) {
      const u = cfg.bind[k]; if (u !== undefined) return u && devs.has(u.d) ? u : null;
      for (const slot of ['a', 'alt']) for (const [d, x] of devs) if (!x.std && x.map[slot]?.[k] !== undefined && x.map[slot][k] < x.raw.length && !taken(d, x.map[slot][k])) return {d, a: x.map[slot][k]};
      return null;
    },
    button(k) {
      const u = cfg.btn[k]; if (u !== undefined) return u && devs.has(u.d) ? u : null;
      for (const [d, x] of devs) { if (x.std) continue; const i = k === 'look' ? x.map.hat : x.map.b[k]; if (i !== undefined && i < (k === 'look' ? x.raw : x.down).length && !Object.values(cfg.btn).some((q) => q && q.d === d && q.i === i && (k === 'look') === !!q.hat)) return {d, i, hat: k === 'look'}; }
      return null;
    },
    val: (k) => F[k], // the panel's bars
    set(k, t) { cfg.tune[k] = {...cfg.tune[k], ...t}; save(); io.rev++; },
    defaults() { cfg = blank(); wait = cal = null; for (const k in F) delete F[k]; try { localStorage.removeItem(STORE); } catch { /* same */ } io.rev++; },
    /** Bind a control by moving it: the next axis (or button, or hat) that clearly moves. */
    listen(k, done) { cal = null; wait = {k, done, t: 0, base: new Map()}; },
    stop() { wait = cal = null; io.rev++; },
    calibrate(k) { const s = io.source(k); wait = null; cal = s ? {k, ...s, lo: 9, hi: -9} : null; return !!s; },
    /** Ends the calibration. False when the control hardly moved, and then nothing changes. */
    calibrated() {
      const c = cal; cal = null; if (!c || c.hi - c.lo < 0.5) return false; const mid = F[c.k]?.raw ?? 0;
      // the spring must have let go somewhere between the stops
      if (FN[c.k].kind === 'mid' && (mid - c.lo < 0.15 * (c.hi - c.lo) || c.hi - mid < 0.15 * (c.hi - c.lo))) return false;
      cfg.cal[`${c.d}/${c.a}`] = [c.lo, mid, c.hi]; delete F[c.k]; save(); io.rev++; return true;
    },
    poll(dt) {
      let list = []; try { list = [...(navigator.getGamepads?.() || [])]; } catch { /* not allowed here */ }
      const seen = new Set();
      for (const p of list) {
        if (!p || p.connected === false || !p.axes?.length) continue; // a speakerphone with mute buttons is a gamepad too, to the browser
        const id = p.id || 'Gamepad'; const base = ident(id); let d = base; for (let n = 2; seen.has(d); n++) d = `${base}#${n}`; seen.add(d);
        let x = devs.get(d);
        if (!x) { x = {d, name: label(id), std: p.mapping === 'standard', map: KNOWN[base] || guess({id}), raw: [], live: [], down: [], awake: false, age: 0}; devs.set(d, x); io.news = {t: `${x.name} connected`, age: 0}; io.rev++; }
        x.pad = p; x.age += dt; x.raw = [...p.axes];
        // nothing has reported while every axis reads exactly 0: the first real report sets the starting point, it is not a press
        const woke = !x.awake && x.raw.some((v) => v !== 0); if (woke) { x.awake = true; io.rev++; }
        x.raw.forEach((v, i) => { if (v !== 0) x.live[i] = true; });
        const now = [...p.buttons].map((b) => !!b.pressed); x.hit = woke || x.age < 0.3 ? [] : now.map((b, i) => b && !x.down[i]); x.down = now;
      }
      for (const [d, x] of devs) if (!seen.has(d)) { devs.delete(d); io.news = {t: `${x.name} disconnected`, age: 0, lever: x.map.a.coll !== undefined && !x.std}; io.rev++; }
      if (io.news && (io.news.age += dt) > 5) io.news = null;
      const o = none(); if (devs.size) read(o, dt); io.out = o; return o;
    },
  };
  const taken = (d, a) => Object.values(cfg.bind).some((u) => u && u.d === d && u.a === a);

  function read(o, dt) {
    for (const k in FN) {
      const s = io.source(k); if (!s) { delete F[k]; continue; }
      const x = devs.get(s.d); let f = F[k]; if (!f || f.id !== `${s.d}/${s.a}`) f = F[k] = {id: `${s.d}/${s.a}`, t: 0, q: [], v: null, armed: false, out: 0};
      if (!x.live[s.a]) { f.out = 0; f.ok = false; continue; }
      let r = x.raw[s.a]; f.t += dt;
      // worn pedals jump about: the middle value of the last 0.12 s, then a short lag
      if (FN[k].calm) { f.q.push([f.t, r]); while (f.q.length > 1 && f.q[0][0] < f.t - 0.12) f.q.shift(); const m = f.q.map((q) => q[1]).sort((a, b) => a - b)[f.q.length >> 1]; f.lag = f.lag === undefined ? m : f.lag + (m - f.lag) * (1 - Math.exp(-dt / 0.06)); r = f.lag; }
      f.raw = r; const [lo, mid, hi] = cfg.cal[f.id] || [-1, 0, 1]; const t = tune(k); const c = t.curve; const bend = (v) => (1 - c) * v + c * v * v * v;
      if (FN[k].kind === 'mid') {
        let v = clamp(r >= mid ? (r - mid) / (hi - mid) : (r - mid) / (mid - lo)); if (FN[k].neg) v = -v; if (t.inv) v = -v;
        f.from ??= v; if (Math.abs(v) < 0.15 || Math.abs(v - f.from) > 0.25) f.armed = true; // a pedal left to one side does nothing until it moves or is near the middle
        f.out = f.armed ? bend(Math.abs(v) <= t.dz ? 0 : (v - Math.sign(v) * t.dz) / (1 - t.dz)) : 0;
      } else {
        let v = clamp((hi - r) / (hi - lo), 0, 1); if (t.inv) v = 1 - v; v = clamp((v - t.dz) / (1 - 2 * t.dz), 0, 1);
        f.armed = true; f.out = k === 'coll' ? 0.5 + 0.5 * bend(2 * v - 1) : bend(v);
      }
      f.ok = true;
    }
    const busy = wait || cal;
    if (!busy) {
      for (const k of ['lat', 'lon', 'ped']) if (F[k]?.ok) o[k] = F[k].out;
      if (F.coll?.ok) o.coll = F.coll.out * 100;
      if (F.brkL?.ok || F.brkR?.ok) { const l = F.brkL?.ok ? F.brkL.out : null; const r = F.brkR?.ok ? F.brkR.out : null; o.brk = [l ?? r, r ?? l]; }
      o.centre = !!F.ped?.ok && !F.ped.armed;
      for (const k in BTN) {
        const b = io.button(k); const x = b && devs.get(b.d);
        if (k === 'look') { o.look = x && x.awake ? hatOf(x.raw[b.i]) : null; continue; }
        // how long a button has been down, from a fresh press only
        if (!x || !x.down[b.i]) delete held[k]; else if (x.hit[b.i]) held[k] = 1e-6; else if (held[k]) held[k] += dt;
        if (held[k]) o.btn[k] = held[k];
      }
    } else for (const k in held) delete held[k];
    // a hand on a control, as opposed to a sensor's noise: small corrections count, or the tour would take over in a steady hover
    for (const k in F) if (F[k].ok && Math.abs(F[k].out - (mark[k] ?? (mark[k] = F[k].out))) > (FN[k].calm ? 0.06 : 0.012)) { mark[k] = F[k].out; o.moved = true; }
    if (o.look || Object.keys(o.btn).length) o.moved = true;
    if (cal && devs.has(cal.d)) { const r = F[cal.k]?.raw ?? devs.get(cal.d).raw[cal.a]; cal.lo = Math.min(cal.lo, r); cal.hi = Math.max(cal.hi, r); }
    if (wait) hear(dt);
  }

  function hear(dt) {
    const w = wait; w.t += dt; if (w.t > 15) { wait = null; io.rev++; w.done('Nothing moved. Nothing was changed.'); return; }
    const end = (slot, v) => { for (const q in cfg[slot]) if (cfg[slot][q] && cfg[slot][q].d === v.d && cfg[slot][q].a === v.a && cfg[slot][q].i === v.i && !!cfg[slot][q].hat === !!v.hat) delete cfg[slot][q]; cfg[slot][w.k] = v; wait = null; delete F[w.k]; save(); io.rev++; w.done(''); };
    for (const [d, x] of devs) {
      // where every axis stood when the visitor was asked. An axis that has not reported yet starts at its first report.
      const b = w.base.get(d) || w.base.set(d, []).get(d); x.raw.forEach((v, i) => { if (b[i] === undefined && x.live[i]) b[i] = v; });
      if (FN[w.k]) { const a = x.raw.findIndex((v, i) => Math.abs(v) < 1.02 && Math.abs(b[i]) < 1.02 && Math.abs(v - b[i]) > 0.5); if (a >= 0) { end('bind', {d, a}); return; } continue; }
      if (w.k === 'look') { const i = x.raw.findIndex((v, j) => hatOf(v) && Math.abs(b[j]) > 1.02); if (i >= 0) { end('btn', {d, i, hat: true}); return; } continue; }
      const i = x.hit.findIndex(Boolean); if (i < 0) continue;
      if (!x.std && (x.map.trigger || []).includes(i)) { w.t = 0; w.done('The trigger stays free. Press another button.'); return; }
      end('btn', {d, i}); return;
    }
  }
  return io;
}
