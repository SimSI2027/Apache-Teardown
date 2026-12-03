# python sims/tests/wear.py <still.png> : skin wear against the reference photo, as luminance contrast at four scales on matching hull patches.
import json, sys
import numpy as np
from PIL import Image
from scipy import ndimage as nd
# (x0, y0, x1, y1) in pixels: cheek side, hull side above it, nacelle, nose top. The photo's crop is scaled so the aircraft is the same size.
PHOTO = {'cheek': (470, 560, 640, 655), 'hull': (600, 280, 660, 420), 'nacelle': (850, 330, 935, 440), 'cheek aft': (700, 560, 840, 680)}
STILL = {'cheek': (560, 660, 730, 755), 'hull': (800, 400, 860, 540), 'nacelle': (1010, 420, 1095, 500), 'cheek aft': (770, 590, 910, 710)}
def lum(im): return np.asarray(im.convert('RGB')).astype(float) @ np.array([0.2126, 0.7152, 0.0722])
def stats(L, b):
    p = L[b[1]:b[3], b[0]:b[2]]; m = p.mean(); o = {'mean': round(float(m), 1)}; prev = p
    for n, s in (('fine', 1.0), ('small', 3.0), ('medium', 9.0), ('large', 27.0)):
        g = nd.gaussian_filter(p, s, mode='nearest'); o[n] = round(float((prev - g).std() / m * 100), 1); prev = g
    return o
ph = Image.open('ref/ah64longbow.jpg').convert('RGB').crop((0, 430, 1638, 1530)).resize((1340, 900), Image.LANCZOS)
A, B = lum(ph), lum(Image.open(sys.argv[1]).convert('RGB'))
R = {k: {'photo': stats(A, PHOTO[k]), 'still': stats(B, STILL[k])} for k in PHOTO}
for k, v in R.items(): print(f"{k:10}", 'photo', v['photo'], '\n           still', v['still'])
av = lambda w, s: sum(R[k][w][s] for k in R) / len(R)
print(json.dumps({s: [round(av('photo', s), 1), round(av('still', s), 1)] for s in ('mean', 'fine', 'small', 'medium', 'large')}))
