# Direction: Examples Gallery proof sheet

> Design folder: designs/001-examples-gallery | Surface: landing page (`data-app-type="landing"`) | Design: design.md | Tokens: tokens.css | Status: PASS | Date: 2026-12-30 | Round 5
> Constitution checked: v3.0.0 (project rules; baseline A-001 to A-008, B-001 to B-005 and S-01 to S-24 from the Design Kit v0.3.0 template, kept unchanged)
> Every choice here is concrete and exists as a token in `tokens.css`. No adjectives without a value.

## 1. Direction summary

**Named idea (B-001):** The gallery that prints the four working examples as numbered proof plates, each opening its live demo in one click.

The page is a printer's proof sheet. A cool paper ground holds black rules, crop marks at every plate corner, a process-magenta plate number and kicker, and a cyan-magenta-yellow registration mark on the sheet docket. The four examples are the largest objects on the sheet: Paper Spoon, Settle and Updraft each print their 1440×900 Chromium preview full width inside a white mat; Wren prints its 390×844 phone preview at native size in a 414px portrait plate. Under each mat sits a catalogue record: name, one plain line, a five-swatch color bar lifted from that example's own `tokens.css`, three measured check rows, and one ink button that opens the live demo. A ruled filter bar turns the sheet into five states (all four, or one app type). The page ends on an ink band that stamps Paper Spoon's unchecked before page FAIL with the before review's real numbers.

## 2. Color

| Token | Value | Used for | Contrast notes |
|-------|-------|----------|----------------|
| `--color-paper` | `#EEF1ED` | Page ground, footer ground | Hue 105°, sat 12%, light 94% (cool green-grey, not cream). Ink/paper 16.24:1; soft ink/paper 11.22:1; muted/paper 5.98:1; magenta/paper 5.33:1 (lowest measured pair, `p.kicker` 11px 700). |
| `--color-paper-deep` | `#E4E8E2` | Unpressed filter hover fill | Ink/paper-deep 14.92:1; soft ink 10.31:1; muted 5.49:1; magenta 4.90:1. |
| `--color-surface` | `#FFFFFF` | White mats, docket, tags, unpressed filter fill, CTA hover text | Ink/surface 18.49:1; soft ink 12.78:1; muted 6.80:1; magenta 6.07:1. |
| `--color-ink` | `#111416` | Rules, headings, body, ink buttons, before band fill | On-ink/ink 16.90:1; on-ink-soft/ink 11.09:1; magenta-on-ink/ink 9.53:1; focus-on-ink/ink 11.08:1. |
| `--color-ink-soft` | `#2E3336` | Lede, plate lines, status line, verdict dividers | On paper 11.22:1; on paper-deep 10.31:1. |
| `--color-ink-muted` | `#555C60` | Kickers' companions, captions, dt labels, figcaptions, footer note and colophon | On paper 5.98:1; on surface 6.80:1; on paper-deep 5.49:1. |
| `--color-magenta` | `#C2005F` | Process accent: kicker text and square, plate numbers, registration circle, light-ground focus ring | On paper 5.33:1; on surface 6.07:1; as non-text ring on paper 5.33:1. Hue 331°, not rust (4-32°). |
| `--color-magenta-hover` | `#A3004F` | Nav, footer link and CTA hover fill; CTA hover border | On paper 6.91:1; white text on it 7.86:1. |
| `--color-magenta-on-ink` | `#FF9CC6` | On-ink kicker and FAIL verdict word | On ink 9.53:1. |
| `--color-on-ink` | `#F4F5F2` | Before band text, on-ink button fill, pressed filter text, CTA text, skip link text | On ink 16.90:1. |
| `--color-on-ink-soft` | `#C4CAC4` | Before band paragraph and verdict lines | On ink 11.09:1. |
| `--color-cyan` | `#0093C4` | Registration mark circle (fill, 85% opacity) | Decorative, labelled by the SVG name; no text. |
| `--color-yellow` | `#F2C300` | Registration mark circle, on-ink kicker square, on-ink focus ring, on-ink CTA hover fill | Ink text on yellow 11.08:1; yellow ring on ink 11.08:1. Never white text on yellow. |
| `--color-line` | `#C5CAC4` | Matte hairline borders, swatch frame, check row dividers, footer colophon rule | Non-text hairline only. |
| `--color-focus` | `#C2005F` | 3px focus-visible outline on paper and white | On paper 5.33:1; on surface 6.07:1. |
| `--color-focus-on-ink` | `#F2C300` | 3px focus-visible outline on the ink band | On ink 11.08:1. |
| `--swatch-potluck-*` | `#1B3FA0`, `#FFD23F`, `#F2F5FC`, `#101A33`, `#C42135` | Paper Spoon color bar (exact values from `examples/potluck/designs/001-potluck-landing/tokens.css`: cobalt, yellow, bg, ink, red) | Swatch fills only, inside a hairline frame; named in the bar's aria-label. |
| `--swatch-settle-*` | `#0E4A38`, `#D7F26B`, `#EDF2EE`, `#12231C`, `#FFE08A` | Settle color bar (pine, lime, bg, ink, amber) | Same. |
| `--swatch-updraft-*` | `#1B2632`, `#173D5F`, `#FFE28C`, `#C6E6F2`, `#C4E9D2` | Updraft color bar (desk, navy, butter, sky, mint) | Same. |
| `--swatch-wren-*` | `#0B6B66`, `#F0B100`, `#D9E6E2`, `#14352C`, `#A3123A` | Wren color bar (teal, marigold, stage, ink, crimson) | Same. |

