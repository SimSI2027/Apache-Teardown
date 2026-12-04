// The fly-in that opens the page, as a pure function of its own clock: where the aircraft is, 0 s to INTRO. From behind and above, flaring into the hover.
// Everything in it starts and ends without a step: the old one switched the flare on in one frame, which threw the nose up and the mast backwards.
const clamp = (x) => Math.min(1, Math.max(0, x));
const ease = (x) => { const u = clamp(x); return u * u * u * (u * (u * 6 - 15) + 10); };
export const INTRO = 5.2; // s
/** Metres and degrees away from the hover, t seconds in. far goes from 1 to 0 and never back. */
export function arrival(t) {
  const a = clamp(t / INTRO); const far = (1 - a) ** 2.2 * 0.6 + (1 - ease(a)) * 0.4;
  const flare = 11 * Math.sin(Math.PI * a) ** 2 * (0.2 + 0.8 * ease((a - 0.2) / 0.45)); // the nose comes up over 2.3 s
  return {far, x: 20 * far, y: 5 * far, z: -7 * far, yaw: -16 * far, pitch: 9 * far - flare, roll: 12 * Math.sin(Math.PI * a) * (1 - a ** 4)}; // the bank is out, and has stopped turning, when it arrives
}
/** The hover's own gentle swaying comes in as the fly-in ends. */
export const swayIn = (t) => ease((t - INTRO + 0.4) / 3);
/** One frame's step of the clock. A frame that took longer than usual never moves the aircraft further than 1.5 usual frames would. raw: seconds it really took, pace: what is usual. */
export const calm = (raw, pace) => Math.min(Math.max(0, raw), 0.1, pace * 1.5);
