# python sims/tests/wear.py <still.png> : skin wear against the reference photo, as luminance contrast at four scales on matching hull patches.
import json, sys
import numpy as np
from PIL import Image
from scipy import ndimage as nd
# (x0, y0, x1, y1) in pixels: cheek side, hull side above it, nacelle, nose top. The photo's crop is scaled so the aircraft is the same size.
PHOTO = {'cheek': (490, 570, 590, 635), 'cheek aft': (698, 600, 748, 690), 'hull': (604, 262, 676, 330), 'nacelle': (850, 360, 910, 450)}
STILL = {'cheek': (655, 640, 755, 705), 'cheek aft': (868, 590, 918, 680), 'hull': (800, 385, 872, 453), 'nacelle': (1028, 430, 1088, 500)}
def lum(im): return np.asarray(im.convert('RGB')).astype(float) @ np.array([0.2126, 0.7152, 0.0722])
def tint(im, b): c = np.asarray(im)[b[1]:b[3], b[0]:b[2]].reshape(-1, 3).mean(0); return [round(float(c[0] / c[1]), 3), round(float(c[2] / c[1]), 3)]
def stats(L, b):
    p = L[b[1]:b[3], b[0]:b[2]]; m = p.mean(); o = {'mean': round(float(m), 1)}; prev = p
    for n, s in (('fine', 1.0), ('small', 3.0), ('medium', 9.0), ('large', 27.0)):
        g = nd.gaussian_filter(p, s, mode='nearest'); o[n] = round(float((prev - g).std() / m * 100), 1); prev = g
    return o
ph = Image.open('ref/ah64longbow.jpg').convert('RGB').crop((0, 430, 1638, 1530)).resize((1340, 900), Image.LANCZOS)
st = Image.open(sys.argv[1]).convert('RGB'); A, B = lum(ph), lum(st)
R = {k: {'photo': stats(A, PHOTO[k]), 'still': stats(B, STILL[k])} for k in PHOTO}
for k, v in R.items(): print(f"{k:10}", 'photo', v['photo'], '\n           still', v['still'])
av = lambda w, s: sum(R[k][w][s] for k in R) / len(R)
print('red/green, blue/green: photo', np.mean([tint(ph, PHOTO[k]) for k in R], 0).round(3), 'still', np.mean([tint(st, STILL[k]) for k in R], 0).round(3))
print(json.dumps({s: [round(av('photo', s), 1), round(av('still', s), 1)] for s in ('mean', 'fine', 'small', 'medium', 'large')}))
