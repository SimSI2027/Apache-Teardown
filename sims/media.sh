#!/bin/sh
# sh sims/media.sh [names] : renders everything the README and the release use, on the high-performance GPU.
# stills: media/hero.jpg and media/card.jpg. Videos: out/apache-{film,short,fly}.mp4, 1920x1080 made from a 4K capture.
set -e
HERO='"cam":{"t":[5.0,2.45,0.1],"az":34,"el":2.2,"d":10.9,"fov":37}'
CARD='"cam":{"t":[6.4,2.25,0.1],"az":40,"el":5,"d":12.5,"fov":37}'
PH='"ph":{"rotor":1.43,"tail":0.5}'
Q="-map_metadata -1 -map_metadata:s:v -1 -map_metadata:s:a -1 -fflags +bitexact -flags:v +bitexact -flags:a +bitexact -empty_hdlr_name 1 -movflags +faststart"
for n in ${*:-stills film short fly}; do
  if [ "$n" = stills ]; then
    node sims/build.mjs apache-lab
    DPR=2 node sims/tests/shot.mjs out/hero.png "{\"v\":{\"s\":0.6,$PH},$HERO}"
    SIZE=1200x630 DPR=2 node sims/tests/shot.mjs out/card.png "{\"v\":{\"s\":0.9,\"cut\":1,$PH},$CARD}"
    python -c "
from PIL import Image
for n, z in (('hero', (1600, 900)), ('card', (1200, 630))):
    Image.open(f'out/{n}.png').convert('RGB').resize(z, Image.LANCZOS).save(f'media/{n}.jpg', quality=90, subsampling=0, optimize=True)"
    continue
  fi
  node sims/build.mjs apache-$n
  rm -f out/$n-4k.mp4
  node sims/capture.mjs apache-$n --size 1600x900 --dpr 2.4 --out out/$n-4k.mp4 2>&1 | tr '\r' '\n' | tail -2
  # the Fly clip sounds like Fly mode: the aircraft itself, from the same flight
  if [ "$n" = fly ]; then node sims/tools/flysound.mjs out/fly-score.wav; else TL=../apache-$n/timeline.json OUT=out/$n-score.wav python run_sfx.py sims/apache-shared/score.py; fi
  ffmpeg -v error -y -i out/$n-4k.mp4 -i out/$n-score.wav -map 0:v -map 1:a -vf "scale=1920:1080:flags=lanczos+accurate_rnd+full_chroma_int:out_color_matrix=bt709:out_range=tv,setparams=color_primaries=bt709:color_trc=bt709:colorspace=bt709" -c:v libx264 -preset slow -crf 16 -pix_fmt yuv420p -c:a aac -b:a 256k -shortest $Q out/$n-tmp.mp4
  # a second pass drops the encoder's own name from the stream
  ffmpeg -v error -y -i out/$n-tmp.mp4 -map 0 -c copy -bsf:v filter_units=remove_types=6 $Q out/apache-$n.mp4; rm out/$n-tmp.mp4
done
