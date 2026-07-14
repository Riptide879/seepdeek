# Gemini Veo production prompts for the SeepDeek loop

Reading time: approximately nine minutes.

## Contents

- [Purpose](#purpose)
- [Delivery specification](#delivery-specification)
- [Shared continuity bible](#shared-continuity-bible)
- [Match-frame handoffs](#match-frame-handoffs)
- [Generation order](#generation-order)
- [Segment 01: Synthetic provenance](#segment-01-synthetic-provenance)
- [Segment 02: Governance review](#segment-02-governance-review)
- [Segment 03: Graceful deployment](#segment-03-graceful-deployment)
- [Conform the Veo sources to ten-second masters](#conform-the-veo-sources-to-ten-second-masters)
- [File integration](#file-integration)
- [Acceptance checklist](#acceptance-checklist)

## Purpose

These prompts produce three connected eight-second Gemini Veo 3.1 source clips. A deterministic
post-production step holds each terminal match frame for two seconds, creating three ten-second web
masters and one thirty-second sequence for the SeepDeek Demo tab. This distinction matters:
Google currently supports four-, six-, or eight-second Veo 3.1 generations, and 1080p plus
first-and-last-frame generation requires eight seconds. See the
[official Veo 3.1 model specification](https://ai.google.dev/gemini-api/docs/veo).

The website supplies all SeepDeek branding, parody copy, and telemetry as accessible HyperText
Markup Language (HTML) overlays. Veo should generate clean footage without embedded words or brand
marks.

The footage depicts a fictional satirical research campus. It does not allege conduct by any real
company, laboratory, nation, product, or person.

## Delivery specification

- Frame: 16:9 at 1920×1080 pixels.
- Frame rate: 24 frames per second.
- Veo source duration: exactly 8.00 seconds per segment.
- Web-master duration: exactly 10.00 seconds after a two-second terminal-frame hold.
- Camera: stabilized motorized dolly, 35 mm spherical lens, eye height near 1.55 m.
- Grade: graphite, steel, muted charcoal, restrained cobalt blue, and small off-white accents.
- Style: realistic premium editorial photography with subtle 35 mm grain.
- Structure: one continuous shot per segment with no cuts.
- Responsive crop: keep the operator, cart, seal plush, and every handoff target inside the central
  45% of the frame. The inline mobile player uses a center-weighted 4:5 crop; fullscreen preserves
  the complete 16:9 frame.
- Audio: Veo 3.1 generates audio natively. Remove the entire audio track from each web master.
- Text: no embedded words, subtitles, title cards, logos, interface labels, or visible overlaid
  watermarks.
- Provenance: retain Google’s platform-required SynthID watermark and do not attempt to remove or
  weaken it.
- Continuity: preserve the operator, cart, cases, seal plush, camera language, lighting, and cobalt hue
  across all three clips.

## Shared continuity bible

Include the following block without alteration in all three Veo requests:

```text
The recurring operator is one anonymous adult of average build wearing a charcoal utility jacket,
straight black trousers, and matte black shoes. Short dark hair is visible only from behind. Never
show a clear face, name badge, uniform insignia, or identifying feature.

The recurring equipment cart is a low brushed-steel cart approximately 60 centimeters wide. It
carries two sealed matte-black equipment cases with no labels and one small unbranded white seal
plush. Preserve the same cart, cases, placement, proportions, and seal plush across every clip.

The environment belongs to one severe but physically plausible fictional research campus during
the final hour before dawn. Architecture, equipment, doors, displays, furniture, and lighting must
remain realistic and contemporary. Use graphite, off-black, steel, smoked glass, restrained cobalt
blue, and small off-white accents. The cobalt light must remain the same hue throughout.

Use a stabilized motorized dolly, a 35 millimeter spherical lens, natural perspective, subtle depth
of field, and slow deliberate motion. Do not change focal length, camera height, exposure style,
grain, or movement speed between clips.

Keep the operator, cart, seal plush, and all handoff targets inside the central 45 percent of the
frame throughout. Preserve enough surrounding detail for a center-weighted 4:5 mobile crop.
```

## Match-frame handoffs

The clips use this chain:

```text
Status lamp A → door reader B → display dot C → status lamp A
```

Use these definitions without alteration:

- **Handoff A:** Extreme close-up of a softly defocused circular cobalt server-status lamp centered
  in frame, occupying approximately 18% of frame height. It sits on matte-black metal with four
  faint screws at the cardinal points and a restrained edge vignette.
- **Handoff B:** Extreme close-up of a circular cobalt access reader centered in frame, occupying
  approximately 24% of frame height. It sits in a black anodized door frame, with a vertical
  brushed-metal seam at the right and a faint glass reflection at the left.
- **Handoff C:** Extreme close-up of a small cobalt standby dot centered against a smoked-glass wall
  display. A faint diagonal predawn reflection crosses the upper-left corner. No interface, numbers,
  or text are visible.

## Generation order

1. Create three 1920×1080 still references named `handoff-a.png`, `handoff-b.png`, and
   `handoff-c.png` from the exact match-frame definitions above.
2. For every request, paste the shared continuity bible, the relevant handoff definitions, and the
   complete segment prompt into one submission. Do not submit a segment block by itself.
3. Generate segment 01 with `handoff-a.png` as the first-frame input and `handoff-b.png` as the
   last-frame input.
4. Generate segment 02 with `handoff-b.png` as the first-frame input and `handoff-c.png` as the
   last-frame input.
5. Generate segment 03 with `handoff-c.png` as the first-frame input and `handoff-a.png` as the
   last-frame input.
6. Conform each approved eight-second source to a ten-second web master using the terminal-hold
   command in this document.
7. Test the web masters in the order 01 → 02 → 03 → 01 before approving delivery.

## Segment 01: Synthetic provenance

Veo source filename: `veo-source-01.mp4`

```text
Create an exactly 8-second, 16:9, 1920 by 1080, 24 fps cinematic editorial video. Use one
continuous stabilized dolly shot with a 35 millimeter spherical lens at approximately 1.55 meters
camera height. Apply the shared continuity bible exactly. Use Handoff A as the first-frame input and
Handoff B as the last-frame input.

00:00 begins on Handoff A exactly: the extreme close-up of the softly defocused circular cobalt
server-status lamp on matte-black metal.

From 00:00 to 00:00.8, pull focus and drift backward slowly, revealing that the lamp belongs to a
matte-black server rack inside a vast subterranean compute hall.

From 00:00.8 to 00:06, track parallel to the same anonymous operator pushing the recurring
brushed-steel cart through long rows of physically plausible server racks. The two unmarked
equipment cases and the unbranded white seal plush remain steady on the cart. Restrained rack
lights activate in a subtle sequential wave as the cart passes. The effect must look like normal
equipment behavior, not magic. The operator remains small in frame and visible only from behind.
Exposed cable trays, concrete structure, and cold practical lighting create a quiet, institutional
mood.

From 00:06 to 00:07.6, the operator and cart approach a smoked-glass access door. The camera arcs
gently toward its circular cobalt reader while preserving the same movement speed.

At exactly 00:08, finish on Handoff B exactly, with the reader centered and filling the prescribed
portion of the frame. The final frame must be suitable as segment 02’s first frame.

The scene is dry, controlled, realistic, and faintly pessimistic rather than frightening. It is a
fictional editorial satire and does not depict or allege theft, espionage, unauthorized access, or
the conduct of any real organization.

Negative constraints: no readable text, subtitles, title cards, letters, numbers, logos,
trademarks, visible overlaid watermarks, QR codes, real-company interfaces, identifiable people, flags, weapons,
police, break-in activity, violence, cyberpunk neon, holograms, fantasy machinery, humanoid robots,
glitches, datamoshing, time lapses, speed ramps, whip pans, cuts, shaky camera, morphing equipment,
duplicate people, malformed hands, dialogue, music, or sound effects.
```

The website overlays this copy:

- Eyebrow: `REEL 01 · SYNTHETIC PROVENANCE`
- Title: `We inherited the future recursively.`
- Body: `A fictional model summarizes the models that summarized the internet.`
- Telemetry: `Source confidence 99.4% · Source memory 0.6%`

## Segment 02: Governance review

Veo source filename: `veo-source-02.mp4`

```text
Create an exactly 8-second, 16:9, 1920 by 1080, 24 fps cinematic editorial video. Use one
continuous stabilized dolly shot with a 35 millimeter spherical lens at approximately 1.55 meters
camera height. Apply the shared continuity bible exactly. Use Handoff B as the first-frame input and
Handoff C as the last-frame input.

00:00 begins on Handoff B exactly: the extreme close-up of the circular cobalt access reader in the
black anodized door frame.

From 00:00 to 00:00.8, drift backward as the smoked-glass door opens normally, revealing a pristine,
nearly empty governance boardroom before dawn. The same anonymous operator continues forward with
the same cart, cases, and white seal plush. This must appear to continue the motion from segment 01.

From 00:00.8 to 00:05.6, follow the cart beside a long matte-black conference table surrounded by vacant
chairs. Behind the table, one physically plausible smoked-glass wall display shows only abstract
cobalt trajectory lines slowly converging toward a single horizontal line. Show no labels, axes,
numbers, interface controls, or written language. The operator pauses briefly beside the table while
the room’s cool overhead lights change from review-level brightness to slightly dimmer standby
lighting. Nobody votes, signs a document, or performs a suspicious action.

From 00:05.6 to 00:07.6, continue the camera’s slow movement toward the wall display as the room and
operator fall softly out of focus.

At exactly 00:08, finish on Handoff C exactly: the small cobalt standby dot centered on smoked glass
with the faint diagonal predawn reflection. The final frame must be suitable as segment 03’s first
frame.

The tone is sterile, institutional, deadpan, and realistic. The empty room functions as fictional
satire about automated governance, not as a factual claim about any organization.

Negative constraints: no readable text, subtitles, title cards, letters, numbers, logos,
trademarks, visible overlaid watermarks, QR codes, recognizable interfaces, brand-specific products, identifiable
people, flags, political symbols, illegal conduct, violence, weapons, cyberpunk neon, holograms,
fantasy architecture, animated charts with written labels, robots with faces, glitches, datamoshing,
cuts, camera shake, speed ramps, object morphing, duplicate characters, malformed hands, dialogue,
music, or sound effects.
```

The website overlays this copy:

- Eyebrow: `REEL 02 · GOVERNANCE REVIEW`
- Title: `Alignment passed the presentation.`
- Body: `Every risk became a benchmark. Every benchmark became a launch condition.`
- Telemetry: `Consensus generated · Accountability deferred`

## Segment 03: Graceful deployment

Veo source filename: `veo-source-03.mp4`

```text
Create an exactly 8-second, 16:9, 1920 by 1080, 24 fps cinematic editorial video. Use one
continuous stabilized dolly shot with a 35 millimeter spherical lens at approximately 1.55 meters
camera height. Apply the shared continuity bible exactly. Use Handoff C as the first-frame input and
Handoff A as the last-frame input.

00:00 begins on Handoff C exactly: the small cobalt standby dot centered on a smoked-glass wall
display with the faint diagonal predawn reflection.

From 00:00 to 00:00.8, pull focus and drift backward, revealing that the display faces a quiet
open-plan technology office connected to the governance room. Grey dawn is beginning outside. The
same anonymous operator pushes the same cart forward from the boardroom corridor, preserving the
exact wardrobe, silhouette, cases, seal plush, and walking speed established in segments 01 and 02.

From 00:00.8 to 00:06, track beside the operator through repeated rows of empty desks. Ordinary
monitors show only abstract cobalt blocks with no readable interface. As the cart passes, monitors
enter standby one at a time and ceiling lights switch off in a restrained sequence behind it. A
normal robotic vacuum pauses beneath one desk. The activity must look like ordinary building
automation, not sentient machinery. The operator turns into a narrow equipment corridor at the far
end while the office remains empty and orderly.

From 00:06 to 00:07.6, the camera continues toward a matte-black equipment cabinet in that
corridor. Its circular cobalt status lamp becomes the sole sharp object while the office recedes into
soft predawn blur.

At exactly 00:08, finish on Handoff A exactly, reproducing segment 01’s opening frame: the softly
defocused circular cobalt server-status lamp centered on matte-black metal, occupying approximately
18% of frame height, with four faint screws and the same vignette. The final frame must hard-cut
cleanly to segment 01’s first frame after the web-master hold and close the 30-second loop.

The tone is calm, bleak, realistic, and lightly absurd. It is fictional commentary about deployment
language and does not claim that a real company or product behaves this way.

Negative constraints: no readable text, subtitles, title cards, letters, numbers, logos,
trademarks, visible overlaid watermarks, QR codes, real-company interfaces, identifiable people, flags, weapons,
violence, surveillance imagery, cyberpunk neon, holograms, futuristic robots, haunted behavior,
dramatic power failures, glitches, datamoshing, time lapses, cuts, shaky camera, speed ramps,
morphing hardware, duplicate characters, malformed hands, dialogue, music, or sound effects.
```

The website overlays this copy:

- Eyebrow: `REEL 03 · GRACEFUL DEPLOYMENT`
- Title: `The system preserved every core function except the reason.`
- Body: `Scale arrived on schedule. Context remains in private preview.`
- Telemetry: `Availability 99.99% · Agency 0.01%`

## Conform the Veo sources to ten-second masters

Veo supplies an eight-second 1080p source. The website contract remains three ten-second files. Add
a deliberate two-second hold to each source’s final match frame while removing generated audio:

```bash
ffmpeg -i veo-source-01.mp4 \
  -vf "tpad=stop_mode=clone:stop_duration=2,format=yuv420p" \
  -an -r 24 -c:v libx264 -movflags +faststart \
  seepdeek-loop-01-synthetic-provenance.mp4

ffmpeg -i veo-source-02.mp4 \
  -vf "tpad=stop_mode=clone:stop_duration=2,format=yuv420p" \
  -an -r 24 -c:v libx264 -movflags +faststart \
  seepdeek-loop-02-governance-review.mp4

ffmpeg -i veo-source-03.mp4 \
  -vf "tpad=stop_mode=clone:stop_duration=2,format=yuv420p" \
  -an -r 24 -c:v libx264 -movflags +faststart \
  seepdeek-loop-03-graceful-deployment.mp4
```

The terminal hold functions as an intentional fictional “buffering” beat. Because every held frame
also serves as the next segment’s first frame, the transition preserves geometry, focus, exposure,
and cobalt color without an unrelated filler shot.

Verify each delivered duration:

```bash
ffprobe -v error \
  -show_entries format=duration \
  -of default=noprint_wrappers=1:nokey=1 \
  seepdeek-loop-01-synthetic-provenance.mp4
```

The command should report approximately `10.000000`. Repeat the check for segments 02 and 03.

## File integration

Place the completed files at these exact paths:

- `public/assets/video-loop/README.md`
- `public/assets/video-loop/seepdeek-loop-01-synthetic-provenance.mp4`
- `public/assets/video-loop/seepdeek-loop-02-governance-review.mp4`
- `public/assets/video-loop/seepdeek-loop-03-graceful-deployment.mp4`

The Demo tab asks the browser to preload all three segments and uses the media readiness and
error events as its source of truth. It plays available segments sequentially, skips missing files,
and returns from segment 03 to segment 01. Replacing a file and refreshing the page requires no
source-code update.

The runtime accepts 16:9 web masters at 1280×720 or larger when their duration is within one 24 fps
frame of ten seconds. The 1920×1080 silent delivery below remains the production target for newly
generated material; the browser player mutes any existing audio track.

Encode web deliveries as H.264 MP4 with a `yuv420p` pixel format and fast-start metadata. Keep each
file silent and use the same resolution, frame rate, color space, and compression profile so the
browser does not flash or resize between segments.

## Acceptance checklist

- Each Veo source lasts 8.00 seconds.
- Each conformed web master lasts 10.00 seconds within one frame.
- All files use 1920×1080 resolution and 24 fps playback.
- All files use the same camera height, lens, dolly speed, color grade, exposure style, and grain.
- Critical action and handoff targets remain legible in both the central 4:5 crop and full 16:9
  frame.
- The operator, cart, cases, and seal plush retain the same scale, appearance, and placement.
- Segment 01’s last frame matches segment 02’s first frame.
- Segment 02’s last frame matches segment 03’s first frame.
- Segment 03’s last frame matches segment 01’s first frame.
- No generated text, logos, trademarks, visible overlaid watermarks, recognizable interfaces, or
  audio remain; the platform-required SynthID provenance remains intact.
- Each two-second terminal hold remains visually stable and reads as an intentional buffering beat.
- The sequence 01 → 02 → 03 → 01 loops without a flash, crop shift, or exposure jump.
- The operator’s face and identifying features never appear.
- A manual reduced-motion playback test starts paused and responds to the visible Play control.
- The site retains its fictional-parody disclosure and HTML overlay copy above every video.
