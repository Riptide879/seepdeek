# Contributing

## Development setup

Use a Node.js version listed in `package.json`, then install the locked dependencies:

```bash
nvm use
npm ci
npm run dev
```

The development server prints its local URL and reloads the page when source files change.

## Quality checks

Run the complete local gate before proposing a change:

```bash
npm run lint
npm run format:check
npm run typecheck
npm test
npm run build
```

Add behavior-focused tests for interactive changes. Preserve keyboard access, visible focus,
reduced-motion behavior, meaningful labels, and the explicit parody disclaimer. Keep fictional
claims clearly fictional and do not add real credentials, private data, or unverified allegations.

## Change descriptions

Describe what changed, why it changed, how it was verified, and any known limitation. Use a
specific commit subject rather than a generic status message.
