// The sound of the aircraft, synthesised. levels(m) turns the flight readout into frequencies and gains (pure, tested);
// makeSound(ctx) builds the Web Audio graph and follows those levels. The page and the Fly clip use the same two functions.
import {K} from './model.js';
import {LEGS} from './gear.js';

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const smooth = (a, b, x) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
export const BLADES = 4; // both rotors have four
/** Everything a listener hears, from the same numbers the panels show. Frequencies in Hz are real; gains are by ear. */
export function levels(m) {
  const nr = clamp(m.nr / 100, 0, 1.3); const ng = clamp(m.core / K.core, 0, 1.1); const v = Math.max(0, m.speed ?? m.air ?? 0);
  // the blades slap when they carry more than the weight, and when a descent at speed sends them through their own wake, more so in a turn
  const slap = clamp(smooth(1.12, 1.5, m.lift) + smooth(1.2, 3.5, -m.climb) * smooth(7, 16, v) * (0.35 + 0.65 * smooth(8, 25, Math.abs(m.bank ?? 0)))) * (m.onGround ? 0 : 1) * smooth(0.5, 0.9, nr);
  return {
    bpf: (m.rotor / 60) * BLADES, tailBpf: (m.tail / 60) * BLADES, ng: (m.core / 60), // blade-pass of both rotors, turns of the engine core
    whine: 0.05 * ng ** 2.2, hiss: 0.07 * ng ** 2 * (0.6 + 0.4 * clamp(m.torque / 100)),
    rotor: nr ** 2 * (0.11 + 0.36 * (m.coll / 100)), tail: 0.05 * nr ** 3, slap: 0.42 * slap,
    wind: 0.16 * clamp(v / 45) ** 2, shake: clamp(m.vrs ?? 0), warn: m.lowNr ? 1 : 0,
  };
}

/** The knock of wheel i (right, left, tail) meeting the ground at v m/s: as loud as the energy its leg takes, with a ceiling at a hard landing. Both main wheels together make the one knock of v2.0.1. */
export const knock = (i, v) => 0.31 * Math.sqrt(LEGS[i].load / LEGS[0].load) * smooth(0.04, 0.25, v) * (0.2 + 0.8 * clamp(v / 2.4));

