# devtools-hub

## How it works

Astro hosts the tool pages. The browser sends requests directly to the URL selected by the user. The response formatter reads a body once, including malformed JSON.

Start with [src/features/api-tester/response.ts](src/features/api-tester/response.ts).

## Build and verify

Use Node 24. Run these commands from the repository root.

```sh
npm ci --ignore-scripts
npm run build
```

The web output is in `dist/`. Use a local test endpoint to try JSON, invalid JSON and plain text.

The root amplify.yml builds the web client only. It does not create a backend, a database or a proxy. Keep local .env files out of Git.