Measured WCAG 2.1 ratios in the built page (Chromium 161.0.8219.4): lowest pair is `#C2005F` on `#EEF1ED` at **5.33:1** (`p.kicker`, 11px 700); 92 text nodes checked at 360 and 101 at 1440, 0 failures at both widths; 0 placeholders. HSL checks used by `verify.mjs`: paper `#EEF1ED` hue 105°, sat 12%, light 94% (not cream 25-70); magenta `#C2005F` hue 331° (not rust 4-32); `warmDefault.hit: false`.

## 3. Type

- Display family: `Syne`, fallbacks `"Trebuchet MS", sans-serif`, self-hosted `fonts/syne-700.woff2`, `fonts/syne-800.woff2`, weights 700 and 800.
- Body family: `Instrument Sans`, fallbacks `"Helvetica Neue", Arial, sans-serif`, self-hosted `fonts/instrument-sans-400.woff2`, `-500.woff2`, `-600.woff2`, weights 400, 500, 600.
- Mono family: `Space Mono`, fallbacks `"Courier New", monospace`, self-hosted `fonts/space-mono-400.woff2`, `-700.woff2`, weights 400 and 700.

| Token | Size | Line height | Tracking | Weight | Used for |
|-------|------|-------------|----------|--------|----------|
| `--text-2xs` | 11px | 1.2-1.6 | 0.06-0.14em | 700 | Kickers, filter label, plate meta, color bar captions, figcaptions, check labels, footer colophon, docket labels |
| `--text-xs` | 12px | 1.2-1.5 | 0.06em | 400/700 | Filter buttons, plate numbers, status line, preview size, verdict lines |
| `--text-sm` | 14px | 1.2-1.5 | 0 | 400/500 | Nav links, footer nav, check values, docket values, footer note, skip link |
| `--text-base` | 16px | 1.5 | 0 | 400/600 | Body base, CTA labels |
| `--text-lg` | 18px | 1.6 | 0 | 400 | Hero lede, plate plain lines, before band paragraph |
| `--text-xl` | 22px | 1 | -0.02em | 700 | Brand name, "Examples" h2, footer name |
| `--text-2xl` | 28px | 1.02-1.2 | -0.02em | 800 | Plate names at 360, before title at 360 |
| `--text-3xl` | 32px | 1.02 | -0.02em | 800 | h1 at 360 (clamp minimum) |
| `--text-4xl` | 48px | 1.02 | -0.02em | 800 | Plate names at 1440, before title at 1440, FAIL verdict word |
| `--text-5xl` | 64px | 1.02 | -0.02em | 800 | h1 at 1440 (clamp maximum) |

