// ED's stick, throttle and pedals, as the browser reported them (hotas-devices.json), for tests: install(page or context) before the page loads.
// In the page: RIG.plug(name), RIG.unplug(name), RIG.axis(name, i, value), RIG.btn(name, i, down). Names: stick, throttle, pedals, phone.
import fs from 'node:fs';
export const DEV = JSON.parse(fs.readFileSync(new URL('./hotas-devices.json', import.meta.url), 'utf8'));
export const install = (ctx, plugged = ['stick', 'pedals', 'throttle', 'phone']) => ctx.addInitScript(([D, on]) => {
  const slots = []; const all = {...D, phone: {id: 'Jabra SPEAK 410 USB (Vendor: 0b0e Product: 0410)', axes: 0, buttons: 7, rest: [], on: []}};
  const RIG = {
    plug(n) { if (slots.some((s) => s?.n === n)) return; const d = all[n]; let i = 0; while (slots[i]) i++; slots[i] = {n, polls: 0, ax: [...d.rest], down: new Set(d.on), d}; dispatchEvent(new Event('gamepadconnected')); },
    unplug(n) { const i = slots.findIndex((s) => s?.n === n); if (i >= 0) slots[i] = null; },
    axis(n, i, v) { const s = slots.find((q) => q?.n === n); if (s) s.ax[i] = v; }, btn(n, i, on) { const s = slots.find((q) => q?.n === n); if (s) s.down[on ? 'add' : 'delete'](i); },
    get(n) { return slots.find((q) => q?.n === n); },
  };
  // the first reading of the throttle is all zeros with no switch on, and the pedals never sit quite still
  navigator.getGamepads = () => [0, 1, 2, 3].map((i) => { const s = slots[i]; if (!s) return null; const raw = s.n !== 'throttle' || s.polls++ > 1; return {index: i, id: s.d.id, connected: true, mapping: '', timestamp: performance.now(), axes: s.ax.map((v, k) => (!raw ? 0 : s.n === 'pedals' && k === 2 ? Math.max(-1, Math.min(1, v + (Math.random() - 0.5) * 0.02)) : v)), buttons: Array.from({length: s.d.buttons}, (_, k) => ({pressed: raw && s.down.has(k), touched: false, value: raw && s.down.has(k) ? 1 : 0}))}; });
  window.RIG = RIG; on.forEach((n) => RIG.plug(n));
}, [{stick: DEV.stick, throttle: DEV.throttle, pedals: DEV.pedals}, plugged]);
