#!/bin/sh
# sh sims/tests/round.sh <n> : one still-loop round (stills, stack, 900 px thumbnail, measured checks) into review/round<n>/
R=review/round$1; mkdir -p $R
CAM='"cam":{"t":[4.5,2.45,0.1],"az":27,"el":0.5,"d":9.9,"fov":34}'
PH='"ph":{"rotor":1.43,"tail":0.5}'
node sims/tests/shot.mjs $R/still.png "{\"v\":{\"s\":0.6,$PH},$CAM};;{\"v\":{\"s\":0.9,\"cut\":1,$PH},$CAM};;{\"v\":{\"s\":0.9,\"cut\":1,$PH},\"cam\":{\"t\":[6.6,2.2,0],\"az\":56,\"el\":24,\"d\":17.5,\"fov\":34}}" 2>&1 | grep -a "Error" 
node sims/tests/checks.mjs review/tmp/c0 > $R/checks.json
python - $R <<'P'
import sys
from PIL import Image
R=sys.argv[1]; H=900
ph=Image.open('ref/ah64longbow.jpg').convert('RGB').crop((0,430,1638,1530)); cu=Image.open('ref/ah64longbow_cutaway.jpg').convert('RGB')
L=[ph,cu,Image.open(R+'/still_0.png').convert('RGB'),Image.open(R+'/still_2.png').convert('RGB')]
L=[i.resize((int(i.width*H/i.height),H)) for i in L]
top=L[0].width+L[1].width; bot=L[2].width+L[3].width; W=max(top,bot)
s=Image.new('RGB',(W,2*H),'white'); s.paste(L[0],(0,0)); s.paste(L[1],(L[0].width,0)); s.paste(L[2],(0,H)); s.paste(L[3],(L[2].width,H))
s.save(R+'/stack.jpg',quality=88); s.resize((900,int(900*s.height/s.width))).save(R+'/thumb.jpg',quality=90)
s.resize((2000,int(2000*s.height/s.width))).save(R+'/stack_view.jpg',quality=88)
P
tail -9 $R/checks.json