`h1` uses `clamp(var(--text-3xl), 5vw, var(--text-5xl))`: 32px at 360 (5 lines), 64px at 1440 (4 lines: "Four working / examples on / one proof / sheet."). Plate names use `clamp(var(--text-2xl), 3.4vw, var(--text-4xl))`: 28px at 360, 48px at 1440. Loaded faces in Chromium: Syne 700/800, Instrument Sans 400/500/600, Space Mono 400/700. No serif; Inter is not loaded.

## 4. Spacing

- 4px base: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80px (`--space-1` to `--space-11`).
- Page max `--page-max: 1280px`; gutter `clamp(20px, 4vw, 48px)`; content width 1184px at 1440.
- Hero padding 40px top, 32px bottom; plates bar padding 12px with 3px top rule and 2px bottom rule; plate padding 40px top, 64px bottom; plate caption gap 56px at 1440, 28px min; figure mat 10px; check rows 8px vertical padding with 104px label column and 12px gap.
- Docket list rows 8px vertical padding; footer padding 32px top, 40px bottom.
- Type sizes inside the 4px rhythm where practical; no section gap above 80px.

## 5. Radii, borders, shadows

- Radii: none (0). Every control, tag, mat, docket and verdict box has square corners; no pill shapes.
- Borders: `--border-hair: 1px` (tags, figure image, check dividers, swatch frame, footer colophon rule), `--border-2: 2px` (masthead rule, docket, plate rules, figure frame, filters, CTA, before verdict, plate crop marks, footer top), `--border-3: 3px` (plates bar top rule, focus outline).
- Shadows: none. Surfaces are flat fills; the proof-sheet look uses rules, mats and crop marks instead of elevation.
- Crop marks: 14px squares with two 2px ink borders each, set 12px outside the plate's left and right content edges and 16px inside its top and bottom edges.

## 6. Motion

- Durations: `--duration-fast: 140ms`; easing `--ease-out: cubic-bezier(0.2, 0.8, 0.2, 1)`.
- Motion used: color and border transitions on nav links, footer links, filter buttons and CTAs (140ms); CTA arrow shifts 3px right on hover (`--arrow-shift: 3px`).
- No keyframes, no entrance animation, no transforms on load. `productSignals.motion` reports 0 keyframes and 0 animated elements.
- `prefers-reduced-motion: reduce`: every transition and animation is set to `none`, `scroll-behavior: auto`, and the CTA arrow does not shift. Measured: 0 elements with motion under reduce (`reducedMotion.elementsWithMotion: 0`); a filter click under reduce runs 0 animations (`reducedMotionFilter.runningAnimations: 0`).

## 7. Grid and breakpoints

- Above 1000px: hero is a 7fr / 5fr grid (copy / docket) with 56px gap; plate captions are 7fr / 5fr grids (name+line+button / color bar+checks); before band is 7fr / 5fr (copy / verdict box). Paper Spoon, Settle and Updraft figures span the full 1184px content width.
- Wren portrait plate: `.plate--portrait` is a size container; its body is `414px / minmax(0, 1fr)` with the figure fixed at `--wren-figure-max: 414px` so the 390×844 preview prints at native size (414px = 390 + 2×10px mat + 2×2px frame). The caption sits beside the figure in one column.
- At 1000px and below: hero, plate captions, Wren portrait body and before band all collapse to one column; docket max-width 560px; verdict box max-width 520px.
- At 640px and below: masthead and nav tighten; hero padding 24px / 20px; the docket is hidden (facts repeat in plate meta, lede and footer); filter label takes its own line; plate padding 32px / 48px; mat 8px; check label column 96px; footer stacks.
- 200% zoom fallback: media queries keep the 1440px viewport width, so the Wren portrait container query `@container (max-width: 860px)` collapses its body and spacing at a 720px layout (plate width 624px). Verified: layout 720, scrollWidth 1440, 0 clipped, 0 off-screen.
- Breakpoints are plain px in media/container queries; no fixed-width content overflows at 360 or 1440.

## 8. App chrome and working controls

