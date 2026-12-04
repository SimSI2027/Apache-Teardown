#!/bin/sh
# sh sims/tests/live.sh : build the page, push it, wait for GitHub Pages to serve that exact file, then run every page test against the live URL.
set -e
U=https://simsi2027.github.io/Apache-Teardown/
git push -q
until [ "$(curl -s "$U?$(date +%s)" | tr -d '\r' | sha1sum)" = "$(git show HEAD:index.html | tr -d '\r' | sha1sum)" ]; do sleep 5; done
echo "live page matches $(git rev-parse --short HEAD)"
for t in arrival smoke fly hotas callouts sound ground challenge; do echo "=== $t"; node sims/tests/$t.mjs "$U"; done
