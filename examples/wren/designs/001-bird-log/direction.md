# Direction: Wren bird log

> Design folder: designs/001-bird-log | Surface: mobile app screen (`data-app-type="mobile-app"`) | Design: design.md | Tokens: tokens.css | Status: PASS | Date: 2026-12-29 | Round 3
> Constitution checked: v3.0.0 (project rules; baseline A-001 to A-008, B-001 to B-005 and S-01 to S-24 from the Design Kit v0.3.0 template, kept unchanged)
> Every choice here is concrete and exists as a token in `tokens.css`. No adjectives without a value.

## 1. Direction summary

**Named idea (B-001):** The phone bird log that turns a sighting into three taps and stamps each species onto a hand-drawn life list.

Every tab serves that one idea. Today is a stack of field cards, each with a habitat stamp, a count tag and one 44px "Add one more" tap. "Log a sighting" opens a three-field form (species, count stepper, place) that saves in three taps and stamps the new row at the top. Life list stamps every species with its first-seen date and opens with three paper skeletons; Places is a sketch map of the walk whose "Log from here" buttons pre-fill the form.

## 2. Color

| Token | Value | Used for | Contrast notes |
|-------|-------|----------|----------------|
| `--color-stage` | `#D9E6E2` | Mist stage behind the 390px column at wide widths | Hue 162°, sat 21%, light 88% (cool mist, not cream). Non-text backdrop. |
| `--color-paper` | `#FBFDFC` | App sheet, header, tab bar, footer; text on pine/teal | Ink/paper 13.05:1; muted/paper 6.59:1; teal/paper 6.21:1; crimson/paper 7.60:1. |
| `--color-surface` | `#FFFFFF` | Cards, inputs, stepper, ghost buttons | Ink/surface 13.33:1; muted/surface 6.74:1; teal/surface 6.35:1. |
| `--color-soft` | `#EFF4F2` | Field memo, log form, disabled fill, stamp disc, skeleton bars, empty panel, hover fills | Ink/soft 11.99:1; muted/soft 6.06:1; teal/soft 5.71:1 (lowest measured pair, `span.memo__label` 12px 500); crimson/soft 6.98:1. |
| `--color-ink` | `#14352C` | Headings, body, tags, primary/teal button borders | Ink on tag #FFE9A8 11.09:1; ink on marigold 6.98:1; ink on marigold-hover 5.96:1; ink on line #C9DAD4 9.18:1. |
| `--color-ink-muted` | `#46615A` | Count lines, meta, captions, placeholder, inactive tabs, disabled text | Muted/paper 6.59:1; muted/soft 6.06:1; muted/surface 6.74:1. |
| `--color-pine` | `#0E2B23` | Pressed habitat filter, toast background | Paper/pine 14.81:1. |
| `--color-teal` | `#0B6B66` | Eyebrows, memo label, stamps, Save sighting, hover border, focus ring | White/teal 6.35:1; teal/soft 5.71:1. |
| `--color-teal-hover` / `--color-teal-press` | `#08544F` / `#064540` | Save sighting hover / press | White/teal-hover 8.78:1 (press is darker still). |
| `--color-marigold` / hover / press | `#F0B100` / `#DDA400` / `#C79400` | Log a sighting fill, active tab rule, map pins, wren belly | Ink on marigold 6.98:1; ink on hover 5.96:1; never white on marigold. |
| `--color-tag` | `#FFE9A8` | "Sample field notes" and count tags | Ink/tag 11.09:1. |
| `--color-line` / `--color-line-strong` | `#C9DAD4` / `#9FBAB2` | Hairlines and card borders / input and ghost borders | Non-text lines; ink/line 9.18:1 when the line is a fill; line-strong on surface 2.07:1 (border only). |
| `--color-crimson` / `--color-crimson-soft` | `#A3123A` / `#FBEAEF` | Error text and invalid border / invalid input fill | Crimson/crimson-soft 6.70:1; crimson/soft 6.98:1; crimson/paper 7.60:1. |
| `--color-focus` | `#0B6B66` | 3px focus-visible outline on light surfaces | Teal/paper 6.21:1; teal/soft 5.71:1. |
| `--color-toast-bg` / `--color-toast-text` | `#0E2B23` / `#FBFDFC` | Toast fill / text | 14.81:1. |
| `--color-art-*` | ink, teal, marigold, paper, sky | Self-made SVG paint (wren, stamps, empty art, map) | Illustration only; ink on marigold 6.98:1; paper on ink 13.05:1. |

Measured WCAG 2.1 ratios in the built screen (Chromium 161.0.8219.4): lowest pair is `#0B6B66` on `#EFF4F2` at **5.71:1** (`span.memo__label`, 12px 500); 27 text nodes checked on the loaded Today tab, 0 failures at 360 and 1440. `interactions.contrastByTab`: Today 5.71:1 (0/27), Life list 6.21:1 (0/40), Life list Rare empty 6.06:1 (0/19), Places 6.21:1 (0/25).

HSL checks used by `verify.mjs`: stage `#D9E6E2` hue 162°, sat 21%, light 88% (not cream: hue 25-70); marigold `#F0B100` hue 44° (not rust: hue 4-32); crimson `#A3123A` hue 343°; `warmDefault.hit: false`.

