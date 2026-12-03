// The 10 s Fly clip: the flight model flown by a script, once at load, into a table. render(t) only reads the table.
// Beats are film seconds from timeline.json. Film time runs faster than flight time (the factor is printed on screen).
import {hands, parked, place, readout, run} from '../apache-shared/flight.js';
import {createStage} from '../apache-shared/stage.js';
import {CSS} from '../apache-shared/film.js';

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a, b, t) => { const u = clamp((t - a) / (b - a)); return u * u * u * (u * (u * 6 - 15) + 10); };
const lerp = (a, b, k) => a + (b - a) * k;
const TAU = Math.PI * 2; const n0 = (x) => Math.round(x).toLocaleString('en-US');
const START = 4.6; // seconds after the engines are switched on: the rotor already turns in frame 0
const SCALE = 10; // the rotor is drawn at 1/10 speed
// film seconds to flight seconds per second: quick through the start-up, calmer once it flies
const rate = (t) => lerp(3.2, 1.6, ss(2.4, 3.4, t));
const STEPS = [['start', 'Start engines'], ['lift', 'Lift off'], ['hover', 'Hover'], ['turn', 'Pedal turn']];

/** The scripted flight, sampled every 1/240 s of film. */
export function fly(TL) {
  const at = (k) => TL.script.find((e) => e.act === k).t;
  let s = parked(); const c = hands({power: 1}); for (let i = 0; i < START * 240; i++) s = run(s, c, 1 / 240);
  const T = []; let rotor = 1.43; let tail = 0.5; let time = 0; const dt = 1 / 240;
  for (let i = 0; i <= (TL.duration + 0.1) * 240; i++) {
    const t = i * dt; const m = readout(s);
    c.climb = t >= at('lift') && t < at('hover') - 0.15 ? 1 : 0;
    c.lat = t >= at('hover') && t < at('hover') + 1.15 ? 0.28 : 0; // a short slide to the right, then it catches itself
    c.ped = t >= at('turn') ? ss(at('turn'), at('turn') + 0.4, t) : 0;
    T.push({s, m, rotor, tail, time, c: {...c}});
    rotor += ((m.rotor / 60) * TAU * dt) / SCALE; tail += ((m.tail / 60) * TAU * dt) / SCALE; time += rate(t) * dt; s = run(s, c, rate(t) * dt);
  }
  return {at: (t) => T[clamp(Math.round(t * 240), 0, T.length - 1)], beat: at};
}

