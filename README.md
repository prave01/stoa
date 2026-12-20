# Stoa

A 30-day self-improvement app for iPhone: daily habits, urge timer, body, work and mind plans, and an AI coach.

Plain HTML, CSS and JavaScript with no build step. Plan text is in `content.js`, logic in `app.js`. Progress stays in the browser's local storage. Coach requests go from the device straight to OpenRouter with the user's own key.

Run locally with `python3 -m http.server`. Bump the cache name in `sw.js` on each release.
