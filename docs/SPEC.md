# SPEC: AH-64D Apache Longbow

**Source rule (ED):** only openly published sources are cited (NASA and Army research reports cleared for public release,
GE, Boeing, government fact sheets, the Vertical Flight Society). Army manuals are never cited or linked in this repo.
A number with no open source is marked **approx.**

Units: metres and degrees in the model. Source tags are listed at the end. **CALC** means worked out here from sourced numbers.

## 1. Proportions

L = overall length, rotors turning = 17.73 m [MINDEF].

| Check | Size | Share of L | Source |
|---|---|---|---|
| Fuselage length | 48.2 ft (14.7 m) | **0.829** | [BOEING] |
| Nose to fin trailing edge | 14.96 m | 0.844 | [VP-A] |
| Main rotor diameter | 14.63 m | **0.825** | [MINDEF] |
| Mast height: rotor plane above ground | 3.6 m | **0.203** | approx. |
| Fuselage height: canopy top above ground | 2.8 m | **0.158** | approx. |
| Wingspan | 5.23 m | **0.295** | [MINDEF] |
| Tail rotor diameter | 2.79 m | **0.157** | [VP-D] |
| Nose to windscreen base (front cockpit) | 1.2 m | **0.070** | approx. |
| Top of radome above ground | 4.95 m | 0.279 | [MINDEF] |
| Wheelbase | 10.59 m | 0.597 | [VP-A] |
| Main wheel track | 2.03 m | 0.115 | [VP-A] |
| Body depth at the mast, spine to belly | 2.3 m | 0.128 | approx. |
| Nose to rotor axis | 4.9 m | 0.276 | approx. |
| Stabilator span | 3.4 m (11.17 ft) | 0.192 | [AEFA84] |
| Width over both nacelles | 2.8 m | 0.156 | approx. |
| Radome | 1.31 x 0.46 m | 0.074 | approx., off a photo |
| Top of tail rotor disc above ground | 4.3 m | 0.242 | approx. |

Bold lines are the 7 that CLAUDE.md checks to within 3%. Three of them are approx.

The local 3-view is an AH-64A. The silhouette check (IoU at least 0.90) masks out the radome and the cheek fairings;
both are matched to AH-64D photos instead. The radome is fitted and never spins.

## 2. The drivetrain, hand-checked

Speeds at 100% N_R.

| Stage | In rpm | Out rpm | Ratio | Source |
|---|---|---|---|---|
| Engine output (T700) | | 20,952 | | [NASA-ART]; GE design value 20,900 [BALLIN] |
| Nose gearbox, right angle | 20,952 | 9,841 | 2.129 | [NASA-ART] |
| Main transmission to rotor, 3 stages | 9,841 | 289 | 34.05 | [NASA-ART] |
| Main transmission to tail shaft | 9,841 | approx. 4,810 | 2.046 | CALC from [ARL] |
| Intermediate + tail gearbox together | approx. 4,810 | 1,403 | 3.428 | CALC from [ARL], [TR] |

```
20,952 / 2.129 / 34.05 = 289.0 rpm            rotor, as published
20,952 / 2.129 / 2.046 / 3.428 = 1,403 rpm    tail rotor, as published
tip speed = 2 pi x 289/60 x 24 ft     = 726.3 ft/s   published 727   [TM4201]  (0.1% off)
tail tip  = 2 pi x 1403/60 x 4.583 ft = 673.4 ft/s
at 101%:    tail 1,417 rpm = 680.1 ft/s              published 679.1 [VP-D]   (0.15% off)
```

The 727 is from a NASA scale model run at full-scale tip speed. The AH-64D page lists 292 and 1,417 rpm [VP-D], which is
101% of these speeds. An Army research test ran the tail shaft at its operating speed of 4,860 rpm [ARL]; 4,860 x 289/292
gives the 4,810 above. The page shows 100% N_R.