## 3. Type

- Display family: `Gabarito`, fallbacks: `"Trebuchet MS", sans-serif`, source: self-hosted `fonts/gabarito-600.woff2`, `fonts/gabarito-700.woff2`, weights: 600, 700.
- Body family: `Atkinson Hyperlegible`, fallbacks: `"Verdana", sans-serif`, source: self-hosted `fonts/atkinson-400.woff2`, `fonts/atkinson-700.woff2`, weights: 400, 700.
- Mono family: `Spline Sans Mono`, fallbacks: `"Courier New", monospace`, source: self-hosted `fonts/spline-mono-500.woff2`, weight: 500.

| Token | Size | Line height | Tracking | Weight | Used for |
|-------|------|-------------|----------|--------|----------|
| `--text-2xs` | 11px | 1.3 | 0.08em | 500 | Eyebrows, map caption |
| `--text-xs` | 12px | 1.3 | 0 | 400/500/700 | Memo label, footer, tabs; date line in header |
| `--text-sm` | 13px | 1.3-1.5 | 0 | 400/500/700 | Count lines, memo copy, meta, labels, tags, errors, hints, empty body, small buttons |
| `--text-base` | 15px | 1.15-1.5 | 0 | 400/700 | Body default, inputs, buttons, stepper value |
| `--text-lg` | 17px | 1.3 | 0 | 500/600/700 | List title, species names, place names, empty title, stepper symbol |
| `--text-form-title` | 18px | 1.3 | 0 | 700 | "Log a sighting" form title |
| `--text-brand` | 24px | 1.12 | -0.01em | 700 | "Wren" wordmark |
| `--text-h1` | 28px | 1.12 | -0.01em | 700 | Panel h1 on every tab |

No Inter, no serif, no editorial display face. Heading families measured: `["Gabarito"]`; text node counts at 360px: Gabarito 6, Atkinson Hyperlegible 11, Spline Sans Mono 10. Five faces loaded: Gabarito 600, Gabarito 700, Atkinson Hyperlegible 400, Atkinson Hyperlegible 700, Spline Sans Mono 500. Font sources and license: README (SIL OFL 1.1 via Fontsource).

## 4. Spacing

| Token | Value | Used for |
|-------|-------|----------|
| `--space-1` | 4px | Stack gaps in cards, memo copy, field labels, tab label gap, tag padding |
| `--space-2` | 8px | Button pairs, filters wrap gap, form actions, empty stack, brand gap, tag horizontal padding |
| `--space-3` | 12px | Card padding, memo padding, panel stack gap, list gap, field gap, form padding, footer padding |
| `--space-4` | 16px | Panel padding, form padding, empty state padding and buttons, skip link, toast |
| `--space-5` | 20px | Empty panel vertical padding |
| `--space-6` | 24px | Panel bottom padding |
| `--space-8` | 40px | Stage padding top/bottom, skip-link off-screen offset |

Base 4px. App column 390px, content padding 16px, cards 14px radius with 12px padding and 12px gaps, tab bar 64px, tap minimum 44px. No section gaps above 24px inside the app.

## 5. Radii, borders, shadows

| Token | Value | Used for |
|-------|-------|----------|
| `--radius-xs` | 4px | Tags, skeleton bars |
| `--radius-sm` | 8px | Small/ghost buttons, inputs, filters, stepper, toast, skip link |
| `--radius-button` | 10px | Primary and teal buttons |
| `--radius-card` | 14px | Field cards, memo, log form, empty panel, skeleton cards |
| `--radius-app` | 28px | App column corners at >640px, header top corners and tab bar bottom corners |
| `--radius-round` | 50% | Habitat stamp discs, skeleton discs |
| `--border-hair` | 1px | Card, header, form, input, ghost button, tab bar, footer rules |
| `--border-2` | 2px | Ink border on primary/teal buttons; invalid input border |
| `--border-focus` / `--focus-offset` / `--focus-offset-inset` | 3px / 2px / -3px | Focus-visible outline and offsets (inset on stepper and tabs) |
| `--shadow-app` | `0 28px 60px rgba(14,43,35,0.22), 0 4px 12px rgba(14,43,35,0.1)` | Desktop app column only |
| `--shadow-card` | `0 1px 0 rgba(14,43,35,0.05)` | Field card bottom line |
| `--shadow-button` | `0 2px 0 #14352C` | Offset ink shadow under primary/teal buttons; none when pressed or disabled |
| `--shadow-toast` | `0 8px 20px rgba(14,43,35,0.28)` | Toast |

## 6. Motion

| Token | Value | Used for |
|-------|-------|----------|
| `--duration-fast` | 140ms | Hover and press color/transform transitions |
| `--duration-pop` | 220ms | Count-tag pop on Add one more and saved row |
| `--duration-view` | 200ms | Sighting row rise, life-row rise on first render, toast-in |
| `--duration-shimmer` | 1100ms | Skeleton sweep while the Life list opens (only while visible) |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | Rise, toast-in, hover colors |
| `--ease-pop` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | Count-tag pop |
| `--ease-linear` | `linear` | Skeleton shimmer |
| `--rise-distance` | 8px | Rise and toast entrance offset |
| `--press-shift` | 2px | Button press translates down 2px |
| `--pop-scale` | 1.1 | Count-tag pop scale |

