// Counts the private search terms (one per line in .privacy-terms, never printed) in the tracked files, every blob and every commit of the history.
//   node sims/tests/privacy.mjs [repo folder]
import fs from 'node:fs';
import {execFileSync, spawnSync} from 'node:child_process';

const dir = process.argv[2] || '.';
if (!fs.existsSync('.privacy-terms')) { console.log('no .privacy-terms here: nothing to check'); process.exit(0); }
const terms = fs.readFileSync('.privacy-terms', 'utf8').split(/\r?\n/).filter(Boolean).map((s) => s.toLowerCase());
const git = (...a) => execFileSync('git', ['-C', dir, ...a], {maxBuffer: 2 ** 30});
// every object git can reach or still holds: blobs, trees (file names), commits and tags
const ids = git('cat-file', '--batch-all-objects', '--batch-check=%(objectname) %(objecttype)').toString().trim().split('\n').map((l) => l.split(' ')[0]);
const all = spawnSync('git', ['-C', dir, 'cat-file', '--batch'], {input: ids.join('\n') + '\n', maxBuffer: 2 ** 31 - 1}).stdout.toString('latin1').toLowerCase();
const log = git('log', '--all', '-p', '--text', '--format=fuller').toString('latin1').toLowerCase();
const now = fs.existsSync(dir + '/README.md') ? git('ls-files', '-z').toString().split('\0').filter(Boolean).map((f) => f + fs.readFileSync(dir + '/' + f, 'latin1')).join('\n').toLowerCase() : '';
let bad = 0;
terms.forEach((t, i) => {
  const n = [now, log, all].map((s) => s.split(t).length - 1); bad += n[0] + n[1] + n[2];
  console.log(`term ${i + 1}: tracked files ${n[0]}, git log -p ${n[1]}, all objects ${n[2]}`);
});
console.log(bad ? `FAIL: ${bad} hits` : `ok: 0 hits for ${terms.length} terms, ${ids.length} objects`);
process.exit(bad ? 1 : 0);
