# Final audit, 2026-12-03

Live page, repo and release v1.5.1 (`bcd366c`). Report only, no code changed.
Tested in Edge on `ANGLE (AMD, AMD Radeon(TM) Graphics (0x0000164E) Direct3D11 vs_5_0 ps_5_0, D3D11)`.

## The 5 changes that would most improve the page

| | Change | Why |
|---|---|---|
| 1 | Keep the tour away while somebody is reading or setting up controls | After 25 s it takes over, and in Fly mode it throws the visitor out |
| 2 | Rebuild the nose sensors and the cockpit | They look the most fake, and the nose is the closest thing to the camera |
| 3 | Make Explode pull the machine apart | At 100% it still looks like a closed hull with loose panels |
| 4 | Guide the first flight | Nothing says "start the engines, then raise the collective", and one tap of E in the air stops both engines |
| 5 | Make the page work on a phone held sideways | Panels cover the aircraft and each other |

## Checklist

One line per finding: `[x]` fixed, with the commit and the evidence.

| ID | Finding | Fixed | Commit | Evidence |
|---|---|---|---|---|
| A01 | Privacy: one word and one path | [x] | `4de285f` | `privacy.mjs`: 0 hits in files, history and the new remote |
| A02 | An Army manual is still cited and linked in the history and the v1.5 tag | [x] | `4de285f` | `privacy.mjs`: 0 hits; history rewritten, tags moved, releases made again |
| A03 | The tour starts while the Controls card or the setup panel is open | [x] | `35e9c3b` | `care.mjs`: tour stays away from the card, the setup panel and Fly mode |
| A04 | A key can stick with Ctrl | [x] | `35e9c3b` | `care.mjs`: W then Ctrl, nothing sticks |
| A05 | One tap of E, next to W, stops both engines in the air | [x] | `35e9c3b` | `care.mjs`: one tap keeps the engines running; holding stops them |
| A06 | "Isolate" and "Alone" for Engines hide the compressor and the turbine wheels | [x] | `35e9c3b` | `care.mjs`: engines, Isolate and Alone, compressor and turbine wheels are there |
| A07 | Phone held sideways: panels run off | [x] | `35e9c3b` | `layout.mjs`: 640x360, 667x375, 844x390, 932x430 clean |
| A08 | Without WebGL the page stays on "Building the aircraft" for ever | [x] | `35e9c3b` | `care.mjs`: without WebGL the page says so |
| A09 | Licence texts of three.js and the fonts | [x] | `35e9c3b` | `care.mjs`: licence texts ship with the page (`app/licences.txt`) |
| A10 | Nose sensors look like toys | [x] | `35e9c3b` | rebuilt from the photos: `review/roundp6/stack.jpg` |
| A11 | Cockpit: tubes and milky panes | [x] | `35e9c3b` | black interior, seats visible: `review/tmp/sy_2.png` |
| A12 | Pilot camera: blank panel | [x] | `35e9c3b` | two displays lit from the model: `challenge.mjs`, "its displays are lit, and follow the flight" |
| A13 | Explode stays inside the hull outline | [x] | `35e9c3b` | every system on its own path: `review/tmp/film2.png`, 15 to 17 s |
| A14 | Side, Top and Rear also put the tail behind the right-hand panels | [x] | `35e9c3b` | `layout.mjs`: no view puts the aircraft behind a panel, 18 sizes |
| A15 | Drivetrain view cuts the gearbox off | [x] | `35e9c3b` | `callouts.mjs`: 4 labels; `review/tmp/dr_0.png` |
| A16 | Night sensor behind the Fly button | [x] | `35e9c3b` | sensor clear of the Fly button: `review/tmp/sy_0.png` |
| A17 | The skin is a little too brown | [x] | `35e9c3b` | saturation 0.112 to 0.132 (photos 0.11 to 0.13) |
| A18 | Thermal: windows stay blue | [x] | `35e9c3b` | grey windows: `review/tmp/sy_4.png` |
| A19 | The first second is nearly empty | [x] | `35e9c3b` | aircraft fills a third of the width at 0.5 s: `review/tmp/first_500.png` |
| A20 | Roll is 56% too sharp | [x] | `35e9c3b` | `flight.test.mjs`: 12.99 against 12.98 degrees per second |
| A21 | Ground effect is half as strong as the formula in SPEC | [x] | `35e9c3b` | `flight.test.mjs`: 0.842, 0.907, 0.959, the same as the formula |
| A22 | The Torque gauge shows power | [x] | `35e9c3b` | `flight.test.mjs`: 36.5% torque 3 s into the start-up |
| A23 | Nothing between Assist and Raw | [x] | `35e9c3b` | `flight.test.mjs`: Damped takes the swing out; `care.mjs`: three modes |
| A24 | No trim | [x] | `35e9c3b` | `care.mjs`: T holds the stick where it was |
| A25 | A hover left alone for 75 s is ended by the tour, without a warning | [x] | `35e9c3b` | `care.mjs`: tour stays away in Fly mode |
| A26 | First flight: no hint | [x] | `35e9c3b` | `care.mjs`: first flight, 9 checks |
| A27 | 1366x641 (a small laptop) | [x] | `35e9c3b` | `layout.mjs`: 1366x641 clean |
| A28 | Fly keys follow the letter, not the place | [x] | `35e9c3b` | `care.mjs`: keys work by place, not by letter |
| A29 | "Reduce motion" is ignored | [x] | `35e9c3b` | `care.mjs`: reduced motion, no fly-in and no tour |
| A30 | If the browser drops and restores the graphics, the aircraft comes back almost black | [x] | `35e9c3b` | `care.mjs`: lost and restored graphics, the same picture |
| A31 | Tablets get the keyboard list in the Controls card, not the touch one | [x] | `35e9c3b` | `layout.mjs` as an iPad; the card follows `pointer: coarse` |
| A32 | 390x844 in Fly mode: title covered | [x] | `35e9c3b` | `layout.mjs`: 390x844 clean |
| A33 | `node gpu.mjs --setup` fails | [x] | `35e9c3b` | `node gpu.mjs --setup` runs and both chips answer |
| A34 | Button outlines have 1.4:1 contrast and the drawing's orange 2.8:1 | [x] | `51aedf2` | outlines 3.0:1, the drawing's orange 3.6:1 (was 2.7:1, the first tick was wrong) |
| A35 | The 3D picture has no name for screen readers, and the page has no main region | [x] | `35e9c3b` | label on the picture, `<main>` in the page |
| A36 | Tab can leave the open setup panel | [x] | `35e9c3b` | `care.mjs`: Tab stays in the setup panel |
| A37 | Phones with a notch or home bar | [x] | `35e9c3b` | `env(safe-area-inset-*)` in `style.css`; needs a real phone to prove |
| A38 | Drift is in m/s, everything else in knots and feet | [x] | `35e9c3b` | drift in knots |
| A39 | Far from the pad, nothing shows the way back | [x] | `35e9c3b` | `care.mjs`: the way back to the pad |
| A40 | With a throttle plugged in, "Move the throttle to 63%" never goes away, even when flying b | [x] | `35e9c3b` | `hotas.mjs`, "the hint goes after 10 s" |
| A41 | Raw has none of the real cross-effects between pitch and roll [TM108863, table 5] | [x] | `35e9c3b` | both largest cross-effects in `flight.js` (`Lq`, `Mp`) |
| A42 | The README does not credit the cutaway drawing used for measuring (Mike Badrocke, AIR Inte | [x] | `35e9c3b` | README, Credits |
| A43 | The README does not mention the 75 s wait in Fly mode | [x] | `35e9c3b` | the 75 s wait is gone; README says when the tour starts |
| A44 | The repo has no licence of its own | [x] | `35e9c3b` | `LICENSE`, MIT |
| A45 | 780 KB of keyboard and room recordings are never used | [x] | `35e9c3b` | 12 files deleted |

## Must fix

| ID | Finding | Where | Fix |
|---|---|---|---|
| A01 | Privacy: one word and one Windows path in the "Privacy" row should not be public. Both are in the history too | `docs/STATUS.md:43`, commit `d4430e8` | Reword the row. ED decides whether to rewrite the history |
| A02 | An Army manual is still cited and linked in the history and in the v1.5 tag (and its source download). The current files are clean | commits `79739e8` to `bcd366c` | ED decides: rewrite the history and move the tags, or accept it |
| A03 | The tour starts while the Controls card or the setup panel is open. Reading the key list in Fly mode with the engines off ends Fly mode | `sims/apache-demo/main.js:376` | Do not count idle time while `#keys` or the setup panel is open |
| A04 | A control can stick: hold W, press Ctrl, let go of W. The aircraft climbed 10.7 m in 4 s with no key held | `sims/apache-demo/fly.js:105` | Handle key releases before the Ctrl, Alt and Meta check |
| A05 | One tap of E, next to W, stops both engines in the air. R sends you back to the pad just as fast. The joystick buttons need a 0.8 s hold | `sims/apache-demo/fly.js:109` | Use the same hold for the keys |
| A06 | "Isolate" and "Alone" for Engines hide the compressor and the turbine wheels. The labels then point at nothing | `sims/apache-shared/aircraft.js:22` | Add `core` and `pturb` to the engines list |
| A07 | Phone held sideways (844x390): Data and Views run off the screen, and the Controls card is cut off at the top | `sims/apache-demo/style.css:102` | Use the phone layout below 500 px of height too |
| A08 | Without WebGL the page stays on "Building the aircraft" for ever | `sims/apache-demo/main.js:66` | Catch the error, say what is wrong, show `media/hero.jpg` |
| A09 | Licences: the page ships three.js (MIT) and two fonts (OFL) without their notices | `sims/build.mjs:112`, `licenses/` | Add the three licence texts |

## Should fix: how it looks

| ID | Finding | Where | Fix |
|---|---|---|---|
| A10 | Nose sensors: flat navy discs, white wire cages and yellow hoops look like toys. The photos show a large drum with two bright, reflecting windows | `sims/apache-shared/interior.js:34-60` | Reflecting glass, darker and finer insides |
| A11 | Cockpit: yellow-green tubes and milky panes hide the seats. The photos show a black interior. "Open" lifts one roof panel and leaves the side panes in front of the crew | `sims/apache-shared/interior.js:93`, `materials.js:252` | Black interior, side panes swing away |
| A12 | Pilot camera: a blank grey panel fills the lower half, with no displays on it | `sims/apache-shared/interior.js:107` | Add the rear seat's two displays, lit from the model |
| A13 | Explode: engines, gearbox and seats stay inside the hull outline, and the tail ends up behind the Views panel | `sims/apache-shared/power.js:26`, `interior.js:93` | Move the big parts at least one body width clear |
| A14 | Side, Top and Rear also put the tail behind the right-hand panels | `sims/apache-demo/script.js:7-10` | Fit the aircraft to the space between the panels |
| A15 | Drivetrain: the intermediate gearbox is out of the picture, so its label never shows, and the line to the tail rotor is cut | `sims/apache-demo/script.js:22` | Move the camera back until the fin is in view |
| A16 | Nose sensors: the pilot's night sensor sits behind the Fly button | `sims/apache-demo/script.js:30` | Lower the camera target, or lift the part less |
| A17 | The skin is a little too brown: saturation 0.14 to 0.17 on the page, 0.11 to 0.13 in the photos | `sims/apache-shared/materials.js:13` | Cooler base colour |
| A18 | Thermal: the sensor windows stay blue in a white-hot picture | `sims/apache-shared/materials.js:254` | Give the lens material the thermal shader |
| A19 | The first second is nearly empty: the aircraft starts small in a corner | `sims/apache-demo/main.js:394` | Start the fly-in much closer |

## Should fix: how it flies

| ID | Finding | Where | Fix |
|---|---|---|---|
| A20 | Roll is 56% too sharp: 1.30 rad/s² per inch of stick, flight data 0.83 [TM108863, table 5] | `sims/apache-shared/flight.js:230` | Give roll its own gain, about 168,000 N m per radian |
| A21 | Ground effect is half as strong as the formula in SPEC: 10% less induced power on the pad, the formula gives 19% | `sims/apache-shared/flight.js:98` | Square the `(1 - k)` term |
| A22 | The Torque gauge shows power. Three seconds into the start-up it reads 12%, the real torque is 37%. With a slow rotor in flight it reads too low | `sims/apache-shared/flight.js:268` | Calculate it from `qe`, not from `qe * om` |
| A23 | Nothing between Assist and Raw. Assist stops at 70 kt and flies by speed; Raw has no damping at all. A real Apache has damping on and direct controls | `sims/apache-shared/flight.js:114` | Add a third mode: damping only |
| A24 | No trim. A sprung joystick must be held forward for the whole flight | `sims/apache-demo/fly.js:77` | A trim button that makes the current stick position the middle |
| A25 | A hover left alone for 75 s is ended by the tour, without a warning | `sims/apache-demo/main.js:376` | Never start the tour while the engines run |

## Should fix: using the page

| ID | Finding | Where | Fix |
|---|---|---|---|
| A26 | First flight: no hint on what to do first, and "Start engines" looks the same as the active "Assist" button | `sims/apache-demo/fly.js:150` | Show "Start engines", then "Raise the collective" in the note line |
| A27 | 1366x641 (a small laptop): the flight controls cover the challenge box and its Stop button | `sims/apache-demo/style.css:76` | Move the box to the left below 700 px of height |
| A28 | Fly keys follow the letter, not the place: wrong keys on a French keyboard, no keys on a Russian one | `sims/apache-demo/fly.js:105` | Use `e.code` |
| A29 | "Reduce motion" is ignored: the fly-in and the tour still run | `sims/apache-demo/main.js:375` | Skip both when it is set |
| A30 | If the browser drops and restores the graphics, the aircraft comes back almost black | `sims/apache-shared/stage.js:55` | Rebuild the reflections, or reload the page |
| A31 | Tablets get the keyboard list in the Controls card, not the touch one | `sims/apache-demo/style.css:117` | Choose by `pointer: coarse`, not by width |
| A32 | 390x844 in Fly mode: "Back to study" covers the end of the title | `sims/apache-demo/style.css:106` | Hide the title in Fly mode |
| A33 | `node gpu.mjs --setup` fails: the backslashes in its paths are lost | `gpu.mjs:49`, `gpu.mjs:51` | Double them |

## Nice to have

| ID | Finding | Where | Fix |
|---|---|---|---|
| A34 | Button outlines have 1.4:1 contrast and the drawing's orange 2.8:1. The goal is 3:1. All text passes (4.6:1 or more) | `style.css:1`, `main.js:230` | Darker outline and orange |
| A35 | The 3D picture has no name for screen readers, and the page has no main region | `sims/apache-demo/main.js:22` | Add `aria-label` and `<main>` |
| A36 | Tab can leave the open setup panel | `sims/apache-demo/setup.js:4` | Keep the focus inside |
| A37 | Phones with a notch or home bar: no space is kept free for them | `sims/build.mjs:139` | Add `env(safe-area-inset-*)` |
| A38 | Drift is in m/s, everything else in knots and feet | `sims/apache-demo/fly.js:90` | Use knots |
| A39 | Far from the pad, nothing shows the way back | `sims/apache-demo/fly.js:15` | Add distance and direction |
| A40 | With a throttle plugged in, "Move the throttle to 63%" never goes away, even when flying by keyboard | `sims/apache-demo/fly.js:150` | Hide it after 10 s |
| A41 | Raw has none of the real cross-effects between pitch and roll [TM108863, table 5] | `sims/apache-shared/flight.js:230` | Add the two largest |
| A42 | The README does not credit the cutaway drawing used for measuring (Mike Badrocke, AIR International 1994) | `README.md:169` | Add a line |
| A43 | The README does not mention the 75 s wait in Fly mode | `README.md:15` | Add it, or fix 25 |
| A44 | The repo has no licence of its own | | Choose one |
| A45 | 780 KB of keyboard and room recordings are never used | `sfx/samples/` | Delete them |

## What was checked

| Check | Result |
|---|---|
| Live page against the repo | Identical, every file |
| Existing tests, live | All pass: flight, model, smoke, fly, hotas, callouts, sound, ground, challenge |
| Frames per second, 1600x900 | Tour 33, 62 and 88 on steps 0, 1 and 2; Fly 80 to 90 on the automatic step. Matches the README. The smoke test's own readings (4 to 11) do not count: another program was using the chip |
| Numbers against their sources | Correct: drivetrain speeds, inertias, control delays, damping, weight, drag area, engine size, fuselage length |
| Not checked | The MINDEF page refuses scripts (403). The numbers from [ARL] and [JOHNSON-VRS] were not looked up, only their links |
| Links in the README | All work |
| Authors in the history | All 42 commits are ED with the noreply address |
| Release notes v1.0 to v1.5.1 | No names, paths or manual citations |
| Not tested | A real phone, Safari, Firefox, flying with the joystick by hand |
