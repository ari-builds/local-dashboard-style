# Reference data — five dashboard/configurator apps

These are the five URLs the user confirmed as the correct dashboard/UI references on 2026-11-27. They came from the 2026-11-15 AgentMail set recorded in `C:\Users\Arian\site-inventory.json` under "23 Emailed Review Sites"; they are distinct from the 25 site-clone URLs.

Live fetches were saved to `C:\Users\Arian\dashboard-style-study/<slug>/index.html` on 2026-11-27. Measured DOM/CSS evidence lives in `C:\Users\Arian\site-reviews\dashboard-anatomy.json`, `dashboard-steps.json`, `forms-probe.json`, `motion.json`, and the human notes in `DASHBOARD-UI-PATTERNS.md` / `FORMS-AND-PORTALS.md` / `DASHBOARD-REVIEW.md`.

## 1. Hello Friend Pi — Oakline Kitchen Planner

`https://hello-friend-pi.vercel.app/`

- Role: 3D kitchen configurator; six steps, one decision per screen.
- Body: `rgb(246,244,240)` paper, `rgb(28,32,29)` ink, Manrope 15px.
- CSS custom props: `--paper:#F6F4F0`, `--card:#FFFFFF`, `--ink:#1C201D`, `--muted:#6A6D67`, `--line:#E2DED6`, `--accent:#2E4A39`, `--accent-soft:#E3EBE5`, `--f: Manrope, system-ui…`.
- Desktop 1440×900: `.app` is exactly `560×900`, centered, `display:grid`, `grid-template-columns:532px`, zero page scroll. Header 58px, preview 532×369 radius 22px, panel 540×396, footer 532×77, primary button 532×54 pill.
- Mobile 390×844: same rows, app 390×844, preview 362×346, button 362×54.
- Radii: 999px, 50%, 16px, 14px, 22px, 10px, 6px, 4px.
- Keyframes: `spin`, `inF`, `inB`, `draw`. Transitions: `border-color .2s`, `transform .12s`, `width .45s cubic-bezier(.2,.8,.2,1)`, opacity fades .5–.6s.
- Media queries: `prefers-reduced-motion:reduce`, `max-height:680px`.
- DOM ids: `stepno`, `bar`, `preview`, `c`, `spec`, `hint`, `panel`, `pricebox`, `price`, `back`, `next`.
- Pattern to copy: verb-first headings, one reassurance line, two-line option cards (`Straight run / One wall, simple and clean`), price band appears at step 1 and updates every click, reassurance triad under CTA.

## 2. 3D Form Showcase — Kinwood Extensions

`https://3dformshowcase.pages.dev/`

- Role: four-question quiz → 3D extension preview → booking.
- Body: `rgb(244,243,240)`, ink `rgb(17,17,19)`, Inter Tight 16px.
- CSS custom props: `--bg:#F4F3F0`, `--card:#fff`, `--ink:#111113`, `--ink2:#5E5E66`, `--ink3:#9A9AA2`, `--line:#E7E6E3`, `--green:#1F9D55`, `--greenSoft:#E8F6EE`, `--amber:#B7791F`, `--amberSoft:#FBF1DF`, `--red:#D2453B`, `--redSoft:#FBECEA`, `--pad:20px/32px`, `--max:1180px`.
- Desktop 1440×2112: sticky `nav.nav` 1440×61; hero 1440×900; true two-column `.grid` 1180×840 with columns `500px 576px`; `#heroView` 576×620 radius 26px. Nav CTA `Get a price` is a 101×40 pill.
- Mobile 390×2424: single column; hero 390×886; grid 390×826; view 350×439; option cards 308×73 radius 18px; CTA 350×58 radius 16px.
- Radii: 99px, 50%, 20px, 26px, 16px, 28px, 18px, 14px.
- Keyframes: `in`. Transitions: `opacity 1s`, `transform .15s`, `background .3s`, `border-color .2s`.
- Media query: `min-width:760px` only — mobile-first, desktop is the enhancement.
- DOM ids: `top`, `heroView`, `how`, `price-it`, `tool`, `formView`, `lblDepth`, `dots`, `depth`, `toStorey`.
- Pattern to copy: `Question 1 of 4`, persistent `Start again`, answer serialised into hidden `answers` field, canvas re-renders after each answer, booking CTA only after investment.

## 3. Tubular Kulfi — Paveline Driveway Visualiser

`https://tubular-kulfi-b92b65.netlify.app/`

- Role: photo → staged scan → material picker with £/m² rates. The dark exception.
- Body: `rgb(11,11,12)`, Inter Tight 16px.
- CSS custom props: `--ink:#0B0B0C`, `--ink2:#3A3A3E`, `--mute:#8A8A90`, `--line:#E9E9EC`, `--bg:#F5F5F7`, `--card:#FFFFFF`, `--accent:#1F7A4D`, `--accent2:#2FBF71`, `--gold:#C9A46A`, `--r:22px`.
- Desktop and mobile: `1440×900` / `390×844` full-viewport stage; six `position:absolute` screens with exactly one `.on`. Zero page scroll.
- Intro CTAs: 1396×58 white `Snap your house`, 1396×58 ghost `Try it on a sample home`, both radius 18px; mobile 346px wide. Icon buttons 39px circles.
- Radii: 50%, 999px, 14px, 18px, 24px, 28px, 20px, 16px, 6px, 4px, 3px.
- Keyframes: `pulse`, `sweep`, `shim`, `pop`. Transitions: `all .4s`, `opacity/transform .5–.8s`, `width .3s`.
- Media queries: none — screen router scales by viewport units.
- DOM ids: `app`, `s-intro`, `introImg`, `snapBtn`, `sampleBtn`, `file`, `s-scan`, `scanImg`, `zDrive`, `zHouse`, `tDrive`, `tHouse`.
- Pattern to copy: sample-home escape hatch, staged status text, unit rate + quantity + total, `Day`/`Dusk`, `Hold for before`.
- Compliance note: the reference scan invents measurements. Keep the theatre, but never present invented values as real measurements; label samples.