Keyframes defined: `rise`, `pop`, `toast-in`, `shimmer`. On load the verifier saw 3 animated elements (`li.sighting`, `rise`, 0.2s) and keyframe list `["rise"]`; `pop`, `toast-in` and `shimmer` run only on their interactions. **No infinite animation runs in the initial loaded state**; `shimmer` runs only while `#life-loading` is visible (650ms). Reduced motion (`prefers-reduced-motion: reduce`): `*, *::before, *::after { animation: none !important; transition: none !important; scroll-behavior: auto !important; }`; measured 0 elements with motion.

## 7. Grid and breakpoints

- App column: 100% wide and full-bleed at 640px and below; above 640px a 390px column centered on the mist stage with 40px vertical and 24px horizontal stage padding.
- Breakpoints (px): 360 (min phone, primary), 640 (full-bleed app / framing stage switch), 900, 1200, 1440 (wide check: 390px column centered, stage pattern visible).
- Layout inside the app: one column, 16px content padding, 12px stack gap; lists are single-column stacks of 14px-radius cards; filters and form actions wrap; header is a single flex row; main scrolls inside the app frame; tab bar sits at the bottom of the column as the last flex child.
- Alignment: every heading, paragraph, card and control is start-aligned (11 of 11 text blocks measured start-aligned, 0 centered); only the empty-state panel centers its own art and copy.

## 8. App chrome and working controls

- App type: mobile app screen, 360px first (`data-app-type="mobile-app"`).
- Chrome (`S-19`, `S-23`): app header (36px self-made wren mark, "Wren" Gabarito 700 24px, "Saturday 29 December" Spline Mono 11px, rectangular "Sample field notes" tag) with a 1px bottom line; scrollable main; bottom tab bar (`nav[data-bottom-nav]`, 3 tabs at 64px, 22px icons, 12px labels, 4px marigold active rule). No fake phone bezel, notch, status bar, browser bar or marketing chrome.
- Density targets (`S-23`): workspace body 13px median (11-13px micro labels, 15px base inputs/buttons), workspace headings 17-28px, h1 28px, field cards 121px at 360px (mobile cards, not desktop table rows).
- Real task and first-viewport control (`S-24`): "Add one more" on the Wren field card at y=457 in the 360×800 viewport; click changes ×2 to ×3, the count line from "3 sightings · 6 birds logged today" to "3 sightings · 7 birds logged today", and the toast to "Wren ×3 at Garden feeders.".
- Working controls (`S-21`):

| Control (selector) | Label | Visible result |
|--------------------|-------|----------------|
| `a.skip-link` | Skip to sightings | Focus moves to `#main`, hash `#main` |
| `#log-open` | Log a sighting | Opens/closes `#log-form`, toggles `aria-expanded`, focus to Species; second click closes |
| `#today-list [data-action="more"]` ×3 | Add one more | Row count +1 with pop, count line updates, toast "<Species> ×n at <Place>.", derived totals refresh |
| `[data-tab="today"]` | Today | Shows Today panel, focus `#today-title`, aria-current moves |
| `[data-tab="life"]` | Life list | Shows Life list panel, first open runs 650ms loading, focus `#life-title` |
| `[data-tab="places"]` | Places | Shows Places panel with 3 rows, focus `#places-title` |
| `#count-plus` | Increase count | Count value +1 (1 to 99), minus enabled |
| `#count-minus` | Decrease count | Count value −1, disabled at 1 |
| `#log-save` | Save sighting | Empty species → error; valid → "Saving…" 500ms → add/merge, close, toast, focus saved card |
| `#log-cancel` | Cancel | Closes form, focus back to `#log-open` |
| `button[data-habitat="all"]` | All 6 | Shows all 6 species rows, aria-pressed moves |
| `button[data-habitat="garden"]` | Garden 3 | 3 garden species rows |
| `button[data-habitat="water"]` | Water 2 | 2 water species rows |
| `button[data-habitat="wood"]` | Wood 1 | 1 wood species row (Great tit) |
| `button[data-habitat="rare"]` | Rare 0 | 0 rows, designed empty state appears |
| `#life-empty-action` | Show all species | Rows return, filter returns to All, focus moves to All filter |
| `[data-log-place="garden"]` | Log from here (Garden feeders) | Today tab, form open, Place preset to Garden feeders, focus Species, toast "Logging at Garden feeders." |
| `[data-log-place="pond"]` | Log from here (Mill pond) | Same with Place Mill pond, toast "Logging at Mill pond." |
| `[data-log-place="copse"]` | Log from here (Oak copse) | Same with Place Oak copse, toast "Logging at Oak copse." |

All 21 controls were clicked once each with a reload before it (`interactions.deadControls.controls`): 21 changed, 0 dead.

## 9. Layout by section