Inside the main transmission [NASA-ART]: two input pinions and spiral bevels; two helical pinions on one combining
gear; a sun with 6 planets. Rated 2,828 hp, 678 lb. The mesh frequencies (4,756 / 2,634 / 665 Hz) fix two counts:
29-tooth input pinion and 138-tooth ring (CALC). The rest have 16 possible answers; drawn as bevel 94, helical 52,
combining 141, sun 48, planets 45 (total 34.06, rotor 288.9 rpm). **approx.**, for looks only, never labelled on screen.

## 3. The model: one input, s from 0 to 1

`apache-shared/model.js`, no three.js inside. Every pose, panel and label calls `state(s)`.

| Output | Rule | Basis |
|---|---|---|
| N_R % | 0 to 100 over s 0 to 0.55, smooth, then held | Start-up curve is invented; the page labels it "simulation pacing" |
| All shaft speeds | N_R x the ratios above | sourced |
| Collective % | 0 to 63 over s 0.55 to 1 | hover trim, flight data, read off a plot [TM108863] |
| Blade pitch at 0.75 R | 9.1° x collective/63 | approx., CALC by blade element |
| Thrust coefficient C_T | solved from pitch: theta = 6 C_T/(0.0928 x 5.73) + 1.5 sqrt(C_T/2) | CALC |
| Engine power, total | C_Q = 1.16e-4 + 1.475 C_T^1.5/sqrt(2) | CALC, fitted to flight data [TM4201] |
| Hover power | 1,970 hp = 985 per engine, 70% of the transmission rating | CALC |
| Engine core speed | 44,700 rpm at 100% | [BALLIN], T700-700 design value |

Check points: at C_T 0.0064 the curve gives C_Q 0.65e-3, the flight line reads 0.65e-3. Hover C_T 0.0065 comes from
14,667 lb at sea level. The 1.16e-4 term assumes a blade drag coefficient of 0.010 (approx.).

**Time scale: 1/20**, printed on screen. At 60 fps:

| Part | Degrees per frame | Drawn as |
|---|---|---|
| Main rotor | 1.4 | blades |
| Tail rotor | 7.0 | blades |
| Tail drive shaft | 24 | shaft plus blur on the couplings |
| Nose gearbox output | 49 | blur |
| Engine output, engine core | 105, 224 | blur; the engine view switches to 1/1000 and prints it |

Rotor turns counterclockwise from above; tail rotor top blade moves aft [VP-A].

Real dimensions used for parts: rotor blade chord 21 in, tip swept 20°, twist -9° [VP-A]. Tail rotor
blade chord 0.83 ft, two pairs at 55°/125° [VP-A]. Engine 46 in long, 15.6 in nominal diameter, 456 lb, 1,800 shp [GE].

## 4. Parts tree

Big parts are separate groups with a named anchor. Small-part counts are build targets (total 259), not aircraft data (approx.).

| Subsystem (one button each) | Big parts | Small-part families |
|---|---|---|
| 1 Rotor head | hub, 4 pitch housings, 4 blades, static mast, drive shaft, swashplate, radome | pitch links 4, lead-lag links 4, dampers 8, strap packs 4, hub bolts 12, scissors 2, droop stops 4; actuators 3, bellcranks 6, control rods 10 (57) |
| 2 Main transmission | housing, combining gear, planetary, 2 input shafts, rotor brake | oil lines 8, filters 2, sumps 2, sensors 8, generators 2, hydraulic pumps 2, compressor 1, brake caliper 2, support struts 8 (35) |
| 3 Engines | 2 engines, 2 nose gearboxes, exhaust suppressors, cowls | per engine: tubes 10, harnesses 4, sensors 6, separator 1, mounts 3 (48) |
| 4 Tail drive | tail drive shafts, intermediate gearbox, spine fairing | couplings 8, hanger bearings 2, dampers 2, antiflail sleeves 2, sensors 8 (22) |
| 5 Tail rotor | tail gearbox, static mast, 2 teetering hubs, 4 blades | pitch links 4, spider 1, swashplate 1, servo 1, hub forks 2, straps 4 (13) |
| 6 Nose sensors | day/night turret, pilot's night sensor, gun (exterior only) | gimbal rings 2, motors 2, window frames 2, harnesses 4 (10) |
| 7 Cockpits | 2 armoured seats, 2 panels, blast screen, canopy | sticks 2, collectives 2, pedals 4, displays 4, harnesses 2, consoles 4, conduits 8, seat rails 4 (30) |
| 8 Fuel and avionics | 2 fuel cells, cheek bays, aft bay, APU | boxes 16, looms 8, ducts 4, hoses 6 (34) |
| (no button) Airframe | skin plates, frames and stringers, stub wings, landing gear, stabilator, stores as plain shapes | brake hoses 4, strut links 2, steps 4 (10) |

