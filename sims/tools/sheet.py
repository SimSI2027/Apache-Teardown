# python sims/tools/sheet.py out.jpg columns tile-height pictures... : a labelled contact sheet
import sys, os
from PIL import Image, ImageDraw
out, n, h, *fs = sys.argv[1:]; n, h = int(n), int(h); T = []
for f in fs:
    i = Image.open(f).convert('RGB'); i = i.resize((max(1, round(i.width * h / i.height)), h), Image.LANCZOS); c = Image.new('RGB', (i.width + 6, h + 18), 'white'); c.paste(i, (3, 16)); ImageDraw.Draw(c).text((4, 2), os.path.basename(f), fill='black'); T.append(c)
R = [T[i:i + n] for i in range(0, len(T), n)]; s = Image.new('RGB', (max(sum(c.width for c in r) for r in R), (h + 18) * len(R)), 'white')
for j, r in enumerate(R):
    x = 0
    for c in r: s.paste(c, (x, j * (h + 18))); x += c.width
s.save(out, quality=88)