### 1. App header (P1)
- Desktop (>640px): top of the 390px column, 1px bottom line, wren mark + wordmark/date left, sample tag right; top corners follow the 28px app radius.
- Phone (360px): full-bleed, 12px vertical and 16px horizontal padding; brand and date text stay on one row beside the tag; mark 36px.
- Ties to: CP-001, VR-001, VR-002.

### 2. Today head (P1)
- Desktop and phone: eyebrow 11px teal uppercase; h1 28px Gabarito; count line 13px muted computed from the today sightings.
- Ties to: CP-002, VR-002.

### 3. Field memo (P2)
- Desktop and phone: soft panel, 12px padding; wren drawing 104×76 left, "Field memo" label and one note right; fits beside the art at 360px.
- Ties to: CP-003, VR-005.

### 4. Log a sighting action and form (P1)
- Desktop and phone: full-width 52px marigold button; when open, a soft card below with title, hint, Species input, Count stepper, Place select and a wrapped row of "Save sighting" (teal) and "Cancel" (ghost). The form opens inline, pushes the list down, and scrolls into view as needed.
- Ties to: CP-004, CP-006, CP-007, IX-001..IX-004, IX-011, ST-004..ST-006.

### 5. Logged today cards (P1)
- Desktop and phone: list heading 17px, then a 12px stack of field cards. Card grid: stamp (36px) / body (species 17px, meta 13px mono) / count tag; second row: "Add one more" 44px ghost button starting under the body. Card height 121px at 360px.
- Ties to: CP-005, VR-004, VR-007, IX-005, ST-014.

### 6. Life list tab (P1)
- Desktop and phone: eyebrow, h1, count line; filter buttons wrap into two rows (All 6, Garden 3, Water 2, Wood 1 on row one; Rare 0 on row two); then either three skeleton cards for 650ms or the 6-row list (stamp / name 17px, first-seen 13px mono, place + sightings 13px body / count tag), or the designed empty panel with the 150px feather-and-binoculars drawing, title, body and "Show all species".
- Ties to: CP-008..CP-011, VR-006, IX-006..IX-009, ST-007, ST-008.

### 7. Places tab (P2)
- Desktop and phone: eyebrow, h1, count line; framed sketch map (320×170 viewBox, full column width) with three marigold pins (leaf = Garden feeders, wave = Mill pond on the pond, tree = Oak copse) and dashed route; caption 11px mono; then the 3 place cards (stamp / name, habitat + sightings / count tag / "Log from here" 44px ghost button); sample note 13px.
- Ties to: CP-012..CP-014, VR-005, IX-010, ST-013.

### 8. Footer and bottom tab bar (P1)
- Desktop and phone: inside main after the active panel, a 12px muted credit line with a 1px top rule; below main, the fixed 3-tab bar (64px) at the bottom of the app column, bottom corners following the 28px radius at >640px.
- Ties to: CP-015, VR-006, IX-006, IX-012.

## 10. Components and states

### Button

| State | Background | Text | Border | Shadow | Transform |
|-------|------------|------|--------|--------|-----------|
| default (primary) | `var(--color-marigold)` | `var(--color-ink)` | 2px ink | `var(--shadow-button)` | none |
| hover | `var(--color-marigold-hover)` | ink | 2px ink | `var(--shadow-button)` | none |
| focus-visible | same | same | 3px teal outline, 2px offset | same | none |
| active | `var(--color-marigold-press)` | ink | 2px ink | none | translateY(2px) |
| disabled | `var(--color-soft)` | `var(--color-ink-muted)` | 1px line-strong | none | none |
| loading | `var(--color-soft)` | "Saving…" muted | 1px line-strong | none | none |

Teal Save button: same states with `--color-teal` / `--color-on-teal` (hover `--color-teal-hover`, press `--color-teal-press`). Ghost and small buttons: `--color-surface` fill, 1px `--color-line-strong` border, hover `--color-soft`, active `--color-line` + 2px shift, disabled soft/muted.

### Field card (`li.sighting[data-row]`)

| State | Background | Text | Border | Shadow | Notes |
|-------|------------|------|--------|--------|-------|
| default | surface | ink / muted | 1px line | `--shadow-card` | 14px radius, 12px padding, stamp disc, count tag, Add one more |
| hover | surface | ink | line-strong on button hover | card | Add one more button background soft |
| focus-visible | surface | ink | 3px teal outline on button | card | outline offset 2px |
| active | surface | ink | — | card | button shifts 2px |
| disabled / empty / loading | n/a: cards are not disabled and never empty; loading n/a (in-memory) | — | — | — | life list has skeletons |
| success (popped) | surface | ink | line | card | `.is-popped .tag--count` runs 220ms pop |

### Count tag (`.tag--count`)
Default: `--color-tag` fill, ink 13px mono, 4px radius, 4px/8px padding. Pop: scale 1.1 mid-way, 220ms ease-pop. No hover or focus (not a control). Disabled n/a.

### Log form and fields

