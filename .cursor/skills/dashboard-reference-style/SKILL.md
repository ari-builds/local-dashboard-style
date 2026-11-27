---
name: dashboard-reference-style
description: Replicate the warm-paper, one-decision-per-screen UI system learned from hello-friend-pi, 3dformshowcase, tubular-kulfi, inspiring-bunny and visionary-dango, including a PC-optimized desktop shell that preserves the phone layout. Use when building or redesigning any dashboard, client portal, admin console, configurator, quote tool, estimator, or data-dense internal app, or when the user mentions those five references.
---

# Dashboard Reference Style

## Quick start

1. Read [REFERENCE-DATA.md](REFERENCE-DATA.md) once. It is the measured evidence from the five reference apps, not guesswork.
2. For any desktop request, read [PC-ADAPTATION.md](PC-ADAPTATION.md) before writing layout code.
3. Start from [examples/dashboard-template.html](examples/dashboard-template.html). It is a dependency-free, verified responsive implementation of this system.
4. After building, run `node scripts/check-style.cjs <file.html>` and fix every reported violation.

## Non-negotiables

- **Warm paper, near-black ink, one accent.** Default surface `#F5F4F0`–`#F6F4F0`, ink `#111113`–`#22201D`, one accent used only for selection, price/status, and primary action. No grey-blue admin chrome, no neon gradients.
- **Radii are structure.** Cards 18–26px, rows 10–16px, pills/chips 999px. Never 4px fields or 0px cards.
- **Type is quiet.** Inter Tight (or Manrope) at 15–16px body, 12–13px labels, 400/500/600 weights only, tabular numerals. No 700-heavy headings.
- **One focus decision at a time.** A wizard step shows one question; a dashboard pane shows one primary task. Do not dump 12 controls at once.
- **A persistent preview or live number.** Canvas, photo, SVG plan, KPI, or price must react to the user's last choice and must not unmount.
- **Bounded, specific copy.** `Guide price`, `46 m²`, `Step 2 of 6`, `Accept & book`, `Takes 30 seconds`. Never `Submit`, exclamation marks, invented measurements, or fake replies.
- **Restrained motion.** 140–500ms, `cubic-bezier(.2,.8,.2,1)`, opacity + 6–10px rise. Respect `prefers-reduced-motion`.
- **Phone is not an afterthought.** Keep the same decision sequence on mobile; reflow only the frame. Fixed bottom action bar 76–98px with `env(safe-area-inset-bottom)`.

## Design DNA

| Layer | Reference rule |
|---|---|
| Page | Warm paper `#F4F3F0` / `#F5F4F0` / `#F6F4F0` / `#F3F1EB`; dark only for immersive visualisers (`#0B0B0C`) |
| Surface | White or `#FBFAF6` cards; inner rows `#EEEBE3`; hairline borders `rgba(ink,.08)`; almost no shadow |
| Accent | One green/forest/amber accent; selected state + primary CTA + live number only |
| Type | 11–13px micro/label, 15–16px body, 20–26px section, 30–44px display; 400 body / 500–600 heading |
| Shape | 14–18px option rows, 20–28px panels, 999px chips; `font-feature-settings: "tnum"` |
| Shell | `100dvh`; header 58–63px; persistent preview; panel; action bar |
| Interaction | One decision per screen, live price/status, unit rates + quantity shown, three suggested actions, soft ask last |
| Motion | Fade + 8px rise, 180–240ms; hover border + 2px lift; skeleton shimmer; no confetti |

## Build workflow

- [ ] **Classify the surface:** operator dashboard, client portal, or configurator/estimator. Use the same tokens; change only density and preview type.
- [ ] **Pick the palette:** warm default. Use dark only when the product itself is a visualiser on photography.
- [ ] **Choose the shell:** desktop grid per [PC-ADAPTATION.md](PC-ADAPTATION.md); phone stack per the template.
- [ ] **Build the live element first:** price, status, plan, canvas, or selected-record detail. Everything else supports it.
- [ ] **Add components:** KPI strip, hairline table, expand-in-place rows, option cards with sub-labels, fixed action bar.
- [ ] **Add interaction grammar:** step counter, live total, 2–6 options, `aria-live` price, three suggested dates/actions, keyboard `1–9` + `Enter`.
- [ ] **Add motion:** 180–240ms entry, 40ms staggering, reduced-motion override.
- [ ] **Verify:** no horizontal overflow at 1440×900 or 390×844, 0 JS errors, one accent only, no emoji icons, no fake data presented as real.

## Anti-patterns

- Emoji as an icon system; use inline SVG or CSS shapes.
- 1200px-wide forms, 12-field grids, or `repeat(4,1fr)` that never collapses.
- Grey-blue `#111827` / `#1e293b` admin surfaces and 4px radii.
- Fabricated measurements or scan results. Show real data, or label it `Sample`.
- Modals for row editing; expand the row in place.
- More than two actions in a primary block. Prefer solid primary + text ghost.
- Sending/thinking/replying autonomously. Drafts stay drafts until a human confirms.

## References

- [REFERENCE-DATA.md](REFERENCE-DATA.md) — exact sites, URLs, tokens, measured geometry, animation and code notes.
- [PC-ADAPTATION.md](PC-ADAPTATION.md) — desktop-first translation and breakpoint rules.
- [examples/dashboard-template.html](examples/dashboard-template.html) — working PC + phone implementation.
- `scripts/check-style.cjs` — static style/anti-pattern linter.
