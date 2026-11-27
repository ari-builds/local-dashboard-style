# Shipping Summary — Client estimators, Lumi Edits, Klaudius

## Current state (updated 2026-11-20)

Everything below is live. No paid services, no card collection, no invented contact data. Payments are honest demo intents only.

### Estimator sites (7) — GitHub Pages

| Site | Live estimate page | Real phone on site | Lead delivery |
|------|--------------------|--------------------|---------------|
| B&J Elite Exterior Cleaning | `https://ari-builds.github.io/elite-exterior-cleaning-site/estimate/` | (770) 744-0271 (Justin Hall) | shared endpoint |
| Fresh Lines Painting LLC | `https://ari-builds.github.io/fresh-lines-painting-site/estimate/` | none — CTAs route to working contact form | shared endpoint |
| ProSoft of Texas | `https://ari-builds.github.io/prosoft-of-texas-site/estimate/` | (281) 235-7491 (Charlie Dwiggins) | shared endpoint |
| Quality Stone Counters Corp | `https://ari-builds.github.io/quality-stone-counters-site/estimate/` | (336) 844-0585, second (786) 985-9559 | shared endpoint |
| Fort Payne Roofing LLC | `https://ari-builds.github.io/fort-payneroofing-clone/estimate/` | (256) 630-5125 | shared endpoint |
| Summit Ridge Roofing Solutions | `https://ari-builds.github.io/summitridge-roofing-clone/estimate/` | none — CTAs route to `../#contact` | shared endpoint |
| Outreach Roofing and Construction | `https://ari-builds.github.io/outreach-roofing-clone/estimate/` | (918) 850-9992 (Jason Jeffries) | shared endpoint |

All 7 share the framework-free 4-step configurator: one decision per screen, persistent SVG preview, live unit-rate pricing with ±5%/+8% band, itemised extras, contact fields only on the final step, keyboard nav, `aria-live`/`aria-pressed`, reduced-motion support. `netclicks-os/tools/smoke-estimators.cjs` passes across all 7 (price changes on surface/size/extra, step flow, validation, confirmation with server reference, no console errors).

**Lead storage verified in production:** a real non-smoke UI submission on the live B&J estimator returned reference `EC-5358` and moved `/api/lead/health` from `count: 1` to `count: 2` with `smoke:false`. The stored record used name "Storage Verification" so it can be identified and removed if desired. Automated QA uses `body.meta.smoke === true`, which returns success without storing.

**Honesty fixes this session:**
- `fresh-lines-painting-site` commit `8a2f4f9` — removed fake `(803) 555-0123` published as live contact info; header/mobile/hero CTAs now point to the working contact form; removed fake phone prefill and placeholder.
- `summitridge-roofing-clone` commit `04689a4` — removed fake `(720) 555-0100` everywhere including JSON-LD; removed fabricated "5.0 Google rating / 50+ reviews" claims and three fake named testimonials; replaced the reviews section with honest "Our approach" content.
- `summitridge-roofing-clone` commit `c8217cf` — removed three more "5 Star Rated" marquee claims and a leftover "5-star rated" meta description; added a correctly scoped favicon (browser was falling back to a 404 on the domain root).
- Fort Payne's testimonials were left intact — they name real people and reference "Michael", "Junior" and the actual business, so they appear scraped from the real source rather than invented.
- Outreach Roofing carries a JSON-LD `aggregateRating` of 4.9/30 with no on-page reviews — flagged as unverified, not changed (may be real source data).
- `(770) 555-0123` etc. remain ONLY as input placeholders showing phone format on contact/estimate forms — the 555 range is reserved for fictional use and is not presented as business contact info.

**Dead-link cleanup (all pushed & live):**
- `fresh-lines-painting-site` `04e1a2d`, `summitridge-roofing-clone` `d594a02`, `quality-stone-counters-site` `4b1e798`, `fort-payneroofing-clone` `e3a17ed` — every in-page/nav CTA now points to a real destination: Fort Payne's dead `/quote`, `/services/*`, `/privacy`, `/terms` links route to `estimate/`, `#services`, or honest plain text; Quality Stone's 5 service deep links got real anchor IDs; Summit/Fresh Lines footer links fixed.
- `fort-payneroofing-clone` `0d949a4` — removed a fabricated "Before & after" section that had no real photos (only filename placeholders + 4× 404); real photos remain in "Recent work". Removed a hero-video swap to a non-existent wide video/poster; one real cut now used everywhere.
- **Outreach links deliberately left as SPA routes** (`../services/`, `../about/`, `../contact/`): browser-verified that its `404.html` fallback resolves them correctly, while the SPA home page has no `#services`/`#about`/`#contact` anchors.

