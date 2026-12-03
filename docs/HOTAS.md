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
| Right, left toe brake | pedals 0, 1 | **did not move** | 1.00 | none |
| Hats | stick 9, throttle 9 | not pressed | 3.286 | |

What the probe showed that a layout sheet does not:
- The pedals sat at -0.44 with ±0.1 of noise for 165 s, until they were first moved. While moving they jump to -1, 0 and 1 for a moment. At rest after that they are clean. So: smooth the pedals, and ignore them until they have been near the middle once.
- The throttle reports 0 on every axis in its first reading, which would be a collective of 50%. So: an axis counts only after it has reported something else.
- 9 of the throttle's switches are already on when the page opens (6, 13, 15, 16, 19, 21, 23, 24, 26). So: only a new press counts.

Not from the probe:
- Toe brakes: no movement arrived. Layout from Thrustmaster's TARGET files (X right, Y left); pressed is taken to be -1, as TFRP owners report. **Unverified on ED's pedals.**
- No button was pressed either. Button numbers are from Thrustmaster's TARGET files (`defines.tmh`); the 9 switches above match them.
- Forward on the stick is taken to be -1, the normal joystick direction. Each control has an Invert button.

## 3. Feel

`node sims/tests/feel.mjs`: a simulated pilot (sees 0.2 s late, hand takes 0.12 s, trembles) hovers for 90 s in Raw through the real input code.

| Cyclic curve, dead zone | Hand trembles 1% | 2% | 4% | 8% |
|---|---|---|---|---|
| 0%, 1% | 1.3°/s | 2.2 | 4.2 | 7.6 |
| 35%, 1% | 1.6°/s | 1.7 | 3.6 | 5.3 |
| 50%, 1% | 1.6°/s | 1.6 | 3.2 | 4.4 |
| 35%, 6% | 2.0°/s | | | |

(roll and pitch rate, lower is calmer)

- A wide dead zone is worse than a small one: the hand has to jump across it. Warthog stick: 1%, other sticks 3%.
- Cyclic curve 40%: calmer with a rough hand, nearly the same with a steady one. Full stick is still full control.
- Pedals: dead zone 5%, curve 20%, and the middle value of the last 0.12 s. With ED's recorded ±0.1 of noise the nose moves at about 1°/s.
- Collective: the lever's position, with a 30% curve so the middle of the travel, where it hovers, is finer.
