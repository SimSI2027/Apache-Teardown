import {runSim} from '../kit/runtime.js';
import {filmSim} from '../apache-shared/film.js';
import TL from './timeline.json';

runSim({duration: TL.duration, fps: 60, hud: {enabled: false, title: 'Apache teardown', subtitle: ''}, director: {enabled: false}}, filmSim(TL));