| State | Background | Text | Border | Shadow | Notes |
|-------|------------|------|--------|--------|-------|
| default | soft | ink | 1px line | none | 14px radius, 16px padding, 12px gap |
| hover (input) | surface | ink | line-strong → muted ink | none | 140ms border-color |
| focus-visible | surface | ink | 3px teal outline, 2px offset | none | inputs, stepper buttons, actions |
| active (input invalid) | crimson-soft | ink | 2px crimson | none | aria-invalid true, error line 13px bold crimson |
| disabled (busy) | soft | muted | line-strong | none | Save reads "Saving…", Save + Cancel disabled, form aria-busy |
| empty | n/a: the form opens with an empty Species field that is valid until submit | — | — | — | error state covers empty submit |
| loading | see disabled (500ms saving) | — | — | — | — |
| error | crimson-soft field | ink | 2px crimson | none | "Name the bird you saw, for example “Wren”." |

### Stepper

| State | Background | Text | Border | Shadow | Notes |
|-------|------------|------|--------|--------|-------|
| default | surface | ink (value 15px mono) | 1px line-strong | none | 44×44 buttons, minus disabled at 1, plus disabled at 99 |
| hover | soft on hovered button | ink | line-strong | none | 140ms |
| focus-visible | surface | ink | 3px teal outline, inset 3px | none | per button |
| active | soft | ink | line-strong | none | count changes |
| disabled | surface | muted | line-strong | none | minus at 1 (cursor not-allowed) |

### Bottom tabs

| State | Background | Text | Border | Shadow | Notes |
|-------|------------|------|--------|--------|-------|
| default | paper | muted | top 1px line | none | 64px tall, icon 22px + 12px label |
| hover | soft | ink | top 1px line | none | 140ms |
| focus-visible | paper | ink | 3px teal outline, inset 3px | none | — |
| active (`aria-current="page"`) | paper | ink | top 4px marigold rule (`::before`) | none | rule covers the center 50% |
| disabled / empty / loading / error | n/a: tabs are always available | — | — | — | — |

### Filters, empty panel, skeleton, toast

- Filter: surface fill, 1px line-strong, 8px radius, 44px high; hover soft; `aria-pressed="true"` pine fill with paper text; focus 3px teal outline 2px offset.
- Empty panel: soft fill, 1px line, 14px radius, 20px/16px padding; art 150px; title 17px; body 13px muted; ghost button 44px. States: default only; loading n/a.
- Skeleton: surface fill, 1px line, 14px radius, 12px padding; bars soft; `::after` surface highlight sweeps 1100ms linear while visible; hidden at rest.
- Toast: pine fill, paper 13px bold text, 8px radius, 12px/16px padding; slides in 200ms; `:empty` hides it.

## 11. Phone behavior (360px)

- Layout: `.stage` padding 0, app full-bleed with no radius, border or shadow; header single row (36px mark, "Wren", "Saturday 29 December", "Sample field notes" tag); main scrolls inside the app frame; tab bar at the bottom, 64px tall.
- Type and spacing: h1 28px, species/place names 17px, body 13-15px, meta 13px mono, tags 13px mono, footer 12px; 16px content padding, 12px list gap, cards 121px tall.
- Memo: 104×76 wren drawing beside the note; note wraps to two lines.
- Cards: stamp left, species + place/time in the middle, count tag right; "Add one more" 44px high (111px wide) on the second row. Tap target measured 111×44 (smallest of 8 visible controls).
- Filters: "All 6", "Garden 3", "Water 2", "Wood 1" on the first row, "Rare 0" on the second row; each at least 44px high and 58-98px wide.
- Form: fields stack full width (48px high), stepper 44×44 buttons with a 44px value, actions wrap; when opened the scroll area keeps the field and actions reachable.
- Map: 320×170 viewBox scaled to the column width; place cards stack; note and footer wrap.
- No sideways scroll: `scrollWidth` 360 vs 360; nothing clipped at 200% zoom at 1440 (layout 720px).

## 12. References (B-004)

