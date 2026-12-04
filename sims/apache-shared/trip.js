// The scripted lift-offs and settles of the study view: s is moved so that the body never jumps. The last metres of a landing take only 6% of s,
// so moving s evenly dropped the aircraft at 16 m/s. Pure functions, no three.js.
import {state} from './model.js';
import {HANG, rest} from './gear.js';

const clamp = (x) => Math.min(1, Math.max(0, x)); const ease = (x) => { const u = clamp(x); return u * u * u * (u * (u * 6 - 15) + 10); };
/** The legs of a model state: the flight model's own, or standing with what the rotor does not carry. */
export const gearOf = (m) => m.gear || rest(clamp(1 - (m.held ?? m.lift) / 0.93));
/** How high the body stands in the study views: up on its struts first, then off the ground. The hover is 1.5 m up. */
export const bodyUp = (m) => m.height * (1 - HANG / 1.5) + gearOf(m).rise;

const FLAT = 0.55; const up = (s) => bodyUp(state(s)); // below that only the rotor speed changes
/** The way from s = a to s = b. dur: seconds it takes; at(t): s after t seconds. The rotor's speed is one part, the metres the body moves the other, each from rest to rest. */
export function trip(a, b) {
  const g = [Math.min(a, FLAT), Math.min(b, FLAT)]; const h = [up(a), up(b)]; const roll = 2.3 * Math.abs(g[1] - g[0]); const air = h[0] === h[1] ? 0 : Math.max(0.3, 1.1 * Math.abs(h[1] - h[0])); const dur = roll + air;
  const inAir = (k) => { const y = h[0] + (h[1] - h[0]) * ease(k); let lo = FLAT; let hi = 1; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (up(m) >= y) hi = m; else lo = m; } return hi; };
  const onGround = (k) => g[0] + (g[1] - g[0]) * ease(k);
  return {dur, at: (t) => (t >= dur ? b : t <= 0 ? a : b > a ? (t < roll ? onGround(t / roll) : inAir((t - roll) / air)) : t < air ? inAir(t / air) : onGround((t - air) / roll))};
}