**Visual/animation review (mobile 390×844 + desktop 1440×900):** all four changed sites load with **0 console errors and 0 horizontal overflow**. Reveal animations fire correctly; Fort Payne's remaining hidden reveals are in inactive SPA views (expected). Screenshots in `AppData/Local/Temp/opencode/shots/`.

### Lumi Edits clone — real video tool

**Live:** `https://lumi-edits-clone.vercel.app` · **GitHub:** `https://github.com/ari-builds/lumi-edits-clone` · latest commit `00dddfe` (deployed to production 2026-11-20)

- Real browser editor (multi-clip timeline, transitions, motion keyframes, audio gain/fades, styled captions, hook/CTA, trim/crop/look, local export), camera with countdown/multi-take, cover editor, post kit, styles, chat, review notes/versions/approve, honest pay page.
- Neon Postgres + Neon Object Storage presigned PUT. No npm deps/build step.
- `GET /api/health` returns `200 {"ok":true,"service":"lumi-edits"...}`; `GET /api/lead/health` returns `200` with the live count.
- `smoke:flow` is 8/8 locally and on the earlier production run. The current `smoke:parity` script reports 2 passed / 1 skipped / 1 expected local-only failure (no S3 env locally); the live presigned PUT check is verified separately as 201 with `uploadUrl`/`publicUrl`.
- End-to-end UI verified on mobile viewport: register → new reel → upload clip → trim → title → brief → create → "Reel created", no app 404s or console errors.
- Real export verified: uploaded MP4 → edited MP4 stored at object storage, `HEAD 200`, `video/mp4;codecs=avc1.42002a,mp4a.40.2`, 95,730 bytes, reel status `review`, 1 version.
- Removed the dead share button — it generated a `/r/:id` link with no backing route, which was the source of stray `{"error":"not found"}` reports.
- **Storyboard approval gate is real:** a new reel starts at `stage='storyboard'`; export returns `409` until approval; a plan revision resets approval and requires re-approval. Verified by `npm run smoke:plan` (**8 passed, 0 failed** locally).
- `api/reels.js` now sanitizes DB/network errors via `safeError()` so a connection string can never leak into a client response.
- Voiceover option on the Styles tab is now labelled "AI voiceover (preference only) — Saved to your brief; no voice is generated locally", matching the capability banner. No fake AI generation is claimed.
- Environment names only (never pasted in chat): `DATABASE_URL`, `S3_BUCKET`, `AWS_REGION`, `AWS_ENDPOINT_URL_S3`, `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`; optional `RESEND_API_KEY`, `LEAD_TO_EMAIL`, `LEAD_FROM_EMAIL`.
- Hobby plan caps at 12 serverless functions: 15 `api/*.js` files = 12 deployable handlers + 3 shared helpers (`_db`, `_s3`, `_catalog`). Do not add a new handler without replacing one — shared code goes in `lib/` or a `_.*.js` helper.
- `vercel dev` fails on this Windows host with `EPERM ... symlink`; use `npm run local` (zero-dependency `tools/local-server.cjs`) instead. Local smokes: `smoke:plan` 8/8, `smoke:flow` 8/8, `smoke:editor` 7/7, `smoke:parity` 2 passed / 1 skipped / 1 expected local-only failure (no S3 env locally); the presigned PUT check passes live.
- **Edit studio upgrade (`00dddfe`):** `app/edit-model.js` is a pure shared model (timeline/trim/transition/motion/audio/caption helpers); `app/editor.js` now renders one canvas pipeline for both muted preview and export, with fade/wipe/slide/zoom transitions, interpolated pan/zoom/rotate keyframes, per-clip volume/fade/mute, and per-caption position/size/color/weight. Edits persist on this device in `localStorage` under `lumi_edits_v1`; nothing is uploaded until export. The preview and export use the same renderer, so preview fidelity is honest (preview is muted; real audio is in the exported file).
- `npm run smoke:editor` is a zero-network model test (7/7) covering time parsing, preset and custom keyframes, transition/audio clamping, manual timeline offsets + reflow, styled caption round-trips and `defaultEdit()` construction.

**Still unavailable locally:** link-based rendering, AI voiceover, trending-music licensing, reference matching, background cutout, Hook pack generation, human replies, revision execution. Local export needs `MediaRecorder` + `canvas.captureStream()`; cross-origin media without CORS can taint the canvas.

### Klaudius clone — real free tool at root