export function flySim(TL) {
  return async ({canvas}) => {
    const L = fly(TL);
    const st = createStage({canvas, texSize: 8192, samples: 8});
    const app = document.getElementById('app');
    app.insertAdjacentHTML('beforeend', `<style>${CSS}.fl{left:22px;top:226px;width:302px;background:rgba(241,242,240,.86);border-radius:2px;padding:4px 22px 12px;box-sizing:border-box;font-size:18px}.fl div{display:flex;justify-content:space-between;border-top:1px solid #cfd2cd;line-height:38px}.fl b{font-weight:620}.fl span{color:#5b615d}
      .fc{right:44px;bottom:30px;display:flex;gap:44px;background:rgba(241,242,240,.88);padding:14px 16px 32px;border-radius:2px}.fc>div{position:relative;border:1px solid #cfd2cd;border-radius:3px}.fc s{position:absolute;left:0;top:100%;font-size:15px;line-height:24px;color:#5b615d;text-decoration:none;white-space:nowrap}
      .unit span{font-size:15px}.lv{width:44px;height:120px}.lv b{position:absolute;left:6px;right:6px;height:12px;border-radius:3px;background:#1b1e1c}.lv i{position:absolute;left:20px;width:3px;bottom:10px;background:#1b1e1c}.cy{width:120px;height:120px;background:linear-gradient(#cfd2cd,#cfd2cd) 50%/1px 100% no-repeat,linear-gradient(#cfd2cd,#cfd2cd) 50%/100% 1px no-repeat}.cy b{position:absolute;width:18px;height:18px;margin:-9px;border-radius:50%;background:#1b1e1c}
      .pd{width:110px;height:34px;align-self:flex-end}.pd b{position:absolute;top:6px;width:14px;height:20px;margin-left:-8px;border-radius:3px;background:#1b1e1c}</style>
      <div class="f bk"></div><div class="f ttl">AH-64D Apache Longbow</div><div class="f num"></div><div class="f unit">rpm, main rotor<br><span></span></div>
      <div class="f fl">${['Rotor', 'Torque', 'Collective', 'Height', 'Drift', 'Heading'].map((k) => `<div><span>${k}</span><b data-r="${k}"></b></div>`).join('')}</div>
      <div class="f bs">${STEPS.map(([k, n]) => `<div data-k="${k}">${n}</div>`).join('')}</div>
      <div class="f fc"><div class="lv"><i></i><b></b><s>Collective</s></div><div class="cy"><b></b><s>Cyclic</s></div><div class="pd"><b></b><s>Pedals</s></div></div>
      <div class="f ft">Unofficial study model, not affiliated with any manufacturer or the US Army</div>`);
    const q = (s) => app.querySelector(s); const put = (k, v) => { q(`[data-r=${k}]`).textContent = v; };
    const resize = () => st.resize(innerWidth, innerHeight, devicePixelRatio || 1); resize();
    return {resize, render(t) {
      const r = L.at(t); const {s, m} = r; const f = place(s);
      // the camera stays with the aircraft but not with its heading, so the pedal turn is seen as a turn
      const k1 = ss(0.4, 3.6, t); const k2 = ss(L.beat('hover') - 0.2, L.beat('hover') + 1.6, t); const k3 = ss(L.beat('turn'), L.beat('turn') + 2.2, t);
      const az = lerp(lerp(lerp(33, 47, k1), 62, k2), 40, k3) + 1.2 * t; const el = lerp(lerp(lerp(2.5, 1.2, k1), 7, k2), 10, k3); const d = lerp(lerp(lerp(13.4, 18.5, k1), 21.5, k2), 25, k3);
      const mid = [lerp(lerp(4.6, 6.6, k1), 7.2, k3), 2.0, 0.1]; // in aircraft metres: the aim point turns with it
      st.frame({m: {...m, disc: {a: r.rotor, f: s.tf, r: s.tr}}, ph: {rotor: r.rotor, tail: r.tail, tailShaft: 0, input: 0, engine: 0, core: 0}, open: {}, explode: 0, cut: 0, xray: 0, thermal: 0, work: {}, slew: {az: 10 * Math.sin(t * 1.1), el: 4 * Math.sin(t * 0.8)}, flight: f, fly: 1},
        {t: mid, az, el, d, fov: 37, sx: 0.03, sy: -0.03});
      q('.num').textContent = n0(m.rotor); q('.unit span').textContent = `drawn at 1/${SCALE}, flight at ${rate(t).toFixed(1)}x speed`;
      put('Rotor', `${n0(m.nr)}%`); put('Torque', `${n0(m.torque)}% approx.`); put('Collective', `${n0(m.coll)}%`); put('Height', `${n0(m.agl / 0.3048)} ft`); put('Drift', `${Math.hypot(...m.drift).toFixed(1)} m/s`); put('Heading', `${String(n0(m.heading) % 360).padStart(3, '0')}°`);
      q('.lv b').style.bottom = `${4 + (m.coll / 100) * 98}px`; q('.lv i').style.height = `${(m.coll / 100) * 98}px`;
      q('.cy b').style.left = `${50 + 42 * clamp(s.lat, -1, 1)}%`; q('.cy b').style.top = `${50 - 42 * clamp(s.lon, -1, 1)}%`; q('.pd b').style.left = `${50 + 42 * clamp(s.pdl, -1, 1)}%`;
      const on = [...TL.script].reverse().find((e) => e.t <= t)?.act; app.querySelectorAll('.bs div').forEach((b) => b.classList.toggle('on', b.dataset.k === on));
      return {};
    }};
  };
}
