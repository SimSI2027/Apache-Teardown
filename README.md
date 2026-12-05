# Apache teardown

An AH-64D Apache Longbow built entirely in code, running from one model, that takes itself apart part by part. You can fly it too.

**[Open the live page](https://simsi2027.github.io/Apache-Teardown/)**

[![The finished aircraft](media/hero.jpg)](https://simsi2027.github.io/Apache-Teardown/)

Watch the [21 second film](https://github.com/SimSI2027/Apache-Teardown/releases/download/v2.1.1/apache-film.mp4), the [10 second short](https://github.com/SimSI2027/Apache-Teardown/releases/download/v2.1.1/apache-short.mp4) or the [10 second flight](https://github.com/SimSI2027/Apache-Teardown/releases/download/v2.1.1/apache-fly.mp4).

Unofficial study model, not affiliated with any manufacturer or the US Army.

**New in v2.1:** landing gear that carries the weight, and rotor and tail controls that follow your stick, lever and pedals.

## Controls

Left alone, the page tours itself. Any click, drag, scroll or key hands you control; 25 seconds of quiet hands it back. The tour never starts in Fly mode, while a card or the setup panel is open, or while you are using a control. If your system asks for reduced motion, it does not start by itself.

| Control | What it does |
|---|---|
| Drag, scroll | Orbit and zoom |
| Start-up | Runs the rotor from rest to 100% |
| Rotor, then collective | The one input that drives the whole model |
| Explode | Pulls the aircraft apart: every system on its own path, the skin away from the frames, and each part away from its neighbours |
| X-ray | Shows the drivetrain glowing through the skin |
| Thermal | White-hot view, with heat following the model's power |
| Open, Isolate, Alone | How the chosen part is shown |
| H | Hides the panels |
| Controls | Lists all of this on the page |

## Fly

Press **Fly**. The first time, a short guide takes you through start-up, lift-off, hover and landing. You can skip it, and play it again from the **Controls** card.

Without the guide: **Start engines**, wait about 9 seconds for the rotor, then push the collective lever up.

| Control | Mouse or touch | Keyboard | Gamepad |
|---|---|---|---|
| Collective: up, down | Lever | W, S (with Shift: slower) | Left stick up, down |
| Cyclic: forward, back, sideways | Stick pad | Arrow keys | Right stick |
| Pedals: turn | Pedal bar | A, D | Left stick left, right |
| Engines on or off | Start engines (hold it in the air) | E (hold it in the air) | A button |
| Assist, Damped or Raw | Assist, Damped, Raw | Q | |
| Trim | Trim | T | |
| Back to the pad | Back to the pad (hold it in the air) | R (hold it in the air) | |
| Chase or study camera | Chase, Front 3/4 | C | |
| Pilot camera | Pilot | V | |
| Sound | Sound | M | |
| Challenges | Hover box, Precision landing | 1, 2 | |

**Pilot camera** sits in the rear seat. The canopy frame, the horizon, the flight path and the main numbers stay in view; drag, or use the stick's hat, to look around.

**Sound** is off until you switch it on. It follows the flight: rotor beat, engine whine, blade slap, wind, and a soft knock as each wheel touches down.

| Mode | What it does |
|---|---|
| **Assist** | Holds the hover when you let go. The easiest |
| **Damped** | You fly it yourself, and every rotation is slowed a little. The closest to the real aircraft |
| **Raw** | No help at all |

**Trim** makes the stick's current position its middle, so you do not have to hold it forward for a whole flight.

The panel shows torque and power, the rotor and core speed, and how far away the pad is and in which direction. The keys follow their place on the keyboard, so they work on any layout. There are no crashes: a hard landing or too steep an angle shows a warning and a way back to the pad.

### Helicopter behaviour

| What | When | What to do |
|---|---|---|
| **Autorotation** | You stop the engines in the air | With Assist on, hands off: it glides, flares and lands by itself. By hand: collective down, then pull near the ground. Start the engines again at any time |
| **Vortex ring** | A slow, steep descent with power on | The aircraft sinks and shakes, and a warning shows. Push the cyclic forward, or lower the collective and add a little speed. More collective makes it worse |
| **Low rotor speed** | The rotor drops below about 93% in the air (approx.) | A tone, a red number and a warning. Lower the collective |

Stopping the engines in a hover between about 15 and 800 ft ends in a hard landing: there is nothing to trade. The size of that zone is the model's, not a published chart.

### Challenges

| Challenge | Goal | Score |
|---|---|---|
| **Hover box** | Hold a 3 m box over the pad for 30 s. Leaving it starts the clock again | 100 less the average distance from the middle |
| **Precision landing** | Fly 98 m and land on the marked spot, nose to the north | 50 for distance, 30 for a soft touchdown, 20 for heading |

Best scores stay in your browser, one for each mode. A flight counts for the mode that helped you most.

### Joystick, throttle and pedals

Plug them in, press any button on one of them, and fly. Each device is read on its own, in any order, and can be unplugged and plugged back in during a flight. Edge and Chrome are tested with real devices.

| Devices | Support |
|---|---|
| Thrustmaster HOTAS Warthog stick and throttle, T.Flight Rudder Pedals | Set up from the real devices, and tested with their recorded layout |
| T.16000M, TWCS throttle, Pendular Rudder, F/A-18 grip | Ready-made layout, not tested |
| Any other joystick, throttle or pedals | A first guess. Change it in the setup panel |

| Control | Default |
|---|---|
| Stick | Cyclic |
| Throttle lever (right) | Collective: forward is up. The lever's position is the collective |
| Pedals, or stick twist without pedals | Tail rotor |
| Toe brakes | Wheel brakes. Press and let go to release the parking brake; hold both at a standstill to set it |
| Throttle button 15 (LTB, on the left lever) | Engines on or off. Hold it to stop them in the air |
| Stick button 4 (S4, the paddle) | Assist, Damped or Raw |
| Stick button 7 | Trim |
| Stick button 5 (S1) | Back to the pad. Hold it in the air |
| Stick button 3 (S3) | Chase or study camera |
| Stick hat | Look around |

The trigger is never used.

- **The collective never jumps.** If the lever and the aircraft disagree, a ring on the page's lever shows where yours is. Move it there to take over.
- **In Assist** the page trims up to 4% around your lever to hold the height. In Damped and Raw the lever is all there is.
- **Setup:** Fly, then **Controls**, then **Set up joystick, throttle, pedals**. It shows every axis live. Press **Bind** and move a control to bind it, and set invert, dead zone, curve and calibration for each. **Reset to defaults** undoes everything. Settings stay in your browser.
- **T.A.R.G.E.T.:** in combined mode, Thrustmaster's software shows all devices to the browser as one. The page then sees one joystick: bind its controls in the setup panel, or close T.A.R.G.E.T. to get the separate devices back.
- [probe.html](https://simsi2027.github.io/Apache-Teardown/probe.html) shows the raw values of every device.

The flight model is tested against NASA flight-test reports:

| | Model | Published |
|---|---|---|
| Collective in a hover | 61.9% | 63% |
| Power in a hover | 1,963 hp | 1,970 hp |
| Collective at 60 knots | 45.7% | about 45% |
| Turn rate after 2 s with no pedal | 22° per second | 24° per second |
| Roll rate half a second after one inch of stick | 13° per second | 13° per second |
| Power saved by the ground, rotor 4.6 m up | 16% | 16% |
| Nose angle at 60 knots | 1.9° up | 1.9° up |

## Landing gear and controls

| Part | What you see | Based on |
|---|---|---|
| Main gear | The struts sit compressed and the tyres flatten on the ground. As the collective rises the aircraft climbs on them, the wheels go light, and it lifts off. A landing compresses them by how fast you came down | Published Army landing gear report [(USARTL)](https://archive.org/details/DTIC_ADA048891) |
| Weight on wheels | A readout of the weight on the wheels and the load in each strut, beside the flight numbers | Worked out from the flight model |
| Swashplate, pitch links, blades | The stick tilts the swashplate, the links turn each blade as it goes round, and the disc leans. The lever raises it. Blades cone up in flight and droop at rest | Published Army flight tests [(AEFA 84-10)](https://archive.org/details/DTIC_ADA170594) |
| Tail rotor | The pedals slide the ring that turns the tail blades. There is no rudder: the real aircraft has none | Same report, photos |
| Stabilator | Moves by itself with speed and collective, on its real hinge | Same report's schedule |

Some sizes have no open source and are marked **approx.** in [docs/SPEC.md](docs/SPEC.md): strut travel and damping, the tail wheel's leg, the swashplate's and links' sizes, and how far the blades droop. Press **Rotor head and radar** or **Tail rotor** to watch the controls work.

## Subsystems

Rotor head and Longbow radar, engines, drivetrain, cockpit, nose sensors, tail rotor and airframe. Each has its own camera and labels. The gun and stores are outside shapes only.

## The numbers

Engine speed divided by the gearing gives the rotor speed: 20,952 ÷ 2.129 ÷ 34.05 = 289 rpm. Sources are in [docs/SPEC.md](docs/SPEC.md).

Numbers marked **approx.** on the page are calculated or have no open source: engine power, blade pitch, tail shaft speed and engine core speed. Start-up timing is simulation pacing, not real timing.

### How close the shape is

| Check | Result | Pass mark |
|---|---|---|
| Proportions against the 3-view, worst | 2.7% | 3% |
| Side outline against the drawing (overlap) | 0.91 | 0.90 |
| Front outline against an AH-64D photo (overlap) | 0.91 | 0.90 |
| Mechanism visible when open, share of the whole frame around the aircraft | 0.198 | 0.18 |
| Parts showing through the closed skin | 0 | 0 |

### How fast it runs

The page picks one of five quality steps by itself.

| Graphics | Automatic step | Tour, 1600x900 | Fly, 1600x900 | Fly, phone size |
|---|---|---|---|---|
| RTX 4090 | 0, full quality | 60 (test browser's limit) | 60 (test browser's limit) | not measured |
| AMD integrated graphics | 1 | 58 | 51 low over dust, 56 at 60 knots | 107 low over dust, 118 at 60 knots |
| No graphics chip (software rendering) | 4, lowest | 32 | not measured | not measured |

Frames per second at each quality step on the integrated graphics, while the tour runs:

| Step | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| 1600x900 | 31 | 58 | 88 | 144 | 144 |
| 390x844 | 37 | 139 | 144 | 144 | 144 |

The page is a 30 KB HTML file with the preview-card tags and a loading screen; the script, the sound engine and the fonts are files in `app/`, fetched after the first paint. It needs a web server (modules do not load from `file://`); the tests start one.

### Where it is tested

| | Browser or device | Result |
|---|---|---|
| Computers | Chromium, Firefox, and WebKit (the engine behind Safari) | The page tests pass in each. This WebKit has no sound, so sound is tested in the other two |
| Phones and tablets, emulated | iPhone 15, iPad, Pixel 7, upright and sideways | Layout, controls and flight pass. The iPad emulation flies at 40 fps instead of 45; with nothing drawn it still only reaches 49 |
| Window sizes | 18 sizes from 360x640 to 2560x1440 | No panel covers the aircraft or another panel |

Only a real device can prove these: speed on an iPad, touch on a phone, and sound in Safari.

Tests run on the integrated graphics and renders on the RTX 4090. `gpu.mjs` picks the browser for each, reads back which chip really ran, and stops if it is the wrong one. On a computer with one graphics chip, set `GPU=any`.

## Build it

```
npm install
node sims/build.mjs apache-demo   # out/dist/apache-demo.html (30 KB) and out/dist/app/ (script, sound, fonts)
node sims/site.mjs                # index.html and app/ for GitHub Pages
sh sims/tests/all.sh             # every test of the page
node sims/tests/regress.mjs       # the flight against the recorded baseline
node sims/tests/flight.test.mjs   # the flight model against published numbers
node sims/tests/fly.mjs           # the same flight through the page's own controls
node sims/tests/hotas.mjs         # the same flight with a stick, throttle and pedals
node sims/tests/challenge.mjs     # the pilot camera and both challenges, flown by a script
node sims/tests/arrival.mjs       # the fly-in only ever moves forward, and no hand-off jumps
node sims/tests/sound.mjs         # the sound follows the flight and never clips
sh sims/media.sh                  # the stills and videos
```

## Credits

This repo is [MIT licensed](LICENSE). The parts it builds on keep their own licences, all in [licenses](licenses). The page ships the notices of what it uses in `app/licences.txt`:

| Part | Licence |
|---|---|
| [three.js](https://threejs.org), the 3D engine | MIT |
| [Inter](https://rsms.me/inter/), the page's font | SIL Open Font License 1.1 |
| [JetBrains Mono](https://www.jetbrains.com/lp/mono/), the film's font for numbers | SIL Open Font License 1.1 |
| [elvarofficial/teardown](https://github.com/elvarofficial/teardown) and [Nyxera0x/cutaway](https://github.com/Nyxera0x/cutaway), the methods and kits | MIT |

Photos and drawings used for measuring only. None of them are in this repo:

- Cutaway drawing of the Apache by Mike Badrocke, AIR International, 1994
- [Front 3/4](https://commons.wikimedia.org/wiki/File:AH-64D_Apache_Longbow_%284692970%29.jpg), U.S. Army photo by Charles Rosemond, Public domain
- [Front 3/4](https://commons.wikimedia.org/wiki/File:00-05159_AH-64D_1-2nd_Avn;_Camp_Eagle,_Wonju,_South_Korea_US_%283098520806%29.jpg), Jerry Gunner from Lincoln, UK, CC BY 2.0
- [Front 3/4](https://commons.wikimedia.org/wiki/File:Boeing_AH-64E_Apache_%2830874933072%29.jpg), Tomás Del Coro from Las Vegas, Nevada, USA, CC BY-SA 2.0
- [Front](https://commons.wikimedia.org/wiki/File:AH64D_Apache_-_RIAT_2013_%2812411881404%29.jpg), Tim Felce (Airwolfhound), CC BY-SA 2.0
- [Front](https://commons.wikimedia.org/wiki/File:AH-64_Apache_3.jpg), CW2 Cameron Roxberry, Public domain
- [Front](https://commons.wikimedia.org/wiki/File:AH-64D_Apache_in_Den_Helder.jpg), LP98, CC BY-SA 4.0
- [Side](https://commons.wikimedia.org/wiki/File:301sq,_2007,_AH-64D_Apache,_Apache,_Q-05,_Volkel_-_1010274_%2854041044937%29.jpg), Jim van de Burgt from Wijk bij Duurstede, Netherlands, CC0
- [Side](https://commons.wikimedia.org/wiki/File:AH-64D_Apache_Longbow_%284766970%29.jpg), U.S. Army photo by Charles Rosemond, Public domain
- [Rear 3/4](https://commons.wikimedia.org/wiki/File:Boeing_AH-64E_Apache_%2825355628529%29.jpg), Tomás Del Coro from Las Vegas, Nevada, USA, CC BY-SA 2.0
- [Rear 3/4](https://commons.wikimedia.org/wiki/File:AH64D_Longbow_Apache_-_Duxford_Autumn_Airshow_2010_%285068504435%29.jpg), Tim Felce (Airwolfhound), CC BY-SA 2.0
- [Top](https://commons.wikimedia.org/wiki/File:AH64D_Apache_-_RIAT_2013_%2812348250873%29.jpg), Tim Felce (Airwolfhound), CC BY-SA 2.0
- [Top](https://commons.wikimedia.org/wiki/File:AH-64D_Apache_Longbow_-_RIAT_2013_%2810517918504%29.jpg), Tim Felce (Airwolfhound), CC BY-SA 2.0
- [Top](https://commons.wikimedia.org/wiki/File:Boeing_AH-64D_Apache_%2795685%27_%2813547994113%29.jpg), Alan Wilson, CC BY-SA 2.0
- [Rotor head](https://commons.wikimedia.org/wiki/File:Task_Force_Iron_Showcases_Apache_Lethality_in_Latvia_%289011273%29.jpg), U.S. Army photo by Sgt. Charlie Duke, Public domain
- [Rotor head](https://commons.wikimedia.org/wiki/File:AH-64D_Apache_%2819753255029%29.jpg), Ronnie Macdonald from Chelmsford and Largs, United Kingdom, CC BY 2.0
- [Rotor head](https://commons.wikimedia.org/wiki/File:JGSDF_AH-64D%EF%BC%8874506%EF%BC%89_APG-78_Longbow_millimeter-wave_fire-control_radar.JPG), Hunini, CC BY-SA 3.0
- [Rotor head](https://commons.wikimedia.org/wiki/File:An_Apache_attack_helicopter_pilot_of_4_REGT_AAC_inspects_his_aircraft_while_he_awaits_tasking._MOD_45160148.jpg), Cpl Rob Travis RAF, OGL v1.0
- [Engine / bay open](https://commons.wikimedia.org/wiki/File:AH-64D_Apache_Longbow_%284766958%29.jpg), U.S. Army photo by Charles Rosemond, Public domain
- [Engine / bay open](https://commons.wikimedia.org/wiki/File:Engine_maintenance_on_the_AH-64_%285569020%29.jpg), U.S. Army photo by Georgios Moumoulidis, Public domain
- [Engine / bay open](https://commons.wikimedia.org/wiki/File:Engine_maintenance_on_the_AH-64_%285569017%29.jpg), U.S. Army photo by Georgios Moumoulidis, Public domain
- [Engine / bay open](https://commons.wikimedia.org/wiki/File:US_Army_51219_CAMP_TAJI,_Iraq-During_a_500_hour_phase_maintenance_inspection_on_an_AH-64D_Apache_attack_helicopter,_Spc_David_Reed,_from_Spokane,_Wash.,_an_Apache_mechanic_in_Company_B,_615th_Aviation_Support_Batta.jpg), Sgt Travis Zielinski, 1st ACB, 1st Cav. Div. Public Affairs, Public domain
- [Engine / bay open](https://commons.wikimedia.org/wiki/File:AH-64D_Apache_Longbow_%284766959%29.jpg), U.S. Army photo by Charles Rosemond, Public domain
- [Tail rotor / tail gearbox](https://commons.wikimedia.org/wiki/File:Post-Flight_AH-64_Apache_Inspection_%289477345%29.jpg), U.S. Army photo by Staff Sgt. Dean Johnson, Public domain
- [Tail rotor / tail gearbox](https://commons.wikimedia.org/wiki/File:Belgium_Staging_of_1CAB_1ID_Helicopters_for_Atlantic_Resolve_%285086369%29.jpg), U.S. Army photo by Pierre Courtejoie, Public domain
- [Tail rotor / tail gearbox](https://commons.wikimedia.org/wiki/File:Checking_the_tail_131105-A-VT601-051.jpg), Capt. Andrew Cochran, Public domain
- [Nose sensors](https://commons.wikimedia.org/wiki/File:Lockheed_Martin_Arrowhead_Apache_ILA-2022.jpg), Boevaya mashina, CC BY-SA 3.0
- [Nose sensors](https://commons.wikimedia.org/wiki/File:AH-64D_Apache_Longbow_%284766713%29.jpg), U.S. Army photo by Charles Rosemond, Public domain
- [Cockpit](https://commons.wikimedia.org/wiki/File:De_cockpit_van_de_schutter_voorin_een_Boeing_AH-64D_Apache_%282156_023657%29.jpg), Fotovlucht Vliegbasis Soesterberg, CC BY-SA 4.0
- [Cockpit](https://commons.wikimedia.org/wiki/File:Army_Air_Corps_Pilot_in_the_Cockpit_of_an_Apache_Helicopter_MOD_45153321.jpg), Peter Davies, OGL v1.0
- [Main transmission cutaway](https://ntrs.nasa.gov/citations/19930013277), McDonnell Douglas Helicopter Co. for NASA/US Army
