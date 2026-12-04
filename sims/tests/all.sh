#!/bin/sh
# sh sims/tests/all.sh [tests...] : every page test against the local build, on the integrated GPU. One line per test, the failures under it; full logs in review/log/. URL=https://... tests that page instead
mkdir -p review/log; bad=0
for t in ${@:-model.test flight.test gear.test linkage.test arrival smoke care fly hotas callouts sound ground challenge layout clear}; do
  case $t in *.test) u=;; *) u=$URL;; esac; node sims/tests/$t.mjs $u > review/log/$t.txt 2>&1 && r=ok || { r=FAIL; bad=1; }
  echo "$r $t ($(grep -c '^ok' review/log/$t.txt) checks ok; $(grep -m1 -o 'AMD Radeon[^(]*\|SwiftShader\|no WebGL' review/log/$t.txt))"; grep -E 'FAIL|Error' review/log/$t.txt | head -12 | cut -c1-400
done
exit $bad