**Live:** `https://klaudius-clone.vercel.app` · **GitHub:** `https://github.com/ari-builds/klaudius-clone` · branch `master`, latest `d3a9dc1` (deployed to production 2026-11-20)

Converted from a marketing demo into a genuinely usable personal tool:
- Root URL serves the dashboard (not the landing page). `app/index.html` and `app/app.js` use absolute `/app/` asset paths.
- "Build a site from real details" form creates target → lead → published preview using **only** details the user supplies — no invented phone numbers, hours, addresses or photos. Shared generator `lib/site.js`.
- Region-only calls produce a clearly labelled `sample:true` site with a `Sample preview` badge; real-detail calls produce `sample:false` with note "Preview created from the details you entered. No email was sent."
- Outreach is honest drafts with a `mailto:` "Open in email" action; nothing is sent automatically. Receptionist is an explicitly labelled demo script. Build runs actually build sites for leads without one.
- Stats relabelled to "Leads in CRM", "Pitch drafts", "Marked sent" — no "pitches sent" or "replies" claims.
- Commits: `53bff9e` (honest rewrite + real-detail form), `0904ce1` (fixed NOT NULL `score` on real-detail freebuild), `dfba6d7` (serve tool at root), `d3a9dc1` (working private preview links, honest review provenance, mobile table fix, inline favicon).
- Verified live: real data → `201`, `O'Brien Plumbing`, `sample:false`, site HTML contains the supplied phone/about/hours and no fake `555`/`Real photos, real details` claims; region-only → `201`, `Fennel & Fig Cafe`, `sample:true`; browser form → "Preview ready" + working site link, no bad responses.
- Private previews are served only through `/api/site?slug=…&token=…`; `/site/{slug}` returns 404 until a human explicitly publishes. Draft bodies and the review queue now use the tokenized preview URL, so links actually open. `baseUrl()` prefers request headers over `VERCEL_URL`.
- Review queue shows "Open private preview" for site approvals and states exactly which supplied fields produced each draft. No send is possible before approval; only a human's explicit confirmation sets `sent_at` and `status='sent_by_user'`. Replies are never inferred.
- `npm run smoke` (**16 passed, 0 failed** locally): source-required intake, verified lead creation, tokenized preview 200, public 404 before publish, grounded draft with working preview link, review tasks, no send before approval, client `sent_at` rejected, approval, manual send confirmation, follow-up draft, real run counts, explicit publish.
- Neon project `ancient-grass-11754959`, database `klaudius`, 7 tables. Connection string stored locally only (gitignored `.env-values.json` and a temp file); never printed.
- Hobby plan has 12 `api/*.js` files (11 functions + `_db.js` helper) — do not add another function without replacing one.

### Final visual/animation + production verification (2026-11-20)

- Headless Chrome CDP review at true **390×844** and **1440×900** (device-metrics emulation, not just window size) for both apps, exercising Review/Sites and New-reel/Styles views: **0 console/page errors and 0 horizontal overflow**; all static assets return 200.
- Klaudius's mobile Sites table was widening the layout viewport to 722px. Fixed with `overflow-wrap:anywhere`, `max-width:100%`, tighter cell padding and `min-width:0` on actions at ≤768px. Re-verified at 390px: `scrollWidth=390`, `innerWidth=390`.
- Added an inline SVG favicon to Klaudius so the browser no longer requests `/favicon.ico` (the console error is gone).
- Animation review: Klaudius uses 2 keyframes (`queueIn`, `badgeSettle`) plus 0.2s transitions on buttons, rows and nav; Lumi uses 6 keyframes plus 0.12–0.18s transitions. Under `prefers-reduced-motion: reduce` both apps drop to **0 animated nodes** in a dedicated browser run — the CSS media queries work.
- Production verification after deploy: Lumi shell, client, styles, styles API, lead health and presigned PUT all return 200/201 (live lead count 2). Klaudius shell, client, styles, targets API, review API, tokenized private preview and published example site all return 200; an unpublished `/site/{slug}` still returns 404.
- Editor-specific review after `00dddfe`: opened the real Edit sheet on a fresh reel at **390×844** and **1440×900**, then exercised clip selection, motion preset, add keyframe, audio gain, add/apply captions, duplicate and remove. **0 JS exceptions, 0 horizontal overflow, 0 animated nodes under reduced motion.** The only console errors were `ERR_NAME_NOT_RESOLVED` from the deliberately invalid test source URL used to create the review reel (no real media in the test fixture); the UI correctly showed "Preview unavailable" instead of faking playback.
- Screenshots and the zero-dependency CDP harnesses live in `AppData/Local/Temp/opencode/cdp-shots/`, `cdp-review.cjs`, `cdp-review-editor.cjs` and `cdp-style.cjs` (review tooling, not part of the repos).

