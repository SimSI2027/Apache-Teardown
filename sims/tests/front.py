# IoU of the model's front silhouette against the colour-traced photo (ref/front_longlens_mask.png). Grey both, orange model only, blue photo only.
import json, sys
import numpy as np
from PIL import Image
d = sys.argv[1]
m = np.asarray(Image.open(f'{d}/front_photo.png').convert('RGB')).astype(int).max(2) > 60
t = np.asarray(Image.open('ref/front_longlens_mask.png')) > 127
ph = np.asarray(Image.open('ref/web/front_longlens.jpg').convert('RGB').crop((350, 50, 1700, 1330))).astype(float)
o = ph * 0.45 + 140
o[m & t] = ph[m & t]; o[m & ~t] = (255, 90, 31); o[~m & t] = (40, 90, 220)
Image.fromarray(o.clip(0, 255).astype(np.uint8)).save(f'{d}/front_photo_diff.png')
print(json.dumps({'iou_front_photo': float((m & t).sum() / (m | t).sum())}))
