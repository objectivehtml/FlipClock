---
"flipclock": minor
---

The ES build no longer bundles `solid-js`, `goober` and `date-fns`. They are installed from `dependencies`, so audit tools and dependency updates reach them. The UMD build stays self-contained. Raises the minimums to `solid-js` 1.9.20, `goober` 2.2.0 (reads `window.__nonce__` for a Content Security Policy nonce) and `date-fns` 4.4.0.
