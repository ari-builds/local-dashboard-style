# PC adaptation

The references are phone-first: four of five treat a 1440px desktop as a large phone with a 480–560px column. That is correct when the preview *is* the product. For an operator dashboard the preview is one pane among several, so widen the frame without changing the visual language or the interaction grammar.

## The desktop shell

Use this grid at `min-width: 1100px`:

```css
.pc-shell {
  display: grid;
  grid-template-columns: 220px minmax(0, 1fr) 380px;
  grid-template-rows: 60px minmax(0, 1fr);
  min-height: 100dvh;
}
.pc-nav    { grid-column: 1; grid-row: 1 / -1; position: sticky; top: 0; height: 100dvh; }
.pc-top    { grid-column: 2 / -1; grid-row: 1; position: sticky; top: 0; z-index: 20; }
.pc-main   { grid-column: 2; grid-row: 2; min-width: 0; padding: 24px 28px 32px; }
.pc-rail   { grid-column: 3; grid-row: 2; position: sticky; top: 60px; height: calc(100dvh - 60px); overflow: auto; }
```

Breakpoints:

| Width | Layout |
|---|---|
| ≥1100px | Three zones above. KPI strip 4-up, table + detail rail. |
| 760–1099px | Hide the left nav into a 64px icon rail; right rail becomes a collapsible drawer or stacks under main. KPI strip 2-up. |
| <720px | Phone shell: single column, bottom tab bar + fixed action bar, topbar sticky, preview above panel. Same steps, same data. |

A five-column table with long detail text has ~780px min-content width. In a `220 + fluid + 380` shell, 1280px only leaves ~624px of usable main space, so hide the Group and Detail columns between **1100–1439px** instead of allowing overflow. Restore all columns at ≥1440px. On phones, drop secondary topbar buttons (copy, compact) and keep search plus one primary action.

Do **not** widen the content to 1200px of form fields. Widening means adding a second and third zone, not stretching the one decision column.

## What changes on PC

| Phone reference | PC translation |
|---|---|
| 480–560px column centered | 220px nav + fluid main + 380px persistent detail/preview rail |
| Fixed bottom action bar | Sticky topbar actions + inline primary in the detail rail; keep bottom bar only for destructive/confirm actions |
| Preview canvas 532×369 | Preview becomes a sticky right-rail surface, 360×260 minimum, same radius and paper well |
| Three suggested dates | Three suggested filters/actions in a segmented control or row of 3 cards |
| Expand-in-place rows | Hairline table rows expand into a full-width detail strip; no modal |
| Step counter `Step 2 of 6` | Step counter + breadcrumb in topbar; progress rule 3px under topbar |
| 4-item tab bar | Left nav with 5–7 labeled items; icons are inline SVG, never emoji |
| Live price band | Live KPI / status figure with `aria-live="polite"` and tabular numerals |

## PC component rules

- **KPI strip:** four hairline-separated cells, not boxed cards with shadows. 28px number, 12px label, 1px top rule, optional 12-point sparkline. One accent only for the active number.
- **Table:** 12.5–13px tabular text, 44px row height, sticky header, hairline `rgba(ink,.08)` dividers, selected row gets soft accent well + 2px left accent rule. Primary column 40%, numeric columns right-aligned. Give every grid cell `min-width:0`; long URLs and session IDs also need `overflow-wrap:anywhere` so they cannot widen the row.
- **Detail rail:** 380px, sticky, 22px radius card, `Step/Status`, live figure, 2–6 option rows with sub-labels, one primary + one ghost action.
- **Nav:** 220px, paper or 1px darker than page, 14px labels, 16px SVG icons, active item = soft accent pill with 999px radius.
- **Topbar:** 60px, page title 20–22px, breadcrumb 12px, right-side controls 40px tall pills.
- **Density:** default Comfortable; offer Compact that reduces row height 44→36px and gutters 28→18px. Never reduce below 11px type.
- **Hover/focus:** border color + 2px lift, 140ms; visible 2px focus ring in accent; no glow.

## Interaction grammar on PC

1. Selecting a row updates the right rail; it does not navigate away.
2. One primary focus task is visible at a time. Additional records remain in the table, not in competing panels.
3. Keyboard: `↑/↓` rows, `Enter` open/focus, `1–9` select option, `/` focus search, `Esc` close drawer. Show hints in the footer.
4. Any number that can change is tabular and announced politely.
5. Drafts stay drafts. A dashboard may prepare messages, but only an explicit human confirmation records sent state.

## Motion

| Event | Motion |
|---|---|
| Route/pane change | 6px rise + fade, 180ms |
| KPI mount | 40ms stagger, fade + 8px rise, 240ms |
| Live number change | 120ms opacity pulse, no bounce |
| Rail option select | border-color + background 180ms |
| Row expand | height auto via grid-template-rows, 200ms |
| Reduced motion | all durations 0.01ms, no transforms |

## Phone parity checklist

- Same data and same decision order as desktop.
- No horizontal overflow at 390×844; palette rails get `overflow-x:auto` + scroll-snap if reused.
- Bottom action bar 76–98px including `env(safe-area-inset-bottom)`.
- Preview stacks above the decision panel; rail becomes a normal section.
- Bottom tab bar replaces left nav; topbar keeps title and one action.
- Tap targets ≥44px; option rows ≥60px when they carry a sub-label.