## Not done / blocked

- **OpenReply** — `.env.meta` is 0 bytes. When the user says "done": silently read `/home/arian/openreply/.env.meta`, push to Vercel production + preview and `/home/arian/openreply/.env`, restart worker, verify webhook. Then resolve email transport and `ALLOWED_EMAILS`. Live baseline `https://openreply-eight-chi.vercel.app` is green.
- **DeviceBridge** — needs an always-on host; WSL2 stops when Windows sleeps.
- **DNS** — deferred by user.
- **Security backlog** — revoked S3 secret remains in public git history at commit `9a14ae6`; credential revoked, history not purged. Roboflow CLI token was pasted into chat earlier and should be revoked.
- **Prices/rates/service areas** — unit rates are consistent but no external source of truth was supplied; treat them as configurable estimates, not verified quotes. Outreach's 4.9/30 JSON-LD rating is unverified.
- **Smita Chaddha** and **Nevans Outdoor** — skipped as requested.

## Next steps

1. Lumi core parity with `lumiedits.app` is now end-to-end usable: auth → reels → upload/camera/link → trim/crop/look/caption → storyboard approval → local export → review notes/versions/approve. Remaining gaps are the hosted-only features listed above. Every future change still needs a style **and** animation review (mobile + desktop, console/overflow/reveal checks) — not just structure.
2. Ask the user for real phone numbers/prices/service areas where data is unverified; update only with sourced facts. The "Storage Verification" lead can be deleted from production on request.
3. When user says OpenReply is "done", run the silent deploy sequence above.
4. Apply DNS records when provided; decide on git-history purge for the revoked credential.

## Control Center + AI Video Studio session (2026-11-21/22)

- **Live dashboard:** `http://127.0.0.1:4875/` (local-only server `C:\Users\Arian\control-center-server.cjs`, page `C:\Users\Arian\control-center.html`). Shows 19 systems, 7 open items with exact next moves, 7 live probes (auto-refresh 60 s) and 8 allowlisted on-demand smoke checks with a 5-minute cap. Opening the HTML directly via `file://` still works as an offline snapshot. Verified 0 JS errors and 0 horizontal overflow at 1440×900 and 390×844; the `lumi-editor` on-demand check returned exit 0 in 136 ms. No secrets in the page or API.
- **New "Memory & Fleet Observatory":** `C:\Users\Arian\memory-observatory.html` — self-contained analytics dashboard built with the `build-dashboard` skill pattern (KPI cards, four interactive charts, View/Search filters, sortable 25-row table, open items, copy commands). Explicitly anchored on the **big memory**: `C:\Users\Arian\igloo_room_build_memory.json` (109.2 MB, session `ses_ecd2746d7ffe7zY4Bykv41XEf0`, 4,625 messages, 353 user turns, 31,473,410 input / 1,402,614 output / 469,094 reasoning tokens, 3,752 tool calls across 13 tool types, 361 URLs, 47 compactions, outcome succeeded) plus the primary export `ses_e1f0b2521ffeP5GKkQcdOgdQlg`, the README/persistent-memory index, the 206-file master memory root and `search_sessions.py`. Charts: memory message composition, fleet health (filter-aware), real git commit cadence, verification pass rates. Data extracted from the exports on 2026-11-27 into `AppData\Local\Temp\opencode\memory-stats.json` and `fleet-stats.json`. Verified at 1440×900 and 390×844: 0 JS errors, no overflow, filters/sorting/copy work, Chart.js loads from CDN and a complete inline fallback renders when the CDN is blocked. Opened in the browser. After the user rejected the first visual pass, the dashboard was redesigned from the Open Design `dashboard`, `live-dashboard`, `flowai-live-dashboard-template`, `trading-analysis-dashboard-template`, `stock-dashboard.html` and `crypto-dashboard.html` references: 220px sidebar, 44px sticky topbar, hairline KPI grid, compact panels, tabular data, muted dark palette; no neon gradients/glows/card shadows. Reverified after the redesign: 25 records, 7 open items, 3 memory legend entries, 0 JS errors and no horizontal overflow at both viewports; CDN-blocked fallback still renders 1 ring plus 9 cadence bars offline. Computed-style check confirmed 220px sidebar, 44px topbar, 34px page title, 28px KPI values, 8px card radius, 4px badge radius, 12.5px table font, 4 charts and only the expected `conic-gradient` fallback.
- **AI Video Studio:** newest published release including betas is `v0.1.0-beta.17` (published 2026-11-20, prerelease, not draft); verified against the full releases list, not `main`. `SETUP.md` and `AGENTS.md` were read from that tag first. Release ZIP SHA-256 matched. Fresh install at `C:\Users\Arian\ai-video-studio`; studio running at `http://127.0.0.1:4870` (HTTP 200). Project-local `.venv`, pinned Pillow, `npm ci` (0 vulnerabilities) and HyperFrames render browser; no system-wide installs and nothing published.
- **Studio validation:** full synthetic smoke passed (source → two-cut assembly/time map/script → HyperFrames check with 0 errors → 5.0 s MP4). Demo project `setup-demo` created, nothing approved. Catalog validators pass on empty libraries. Unit tests 255/273: the 18 errors are all `WinError 1314` symlink fixtures requiring Windows Developer Mode, which was **not** enabled without user approval. Check warnings: 7 layout, 3 craft, 0 errors; a non-fatal browser-close timeout during render.
- **Capability limits:** on-device transcription is Apple Silicon only and reports `unsupported_platform` here — use a word-timed transcript or an explicitly authorized tool. Browser access, image generation and external accounts must be checked in chat; no paid services used.
- **Fleet verification re-run:** estimators 7/7 sites pass after a real fix; Lumi `smoke:plan` 8/8 (local), `smoke:flow` 8/8 and `smoke:parity` 10/10 on live Vercel, `smoke:editor` 7/7; Klaudius honesty smoke 16/16. Local servers used: Lumi 3000, Klaudius 3101. **Port 3001 is occupied by an unrelated `mem0-mcp` supergateway process — do not kill it; pass `BASE_URL=http://localhost:3101` for Klaudius smokes.**
- **Bug fixed locally (not committed or deployed):** `C:\Users\Arian\summitridge-roofing-clone\estimate\index.html` favicon was `/summitridge-roofing-clone/logo.png` (root-relative), causing `ERR_FILE_NOT_FOUND` in the estimator smoke. Changed to `../logo.png`, which resolves correctly both locally and on GitHub Pages. Re-run confirms all estimator checks pass. Commit/push/deploy pending user approval.
- **Still blocked:** `lumiedits.app` API needs verifiable owner access or the user's own `lumi_session.k` from a signed-in browser; auth is a localStorage key with `x-lumi-k` header, not a cookie. No watermark, payment or session bypass was attempted.

