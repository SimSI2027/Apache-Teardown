// The first flight: four short steps (start, lift, hover, land) that follow what the aircraft really does. Skipped or finished, it stays away
// until somebody asks for it again in the Controls card.
import {F, KT} from '../apache-shared/flight.js';

const STORE = 'apache.flown';
const NAMES = ['Start', 'Lift', 'Hover', 'Land'];
export const GUIDE = `<div class="guide" id="guide" hidden><ol>${NAMES.map((n) => `<li>${n}</li>`).join('')}</ol><p id="g-txt" role="status"></p><button id="g-skip">Skip</button></div>`;
// what to say, for a keyboard, a touch screen, a joystick with a throttle, and a gamepad
const SAY = {
  start: {keys: 'Press E or Start engines', touch: 'Tap Start engines', stick: 'Press Start engines', pad: 'Press A to start the engines'},
  lift: {keys: 'Hold W to lift off', touch: 'Pull the collective lever up', stick: 'Push the throttle forward slowly', pad: 'Push the left stick up to lift off'},
  hover: {keys: 'Let go: it holds the hover. Try the arrow keys', touch: 'Let go: it holds the hover. Try the cyclic stick', stick: 'Hold the throttle still. Try small stick movements', pad: 'Let go: it holds the hover. Try the right stick'},
  land: {keys: 'Hold S to come down', touch: 'Pull the collective lever down', stick: 'Pull the throttle back slowly', pad: 'Pull the left stick down to come down'},
};
/** Where a flight stands, from the state alone: 0 start, 1 lift, 2 hover, 3 land, 4 done. held: seconds of steady hover so far. */
export const stepOf = (s, c, was, held) => {
  if (s.ground) return was >= 3 ? 4 : c.power && s.om > F.om0 * 0.97 ? 1 : 0;
  return s.agl < 2 && was < 2 ? 1 : held > 6 ? 3 : Math.max(2, Math.min(was, 3));
};

export function makeGuide({$, touring}) {
  let flown = false; try { flown = !!localStorage.getItem(STORE); } catch { /* private window: it is offered every time */ }
  let on = false; let at = -1; let held = 0; let over = 0;
  const end = () => { on = false; flown = true; $('#guide').hidden = true; delete document.body.dataset.step; try { localStorage.setItem(STORE, '1'); } catch { /* same */ } };
  $('#g-skip').addEventListener('click', (e) => { end(); if (e.detail) e.target.blur(); });
  const api = {
    get on() { return on; }, get at() { return at; },
    again() { flown = false; on = false; },
    /** hide: a challenge or a warning has the floor. kind: what the visitor flies with. */
    step(s, c, dt, {hide, kind}) {
      const el = $('#guide');
      if (touring() || flown) { if (on) { on = false; el.hidden = true; delete document.body.dataset.step; } return; }
      if (!on) { on = true; at = -1; held = 0; over = 0; }
      if (at >= 4) { over += dt; if (over > 7) { end(); return; } } else {
        const steady = !s.ground && Math.hypot(s.vn, s.ve) < 3 * KT * 2 && Math.abs(s.vh) < 0.5; held = at === 2 ? held + (steady ? dt : 0) : 0;
        const k = stepOf(s, c, at, held);
        if (k !== at) { at = k; document.body.dataset.step = ['power', 'lever', 'cyc', 'lever', ''][k]; [...el.querySelectorAll('li')].forEach((li, i) => { li.className = i < k ? 'ok' : i === k ? 'now' : ''; }); $('#g-skip').textContent = k === 4 ? 'Close' : 'Skip'; }
      }
      const t = at >= 4 ? (c.power ? `That was a whole flight. ${kind === 'keys' ? 'E stops' : 'Stop engines stops'} the rotor` : 'That was a whole flight')
        : at === 0 && c.power ? `The rotor comes up to speed: ${Math.round((s.om / F.om0) * 100)}%` : at === 1 && s.ground && s.coll > 4 && kind !== 'stick' ? `Keep going until it lifts off, near 60%: now ${Math.round(s.coll)}%` : SAY[['start', 'lift', 'hover', 'land'][at]][kind];
      el.hidden = !!hide; if (hide) { delete document.body.dataset.step; if (at < 4) at = -1; } if ($('#g-txt').textContent !== t) $('#g-txt').textContent = t;
    },
    leave() { on = false; $('#guide').hidden = true; delete document.body.dataset.step; },
  };
  return api;
}
