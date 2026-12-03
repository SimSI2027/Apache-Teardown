# Apache teardown

An AH-64D Apache Longbow built entirely in code, running from one model, that takes itself apart part by part.

**[Open the live page](https://simsi2027.github.io/apache-teardown/)**

[![The finished aircraft](media/hero.jpg)](https://simsi2027.github.io/apache-teardown/)

Watch the [21 second film](https://github.com/SimSI2027/apache-teardown/releases/download/v1.1/apache-film.mp4) or the [10 second short](https://github.com/SimSI2027/apache-teardown/releases/download/v1.1/apache-short.mp4).

Unofficial study model, not affiliated with any manufacturer or the US Army.

## Controls

Left alone, the page tours itself. Any click, drag, scroll or key hands you control; 25 seconds of quiet hands it back.

| Control | What it does |
|---|---|
| Drag, scroll | Orbit and zoom |
| Start-up | Runs the rotor from rest to 100% |
| Rotor, then collective | The one input that drives the whole model |
| Explode | Pulls every part away from its mount |
| X-ray | Shows the drivetrain glowing through the skin |
| Thermal | White-hot view, with heat following the model's power |
| Open, Isolate, Alone | How the chosen part is shown |
| H | Hides the panels |
| Controls | Lists all of this on the page |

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
| Front outline against an older AH-64A drawing (overlap) | 0.75 | 0.90, not met |
| Mechanism visible when open, share of the whole frame around the aircraft | 0.196 | 0.21, not met |

### How fast it runs

The page picks one of five quality steps by itself.

| Computer | Automatic step | Frames per second at 1600x900 |
|---|---|---|
| RTX 4090 | 0, full quality | 60 (screen limit) |
| AMD integrated graphics | 2 | about 40 |
| No graphics chip (software rendering) | 4, lowest | 25 or more |

## Build it

```
npm install
node sims/build.mjs apache-demo   # out/dist/apache-demo.html
node sims/site.mjs                # index.html
```

## Credits

Built with the methods and kits of [elvarofficial/teardown](https://github.com/elvarofficial/teardown) and [Nyxera0x/cutaway](https://github.com/Nyxera0x/cutaway), both MIT. Their licences are in [licenses](licenses).

Photos and drawings used for measuring only. None of them are in this repo:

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
