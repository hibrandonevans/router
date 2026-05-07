---
'@tanstack/solid-router': patch
---

Fix hydration mismatch for `ssr='data-only'` routes that have a `pendingComponent`. Previously, `resolvedNoSsr` treated `data-only` the same as `ssr=false`, causing the server to render the `pendingComponent` while the client hydrated with the actual component — resulting in a mismatch. Now `ssr='data-only'` routes render `MatchInner` on both server and client (data is already available on the server), while the Suspense boundary fallback is still suppressed on the server for both modes.