## Dashboard reference-style port (2026-11-27, local only)

- Rebuilt `C:\Users\Arian\memory-observatory.html` in the confirmed five-reference style: warm paper `#F5F4F0`, near-black ink, one forest accent, 14–22px radii, quiet Inter Tight/Manrope type, hairline KPI strip, expand-in-place rows, inline SVG icons, restrained motion and reduced-motion support.
- PC shell is now `220px nav + fluid main + 380px sticky focus rail` with a `60px` topbar. At 1100–1439px the five-column table hides Group/Detail to prevent overflow; below 1100px the nav becomes a 64px icon rail and the rail stacks; at 390px the layout becomes a phone shell with fixed bottom tabs and a `72px` action bar using safe-area inset.
- Preserved all real data: 25 systems, 7 open items, big-memory session `ses_ecd2746d7ffe7zY4Bykv41XEf0`, 109.2 MB export, 4,625 messages, 3,752 tool calls, 361 URLs, 47 compactions, four charts with offline fallbacks, recall commands and explicit “static snapshot / no live data calls / nothing sent” honesty.
- New focus rail: selecting a row updates the record detail and live count; three local-only actions (open source, copy detail, queue for review) with `aria-live` status. No message or email is sent.
- Verified with `C:\Users\Arian\.cursor\skills\dashboard-reference-style\scripts\check-style.cjs` → `OK`; Playwright at 1440×900, 1280×800, 1024×768 and 390×844 → 0 JS errors, 0 document overflow, 25 rows and 7 open items. CDN-blocked run renders inline fallback rings/bars at every viewport. Row selection, filters, search, compact mode, keyboard `1–3` and local review queue all work.
- Updated `C:\Users\Arian\.cursor\skills\dashboard-reference-style\PC-ADAPTATION.md` with the 1100–1439 compact-table rule and the `min-width:0` / `overflow-wrap:anywhere` requirement for long IDs and URLs. Verification scripts: `dashboard-style-study\verify-observatory.cjs`, `verify-observatory-offline.cjs` and `inspect-overflow.cjs`.
- No commit, push, deploy or system-wide change was made.