- Surface: landing page. `data-app-type="landing"`, so app-screen checks `S-19` to `S-24` are n/a. There is no title bar, no window controls, no fake browser bar, no device status bar and no bottom tab bar. The white mat around each preview is a plain 2px ink frame with a 10px white mat and a caption; it has no dots, tabs or address field.
- Working controls (18 total): 5 filter buttons (`button.filter[data-filter]`), 1 skip link, 1 brand link, 2 header nav links + 2 footer nav links + 1 before band link + 1 before band CTA + 4 plate CTAs + 2 repo links = 13 links. All 18 are live; 0 dead.
- Filter behavior: `app.js` reads `data-type` on each `article.plate`, sets `hidden` on non-matching plates, sets `aria-pressed` on the five buttons, and writes `#filter-status` (role `status`, `aria-live="polite"`). Status copy: "Showing 4 of 4 examples." or "Showing N of 4 examples: <Name>, <type>."
- Links: 4 plate CTAs carry `data-demo` and exact relative hrefs `../potluck/`, `../settle/`, `../updraft/`, `../wren/`; three links point to `../../before/`; two repo links point to `https://github.com/Nom-nom-hub/design-kit` with `target="_blank" rel="noopener noreferrer"` and aria-label "Design Kit on GitHub (opens in a new tab)". In-page anchors: `#examples` (2), `#main` (skip), `#top` (brand).

## 9. Layout by section

### 1. Masthead (P1)

`.masthead` has a 2px ink bottom rule and 12px vertical padding. `.brand` holds a 26px line-drawn crosshair square (inline SVG, `currentColor`), "Design Kit" in Syne 700 22px and "Proof sheet" in Space Mono 700 11px uppercase with a hairline left divider. `.nav` holds three 44px-high links: Examples (`#examples`), Before the kit (`../../before/`), GitHub repo (external).

### 2. Hero and docket (P1)

Left (7fr): `.kicker` with an 8px magenta square + "Design Kit · Example proof sheet" in Space Mono 700 11px uppercase magenta; `h1` Syne 800 64px; `.hero__lede` Instrument Sans 18px soft ink, max 56ch. Right (5fr): `.docket` white box with 2px ink border and 20px padding; head row with "Sheet details" label and an 84×84 inline SVG registration mark (three 15px-radius circles in cyan, magenta, yellow at 85-92% fill opacity over a 2px ink crosshair and 1.5px ink ring, `role="img"`); four-row definition list (Plates 01–04; App types; Checks; Built with) separated by hairlines, 88px label column.

### 3. Filter bar (P1)

`.plates__bar` is a flex row with a 3px ink top rule, 2px ink bottom rule, 12px vertical padding, 16px column gap. `.plates__title` "Examples" in Syne 700 22px; `.filters` group with "Filter by type" label (Space Mono 700 11px uppercase) and five rectangular buttons (44px high, 8px horizontal padding, 2px ink border, Space Mono 700 12px uppercase). Pressed button: ink fill, on-ink text. Hover: paper-deep fill. `.plates__status` in Space Mono 400 12px soft ink, right-aligned; wraps underneath at 1440 (bar height 103px). At 1440 the filter row sits at y=554-598 and the status at y=610-628.

### 4. Proof plates (P1)

Four `article.plate` blocks, one per example, separated by 2px ink rules, each with 14px crop marks at its corners and a 2px top-of-section rule from the bar.

- `.plate__meta`: "Plate 0N" (Space Mono 700 12px uppercase magenta), a 24px-high rectangular type tag (1px ink border, white fill, Space Mono 700 11px uppercase), and a right-aligned "Preview 1440×900" / "Preview 390×844" (Space Mono 400 12px muted).
- `.plate__figure`: white mat (10px padding) with 2px ink frame; inside, the preview `<img>` with a 1px line border and fixed width/height attributes; under it a figcaption in Space Mono 400 11px muted. Images: `previews/paper-spoon-1440.png` (1440×900), `previews/settle-1440.png` (1440×900), `previews/updraft-1440.png` (1440×900), `previews/wren-390.png` (390×844). At 1440 landscape images print 1160×725 (Paper Spoon figure 1184×774, top at y=726, image top at y=738).
- `.plate__caption`: below the mat on landscape plates, beside it on the Wren portrait plate. Left/top: `h3.plate__name` (Syne 800 48px at 1440), `.plate__line` (Instrument Sans 18px soft ink, max 46ch), `.cta` (48px high ink button, 2px ink border, white text 16px 600, 20px horizontal padding, arrow in Space Mono 700). Right/bottom: `.ink-strip` five equal swatches 16px high with a 1px inset line frame and 1px white dividers; `.caption` "Color bar from the example's tokens.css" (Space Mono 400 11px muted); `.checks` definition list with a 2px ink top rule and three 8px-padded rows (104px mono 700 11px uppercase label column; Instrument Sans 500 14px value). Order: 01 Paper Spoon (potluck, website), 02 Settle (settle, web-app), 03 Updraft (updraft, desktop-app), 04 Wren (wren, mobile-app).

