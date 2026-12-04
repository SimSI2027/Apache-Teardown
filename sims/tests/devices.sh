#!/bin/sh
# sh sims/tests/devices.sh [tests...] : the tests as an iPhone, an iPad and an Android phone, upright and sideways, each in its own browser engine. Logs in review/log/. URL=https://... tests that page instead
mkdir -p review/log; bad=0
for d in "webkit:iPhone 15" "webkit:iPhone 15 landscape" "webkit:iPad (gen 11)" "webkit:iPad (gen 11) landscape" "chromium:Pixel 7" "chromium:Pixel 7 landscape"; do
  for t in ${@:-layout}; do
    log="review/log/$(echo "${d#*:}-$t" | tr -d '()' | tr ' ' '-').txt"
    BROWSER=${d%%:*} DEVICE="${d#*:}" node sims/tests/$t.mjs $URL > "$log" 2>&1 && r=ok || { r=FAIL; bad=1; }
    echo "$r ${d#*:} $t ($(grep -c '^ok' "$log") checks ok; $(grep -m1 -o 'gpu (test[^)]*)[^(]*([^(]*' "$log" | cut -c1-90))"; grep -E '^FAIL|Error' "$log" | head -12 | cut -c1-400
  done
done
exit $bad
