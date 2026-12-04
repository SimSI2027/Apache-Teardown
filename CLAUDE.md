# Apache-Teardown — project brief

Read this before every run. When ED corrects you, the correction goes into this file
(section "Corrections"), as one sentence with a number in it where possible.

## What we are building
One interactive three.js page of the AH-64D Apache Longbow, built entirely in code
(no imported 3D model), that looks like the real aircraft, opens up like the reference
cutaway illustration, runs from one live model, and takes itself apart part by part.
Plus a ~21 s film and a 10 s short of it.

## Skills: how the two are merged
- **teardown** (elvarofficial/teardown) is the backbone: real units, one input driving a
  pure model, live panels, a button per subsystem, the self-driving tour, the critic check,
  quality steps, render(t) capture. Closest shipped machine: `cessna` (aircraft part).
- **cutaway** (Nyxera0x/cutaway) is the visual method: measure the reference first, a
  per-picture checklist, the graded still loop, measured density, one camera per part,
  the explode choreography and the short-film script. Closest shipped choreography:
  `wasp` (flies in, exits out of frame).
- Neither skill has a helicopter body. Flag it: the body is built from zero, so the
  still loop must stop for ED's review after round 2, no exceptions.
- Read each skill's SKILL.md, plus from cutaway `docs/JOB_DESCRIPTION.md`,
  `docs/CHECKLIST.md`, `docs/LESSONS.md`. Open example source only for the one closest
  example, and only the parts you need. Do not read whole example folders.
- The cutaway "look" (white glossy shells, green accents) does NOT apply here.
  The look below replaces it. Everything else in its method applies.