| # | Reference (name + URL or exact product) | Borrowed trait (layout / type / color / motion) | Why it fits this product | Where it shows (token / layout / selector) |
|---|------------------------------------------|--------------------------------------------------|--------------------------|--------------------------------------------|
| 1 | eBird (https://ebird.org) | Layout: species checklist rows that pair a bird name with a count, a place and a date/time in one compact line. | Birders already read checklists that way, so Today and the life list need no tutorial: name, place, time, count in one scan. | `.sighting` cards (name → "Garden feeders · 09:42" → ×2 tag) and `.life-row` cards ("First seen <date>" + "<Place> · <n> sighting" + ×n tag); `--font-mono` on meta. |
| 2 | AllTrails (https://www.alltrails.com) | Color: forest green and sunshine yellow on clean white, with small rounded tags for stats. | An outdoors app needs sunlit legibility on a phone and a clear "go" action; forest plus marigold reads as a trail app, not a generic blue travel app. | `--color-teal` #0B6B66 and `--color-ink` #14352C on `--color-surface` / `--color-paper`; `--color-marigold` #F0B100 on `#log-open` and active tab rule; `--color-tag` #FFE9A8 count tags; `.map` forest greens + marigold pins. |
| 3 | Things 3 for iPhone (Cultured Code, https://culturedcode.com/things/) | Layout and motion: a bottom tab bar with a large primary add action and a short press/stamp response when an item is completed. | Logging has to work one-thumbed outdoors, and a tap needs an obvious physical answer; the stepper and stamp pop give that. | `nav.tabbar[data-bottom-nav]` with 3 × 64px tabs and 4px marigold rule; `#log-open` full-width 52px primary; `--press-shift` 2px press; `@keyframes pop` on `.tag--count` after "Add one more". |

Not copied: no reference's colors, fonts, copy, icons or screenshots are reused. Every illustration is a self-made SVG for this demo (wren mark, wren memo, habitat stamps, feather + binoculars, sketch map, tab icons).

## 13. Constitution check gate

| Rule | Requirement (short) | Result | Evidence |
|------|---------------------|--------|----------|
| C-001 | Today's field cards first | Pass | `#today-list` renders 3 `[data-row]` cards on load, each with stamp, species, place, time, `×n` tag and `Add one more`; first-viewport control is Wren's button at y=457 at 360×800. |
| C-002 | No stat cards, charts, marketing or fake phone chrome | Pass | No charts or stat rows; `appType: mobile-app`, `fakeChrome: []`, `statCardRows: []`; footer is one 12px credit line; no phone bezel or status bar. |
| C-003 | Marigold on Log a sighting + active tab only; Save is teal | Pass | `--color-marigold` fills `#log-open` and the 4px active-tab rule; `#log-save` uses `--color-teal`; add-more and Log from here are ghost outline. |
| B-001 | Named idea sentence | Pass | Section 1 starts with the one-sentence named idea; every tab serves it. |
| B-002 | Product does its job on screen | Pass | The working app is the product: 3 sighting cards + count line + Log a sighting in the first viewport; 21 controls all change state. |
| B-003 | Review can answer both bar questions with evidence | Pass | `review.md` section 2 answers both with selectors and measured values (y=457, ×2 to ×3, count line, toast). |
| B-004 | Two or more named real references with borrowed trait and fit reason | Pass | Section 12 lists eBird, AllTrails and Things 3 for iPhone with URL, trait, fit reason and where each shows. |
| B-005 | Copy pass: real words, labels match actions, no invented numbers | Pass | All visible controls name actions; 0 filler, 0 lorem, 0 placeholder names, 0 vague labels; counts and ratios are computed from the in-memory data and labelled "Sample field notes". |
| A-001 | Contrast 4.5:1 body / 3:1 large | Pass | Lowest 5.71:1 (`span.memo__label` #0B6B66 on #EFF4F2, 12px 500); 0 failures of 27 on load; tabs also 6.21 / 6.06 / 6.21 with 0 failures. |
| A-002 | No sideways scroll at 360 or 1440 | Pass | scrollWidth 360 vs 360 at 360px; 1440 vs 1440 at 1440px. |
| A-003 | 44x44 tap targets at 360 | Pass | 0 failures of 8 visible controls on load; smallest 111×44; the opened form adds 44px stepper buttons, 44px+ Save/Cancel and 48px inputs. |
| A-004 | Readable at 200% zoom | Pass | At 1440px zoom 200%: layout 720px, scrollWidth 1440, 0 clipped, 0 off-screen. |
| A-005 | Visible focus indicator | Pass | 3px teal outline with 2px offset (inset on tabs and stepper); skip link visible on focus; no outline removed from a control. |
| A-006 | One h1, heading order, landmarks, names | Pass | Loaded panel: h1 then h2 then h3×3; landmarks header/main/footer/nav = 1/1/1/1; 0 unnamed controls. |
| A-007 | Reduced motion turns off motion | Pass | `prefers-reduced-motion: reduce`: 0 elements with animation or transition. |
| A-008 | Empty, error, loading, disabled states | Pass | Empty: Rare filter; loading: Life list 650ms skeletons; error: empty species; disabled: minus at 1 and Saving…; success: add, merge and Add one more. |
| S-01 | Purple/blue gradient hero | Pass | `gradients: 0`; computed background-image on the app is none; the stage uses a flat mist fill plus an SVG contour pattern at >640px. |
| S-02 | Three icon cards in a row | Pass | `threeItemRows: 0`; bottom nav tabs are 64px tall (under 80px) and have no cards. |
| S-03 | Fake stat cards | Pass | `bigNumbers: 0`; the count line is 13px text computed from rows; no rating, user count or uptime. |
| S-04 | Emoji in headings/buttons | Pass | `emojiCount: 0`. |
| S-05 | Everything centered | Pass | 11 text blocks measured, 11 start-aligned, 0 centered (the empty panel centers only its own content). |
| S-06 | Glass blur panels | Pass | `backdropBlur: 0`; all surfaces are solid tokens. |
| S-07 | Inter as the only font | Pass | Gabarito (6 text nodes), Atkinson Hyperlegible (11), Spline Sans Mono (10); 5 faces loaded; no Inter. |
| S-08 | Gradient logo wordmark | Pass | Wordmark is ink Gabarito text beside a two-colour flat SVG wren; no `background-clip: text`, no SVG gradients. |
| S-09 | Filler copy | Pass | `fillerHits: 0`; no "unlock", "level up", "seamlessly" or "AI-powered". |
| S-10 | Generic stock hero art | Pass | `images: 0`; the wren, stamps, empty drawing and map are self-made SVG with labels and credit. |
| S-11 | Default Tailwind palette | Pass | `defaultPaletteHits: []`. |
| S-12 | Pill badge eyebrow | Pass | `pillCount: 0`; tags are 4px radius, buttons 8-10px, no rounded-full labelled element. |
| S-13 | Cream + terracotta palette | Pass | `warmDefault.hit: false`; paper #FBFDFC (hue 150), stage #D9E6E2 (hue 162); marigold accent is hue 44 (not rust), crimson is hue 343. |
| S-14 | Oversized serif hero without anchor | Pass | h1 28px Gabarito (not serif); first viewport has 1 illustration and 4 controls; `editorialHero.hit: false`. |
| S-15 | Product never shown working | Pass | It is the working app (mobile app screen): 3 sighting cards, count line, working Log a sighting, 3 working Add one more buttons, 3 tabs; 21 controls change state. |
| S-16 | Words and rules only | Pass | 1 illustration 104×76 visible at load (plus map and empty art on tabs), 4 controls in main, 3 rows animate with `rise`; stage pattern is a texture at 1440px. |
| S-17 | Numbered 1-2-3 how-it-works proof | Pass | `numberedProof: 0`; no ordered list. |
| S-18 | Two pricing cards | Pass | `twoPriceCards: 0`; no prices. |
| S-19 | Fake or decorative chrome | Pass | `appType: mobile-app`, `fakeChrome: []`; no title bar, window controls, browser bar or device status bar; header and bottom tab bar are real app chrome. |
| S-20 | Rows of big stat cards | Pass | `statCardRows: []`; the first content is the memo, the primary action and field cards. |
| S-21 | Dead controls | Pass | 21 control sweeps with a reload before each, 0 dead (skip link, Log a sighting, 3 Add one more, 3 tabs, 2 stepper buttons, Save, Cancel, 5 filters, Show all species, 3 Log from here); `placeholderLinks: []`, `missingAnchorTargets: []`. |
| S-22 | List, table or form without its states | Pass | Today list: empty/loading/error n/a with reasons (ST-001..ST-003); form: error, busy/disabled, success; life list: loading, empty (Rare + habitat copy), error n/a; places: fixed list n/a, success via Log from here. All reached in `interactions.states`. |
| S-23 | Marketing chrome or density inside an app screen | Pass | Mobile chrome: header + 64px bottom tab bar with 3 tabs; no hero, no marketing footer; h1 28px, headings 17px, median body 13px (11-13px micro labels), cards 121px; no website rail. |
| S-24 | Static app mock | Pass | First-viewport working control at 360px: Wren `Add one more` at y=457 changes ×2 to ×3, count line 6 to 7 birds and the toast; every visible control changes data or view. |

### Violations

None.

## 14. Token map

104 tokens in `tokens.css`, all used, none undefined. Raw hex/rgb/hsl in `styles.css`: 0. Raw px outside media queries: 0. The stage contour pattern is a URL-encoded SVG data URI in `styles.css` (colors are literal `%23` inside the URI, outside any CSS color declaration).

| Token | Used by |
|-------|---------|
| `--color-stage` | Mist stage behind the 390px app column at >640px |
| `--color-paper` | App sheet, header, tab bar, footer, body text on dark fills |
| `--color-surface` | Cards, inputs, stepper, ghost buttons, skeleton highlight |
| `--color-soft` | Field memo, log form, disabled fill, stamp disc, skeleton bars, empty panel, hover fills |
| `--color-ink` | Headings, body copy, tags, borders on primary/teal buttons |
| `--color-ink-muted` | Count lines, meta, captions, placeholder, inactive tabs, disabled text, footer |
| `--color-pine` | Pressed habitat filter, toast background |
| `--color-teal` | Eyebrows, memo label, stamps, Save sighting fill, hover border, focus ring |
| `--color-teal-hover` | Save sighting hover |
| `--color-teal-press` | Save sighting pressed |
| `--color-marigold` | Log a sighting fill, active tab rule, map pins, wren belly/beak |
| `--color-marigold-hover` | Log a sighting hover |
| `--color-marigold-press` | Log a sighting pressed |
| `--color-tag` | Sample field notes tag and count tags |
| `--color-line` | Hairline borders, header/footer/tab bar rules, app column border |
| `--color-line-strong` | Input and ghost button borders, hover cues, map line art, disabled border |
| `--color-crimson` | Error text and invalid input border |
| `--color-crimson-soft` | Invalid input background |
| `--color-focus` | 3px focus-visible outline on light surfaces |
| `--color-on-teal` | Text on Save sighting |
| `--color-toast-bg` | Toast background |
| `--color-toast-text` | Toast text |
| `--color-art-ink` | Wren, twig, empty art and map ink strokes and fills; tab glyph ink |
| `--color-art-teal` | Wren body, map trees and pond ripples |
| `--color-art-marigold` | Wren belly and beak, empty-art lenses, map pins and star |
| `--color-art-paper` | Wren eye, empty-art lens face |
| `--color-art-sky` | Empty-art feather, map pond water |
| `--font-display` | Wordmark, h1, h2, h3, form title, list title, empty title, row names |
| `--font-body` | Body copy, buttons, labels, filters, tabs, hint, footer |
| `--font-mono` | Date line, eyebrows, meta lines, tags, stepper value, map caption |
| `--text-2xs` | Eyebrow labels and map caption (11px) |
| `--text-xs` | Memo label, footer line, tab labels (12px); header date line |
| `--text-sm` | Count lines, memo text, field labels, small buttons, errors, loading note, empty body, sample note, tags, meta (13px) |
| `--text-base` | Body default, inputs, regular buttons, stepper value (15px) |
| `--text-lg` | List title, row names, empty title, stepper symbol (17px) |
| `--text-form-title` | Log form title (18px) |
| `--text-brand` | Wordmark (24px) |
| `--text-h1` | Panel h1 (28px) |
| `--leading-none` | Buttons, tags, stepper buttons/value, tab labels |
| `--leading-tight` | Wordmark and h1 |
| `--leading-snug` | Meta, labels, hints, errors, toast, captions, footer, empty copy |
| `--leading-normal` | Body default |
| `--tracking-tight` | Wordmark and h1 |
| `--tracking-label` | Eyebrows and memo label |
| `--weight-regular` | Body, count lines, placeholder |
| `--weight-semi` | Row names (species, places) |
| `--weight-bold` | Headings, buttons, labels, filters, tabs, toast, errors |
| `--space-1` | 4px gaps: body stack, tag padding, memo copy, field label |
| `--space-2` | 8px gaps: buttons, filters, form actions, empty stack, brand gap |
| `--space-3` | 12px gaps: card padding, memo padding, panel stack, list gap, field stack, footer padding |
| `--space-4` | 16px: panel padding, form padding, empty state padding, skip link, toast |
| `--space-5` | 20px: empty panel vertical padding |
| `--space-6` | 24px: panel bottom padding |
| `--space-8` | 40px: stage top/bottom padding, skip-link hide offset |
| `--app-width` | 390px desktop app column width |
| `--content-pad` | 16px left/right padding of header, panel and footer |
| `--stage-pad-y` | 40px stage top/bottom padding at >640px |
| `--stage-pad-x` | 24px stage left/right padding at >640px |
| `--pattern-size` | 240px tile of the stage contour pattern |
| `--tap-min` | 44px minimum control and stepper button size |
| `--control-h` | 48px input and select height |
| `--btn-primary-h` | 52px height of Log a sighting |
| `--tab-h` | 64px bottom tab height |
| `--rule-w` | 4px active tab marigold rule |
| `--icon-sm` | 18px habitat stamp glyph |
| `--icon-md` | 22px tab icons |
| `--icon-mark` | 36px header wren mark |
| `--stamp-size` | 36px habitat stamp disc and skeleton disc |
| `--memo-art-w` | 104px field memo wren drawing width |
| `--memo-art-h` | 76px field memo wren drawing height |
| `--empty-art-w` | 150px feather-and-binoculars empty drawing width |
| `--skeleton-line-h` | 12px skeleton bar height |
| `--skeleton-title-w` | 60% skeleton title bar width |
| `--skeleton-meta-w` | 82% skeleton meta bar width |
| `--skeleton-tag-w` | 36px skeleton tag width |
| `--skeleton-tag-h` | 22px skeleton tag height |
| `--radius-xs` | 4px tags and skeleton bars |
| `--radius-sm` | 8px small/ghost buttons, inputs, filters, stepper, toast, skip link |
| `--radius-button` | 10px primary, teal and ghost buttons |
| `--radius-card` | 14px field cards, memo, form, empty panel, skeleton cards |
| `--radius-app` | 28px desktop app column corners and header/tab bar corners |
| `--radius-round` | 50% stamp discs and skeleton discs |
| `--border-hair` | 1px lines: cards, header, form, inputs, ghost buttons, tab bar, footer |
| `--border-2` | 2px ink border on primary/teal buttons and invalid inputs |
| `--border-focus` | 3px focus-visible outline |
| `--focus-offset` | 2px focus outline offset |
| `--focus-offset-inset` | -3px inset focus offset on stepper buttons and tabs |
| `--shadow-app` | Shadow under the 390px desktop app column |
| `--shadow-card` | Subtle bottom line under field cards |
| `--shadow-button` | 2px ink offset under primary/teal buttons |
| `--shadow-toast` | Soft shadow under the toast |
| `--duration-fast` | 140ms hover and press transitions |
| `--duration-pop` | 220ms count-tag pop |
| `--duration-view` | 200ms row rise, toast-in and detail transitions |
| `--duration-shimmer` | 1100ms skeleton shimmer sweep (loading only) |
| `--ease-out` | Row rise, toast-in, hover and color transitions |
| `--ease-pop` | Count-tag pop overshoot |
| `--ease-linear` | Skeleton shimmer sweep |
| `--rise-distance` | 8px rise offset for row and toast entrance |
| `--press-shift` | 2px downward press shift on buttons |
| `--pop-scale` | 1.1 count-tag pop scale |
| `--z-header` | 10 header stacking above main |
| `--z-tabbar` | 20 bottom tab bar stacking |
| `--z-skip` | 40 skip link above header and stage |
