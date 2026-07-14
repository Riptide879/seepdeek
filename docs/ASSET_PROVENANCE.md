# Asset provenance and image prompts

Reading time: approximately five minutes.

## Contents

- [Brand asset](#brand-asset)
- [Generated scenes](#generated-scenes)
- [Prompt set](#prompt-set)
- [Usage constraints](#usage-constraints)

## Brand asset

The project uses a user-supplied `seepdeek.png` source. Local processing cropped its whitespace and
removed the flat white background. The resulting project assets are:

- `public/assets/seepdeek-logo.png`
- `public/assets/seepdeek-mark.png`

No generative process altered the supplied wordmark or seal design.

## Generated scenes

The built-in OpenAI image-generation workflow created ten fictional editorial photographs. Each
source image was resized and encoded as WebP for the presentation loop:

- `public/assets/scenes/compute-hall.webp`
- `public/assets/scenes/night-delivery.webp`
- `public/assets/scenes/boardroom.webp`
- `public/assets/scenes/after-hours.webp`
- `public/assets/scenes/connected-home.webp`
- `public/assets/scenes/cooling-exchange.webp`
- `public/assets/scenes/clinical-triage.webp`
- `public/assets/scenes/learning-hall.webp`
- `public/assets/scenes/container-port.webp`
- `public/assets/scenes/civic-operations.webp`

## Prompt set

### Compute hall

```text
Use case: photorealistic-natural
Asset type: cinematic 16:9 editorial photograph for a fictional satirical AI research lab presentation
Primary request: A vast subterranean artificial intelligence compute lab at 2:17 AM, rows of matte-black server racks glowing with restrained cobalt-blue status lights, one anonymous engineer in a dark jacket seen from behind at a terminal, a small plush white seal perched incongruously on a rolling equipment cart
Scene/backdrop: severe concrete research bunker, exposed cable trays, immaculate but ominous
Style/medium: premium documentary photography, believable real-world tech press imagery, subtle 35mm film grain
Composition/framing: widescreen landscape, strong architectural perspective, subject small in frame, generous dark negative space
Lighting/mood: cold fluorescent practicals and blue rack light, quiet, controlled, faintly dystopian, dry humor
Color palette: graphite, off-black, steel, electric cobalt blue, small white accent
Constraints: no readable text, no logos, no brand marks, no watermarks, no weapons, no gore, no recognizable person, physically plausible equipment
Avoid: cyberpunk neon overload, sci-fi holograms, fantasy machinery, stock-photo smiles, illustration, UI overlays
```

### Night delivery

```text
Use case: photorealistic-natural
Asset type: cinematic 16:9 editorial photograph for a fictional satirical AI research lab presentation
Primary request: A rain-soaked industrial loading dock at night where anonymous logistics workers wheel shrink-wrapped matte-black server racks from an unmarked cargo truck toward a severe research facility; a tiny plush white seal is strapped harmlessly on top of one equipment case
Style/medium: premium investigative documentary photography, physically believable, subtle 35mm grain
Composition/framing: wide landscape, human figures small and anonymous, reflective wet pavement, strong leading lines, plenty of dark space
Lighting/mood: sodium-vapor dock lights mixed with cold cobalt-blue spill, clandestine but mundane, deadpan humor
Color palette: charcoal, wet concrete, muted amber, cobalt blue, small white accent
Constraints: no readable text, no real logos or brands, no watermarks, no weapons, no police, no recognizable faces
Avoid: action movie, cyberpunk, sci-fi holograms, illustration, sensational crime imagery
```

### Boardroom

```text
Use case: photorealistic-natural
Asset type: cinematic 16:9 editorial photograph for a fictional satirical AI research lab presentation
Primary request: A pristine but almost empty corporate boardroom high above a city before dawn; a long matte-black table surrounded by vacant chairs, one small plush white seal sits at the head position, and a wall-sized screen shows abstract downward cobalt-blue chart lines with no numbers or text
Style/medium: premium architectural and editorial photography, believable corporate press image, subtle film grain
Composition/framing: wide landscape, symmetrical, cool city skyline through windows, dramatic negative space
Lighting/mood: predawn blue hour, controlled, sterile, darkly funny, quiet after a very long meeting
Color palette: graphite, dark navy, smoked glass, restrained electric blue, white accent
Constraints: no readable text, no real logos or brands, no watermarks, no people, plausible room and screen
Avoid: cyberpunk, sci-fi UI, excessive glassmorphism, fantasy skyline, illustration
```

### After-hours office

```text
Use case: photorealistic-natural
Asset type: cinematic 16:9 editorial photograph for a fictional satirical AI research lab presentation
Primary request: A normal open-plan technology office at late evening after everyone has gone home; dozens of computer monitors remain awake with abstract cobalt-blue terminal shapes, ergonomic chairs neatly pushed in, one forgotten coffee cup, and a robotic vacuum paused beneath a desk as if reconsidering its career
Style/medium: realistic technology workplace documentary photography, premium editorial quality, subtle 35mm grain
Composition/framing: wide landscape view down the central aisle, repetitive desks and pools of monitor light
Lighting/mood: ceiling lights mostly off, blue screens, calm and gently ominous, deadpan rather than horror
Color palette: charcoal, dark grey, desaturated beige, cobalt blue
Constraints: no readable text, no logos, no watermarks, no people, no brand-specific hardware
Avoid: robots with faces, sci-fi future office, neon cyberpunk, illustration, messy apocalypse
```

### Connected home

```text
Use case: photorealistic-natural
Asset type: cinematic 16:9 editorial photograph for a fictional satirical AI research lab presentation
Primary request: A modest contemporary suburban kitchen at dawn with ordinary smart appliances all showing the same restrained cobalt-blue standby glow; an untouched breakfast, a phone face-down, blinds half open, and a small plush white seal on the counter beside a folded grocery list turned away so no text is visible
Style/medium: naturalistic cinematic editorial photography, believable lived-in domestic space, subtle 35mm grain
Composition/framing: wide landscape, eye-level, layered view through kitchen to empty dining nook, no people
Lighting/mood: soft grey dawn mixed with cool device lights, familiar, understated, faintly pessimistic and humorous
Color palette: warm off-white, charcoal, pale wood, desaturated blue, cobalt accents
Constraints: no readable text, no logos, no watermarks, no people, no brand-specific devices
Avoid: haunted house, overt horror, futuristic smart home, neon, illustration, dramatic special effects
```

### Cooling exchange

```text
Use case: photorealistic-natural
Asset type: 16:9 cinematic presentation slide background for the fictional SeepDeek AI parody website
Primary request: create a realistic predawn exterior of a vast AI data-center cooling exchange on a cold high desert plateau, with long rows of dry coolers, restrained vapor, service pipes, and one anonymous technician seen from behind inspecting an ordinary valve; a tiny unbranded white seal plush sits on a closed steel field case as a subtle recurring visual joke
Scene/backdrop: physically plausible contemporary infrastructure, distant dark mountains, no science-fiction architecture
Style/medium: premium editorial infrastructure photography, understated and believable, subtle 35mm grain
Composition/framing: wide 16:9 frame, eye-height 35mm lens, main machinery weighted to the right, darker uncluttered lower-left area reserved for accessible HTML caption overlay, top edge clear for site branding
Lighting/mood: final hour before dawn, graphite shadows, cold cobalt work lights, faint off-white horizon, bleak but calm
Color palette: graphite, steel, muted charcoal, restrained cobalt blue, small off-white accents
Constraints: no embedded words, no letters, no numbers, no logos, no trademarks, no watermark; no identifiable face; realistic scale, plumbing, condensation, and safety barriers
Avoid: cyberpunk neon, holograms, fantasy machinery, dramatic disaster, fire, weapons, flags, surveillance tropes, datamoshing, malformed equipment, oversaturated colors
```

### Clinical triage

```text
Use case: photorealistic-natural
Asset type: 16:9 cinematic presentation slide background for the fictional SeepDeek AI parody website
Primary request: create a realistic empty clinical triage suite in a contemporary hospital just before dawn, with three ordinary self-service assessment kiosks glowing restrained cobalt blue, neatly arranged unused chairs, sealed medical supply carts, and a small unbranded white seal plush placed on the reception counter as a subtle visual joke
Scene/backdrop: physically plausible modern healthcare interior, glass partitions, clean resilient flooring, no patients and no active procedure
Style/medium: premium editorial architectural photography, understated and believable, subtle 35mm grain
Composition/framing: wide 16:9 frame, eye-height 35mm lens, kiosk bank and reception weighted to the right, darker uncluttered lower-left area reserved for accessible HTML caption overlay, top edge clear for branding
Lighting/mood: predawn blue hour through narrow windows, low clinical practical lights, quiet, sterile, mildly pessimistic rather than frightening
Color palette: graphite, cool grey, brushed steel, restrained cobalt, small off-white accents
Constraints: no embedded words, no letters, no numbers, no logos, no trademarks, no watermark; no people, no visible patient data, realistic medical equipment and accessible circulation
Avoid: blood, injury, horror, cyberpunk neon, holograms, humanoid robots, dramatic emergency, weapons, flags, surveillance imagery, malformed furniture, oversaturated colors
```

### Learning hall

```text
Use case: photorealistic-natural
Asset type: 16:9 cinematic presentation slide background for the fictional SeepDeek AI parody website
Primary request: create a realistic empty public university lecture hall after an overnight AI systems lecture, with tiered desks, ordinary dark monitors showing only abstract cobalt blocks, one chalkboard erased almost completely, stacked unopened course packets, and a small unbranded white seal plush sitting in the lecturer's chair as a subtle recurring visual joke
Scene/backdrop: physically plausible contemporary classroom with acoustic panels, practical cabling, and tall predawn windows
Style/medium: premium editorial architectural photography, understated documentary realism, subtle 35mm grain
Composition/framing: wide 16:9 frame from the rear aisle at eye height with a 35mm lens, lectern and screens weighted to the right, darker uncluttered lower-left area reserved for accessible HTML caption overlay, top edge clear for branding
Lighting/mood: blue predawn window light and a few dim practical desk lights, quiet, institutional, faintly absurd
Color palette: graphite, worn wood, cool grey, restrained cobalt blue, off-white paper accents
Constraints: no embedded words, no legible writing, no letters, no numbers, no logos, no trademarks, no watermark; no people; realistic furniture, monitors, and cable routing
Avoid: cyberpunk neon, holograms, fantasy interfaces, humanoid robots, dystopian destruction, graffiti, flags, weapons, malformed chairs, oversaturated color
```

### Container port

```text
Use case: photorealistic-natural
Asset type: 16:9 cinematic presentation slide background for the fictional SeepDeek AI parody website
Primary request: create a realistic automated container port at blue hour with physically plausible gantry cranes, orderly unbranded shipping containers, a single autonomous yard vehicle stopped beneath a cobalt work light, and a small unbranded white seal plush visible inside an empty checkpoint booth as a subtle recurring visual joke
Scene/backdrop: contemporary working harbor with dark water and a faint industrial skyline, no disaster and no suspicious activity
Style/medium: premium editorial logistics photography, understated documentary realism, subtle 35mm grain
Composition/framing: wide 16:9 frame from a slightly elevated operations walkway with a 35mm lens, cranes and vehicle weighted to the right, darker uncluttered lower-left area reserved for accessible HTML caption overlay, top edge clear for branding
Lighting/mood: predawn blue hour, restrained cobalt safety lights and low amber practicals, efficient, empty, faintly ominous
Color palette: graphite, weathered steel, muted charcoal, restrained cobalt, sparse warm amber accents
Constraints: no embedded words, no letters, no numbers, no logos, no trademarks, no watermark; no identifiable people; containers have blank surfaces; realistic crane geometry, lane markings without writing, safety rails, and vehicle proportions
Avoid: cyberpunk neon, holograms, military imagery, weapons, flags, smuggling or criminal cues, storm disaster, fire, malformed cranes, floating objects, oversaturated colors
```

### Civic operations

```text
Use case: photorealistic-natural
Asset type: 16:9 cinematic presentation slide background for the fictional SeepDeek AI parody website
Primary request: create a realistic empty municipal operations center before sunrise, with a curved wall of ordinary displays showing only abstract cobalt map-like blocks without labels, rows of vacant ergonomic workstations, neatly parked headsets, one analog emergency binder closed on a desk, and a small unbranded white seal plush seated at the central supervisor console as a subtle recurring visual joke
Scene/backdrop: physically plausible contemporary civic control room, acoustic ceiling, practical cable management, security glass, no emergency underway
Style/medium: premium editorial architectural photography, understated documentary realism, subtle 35mm grain
Composition/framing: wide 16:9 frame at eye height with a 35mm lens, display wall and supervisor console weighted to the right, darker uncluttered lower-left area reserved for accessible HTML caption overlay, top edge clear for branding
Lighting/mood: last hour before dawn, restrained cobalt display glow, dim off-white task lights, orderly, calm, institutionally pessimistic
Color palette: graphite, cool grey, brushed steel, restrained cobalt blue, small off-white accents
Constraints: no embedded words, no letters, no numbers, no logos, no trademarks, no watermark; no people; no readable maps or private information; realistic desks, chairs, displays, and sightlines
Avoid: cyberpunk neon, holograms, military command center, surveillance closeups, disaster footage, flags, weapons, panic, fantasy interfaces, malformed screens, oversaturated colors
```

## Usage constraints

The scenes depict fictional environments and anonymous or absent people. They contain no real company
logos, readable brand text, known individuals, or claims of actual conduct. The project presents them
only as visual elements in an explicit parody.
