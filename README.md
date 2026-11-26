# AminMovie — Media Catalog Crawler

Node.js 22 serverless catalog adapter with Persian RTL API console. Zero third-party runtime dependencies. No media proxy or storage. Use only for sources and media you have permission to access and distribute. Media URL output is disabled unless explicitly enabled and approved CDN hosts are configured.

## Run
```sh
npm ci
npm test
npm run build
npm start
```
Open http://127.0.0.1:3000. Set API_KEY in a local .env file and run node --env-file=.env server.js. Never commit secrets.

## API
All calls are GET /api/catalog, with Authorization: Bearer <API_KEY> except basic health. Keep the key on your application's backend, not in browser or mobile code.
- action=health : service liveness, not upstream verification
- action=health&live=1 : live source connectivity
- action=search&q=Example : search results
- action=browse&type=movie&page=1 : movie or series listings
- action=detail&id=%2Fexample%2F : metadata and optionally authorized media links
- action=verify&id=%2Fexample%2F : bounded verification of approved links

Use the ID returned by search or browse. Reachable means a successful media-like response, not proof of full playback. Cache is bounded and per instance. For heavy traffic use durable caching and gateway rate limiting.

## Vercel
Framework Other, Node 22, output public. Set a random API_KEY in all environments. Configure approved source origins. Enable media only with distribution authorization and exact approved CDN hosts. Unapproved redirects are rejected.

## Verification
Local tests use synthetic fixtures. Current upstream schema, selectors, actual download URLs, geographic access and live production behavior remain unverified. The parser is a lightweight HTML subset parser.

## 1.1 Preview
- `action=suggest&q=...`: debounced autocomplete UI with bounded results and stale request cancellation.
- `action=featured`: only explicitly recognized movie section of live homepage, source order preserved. No fabricated fallback.
- `action=source-check`: fixed-query connectivity diagnostic, only accessible in Vercel preview. Reports health, match for Shutter Island, and featured section recognition.
- Live validation is a release gate. Existing source selectors remain unverified until a successful real response.