## 5. Colours (decided by ED)

Skin: grey-olive as measured, #5d5953 to #69655b, about 10% saturated. Also measured: fin #66635d, blade #44413e,
turret #4d4d45, tyre #1c1d21. Internals use the real maintenance-bay colours: bays yellow-green #767244, gearboxes
turquoise #80c3b3, wiring yellow #8e7f3c, engines bare metal #6f6b64, hydraulic lines steel.

Working part: orange #ff5a1f, saturation 0.88 against 0.58 for the wiring and 0.42 for the bays. Never on internals at rest.

## 6. Film: 5 slots

Ported from the `wasp` film (24 s), beat times x 0.875 for 21 s.

| t | Slot | Camera |
|---|---|---|
| 0.0 | Hero, rotor turning | front 3/4, left side, aircraft big |
| 2.6 | 1 Nose sensors | low front, macro, push in |
| 5.0 | 2 Rotor head | from above |
| 7.4 | 3 Engine | side, level |
| 9.6 | 4 Main transmission | high rear right, looking down into the bay |
| 11.9 | 5 Tail drive and tail rotor | behind, low |
| 14.1 | Full explode on a turntable | wide |
| 16.9 | Reassembly | turning |
| 17.9 | Exit: collective up, climbs out of frame | static low |

10 s short, own script: hero 0, rotor head 1.5, explode 3.8, reassembly 6.6, exit 7.8.

## 7. Numbers marked approx.

| What | State |
|---|---|
| Rotor plane height, canopy height, nose to windscreen, body depth, nose to rotor axis, stabilator span, nacelle width, tail rotor top | No open source found |
| Tail shaft speed, 4,810 rpm | Calculated from a published 4,860 rpm at 101% |
| Split of 3.428 between the intermediate and tail gearboxes | Not found; only the total is shown |
| Inner tooth counts of the main transmission | 2 of 7 derived, 5 illustrative |
| Blade pitch in degrees, power curve | Calculated, fitted to NASA flight data |
| Start-up timing | Invented; labelled "simulation pacing" on the page |
| Engine core speed, 44,700 rpm | T700-700 design value, assumed the same for the 701C |
| Radome, 1.31 m across and 0.46 m tall; nacelles 2.78 m over both; wheels hang 13 cm lower in flight; tailplane about 3° trailing edge down at rest (approx., read off the side drawing; its angle in flight is published, section 10) | Measured off one calibrated AH-64D front photo (500 mm lens) |
| Rotor plane, 3.73 m | Between the AH-64A drawing (3.60) and the AH-64D photo (3.80), inside the 3% rule |

## 8. The flight model

`apache-shared/flight.js`: `step(state, controls, dt)` returns the next state. Pure functions, SI units, no three.js. Test: `node sims/tests/flight.test.mjs`.