### 5. Before band (P2)

`.before` is full-bleed ink (`#111416`) with 64px vertical padding and on-ink text. `.before__inner` is a 7fr / 5fr grid: left has the on-ink kicker ("Before the kit" in `--color-magenta-on-ink` with a yellow square), a Syne 800 48px headline capped at 22ch, an 18px paragraph in on-ink-soft, and a 48px on-ink button ("Open the before page") whose hover fill is yellow with ink text; right has `.verdict`, a 2px on-ink bordered box with 24px padding, 48px magenta-on-ink "FAIL", and three 12px mono verdict lines separated by hairlines.

### 6. Footer (P2)

`.footer` has a 2px ink top rule, 32px / 40px vertical padding. `.footer__inner` puts the Syne 700 22px "Design Kit" name and 14px muted note on the left, and three underlined 44px links on the right. `.footer__colophon` prints a hairline-separated 11px mono line stating the page is self-contained.

## 10. Components and states

### Filter button (`button.filter`)

| State | Background | Text | Border | Notes |
|-------|------------|------|--------|-------|
| default | `var(--color-surface)` | ink | 2px ink | 44px min-height, 8px horizontal padding, square corners, 12px Space Mono 700 uppercase |
| hover | `var(--color-paper-deep)` | ink | 2px ink | 140ms |
| pressed (`aria-pressed="true"`) | ink | on-ink | 2px ink | solid ink fill, stays ink on hover |
| focus-visible | unchanged | unchanged | 3px magenta outline, 2px offset | 5.33:1 on paper |
| disabled | n/a: no filter is ever disabled | | | |
| empty | n/a: every filter matches at least one plate | | | |

### Plate CTA (`a.cta`)

| State | Background | Text | Border | Notes |
|-------|------------|------|--------|-------|
| default | ink | on-ink | 2px ink | 48px min-height, 20px horizontal padding, 16px Instrument Sans 600, arrow gap 16px |
| hover | `var(--color-magenta-hover)` | surface | 2px magenta-hover | white on fill 7.86:1; arrow shifts 3px; 140ms |
| focus-visible | unchanged | unchanged | 3px magenta outline, 2px offset | |
| active | n/a: navigation link, no press state defined | | | |
| disabled | n/a: links are never disabled | | | |
| on ink band (`--on-ink` variant) | on-ink | ink | 2px on-ink | hover: yellow fill and border, ink text; focus ring yellow (`--color-focus-on-ink`) |

### Tag, check rows, docket, verdict

| Component | Default | Other states |
|-----------|---------|--------------|
| Type tag `.tag` | 24px high, white fill, 1px ink border, 11px Space Mono 700 uppercase ink | n/a: static label |
| `.checks` rows | 2px ink top rule, hairline dividers, 11px mono muted label + 14px medium ink value | n/a: static measured record |
| `.docket` | white box, 2px ink border, 20px padding, 84px registration SVG, four hairline-separated rows | hidden at ≤640px (facts repeat elsewhere); not interactive |
| `.verdict` | 2px on-ink border box on ink, 48px magenta-on-ink FAIL, three 12px mono on-ink-soft lines with hairline dividers | n/a: static; group has accessible name "Before page review result" |
| `.ink-strip` swatches | 5 equal swatches 16px high, 1px inset line frame, 1px white dividers | n/a: static color bar; each strip has `role="img"` and a name listing five color names |

### Links outside the plates

Nav links (14px Instrument Sans 500 ink, 44px high, 12px horizontal padding, 8px column gap): hover magenta-hover with underline at 4px offset; focus 3px magenta ring. Footer links: underlined by default, 44px high, 8px horizontal padding, hover magenta-hover. Brand link: 44px high, 8px gap, focus ring magenta. Skip link: absolute at top 8px / left 8px, translated up by `calc(-100% - 40px)`, slides to 0 on focus, ink fill, on-ink text, 44px high.

