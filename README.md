# Local dashboard style + Memory Observatory

A local-only reference implementation of the warm-paper dashboard style learned from five confirmed UI references, plus the rebuilt `memory-observatory.html`.

## Contents

- `memory-observatory.html` — self-contained static dashboard, PC + phone layouts, big-memory citations, four charts with offline fallbacks.
- `.cursor/skills/dashboard-reference-style/` — reusable skill with reference data, PC adaptation rules, a verified template and a static style linter.
- `dashboard-style-study/` — Playwright verification scripts for 1440×900, 1280×800, 1024×768 and 390×844, plus a CDN-blocked offline check.
- `SHIPPING_SUMMARY.md` — local shipping record for related tools and verification history.

## Style system

Warm paper, near-black ink, one forest accent, 14–22px radii, quiet Inter Tight/Manrope type, hairline KPI strip, expand-in-place rows, inline SVG icons, restrained motion and reduced-motion support.

Desktop shell: `220px` nav + fluid main + `380px` sticky focus rail with a `60px` topbar. Phone shell: fixed bottom tabs plus a safe-area action bar.

## Verify

```powershell
node .cursor\skills\dashboard-reference-style\scripts\check-style.cjs memory-observatory.html
$env:NODE_PATH="C:\Users\Arian\netclicks-os\node_modules"
node dashboard-style-study\verify-observatory.cjs
node dashboard-style-study\verify-observatory-offline.cjs
```

The verification scripts expect Playwright's `chromium_headless_shell-1254` at its local cache path; edit `EXE` in each script if your browser revision differs.

## Honesty

This is a static snapshot. Every dashboard value was parsed from local memory files or recorded command output. No live data calls are made by the dashboard itself. Chart.js is optional; inline fallbacks render when the CDN is unavailable. The review-queue action is local only and never sends a message.

No secret values are included. Some file paths, session IDs and a personal email address appear because they are part of the local provenance record.