| What | Value | Basis |
|---|---|---|
| Weight | 14,667 lb | [TM4201], the same as section 3 |
| Moments of inertia, roll / pitch / yaw | 6,852 / 37,961 / 38,260 slug ft² | AH-64A [TM108863] table 1 |
| Lift | blade element plus momentum theory; the air pulled through the disc is a state | CALC, same rotor numbers as section 3 |
| Ground effect | the same thrust for 1 - (R / 4z)² of the induced power, fading with speed | Cheeseman and Bennett's formula; the model matches it within 0.001 at 4.6, 6 and 9 m |
| Body moment per radian of disc tilt | 263,000 N m | CALC from M_lon, X_lon and the pitch inertia [TM108863] table 5 |
| Roll moment per radian of disc tilt | 168,000 N m | CALC from L_lat, X_lon and the roll inertia [TM108863] table 5: 0.83 rad/s² per inch of stick |
| Cross-effects | pitching rolls it, 1.04 per s; rolling pitches it, -0.23 per s | the two between pitch and roll [TM108863] table 5 |
| Torque gauge | torque at the rotor / torque at 2,828 hp and 100% rpm | CALC. Power has its own line |
| Damped mode | up to 20% of pitch, 10% of roll and 10% of pedal against every rotation | approx.; our own simple damper |
| Trim | your hand's position becomes the stick's middle | |
| Damping in roll / pitch / yaw, hover | -1.83 / -0.42 / -0.27 per s | flight data [TM108863] table 5 |
| The same at 60 kt | -3.68 / -1.12 / -0.48 per s | mean of two models [TM108863] table 6 |
| Control delays | 0.06 to 0.12 s | [TM108863] table 5 |
| Tail rotor | 0.494 rad/s² per inch of pedal, ±2.7 in | [TM108863], [SCHROEDER] |
| Pedal in the hover | 40% from full left | [TM108863] fig 3f |
| Hover attitude | 5.5° nose up | [TM108863] fig 3a |
| Fuselage and stabilator pitching moment | 8.3 N m per (m/s)², nose up, so 4.9 kN m at 60 kt | **approx.**: one number fitted so the trimmed nose attitude at 60 kt matches the flight data; no published stabilator area or lift curve was found |
| Drag area, front | 33.8 ft² | [TM4201] |
| Rotor inertia | 5,630 kg m², plus 880 for the engines' power turbines | approx., integrated from the blade weight plot [TM4201] fig 7; turbine [BALLIN] |
| Engine limit | 2 x 1,800 hp; warning above the transmission's 2,828 hp | [GE], [NASA-ART] |
| Start-up torque | 25,500 N m | invented, "simulation pacing": 9 s to 99%, like the Start-up button |
| Engine lag 0.45 s, drag areas side and top, centre of gravity 1.6 m up, stick travel ±4.5 in, fin side force, hard landing at 2.4 m/s | | approx. |
| Wind | 1.8 m/s with gusts of ±0.9 | invented |
| Engine core speed Ng | 63% at idle, 100% at full power; lags 1.9 s starting, 0.5 s running, 5.5 s running down | approx. |
| Sound | rotor beat at 4 x 289 / 60 = 19.3 Hz, tail rotor at 4 x 1,403 / 60 = 93.5 Hz, whine at 2 and 5 turns of the core | frequencies from the shaft speeds above; loudness by ear |
| Vortex ring: where | descent of 0.45 to 1.5 times the hover inflow (12.6 m/s), forward speed under 0.95 times it | [JOHNSON-VRS] tables 3 and 4; the shape between its points is approx. |
| Vortex ring: needs power | fades in from 10 to 25% of engine power | [FAA-HFH]: 20 to 100%; the fade is approx. |
| Vortex ring: 1.2 s to build, 0.8 s to leave, the shaking, and 85% of extra pitch lost in it | | approx. [FAA-HFH] says more collective makes it worse |
| Low rotor speed warning | 93% | **approx.**, no open source found |
| Engines-off glide in Assist | 70 kt | **approx.**, no open source found for the Apache; [FAA-HFH] gives the procedure (glide, flare, level, cushion), not the numbers |
| Flare | starts at 113 ft | **approx.**, no open source found; [FAA-HFH] says the height depends on the helicopter |
| The rest of Assist's engine-off landing | 22 numbers fitted by a search over 7 starting points | approx. |

Checks against published numbers:

| Check | Model | Published |
|---|---|---|
| Collective in the hover | 61.9% | 63% |
| Collective at 20 kt | 57.9% | about 57% |
| Collective at 60 kt | 45.7% | about 45% |
| Hover attitude in Assist | 5.3° up, 2.0° left | 5.5° up, 2.2° left |
| Roll after half a second, one inch of stick | 13.0°/s | 13.0°/s from the flight derivatives |
| Attitude at 60 kt, trimmed | 1.9° up (60.4 kt, averaged over 18 s with wind) | 1.9° up |
| Yaw after 2 s with the pedals centred | 22.2°/s | 23.6°/s from the flight derivatives |

