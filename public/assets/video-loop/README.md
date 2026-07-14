# SeepDeek video-loop drop directory

Place the three final Gemini Veo MP4 files in this directory with these exact names:

1. `seepdeek-loop-01-synthetic-provenance.mp4`
2. `seepdeek-loop-02-governance-review.mp4`
3. `seepdeek-loop-03-graceful-deployment.mp4`

## Installed export mapping

The current supplied exports arrived with their semantic filename labels rotated by one slot.
Visual inspection of their opening, middle, and closing frames verified this playback assignment:

1. Reel 01, Synthetic provenance: `seepdeek-loop-02-governance-review.mp4` (Handoff A → B).
2. Reel 02, Governance review: `seepdeek-loop-03-graceful-deployment.mp4` (Handoff B → C).
3. Reel 03, Graceful deployment: `seepdeek-loop-01-synthetic-provenance.mp4` (Handoff C → A).

`src/content.ts` applies that assignment without rewriting the supplied MP4 files. A future delivery
whose filenames match its footage should restore the direct 01 → 02 → 03 source assignment there.

The Demo tab checks these paths when the page loads. A file becomes playable after its metadata
confirms a 16:9 frame at 1280×720 or larger and a ten-second duration within one 24 fps frame.
Missing files retain the intentional “Awaiting transmission” state, and an unconformed eight-second
Veo source shows an “Invalid video master” message. The player always mutes media, so an audio track
does not prevent playback.

Use the production prompts and acceptance criteria in
`docs/GEMINI_VEO_LOOP_PROMPTS.md`. Generate each 1920×1080 source at Veo 3.1’s supported eight-second
duration, then apply the documented two-second terminal-frame hold. The recommended delivery is a
silent 1920×1080, 24 fps video with an exact duration of ten seconds. Remove generated audio when
preparing a new web master, and retain Google’s platform-required SynthID provenance.
