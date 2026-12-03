import {runSim} from '../kit/runtime.js';
import {flySim} from './fly.js';
import TL from './timeline.json';

runSim({duration: TL.duration, fps: 60, hud: {enabled: false, title: 'Apache flight', subtitle: ''}, director: {enabled: false}}, flySim(TL));