Engines off: from 70 kt, 720 ft Assist touches down at 0.7 m/s and 37 kt. From a hover between about 15 and 800 ft it lands hard: there is no speed to trade and too little height to gain any. Real helicopters have such a zone too; its size here is the model's, not a published chart.

Challenges (all limits and weights invented): the hover box is a 3 m cube for the centre of gravity, wheels 10 ft over the pad, 30 s without leaving it; the score is 100 less the mean distance from the middle. The landing starts 98 m away at 66 ft: 50 points for distance (0 at 7 m), 30 for sink rate (0 at 2.4 m/s), 20 for heading (0 at 30° off).

Rules that are not physics: the collective stays down on the ground until 90% rotor speed, and flight pauses past 70° of bank or 55° of pitch.
The Apache has wheels, not skids: two main wheels and a tail wheel. The parking brake is on unless a visitor with toe brakes lets it off; then the wheels roll (2% drag, approx.), each main wheel has its own brake and the tail wheel swivels.
With a real throttle lever in Assist, the lever is the collective and Assist adds or takes at most 4% (invented) to damp the climb and hold the height.
Assist is our own simple stability system, not the aircraft's. Damped gives direct controls with every rotation slowed, the closest of the three to how the real aircraft is flown. Raw has no help at all.

## 9. The landing gear

`apache-shared/gear.js`: pure functions, SI units, no three.js. Test: `node sims/tests/gear.test.mjs`. Each leg is an air spring and an oil damper in line with its tyre. Weight on wheels = weight less rotor thrust, shared between the three wheels by the centre of gravity.

| What | Value | Basis |
|---|---|---|
| Layout | two trailing arms on one cross tube, an air-and-oil strut on each, a tail wheel on its own arm and strut | [USARTL], photos |
| Main tyre | 8.50-10; loaded radius 10.8 in, flat on its rim at 6.8 in | [USARTL] |
| Strut | air spring: force = preload x (1 - travel / gas column)^-1.1 | the usual polytropic law; exponent approx. |
| Arm's hinge to the axle; strut on the arm | 43.6 in; 26.4 in from the hinge | [USARTL]; drawn at photo scale |
| Design landing | 10 ft/s uses the full stroke at about 3 g | [USARTL] |
| Wheels hang below the standing line in flight | 13 cm | measured off a calibrated AH-64D photo. The YAH-64 prototype's 19 cm [USARTL] does not fit the photo, so the photo decides |
| Main axle travel 125 mm, gas column 135 mm, damping, all tail leg numbers | | **approx.** |

| Check | Model | Published [USARTL] |
|---|---|---|
| Drop at 9.1 ft/s: load, strut stroke, axle travel | 21,600 lb, 2.40 in, 9.77 in | 21,000 lb, 2.31 in, 9.90 in (the damping is fitted on this one) |
| Drop at 10.9 ft/s: the same | 36,800 lb, 2.68 in, 10.86 in | 34,800 lb, 2.56 in, 11.75 in (predicted) |
| Standing: main axle travel, tyre squash | 79 mm, 51 mm | |
| Collective where a wheel leaves the ground, Raw | tail 52%, right 55%, left 56% | |
| Landing at 0.6 m/s | 1.17 x weight | |
| Landing at 10 ft/s | 3.3 x weight, full stroke | about 3 g, full stroke |

The tail wheel touches first. Assist then lowers the nose at 0.4 m/s (invented) until the main wheels carry, instead of dropping the lever. Each wheel that has been 6 cm or more off the ground makes one knock when it touches again (`knock` in `sound.js`, levels by ear).

## 10. Rotor and control linkages

`apache-shared/linkage.js`: pure functions, no three.js. Tests: `node sims/tests/linkage.test.mjs` (the numbers) and `node sims/tests/clear.mjs` (nothing that moves cuts through anything else, over its whole travel).

How it works: the stick and the lever place the swashplate. Each pitch link keeps its length, and the blade's pitch is solved from that, all the way round the turn. The disc leans as the flight model says and cones with what it lifts. The flight model reads none of this back, so nothing here can change how it flies.