## 11. Phone behavior (360px)

- Masthead: brand row (26px mark + "Design Kit" 22px + "Proof sheet") and one nav row of three 44px links with 8px horizontal padding, stacked in the 8px-padded header.
- Hero: one column with 24px top / 20px bottom padding; kicker 11px; h1 32px over 5 lines ("Four / working / examples / on one proof / sheet."); lede 18px; the docket is hidden (`display: none`) because its four facts repeat in the plate meta, hero lede and footer.
- Filter bar: title "Examples" 22px, "Filter by type" label on its own line, five filter buttons 44px high wrapping across four rows (total height 225px, y=592-817), status line below at y=829-847.
- Plates: single column; each figure fills the 320px content width with an 8px mat (Paper Spoon preview displays 300×188); captions stack with 24px gap; names 28px; check rows use a 96px label column; CTAs go full width; crop marks sit 12px outside the plate edges (8px from the viewport edge), so no overflow.
- Wren: its portrait figure is first (filled to the content width with its 8px mat), followed by its caption; the container query also collapses it when its own width is under 860px.
- Before band: single column, 48px vertical padding, verdict box full width with 20px padding. Footer stacks brand over nav; colophon wraps to two lines.

## 12. References (B-004)

| # | Reference (name + URL or exact product) | Borrowed trait (layout / type / color / motion) | Why it fits this product | Where it shows (token / layout / selector) |
|---|------------------------------------------|---------------------------------------------------|--------------------------|--------------------------------------------|
| 1 | Typewolf (https://www.typewolf.com) | Layout: each preview sits in a thick white mat on a tinted ground, with a compact caption line directly under the picture and the name as the first caption line. | The gallery's product is four working builds. A white mat separates each screenshot from the paper ground and makes it the largest object on the sheet without drawing browser chrome or a window frame around it, so each example keeps its own real chrome. | `.plate__figure` white `--color-surface` fill, 2px ink frame, 10px `--mat` padding; `figcaption` directly under the image ("… at 1440×900 · Chromium screenshot of the reviewed build"); `h3.plate__name` and `.plate__line` below the mat in `.plate__caption`; Wren mat at `--wren-figure-max: 414px`. |
| 2 | Fonts In Use (https://www.fontsinuse.com) | Layout and type: work-first catalogue with a ruled header, typed counts beside the filters, and dense small metadata rows next to the work. | A four-item catalogue must state how many items sit in each type and print each example's measured record. Compact mono labels and typed counts let the previews hold the page while the facts read like a catalogue entry. | `.plates__bar` 3px ink top rule with "Examples", "Filter by type", buttons carrying counts (4, 1, 1, 1, 1), and the status line; `.plate__meta` ("Plate 01", "Website", "Preview 1440×900"); `.checks` label/value rows; `.caption`, `.docket__list` rows; Space Mono labels at 11-12px. |
| 3 | Godly (https://godly.website) | Interaction and layout: one row of type filters across the top of the grid, selected in solid black with white text, the rest flat and unfilled. | Four examples split one per app type. One filter row jumps straight to a type, and a solid ink pressed state is readable at a glance without relying on color alone. | `.filters` row above the plates; `button.filter` white fill with 2px ink border; `button.filter[aria-pressed="true"]` ink fill with `--color-on-ink` text; counts inside each label; `#filter-status` line below. Rounded pill shape was dropped to keep the rectangular ticket look and avoid `S-12`. |

All three traits are visible on the running page at 1440 and 360. The Wren preview was checked against the live pages before writing this table: Typewolf (516×319 previews in frames with captions), Fonts In Use (ruled header, category counts, work-first grid), Godly (filter chip row with solid black active chip).

## 13. Constitution check gate

| # | Rule | Requirement (short) | Result | Evidence |
|---|------|---------------------|--------|----------|
| 1 | C-001 | Four examples as numbered proof plates with preview, meta, line, color bar, checks, demo link | Pass | Four `article.plate` blocks; `imageAudit` pass; 12 check rows; 4 demo links. |
| 2 | C-002 | No fake browser/window chrome; no hero or stat cards hiding the plates | Pass | `appType: landing`, `fakeChrome: []`, `statCardRows: []`, mats have no dots or bars; first preview top y=738 at 1440. |
| 3 | C-003 | Magenta for marks, plate numbers, kickers, verdict; ink for primary actions | Pass | `.plate__no`, `.kicker`, `.verdict__word` magenta; `.cta` ink; pressed filter ink. |
| 4 | B-001 | One named idea sentence | Pass | Section 1: "The gallery that prints the four working examples as numbered proof plates, each opening its live demo in one click." |
| 5 | B-002 | Product shown doing its job | Pass | Four Chromium previews of the working examples; filters switch plates; demo links open live demos; first preview in the 1440×900 viewport (top y=738), first filter bar in the 360×800 viewport. |
| 6 | B-003 | Review answers both questions with selectors and measurements | Pass | `review.md` section 2 answers with `.plate__figure`, `[data-demo]`, `[data-filter]`, y positions and filter results. |
| 7 | B-004 | Two or more named real references with trait, fit and where it shows | Pass | Section 12: Typewolf, Fonts In Use, Godly, each with URL, trait, fit reason and selectors. |
| 8 | B-005 | Real copy, labels say what happens, real numbers | Pass | Copy table CP-001 to CP-014; copy signals 0 lorem, 0 placeholders, 0 vague labels; numbers from measured JSON files and before review. |
| 9 | A-001 | Contrast 4.5:1 (3:1 large) | Pass | Lowest 5.33:1, 0 failures of 92 (360) and 101 (1440). |
| 10 | A-002 | No horizontal scroll at 360 or 1440 | Pass | scrollWidth 360 = 360; 1440 = 1440. |
| 11 | A-003 | 44×44px tap targets at 360 | Pass | 0 failures of 18, smallest 82×44. |
| 12 | A-004 | Readable at 200% zoom | Pass | Layout 720, scrollWidth 1440, 0 clipped, 0 off-screen. |
| 13 | A-005 | Visible focus indicator | Pass | 3px magenta outline 2px offset on paper/white; 3px yellow on ink; 5.33:1 and 11.08:1. |
| 14 | A-006 | One h1, logical headings, landmarks, accessible names | Pass | 1 h1, h2 "Examples", four h3, h2 before title; header 1, nav 2, main 1, footer 1; 0 unnamed controls. |
| 15 | A-007 | Reduced motion turns off non-essential motion | Pass | 0 elements with motion under reduce; filter click runs 0 animations under reduce. |
| 16 | A-008 | States: empty/error where they can occur; n/a explained | Pass | ST-001 to ST-003 filter states measured; ST-004/005 n/a with reasons; ST-006/007 documented. |
| 17 | S-01 | No purple/blue gradient hero | Pass | `gradients: 0`; flat paper, ink, magenta fills only. |
| 18 | S-02 | No three icon cards in a row | Pass | `threeItemRows: 0`. |
| 19 | S-03 | No fake stat cards | Pass | `bigNumbers: 0`, `statCardRows: 0`; check rows are small measured text, not cards. |
| 20 | S-04 | No emoji in headings/buttons/titles | Pass | `emojiCount: 0`. |
| 21 | S-05 | Not everything centered | Pass | `align: 27 total, 0 center, 27 start`. |
| 22 | S-06 | No glass blur panels | Pass | `backdropBlur: 0`. |
| 23 | S-07 | Not Inter as the only font | Pass | Three loaded families: Syne, Instrument Sans, Space Mono; Inter not loaded. |
| 24 | S-08 | No gradient wordmark | Pass | Flat ink Syne wordmark + line-drawn crosshair SVG; `gradientText: 0`. |
| 25 | S-09 | No filler copy | Pass | `fillerHits: 0`; copy table is specific. |
| 26 | S-10 | No generic stock hero art | Pass | Images are real Chromium screenshots of the four examples; the only SVG is the self-made 84px registration mark. |
| 27 | S-11 | No default Tailwind palette | Pass | `defaultPaletteHits: 0`. |
| 28 | S-12 | No pill badge eyebrow | Pass | `pills: 0`; kicker is plain text with an 8px square; tags and filters are square with 1-2px borders. |
| 29 | S-13 | No cream + terracotta palette | Pass | `warmDefault.hit: false`; paper hue 105°; magenta hue 331°. |
| 30 | S-14 | No oversized serif hero without anchor | Pass | `editorialHero.hit: false`; Syne sans h1 64px; first viewport has 1 image + 5 controls at 1440. |
| 31 | S-15 | Product landing page shows the product working | Pass | Four previews of the working examples; 5 filters change the plates; first preview top y=738 at 1440. |
| 32 | S-16 | Not words and rules only | Pass | 4 images, 4 color bars, 1 registration SVG, 5 working controls; `visualMix.images: 4`. |
| 33 | S-17 | No numbered 1-2-3 proof | Pass | `numberedProof: []`; no ordered list in main sections. |
| 34 | S-18 | No two pricing cards | Pass | `twoPriceCards: []`; no prices. |
| 35 | S-19 | No fake or decorative chrome | Pass (n/a: landing page) | `fakeChrome: []`; no title bar, window controls, traffic lights or device status bar; mats are plain frames. |
| 36 | S-20 | No row of big stat cards | Pass (n/a: landing page) | `statCardRows: []`; checks are text rows. |
| 37 | S-21 | No dead controls | Pass | 18 controls; `placeholderLinks: []`, `missingAnchorTargets: []`; linkAudit pass; filters pass. |
| 38 | S-22 | Lists/forms with states | Pass (n/a: landing page) | No list, table or form; filter states covered by ST-001 to ST-005; empty/loading/error n/a with reasons. |
| 39 | S-23 | Marketing chrome or density inside an app; chrome fits type | Pass (n/a: landing page) | Landing page surface, no app chrome claimed. |
| 40 | S-24 | No static app mock | Pass (n/a: landing page) | Not an app screen; filters are working controls. |

### Violations

None.

## 14. Token map

`tokens.css` defines 96 tokens; all 96 are used; 0 undefined; 0 raw hex, rgb or hsl values in `styles.css`, `index.html` and `app.js`.

| Group | Count | Tokens | Where used |
|-------|-------|--------|------------|
| Base colors | 16 | `--color-paper`, `--color-paper-deep`, `--color-surface`, `--color-ink`, `--color-ink-soft`, `--color-ink-muted`, `--color-magenta`, `--color-magenta-hover`, `--color-magenta-on-ink`, `--color-on-ink`, `--color-on-ink-soft`, `--color-cyan`, `--color-yellow`, `--color-line`, `--color-focus`, `--color-focus-on-ink` | Backgrounds, text, borders, focus rings, registration SVG |
| Example swatches | 20 | `--swatch-potluck-*` (5), `--swatch-settle-*` (5), `--swatch-updraft-*` (5), `--swatch-wren-*` (5) | `.swatch--*` color bar fills |
| Font families | 3 | `--font-display`, `--font-body`, `--font-mono` | `@font-face` families are the same three names; all text rules |
| Type scale | 10 | `--text-2xs` to `--text-5xl` | Section 3 table, `h1` and plate name clamps |
| Weights | 5 | `--weight-regular`, `--weight-medium`, `--weight-semibold`, `--weight-bold`, `--weight-extra` | Text rules |
| Leading | 5 | `--leading-none`, `--leading-tight`, `--leading-snug`, `--leading-normal`, `--leading-relaxed` | Text rules |
| Tracking | 3 | `--tracking-tight`, `--tracking-wide`, `--tracking-wider` | Display and mono labels |
| Spacing | 11 | `--space-1` to `--space-11` | Padding, gaps, margins, offsets |
| Layout and sizes | 15 | `--page-max`, `--gutter`, `--tap-min`, `--cta-min-h`, `--measure`, `--measure-narrow`, `--plate-gap`, `--wren-figure-max`, `--mat`, `--swatch-h`, `--crop-size`, `--brand-mark`, `--reg-size`, `--filter-gap`, `--badge-h` | `.wrap`, controls, text measures, grids, figure mat, swatches, crop marks, brand SVG, registration SVG |
| Borders and focus | 5 | `--border-hair`, `--border-2`, `--border-3`, `--focus-width`, `--focus-offset` | Rules, frames, buttons, outline |
| Motion | 3 | `--duration-fast`, `--ease-out`, `--arrow-shift` | Transitions and CTA arrow hover |
