# HOTAS log

## 1. Devices Windows reports (2026-12-03)

| Device | Name in Windows | VID | PID |
|---|---|---|---|
| Stick | Joystick - HOTAS Warthog | 044F | 0402 |
| Throttle | Throttle - HOTAS Warthog | 044F | 0404 |
| Pedals | T-Rudder | 044F | B679 |

- Three separate devices: T.A.R.G.E.T is not combining them (its virtual device would be 044F:FFFF).
- The Warthog stick has no twist axis, and the T-Rudder has no buttons.

## 2. Probe with ED, live page, Edge, 2026-12-03

Renderer: `ANGLE (AMD, AMD Radeon(TM) Graphics (0x0000164E) Direct3D11 vs_5_0 ps_5_0, D3D11)`. ED ended it with Done after 189 s. Recording: `sims/tests/hotas-devices.json`.

| Id string | Axes | Buttons |
|---|---|---|
| `Joystick - HOTAS Warthog (Vendor: 044f Product: 0402)` | 10 | 19 |
| `Throttle - HOTAS Warthog (Vendor: 044f Product: 0404)` | 10 | 32 |
| `T-Rudder (Vendor: 044f Product: b679)` | 3 | 0 |
| `Jabra SPEAK 410 USB (Vendor: 0b0e Product: 0410)` | 0 | 7, a speakerphone: ignored |

| Control | Axis | Range seen | At rest | Noise at rest |
|---|---|---|---|---|
| Stick left, right | stick 0 | -0.85 to 1.00 | -0.002 | under 0.001 |
| Stick forward, back | stick 1 | -0.87 to 1.00 | 0.000 | under 0.001 |
| Throttle lever, right | throttle 2 | 1.00 (back) to -1.00 (forward) | 1.00 | none |
| Throttle lever, left | throttle 5 | same, locked to the right one | 1.00 | none |
| Pedals | pedals 2 | -1.00 to 1.00 | -0.02 | 0.005 |
| Right, left toe brake | pedals 0, 1 | did not move in this probe, see section 2b | 1.00 | none |
| Hats | stick 9, throttle 9 | not pressed | 3.286 | |

What the probe showed that a layout sheet does not:
- The pedals sat at -0.44 with ±0.1 of noise for 165 s, until they were first moved. While moving they jump to -1, 0 and 1 for a moment. At rest after that they are clean. So: smooth the pedals, and ignore them until they have been near the middle once.
- The throttle reports 0 on every axis in its first reading, which would be a collective of 50%. So: an axis counts only after it has reported something else.
- 9 of the throttle's switches are already on when the page opens (6, 13, 15, 16, 19, 21, 23, 24, 26). So: only a new press counts.

## 2b. Guided check with ED, 2026-12-03

One control at a time, each held until it was recorded (`node sims/tools/guided.mjs`). Renderer: `ANGLE (AMD, AMD Radeon(TM) Graphics (0x0000164E) Direct3D11 vs_5_0 ps_5_0, D3D11)`.

| Control | Reported | At rest | Fully pressed | Default was | Now |
|---|---|---|---|---|---|
| Right pedal forward | pedals axis 2 | 0.03 | 1.00 | right turn | right turn, confirmed |
| Left pedal forward | pedals axis 2 | 0.02 | -0.98 | left turn | left turn, confirmed |
| Right toe brake | pedals axis 0 | 1.00 | -1.00 | right wheel brake, pressed = -1 | confirmed |
| Left toe brake | pedals axis 1 | 1.00 | -1.00 | left wheel brake, pressed = -1 | confirmed |
| LTB, left throttle lever | throttle button 14 (15 counted from 1) | off | on while held | engines on or off | confirmed |

- **No default had to change.** The toe brakes move the pedal axis by less than 0.09, inside what the dead zone and smoothing take out.
- The first answer for LTB was the pinky switch (13 off, 12 on), because the instruction was unclear. Asked again as "the button that springs back", it was 14.
- LTB is the only throttle button the page uses. The Warthog stick keeps its mapping: ED flew v1.4 with it and it feels fine.
- Other models (T.16000M, TWCS, Pendular Rudder, F/A-18 grip) are still untested layouts from Thrustmaster's files.

## 3. Feel

`node sims/tests/feel.mjs`: a simulated pilot (sees 0.2 s late, hand takes 0.12 s, trembles) hovers for 90 s through the real input code. Measured again after roll was matched to the flight data, with a pilot who has learnt the softer roll.

| Mode | Cyclic curve | Hand trembles 1% | 2% | 4% | 8% |
|---|---|---|---|---|---|
| Raw | 0% | 0.7°/s | 1.5 | 3.3 | 5.8 |
| Raw | **40%** | 0.5°/s | 0.9 | 2.0 | 4.3 |
| Raw | 60% | 0.4°/s | 0.7 | 1.4 | 3.0 |
| Damped | 0% | 0.4°/s | 0.9 | 2.0 | 4.4 |
| Damped | **40%** | 0.3°/s | 0.5 | 1.2 | 2.7 |

(roll and pitch rate, lower is calmer)

- Cyclic curve 40%, as before. 60% is calmer still, but the last third of the stick then does most of the work.
- Dead zone: 1% on the Warthog stick, 3% on others. A wider one gains little and the stick feels loose.
- Damped wants a firmer stick than Raw and is the calmer of the two.
- Keyboard: a held key pushes the stick further in pitch than in roll (Raw 65% and 35%, Damped 80% and 45%), because the Apache rolls about three times as fast as it pitches.
- **Trim:** stick button 7 (index 6), T or the Trim button makes the stick's current position its middle. Press it again in the middle to clear it.
- Pedals: dead zone 5%, curve 20%, and the middle value of the last 0.12 s. With ED's recorded ±0.1 of noise the nose moves at about 1°/s.
- Collective: the lever's position, with a 30% curve so the middle of the travel, where it hovers, is finer.