## References
- `ref\ah64longbow.jpg` (photo) and `ref\ah64longbow_cutaway.jpg` (cutaway) from ED.
- Downloaded references go in `ref\web\`, each listed in `ref\web\SOURCES.md` with URL,
  author and licence. Prefer Wikimedia Commons and DVIDS (US Army photos are usually
  public domain). Get: front 3/4, side, front, rear, top, rotor head close-up, engine
  bay open, tail rotor close-up, TADS/PNVS nose close-up, cockpit, and one 3-view
  drawing for proportions.
- `ref\` is never committed to a public repo.

## The look
- Exterior is the real aircraft: matte grey-olive as measured from the photos (#5d5953 to #69655b), metal
  roughness at least 0.45, never glossy. Thin darker panel lines, access panels,
  fasteners and antennas at the density the photos show.
- Canopy, rotor blades, sensor turret, landing gear, exhausts: colours and shapes
  sampled from the photos, not from memory.
- No real unit markings, serials, emblems or company logos. An invented tail number is fine.
- Cut-away windows open where the cutaway illustration opens them; internals use the
  real maintenance-bay colours (yellow-green bays, turquoise gearboxes, yellow wiring).
- Mechanism in 2 levels: big parts (engines, nose gearboxes, main transmission, drive
  shafts, intermediate and tail gearboxes, rotor head, swashplate, fuel cells, avionics
  bays, seats) and about 260 small parts (hoses, wiring looms, linkages, actuators,
  fasteners, brackets). Never dots sprinkled on a surface.
- One accent colour for the part that is working right now. It must read against the
  grey-olive skin and the bay colours.
- Near-white studio, soft floor shadow, the aircraft fills 60 to 70% of its view.
- Stores and the gun are exterior shapes only, posed correctly (the gun can slew with
  the nose sensors). No firing effects and no munitions internals or performance data.
  The teardown is about the flying machine: rotor, drivetrain, engines, airframe, sensors.

## The model (teardown rule: model first)
- One input `s` from 0 to 1 (rotor start-up, then collective). Every part, panel and
  label reads from it. Nothing is animated by hand.
- Every number is real and sourced in `docs\SPEC.md` with a URL. Unsure means flagged
  "unverified", never invented.
- Hand-check the chain and show it: engine output speed / total reduction = rotor rpm;
  tail rotor rpm from its ratio; tip speed = omega x r matches the published value.
- The rotor is shown at a stated time scale (printed on screen, like the V8's 1/20)
  so the blades never strobe. Panels show the real rpm.

## Measured checks (cutaway rule: measure, don't eyeball)
1. Proportions off the 3-view drawing, as shares of overall length: fuselage length,
   rotor diameter, mast height, fuselage height, wingspan, tail rotor diameter, nose to
   front cockpit. Each within 3% of the drawing.
2. Silhouette: side and front renders against the 3-view, IoU at least 0.90.
3. Mechanism visible: render an ID pass (internals flat colour), measure its share of
   the aircraft's bounding box, and compare against the same share estimated off the
   cutaway illustration. Below 0.8 of it is a no. Raise it with real openings, not dots.
4. Thumbnail test: at 900 px wide, does it read as dense as the cutaway illustration?
5. Every checklist line graded yes / partial / no against the pictures, not memory.

## Still loop
Render 1600x900 posed like `ref\ah64longbow.jpg`. Stack reference photo, cutaway
illustration and your still side by side, plus a 900 px thumbnail of the stack.
Grade, fix the no's, then the partials. Stop after round 2 and show ED.
Nothing gets filmed until ED says yes.

## The camera
- Frame 0: front 3/4 hero, aircraft big, rotor already turning.
- Every part gets its own side, height and distance, aimed at the part, pushing in while
  it hangs open (rotor head from above, engine from the side, tail rotor from behind,
  nose sensors from low front). The part being opened stays in view; the rest may leave
  the frame. Smooth paths only; the camera never follows blade motion.

## The page
Title and main live number top left (rotor rpm). Live panels driven by the model
(engine power, rotor rpm, collective/blade pitch, drivetrain speeds). A 2D schematic of
the drivetrain redrawn from the model. One button per subsystem: isolate, cut, show alone.
Camera view buttons. Callouts with thin leader lines. Self-driving tour with a cursor;
any input hands control to the visitor, 25 s idle hands it back. Warm shaders before
the first frame. Quality steps for weak GPUs (no AO, lower pixel ratio, smaller shadows,
panels every other frame). HTML under 1 MB.

## Critic check before ED sees anything
Stills at every tour beat: parts passing through each other, floating off mounts,
labels covering what they name, numbers that disagree with the pose. Scrub transitions
at 0.2 s. Fix collisions with numbers in the parameter block, never with the camera.

## Usage rules
- One fresh session per run; state lives in files (`docs\SPEC.md`, `docs\CHECKLIST.md`,
  `docs\STATUS.md`), not in chat history. Update `docs\STATUS.md` at the end of each run.
- Review sheets small (contact sheets, 900 px thumbnails). Do not re-render what did not change.
- No repeated self-review rounds beyond what a run asks for. Stop at the stated stop.
- All testing is done by you (Playwright, scripts), not by ED by hand.
- Public files and commits: no real name or personal email; author "ED".

## Corrections
- Fit the Longbow radome and never spin it (0 rpm); the silhouette IoU check masks out 2 things, the radome and the D-model cheek fairings, because the 3-view is an AH-64A.
- Internals use the 3 maintenance-bay colours (yellow-green bays #767244, turquoise gearboxes #80c3b3, yellow wiring #8e7f3c), not a coding from the cutaway, which is black and white.
- The working-part orange (#ff5a1f, saturation 0.88) stays clearly distinct from the yellow wiring (0.58) and the yellow-green bays (0.42): always more saturated, and on 0 internals at rest.
- The skin is grey-olive as measured from the photos (#5d5953 to #69655b), not dark green.
- Flagged numbers stay marked "approx.", and the page labels the start-up timing "simulation pacing".
- Merged run: the still loop self-approves on measured checks, max 3 rounds.
- Repo name is Apache-Teardown (capitals as written), never lowercase.
- Tests run on the AMD integrated graphics; renders and captures run on the RTX 4090. Always verify and log which chip actually ran.
- The front outline check uses the AH-64D photo trace. The AH-64A drawing is used for the side view only.
- The leak check draws with each material's own face culling and counts anything over 4 px (0 allowed); the page culls back faces, so a double-sided check hides flipped faces.
- Never cite Army manuals; open sources only.
- Privacy search terms live only in .privacy-terms (gitignored); never write them into any tracked file, log or commit message.
- Tests use only Playwright's own browsers (Chromium, Firefox, WebKit), never an installed one such as Edge or Chrome: 0 entries for them in the Windows graphics settings.
- Never make anything worse: record a baseline before a change and prove after it that nothing regressed.
- Work in the main project folder; if a worktree is used, merge it back and sync the main folder before the run ends.