| What | Value | Basis |
|---|---|---|
| Control path | push-pull tubes and bellcranks to the servos, which place the lower swashplate; links turn the blades | [AEFA84] |
| Cyclic blade angle, full stick | 20.2° forward, 10.8° aft, 11.1° left, 7.7° right | [AEFA84], for the record: the page shows what the flight model's stick asks for |
| Tail rotor blade angle | 27.9° at full left pedal, -14.5° at full right | [AEFA84] |
| Tail rotor layout | two teetering pairs, pitch changed by a sliding ring and four links | [AEFA84], photos |
| Stabilator | span 11.17 ft, root chord 3.67 ft, tip chord 2.65 ft, travel 35° down to 10° up, automatic 25° down to 5° up (trailing edge) | [AEFA84] |
| Stabilator schedule | by airspeed, at 0, 50 and 100% collective | read off [AEFA84] fig 10, within about 1° |
| Coning in the hover | 3.6° up | CALC from the blade's inertia [TM4201], lift at 0.7 R |
| Droop at rest | blades 1.8° down on their stops, tips 48 cm lower by bending, 0.7 m in all | **approx.**, measured off two side photos (0.98 and 0.46 m on the two sides) |
| Swashplate, horn and link sizes, scissors, hinge of the stabilator, its speed of 8°/s | | **approx.**, off the photos |
| No rudder | the fin has no moving surface | photos |
| Stabilator thickness and tip height | 18 cm thick at the root, 12 cm at the tip; the lower skin stops 4 mm above the drawing's line so it clears the boom at 10° up | **approx.**, photos and the side drawing (the drawing's two halves differ by about 0.1 m) |
| End of the boom, tail wheel lock, wicks and aerials | rounded end cap with a real wall; aerials on the port skin leave with it | **approx.**, photos rear34_tail and side_stbd_boom |
| Pilot's panel | keypad, switch rows, gauge scales and fasteners | **approx.**, after the photo of the front cockpit |

## Sources

| Tag | URL |
|---|---|
| MINDEF | https://www.mindef.gov.sg/news-and-events/latest-releases/2013nov19-news-releases-00049/ (AH-64D fact sheet) |
| BOEING | https://www.boeing.com/defense/ah-64-apache |
| GE | https://www.geaerospace.com/sites/default/files/datasheet-T700-401C-701C.pdf |
| VP-A, VP-D | https://vertipedia.vtol.org/aircraft/getAircraft/aircraftID/31 and /32 |
| NASA-ART | https://ntrs.nasa.gov/api/citations/19930013277/downloads/19930013277.pdf (section IV.G.4) |
| TR | https://ntrs.nasa.gov/api/citations/19880017778/downloads/19880017778.pdf (1.0 N_R = 1403 rpm) |
| TM4201 | https://ntrs.nasa.gov/api/citations/19900014921/downloads/19900014921.pdf (fig 19) |
| TM108863 | https://ntrs.nasa.gov/api/citations/19950020290/downloads/19950020290.pdf (fig 3, tables 1, 5 and 6) |
| SCHROEDER | https://ntrs.nasa.gov/api/citations/19990080926/downloads/19990080926.pdf (section 3, AH-64 hover model) |
| BALLIN | https://ntrs.nasa.gov/api/citations/19880016994/downloads/19880016994.pdf |
| ARL | https://archive.org/details/DTIC_ADA502520 (ARL-TR-4865) |
| JOHNSON-VRS | https://rotorcraft.arc.nasa.gov/Publications/files/Johnson%20TP-2005-213477.pdf (NASA/TP-2005-213477) |
| FAA-HFH | https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/helicopter_flying_handbook/hfh_ch11.pdf (Helicopter Flying Handbook, chapter 11) |
| USARTL | https://archive.org/details/DTIC_ADA048891 (USAAMRDL-TR-77-27, Advanced Technology Helicopter Landing Gear; approved for public release) |
| AEFA84 | https://archive.org/details/DTIC_ADA170594 (USAAEFA 84-10, First Article Preproduction Tests of the AH-64A, 1984; approved for public release) |
