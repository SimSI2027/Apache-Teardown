// The panel where the visitor sets up joysticks, throttles and pedals. It only reads and writes hotas.js.
import {BTN, FN} from './hotas.js';
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
export const PANEL = `<section id="setup" role="dialog" aria-labelledby="su-h" hidden><header><h2 id="su-h">Controls setup</h2><button id="su-close">Close</button></header>
 <p id="su-msg" role="status"></p><div id="su-body"></div><footer><button id="su-reset">Reset to defaults</button><span>Saved in this browser.</span></footer></section>`;
const HELP = 'Press Bind, then move the control you want. Calibrate if a control does not reach its ends or its middle.';

export function makeSetup({$, io, onInput, onOpen}) {
  const el = $('#setup'); const body = $('#su-body'); let open = false; let rev = -1; let bars = [];
  const msg = (t, hot) => { $('#su-msg').textContent = t; $('#su-msg').classList.toggle('hot', !!hot); };
  const where = (s, hat) => { const x = s && io.devs.get(s.d); return x ? `${x.name}, ${hat ? 'hat' : s.a !== undefined ? `axis ${s.a}` : `button ${s.i + 1}`}` : 'Not bound'; };
  const uses = (d, a) => Object.keys(FN).filter((k) => { const s = io.source(k); return s && s.d === d && s.a === a; }).map((k) => FN[k].name).join(', ');
  const live = (x) => x.raw.map((v, i) => i).filter((i) => x.live[i] && Math.abs(x.raw[i]) < 1.02);
  function build() {
    const w = io.waiting?.k; const c = io.calibrating?.k; const focus = document.activeElement?.dataset?.f;
    body.innerHTML = `${[...io.devs].map(([d, x]) => `<div class="dev"><h3>${esc(x.name)}</h3>${live(x).map((i) => `<div class="ax"><span>Axis ${i}</span><i class="bar" data-d="${esc(d)}" data-a="${i}"><b></b></i><em>${uses(d, i)}</em></div>`).join('')}${x.down.length ? `<p class="btns" data-d="${esc(d)}"></p>` : ''}</div>`).join('') || '<p>No device yet. Plug one in and press any of its buttons.</p>'}
     <h3>Controls</h3>${Object.entries(FN).map(([k, f]) => { const s = io.source(k); const t = io.tune(k); return `<div class="fn${w === k || c === k ? ' on' : ''}"><strong>${f.name}</strong><em>${esc(where(s))}</em><i class="bar${f.kind === 'end' ? ' end' : ''}" data-k="${k}"><b></b></i>
      <div class="do"><button data-f="bind:${k}">${w === k ? 'Cancel' : 'Bind'}</button><button data-f="inv:${k}" aria-pressed="${t.inv}"${s ? '' : ' disabled'}>Invert</button><button data-f="cal:${k}"${s ? '' : ' disabled'}>${c === k ? 'Done' : 'Calibrate'}</button></div>
      <label>Dead zone <output>${Math.round(t.dz * 100)}%</output><input type="range" min="0" max="0.3" step="0.01" value="${t.dz}" data-f="dz:${k}"${s ? '' : ' disabled'}></label><label>Curve <output>${Math.round(t.curve * 100)}%</output><input type="range" min="0" max="0.9" step="0.05" value="${t.curve}" data-f="curve:${k}"${s ? '' : ' disabled'}></label></div>`; }).join('')}
     <h3>Buttons</h3>${Object.entries(BTN).map(([k, n]) => `<div class="fn bt${w === k ? ' on' : ''}"><strong>${n}</strong><em>${esc(where(io.button(k), k === 'look'))}</em><div class="do"><button data-f="bind:${k}">${w === k ? 'Cancel' : 'Bind'}</button></div></div>`).join('')}`;
    if (focus) body.querySelector(`[data-f="${focus}"]`)?.focus({preventScroll: true});
    bars = [...body.querySelectorAll('.bar')].map((e) => ({e, b: e.firstChild, d: e.dataset.d, a: Number(e.dataset.a), k: e.dataset.k})); rev = io.rev; build.seen = seen();
  }
  const seen = () => [...io.devs.values()].map((x) => live(x).length).join();
  body.addEventListener('click', (e) => {
    const f = e.target.closest('button')?.dataset.f; if (!f) return; const [what, k] = f.split(':'); const name = FN[k]?.name || BTN[k];
    if (what === 'inv') io.set(k, {inv: !io.tune(k).inv});
    else if (what === 'bind') {
      if (io.waiting?.k === k) { io.stop(); msg(HELP); } else { io.listen(k, (t) => { msg(t || `${name} is set.`); }); msg(k === 'look' ? 'Push the hat in any direction now.' : BTN[k] ? `Press the button for ${name} now.` : `Move the control for ${name} now, all the way.`, true); }
    } else if (what === 'cal') {
      if (io.calibrating?.k === k) msg(io.calibrated() ? `${name} is calibrated.` : 'That was not a full movement. Nothing was changed.'); else if (io.calibrate(k)) msg(FN[k].kind === 'mid' ? 'Move it fully both ways, let go, then press Done.' : 'Move it fully both ways, then press Done.', true);
    }
    build();
  });
  body.addEventListener('input', (e) => { const [what, k] = (e.target.dataset.f || '').split(':'); if (!k) return; e.target.previousElementSibling.textContent = `${Math.round(e.target.value * 100)}%`; io.set(k, {[what]: Number(e.target.value)}); rev = io.rev; });
  const show = (on) => { if (on === open) return; open = on; el.hidden = !on; if (on) { onOpen(); msg(HELP); build(); $('#su-close').focus(); } else { io.stop(); $('#help').focus({preventScroll: true}); } };
  $('#su-open').addEventListener('click', () => show(true)); $('#su-close').addEventListener('click', () => show(false));
  $('#su-reset').addEventListener('click', () => { io.defaults(); msg('All controls are back to their defaults.'); build(); });
  el.addEventListener('pointerdown', onInput);
  return {
    get open() { return open; }, show,
    /** True when the key belongs to the panel: Esc closes it, and the sliders keep their own arrow keys. */
    key(e) { if (!open) return false;
      // Tab stays inside the panel
      if (e.key === 'Tab') { const f = [...el.querySelectorAll('button, input')].filter((x) => !x.disabled); const i = f.indexOf(document.activeElement); if (i < 0 || (e.shiftKey ? i === 0 : i === f.length - 1)) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); } return true; }
      if (e.key === 'Escape') { if (io.waiting || io.calibrating) { io.stop(); msg(HELP); build(); } else show(false); return true; } return el.contains(e.target) && !['e', 'q', 'r', 'c', 'h', 'w', 'a', 's', 'd'].includes(e.key.toLowerCase()); },
    draw() {
      if (rev !== io.rev || build.seen !== seen()) build();
      for (const q of bars) { const v = q.k ? (io.val(q.k)?.ok ? io.val(q.k).out : 0) : ((io.devs.get(q.d)?.raw[q.a] ?? 0)); q.b.style.setProperty('--p', q.k && FN[q.k].kind === 'end' ? v : (v + 1) / 2); }
      for (const p of body.querySelectorAll('.btns')) { const on = (io.devs.get(p.dataset.d)?.down || []).flatMap((b, i) => (b ? [i + 1] : [])); const t = on.length ? `On: ${on.join(', ')}` : ''; if (p.textContent !== t) p.textContent = t; }
    },
  };
}
