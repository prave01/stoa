# Stoa

A self-improvement app for iPhone: daily habits, urge timer, body, work and mind plans, and an AI coach.

Plain HTML, CSS and JavaScript with no build step. Plan dates and text are in `content.js`, logic in `app.js`. Progress stays in the browser's local storage. Coach requests go from the device straight to OpenRouter with the user's own key.

Optional sync (`sync.js`) encrypts progress on the device with a passphrase (PBKDF2, AES-GCM) and stores it as one file in the user's own private `stoa-sync` repository.

Run locally with `python3 -m http.server`. Bump the cache name in `sw.js` on each release.

## Daily AI reading

A scheduled Claude task writes `reading/log.json` on the `claude/daily-reading` branch each morning. The app reads that file as data. `node reading/check.mjs` validates it.
