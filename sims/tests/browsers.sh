#!/bin/sh
# sh sims/tests/browsers.sh [tests...] : the page tests in Playwright's Chromium, Firefox and WebKit (the engine behind Safari), on the integrated GPU. Logs in review/log/. BROWSERS="webkit" picks one. URL=https://... tests that page instead
mkdir -p review/log; bad=0
for b in ${BROWSERS:-chromium firefox webkit}; do
  for t in ${@:-arrival smoke care fly hotas callouts sound ground challenge}; do
    log=review/log/$b-$t.txt
    BROWSER=$b node sims/tests/$t.mjs $URL > $log 2>&1 && r=ok || { r=FAIL; bad=1; }
    echo "$r $b $t ($(grep -c '^ok' $log) checks ok; $(grep -m1 -o '^gpu.*' $log | cut -c1-90))"; grep -E '^FAIL|Error' $log | head -8 | cut -c1-300
  done
done
exit $bad
