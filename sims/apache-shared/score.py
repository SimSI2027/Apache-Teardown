"""Score for the Apache film and short: cutaway's wasp score (D minor, 96 bpm) with one set of accents per part.
Every time comes from the entry's timeline.json; the offsets inside an act are film.js's (open 0.3-1.35 s, home 1.95-2.4 s,
explode out 0.2-1.8 s and home 0-1.0 s, the departure 1.0 s after its beat).

    TL=../apache-film/timeline.json OUT=out/film-score.wav python run_sfx.py sims/apache-shared/score.py
"""

import os

from sfx.score_kit import airy, bed, chords, hz  # noqa: E402
from sfx.synth import blip, click, envelope, pad  # noqa: E402

TIMELINE = os.environ.get("TL", "../apache-film/timeline.json")
OUT = os.environ.get("OUT", "out/apache-score.wav")
TARGET_LUFS = -14.0
SEED = 64

CHORDS = chords("Dm9:D3 F3 A3 C4 E4/D2", "Bbmaj7:Bb2 D3 F3 A3/Bb1", "Gm9:G2 Bb2 D3 F3 A3/G1", "A7sus:A2 D3 E3 G3/A1")
MOTIF = [(0.5, hz("A5")), (1.5, hz("F5")), (2.5, hz("E5"))]


def score(mix, tl):
    dur = tl["duration"]
    left, right, low, drums = bed(dur, 96, CHORDS, MOTIF, motif_voice="blip", kicks=(0, 2.5), snares=(1, 3), hats=8, swing=0.08, keys_vel=0.75, keys_lp=3800)
    mix.put_stereo(0, left, right, 0.13)
    mix.put(0, low, 0.13)
    mix.put(0, drums, 0.05)
    bar = 4 * 60 / 96
    changes = [(0.12 + b * bar, [f for f in CHORDS[b % len(CHORDS)][0][:4]]) for b in range(int(dur / bar) + 1)]
    pl, pr = pad(dur, changes, volume=envelope([(0, 0), (1.0, 1), (dur - 1.6, 1), (dur, 0)]), detune=0.8, tremolo=0.18, xfade=0.5)
    mix.put_stereo(0, pl, pr, 0.07)
    # the opening: one long air
    mix.put(0.0, airy(2.4, 500, 1500, 0.6), 0.024, pan=-0.3)
    for e in tl["script"]:
        t, act = e["t"], e["act"]
        mix.put(t, click(2400, 0.025), 0.055, pan=0.45)
        if act in ("nose", "engines"):
            for i, dt in enumerate((0.38, 0.6, 0.82, 1.04)):
                mix.put(t + dt, click(3200 - 200 * i, 0.018), 0.035, pan=0.2)
            mix.put(t + 2.4, click(2000, 0.03), 0.05)
        elif act == "head":
            mix.put(t + 0.3, airy(1.0, 500, 1800, 0.6), 0.025, pan=-0.2)
            mix.put(t + 2.4, click(1800, 0.03), 0.06, pan=-0.2)
        elif act == "drive":
            for i, dt in enumerate((0.38, 0.6, 0.82, 1.04)):
                mix.put(t + dt, blip(hz("D6") * 2 ** (i / 6), 0.18, 0.06), 0.02, pan=0.1)
            mix.put(t + 2.4, click(2100, 0.03), 0.05)
        elif act == "tail":
            mix.put(t + 0.3, airy(1.0, 500, 1600, 0.6), 0.024, pan=0.2)
            mix.put(t + 2.15, click(2100, 0.03), 0.05)
        elif act == "exploded":
            mix.put(t + 0.2, airy(1.4, 500, 2600, 0.7), 0.032, pan=-0.15)
            mix.put(t + 0.25, blip(hz("D6"), 0.3, 0.1), 0.025)
        elif act == "assemble":
            mix.put(t, airy(1.0, 2200, 600, 0.5), 0.02, pan=0.15)
            for i, dt in enumerate((0.6, 0.8, 1.0)):
                mix.put(t + dt, click(2000 + 300 * i, 0.03), 0.05, pan=-0.3 + 0.3 * i)
        elif act == "start":
            mix.put(t, airy(2.2, 300, 1500, 0.7), 0.028, pan=0.1)
        elif act == "lift":
            mix.put(t + 1.6, airy(1.6, 400, 2000, 0.7), 0.032, pan=-0.1)
        elif act == "hover":
            mix.put(t + 0.2, airy(1.2, 600, 1600, 0.5), 0.022, pan=0.3)
        elif act == "turn":
            mix.put(t, airy(2.4, 500, 1900, 0.6), 0.026, pan=-0.3)
            mix.put(t + 0.3, blip(hz("D6"), 0.3, 0.1), 0.02)
        elif act == "hero":
            mix.put(t + 1.0, airy(min(2.0, dur - t - 1.02), 400, 2200, 0.7), 0.032, pan=-0.4)
