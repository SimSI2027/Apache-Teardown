# Checklist: the Apache still

Grade every line yes / partial / no against the pictures in `ref/`, never from memory.

1. **View.** Posed like `ref/ah64longbow.jpg`: front 3/4 from its left side, lens at about wheel-to-wing height, aircraft 60 to 70% of the frame, rotor turning. Never a flat side view.
2. **Proportions, shares of overall length, each within 3%.** Fuselage 0.829, main rotor 0.825, rotor plane above ground 0.203, canopy top 0.158, wingspan 0.295, tail rotor 0.157, nose to windscreen 0.070. Side and front silhouette IoU at least 0.90, radome and cheek fairings masked out.
3. **Nose.** A drum turret split into two windows, with the small pilot's sensor box on top of the nose. Wide flat-sided cheek fairings start right behind it. Never one ball, never a pointed nose.
4. **Canopy.** Two stepped cockpits, rear seat higher, 7 flat panes in thick frames, you can see seats through them. Never a curved bubble, never black or mirror glass.
5. **Engines.** Two separate nacelles high on the shoulders, 0.156 of the length across both, a round intake with the gearbox bulb in front, a visible gap to the spine. Never blended into the body.
6. **Rotor head.** Open mechanism: 4 pitch housings, 8 dampers, 4 pitch links, swashplate below, the radome on its own fixed mast above. Blades 0.073 of the radius wide, tips swept 20°. Never a smooth cap, and the radome never spins.
7. **Tail rotor.** On the LEFT side of the fin, two pairs of blades crossed at 55° and 125°. Never an even 90° cross. The tail wheel is at the very end.
8. **Skin.** Matte grey-olive #5d5953 to #69655b, roughness at least 0.45. Panel lines, rivet rows, access doors and antennas as dense as the photo. Never saturated green, never glossy, never bare plates over 1 m without a line. No unit marks, real serials or logos.
9. **Openings.** Cut where the cutaway cuts: radome, nose bay and cheeks, both cockpits, gearbox bay, left engine, tail boom, fin, stub wing. Every cut edge shows skin thickness and frames. Never a paper-thin edge.
10. **Mechanism in 2 levels.** The big parts in SPEC section 4 plus about 260 small ones, each attached at both ends. Never dots, never parts floating off their mounts.
11. **Colour means something.** Bay primer, turquoise gearboxes, yellow wiring, bare-metal engines. Orange #ff5a1f only on the part that is working now, clearly more saturated than the yellow wiring. Never orange on internals at rest.
12. **Density.** Internals visible in at least 0.18 of the aircraft's bounding box (the cutaway drawing: 0.23) and at least 0.59 of its silhouette (the drawing: 0.74), blades and stores left out, measured from the drawing's viewpoint. At 900 px wide it reads as dense as the drawing.

## Last grading, 2026-12-04 (final check of v2.0, against the photos and the cutaway)

| Line | Grade | Against the pictures |
|---|---|---|
| 1 View | yes | |
| 2 Proportions | yes | worst 2.7%, side outline 0.914, front 0.909 |
| 3 Nose | yes | lenses reflect a sky now, they were flat discs; the nose bay has a real floor |
| 4 Canopy | yes | clear panes with a sky in them, seats visible; they were milky or flat grey |
| 5 Engines | yes | |
| 6 Rotor head | yes | the radar's turntable has a floor |
| 7 Tail rotor | yes | |
| 8 Skin | yes | saturation 0.11, less streaking |
| 9 Openings | yes | no bare primer shows on the closed aircraft any more |
| 10 Mechanism | yes | |
| 11 Colour | yes | the working part keeps its shading, it was a flat orange patch |
| 12 Density | yes | 0.198 of the box (needs 0.18), 0.760 of the silhouette (needs 0.59) |
