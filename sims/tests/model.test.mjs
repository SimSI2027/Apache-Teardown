// node sims/tests/model.test.mjs : the hand-checked drivetrain chain from docs/SPEC.md section 2.
import {state, cqOf} from '../apache-shared/model.js';
let bad = 0;
const near = (name, got, want, tol) => {
  const off = Math.abs(got / want - 1);
  const ok = off <= tol;
  if (!ok) bad++;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}: ${got.toFixed(2)} vs ${want} (${(off * 100).toFixed(2)}%, allowed ${tol * 100}%)`);
};
const h = state(1);
near('rotor rpm = 20,952 / 2.129 / 34.05', 20952 / 2.129 / 34.05, 289, 0.001);
near('tail rpm = 20,952 / 2.129 / 2.046 / 3.428', 20952 / 2.129 / 2.046 / 3.428, 1403, 0.001);
near('model rotor rpm', h.rotor, 289, 0.0005);
near('model tail rpm', h.tail, 1403, 0.0005);
near('tip speed ft/s = omega r', h.tip / 0.3048, 727, 0.002);
near('tail tip ft/s at 101%', (h.tailTip * 1.01) / 0.3048, 679.1, 0.003);
near('hover power hp', h.power, 1970, 0.02);
near('hover thrust / weight', h.lift, 1, 0.02);
near('C_Q x 1000 at C_T 0.0064', cqOf(0.0064) * 1e3, 0.65, 0.02);
const z = state(0);
if (z.rotor !== 0 || z.power !== 0 || z.height !== 0) { bad++; console.log('FAIL rest state is not zero', z); }
for (let i = 1; i <= 200; i++) if (state(i / 200).rotor < state((i - 1) / 200).rotor) { bad++; console.log('FAIL rotor rpm falls at s', i / 200); }
if (bad) process.exit(1);
console.log('all pass');
