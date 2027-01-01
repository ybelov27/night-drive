# Sound credits

## Engine

[BMWM3_01.wav by ikbenraar](https://freesound.org/people/ikbenraar/sounds/415276/) © 2018 ikbenraar, licensed under [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/). Recorded on an airstrip in Belgium. The model year is unspecified. For this game the acceleration and overrun were excerpted, filtered, retuned by firing frequency, looped and mixed with the V8 and BMW 320 recordings below. Eight speed ranges follow the simulated tachometer. The recording artist has no affiliation with the game.

### Cockpit mix

Web Audio and the native mixer advance the pull and overrun recordings together. The offline preparation limits the loudest steady harmonic against the rest of each recording, then a narrow filter follows the fourth crank order during playback. This keeps the firing pulses audible while reducing their steady whistle. A low-pass copy of the 3,360 RPM take runs at half the normal rate to reinforce the lower bank pulses. Both layers share the tachometer clock.

A second 3.7-second sample holds two independent mono sources. The left channel carries impact-rich BMW 320 idle noise, using the settled part of the starter recording. The right blends short sections of BMW M3 and GranTurismo launches. Both have narrow engine tones removed before overlap mixing. The valve-cover rattle is strongest as the starter catches, at idle and when lifting off. The airbox breath swells when opening the throttle. Their independent playback speeds vary with RPM, so holding a steady rev does not repeat the same mechanical detail on every two-second engine loop. These layers approximate an E92 cockpit using the credited recordings. They are not isolated microphone tracks from an S65.

A pressure envelope fills over 58 ms and decays over 145 ms. The difference between throttle demand and this envelope brings out intake noise on a sudden press and exhaust on release. The 104 ms upshift reduces intake torque, keeps the exhaust audible and briefly reloads the intake as the clutch engages. Four delayed reflections place the engine inside the cabin. The intake and exhaust arrive at each ear with separate delays and levels. Opening the window lets in more exhaust sound, while the hood view favors the intake. These effects run on the vehicle bus. Music keeps its independent volume and processing.

### Browser performance tune

Select **Performance tune** with **6**. In both engine setups, a broad intake resonance shifts with the throttle. A quick press briefly brings out the V8 intake. The sustained pull has softer high frequencies.

With the tune on, the compressor model uses engine speed, pedal travel and throttle to build boost. The compressor whistle follows shaft speed. Closing the throttle under load releases pressure through a broader rush of air. A loaded upshift vents only part of the charge, so the compressor stays audible through the clutch handover. A rev-matching blip alone cannot spool it. High-load releases can produce a delayed exhaust crack. Sport can add a second, quieter pulse. These turbo and exhaust effects are synthesized in the browser and layered over the credited recordings. Turning off the tune restores the naturally aspirated mix.

### Browser warnings and manual shifts

In **Settings → Car → Startup & warnings**, choose a personal audio clip for each event. The browser stores it locally, separately from stereo tracks. Select the play button to preview, or × to remove the file and restore the default. Startup music plays once during a cold start, alongside the starter. The default is off. Each alert uses one complete recording at its original pitch. Clips can be up to 8 MB each, 30 seconds for startup or 10 seconds per warning.

Above 5,200 RPM the browser gradually brings out the airbox and valve train. The normal limiter cuts the loaded engine recording while the exhaust keeps following the crank. The pull returns as the limiter releases. This fuel cut has no warning gong.

A forced manual downshift can drive the crank above 8,400 RPM after clutch engagement. The browser plays the **Engine warning** clip once after 18 ms. A prompt upshift can save the engine and the clip finishes. If the engine seizes, the warning continues without restarting. The stock chime has about 14 dB more gain than the previous fault cue before limiting. The mix briefly lowers engine and road noise by 8.6 dB. Music stays at the selected level.

Impact damage still leaves a 176 ms pause for the strike before the warning. The quieter middle of the stock chime gains up to 5 dB while its first peak stays unchanged. Both damage and mechanical overspeed use the selected local recording at its original pitch, or the BMW startup chime credited below when no recording is selected.

Automatic emergency braking plays three shorter, higher-pitched attacks from the same recording, 150 ms apart. The burst follows the start of braking and finishes even if the brake releases early. Turning off the ignition silences it. Both warnings follow the instrument panel as the driver looks around. The BMW recording below does not identify the original warning or model. The game uses its own AEB cadence.

At the console lever’s detent, the browser layers the switch recording with a short excerpt from the recorded Elise linkage. The lighter click 105 ms later follows the spring return. A successful gear change can then add its own transmission sound. The paddle switches keep their individual left and right positions.

### Level checks

Run `node tools/sfx-engine.mjs` for a 13-second stereo cockpit sample at `artifacts/sfx/engine/cockpit.wav` using the live browser mixer. It cranks, idles, accelerates in Drive, selects Sport during the pull, shifts once, lifts and shuts off. The demo uses a scripted RPM sweep with no wind or music.

Run `node tools/sfx-audit.mjs` to render isolated effects in an offline audio context at 44.1 and 48 kHz. The browser audit also isolates compressor, bypass and exhaust channels in Drive and Sport, then verifies they fall silent in stock mode. The standalone native checks run at 48 kHz using the cooked bank. Both hold 3,360 RPM and measure the energy at 112 and 224 Hz, compare idle, loaded acceleration, torque cut, pickup and overrun, measure the rattle and airbox response, then check output headroom and silence after shutoff. This measures digital output. Speaker and headphone balance still need a listening check.

### Native buffering

The Mac platform mixer requests four output buffers. At 48 kHz with 1,024-frame callbacks, the two added periods provide up to 43 ms of extra scheduling margin and can add the same amount of output latency. The procedural voice primes a stereo period before playback and batches the usual two 512-frame source requests into one queue copy. It counts samples already available so the first refill cannot double the primed amount.

The render thread keeps the previous control snapshot if the game thread is busy. One-shots occupy a compact pool and finish on their own sample clocks. The standalone test holds the producer lock for 96 requests, checks that existing sound continues and verifies that a pending switch is consumed once. A stall of the audio device itself can still exhaust the finite output reserve.

## Field recordings and Foley

The following contributors released their recordings under [CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/). Clips were trimmed, levelled, filtered and, where needed, looped or timed to the motion of the car.

- [GranTurismo V8 idle and launch by myeclecticself](https://freesound.org/people/myeclecticself/sounds/585215/) supplies the uneven bank pulses and intake sound.
- [BMW 320 engine start by joanfelipsound](https://freesound.org/people/joanfelipsound/sounds/57939/) supplies the starter and idle detail.
- [Mallory_Lowe_001_car.wav by mjl1551](https://freesound.org/people/mjl1551/sounds/620028/) supplies the dashboard warning chime. The recording captures a BMW starting. The exact model and original warning are unspecified. We isolated the single chime from 0.262 to 1.842 seconds, filtered the starter and handling noise, shortened the decay and mixed it in mono at the instrument panel.
- [Lotus Elise gear changes by conicity](https://freesound.org/people/conicity/sounds/697837/) accompany a torque cut between gears.
- [Car air vent by RutgerMuller](https://freesound.org/people/RutgerMuller/sounds/50901/) supplies the fan and switch. For each manual paddle press the switch recording is retuned for a close click and a lighter spring return about 100 ms later, panned toward the hand. The sound follows a press even when the ratio is blocked. Automatic changes only play the gearbox cue.
- [Electric windows by Gutek](https://freesound.org/people/Gutek/sounds/109194/) supply both directions of window travel.
- [S63 AMG horn by marcelweiss](https://freesound.org/people/marcelweiss/sounds/505322/) supplies the horn.
- [Interior highway drive by gecop](https://freesound.org/people/gecop/sounds/521766/) and [wet highway by bmacphail](https://freesound.org/people/bmacphail/sounds/795866/) supply road noise.
- [Car14 by ihaevevaa](https://freesound.org/people/ihaevevaa/sounds/713619/) adds tire noise on snow in Finland.
- [Chrysler LHS tire squeal 04 by audible-edge](https://freesound.org/people/audible-edge/sounds/71739/) follows wheel slip.
- [Wind through a car window by FunWithSound](https://freesound.org/people/FunWithSound/sounds/439242/) responds to speed and window position.
- [Car passing by Framefive](https://freesound.org/people/Framefive/sounds/128124/) and [Toronto street splash by TRP](https://freesound.org/people/TRP/sounds/616807/) follow traffic on either side.
- [Soft rain on a windshield by eRobb4](https://freesound.org/people/eRobb4/sounds/344463/) and [rain inside a car by Nox_Sound](https://freesound.org/people/Nox_Sound/sounds/535870/) supply distinct glass and roof layers.
- [Car windshield wipers by kev_durr](https://freesound.org/people/kev_durr/sounds/349188/), [windshield wipers by gyzhor](https://freesound.org/people/gyzhor/sounds/874304/) and [frozen windshield by Breviceps](https://freesound.org/people/Breviceps/sounds/573586/) follow the sweep of the blades.
- [Thunder crack 2](https://freesound.org/people/cognito%20perceptu/sounds/347854/) and [thunder sharp dry crack](https://freesound.org/people/cognito%20perceptu/sounds/536900/) by cognito perceptu follow lightning.
- [Metal Hit 2 by dslrguide](https://freesound.org/people/dslrguide/sounds/321482/) and [Car Crash with Glass by magnuswaker](https://freesound.org/people/magnuswaker/sounds/592388/) supply the impact layers.

## Contacts and standing water

The following recordings and Foley were released under [CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/). The game uses short excerpts, filtered, retimed, layered and mixed for the driver's seat.

- [Car door closing from inside by zoombackcamera](https://freesound.org/people/zoombackcamera/sounds/689225/) gives each hit a low pulse through the cabin.
- [Metal crunching](https://freesound.org/people/craigsmith/sounds/675475/), [metallic bumps](https://freesound.org/people/craigsmith/sounds/675466/) and [side swipes](https://freesound.org/people/craigsmith/sounds/675850/) from the USC sound effects collection digitized by Craig Smith supply the deformation sounds.
- [Plastic impact by simonjsounds](https://freesound.org/people/simonjsounds/sounds/260001/) and [Bucket of Junk Shake by ErikH2000](https://freesound.org/people/ErikH2000/sounds/213067/) provide the loose trim and hardware.
- [Glass Shattering and Falling by 221Beimesche](https://freesound.org/people/221Beimesche/sounds/336425/) adds falling fragments during severe collisions.
- [Metal pipe on concrete by RutgerMuller](https://freesound.org/people/RutgerMuller/sounds/104361/), [Scraping Stone by dslrguide](https://freesound.org/people/dslrguide/sounds/321488/) and [stone sliding on concrete by TRP](https://freesound.org/people/TRP/sounds/715671/) follow the speed and pressure against a barrier.
- [Cars crossing a deep puddle by kyles](https://freesound.org/people/kyles/sounds/452178/) supplies the first splash and sustained spray. The spray follows water depth and the loss of contact beneath the tires. A separate layer uses the existing rain recording for the patter of water landing on the glass. Its level and direction follow wheel impacts and spray from the car ahead.


# Materials in the cockpit

The wheel and dashboard combine custom geometry with measured surface detail. [Leather Red 02 by Rob Tuytel](https://polyhaven.com/a/leather_red_02) is distributed by Poly Haven under [CC0](https://polyhaven.com/license). The game includes the original 1K OpenGL normal and packed occlusion, roughness and metalness maps from that asset. It uses its own dark leather colors.

The dashboard blends three projections in each part’s local frame. The steering wheel has a separate continuous unwrap. Two grain scales and a clear coat follow the leather as it turns. The rim has a polished band at each grip, the center pad has a more pronounced grain and the dashboard has a rougher finish. Buttons, aluminum, clear enamel, carbon weave and the headliner have separate responses to light. The procedural textures on the other surfaces are generated locally.

## Road

The tarmac includes Poly Haven’s [Aerial Asphalt 01 by Rob Tuytel](https://polyhaven.com/a/aerial_asphalt_01) and [Asphalt Track by Dimitrios Savva](https://polyhaven.com/a/asphalt_track), both under [CC0](https://polyhaven.com/license). The original 1K color and OpenGL normal maps ship locally. Two crossed scales of surveyed weathering break up the repeating wheel paths. Near the car, the fine normal map follows the porous asphalt surface. Pooled water levels out the rough microstructure. Neither surface changes the actual standing-water field under the tires.

## Rock cuts

The forest highway uses the 1K color and height maps from [Cliff Side](https://polyhaven.com/a/cliff_side), photographed by James Ray Cock and Dario Barresi and processed by Jenelle van Heerden. Poly Haven distributes the scan under [CC0](https://polyhaven.com/license). The game cools the sedimentary rock's original color to suggest the gray stone of the Hudson Highlands. A displaced mesh forms the stepped ledges. The shader wraps the scan over the broken ends and uses the height map to light small fractures and settle snow on upward-facing surfaces.

## Forest rally

The rally road uses local 1K JPEGs recompressed from three [CC0](https://polyhaven.com/license) Poly Haven scans. Rob Tuytel's [Rocks Ground 08](https://polyhaven.com/a/rocks_ground_08) supplies the muddy bed's color, OpenGL normals, displacement and roughness. His [Red Dirt Mud 01](https://polyhaven.com/a/red_dirt_mud_01) adds a second scale of gravel color and normals. [Mud Forest by eye-candy.xyz](https://polyhaven.com/a/mud_forest) supplies the leaf litter on the shoulders.

The browser simulation presses four tire patches into a signed height field at 6.25 cm intervals along each wheel's path. Load, slip and the local mud depth control how much soil compacts and how much piles up beside the cut. The field persists across laps until the drive resets. Grip samples the same field that displaces vertices and changes the normals under the water film. Only the nearest 128 m is uploaded to the GPU. Standing water uses a depth threshold, rain ripples and the reflected scene. The model approximates compaction and drainage without simulating fluid flow.

### Mud on the body

The body coat follows the existing E92 panel and wheel geometry. Each wheel carries its own rotating layer. The rocker panels, wheel openings and rear bumper get the heaviest deposits. A lighter film reaches the upper doors, pillars, roof and hood. Raised clumps attach to sampled surface triangles and protrude by up to a few centimeters. A separate spray film sweeps up the lower corners of the rear window and traces the rims of the tail lamps. The center of the window, lamp emitters, plate and interior stay clear.

A repeatable impact texture separates splash cores, gravity runs and drying edges. The shader changes thickness, normal, base color and roughness as the simulated load and moisture change. Each patch responds most strongly to the nearest wheel’s simulated load, so one-sided puddles leave asymmetric deposits. Individual clump locations are seeded from the body geometry, so the shader does not have to track every droplet through a collision with the car.


“racing Helmet” by nico67 (https://sketchfab.com/nNiCo67)
https://sketchfab.com/3d-models/racing-helmet-053c3092297c4054be87e10844d76861
Licensed under Creative Commons Attribution 4.0 International (CC BY 4.0)
https://creativecommons.org/licenses/by/4.0/

Unmodified GLB from Objaverse, Allen Institute for AI.
https://huggingface.co/datasets/allenai/objaverse/resolve/main/glbs/000-110/053c3092297c4054be87e10844d76861.glb

Adapted for Night Drive. Refitted the shell and added new paint, visor, hardware and detailing.


MIT License

Copyright (c) 2016-2024 Arseny Kapoulkine

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.


The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