## 4. Inspiring Bunny — slatewell° Quote Portal

`https://inspiring-bunny-632495.netlify.app/`

- Role: client portal / quote → accept & book → deposit → prep checklist → chat. Closest thing in the set to a client dashboard.
- Body: `rgb(245,244,240)`, ink `rgb(15,17,18)`, Inter Tight 16px.
- CSS custom props: `--ink:#0F1112`, `--soft:#62656A`, `--faint:#9DA0A4`, `--line:rgba(15,17,18,.08)`, `--bg:#F5F4F0`, `--green:#17935A`, `--green2:#25B874`, `--mint:#E6F6EE`, `--amber:#E8A317`, `--safe-b:env(safe-area-inset-bottom,0px)`, `--safe-t:env(safe-area-inset-top,0px)`.
- Desktop 1440×1521: app is a 480px centered column; sticky top pill 444×51; fixed bottom bar 1440×98; blurred blobs 700px/520px behind.
- Mobile 390×1560: app 390px; top pill 354×51 radius 999px; date chips 99×88 radius 18px; 4-item tab bar.
- Radii: 50%, 999px, 20px, 18px, 16px, 28px, 22px, 26px, 30px, 9px, 5px.
- Keyframes: `drift`, `blink`, `shine`, `pulse`, `sp`, `load`, `tabin`, `blink2`, `ping`, `bob`, `fall`, `rise`.
- Transitions: `all .35s cubic-bezier(.2,.8,.2,1)`, opacity .35–.5s, `transform .5s cubic-bezier(.2,.9,.2,1)`, `stroke-dashoffset .5s`.
- Media queries: none; column stays narrow by design.
- DOM ids: `quote`, `bar`, `barDate`, `accept`, `scrim`, `pay`, `portal`, `days`, `replay`, `chat`, `typing`, `quick`.
- Pattern to copy: named human (`Dan, your roofer · 12 years`), line-item table, deposit/balance split, three suggested dates, prep checklist, single conversation thread, 4-item portal nav instead of sidebar.

## 5. Visionary Dango — Fernlow Garden Estimator

`https://visionary-dango-6017a5.netlify.app/`

- Role: trade-side drag-to-plan estimator with editable rate card.
- Body: `rgb(243,241,235)`, ink `rgb(34,32,29)`, Inter Tight 15px.
- CSS custom props: `--bg:#F3F1EB`, `--card:#FBFAF6`, `--card2:#EEEBE3`, `--ink:#22201D`, `--mute:#7C766E`, `--soft:#A8A198`, `--line:#DDD8D0`, `--taupe:#7E9A7F`, `--olive:#1F3B2D`, `--green:#3F7D4E`, `--brass:#C9A45C`, `--greenbg:#E4EBDF`, `--r:20px`, `--safe:env(safe-area-inset-bottom,0px)`.
- Desktop 1440×1953: app is a 520px column; sticky header 520×63; card plan 492×778; SVG plan 472×347; fixed bottom dock 1440×161. Palette rail overflows to 1047px — a measured defect, do not copy.
- Mobile 390×1878: app 390px; view 362px; sticky header 390×63; fixed dock 390×161.
- Radii: 99px, 9px, 14px, 16px, 15px, 22px, 20px, 13px, 12px, 11px, 4px, 3px.
- Keyframes: `fade`, `sp`. Transitions: `transform .1–.35s`, `border-color .15s`, `width .5s`.
- Media queries: none.
- DOM ids: `hdrRef`, `v-plan`, `planAddr`, `btnPlot`, `plotLbl`, `btnUndo`, `plotEdit`, `jClient`, `jAddr`, `pW`, `pD`.
- Pattern to copy: client-facing drawing on one side, cost model on the other; rate table is editable; `Load example garden` escape hatch; quote number with date. Do not copy the 104-input exposure or hidden horizontal rail.

## Cross-site grammar

Observed in at least three of the five:

1. One decision per screen; 4–6 steps total.
2. Persistent preview that never unmounts (canvas, photo, SVG plan, quote detail, or live number).
3. Price/status updates on every selection, never only at the end.
4. Unit rates + quantity shown beside the total.
5. Plain-English sub-label on every option card.
6. Progressive commitment: contact fields only after the value is revealed.
7. Escape hatch: sample home, example garden, start again, named phone number.
8. Specific CTA verbs: `Next →`, `Accept & book`, `Design my driveway`, `Save design`.
9. Safe-area insets and fixed action bars on mobile.
10. Reduced motion appears in only one of five — our builds must always include it.