export function makeSound(ctx, out = ctx.destination) {
  const gain = (v, to) => { const g = ctx.createGain(); g.gain.value = v; if (to) g.connect(to); return g; };
  // master: volume, limiter, then a curve that cannot pass 0.89, so nothing ever clips
  const N = 2049; const curve = new Float32Array(N); for (let i = 0; i < N; i++) { const x = (i / (N - 1)) * 2 - 1; const a = Math.abs(x); curve[i] = Math.sign(x) * (a < 0.6 ? a : 0.6 + 0.29 * Math.tanh((a - 0.6) / 0.29)); }
  const safe = ctx.createWaveShaper(); safe.curve = curve; safe.connect(out);
  const limit = ctx.createDynamicsCompressor(); Object.assign(limit.threshold, {value: -4}); limit.knee.value = 4; limit.ratio.value = 20; limit.attack.value = 0.002; limit.release.value = 0.15;
  limit.connect(gain(0.86, safe)); const master = gain(0, limit);
  // two seconds of noise, always the same
  const len = ctx.sampleRate * 2; const buf = ctx.createBuffer(1, len, ctx.sampleRate); { const d = buf.getChannelData(0); let a = 7; for (let i = 0; i < len; i++) { a = (a * 48271) % 2147483647; d[i] = (a / 1073741824) - 1; } }
  const noise = ctx.createBufferSource(); noise.buffer = buf; noise.loop = true; noise.start();
  const filter = (type, f, q, to) => { const b = ctx.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; b.connect(to); return b; };
  const osc = (to, wave) => { const o = ctx.createOscillator(); o.frequency.value = 0; if (wave) o.setPeriodicWave(wave); o.connect(to); o.start(); return o; };
  // one pressure pulse per blade: a row of harmonics, longer for the sharp slap
  const pulse = (n, p) => { const re = new Float32Array(n + 1); for (let i = 1; i <= n; i++) re[i] = Math.exp(-i / p) * (i < 3 ? 0.55 : 1); return ctx.createPeriodicWave(re, new Float32Array(n + 1)); };
  const G = {}; const P = {}; let heard = null; // touchdowns already played, wheel by wheel
  const add = (k, to = master) => (G[k] = gain(0, to));
  P.beat = osc(add('rotor'), pulse(24, 7));
  { const chop = gain(0, filter('bandpass', 260, 0.7, G.rotor)); const air = filter('lowpass', 900, 0.4, chop); noise.connect(air); P.chop = osc(gain(0.8, chop.gain), pulse(10, 4)); }
  P.slap = osc(filter('highpass', 90, 0.6, add('slap')), pulse(90, 34)); { const c = gain(0, G.slap); noise.connect(filter('bandpass', 1100, 0.6, c)); P.crack = osc(gain(1.2, c.gain), pulse(40, 14)); }
  P.tail = osc(add('tail'), pulse(8, 3));
  add('whine'); P.w1 = osc(gain(0.5, G.whine)); P.w2 = osc(gain(0.5, G.whine)); P.w3 = osc(gain(0.28, G.whine)); // two engines, never quite in step
  P.hiss = filter('bandpass', 300, 0.9, add('hiss')); noise.connect(P.hiss);
  P.wind = filter('bandpass', 300, 0.5, add('wind')); noise.connect(P.wind);
  P.warn = osc(add('warn'), null); P.warn.type = 'triangle'; P.warn.frequency.value = 800;
  const glide = (p, v, t, tau) => p.setTargetAtTime(v, t, tau);
  return {
    ctx, master, limit, /** Every touchdown so far: [wheel, m/s, level]. */ knocks: [],
    fade(on, t = ctx.currentTime) { if (!on) heard = null; glide(master.gain, on, t, 0.12); }, // what lands unheard is not played later
    /** Follow the readout m at time t. on: 0..1 fades everything. */
    set(m, t = ctx.currentTime, on = 1) {
      const L = levels(m); const T = 0.05;
      glide(master.gain, on, t, 0.12);
      for (const k of ['rotor', 'tail', 'slap', 'whine', 'hiss', 'wind']) glide(G[k].gain, L[k] * (k === 'rotor' && L.shake ? 1 + 0.5 * L.shake * Math.sin(t * 19) : 1), t, T);
      for (const k of ['beat', 'chop', 'slap', 'crack']) glide(P[k].frequency, L.bpf, t, T);
      glide(P.tail.frequency, L.tailBpf, t, T); glide(P.w1.frequency, L.ng * 2, t, T); glide(P.w2.frequency, L.ng * 2.012, t, T); glide(P.w3.frequency, L.ng * 5, t, T);
      glide(P.hiss.frequency, 250 + L.ng * 3, t, T); glide(P.wind.frequency, 220 + 14 * (m.speed ?? m.air ?? 0), t, T);
      glide(G.warn.gain, L.warn && (t * 2.5) % 1 < 0.55 ? 0.12 : 0, t, 0.008);
      const n = m.gear?.n; if (n && heard) n.forEach((k, i) => { if (k > heard[i]) this.thump(i, m.gear.v[i], t); }); heard = n ? [...n] : null;
      return L;
    },
    /** Wheel i meets the ground at `v` m/s: a soft low knock, through the master like everything else. */
    thump(i, v, t = ctx.currentTime) {
      const a = knock(i, v); this.knocks.push([i, v, a]); if (!a) return; const o = ctx.createOscillator(); const g = gain(0, master); o.connect(g); o.frequency.setValueAtTime(78, t); o.frequency.exponentialRampToValueAtTime(36, t + 0.2);
      const s = ctx.createBufferSource(); s.buffer = buf; const n = gain(0, master); s.connect(filter('lowpass', 240, 0.6, n));
      for (const [q, k] of [[g, a], [n, a * 0.9]]) { q.gain.setValueAtTime(0, t); q.gain.linearRampToValueAtTime(k, t + 0.012); q.gain.exponentialRampToValueAtTime(0.0005, t + 0.34); }
      o.start(t); o.stop(t + 0.4); s.start(t); s.stop(t + 0.4);
    },
  };
}
