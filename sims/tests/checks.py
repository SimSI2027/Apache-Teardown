# The measured checks (CLAUDE.md): silhouettes against the traced 3-view, mechanism share. Called by checks.mjs.
import json, sys
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd
d = sys.argv[1]
PX = 100
tr = json.load(open('ref/threeview_trace.json'))
res = {}
def mask(img):
    a = np.asarray(Image.open(img).convert('RGB')).astype(int)
    return a.max(2) > 60
def trace(polys, c, size):
    im = Image.new('L', size)
    dr = ImageDraw.Draw(im)
    for p in polys:
        dr.polygon([((x - c[0]) * PX + size[0] / 2, size[1] / 2 - (y - c[1]) * PX) for x, y in p], fill=255)
    return np.asarray(im) > 0
def region(size, c, boxes):
    m = np.ones((size[1], size[0]), bool)
    for x0, x1, y0, y1 in boxes:
        m[max(0, int(size[1] / 2 - (y1 - c[1]) * PX)):int(size[1] / 2 - (y0 - c[1]) * PX), max(0, int((x0 - c[0]) * PX + size[0] / 2)):int((x1 - c[0]) * PX + size[0] / 2)] = False
    return m
# The AH-64A drawing is used for the side view only; front.mjs checks the front against the AH-64D photo.
# Masked out: the radome. Stores and rotor blades are left out of both sides, not masked.
for name, key, c, boxes in [('side', 'side', (7.5, 2.2), [(3, 7, 3.95, 6)])]:
    m = mask(f"{d}/{key.split('_')[0]}.png")
    size = (m.shape[1], m.shape[0])
    t = trace(tr[key], c, size)
    k = region(size, c, boxes)
    m, t = m & k, t & k
    res['iou_' + name] = float((m & t).sum() / (m | t).sum())
    o = np.zeros((size[1], size[0], 3), np.uint8) + 255
    o[m & t] = (170, 175, 170); o[m & ~t] = (255, 90, 31); o[~m & t] = (40, 90, 220)
    Image.fromarray(o).save(f'{d}/{name}_diff.png')
a = np.asarray(Image.open(f'{d}/id.png').convert('RGB')).astype(int)
inn = (a[..., 0] > 120) & (a[..., 2] < 120)
out = (a[..., 2] > 120) & (a[..., 0] < 120)
al = inn | out
ys, xs = np.where(al)
box = (xs.max() - xs.min() + 1) * (ys.max() - ys.min() + 1)
res['mech_bbox'] = float(inn.sum() / box)
res['mech_sil'] = float(inn.sum() / al.sum())
print(json.dumps(res))
