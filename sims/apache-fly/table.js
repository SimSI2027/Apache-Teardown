// The clip's scripted flight, sampled every 1/240 s of film: the picture and the sound both read this table.
import {hands, parked, readout, run} from '../apache-shared/flight.js';

export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const ss = (a, b, t) => { const u = clamp((t - a) / (b - a)); return u * u * u * (u * (u * 6 - 15) + 10); };
export const lerp = (a, b, k) => a + (b - a) * k;
const TAU = Math.PI * 2; 
const START = 7.4; // seconds after the engines are switched on: the rotor already turns in frame 0
export const SCALE = 10; // the rotor is drawn at 1/10 speed
// film seconds to flight seconds per second: calmer where the struts extend and where they take the weight again
export const rate = (t) => lerp(lerp(lerp(1.4, 2.4, ss(1.9, 2.6, t)), 2.8, ss(3.4, 4.2, t)), 1.8, ss(6.9, 7.3, t));

/** The scripted flight, sampled every 1/240 s of film. */
export function fly(TL) {
  const at = (k) => TL.script.find((e) => e.act === k).t;
  let s = parked(); const c = hands({power: 1}); for (let i = 0; i < START * 240; i++) s = run(s, c, 1 / 240);
  const T = []; let rotor = 1.43; let tail = 0.5; let time = 0; const dt = 1 / 240;
  for (let i = 0; i <= (TL.duration + 0.1) * 240; i++) {
    const t = i * dt; const m = readout(s);
    c.climb = t < at('lift') ? 0 : t < at('hover') ? 1 : t < at('land') ? 0 : -0.8;
    c.ped = ss(at('hover') + 0.5, at('hover') + 0.9, t) * (1 - ss(at('land') - 0.8, at('land') - 0.4, t)) * 0.6;
    T.push({s, m, rotor, tail, time, c: {...c}});
    rotor += ((m.rotor / 60) * TAU * dt) / SCALE; tail += ((m.tail / 60) * TAU * dt) / SCALE; time += rate(t) * dt; s = run(s, c, rate(t) * dt);
  }
  return {at: (t) => T[clamp(Math.round(t * 240), 0, T.length - 1)], beat: at};
}
