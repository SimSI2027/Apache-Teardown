// What the page knows about each subsystem: its camera, its callouts, the line under its name. Cameras: target in aircraft
// metres, az 0 looks at the nose and 90 at the port side. push: how much closer the camera gets while the part hangs open. sink: degrees it comes down once the controls start to move, below the blades.
import {K} from '../apache-shared/model.js';
import {pedals, tailPitch} from '../apache-shared/linkage.js';
const n0 = (x) => Math.round(x).toLocaleString('en-US');
export const VIEWS = {
  hero: {t: [5.1, 2.35, 0], az: 37, el: 3, d: 15.5, fov: 34, label: 'Front 3/4'},
  side: {t: [6.3, 2.3, 0], az: 90, el: 3, d: 24, fov: 30, label: 'Side'},
  front: {t: [4.5, 2.4, 0], az: 2, el: 4, d: 17, fov: 34, label: 'Front'},
  top: {t: [6, 2, 0], az: 89, el: 78, d: 30, fov: 34, label: 'Top'},
  rear: {t: [6.5, 2.3, 0], az: 146, el: 10, d: 20, fov: 34, label: 'Rear'},
};
// an upright screen sees the aircraft more from the front: narrower, so it can be bigger
export const TALL = {...VIEWS.hero, az: 22};
export const SYS = {
  head: {
    name: 'Rotor head and radar', scale: 20, work: ['mast'], cam: {t: [4.96, 4.2, 0], az: 58, el: 22, d: 7.4, fov: 34, push: 0.06, sink: 30},
    notes: [['radar', [4.84, 4.65, 0.35], 'Longbow radar', () => 'fixed mast, 0 rpm'], ['hubTop', [4.96, 3.7, 0.1], 'Rotor hub', (m) => `${n0(m.rotor)} rpm`], ['swashFixed', [5.1, 3.16, 0.36], 'Swashplate', (m) => `collective ${n0(m.coll)}%${m.stick || ''}`]],
  },
  engines: {
    name: 'Engines', row: 150, scale: 1000, work: ['engine2', 'input'], cam: {t: [6.1, 2.25, 1.0], az: 80, el: 13, d: 7.4, fov: 34, push: 0.1},
    notes: [['ngbP', [5.05, 2.45, 1.1], 'Nose gearbox', (m) => `${n0(m.engine)} in, ${n0(m.input)} rpm out`], ['engA', [5.75, 2.45, 1.1], 'Compressor', (m) => `core ${n0(m.core)} rpm approx.`], ['engC', [6.6, 2.4, 1.1], 'Power turbine', (m) => `${n0(m.perEngine)} hp approx.`], ['exhP', [7.3, 2.55, 1.1], 'Exhaust ducts', () => 'cool the outflow']],
  },
  drive: {
    name: 'Drivetrain', row: 170, scale: 200, work: ['input', 'gears', 'mast', 'tailshaft', 'finshaft', 'engine2'], cam: {t: [9.75, 2.0, 0], az: 108, el: 24, d: 16.8, fov: 34, push: 0.06},
    notes: [['mgb', [4.96, 2.75, 0.35], 'Main transmission', () => `divides by ${K.mainTransmission.toFixed(2)}`], ['tshaft1', [9.4, 1.66, 0], 'Tail drive shaft', (m) => `${n0(m.tailShaft)} rpm approx.`], ['igb', [13, 1.3, 0], 'Intermediate gearbox', () => 'turns the drive up the fin'], ['ngbP', [5.05, 2.4, 1.1], 'Nose gearbox', (m) => `${n0(m.input)} rpm out`]],
  },
  cockpit: {
    name: 'Cockpit', row: 150, scale: 20, work: [], cam: {t: [2.6, 2.1, 0.1], az: 66, el: 24, d: 6.9, fov: 34, push: 0.12},
    notes: [['seat_front', [2.0, 1.95, 0], 'Gunner, front seat', () => 'armoured'], ['seat_rear', [3.3, 2.5, 0], 'Pilot, rear seat', () => 'sits higher'], ['screenWall', [2.66, 2.3, 0.1], 'Blast screen', () => 'between the crew']],
  },
  nose: {
    name: 'Nose sensors', scale: 20, work: [], cam: {t: [0.55, 1.78, 0.05], az: 25, el: -1, d: 5.9, fov: 34, push: 0.1},
    notes: [['turret', [0.1, 1.65, 0.22], 'Day and night sights', () => 'turn together'], ['pnvs', [0.3, 2.1, 0], "Pilot's night sensor", () => 'follows the helmet'], ['gun', [1.5, 0.74, 0], 'Gun, outside shape only', () => 'follows the sights']],
  },
  tail: {
    name: 'Tail rotor', scale: 20, work: ['finshaft', 'tailshaft'], cam: {t: [13.95, 2.6, 0.45], az: 122, el: 5, d: 6.4, fov: 34, push: 0.14},
    notes: [['tailMast', [14.03, 3.0, 0.5], 'Tail rotor', (m) => `${n0(m.tail)} rpm`], ['tailRing', [14.03, 3.11, 0.44], 'Pitch change', (m) => `pedals: blades at ${n0((tailPitch(pedals(m)) * 180) / Math.PI)}°`], ['tgb', [13.95, 2.9, 0.05], 'Tail gearbox', () => 'angled drive'], ['finShaft', [13.45, 2.0, 0], 'Fin shaft', () => 'from the gearbox below']],
  },
  airframe: {
    name: 'Airframe', row: 210, scale: 20, work: [], cam: {t: [6.8, 1.9, 0], az: 66, el: 20, d: 17.5, fov: 34, push: 0.03, fit: true},
    notes: [['rackP', [2.6, 1.5, 1.0], 'Electronics bay', () => 'avionics racks'], ['fuelF', [4.2, 1.6, 0.4], 'Forward fuel cell', () => 'in the belly'], ['framesBoom', [10.5, 1.2, 0.25], 'Tail boom', () => 'frames and stringers'], ['wingTop', [5.2, 1.8, 1.8], 'Stub wing', () => 'ribs inside']],
  },
};
// the tour: [seconds, action, argument]. The cursor travels to the control before each press.
export const TOUR = [
  [2.2, 'sys', 'nose'], [7.0, 'sys', 'head'], [11.8, 'sys', 'engines'], [16.6, 'sys', 'drive'], [21.6, 'sys', 'tail'], [26.4, 'sys', 'cockpit'], [31.0, 'sys', 'airframe'], [35.8, 'sys', 'airframe'],
  [37.6, 'xray'], [42.2, 'xray'], [43.4, 'thermal'], [48.2, 'thermal'], [49.6, 'explode', 1], [55.2, 'explode', 0], [57.6, 'start'], [71.0, 's', 1],
  // a short flight: start-up, lift off, hover, settle back
  [76.0, 'fly'], [79.2, 'power'], [89.8, 'climb', 1], [97.4, 'climb', 0], [103.0, 'climb', -1], [112.6, 'climb', 0], [114.0, 'fly'],
];
export const TOUR_END = 119;
