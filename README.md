# SeepDeek

SeepDeek is an independent interactive parody of an artificial-intelligence lab from a pessimistic
timeline. The site combines a product landing page, an eleven-scene looping archive, and two
three-part video loops for Gemini Veo footage. It is not affiliated with any referenced company.

Reading time: approximately four minutes.

## Contents

- [Prerequisites](#prerequisites)
- [Quick start](#quick-start)
- [Commands](#commands)
- [Quality gates](#quality-gates)
- [Configuration and secrets](#configuration-and-secrets)
- [Field Archive timing](#field-archive-timing)
- [Demo assets](#demo-assets)
- [Browser support](#browser-support)
- [Troubleshooting](#troubleshooting)
- [Project policies](#project-policies)
- [Trademark and content notice](#trademark-and-content-notice)

## Prerequisites

- Node.js `20.19+`, `22.13+`, or `24+`. The repository includes `.nvmrc` for Node 24.
- npm 10 or newer.

## Quick start

```bash
nvm use
npm ci
npm run dev
```

Vite prints the local development URL after startup and updates the page when source files change.

## Commands

| Command                | Purpose                                              | Successful result                                 |
| ---------------------- | ---------------------------------------------------- | ------------------------------------------------- |
| `npm run dev`          | Start the local Vite development server.             | Vite prints local and network URLs.               |
| `npm run build`        | Type-check and create the production bundle.         | Vite writes optimized files to `dist/`.           |
| `npm run preview`      | Serve the completed production bundle locally.       | Vite prints a preview URL.                        |
| `npm run lint`         | Run ESLint with warnings treated as failures.        | The process exits with code 0 and no diagnostics. |
| `npm run format`       | Format supported project files with Prettier.        | Prettier reports each checked or changed file.    |
| `npm run format:check` | Verify formatting without changing files.            | The process exits with code 0.                    |
| `npm run typecheck`    | Run strict TypeScript checks without emitting files. | The process exits with code 0 and no diagnostics. |
| `npm test`             | Run the Vitest suite once in a browser-like DOM.     | Vitest reports every test as passed.              |
| `npm run test:watch`   | Re-run affected tests during development.            | Vitest remains active and reports each run.       |

## Quality gates

Run these commands before submitting a change:

```bash
npm run lint
npm run format:check
npm run typecheck
npm test
npm run build
```

Tests use Vitest, jsdom, and React Testing Library. Prefer queries based on roles, labels, and visible names so tests reflect accessible behavior.

## Configuration and secrets

The site requires no environment variables. If future integrations add credentials, document each variable in `.env.example`, keep real values in an ignored `.env.local`, and expose only intentionally public values through Vite's `VITE_` prefix.

## Field Archive timing

The Field Archive advances every ten seconds by default. Its non-fullscreen controls accept a whole
number from 3 through 60 in the “Seconds per slide” field. A valid change restarts the current
slide’s timer; invalid input leaves the last valid interval active and displays a persistent error.
Fullscreen presentation mode hides the timing field while retaining its last valid value.

## Demo assets

The Demo tab expects six ten-second H.264 MP4 web masters across `public/assets/video-loop/` and
`public/assets/video-loop-2/`. It
accepts 16:9 video at 1280×720 or larger when the duration is within one 24 fps frame of ten
seconds, and it always mutes playback. Current Veo 3.1 generations run for eight seconds at 1080p,
so the production guide adds a deterministic two-second terminal-frame hold. Exact filenames,
continuity instructions, Veo prompts, overlay copy, and acceptance checks are defined in
[`docs/GEMINI_VEO_LOOP_PROMPTS.md`](docs/GEMINI_VEO_LOOP_PROMPTS.md) and
[`docs/GEMINI_VEO_LOOP_2_PROMPTS.md`](docs/GEMINI_VEO_LOOP_2_PROMPTS.md). The interface checks local
media availability when it loads and shows an intentional “Awaiting transmission” panel for missing
segments. Adding correctly named files and refreshing the page requires no source-code change.

## Browser support

The production site targets the current and previous major versions of Chrome, Edge, Firefox, and Safari. Interactive controls must remain usable with a keyboard, visible focus, zoom, and reduced-motion preferences.

## Troubleshooting

- If npm reports an engine mismatch, switch to a supported Node.js version and reinstall dependencies with `npm ci`.
- If the default development port is occupied, run `npm run dev -- --port 5174`; Vite reports the selected URL.
- If dependency state becomes inconsistent, remove `node_modules` and run `npm ci`. Keep `package-lock.json` unchanged unless dependencies intentionally change.

## Project policies

- [Contributing guide](CONTRIBUTING.md)
- [Security policy](SECURITY.md)
- [Code of conduct](CODE_OF_CONDUCT.md)
- [License notice](LICENSE)
- [Asset provenance and image prompts](docs/ASSET_PROVENANCE.md)
- [Gemini Veo video-loop prompts](docs/GEMINI_VEO_LOOP_PROMPTS.md)
- [Gemini Veo video-loop 2 prompts](docs/GEMINI_VEO_LOOP_2_PROMPTS.md)

## Trademark and content notice

Company and product names appear only as satirical references. Fictional claims on the page should remain clearly humorous and must not present invented conduct as verified fact.
